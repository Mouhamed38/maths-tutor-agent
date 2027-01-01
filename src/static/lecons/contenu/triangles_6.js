import { E, choix, nombre, but, tri, ordre, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, DOUX, ENCRE, plan } from "./outils.js";


const L = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const nat = plan({ pts: { C: [5, 7, O] }, w: 15, h: 9, avant: (d, s) => { const A = { x: 3, y: 2 }, B2 = { x: 11, y: 2 }; d.poly([A, B2, s.C], "rgba(124,111,255,.25)", { stroke: V, "stroke-width": 2.5 }); d.pt(A, "A", ENCRE, -12, 14); d.pt(B2, "B", ENCRE, 12, 14); }, lecture: (s) => {
  const A = { x: 3, y: 2 }, B2 = { x: 11, y: 2 }, a = L(s.C, B2), b = L(s.C, A), iso = Math.abs(a - b) < .01 || Math.abs(a - 8) < .01 || Math.abs(b - 8) < .01, c2 = [64, a * a, b * b].sort((u, v) => u - v), rec = Math.abs(c2[0] + c2[1] - c2[2]) < .01; return `CA = ${fr(Math.round(b * 10) / 10)}, CB = ${fr(Math.round(a * 10) / 10)}, AB = 8<br>Triangle **${s.C.y === 2 ? "aplati" : iso && rec ? "rectangle et isocèle" : rec ? "rectangle" : iso ? "isocèle" : "quelconque"}**`; } });
const quad = plan({ pts: { D: [3, 7, O] }, w: 15, h: 9, avant: (d, s) => { const P = [{ x: 4, y: 2 }, { x: 10, y: 2 }, { x: 10, y: 6 }, s.D]; d.poly(P, "rgba(78,161,255,.25)", { stroke: B, "stroke-width": 2.5 }); d.seg(P[0], P[2], G, { "stroke-dasharray": "5 4" }); d.seg(P[1], P[3], G, { "stroke-dasharray": "5 4" }); ["A", "B", "C"].forEach((n, i) => d.pt(P[i], n, ENCRE, i ? 12 : -12, i === 2 ? -10 : 14)); }, lecture: (s) => `En pointillés, les **diagonales** : AC = ${fr(Math.round(Math.hypot(6, 4) * 10) / 10)} et BD = ${fr(Math.round(Math.hypot(s.D.x - 10, s.D.y - 2) * 10) / 10)}` });

export const intro = {
  pourquoi: "Les ponts, les grues et les toits sont pleins de triangles : c'est la forme la plus solide. Les pages de tes cahiers, elles, sont des rectangles. Apprenons à reconnaître ces figures et à les construire.",
  savoir: ["reconnaître les triangles et quadrilatères particuliers ;", "construire un triangle au compas ;", "utiliser leurs propriétés."],
  avant: ["Perpendiculaires et parallèles.", "Un cercle : tous les points à la même distance du centre."],
};
export const etapes = [
  ...partie("1. Les triangles", [
    { titre: "Une famille", ...E("Déplace C et regarde le nom du triangle.", nat, but("Fabrique un triangle **isocèle**.", (s) => { const a = L(s.C, { x: 11, y: 2 }), b = L(s.C, { x: 3, y: 2 }); return s.C.y !== 2 && (Math.abs(a - b) < .01 || Math.abs(a - 8) < .01 || Math.abs(b - 8) < .01); }, { C: { x: 7, y: 7 } }, "**Isocèle** veut dire : deux côtés égaux. Le plus simple est de mettre C juste au-dessus du milieu de [AB].")) },
    cours("Les triangles particuliers", "**Isocèle** : deux côtés égaux. Et alors, deux angles égaux, ceux de la base.\n\n**Équilatéral** : trois côtés égaux. Et alors, trois angles de 60°.\n\n**Rectangle** : un angle droit. Le côté en face de l'angle droit s'appelle l'**hypoténuse** : c'est le plus long."),
    { titre: "À toi", ...E("Dans un triangle **isocèle**, l'angle au sommet principal mesure 40°. Les deux autres sont égaux.", null, nombre("Combien mesure chacun des deux autres ?", 70, "$180 - 40 = 140$, partagé en deux : 70.", { u: "°", i: "Les trois angles font 180°." })) },
  ]),
  ...partie("2. Construire un triangle", [
    { titre: "Le compas", ...E("On veut un triangle avec AB = 8, AC = 6 et BC = 5. Le point C est à 6 de A : il est **sur un cercle** de centre A. Il est aussi à 5 de B. Ouvre les deux compas.", ["libre", { w: 360, h: 210, init: { a: 2, b: 2 }, curseurs: { a: { nom: "Compas en A", min: 1, max: 7 }, b: { nom: "Compas en B", min: 1, max: 7 } }, dessine: (sc, s, x) => {
      const e = 26, A = [76, 165], B2 = [284, 165]; sc.rond(...A, s.a * e, "none", { stroke: V, "stroke-width": 2 }); sc.rond(...B2, s.b * e, "none", { stroke: G, "stroke-width": 2 }); sc.seg(...A, ...B2, ENCRE, { "stroke-width": 3 }); sc.txt(64, 184, "A", V, { "font-weight": 700 }); sc.txt(296, 184, "B", G, { "font-weight": 700 }); sc.txt(180, 184, "8", DOUX);
      const ok = s.a + s.b > 8; if (ok && Math.abs(s.a - s.b) < 8) { const u = (s.a * s.a - s.b * s.b + 64) / 16, v = Math.sqrt(Math.max(0, s.a * s.a - u * u)), C = [A[0] + u * e, A[1] - v * e]; sc.seg(...A, ...C, V, { "stroke-width": 3 }); sc.seg(...B2, ...C, G, { "stroke-width": 3 }); sc.rond(...C, 5, O); sc.txt(C[0], C[1] - 10, "C", O, { "font-weight": 700 }); }
      x.lire(ok ? `AC = ${s.a}, BC = ${s.b} : les cercles se coupent, le triangle existe.` : `AC = ${s.a}, BC = ${s.b} : les cercles ne se croisent pas vraiment. Pas de triangle !`);
    } }], but("Construis le triangle demandé.", (s) => s.a === 6 && s.b === 5, { a: 6, b: 5 }, "C est au croisement des deux cercles. En vrai, on trace seulement deux petits arcs.")) },
    { titre: "Impossible ?", ...E("Reprends la figure : essaie AC = 3 et BC = 4, avec AB = 8.", null, choix("Peut-on construire un triangle de côtés 8, 3 et 4 ?", ["Non, 3 + 4 est plus petit que 8", "Oui", "Seulement au compas"], 0, "Les deux petits côtés sont trop courts pour se rejoindre.")) },
    { titre: "Dans l'ordre", ...E("Construire un triangle de côtés 7 cm, 5 cm et 4 cm.", null, ordre("Remets les étapes dans l'ordre.", ["Tracer [AB] de 7 cm", "Ouvrir le compas à 5 cm, pointe en A, tracer un arc", "Ouvrir à 4 cm, pointe en B, tracer un arc", "Nommer C le croisement et relier"], [], "On commence souvent par le plus grand côté.")) },
  ]),
  ...partie("3. Les quadrilatères", [
    { titre: "Quatre côtés", ...E("Un **quadrilatère** a quatre côtés. Déplace D.", quad, but("Transforme ABCD en **rectangle**.", (s) => s.D.x === 4 && s.D.y === 6, { D: { x: 4, y: 6 } }, "Quatre angles droits. Et regarde les diagonales : elles ont maintenant la même longueur.")) },
    cours("La famille", "**Rectangle** : 4 angles droits. Ses diagonales ont la même longueur et se coupent en leur milieu.\n\n**Losange** : 4 côtés égaux. Ses diagonales se coupent en leur milieu, à angle droit.\n\n**Carré** : les deux à la fois ! 4 angles droits **et** 4 côtés égaux."),
    { titre: "Vrai ou faux ?", ...E("", null, tri("Range ces phrases.", ["Vrai", "Faux"], [["Un carré est un rectangle", 0], ["Un rectangle est toujours un carré", 1], ["Un carré est un losange", 0], ["Un losange a toujours des angles droits", 1]], "Un carré a 4 angles droits : c'est donc un rectangle particulier. Un losange penché n'a pas d'angle droit.")) },
    { titre: "Les diagonales", ...E("ABCD est un rectangle. Sa diagonale [AC] mesure 12 cm. O est le point où les diagonales se coupent.", null, nombre("Combien mesure OB ?", 6, "BD = AC = 12 cm, et O est au milieu.", { u: "cm", i: "Combien mesure [BD] ?" })) },
  ]),
];
export const defi = [E("**Défi.** Un triangle isocèle a un côté de 4 cm et un côté de 9 cm.", null, nombre("Quel est son périmètre ?", 22, "Le troisième côté vaut 4 ou 9. Avec 4, 4 et 9 : impossible, $4 + 4 < 9$. Donc $9 + 9 + 4 = 22$.", { u: "cm", i: "Le triangle 4, 4, 9 existe-t-il ?" }))];
export const fiche = {
  idee: "Chaque figure particulière a ses propriétés : côtés, angles, diagonales.",
  cours: [["Triangles", "Isocèle : 2 côtés égaux. Équilatéral : 3 côtés égaux, angles de 60°. Rectangle : 1 angle droit."], ["Rectangle", "4 angles droits, diagonales de même longueur et de même milieu."], ["Losange", "4 côtés égaux, diagonales perpendiculaires et de même milieu."], ["Carré", "Rectangle et losange à la fois."]],
  methodes: [["Construire un triangle avec 3 longueurs", ["Trace un côté.", "Compas ouvert à la 2e longueur, pointe sur un bout : trace un arc.", "Même chose avec la 3e, depuis l'autre bout.", "Relie au croisement."], ""]],
  pieges: [["Croire qu'un carré n'est pas un rectangle.", "Il a 4 angles droits : c'en est un."], ["Reconnaître « à l'œil ».", "On se fie au codage : petits carrés, petits traits."]],
  test: [["Angles d'un triangle équilatéral ?", "60° chacun"], ["4 côtés égaux ?", "Losange"], ["Le plus long côté d'un triangle rectangle ?", "L'hypoténuse"]],
};
export const cartes = [
  formule("Isocèle, équilatéral, rectangle", "2 côtés égaux\n3 côtés égaux\n1 angle droit"),
  formule("Propriétés des diagonales d'un rectangle", "Même longueur, même milieu"),
  formule("Propriétés des diagonales d'un losange", "Même milieu, perpendiculaires"),
  formule("Un carré, c'est à la fois...", "Un rectangle et un losange"),
  methode("Construire un triangle au compas", ["Je trace le premier côté", "Un arc depuis chaque bout, avec les deux autres longueurs", "Je relie au croisement"]),
];
export const retenir = ["Isocèle : deux côtés égaux, deux angles égaux.", "Un triangle se construit au compas.", "Un carré est un rectangle et un losange."];
export const labo = nat;
