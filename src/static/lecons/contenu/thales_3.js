import { r, E, choix, nombre, but, tri, ordre, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { B, G, O, R, ENCRE } from "./outils.js";


const pap = (k) => ["thales", { papillon: true, cotes: [5, 6, 8], init: { k } }];
const par = ["libre", { w: 340, h: 200, init: { m: 4, n: 7 }, curseurs: { m: { nom: "AM (sur AB = 10)", min: 1, max: 9 }, n: { nom: "AN (sur AC = 10)", min: 1, max: 9 } }, dessine: (sc, s, x) => { const A = [170, 15], P = [40, 180], Q = [300, 180], f = (Z, k) => [A[0] + k * (Z[0] - A[0]) / 10, A[1] + k * (Z[1] - A[1]) / 10], M = f(P, s.m), N = f(Q, s.n), ok = s.m === s.n; sc.poly([A, P, Q], "rgba(78,161,255,.14)", { stroke: B, "stroke-width": 2 }); sc.seg(...M, ...N, ok ? G : R, { "stroke-width": 4 }); [["A", A, 12, 0], ["B", P, -12, 8], ["C", Q, 12, 8], ["M", M, -14, 0], ["N", N, 14, 0]].forEach(([t, z, a, b]) => sc.txt(z[0] + a, z[1] + b, t, ENCRE, { "font-weight": 700 })); x.lire(`$\\dfrac{AM}{AB} = ${fr(s.m / 10)}$ et $\\dfrac{AN}{AC} = ${fr(s.n / 10)}$ : ${ok ? "**parallèles**" : "pas parallèles"}`); } }];

export const intro = {
  pourquoi: "En 4e, les deux triangles étaient emboîtés. Mais si on prolonge les droites de l'autre côté ? On obtient un papillon, et le théorème marche toujours. Encore mieux : à l'envers, il permet de **prouver** que deux droites sont parallèles.",
  savoir: ["utiliser Thalès dans la configuration papillon ;", "prouver que deux droites sont parallèles ;", "prouver qu'elles ne le sont pas."],
  avant: [r`(MN) // (BC) : $\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$.`, "Produit en croix."],
};
export const etapes = [
  ...partie("1. Le papillon", [
    { titre: "De l'autre côté", ...E("(MN) reste parallèle à (BC). Fais glisser M au-delà de A.", pap(5), but("Fais passer M de l'autre côté de A, avec un rapport de **0,5**.", (s) => s.k === -5, { k: -5 }, "Les deux triangles sont tête-bêche, comme les ailes d'un papillon. Les trois rapports restent égaux.")) },
    cours("Le même théorème", "Les droites (BM) et (CN) se coupent en A, et **(MN) // (BC)**. Alors, dans les deux dessins :\n\n" + r`$$\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$$` + "\n\nOn part toujours de A, le point où les droites se croisent. Un triangle en haut, l'autre en bas."),
    { titre: "Bien écrire", ...E("Les droites (EG) et (FH) se coupent en O, et (EF) // (GH).", null, choix("Quelle égalité est juste ?", [r`$\dfrac{OE}{OG} = \dfrac{OF}{OH} = \dfrac{EF}{GH}$`, r`$\dfrac{OE}{OH} = \dfrac{OF}{OG} = \dfrac{EF}{GH}$`, r`$\dfrac{OE}{EG} = \dfrac{OF}{FH} = \dfrac{EF}{GH}$`], 0, "E et G sont sur la même droite avec O. F et H aussi.", { 1: "E et H ne sont pas sur la même droite.", 2: "On part toujours de O." })) },
    { titre: "Calculer", ...E("Même figure : OE = 3, OG = 7,5, GH = 10.", null, nombre("Combien mesure EF ?", 4, r`$\dfrac{3}{7,5} = \dfrac{EF}{10}$, donc $EF = 3 \times 10 \div 7,5 = 4$.`)) },
  ]),
  ...partie("2. À l'envers", [
    { titre: "Rendre parallèles", ...E("M et N bougent séparément. Regarde les deux rapports.", par, but("Rends (MN) **parallèle** à (BC).", (s) => s.m === s.n, { m: 6, n: 6 }, "Dès que les deux rapports sont égaux, les droites sont parallèles. Et seulement à ce moment-là.")) },
    cours("La réciproque", "Si A, M, B d'un côté et A, N, C de l'autre sont alignés **dans le même ordre**, et si\n\n" + r`$$\dfrac{AM}{AB} = \dfrac{AN}{AC}$$` + "\n\nalors (MN) et (BC) sont **parallèles**.\n\nSi les deux rapports sont différents, elles ne sont **pas** parallèles."),
    exemple("Rédiger", "AM = 3, AB = 5, AN = 4,2, AC = 7. Les points A, M, B et A, N, C sont alignés dans le même ordre.", [[r`D'une part : $\dfrac{AM}{AB} = \dfrac{3}{5} = 0,6$`, "On calcule le premier rapport."], [r`D'autre part : $\dfrac{AN}{AC} = \dfrac{4,2}{7} = 0,6$`, "Puis le deuxième, séparément."], ["Les rapports sont égaux, et les points sont dans le même ordre", "Les deux conditions."], ["D'après la réciproque du théorème de Thalès, (MN) // (BC)", "On conclut."]]),
    { titre: "À toi", ...E("AM = 2, AB = 3, AN = 5, AC = 8, points alignés dans le même ordre.", null, pas("(MN) et (BC) sont-elles parallèles ?", [["Comparer", [["$2 \\times 8 = 16$ et $3 \\times 5 = 15$", true], ["$2 \\times 3 = 6$ et $5 \\times 8 = 40$", false, "Produits **en croix** : 2 avec 8, 3 avec 5."]], r`$\dfrac{2}{3}$ ne tombe pas juste : compare avec les produits en croix.`], ["Conclure", [["Différents : pas parallèles", true], ["Presque égaux : parallèles", false, "Il faut une égalité exacte."]], ""]], "(MN) et (BC) ne sont pas parallèles.", "0,666... n'est pas 0,625.")) },
  ]),
  ...partie("3. Choisir", [
    { titre: "Théorème ou réciproque ?", ...E("", null, tri("Range.", ["Théorème", "Réciproque"], [["Calculer une longueur, avec des droites parallèles", 0], ["Montrer que deux planches sont parallèles", 1], ["Trouver la hauteur d'un immeuble avec son ombre", 0], ["La table est-elle parallèle au sol ?", 1]], "On sait que c'est parallèle : théorème. On veut le prouver : réciproque.")) },
  ]),
];
export const defi = [E("**Défi.** Tu tends le pouce (6 cm de haut) à 60 cm de ton œil. Il cache exactement une tour qui est à 500 m.", null, nombre("Quelle est la hauteur de la tour ?", 50, r`$\dfrac{6}{60} = \dfrac{h}{500}$ : le rapport vaut $\dfrac{1}{10}$, donc $h = 50$ m. Ton pouce et la tour sont parallèles, tous deux verticaux.`, { u: "m" }))];
export const fiche = {
  idee: "Parallèles donne rapports égaux. Rapports égaux donne parallèles.",
  cours: [["Théorème", r`(MN) // (BC) : $\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$, emboîté ou papillon.`], ["Réciproque", r`$\dfrac{AM}{AB} = \dfrac{AN}{AC}$ et points dans le même ordre : (MN) // (BC).`]],
  methodes: [["Calculer une longueur", ["Cite les parallèles et le point commun.", "Écris les rapports.", "Produit en croix."], "$EF = 3 \\times 10 \\div 7,5 = 4$"], ["Prouver un parallélisme", ["Calcule les deux rapports séparément.", "Compare.", "Cite l'ordre des points, puis la réciproque."], r`$\dfrac{3}{5} = \dfrac{4,2}{7} = 0,6$`]],
  pieges: [["Mélanger les droites dans le papillon.", "Chaque rapport reste sur **une** droite qui passe par A."], ["Comparer des valeurs arrondies.", "Produits en croix."], ["Utiliser MN et BC dans la réciproque.", "On utilise seulement les rapports qui partent de A."]],
  test: [["AM = 4, AB = 6, BC = 9 : MN ?", "6"], [r`$\dfrac{AM}{AB} = 0,5$ et $\dfrac{AN}{AC} = 0,51$ ?`, "Pas parallèles"], ["Papillon : même formule ?", "Oui"]],
};
export const cartes = [
  formule("Théorème de Thalès", r`Si (MN) // (BC) : $\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$`),
  formule("Réciproque de Thalès", r`Si $\dfrac{AM}{AB} = \dfrac{AN}{AC}$ et si les points sont dans le même ordre, alors (MN) // (BC)`),
  methode("Prouver que deux droites sont parallèles", ["Je calcule le premier rapport", "Je calcule le deuxième à part", "S'ils sont égaux : réciproque de Thalès", "Je précise l'ordre des points"]),
  formule("Comparer deux fractions sans arrondir", "Produits en croix"),
];
export const retenir = ["Emboîté ou papillon : la même formule.", "Réciproque : rapports égaux, même ordre.", "Chaque rapport reste sur une seule droite."];
export const labo = pap(-5);
