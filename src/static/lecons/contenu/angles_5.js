import { E, choix, nombre, but, paires, ordre, pas, partie, cours, formule } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, ENCRE } from "./outils.js";


const ang = (par, p = {}) => ["libre", { w: 360, h: 215, init: { a: 60, b: par ? 0 : 20, t: "i" }, curseurs: { a: { nom: "Sécante", min: 40, max: 140, pas: 5, fmt: (v) => v + "°" }, ...(par ? {} : { b: { nom: "Pencher (d')", min: -20, max: 20, pas: 5, fmt: (v) => fr(v) + "°" } }) }, choix: "t", boutons: [["Alternes-internes", "i"], ["Correspondants", "c"]], dessine: (sc, s, x) => {
  const r = Math.PI / 180, a = s.a * r, b = (s.b || 0) * r, P = [180 + 40 / Math.tan(a), 68], Q = [180 - 40 / Math.tan(a), 148], sec = (o, k, l) => [o[0] + l * Math.cos(k), o[1] - l * Math.sin(k)];
  const arc = (o, d, f, c) => { const A = sec(o, d, 30), C = sec(o, f, 30); sc.add("path", { d: `M${o}L${A}A30 30 0 0 0 ${C}Z`, fill: c, opacity: .6 }); };
  arc(Q, b, a, O); if (s.t === "i") arc(P, Math.PI, Math.PI + a, G); else arc(P, 0, a, G);
  sc.seg(...sec(P, Math.PI, 340), ...sec(P, 0, 340), V, { "stroke-width": 3 }); sc.seg(...sec(Q, Math.PI + b, 340), ...sec(Q, b, 340), V, { "stroke-width": 3 }); sc.seg(...sec(Q, Math.PI + a, 62 / Math.sin(a)), ...sec(P, a, 62 / Math.sin(a)), ENCRE, { "stroke-width": 2.5 }); sc.txt(20, 58, "(d)", V); sc.txt(20, 148 + 160 * Math.tan(b) - 10, "(d')", V);
  const u = s.a, w = Math.round(s.a - (s.b || 0)); x.lire(`Vert : **${u}°**, orange : **${w}°**` + (u === w ? " : égaux, les droites sont parallèles" : " : différents, pas parallèles"));
}, ...p }];
const opp = ["libre", { w: 360, h: 190, init: { a: 50 }, curseurs: { a: { nom: "Ouvrir", min: 20, max: 160, pas: 10, fmt: (v) => v + "°" } }, dessine: (sc, s, x) => { const t = s.a * Math.PI / 180, o = [180, 95], p = (l, k) => [180 + l * Math.cos(k), 95 - l * Math.sin(k)]; for (const [d, f, c, v] of [[0, t, O, s.a], [Math.PI, Math.PI + t, O, s.a], [t, Math.PI, B, 180 - s.a], [Math.PI + t, 2 * Math.PI, B, 180 - s.a]]) { sc.add("path", { d: `M${o}L${p(36, d)}A36 36 0 0 0 ${p(36, f)}Z`, fill: c, opacity: .6 }); const [u, w] = p(58, (d + f) / 2); sc.txt(u, w + 5, v + "°", c, { "font-weight": 700, "font-size": 13 }); } sc.seg(...p(170, 0), ...p(170, Math.PI), V, { "stroke-width": 3 }); const L = Math.min(170, 85 / Math.sin(t)); sc.seg(...p(L, t), ...p(L, t + Math.PI), V, { "stroke-width": 3 }); x.lire("Les angles qui se font face sont égaux."); } }];

export const intro = {
  pourquoi: "Comment être sûr que deux rails sont parfaitement parallèles ? On ne peut pas les suivre jusqu'au bout du monde ! Il y a une ruse : poser une traverse en travers, et comparer les angles.",
  savoir: ["utiliser les angles opposés par le sommet ;", "reconnaître des angles alternes-internes et correspondants ;", "prouver que deux droites sont parallèles."],
  avant: ["Un angle plat mesure 180°.", "Les angles d'un triangle font 180°."],
};
export const etapes = [
  ...partie("1. Deux droites qui se croisent", [
    { titre: "Face à face", ...E("Deux droites se coupent et forment 4 angles. Ouvre-les.", opp, but("Obtiens des angles bleus de **110°**.", (s) => s.a === 70, { a: 70 }, "Orange et bleu forment ensemble une ligne droite : $70 + 110 = 180$. Et les angles face à face sont **égaux**.")) },
    cours("Le vocabulaire", "**Opposés par le sommet** : face à face. Ils sont **égaux**.\n\n**Supplémentaires** : leur somme fait 180°, une ligne droite.\n\n**Complémentaires** : leur somme fait 90°, un angle droit.\n\n**Adjacents** : côte à côte, avec un côté commun."),
    { titre: "À toi", ...E("", null, paires("Associe.", [["Supplémentaire de 130°", "50°"], ["Complémentaire de 30°", "60°"], ["Opposé par le sommet à 130°", "130°"], ["Complémentaire de 80°", "10°"]], "Supplémentaire : on complète à 180. Complémentaire : on complète à 90.")) },
  ]),
  ...partie("2. Deux droites et une sécante", [
    { titre: "Deux paires d'angles", ...E("Les droites violettes sont parallèles. La droite blanche les coupe : c'est une **sécante**. Regarde les deux sortes de paires.", ang(true), choix("Quand les droites sont parallèles, les deux angles colorés sont...", ["toujours égaux", "égaux seulement à 90°", "toujours différents"], 0, "Change l'inclinaison de la sécante : ils restent égaux.")) },
    cours("Les reconnaître", "**Alternes-internes** : entre les deux droites (internes), de part et d'autre de la sécante (alternes). Ils dessinent un **Z**.\n\n**Correspondants** : à la même place autour de chaque croisement. Ils dessinent un **F**.\n\n**Si les droites sont parallèles, alors ces angles sont égaux.**"),
    { titre: "Calcule", ...E("(d) et (d') sont parallèles. Un angle alterne-interne mesure 65°.", null, nombre("Combien mesure l'autre ?", 65, "Droites parallèles : angles alternes-internes égaux.", { u: "°" })) },
  ]),
  ...partie("3. Prouver", [
    { titre: "Dans l'autre sens", ...E("Cette fois, (d') peut pencher.", ang(false), but("Rends les deux droites **parallèles**.", (s) => s.b === 0, { b: 0 }, "Dès que les deux angles sont égaux, les droites sont parallèles. Voilà la ruse des rails !")) },
    { titre: "Une preuve bien rangée", ...E("Deux angles alternes-internes mesurent tous les deux 48°.", null, ordre("Construis la démonstration.", ["Les angles sont alternes-internes", "Ils sont égaux, car ils mesurent tous les deux 48°", "Or, si deux angles alternes-internes sont égaux, alors les droites sont parallèles", "Donc les droites sont parallèles"], [], "Ce que je sais, la propriété, la conclusion.")) },
    { titre: "Attention au sens", ...E("Deux angles correspondants mesurent 70° et 72°.", null, choix("Que peut-on dire des droites ?", ["Elles ne sont pas parallèles", "Elles sont parallèles, à peu près", "On ne sait pas"], 0, "Si elles étaient parallèles, les angles seraient **exactement** égaux. En maths, « presque » ne suffit pas.")) },
  ]),
];
export const defi = [E("**Défi.** (AB) et (CD) sont parallèles. Dans le triangle ABC, $\\widehat{BAC} = 50°$. L'angle alterne-interne à $\\widehat{ABC}$ mesure 60°.", null, nombre("Combien mesure $\\widehat{ACB}$ ?", 70, "$\\widehat{ABC} = 60°$ car les droites sont parallèles. Puis $180 - 50 - 60 = 70$.", { u: "°" }))];
export const fiche = {
  idee: "Des angles égaux prouvent que des droites sont parallèles, et inversement.",
  cours: [["Opposés par le sommet", "Égaux."], ["Supplémentaires, complémentaires", "Somme 180°, somme 90°."], ["Alternes-internes (Z), correspondants (F)", "Égaux **si et seulement si** les droites sont parallèles."]],
  methodes: [["Calculer un angle", ["Dis quelles droites sont parallèles.", "Nomme la paire d'angles.", "Conclus : ils sont égaux."], ""], ["Prouver un parallélisme", ["Trouve deux angles alternes-internes ou correspondants.", "Vérifie qu'ils sont égaux.", "Conclus : les droites sont parallèles."], ""]],
  pieges: [["Dire que deux angles alternes-internes sont toujours égaux.", "Seulement si les droites sont parallèles."], ["Confondre 90 et 180.", "Complémentaires : 90. Supplémentaires : 180."]],
  test: [["Supplémentaire de 45° ?", "135°"], ["La forme des alternes-internes ?", "Un Z"], ["Angles correspondants égaux ?", "Droites parallèles"]],
};
export const cartes = [
  formule("Angles opposés par le sommet", "Ils sont égaux"),
  formule("Supplémentaires et complémentaires", "Somme 180° et somme 90°"),
  formule("Droites parallèles coupées par une sécante : que dire des angles alternes-internes et correspondants ?", "Ils sont égaux deux à deux"),
  formule("Comment prouver que deux droites sont parallèles avec des angles ?", "Montrer que deux angles alternes-internes (ou correspondants) sont égaux"),
  formule("Z et F : quels angles ?", "Z : alternes-internes\nF : correspondants"),
];
export const retenir = ["Face à face : égaux.", "Parallèles : alternes-internes égaux, correspondants égaux.", "Et ça marche dans l'autre sens."];
export const labo = ang(false);
