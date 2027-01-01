import { r, E, choix, nombre, but, pas, partie, cours, formule, methode } from "../dsl.js";
import { fr, borne } from "../base.js";
import { V, B, G, O, DOUX } from "./outils.js";
import { angle } from "./outils_college.js";


const moy = ["libre", { w: 360, h: 180, init: { v: [3, 9, 5, 7] }, dessine: (sc, s, x) => { const Y = (v) => 150 - 12 * v, m = s.v.reduce((a, b) => a + b, 0) / s.v.length; sc.seg(20, 150, 340, 150, DOUX); s.v.forEach((v, i) => { const X = 60 + 80 * i; for (let k = 0; k < v; k++) sc.rect(X - 22, Y(k + 1) + 1, 44, 10, V, { rx: 2 }); sc.txt(X, 170, ["Ali", "Bea", "Chloé", "Dan"][i], DOUX, { "font-size": 13 }); sc.poignee("v" + i, X, Y(v), (_, w) => { x.s.v = x.s.v.map((q, j) => (j === i ? borne(Math.round((150 - w) / 12), 0, 11) : q)); x.touche(); }, { c: O, pas: 12, nom: "Pile " + (i + 1) }); }); sc.seg(20, Y(m), 340, Y(m), G, { "stroke-width": 2.5, "stroke-dasharray": "7 5" }); x.lire(`Total : ${s.v.join(" + ")} = ${m * 4}. Moyenne : $${m * 4} \\div 4 = \\mathbf{${fr(m)}}$`); } }];

export const intro = {
  pourquoi: "« En moyenne, les élèves dorment 8 heures. » « 30 % de la classe vient à vélo. » Ces phrases résument beaucoup de données en un seul nombre. Mais que veulent-elles vraiment dire ?",
  savoir: ["calculer une fréquence ;", "lire et construire des diagrammes ;", "calculer une moyenne et la comprendre."],
  avant: ["Effectif : combien de fois une réponse apparaît.", "Fractions et pourcentages."],
};
export const etapes = [
  ...partie("1. La fréquence", [
    { titre: "Comparer deux classes", ...E("En 5e A, 6 élèves sur 20 viennent à vélo. En 5e B, 7 élèves sur 28.", null, choix("Dans quelle classe le vélo est-il le plus utilisé, **en proportion** ?", ["En 5e A", "En 5e B", "Pareil"], 0, r`$\dfrac{6}{20} = 0,30$ et $\dfrac{7}{28} = 0,25$. Il y a plus de vélos en B, mais aussi plus d'élèves.`)) },
    cours("Effectif et fréquence", "L'**effectif** : combien de fois une valeur apparaît.\n\nL'**effectif total** : combien il y a de données en tout.\n\n$$\\text{fréquence} = \\dfrac{\\text{effectif}}{\\text{effectif total}}$$\n\nOn l'écrit en fraction, en décimal ou en pourcentage : $\\dfrac{6}{20} = 0,3 = 30\\,\\%$.\n\nToutes les fréquences additionnées font **1**, soit 100 %."),
    { titre: "À toi", ...E("Sur 50 livres empruntés, 12 sont des mangas.", null, nombre("Quelle est la fréquence des mangas, en pourcentage ?", 24, r`$\dfrac{12}{50} = \dfrac{24}{100} = 24\,\%$.`, { u: "%" })) },
    { titre: "Le reste", ...E("Foot : 45 %. Basket : 30 %. Les autres font du judo.", null, nombre("Quel est le pourcentage du judo ?", 25, "$100 - 45 - 30 = 25$.", { u: "%" })) },
  ]),
  ...partie("2. Les diagrammes", [
    { titre: "Barres et disque", ...E("Tire sur les barres. Le disque suit : un tour complet, 360°, représente tout le monde.", ["diagrammes", { noms: ["À pied", "Bus", "Vélo"], effectifs: [4, 4, 4], max: 12 }], but("Montre **6 à pied, 3 en bus, 3 à vélo**.", (s) => s.e.join() === "6,3,3", { e: [6, 3, 3] }, "6 sur 12, c'est la moitié : 180°. 3 sur 12, c'est un quart : 90°.")) },
    { titre: "L'angle d'un secteur", ...E("Dans un diagramme circulaire, les angles sont **proportionnels** aux effectifs.", null, pas("10 élèves sur 40 ont choisi l'espagnol. Quel angle ?", [["Un élève correspond à", [["$360 \\div 40 = 9°$", true], ["$40 \\div 360$", false, "On partage le tour entre les élèves."], ["$360 \\div 10 = 36°$", false, "Le tour représente **tous** les élèves."]], "Passe par l'unité."], ["10 élèves", [["$10 \\times 9 = 90°$", true], ["$9 + 10 = 19°$", false, "10 fois plus."]], "Multiplie."]], "L'espagnol occupe un quart du disque : 90°.", "")) },
  ]),
  ...partie("3. La moyenne", [
    { titre: "Tout égaliser", ...E("Chaque pile montre le nombre de bonbons d'un ami. La ligne verte montre combien chacun aurait si on **partageait équitablement**.", moy, but("Règle les piles pour que la moyenne soit exactement **8**.", (s) => s.v.reduce((a, b) => a + b, 0) === 32, { v: [6, 10, 7, 9] }, "Il faut un total de 32 : $32 \\div 4 = 8$. Il y a plein de façons d'y arriver.", "Quel total faut-il pour 4 amis ?")) },
    cours("Calculer une moyenne", "$$\\text{moyenne} = \\dfrac{\\text{somme de toutes les valeurs}}{\\text{nombre de valeurs}}$$\n\nC'est ce que chacun aurait si tout était partagé de façon égale.\n\nElle est toujours **entre** la plus petite et la plus grande valeur."),
    { titre: "À toi", ...E("Tes notes : 12, 8, 15 et 13.", null, nombre("Quelle est ta moyenne ?", 12, "$12 + 8 + 15 + 13 = 48$, et $48 \\div 4 = 12$.")) },
    { titre: "Un zéro compte", ...E("Buts marqués en 5 matchs : 3, 0, 2, 0, 5.", null, nombre("Quelle est la moyenne par match ?", 2, "$10 \\div 5 = 2$. Les matchs à 0 but comptent dans le nombre de matchs !", { i: "Combien de matchs en tout ?" })) },
  ]),
];
export const defi = [E("**Défi.** Après 3 contrôles, ta moyenne est 11.", null, nombre("Quelle note te faut-il au quatrième pour arriver à 12 de moyenne ?", 15, "3 contrôles à 11 : 33 points. Il faut $4 \\times 12 = 48$ points. $48 - 33 = 15$.", { i: "Raisonne avec les totaux." }))];
export const fiche = {
  idee: "La fréquence compare des groupes de tailles différentes. La moyenne partage tout de façon égale.",
  cours: [["Fréquence", r`$\dfrac{\text{effectif}}{\text{effectif total}}$, la somme fait 100 %`], ["Moyenne", r`$\dfrac{\text{somme des valeurs}}{\text{nombre de valeurs}}$`], ["Diagramme circulaire", "360° pour tout le monde."]],
  methodes: [["Trouver l'angle d'un secteur", ["Divise 360 par l'effectif total.", "Multiplie par l'effectif."], "10 sur 40 : $9 \\times 10 = 90°$"]],
  pieges: [["Oublier les zéros dans la moyenne.", "Ils comptent dans le nombre de valeurs."], ["Comparer des effectifs de groupes différents.", "On compare les **fréquences**."]],
  test: [["Moyenne de 4, 6 et 11 ?", "7"], ["9 sur 36 : fréquence ?", "25 %"], ["Angle pour 50 % ?", "180°"]],
};
export const cartes = [
  formule("Fréquence", r`$\dfrac{\text{effectif}}{\text{effectif total}}$`),
  formule("Moyenne", r`$\dfrac{\text{somme des valeurs}}{\text{nombre de valeurs}}$`),
  formule("Somme de toutes les fréquences", "1, soit 100 %"),
  methode("Angle d'un secteur dans un diagramme circulaire", ["$360 \\div$ effectif total", "Je multiplie par l'effectif"]),
];
export const retenir = ["Fréquence : une part du total.", "Moyenne : tout partagé également.", "Les zéros comptent."];
export const labo = moy;
