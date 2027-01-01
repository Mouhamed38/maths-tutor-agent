import { E, choix, nombre, but, tri, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { V, B, G } from "./outils.js";


const bag = (p = {}) => ["libre", { w: 360, h: 170, init: { a: 3, b: 3, c: 8 }, curseurs: { a: { nom: "Baguette violette", min: 1, max: 9 }, b: { nom: "Baguette verte", min: 1, max: 9 }, c: { nom: "Baguette bleue", min: 4, max: 10 } }, dessine: (sc, s, x) => { const e = 30, o = 180 - s.c * e / 2, y = 140, ok = s.a + s.b > s.c && Math.abs(s.a - s.b) < s.c; sc.seg(o, y, o + s.c * e, y, B, { "stroke-width": 7, "stroke-linecap": "round" }); let C, D; if (ok) { const u = (s.a ** 2 - s.b ** 2 + s.c ** 2) / (2 * s.c), v = Math.sqrt(s.a ** 2 - u ** 2); const k = Math.min(1, 125 / (v * e)); C = D = [o + u * e, y - v * e * k]; } else { const pl = s.a + s.b === s.c ? 0 : .25; C = [o + s.a * e * Math.cos(pl), y - s.a * e * Math.sin(pl)]; D = [o + s.c * e - s.b * e * Math.cos(pl), y - s.b * e * Math.sin(pl)]; } sc.seg(o, y, ...C, V, { "stroke-width": 7, "stroke-linecap": "round" }); sc.seg(o + s.c * e, y, ...D, G, { "stroke-width": 7, "stroke-linecap": "round" }); const M = Math.max(s.a, s.b, s.c), r = s.a + s.b + s.c - M; x.lire(`La plus longue : **${M}**. Les deux autres : $${[s.a, s.b, s.c].sort((p, q) => p - q).slice(0, 2).join(" + ")} = ${r}$<br>` + (r > M ? "Le triangle se ferme ✓" : r === M ? "Tout est aplati : les points sont alignés" : "Trop court, ça ne se ferme pas")); }, ...p }];

export const intro = {
  pourquoi: "Pour aller de chez toi au collège, passer par la boulangerie rallonge toujours un peu le chemin. Cette évidence a un nom en maths : l'**inégalité triangulaire**. Elle dit tout de suite si un triangle peut exister.",
  savoir: ["savoir si un triangle est constructible ;", "construire un triangle dans tous les cas ;", "calculer des angles."],
  avant: ["La somme des angles d'un triangle fait 180°.", "Construire un triangle au compas."],
};
export const etapes = [
  ...partie("1. Ça ferme ou pas ?", [
    { titre: "Trois baguettes", ...E("Tu as trois baguettes. Pour l'instant, le triangle ne se ferme pas.", bag(), but("Garde la bleue à **8**, et fais un triangle qui se ferme.", (s) => s.c === 8 && s.a + s.b > 8 && Math.abs(s.a - s.b) < 8, { a: 5, b: 6, c: 8 }, "Il faut que les deux autres, mises bout à bout, soient **plus longues** que la bleue.")) },
    cours("L'inégalité triangulaire", "Dans un triangle, chaque côté est plus petit que la somme des deux autres.\n\n**Pour vérifier vite** : on compare seulement **le plus long** à la somme des deux autres.\n\nPlus long < somme : le triangle existe.\n\nPlus long = somme : les trois points sont **alignés**.\n\nPlus long > somme : impossible."),
    { titre: "Trier", ...E("", null, tri("Ce triangle existe-t-il ?", ["Oui", "Non", "Points alignés"], [["3, 4, 5", 0], ["2, 3, 7", 1], ["6, 6, 6", 0], ["4, 5, 9", 2], ["10, 4, 5", 1]], "$3 + 4 > 5$. $2 + 3 < 7$. $4 + 5 = 9$. $4 + 5 < 10$.")) },
    { titre: "Alignés", ...E("AB = 7, BC = 4 et AC = 11.", null, choix("Que peut-on dire ?", ["B est sur le segment [AC]", "ABC est un vrai triangle", "C'est impossible"], 0, "$7 + 4 = 11$ : passer par B ne rallonge pas. B est donc sur le chemin.")) },
  ]),
  ...partie("2. Construire", [
    cours("Trois situations", "**Trois longueurs** : règle et compas.\n\n**Deux longueurs et l'angle entre elles** : on trace un côté, on mesure l'angle au rapporteur, on reporte la seconde longueur.\n\n**Une longueur et les deux angles à ses bouts** : on trace le côté, puis un angle à chaque bout. Les deux demi-droites se coupent au troisième sommet.\n\nToujours commencer par un **dessin à main levée**, avec toutes les informations."),
    { titre: "Le bon outil", ...E("", null, paires("Par quoi commencer ?", [["AB = 6, AC = 5, BC = 4", "tracer [AB], puis deux arcs de cercle"], ["AB = 6, AC = 5, $\\widehat{A} = 40°$", "tracer [AB], puis un angle de 40° en A"], ["AB = 6, $\\widehat{A} = 40°$, $\\widehat{B} = 70°$", "tracer [AB], puis un angle à chaque bout"]], "Les informations données choisissent la méthode.")) },
  ]),
  ...partie("3. Des angles à calculer", [
    exemple("Avec un triangle isocèle", "ABC est isocèle en A, et $\\widehat{B} = 65°$. Combien mesure $\\widehat{A}$ ?", [["$\\widehat{C} = \\widehat{B} = 65°$", "Isocèle en A : les deux angles à la base sont égaux."], ["$65 + 65 = 130$", ""], ["$180 - 130 = 50$", "$\\widehat{A} = 50°$."]]),
    { titre: "À toi", ...E("Un triangle est **rectangle**. Un de ses angles aigus mesure 28°.", null, nombre("Combien mesure l'autre angle aigu ?", 62, "$180 - 90 - 28 = 62$. Dans un triangle rectangle, les deux angles aigus font 90° ensemble.", { u: "°" })) },
    { titre: "Possible ?", ...E("Quelqu'un te demande un triangle avec deux angles droits.", null, choix("Peux-tu le construire ?", ["Non, la somme dépasserait 180°", "Oui, avec une équerre"], 0, "$90 + 90 = 180$ : il ne resterait rien pour le troisième angle. Les deux côtés seraient parallèles.")) },
  ]),
];
export const defi = [E("**Défi.** Un triangle a un côté de 5 et un côté de 9. Le troisième côté est un nombre entier.", bag({ init: { a: 5, b: 9, c: 8 } }), nombre("Combien de longueurs sont possibles ?", 9, "Il doit être plus grand que $9 - 5 = 4$ et plus petit que $9 + 5 = 14$ : de 5 à 13, cela fait 9 valeurs.", { i: "Cherche la plus petite et la plus grande." }))];
export const fiche = {
  idee: "Un détour est toujours plus long que la ligne droite.",
  cours: [["Inégalité triangulaire", "Le plus long côté est plus petit que la somme des deux autres."], ["Égalité", "AB + BC = AC : B est sur [AC]."], ["Angles", "Leur somme fait 180°."]],
  methodes: [["Un triangle existe-t-il ?", ["Repère le plus long côté.", "Additionne les deux autres.", "Compare."], "2, 3, 7 : $2 + 3 = 5 < 7$, impossible"]],
  pieges: [["Additionner n'importe quels côtés.", "On compare toujours le plus **long** à la somme des deux autres."], ["Construire sans dessin à main levée.", "Il évite presque toutes les erreurs."]],
  test: [["5, 5, 9 : possible ?", "Oui, $10 > 9$"], ["3, 6, 9 ?", "Points alignés"], ["Angles 100° et 45° : le troisième ?", "35°"]],
};
export const cartes = [
  formule("Comment savoir si un triangle existe ?", "Le plus long côté doit être plus petit que la somme des deux autres"),
  formule("AB + BC = AC : que dire de B ?", "B est sur le segment [AC]"),
  formule("Les deux angles aigus d'un triangle rectangle", "Leur somme fait 90°"),
  methode("Triangle isocèle en A avec $\\widehat{B} = 65°$", ["$\\widehat{C} = 65°$", "$\\widehat{A} = 180 - 2 \\times 65 = 50°$"]),
];
export const retenir = ["Le plus long contre la somme des deux autres.", "Les angles font 180° en tout.", "Un dessin à main levée d'abord."];
export const labo = bag();
