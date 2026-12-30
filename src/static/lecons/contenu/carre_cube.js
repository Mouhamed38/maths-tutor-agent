import { r, E, choix, but, tri, paires, ordre, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, TRAIT, plus, axe, tabVar } from "./outils.js";


const co = (v) => (v < 0 ? `(${fr(v)})` : fr(v));
const deuxPts = (f, nom, p) => ["repere", { h: 290, courbes: [{ f }], points: [{ nom: "a", x: p.a, sur: f, axe: "x", dom: p.dom, c: B }, { nom: "b", x: p.b, sur: f, axe: "x", dom: p.dom, c: O }], plus: (d, s) => { for (const [q, c] of [[s.a, B], [s.b, O]]) { d.seg(q.x, 0, q.x, q.y, c, { "stroke-dasharray": "4 4" }); d.seg(0, q.y, q.x, q.y, c, { "stroke-dasharray": "4 4" }); } }, lecture: (s) => { const o = (u, v) => (u < v ? "<" : u > v ? ">" : "="); return `$${fr(s.a.x)} ${o(s.a.x, s.b.x)} ${fr(s.b.x)}$ et $${nom(co(s.a.x))} ${o(s.a.y, s.b.y)} ${nom(co(s.b.x))}$`; }, x: p.x, y: p.y, gradY: p.gradY, pas: p.pas }];
const carre = deuxPts((x) => x * x, (v) => v + "^2", { a: 1, b: 2, dom: [-3, 3], x: [-3.5, 3.5], y: [-1, 10] });
const cube = deuxPts((x) => x ** 3, (v) => v + "^3", { a: -1, b: 1, dom: [-2, 2], x: [-2.6, 2.6], y: [-9, 9], gradY: 2 });
const vabs = ["repere", { x: [-5, 5], y: [-1, 6], h: 260, courbes: [{ f: Math.abs }], points: [{ nom: "x", x: -4, sur: Math.abs, axe: "x", etiq: "" }], plus: (d, s) => { d.seg(s.x.x, 0, s.x.x, s.x.y, G, { "stroke-width": 3 }); d.seg(0, 0, s.x.x, 0, G, { "stroke-width": 3 }); }, lecture: (s) => `$|${s.x.x}| = ${s.x.y}$ : la hauteur est la distance à 0` }];
const trois = ["repere", { x: [-.1, 1.6], y: [-.2, 2], grad: .5, h: 290, init: { x: 5 }, curseurs: { x: { nom: "$x$", min: 0, max: 15, pas: 5, fmt: (v) => fr(v / 10) } }, courbes: [{ f: (x) => x, c: B, dom: [0, 1.6] }, { f: (x) => x * x, c: V, dom: [0, 1.6] }, { f: (x) => x ** 3, c: O, dom: [0, 1.6] }], plus: (d, s) => { const u = s.x / 10; d.seg(u, 0, u, 2, TRAIT, { "stroke-dasharray": "4 4" }); d.pt(u, u, "", B); d.pt(u, u * u, "", V); d.pt(u, u ** 3, "", O); }, lecture: (s) => { const u = s.x / 10; return `$x = ${fr(u)}$ (bleu), $x^2 = ${fr(u * u)}$ (violet), $x^3 = ${fr(u ** 3, 3)}$ (orange)`; } }];

export const intro = {
  pourquoi: "Un carré deux fois plus large a une aire quatre fois plus grande. Un cube deux fois plus large a un volume huit fois plus grand. Pour comprendre ces comportements, on étudie trois fonctions modèles qu'on retrouvera partout.",
  savoir: ["reconnaître les courbes de $x^2$, $x^3$ et $|x|$ ;", "dire où ces fonctions montent et descendent ;", "comparer deux carrés ou deux cubes sans calculer."],
  avant: [r`$(-3)^2 = (-3) \times (-3) = 9$`, "Une courbe rassemble les points $(x\\,;f(x))$.", "$|x|$ est la distance entre $x$ et 0."],
};
export const etapes = [
  ...partie("1. La fonction carré", [
    { titre: "Remplir le tableau", ...E("On prend un nombre et on le multiplie par lui-même : $f(x) = x^2$.", null, paires("Associe chaque nombre à son carré.", [["$3$", "$9$"], ["$-2$", "$4$"], ["$0$", "$0$"], ["$-5$", "$25$"]], "Moins fois moins donne plus : un carré n'est jamais négatif.")) },
    { titre: "La courbe", ...E("En plaçant tous les points, on obtient cette courbe en forme de U. On l'appelle une **parabole**. Promène $a$ et $b$ dessus.", carre, choix("Que fait la courbe de gauche à droite ?", ["Elle descend jusqu'à 0, puis elle monte", "Elle monte tout le temps", "Elle monte jusqu'à 0, puis elle descend"], 0, r`On dit que la fonction est **décroissante** avant 0, puis **croissante** après 0. Le point le plus bas s'appelle le **sommet**.`)) },
    cours("Comparer deux carrés", "**Pour des nombres positifs**, la fonction monte : elle **garde l'ordre**. $2 < 3$ donne $2^2 < 3^2$.\n\n**Pour des nombres négatifs**, la fonction descend : elle **inverse l'ordre**. $-3 < -2$ donne $(-3)^2 > (-2)^2$, c'est-à-dire $9 > 4$.", carre),
    { titre: "À toi", ...E("Ne calcule pas les carrés. Place les nombres sur la courbe, dans ta tête.", null, choix("Compare $(-1,7)^2$ et $(-1,2)^2$.", ["$(-1,7)^2 > (-1,2)^2$", "$(-1,7)^2 < (-1,2)^2$", "On ne peut pas savoir"], 0, "$-1,7 < -1,2$, et tous deux sont négatifs : l'ordre est inversé. $-1,7$ est plus loin de 0, son carré est plus grand.")) },
    exemple("Pourquoi elle monte après 0 ?", r`Prenons deux nombres positifs avec $a < b$, et comparons $a^2$ et $b^2$.`, [["$b^2 - a^2$", "Pour comparer, on regarde le signe de la différence."], ["$= (b - a)(b + a)$", "C'est la différence de deux carrés."], ["$b - a > 0$", "Car $a < b$."], ["$b + a > 0$", "Car ils sont positifs, et $b$ n'est pas nul."], ["$b^2 - a^2 > 0$, donc $a^2 < b^2$", "Le produit de deux nombres positifs est positif. L'ordre est gardé : la fonction est croissante."]]),
  ]),
  ...partie("2. La fonction cube", [
    { titre: "Trois fois le même", ...E(r`$x^3 = x \times x \times x$. Attention au signe : $(-2)^3 = 4 \times (-2) = -8$.`, cube, choix("Que fait la courbe de gauche à droite ?", ["Elle monte tout le temps", "Elle descend puis elle monte", "Elle descend tout le temps"], 0, r`La fonction cube est croissante sur $\mathbb R$ : elle **garde toujours l'ordre**. Et un cube peut être négatif.`)) },
    { titre: "À toi", ...E("", null, tri("Vrai ou faux ?", ["Vrai", "Faux"], [["$(-4)^3 < (-3)^3$", 0], ["$(-4)^2 < (-3)^2$", 1], ["$(-1)^3 = 1$", 1], ["$1,2^3 < 1,3^3$", 0]], "$-64 < -27$ est vrai : le cube garde l'ordre. $16 < 9$ est faux. $(-1)^3 = -1$.")) },
  ]),
  ...partie("3. La fonction valeur absolue", [
    { titre: "Un V", ...E("$f(x) = |x|$ donne la distance entre $x$ et 0. Déplace le point.", vabs, choix("Pour $x$ négatif, la courbe est un morceau de droite. Laquelle ?", ["$y = -x$", "$y = x$", "$y = 0$"], 0, "Pour $x = -4$, la hauteur est $4 = -(-4)$. Pour $x$ positif, c'est la droite $y = x$.")) },
    { titre: "Ses variations", ...E("Comme la fonction carré, elle a son point le plus bas en 0.", tabVar(["−∞", 0, "+∞"], ["", 0, ""], null, { nom: "|x|" }), but("Remplis le tableau de variations de $|x|$ : flèche vers le bas quand ça descend, vers le haut quand ça monte.", (s) => s.f[0] === -1 && s.f[1] === 1, { f: [-1, 1] }, "Décroissante avant 0, croissante après 0.", "De gauche à droite, la courbe en V commence par descendre.")) },
  ]),
  ...partie("4. Qui est le plus grand ?", [
    { titre: "Une course à trois", ...E("Bleu : $x$. Violet : $x^2$. Orange : $x^3$. Déplace $x$ avant et après 1.", trois, choix("Pour $x$ entre 0 et 1, dans quel ordre sont les courbes, de la plus basse à la plus haute ?", ["$x^3$, $x^2$, $x$", "$x$, $x^2$, $x^3$", "Elles sont confondues"], 0, r`Multiplier par un nombre plus petit que 1 **réduit** : $0,5^2 = 0,25$. Après 1, c'est l'inverse : multiplier agrandit.`)) },
    { titre: "Le bon réflexe", ...E("", null, choix("Vrai ou faux : « le carré d'un nombre est toujours plus grand que ce nombre ».", ["Faux", "Vrai"], 0, "Contre-exemple : $0,5^2 = 0,25 < 0,5$. C'est vrai seulement après 1, ou pour les négatifs.")) },
    { titre: "Reconnaître", ...E("", null, paires("Associe chaque fonction à sa description.", [["$x^2$", "un U, jamais négatif"], ["$x^3$", "monte toujours, négatif avant 0"], ["$|x|$", "un V fait de deux droites"], ["$x$", "une droite qui passe par l'origine"]], "")) },
  ]),
];
export const defi = [E(r`**Défi.** On sait que $-3 \leqslant x \leqslant 2$. Regarde la courbe de $x^2$ avant de répondre.`, carre, choix("Que peut-on dire de $x^2$ ?", [r`$0 \leqslant x^2 \leqslant 9$`, r`$4 \leqslant x^2 \leqslant 9$`, r`$-9 \leqslant x^2 \leqslant 4$`], 0, "Entre $-3$ et 2, on passe par 0 : la courbe descend jusqu'à 0. Le plus haut est en $-3$ : 9."))];
export const fiche = {
  idee: "La fonction carré dessine un U, la fonction cube monte toujours, la valeur absolue dessine un V.",
  cours: [["Fonction carré", r`Décroissante sur $]-\infty\,;0]$, croissante sur $[0\,;+\infty[$. Toujours positive ou nulle. Sa courbe est une **parabole**.`], ["Fonction cube", r`Croissante sur $\mathbb R$. Négative avant 0, positive après.`], ["Valeur absolue", r`$|x| = -x$ si $x \leqslant 0$ et $|x| = x$ si $x \geqslant 0$. Décroissante, puis croissante.`], ["Positions", "Entre 0 et 1 : $x^3 < x^2 < x$. Après 1 : $x < x^2 < x^3$."]],
  methodes: [["Comparer deux carrés", ["Les nombres sont-ils tous les deux positifs ? L'ordre est gardé.", "Tous les deux négatifs ? L'ordre est inversé.", "De signes différents ? On compare leurs distances à 0."], "$-1,7 < -1,2$ donc $(-1,7)^2 > (-1,2)^2$."], ["Encadrer $x^2$", ["Dessine vite la parabole.", "Regarde si 0 est dans l'intervalle.", "Lis le plus bas et le plus haut."], r`$-3 \leqslant x \leqslant 2$ : $0 \leqslant x^2 \leqslant 9$`]],
  pieges: [["$-3 < -2$ donc $(-3)^2 < (-2)^2$", "Chez les négatifs, le carré inverse l'ordre : $9 > 4$."], ["$(-2)^3 = 8$", "$-8$ : trois signes moins."], ["« Un carré est toujours plus grand que le nombre. »", "Faux entre 0 et 1."]],
  test: [["Compare $5,1^2$ et $5,2^2$.", "$5,1^2 < 5,2^2$ : positifs, l'ordre est gardé."], ["Compare $(-6)^3$ et $(-5)^3$.", "$(-6)^3 < (-5)^3$"], ["Sens de variation de $x^2$ sur $[-4\\,;-1]$ ?", "Décroissante."]],
};
export const cartes = [
  formule("Variations de la fonction carré", r`Décroissante sur $]-\infty\,;0]$` + "\n" + r`Croissante sur $[0\,;+\infty[$`),
  formule("Variations de la fonction cube", r`Croissante sur $\mathbb R$ : elle garde toujours l'ordre`),
  formule("Forme des courbes de $x^2$, $x^3$ et $|x|$", "$x^2$ : un U (parabole)\n$x^3$ : monte toujours\n$|x|$ : un V"),
  formule("Range $x$, $x^2$ et $x^3$ pour $x$ entre 0 et 1", "$x^3 < x^2 < x$"),
  methode("Comparer deux carrés sans calculer", ["Tous les deux positifs : même ordre", "Tous les deux négatifs : ordre inversé"]),
];
export const retenir = ["Carré : l'ordre est gardé chez les positifs, inversé chez les négatifs.", "Cube : l'ordre est toujours gardé.", "Entre 0 et 1, $x^3 < x^2 < x$."];
export const labo = carre;
