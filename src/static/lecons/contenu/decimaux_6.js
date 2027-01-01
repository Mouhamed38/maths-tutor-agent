import { r, E, choix, nombre, but, tri, paires, ordre, pas, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { numeration } from "./outils_college.js";


const carre = (p = {}) => ["grille", { colonnes: true, nomN: "Petits carrés", lecture: (s) => `${Math.floor(s.n / 10)} dixième(s) et ${s.n % 10} centième(s) : **${fr(s.n / 100)}**`, ...p }];
const tab = numeration("3742", -2, { max: 2, min: -3 });

export const intro = {
  pourquoi: "Un saut de 4 mètres, ou de 5 mètres ? En vrai, c'est souvent entre les deux. Les nombres entiers ne suffisent pas pour mesurer. Il faut couper l'unité en morceaux : en dix, en cent, en mille.",
  savoir: ["comprendre les dixièmes, centièmes et millièmes ;", "lire un nombre à virgule ;", "passer de la fraction à l'écriture à virgule."],
  avant: ["10 dizaines font 1 centaine : chaque rang vaut 10 fois le suivant."],
};
export const etapes = [
  ...partie("1. Couper l'unité", [
    { titre: "Un grand carré vaut 1", ...E("Ce grand carré vaut **1**. Une colonne entière, c'est le carré coupé en 10 : un **dixième**. Un petit carré, c'est le carré coupé en 100 : un **centième**.", carre(), but("Colorie exactement **2 dixièmes et 5 centièmes**.", (s) => s.n === 25, { n: 25 }, "2 colonnes et 5 petits carrés : 25 petits carrés sur 100. On écrit **0,25**.")) },
    { titre: "Dix pour un", ...E("Colorie 10 petits carrés.", carre({ init: { n: 7 } }), choix("10 centièmes, c'est égal à...", ["1 dixième", "1 unité", "10 dixièmes"], 0, "10 petits carrés remplissent une colonne. Comme 10 unités font une dizaine, 10 centièmes font un dixième.")) },
    cours("La virgule", "La **virgule** sépare les unités entières, à gauche, et les morceaux, à droite.\n\nÀ droite, dans l'ordre : les **dixièmes**, les **centièmes**, les **millièmes**.\n\n37,42, c'est 37 unités, 4 dixièmes et 2 centièmes.\n\nLe morceau de gauche s'appelle la **partie entière**. Celui de droite, la **partie décimale**."),
    { titre: "Le rang des chiffres", ...E("Regarde le nombre **52,816**.", null, paires("Associe chaque chiffre à son rang.", [["8", "dixièmes"], ["1", "centièmes"], ["6", "millièmes"], ["2", "unités"], ["5", "dizaines"]], "À droite de la virgule : dixièmes, centièmes, millièmes. Il n'y a pas d'« unièmes » !")) },
  ]),
  ...partie("2. Avec des fractions", [
    cours("Trois écritures", r`Un dixième s'écrit aussi $\dfrac{1}{10}$, un centième $\dfrac{1}{100}$, un millième $\dfrac{1}{1\,000}$.` + "\n\n" + r`$$2,37 = 2 + \dfrac{3}{10} + \dfrac{7}{100} = \dfrac{237}{100}$$` + "\n\nLe dernier chiffre de 2,37 est un centième : on compte donc en centièmes, et il y en a 237."),
    { titre: "De la fraction à la virgule", ...E(r`Dans $\dfrac{58}{10}$, on a 58 dixièmes. Avec 50 dixièmes, on fait 5 unités.`, null, nombre(r`Écris $\dfrac{58}{10}$ avec une virgule.`, 5.8, "5 unités et 8 dixièmes.")) },
    { titre: "À toi", ...E("Regarde bien le nombre de zéros : il donne le nombre de chiffres après la virgule.", null, paires("Associe.", [[r`$\dfrac{7}{10}$`, "0,7"], [r`$\dfrac{7}{100}$`, "0,07"], [r`$\dfrac{7}{1\,000}$`, "0,007"], [r`$\dfrac{70}{10}$`, "7"]], r`$\dfrac{7}{100}$ : 7 centièmes, donc 0 dixième et 7 centièmes.`)) },
    { titre: "Recomposer", ...E("", null, nombre(r`Combien vaut $4 + \dfrac{5}{100}$ ?`, 4.05, "4 unités, 0 dixième, 5 centièmes.", { i: "Y a-t-il des dixièmes ?" })) },
  ]),
  ...partie("3. Les zéros utiles et inutiles", [
    { titre: "Ajouter un zéro", ...E("3,5, c'est 3 unités et 5 dixièmes. 3,50, c'est 3 unités, 5 dixièmes et 0 centième.", null, choix("Que penser de 3,5 et 3,50 ?", ["C'est le même nombre", "3,50 est plus grand", "3,5 est plus grand"], 0, "Un zéro **tout à la fin**, après la virgule, ne change rien. Comme 3,50 € et 3,5 €.")) },
    { titre: "Trier les zéros", ...E("Un zéro est utile quand il garde une place.", null, tri("Ce nombre contient-il un zéro qu'on peut enlever ?", ["Oui", "Non"], [["7,80", 0], ["7,08", 1], ["0,7", 1], ["12,300", 0], ["40", 1]], "On peut enlever seulement les zéros tout à droite, après la virgule. 7,08 sans son zéro deviendrait 7,8 : un autre nombre.")) },
    { titre: "Entier ou pas ?", ...E("6, c'est aussi 6,0. Un nombre entier est donc un nombre décimal.", null, choix("Lequel n'est **pas** un nombre entier ?", ["3,10", "8,00", "15"], 0, "3,10 = 3,1 : il reste un dixième. 8,00 = 8.")) },
  ]),
];
export const defi = [E("**Défi.** Pense en centièmes.", null, nombre("Combien y a-t-il de **centièmes** dans 3,4 ?", 340, "3 unités font 300 centièmes, 4 dixièmes font 40 centièmes.", { i: "3,4 = 3,40." }))];
export const fiche = {
  idee: "Après la virgule, chaque rang est 10 fois plus petit : dixièmes, centièmes, millièmes.",
  cours: [["Les rangs", "centaines, dizaines, unités **,** dixièmes, centièmes, millièmes"], ["Fractions décimales", r`$\dfrac{1}{10} = 0,1$, $\dfrac{1}{100} = 0,01$, $\dfrac{1}{1\,000} = 0,001$`], ["Décomposer", r`$2,37 = 2 + \dfrac{3}{10} + \dfrac{7}{100} = \dfrac{237}{100}$`], ["Zéros inutiles", "3,50 = 3,5"]],
  methodes: [["Passer d'une fraction à une virgule", ["Regarde le dénominateur : 10, 100 ou 1 000.", "Il y a autant de chiffres après la virgule que de zéros.", "Complète avec des zéros si besoin."], r`$\dfrac{45}{1\,000} = 0,045$`]],
  pieges: [["3,12 plus grand que 3,5 parce que 12 > 5.", "3,5 = 3,50, et 50 centièmes, c'est plus que 12."], ["Écrire 4 unités et 5 centièmes : 4,5.", "C'est 4,05."]],
  test: [["Chiffre des centièmes de 6,274 ?", "7"], [r`$\dfrac{9}{100}$ avec une virgule ?`, "0,09"], ["Combien de dixièmes dans 2 ?", "20"]],
};
export const cartes = [
  formule("Les rangs après la virgule, dans l'ordre", "Dixièmes, centièmes, millièmes"),
  formule(r`$\dfrac{1}{10}$, $\dfrac{1}{100}$, $\dfrac{1}{1\,000}$ avec une virgule`, "$0,1$ puis $0,01$ puis $0,001$"),
  formule("3,5 et 3,50 : même nombre ?", "Oui. Un zéro à la fin, après la virgule, ne change rien"),
  methode(r`Écrire $\dfrac{45}{1\,000}$ avec une virgule`, ["Trois zéros : trois chiffres après la virgule", "$0,045$"]),
];
export const retenir = ["Dixièmes, centièmes, millièmes : chaque rang est 10 fois plus petit.", "10 centièmes font 1 dixième.", "Un zéro tout à droite après la virgule ne change rien."];
export const labo = carre();
