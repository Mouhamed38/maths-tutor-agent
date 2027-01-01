import { E, nombre, but, tri, pas, partie, cours, formule, methode } from "../dsl.js";
import { C, fr } from "../base.js";
import { V, G, O, R, DOUX, plan } from "./outils.js";
import { angle } from "./outils_college.js";


const rot = plan({ init: { a: 0 }, curseurs: { a: { nom: "Angle", min: 0, max: 270, pas: 15, fmt: (v) => v + "°" } }, w: 16, h: 12, avant: (d, s) => { const O0 = { x: 8, y: 5 }, T = [{ x: 10, y: 6 }, { x: 13, y: 6 }, { x: 10, y: 8 }], a = s.a * Math.PI / 180, f = (p) => ({ x: O0.x + (p.x - O0.x) * Math.cos(a) - (p.y - O0.y) * Math.sin(a), y: O0.y + (p.x - O0.x) * Math.sin(a) + (p.y - O0.y) * Math.cos(a) }); d.poly(T, V, { opacity: .55 }); d.poly(T.map(f), G, { opacity: .55 }); d.seg(O0, T[1], DOUX, { "stroke-dasharray": "4 4" }); d.seg(O0, f(T[1]), O, { "stroke-dasharray": "4 4" }); d.pt(O0, "O", R, -12, 14); }, lecture: (s) => `On tourne de **${s.a}°** autour de O` });
const homo = plan({ init: { k: 1 }, curseurs: { k: { nom: "Rapport", min: -2, max: 3, pas: .5, fmt: (v) => fr(v) } }, w: 16, h: 10, avant: (d, s) => { const C = { x: 5, y: 4 }, T = [{ x: 6, y: 4 }, { x: 8, y: 4 }, { x: 6, y: 5.5 }], f = (p) => ({ x: C.x + s.k * (p.x - C.x), y: C.y + s.k * (p.y - C.y) }); d.poly(T, V, { opacity: .6 }); if (s.k) { d.poly(T.map(f), G, { opacity: .5 }); T.forEach((p) => { d.seg(C, f(p), O, { "stroke-dasharray": "4 4" }); d.seg(C, p, O, { "stroke-dasharray": "4 4" }); }); } d.pt(C, "O", R, -10, 16); }, lecture: (s) => s.k === 0 ? "Rapport 0 : tout s'écrase sur O" : s.k === 1 ? "Rapport 1 : rien ne change" : `Longueurs × ${fr(Math.abs(s.k))}, aires × ${fr(s.k * s.k)}${s.k < 0 ? ", et la figure passe **de l'autre côté** de O" : ""}` });

export const intro = {
  pourquoi: "Une grande roue tourne. Un projecteur agrandit une image. Ce sont deux transformations : la **rotation**, qui garde la taille, et l'**homothétie**, qui la change. Avec elles, tu sais décrire presque tous les motifs et logos.",
  savoir: ["décrire une rotation ;", "décrire une homothétie, même de rapport négatif ;", "calculer longueurs et aires après une homothétie."],
  avant: ["Symétries et translation.", "Aires : × $k^2$ quand les longueurs sont × $k$."],
};
export const etapes = [
  ...partie("1. Tourner", [
    { titre: "La grande roue", ...E("Le triangle violet tourne autour du point O, comme une nacelle, dans le sens **contraire** des aiguilles d'une montre.", rot, but("Fais tourner la figure de **90°**.", (s) => s.a === 90, { a: 90 }, "Un quart de tour. Chaque point reste à la même distance de O : il se déplace sur un cercle.")) },
    cours("Décrire une rotation", "Il faut **trois** informations :\n\nle **centre** : le point fixe ;\n\nl'**angle** ;\n\nle **sens** : horaire (comme les aiguilles d'une montre) ou anti-horaire.\n\nUne rotation garde les longueurs, les angles et les aires. La rotation de 180° est la symétrie centrale."),
    { titre: "Sur une horloge", ...E("L'aiguille des minutes passe de 12 à 4.", null, nombre("De combien de degrés a-t-elle tourné, dans le sens horaire ?", 120, "Entre deux chiffres : $360 \\div 12 = 30°$. $4 \\times 30 = 120°$.", { u: "°" })) },
  ]),
  ...partie("2. Agrandir depuis un point", [
    { titre: "Le projecteur", ...E("O est une lampe. Les rayons passent par les sommets et agrandissent la figure.", homo, but("Règle le rapport pour que les longueurs soient **multipliées par 2**, du même côté que la figure.", (s) => s.k === 2, { k: 2 }, "Chaque point s'éloigne : il est deux fois plus loin de O, sur la même droite.")) },
    { titre: "Un rapport négatif", ...E("Que se passe-t-il quand le rapport est négatif ?", homo, but("Mets le rapport à **$-1$**.", (s) => s.k === -1, { k: -1 }, "La figure passe de l'autre côté de O et se retrouve la tête en bas. Rapport $-1$ : c'est la symétrie centrale.")) },
    cours("L'homothétie", "L'homothétie de **centre O** et de **rapport $k$** place l'image M' de M ainsi :\n\nO, M et M' sont **alignés** ;\n\nla distance OM' vaut $k \\times OM$ (sans le signe moins).\n\n$k > 0$ : M' est du **même côté** que M. $k < 0$ : de l'**autre côté**.\n\nPlus grand que 1 ou plus petit que $-1$ : agrandissement. Entre les deux : réduction.\n\nLes angles sont conservés. Une droite devient une droite parallèle."),
    { titre: "Trouver le rapport", ...E("O, M, M' sont alignés, M' est du même côté que M. OM = 4 cm, OM' = 10 cm.", null, nombre("Quel est le rapport ?", 2.5, "$10 \\div 4 = 2,5$.")) },
  ]),
  ...partie("3. Calculer", [
    { titre: "Longueurs et aires", ...E("Une figure a un périmètre de 12 cm et une aire de 8 cm². On applique une homothétie de rapport $-3$.", null, pas("Calcule.", [["Périmètre", [["36 cm", true], ["$-36$ cm", false, "Une longueur est positive : on oublie le signe."]], "Les longueurs sont × 3."], ["Aire", [["72 cm²", true], ["24 cm²", false, "Aires × $3^2$."]], "$8 \\times 9$."]], "36 cm et 72 cm²", "")) },
    { titre: "Qui fait quoi ?", ...E("", null, tri("La taille change-t-elle ?", ["Elle peut changer", "Jamais"], [["Homothétie", 0], ["Rotation", 1], ["Translation", 1], ["Symétrie axiale", 1]], "Seule l'homothétie change la taille, sauf pour les rapports 1 et $-1$.")) },
  ]),
];
export const defi = [E("**Défi.** Une rosace a 8 pétales identiques, disposés régulièrement autour d'un centre.", null, nombre("Quel est le plus petit angle de rotation qui la laisse inchangée ?", 45, "$360 \\div 8 = 45°$.", { u: "°" }))];
export const fiche = {
  idee: "La rotation tourne sans déformer. L'homothétie agrandit ou réduit depuis un point.",
  cours: [["Rotation", "Centre, angle, sens. Longueurs et aires conservées."], ["Homothétie", "Centre O, rapport $k$. O, M, M' alignés. Longueurs × $k$ (sans le signe), aires × $k^2$."], ["Rapport négatif", "L'image est de l'autre côté de O."]],
  methodes: [["Construire l'image par une homothétie", ["Trace la droite (OM).", "Mesure OM et multiplie par $k$ sans le signe.", "Reporte du même côté si $k > 0$, de l'autre si $k < 0$."], "OM = 4, $k = 2,5$ : OM' = 10"]],
  pieges: [["Oublier le sens d'une rotation.", "Horaire ou anti-horaire."], ["Trouver une longueur négative.", "Le signe dit seulement le côté."], ["Multiplier l'aire par $k$.", "Par $k^2$."]],
  test: [["Rotation de 180° ?", "Symétrie centrale"], ["Rapport 0,5 : aire ?", "× 0,25"], ["Rapport $-2$ : longueurs ?", "× 2, de l'autre côté"]],
};
export const cartes = [
  formule("Trois informations pour décrire une rotation", "Le centre, l'angle, le sens"),
  formule("Homothétie de rapport $k$ : longueurs et aires", "Longueurs × $k$ (sans le signe)\nAires × $k^2$"),
  formule("Rapport négatif : où est l'image ?", "De l'autre côté du centre"),
  methode("Construire l'image de M par une homothétie", ["Je trace (OM)", "Je calcule OM' = k × OM sans le signe", "Je place M' du bon côté"]),
];
export const retenir = ["Rotation : centre, angle, sens.", "Homothétie : centre, rapport.", "Aire : rapport au carré."];
export const labo = homo;
