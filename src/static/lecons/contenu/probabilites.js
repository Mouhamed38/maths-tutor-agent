import { r, E, choix, nombre, but, tri, memes, partie, cours, formule } from "../dsl.js";
import { cases } from "./outils.js";
const R = "#ff6b70", V = "#35d399", B = "#4ea1ff";
const urne = [["R", R], ["R", R], ["R", R], ["V", V], ["V", V], ["B", B], ["B", B], ["B", B], ["B", B], ["B", B]];
const de = ["1", "2", "3", "4", "5", "6"];
const somme = Array.from({ length: 36 }, (_, i) => String(Math.floor(i / 6) + 1 + (i % 6) + 1));

export const intro = {
  pourquoi: "Personne ne peut deviner le prochain lancer de dé. Pourtant, sur mille lancers, on peut prédire à peu près combien de fois le 6 sortira. Une probabilité mesure la **chance**, avec un nombre entre 0 et 1.",
  savoir: ["calculer une probabilité en comptant ;", "utiliser le contraire ;", "compléter une loi de probabilité."],
  avant: ["Simplifier une fraction.", r`Écrire $\dfrac{1}{2}$, 0,5 ou 50 % : c'est la même chose.`],
};
export const etapes = [
  ...partie("1. Une chance, c'est quoi ?", [
    { titre: "Le hasard se calme", ...E("On lance un dé et on guette le 6. La **fréquence**, c'est la part des lancers qui ont donné 6. Lance peu, puis beaucoup.", ["tirages", { p: 1 / 6, nom: "Nombre de 6" }], but("Fais au moins **1 000** lancers.", (s) => s.n >= 1000, { n: 1000, succes: 167, hist: [[1, 0], [200, .2], [1000, .167]] }, r`Au début ça zigzague, puis la fréquence se calme près de $\dfrac{1}{6} \approx 0,17$. Ce nombre est la **probabilité** d'obtenir 6.`)) },
    cours("De 0 à 1", "Une probabilité est toujours comprise entre 0 et 1.\n\n**0** : impossible. **1** : certain. **0,5** : une chance sur deux.\n\n" + r`On écrit $P(\text{obtenir 6}) = \dfrac{1}{6}$. On lit « P de obtenir 6 » : la probabilité d'obtenir 6.`),
    { titre: "Possible ou pas ?", ...E("", null, tri("Ces nombres peuvent-ils être des probabilités ?", ["Possible", "Impossible"], [["0,35", 0], ["1,2", 1], ["0", 0], ["−0,1", 1], [r`$\dfrac{7}{8}$`, 0], ["105 %", 1]], "Jamais négatif, jamais plus grand que 1, c'est-à-dire 100 %.")) },
  ]),
  ...partie("2. Compter", [
    { titre: "Les cas favorables", ...E("Un dé a 6 résultats possibles, qu'on appelle **issues**. S'il est équilibré, elles ont toutes la même chance. Un **événement** est un groupe d'issues. Touche celles qui conviennent.", ["issues", { issues: de }], but("Construis l'événement « obtenir un nombre **pair** ».", (s) => memes(s.sel, [1, 3, 5]), { sel: [1, 3, 5] }, r`3 issues favorables sur 6 possibles : $P = \dfrac{3}{6} = \dfrac{1}{2}$.`)) },
    cours("La formule", "Quand toutes les issues ont la même chance :\n\n" + r`$$P(A) = \dfrac{\text{nombre de cas favorables}}{\text{nombre de cas possibles}}$$` + "\n\n« Favorables » veut dire : qui réalisent l'événement $A$. Cette situation s'appelle l'**équiprobabilité**."),
    { titre: "Une urne", ...E("Un sac opaque, 10 boules : 3 rouges, 2 vertes, 5 bleues. On en tire une sans regarder.", ["issues", { issues: urne, cols: 5 }], but("Sélectionne l'événement « tirer une boule **verte** ».", (s) => memes(s.sel, [3, 4]), { sel: [3, 4] }, r`$P(\text{verte}) = \dfrac{2}{10} = 0,2$.`)) },
    { titre: "Le piège", ...E("", ["issues", { issues: urne, cols: 5 }], choix(r`Il y a trois couleurs. Chacune a-t-elle une probabilité de $\dfrac{1}{3}$ ?`, ["Non, elles n'ont pas le même nombre de boules", "Oui, il y a 3 couleurs", "Oui, car on tire au hasard"], 0, r`Ce sont les **boules** qui ont toutes la même chance. Rouge $\dfrac{3}{10}$, verte $\dfrac{2}{10}$, bleue $\dfrac{5}{10}$.`)) },
  ]),
  ...partie("3. Le contraire", [
    { titre: "Tout le reste", ...E(r`L'événement contraire de $A$ se note $\overline{A}$ (« A barre ») : c'est tout ce qui n'est pas dans $A$.`, ["issues", { issues: de }], but("Sélectionne « ne **pas** obtenir 6 ».", (s) => memes(s.sel, [0, 1, 2, 3, 4]), { sel: [0, 1, 2, 3, 4] }, r`$\dfrac{5}{6}$. On pouvait faire plus vite : $1 - \dfrac{1}{6} = \dfrac{5}{6}$.`)) },
    { titre: "À toi", ...E(r`$P(\overline{A}) = 1 - P(A)$ : à eux deux, un événement et son contraire couvrent tout.`, null, nombre("La probabilité qu'il pleuve est 0,35. Quelle est la probabilité qu'il ne pleuve pas ?", .65, "$1 - 0,35 = 0,65$.")) },
  ]),
  ...partie("4. Une loi de probabilité", [
    { titre: "Remplir la barre", ...E("Un dé truqué à 4 faces. La liste des probabilités de chaque face s'appelle la **loi**. Ensemble, elles font exactement 1 : la barre doit être pleine.", ["loi", { issues: ["1", "2", "3", "4"], depart: [10, 20, 40, 0], fixes: [0, 1, 2] }], but("Règle $P(4)$.", (s) => s.q3 === 30, { q3: 30, q: [10, 20, 40, 30] }, "$1 - (0,1 + 0,2 + 0,4) = 0,3$.")) },
    { titre: "Avec cette loi", ...E("$P(1) = 0,1$, $P(2) = 0,2$, $P(3) = 0,4$ et $P(4) = 0,3$.", null, nombre("Quelle est la probabilité d'obtenir un nombre pair ?", .5, "Pair : 2 ou 4. On additionne : $0,2 + 0,3 = 0,5$.", { i: "Quelles faces sont paires ? Additionne leurs probabilités." })) },
    { titre: "Deux dés", ...E("Chaque ligne correspond au premier dé, chaque colonne au second. La case contient la **somme**. Les 36 cases ont la même chance.", ["issues", { issues: somme, cols: 6 }], but("Sélectionne toutes les cases de somme **7**.", (s) => s.sel.length === 6 && s.sel.every((i) => somme[i] === "7"), { sel: [5, 10, 15, 20, 25, 30] }, r`6 cases sur 36 : $\dfrac{1}{6}$. C'est la somme la plus probable. Le 2, lui, n'a qu'une seule case.`)) },
  ]),
];
export const defi = [
  E("**Défi.** On lance deux dés.", ["issues", { issues: Array.from({ length: 36 }, (_, i) => `${Math.floor(i / 6) + 1}·${(i % 6) + 1}`), cols: 6 }], but("Sélectionne l'événement « obtenir **au moins un** 6 ».", (s) => s.sel.length === 11 && s.sel.every((i) => i >= 30 || i % 6 === 5), { sel: [5, 11, 17, 23, 29, 30, 31, 32, 33, 34, 35] }, r`11 cases, pas 12 : le double 6 ne compte qu'une fois. $P = \dfrac{11}{36}$.`)),
  E(r`**Défi.** $A \cap B$ se lit « A **et** B ». $A \cup B$ se lit « A **ou** B ».`, null, nombre(r`$P(A) = 0,5$, $P(B) = 0,4$ et $P(A \cap B) = 0,2$. Calcule $P(A \cup B)$.`, .7, r`$P(A \cup B) = P(A) + P(B) - P(A \cap B) = 0,7$. On retire l'intersection, car elle est comptée deux fois.`, { i: "La partie commune est comptée dans $A$ et dans $B$." })),
];
export const fiche = {
  idee: "Une probabilité est un nombre entre 0 (impossible) et 1 (certain) qui mesure la chance.",
  cours: [["Équiprobabilité", r`$$P(A) = \dfrac{\text{cas favorables}}{\text{cas possibles}}$$`], ["Contraire", r`$P(\overline{A}) = 1 - P(A)$`], ["Loi de probabilité", "La liste des issues avec leurs probabilités. La somme fait 1."], ["Réunion", r`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$, avec $\cup$ pour « ou » et $\cap$ pour « et ».`]],
  methodes: [["Calculer une probabilité en comptant", ["Compte tous les cas possibles, de même chance.", "Compte ceux qui conviennent.", "Divise et simplifie."], r`Somme 7 avec deux dés : $\dfrac{6}{36} = \dfrac{1}{6}$.`], ["« Au moins un »", ["Pense au contraire : « aucun ».", "Calcule $1 - P(\\text{aucun})$."], r`Au moins un 6 avec deux dés : $1 - \dfrac{25}{36} = \dfrac{11}{36}$.`]],
  pieges: [["Compter les couleurs au lieu des boules.", "On compte ce qui a la même chance d'être tiré."], ["Trouver plus de 1.", "C'est toujours une erreur."], [r`$P(A \cup B) = P(A) + P(B)$ à chaque fois.`, "Il faut retirer la partie commune."]],
  test: [["Une carte parmi 32 : probabilité d'un as ?", r`$\dfrac{4}{32} = \dfrac{1}{8}$`], [r`$P(A) = 0,28$ : combien vaut $P(\overline{A})$ ?`, "0,72"], ["Trois issues, dont 0,5 et 0,2 : la troisième ?", "0,3"]],
};
export const cartes = [
  formule("Probabilité quand toutes les issues ont la même chance", r`$\dfrac{\text{cas favorables}}{\text{cas possibles}}$`),
  formule(r`$P(\overline{A}) =$ ?`, "$1 - P(A)$"),
  formule("Somme de toutes les probabilités d'une loi", "1"),
  formule(r`$P(A \cup B) =$ ?`, r`$P(A) + P(B) - P(A \cap B)$`),
  formule(r`Que veulent dire $\cap$ et $\cup$ ?`, r`$\cap$ : et` + "\n" + r`$\cup$ : ou`),
];
export const retenir = [r`$P(A) = \dfrac{\text{favorables}}{\text{possibles}}$ quand tout a la même chance.`, r`$P(\overline{A}) = 1 - P(A)$`, "La somme des probabilités d'une loi vaut 1."];
export const labo = ["tirages", { p: 1 / 6, nom: "Nombre de 6" }];
