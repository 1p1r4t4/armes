/* Estudio del teórico de la licencia de armas D/E. Sin dependencias; progreso en localStorage. */
(function(){
"use strict";
const TEMAS = window.TEMAS, BANCO = window.BANCO || [];
const $app = document.getElementById("app");
const KEY = "armasDE.v1";
const L = ["A","B","C"];
const GC = "https://web.guardiacivil.es/export/sites/guardiaCivil/documentos/iarmas/temarios/";

/* ---------- estado ---------- */
const S = load();
function load(){
  try{ return Object.assign({stats:{},box:{},plan:{},hist:[],examDate:"",start:""}, JSON.parse(localStorage.getItem(KEY)||"{}")); }
  catch(e){ return {stats:{},box:{},plan:{},hist:[],examDate:"",start:""}; }
}
function save(){ localStorage.setItem(KEY, JSON.stringify(S)); }
const byTema = t => BANCO.filter(q=>q.t===t);
const qById = id => BANCO.find(q=>q.id===id);
const hasAns = q => typeof q.a === "number";

// stats[id] = {ok, ko, last}; box[id] = 0..4 (Leitner). Una pregunta está "dominada" con caja >= 3.
function record(q, choice){
  const ok = choice === q.a;
  const s = S.stats[q.id] || {ok:0,ko:0};
  ok ? s.ok++ : s.ko++; s.last = Date.now(); S.stats[q.id] = s;
  const b = S.box[q.id] || 0;
  S.box[q.id] = ok ? Math.min(4, b+1) : 0;
  save(); return ok;
}
function temaProgress(t){
  const qs = byTema(t); if(!qs.length) return {seen:0,master:0,total:0,acc:0};
  let seen=0, master=0, ok=0, tot=0;
  qs.forEach(q=>{ const s=S.stats[q.id]; if(s){seen++; ok+=s.ok; tot+=s.ok+s.ko;} if((S.box[q.id]||0)>=3) master++; });
  return {seen, master, total:qs.length, acc: tot? Math.round(100*ok/tot):0};
}
const fallos = () => BANCO.filter(q=>S.stats[q.id] && (S.box[q.id]||0) < 2 && S.stats[q.id].ko>0);
const shuffle = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; };
const esc = s => String(s).replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const bar = p => `<div class="bar"><i style="width:${Math.max(0,Math.min(100,p))}%"></i></div>`;
const roman = n => ["","I","II","III","IV","V","VI","VII"][n];

/* ---------- plan de 4 semanas (orden por rendimiento: VII, I, IV, II, III, V, VI) ---------- */
const PLAN = [
 {sem:1, titulo:"Los temas que más rinden", tareas:[
   {id:"s1a", txt:"Leer las claves y las imágenes del tema VII", tema:7},
   {id:"s1b", txt:"Tema VII en modo aprendizaje (22 preguntas) hasta dominarlo", tema:7},
   {id:"s1c", txt:"Claves e imágenes del tema I (piezas de escopeta y rifle)", tema:1},
   {id:"s1d", txt:"Tema I en modo aprendizaje (68 preguntas), en dos o tres sesiones", tema:1},
   {id:"s1e", txt:"Repasar fallos acumulados de la semana", fallos:true}]},
 {sem:2, titulo:"Documentación y categorías", tareas:[
   {id:"s2a", txt:"Claves y tabla de licencias del tema IV", tema:4},
   {id:"s2b", txt:"Tema IV en modo aprendizaje (70 preguntas)", tema:4},
   {id:"s2c", txt:"Claves y esquema de categorías del tema II", tema:2},
   {id:"s2d", txt:"Tema II en modo aprendizaje (67 preguntas)", tema:2},
   {id:"s2e", txt:"Test completo de los temas VII y I sin ayuda (objetivo: 90 %)", tema:7},
   {id:"s2f", txt:"Repasar fallos", fallos:true}]},
 {sem:3, titulo:"El resto del reglamento", tareas:[
   {id:"s3a", txt:"Tema III en modo aprendizaje (66 preguntas)", tema:3},
   {id:"s3b", txt:"Tema V en modo aprendizaje (66 preguntas)", tema:5},
   {id:"s3c", txt:"Tema VI en modo aprendizaje (64 preguntas)", tema:6},
   {id:"s3d", txt:"Test completo de los temas IV y II sin ayuda (objetivo: 90 %)", tema:4},
   {id:"s3e", txt:"Repasar fallos", fallos:true}]},
 {sem:4, titulo:"Simulacros", tareas:[
   {id:"s4a", txt:"Simulacro 1 (20 preguntas, 20 minutos)", sim:true},
   {id:"s4b", txt:"Simulacro 2", sim:true},
   {id:"s4c", txt:"Simulacro 3", sim:true},
   {id:"s4d", txt:"Repasar todos los fallos hasta dejar la lista vacía", fallos:true},
   {id:"s4e", txt:"Tres simulacros seguidos con 18/20 o más: listo para presentarte", sim:true}]}
];

/* ---------- vistas ---------- */
const routes = {
  "": home, "plan": plan, "temas": temas, "tema": tema, "test": test,
  "simulacro": simIntro, "sim": sim, "fallos": fallosView, "stats": stats
};
function go(){
  const [r, a, b] = location.hash.replace(/^#\/?/,"").split("/");
  document.querySelectorAll("#nav a").forEach(x=>{
    const h=x.getAttribute("href").replace("#/",""); x.classList.toggle("on", h===(r||"") || (r==="tema"&&h==="temas") || (r==="sim"&&h==="simulacro"));
  });
  stopTimer();
  (routes[r]||home)(a, b);
  window.scrollTo(0,0);
}
window.addEventListener("hashchange", go);

function home(){
  const total = BANCO.length, withA = BANCO.filter(hasAns).length;
  const master = BANCO.filter(q=>(S.box[q.id]||0)>=3).length;
  const lastSims = S.hist.slice(-3);
  const days = S.examDate ? Math.ceil((new Date(S.examDate) - new Date())/864e5) : null;
  const next = nextTask();
  $app.innerHTML = `
  <h1>Examen teórico de la licencia de armas D/E</h1>
  <p class="muted">20 preguntas tipo test con 3 opciones · 20 minutos · apruebas con 16 aciertos · los fallos no restan.</p>
  <div class="kpis">
    <div class="kpi"><span class="muted">Dominadas</span><b>${master} / ${total}</b>${bar(total?100*master/total:0)}</div>
    <div class="kpi"><span class="muted">Fallos pendientes</span><b>${fallos().length}</b></div>
    <div class="kpi"><span class="muted">Últimos simulacros</span><b>${lastSims.length? lastSims.map(h=>h.ok).join(" · "):"–"}</b><span class="muted">sobre 20</span></div>
    <div class="kpi"><span class="muted">Días al examen</span><b>${days===null?"–":days}</b>
      <input type="date" id="exd" value="${S.examDate}" aria-label="Fecha del examen"></div>
  </div>
  ${next?`<div class="card"><span class="tag">Siguiente paso · semana ${next.sem}</span>
    <p class="q" style="margin:.5rem 0">${esc(next.t.txt)}</p>
    <a class="btn" href="${taskLink(next.t)}">Empezar</a> <a class="btn ghost" href="#/plan">Ver plan</a></div>`:
    `<div class="card"><b>Plan completado.</b> Sigue con simulacros hasta el día del examen. <a class="btn small" href="#/simulacro">Simulacro</a></div>`}
  ${withA<total?`<div class="card"><span class="tag warn">Aviso</span> ${total-withA} preguntas aún no tienen la solución cargada; en ellas se muestra la respuesta para que la compruebes tú.</div>`:""}
  <h2>Temas por orden de rendimiento</h2>
  <p class="muted">Preguntas en el examen frente a preguntas que hay que estudiar. Empieza por arriba.</p>
  <div class="grid">${orderByYield().map(cardTema).join("")}</div>`;
  document.getElementById("exd").onchange = e=>{ S.examDate=e.target.value; save(); home(); };
}
function orderByYield(){ return TEMAS.slice().sort((a,b)=> b.examen/Math.max(1,byTema(b.n).length) - a.examen/Math.max(1,byTema(a.n).length)); }
function cardTema(t){
  const p = temaProgress(t.n);
  return `<a class="card" href="#/tema/${t.n}" style="text-decoration:none;color:inherit;display:block">
    <div class="row" style="justify-content:space-between"><b>Tema ${roman(t.n)}</b><span class="tag">${t.examen} en examen</span></div>
    <div>${esc(t.corto)}</div>
    <div class="muted" style="font-size:.88rem;margin:.3rem 0">${p.total} preguntas · dominadas ${p.master}</div>
    ${bar(p.total?100*p.master/p.total:0)}</a>`;
}
function nextTask(){
  for(const w of PLAN) for(const t of w.tareas) if(!S.plan[t.id]) return {sem:w.sem, t};
  return null;
}
function taskLink(t){ return t.sim? "#/simulacro" : t.fallos? "#/fallos" : /modo aprendizaje|Test/.test(t.txt)? `#/test/${t.tema}/${/sin ayuda/.test(t.txt)?"examen":"aprender"}` : `#/tema/${t.tema}`; }

function plan(){
  $app.innerHTML = `<h1>Plan de 4 semanas</h1>
  <p class="muted">Unos 45 minutos al día, 5 días por semana. El orden sigue el peso de cada tema en el examen: primero lo que más puntos da por pregunta estudiada.</p>
  <div class="card"><b>Método para cada tema</b><ol class="tight">
   <li>Lee las claves y las imágenes del tema.</li>
   <li>Haz el test en <b>modo aprendizaje</b>: ves la solución y la explicación al responder.</li>
   <li>Al día siguiente, repasa solo los <b>fallos</b>.</li>
   <li>Repite en <b>modo examen</b> hasta acertar más del 90 %.</li></ol>
   <p class="muted" style="margin:0">En el examen la redacción puede variar: entiende el porqué de cada respuesta. Si dudas de verdad entre opciones, la A es la correcta en el 40 % del banco oficial (171 de 423).</p></div>
  ${PLAN.map(w=>`<h2>Semana ${w.sem}: ${esc(w.titulo)}</h2><div class="card">${w.tareas.map(t=>`
    <label class="check ${S.plan[t.id]?"done":""}"><input type="checkbox" data-id="${t.id}" ${S.plan[t.id]?"checked":""}>
    <span>${esc(t.txt)} · <a href="${taskLink(t)}">ir</a></span></label>`).join("")}</div>`).join("")}`;
  $app.querySelectorAll("input[type=checkbox]").forEach(c=>c.onchange=()=>{ S.plan[c.dataset.id]=c.checked; save(); plan(); });
}

function temas(){
  $app.innerHTML = `<h1>Temas</h1><p class="muted">Programa oficial de la prueba teórica D, E y AEM. Orden por rendimiento.</p>
  <div class="grid">${orderByYield().map(cardTema).join("")}</div>`;
}
function tema(n){
  n=+n; const t=TEMAS.find(x=>x.n===n); if(!t) return temas();
  const p=temaProgress(n);
  $app.innerHTML = `<p><a href="#/temas">← Temas</a></p>
  <h1>Tema ${roman(n)}. ${esc(t.titulo)}</h1>
  <div class="row"><span class="tag">${t.examen} preguntas en el examen</span><span class="tag">${p.total} en el banco</span><span class="tag">Dominadas ${p.master}</span></div>
  <div class="row" style="margin:1rem 0">
    <a class="btn" href="#/test/${n}/aprender">Modo aprendizaje</a>
    <a class="btn ghost" href="#/test/${n}/examen">Modo examen (todas)</a>
    <a class="btn ghost" href="#/test/${n}/pendientes">Solo no dominadas</a></div>
  <h2>Claves del tema</h2>
  <div class="card"><ul class="tight">${t.claves.map(c=>`<li>${c}</li>`).join("")}</ul></div>
  ${t.img.map(src=>`<figure><img src="${src}" alt="Esquema del tema ${roman(n)}" loading="lazy"></figure>`).join("")}
  <p class="muted">Fuente oficial: <a href="${GC}${t.pdf}_es.pdf" target="_blank" rel="noopener">cuestionario</a> y
  <a href="${GC}${t.pdf}r_es.pdf" target="_blank" rel="noopener">respuestas</a> de la Guardia Civil.</p>`;
}

/* ---------- motor de preguntas ---------- */
let RUN = null, TIMER = null;
function stopTimer(){ if(TIMER){ clearInterval(TIMER); TIMER=null; } }

function test(n, mode){
  n=+n; let qs = byTema(n);
  if(mode==="pendientes") qs = qs.filter(q=>(S.box[q.id]||0)<3);
  if(!qs.length){ $app.innerHTML = `<p><a href="#/tema/${n}">← Tema</a></p><div class="card">No hay preguntas en esta selección. ¡Tema dominado!</div>`; return; }
  RUN = {qs: mode==="aprender"? qs : shuffle(qs), i:0, ans:{}, mode, back:`#/tema/${n}`, title:`Tema ${roman(n)} · ${mode==="aprender"?"aprendizaje":"examen"}`, learn: mode==="aprender"};
  renderQ();
}
function fallosView(){
  const f = fallos();
  if(!f.length){ $app.innerHTML = `<h1>Fallos</h1><div class="card">No tienes fallos pendientes. Las preguntas que falles aparecerán aquí hasta que las aciertes dos veces seguidas.</div>`; return; }
  RUN = {qs: shuffle(f), i:0, ans:{}, mode:"fallos", back:"#/", title:`Repaso de fallos (${f.length})`, learn:true};
  renderQ();
}
function simIntro(){
  const last = S.hist.slice(-10).reverse();
  $app.innerHTML = `<h1>Simulacro de examen</h1>
  <div class="card"><p>20 preguntas al azar del banco, con el reparto por temas del programa oficial ajustado a 20:
  ${TEMAS.map(t=>`${roman(t.n)}: ${t.sim}`).join(" · ")}.</p>
  <p>20 minutos. Apruebas con 16. No ves las soluciones hasta entregar.</p>
  <a class="btn" href="#/sim/go">Empezar simulacro</a></div>
  ${last.length?`<h2>Historial</h2><div class="card"><table><tr><th>Fecha</th><th>Aciertos</th><th>Tiempo</th><th>Resultado</th></tr>
  ${last.map(h=>`<tr><td>${new Date(h.d).toLocaleString("es-ES",{dateStyle:"short",timeStyle:"short"})}</td><td>${h.ok}/20</td><td>${Math.floor(h.s/60)}:${String(h.s%60).padStart(2,"0")}</td><td class="result ${h.ok>=16?"ok":"ko"}">${h.ok>=16?"Apto":"No apto"}</td></tr>`).join("")}</table></div>`:""}`;
}
function sim(){
  let qs=[]; TEMAS.forEach(t=>{ qs = qs.concat(shuffle(byTema(t.n).filter(hasAns)).slice(0,t.sim)); });
  if(qs.length<20){ const rest = shuffle(BANCO.filter(q=>hasAns(q)&&!qs.includes(q))); qs = qs.concat(rest.slice(0,20-qs.length)); }
  RUN = {qs: shuffle(qs), i:0, ans:{}, mode:"sim", back:"#/simulacro", title:"Simulacro", learn:false, t0:Date.now(), limit:20*60};
  renderQ();
  TIMER = setInterval(tick, 1000);
}
function tick(){
  if(!RUN||RUN.mode!=="sim") return stopTimer();
  const left = RUN.limit - Math.floor((Date.now()-RUN.t0)/1000);
  const el = document.getElementById("timer");
  if(el){ el.textContent = `${Math.floor(Math.max(0,left)/60)}:${String(Math.max(0,left)%60).padStart(2,"0")}`; el.classList.toggle("low", left<120); }
  if(left<=0) finish();
}

function renderQ(){
  const R = RUN, q = R.qs[R.i], chosen = R.ans[q.id];
  const answered = chosen !== undefined, reveal = R.learn && answered;
  $app.innerHTML = `
  <div class="row" style="justify-content:space-between"><a href="${R.back}">← Salir</a>
    <span class="muted">${esc(R.title)}</span>
    ${R.mode==="sim"?`<span>⏱ <span id="timer" class="timer">20:00</span></span>`:`<span class="muted">${R.i+1} / ${R.qs.length}</span>`}</div>
  ${R.mode==="sim"?`<div class="dots">${R.qs.map((x,k)=>`<span data-k="${k}" class="${R.ans[x.id]!==undefined?"done":""} ${k===R.i?"cur":""}">${k+1}</span>`).join("")}</div>`:bar(100*(R.i)/R.qs.length)}
  <div class="card">
    <div class="row"><span class="tag">Tema ${roman(q.t)} · nº ${q.n}</span>${hasAns(q)?"":`<span class="tag warn">Solución pendiente</span>`}</div>
    <p class="q">${esc(q.q)}</p>
    <div class="opts">${q.o.map((o,k)=>{
      let cls=""; if(reveal){ if(hasAns(q)&&k===q.a) cls="ok"; else if(k===chosen) cls="ko"; } else if(k===chosen) cls="sel";
      return `<button class="opt ${cls}" data-k="${k}" ${reveal?"disabled":""}><span class="l">${L[k]})</span><span>${esc(o)}</span></button>`;}).join("")}</div>
    ${reveal?`<div class="expl">${hasAns(q)? (chosen===q.a?"✅ <b>Correcto.</b> ":"❌ <b>Incorrecto.</b> La respuesta es la <b>"+L[q.a]+"</b>. ") : "Comprueba la solución en el PDF oficial de respuestas. "}${q.e?esc(q.e):""}</div>`:""}
  </div>
  <div class="row" style="justify-content:space-between">
    <button class="btn ghost" id="prev" ${R.i===0?"disabled":""}>Anterior</button>
    ${R.mode==="sim"? `<button class="btn ghost" id="fin">Entregar</button>`:""}
    <button class="btn" id="next">${R.i===R.qs.length-1?"Terminar":"Siguiente"}</button></div>
  <p class="kbd">Teclas: A/B/C o 1/2/3 para responder · → siguiente · ← anterior</p>`;
  $app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>choose(+b.dataset.k));
  $app.querySelectorAll(".dots span").forEach(d=>d.onclick=()=>{ R.i=+d.dataset.k; renderQ(); });
  document.getElementById("prev").onclick=()=>{ R.i--; renderQ(); };
  document.getElementById("next").onclick=()=>{ if(R.i<R.qs.length-1){R.i++; renderQ();} else finish(); };
  const f=document.getElementById("fin"); if(f) f.onclick=()=>{ const n=R.qs.filter(x=>R.ans[x.id]===undefined).length; if(!n || confirmInline(n)) finish(); };
  if(R.mode==="sim") tick();
}
function confirmInline(n){ const b=document.getElementById("fin"); if(b.dataset.c) return true; b.dataset.c=1; b.textContent=`Quedan ${n} sin responder · pulsa otra vez`; return false; }
function choose(k){
  const R=RUN, q=R.qs[R.i];
  if(R.learn && R.ans[q.id]!==undefined) return;
  R.ans[q.id]=k;
  if(R.learn){ if(hasAns(q)) record(q,k); renderQ(); }
  else { renderQ(); if(R.i<R.qs.length-1) setTimeout(()=>{ if(RUN===R && R.qs[R.i]===q){ R.i++; renderQ(); } }, 250); }
}
function finish(){
  stopTimer(); const R=RUN; if(!R) return;
  let ok=0; const rows=[];
  R.qs.forEach(q=>{ const c=R.ans[q.id];
    if(!R.learn && c!==undefined && hasAns(q)) record(q,c);
    const good = hasAns(q) && c===q.a; if(good) ok++;
    rows.push({q,c,good}); });
  const graded = R.qs.filter(hasAns).length;
  if(R.mode==="sim"){ S.hist.push({d:Date.now(), ok, s:Math.min(R.limit, Math.floor((Date.now()-R.t0)/1000))}); save(); }
  const pass = R.mode==="sim" ? ok>=16 : graded && ok/graded>=0.9;
  $app.innerHTML = `<p><a href="${R.back}">← Volver</a></p>
  <div class="card" style="text-align:center"><div class="big result ${pass?"ok":"ko"}">${ok} / ${graded}</div>
   <div>${R.mode==="sim"? (pass?"Apto: superas el mínimo de 16.":"No apto: necesitas 16 aciertos.") : (pass?"Objetivo del 90 % cumplido.":"Objetivo: 90 % de aciertos. Repasa los fallos.")}</div>
   <div class="row" style="justify-content:center;margin-top:.8rem"><a class="btn" href="#/fallos">Repasar fallos</a>
   ${R.mode==="sim"?`<a class="btn ghost" href="#/sim/go" onclick="location.reload()">Otro simulacro</a>`:""}</div></div>
  <h2>Corrección</h2>
  ${rows.map(({q,c,good})=>`<div class="card"><div class="row"><span class="tag">Tema ${roman(q.t)} · nº ${q.n}</span>
   ${hasAns(q)?`<span class="tag ${good?"":"warn"}">${good?"Acierto":c===undefined?"Sin responder":"Fallo"}</span>`:`<span class="tag warn">Solución pendiente</span>`}</div>
   <p style="font-weight:600">${esc(q.q)}</p>
   <ul class="tight">${q.o.map((o,k)=>`<li style="${hasAns(q)&&k===q.a?"color:var(--accent);font-weight:700":k===c?"color:var(--bad)":""}">${L[k]}) ${esc(o)}${k===c?" ← tu respuesta":""}</li>`).join("")}</ul>
   ${q.e?`<div class="muted">${esc(q.e)}</div>`:""}</div>`).join("")}`;
  RUN=null;
}

function stats(){
  $app.innerHTML = `<h1>Progreso</h1>
  <div class="card"><table><tr><th>Tema</th><th>Vistas</th><th>Dominadas</th><th>Acierto</th><th></th></tr>
  ${TEMAS.map(t=>{const p=temaProgress(t.n); return `<tr><td><a href="#/tema/${t.n}">${roman(t.n)}. ${esc(t.corto)}</a></td><td>${p.seen}/${p.total}</td><td>${p.master}</td><td>${p.acc}%</td><td style="width:30%">${bar(p.total?100*p.master/p.total:0)}</td></tr>`;}).join("")}
  </table></div>
  <p class="muted">Una pregunta se considera dominada cuando la aciertas tres veces seguidas. Un fallo la devuelve al principio.</p>
  <div class="row"><button class="btn ghost small" id="exp">Exportar progreso</button>
  <label class="btn ghost small">Importar progreso<input type="file" id="imp" accept=".json" hidden></label>
  <button class="btn ghost small" id="rst">Borrar progreso</button></div>`;
  document.getElementById("exp").onclick=()=>{ const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:"application/json"})); a.download="progreso-licencia-armas.json"; a.click(); };
  document.getElementById("imp").onchange=e=>{ const r=new FileReader(); r.onload=()=>{ try{ Object.assign(S, JSON.parse(r.result)); save(); stats(); }catch(err){ e.target.closest("label").textContent="Archivo no válido"; } }; r.readAsText(e.target.files[0]); };
  const rb=document.getElementById("rst"); rb.onclick=()=>{ if(!rb.dataset.c){ rb.dataset.c=1; rb.textContent="Pulsa otra vez para borrar todo"; return; } localStorage.removeItem(KEY); location.reload(); };
}

document.addEventListener("keydown", e=>{
  if(!RUN || e.target.tagName==="INPUT") return;
  const k = e.key.toLowerCase(), map={a:0,b:1,c:2,"1":0,"2":1,"3":2};
  if(k in map) choose(map[k]);
  else if(e.key==="ArrowRight") document.getElementById("next")?.click();
  else if(e.key==="ArrowLeft") document.getElementById("prev")?.click();
});

go();
})();
