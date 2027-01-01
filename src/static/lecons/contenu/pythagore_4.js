import { E, choix, nombre, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { B, G, O, DOUX, TRAIT } from "./outils.js";


const car = ["pythagore", { init: { b: 4, c: 2 } }];
const ech = ["libre", { w: 360, h: 220, init: { p: 1, h: 2 }, curseurs: { p: { nom: "Pied du mur", min: 1, max: 6, fmt: (v) => v + " m" }, h: { nom: "Hauteur", min: 1, max: 8, fmt: (v) => v + " m" } }, dessine: (sc, s, x) => { const e = 23, X = 110, Y = 205; sc.rect(X - 14, 8, 14, 197, TRAIT); sc.seg(20, Y, 340, Y, DOUX, { "stroke-width": 2 }); sc.seg(X + s.p * e, Y, X, Y - s.h * e, O, { "stroke-width": 6, "stroke-linecap": "round" }); sc.rect(X, Y - 10, 10, 10, "none", { stroke: G, "stroke-width": 2 }); sc.txt(X + s.p * e / 2, Y + 13, s.p + " m", B, { "font-weight": 700, "font-size": 12 }); sc.txt(X - 36, Y - s.h * e / 2, s.h + " m", B, { "font-weight": 700 }); const q = s.p * s.p + s.h * s.h, r = Math.sqrt(q); x.lire(`$${s.p}^2 + ${s.h}^2 = ${q}$, échelle : $\\sqrt{${q}} ${Number.isInteger(r) ? "=" : "\\approx"} ${fr(Math.round(r * 100) / 100)}$ m`); } }];

export const intro = {
  pourquoi: "Une échelle est posée contre un mur. Tu connais la hauteur à atteindre et la distance au mur : quelle longueur d'échelle faut-il ? Un théorème vieux de plus de 2 500 ans répond, sans rien mesurer de plus.",
  savoir: ["comprendre l'égalité de Pythagore ;", "calculer l'hypoténuse ;", "calculer un autre côté ;", "utiliser une racine carrée."],
  avant: ["Les carrés de 1 à 12.", "Triangle rectangle : un angle droit."],
};
export const etapes = [
  ...partie("1. Les trois carrés", [
    { titre: "Le côté spécial", ...E("Dans un triangle rectangle, le côté **en face** de l'angle droit s'appelle l'**hypoténuse**. C'est toujours le plus long.", null, choix("ABC est rectangle en A. Quelle est son hypoténuse ?", ["[BC]", "[AB]", "[AC]"], 0, "L'angle droit est en A. Le côté en face ne contient pas la lettre A.")) },
    { titre: "Des carrés sur les côtés", ...E("On dessine un carré sur chaque côté. Le nombre écrit est son aire. Change les deux petits côtés.", car, but("Règle les côtés de l'angle droit à **4** et **3**.", (s) => s.b === 4 && s.c === 3, { b: 4, c: 3 }, "$16 + 9 = 25$. L'aire du grand carré orange est **toujours** la somme des deux autres.")) },
    cours("Le théorème de Pythagore", "Si un triangle est **rectangle**, alors le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés.\n\nPour ABC rectangle en A :\n\n$$BC^2 = AB^2 + AC^2$$\n\nL'hypoténuse est **seule** de son côté du signe égal."),
    { titre: "La bonne égalité", ...E("", null, choix("RST est rectangle en S. Quelle égalité est vraie ?", ["$RT^2 = RS^2 + ST^2$", "$RS^2 = RT^2 + ST^2$", "$ST^2 = RS^2 + RT^2$"], 0, "L'hypoténuse est [RT] : elle ne contient pas S.")) },
  ]),
  ...partie("2. Chercher l'hypoténuse", [
    cours("La racine carrée", "Si $BC^2 = 25$, quel est BC ? C'est le nombre positif dont le carré vaut 25 : c'est 5.\n\nOn l'appelle la **racine carrée** de 25 : $\\sqrt{25} = 5$.\n\nSouvent, elle ne tombe pas juste : $\\sqrt{20} \\approx 4,47$. On garde $\\sqrt{20}$ pour la valeur exacte, et on utilise la touche $\\sqrt{\\phantom{x}}$ pour une valeur approchée."),
    { titre: "L'échelle", ...E("Règle la hauteur et la distance au mur.", ech, but("Trouve une position où l'échelle mesure exactement **5 m**.", (s) => s.p * s.p + s.h * s.h === 25, { p: 3, h: 4 }, "$3^2 + 4^2 = 9 + 16 = 25$, et $\\sqrt{25} = 5$.")) },
    exemple("Rédiger", "ABC est rectangle en A, AB = 6 cm et AC = 8 cm. Calculer BC.", [["ABC est rectangle en A, donc d'après le théorème de Pythagore :", "On dit pourquoi on a le droit."], ["$BC^2 = AB^2 + AC^2$", "Avec les lettres d'abord."], ["$BC^2 = 6^2 + 8^2 = 36 + 64 = 100$", "On remplace."], ["$BC = \\sqrt{100} = 10$ cm", "BC est une longueur, donc positive."]]),
    { titre: "À toi", ...E("Un écran mesure 9 dm de large et 12 dm de haut.", null, nombre("Combien mesure sa diagonale ?", 15, "$81 + 144 = 225$, et $\\sqrt{225} = 15$.", { u: "dm" })) },
  ]),
  ...partie("3. Chercher un autre côté", [
    { titre: "Attention, on soustrait", ...E("DEF est rectangle en D, avec EF = 13 et DE = 5. On cherche DF.", null, pas("Avance.", [["L'égalité", [["$EF^2 = DE^2 + DF^2$", true], ["$DF^2 = DE^2 + EF^2$", false, "L'hypoténuse est [EF] : elle est seule."]], "Écris-la."], ["Remplacer", [["$169 = 25 + DF^2$", true], ["$DF^2 = 169 + 25$", false, "169 est le **tout** : on va soustraire."]], "$13^2 = 169$."], ["$DF^2$", [["$169 - 25 = 144$", true], ["$194$", false, "On enlève 25 des deux côtés."]], "Isole."], ["DF", [["$\\sqrt{144} = 12$", true], ["$72$", false, "On ne divise pas par 2 : racine carrée."]], "Termine."]], "DF = 12", "Plus petit que 13, l'hypoténuse : c'est cohérent.")) },
    { titre: "Ajouter ou soustraire ?", ...E("", null, tri("Que faut-il faire avec les carrés ?", ["Additionner", "Soustraire"], [["On connaît les deux petits côtés", 0], ["On connaît l'hypoténuse et un côté", 1], ["On cherche l'hypoténuse", 0], ["On cherche la hauteur d'un cerf-volant au bout de 50 m de fil", 1]], "Le fil du cerf-volant est l'hypoténuse : c'est le plus long.")) },
  ]),
];
export const defi = [E("**Défi.** Un bateau va 24 km vers l'est, puis 7 km vers le nord.", null, nombre("À quelle distance est-il de son point de départ ?", 25, "$24^2 + 7^2 = 576 + 49 = 625 = 25^2$.", { u: "km" }))];
export const fiche = {
  idee: "Dans un triangle rectangle : hypoténuse² = somme des carrés des deux autres côtés.",
  cours: [["Hypoténuse", "Le côté en face de l'angle droit, le plus long."], ["Théorème", "ABC rectangle en A : $BC^2 = AB^2 + AC^2$"], ["Racine carrée", "$\\sqrt{25} = 5$ car $5^2 = 25$"]],
  methodes: [["Calculer l'hypoténuse", ["Dis que le triangle est rectangle.", "Écris l'égalité avec les lettres.", "Remplace, additionne.", "Prends la racine carrée."], "$\\sqrt{36 + 64} = 10$"], ["Calculer un autre côté", ["Même début.", "**Soustrais** le carré connu.", "Racine carrée."], "$\\sqrt{169 - 25} = 12$"]],
  pieges: [["Utiliser Pythagore dans un triangle quelconque.", "Il faut un angle droit."], ["Additionner alors qu'on connaît l'hypoténuse.", "On soustrait."], ["Oublier la racine carrée.", "$BC^2 = 100$ ne veut pas dire BC = 100."]],
  test: [["Côtés 5 et 12 : hypoténuse ?", "13"], ["Hypoténuse 10, côté 6 : l'autre ?", "8"], ["$\\sqrt{49}$ ?", "7"]],
};
export const cartes = [
  formule("Théorème de Pythagore, ABC rectangle en A", "$BC^2 = AB^2 + AC^2$"),
  formule("Qu'est-ce que l'hypoténuse ?", "Le côté en face de l'angle droit, le plus long"),
  formule("Que veut dire $\\sqrt{25}$ ?", "Le nombre positif dont le carré est 25 : c'est 5"),
  methode("Calculer un petit côté avec Pythagore", ["J'écris hypoténuse² = somme des deux carrés", "Je soustrais le carré connu", "Je prends la racine carrée"]),
];
export const retenir = ["Seulement dans un triangle rectangle.", "Hypoténuse cherchée : on ajoute. Autre côté : on soustrait.", "On finit par une racine carrée."];
export const labo = car;
