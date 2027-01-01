import { r, E, choix, nombre, but, tri, pas, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { B, O } from "./outils.js";
import { schema } from "./outils_college.js";


const bal = (eq, p) => ["balance", { eq, ...p }];
const barreP = (m, t) => schema([[m, ""]], { total: t });

export const intro = {
  pourquoi: "« Je pense à un nombre, je le multiplie par 3, je trouve 24. » Trouver ce nombre, c'est résoudre une équation. Une équation est une égalité avec un nombre caché, et ton travail est de le démasquer.",
  savoir: ["comprendre ce qu'est une équation ;", "tester si un nombre est solution ;", "résoudre $x + b = c$ et $ax = c$."],
  avant: ["Une lettre remplace un nombre.", "$3x$, c'est $3 \\times x$."],
};
export const etapes = [
  ...partie("1. Un nombre caché", [
    { titre: "La balance", ...E("Dans la boîte $x$, un nombre est caché. Les deux plateaux sont en équilibre : ils pèsent pareil. Chaque bille vaut 1.", bal([1, 3, 0, 8]), but("Trouve ce que vaut la boîte $x$.", (s) => s.a === 1 && s.b === 0, { a: 1, b: 0, c: 0, d: 5 }, "On enlève 3 billes de chaque côté : la balance reste en équilibre. La boîte vaut 5.", "Enlève la même chose des deux côtés.")) },
    cours("Une équation", "$x + 3 = 8$ est une **équation** : une égalité avec un nombre inconnu, appelé l'**inconnue**.\n\n**Résoudre** l'équation, c'est trouver toutes les valeurs de $x$ qui rendent l'égalité vraie. Ce sont les **solutions**.\n\nIci, la solution est 5, car $5 + 3 = 8$."),
    { titre: "Tester", ...E("Pour savoir si un nombre est solution, on remplace $x$ et on regarde.", null, choix("Lequel est solution de $4x = 28$ ?", ["7", "24", "32"], 0, "$4 \\times 7 = 28$. Attention : $4x$ veut dire $4 \\times x$, pas $4 + x$.")) },
  ]),
  ...partie("2. L'opération inverse", [
    { titre: "Avec une addition", ...E("$x + 12 = 30$. Le tout est 30, une partie est 12.", barreP([["x", 18, O], ["12", 12, B]], "30"), nombre("Combien vaut $x$ ?", 18, "L'addition se défait par une soustraction : $x = 30 - 12 = 18$.")) },
    { titre: "Avec une multiplication", ...E("$5x = 35$ : cinq barres identiques font 35.", barreP([1, 2, 3, 4, 5].map(() => ["x", 7, O]), "35"), nombre("Combien vaut $x$ ?", 7, "La multiplication se défait par une division : $x = 35 \\div 5 = 7$.")) },
    { titre: "Une soustraction", ...E("$x - 9 = 4$ : après avoir enlevé 9, il reste 4.", null, nombre("Combien y avait-il au départ ?", 13, "On remet les 9 enlevés : $x = 4 + 9 = 13$. On vérifie : $13 - 9 = 4$.")) },
    { titre: "Quelle opération ?", ...E("", null, tri("Quelle opération donne $x$ ?", ["Addition", "Soustraction", "Division"], [["$x + 7 = 20$", 1], ["$6x = 42$", 2], ["$x - 5 = 11$", 0], ["$8 + x = 15$", 1], ["$3x = 10$", 2]], "On fait toujours l'opération contraire de celle qu'on voit.")) },
  ]),
  ...partie("3. Des solutions de toutes sortes", [
    { titre: "Pas toujours un entier", ...E("$4x = 10$.", null, nombre("Combien vaut $x$ ?", 2.5, r`$x = 10 \div 4 = 2,5$. Et si la division ne tombe pas juste, on garde une fraction : $3x = 10$ donne $x = \dfrac{10}{3}$.`)) },
    { titre: "Ou un négatif", ...E("$x + 6 = 2$ : il faut ajouter 6 pour arriver à 2.", ["droite", { min: -6, max: 6, grad: 1, pas: 1, etiq: (v) => fr(v), points: [{ nom: "x", x: 1 }], lecture: (s) => `$${fr(s.x)} + 6 = ${fr(s.x + 6)}$` }], but("Place $x$ au bon endroit.", (s) => s.x === -4, { x: -4 }, "$x = 2 - 6 = -4$.")) },
    { titre: "Un problème", ...E("Trois places de concert et rien d'autre coûtent 54 €. On note $x$ le prix d'une place.", null, pas("Trouve le prix d'une place.", [["Quelle équation ?", [["$3x = 54$", true], ["$x + 3 = 54$", false, "Trois places, c'est 3 fois le prix."], ["$x = 3 \\times 54$", false, "54 € est le prix total."]], "Traduis."], ["Résoudre", [["$x = 54 \\div 3 = 18$", true], ["$x = 54 - 3 = 51$", false, "On défait une multiplication par une division."]], "Calcule."]], "Une place coûte 18 €.", "On vérifie : $3 \\times 18 = 54$.")) },
  ]),
];
export const defi = [E("**Défi.** Deux boîtes identiques et 3 billes pèsent autant que 11 billes.", bal([2, 3, 0, 11]), but("Trouve ce que vaut une boîte.", (s) => s.a === 1 && s.b === 0 && s.d === 4, { a: 1, b: 0, c: 0, d: 4 }, "On enlève d'abord 3 billes, puis on partage en deux : 4."))];
export const fiche = {
  idee: "Résoudre une équation, c'est retrouver le nombre caché en faisant l'opération contraire.",
  cours: [["Solution", "Un nombre qui rend l'égalité vraie."], ["$x + b = c$", "$x = c - b$"], ["$x - b = c$", "$x = c + b$"], ["$ax = c$", "$x = c \\div a$"]],
  methodes: [["Résoudre", ["Repère l'opération faite sur $x$.", "Fais l'opération contraire.", "Vérifie en remplaçant."], "$5x = 35$, $x = 35 \\div 5 = 7$, et $5 \\times 7 = 35$"]],
  pieges: [["$4x = 28$, donc $x = 24$", "$4x = 4 \\times x$ : on divise, $x = 7$."], ["Oublier de vérifier.", "Remplace $x$ : c'est rapide et sûr."]],
  test: [["$x + 8 = 15$ ?", "$x = 7$"], ["$9x = 63$ ?", "$x = 7$"], ["$x - 3 = 10$ ?", "$x = 13$"]],
};
export const cartes = [
  formule("Résoudre $x + b = c$", "$x = c - b$"),
  formule("Résoudre $ax = c$", "$x = c \\div a$"),
  formule("Qu'est-ce qu'une solution d'une équation ?", "Un nombre qui rend l'égalité vraie quand on remplace $x$"),
  methode("Vérifier une solution", ["Je remplace $x$ par le nombre", "Je calcule chaque côté", "Je regarde si c'est égal"]),
];
export const retenir = ["On défait + par −, et × par ÷.", "On vérifie toujours en remplaçant."];
export const labo = bal([1, 3, 0, 8]);
