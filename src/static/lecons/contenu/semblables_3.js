import { E, choix, nombre, but, tri, pas, partie, exemple, cours, formule } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, plan } from "./outils.js";
import { angle } from "./outils_college.js";


const zoom = ["libre", { w: 360, h: 220, init: { k: 10 }, curseurs: { k: { nom: "Coefficient", min: 5, max: 20, pas: 5, fmt: (v) => "× " + fr(v / 10) } }, dessine: (sc, s, x) => { const k = s.k / 10, T = (ox, e) => [[ox, 205], [ox + 4 * e, 205], [ox + 2.75 * e, 205 - 3 * e * .97]], P = T(15, 22), Q = T(140, 22 * k); [[P, V, 1], [Q, G, k]].forEach(([t, c, m]) => { sc.poly(t, c, { opacity: .5, stroke: c, "stroke-width": 2 }); sc.txt((t[0][0] + t[1][0]) / 2, 218, fr(4 * m), c, { "font-weight": 700, "font-size": 13 }); sc.txt((t[0][0] + t[2][0]) / 2 - 10, (t[0][1] + t[2][1]) / 2, fr(4 * m), c, { "font-weight": 700, "font-size": 13, "text-anchor": "end" }); sc.txt((t[1][0] + t[2][0]) / 2 + 8, (t[1][1] + t[2][1]) / 2, fr(3.2 * m), c, { "font-weight": 700, "font-size": 13, "text-anchor": "start" }); }); x.lire(`Longueurs $\\times ${fr(k)}$, aire $\\times ${fr(k)}^2 = ${fr(k * k)}$${s.k === 10 ? " : **triangles égaux**" : ""}`); } }];
const ang = ["libre", { w: 360, h: 190, init: { a: 60, b: 40 }, curseurs: { a: { nom: "Angle en A", min: 30, max: 90, pas: 5, fmt: (v) => v + "°" }, b: { nom: "Angle en B", min: 30, max: 80, pas: 5, fmt: (v) => v + "°" } }, dessine: (sc, s, x) => { const A = s.a * Math.PI / 180, K = s.b * Math.PI / 180, t = (ox, w, c) => { const h = w / (1 / Math.tan(A) + 1 / Math.tan(K)), P = [[ox, 175], [ox + w, 175], [ox + h / Math.tan(A), 175 - h]]; sc.poly(P, c, { opacity: .5, stroke: c, "stroke-width": 2 }); return P; }; const m = s.a + s.b >= 135 ? .55 : s.a + s.b > 115 ? .8 : 1; t(15, 90 * m, V); t(150, 180 * m, G); x.lire(`Troisième angle : $180 - ${s.a} - ${s.b} = ${180 - s.a - s.b}°$`.replace("°$", "^\\circ$")); } }];

export const intro = {
  pourquoi: "Une photo agrandie, une maquette, un plan : la forme reste la même, seule la taille change. Deux triangles de même forme s'appellent des triangles **semblables**. Il suffit de comparer leurs angles pour le savoir.",
  savoir: ["reconnaître des triangles égaux ;", "reconnaître des triangles semblables ;", "calculer des longueurs et des aires."],
  avant: ["La somme des angles d'un triangle vaut 180°.", "Agrandir, c'est multiplier par un même nombre."],
};
export const etapes = [
  ...partie("1. Égaux : superposables", [
    { titre: "Le même triangle", ...E("Change le coefficient.", zoom, but("Obtiens un triangle deux fois plus grand.", (s) => s.k === 20, { k: 20 }, "Toutes les longueurs sont doublées, mais les angles n'ont pas bougé. Avec un coefficient 1, les triangles sont **égaux** : on peut les superposer.")) },
    cours("Trois façons de prouver une égalité", "Deux triangles sont **égaux** si l'on connaît :\n\n**trois côtés** égaux deux à deux ;\n\nou **deux côtés** égaux et l'**angle entre eux** ;\n\nou **un côté** égal et les **deux angles** à ses bouts.\n\nAttention : trois angles égaux ne suffisent pas, la taille peut changer."),
    { titre: "Assez d'informations ?", ...E("", null, tri("Ces triangles sont-ils forcément égaux ?", ["Oui", "Non"], [["Mêmes côtés : 4, 5 et 6", 0], ["Mêmes angles : 40°, 60° et 80°", 1], ["Côtés 5 et 7, et 50° entre eux", 0], ["Côté 6, angles 30° et 70° à ses bouts", 0]], "Avec seulement les angles, on a la forme, pas la taille.")) },
  ]),
  ...partie("2. Semblables : même forme", [
    { titre: "Deux angles suffisent", ...E("Les deux triangles ont les mêmes angles. Change-les : le troisième se calcule tout seul.", ang, but("Donne aux triangles des angles de 50° et 70°.", (s) => s.a === 50 && s.b === 70, { a: 50, b: 70 }, "Le troisième vaut forcément 60°. Deux angles fixés, et la forme est fixée.")) },
    cours("Triangles semblables", "Deux triangles sont **semblables** si leurs angles sont égaux deux à deux.\n\nAlors leurs côtés sont **proportionnels** : on passe de l'un à l'autre en multipliant par le même nombre.\n\nEt inversement : si les trois côtés sont proportionnels, les triangles sont semblables.\n\nDans Thalès, les deux triangles sont toujours semblables."),
    { titre: "Vérifier", ...E("Triangle 1 : 62° et 48°. Triangle 2 : 48° et 70°.", null, choix("Sont-ils semblables ?", ["Oui", "Non"], 0, "Triangle 1 : le troisième angle vaut $180 - 62 - 48 = 70°$. Ils ont donc tous les deux 48°, 62° et 70°.", { 1: "Calcule le troisième angle de chaque triangle." })) },
    { titre: "Avec les côtés", ...E("Côtés 3, 5, 6 et côtés 7,5, 12,5, 15.", null, nombre("Par quel nombre multiplie-t-on pour passer du petit au grand ?", 2.5, "$7,5 \\div 3 = 12,5 \\div 5 = 15 \\div 6 = 2,5$. Les triangles sont semblables.", { i: "Compare le plus petit côté de chacun." })) },
  ]),
  ...partie("3. Calculer", [
    exemple("Retrouver une longueur", "ABC et DEF sont semblables, avec $\\widehat{A} = \\widehat{D}$ et $\\widehat{B} = \\widehat{E}$. AB = 4, DE = 6, BC = 5.", [["[AB] correspond à [DE]", "Ils sont entre les mêmes angles."], ["$6 \\div 4 = 1,5$", "Le coefficient d'agrandissement."], ["$EF = 5 \\times 1,5 = 7,5$", "[BC] correspond à [EF]."]]),
    { titre: "Et l'aire ?", ...E("On agrandit un triangle 3 fois.", zoom, choix("Par combien son aire est-elle multipliée ?", ["9", "3", "6"], 0, "La base **et** la hauteur sont multipliées par 3 : $3 \\times 3 = 9$.", { 1: "Ça, c'est pour les longueurs." })) },
  ]),
];
export const defi = [E("**Défi.** Un triangle a une aire de 20 cm². On en fait une réduction de coefficient 0,5.", null, nombre("Quelle est la nouvelle aire ?", 5, "$0,5^2 = 0,25$, et $20 \\times 0,25 = 5$.", { u: "cm²" }))];
export const fiche = {
  idee: "Égaux : superposables. Semblables : même forme, taille différente.",
  cours: [["Triangles égaux", "3 côtés, ou 2 côtés et l'angle entre eux, ou 1 côté et 2 angles."], ["Triangles semblables", "Angles égaux deux à deux, donc côtés proportionnels."], ["Aires", "Longueurs $\\times k$, aires $\\times k^2$."]],
  methodes: [["Prouver que deux triangles sont semblables", ["Trouve deux angles égaux.", "Le troisième l'est aussi : 180° - la somme."], ""], ["Calculer un côté", ["Associe les côtés en face des angles égaux.", "Calcule le coefficient.", "Multiplie."], "$5 \\times 1,5 = 7,5$"]],
  pieges: [["Associer les mauvais côtés.", "Regarde les angles en face."], ["Multiplier l'aire par $k$.", "Par $k^2$."]],
  test: [["Angles 30°, 80° et 30°, 70° ?", "Semblables : troisième angle 70° et 80°"], ["Côtés 2, 3, 4 et 4, 6, 9 ?", "Non : $9 \\div 4 \\neq 2$"], ["Agrandissement 10 : aire ?", "× 100"]],
};
export const cartes = [
  formule("Quand deux triangles sont-ils semblables ?", "Quand leurs angles sont égaux deux à deux (deux suffisent)"),
  formule("Triangles semblables : que dire des côtés ?", "Ils sont proportionnels"),
  formule("Trois cas d'égalité des triangles", "Trois côtés\nDeux côtés et l'angle entre eux\nUn côté et les deux angles à ses bouts"),
  formule("Agrandissement de coefficient $k$ : longueurs, aires", "Longueurs × $k$\nAires × $k^2$"),
];
export const retenir = ["Deux angles égaux suffisent pour « semblables ».", "Côtés proportionnels : cherche le coefficient.", "Aire : coefficient au carré."];
export const labo = zoom;
