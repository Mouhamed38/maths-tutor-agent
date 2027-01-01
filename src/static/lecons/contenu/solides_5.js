import { E, choix, nombre, but, tri, pas, partie, exemple, cours, formule } from "../dsl.js";
import { V, B, G, O, R, ENCRE, FOND } from "./outils.js";


const pris = ["libre", { w: 360, h: 215, init: { n: 3, h: 4 }, curseurs: { n: { nom: "Côtés de la base", min: 3, max: 8 }, h: { nom: "Hauteur", min: 1, max: 6 } }, dessine: (sc, s, x) => { const P = (i, k) => { const a = 2 * Math.PI * i / s.n + .5; return [180 + 80 * Math.cos(a), 170 - k * 20 + 24 * Math.sin(a)]; }, idx = [...Array(s.n).keys()]; sc.poly(idx.map((i) => P(i, 0)), B, { opacity: .35 }); for (const i of idx) sc.poly([P(i, 0), P(i + 1, 0), P(i + 1, s.h), P(i, s.h)], V, { opacity: .35, stroke: ENCRE, "stroke-width": 1.5 }); sc.poly(idx.map((i) => P(i, s.h)), B, { opacity: .9, stroke: ENCRE, "stroke-width": 1.5 }); x.lire(`Prisme à base de ${s.n} côtés : **${s.n + 2}** faces, ${3 * s.n} arêtes, ${2 * s.n} sommets`); } }];
const patron = ["libre", { w: 360, h: 210, init: { o: 0 }, curseurs: { o: { nom: "Ouvrir la boîte", min: 0, max: 100, pas: 5, fmt: () => "" } }, dessine: (sc, s, x) => { const t = s.o / 100, e = 50, ox = 150, oy = 80, a = Math.PI / 2 * (1 - t), pli = (u, v) => [u, v], k = Math.sin(Math.PI / 2 * t), pr = 1 - t; sc.rect(ox, oy, e, e, V, { stroke: FOND }); const d = [14 * pr, -14 * pr]; const f = (p, q, c, n) => { sc.poly([...p, ...q.map(([u, v]) => [u + d[0], v + d[1]])], c, { opacity: .8, stroke: FOND }); }; const l = e * (.35 * pr + t);
  f([[ox, oy], [ox + e, oy]], [[ox + e, oy - e * t], [ox, oy - e * t]], B); f([[ox + e, oy + e], [ox + e, oy]], [[ox + e + e * t, oy], [ox + e + e * t, oy + e]], G); if (t > .02) { f([[ox + e, oy + e], [ox, oy + e]], [[ox, oy + e + e * t], [ox + e, oy + e + e * t]], O); f([[ox, oy], [ox, oy + e]], [[ox - e * t, oy + e], [ox - e * t, oy]], R); sc.poly([[ox + 2 * e * t + (1 - t) * e * .3, oy], [ox + 3 * e * t + (1 - t) * e * .3, oy], [ox + 3 * e * t + (1 - t) * e * .3, oy + e], [ox + 2 * e * t + (1 - t) * e * .3, oy + e]], V, { opacity: t, stroke: FOND }); } x.lire(s.o === 100 ? "La boîte est à plat : 6 carrés. C'est un **patron** du cube." : s.o ? "Les faces s'ouvrent..." : "Un cube fermé."); } }];
const cyl = ["libre", { w: 360, h: 190, init: { r: 2, o: 0 }, curseurs: { r: { nom: "Rayon", min: 1, max: 3 }, o: { nom: "Dérouler", min: 0, max: 100, pas: 10, fmt: () => "" } }, dessine: (sc, s, x) => { const e = 16, r = s.r * e, L = 2 * Math.PI * r * s.o / 100; sc.rect(20, 50, Math.max(2 * r * (1 - s.o / 100), 0) + L, 90, V, { rx: s.o ? 2 : 8, opacity: .85 }); sc.add("ellipse", { cx: 20 + r, cy: 50 - (s.o === 100 ? r : 0), rx: r, ry: s.o === 100 ? r : r * .3, fill: B, stroke: ENCRE }); sc.add("ellipse", { cx: 20 + r, cy: 140 + (s.o === 100 ? r : 0), rx: r, ry: s.o === 100 ? r : r * .3, fill: B, stroke: ENCRE }); x.lire(s.o === 100 ? `Patron : deux disques et un rectangle de longueur $2 \\times \\pi \\times ${s.r}$` : "Décolle l'étiquette de la boîte de conserve."); } }];

export const intro = {
  pourquoi: "Une boîte de céréales, une tente, une boîte de conserve. Pour fabriquer ces objets, on part d'une feuille plate qu'on plie. Et pour savoir ce qu'ils contiennent, on calcule leur volume. Les deux idées tiennent en une leçon.",
  savoir: ["reconnaître un prisme droit et un cylindre ;", "reconnaître un patron ;", "calculer leur volume."],
  avant: ["Aire d'un rectangle, d'un triangle, d'un disque ($\\pi \\times r \\times r$).", "Volume d'une boîte : longueur × largeur × hauteur."],
};
export const etapes = [
  ...partie("1. Reconnaître", [
    { titre: "Le prisme droit", ...E("Deux faces identiques, en haut et en bas : les **bases**. Autour, des rectangles. Change la base.", pris, but("Fabrique un prisme à base **hexagonale** (6 côtés).", (s) => s.n === 6, { n: 6 }, "8 faces : 2 bases et 6 rectangles. Une boîte à chaussures est aussi un prisme droit, à base rectangle.")) },
    cours("Prisme droit et cylindre", "**Prisme droit** : deux bases qui sont des polygones identiques et parallèles, et des faces latérales rectangulaires.\n\n**Cylindre** : deux bases qui sont des disques identiques. Autour, une surface qui s'enroule.\n\nLa **hauteur** est la distance entre les deux bases. Attention : un solide couché reste un prisme. La base n'est pas toujours « en bas » !"),
    { titre: "Trier", ...E("", null, tri("Range ces objets.", ["Prisme droit", "Cylindre", "Autre"], [["Une boîte de conserve", 1], ["Une tente canadienne", 0], ["Un ballon", 2], ["Un cube", 0], ["Un cornet de glace", 2]], "La tente : deux triangles et trois rectangles. C'est un prisme droit couché.")) },
  ]),
  ...partie("2. À plat", [
    { titre: "Ouvrir une boîte", ...E("Un **patron** est un dessin à plat qui, plié, donne le solide.", patron, but("Ouvre complètement la boîte.", (s) => s.o === 100, { o: 100 }, "Six carrés. Il existe 11 patrons différents du cube.")) },
    { titre: "Dérouler un cylindre", ...E("Voici une boîte de conserve. Déroule l'étiquette.", cyl, choix("Quelle est la longueur du rectangle déroulé ?", ["Le tour du disque", "Le diamètre du disque", "La hauteur"], 0, "Le rectangle fait exactement le tour du disque : $2 \\times \\pi \\times \\text{rayon}$.")) },
    { titre: "Compter les faces", ...E("On dessine le patron d'un prisme à base triangulaire.", null, nombre("Combien de faces faut-il dessiner ?", 5, "2 triangles et 3 rectangles.", { i: "Les deux bases, et un rectangle par côté." })) },
  ]),
  ...partie("3. Le volume", [
    cours("Une seule formule", "On empile des couches identiques à la base :\n\n$$\\text{Volume} = \\text{aire de la base} \\times \\text{hauteur}$$\n\nCela marche pour **tous** les prismes droits et pour le cylindre.\n\nCylindre : aire de la base $= \\pi \\times r \\times r$."),
    exemple("La tente", "Base : un triangle de base 2 m et de hauteur 1,5 m. Longueur de la tente : 3 m.", [["Aire du triangle : $2 \\times 1,5 \\div 2 = 1,5$ m²", "La base, c'est le triangle, même s'il est devant."], ["Volume : $1,5 \\times 3 = 4,5$ m³", "La hauteur du prisme, c'est ici la longueur de la tente."]]),
    { titre: "À toi", ...E("Un verre cylindrique a un rayon de 3 cm et une hauteur de 10 cm. Prends $\\pi \\approx 3,14$.", null, pas("Calcule son volume.", [["Aire de la base", [["$3,14 \\times 3 \\times 3 = 28,26$", true], ["$3,14 \\times 3 \\times 2 = 18,84$", false, "Ça, c'est le tour du disque."]], "Un disque."], ["Volume", [["$28,26 \\times 10 = 282,6$", true], ["$28,26 + 10 = 38,26$", false, "On empile des couches : on multiplie."]], "Termine."]], "Environ 283 cm³, soit 28 cL.", "")) },
  ]),
];
export const defi = [E("**Défi.** On verse un cylindre plein d'eau dans un autre cylindre, **deux fois plus large** (rayon double).", null, choix("Quelle sera la hauteur d'eau ?", ["4 fois plus petite", "2 fois plus petite", "La même"], 0, "Rayon double : l'aire de la base est multipliée par $2 \\times 2 = 4$. Pour le même volume, la hauteur est divisée par 4."))];
export const fiche = {
  idee: "Un prisme ou un cylindre, c'est une base qu'on répète sur toute la hauteur.",
  cours: [["Prisme droit", "2 bases identiques, faces latérales rectangulaires."], ["Cylindre", "2 disques, et un rectangle enroulé de longueur $2 \\pi r$."], ["Volume", "Aire de la base × hauteur"]],
  methodes: [["Calculer un volume", ["Trouve la base : les deux faces identiques et parallèles.", "Calcule son aire.", "Multiplie par la distance entre les bases."], "Tente : $1,5 \\times 3 = 4,5$ m³"]],
  pieges: [["Prendre la face du bas comme base.", "La base est une des deux faces identiques."], ["Utiliser le diamètre au lieu du rayon.", "Aire du disque : $\\pi \\times r \\times r$."]],
  test: [["Aire de base 12 cm², hauteur 5 cm ?", "60 cm³"], ["Nombre de faces d'un prisme à base pentagonale ?", "7"], ["Forme déroulée du côté d'un cylindre ?", "Un rectangle"]],
};
export const cartes = [
  formule("Volume d'un prisme droit ou d'un cylindre", "aire de la base × hauteur"),
  formule("Volume d'un cylindre de rayon $r$ et de hauteur $h$", "$\\pi \\times r \\times r \\times h$"),
  formule("Qu'est-ce qu'un patron ?", "Un dessin à plat qui, une fois plié, donne le solide"),
  formule("Patron d'un cylindre", "Deux disques et un rectangle de longueur $2 \\times \\pi \\times r$"),
  formule("Comment reconnaître la base d'un prisme ?", "Ce sont les deux faces identiques et parallèles"),
];
export const retenir = ["Volume = aire de la base × hauteur.", "La base n'est pas toujours en bas.", "Un patron est le solide mis à plat."];
export const labo = pris;
