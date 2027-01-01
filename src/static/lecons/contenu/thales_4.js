import { r, E, choix, nombre, but, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, G, O, DOUX } from "./outils.js";


const th = (p) => ["thales", { cotes: [5, 6, 8], ...p }];
const ombre = ["libre", { w: 360, h: 190, init: { b: 1 }, curseurs: { b: { nom: "Distance", min: 1, max: 9, fmt: (v) => v + " m" } }, dessine: (sc, s, x) => { const e = 30, o = [340, 165], X = (v) => o[0] - e * v; sc.seg(10, 165, 350, 165, DOUX, { "stroke-width": 2 }); sc.seg(X(10), 165, X(10), 35, G, { "stroke-width": 8 }); sc.rond(X(10), 30, 22, G); sc.seg(X(10), 15, ...o, O, { "stroke-dasharray": "6 5", "stroke-width": 2 }); const h = s.b * 15; sc.seg(X(s.b), 165, X(s.b), 165 - h, V, { "stroke-width": 5 }); sc.txt(X(s.b), 183, `${fr(s.b * .8)} m de haut`, V, { "font-size": 12, "font-weight": 700, "text-anchor": s.b < 2 ? "end" : "middle" }); x.lire(`$\\dfrac{\\text{bâton}}{\\text{distance}} = \\dfrac{${fr(s.b * .8)}}{${s.b}} = 0,8$`); } }];

export const intro = {
  pourquoi: "Comment mesurer la hauteur d'un arbre sans grimper ? Il paraît que Thalès a mesuré une pyramide avec un simple bâton et des ombres. Son idée : deux triangles de même forme ont des côtés proportionnels.",
  savoir: ["reconnaître une situation de Thalès ;", "écrire l'égalité des trois rapports ;", "calculer une longueur."],
  avant: ["Proportionnalité : multiplier par le même nombre.", r`Produit en croix : si $\dfrac{a}{b} = \dfrac{c}{d}$, alors $a \times d = b \times c$.`],
};
const debut = th({ init: { k: 3 } });
export const etapes = [
  ...partie("1. Deux triangles emboîtés", [
    { titre: "Le zoom", ...E("(MN) est parallèle à (BC). Le petit triangle AMN est une réduction du grand triangle ABC. Déplace M.", debut, but("Place M au **milieu** de [AB].", (s) => s.k === 5, { k: 5 }, "Tous les rapports valent 0,5 : chaque côté du petit vaut la moitié du côté du grand.")) },
    cours("Le théorème de Thalès", "Dans un triangle ABC, avec M sur [AB] et N sur [AC] :\n\n**si (MN) est parallèle à (BC)**, alors\n\n" + r`$$\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$$` + "\n\nEn haut : les côtés du **petit** triangle. En bas : ceux du **grand**."),
    { titre: "Bien écrire", ...E("Le sommet commun est S. Les points E et F sont sur [SG] et [SH], et (EF) // (GH). (Le signe // se lit « parallèle à ».)", null, choix("Quelle égalité est juste ?", [r`$\dfrac{SE}{SG} = \dfrac{SF}{SH} = \dfrac{EF}{GH}$`, r`$\dfrac{SE}{EG} = \dfrac{SF}{FH} = \dfrac{EF}{GH}$`, r`$\dfrac{SE}{SG} = \dfrac{SH}{SF} = \dfrac{EF}{GH}$`], 0, "On part toujours du sommet commun S. Petit sur grand, partout.", { 1: "[EG] n'est pas un côté du grand triangle.", 2: "Le deuxième rapport est à l'envers." })) },
  ]),
  ...partie("2. Calculer une longueur", [
    exemple("Avec un produit en croix", "AM = 3, AB = 5, BC = 8, (MN) // (BC). Calculer MN.", [[r`$\dfrac{AM}{AB} = \dfrac{MN}{BC}$`, "On garde les deux rapports utiles : celui qu'on connaît, et celui qui contient MN."], [r`$\dfrac{3}{5} = \dfrac{MN}{8}$`, "On remplace."], [r`$MN = \dfrac{3 \times 8}{5}$`, "Produit en croix."], ["$MN = 4,8$", "Plus petit que 8 : cohérent."]]),
    { titre: "À toi", ...E("(MN) // (BC), AM = 4, AB = 10 et AC = 15.", null, pas("Calcule AN.", [["L'égalité utile", [[r`$\dfrac{AM}{AB} = \dfrac{AN}{AC}$`, true], [r`$\dfrac{AM}{AB} = \dfrac{AC}{AN}$`, false, "Petit sur grand des deux côtés."]], "Choisis."], ["Remplacer", [[r`$\dfrac{4}{10} = \dfrac{AN}{15}$`, true], [r`$\dfrac{4}{10} = \dfrac{15}{AN}$`, false, "AC = 15 est en bas."]], "Remplace."], ["AN", [["$4 \\times 15 \\div 10 = 6$", true], ["$10 \\times 15 \\div 4 = 37,5$", false, "AN doit être plus petit que AC."]], "Calcule."]], "AN = 6", "")) },
    { titre: "Attention aux données", ...E("AM = 2 et **MB** = 6, avec M sur [AB].", null, choix("Que vaut le rapport $\\dfrac{AM}{AB}$ ?", [r`$\dfrac{2}{8}$`, r`$\dfrac{2}{6}$`, r`$\dfrac{6}{8}$`], 0, "AB = AM + MB = 8. Le côté du grand triangle va de A jusqu'à B.")) },
  ]),
  ...partie("3. Mesurer l'impossible", [
    { titre: "L'ombre de l'arbre", ...E("L'ombre de l'arbre mesure 10 m. Le bâton vertical touche le rayon de soleil. Déplace-le et regarde le rapport.", ombre, nombre("Quelle est la hauteur de l'arbre ?", 8, "Le rapport hauteur sur distance vaut toujours 0,8. Pour 10 m : $0,8 \\times 10 = 8$ m.", { u: "m", i: "À 5 m, le bâton mesure 4 m. Et à 10 m ?" })) },
    { titre: "A-t-on le droit ?", ...E("Dans un triangle ABC, M est sur [AB] et N est sur [AC]. On ne sait rien d'autre.", null, choix("Peut-on utiliser le théorème de Thalès ?", ["Non, il manque le parallélisme", "Oui"], 0, "Sans « (MN) est parallèle à (BC) », les triangles n'ont pas forcément la même forme.")) },
  ]),
];
export const defi = [E("**Défi.** (MN) // (BC). AM = 6, MB = 3 et MN = 8.", null, nombre("Combien mesure BC ?", 12, r`AB = 9. $\dfrac{6}{9} = \dfrac{8}{BC}$, donc $BC = 8 \times 9 \div 6 = 12$.`, { i: "Calcule d'abord AB." }))];
export const fiche = {
  idee: "Deux droites parallèles dans un triangle : les côtés du petit et du grand sont proportionnels.",
  cours: [["Conditions", "M sur [AB], N sur [AC], et (MN) // (BC)."], ["Égalité", r`$\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$`], ["Produit en croix", r`$\dfrac{a}{b} = \dfrac{c}{d}$ donne $a = \dfrac{b \times c}{d}$`]],
  methodes: [["Calculer une longueur", ["Cite les droites parallèles et le sommet commun.", "Écris les trois rapports : petit sur grand.", "Garde les deux utiles et remplace.", "Produit en croix."], r`$MN = \dfrac{3 \times 8}{5} = 4,8$`]],
  pieges: [["Utiliser MB dans les rapports.", "On part du sommet A : AM et AB."], ["Oublier de dire que les droites sont parallèles.", "C'est la condition du théorème."]],
  test: [["AM = 2, AB = 6, BC = 9. MN ?", "3"], ["Rapport 0,25 et AC = 12. AN ?", "3"], ["Condition indispensable ?", "(MN) parallèle à (BC)"]],
};
export const cartes = [
  formule("Théorème de Thalès (M sur [AB], N sur [AC], (MN) // (BC))", r`$\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$`),
  formule("Quelle condition faut-il pour utiliser Thalès ?", "Deux droites parallèles"),
  methode("Calculer une longueur avec Thalès", ["Je cite les parallèles", "J'écris petit sur grand, trois fois", "Je garde deux rapports et je remplace", "Produit en croix"]),
  formule("AM = 2 et MB = 6 : que vaut AB ?", "8 : on part toujours du sommet commun"),
];
export const retenir = ["Il faut des parallèles.", "Petit sur grand, en partant du sommet commun.", "Puis un produit en croix."];
export const labo = th();
