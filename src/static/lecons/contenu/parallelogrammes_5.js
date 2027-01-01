import { E, choix, nombre, but, tri, paires, pas, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, ENCRE, plan, trajet } from "./outils.js";


const par = plan({ pts: { A: [3, 2, V], B: [10, 2, B], D: [5, 7, G] }, w: 16 - 1, h: 9, avant: (d, s) => { const C = { x: s.B.x + s.D.x - s.A.x, y: s.B.y + s.D.y - s.A.y }, M = { x: (s.B.x + s.D.x) / 2, y: (s.B.y + s.D.y) / 2 }; d.poly([s.A, s.B, C, s.D], "rgba(124,111,255,.25)", { stroke: V, "stroke-width": 2.5 }); d.seg(s.A, C, O, { "stroke-dasharray": "5 4", "stroke-width": 2 }); d.seg(s.B, s.D, O, { "stroke-dasharray": "5 4", "stroke-width": 2 }); d.pt(C, "C", ENCRE, 12); d.pt(M, "O", O, 0, -10); }, lecture: (s) => { const u = { x: s.B.x - s.A.x, y: s.B.y - s.A.y }, v = { x: s.D.x - s.A.x, y: s.D.y - s.A.y }, L = Math.hypot(u.x, u.y), l = Math.hypot(v.x, v.y), dr = u.x * v.x + u.y * v.y === 0, eg = Math.abs(L - l) < .01, f = (q) => fr(Math.round(q * 10) / 10); return `AB = DC = ${f(L)} et AD = BC = ${f(l)}<br>**${dr && eg ? "Carré" : dr ? "Rectangle" : eg ? "Losange" : "Parallélogramme"}**`; } });
const place = plan({ pts: { M: [8, 4, O] }, w: 15, h: 9, avant: (d, s) => { const A = { x: 2, y: 2 }, B2 = { x: 8, y: 1 }, D = { x: 4, y: 6 }; d.seg(A, B2, V, { "stroke-width": 2.5 }); d.seg(A, D, B, { "stroke-width": 2.5 }); d.seg(B2, s.M, B, { "stroke-dasharray": "5 4", "stroke-width": 2 }); d.seg(D, s.M, V, { "stroke-dasharray": "5 4", "stroke-width": 2 }); d.pt(A, "A", ENCRE, -10); d.pt(B2, "B", ENCRE, 12); d.pt(D, "D", ENCRE, -10); }, lecture: (s) => `De A à D : ${trajet(2, 4)}.<br>De B à M : ${trajet(s.M.x - 8, s.M.y - 1)}.` });

export const intro = {
  pourquoi: "Une lampe de bureau articulée, une table à repasser, un essuie-glace de bus : tous bougent en gardant leurs côtés parallèles. Ils contiennent un parallélogramme. Cette figure est partout dans les mécanismes.",
  savoir: ["reconnaître un parallélogramme ;", "utiliser ses propriétés ;", "passer au rectangle, au losange et au carré ;", "calculer son aire."],
  avant: ["Droites parallèles.", "Symétrie centrale : un demi-tour."],
};
export const etapes = [
  ...partie("1. Des côtés parallèles deux à deux", [
    { titre: "Une figure qui bouge", ...E("Déplace A, B et D. Le point C se place tout seul pour que les côtés opposés restent parallèles.", par, choix("Que remarques-tu sur les côtés opposés ?", ["Ils ont toujours la même longueur", "Ils sont perpendiculaires", "Ils changent sans règle"], 0, "AB = DC et AD = BC, quoi qu'on fasse.")) },
    cours("Le parallélogramme", "Un **parallélogramme** est un quadrilatère dont les côtés opposés sont **parallèles**.\n\nSes propriétés :\n\nles côtés opposés ont la **même longueur** ;\n\nles diagonales se coupent **en leur milieu** ;\n\nles angles opposés sont **égaux**, et deux angles qui se suivent font **180°** ensemble.\n\nLe point O, au centre, est son centre de symétrie."),
    { titre: "Calcule", ...E("ABCD est un parallélogramme de centre O, avec AB = 7 cm, AC = 10 cm et $\\widehat{A} = 70°$.", null, paires("Associe.", [["DC", "7 cm"], ["OA", "5 cm"], ["$\\widehat{C}$", "70°"], ["$\\widehat{B}$", "110°"]], "O est le milieu de [AC]. Et $180 - 70 = 110$.")) },
  ]),
  ...partie("2. Construire", [
    { titre: "Le quatrième sommet", ...E("Place M pour que ABMD soit un parallélogramme. Le trajet de B à M doit être le même que de A à D.", place, but("Place M.", (s) => s.M.x === 10 && s.M.y === 5, { M: { x: 10, y: 5 } }, "2 vers la droite et 4 vers le haut, des deux côtés.")) },
    { titre: "Prouver", ...E("Pour prouver qu'un quadrilatère est un parallélogramme, **une seule** de ces preuves suffit.", null, tri("Cette information suffit-elle ?", ["Oui", "Non"], [["Les diagonales ont le même milieu", 0], ["Deux côtés ont la même longueur", 1], ["Les côtés opposés sont égaux deux à deux", 0], ["Deux côtés opposés sont parallèles et de même longueur", 0], ["Les diagonales ont la même longueur", 1]], "Des diagonales égales ne suffisent pas : il faut qu'elles se coupent en leur milieu.")) },
  ]),
  ...partie("3. Les cas particuliers", [
    { titre: "Redresser", ...E("Un parallélogramme avec un angle droit, c'est un **rectangle**.", par, but("Transforme-le en **rectangle**.", (s) => (s.B.x - s.A.x) * (s.D.x - s.A.x) + (s.B.y - s.A.y) * (s.D.y - s.A.y) === 0, { A: { x: 3, y: 2 }, B: { x: 10, y: 2 }, D: { x: 3, y: 7 } }, "Un seul angle droit suffit : les autres suivent.")) },
    cours("Les reconnaître", "**Rectangle** : un parallélogramme avec **un angle droit**, ou des diagonales de **même longueur**.\n\n**Losange** : un parallélogramme avec deux côtés **qui se suivent** égaux, ou des diagonales **perpendiculaires**.\n\n**Carré** : les deux à la fois."),
    { titre: "Enquête", ...E("Dans un parallélogramme, que peut-on conclure ?", null, paires("Associe.", [["Diagonales de même longueur", "rectangle"], ["Diagonales perpendiculaires", "losange"], ["Diagonales égales et perpendiculaires", "carré"]], "Les diagonales suffisent à reconnaître la figure.")) },
  ]),
  ...partie("4. L'aire", [
    { titre: "Redresser sans rien perdre", ...E("On coupe le triangle de gauche, on le recolle à droite : on obtient un rectangle.", null, nombre("Un parallélogramme a une base de 9 cm et une hauteur de 4 cm. Quelle est son aire ?", 36, "Aire = **base × hauteur** : $9 \\times 4 = 36$. Pas de division par 2 : c'est deux fois un triangle.", { u: "cm²" })) },
  ]),
];
export const defi = [E("**Défi.** ABCD est un parallélogramme. Son périmètre mesure 34 cm et AB = 10 cm.", null, nombre("Combien mesure BC ?", 7, "AB + BC fait la moitié du périmètre : $17 - 10 = 7$.", { u: "cm" }))];
export const fiche = {
  idee: "Parallélogramme : côtés opposés parallèles et égaux, diagonales de même milieu.",
  cours: [["Propriétés", "Côtés opposés égaux et parallèles, diagonales de même milieu, angles opposés égaux."], ["Rectangle", "+ un angle droit, ou diagonales égales."], ["Losange", "+ deux côtés consécutifs égaux, ou diagonales perpendiculaires."], ["Aire", "base × hauteur"]],
  methodes: [["Prouver que c'est un parallélogramme", ["Cherche un milieu commun aux diagonales, ou des côtés opposés égaux deux à deux, ou parallèles deux à deux.", "Cite la propriété.", "Conclus."], ""]],
  pieges: [["Multiplier les deux côtés pour trouver l'aire.", "C'est base × **hauteur**."], ["Conclure « losange » sans savoir que c'est un parallélogramme.", "Il faut le prouver d'abord."]],
  test: [["Angles consécutifs : 65° et ?", "115°"], ["Diagonales perpendiculaires dans un parallélogramme ?", "Losange"], ["Base 6, hauteur 3,5 ?", "21"]],
};
export const cartes = [
  formule("Propriétés d'un parallélogramme", "Côtés opposés parallèles et égaux\nDiagonales de même milieu\nAngles opposés égaux"),
  formule("Parallélogramme + un angle droit (ou diagonales égales)", "Rectangle"),
  formule("Parallélogramme + diagonales perpendiculaires (ou deux côtés consécutifs égaux)", "Losange"),
  formule("Aire d'un parallélogramme", "base × hauteur"),
  methode("Prouver qu'un quadrilatère est un parallélogramme", ["Je montre que les diagonales ont le même milieu", "Ou que les côtés opposés sont égaux deux à deux"]),
];
export const retenir = ["Diagonales de même milieu : parallélogramme.", "Plus un angle droit : rectangle. Plus deux côtés égaux : losange.", "Aire = base × hauteur."];
export const labo = par;
