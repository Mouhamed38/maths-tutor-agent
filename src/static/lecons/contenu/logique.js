import { r, E, choix, but, tri, paires, pas, memes, partie, exemple, cours, formule, methode } from "../dsl.js";
import { V, B, G, O, venn } from "./outils.js";


const z = (s, l) => memes(s.z, l);
const animaux = venn({ nA: "vole", nB: "oiseau", el: { A: "mouche", AB: "moineau", B: "autruche", 0: ["chat"] } });
const poupee = ["libre", { w: 360, h: 190, init: { x: 14, y: 176 }, dessine: (sc, s, x) => {
  const rect = s.x > 30 && s.x < 330 && s.y > 20 && s.y < 175, ca = (s.x - 215) ** 2 + (s.y - 100) ** 2 < 55 ** 2;
  sc.rect(30, 20, 300, 155, "rgba(154,143,255,.12)", { rx: 16, stroke: V, "stroke-width": 2 }); sc.rond(215, 100, 55, "rgba(53,211,153,.18)", { stroke: G, "stroke-width": 2 }); sc.txt(85, 42, "rectangles", V, { "font-weight": 700 }); sc.txt(215, 104, "carrés", G, { "font-weight": 700 });
  sc.poignee("m", s.x, s.y, (u, v) => { x.s.x = Math.min(350, Math.max(8, Math.round(u))); x.s.y = Math.min(184, Math.max(8, Math.round(v))); x.touche(); }, { c: O, nom: "Ma figure" });
  x.lire(`Ma figure : carré ? **${ca ? "oui" : "non"}**. Rectangle ? **${rect ? "oui" : "non"}**.`);
} }];

export const intro = {
  pourquoi: "« S'il pleut, je prends mon parapluie. » Je prends mon parapluie : est-ce qu'il pleut ? Pas forcément ! Bien raisonner, c'est savoir ce qu'on a le droit de conclure. C'est ce qui fait la différence entre « je crois » et « j'ai prouvé ».",
  savoir: ["utiliser « et », « ou » et « non » ;", "manier « si... alors », la réciproque et la contraposée ;", "prouver qu'une phrase est fausse, ou vraie."],
  avant: ["Un nombre pair est un multiple de 2.", "Un ensemble est un groupe d'objets. $x \\in A$ se lit « x appartient à A »."],
};
export const etapes = [
  ...partie("1. Et, ou, non", [
    { titre: "Ranger des animaux", ...E("Le cercle de gauche : ce qui vole. Celui de droite : les oiseaux.", animaux, but("Allume la zone de ce qui vole **et n'est pas** un oiseau.", (s) => z(s, ["A"]), { z: ["A"] }, "La mouche vole, mais n'est pas un oiseau. L'autruche est un oiseau qui ne vole pas.")) },
    cours("Le sens précis", "Une phrase dont on peut dire si elle est vraie ou fausse s'appelle une **proposition**.\n\n**P et Q** est vraie quand les deux sont vraies.\n\n**P ou Q** est vraie quand **au moins une** des deux est vraie. Les deux à la fois, c'est permis.\n\n**non P** est vraie quand P est fausse."),
    { titre: "Dire le contraire", ...E("Le contraire de « il est grand **et** fort » : il suffit qu'une des deux qualités manque.", null, paires("Associe chaque phrase à sa négation.", [["$x > 3$", r`$x \leqslant 3$`], ["$x = 0$ ou $y = 0$", r`$x \neq 0$ et $y \neq 0$`], ["Tous les élèves sont là", "Au moins un élève est absent"], ["$x > 1$ et $x < 5$", r`$x \leqslant 1$ ou $x \geqslant 5$`]], "La négation échange « et » avec « ou », et « tous » avec « au moins un ».")) },
  ]),
  ...partie("2. Pour tous, ou au moins un", [
    { titre: "Un seul suffit", ...E("Quelqu'un affirme : « **Tous** les nombres premiers sont impairs. » Un nombre premier se divise seulement par 1 et par lui-même.", null, choix("Comment montrer que c'est faux ?", ["Avec un exemple : 2 est premier et pair", "En vérifiant 3, 5, 7, 11", "On ne peut pas"], 0, "Un seul cas qui ne marche pas détruit un « tous ». Cela s'appelle un **contre-exemple**.", { 1: "Ces exemples marchent, ils ne montrent pas que c'est faux." })) },
    cours("Prouver ou contredire", "Une phrase qui commence par « **pour tout** » (tous, chaque, un quelconque) :\n\nfausse ? Un seul **contre-exemple** suffit ;\n\nvraie ? Mille exemples ne suffisent pas, il faut un raisonnement avec un nombre quelconque, une lettre.\n\nUne phrase avec « **il existe** » (au moins un) : pour la prouver, un seul exemple suffit."),
    { titre: "À toi", ...E("« Pour tout nombre réel $x$, $x^2 \\geqslant x$. »", null, choix("Trouve un contre-exemple.", ["$x = 0,5$", "$x = 2$", "$x = -1$", "$x = 1$"], 0, "$0,5^2 = 0,25$, et 0,25 est plus petit que 0,5. Pour les autres, l'inégalité est vraie.", { 3: "$1 \\geqslant 1$ est vrai." })) },
  ]),
  ...partie("3. Si... alors", [
    { titre: "Des ensembles l'un dans l'autre", ...E("« **Si** une figure est un carré, **alors** c'est un rectangle. » Déplace le point orange : impossible d'être dans les carrés sans être dans les rectangles.", poupee, but("Trouve une figure qui est un rectangle, mais pas un carré.", (s) => s.x > 30 && s.x < 330 && s.y > 20 && s.y < 175 && (s.x - 215) ** 2 + (s.y - 100) ** 2 >= 55 ** 2, { x: 90, y: 110 }, "Elle existe ! Donc la phrase dans l'autre sens, « si c'est un rectangle, alors c'est un carré », est **fausse**.", "Reste dans le grand cadre, hors du rond.") ) },
    cours("Trois phrases à ne pas confondre", r`« Si P, alors Q » s'écrit $P \Rightarrow Q$ et se lit « P implique Q ».` + "\n\n" + r`La **réciproque** échange les deux : « si Q, alors P ». Elle peut être fausse, même quand la première est vraie.` + "\n\n" + r`La **contraposée** : « si non Q, alors non P ». Elle dit **exactement la même chose** que la première.` + "\n\n" + r`Quand $P \Rightarrow Q$ et sa réciproque sont vraies, P et Q sont **équivalentes** : $P \Leftrightarrow Q$, « P si et seulement si Q ».`),
    { titre: "S'y retrouver", ...E("La phrase de départ, vraie : « **Si** je suis à Lyon, **alors** je suis en France. »", null, paires("Associe.", [["Si je suis en France, alors je suis à Lyon", "réciproque : fausse"], ["Si je ne suis pas en France, alors je ne suis pas à Lyon", "contraposée : vraie"], ["Je suis à Lyon et pas en France", "négation : impossible"]], "Je peux être à Paris : la réciproque est fausse. Mais hors de France, je ne peux pas être à Lyon.")) },
    { titre: "Implication ou équivalence ?", ...E("Demande-toi si la réciproque est vraie aussi.", null, tri("Range ces phrases vraies.", ["Seulement dans un sens", "Dans les deux sens"], [["Si $x = 3$, alors $x^2 = 9$", 0], ["Si $2x = 6$, alors $x = 3$", 1], ["Si $n$ est multiple de 6, alors $n$ est pair", 0], ["Si un triangle est rectangle, alors l'égalité de Pythagore est vraie", 1]], "$x^2 = 9$ est vrai aussi pour $x = -3$. Et 4 est pair sans être multiple de 6.")) },
  ]),
  ...partie("4. Trois façons de prouver", [
    exemple("Cas par cas", "Prouver que $n^2 + n$ est pair pour tout entier $n$. On écrit $n^2 + n = n(n + 1)$.", [["Si $n$ est pair", "Alors $n(n + 1)$ est un multiple de $n$, donc de 2. C'est pair."], ["Si $n$ est impair", "Alors $n + 1$ est pair, et le produit est pair."], ["Tout entier est pair ou impair", "On a vu **tous** les cas : c'est prouvé. C'est une **disjonction des cas**."]]),
    exemple("Par l'absurde", "Prouver qu'il n'existe pas de plus grand nombre entier.", [["Supposons qu'il existe : appelons-le $N$", "On fait semblant de croire le contraire."], ["$N + 1$ est un entier, et $N + 1 > N$", "On raisonne normalement."], ["C'est impossible, $N$ devait être le plus grand", "On tombe sur une contradiction."], ["Il n'existe pas de plus grand entier", "L'idée de départ était donc fausse."]]),
    { titre: "Par la contraposée", ...E("On veut prouver : « si $n^2$ est impair, alors $n$ est impair ».", null, choix("Quelle phrase peut-on prouver à la place ?", ["Si $n$ est pair, alors $n^2$ est pair", "Si $n$ est impair, alors $n^2$ est impair", "Si $n^2$ est pair, alors $n$ est pair"], 0, r`Et c'est facile : $n = 2k$ donne $n^2 = 4k^2 = 2 \times 2k^2$, qui est pair.`, { 1: "Ça, c'est la réciproque." })) },
  ]),
];
export const defi = [E("**Défi.** Quatre cartes sont sur la table : **A**, **B**, **4**, **7**. Chaque carte a une lettre d'un côté et un nombre de l'autre. On affirme : « si une carte a une voyelle, alors son nombre est pair ».", null, choix("Quelles cartes retourner pour vérifier ?", ["A et 7", "A et 4", "Seulement A", "Toutes"], 0, "A : son nombre doit être pair. 7 : s'il y a une voyelle derrière, la règle est fausse, c'est la contraposée. Derrière 4, tout est permis.", { 1: "Derrière 4, une consonne ne contredit rien." }))];
export const fiche = {
  idee: "Bien raisonner, c'est savoir ce que chaque phrase permet de conclure, et ce qu'elle ne permet pas.",
  cours: [["Et, ou, non", "« P et Q » : les deux. « P ou Q » : au moins une. La négation échange « et » et « ou »."], ["Implication", r`$P \Rightarrow Q$ : si P est vraie, alors Q est vraie.`], ["Réciproque", r`$Q \Rightarrow P$. À vérifier à part.`], ["Contraposée", "« Si non Q, alors non P » : elle a le même sens que l'implication."], ["Équivalence", r`$P \Leftrightarrow Q$ : vraie dans les deux sens.`], ["Contre-exemple", "Un seul cas suffit à prouver qu'un « pour tout » est faux."]],
  methodes: [["Prouver « pour tout »", ["Prends une lettre, pas un exemple.", "Raisonne avec elle.", "Ou bien sépare en cas qui couvrent toutes les possibilités."], "Tout entier est pair ou impair."], ["Raisonner par l'absurde", ["Suppose que la phrase est fausse.", "Raisonne jusqu'à une impossibilité.", "Conclus que la phrase est vraie."], ""]],
  pieges: [["Croire la réciproque sans la vérifier.", "« Si carré, alors rectangle » est vraie. L'inverse est faux."], ["Prouver avec trois exemples.", "Des exemples ne prouvent pas un « pour tout »."], ["Négation de « tous » : « aucun ».", "C'est « au moins un ne... pas »."]],
  test: [["Contraposée de « s'il pleut, je reste » ?", "Si je ne reste pas, il ne pleut pas."], ["Négation de « $x > 2$ et $y > 2$ » ?", r`$x \leqslant 2$ ou $y \leqslant 2$`], ["Contre-exemple à « tout multiple de 3 est impair » ?", "6"]],
};
export const cartes = [
  formule("Réciproque et contraposée de « si P, alors Q »", "Réciproque : si Q, alors P (pas toujours vraie)\nContraposée : si non Q, alors non P (toujours le même sens)"),
  formule("Comment montrer qu'un « pour tout » est faux ?", "Avec un seul contre-exemple"),
  formule("Négation de « P et Q »", "non P **ou** non Q"),
  formule(r`Que veut dire $P \Leftrightarrow Q$ ?`, "P et Q sont équivalentes : si P alors Q, et si Q alors P"),
  methode("Raisonner par l'absurde", ["Je suppose que la phrase est fausse", "Je raisonne jusqu'à une contradiction", "Je conclus qu'elle est vraie"]),
];
export const retenir = ["Un contre-exemple suffit pour contredire un « pour tout ».", "La réciproque n'est pas toujours vraie.", "La contraposée dit la même chose que la phrase de départ."];
export const labo = poupee;
