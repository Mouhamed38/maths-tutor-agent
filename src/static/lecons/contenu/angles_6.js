import { E, choix, nombre, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, O, ENCRE, plan } from "./outils.js";
import { angle } from "./outils_college.js";


const som = plan({ pts: { A: [3, 2, V], B: [12, 2, B], C: [7, 7, O] }, w: 15, h: 9, avant: (d, s) => d.poly([s.A, s.B, s.C], "rgba(124,111,255,.2)", { stroke: ENCRE, "stroke-width": 2 }), lecture: (s) => { const an = (P, Q, R2) => Math.acos(Math.max(-1, Math.min(1, ((Q.x - P.x) * (R2.x - P.x) + (Q.y - P.y) * (R2.y - P.y)) / (Math.hypot(Q.x - P.x, Q.y - P.y) * Math.hypot(R2.x - P.x, R2.y - P.y) || 1)))) * 180 / Math.PI, a = Math.round(an(s.A, s.B, s.C)), b = Math.round(an(s.B, s.A, s.C)), c = 180 - a - b; return `$\\widehat{A}$ = ${a}°, $\\widehat{B}$ = ${b}°, $\\widehat{C}$ = ${c}°<br>Somme : **${a + b + c}°**`; } });

export const intro = {
  pourquoi: "Ouvre une porte un peu, puis en grand. Ce qui change, ce n'est pas la taille de la porte : c'est son **ouverture**. Un angle mesure une ouverture.",
  savoir: ["nommer et classer un angle ;", "mesurer avec un rapporteur ;", "couper un angle en deux ;", "trouver un angle dans un triangle."],
  avant: ["Une demi-droite part d'un point et ne s'arrête pas."],
};
export const etapes = [
  ...partie("1. Une ouverture", [
    { titre: "Ouvre !", ...E("Tire sur le point orange pour ouvrir l'angle. On mesure l'ouverture en **degrés** (°).", angle({ a: 40 }), but("Ouvre l'angle à **120°**.", (s) => s.a === 120, { a: 120 }, "Plus de 90°, moins de 180° : c'est un angle **obtus**.")) },
    cours("Les noms", "Angle **droit** : exactement 90°, comme le coin d'une feuille.\n\nAngle **aigu** : plus petit que 90°.\n\nAngle **obtus** : entre 90° et 180°.\n\nAngle **plat** : 180°, une ligne droite.\n\nAngle **nul** : 0°, complètement fermé."),
    { titre: "Trier sans mesurer", ...E("", null, tri("Range ces angles.", ["Aigu", "Droit", "Obtus"], [["35°", 0], ["90°", 1], ["91°", 2], ["179°", 2], ["89°", 0]], "On compare à 90°.")) },
    { titre: "La longueur ne compte pas", ...E("Deux angles ont la même ouverture, mais les côtés du second sont dessinés deux fois plus longs.", null, choix("Lequel est le plus grand ?", ["Ils sont égaux", "Le second", "Le premier"], 0, "Un angle est une **ouverture**. Ses côtés sont des demi-droites : on peut les prolonger autant qu'on veut.")) },
  ]),
  ...partie("2. Nommer et mesurer", [
    cours("Écrire un angle", "Un angle a un **sommet** et deux **côtés**. On l'écrit avec trois lettres et un chapeau :\n\n$$\\widehat{ABC}$$\n\nLa lettre **du milieu** est toujours le **sommet**. Ici, le sommet est B, et les côtés sont [BA) et [BC)."),
    { titre: "Le sommet", ...E("", null, choix("Quel est le sommet de l'angle $\\widehat{MPK}$ ?", ["P", "M", "K"], 0, "La lettre du milieu.")) },
    exemple("Utiliser le rapporteur", "Mesurer un angle en trois gestes.", [["Le **centre** du rapporteur sur le **sommet**", "Le petit trou ou la petite croix au milieu."], ["Le **zéro** sur un côté de l'angle", "On tourne le rapporteur, pas la feuille."], ["On lit sur l'**autre** côté, en partant du zéro", "Il y a deux échelles : on suit celle qui commence à 0 sur notre côté."], ["On vérifie : aigu ou obtus ?", "Un angle aigu ne peut pas mesurer 130°."]]),
    { titre: "Le piège des deux échelles", ...E("Tim mesure un angle clairement **aigu**. Il lit 140° sur le rapporteur.", null, nombre("Combien mesure sans doute cet angle ?", 40, "Il a lu la mauvaise échelle. Les deux nombres font toujours 180 à eux deux : $180 - 140 = 40$.", { u: "°" })) },
  ]),
  ...partie("3. Couper en deux", [
    { titre: "La bissectrice", ...E("La ligne verte coupe l'angle en deux angles **égaux**. Ouvre et observe.", angle({ a: 40, pas: 10, bis: true, lecture: (s) => `Angle : **${s.a}°**. Chaque moitié : **${fr(s.a / 2)}°**` }), but("Ouvre pour que chaque moitié mesure **35°**.", (s) => s.a === 70, { a: 70 }, "$2 \\times 35 = 70$. Cette demi-droite s'appelle la **bissectrice** de l'angle.")) },
  ]),
  ...partie("4. Les angles d'un triangle", [
    { titre: "Une somme magique", ...E("Déplace les sommets du triangle, et regarde la somme des trois angles.", som, choix("Que remarques-tu ?", ["La somme fait toujours 180°", "La somme change", "Les trois angles sont égaux"], 0, "Dans **tous** les triangles, les trois angles font 180° à eux trois. Si tu déchires les trois coins d'un triangle en papier et que tu les recolles, ils forment une ligne droite.")) },
    { titre: "L'angle manquant", ...E("Dans un triangle, deux angles mesurent 50° et 70°.", null, nombre("Combien mesure le troisième ?", 60, "$50 + 70 = 120$, puis $180 - 120 = 60$.", { u: "°" })) },
  ]),
];
export const defi = [E("**Défi.** Il est exactement 4 heures. Un tour complet fait 360°.", null, nombre("Quel angle forment les deux aiguilles ?", 120, "Le cadran a 12 heures : une heure vaut $360 \\div 12 = 30°$. Et $4 \\times 30 = 120$.", { u: "°", i: "Combien de degrés entre deux heures ?" }))];
export const fiche = {
  idee: "Un angle mesure une ouverture, en degrés. La longueur des côtés ne compte pas.",
  cours: [["Types", "Aigu : moins de 90°. Droit : 90°. Obtus : entre 90° et 180°. Plat : 180°."], ["Notation", "$\\widehat{ABC}$ : le sommet est au milieu."], ["Bissectrice", "Demi-droite qui coupe l'angle en deux angles égaux."], ["Triangle", "La somme des trois angles vaut 180°."]],
  methodes: [["Mesurer un angle", ["Centre sur le sommet.", "Zéro sur un côté.", "Lis sur l'autre côté, en partant du 0.", "Vérifie : aigu ou obtus ?"], ""], ["Trouver un angle d'un triangle", ["Additionne les deux angles connus.", "Enlève à 180."], "$180 - (50 + 70) = 60$"]],
  pieges: [["Lire la mauvaise échelle du rapporteur.", "Compare à l'angle droit."], ["Croire qu'un angle aux grands côtés est plus grand.", "Seule l'ouverture compte."]],
  test: [["Angle de 90° ?", "Droit"], ["Sommet de $\\widehat{XYZ}$ ?", "Y"], ["Angles 90° et 35° : le troisième ?", "55°"]],
};
export const cartes = [
  formule("Aigu, droit, obtus, plat", "Aigu : moins de 90°\nDroit : 90°\nObtus : entre 90° et 180°\nPlat : 180°"),
  formule("Dans $\\widehat{ABC}$, quel est le sommet ?", "B, la lettre du milieu"),
  formule("Somme des angles d'un triangle", "180°"),
  formule("Qu'est-ce que la bissectrice d'un angle ?", "La demi-droite qui le coupe en deux angles égaux"),
  methode("Mesurer un angle au rapporteur", ["Centre sur le sommet", "Zéro sur un côté", "Je lis sur l'autre côté en partant du zéro", "Je vérifie : aigu ou obtus"]),
];
export const retenir = ["Un angle est une ouverture.", "Le sommet est la lettre du milieu.", "Les trois angles d'un triangle font 180°."];
export const labo = angle({ a: 40 });
