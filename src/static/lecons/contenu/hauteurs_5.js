import { r, E, choix, nombre, but, paires, partie, cours, formule } from "../dsl.js";
import { V, B, G, O, TRAIT, ENCRE, plan } from "./outils.js";


const haut = plan({ pts: { A: [5, 7, O] }, w: 15, h: 9, avant: (d, s) => { const B2 = { x: 3, y: 2 }, C = { x: 11, y: 2 }, H = { x: s.A.x, y: 2 }; if (s.A.x < 3 || s.A.x > 11) d.seg({ x: 1, y: 2 }, { x: 14, y: 2 }, TRAIT, { "stroke-dasharray": "4 4" }); d.poly([s.A, B2, C], "rgba(124,111,255,.3)", { stroke: V, "stroke-width": 2.5 }); d.seg(s.A, H, O, { "stroke-width": 2.5 }); const k = s.A.x > 10 ? -.5 : .5; d.poly([H, { x: H.x + k, y: 2 }, { x: H.x + k, y: 2.5 }, { x: H.x, y: 2.5 }], "none", { stroke: G, "stroke-width": 2 }); d.pt(B2, "B", ENCRE, -4, 20); d.pt(C, "C", ENCRE, 4, 20); d.pt(H, "H", O, 0, 20); }, lecture: (s) => `Base BC = 8, hauteur AH = ${s.A.y - 2}<br>Aire : $8 \\times ${s.A.y - 2} \\div 2 = \\mathbf{${4 * (s.A.y - 2)}}$` });
const med = plan({ pts: { A: [4, 8, O], B: [2, 2, V], C: [13, 2, B] }, w: 15, h: 9, avant: (d, s) => { const m = (p, q) => ({ x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }); d.poly([s.A, s.B, s.C], "rgba(124,111,255,.2)", { stroke: ENCRE, "stroke-width": 2 }); for (const [p, q, r] of [[s.A, s.B, s.C], [s.B, s.A, s.C], [s.C, s.A, s.B]]) { const i = m(q, r); d.seg(p, i, G, { "stroke-width": 2 }); d.pt(i, "", G); } d.pt({ x: (s.A.x + s.B.x + s.C.x) / 3, y: (s.A.y + s.B.y + s.C.y) / 3 }, "G", O, 12, -8); }, lecture: () => "Les trois médianes se coupent en G : le point d'équilibre." });

export const intro = {
  pourquoi: "Quelle est l'aire d'un terrain triangulaire ? Et où poser ton doigt sous un triangle en carton pour qu'il tienne en équilibre ? Deux lignes cachées dans le triangle répondent : la hauteur et la médiane.",
  savoir: ["tracer une hauteur ;", "calculer l'aire d'un triangle ;", "reconnaître une médiane."],
  avant: ["Aire d'un rectangle.", "Perpendiculaire : à angle droit."],
};
export const etapes = [
  ...partie("1. La hauteur", [
    { titre: "Droit vers le bas", ...E("Un caillou tombe de A tout droit vers le côté [BC]. Il dessine la **hauteur**. Déplace A.", haut, but("Fabrique un triangle de hauteur **4**.", (s) => s.A.y === 6, { A: { x: 5, y: 6 } }, "La hauteur part d'un sommet et arrive **à angle droit** sur le côté opposé.")) },
    { titre: "En dehors !", ...E("Pousse A très à droite, au-delà de C.", haut, choix("Où tombe la hauteur ?", ["En dehors du triangle", "Toujours à l'intérieur", "Sur le point C"], 0, "On prolonge alors le côté [BC]. Quand un angle est obtus, c'est normal.")) },
    cours("Définition", "Une **hauteur** d'un triangle est une droite qui passe par un **sommet** et qui est **perpendiculaire** au côté opposé.\n\nUn triangle a **trois** hauteurs : une par sommet.\n\nLe côté choisi s'appelle la **base**."),
  ]),
  ...partie("2. L'aire du triangle", [
    { titre: "La moitié d'un rectangle", ...E("Déplace le sommet : le triangle remplit toujours la moitié du rectangle.", ["triangle", {}], but("Fabrique un triangle d'aire **12**.", (s) => s.b * s.h === 24, { b: 6, h: 4, px: 3 }, "Le rectangle autour vaut 24, le triangle la moitié.")) },
    cours("La formule", "$$\\text{Aire} = \\dfrac{\\text{base} \\times \\text{hauteur}}{2}$$\n\nLa hauteur doit être celle qui correspond à la base choisie : elles sont **perpendiculaires**."),
    { titre: "Même aire", ...E("Dans la première figure, garde A à la même hauteur et fais-le glisser à gauche et à droite.", haut, choix("Que fait l'aire ?", ["Elle ne change pas", "Elle augmente", "Elle diminue"], 0, "Même base, même hauteur : même aire, même si la forme change beaucoup.")) },
    { titre: "Choisir les bons nombres", ...E("Un triangle a des côtés de 10 cm, 8,5 cm et 7 cm. La hauteur qui arrive sur le côté de 10 cm mesure 6 cm.", null, nombre("Quelle est son aire ?", 30, "$10 \\times 6 \\div 2 = 30$. Les deux autres côtés ne servent à rien ici.", { u: "cm²", i: "Quelle base va avec cette hauteur ?" })) },
    { titre: "À l'envers", ...E("Un triangle a une aire de 20 cm² et une base de 8 cm.", null, nombre("Combien mesure la hauteur ?", 5, "$8 \\times h = 40$, donc $h = 5$.", { u: "cm", i: "Base × hauteur vaut le double de l'aire." })) },
  ]),
  ...partie("3. La médiane", [
    { titre: "Le point d'équilibre", ...E("Une **médiane** relie un sommet au **milieu** du côté opposé. Déplace les sommets.", med, choix("Les trois médianes...", ["se coupent toujours en un même point", "ne se coupent jamais", "forment un petit triangle"], 0, "Ce point G s'appelle le **centre de gravité**. Un triangle en carton posé sur un doigt en G tient en équilibre.")) },
    { titre: "Ne pas confondre", ...E("", null, paires("Associe chaque droite à sa définition.", [["Hauteur", "par un sommet, perpendiculaire au côté opposé"], ["Médiane", "par un sommet et le milieu du côté opposé"], ["Médiatrice", "par le milieu d'un côté, perpendiculaire à ce côté"]], "La médiatrice ne passe pas forcément par un sommet.")) },
    { titre: "Partage équitable", ...E("Une médiane coupe un triangle en deux morceaux.", null, choix("Que peut-on dire de leurs aires ?", ["Elles sont égales", "Ça dépend", "L'une est le double de l'autre"], 0, "Les deux morceaux ont la même base (la moitié du côté) et la même hauteur.")) },
  ]),
];
export const defi = [E("**Défi.** Un triangle rectangle a des côtés de 6, 8 et 10 cm. L'angle droit est entre les côtés de 6 et 8.", null, nombre("Combien mesure la hauteur qui arrive sur le côté de 10 cm ?", 4.8, "Aire : $6 \\times 8 \\div 2 = 24$. Et aussi $10 \\times h \\div 2 = 24$, donc $h = 4,8$.", { u: "cm", i: "Calcule l'aire de deux façons." }))];
export const fiche = {
  idee: "L'aire d'un triangle est la moitié de base × hauteur, et la hauteur arrive à angle droit sur la base.",
  cours: [["Hauteur", "Passe par un sommet, perpendiculaire au côté opposé."], ["Médiane", "Passe par un sommet et par le milieu du côté opposé."], ["Aire", r`$\dfrac{\text{base} \times \text{hauteur}}{2}$`]],
  methodes: [["Calculer une aire", ["Choisis une base.", "Trouve la hauteur perpendiculaire à cette base.", "Multiplie, puis divise par 2."], "$10 \\times 6 \\div 2 = 30$"]],
  pieges: [["Multiplier deux côtés au hasard.", "Il faut une base et **sa** hauteur."], ["Oublier de diviser par 2.", "Le triangle est la moitié du rectangle."], ["Confondre hauteur et médiane.", "Angle droit, ou milieu."]],
  test: [["Base 9, hauteur 4 ?", "18"], ["Combien de hauteurs dans un triangle ?", "3"], ["Par où passe une médiane ?", "Un sommet et le milieu du côté opposé"]],
};
export const cartes = [
  formule("Aire d'un triangle", r`$\dfrac{\text{base} \times \text{hauteur}}{2}$`),
  formule("Qu'est-ce qu'une hauteur ?", "Une droite passant par un sommet et perpendiculaire au côté opposé"),
  formule("Qu'est-ce qu'une médiane ?", "Une droite passant par un sommet et par le milieu du côté opposé"),
  formule("Où se coupent les trois médianes ?", "Au centre de gravité du triangle"),
];
export const retenir = ["Aire = base × hauteur ÷ 2.", "Hauteur : angle droit. Médiane : milieu."];
export const labo = haut;
