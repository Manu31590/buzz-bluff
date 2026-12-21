const express = require("express"), http = require("http"), path = require("path"), crypto = require("crypto");
const { WebSocketServer } = require("ws"), QR = require("qrcode");
const { B1, B2, B3 } = require("./questions");

const app = express();
app.use(express.static(path.join(__dirname, "public")));
app.get("/healthz", (q, r) => r.send("ok"));
app.get("/qr.png", async (q, r) => {
  try { r.type("png").send(await QR.toBuffer(String(q.query.text || "").slice(0, 300), { margin: 1, width: 360 })); }
  catch (e) { r.status(400).end(); }
});
const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: "/ws", maxPayload: 4096 });

const rooms = new Map();
const LET = "ABCDEFGHJKLMNPQRSTUVWXYZ";
function newRoom() {
  let c; do { c = Array.from({ length: 4 }, () => LET[(Math.random() * LET.length) | 0]).join(""); } while (rooms.has(c));
  const R = { c, host: null, P: {}, G: { ph: "lobby", q: [], i: -1 }, votes: {}, sid: 0, bz: 0, last: Date.now() };
  rooms.set(c, R); return R;
}
const pts = (G) => (G.rd == 1 ? 10 : G.rd == 3 ? 15 : [10, 8, 6, 4, 2][G.cl - 1]);
const pen = (G) => (G.rd == 2 ? 3 : 5);
const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

function S(R) {
  const G = R.G, P = R.P, c = G.cur || { a: [""] }, v = G.ph == "vote" || G.ph == "res";
  return {
    c: R.c, ph: G.ph, rd: G.rd, th: c.th, q: c.q, cl: c.cl ? c.cl.slice(0, G.cl) : null, t: G.t,
    pts: G.rd ? pts(G) : 0, lock: G.lock, who: G.lock && P[G.lock] ? P[G.lock].n : "", heard: G.heard,
    key: v ? c.a[0] : "", n: G.i + 1, N: G.q.length, msg: G.msg, bl: G.blocked || [],
    sid: R.sid, say: G.say || "", bz: R.bz, bk: G.bk | 0,
    sc: Object.entries(P).map(([k, x]) => ({ p: k, n: x.n, t: x.t, s: x.s, on: !!(x.ws || x.v) })),
  };
}
function bc(R) {
  const m = JSON.stringify({ t: "state", s: S(R) });
  [R.host, ...Object.values(R.P).map((p) => p.ws)].forEach((w) => w && w.readyState == 1 && w.send(m));
}
const send = (ws, o) => ws.readyState == 1 && ws.send(JSON.stringify(o));
function later(R, fn, ms) { const g = R.G; setTimeout(() => { if (R.G === g) fn(); }, ms); }

function start(R) {
  const pk = (b, n) => b.slice().sort(() => Math.random() - 0.5).slice(0, n);
  R.G = { q: [...pk(B1, 4), ...pk(B2, 3), ...pk(B3, 3)], i: -1, ph: "lobby" };
  Object.values(R.P).forEach((p) => (p.s = 0));
  next(R);
}
function next(R) {
  const G = R.G; G.i++;
  if (G.i >= G.q.length) { G.ph = "end"; return bc(R); }
  Object.assign(G, { cur: G.q[G.i], ph: "spin", blocked: [], lock: null, heard: "", msg: "", cl: 1, t: 0 });
  G.rd = G.cur.r; bc(R);
  later(R, () => {
    G.ph = "q"; G.t = G.rd == 3 ? 30 : G.rd == 2 ? 5 : 15;
    G.say = G.rd == 2 ? G.cur.q + " " + G.cur.cl[0] : G.cur.q; R.sid++; bc(R);
  }, 1800);
}
function buzz(R, id) {
  const G = R.G, p = R.P[id];
  if (G.ph != "q" || !p || G.blocked.includes(id)) return;
  G.lock = id; G.ph = "ans"; G.t = 10; G.msg = ""; G.bk = p.k; R.bz++; bc(R);
}
function heard(R, txt) {
  const G = R.G; G.heard = txt;
  if (G.cur.a.some((a) => (" " + norm(txt) + " ").includes(" " + norm(a) + " "))) return res(R, true);
  G.ph = "vote"; G.t = 12; R.votes = {}; bc(R);
}
function tally(R) { const v = Object.values(R.votes), y = v.reduce((a, b) => a + b, 0); res(R, y > v.length - y); }
function fin(R, m) { const G = R.G; G.ph = "res"; G.msg = m; bc(R); later(R, () => next(R), 4500); }
function res(R, ok) {
  const G = R.G, p = R.P[G.lock]; if (!p) return;
  if (ok) { p.s += pts(G); G.msg = "✅ " + p.n + " +" + pts(G); G.ph = "res"; bc(R); later(R, () => next(R), 4500); return; }
  p.s -= pen(G); G.blocked.push(G.lock); G.lock = null;
  if (Object.keys(R.P).every((k) => G.blocked.includes(k))) return fin(R, "❌ Personne n’a trouvé");
  G.msg = "❌ " + p.n + " −" + pen(G); G.ph = "q"; G.t = G.rd == 2 ? 5 : G.rd == 1 ? 10 : 20; bc(R);
}
setInterval(() => {
  for (const R of rooms.values()) {
    const G = R.G;
    if (["q", "ans", "vote"].includes(G.ph)) {
      G.t--;
      if (G.t <= 0) {
        if (G.ph == "ans") { heard(R, ""); continue; }
        if (G.ph == "vote") { tally(R); continue; }
        if (G.rd == 2 && G.cl < 5) { G.cl++; G.t = 5; G.say = G.cur.cl[G.cl - 1]; R.sid++; }
        else { fin(R, "⏰ Temps écoulé"); continue; }
      }
      bc(R);
    }
    if (Date.now() - R.last > 4 * 3600e3) rooms.delete(R.c);
  }
}, 1000);

wss.on("connection", (ws) => {
  ws.on("message", (raw) => {
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    if (!m || typeof m != "object" || m.t == "ping") return;
    if (m.t == "host") {
      let R = m.c && rooms.get(String(m.c).toUpperCase());
      if (!R) R = newRoom();
      R.host = ws; ws.R = R; ws.role = "host"; R.last = Date.now();
      send(ws, { t: "room", c: R.c }); return bc(R);
    }
    if (m.t == "join") {
      const R = rooms.get(String(m.c || "").toUpperCase());
      if (!R) return send(ws, { t: "err", m: "Partie introuvable. Vérifie le code." });
      const known = m.id && R.P[m.id];
      if (!known && Object.keys(R.P).length >= 24) return send(ws, { t: "err", m: "La partie est pleine." });
      const id = known ? m.id : crypto.randomBytes(4).toString("hex"), p = R.P[id] || (R.P[id] = { s: 0 });
      p.n = String(m.n || "Joueur").slice(0, 16); p.t = [1, 2, 3].includes(+m.tm) ? +m.tm : 0; p.k = (m.k | 0) & 3;
      p.ws = ws; ws.R = R; ws.role = "player"; ws.id = id; R.last = Date.now();
      send(ws, { t: "joined", id, c: R.c }); return bc(R);
    }
    const R = ws.R; if (!R) return; R.last = Date.now();
    const G = R.G;
    if (ws.role == "host") {
      if (m.t == "start") start(R);
      else if (m.t == "virt") { [["Léa", 1], ["Marc", 2], ["Sam", 3]].forEach((x, i) => (R.P["v" + i] = { n: x[0], t: x[1], k: i, s: 0, v: 1 })); bc(R); }
      else if (m.t == "vbuzz" && String(m.id)[0] == "v") buzz(R, String(m.id));
      else if (m.t == "ovr" && (G.ph == "ans" || G.ph == "vote")) res(R, !!m.ok);
    } else {
      if (m.t == "buzz") buzz(R, ws.id);
      else if (m.t == "heard" && G.ph == "ans" && ws.id == G.lock) heard(R, String(m.txt || "").slice(0, 200));
      else if (m.t == "vote" && G.ph == "vote" && ws.id != G.lock && R.P[ws.id]) {
        R.votes[ws.id] = m.v ? 1 : 0;
        const n = Object.entries(R.P).filter(([k, p]) => k != G.lock && p.ws).length;
        if (Object.keys(R.votes).length >= n) tally(R);
      }
    }
  });
  ws.on("close", () => { if (ws.role == "player" && ws.R && ws.R.P[ws.id] && ws.R.P[ws.id].ws === ws) { ws.R.P[ws.id].ws = null; bc(ws.R); } if (ws.role == "host" && ws.R && ws.R.host === ws) ws.R.host = null; });
});
server.listen(process.env.PORT || 3000, () => console.log("Buzz & Bluff prêt sur le port " + (process.env.PORT || 3000)));
