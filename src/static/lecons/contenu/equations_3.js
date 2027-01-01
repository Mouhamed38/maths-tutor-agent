import { r, E, choix, nombre, but, paires, ordre, pas, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { B, G, O, DOUX, TRAIT, ENCRE, NOIR, plus } from "./outils.js";


const zero = ["libre", { w: 360, h: 120, init: { x: 0 }, curseurs: { x: { nom: "$x$", min: -6, max: 6 } }, dessine: (sc, s, x) => { const a = s.x - 3, b = s.x + 2; [[`x − 3`, a, 70], [`x + 2`, b, 180], ["produit", a * b, 300]].forEach(([n, v, X], i) => { sc.rect(X - 45, 28, 90, 56, v ? "#1d2036" : G, { rx: 8, stroke: i === 2 ? O : TRAIT, "stroke-width": 2 }); sc.txt(X, 66, fr(v), v ? ENCRE : NOIR, { "font-weight": 700, "font-size": 24 }); sc.txt(X, 18, n, DOUX, { "font-size": 13 }); }); sc.txt(125, 63, "×", DOUX, { "font-size": 20 }); sc.txt(240, 63, "=", DOUX, { "font-size": 20 }); x.lire(a * b ? "Aucun des deux facteurs n'est nul." : "**Un facteur est nul, le produit aussi.**"); } }];
const carre = ["repere", { x: [-5, 5], y: [-3, 17], h: 280, gradY: 2, init: { a: 9 }, curseurs: { a: { nom: "$a$", min: -2, max: 16 } }, courbes: [{ f: (x) => x * x }], plus: (d, s) => { d.seg(-5, s.a, 5, s.a, O, { "stroke-dasharray": "5 4", "stroke-width": 2 }); if (s.a >= 0) { const q = Math.sqrt(s.a); for (const v of q ? [-q, q] : [0]) { d.seg(v, s.a, v, 0, G, { "stroke-dasharray": "3 4" }); d.pt(v, s.a, "", G); } } }, lecture: (s) => s.a < 0 ? `$x^2 = ${s.a}$ : **aucune** solution` : s.a === 0 ? "$x^2 = 0$ : **une** solution, 0" : `$x^2 = ${s.a}$ : **deux** solutions, $${Number.isInteger(Math.sqrt(s.a)) ? `${Math.sqrt(s.a)}$ et $-${Math.sqrt(s.a)}` : `\\sqrt{${s.a}}$ et $-\\sqrt{${s.a}}`}$` }];

export const intro = {
  pourquoi: "Jusqu'ici, tu sais résoudre $3x + 2 = 14$. Mais $x^2 - 5x = 0$ ? Les balances ne suffisent plus. Il existe une astuce très simple, cachée dans le nombre **zéro**.",
  savoir: ["résoudre toutes les équations du premier degré ;", "résoudre une équation produit nul ;", "résoudre $x^2 = a$ ;", "mettre un problème en équation."],
  avant: ["Ajouter ou enlever la même chose des deux côtés.", "Factoriser."],
};
export const etapes = [
  ...partie("1. Le premier degré", [
    { titre: "Rappel", ...E("Le but : isoler $x$. On fait la même opération des deux côtés.", null, pas("Résous $5x - 3 = 2x + 9$.", [["Les $x$ à gauche", [["On enlève $2x$ : $3x - 3 = 9$", true], ["On ajoute $2x$ : $7x - 3 = 9$", false, "Pour faire disparaître $+2x$ à droite, on l'enlève."]], "Regroupe les $x$."], ["Les nombres à droite", [["On ajoute 3 : $3x = 12$", true], ["On enlève 3 : $3x = 6$", false, "Il y a $-3$ : on ajoute 3."]], "Isole $3x$."], ["$x$ seul", [["On divise par 3 : $x = 4$", true], ["On enlève 3 : $x = 9$", false, "$3x$ veut dire 3 **fois** $x$."]], "Termine."]], "$x = 4$", "Vérifie : $5 \\times 4 - 3 = 17$ et $2 \\times 4 + 9 = 17$.")) },
    { titre: "Avec une parenthèse", ...E("$2(x + 3) = 14$", null, nombre("Combien vaut $x$ ?", 4, "On divise par 2 : $x + 3 = 7$, donc $x = 4$. Développer marche aussi.")) },
  ]),
  ...partie("2. Le produit nul", [
    { titre: "Faire zéro", ...E("On multiplie $(x - 3)$ par $(x + 2)$. Change $x$.", zero, but("Trouve une valeur **négative** de $x$ qui donne un produit **nul**.", (s) => s.x === -2, { x: -2 }, "Il y en a deux en tout : 3 et $-2$. À chaque fois, **un des deux facteurs** vaut 0.")) },
    cours("La règle du produit nul", "Un produit est nul **si, et seulement si, au moins un de ses facteurs est nul**.\n\nDonc $(x - 3)(x + 2) = 0$ se coupe en deux petites équations :\n\n$x - 3 = 0$, donc $x = 3$\n\n**ou**\n\n$x + 2 = 0$, donc $x = -2$."),
    { titre: "À toi", ...E("$(2x - 10)(x + 4) = 0$", null, choix("Quelles sont les solutions ?", ["$5$ et $-4$", "$10$ et $4$", "$-5$ et $4$", "$5$ seulement"], 0, "$2x = 10$ donne 5. $x + 4 = 0$ donne $-4$.", { 2: "Attention aux signes : $x + 4 = 0$ donne $x = -4$." })) },
    { titre: "Factoriser d'abord", ...E("$x^2 - 5x = 0$ n'est pas un produit. Mais on peut en fabriquer un !", null, ordre("Remets la résolution dans l'ordre.", ["$x^2 - 5x = 0$", "$x(x - 5) = 0$", "$x = 0$ ou $x - 5 = 0$", "Solutions : 0 et 5"], ["$x - 5 = 0$ en divisant par $x$"], "Ne divise **jamais** par $x$ : il pourrait valoir 0, et tu perdrais une solution.")) },
  ]),
  ...partie("3. L'équation x² = a", [
    { titre: "Deux nombres, un carré", ...E("La courbe montre tous les carrés. La ligne orange est à la hauteur $a$.", carre, but("Trouve une valeur de $a$ pour laquelle il n'y a **aucune** solution.", (s) => s.a < 0, { a: -1 }, "Un carré n'est jamais négatif.")) },
    cours("Trois cas", "$x^2 = 9$ a **deux** solutions : 3 et $-3$, car $(-3) \\times (-3) = 9$.\n\n$x^2 = 7$ a deux solutions : $\\sqrt{7}$ et $-\\sqrt{7}$.\n\n$x^2 = 0$ a une solution : 0.\n\n$x^2 = -4$ n'en a aucune.\n\nN'oublie pas la solution **négative** !"),
    { titre: "À toi", ...E("", null, paires("Associe.", [["$x^2 = 25$", "5 et $-5$"], ["$x^2 = 5$", r`$\sqrt{5}$ et $-\sqrt{5}$`], ["$x^2 = -25$", "aucune solution"], ["$x^2 - 1 = 0$", "1 et $-1$"]], "$x^2 - 1 = 0$ revient à $x^2 = 1$.")) },
  ]),
  ...partie("4. Un problème", [
    { titre: "Mettre en équation", ...E("Léa a 3 ans de plus que son frère. Dans 5 ans, ils auront 31 ans à eux deux. On note $x$ l'âge du frère aujourd'hui.", null, pas("Trouve leurs âges.", [["Les âges dans 5 ans", [["$x + 5$ et $x + 8$", true], ["$x + 5$ et $x + 3$", false, "Léa a $x + 3$ ans aujourd'hui, elle aussi vieillit de 5 ans."]], "Écris-les."], ["L'équation", [["$2x + 13 = 31$", true], ["$2x + 8 = 31$", false, "$5 + 8 = 13$."]], "Leur somme vaut 31."], ["Résoudre", [["$x = 9$", true], ["$x = 22$", false, "$2x = 18$."]], "Termine."]], "Le frère a 9 ans, Léa a 12 ans.", "Dans 5 ans : $14 + 17 = 31$.")) },
  ]),
];
export const defi = [E("**Défi.** On ajoute le carré d'un nombre et son double. On trouve 6 fois ce nombre.", null, nombre("Quel est ce nombre, différent de 0 ?", 4, "$x^2 + 2x = 6x$, donc $x^2 - 4x = 0$, puis $x(x - 4) = 0$ : 0 ou 4. Vérifie : $16 + 8 = 24 = 6 \\times 4$."))];
export const fiche = {
  idee: "Si un produit vaut zéro, l'un de ses facteurs vaut zéro.",
  cours: [["Produit nul", "$A \\times B = 0$ revient à $A = 0$ ou $B = 0$."], ["$x^2 = a$", "$a > 0$ : $\\sqrt{a}$ et $-\\sqrt{a}$. $a = 0$ : 0. $a < 0$ : aucune."]],
  methodes: [["Résoudre une équation avec des $x^2$", ["Mets tout à gauche, 0 à droite.", "Factorise.", "Utilise le produit nul."], "$x^2 - 5x = 0$ : $x(x - 5) = 0$ : 0 ou 5"], ["Résoudre un problème", ["Choisis l'inconnue.", "Traduis en équation.", "Résous, vérifie, réponds par une phrase."], ""]],
  pieges: [["Diviser par $x$.", "On perd la solution 0."], ["$x^2 = 9$, donc $x = 3$.", "Et $-3$ aussi."], ["Utiliser la règle avec $(x - 3)(x + 2) = 6$.", "Elle ne marche qu'avec **zéro**."]],
  test: [["$(x - 1)(x + 6) = 0$ ?", "1 et $-6$"], ["$x^2 = 64$ ?", "8 et $-8$"], ["$x^2 + 3x = 0$ ?", "0 et $-3$"]],
};
export const cartes = [
  formule("Règle du produit nul", "Un produit est nul si, et seulement si, au moins un de ses facteurs est nul"),
  formule("Solutions de $x^2 = a$", r`Si $a > 0$ : $\sqrt{a}$ et $-\sqrt{a}$` + "\nSi $a = 0$ : 0\nSi $a < 0$ : aucune"),
  methode("Résoudre $x^2 - 5x = 0$", ["Je factorise : $x(x - 5) = 0$", "$x = 0$ ou $x - 5 = 0$", "Solutions : 0 et 5"]),
  methode("Résoudre un problème avec une équation", ["Je choisis l'inconnue", "Je traduis l'énoncé", "Je résous", "Je vérifie et je conclus"]),
];
export const retenir = ["Produit nul : l'un OU l'autre vaut zéro.", "Mets 0 à droite, puis factorise.", "$x^2 = a$ : pense au nombre négatif."];
export const labo = carre;
