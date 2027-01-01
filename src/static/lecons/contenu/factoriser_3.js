import { E, choix, nombre, but, tri, paires, pas, partie, cours, formule, methode } from "../dsl.js";
import { cases } from "./outils.js";


const simple = ["rectangle", { haut: [["x", 5], ["4", 3]], gauche: [["3", 3]], cases: [["3x", "12"]], fin: "$3x + 12 = 3(x + 4)$" }];
const dif = ["identite", { type: "difference", init: { a: 6, b: 2 } }];

export const intro = {
  pourquoi: "Développer, c'est ouvrir une boîte. **Factoriser**, c'est la refermer : on part d'une somme et on retrouve le produit. C'est ce qui permettra de résoudre des équations qu'on ne sait pas encore résoudre.",
  savoir: ["repérer un facteur commun ;", "factoriser avec une parenthèse commune ;", "factoriser $a^2 - b^2$."],
  avant: ["$k(a + b) = ka + kb$.", "$(a + b)(a - b) = a^2 - b^2$."],
};
export const etapes = [
  ...partie("1. Chercher ce qui est commun", [
    { titre: "Le rectangle à l'envers", ...E("Deux rectangles d'aires $3x$ et $12$ ont la même hauteur : 3. Collés, ils n'en font qu'un.", simple, but("Découvre les deux aires.", (s) => s.vues.length === 2, { vues: ["00", "01"] }, "$3x + 12 = 3 \\times x + 3 \\times 4 = 3(x + 4)$. Le 3 était caché dans 12.")) },
    { titre: "Somme ou produit ?", ...E("Une expression est **factorisée** quand la dernière opération est une multiplication.", null, tri("Range ces expressions.", ["Factorisée", "Développée"], [["$5(x + 2)$", 0], ["$5x + 10$", 1], ["$(x + 1)(x - 3)$", 0], ["$x^2 - 2x - 3$", 1]], "Factorisée : un produit. Développée : une somme.")) },
    cours("La méthode", "Factoriser $6x + 15$ :\n\n1. Cherche ce qui divise **les deux** termes : 3.\n\n2. Réécris : $3 \\times 2x + 3 \\times 5$.\n\n3. Mets le 3 devant : $3(2x + 5)$.\n\n**Vérifie en développant** : $6x + 15$. C'est bon."),
    { titre: "Quand $x$ est commun", ...E("$x^2 + 7x = x \\times x + 7 \\times x$.", null, choix("Factorise $x^2 + 7x$.", ["$x(x + 7)$", "$7(x^2 + x)$", "$8x^2$", "$x(x + 7x)$"], 0, "$x$ est dans les deux termes.", { 3: "Développe : $x^2 + 7x^2$. Ce n'est pas la même chose." })) },
    { titre: "À toi", ...E("", null, paires("Associe chaque somme à sa forme factorisée.", [["$4x + 20$", "$4(x + 5)$"], ["$4x^2 + 20x$", "$4x(x + 5)$"], ["$5x - 5$", "$5(x - 1)$"], ["$x^2 - 5x$", "$x(x - 5)$"]], "Dans $5x - 5$, il reste bien un 1 : $5 \\times x - 5 \\times 1$.")) },
  ]),
  ...partie("2. Une parenthèse commune", [
    cours("Toute la parenthèse", "$(x + 2) \\times 3 + (x + 2) \\times x$\n\nLe morceau commun est toute la parenthèse $(x + 2)$. Imagine que c'est un paquet.\n\n3 paquets plus $x$ paquets, cela fait $(3 + x)$ paquets :\n\n$$(x + 2)(3 + x)$$"),
    { titre: "Étape par étape", ...E("Factorise $(x + 1)(2x + 3) - (x + 1)(x - 5)$.", null, pas("Avance.", [["Le facteur commun", [["$(x + 1)$", true], ["$(2x + 3)$", false, "Il n'est que dans le premier produit."]], "Repère-le."], ["Dans le crochet", [["$(2x + 3) - (x - 5)$", true], ["$(2x + 3) - x - 5$", false, "Garde les parenthèses : le moins agit sur tout."]], "Ce qui reste."], ["On enlève les parenthèses", [["$2x + 3 - x + 5$", true], ["$2x + 3 - x - 5$", false, "$-(x - 5) = -x + 5$."]], "Attention au signe."], ["On réduit", [["$x + 8$", true], ["$3x + 8$", false, "$2x - x = x$."]], "Termine."]], "$(x + 1)(x + 8)$", "")) },
  ]),
  ...partie("3. La différence de deux carrés", [
    { titre: "Refaire un rectangle", ...E("Un carré de côté $a$ auquel on a enlevé un carré de côté $b$ : son aire est $a^2 - b^2$. Pousse le morceau.", dif, but("Transforme la figure en un **rectangle**.", (s) => s.g === 100, { g: 100 }, "Ses côtés sont $a + b$ et $a - b$. Donc $a^2 - b^2 = (a + b)(a - b)$.", "Pousse jusqu'au bout.")) },
    { titre: "Reconnaître les carrés", ...E("$x^2 - 49 = x^2 - 7^2$.", null, choix("Factorise $x^2 - 49$.", ["$(x + 7)(x - 7)$", "$(x - 7)^2$", "$x(x - 49)$"], 0, "On a $a = x$ et $b = 7$.", { 1: "$(x - 7)^2 = x^2 - 14x + 49$." })) },
    { titre: "Un peu plus dur", ...E("$9x^2 - 25$", null, choix("Quels sont $a$ et $b$ ?", ["$a = 3x$ et $b = 5$", "$a = 9x$ et $b = 25$", "$a = 9$ et $b = 5$"], 0, "$(3x)^2 = 9x^2$ et $5^2 = 25$. Donc $9x^2 - 25 = (3x + 5)(3x - 5)$.")) },
    { titre: "Attention", ...E("", null, tri("Peut-on factoriser avec $a^2 - b^2$ ?", ["Oui", "Non"], [["$x^2 - 36$", 0], ["$x^2 + 36$", 1], ["$4x^2 - 1$", 0], ["$x^2 - 2x$", 1]], "Il faut un **moins** entre deux carrés. $x^2 - 2x$ se factorise autrement : $x(x - 2)$.")) },
  ]),
];
export const defi = [E("**Défi.** Sans calculatrice.", null, nombre("Combien font $52^2 - 48^2$ ?", 400, "$(52 + 48)(52 - 48) = 100 \\times 4 = 400$."))];
export const fiche = {
  idee: "Factoriser, c'est transformer une somme en produit.",
  cours: [["Facteur commun", "$ka + kb = k(a + b)$"], ["Différence de deux carrés", "$a^2 - b^2 = (a + b)(a - b)$"]],
  methodes: [["Factoriser", ["Cherche un facteur commun : nombre, $x$ ou parenthèse.", "Mets-le devant, et écris ce qui reste.", "Sinon, cherche une différence de deux carrés.", "Vérifie en développant."], "$6x + 15 = 3(2x + 5)$"]],
  pieges: [["$5x - 5 = 5(x - 0)$", "$5(x - 1)$"], ["Oublier les parenthèses après un moins.", "$-(x - 5) = -x + 5$"], ["Factoriser $x^2 + 9$.", "Impossible ici : il faut un moins."]],
  test: [["$8x + 12$ ?", "$4(2x + 3)$"], ["$x^2 - 100$ ?", "$(x + 10)(x - 10)$"], ["$3x^2 - 6x$ ?", "$3x(x - 2)$"]],
};
export const cartes = [
  formule("Que veut dire factoriser ?", "Transformer une somme en produit"),
  formule("$a^2 - b^2 = ?$", "$(a + b)(a - b)$"),
  methode("Factoriser une expression", ["Je cherche un facteur commun", "Je le mets devant, j'écris ce qui reste entre parenthèses", "Sinon, je cherche $a^2 - b^2$", "Je vérifie en développant"]),
  formule("Factorise $5x - 5$", "$5(x - 1)$ : il reste un 1"),
];
export const retenir = ["Cherche d'abord un facteur commun.", "$a^2 - b^2 = (a + b)(a - b)$", "On vérifie toujours en développant."];
export const labo = dif;
