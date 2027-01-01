import { r, E, choix, nombre, but, paires, pas, partie, exemple, cours, formule } from "../dsl.js";
import { V, B, O, ENCRE } from "./outils.js";


const pyr = ["libre", { w: 360, h: 210, init: { n: 4, h: 5 }, curseurs: { n: { nom: "Côtés de la base", min: 3, max: 10 }, h: { nom: "Hauteur", min: 2, max: 7 } }, dessine: (sc, s, x) => { const P = (i) => { const a = 2 * Math.PI * i / s.n + .6; return [180 + 92 * Math.cos(a), 170 + 27 * Math.sin(a)]; }, S = [180, 170 - 22 * s.h], I = [...Array(s.n).keys()]; sc.poly(I.map(P), B, { opacity: .45 }); for (const i of I) sc.poly([P(i), P(i + 1), S], V, { opacity: .3, stroke: ENCRE, "stroke-width": 1.5 }); sc.seg(...S, 180, 170, O, { "stroke-dasharray": "5 4", "stroke-width": 2.5 }); sc.txt(192, 175 - 11 * s.h, "h", O, { "font-weight": 700 }); sc.rond(...S, 4, ENCRE); sc.txt(180, S[1] - 8, "S", ENCRE, { "font-weight": 700 }); x.lire(`${s.n + 1} faces, ${2 * s.n} arêtes, ${s.n + 1} sommets`); } }];
const verse = ["libre", { w: 360, h: 190, init: { k: 0 }, curseurs: { k: { nom: "Cônes versés", min: 0, max: 3 } }, dessine: (sc, s, x) => { sc.poly([[30, 50], [130, 50], [80, 170]], s.k < 3 ? B : "none", { opacity: .8, stroke: ENCRE, "stroke-width": 2 }); sc.add("ellipse", { cx: 80, cy: 50, rx: 50, ry: 12, fill: "#171a2e", stroke: ENCRE, "stroke-width": 2 }); const h = 40 * s.k; sc.rect(210, 170 - h, 100, h, B, { opacity: .8 }); sc.rect(210, 50, 100, 120, "none", { stroke: ENCRE, "stroke-width": 2 }); sc.add("ellipse", { cx: 260, cy: 50, rx: 50, ry: 12, fill: "none", stroke: ENCRE, "stroke-width": 2 }); sc.txt(170, 115, "→", O, { "font-size": 30 }); x.lire(s.k === 3 ? "**3** cônes remplissent exactement le cylindre !" : `${s.k} cône${s.k > 1 ? "s" : ""} versé${s.k > 1 ? "s" : ""}`); } }];

export const intro = {
  pourquoi: "Un cornet de glace et un verre ont la même ouverture et la même hauteur. Combien de cornets pour remplir le verre ? La réponse, toujours la même, donne la formule de toutes les pyramides et de tous les cônes.",
  savoir: ["décrire une pyramide et un cône ;", "calculer leur volume ;", "reconnaître leur patron."],
  avant: ["Volume d'un prisme ou d'un cylindre : aire de la base × hauteur.", "Aires : carré, rectangle, triangle, disque."],
};
export const etapes = [
  ...partie("1. Les reconnaître", [
    { titre: "Une base et un sommet", ...E("Une **pyramide** : une base (un polygone) et un sommet S. Autour, des triangles. Change la base.", pyr, but("Fabrique une pyramide à base **pentagonale** (5 côtés).", (s) => s.n === 5, { n: 5 }, "6 faces : la base et 5 triangles. Avec encore plus de côtés, elle ressemble à un cône.")) },
    cours("Le vocabulaire", "**Hauteur** : le segment qui part du sommet et tombe **à angle droit** sur la base.\n\n**Cône** : la base est un disque. Un triangle rectangle qui tourne autour d'un côté fabrique un cône. Le segment du sommet au bord du disque s'appelle une **génératrice**.\n\nAttention : la hauteur et la génératrice ne sont pas égales. La génératrice est penchée, donc plus longue."),
    { titre: "Patrons", ...E("", null, paires("Quel solide obtient-on en pliant ?", [["Un carré et 4 triangles", "une pyramide à base carrée"], ["4 triangles équilatéraux", "un tétraèdre régulier"], ["Un disque et un morceau de disque", "un cône"]], "Une pyramide à base triangulaire s'appelle un **tétraèdre**.")) },
  ]),
  ...partie("2. Le volume", [
    { titre: "Verser", ...E("Même base, même hauteur. Verse l'eau du cône dans le cylindre.", verse, but("Remplis le cylindre.", (s) => s.k === 3, { k: 3 }, "Il faut exactement 3 cônes. Un cône, c'est donc le **tiers** du cylindre.")) },
    cours("La formule", r`$$\mathcal{V} = \dfrac{\text{aire de la base} \times \text{hauteur}}{3}$$` + "\n\nLa même pour toutes les pyramides et tous les cônes.\n\n" + r`Pour un cône : $\mathcal{V} = \dfrac{\pi \times r^2 \times h}{3}$.`),
    exemple("La pyramide du Louvre", "Base carrée de 35 m de côté, hauteur 21 m.", [["Aire de la base : $35 \\times 35 = 1\\,225$ m²", "C'est un carré."], ["$1\\,225 \\times 21 = 25\\,725$", "Base × hauteur : ce serait le volume de la boîte autour."], ["$25\\,725 \\div 3 = 8\\,575$ m³", "On divise par 3."]]),
    { titre: "À toi", ...E("Une pyramide a une base rectangulaire de 6 cm sur 5 cm, et une hauteur de 4 cm.", null, nombre("Quel est son volume ?", 40, "$30 \\times 4 \\div 3 = 40$.", { u: "cm³" })) },
    { titre: "Un cône", ...E("Rayon 3 cm, hauteur 10 cm.", null, choix("Quel est son volume exact ?", ["$30\\pi$ cm³", "$90\\pi$ cm³", "$10\\pi$ cm³", "$20\\pi$ cm³"], 0, r`$\dfrac{\pi \times 9 \times 10}{3} = 30\pi \approx 94$ cm³.`, { 1: "Ça, c'est le cylindre. Divise par 3." })) },
  ]),
  ...partie("3. Trouver la hauteur", [
    { titre: "Avec Pythagore", ...E("Dans un cône, le rayon, la hauteur et la génératrice forment un triangle **rectangle**. Rayon 5 cm, génératrice 13 cm.", null, nombre("Quelle est la hauteur ?", 12, "$13^2 - 5^2 = 169 - 25 = 144$, et $\\sqrt{144} = 12$.", { u: "cm", i: "La génératrice est l'hypoténuse." })) },
  ]),
];
export const defi = [E("**Défi.** Un cornet de glace conique est rempli à ras bord. On fait le même, avec un rayon **deux fois plus grand** et la même hauteur.", null, nombre("Par combien la quantité de glace est-elle multipliée ?", 4, "Le rayon est au carré : $2^2 = 4$. Un tiers ou pas, cela ne change rien."))];
export const fiche = {
  idee: "Une pyramide ou un cône occupe exactement le tiers de la boîte qui l'entoure.",
  cours: [["Volume", r`$\dfrac{\text{aire de la base} \times \text{hauteur}}{3}$`], ["Cône", r`$\dfrac{\pi r^2 h}{3}$`], ["Hauteur", "Du sommet, à angle droit sur la base."], ["Cône et Pythagore", "$\\text{génératrice}^2 = r^2 + h^2$"]],
  methodes: [["Calculer un volume", ["Calcule l'aire de la base.", "Multiplie par la hauteur.", "Divise par 3."], "$30 \\times 4 \\div 3 = 40$ cm³"]],
  pieges: [["Oublier de diviser par 3.", "Sinon c'est le prisme ou le cylindre."], ["Utiliser la génératrice à la place de la hauteur.", "La hauteur est perpendiculaire à la base."]],
  test: [["Base 12 cm², hauteur 5 cm ?", "20 cm³"], ["Faces d'une pyramide à base carrée ?", "5"], ["Un tétraèdre, c'est quoi ?", "Une pyramide à base triangulaire"]],
};
export const cartes = [
  formule("Volume d'une pyramide ou d'un cône", r`$\dfrac{\text{aire de la base} \times \text{hauteur}}{3}$`),
  formule("Volume d'un cône", r`$\dfrac{\pi \times r^2 \times h}{3}$`),
  formule("Combien de cônes pour remplir un cylindre de même base et même hauteur ?", "3"),
  formule("Lien entre génératrice, rayon et hauteur d'un cône", "Pythagore : $g^2 = r^2 + h^2$"),
  formule("Qu'est-ce qu'un tétraèdre ?", "Une pyramide à base triangulaire : 4 faces"),
];
export const retenir = ["Base × hauteur ÷ 3.", "La hauteur tombe à angle droit sur la base."];
export const labo = pyr;
