import { r, E, choix, nombre, but, paires, partie, cours, formule } from "../dsl.js";
import { fr } from "../base.js";
import { B, G, O, TRAIT, FOND, hasard } from "./outils.js";


const roue = (p = {}) => ["libre", { w: 360, h: 190, init: { r: 2, n: 8 }, curseurs: { n: { nom: "Secteurs en tout", min: 2, max: 12 }, r: { nom: "Secteurs gagnants", min: 0, max: 12 } }, dessine: (sc, s, x) => { const g = Math.min(s.r, s.n); for (let i = 0; i < s.n; i++) { const a = -Math.PI / 2 + 2 * Math.PI * i / s.n, b = a + 2 * Math.PI / s.n, q = (t) => `${180 + 84 * Math.cos(t)} ${94 + 84 * Math.sin(t)}`; sc.chemin(`M180 94L${q(a)}A84 84 0 ${s.n === 1 ? 1 : 0} 1 ${q(b)}Z`, FOND, { fill: i < g ? G : TRAIT, "stroke-width": 2 }); } sc.poly([[180, 20], [172, 2], [188, 2]], O); x.lire(`Gagner : **${g}** chance${g > 1 ? "s" : ""} sur **${s.n}**, $p = \\dfrac{${g}}{${s.n}} ${Number.isInteger(100 * g / s.n) ? "=" : "\\approx"} ${fr(Math.round(100 * g / s.n) / 100)}$`); }, ...p }];

export const intro = {
  pourquoi: "À la fête foraine, deux roues. Sur l'une, 3 secteurs gagnants sur 8. Sur l'autre, 2 sur 5. Laquelle choisir ? Les probabilités permettent de répondre sans jouer.",
  savoir: ["utiliser le vocabulaire du hasard ;", "calculer une probabilité ;", "utiliser l'événement contraire."],
  avant: ["Comparer des fractions.", "Une chance sur deux : moitié-moitié."],
};
export const etapes = [
  ...partie("1. Les mots du hasard", [
    { titre: "La roue", ...E("On fait tourner la roue. Vert : gagné. Change les réglages.", roue(), but("Fabrique une roue à 10 secteurs avec **4 gagnants**.", (s) => s.n === 10 && s.r === 4, { n: 10, r: 4 }, r`$\dfrac{4}{10} = 0,4$ : 40 % de chances.`)) },
    cours("Vocabulaire", "**Expérience aléatoire** : on connaît les résultats possibles, pas celui qui sortira.\n\n**Issue** : un résultat possible.\n\n**Événement** : une ou plusieurs issues réunies. « Obtenir un nombre pair » avec un dé contient trois issues : 2, 4 et 6.\n\nÉvénement **impossible** : probabilité 0. Événement **certain** : probabilité 1."),
    { titre: "Trouver les issues", ...E("On lance un dé à 6 faces.", ["issues", { issues: [1, 2, 3, 4, 5, 6], lecture: (s) => `**${s.sel.length}** issue(s) choisie(s)` }], but("Choisis les issues de « obtenir un **diviseur de 6** ».", (s) => [...s.sel].sort().join() === "0,1,2,5", { sel: [0, 1, 2, 5] }, r`1, 2, 3 et 6 divisent 6. Probabilité : $\dfrac{4}{6} = \dfrac{2}{3}$.`)) },
  ]),
  ...partie("2. Calculer", [
    cours("Quand tout a la même chance", "Si toutes les issues ont la même probabilité, on dit qu'il y a **équiprobabilité**. Alors :\n\n$$p = \\dfrac{\\text{nombre d'issues favorables}}{\\text{nombre total d'issues}}$$\n\nDes mots comme « dé équilibré », « au hasard », « boules indiscernables au toucher » annoncent l'équiprobabilité."),
    { titre: "À toi", ...E("Une urne contient 5 boules rouges, 3 vertes et 2 jaunes. On en tire une au hasard.", null, paires("Associe.", [["Rouge", r`$\dfrac{5}{10}$`], ["Verte", r`$\dfrac{3}{10}$`], ["Rouge ou jaune", r`$\dfrac{7}{10}$`], ["Bleue", "$0$"]], "10 boules en tout. Il n'y a pas de boule bleue.")) },
    { titre: "Les deux roues", ...E("Roue A : 3 gagnants sur 8. Roue B : 2 gagnants sur 5.", roue(), choix("Laquelle choisir ?", ["La roue B", "La roue A", "Aucune différence"], 0, r`$\dfrac{3}{8} = 0,375$ et $\dfrac{2}{5} = 0,4$.`)) },
    { titre: "Pas la même chance ?", ...E("« Soit il pleut demain, soit il ne pleut pas. Donc une chance sur deux. »", null, choix("Ce raisonnement est-il correct ?", ["Non, les deux issues n'ont pas la même chance", "Oui, il y a deux possibilités"], 0, "Deux issues ne veut pas dire équiprobabilité. En plein désert, la pluie est bien plus rare !")) },
  ]),
  ...partie("3. Le contraire", [
    { titre: "Ne pas gagner", ...E("La probabilité de gagner est 0,3.", null, nombre("Quelle est la probabilité de **perdre** ?", .7, "Gagner ou perdre : c'est certain. Les deux probabilités font 1 ensemble : $1 - 0,3 = 0,7$.")) },
    cours("Événement contraire", "Le **contraire** d'un événement, c'est quand il n'arrive pas.\n\n$$p(\\text{contraire}) = 1 - p$$\n\nLa somme des probabilités de **toutes** les issues vaut toujours 1."),
    { titre: "Trouve le contraire", ...E("Avec un dé.", null, paires("Associe chaque événement à son contraire.", [["Obtenir un nombre pair", "obtenir un nombre impair"], ["Obtenir au moins 3", "obtenir 1 ou 2"], ["Obtenir 6", "obtenir 1, 2, 3, 4 ou 5"]], "« Au moins 3 » : 3, 4, 5, 6. Le contraire : ce qui reste.")) },
  ]),
];
export const defi = [E("**Défi.** Dans un sac, il y a des boules rouges et 6 boules bleues. La probabilité de tirer une bleue est 0,25.", null, nombre("Combien y a-t-il de boules rouges ?", 18, "6 boules représentent un quart : il y en a 24 en tout, donc 18 rouges.", { i: "0,25, c'est un quart." }))];
export const fiche = {
  idee: "Une probabilité est une fraction : ce qui fait gagner, sur tout ce qui est possible.",
  cours: [["Équiprobabilité", r`$p = \dfrac{\text{favorables}}{\text{total}}$`], ["Bornes", "$0 \\leq p \\leq 1$"], ["Contraire", "$1 - p$"], ["Somme", "Toutes les issues ensemble : 1."]],
  methodes: [["Calculer une probabilité", ["Vérifie que toutes les issues ont la même chance.", "Compte le total.", "Compte les issues favorables."], r`5 rouges sur 10 : $\dfrac{5}{10} = \dfrac{1}{2}$`]],
  pieges: [["Deux issues, donc une chance sur deux.", "Seulement si elles ont la même chance."], ["Oublier des boules dans le total.", "Toutes les couleurs comptent."]],
  test: [["Probabilité de tirer un as dans un jeu de 32 cartes ?", r`$\dfrac{4}{32} = \dfrac{1}{8}$`], ["$p = 0,15$. Contraire ?", "0,85"], ["Une probabilité peut-elle valoir 1,2 ?", "Non"]],
};
export const cartes = [
  formule("Probabilité en situation d'équiprobabilité", r`$\dfrac{\text{nombre d'issues favorables}}{\text{nombre total d'issues}}$`),
  formule("Probabilité de l'événement contraire", "$1 - p$"),
  formule("Que veut dire « équiprobabilité » ?", "Toutes les issues ont la même chance"),
  formule("Entre quels nombres est une probabilité ?", "Entre 0 (impossible) et 1 (certain)"),
];
export const retenir = ["Favorables sur total, si tout a la même chance.", "Le contraire : 1 moins p.", "Toujours entre 0 et 1."];
export const labo = roue();
