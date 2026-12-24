const express = require("express"), http = require("http"), path = require("path"), crypto = require("crypto");
const { WebSocketServer } = require("ws"), QR = require("qrcode");
const Q = require("./questions");

const app = express();
app.use(express.static(path.join(__dirname, "public")));
app.get("/healthz", (q, r) => r.send("ok"));
app.get("/qr.png", async (q, r) => {
  try { r.type("png").send(await QR.toBuffer(String(q.query.text || "").slice(0, 300), { margin: 1, width: 360 })); }
  catch (e) { r.status(400).end(); }
});
const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: "/ws", maxPayload: 4096 });

const MAXP = 10, FAST = !!process.env.FAST;
const T = (x) => (FAST ? Math.max(2, Math.round(x / 5)) : x);
const D = (ms) => (FAST ? ms / 5 : ms);
const MODES = {
  1: { k: 4, dur: 15, pts: [10, 6, 4, 3, 2], pen: 3, bank: Q.B1 },
  2: { k: 3, dur: 30, pen: 2, bank: Q.B2 },
  3: { k: 3, dur: 30, pts: [15, 10, 7, 5, 3], pen: 5, bank: Q.B3 },
  4: { k: 3, dur: 20, pts: [10, 6, 4, 3, 2], pen: 3, bank: Q.B4 },
  5: { k: 2, bank: Q.B5 },
  6: { k: 8, dur: 30, pen: 2, bank: Q.B6 },
};
const rooms = new Map();
const LET = "ABCDEFGHJKLMNPQRSTUVWXYZ";
function newRoom() {
  let c; do { c = Array.from({ length: 4 }, () => LET[(Math.random() * LET.length) | 0]).join(""); } while (rooms.has(c));
  const R = { c, host: null, P: {}, G: { ph: "lobby", q: [], i: -1 }, votes: {}, sid: 0, bz: 0, last: Date.now() };
  rooms.set(c, R); return R;
}
const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
const hit = (t, a) => (" " + norm(t) + " ").includes(" " + norm(a) + " ");
const count = (t, list) => list.filter((v) => v.some((x) => hit(t, x))).length;
const topPts = (G) => (G.rd == 2 || G.rd == 6 ? [5, 4, 3, 2, 1][(G.cl || 1) - 1] : MODES[G.rd].pts[0]);

function S(R) {
  const G = R.G, P = R.P, c = G.cur || { a: [""] }, ph = G.ph;
  let key = "";
  if (ph == "vote" || ph == "res") key = G.rd == 5 ? (G.found != null ? G.found + " élément(s) reconnu(s) pour " + G.bid + " annoncés" : "") : (R.showAns ? c.a[0] : "");
  return {
    c: R.c, ph, rd: G.rd, th: c.th, q: c.q, cl: c.cl ? c.cl.slice(0, G.cl || 1) : null, ws: c.ws || null, t: G.t,
    pts: G.rd && G.rd != 5 ? topPts(G) : 0, lock: G.lock, who: G.lock && P[G.lock] ? P[G.lock].n : "", heard: G.heard,
    key, n: G.i + 1, N: G.q.length, msg: G.msg, bl: G.done || [], dn: (G.done || []).map((id) => (P[id] ? P[id].n : "")),
    ln: G.lines || null, bid: G.bid, bidder: G.bidder && P[G.bidder] ? P[G.bidder].n : "", bmax: c.max,
    em: c.em, ox: G.fx && G.fx[0], oy: G.fx && G.fx[1], zel: G.el | 0, zdur: MODES[G.rd] && MODES[G.rd].dur ? T(MODES[G.rd].dur) : 0,
    caps: Object.fromEntries(Object.keys(MODES).map((m) => [m, MODES[m].bank.length])),
    win: G.win || null, wz: R.wz | 0,
    sa: !!R.showAns,
    sid: R.sid, say: G.say || "", bz: R.bz, bk: G.bk | 0,
    sc: Object.entries(P).map(([k, x]) => ({ p: k, n: x.n, t: x.t, s: x.s, on: !!(x.ws || x.v) })),
  };
}
function bc(R) {
  const m = JSON.stringify({ t: "state", s: S(R) });
  [R.host, ...Object.values(R.P).map((p) => p.ws)].forEach((w) => w && w.readyState == 1 && w.send(m));
}
const send = (ws, o) => ws.readyState == 1 && ws.send(JSON.stringify(o));
function later(R, fn, ms) { const g = R.G; setTimeout(() => { if (R.G === g) fn(); }, D(ms)); }
const live = (R) => Object.entries(R.P).filter(([, p]) => p.ws || p.v).map(([k]) => k);

const DEF = { 1: 16, 2: 10, 3: 10, 4: 12, 5: 5, 6: 8 }, ORDER = [5, 1, 3, 2, 6, 4];
const keyOf = (x) => [x.th, x.q, x.cl ? x.cl[0] : "", x.ws ? x.ws.join(",") : "", x.start || "", x.em || ""].join("|");
const topOf = (x) => x.top || keyOf(x);
const shuffle = (a) => a.slice().sort(() => Math.random() - 0.5);
function start(R, counts, showAns) {
  R.showAns = !!showAns;
  const cn = {}; let tot = 0;
  Object.keys(MODES).forEach((m) => { const n = Math.max(0, Math.min(MODES[m].bank.length, parseInt(counts && counts[m], 10) || 0)); cn[m] = n; tot += n; });
  if (!tot) Object.keys(MODES).forEach((m) => (cn[m] = Math.min(MODES[m].bank.length, DEF[m])));
  R.used = R.used || {};
  const seen = new Set(), slots = [];
  ORDER.forEach((m) => {
    const bank = MODES[m].bank; let c = cn[m]; if (!c) return;
    let pool = bank.filter((x) => !R.used[keyOf(x)]);
    if (pool.length < c) { bank.forEach((x) => delete R.used[keyOf(x)]); pool = bank.slice(); }
    pool = shuffle(pool).sort((a, b) => (seen.has(topOf(a)) ? 1 : 0) - (seen.has(topOf(b)) ? 1 : 0)).slice(0, c);
    pool.forEach((x, j) => { R.used[keyOf(x)] = 1; seen.add(topOf(x)); slots.push({ pos: (j + 0.5) / pool.length, item: { ...x, r: +m } }); });
  });
  slots.sort((a, b) => a.pos - b.pos);
  R.G = { q: slots.map((s) => s.item), i: -1, ph: "lobby" };
  Object.values(R.P).forEach((p) => (p.s = 0));
  next(R);
}
function next(R) {
  const G = R.G; G.i++;
  if (G.i >= G.q.length) { G.ph = "end"; G.lock = null; return bc(R); }
  Object.assign(G, { cur: G.q[G.i], ph: "spin", lock: null, heard: "", msg: "", lines: null, done: [], ans: [], found: null, bidder: null, win: null, cl: 1, t: 0 });
  G.rd = G.cur.r; bc(R);
  later(R, () => begin(R), 1200);
}
function begin(R) {
  const G = R.G, c = G.cur;
  if (G.rd == 5) {
    G.ph = "bid"; G.bid = c.start - 1; G.t = T(15);
    G.say = c.q + ". Qui peut en citer " + c.start + " ou plus ? Surenchérissez !";
  } else {
    G.ph = "q"; G.t = T(MODES[G.rd].dur); G.el = 0;
    G.fx = [38 + Math.random() * 24, 38 + Math.random() * 24];
    G.say = G.rd == 6 ? "Photo zoomée. Qu’est-ce que c’est ?" : G.rd == 2 ? c.q + " " + c.cl[0] : G.rd == 4 ? "Quel est le lien entre " + c.ws.join(", ") + " ?" : c.q;
  }
  R.sid++; bc(R);
}
function buzz(R, id) {
  const G = R.G, p = R.P[id];
  if (G.ph != "q" || !p || G.done.includes(id)) return;
  G.tq = G.t; G.ans.push({ id, cl: G.cl, txt: "", ok: null });
  G.lock = id; G.ph = "ans"; G.t = T(8); G.msg = ""; G.bk = p.k; R.bz++; bc(R);
}
function endAns(R, txt) {
  const G = R.G; if (G.ph != "ans") return;
  const e = G.ans[G.ans.length - 1]; e.txt = String(txt || "").trim();
  G.done.push(G.lock); G.lock = null; G.ph = "q"; G.t = Math.max(G.tq | 0, 1); G.heard = "";
  if (live(R).every((k) => G.done.includes(k))) grade(R); else bc(R);
}
function grade(R) {
  const G = R.G;
  G.ans.forEach((e) => { e.ok = e.txt ? (G.cur.a.some((a) => hit(e.txt, a)) ? true : null) : false; });
  G.pend = G.ans.map((e, i) => (e.ok === null ? i : -1)).filter((i) => i >= 0);
  voteNext(R);
}
function voteNext(R) {
  const G = R.G, i = G.pend.shift();
  if (i === undefined) return score(R);
  const e = G.ans[i]; G.vi = i; G.ph = "vote"; G.lock = e.id; G.heard = e.txt; G.t = T(8); R.votes = {}; bc(R);
}
function tally(R) {
  const v = Object.values(R.votes), y = v.reduce((a, b) => a + b, 0), ok = y > v.length - y;
  if (R.G.rd == 5) return bidSettle(R, ok);
  R.G.ans[R.G.vi].ok = ok; voteNext(R);
}
function score(R) {
  const G = R.G, M = MODES[G.rd], lines = []; let rank = 0, best = null;
  G.ans.forEach((e) => {
    const p = R.P[e.id]; if (!p) return; let d;
    if (e.ok) { d = (G.rd == 2 || G.rd == 6) ? [5, 4, 3, 2, 1][e.cl - 1] : M.pts[Math.min(rank, M.pts.length - 1)]; rank++; } else d = -M.pen;
    p.s += d; lines.push({ n: p.n, ok: !!e.ok, d, txt: e.txt }); if (e.ok && (!best || d > best.d)) best = { p, d };
  });
  G.lines = lines; G.lock = null; G.ph = "res"; G.msg = lines.length ? "" : "Personne n’a répondu";
  G.win = best ? { n: best.p.n, d: best.d, s: best.p.s, k: best.p.k } : null; if (G.win) R.wz = (R.wz | 0) + 1;
  bc(R); const idx = G.i; later(R, () => { if (G.i === idx && G.ph === "res") next(R); }, G.win ? 7000 : 4000);
}
function bid(R, id, d) {
  const G = R.G, c = G.cur;
  if (G.ph != "bid" || !R.P[id] || id == G.bidder) return;
  const nb = Math.min(c.max, G.bid + (d == 3 ? 3 : 1)); if (nb <= G.bid) return;
  G.bid = nb; G.bidder = id; G.t = Math.max(G.t, T(8)); G.bk = R.P[id].k; R.bz++; bc(R);
}
function endBid(R) {
  const G = R.G;
  if (!G.bidder) { G.lines = []; G.msg = "Personne n’ose miser… on passe à la suite !"; G.ph = "res"; bc(R); later(R, () => next(R), 5000); return; }
  G.ph = "perf"; G.lock = G.bidder; G.t = T(30); G.heard = ""; G.say = R.P[G.bidder].n + ", à toi ! " + G.bid + " éléments, trente secondes."; R.sid++; bc(R);
}
function endPerf(R) {
  const G = R.G; G.found = count(G.heard, G.cur.list);
  if (G.found >= G.bid) return bidSettle(R, true);
  G.ph = "vote"; G.t = T(8); R.votes = {}; bc(R);
}
function bidSettle(R, ok) {
  const G = R.G, P = R.P, p = P[G.bidder]; if (!p) return; const lines = [];
  if (ok) { p.s += G.bid; lines.push({ n: p.n, ok: true, d: G.bid, txt: "a tenu son pari de " + G.bid }); G.win = { n: p.n, d: G.bid, s: p.s, k: p.k }; R.wz = (R.wz | 0) + 1; }
  else {
    p.s -= 5; lines.push({ n: p.n, ok: false, d: -5, txt: "n’a pas tenu son pari de " + G.bid });
    Object.entries(P).forEach(([k, x]) => { if (k != G.bidder) x.s += 3; });
    lines.push({ n: "Tous les autres joueurs", ok: true, d: 3, txt: "" });
  }
  G.lines = lines; G.ph = "res"; G.lock = null; bc(R); const idx = G.i; later(R, () => { if (G.i === idx && G.ph === "res") next(R); }, ok ? 7000 : 5000);
}

setInterval(() => {
  for (const R of rooms.values()) {
    const G = R.G;
    if (G.ph == "q") {
      G.t--; G.el++;
      if (G.rd == 2 || G.rd == 6) { const n = Math.min(5, 1 + Math.floor(G.el / T(6))); if (n > G.cl) { G.cl = n; if (G.rd == 2) { G.say = G.cur.cl[n - 1]; R.sid++; } } }
      if (G.t <= 0) grade(R); else bc(R);
    } else if (G.ph == "ans") { G.t--; if (G.t <= 0) endAns(R, ""); else bc(R); }
    else if (G.ph == "vote") { G.t--; if (G.t <= 0) tally(R); else bc(R); }
    else if (G.ph == "bid") { G.t--; if (G.t <= 0) endBid(R); else bc(R); }
    else if (G.ph == "perf") { G.t--; if (G.t <= 0) endPerf(R); else bc(R); }
    if (Date.now() - R.last > 4 * 3600e3) rooms.delete(R.c);
  }
}, FAST ? 200 : 1000);

wss.on("connection", (ws) => {
  ws.on("message", (raw) => {
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    if (!m || typeof m != "object" || m.t == "ping") return;
    if (m.t == "host") {
      let R = m.c && rooms.get(String(m.c).toUpperCase()); if (!R) R = newRoom();
      R.host = ws; ws.R = R; ws.role = "host"; R.last = Date.now();
      send(ws, { t: "room", c: R.c }); return bc(R);
    }
    if (m.t == "join") {
      const R = rooms.get(String(m.c || "").toUpperCase());
      if (!R) return send(ws, { t: "err", m: "Partie introuvable. Vérifie le code." });
      const known = m.id && R.P[m.id];
      if (!known && Object.keys(R.P).length >= MAXP) return send(ws, { t: "err", m: "La partie est pleine (10 joueurs maximum)." });
      const id = known ? m.id : crypto.randomBytes(4).toString("hex"), p = R.P[id] || (R.P[id] = { s: 0 });
      p.n = String(m.n || "Joueur").slice(0, 16); p.t = [1, 2, 3].includes(+m.tm) ? +m.tm : 0; p.k = Math.max(0, Math.min(9, m.k | 0));
      const used = new Set(Object.entries(R.P).filter(([o, x]) => o != id && x.k != null).map(([, x]) => x.k));
      if (used.has(p.k)) for (let i = 0; i < 10; i++) if (!used.has(i)) { p.k = i; break; }
      p.ws = ws; ws.R = R; ws.role = "player"; ws.id = id; R.last = Date.now();
      send(ws, { t: "joined", id, c: R.c, k: p.k }); return bc(R);
    }
    const R = ws.R; if (!R) return; R.last = Date.now();
    const G = R.G;
    if (ws.role == "host") {
      if (m.t == "start") start(R, m.counts, m.showAns);
      else if (m.t == "virt") { [["Léa", 1], ["Marc", 2], ["Sam", 3]].forEach((x, i) => (R.P["v" + i] = { n: x[0], t: x[1], k: i, s: 0, v: 1 })); bc(R); }
      else if (m.t == "vbuzz" && String(m.id)[0] == "v") {
        const id = String(m.id); buzz(R, id);
        if (G.ph == "ans" && G.lock == id) setTimeout(() => { if (R.G === G && G.ph == "ans" && G.lock == id) endAns(R, Math.random() < 0.5 ? G.cur.a[0] : "aucune idée"); }, 700);
      } else if (m.t == "vbid" && String(m.id)[0] == "v") bid(R, String(m.id), 1);
      else if (m.t == "rdy" && G.ph == "res" && m.i === G.i) setTimeout(() => { if (R.G === G && G.ph === "res" && G.i === m.i) next(R); }, D(500));
      else if (m.t == "ovr" && G.ph == "vote") { if (G.rd == 5) bidSettle(R, !!m.ok); else { G.ans[G.vi].ok = !!m.ok; voteNext(R); } }
    } else {
      if (m.t == "buzz") buzz(R, ws.id);
      else if (m.t == "bid") bid(R, ws.id, m.d);
      else if (m.t == "heard") {
        const txt = String(m.txt || "").slice(0, 900);
        if (G.ph == "ans" && ws.id == G.lock) endAns(R, txt);
        else if (G.ph == "perf" && ws.id == G.lock) { G.heard = txt; if (m.fin) endPerf(R); }
      } else if (m.t == "vote" && G.ph == "vote" && ws.id != G.lock && R.P[ws.id]) {
        R.votes[ws.id] = m.v ? 1 : 0;
        const n = Object.entries(R.P).filter(([k, p]) => k != G.lock && p.ws).length;
        if (Object.keys(R.votes).length >= n) tally(R);
      }
    }
  });
  ws.on("close", () => {
    if (ws.role == "player" && ws.R && ws.R.P[ws.id] && ws.R.P[ws.id].ws === ws) { ws.R.P[ws.id].ws = null; bc(ws.R); }
    if (ws.role == "host" && ws.R && ws.R.host === ws) ws.R.host = null;
  });
});
server.listen(process.env.PORT || 3000, () => console.log("Buzz & Bluff prêt sur le port " + (process.env.PORT || 3000)));
