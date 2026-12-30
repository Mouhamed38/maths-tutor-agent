import { r, E, choix, nombre, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
const bar = (lignes, plus = {}) => ["barres", { min: 1, max: 10, echelle: 40, lignes, ...plus }];

export const intro = {
  pourquoi: "« Pense à un nombre, double-le, ajoute 3. » Comment écrire ce calcul **sans connaître** le nombre ? Avec une lettre. C'est le début de tout ce qu'on fait au lycée : équations, fonctions, suites.",
  savoir: ["comprendre ce que veut dire $2x + 3$ ;", "réduire une expression ;", "enlever des parenthèses, développer et factoriser."],
  avant: ["Calculer avec des nombres négatifs : $-8 - 5 = -13$.", "La multiplication passe avant l'addition."],
};
export const etapes = [
  ...partie("1. Une lettre à la place d'un nombre", [
    cours("Lire une expression", "La lettre $x$ remplace un nombre qu'on n'a pas encore choisi.\n\n$2x$ veut dire $2 \\times x$. On n'écrit pas le signe fois entre un nombre et une lettre.\n\n$x^2$ veut dire $x \\times x$.\n\nEt $x$ tout seul, c'est $1x$."),
    exemple("Remplacer", "Calculons $2x + 3$ pour $x = 5$.", [[r`$2 \times 5 + 3$`, "On met 5 à la place de $x$, et on fait réapparaître le signe fois."], ["$10 + 3 = 13$", "La multiplication d'abord."]]),
    { titre: "À toi", ...E("", null, nombre("Calcule $3x^2 - 1$ pour $x = 2$.", 11, r`$3 \times 2^2 - 1 = 3 \times 4 - 1 = 11$. Le carré d'abord.`, { i: "$2^2 = 4$, puis fois 3, puis moins 1." })) },
    { titre: "Ne pas confondre", ...E("Une lettre, c'est une longueur qu'on peut faire varier. Change $x$ et compare les trois barres.", ["barres", { min: 1, max: 6, echelle: 36, init: { x: 3 }, lignes: [{ nom: "x + x", morceaux: [["x", (x) => x], ["x", (x) => x]] }, { nom: "2x", morceaux: [["2x", (x) => 2 * x]] }, { nom: "x²", morceaux: [["x²", (x) => x * x]] }] }], choix("Lesquelles sont toujours égales ?", ["$x + x$ et $2x$", "$2x$ et $x^2$", "Les trois"], 0, "Deux fois la même longueur, c'est $2x$. $x^2$ est égal à $2x$ seulement par hasard, quand $x = 2$.")) },
  ]),
  ...partie("2. Réduire", [
    cours("Regrouper ce qui se ressemble", "2 pommes et 3 pommes font 5 pommes. Mais 2 pommes et 3 poires ne font pas 5 pommes.\n\nPareil ici : $2x + 3x = 5x$, mais $2x + 3$ ne se réduit pas.\n\nLes $x^2$, les $x$ et les nombres seuls sont trois familles différentes. On ne mélange pas."),
    { titre: "Le voir", ...E("La barre du haut est $x + 4 + 2x + 3$. Celle du bas regroupe les $x$ d'un côté et les nombres de l'autre.", bar([{ nom: "expression", morceaux: [["", (x) => x], ["", 4], ["", (x) => 2 * x], ["", 3]] }, { nom: "réduite", morceaux: [["", (x) => 3 * x], ["", 7]] }]), choix("Quelle est la forme réduite ?", ["$3x + 7$", "$10x$", "$2x + 7$"], 0, "$x + 2x = 3x$ et $4 + 3 = 7$. On s'arrête là.", { 1: "$3x$ et $7$ ne sont pas de la même famille.", 2: "$x$, c'est $1x$ : $1x + 2x = 3x$." })) },
    { titre: "Trois familles", ...E("Chaque terme garde le signe qui est **devant** lui.", null, tri("Range les termes de $7x^2 - 8 + 3x - 2x^2 - 4x - 5$.", ["En $x^2$", "En $x$", "Nombres"], [["$7x^2$", 0], ["$-8$", 2], ["$3x$", 1], ["$-2x^2$", 0], ["$-4x$", 1], ["$-5$", 2]], "$7x^2 - 2x^2 = 5x^2$, puis $3x - 4x = -x$, puis $-8 - 5 = -13$. Résultat : $5x^2 - x - 13$.")) },
    { titre: "À toi", ...E("", null, choix("Réduis $5x - 3 - 2x + 9$.", ["$3x + 6$", "$3x - 12$", "$9x$", "$7x + 6$"], 0, "$5x - 2x = 3x$ et $-3 + 9 = 6$.", { 1: "$-3 + 9$ fait $6$.", 2: "On ne mélange pas les $x$ et les nombres.", 3: "$5x - 2x$, pas $5x + 2x$." })) },
  ]),
  ...partie("3. Les parenthèses", [
    { titre: "Un moins devant", ...E("Le signe moins prend l'**opposé** : il retourne chaque nombre de l'autre côté de 0. Déplace $a$ et $b$.", ["droite", { min: -6, max: 6, points: [{ nom: "a", x: 2 }, { nom: "b", x: -4 }], op: (v) => -v, nomOp: (n) => "−" + n, lecture: (s) => `$-(a+b) = ${fr(-s.a - s.b)}$ et $-a-b = ${fr(-s.a - s.b)}$` }], choix("Comment enlever les parenthèses de $-(a + b)$ ?", ["$-a - b$", "$-a + b$", "$a + b$"], 0, "Les deux nombres changent de signe, pas seulement le premier.")) },
    cours("La règle", "Un **plus** devant une parenthèse : on l'enlève sans rien changer.\n\n$5 + (x - 3) = 5 + x - 3$\n\nUn **moins** devant une parenthèse : on change **tous** les signes à l'intérieur.\n\n$5 - (x - 3) = 5 - x + 3$"),
    { titre: "À toi", ...E("", null, choix("Que vaut $-(-2x + 4y - 5)$ ?", ["$2x - 4y + 5$", "$2x + 4y - 5$", "$2x - 4y - 5$"], 0, "Tous les signes changent, sans exception.", { 1: "Seul le premier signe a changé.", 2: "Et le dernier terme ?" })) },
  ]),
  ...partie("4. Développer et factoriser", [
    { titre: "Découper un rectangle", ...E("Ce rectangle a pour côtés $3$ et $x + 4$. Son aire est $3 \\times (x + 4)$. Touche chaque morceau pour voir son aire.", ["rectangle", { haut: [["x", 5], ["4", 3]], gauche: [["3", 3]], cases: [["3x", "12"]], fin: "$3(x + 4) = 3x + 12$" }], but("Découvre les deux aires.", (s) => s.vues.length === 2, { vues: ["00", "01"] }, "Le 3 multiplie **chaque** morceau : $3x$ et 12.")) },
    cours("Deux chemins", "**Développer** : passer d'un produit à une somme.\n\n$$k(a + b) = ka + kb$$\n\n**Factoriser** : le chemin inverse. On repère le facteur commun et on le met devant.\n\n$7x + 21 = 7 \\times x + 7 \\times 3 = 7(x + 3)$"),
    { titre: "À toi de développer", ...E("Fais attention au signe, et au fait que $x \\times x = x^2$.", null, choix("Développe $-2x(5x + 1)$.", ["$-10x^2 - 2x$", "$-10x^2 + 1$", "$-10x - 2x$"], 0, r`$-2x \times 5x = -10x^2$ et $-2x \times 1 = -2x$.`, { 1: "Le $-2x$ multiplie aussi le 1.", 2: r`$x \times x = x^2$.` })) },
    { titre: "À toi de factoriser", ...E("Quel nombre se cache à la fois dans $7x$ et dans 21 ?", null, choix("Factorise $7x - 21$.", ["$7(x - 3)$", "$7(x - 21)$", "$x(7 - 21)$"], 0, "$7(x - 3) = 7x - 21$. Pour vérifier une factorisation, on redéveloppe.", { 1: "Redéveloppe : $7 \\times 21 = 147$.", 2: "21 ne contient pas de $x$." })) },
    { titre: "Tout ensemble", ...E("", null, pas("Développe et réduis $3(2x - 1) - (x - 5)$.", [["$3(2x - 1) - (x - 5)$", [["$6x - 3 - x + 5$", true], ["$6x - 3 - x - 5$", false, "Le moins change aussi le signe de −5."], ["$6x - 1 - x + 5$", false, "Le 3 multiplie aussi −1."]], "Enlève les parenthèses."], ["$6x - 3 - x + 5$", [["$5x + 2$", true], ["$7x + 2$", false, "$6x - x$, c'est $5x$."], ["$5x - 8$", false, "$-3 + 5 = 2$."]], "Regroupe."]], "$5x + 2$", "")) },
  ]),
];
export const defi = [E("**Défi.** Le facteur commun peut être une parenthèse entière.", null, choix("Factorise $(x+1)(2x-3) + (x+1)(x+5)$.", ["$(x+1)(3x+2)$", "$(x+1)(3x-8)$", "$(x+1)^2(3x+2)$"], 0, "On met $(x+1)$ devant : il reste $(2x - 3) + (x + 5) = 3x + 2$."))];
export const fiche = {
  idee: "Une lettre remplace un nombre. On calcule avec elle en regroupant ce qui se ressemble.",
  cours: [["Écritures", r`$2x = 2 \times x$, $x^2 = x \times x$, $x = 1x$`], ["Réduire", "On regroupe les $x^2$ ensemble, les $x$ ensemble, les nombres ensemble."], ["Parenthèses", "$+(a - b) = a - b$ et $-(a - b) = -a + b$"], ["Développer", "$k(a + b) = ka + kb$"], ["Factoriser", "$ka + kb = k(a + b)$"]],
  methodes: [["Développer et réduire", ["Enlève les parenthèses, en surveillant les signes.", "Regroupe les termes de même famille."], "$3(2x - 1) - (x - 5) = 6x - 3 - x + 5 = 5x + 2$"],
    ["Factoriser", ["Cherche ce qui est commun à tous les termes.", "Mets-le devant une parenthèse.", "Vérifie en redéveloppant."], "$7x - 21 = 7(x - 3)$"]],
  pieges: [["$3x + 7 = 10x$", "On ne regroupe pas des $x$ et des nombres."], ["$x + x = x^2$", "$x + x = 2x$"], ["$-(x - 5) = -x - 5$", "Tous les signes changent : $-x + 5$."], ["$3(x + 4) = 3x + 4$", "Le 3 multiplie aussi le 4 : $3x + 12$."]],
  test: [["$4x + 5 - x + 2$ ?", "$3x + 7$"], ["$-(3 - 2x)$ ?", "$-3 + 2x$"], ["Développe $5(2x - 3)$.", "$10x - 15$"], ["Factorise $x^2 + 4x$.", "$x(x + 4)$"]],
};
export const cartes = [
  formule("Développer $k(a + b)$", "$ka + kb$"),
  formule("Factoriser $ka + kb$", "$k(a + b)$"),
  formule("Un moins devant une parenthèse : $-(a - b)$", "$-a + b$ : tous les signes changent"),
  formule("$x + x$ et $x \\times x$", "$2x$ et $x^2$"),
  methode("Réduire une expression", ["Je repère les $x^2$, les $x$ et les nombres", "Chaque terme garde le signe devant lui", "Je regroupe chaque famille"]),
];
export const retenir = [r`$k(a+b) = ka + kb$`, "$-(a+b) = -a - b$ : tous les signes changent.", "On ne regroupe que les termes de la même famille."];
export const labo = ["rectangle", { haut: [["x", 5], ["4", 3]], gauche: [["3", 3]], cases: [["3x", "12"]], fin: "$3(x + 4) = 3x + 12$" }];
