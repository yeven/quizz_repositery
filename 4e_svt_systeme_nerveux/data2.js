/* Page 2 : exemples hors cours (sécurité routière). Questions originales, inspirées des sources listées. */
const B2=["stimulus","yeux","sensitif","cerveau","moteur","muscles","temps de réaction","oreilles","estomac","cœur"];
const P2=["Elle continue d’avancer pendant le temps de réaction","Il augmente : le conducteur réagit moins vite","La distance de réaction augmente quand l’alcoolémie augmente","En multipliant la vitesse par le temps de réaction","Il est déconcentré : son attention n’est plus sur la route","La distance de réaction plus la distance de freinage","Le temps de réaction s’améliore pour les tâches habituelles","Le temps de réaction diminue quand on est fatigué","La voiture s’arrête dès que le conducteur voit l’obstacle","Le message nerveux met plusieurs minutes à circuler"];
const R2=["La lumière du feu rouge","Les yeux","Message sensitif","Cerveau","Message moteur","Muscles de la jambe"];
const PAGE={n:1,titre:"Sur la route : le temps de réaction",sub:"Page 2 : de nouveaux exercices, avec des exemples qui ne viennent pas du cours de Loup.",
src:[["Académie de La Réunion : « Boire ou conduire, il faut choisir » (banque de situations, 4ème)","https://ac-reunion.fr/media/30603/download"],
["DNB 2017, sujet zéro maths-sciences (Éduscol, via l’Académie de Grenoble) : distance de réaction et alcoolémie","https://formation3.web.ac-grenoble.fr/sites/default/files/media-d7/dnb_2017_sujet_zero_mathssciences3_msvtt_563816.pdf"],
["Pass-Education : Perturbations de la communication nerveuse, 4ème (fatigue du conducteur)","https://www.pass-education.fr/perturbations-de-la-communication-nerveuse-4eme-exercices-corriges-remediation-svt/"]],
LV:[
{n:"Niveau 1 : QCM",m:"qcm",Q:[
["Un conducteur voit un feu passer au rouge. Quel est le stimulus ?",["La lumière rouge du feu","Le freinage de la voiture","La pédale de frein","Les muscles de sa jambe"],"Le stimulus est l’information extérieure détectée par un organe sensoriel."],
["Quel organe sensoriel détecte le feu rouge ?",["Les yeux","Les oreilles","La peau","Le nez"],"La lumière est détectée par les yeux (la vue)."],
["Quels organes moteurs appuient sur la pédale de frein ?",["Les muscles de la jambe","Les yeux","Le cerveau","Les nerfs sensitifs"],"Les muscles se contractent pour exécuter le mouvement."],
["En conditions normales, quel est le temps de réaction moyen d’un conducteur ?",["Environ 1 seconde","Environ 1 minute","Environ 0,01 seconde","Environ 10 secondes"],"La durée moyenne est d’environ une seconde ; l’alcool, même en petite quantité, l’allonge."],
["Que fait la voiture pendant le temps de réaction du conducteur ?",["Elle continue d’avancer","Elle s’arrête tout de suite","Elle recule","Elle ralentit toute seule"],"Le conducteur n’a pas encore freiné : la voiture parcourt une distance avant le début du freinage."],
["Laquelle de ces situations allonge le temps de réaction ?",["Regarder son téléphone en conduisant","Être bien reposé","Regarder la route","Garder les mains sur le volant"],"La déconcentration allonge le temps de réaction."],
["Combien font 36 km/h en m/s ?",["10 m/s","36 m/s","129,6 m/s","3,6 m/s"],"Pour passer de km/h à m/s, on divise par 3,6 : 36 ÷ 3,6 = 10."]]},
{n:"Niveau 2 : mots à choisir",m:"liste",B:B2,Q:[
["Le feu rouge est le … du conducteur.","stimulus"],
["Le conducteur détecte le feu avec ses …","yeux"],
["Les yeux envoient un message … au cerveau.","sensitif"],
["Le … du conducteur élabore la commande de freinage.","cerveau"],
["Le message … descend par la moelle épinière vers la jambe.","moteur"],
["Les … de la jambe se contractent pour appuyer sur la pédale.","muscles"],
["Le temps qui sépare la vue du feu rouge du début du freinage est le …","temps de réaction"]]},
{n:"Niveau 3 : phrases à choisir",m:"liste",B:P2,Q:[
["Pourquoi la voiture parcourt-elle une distance avant même que le conducteur freine ?",P2[0]],
["Que provoque la fatigue sur le temps de réaction ?",P2[1]],
["À 50 km/h, que montrent les mesures de distance de réaction pour 0, 0,5 puis 0,8 g/L d’alcool dans le sang (14 m, 22 m, 26 m) ?",P2[2]],
["Comment calcule-t-on la distance parcourue pendant le temps de réaction ?",P2[3]],
["Un conducteur regarde son téléphone. Pourquoi réagit-il moins vite ?",P2[4]],
["De quoi est composée la distance d’arrêt d’un véhicule ?",P2[5]],
["Pourquoi un conducteur qui fait un trajet habituel peut-il réagir plus vite ?",P2[6]]]},
{n:"Niveau 4 : réponses courtes",m:"ecrit",Q:[
["Quel organe sensoriel utilise un conducteur pour voir un obstacle ?",["yeux","oeil"],"Les yeux"],
["Convertis 36 km/h en m/s (écris ton calcul).",["10","3.6","3600"],"36 ÷ 3,6 = 10 m/s (ou 36 000 m ÷ 3 600 s = 10 m/s)"],
["Un conducteur roule à 20 m/s. Quelle distance parcourt-il pendant un temps de réaction de 1 s ?",["20"],"20 × 1 = 20 m"],
["Quel centre nerveux élabore la commande de freinage ?",["cerveau","encephale"],"Le cerveau"],
["Cite un facteur qui allonge le temps de réaction d’un conducteur.",["fatigu","alcool","telephone","portable","deconcentr","distrait","drogue","medicament","sommeil"],"La fatigue, l’alcool, le téléphone ou toute déconcentration"],
["Comment s’appelle le message envoyé par les yeux au cerveau ?",["sensitif"],"Le message (nerveux) sensitif"],
["Quels organes moteurs appuient sur la pédale de frein ?",["muscle","jambe","pied"],"Les muscles de la jambe (ou du pied)"]]},
{n:"Niveau 5 : phrases à écrire",m:"ecrit",Q:[
["Explique pourquoi un conducteur fatigué met plus de temps à s’arrêter.",[["reaction","reagit","reagi"],["distance","plus loin","augment","allong","plus long"]],"La fatigue allonge son temps de réaction : la voiture parcourt une plus grande distance avant qu’il ne commence à freiner.",1],
["Décris le trajet du message nerveux entre la vue du feu rouge et le freinage.",[["yeux","oeil","sensoriel","vue"],["sensitif"],["cerveau"],["moteur"],["muscle","jambe","pied"]],"La lumière est détectée par les yeux, qui envoient un message sensitif au cerveau ; le cerveau élabore une commande, le message moteur descend par la moelle épinière jusqu’aux muscles de la jambe.",1],
["À 50 km/h (environ 14 m/s), calcule la distance parcourue pendant un temps de réaction de 1 s, puis de 1,5 s. Écris tes calculs.",[["14","13.9"],["21","20.8","20.9","20.85"]],"14 × 1 = 14 m, puis 14 × 1,5 = 21 m (environ).",1],
["À 50 km/h, la distance de réaction passe de 14 m (0 g/L d’alcool) à 22 m (0,5 g/L) puis 26 m (0,8 g/L), alors que la distance de freinage reste de 16 m. Que conclus-tu sur l’effet de l’alcool ?",[["reaction"],["augment","allong","plus","grand","hausse"]],"L’alcool augmente la distance de réaction (donc le temps de réaction) mais ne change pas la distance de freinage : la distance d’arrêt augmente.",1],
["Un conducteur discute au téléphone. Explique, avec les mots du cours, pourquoi le risque d’accident augmente.",[["deconcentr","distrait","attention"],["reaction"],["distance","frein","arret"]],"Il est déconcentré : son temps de réaction augmente, donc la voiture parcourt une plus grande distance avant qu’il ne freine.",1],
["Explique pourquoi le cerveau est indispensable pour freiner à un feu rouge.",[["cerveau"],["commande","message moteur","ordre","elabor","analys"]],"Le cerveau reçoit le message sensitif des yeux, l’analyse et élabore la commande (message moteur) envoyée aux muscles.",1],
["Explique ce qu’est le temps de réaction et pourquoi il est important pour la sécurité routière.",[["perception","stimulus","voit","percoit"],["action","frein","reagit"],["distance","accident","arret","securite"]],"C’est le temps entre la perception du stimulus et l’action ; pendant ce temps le véhicule continue d’avancer, donc plus il est long, plus la distance d’arrêt augmente.",1]]}
],
EX:{
a:{n:"Le feu rouge",i:"Un conducteur voit un feu passer au rouge et freine. Complète le trajet du message nerveux.",
 h(){return FL(R2,[],["Stimulus : ","Organe sensoriel : ","Message vers le cerveau : ","Centre nerveux : ","Message vers le muscle : ","Organe moteur : "],["information extérieure","il détecte le stimulus","il monte par les nerfs","il élabore la commande","il descend par la moelle","il appuie sur la pédale"])}},
b:{n:"La distance d’arrêt",i:"Complète le schéma de la distance nécessaire pour s’arrêter.",
 h(){const l=["Distance de réaction","Distance de freinage","Distance d’arrêt"];return `<div class="flow"><div class="box">Distance parcourue pendant le temps de réaction : ${S(l[0],[],l)}</div><div class="arr" aria-hidden="true">+</div><div class="box">Distance parcourue pendant le freinage : ${S(l[1],[],l)}</div><div class="arr" aria-hidden="true">=</div><div class="box">Distance totale pour s’arrêter : ${S(l[2],[],l)}</div></div>`}},
c:{n:"La distance en 1 seconde",i:"Pour passer de km/h à m/s, on divise par 3,6. Quelle distance la voiture parcourt-elle pendant un temps de réaction de 1 s ?",
 w:["10 m","20 m","25 m","30 m","15 m","5 m","40 m","100 m"],
 h(){return TBL([["À 36 km/h","10 m"],["À 72 km/h","20 m"],["À 90 km/h","25 m"],["À 108 km/h","30 m"],["À 54 km/h","15 m"]],this.w)}},
d:{n:"L’effet de l’alcool",i:"À 50 km/h, on a mesuré ces distances. Distance d’arrêt = distance de réaction + distance de freinage. Complète la distance d’arrêt.",
 w:["30 m","38 m","42 m","36 m","44 m","16 m"],
 h(){return TBL([["0 g/L d’alcool : réaction 14 m + freinage 16 m","30 m"],["0,5 g/L : réaction 22 m + freinage 16 m","38 m"],["0,8 g/L : réaction 26 m + freinage 16 m","42 m"]],this.w)}},
e:{n:"Le klaxon",i:"Un cycliste entend un klaxon derrière lui et freine. Écris les 6 étapes du trajet, dans l’ordre.",
 h(){const K=[["klaxon","bruit","son"],["oreille"],["sensitif"],["cerveau","moelle","centre"],["moteur"],["muscle","main","bras","jambe"]];return FL(["le klaxon","les oreilles","message sensitif","cerveau","message moteur","muscles"],K,["Étape 1 : ","Étape 2 : ","Étape 3 : ","Étape 4 : ","Étape 5 : ","Étape 6 : "])}},
f:{n:"Les calculs",i:"Écris le résultat de chaque calcul.",
 h(){return TBL([["72 km/h en m/s","20 m/s",["20"]],["25 m/s en km/h","90 km/h",["90"]],["Distance parcourue en 1,5 s à 20 m/s","30 m",["30"]]],[])}}
},
SETS:{1:[["a","Le feu rouge"],["b","La distance d’arrêt"]],2:[["c","La distance en 1 s"],["d","L’effet de l’alcool"]],3:[["e","Le klaxon"],["f","Les calculs"]]}};
