import { r, E, choix, nombre, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { B, plus } from "./outils.js";
const seul = (s) => (s.a === 1 && !s.b && !s.c) || (s.c === 1 && !s.d && !s.a);
const parabole = (plus = {}) => ["repere", { x: [-4, 4], y: [-5, 12], gradY: 2, courbes: [{ f: (x) => x * x }], points: [{ nom: "a", x: 0, y: 4, axe: "y", etiq: "a" }], plus: (d, s) => { const a = s.a.y; d.seg(-4, a, 4, a, "#ffb648", { "stroke-dasharray": "5 4" }); if (a >= 0) for (const x of a ? [-Math.sqrt(a), Math.sqrt(a)] : [0]) { d.pt(x, a, "", "#35d399"); d.seg(x, a, x, 0, "#35d399", { "stroke-dasharray": "3 4" }); } }, lecture: (s) => { const a = s.a.y; return `$x^2 = ${fr(a)}$ : ` + (a > 0 ? `deux solutions, $\\pm\\sqrt{${fr(a)}} \\approx \\pm ${fr(Math.sqrt(a))}$` : a === 0 ? "une solution, $0$" : "aucune solution : la courbe ne descend pas si bas"); }, ...plus }];

export const intro = {
  pourquoi: "« Je pense à un nombre. Je le multiplie par 2, j'ajoute 3, et je trouve 9. Quel est mon nombre ? » Résoudre une équation, c'est retrouver ce nombre caché.",
  savoir: ["résoudre une équation comme $5x + 4 = 2x - 8$ ;", "résoudre $x^2 = a$ ;", "résoudre une équation produit."],
  avant: ["$2x$ veut dire $2 \\times x$.", r`Une racine carrée : $\sqrt{25} = 5$, car $5^2 = 25$.`, "Factoriser une expression simple."],
};
export const etapes = [
  ...partie("1. Une balance", [
    { titre: "Trouver le poids d'une boîte", ...E("Chaque boîte violette pèse le même poids inconnu, $x$. La balance est en équilibre : $2x + 3 = 9$. Fais **la même chose des deux côtés** jusqu'à avoir une seule boîte.", ["balance", { eq: [2, 3, 0, 9] }], but("Combien pèse une boîte ?", (s) => seul(s), { a: 1, b: 0, c: 0, d: 3 }, "On enlève 3 de chaque côté : $2x = 6$. On partage en 2 : $x = 3$.", "Enlève d'abord les poids qui sont avec les boîtes.")) },
    cours("Résoudre une équation", "Une **équation** est une égalité avec un nombre inconnu. La **résoudre**, c'est trouver toutes les valeurs de $x$ qui rendent l'égalité vraie : les **solutions**.\n\nUne seule règle : faire **la même opération des deux côtés**.\n\nOn peut toujours vérifier. Avec $x = 3$ : $2 \\times 3 + 3 = 9$. C'est vrai.\n\nOn écrit $S = \\{3\\}$ : « l'ensemble des solutions contient seulement 3 »."),
    exemple("Sans la balance", "Résolvons $3x - 7 = 2$.", [["$3x - 7 = 2$", "On veut $x$ tout seul. On défait d'abord le $-7$."], ["$3x = 9$", "On ajoute 7 des deux côtés : c'est le contraire de $-7$."], ["$x = 3$", "$3x$, c'est 3 **fois** $x$ : on divise par 3."], [r`Vérification : $3 \times 3 - 7 = 2$`, "C'est bon."]]),
    { titre: "À toi", ...E("", null, pas("Résous $5x + 8 = 23$.", [["$5x + 8 = 23$", [["$-8$ des deux côtés", true], ["$+8$ des deux côtés", false, "On aurait $5x + 16$ : le 8 ne disparaît pas."]], "Première étape ?"], ["$5x = 15$", [["$\\div 5$ des deux côtés", true], ["$-5$ des deux côtés", false, "5 multiplie $x$ : on défait par une division."]], "Et ensuite ?"]], "$x = 3$", "")) },
  ]),
  ...partie("2. Des x des deux côtés", [
    { titre: "Enlever des boîtes", ...E("$4x + 1 = 2x + 7$. On peut aussi enlever des boîtes, à condition d'en enlever autant de chaque côté.", ["balance", { eq: [4, 1, 2, 7] }], but("Isole une boîte.", (s) => seul(s), { a: 1, b: 0, c: 0, d: 3 }, "On enlève 2 boîtes : $2x + 1 = 7$. Puis 1 : $2x = 6$. Donc $x = 3$.")) },
    { titre: "À toi", ...E("La marche à suivre : les $x$ d'un côté, les nombres de l'autre, puis on divise.", null, nombre("Résous $5x + 4 = 2x - 8$.", -4, "$3x + 4 = -8$, puis $3x = -12$, donc $x = -4$.", { i: "Enlève $2x$, puis 4, de chaque côté." })) },
    { titre: "Avec des parenthèses", ...E("On développe d'abord.", null, nombre("Résous $2(x + 3) = 14$.", 4, "$2x + 6 = 14$, puis $2x = 8$, donc $x = 4$.", { i: "$2(x + 3) = 2x + 6$." })) },
  ]),
  ...partie("3. Le carré d'un nombre", [
    { titre: "Combien de solutions ?", ...E("On cherche les nombres dont le carré vaut $a$. Monte et descends la ligne orange : les points verts sont les solutions.", parabole(), but("Place $a$ pour qu'il n'y ait **aucune** solution.", (s) => s.a.y < 0, { a: { x: 0, y: -2 } }, "Un carré n'est jamais négatif. Donc $x^2 = -2$ est impossible.")) },
    cours("Résoudre $x^2 = a$", r`Si $a > 0$ : **deux** solutions, $\sqrt{a}$ et $-\sqrt{a}$.` + "\n\nSi $a = 0$ : une seule, 0.\n\n" + r`Si $a < 0$ : aucune. On écrit $S = \varnothing$, l'ensemble vide.` + "\n\n" + r`Exemple : $x^2 = 9$ donne $x = 3$ ou $x = -3$, car $(-3)^2 = 9$ aussi.`),
    { titre: "À toi", ...E("Avant tout, on isole $x^2$.", null, choix("Résous $2x^2 - 1 = 49$.", ["$5$ et $-5$", "$5$ seulement", "$25$ seulement"], 0, "$2x^2 = 50$, puis $x^2 = 25$.", { 1: "Et $(-5)^2$ ?", 2: "25, c'est $x^2$, pas $x$." })) },
  ]),
  ...partie("4. Un produit égal à zéro", [
    { titre: "Quand un produit est-il nul ?", ...E("Voici la courbe de $(x - 1)(x + 3)$. Déplace $x$ et regarde les deux facteurs, écrits sous la figure.", ["repere", { x: [-5, 4], y: [-6, 8], gradY: 2, pas: .5, courbes: [{ f: (x) => (x - 1) * (x + 3) }], points: [{ nom: "x", x: 3, axe: "x", y: 0 }], plus: (d, s) => { const x = s.x.x; d.seg(x, 0, x, (x - 1) * (x + 3), "#35d399", { "stroke-dasharray": "4 3" }); d.pt(x, (x - 1) * (x + 3), "", "#35d399"); }, lecture: (s) => { const a = s.x.x - 1, b = s.x.x + 3; return `$(${fr(a)}) \\times (${fr(b)}) = \\mathbf{${fr(a * b)}}$`; } }], but("Trouve une valeur de $x$ qui annule le produit.", (s) => s.x.x === 1 || s.x.x === -3, { x: { x: -3, y: 0 } }, "Il suffit qu'**un** des facteurs soit nul : $x = 1$ ou $x = -3$.")) },
    exemple("Équation produit", "Résolvons $(3x - 2)(x + 4) = 0$.", [["$3x - 2 = 0$ **ou** $x + 4 = 0$", "Un produit est nul quand l'un de ses facteurs est nul."], [r`$x = \dfrac{2}{3}$ ou $x = -4$`, "On résout chaque petite équation."], ["Surtout, on ne développe pas", "La forme factorisée donne la réponse directement."]]),
    { titre: "À toi", ...E("", null, choix("Résous $(x - 5)(2x + 6) = 0$.", ["$5$ et $-3$", "$-5$ et $3$", "$5$ et $-6$"], 0, "$x - 5 = 0$ donne 5. $2x + 6 = 0$ donne $-3$.", { 1: "$x - 5 = 0$ donne $x = 5$.", 2: "$2x = -6$, il reste à diviser par 2." })) },
    { titre: "Quelle forme ?", ...E("La forme de l'équation dit déjà combien de solutions chercher.", null, tri("Combien de solutions ?", ["Aucune", "Une", "Deux"], [["$x^2 = -4$", 0], ["$x^2 = 5$", 2], ["$x^2 = 0$", 1], ["$2x + 1 = 7$", 1], ["$x(x - 2) = 0$", 2]], "$x(x - 2) = 0$ donne 0 et 2.")) },
  ]),
];
export const defi = [
  E("**Défi.** Tout ramener d'un côté, puis factoriser.", null, choix("Résous $x^2 = 7x$.", ["$0$ et $7$", "$7$ seulement", r`$\sqrt 7$ et $-\sqrt 7$`], 0, "$x^2 - 7x = 0$, soit $x(x - 7) = 0$. En divisant par $x$, on perdrait la solution 0.", { 1: "En divisant par $x$, tu supposes que $x$ n'est pas 0." })),
  E("**Défi.** Avec des fractions.", null, nombre(r`Résous $\dfrac{x}{3} - 2 = \dfrac{x}{4}$.`, 24, "On multiplie tout par 12 : $4x - 24 = 3x$, donc $x = 24$.", { i: "Multiplie les deux côtés par 12." })),
];
export const fiche = {
  idee: "Une équation est une balance : on fait la même chose des deux côtés jusqu'à avoir $x$ tout seul.",
  cours: [["Règle", "On peut ajouter, soustraire, multiplier ou diviser (sauf par 0) **des deux côtés**."], ["$x^2 = a$", r`$a > 0$ : $\sqrt a$ et $-\sqrt a$. $a = 0$ : 0. $a < 0$ : aucune solution.`], ["Produit nul", "$A \\times B = 0$ quand $A = 0$ ou $B = 0$."]],
  methodes: [["Résoudre $ax + b = cx + d$", ["Mets les $x$ d'un côté.", "Mets les nombres de l'autre.", "Divise par le nombre devant $x$.", "Vérifie."], "$5x + 4 = 2x - 8$ : $3x = -12$, $x = -4$."],
    ["Choisir la méthode avec des $x^2$", ["Seulement $x^2$ : isole-le.", "Un produit égal à 0 : chaque facteur à 0.", "Sinon : tout à gauche, et factorise."], "$x^2 = 7x$ : $x(x - 7) = 0$, donc 0 et 7."]],
  pieges: [["$3x = 9$, donc $x = 9 - 3$.", "3 multiplie $x$ : on divise, $x = 3$."], ["$x^2 = 25$ donne seulement 5.", "$-5$ aussi."], ["Développer une équation produit.", "Il faut la garder factorisée."], ["Diviser par $x$.", "On perd la solution 0."]],
  test: [["$4x - 3 = 9$ ?", "$x = 3$"], ["$7x = 2x + 10$ ?", "$x = 2$"], ["$x^2 = 36$ ?", "$6$ et $-6$"], ["$x(x + 1) = 0$ ?", "$0$ et $-1$"]],
};
export const cartes = [
  methode("Résoudre $5x + 4 = 2x - 8$", ["Les $x$ d'un côté : $3x + 4 = -8$", "Les nombres de l'autre : $3x = -12$", "Je divise : $x = -4$", "Je vérifie"]),
  formule("Solutions de $x^2 = a$", r`$a > 0$ : $\sqrt a$ et $-\sqrt a$` + "\n$a = 0$ : $0$\n$a < 0$ : aucune"),
  formule("Quand un produit est-il nul ?", "Quand l'un des facteurs est nul"),
  methode("Résoudre $(x - 5)(2x + 6) = 0$", ["Je ne développe pas", "$x - 5 = 0$ ou $2x + 6 = 0$", "$x = 5$ ou $x = -3$"]),
  formule("Pourquoi ne pas diviser $x^2 = 7x$ par $x$ ?", "On perdrait la solution $0$ : il faut factoriser"),
];
export const retenir = ["On fait la **même opération** des deux côtés.", r`$x^2 = a$ avec $a > 0$ : deux solutions, $\sqrt a$ et $-\sqrt a$.`, "Produit nul : l'un des facteurs est nul."];
export const labo = ["balance", { eq: [3, 2, 1, 8] }];
