const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const TN=["","🔴","🔵","🟢"],SN=["Klaxon","Sirène","Boing","Bip","Sonnette","Coucou","Laser","Gong","Cloche","Pouet"],RN=["","Buzz Éclair","Devine en 5 indices","Le Compte à rebours","Le Point Commun","Les Enchères","Photo Zoomée"];
function conn(onopen,onmsg){let ws;function c(){ws=new WebSocket((location.protocol=="https:"?"wss://":"ws://")+location.host+"/ws");ws.onopen=()=>onopen(s);ws.onmessage=e=>{try{onmsg(JSON.parse(e.data))}catch(x){}};ws.onclose=()=>setTimeout(c,1500)}
function s(m){if(ws&&ws.readyState==1)ws.send(JSON.stringify(m))}c();setInterval(()=>s({t:"ping"}),25000);return s}
function board(sc){let h=sc.slice().sort((a,b)=>b.s-a.s).map(x=>`<div class="row${x.on?"":" off"}"><span>${TN[x.t]} ${esc(x.n)}</span><b>${x.s}</b></div>`).join("");const T=[1,2,3].filter(i=>sc.some(x=>x.t==i)).map(i=>TN[i]+" équipe : <b>"+sc.filter(x=>x.t==i).reduce((a,x)=>a+x.s,0)+"</b>");return h+(T.length?"<p>"+T.join(" &nbsp; ")+"</p>":"")}
function head(s){return `<div><span class="tag">${RN[s.rd]}, manche ${s.n} sur ${s.N}</span><span class="tag">${esc(s.th)}</span></div>`}
function zoomBox(s){const m=s.sa?1:2.5,p=Math.min(1,(s.zel||0)/(s.zdur||1)),f=(s.ph=="vote"||s.ph=="res")?m:m*Math.pow(16/m,1-p);return `<div class=\"zoom\"><div class=\"zi\" style=\"transform:scale(${f.toFixed(2)});transform-origin:${s.ox}% ${s.oy}%\">${s.em}</div></div>`}
function body(s){let h=head(s)+`<div class="big">${esc(s.q)}</div>`;if(s.ws)h+=`<div class="words">${s.ws.map(w=>`<span>${esc(w)}</span>`).join("")}</div>`;if(s.em)h+=zoomBox(s);(s.cl||[]).forEach((c,i)=>h+=`<div class="clue"><b>${i+1}.</b> ${esc(c)}</div>`);return h}
function lines(s){return (s.ln||[]).map(l=>`<div class="row"><span>${l.ok?"✅":"❌"} ${esc(l.n)}${l.txt?" <span class=mut>« "+esc(l.txt)+" »</span>":""}</span><b>${l.d>0?"+":""}${l.d}</b></div>`).join("")}

let ac=null;
const SND=[[["square",330,280,0,.5]],[["sine",600,1000,0,.6]],[["sine",200,500,0,.4]],[["triangle",880,880,0,.2]],[["sine",1200,1200,0,.12],["sine",1200,1200,.18,.12]],[["sine",660,660,0,.18],["sine",520,520,.22,.3]],[["sawtooth",1800,200,0,.3]],[["sine",150,140,0,.9],["triangle",300,290,0,.6]],[["sine",1000,1000,0,.7],["sine",2000,2000,0,.35]],[["sawtooth",280,200,0,.22],["sawtooth",250,250,.25,.25]]];
function beep(k){try{ac=ac||new AudioContext();if(ac.resume)ac.resume();const t0=ac.currentTime;(SND[k|0]||SND[0]).forEach(n=>{const o=ac.createOscillator(),g=ac.createGain();o.connect(g);g.connect(ac.destination);o.type=n[0];o.frequency.setValueAtTime(n[1],t0+n[3]);o.frequency.linearRampToValueAtTime(n[2],t0+n[3]+n[4]);g.gain.setValueAtTime(.3,t0+n[3]);g.gain.linearRampToValueAtTime(0,t0+n[3]+n[4]);o.start(t0+n[3]);o.stop(t0+n[3]+n[4])})}catch(e){}}

function festive(k){try{ac=ac||new AudioContext();if(ac.resume)ac.resume();const t0=ac.currentTime;[523,659,784,1047,1319].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type="triangle";o.connect(g);g.connect(ac.destination);const t=t0+i*.08;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(.25,t);g.gain.linearRampToValueAtTime(0,t+.4);o.start(t);o.stop(t+.4)})}catch(e){}
 setTimeout(()=>beep(k),450);setTimeout(()=>beep(k),800)}
function rain(w){const wrap=document.createElement("div");wrap.className="rainwrap";
 for(let i=0;i<70;i++){const e=document.createElement("span");e.className="star";e.textContent=["★","✦","✧","☆","✶"][i%5];e.style.cssText="left:"+(Math.random()*100)+"vw;font-size:"+(18+Math.random()*44)+"px;color:hsl("+Math.floor(Math.random()*360)+",95%,60%);animation-duration:"+(2.2+Math.random()*2)+"s;animation-delay:"+(Math.random()*1.2)+"s";wrap.appendChild(e)}
 const t=document.createElement("div");t.className="win";t.innerHTML=`<div class="wn">🏆 ${esc(w.n)}</div><div class="wd">${w.d>0?"+":""}${w.d} points</div><div class="ws">Score : ${w.s}</div>`;wrap.appendChild(t);document.body.appendChild(wrap);setTimeout(()=>wrap.remove(),5500)}

function clearWin(){document.querySelectorAll(".win").forEach(e=>e.remove())}

function blip(f,v,d,o){try{ac=ac||new AudioContext();if(ac.resume)ac.resume();const t=ac.currentTime+(o||0),os=ac.createOscillator(),g=ac.createGain();os.type="square";os.frequency.setValueAtTime(f,t);os.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(v,t);g.gain.linearRampToValueAtTime(0,t+d);os.start(t);os.stop(t+d)}catch(e){}}
