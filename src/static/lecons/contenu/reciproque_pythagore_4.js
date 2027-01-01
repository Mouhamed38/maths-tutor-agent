import { E, choix, nombre, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { V, B, O, R, ENCRE } from "./outils.js";
import { angle } from "./outils_college.js";


const fig = ["pythagore", { angle: true, init: { b: 4, c: 3, an: 110 } }];
const corde = ["libre", { w: 360, h: 190, init: { a: 2, b: 5 }, curseurs: { a: { nom: "Premier côté", min: 1, max: 6 }, b: { nom: "Deuxième côté", min: 1, max: 6 } }, dessine: (sc, s, x) => { const c = 12 - s.a - s.b, ok = c > 0 && s.a + s.b > c && Math.abs(s.a - s.b) < c, e = 27; if (ok) { const u = (s.a * s.a - c * c + s.b * s.b) / (2 * s.b), v = Math.sqrt(Math.max(0, s.a * s.a - u * u)), P = [[70, 170], [70 + s.b * e, 170], [70 + u * e, 170 - v * e]]; const L = [[P[0], P[1], s.b, V], [P[1], P[2], c, O], [P[2], P[0], s.a, B]]; for (const [p, q, n, k] of L) { sc.seg(...p, ...q, k, { "stroke-width": 3 }); for (let i = 0; i <= n; i++) sc.rond(p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n, 4, ENCRE); } } else sc.txt(180, 95, "La corde ne fait pas un triangle", R, { "font-weight": 700 }); const t = [s.a, s.b, c].sort((p, q) => p - q); x.lire(ok ? `Côtés ${t.join(", ")} : $${t[0]}^2 + ${t[1]}^2 = ${t[0] ** 2 + t[1] ** 2}$ et $${t[2]}^2 = ${t[2] ** 2}$` + (t[0] ** 2 + t[1] ** 2 === t[2] ** 2 ? " : angle droit ✓" : "") : `Côtés ${s.a}, ${s.b} et ${c}`); } }];

export const intro = {
  pourquoi: "Un maçon veut vérifier qu'un coin de mur est parfaitement droit, avec seulement un mètre ruban. Il mesure trois longueurs, fait un petit calcul, et il sait. C'est Pythagore, mais dans l'autre sens.",
  savoir: ["prouver qu'un triangle est rectangle ;", "prouver qu'il ne l'est pas ;", "rédiger la démonstration."],
  avant: ["Théorème de Pythagore : rectangle, donc $BC^2 = AB^2 + AC^2$."],
};
export const etapes = [
  ...partie("1. L'angle et les carrés", [
    { titre: "Ouvrir et fermer", ...E("Maintenant, tu peux changer l'angle. Regarde quand l'égalité devient vraie.", fig, but("Rends l'égalité **vraie**.", (s) => s.an === 90, { b: 4, c: 3, an: 90 }, "L'égalité n'est vraie que pour un angle de 90°. Donc si elle est vraie, le triangle est **forcément** rectangle.")) },
    cours("La réciproque", "Une phrase « si... alors... » peut se retourner. C'est sa **réciproque**.\n\nThéorème : **si** le triangle est rectangle, **alors** l'égalité est vraie.\n\nRéciproque : **si** l'égalité est vraie, **alors** le triangle est rectangle.\n\nIci, les deux sont vraies. Ce n'est pas toujours le cas : « s'il pleut, le sol est mouillé » est vrai, mais un sol mouillé peut venir d'un arrosage !"),
    { titre: "La corde à 13 nœuds", ...E("Au Moyen Âge, les bâtisseurs utilisaient une corde avec 12 intervalles égaux pour tracer des angles droits. Forme le triangle.", corde, but("Trouve les côtés qui donnent un **angle droit**.", (s) => { const t = [s.a, s.b, 12 - s.a - s.b].sort((p, q) => p - q); return t[0] > 0 && t[0] ** 2 + t[1] ** 2 === t[2] ** 2; }, { a: 3, b: 4 }, "3, 4 et 5 : $9 + 16 = 25$.")) },
  ]),
  ...partie("2. La méthode", [
    exemple("Rédiger", "ABC a pour côtés AB = 8 cm, AC = 15 cm et BC = 17 cm. Est-il rectangle ?", [["Le plus grand côté est [BC]", "Si le triangle est rectangle, ce sera l'hypoténuse."], ["D'une part : $BC^2 = 17^2 = 289$", "On calcule **séparément**."], ["D'autre part : $AB^2 + AC^2 = 64 + 225 = 289$", "Sans écrire le signe égal entre les deux avant de savoir !"], ["$BC^2 = AB^2 + AC^2$", "On constate l'égalité."], ["D'après la réciproque du théorème de Pythagore, ABC est rectangle en A", "L'angle droit est en face du plus grand côté."]]),
    { titre: "À toi", ...E("Un triangle a des côtés de 5, 6 et 8.", null, pas("Est-il rectangle ?", [["Carré du plus grand", [["$8^2 = 64$", true], ["$5^2 = 25$", false, "Le plus grand côté est 8."]], "D'une part."], ["Somme des deux autres carrés", [["$25 + 36 = 61$", true], ["$(5 + 6)^2 = 121$", false, "On élève au carré, **puis** on additionne."]], "D'autre part."], ["Conclusion", [["$64 \\neq 61$ : pas rectangle", true], ["Presque égal : rectangle", false, "En maths, presque égal, c'est différent."]], "Compare."]], "Le triangle n'est pas rectangle.", "S'il était rectangle, l'égalité serait exacte.")) },
    { titre: "Trier", ...E("", null, tri("Ce triangle est-il rectangle ?", ["Oui", "Non"], [["6, 8, 10", 0], ["4, 5, 6", 1], ["5, 12, 13", 0], ["7, 7, 10", 1]], "$36 + 64 = 100$. $16 + 25 = 41 \\neq 36$. $25 + 144 = 169$. $49 + 49 = 98 \\neq 100$.")) },
  ]),
  ...partie("3. Lequel utiliser ?", [
    { titre: "Direct ou réciproque", ...E("", null, tri("Range ces questions.", ["Théorème (on calcule)", "Réciproque (on prouve)"], [["Le triangle est rectangle, quelle est la longueur de [BC] ?", 0], ["Le triangle est-il rectangle ?", 1], ["L'étagère est-elle bien perpendiculaire au mur ?", 1], ["Quelle est la diagonale de ce rectangle ?", 0]], "On sait que c'est droit : théorème. On veut savoir si c'est droit : réciproque.")) },
    { titre: "L'étagère", ...E("Une étagère part du mur sur 30 cm. La barre qui la soutient est fixée 40 cm plus bas et mesure 50 cm.", null, choix("L'étagère est-elle bien perpendiculaire au mur ?", ["Oui, $30^2 + 40^2 = 50^2$", "Non", "On ne peut pas savoir"], 0, "$900 + 1\\,600 = 2\\,500 = 50^2$.")) },
  ]),
];
export const defi = [E("**Défi.** Un triangle a des côtés de 9, 12 et $x$. Il est rectangle et $x$ est le plus grand côté.", null, nombre("Combien vaut $x$ ?", 15, "$81 + 144 = 225 = 15^2$. C'est le triangle 3, 4, 5 agrandi 3 fois."))];
export const fiche = {
  idee: "Si l'égalité de Pythagore est vraie, le triangle est rectangle. Sinon, il ne l'est pas.",
  cours: [["Réciproque", "Si $BC^2 = AB^2 + AC^2$, alors ABC est rectangle en A."], ["Contraposée", "Si $BC^2 \\neq AB^2 + AC^2$ ([BC] plus grand côté), ABC n'est pas rectangle."], ["À connaître", "3, 4, 5 et 5, 12, 13"]],
  methodes: [["Le triangle est-il rectangle ?", ["Repère le plus grand côté.", "D'une part, son carré.", "D'autre part, la somme des deux autres carrés.", "Compare et conclus."], "$17^2 = 289$ et $8^2 + 15^2 = 289$"]],
  pieges: [["Écrire l'égalité avant de l'avoir vérifiée.", "On calcule séparément."], ["Accepter « presque égal ».", "Il faut une égalité exacte."], ["Mal placer l'angle droit.", "Il est en face du plus grand côté."]],
  test: [["9, 40, 41 ?", "Rectangle : $81 + 1\\,600 = 1\\,681$"], ["2, 3, 4 ?", "Non : $13 \\neq 16$"], ["Plus grand côté [RS] : angle droit en ?", "Au troisième sommet"]],
};
export const cartes = [
  methode("Prouver qu'un triangle est rectangle", ["Je repère le plus grand côté et je calcule son carré", "Je calcule séparément la somme des deux autres carrés", "Si c'est égal : réciproque de Pythagore, il est rectangle"]),
  formule("Si les deux résultats sont différents ?", "Le triangle n'est pas rectangle"),
  formule("Théorème ou réciproque ?", "On sait que c'est droit : théorème\nOn veut le prouver : réciproque"),
  formule("Deux triangles rectangles à connaître", "3, 4, 5 et 5, 12, 13"),
];
export const retenir = ["Le plus grand côté d'un côté, les deux autres de l'autre.", "On calcule séparément, puis on compare.", "L'égalité doit être exacte."];
export const labo = fig;
