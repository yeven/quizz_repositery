/* Page 3 : exemples hors cours (lésions et paralysies). Questions originales, inspirées des sources listées. */
const B3=["vertèbres","moelle épinière","nerfs moteurs","nerfs sensitifs","jambes","bras","paralysie","estomac","yeux","cœur"];
const P3=["Elle peut abîmer la moelle épinière qui se trouve à l’intérieur","Les messages moteurs ne passent plus par la moelle épinière lésée","Les messages sensitifs ne remontent plus correctement vers le cerveau","Les bras et les jambes sont paralysés (tétraplégie)","Les jambes sont paralysées mais les bras bougent (paraplégie)","On risque d’abîmer encore plus la moelle épinière","Par un message moteur qui descend par la moelle épinière puis par les nerfs","Les muscles élaborent eux-mêmes la commande","Seuls les bras sont touchés dans tous les cas","Le message nerveux passe par les os"];
const PAGE={n:2,titre:"Accidents et paralysies",sub:"Page 3 : de nouveaux exercices, avec des exemples qui ne viennent pas du cours de Loup.",
src:[["Pass-Education : Perturbations de la communication nerveuse, 4ème (exercices corrigés)","https://www.pass-education.fr/perturbations-de-la-communication-nerveuse-4eme-exercices-corriges-remediation-svt/"],
["Éduscol : conséquences de lésions de la moelle épinière sur le mouvement (séquence de 4ème)","https://eduscol.education.fr/document/18460/download"],
["Académie de La Réunion : cours de 4ème, accident et rupture de la moelle épinière","https://etab.ac-reunion.fr/wp-content/uploads/sites/149/2020/03/Travail%20SVT%20305%20Pour%203%20semaines%20(03-26-20-07-04-51).pdf"],
["Fondation Christopher & Dana Reeve : paraplégie et tétraplégie (guide en français)","https://www.christopherreeve.org/wp-content/uploads/2025/06/SCI-Tutorial-Intl_FR.pdf"]],
LV:[
{n:"Niveau 1 : QCM",m:"qcm",Q:[
["Quel organe du système nerveux est protégé par la colonne vertébrale ?",["La moelle épinière","Les yeux","Les oreilles","Le nez"],"La moelle épinière passe à l’intérieur des vertèbres."],
["Quels messages transportent les nerfs moteurs ?",["Ceux qui vont des centres nerveux vers les muscles","Ceux qui vont des yeux vers le cerveau","Ceux qui vont de la peau vers les os","Aucun message"],"Nerfs moteurs : centres nerveux vers muscles. Nerfs sensitifs : organes sensoriels vers centres nerveux."],
["Quels messages transportent les nerfs sensitifs ?",["Ceux qui vont des organes sensoriels vers les centres nerveux","Ceux qui vont du cerveau vers les muscles","Ceux qui vont des muscles vers les os","Ceux qui commandent les mouvements"],"Ils apportent l’information perçue vers le cerveau ou la moelle épinière."],
["Une lésion de la moelle épinière dans le bas du dos paralyse :",["Les jambes","Les yeux","Les oreilles","La langue"],"C’est la paraplégie : les jambes ne reçoivent plus les messages moteurs."],
["Une personne a peut-être la colonne vertébrale cassée. Que faut-il surtout éviter ?",["La déplacer","Appeler les secours","Rester près d’elle","La rassurer"],"Déplacer un blessé du dos peut abîmer davantage la moelle épinière."],
["Dans quel cas parle-t-on de tétraplégie ?",["Quand les bras et les jambes sont paralysés","Quand un seul doigt est paralysé","Quand on ne voit plus","Quand on a mal à la tête"],"La lésion se situe au niveau du cou (les cervicales)."],
["Que peut provoquer la destruction de la moelle épinière ?",["La perte de certains mouvements volontaires","La perte du goût","Un changement de couleur des yeux","Une croissance plus rapide"],"La destruction de la moelle épinière supprime certains mouvements."]]},
{n:"Niveau 2 : mots à choisir",m:"liste",B:B3,Q:[
["La colonne vertébrale est formée de …","vertèbres"],
["Les vertèbres protègent la …","moelle épinière"],
["Les … transportent les messages des centres nerveux vers les muscles.","nerfs moteurs"],
["Les … transportent les messages des organes sensoriels vers les centres nerveux.","nerfs sensitifs"],
["Dans une paraplégie, ce sont les … qui sont paralysées.","jambes"],
["Dans une tétraplégie, les jambes et les … sont paralysés.","bras"],
["Quand les messages moteurs n’arrivent plus aux muscles, il y a une …","paralysie"]]},
{n:"Niveau 3 : phrases à choisir",m:"liste",B:P3,Q:[
["Pourquoi la fracture d’une vertèbre est-elle grave ?",P3[0]],
["Pourquoi un blessé du dos ne bouge-t-il plus ses jambes ?",P3[1]],
["Pourquoi perd-il aussi des sensations sous la lésion ?",P3[2]],
["Que se passe-t-il quand la lésion est au niveau du cou (cervicales) ?",P3[3]],
["Que se passe-t-il quand la lésion est dans le bas du dos (lombaires) ?",P3[4]],
["Pourquoi ne faut-il pas bouger un blessé du dos en attendant les secours ?",P3[5]],
["Comment le cerveau commande-t-il un muscle de la jambe ?",P3[6]]]},
{n:"Niveau 4 : réponses courtes",m:"ecrit",Q:[
["Comment s’appelle la paralysie des jambes due à une lésion dans le bas du dos ?",["parapleg"],"La paraplégie"],
["Comment s’appelle la paralysie des bras et des jambes ?",["tetrapleg","quadripleg"],"La tétraplégie (ou quadriplégie)"],
["Quelle partie du squelette protège la moelle épinière ?",["colonne","vertebr"],"La colonne vertébrale (les vertèbres)"],
["Comment appelle-t-on les nerfs qui transportent les messages vers les muscles ?",["moteur"],"Les nerfs moteurs"],
["Quel type de message n’arrive plus aux muscles des jambes d’une personne paraplégique ?",["moteur"],"Le message moteur"],
["Quel est le rôle des vertèbres pour la moelle épinière ?",["protec","protege"],"Elles la protègent"],
["Que faut-il faire d’abord face à un blessé du dos : le déplacer ou appeler les secours ?",["secours","15","18","112","samu","pompier"],"Appeler les secours (15, 18 ou 112) et ne pas le déplacer"]]},
{n:"Niveau 5 : phrases à écrire",m:"ecrit",Q:[
["Explique pourquoi la fracture d’une vertèbre peut empêcher de bouger les jambes.",[["vertebr","colonne"],["moelle"],["message","moteur","muscle","jambe"]],"Une vertèbre fracturée peut léser la moelle épinière : les messages moteurs du cerveau n’atteignent plus les muscles des jambes.",1],
["Différencie la paraplégie et la tétraplégie.",[["parapleg"],["tetrapleg","quadripleg"],["bras"],["jambe"]],"Paraplégie : les jambes sont paralysées (lésion dans le bas du dos). Tétraplégie : les bras et les jambes sont paralysés (lésion au niveau du cou).",1],
["Un jeune plonge dans une piscine trop peu profonde et ne peut plus bouger ses jambes. Explique ce qui s’est passé.",[["colonne","vertebr","dos","cou"],["moelle"],["message","moteur","muscle","jambe"]],"Le choc a pu fracturer une vertèbre et léser la moelle épinière : les messages moteurs n’arrivent plus aux muscles des jambes.",1],
["Pourquoi une personne paraplégique ne ressent-elle plus certaines sensations sous sa lésion ?",[["sensitif","sensation","sensoriel","information"],["moelle"],["cerveau"]],"La moelle épinière lésée empêche les messages sensitifs de remonter jusqu’au cerveau.",1],
["Décris le trajet d’un message moteur du cerveau jusqu’à un muscle de la jambe.",[["cerveau"],["moelle"],["nerf"],["muscle"]],"Le cerveau élabore le message moteur ; il descend par la moelle épinière, puis les nerfs moteurs le conduisent jusqu’au muscle de la jambe.",1],
["Pourquoi ne faut-il pas déplacer un blessé de la colonne vertébrale en attendant les secours ?",[["moelle"],["abim","aggrav","lese","lesion","casse","paralys"]],"On risque d’abîmer encore plus la moelle épinière et de provoquer une paralysie.",1],
["Propose un geste de prévention pour protéger sa colonne vertébrale ou sa tête (route, sport, piscine).",["casque","ceinture","profond","prudence","plong","attach"],"Porter un casque (vélo, moto), boucler sa ceinture en voiture, ne pas plonger sans connaître la profondeur de l’eau."]]}
],
EX:{
g:{n:"Le message moteur",i:"Le cerveau commande un muscle de la jambe. Complète le trajet du message moteur.",
 h(){return FL(["Cerveau","Moelle épinière","Nerf moteur","Muscle de la jambe"],[],["Centre nerveux qui commande : ","Elle passe dans la colonne vertébrale : ","Le message circule dans un : ","Organe moteur qui réagit : "],["il élabore le message moteur","elle laisse passer le message","il conduit le message jusqu’au muscle","il se contracte"])}},
t:{n:"Où est la lésion ?",i:"Complète le tableau selon le niveau de la lésion de la moelle épinière.",
 h(){return TBL([["Lésion au niveau du cou : sont paralysés les","bras et jambes"],["… on parle alors de","tétraplégie"],["Lésion dans le bas du dos : sont paralysées les","jambes"],["… on parle alors de","paraplégie"]],["bras et jambes","jambes","tétraplégie","paraplégie"])}},
m:{n:"Sensitif ou moteur ?",i:"Complète chaque ligne avec le bon mot.",
 w:["message sensitif","message moteur","nerf moteur","nerf sensitif","centre nerveux","organe moteur","organe sensoriel"],
 h(){return TBL([["Message qui va de la peau vers le cerveau","message sensitif"],["Message qui va du cerveau vers le muscle","message moteur"],["Nerf qui conduit le message vers le muscle","nerf moteur"],["Nerf qui conduit le message de l’œil vers le cerveau","nerf sensitif"]],this.w)}},
p:{n:"Après le plongeon",i:"Un jeune a plongé dans une piscine trop peu profonde : il bouge encore ses bras mais plus ses jambes. Complète l’explication.",
 w:["vertèbre","moelle épinière","moteurs","cerveau","jambes","sensitifs","bras","yeux"],
 h(){const a=this.w,l=this.w;return `<p class="phrase">La radio montre une ${S(a[0],[],l)} fracturée dans le bas du dos. La ${S(a[1],[],l)} est lésée. Les messages ${S(a[2],[],l)} ne passent plus du ${S(a[3],[],l)} vers les ${S(a[4],[],l)}.</p>`}},
q:{n:"Qui suis-je ?",i:"Lis chaque définition, puis écris de quoi il s’agit.",
 h(){return CARDS([["Je suis un ensemble d’os qui protège la moelle épinière.","la colonne vertébrale",["colonne","vertebr","rachis"]],["Je transporte les messages des centres nerveux vers les muscles.","un nerf moteur",["moteur"]],["Je transporte les messages des organes sensoriels vers les centres nerveux.","un nerf sensitif",["sensitif"]],["Je suis la paralysie des jambes due à une lésion dans le bas du dos.","la paraplégie",["parapleg"]]])}},
r:{n:"Le cas du plongeur",i:"Un jeune a plongé dans une piscine trop peu profonde. La radio montre une vertèbre du cou fracturée. Il ne peut plus bouger ni ses bras ni ses jambes. Rédige le raisonnement.",
 h(){return TA([["J’observe…",[["vertebr","cou","cervical"],["bras","jambe"]],"J’observe sur la radio qu’une vertèbre du cou est fracturée et que le jeune ne bouge plus ses bras ni ses jambes."],["Je sais…",[["moelle"],["cerveau"],["muscle"]],"Je sais que les vertèbres contiennent la moelle épinière, qui relie le cerveau aux muscles."],["J’en déduis…",[["moelle"],["moteur"],["bras"],["jambe"]],"J’en déduis que sa moelle épinière est lésée au niveau du cou : les messages moteurs n’arrivent plus aux muscles des bras et des jambes (tétraplégie)."]])}}
},
SETS:{1:[["g","Le message moteur"],["t","Où est la lésion ?"]],2:[["m","Sensitif ou moteur ?"],["p","Après le plongeon"]],3:[["q","Qui suis-je ?"],["r","Le cas du plongeur"]]}};
