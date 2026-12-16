const MS=["Message sensitif","Message moteur"];
const SVG=`<svg viewBox="0 0 220 300" role="img" aria-label="Silhouette humaine avec cerveau, moelle épinière, nerfs, muscle et œil numérotés de 1 à 5">
<g fill="none" stroke="var(--bd)" stroke-width="3"><circle cx="110" cy="40" r="28"/><path d="M110 68V205M110 90C80 95 55 120 45 160M110 90C140 95 165 120 175 160"/></g>
<g fill="none" stroke="#e0a526" stroke-width="3" stroke-linecap="round"><path d="M110 70V200" stroke-width="6" stroke="var(--ink)"/><path d="M110 100L60 135L48 165M110 100L160 135L172 165M110 200L85 250L82 290M110 200L135 250L138 290"/></g>
<ellipse cx="110" cy="34" rx="18" ry="13" fill="#f2a6b8" stroke="#c0607a"/>
<ellipse cx="136" cy="262" rx="9" ry="22" fill="#d9625a" opacity=".85"/>
<ellipse cx="126" cy="42" rx="6" ry="4" fill="var(--card)" stroke="var(--text)"/><circle cx="127" cy="42" r="2" fill="var(--text)"/>
<g stroke="var(--text)" stroke-width="1"><path d="M160 22L130 40M110 34L58 28M110 135L170 135M78 118L40 118M136 262L180 262"/></g>
<g fill="var(--ink)"><circle cx="160" cy="22" r="11"/><circle cx="48" cy="28" r="11"/><circle cx="170" cy="135" r="11"/><circle cx="30" cy="118" r="11"/><circle cx="180" cy="262" r="11"/></g>
<g fill="var(--paper)" font-size="13" font-weight="700" text-anchor="middle"><text x="160" y="27">1</text><text x="48" y="33">2</text><text x="170" y="140">3</text><text x="30" y="123">4</text><text x="180" y="267">5</text></g></svg>`;
const PAGE={n:0,titre:"Le système nerveux et le contrôle des mouvements",sub:"Page 1 : les exercices sur le cours de Loup.",src:[],
LV:[
{n:"Niveau 1 : QCM",m:"qcm",Q:[
["Quel organe est le récepteur de l’odorat ?",["Le nez","La langue","L’oreille","La peau"],"Odorat : nez. Ouïe : oreille. Goût : langue. Toucher : peau. Vue : yeux."],
["Quel sens est lié à la peau ?",["Le toucher","Le goût","L’ouïe","La vue"],"La peau détecte le contact, la pression, la chaleur."],
["Que font les organes récepteurs (ou sensoriels) ?",["Ils transforment les informations de l’extérieur en message nerveux et l’envoient au cerveau","Ils font bouger les muscles","Ils traitent et élaborent les messages","Ils relient le cerveau à la moelle épinière"],"Ils sont l’entrée du système : ils captent lumière, son, odeur, contact…"],
["Qu’est-ce qu’un stimulus ?",["Une information extérieure détectée par un organe sensoriel","Un mouvement du muscle","Un nerf qui va au cerveau","La réponse du corps"],"Le stimulus déclenche la perception."],
["Quel est l’organe moteur qui exécute le mouvement ?",["Le muscle","Le cerveau","Le nerf","L’œil"],"Le muscle se contracte ou se relâche pour exécuter le mouvement."],
["Qu’est-ce que le temps de réaction ?",["Le temps entre la perception du stimulus et l’action","La durée totale d’un mouvement","La vitesse de la règle qui tombe","Le temps que met le cerveau à se reposer"],"Il sépare la perception du stimulus de l’action."],
["Un message nerveux circule à 50 m/s. Quelle est sa vitesse en km/h ?",["180 km/h","50 km/h","13,9 km/h","500 km/h"],"Pour passer de m/s à km/h, on multiplie par 3,6 : 50 × 3,6 = 180."]]},
{n:"Niveau 2 : mots à choisir",m:"liste",B:["stimulus","sensitif","moteur","cerveau","moelle épinière","nerfs","muscle","réflexe","os","hormone"],Q:[
["L’information extérieure détectée par un organe sensoriel s’appelle un …","stimulus"],
["Le message envoyé par l’organe sensoriel vers le cerveau est un message …","sensitif"],
["Le message qui part du cerveau vers le muscle est un message …","moteur"],
["Avec la moelle épinière, le … est un centre nerveux.","cerveau"],
["La … passe dans la colonne vertébrale et relie le cerveau au reste du corps.","moelle épinière"],
["Les … relient les centres nerveux aux organes sensoriels et moteurs.","nerfs"],
["L’organe moteur qui se contracte ou se relâche est le …","muscle"]]},
{n:"Niveau 3 : phrases à choisir",m:"liste",B:["La distance parcourue par la règle, convertie en temps de réaction","Parce que la règle accélère en tombant","Le temps de réaction augmente","Le temps de réaction peut diminuer","Sa moelle épinière est lésée : les messages moteurs ne passent plus","Ils reçoivent, traitent et élaborent les messages","Très rapidement, à environ 50 m/s (180 km/h)","Le temps de réaction ne change jamais","Les muscles élaborent les messages nerveux","La règle tombe toujours à vitesse constante"],Q:[
["Dans l’expérience de la règle, que mesure-t-on ?","La distance parcourue par la règle, convertie en temps de réaction"],
["Pourquoi le tableau distance/temps n’est-il pas proportionnel ?","Parce que la règle accélère en tombant"],
["Que se passe-t-il quand on est déconcentré ?","Le temps de réaction augmente"],
["Que se passe-t-il pour une tâche dont on a l’habitude ?","Le temps de réaction peut diminuer"],
["Marc ne peut plus bouger ses jambes. Pourquoi ?","Sa moelle épinière est lésée : les messages moteurs ne passent plus"],
["Que font les centres nerveux ?","Ils reçoivent, traitent et élaborent les messages"],
["Comment le message nerveux circule-t-il dans le corps ?","Très rapidement, à environ 50 m/s (180 km/h)"]]},
{n:"Niveau 4 : réponses courtes",m:"ecrit",Q:[
["Quel est l’organe du sens de la vue ?",["yeux","oeil"],"Les yeux"],
["Quel organe est le récepteur du goût ?",["langue"],"La langue"],
["Comment appelle-t-on le temps qui sépare la perception du stimulus de l’action ?",["reaction"],"Le temps de réaction"],
["Convertis 50 m/s en km/h (écris ton calcul).",["180","3.6","3600","60x60"],"50 × 3,6 = 180 km/h (ou 50 × 3 600 ÷ 1 000 = 180 km/h)"],
["Cite les deux centres nerveux.",[["cerveau","encephale"],"moelle"],"Le cerveau et la moelle épinière",1],
["Quel organe exécute le mouvement ?",["muscle"],"Le muscle (organe moteur)"],
["Comment s’appelle le message qui part du cerveau vers le muscle ?",["moteur"],"Le message moteur"]]},
{n:"Niveau 5 : phrases à écrire",m:"ecrit",Q:[
["Explique ce qu’est un stimulus et donne un exemple.",[["information","evenement","phenomene","signal","changement","excitation"],["exterieur","environnement","milieu"]],"Un stimulus est une information (un événement) extérieure détectée par un organe sensoriel. Exemple : la lumière du soleil qui excite les cellules de l’œil.",1],
["Explique le rôle des organes sensoriels.",[["nerveux","influx","message","signal","information"],["cerveau","centre"]],"Ils transforment les informations de l’extérieur en message nerveux et les envoient au cerveau.",1],
["Décris le trajet du stimulus jusqu’au mouvement.",[["sensitif","sensoriel","recepteur"],["cerveau","encephale","centre"],["moteur","commande","ordre"],["muscle"]],"L’organe sensoriel perçoit le stimulus et envoie un message sensitif au cerveau ; le cerveau élabore une commande, le message moteur descend par la moelle puis gagne le muscle.",1],
["Pourquoi le tableau distance/temps de la règle n’est-il pas proportionnel ?",[["regle","chute","tombe"],["accel","vitesse","plus vite"]],"Parce que la règle accélère en tombant : le temps ne double pas quand la distance double.",1],
["Quels facteurs font varier le temps de réaction ?",[["habitude","entrain","pratique","experience"],["deconcentr","distrait","attention","fatigue","concentr"]],"Il s’améliore avec l’habitude et augmente si on est déconcentré.",1],
["Explique pourquoi la moelle épinière est une voie de communication essentielle.",[["cerveau","encephale"],["muscle","jambe","membre","corps"]],"Elle relie le cerveau aux muscles : si elle est lésée, les messages moteurs et sensitifs circulent mal.",1],
["Marc a la moelle épinière endommagée : rédige son raisonnement avec « J’observe, je sais, j’en déduis ».",[["observ","vois","radio"],["sais","savoir"],["deduis","donc","conclu"],["moelle"]],"J’observe que les vertèbres du milieu du dos sont abîmées. Je sais qu’elles contiennent la moelle épinière, qui relie le cerveau aux muscles. J’en déduis que sa moelle est endommagée : les messages moteurs n’arrivent plus aux muscles des jambes.",1]]}
],
EX:{
flow:{n:"Du stimulus au mouvement",i:"Complète chaque case du circuit nerveux, dans le bon ordre.",
 w:["Stimulus + récepteur","Message sensitif","Cerveau + moelle","Message moteur","Muscle","Nerf","Colonne vertébrale","Os"],
 h(){const a=this.w.slice(0,5),K=[["stimulus"],["sensitif"],["cerveau","moelle"],["moteur"],["muscle"]],H=["détecté par un organe sensoriel","il monte vers les centres nerveux","ils élaborent une commande","il descend par la moelle","il se contracte ou se relâche"];
  return `<div class="flow">`+a.map((x,i)=>`<div class="box">Étape ${i+1} : ${S(x,K[i],a)}${L==1?`<small>${H[i]}</small>`:""}</div>`).join('<div class="arr" aria-hidden="true">↓</div>')+`</div>`}},
body:{n:"Le système nerveux dans le corps",i:"Retrouve le nom de chaque élément numéroté.",
 w:["Organe sensoriel (œil)","Cerveau","Moelle épinière","Nerf","Muscle","Message sensitif","Message moteur","Cœur","Vertèbre","Stimulus"],
 h(){const a=this.w.slice(0,5),K=[["oeil","yeux","sensoriel","recepteur"],["cerveau","encephale"],["moelle"],["nerf"],["muscle"]];
  return SVG+`<div class="legend">`+a.map((x,i)=>`<p><b>${i+1}</b> ${S(x,K[i],a)}</p>`).join("")+`<p>Message qui va de l’organe sensoriel au cerveau : ${S(MS[0],["sensitif"],MS)}</p><p>Message qui va du cerveau au muscle : ${S(MS[1],["moteur"],MS)}</p></div>`}},
sens:{n:"Les cinq sens",i:"Pour chaque stimulus, retrouve l’organe sensoriel qui le détecte.",
 w:["yeux","nez","oreille","langue","peau","cerveau","muscle","moelle épinière"],
 h(){const a=this.w.slice(0,5),r=["La lumière (la vue)","Une odeur (l’odorat)","Un bruit (l’ouïe)","Une saveur (le goût)","Un contact (le toucher)"];
  return `<table class="tb">`+r.map((x,i)=>`<tr><td>${x}</td><td>→ ${S(a[i],[],a)}</td></tr>`).join("")+`</table>`}},
chef:{n:"Le musicien d’orchestre",i:"Un musicien lit la partition et joue du violon. Complète le trajet du message nerveux.",
 w:["yeux","Message sensitif","Cerveau","Message moteur","bras droit","oreille","jambe","Nerf"],
 h(){const a=this.w.slice(0,5),T=["Organe sensoriel qui lit la partition : ","Message envoyé au cerveau : ","Centre nerveux qui élabore la commande : ","Message qui descend par la moelle épinière : ","Muscles qui réagissent : les muscles du "];
  return `<div class="flow">`+a.map((x,i)=>`<div class="box">${T[i]}${S(x,[],a)}</div>`).join('<div class="arr" aria-hidden="true">↓</div>')+`</div>`}},
qui:{n:"Qui fait quoi ?",i:"Lis chaque rôle, puis écris de qui ou de quoi il s’agit.",
 h(){return [["Ils transforment les informations de l’extérieur en message nerveux.","les organes sensoriels",["sens","recepteur"],"les yeux",["yeux","oeil","nez","oreille","langue","peau"]],
 ["Ils reçoivent, traitent et élaborent les messages.","les centres nerveux",["centre"],"le cerveau",["cerveau","moelle"]],
 ["Ils relient les centres nerveux aux organes sensoriels et moteurs.","les nerfs",["nerf"]],
 ["Il se contracte ou se relâche pour exécuter le mouvement.","le muscle",["muscle","moteur"]]].map(([d,a,k,e,ek])=>`<div class="box" style="text-align:left"><p>${d}</p><p>C’est : ${S(a,k,[])}</p>${e?`<p>Un exemple : ${S(e,ek,[])}</p>`:""}</div>`).join("")}},
marc:{n:"Le cas de Marc",i:"Marc a fait une chute de moto : il ne peut plus bouger ses jambes. Rédige les trois étapes du raisonnement avec tes propres mots.",
 h(){return [["J’observe…",["vertebre","dos"],"J’observe sur la radio de Marc que les vertèbres du milieu du dos sont abîmées."],["Je sais…",["moelle","cerveau","muscle"],"Je sais que les vertèbres contiennent la moelle épinière, qui relie le cerveau aux muscles."],["J’en déduis…",["moelle","moteur","jambe"],"J’en déduis que la moelle épinière de Marc est endommagée : les messages moteurs n’arrivent plus aux muscles des jambes."]].map(([t,k,m])=>`<p><b>${t}</b><br><textarea rows="3" class="t3" data-all="1" data-k='${JSON.stringify(k)}' data-a="${esc(m)}" aria-label="${t}"></textarea></p>`).join("")}}
},
SETS:{1:[["flow","Circuit nerveux"],["body","Corps humain"]],2:[["sens","Les cinq sens"],["chef","Le musicien d’orchestre"]],3:[["qui","Qui fait quoi ?"],["marc","Cas de Marc"]]}};
