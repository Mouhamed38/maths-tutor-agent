import { E, choix, nombre, but, paires, partie, cours, formule } from "../dsl.js";
import { V, B, G, O, ENCRE } from "./outils.js";


const car = ["libre", { w: 360, h: 225, init: { n: 3 }, curseurs: { n: { nom: "Côté", min: 1, max: 12 } }, dessine: (sc, s, x) => { const e = Math.min(30, 205 / s.n), o = 180 - e * s.n / 2; for (let i = 0; i < s.n; i++) for (let j = 0; j < s.n; j++) sc.rect(o + e * i, 10 + e * j, e - 2, e - 2, (i + j) % 2 ? V : B, { rx: 2 }); x.lire(`$${s.n}^2 = ${s.n} \\times ${s.n} = \\mathbf{${s.n * s.n}}$`); } }];
const cel = ["libre", { w: 360, h: 170, init: { n: 1 }, curseurs: { n: { nom: "Plis", min: 0, max: 6 } }, dessine: (sc, s, x) => { const k = 2 ** s.n, e = 300 / k; for (let i = 0; i < k; i++) sc.rect(30 + e * i, 20, Math.max(1, e - 1.5), 90, [V, B, G, O][i % 4], { rx: 2 }); sc.txt(180, 146, `${s.n} pli${s.n > 1 ? "s" : ""} : ${k} bande${k > 1 ? "s" : ""}`, ENCRE, { "font-weight": 700 }); x.lire(s.n ? `$${s.n > 1 ? `2^{${s.n}} = ` : ""}${Array(s.n).fill(2).join(" \\times ")} = \\mathbf{${k}}$` : "Une seule bande pour commencer."); } }];

export const intro = {
  pourquoi: "Plie une feuille en deux, puis encore en deux, puis encore... Au bout de 6 plis, tu as 64 épaisseurs ! Quand on multiplie toujours par le même nombre, ça grandit très vite. Pour l'écrire vite, on a inventé une petite écriture.",
  savoir: ["connaître les carrés jusqu'à 12 ;", "comprendre l'écriture $2^5$ ;", "calculer un carré ou un cube dans une expression."],
  avant: ["Les tables de multiplication.", "Priorités : parenthèses, puis × et ÷, puis + et −."],
};
export const etapes = [
  ...partie("1. Le carré d'un nombre", [
    { titre: "Un vrai carré", ...E("Change le côté du carré et compte les carreaux.", car, but("Trouve le carré qui contient **49** carreaux.", (s) => s.n === 7, { n: 7 }, "7 lignes de 7. On écrit $7^2 = 7 \\times 7 = 49$.")) },
    cours("L'écriture", "$7^2$ se lit « **7 au carré** ». Cela veut dire $7 \\times 7$.\n\nLe petit 2 en haut dit combien de fois on écrit le 7.\n\nAttention : $7^2$, ce n'est **pas** $7 \\times 2$."),
    { titre: "Les carrés à connaître", ...E("", null, paires("Associe.", [["$6^2$", "36"], ["$8^2$", "64"], ["$9^2$", "81"], ["$11^2$", "121"], ["$12^2$", "144"]], "Les carrés de 0 à 12 sont : 0, 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.")) },
    { titre: "À l'envers", ...E("Un jardin carré a une aire de 100 m².", null, nombre("Combien mesure son côté ?", 10, "$10 \\times 10 = 100$.", { u: "m", i: "Quel nombre, multiplié par lui-même, donne 100 ?" })) },
  ]),
  ...partie("2. Le cube et les autres", [
    cours("Au cube", "$5^3$ se lit « **5 au cube** » : $5 \\times 5 \\times 5 = 125$.\n\nC'est le nombre de petits cubes dans un grand cube de côté 5.\n\n$10^3 = 10 \\times 10 \\times 10 = 1\\,000$."),
    { titre: "Les plis", ...E("À chaque pli, le nombre de bandes **double**.", cel, but("Obtiens **32** bandes.", (s) => s.n === 5, { n: 5 }, "$2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$. On écrit $2^5$, et on lit « 2 puissance 5 ».")) },
    { titre: "À toi", ...E("", null, paires("Associe.", [["$2^3$", "8"], ["$3^2$", "9"], ["$3^3$", "27"], ["$2^4$", "16"], ["$2 \\times 3$", "6"]], "$2^3 = 2 \\times 2 \\times 2 = 8$ et $3^2 = 3 \\times 3 = 9$ : on ne peut pas échanger les deux nombres.")) },
  ]),
  ...partie("3. Dans un calcul", [
    cours("Une priorité de plus", "Les carrés et les cubes se calculent **avant** les multiplications.\n\nParenthèses, puis **carrés et cubes**, puis × et ÷, puis + et −.\n\n$2 \\times 5^2 = 2 \\times 25 = 50$. Seul le 5 est au carré."),
    { titre: "À toi", ...E("", null, nombre("$3 \\times 4^2 - 8$", 40, "$4^2 = 16$, puis $3 \\times 16 = 48$, puis $48 - 8 = 40$.", { i: "D'abord le carré." })) },
    { titre: "Avec des parenthèses", ...E("", null, choix("$(2 + 3)^2 =$ ?", ["25", "13", "10"], 0, "D'abord la parenthèse : $5^2 = 25$. Et $2^2 + 3^2 = 13$ : ce n'est pas pareil !")) },
  ]),
];
export const defi = [E("**Défi.** Une rumeur : chaque minute, le nombre de personnes au courant **double**. Au départ, une seule personne sait.", null, nombre("Après combien de minutes 64 personnes sont-elles au courant ?", 6, "1, 2, 4, 8, 16, 32, 64 : 6 doublements, $2^6 = 64$.", { u: "min" }))];
export const fiche = {
  idee: "$7^2 = 7 \\times 7$ et $5^3 = 5 \\times 5 \\times 5$ : une écriture courte pour une multiplication répétée.",
  cours: [["Carrés", "0, 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144"], ["Cubes", "$2^3 = 8$, $3^3 = 27$, $5^3 = 125$, $10^3 = 1\\,000$"], ["Puissances de 2", "2, 4, 8, 16, 32, 64"], ["Priorité", "Les puissances avant les multiplications."]],
  methodes: [["Calculer $3 \\times 4^2 - 8$", ["$4^2 = 16$", "$3 \\times 16 = 48$", "$48 - 8 = 40$"], ""]],
  pieges: [["$7^2 = 14$", "$7 \\times 7 = 49$"], ["$2 \\times 5^2 = 100$", "Seul 5 est au carré : 50."], ["$(2 + 3)^2 = 2^2 + 3^2$", "25 et 13 : faux."]],
  test: [["$9^2$ ?", "81"], ["$4^3$ ?", "64"], ["$10 - 3^2$ ?", "1"]],
};
export const cartes = [
  formule("Que veut dire $7^2$ ? Et $5^3$ ?", "$7 \\times 7 = 49$\n$5 \\times 5 \\times 5 = 125$"),
  formule("Les carrés de 0 à 12", "0, 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144"),
  formule("$2^1$ à $2^6$", "2, 4, 8, 16, 32, 64"),
  formule("$2 \\times 5^2 =$ ?", "$2 \\times 25 = 50$ : le carré d'abord"),
];
export const retenir = ["$7^2 = 7 \\times 7$, pas $7 \\times 2$.", "Les carrés et les cubes passent avant les multiplications."];
export const labo = car;
