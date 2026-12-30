import { r, E, choix, but, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { G, R, plus, axe, tabVar } from "./outils.js";


const rel = (x) => x <= -1 ? 4 - .5 * (x + 1) ** 2 * 1.25 : x <= 3 ? 4 - 5 * ((x + 1) / 4) ** 2 * (3 - 2 * (x + 1) / 4) : -1 + 3 * ((x - 3) / 2) ** 2;
const rando = (p = {}) => ["repere", { x: [-4, 6], y: [-3, 5], h: 270, courbes: [], avant: (d) => { d.courbe((x) => (x <= -1 || x >= 3 ? rel(x) : NaN), G, [-3, 5], 3); d.courbe((x) => (x >= -1 && x <= 3 ? rel(x) : NaN), R, [-3, 5], 3); }, points: [{ nom: "M", x: -3, sur: rel, axe: "x", dom: [-3, 5], etiq: "" }], lecture: (s) => `$x = ${s.M.x}$, hauteur ${fr(s.M.y)}${s.M.x === -1 ? " : un sommet" : s.M.x === 3 ? " : un creux" : ""}`, ...p }];
const cl = (x) => x * (10 - x);
const enclos = ["repere", { x: [-1, 11], y: [-3, 28], gradY: 5, h: 270, courbes: [{ f: cl, dom: [0, 10] }], points: [{ nom: "x", x: 1, sur: cl, axe: "x", dom: [0, 10], etiq: "" }], plus: (d, s) => d.seg(s.x.x, 0, s.x.x, s.x.y, G, { "stroke-width": 3 }), lecture: (s) => `Largeur ${s.x.x} m, aire **${s.x.y} m²**` }];

export const intro = {
  pourquoi: "À vélo, tu veux savoir où ça monte, où ça descend, et quel est le point le plus haut. Avec une fonction, ce sont exactement les mêmes questions : où augmente le bénéfice ? Quel est son maximum ?",
  savoir: ["dire où une fonction est croissante ou décroissante ;", "lire et remplir un tableau de variations ;", "trouver un maximum ou un minimum."],
  avant: ["Lire une image sur une courbe.", r`Les intervalles : $[-1\,;3]$.`],
};
export const etapes = [
  ...partie("1. Monter et descendre", [
    { titre: "La randonnée", ...E("Avance toujours de gauche à droite. Vert : ça monte. Rouge : ça descend.", rando(), but("Amène le point sur le **sommet**.", (s) => s.M.x === -1, { M: { x: -1, y: 4 } }, "Le sommet est en $x = -1$, à la hauteur 4.")) },
    cours("Les mots", r`Sur $[-3\,;-1]$, la courbe monte : la fonction est **croissante**. Quand $x$ augmente, $f(x)$ augmente. L'ordre est gardé.` + "\n\n" + r`Sur $[-1\,;3]$, la courbe descend : la fonction est **décroissante**. Quand $x$ augmente, $f(x)$ diminue. L'ordre est inversé.` + "\n\nOn donne toujours les valeurs de $x$, lues sur l'axe **horizontal**."),
    { titre: "À toi", ...E("", rando(), choix("Sur quel intervalle la fonction est-elle de nouveau croissante ?", [r`$[3\,;5]$`, r`$[-1\,;2]$`, r`$[-3\,;5]$`], 0, "Après le creux en $x = 3$, la courbe remonte jusqu'à $x = 5$.", { 1: "On lit les $x$, pas les hauteurs." })) },
  ]),
  ...partie("2. Le tableau de variations", [
    cours("Le résumé d'une courbe", "En haut, les valeurs de $x$ où la fonction change de sens. En dessous, une flèche par morceau. Au bout des flèches, les hauteurs.\n\nLis : « de $-3$ à $-1$, $f$ monte de $1,5$ à $4$ ; puis elle descend jusqu'à $-1$ ; puis elle remonte à $2$ ».", tabVar([-3, -1, 3, 5], ["1,5", 4, -1, 2], [1, -1, 1])),
    { titre: "Remplir un tableau", ...E("$g$ passe par ces valeurs : $g(-2) = 0$, $g(1) = -4$, $g(4) = 3$, $g(6) = 1$. Entre ces points, elle ne change pas de sens.", tabVar([-2, 1, 4, 6], [0, -4, 3, 1], null, { nom: "g" }), but("Mets les flèches dans le bon sens.", (s) => s.f.join() === "-1,1,-1", { f: [-1, 1, -1] }, "De 0 à $-4$, ça descend. De $-4$ à 3, ça monte. De 3 à 1, ça descend.", "Compare les hauteurs aux deux bouts de chaque flèche.")) },
    { titre: "Comparer sans connaître la formule", ...E("Sur $[1\\,;4]$, $g$ est croissante : elle garde l'ordre.", tabVar([-2, 1, 4, 6], [0, -4, 3, 1], [-1, 1, -1], { nom: "g" }), choix("Compare $g(2)$ et $g(3)$.", ["$g(2) < g(3)$", "$g(2) > g(3)$", "On ne peut pas savoir"], 0, "2 et 3 sont tous les deux entre 1 et 4, où $g$ monte.")) },
    { titre: "Quand on ne sait pas", ...E("Avec le même tableau.", tabVar([-2, 1, 4, 6], [0, -4, 3, 1], [-1, 1, -1], { nom: "g" }), choix("Compare $g(-1)$ et $g(2)$.", ["On ne peut pas savoir", "$g(-1) < g(2)$", "$g(-1) > g(2)$"], 0, "$-1$ et $2$ sont de chaque côté du creux. $g(-1)$ est entre $-4$ et 0, $g(2)$ entre $-4$ et 3 : le tableau ne suffit pas.")) },
  ]),
  ...partie("3. Le plus haut, le plus bas", [
    cours("Maximum et minimum", "Le **maximum** est la plus grande hauteur atteinte. Le **minimum** est la plus petite. Ensemble, on les appelle les **extremums**.\n\nOn donne toujours deux nombres : « le maximum est **4**, atteint en $x = -1$ ».\n\n4 est une hauteur, $-1$ est l'endroit.", rando()),
    { titre: "À toi", ...E("", tabVar([-2, 1, 4, 6], [0, -4, 3, 1], [-1, 1, -1], { nom: "g" }), choix("Quel est le minimum de $g$ ?", ["$-4$, atteint en $1$", "$1$, atteint en $-4$", "$-2$", "$1$, atteint en $6$"], 0, "La plus petite hauteur du tableau est $-4$, sous le $x = 1$.", { 1: "Le minimum est une hauteur : on le lit au bout d'une flèche." })) },
    { titre: "Coincer les valeurs", ...E("Si le minimum est $-4$ et le maximum 3, toutes les hauteurs sont entre les deux.", null, choix(r`Que peut-on dire de $g(x)$ pour tout $x$ de $[-2\,;6]$ ?`, [r`$-4 \leqslant g(x) \leqslant 3$`, r`$0 \leqslant g(x) \leqslant 1$`, r`$-2 \leqslant g(x) \leqslant 6$`], 0, "On prend la plus petite et la plus grande valeur, pas les deux extrémités.")) },
  ]),
  ...partie("4. Chercher le meilleur", [
    { titre: "L'enclos le plus grand", ...E("Avec 20 m de grillage, un enclos rectangulaire de largeur $x$ a pour aire $x(10 - x)$. Déplace $x$.", enclos, but("Trouve la largeur qui donne l'aire la plus grande.", (s) => s.x.x === 5, { x: { x: 5, y: 25 } }, "Pour $x = 5$ m, l'aire est maximale : 25 m². Largeur 5, longueur 5 : c'est un carré.")) },
    exemple("Le prouver", "Montrer que l'aire ne dépasse jamais 25.", [["$25 - x(10 - x)$", "On regarde la différence avec 25."], ["$= 25 - 10x + x^2$", "On développe."], ["$= (x - 5)^2$", "On reconnaît un carré."], [r`$(x - 5)^2 \geqslant 0$`, r`Donc $x(10 - x) \leqslant 25$ pour tous les $x$.`], ["Égalité pour $x = 5$", "Le maximum est donc bien 25, atteint en 5."]]),
  ]),
];
export const defi = [E(r`**Défi.** $f$ est décroissante sur $[0\,;4]$ et croissante sur $[4\,;9]$. On sait que $f(4) = -2$, $f(0) = 1$ et $f(9) = 7$.`, null, choix("Quelle affirmation est forcément vraie ?", ["Le minimum de $f$ est $-2$", "Le maximum de $f$ est 1", "$f(3) < f(4)$"], 0, "Elle descend jusqu'en 4, puis elle remonte : le plus bas est $f(4) = -2$. Le maximum est 7."))];
export const fiche = {
  idee: "On parcourt la courbe de gauche à droite : elle monte, c'est croissant ; elle descend, c'est décroissant.",
  cours: [["Croissante", "Si $a < b$, alors $f(a) \\leqslant f(b)$ : l'ordre est gardé."], ["Décroissante", "Si $a < b$, alors $f(a) \\geqslant f(b)$ : l'ordre est inversé."], ["Tableau de variations", "En haut les $x$, en bas les flèches et les hauteurs."], ["Extremums", "Maximum : la plus grande hauteur. Minimum : la plus petite. On précise où ils sont atteints."]],
  methodes: [["Dresser un tableau de variations", ["Repère les $x$ où la courbe change de sens.", "Mets-les en haut, avec les deux bouts.", "Trace une flèche par morceau.", "Écris les hauteurs au bout des flèches."], ""], ["Comparer deux images avec un tableau", ["Vérifie que les deux $x$ sont sous la **même** flèche.", "Elle monte : même ordre. Elle descend : ordre inversé."], r`$g$ croissante sur $[1\,;4]$ : $g(2) < g(3)$.`]],
  pieges: [["Donner les intervalles avec les hauteurs.", "« Croissante sur... » se lit sur l'axe horizontal."], ["Confondre le maximum et l'endroit où il est atteint.", "« Le maximum est 4, atteint en $-1$ »."], ["Comparer des images de part et d'autre d'un sommet.", "Le tableau ne permet pas toujours de conclure."]],
  test: [["$f$ monte sur $[0\\,;5]$ : compare $f(1)$ et $f(4)$.", "$f(1) < f(4)$ (si elle monte strictement)"], ["Que lit-on au bout des flèches ?", "Les hauteurs, $f(x)$."], ["$f$ descend puis monte, avec un creux à 2 : qu'est-ce que 2 ?", "Le minimum."]],
};
export const cartes = [
  formule("Que veut dire « $f$ est croissante sur un intervalle » ?", "Quand $x$ augmente, $f(x)$ augmente\nL'ordre est gardé"),
  formule("Que veut dire « $f$ est décroissante » ?", "Quand $x$ augmente, $f(x)$ diminue\nL'ordre est inversé"),
  formule("Maximum d'une fonction : comment le dire ?", "« Le maximum est 4, atteint en $x = -1$ »\n4 : la hauteur. $-1$ : l'endroit"),
  methode("Dresser un tableau de variations", ["Je repère les $x$ où la courbe change de sens", "Je trace une flèche par morceau", "J'écris les hauteurs au bout des flèches"]),
];
export const retenir = ["Croissante : ça monte de gauche à droite, l'ordre est gardé.", "Décroissante : ça descend, l'ordre est inversé.", "Un extremum est une hauteur, atteinte en un certain $x$."];
export const labo = rando();
