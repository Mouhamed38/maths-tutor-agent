import { E, choix, but, paires, pas, partie, cours, formule } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, R, ENCRE, plan } from "./outils.js";


const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const cer = ["libre", { w: 360, h: 210, init: { M: { x: 250, y: 60 } }, dessine: (sc, s, x) => {
  const O0 = [180, 105], r = 75, d = Math.hypot(s.M.x - 180, s.M.y - 105), cm = Math.round(d / 25 * 10) / 10; sc.rond(...O0, r, "rgba(124,111,255,.15)", { stroke: V, "stroke-width": 3 }); sc.seg(...O0, s.M.x, s.M.y, O, { "stroke-width": 2.5 }); sc.rond(...O0, 4, ENCRE); sc.txt(168, 122, "O", ENCRE, { "font-weight": 700 });
  sc.poignee("M", s.M.x, s.M.y, (u, v) => { let a = Math.atan2(v - 105, u - 180), R = Math.max(25, Math.min(100, Math.round(Math.hypot(u - 180, v - 105) / 12.5) * 12.5)); x.s.M = { x: 180 + R * Math.cos(a), y: 105 + R * Math.sin(a) }; x.touche(); }, { c: O, pas: 12.5, nom: "M" }); sc.txt(s.M.x + 14, s.M.y - 10, "M", O, { "font-weight": 700 });
  x.lire(`OM = **${fr(cm)} cm** : M est ${Math.abs(d - r) < 1 ? "**sur** le cercle" : d < r ? "à l'intérieur du disque" : "à l'extérieur"}`);
} }];
const dr = plan({ pts: { A: [3, 3, O], B: [9, 6, O] }, w: 15, h: 9, init: { t: "d" }, choix: "t", boutons: [["Droite", "d"], ["Demi-droite", "q"], ["Segment", "s"]], avant: (d, s) => { const { A, B: C2 } = s, u = C2.x - A.x, v = C2.y - A.y, k = 30; d.seg(s.t === "d" ? { x: A.x - k * u, y: A.y - k * v } : A, s.t === "s" ? C2 : { x: A.x + k * u, y: A.y + k * v }, V, { "stroke-width": 3 }); }, lecture: (s) => ({ d: "La **droite** (AB) : elle ne s'arrête jamais.", q: "La **demi-droite** [AB) : elle part de A et passe par B.", s: "Le **segment** [AB] : il s'arrête en A et en B." })[s.t] });
const perp = plan({ pts: { C: [6, 7, O] }, w: 15, h: 9, init: { M: { x: 2, y: 2 } }, curseurs: undefined, avant: (d, s) => { d.seg({ x: 0, y: 2 }, { x: 15, y: 2 }, V, { "stroke-width": 3 }); d.txt({ x: 14, y: 2.4 }, "(d)", V); d.seg(s.C, { x: s.M.x, y: 2 }, O, { "stroke-width": 2.5 }); if (s.M.x === s.C.x) { const a = { x: s.C.x, y: 2 }; d.poly([a, { x: a.x + .5, y: 2 }, { x: a.x + .5, y: 2.5 }, { x: a.x, y: 2.5 }], "none", { stroke: G, "stroke-width": 2 }); } }, apres: (d, s) => 0, lecture: (s) => `CM = **${fr(Math.round(dist(s.C, { x: s.M.x, y: 2 }) * 10) / 10)}**` + (s.M.x === s.C.x ? " : angle droit, le plus court !" : "") });
perp[1].curseurs = { mx: { nom: "Déplacer M", min: 1, max: 14 } }; perp[1].init.mx = 2; { const f = perp[1].dessine; perp[1].dessine = (sc, s, x) => { s.M = { x: s.mx, y: 2 }; f(sc, s, x); sc.rond(24 * s.mx, 24 * 7, 5, B); sc.txt(24 * s.mx, 24 * 7 + 20, "M", B, { "font-weight": 700 }); }; }

export const intro = {
  pourquoi: "Avant de construire, il faut parler la même langue. Une droite, un segment, un cercle, un rayon : ces mots permettent de décrire une figure à quelqu'un qui ne la voit pas.",
  savoir: ["reconnaître droite, demi-droite et segment ;", "parler de droites parallèles et perpendiculaires ;", "comprendre ce qu'est un cercle."],
  avant: ["Mesurer avec une règle."],
};
export const etapes = [
  ...partie("1. Les traits droits", [
    { titre: "Trois façons de tirer un trait", ...E("Touche les boutons et déplace les points.", dr, but("Affiche le **segment** [AB].", (s) => s.t === "s", { t: "s" }, "Le crochet [ veut dire « ça s'arrête ici ». La parenthèse ( veut dire « ça continue ».")) },
    { titre: "Bien écrire", ...E("", null, paires("Associe.", [["(AB)", "droite qui passe par A et B"], ["[AB]", "segment d'extrémités A et B"], ["[AB)", "demi-droite qui part de A"], ["AB", "une longueur, un nombre"]], "Sans crochet ni parenthèse, AB est la **distance** entre A et B : par exemple AB = 5 cm.")) },
    cours("Appartient, alignés, milieu", "« M est sur la droite (AB) » s'écrit $M \\in (AB)$. Le signe $\\in$ se lit « **appartient à** ». Et $\\notin$ : « n'appartient pas à ».\n\nDes points sont **alignés** s'ils sont sur une même droite.\n\nLe **milieu** d'un segment [AB] est le point du segment situé à la même distance de A et de B."),
  ]),
  ...partie("2. Perpendiculaires et parallèles", [
    { titre: "Le chemin le plus court", ...E("Tu nages en C, et la plage est la droite (d). Déplace M pour rejoindre la plage au plus vite.", perp, but("Trouve le chemin le plus court.", (s) => s.mx === s.C.x, { mx: 6 }, "Le plus court, c'est quand le chemin fait un **angle droit** avec la plage. Cette longueur s'appelle la **distance** du point C à la droite (d).")) },
    cours("Deux mots", "Deux droites **perpendiculaires** se coupent en faisant un angle droit. On écrit $(d) \\perp (d')$.\n\nDeux droites **parallèles** ne se coupent jamais, comme des rails. On écrit $(d) \\parallel (d')$.\n\nPour tracer une perpendiculaire, on utilise l'**équerre**."),
    { titre: "Trois droites", ...E("$(d_1)$ est perpendiculaire à $(d_3)$. $(d_2)$ est aussi perpendiculaire à $(d_3)$.", plan({ w: 15, h: 8, avant: (d) => { d.seg({ x: 1, y: 2 }, { x: 14, y: 2 }, O, { "stroke-width": 3 }); for (const [u, c, n] of [[4, V, "d₁"], [10, B, "d₂"]]) { d.seg({ x: u, y: .5 }, { x: u, y: 7.5 }, c, { "stroke-width": 3 }); d.txt({ x: u + .7, y: 7 }, n, c); d.poly([{ x: u, y: 2 }, { x: u + .5, y: 2 }, { x: u + .5, y: 2.5 }, { x: u, y: 2.5 }], "none", { stroke: G, "stroke-width": 2 }); } d.txt({ x: 13.5, y: 2.4 }, "d₃", O); } }), choix("Que peut-on dire de $(d_1)$ et $(d_2)$ ?", ["Elles sont parallèles", "Elles sont perpendiculaires", "On ne peut rien dire"], 0, "Deux droites perpendiculaires à une même troisième sont **parallèles** entre elles. C'est très utile pour justifier.")) },
  ]),
  ...partie("3. Le cercle", [
    { titre: "Tous à la même distance", ...E("La chèvre est attachée à un piquet O par une corde de 3 cm sur le dessin. Déplace M.", cer, but("Place M exactement **sur** le cercle.", (s) => Math.abs(Math.hypot(s.M.x - 180, s.M.y - 105) - 75) < 1, { M: { x: 255, y: 105 } }, "OM = 3 cm. Et c'est vrai pour **tous** les points du cercle : ils sont tous à 3 cm de O.")) },
    cours("Le vocabulaire", "Le **cercle** de centre O et de rayon 3 cm est l'ensemble de tous les points à 3 cm de O.\n\n**Rayon** : segment du centre à un point du cercle.\n\n**Corde** : segment qui joint deux points du cercle.\n\n**Diamètre** : une corde qui passe par le centre. Il vaut **2 rayons**.\n\nLe **disque**, c'est le cercle et tout l'intérieur."),
    { titre: "À toi", ...E("Un trésor est à **moins** de 4 m d'un arbre, et à exactement 2 m d'un rocher.", null, paires("Où faut-il chercher ?", [["À moins de 4 m de l'arbre", "à l'intérieur d'un disque"], ["À 2 m exactement du rocher", "sur un cercle"], ["À plus de 5 m du puits", "à l'extérieur d'un disque"]], "« Exactement » donne le cercle. « Moins de » donne l'intérieur.")) },
  ]),
];
export const defi = [E("**Défi.** Un cercle de centre O a un diamètre de 9 cm. M est un point avec OM = 4,6 cm.", null, choix("Où est M ?", ["À l'extérieur du cercle", "Sur le cercle", "À l'intérieur du cercle"], 0, "Le rayon vaut $9 \\div 2 = 4,5$ cm. Et 4,6 est plus grand que 4,5."))];
export const fiche = {
  idee: "Un cercle, c'est tous les points à la même distance du centre.",
  cours: [["Notations", "(AB) droite, [AB] segment, [AB) demi-droite, AB longueur"], ["Perpendiculaires", "Elles font un angle droit : $\\perp$"], ["Parallèles", "Elles ne se coupent jamais : $\\parallel$"], ["Cercle", "Rayon, corde, diamètre = 2 × rayon"]],
  methodes: [["Tracer une perpendiculaire passant par un point", ["Pose un côté de l'angle droit de l'équerre sur la droite.", "Fais glisser jusqu'au point.", "Trace, puis code l'angle droit."], ""], ["Montrer que deux droites sont parallèles", ["Cherche une troisième droite perpendiculaire aux deux.", "Conclus."], ""]],
  pieges: [["Confondre [AB] et AB.", "[AB] est un dessin, AB est un nombre."], ["Confondre rayon et diamètre.", "Diamètre = 2 rayons."]],
  test: [["Rayon 3,5 cm : diamètre ?", "7 cm"], ["Que veut dire $\\in$ ?", "Appartient à"], ["(d) ⊥ (k) et (e) ⊥ (k) ?", "(d) et (e) sont parallèles"]],
};
export const cartes = [
  formule("(AB), [AB], [AB), AB", "Droite, segment, demi-droite qui part de A, longueur"),
  formule("Qu'est-ce qu'un cercle de centre O et de rayon 3 cm ?", "Tous les points situés à 3 cm de O"),
  formule("Lien entre diamètre et rayon", "Diamètre = 2 × rayon"),
  formule("Deux droites perpendiculaires à une même droite sont...", "Parallèles entre elles"),
  formule("$\\in$, $\\perp$, $\\parallel$ : comment les lire ?", "Appartient à, perpendiculaire à, parallèle à"),
];
export const retenir = ["Les crochets arrêtent, les parenthèses continuent.", "Le plus court chemin vers une droite est perpendiculaire.", "Sur un cercle, tous les points sont à la même distance du centre."];
export const labo = cer;
