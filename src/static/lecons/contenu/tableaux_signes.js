import { r, E, choix, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { B, O, plus, axe, tabSignes } from "./outils.js";


const deux = ["repere", { x: [-4, 6], y: [-7, 7], gradY: 2, h: 300, points: [{ nom: "x", x: 0, y: 0, axe: "x" }], courbes: [{ f: (x) => x + 1, c: B }, { f: (x) => 3 - x, c: O }], plus: (d, s) => { const u = s.x.x; d.pt(u, u + 1, "", B); d.pt(u, 3 - u, "", O); }, lecture: (s) => { const a = s.x.x + 1, b = 3 - s.x.x, t = (v) => (v < 0 ? `(${v})` : v), p = a * b; return `$(x + 1)(3 - x) = ${t(a)} \\times ${t(b)} = ${p}$ : **${p > 0 ? "positif" : p ? "négatif" : "nul"}**`; } }];

export const intro = {
  pourquoi: "Un magasin gagne de l'argent si son bénéfice est positif. Mais le bénéfice est souvent un produit compliqué. Le tableau de signes découpe le problème en morceaux très simples, puis les assemble.",
  savoir: ["trouver le signe d'un produit ;", "trouver le signe d'un quotient ;", "résoudre une inéquation produit ou quotient."],
  avant: ["Le signe d'une fonction affine : $x - 3$ est négatif avant 3, positif après.", "Moins par moins donne plus."],
};
export const etapes = [
  ...partie("1. Multiplier des signes", [
    { titre: "La règle des signes", ...E("On ne calcule pas : seul le signe compte.", null, tri("Quel est le signe du résultat ?", ["Positif", "Négatif"], [["$(-3) \\times (-7)$", 0], ["$5 \\times (-2)$", 1], [r`$\dfrac{-8}{-4}$`, 0], [r`$\dfrac{6}{-3}$`, 1]], "Même signe : positif. Signes différents : négatif. C'est la même règle pour la division.")) },
    { titre: "Deux droites", ...E("On multiplie deux fonctions affines : $x + 1$ en bleu, $3 - x$ en orange. Promène $x$ et surveille le signe du produit.", deux, choix("Quand le produit est-il positif ?", ["Entre $-1$ et $3$", "Avant $-1$", "Après $3$"], 0, "Entre les deux, les deux droites sont au-dessus de l'axe. Avant et après, l'une est au-dessus et l'autre en dessous.")) },
  ]),
  ...partie("2. Le tableau de signes", [
    cours("Une ligne par facteur", "On range tout dans un tableau.\n\n**Première ligne** : les nombres où un facteur vaut 0, dans l'ordre.\n\n**Une ligne par facteur**, avec ses signes.\n\n**Dernière ligne** : on multiplie les signes, colonne par colonne.", tabSignes([-1, 3], [{ nom: "x + 1", s: [-1, 1, 1], z: [0] }, { nom: "3 − x", s: [1, 1, -1], z: [1] }, { nom: "produit", s: [-1, 1, -1], z: [0, 1] }])),
    { titre: "La dernière ligne", ...E("On étudie $(x - 2)(x - 5)$. Les deux premières lignes sont faites.", tabSignes([2, 5], [{ nom: "x − 2", s: [-1, 1, 1], z: [0] }, { nom: "x − 5", s: [-1, -1, 1], z: [1] }, { nom: "produit", z: [0, 1] }]), but("Multiplie les signes, colonne par colonne.", (s) => s.c[2].join() === "1,-1,1", { c: [[-1, 1, 1], [-1, -1, 1], [1, -1, 1]] }, "Moins par moins : plus. Plus par moins : moins. Plus par plus : plus.", "Première colonne : moins fois moins.")) },
    { titre: "Tout le tableau", ...E("À toi de tout remplir pour $(2x + 4)(3 - x)$. Le premier facteur s'annule en $-2$, le second en 3.", tabSignes([-2, 3], [{ nom: "2x + 4", z: [0] }, { nom: "3 − x", z: [1] }, { nom: "produit", z: [0, 1] }]), but("Remplis les neuf cases.", (s) => s.c.map((l) => l.join()).join("|") === "-1,1,1|1,1,-1|-1,1,-1", { c: [[-1, 1, 1], [1, 1, -1], [-1, 1, -1]] }, "$2x + 4$ monte : − puis +. $3 - x$ descend : + puis −.", (s) => s.c[0].join() !== "-1,1,1" ? "$2x + 4$ monte : négatif avant $-2$, positif après." : s.c[1].join() !== "1,1,-1" ? "$3 - x$ descend : positif avant 3, négatif après." : "Multiplie les deux signes de chaque colonne.")) },
  ]),
  ...partie("3. Résoudre une inéquation", [
    exemple("Lire la réponse", r`Résoudre $(x - 2)(x - 5) \leqslant 0$.`, [["On fait le tableau de signes", "C'est celui de tout à l'heure : +, −, +."], [r`$\leqslant 0$ : négatif ou nul`, "On garde les colonnes avec un −, et les zéros."], ["Entre 2 et 5", "La colonne du milieu."], [r`$S = [2\,;5]$`, r`Bornes comprises, à cause de $\leqslant$.`]], tabSignes([2, 5], [{ nom: "x − 2", s: [-1, 1, 1], z: [0] }, { nom: "x − 5", s: [-1, -1, 1], z: [1] }, { nom: "produit", s: [1, -1, 1], z: [0, 1] }])),
    { titre: "À toi", ...E("Avec le même tableau.", tabSignes([2, 5], [{ nom: "x − 2", s: [-1, 1, 1], z: [0] }, { nom: "x − 5", s: [-1, -1, 1], z: [1] }, { nom: "produit", s: [1, -1, 1], z: [0, 1] }]), choix("Résous $(x - 2)(x - 5) > 0$.", [r`$]-\infty\,;2[\ \cup\ ]5\,;+\infty[$`, r`$]2\,;5[$`, r`$]5\,;+\infty[$`], 0, "On garde les deux colonnes avec un +. Signe strict : bornes exclues.")) },
    { titre: "D'abord, un zéro à droite", ...E("On ne sait étudier que le signe. Il faut donc comparer à 0, et avoir un produit.", null, pas("Résous $x^2 < 6x$.", [["$x^2 < 6x$", [["$x^2 - 6x < 0$", true], ["$x < 6$", false, "On ne divise pas par $x$ : on ne connaît pas son signe."]], "Prépare un 0 à droite."], ["$x^2 - 6x < 0$", [["$x(x - 6) < 0$", true], ["$x^2(1 - 6) < 0$", false, "$6x$ ne contient pas $x^2$."]], "Factorise."], ["$x(x - 6)$ : signes +, −, + autour de 0 et 6", [[r`$S = ]0\,;6[$`, true], [r`$S = ]-\infty\,;0[\ \cup\ ]6\,;+\infty[$`, false, "On cherche où c'est **négatif**."]], "Lis le tableau."]], r`$S = ]0\,;6[$`, "")) },
  ]),
  ...partie("4. Avec un quotient", [
    cours("Une seule différence", r`Pour $\dfrac{x + 3}{x - 2}$, on fait le même tableau. Mais en 2, le **bas** vaut 0 : c'est une valeur **interdite**.` + "\n\nOn la marque par une double barre dans la dernière ligne, et on ne la met **jamais** dans les solutions.", tabSignes([-3, 2], [{ nom: "x + 3", s: [-1, 1, 1], z: [0] }, { nom: "x − 2", s: [-1, -1, 1], z: [1] }, { nom: "quotient", s: [1, -1, 1], z: [0], i: [1] }])),
    { titre: "À toi", ...E("", tabSignes([-3, 2], [{ nom: "x + 3", s: [-1, 1, 1], z: [0] }, { nom: "x − 2", s: [-1, -1, 1], z: [1] }, { nom: "quotient", s: [1, -1, 1], z: [0], i: [1] }]), choix(r`Résous $\dfrac{x + 3}{x - 2} \leqslant 0$.`, [r`$[-3\,;2[$`, r`$[-3\,;2]$`, r`$]-3\,;2[$`], 0, r`$-3$ convient : le quotient y vaut 0. Mais 2 est interdit.`, { 1: "Que vaut le bas en 2 ?", 2: r`En $-3$, le quotient vaut 0, et on accepte $\leqslant 0$.` })) },
  ]),
];
export const defi = [E("**Défi.** Un carré est toujours positif ou nul : sa ligne ne contient que des +.", null, choix("Résous $(x - 1)^2 (x + 4) > 0$.", [r`$]-4\,;1[\ \cup\ ]1\,;+\infty[$`, r`$]-4\,;+\infty[$`, r`$]1\,;+\infty[$`], 0, "Le signe est celui de $x + 4$ : positif après $-4$. Mais en 1, le produit vaut 0, donc on l'enlève."))];
export const fiche = {
  idee: "On étudie le signe de chaque facteur, puis on multiplie les signes colonne par colonne.",
  cours: [["Règle des signes", "Même signe : +. Signes différents : −. Pareil pour × et ÷."], ["Tableau", "En haut, les nombres où un facteur s'annule, rangés dans l'ordre. Une ligne par facteur. En bas, le résultat."], ["Quotient", "Le nombre qui annule le bas est interdit : double barre, jamais dans les solutions."]],
  methodes: [["Résoudre une inéquation produit ou quotient", ["Mets tout à gauche, 0 à droite.", "Factorise, ou mets au même dénominateur.", "Trouve où chaque facteur s'annule.", "Fais le tableau de signes.", "Lis les colonnes qui conviennent."], r`$(x - 2)(x - 5) \leqslant 0$ : $S = [2\,;5]$`]],
  pieges: [["Résoudre $(x - 2)(x - 5) < 0$ par « $x - 2 < 0$ et $x - 5 < 0$ ».", "Deux négatifs donnent un positif. Il faut le tableau."], ["Mettre − puis + pour $3 - x$.", "Elle descend : + puis −."], ["Garder la valeur interdite.", "Crochet toujours ouvert de ce côté."]],
  test: [["Signe de $(x + 1)(x - 4)$ entre $-1$ et $4$ ?", "Négatif."], [r`$\dfrac{x}{x - 7}$ : valeur interdite ?`, "7"], [r`Résous $x(x - 3) \geqslant 0$.`, r`$]-\infty\,;0] \cup [3\,;+\infty[$`]],
};
export const cartes = [
  formule("Règle des signes pour un produit ou un quotient", "Même signe : +\nSignes différents : −"),
  formule("Que met-on sur la première ligne d'un tableau de signes ?", "Les nombres où un facteur vaut 0, rangés dans l'ordre"),
  formule("Dans un quotient, comment marquer ce qui annule le bas ?", "Une double barre : valeur interdite, jamais solution"),
  methode("Résoudre une inéquation produit", ["Je mets 0 à droite et je factorise", "Je fais une ligne de signes par facteur", "Je multiplie les signes, colonne par colonne", "Je lis les colonnes qui conviennent"]),
];
export const retenir = ["Une ligne par facteur, puis on multiplie les signes colonne par colonne.", "On compare toujours à 0 : on met tout à gauche et on factorise.", "Dans un quotient, ce qui annule le bas est interdit."];
export const labo = deux;
