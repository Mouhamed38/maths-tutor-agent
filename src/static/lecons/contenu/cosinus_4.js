import { r, E, choix, nombre, but, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { B, G, O, DOUX, TRAIT, ENCRE } from "./outils.js";
import { angle } from "./outils_college.js";


const fig = (p) => ["libre", { w: 360, h: 215, init: { a: 60, r: 6 }, curseurs: { a: { nom: "Angle", min: 10, max: 80, pas: 10, fmt: (v) => v + "°" }, r: { nom: "Hypoténuse", min: 4, max: 10 } }, dessine: (sc, s, x) => { const t = s.a * Math.PI / 180, e = 19, B2 = [50, 190], A = [50 + s.r * e * Math.cos(t), 190], C = [A[0], 190 - s.r * e * Math.sin(t)]; sc.poly([B2, A, C], "rgba(124,111,255,.18)"); sc.seg(...A, ...C, TRAIT, { "stroke-width": 3 }); sc.seg(...B2, ...A, G, { "stroke-width": 4.5 }); sc.seg(...B2, ...C, O, { "stroke-width": 4.5 }); sc.chemin(`M${A[0] - 10} 190V180H${A[0]}`, DOUX); sc.chemin(`M${B2[0] + 30} 190A30 30 0 0 0 ${B2[0] + 30 * Math.cos(t)} ${190 - 30 * Math.sin(t)}`, ENCRE); sc.txt((B2[0] + A[0]) / 2, 208, `adjacent ${fr(Math.round(s.r * Math.cos(t) * 100) / 100)}`, G, { "font-weight": 700, "font-size": 13 }); sc.txt((B2[0] + C[0]) / 2 - 10, (190 + C[1]) / 2 - 8, s.r, O, { "font-weight": 700, "text-anchor": "end" }); x.lire(`$\\dfrac{\\text{adjacent}}{\\text{hypoténuse}} \\approx \\mathbf{${fr(Math.round(Math.cos(t) * 1000) / 1000)}}$`); }, ...p }];

export const intro = {
  pourquoi: "Une rampe d'accès, un toit, une piste de ski : on connaît souvent l'angle de la pente et une longueur, et on veut l'autre. Pythagore ne suffit pas, il ne parle pas d'angles. Le cosinus fait le lien.",
  savoir: ["comprendre ce qu'est le cosinus d'un angle ;", "calculer une longueur ;", "calculer un angle."],
  avant: ["Hypoténuse : en face de l'angle droit.", "Produit en croix."],
};
export const etapes = [
  ...partie("1. Un rapport qui ne dépend que de l'angle", [
    { titre: "Les noms des côtés", ...E("Dans un triangle rectangle, on choisit un angle **aigu**. L'**hypoténuse** est en face de l'angle droit. Le côté **adjacent** touche l'angle choisi, et ce n'est pas l'hypoténuse.", fig(), choix("ABC est rectangle en A. Quel est le côté adjacent à $\\widehat{B}$ ?", ["[BA]", "[BC]", "[AC]"], 0, "Il touche B et l'angle droit. [BC] est l'hypoténuse.")) },
    { titre: "Changer la taille", ...E("Garde l'angle à 60° et change seulement l'hypoténuse. Regarde le rapport.", fig(), choix("Que fait le rapport ?", ["Il reste à 0,5", "Il augmente", "Il diminue"], 0, "Agrandir le triangle ne change pas ce nombre. Il ne dépend que de l'angle : on l'appelle le **cosinus** de 60°.")) },
    cours("La définition", "Dans un triangle **rectangle** :\n\n" + r`$$\cos(\text{angle}) = \dfrac{\text{côté adjacent}}{\text{hypoténuse}}$$` + "\n\nLe cosinus d'un angle aigu est toujours entre **0 et 1**, car l'hypoténuse est le plus long côté.\n\nLa calculatrice connaît les cosinus de tous les angles (en mode **degrés**)."),
    { titre: "Plus l'angle s'ouvre", ...E("", fig(), but("Trouve un angle dont le cosinus est **plus petit que 0,2**.", (s) => s.a === 80, { a: 80, r: 6 }, "À 80°, le triangle est presque vertical : le côté adjacent devient tout petit.")) },
  ]),
  ...partie("2. Calculer une longueur", [
    exemple("Le côté adjacent", "ABC rectangle en A, BC = 10 cm et $\\widehat{B} = 40°$. Calculer AB.", [[r`$\cos(\widehat{B}) = \dfrac{AB}{BC}$`, "On écrit la définition avec les lettres."], [r`$\cos(40°) = \dfrac{AB}{10}$`, "On remplace."], ["$AB = 10 \\times \\cos(40°)$", "Produit en croix."], ["$AB \\approx 7,66$ cm", "Calculatrice. Plus petit que 10 : cohérent."]]),
    { titre: "L'hypoténuse", ...E("$\\cos(60°) = 0,5$. Le côté adjacent mesure 7 cm.", null, nombre("Combien mesure l'hypoténuse ?", 14, r`$0,5 = \dfrac{7}{\text{hyp}}$, donc $\text{hyp} = 7 \div 0,5 = 14$.`, { u: "cm", i: "Elle doit être plus grande que 7." })) },
    { titre: "Multiplier ou diviser ?", ...E("", null, paires("Associe.", [["On cherche le côté adjacent", "hypoténuse × cos(angle)"], ["On cherche l'hypoténuse", "adjacent ÷ cos(angle)"], ["On cherche l'angle", "touche arccos ou cos⁻¹"]], "Si tu hésites, écris la définition et fais le produit en croix.")) },
  ]),
  ...partie("3. Calculer un angle", [
    cours("Revenir à l'angle", "Si on connaît le cosinus, la calculatrice peut retrouver l'angle avec la touche **arccos** (parfois notée cos⁻¹).\n\n$\\cos(\\widehat{B}) = \\dfrac{3}{4} = 0,75$, donc $\\widehat{B} = \\arccos(0,75) \\approx 41°$."),
    { titre: "À toi", ...E("Une échelle de 5 m est posée contre un mur. Son pied est à 2,5 m du mur.", null, pas("Quel angle fait-elle avec le sol ?", [["Les deux côtés connus", [["adjacent 2,5 et hypoténuse 5", true], ["hypoténuse 2,5 et adjacent 5", false, "L'échelle est le côté le plus long."]], "Nomme-les."], ["Le cosinus", [["$2,5 \\div 5 = 0,5$", true], ["$5 \\div 2,5 = 2$", false, "Un cosinus ne dépasse jamais 1."]], "Calcule."], ["L'angle", [["$60°$", true], ["$0,5°$", false, "0,5 est le cosinus, pas l'angle."]], "$\\cos(60°) = 0,5$."]], "L'échelle fait un angle de 60° avec le sol.", "")) },
  ]),
];
export const defi = [E("**Défi.** Une piste de ski mesure 800 m de long. Elle fait un angle de 60° avec la **verticale**.", null, nombre("De combien de mètres descend-on ?", 400, "La hauteur est le côté adjacent à l'angle avec la verticale : $800 \\times \\cos(60°) = 800 \\times 0,5 = 400$.", { u: "m", i: "Quel côté touche l'angle de 60° ?" }))];
export const fiche = {
  idee: "Dans un triangle rectangle, le rapport adjacent sur hypoténuse ne dépend que de l'angle.",
  cours: [["Cosinus", r`$\cos(\text{angle}) = \dfrac{\text{adjacent}}{\text{hypoténuse}}$`], ["Bornes", "Entre 0 et 1 pour un angle aigu."], ["À connaître", "$\\cos(60°) = 0,5$"]],
  methodes: [["Calculer une longueur", ["Vérifie que le triangle est rectangle.", "Repère l'hypoténuse et le côté adjacent.", "Écris la définition, remplace.", "Produit en croix, puis calculatrice en degrés."], "$AB = 10 \\times \\cos(40°) \\approx 7,66$"], ["Calculer un angle", ["Calcule adjacent ÷ hypoténuse.", "Utilise arccos."], ""]],
  pieges: [["Oublier de mettre la calculatrice en degrés.", "$\\cos(60)$ doit donner 0,5."], ["Trouver un cosinus plus grand que 1.", "Le rapport est à l'envers."]],
  test: [["Hypoténuse 20, angle 60° : adjacent ?", "10"], ["Adjacent 4, hypoténuse 8 : angle ?", "60°"], ["Le cosinus peut-il valoir 1,3 ?", "Non"]],
};
export const cartes = [
  formule("Cosinus d'un angle aigu", r`$\dfrac{\text{côté adjacent}}{\text{hypoténuse}}$`),
  formule("Comment vérifier que la calculatrice est en degrés ?", "$\\cos(60)$ doit afficher 0,5"),
  formule("Calculer le côté adjacent", "hypoténuse × cos(angle)"),
  methode("Calculer un angle avec le cosinus", ["Je calcule adjacent ÷ hypoténuse", "Je tape arccos (ou cos⁻¹) de ce nombre"]),
];
export const retenir = ["Adjacent sur hypoténuse.", "Un cosinus est entre 0 et 1.", "Calculatrice en degrés."];
export const labo = fig();
