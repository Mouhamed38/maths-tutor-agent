import { E, choix, nombre, but, paires, pas, partie, cours, formule, methode } from "../dsl.js";
import { V, B, O, NOIR, cases } from "./outils.js";


const rect = ["rectangle", { haut: [["x", 3], ["5", 5]], gauche: [["3", 3]], cases: [["3x", "15"]], fin: "$3(x + 5) = 3x + 15$" }];
const tui = ["libre", { w: 360, h: 165, init: { a: 1, b: 2, c: 1 }, curseurs: { a: { nom: "Carrés $x^2$", min: 0, max: 4 }, b: { nom: "Barres $x$", min: 0, max: 7 }, c: { nom: "Unités", min: 0, max: 8 } }, dessine: (sc, s, x) => { for (let i = 0; i < s.a; i++) { sc.rect(10 + 66 * i, 8, 60, 60, B, { rx: 4 }); sc.txt(40 + 66 * i, 44, "x²", NOIR, { "font-weight": 700, "font-size": 17 }); } for (let i = 0; i < s.b; i++) { sc.rect(10 + 26 * i, 78, 20, 60, V, { rx: 4 }); sc.txt(20 + 26 * i, 113, "x", NOIR, { "font-weight": 700 }); } for (let i = 0; i < s.c; i++) { sc.rect(210 + 30 * (i % 4), 80 + 28 * Math.floor(i / 4), 20, 20, O, { rx: 3 }); sc.txt(220 + 30 * (i % 4), 95 + 28 * Math.floor(i / 4), "1", NOIR, { "font-size": 13 }); } const t = [s.a && (s.a === 1 ? "x^2" : s.a + "x^2"), s.b && (s.b === 1 ? "x" : s.b + "x"), s.c].filter(Boolean).join(" + "); x.lire(`$${t || 0}$`); } }];

export const intro = {
  pourquoi: "Un programme magique : « choisis un nombre, ajoute 5, triple, enlève 15 ». Je devine toujours le résultat ! Le calcul littéral explique les tours de magie. Il permet aussi de prouver qu'une chose est vraie pour **tous** les nombres.",
  savoir: ["réduire une expression ;", "développer et factoriser ;", "supprimer des parenthèses ;", "prouver une propriété."],
  avant: ["$3x$, c'est $3 \\times x$.", "$k(a + b) = ka + kb$"],
};
export const etapes = [
  ...partie("1. Ranger", [
    { titre: "Trois familles", ...E("Un carré $x^2$, une barre $x$, une unité : ce sont trois choses différentes. On ne les mélange pas.", tui, but("Montre le résultat de $2x^2 + 3x + 1 + x^2 + 2x + 4$.", (s) => s.a === 3 && s.b === 5 && s.c === 5, { a: 3, b: 5, c: 5 }, "$3x^2 + 5x + 5$. On a **réduit** l'expression.")) },
    { titre: "Multiplier des lettres", ...E("Nombres ensemble, lettres ensemble : $3x \\times 2x = 3 \\times 2 \\times x \\times x = 6x^2$.", null, paires("Associe.", [["$4x \\times 5$", "$20x$"], ["$4x \\times 5x$", "$20x^2$"], ["$4x + 5x$", "$9x$"], ["$-2x \\times 3x$", "$-6x^2$"]], "On additionne des barres : encore des barres. On multiplie des barres : des carrés.")) },
  ]),
  ...partie("2. Développer et factoriser", [
    { titre: "Le rectangle", ...E("Touche les deux morceaux.", rect, but("Découvre les deux aires.", (s) => s.vues.length === 2, { vues: ["00", "01"] }, "$3(x + 5) = 3x + 15$ : on a **développé**.")) },
    { titre: "Avec des signes", ...E("$-2(x - 4)$ : le $-2$ multiplie $x$, puis $-4$.", null, choix("Développe.", ["$-2x + 8$", "$-2x - 8$", "$-2x - 4$"], 0, "$-2 \\times (-4) = +8$. Moins par moins donne plus.")) },
    { titre: "Par une lettre", ...E("$x(3x + 2)$", null, choix("Développe.", ["$3x^2 + 2x$", "$3x + 2x$", "$3x^2 + 2$"], 0, "$x \\times 3x = 3x^2$ et $x \\times 2 = 2x$.")) },
    { titre: "Factoriser", ...E("On cherche ce qui est commun, et on le met devant.", null, paires("Associe.", [["$6x + 9$", "$3(2x + 3)$"], ["$5x^2 + 2x$", "$x(5x + 2)$"], ["$4x - 8$", "$4(x - 2)$"], ["$6x^2 + 9x$", "$3x(2x + 3)$"]], "Dans $6x^2 + 9x$, on peut sortir 3 **et** $x$. On vérifie toujours en développant.")) },
  ]),
  ...partie("3. Ôter des parenthèses", [
    cours("Le signe devant", "Un **plus** devant une parenthèse : on l'enlève, rien ne change.\n\n$5 + (x - 3) = 5 + x - 3$\n\nUn **moins** devant : on l'enlève et on change **tous** les signes à l'intérieur.\n\n$5 - (x - 3) = 5 - x + 3$\n\nC'est comme multiplier par $-1$."),
    { titre: "À toi", ...E("", null, pas("Réduis $7x - (2x - 5) + 1$.", [["Enlever la parenthèse", [["$7x - 2x + 5 + 1$", true], ["$7x - 2x - 5 + 1$", false, "Le signe de 5 change aussi."]], "Attention au moins."], ["Réduire", [["$5x + 6$", true], ["$11x$", false, "On ne mélange pas les barres et les unités."]], "Regroupe."]], "$7x - (2x - 5) + 1 = 5x + 6$", "")) },
  ]),
  ...partie("4. Prouver", [
    { titre: "Le tour de magie", ...E("Choisis un nombre $x$. Ajoute 5. Multiplie par 3. Enlève 15.", null, choix("Que trouve-t-on toujours ?", ["Le triple du nombre", "Le nombre", "15"], 0, "$3(x + 5) - 15 = 3x + 15 - 15 = 3x$. Vrai pour **tous** les nombres, pas seulement ceux qu'on a essayés.")) },
    { titre: "Exemple ou preuve ?", ...E("« J'ai essayé avec 2, 7 et 10 : la somme de trois entiers qui se suivent est un multiple de 3. »", null, choix("Est-ce une preuve ?", ["Non, il faut utiliser une lettre", "Oui, trois exemples suffisent"], 0, "$n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)$ : c'est bien 3 fois un entier, pour tous les $n$. Mais **un seul** contre-exemple suffit pour prouver qu'une phrase est fausse.")) },
  ]),
];
export const defi = [E("**Défi.** Un rectangle a une longueur de $2x + 3$ et une largeur de $x$.", null, choix("Quelle expression donne son périmètre ?", ["$6x + 6$", "$3x + 3$", "$2x^2 + 3x$", "$6x + 3$"], 0, "$2(2x + 3 + x) = 2(3x + 3) = 6x + 6$. Et $2x^2 + 3x$, c'est son aire."))];
export const fiche = {
  idee: "On regroupe ce qui se ressemble, et on distribue à tout le monde, avec les signes.",
  cours: [["Réduire", "Les $x^2$ ensemble, les $x$ ensemble, les nombres ensemble."], ["Développer", "$k(a + b) = ka + kb$"], ["Factoriser", "$ka + kb = k(a + b)$"], ["Parenthèses", "Moins devant : on change tous les signes."]],
  methodes: [["Factoriser $6x^2 + 9x$", ["Cherche le plus grand facteur commun : $3x$.", "Écris chaque terme : $3x \\times 2x + 3x \\times 3$.", "Sors-le : $3x(2x + 3)$."], ""]],
  pieges: [["$-(x - 3) = -x - 3$", "$-x + 3$"], ["$3x + 2 = 5x$", "On ne peut pas réduire."], ["$4x \\times 5x = 20x$", "$20x^2$"]],
  test: [["$5(2x - 1)$ ?", "$10x - 5$"], ["$3 - (x + 2)$ ?", "$1 - x$"], ["Factorise $7x + 14$.", "$7(x + 2)$"]],
};
export const cartes = [
  formule("Développer $k(a + b)$", "$ka + kb$"),
  formule("Enlever une parenthèse précédée d'un moins", "On change tous les signes : $-(x - 3) = -x + 3$"),
  formule("$4x + 5x$ et $4x \\times 5x$", "$9x$ et $20x^2$"),
  methode("Factoriser", ["Je cherche ce qui est commun à tous les termes", "Je le mets devant une parenthèse", "Je vérifie en développant"]),
  formule("Comment prouver qu'une propriété est vraie pour tous les nombres ?", "Avec une lettre. Des exemples ne suffisent pas"),
];
export const retenir = ["Chaque famille avec sa famille.", "Un moins devant la parenthèse change tous les signes.", "Une lettre prouve pour tous les nombres."];
export const labo = tui;
