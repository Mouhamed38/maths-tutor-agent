import { r, E, choix, nombre, but, paires, pas, partie, cours, formule } from "../dsl.js";
import { B, O, R, DOUX, hasard } from "./outils.js";


const lec = (s) => `**${s.sel.length}** issue${s.sel.length > 1 ? "s" : ""} choisie${s.sel.length > 1 ? "s" : ""}`;
const sac = ["libre", { w: 360, h: 130, init: { r: 1, b: 5 }, curseurs: { r: { nom: "Boules rouges", min: 0, max: 10 }, b: { nom: "Boules bleues", min: 0, max: 10 } }, dessine: (sc, s, x) => { const n = s.r + s.b; for (let i = 0; i < n; i++) sc.rond(30 + 33 * (i % 10), 24 + 32 * Math.floor(i / 10), 13, i < s.r ? R : B); sc.seg(20, 105, 340, 105, DOUX, { "stroke-width": 2 }); for (let i = 0; i <= 10; i++) sc.seg(20 + 32 * i, 100, 20 + 32 * i, 110, DOUX); sc.txt(20, 126, "0", DOUX); sc.txt(180, 126, "0,5", DOUX); sc.txt(340, 126, "1", DOUX); if (n) sc.rond(20 + 320 * s.r / n, 105, 8, O); x.lire(n ? `Rouge : ${s.r} sur ${n}, soit $\\dfrac{${s.r}}{${n}}$` : "Le sac est vide"); } }];

export const intro = {
  pourquoi: "Un jeu te propose : « si tu tires une rouge, tu gagnes ». Faut-il jouer ? Pour décider, on mesure la chance avec un nombre entre 0 et 1.",
  savoir: ["calculer une probabilité ;", "utiliser l'événement contraire ;", "relier fréquence et probabilité."],
  avant: ["Simplifier une fraction.", "Issue : un résultat possible."],
};
export const etapes = [
  ...partie("1. Calculer une chance", [
    { titre: "Le sac", ...E("On tire une boule au hasard, sans regarder. Le point orange montre la probabilité de tirer une rouge.", sac, but("Fabrique un sac d'**au moins 8 boules** où rouge a exactement **une chance sur quatre**.", (s) => s.r + s.b >= 8 && 4 * s.r === s.r + s.b, { r: 2, b: 6 }, "2 rouges sur 8, ou 3 sur 12 : c'est la même probabilité, 0,25.")) },
    cours("La formule", "Quand toutes les issues ont **la même chance**, la probabilité vaut :\n\n" + r`$$\dfrac{\text{nombre d'issues qui conviennent}}{\text{nombre total d'issues}}$$` + "\n\n0 : impossible. 1 : certain.\n\nOn écrit $P(A)$, qui se lit « P de A » : la probabilité de l'événement A."),
    { titre: "Les cartes", ...E("Dix cartes numérotées de 1 à 10. On en tire une.", ["issues", { issues: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], cols: 5, lecture: lec }], but("Choisis les issues de « obtenir un **multiple de 3** ».", (s) => [...s.sel].sort().join() === "2,5,8", { sel: [2, 5, 8] }, r`3, 6 et 9. La probabilité est $\dfrac{3}{10}$.`)) },
    { titre: "Est-ce équitable ?", ...E("Une roue a trois secteurs : rouge, bleu, vert. Le rouge occupe la **moitié** de la roue.", null, choix("Quelle est la probabilité de tomber sur rouge ?", [r`$\dfrac{1}{2}$`, r`$\dfrac{1}{3}$`], 0, "Trois couleurs, mais pas la même chance ! On regarde la taille des secteurs.", { 1: "Les trois issues n'ont pas la même chance." })) },
  ]),
  ...partie("2. L'événement contraire", [
    cours("Tout sauf ça", "L'événement **contraire** de A se réalise quand A ne se réalise pas. On le note $\\overline{A}$ (on lit « A barre »).\n\nA : « obtenir un 6 ». $\\overline{A}$ : « ne pas obtenir 6 ».\n\nL'un des deux se réalise forcément, donc :\n\n$$P(\\overline{A}) = 1 - P(A)$$"),
    { titre: "À toi", ...E("La probabilité qu'il pleuve demain est 0,35.", null, nombre("Quelle est la probabilité qu'il ne pleuve pas ?", .65, "$1 - 0,35 = 0,65$.")) },
    { titre: "Trouver le contraire", ...E("On lance un dé à 6 faces.", null, paires("Associe chaque événement à son contraire.", [["Obtenir un nombre pair", "Obtenir un nombre impair"], ["Obtenir au moins 5", "Obtenir 4 ou moins"], ["Obtenir plus de 2", "Obtenir 1 ou 2"]], "À eux deux, un événement et son contraire couvrent toutes les issues, sans se chevaucher.")) },
  ]),
  ...partie("3. La théorie et la réalité", [
    { titre: "Répéter", ...E("Un sac a une rouge sur quatre. On tire, on regarde, on remet. La ligne verte est la probabilité, la courbe orange la fréquence observée.", ["tirages", { p: .25, nom: "Rouges" }], but("Fais au moins **400** tirages.", (s) => s.n >= 400, { n: 400, succes: 102, hist: [[1, 0], [10, .4], [50, .3], [200, .24], [400, .255]] }, "Au début, ça bouge beaucoup. Avec beaucoup de tirages, la fréquence se **rapproche** de la probabilité.")) },
    { titre: "Le piège du joueur", ...E("Une pièce est tombée 5 fois de suite sur pile.", null, choix("Au 6e lancer, face a-t-elle plus de chances ?", ["Non, toujours 1 chance sur 2", "Oui, c'est son tour", "Non, pile est en série"], 0, "La pièce n'a pas de mémoire. Chaque lancer repart de zéro.")) },
  ]),
];
export const defi = [E("**Défi.** Un sac contient des boules rouges et 12 boules bleues. La probabilité de tirer une rouge est 0,25.", null, nombre("Combien y a-t-il de boules rouges ?", 4, "Les 12 bleues représentent 0,75, donc 3 quarts du sac. Un quart : 4 boules, les rouges.", { i: "Quelle part du sac est bleue ?" }))];
export const fiche = {
  idee: "Une probabilité mesure la chance par un nombre entre 0 et 1.",
  cours: [["Formule", r`$\dfrac{\text{issues qui conviennent}}{\text{toutes les issues}}$, si elles ont la même chance.`], ["Contraire", "$P(\\overline{A}) = 1 - P(A)$"], ["Fréquence", "Avec beaucoup d'essais, elle se rapproche de la probabilité."]],
  methodes: [["Calculer une probabilité", ["Liste toutes les issues.", "Vérifie qu'elles ont la même chance.", "Compte celles qui conviennent."], r`Multiple de 3 entre 1 et 10 : $\dfrac{3}{10}$`]],
  pieges: [["Trois couleurs, donc une chance sur trois.", "Seulement si elles ont la même chance."], ["« C'est son tour ».", "Le hasard n'a pas de mémoire."], ["Une probabilité plus grande que 1.", "Impossible."]],
  test: [["Dé : obtenir un nombre premier ?", "3 sur 6 : 2, 3, 5"], ["$P(A) = 0,8$ : le contraire ?", "0,2"], ["Événement certain ?", "1"]],
};
export const cartes = [
  formule("Probabilité quand toutes les issues ont la même chance", r`$\dfrac{\text{nombre d'issues qui conviennent}}{\text{nombre total d'issues}}$`),
  formule("Probabilité de l'événement contraire", "$P(\\overline{A}) = 1 - P(A)$"),
  formule("Entre quels nombres est une probabilité ?", "Entre 0 (impossible) et 1 (certain)"),
  formule("Que fait la fréquence quand on répète beaucoup ?", "Elle se rapproche de la probabilité"),
];
export const retenir = ["Ce qui convient sur le total.", "Contraire : 1 moins la probabilité.", "Le hasard n'a pas de mémoire."];
export const labo = sac;
