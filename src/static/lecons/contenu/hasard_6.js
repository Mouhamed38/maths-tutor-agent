import { r, E, choix, nombre, but, tri, partie, cours, formule } from "../dsl.js";
import { B, G, R, DOUX, ENCRE, plus } from "./outils.js";


const sac = (r, b, v = 0) => [...Array(r).fill(["R", R]), ...Array(b).fill(["B", B]), ...Array(v).fill(["V", G])];
const urne = ["libre", { w: 360, h: 120, init: { r: 1, b: 3 }, curseurs: { r: { nom: "Boules rouges", min: 0, max: 6 }, b: { nom: "Boules bleues", min: 1, max: 6 } }, dessine: (sc, s, x) => { const n = s.r + s.b; for (let i = 0; i < n; i++) sc.rond(180 + 29 * (i - (n - 1) / 2), 32, 12, i < s.r ? R : B); const p = s.r / n; sc.seg(30, 82, 330, 82, DOUX, { "stroke-width": 3 }); [[0, "0 : impossible"], [.5, "une chance sur deux"], [1, "1 : certain"]].forEach(([v, t]) => { sc.seg(30 + 300 * v, 76, 30 + 300 * v, 88, ENCRE); sc.txt(30 + 300 * v, 106, t, DOUX, { "font-size": 11, "text-anchor": v === 0 ? "start" : v === 1 ? "end" : "middle" }); }); sc.rond(30 + 300 * p, 82, 8, R); x.lire(`Rouge : **${s.r}** chance${s.r > 1 ? "s" : ""} sur **${n}**`); } }];

export const intro = {
  pourquoi: "« J'ai encore fait un 2, le dé est contre moi ! » Le hasard nous surprend, mais on peut quand même le mesurer. Combien de chances de tirer une boule rouge ? De faire un 6 ? On va mettre un nombre sur la chance.",
  savoir: ["dire si un événement est impossible, possible ou certain ;", "calculer une probabilité simple ;", "comparer des chances."],
  avant: ["Une fraction : des parts sur un total."],
};
export const etapes = [
  ...partie("1. Parler du hasard", [
    { titre: "Certain ou impossible ?", ...E("On lance un dé normal, à 6 faces.", null, tri("Range ces phrases.", ["Impossible", "Possible", "Certain"], [["Obtenir 7", 0], ["Obtenir 3", 1], ["Obtenir un nombre plus petit que 10", 2], ["Obtenir un nombre pair", 1]], "Impossible : ça n'arrive jamais. Certain : ça arrive toujours.")) },
    cours("Les mots", "Une **expérience aléatoire** : on connaît tous les résultats possibles, mais pas celui qui va sortir.\n\nUne **issue** : un résultat possible. Pour un dé, il y a 6 issues : 1, 2, 3, 4, 5, 6.\n\nUn **événement** : quelque chose qui peut arriver, comme « obtenir un nombre pair »."),
  ]),
  ...partie("2. Mesurer la chance", [
    { titre: "Le sac de boules", ...E("On tire une boule sans regarder. Change le contenu du sac.", urne, but("Fais en sorte que rouge ait **une chance sur deux**.", (s) => s.r === s.b, { r: 3, b: 3 }, "Autant de rouges que de bleues. Sur 6 boules, 3 rouges : 3 chances sur 6, c'est une chance sur deux.")) },
    cours("La probabilité", r`Si toutes les issues ont **la même chance** :` + "\n\n" + r`$$\text{probabilité} = \dfrac{\text{nombre d'issues favorables}}{\text{nombre total d'issues}}$$` + "\n\n« Favorables » : celles qui nous intéressent.\n\nUne probabilité est toujours entre **0** (impossible) et **1** (certain)."),
    { titre: "Le dé", ...E("Touche les issues qui font gagner.", ["issues", { issues: [1, 2, 3, 4, 5, 6], lecture: (s) => `**${s.sel.length}** issue${s.sel.length > 1 ? "s" : ""} choisie${s.sel.length > 1 ? "s" : ""}` }], but("Choisis les issues de l'événement « obtenir **au moins 5** ».", (s) => [...s.sel].sort().join() === "4,5", { sel: [4, 5] }, r`« Au moins 5 » veut dire 5 ou plus : 5 et 6. Probabilité : $\dfrac{2}{6} = \dfrac{1}{3}$.`)) },
    { titre: "À toi", ...E("Un sac contient 4 boules rouges, 5 bleues et 1 verte.", ["issues", { issues: sac(4, 5, 1), cols: 5, lecture: (s) => `**${s.sel.length}** issue${s.sel.length > 1 ? "s" : ""} choisie${s.sel.length > 1 ? "s" : ""}` }], choix("Quelle est la probabilité de tirer une rouge ?", [r`$\dfrac{4}{10}$`, r`$\dfrac{4}{6}$`, r`$\dfrac{1}{3}$`, r`$\dfrac{1}{4}$`], 0, "4 rouges sur 10 boules **en tout**.", { 1: "Le total compte toutes les boules, les rouges aussi.", 2: "Il y a 3 couleurs, mais pas autant de boules de chaque." })) },
    { titre: "Comparer", ...E("Sac A : 2 rouges sur 5 boules. Sac B : 3 rouges sur 10 boules.", null, choix("Quel sac choisir pour avoir une rouge ?", ["Le sac A", "Le sac B", "C'est pareil"], 0, r`$\dfrac{2}{5} = \dfrac{4}{10}$, et $\dfrac{4}{10} > \dfrac{3}{10}$. Il y a plus de rouges dans B, mais aussi beaucoup plus de boules.`)) },
  ]),
  ...partie("3. Le hasard n'a pas de mémoire", [
    { titre: "Recommencer beaucoup", ...E("On lance une pièce. La ligne verte montre une chance sur deux. Lance beaucoup de fois.", ["tirages", { p: .5, nom: "Pile" }], but("Fais au moins **200** lancers.", (s) => s.n >= 200, { n: 200, succes: 101, hist: [[1, 1], [10, .6], [50, .54], [200, .505]] }, "Au début, ça bouge beaucoup. Avec beaucoup de lancers, on se rapproche de la moitié.")) },
    { titre: "Après trois piles", ...E("Tu viens de faire pile 3 fois de suite.", null, choix("Et au prochain lancer ?", ["Toujours une chance sur deux pour pile", "Face a plus de chances", "Pile a plus de chances"], 0, "La pièce ne se souvient pas de ce qui s'est passé avant.")) },
  ]),
];
export const defi = [E("**Défi.** Un sac contient 3 boules rouges et 5 bleues.", null, nombre("Combien de boules rouges faut-il **ajouter** pour avoir une chance sur deux de tirer une rouge ?", 2, "Il faut autant de rouges que de bleues : 5 rouges et 5 bleues."))];
export const fiche = {
  idee: "Une probabilité mesure une chance avec un nombre entre 0 et 1.",
  cours: [["Vocabulaire", "Expérience aléatoire, issue, événement."], ["Calcul", r`$\dfrac{\text{issues favorables}}{\text{total des issues}}$ quand toutes ont la même chance`], ["Repères", "0 : impossible. 1 : certain. $\\dfrac{1}{2}$ : une chance sur deux."]],
  methodes: [["Calculer une probabilité", ["Compte toutes les issues.", "Compte celles qui conviennent.", "Écris la fraction et simplifie."], r`4 rouges sur 10 : $\dfrac{4}{10} = \dfrac{2}{5}$`]],
  pieges: [["Oublier les boules rouges dans le total.", "Le total compte **tout**."], ["Croire que le hasard se rattrape.", "Il n'a pas de mémoire."]],
  test: [["Probabilité d'un 6 au dé ?", r`$\dfrac{1}{6}$`], ["Probabilité d'un événement certain ?", "1"], ["Obtenir un nombre pair au dé ?", r`$\dfrac{3}{6} = \dfrac{1}{2}$`]],
};
export const cartes = [
  formule("Calculer une probabilité (toutes les issues ont la même chance)", r`$\dfrac{\text{nombre d'issues favorables}}{\text{nombre total d'issues}}$`),
  formule("Probabilité 0 et probabilité 1", "0 : impossible\n1 : certain"),
  formule("Qu'est-ce qu'une issue ?", "Un résultat possible de l'expérience"),
  formule("« Au moins 5 » avec un dé : quelles issues ?", "5 et 6"),
  formule("Après trois piles de suite, quelles chances pour pile ?", "Toujours une chance sur deux"),
];
export const retenir = ["Favorables sur total.", "Entre 0 et 1.", "Le hasard n'a pas de mémoire."];
export const labo = urne;
