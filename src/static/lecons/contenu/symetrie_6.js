import { E, choix, nombre, but, tri, paires, pas, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, TRAIT, ENCRE, axe, plan } from "./outils.js";


const pliage = plan({ pts: { A: [4, 6, V], B: [6, 2, V], C: [2, 3, V] }, w: 15, h: 9, init: { p: 0 }, curseurs: { p: { nom: "Plier la feuille", min: 0, max: 100, pas: 5, fmt: () => "" } }, avant: (d, s) => {
  const k = Math.cos(Math.PI * s.p / 100), f = (q) => ({ x: 7.5 + (q.x - 7.5) * k, y: q.y }); d.seg({ x: 7.5, y: 0 }, { x: 7.5, y: 9 }, O, { "stroke-width": 3, "stroke-dasharray": "8 5" }); d.poly([s.A, s.B, s.C], V, { opacity: .55 }); if (s.p) d.poly([s.A, s.B, s.C].map(f), G, { opacity: .7 });
}, lecture: (s) => (s.p === 100 ? "La feuille est pliée : voici l'image, de l'autre côté de l'axe." : "L'axe orange est le pli.") });
const sym = (X0, P, p = {}) => plan({ pts: { M: [X0 - 1, P[1] - 3, O] }, w: 15, h: 9, avant: (d, s) => { d.seg({ x: X0, y: 0 }, { x: X0, y: 9 }, V, { "stroke-width": 3 }); const a = { x: P[0], y: P[1] }; d.pt(a, "A", B); d.seg(a, s.M, TRAIT, { "stroke-dasharray": "4 4" }); if (s.M.x === 2 * X0 - P[0] && s.M.y === P[1]) { d.poly([{ x: X0, y: P[1] }, { x: X0 + .5, y: P[1] }, { x: X0 + .5, y: P[1] + .5 }, { x: X0, y: P[1] + .5 }], "none", { stroke: G, "stroke-width": 2 }); } }, lecture: (s) => `A est à ${Math.abs(X0 - P[0])} carreaux de l'axe, M est à ${Math.abs(X0 - s.M.x)}`, ...p });
const med = plan({ pts: { M: [5, 7, O] }, w: 15, h: 9, avant: (d, s) => { const A = { x: 3, y: 3 }, C = { x: 11, y: 3 }; d.seg({ x: 7, y: 0 }, { x: 7, y: 9 }, V, { "stroke-width": 2, "stroke-dasharray": "7 5" }); d.seg(A, C, ENCRE, { "stroke-width": 3 }); d.pt(A, "A", B); d.pt(C, "B", G); d.seg(s.M, A, B, { "stroke-width": 2 }); d.seg(s.M, C, G, { "stroke-width": 2 }); }, lecture: (s) => { const a = Math.hypot(s.M.x - 3, s.M.y - 3), b = Math.hypot(s.M.x - 11, s.M.y - 3); return `MA = **${fr(Math.round(a * 10) / 10)}** et MB = **${fr(Math.round(b * 10) / 10)}**` + (Math.abs(a - b) < .001 ? " : égales !" : ""); } });

export const intro = {
  pourquoi: "Un papillon, ton visage dans un miroir, une tache d'encre sur une feuille pliée : tout cela se ressemble des deux côtés d'une ligne. Cette ligne s'appelle un axe de symétrie.",
  savoir: ["construire le symétrique d'une figure ;", "trouver les axes de symétrie ;", "comprendre la médiatrice d'un segment."],
  avant: ["Perpendiculaire : qui fait un angle droit."],
};
export const etapes = [
  ...partie("1. Plier la feuille", [
    { titre: "Le pli", ...E("Le triangle violet vient d'être peint : la peinture est encore fraîche. Plie la feuille le long de la ligne orange.", pliage, but("Plie complètement.", (s) => s.p === 100, { p: 100 }, "Le triangle vert est le **symétrique** du violet par rapport à l'axe. Déplace les sommets pour voir : il suit toujours.")) },
    cours("Deux figures symétriques", "Deux figures sont **symétriques par rapport à une droite** si elles se superposent quand on plie le long de cette droite.\n\nLa droite s'appelle l'**axe de symétrie**.\n\nLe symétrique a la **même forme** et la **même taille** : mêmes longueurs, mêmes angles, même aire. Mais il est retourné, comme dans un miroir."),
    { titre: "Ce qui ne change pas", ...E("Un triangle a des côtés de 3, 4 et 5 cm. On construit son symétrique.", null, nombre("Combien mesure le plus grand côté du symétrique ?", 5, "La symétrie conserve les longueurs.", { u: "cm" })) },
  ]),
  ...partie("2. Construire le symétrique d'un point", [
    { titre: "Droit et à la même distance", ...E("Place M au symétrique de A. L'axe violet est le miroir.", sym(7, [4, 5]), but("Place M au symétrique de A.", (s) => s.M.x === 10 && s.M.y === 5, { M: { x: 10, y: 5 } }, "On traverse l'axe **à angle droit**, et on va à la **même distance** de l'autre côté : 3 carreaux avant, 3 carreaux après.")) },
    { titre: "Encore", ...E("", sym(9, [14, 6]), but("Place M au symétrique de A.", (s) => s.M.x === 4 && s.M.y === 6, { M: { x: 4, y: 6 } }, "5 carreaux d'un côté, 5 carreaux de l'autre.")) },
    { titre: "Un point sur l'axe", ...E("Le point K est **exactement sur** l'axe.", null, choix("Où est son symétrique ?", ["C'est K lui-même", "De l'autre côté", "Il n'en a pas"], 0, "Il est à la distance 0 : quand on plie, il ne bouge pas.")) },
    { titre: "Trouve l'erreur", ...E("Pour une figure entière, on construit le symétrique de chaque sommet, puis on relie.", null, choix("Une droite et sa symétrique coupent l'axe...", ["au même point", "en deux points différents", "jamais"], 0, "Un point de l'axe est son propre symétrique. C'est une bonne façon de vérifier un dessin.")) },
  ]),
  ...partie("3. Les axes d'une figure", [
    { titre: "Combien d'axes ?", ...E("Une figure a un axe de symétrie si, pliée le long de cet axe, ses deux moitiés se superposent.", null, paires("Associe.", [["Rectangle", "2 axes"], ["Carré", "4 axes"], ["Triangle isocèle", "1 axe"], ["Cercle", "une infinité d'axes"]], "Le rectangle se plie par le milieu de ses côtés, mais **pas** par ses diagonales : essaie avec une feuille ! Un triangle équilatéral a 3 axes.")) },
    { titre: "Les lettres", ...E("", null, tri("Cette lettre a-t-elle un axe de symétrie ?", ["Oui", "Non"], [["A", 0], ["F", 1], ["M", 0], ["N", 1], ["E", 0]], "A et M : axe vertical. E : axe horizontal. N se superpose seulement en la tournant d'un demi-tour.")) },
  ]),
  ...partie("4. La médiatrice", [
    { titre: "À égale distance", ...E("Tu habites en M. Tu veux être à la même distance de ton ami A et de ton ami B. Déplace M.", med, but("Trouve un endroit où MA = MB.", (s) => s.M.x === 7, { M: { x: 7, y: 7 } }, "Tous les bons endroits sont sur la ligne en pointillés : la **médiatrice** de [AB].")) },
    cours("La médiatrice", "La **médiatrice** d'un segment est la droite qui le coupe **en son milieu** et **à angle droit**.\n\nC'est l'axe de symétrie du segment.\n\nTous ses points sont à la même distance des deux bouts. Et tous les points à la même distance des deux bouts sont dessus.\n\nDans un triangle, les trois médiatrices se coupent en un même point. Il est à égale distance des trois sommets : c'est le centre du cercle qui passe par les trois sommets, le **cercle circonscrit**."),
  ]),
];
export const defi = [E("**Défi.** Trois villages A, B et C veulent construire une piscine à la même distance des trois.", null, choix("Où la construire ?", ["Au point où se coupent les médiatrices", "Au milieu de [AB]", "Au point où se coupent les bissectrices"], 0, "Sur la médiatrice de [AB], on est à égale distance de A et B. Sur celle de [BC], de B et C. Au croisement, les trois distances sont égales."))];
export const fiche = {
  idee: "La symétrie axiale, c'est un pliage. L'axe est le pli.",
  cours: [["Symétrique d'un point", "On traverse l'axe à angle droit, et on va à la même distance."], ["Ce qui est conservé", "Longueurs, angles, aires, alignement."], ["Axes", "Carré : 4. Rectangle : 2. Losange : 2. Triangle équilatéral : 3. Isocèle : 1."], ["Médiatrice de [AB]", "Passe par le milieu, perpendiculaire à [AB]. Ses points vérifient MA = MB."]],
  methodes: [["Construire le symétrique d'un point", ["Trace à l'équerre la perpendiculaire à l'axe passant par le point.", "Mesure la distance à l'axe.", "Reporte-la de l'autre côté."], ""], ["Tracer une médiatrice au compas", ["Ouvre le compas à plus de la moitié du segment.", "Trace un arc depuis chaque bout.", "Relie les deux croisements."], ""]],
  pieges: [["Dire que les diagonales d'un rectangle sont des axes.", "Plie une feuille : ça ne se superpose pas."], ["Glisser la figure au lieu de la retourner.", "Un miroir inverse la gauche et la droite."]],
  test: [["Symétrique d'un point de l'axe ?", "Lui-même"], ["Nombre d'axes d'un carré ?", "4"], ["M est sur la médiatrice de [AB], MA = 6 cm. MB ?", "6 cm"]],
};
export const cartes = [
  methode("Construire le symétrique d'un point", ["Je trace la perpendiculaire à l'axe qui passe par le point", "Je reporte la même distance de l'autre côté"]),
  formule("Que conserve la symétrie axiale ?", "Les longueurs, les angles, les aires"),
  formule("Nombre d'axes : carré, rectangle, triangle équilatéral, isocèle", "4, 2, 3, 1"),
  formule("Qu'est-ce que la médiatrice de [AB] ?", "La droite perpendiculaire à [AB] qui passe par son milieu"),
  formule("Que sait-on d'un point M de la médiatrice de [AB] ?", "MA = MB"),
];
export const retenir = ["Symétrie axiale = pliage.", "À angle droit, et à la même distance.", "Sur la médiatrice, on est à égale distance des deux bouts."];
export const labo = pliage;
