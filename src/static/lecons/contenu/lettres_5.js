import { E, choix, nombre, but, paires, partie, exemple, cours, formule, methode } from "../dsl.js";
import { V, B, O, DOUX, NOIR } from "./outils.js";


const mach = ["libre", { w: 360, h: 110, init: { x: 2 }, curseurs: { x: { nom: "$x$", min: 0, max: 10 } }, dessine: (sc, s, x) => { const b = (u, t, c) => { sc.rect(u, 34, 78, 42, c, { rx: 9 }); sc.txt(u + 39, 61, t, NOIR, { "font-weight": 700, "font-size": 17 }); }; b(4, s.x, B); b(140, "× 3 + 5", V); b(276, 3 * s.x + 5, O); sc.seg(86, 55, 136, 55, DOUX, { "stroke-width": 3 }); sc.seg(222, 55, 272, 55, DOUX, { "stroke-width": 3 }); sc.txt(43, 24, "entrée x", DOUX, { "font-size": 12 }); sc.txt(315, 24, "sortie", DOUX, { "font-size": 12 }); x.lire(`$3 \\times ${s.x} + 5 = ${3 * s.x} + 5 = \\mathbf{${3 * s.x + 5}}$`); } }];
const tuiles = ["libre", { w: 360, h: 120, init: { a: 2, b: 3 }, curseurs: { a: { nom: "Barres $x$", min: 0, max: 6 }, b: { nom: "Carrés 1", min: 0, max: 8 } }, dessine: (sc, s, x) => { for (let i = 0; i < s.a; i++) { sc.rect(10 + 58 * i, 12, 54, 24, V, { rx: 4 }); sc.txt(37 + 58 * i, 30, "x", NOIR, { "font-weight": 700, "font-size": 16 }); } for (let i = 0; i < s.b; i++) { sc.rect(10 + 32 * i, 60, 26, 26, O, { rx: 4 }); sc.txt(23 + 32 * i, 79, "1", NOIR, { "font-weight": 700 }); } const t = [s.a && (s.a === 1 ? "x" : s.a + "x"), (s.b || !s.a) && s.b].filter((q) => q !== 0 && q !== false).join(" + "); x.lire(`$${t || 0}$`); } }];

export const intro = {
  pourquoi: "Un taxi coûte 5 €, plus 3 € par kilomètre. Combien pour 2 km ? Pour 7 km ? Pour 100 km ? Au lieu de refaire la phrase à chaque fois, on écrit **une seule** formule, avec une lettre à la place du nombre de kilomètres.",
  savoir: ["comprendre ce que représente une lettre ;", "remplacer une lettre par un nombre ;", "écrire une formule et la simplifier."],
  avant: ["Priorités des opérations."],
};
export const etapes = [
  ...partie("1. Une lettre à la place d'un nombre", [
    { titre: "Le taxi", ...E("$x$ est le nombre de kilomètres. La machine calcule le prix : 3 € par kilomètre, plus 5 €.", mach, but("Combien de kilomètres peut-on faire avec **26 €** ?", (s) => s.x === 7, { x: 7 }, "$3 \\times 7 + 5 = 26$. La lettre $x$ remplace un nombre qui peut **changer**.", "Essaie plusieurs valeurs de $x$.")) },
    cours("Un peu de vocabulaire", "$3 \\times x + 5$ s'appelle une **expression littérale** : un calcul avec une lettre (« littéral » veut dire « avec des lettres »).\n\nOn peut choisir n'importe quelle lettre : $x$, $n$, $a$...\n\n**Dans une même expression, une lettre désigne toujours le même nombre.**"),
    exemple("Remplacer", "Calculer $4 \\times a - 3$ pour $a = 5$.", [["$4 \\times 5 - 3$", "On remplace $a$ par 5, et on garde tout le reste."], ["$20 - 3 = 17$", "On respecte les priorités."]]),
    { titre: "À toi", ...E("Un seul nombre pour les deux $x$.", null, nombre("Combien vaut $2 \\times x + x \\times x$ pour $x = 3$ ?", 15, "$2 \\times 3 + 3 \\times 3 = 6 + 9 = 15$.")) },
  ]),
  ...partie("2. Écrire plus court", [
    cours("Le signe × se cache", "Pour aller plus vite, on n'écrit pas le signe $\\times$ :\n\ndevant une lettre : $3 \\times x = 3x$ ;\n\ndevant une parenthèse : $2 \\times (x + 1) = 2(x + 1)$.\n\nEt $1 \\times x = x$, $x \\times x = x^2$.\n\nLe nombre se met **devant** la lettre : $x \\times 5 = 5x$.\n\nEntre deux nombres, on garde toujours le signe : $3 \\times 4$, pas 34 !"),
    { titre: "À toi", ...E("", null, paires("Associe.", [["$7 \\times x$", "$7x$"], ["$x \\times x$", "$x^2$"], ["$x + x$", "$2x$"], ["$x \\times 3 \\times 2$", "$6x$"]], "$x + x$, c'est deux fois $x$. $x \\times x$, c'est $x$ au carré. Essaie avec $x = 5$ : 10 et 25.")) },
    { titre: "Compter les barres", ...E("$2x + 3$ : deux barres $x$ et trois carrés. On ajoute $3x + 1$.", tuiles, but("Montre le résultat de $2x + 3 + 3x + 1$.", (s) => s.a === 5 && s.b === 4, { a: 5, b: 4 }, "$5x + 4$. On regroupe les barres avec les barres, les carrés avec les carrés.")) },
    { titre: "Le grand piège", ...E("Peut-on encore réduire $5x + 4$ ?", tuiles, choix("Ton avis ?", ["Non, $5x$ et $4$ ne sont pas du même type", "Oui, $9x$", "Oui, $9$"], 0, "Essaie avec $x = 1$ : 9. Avec $x = 2$ : $5x + 4 = 14$, mais $9x = 18$. Ce n'est pas pareil.")) },
  ]),
  ...partie("3. Fabriquer une formule", [
    { titre: "Traduire", ...E("Léa a $n$ billes.", null, paires("Associe.", [["Tom en a 4 de plus", "$n + 4$"], ["Zoé en a 4 fois plus", "$4n$"], ["Max en a la moitié", "$n \\div 2$"], ["Ali en a 4 de moins", "$n - 4$"]], "« De plus » : une addition. « Fois plus » : une multiplication.")) },
    { titre: "Le périmètre", ...E("Un rectangle a une largeur de 4 et une longueur $x$.", null, choix("Quel est son périmètre ?", ["$2x + 8$", "$x + 4$", "$4x$", "$8x$"], 0, "$x + 4 + x + 4 = 2x + 8$.", { 2: "Ça, c'est l'aire." })) },
    { titre: "Toujours vrai ?", ...E("Une égalité avec une lettre peut être vraie pour certains nombres seulement. On teste en remplaçant.", null, choix("$3x + 2 = 14$ est-elle vraie pour $x = 4$ ?", ["Oui", "Non"], 0, "$3 \\times 4 + 2 = 14$. Pour $x = 5$, on trouverait 17 : fausse.")) },
  ]),
];
export const defi = [E("**Défi.** « Choisis un nombre. Ajoute 3. Multiplie par 2. Enlève 6. »", null, choix("Si je choisis $x$, qu'est-ce que j'obtiens ?", ["Toujours le double de $x$", "Toujours $x$", "Toujours 6"], 0, "$(x + 3) \\times 2 - 6$ : avec 5, on trouve $16 - 6 = 10$. Avec 1, on trouve 2. Le $2 \\times 3$ est annulé par le $-6$."))];
export const fiche = {
  idee: "Une lettre remplace un nombre qu'on ne connaît pas encore, ou qui peut changer.",
  cours: [["Écriture", "$3 \\times x = 3x$, $x \\times x = x^2$, $1x = x$"], ["Substituer", "Remplacer la lettre par un nombre."], ["Réduire", "$2x + 3 + 3x + 1 = 5x + 4$"]],
  methodes: [["Calculer pour une valeur", ["Réécris les signes × cachés.", "Remplace la lettre partout.", "Calcule avec les priorités."], "$4a - 3$ pour $a = 5$ : $4 \\times 5 - 3 = 17$"]],
  pieges: [["$3x$ pour $x = 4$ donne 34.", "C'est $3 \\times 4 = 12$."], ["$5x + 4 = 9x$", "On ne mélange pas."], ["$x + x = x^2$", "$x + x = 2x$"]],
  test: [["$2x + 1$ pour $x = 6$ ?", "13"], ["Écris plus court : $5 \\times n$.", "$5n$"], ["Réduis $4x + x$.", "$5x$"]],
};
export const cartes = [
  formule("$3x$ veut dire...", "$3 \\times x$"),
  formule("$x + x$ et $x \\times x$", "$2x$ et $x^2$"),
  methode("Calculer $4a - 3$ pour $a = 5$", ["Je remplace : $4 \\times 5 - 3$", "Je calcule : 17"]),
  formule("Peut-on réduire $5x + 4$ ?", "Non : $5x$ et $4$ ne sont pas du même type"),
  formule("« 4 de plus » et « 4 fois plus » que $n$", "$n + 4$ et $4n$"),
];
export const retenir = ["Une lettre remplace un nombre.", "$3x$, c'est $3 \\times x$.", "On ne regroupe que ce qui se ressemble."];
export const labo = tuiles;
