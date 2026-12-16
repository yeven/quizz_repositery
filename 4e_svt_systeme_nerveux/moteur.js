
/* ---------- Quiz : 5 niveaux de 7 questions ---------- */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
/* ---------- Statistiques de la session (gardées tant que l’onglet reste ouvert, d’une page à l’autre) ---------- */
let ST={ok:0,tot:0};
try{const r=JSON.parse(sessionStorage.getItem("svtStats"));if(r&&r.tot>=0)ST=r}catch(e){}
function showStat(){$("#stat-t").textContent=`${ST.ok}/${ST.tot}`;$("#stat-p").textContent=ST.tot?Math.round(ST.ok/ST.tot*100)+" %":"–"}
function stat(ok,tot){ST.ok+=ok;ST.tot+=tot;try{sessionStorage.setItem("svtStats",JSON.stringify(ST))}catch(e){}showStat()}
$("#stat-r").onclick=()=>{if(confirm("Remettre le compteur de la session à zéro ?")){ST={ok:0,tot:0};try{sessionStorage.removeItem("svtStats")}catch(e){}showStat()}};
showStat();

/* ---------- En-tête de page, flèches entre les pages, sources ---------- */
const PAGES=[["index.html","Le cours de Loup"],["page2.html","Sur la route : le temps de réaction"],["page3.html","Accidents et paralysies"]];
document.title=PAGE.titre+" : SVT 4ème";$("#h1").textContent=PAGE.titre;$("#sub").textContent=PAGE.sub;
{const p=PAGE.n;$("#pages").innerHTML=(p?`<a href="${PAGES[p-1][0]}">← Page ${p}</a>`:"")+`<span>Page ${p+1} sur ${PAGES.length} : ${PAGES[p][1]}</span>`+(p<PAGES.length-1?`<a href="${PAGES[p+1][0]}">Page ${p+2} →</a>`:"")}
$("#src").innerHTML=PAGE.src.length?`<b>Exemples inspirés de sources éducatives :</b><ul>${PAGE.src.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")}</ul>`:"Exercices fondés sur le cours de Loup (PDF de la professeure et cahier).";
/* qcm : [question,[bonne,fausse,fausse,fausse],explication]
   liste : [question,bonne réponse] avec la banque B
   ecrit : [question,mots-clés (sans accent),réponse modèle,1 = tous les mots-clés obligatoires] */

let li=0,qi=0,score=0,U=[],order=[];const qbox=$("#qbox");
$("#qlv").innerHTML=PAGE.LV.map((l,i)=>`<button data-l="${i}" aria-pressed="false">${l.n}</button>`).join("");
$("#qlv").addEventListener("click",e=>{const l=e.target.dataset.l;if(l!=null)start(+l)});
function start(n){li=n;qi=0;score=0;U=[];order=shuf(PAGE.LV[n].B||[]);
 $$("#qlv button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.l===n));showQ()}
function showQ(){
 const D=PAGE.LV[li],it=D.Q[qi];if(!it)return end();
 let h=`<div class="bar"><i style="width:${qi/D.Q.length*100}%"></i></div><div class="count">${D.n} : question ${qi+1} sur ${D.Q.length}</div><p class="q">${esc(it[0])}</p>`;
 if(D.m=="qcm")h+=`<div id="opts"></div>`;
 if(D.m=="liste")h+=`<p class="count">Touche la bonne réponse dans la liste.</p><div class="chips ${li==2?"col":""}" id="opts"></div>`;
 if(D.m=="ecrit")h+=(li==4?`<textarea class="t3" id="ans" rows="4" aria-label="Ta réponse"></textarea>`:`<input class="t3" id="ans" autocomplete="off" spellcheck="false" aria-label="Ta réponse">`)+`<div class="row"><button class="btn main" id="ok">Valider</button></div><p class="count">Plusieurs formulations sont acceptées. Si ta réponse est juste mais refusée, un bouton te permettra de la valider.</p>`;
 qbox.innerHTML=h+`<div id="fb"></div>`;
 if(D.m=="qcm")shuf(it[1].map((t,i)=>({t,g:!i}))).forEach(x=>{const b=document.createElement("button");b.className="opt";b.textContent=x.t;b.onclick=()=>done(x.g,b);$("#opts").append(b)});
 if(D.m=="liste")order.forEach(w=>{const b=document.createElement("button");b.className="chip"+(U.includes(w)?" used":"");b.textContent=w;b.onclick=()=>done(w==it[1],b);$("#opts").append(b)});
 if(D.m=="ecrit")$("#ok").onclick=()=>{const v=norm($("#ans").value),vs=v.replace(/\s/g,""),h=g=>[].concat(g).some(w=>v.includes(w)||vs.includes(w.replace(/\s/g,"")));done(!!v&&(it[3]?it[1].every(h):it[1].some(h)))};
}
function done(g,b){
 const D=PAGE.LV[li],it=D.Q[qi],m=D.m;if(g)score++;stat(g?1:0,1);
 $$("#opts button").forEach(x=>{x.disabled=true;if(m=="qcm"?x.textContent==it[1][0]:x.textContent==it[1])x.classList.add("ok")});
 if(b&&!g)b.classList.add("ko");
 if(m=="liste"&&g)U.push(it[1]);
 if(m=="ecrit"){$("#ans").disabled=true;$("#ok").disabled=true;$("#ans").classList.add(g?"ok":"ko")}
 const t=m=="qcm"?it[2]:m=="liste"?"Bonne réponse : "+it[1]:"Réponse attendue : "+it[2];
 $("#fb").innerHTML=`<div class="fb ${g?"":"ko"}"><strong>${g?"Bravo !":"Pas tout à fait."}</strong> ${esc(t)}</div><div class="row">${m=="ecrit"&&!g?`<button class="btn" id="force">Ma réponse est correcte quand même</button>`:""}<button class="btn main" id="next">${qi==D.Q.length-1?"Voir mon score":"Question suivante"}</button></div>`;
 if($("#force"))$("#force").onclick=function(){score++;stat(1,0);this.remove();$("#ans").className="t3 ok"};
 $("#next").onclick=()=>{qi++;showQ()};$("#next").focus();
}
function end(){
 const n=PAGE.LV[li].Q.length,m=score>=6?"Excellent, tu maîtrises ce niveau !":score>=4?"Bon travail ! Relis les points ratés et retente.":"Courage ! Relis le cours puis recommence.";
 qbox.innerHTML=`<h2>Résultat : ${PAGE.LV[li].n}</h2><div class="big">${score} / ${n}</div><p>${m}</p><div class="row"><button class="btn" id="again">Recommencer ce niveau</button>${li<4?`<button class="btn main" id="up">Niveau suivant</button>`:""}</div>`;
 $("#again").onclick=()=>start(li);if($("#up"))$("#up").onclick=()=>start(li+1);
}
start(0);

/* ---------- Schémas à compléter (3 niveaux) ---------- */
const norm=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/œ/g,"oe").replace(/[×*]/g,"x").replace(/,/g,".");
let counted=false,L=1,cur=PAGE.SETS[1][0][0],pick=null;



/* Une case de réponse selon le niveau : liste (1), case à remplir (2), champ libre (3) */
function S(a,k,l1){
 if(L==1)return `<select data-a="${esc(a)}" aria-label="Réponse"><option value="">…</option>${[...l1].sort((x,y)=>x.localeCompare(y,"fr")).map(w=>`<option>${esc(w)}</option>`).join("")}</select>`;
 if(L==2)return `<button class="slot" data-a="${esc(a)}" data-v="" aria-label="Case vide">…</button>`;
 return `<input class="t3" data-a="${esc(a)}" data-k='${JSON.stringify(k)}' aria-label="Ta réponse" autocomplete="off" autocapitalize="off" spellcheck="false">`;
}

/* Outils pour décrire les schémas dans les fichiers de données */
const FL=(a,K,T,H,l1)=>`<div class="flow">`+a.map((x,i)=>`<div class="box">${T[i]||""}${S(x,K[i]||[],l1||a)}${L==1&&H&&H[i]?`<small>${H[i]}</small>`:""}</div>`).join('<div class="arr" aria-hidden="true">↓</div>')+`</div>`;
const TBL=(r,l1)=>`<table class="tb">`+r.map(([t,a,k])=>`<tr><td>${t}</td><td>${S(a,k||[],l1)}</td></tr>`).join("")+`</table>`;
const CARDS=r=>r.map(([d,a,k,e,ek])=>`<div class="box" style="text-align:left"><p>${d}</p><p>C’est : ${S(a,k,[])}</p>${e?`<p>Un exemple : ${S(e,ek,[])}</p>`:""}</div>`).join("");
const TA=r=>r.map(([t,k,m])=>`<p><b>${t}</b><br><textarea rows="3" class="t3" data-all="1" data-k='${JSON.stringify(k)}' data-a="${esc(m)}" aria-label="${t}"></textarea></p>`).join("");
function render(){
 const e=PAGE.EX[cur];pick=null;counted=false;
 const bank=L==2?`<aside class="bank"><b>Banque de mots</b><p class="count">Touche un mot, puis une case. Certains mots ne servent à rien !</p><div class="chips">${shuf(e.w).map(w=>`<button class="chip" data-w="${esc(w)}">${esc(w)}</button>`).join("")}</div></aside>`:"";
 $("#exo").innerHTML=`<h2>${e.n}</h2><p>${e.i}</p><div class="${L==2?"lay":""}"><div>${e.h()}</div>${bank}</div><div class="row"><button class="btn main" data-do="check">Vérifier</button><button class="btn" data-do="reveal">Voir les réponses</button><button class="btn" data-do="reset">Recommencer</button></div><div class="res" aria-live="polite"></div>`;
}
const good=x=>{const v=x.tagName=="BUTTON"?x.dataset.v:x.value;if(!v)return false;
 if(x.dataset.k){const k=JSON.parse(x.dataset.k),n=norm(v),h=g=>[].concat(g).some(w=>n.includes(w));return x.dataset.all?k.every(h):k.some(h)}
 return v===x.dataset.a};
$("#exo").addEventListener("click",e=>{
 const t=e.target,c=t.closest(".chip"),s=t.closest(".slot"),d=t.dataset.do,R=$(".res",$("#exo")),X=$$("select,.slot,input.t3,textarea",$("#exo"));
 if(c){if(c.classList.contains("used"))return;$$(".chip").forEach(x=>x.classList.remove("sel"));if(pick===c)pick=null;else{pick=c;c.classList.add("sel")}}
 else if(s){
  if(s.dataset.v){$$(".chip").find(x=>x.dataset.w===s.dataset.v).classList.remove("used");s.dataset.v="";s.textContent="…";s.className="slot"}
  else if(pick){s.dataset.v=pick.dataset.w;s.textContent=pick.dataset.w;s.className="slot filled";pick.classList.remove("sel");pick.classList.add("used");pick=null}
 }
 if(d=="check"){let n=0,miss=[];
  X.forEach(x=>{const g=good(x);n+=g?1:0;x.classList.toggle("ok",g);x.classList.toggle("ko",!g);
   if(!g&&x.dataset.all){const v=norm(x.value);miss.push(...JSON.parse(x.dataset.k).filter(g=>![].concat(g).some(w=>v.includes(w))).map(g=>[].concat(g)[0]))}});
  if(!counted){counted=true;stat(n,X.length)}R.textContent=n==X.length?`Parfait : ${n}/${X.length} ! Bravo !`:`${n}/${X.length} bonnes réponses. Corrige les cases en rouge puis revérifie.`+(miss.length?` Pense à parler de : ${[...new Set(miss)].join(", ")}.`:"")}
 if(d=="reveal"){
  X.forEach(x=>{const a=x.dataset.a;if(x.tagName=="BUTTON"){x.dataset.v=a;x.textContent=a;x.className="slot filled ok"}else{x.value=a;x.classList.remove("ko");x.classList.add("ok")}});
  $$(".chip").forEach(c=>c.classList.toggle("used",X.some(x=>x.dataset.a===c.dataset.w)));
  counted=true;R.textContent="Voici le corrigé. Refais l’exercice demain pour t’entraîner !"}
 if(d=="reset")render();
});

function sync(){
 if(!PAGE.SETS[L].some(x=>x[0]==cur))cur=PAGE.SETS[L][0][0];
 $("#ex").innerHTML=PAGE.SETS[L].map(([k,t])=>`<button data-ex="${k}" aria-pressed="${k==cur}">${t}</button>`).join("");
 $$("#lv button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.lv===L));render()}
$("#sch").addEventListener("click",e=>{const b=e.target;
 if(b.dataset.lv){L=+b.dataset.lv;sync()}if(b.dataset.ex){cur=b.dataset.ex;sync()}});
sync();
$("#tabs").addEventListener("click",e=>{const t=e.target.dataset.t;if(!t)return;
 $$("#tabs button").forEach(b=>b.setAttribute("aria-selected",b===e.target));
 $$("section").forEach(s=>s.classList.toggle("on",s.id===t))});
