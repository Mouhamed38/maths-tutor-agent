import { r, E, choix, but, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { V, B, G, O, R, plus } from "./outils.js";


const rect = ["libre", { w: 360, h: 165, init: { x: 6 }, curseurs: { x: { nom: "$x$", min: 2, max: 8 } }, dessine: (sc, s, x) => {
  const a = s.x - 2, b = 8 - s.x, e = 21; sc.rect(60, 12, a * e, b * e, V, { opacity: .8 });
  if (!a || !b) sc.seg(60, 12, 60 + a * e, 12 + b * e, R, { "stroke-width": 4 });
  sc.txt(60 + Math.max(a * e / 2, 10), 152, "largeur " + a, B, { "font-weight": 700 }); sc.txt(50, 18 + b * e / 2, b, O, { "font-weight": 700, "text-anchor": "end" });
  x.lire(`Largeur $x - 2 = ${a}$, hauteur $8 - x = ${b}$, aire $${a} \\times ${b} = ${a * b}$`);
} }];
const carreCourbe = (p = {}) => ["repere", { x: [-4.5, 4.5], y: [-3, 10], h: 290, init: { a: 6 }, curseurs: { a: { nom: "$a$", min: -2, max: 9 } }, courbes: [{ f: (x) => x * x }], plus: (d, s) => { d.seg(-4.5, s.a, 4.5, s.a, O); if (s.a >= 0) for (const e of [-1, 1]) { const u = e * Math.sqrt(s.a); d.seg(u, s.a, u, 0, G, { "stroke-dasharray": "4 4" }); d.pt(u, s.a, "", G); } }, lecture: (s) => s.a < 0 ? `$x^2 = ${s.a}$ : **aucune** solution` : s.a === 0 ? "$x^2 = 0$ : une seule solution, 0" : `$x^2 = ${s.a}$ : deux solutions, $${Number.isInteger(Math.sqrt(s.a)) ? Math.sqrt(s.a) : `\\sqrt{${s.a}}`}$ et $-${Number.isInteger(Math.sqrt(s.a)) ? Math.sqrt(s.a) : `\\sqrt{${s.a}}`}$`, ...p }];

export const intro = {
  pourquoi: "Je pense à deux nombres. Quand je les multiplie, je trouve 0. Que peux-tu dire ? L'un des deux est forcément 0 ! Cette petite remarque permet de résoudre des équations qui avaient l'air impossibles.",
  savoir: ["résoudre une équation « produit = 0 » ;", "factoriser pour se ramener à un produit ;", "résoudre $x^2 = a$ et une équation avec une fraction."],
  avant: [r`Résoudre $2x - 6 = 0$ : $x = 3$.`, r`Factoriser : $x^2 + 5x = x(x + 5)$.`, "$a^2 - b^2 = (a + b)(a - b)$"],
};
export const etapes = [
  ...partie("1. Un produit nul", [
    { titre: "Le rectangle qui s'aplatit", ...E("Ce rectangle a pour largeur $x - 2$ et pour hauteur $8 - x$. Change $x$ et regarde son aire.", rect, choix("Pour quelles valeurs de $x$ l'aire est-elle nulle ?", ["$2$ et $8$", "$5$ seulement", "$0$ seulement"], 0, "Pour $x = 2$, la largeur vaut 0. Pour $x = 8$, c'est la hauteur. Il suffit qu'**un** des côtés soit nul.")) },
    cours("La règle du produit nul", r`Un produit vaut 0 exactement quand l'un de ses facteurs vaut 0 :` + "\n\n" + r`$$A \times B = 0 \quad\text{revient à}\quad A = 0 \ \text{ou}\ B = 0$$` + "\n\nUne équation difficile devient donc **deux équations faciles**."),
    exemple("Fait ensemble", "Résoudre $(x - 3)(2x + 8) = 0$.", [["C'est un produit égal à 0", "On vérifie les deux choses : une multiplication, et 0 à droite."], ["$x - 3 = 0$ ou $2x + 8 = 0$", "L'un des deux facteurs est nul."], ["$x = 3$ ou $x = -4$", "On résout chaque petite équation."], [r`$S = \{-4\,;3\}$`, r`$S$ est l'ensemble des solutions. On les écrit entre accolades.`]]),
    { titre: "À toi", ...E("", null, choix("Résous $(x + 5)(3x - 6) = 0$.", ["$-5$ et $2$", "$5$ et $2$", "$-5$ et $6$", "$5$ et $-2$"], 0, "$x + 5 = 0$ donne $-5$. $3x - 6 = 0$ donne $3x = 6$, donc $x = 2$.")) },
    { titre: "Ne pas développer !", ...E("$(x - 3)(2x + 8) = 0$ est déjà sous la bonne forme.", null, choix("Et si on a $(x - 3)(2x + 8) = 5$ ?", ["La règle ne marche pas : il faut 0 à droite", "$x - 3 = 5$ ou $2x + 8 = 5$", "C'est pareil"], 0, r`Beaucoup de nombres ont un produit égal à 5 : $1 \times 5$, $2 \times 2,5$... On ne peut rien conclure sur chacun.`)) },
  ]),
  ...partie("2. Se ramener à un produit", [
    exemple("Quand ce n'est pas un produit", "Résoudre $x^2 = 7x$.", [["$x^2 - 7x = 0$", "On met tout à gauche, pour avoir 0 à droite."], ["$x(x - 7) = 0$", "On **factorise** : $x$ est dans les deux termes."], ["$x = 0$ ou $x - 7 = 0$", "Produit nul."], [r`$S = \{0\,;7\}$`, "Si on avait divisé par $x$ au début, on aurait perdu la solution 0 !"]]),
    { titre: "À toi", ...E("", null, pas("Résous $3x^2 = 12x$.", [["$3x^2 = 12x$", [["$3x^2 - 12x = 0$", true], ["$3x = 12$", false, "Diviser par $x$ fait perdre une solution."]], "Prépare un 0 à droite."], ["$3x^2 - 12x = 0$", [["$3x(x - 4) = 0$", true], ["$3x(x - 12) = 0$", false, r`$3x \times 4 = 12x$.`]], "Factorise."], ["$3x = 0$ ou $x - 4 = 0$", [["$x = 0$ ou $x = 4$", true], ["$x = 3$ ou $x = 4$", false, r`$3x = 0$ donne $x = 0$.`]], "Résous."]], r`$S = \{0\,;4\}$`, "")) },
  ]),
  ...partie("3. L'équation x² = a", [
    { titre: "Combien de solutions ?", ...E("La courbe violette est celle de $x^2$. La ligne orange est à la hauteur $a$. Les solutions sont là où elles se croisent.", carreCourbe(), but("Trouve une valeur de $a$ pour laquelle il n'y a **aucune** solution.", (s) => s.a < 0, { a: -1 }, "Un carré n'est jamais négatif : la courbe ne descend pas sous 0.")) },
    cours("La règle", r`Si $a > 0$ : deux solutions, $\sqrt a$ et $-\sqrt a$.` + "\n\nSi $a = 0$ : une solution, 0.\n\nSi $a < 0$ : aucune solution.\n\n" + r`On peut le retrouver avec un produit nul : $x^2 - 25 = 0$ s'écrit $(x - 5)(x + 5) = 0$.`),
    { titre: "À toi", ...E("", null, paires("Associe chaque équation à ses solutions.", [["$x^2 = 16$", "$4$ et $-4$"], ["$x^2 = 5$", r`$\sqrt 5$ et $-\sqrt 5$`], ["$x^2 = -9$", "aucune"], ["$x^2 = 0$", "$0$"]], "Pour $x^2 = 5$, on laisse la racine : c'est la valeur exacte.")) },
  ]),
  ...partie("4. Une équation avec une fraction", [
    { titre: "La valeur interdite", ...E("On ne peut **jamais** diviser par 0. Dans $\\dfrac{x + 1}{x - 4}$, il faut que le bas ne soit pas nul.", null, choix("Quelle valeur de $x$ est interdite ?", ["$4$", "$-1$", "$0$"], 0, "$x - 4 = 0$ pour $x = 4$. On cherche la valeur interdite **avant** de commencer.")) },
    cours("Un quotient nul", r`Partager 0 bonbon entre 3 amis donne 0. Une fraction vaut 0 quand son **haut** vaut 0, à condition que le bas ne soit pas nul :` + "\n\n" + r`$$\dfrac{A}{B} = 0 \quad\text{revient à}\quad A = 0 \ \text{et}\ B \neq 0$$`),
    exemple("Avec un nombre à droite", r`Résoudre $\dfrac{x + 1}{x - 4} = 2$.`, [[r`$x \neq 4$`, "La valeur interdite."], ["$x + 1 = 2(x - 4)$", "On multiplie les deux côtés par $x - 4$, qui n'est pas nul."], ["$x + 1 = 2x - 8$", "On développe."], ["$x = 9$", "On regroupe les $x$."], [r`$9 \neq 4$, donc $S = \{9\}$`, r`On vérifie que ce n'est pas la valeur interdite. Et $\dfrac{10}{5} = 2$ : c'est bon.`]]),
    { titre: "À toi", ...E("", null, choix(r`Résous $\dfrac{(x - 1)(x - 3)}{x - 3} = 0$.`, ["$1$ seulement", "$1$ et $3$", "$3$ seulement"], 0, "Le haut est nul pour 1 et pour 3. Mais 3 est interdit : il annule le bas.", { 1: "Que vaut le bas pour $x = 3$ ?" })) },
  ]),
];
export const defi = [E("**Défi.** Repère le facteur commun entre parenthèses.", null, choix("Résous $(x + 2)(x - 5) + (x + 2)(3x + 1) = 0$.", ["$-2$ et $1$", "$-2$ et $5$", r`$-2$, $5$ et $-\dfrac{1}{3}$`], 0, "On factorise : $(x + 2)(x - 5 + 3x + 1) = (x + 2)(4x - 4)$. Les solutions sont $-2$ et $1$."))];
export const fiche = {
  idee: "Un produit est nul quand l'un de ses facteurs est nul. Résoudre, c'est donc souvent factoriser.",
  cours: [["Produit nul", r`$A \times B = 0$ revient à $A = 0$ ou $B = 0$.`], ["$x^2 = a$", r`$a > 0$ : $\sqrt a$ et $-\sqrt a$. $a = 0$ : 0. $a < 0$ : aucune solution.`], ["Quotient nul", r`$\dfrac{A}{B} = 0$ revient à $A = 0$ et $B \neq 0$.`]],
  methodes: [["Résoudre une équation avec des carrés", ["Mets tout à gauche, 0 à droite.", "Factorise.", "Écris « $A = 0$ ou $B = 0$ » et résous."], r`$x^2 = 7x$ : $x(x - 7) = 0$, donc $S = \{0\,;7\}$.`], ["Résoudre une équation avec un quotient", ["Cherche la valeur interdite.", "Multiplie par le bas.", "Résous, puis vérifie que la solution n'est pas interdite."], r`$\dfrac{x + 1}{x - 4} = 2$ : $x = 9$.`]],
  pieges: [["Diviser par $x$.", "On perd la solution 0. On factorise."], ["Développer un produit nul.", "Il est déjà prêt : on sépare."], [r`Écrire seulement $\sqrt a$ pour $x^2 = a$.`, r`Il y a aussi $-\sqrt a$.`]],
  test: [["$(x - 7)(x + 2) = 0$ ?", "$7$ et $-2$"], ["$x^2 = 36$ ?", "$6$ et $-6$"], [r`Valeur interdite de $\dfrac{3}{2x - 10}$ ?`, "$5$"]],
};
export const cartes = [
  formule(r`Quand a-t-on $A \times B = 0$ ?`, "Quand $A = 0$ ou $B = 0$"),
  formule("Solutions de $x^2 = a$", r`$a > 0$ : $\sqrt a$ et $-\sqrt a$` + "\n$a = 0$ : 0\n$a < 0$ : aucune"),
  formule(r`Quand a-t-on $\dfrac{A}{B} = 0$ ?`, r`Quand $A = 0$ et $B \neq 0$`),
  methode("Résoudre $x^2 = 7x$", ["Je mets 0 à droite : $x^2 - 7x = 0$", "Je factorise : $x(x - 7) = 0$", "$x = 0$ ou $x = 7$"]),
  methode("Résoudre une équation avec un quotient", ["Je cherche la valeur interdite", "Je multiplie par le bas et je résous", "Je vérifie que la solution n'est pas interdite"]),
];
export const retenir = ["Un produit est nul quand l'un de ses facteurs est nul.", "On met 0 à droite, on factorise, on sépare en deux équations.", "Avec une fraction, on cherche d'abord la valeur interdite."];
export const labo = rect;
