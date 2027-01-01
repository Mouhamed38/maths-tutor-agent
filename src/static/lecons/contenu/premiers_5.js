import { E, choix, nombre, but, tri, paires, partie, exemple, cours, formule, methode } from "../dsl.js";
import { V, B, G, O, R, TRAIT, NOIR } from "./outils.js";


const rects = ["libre", { w: 360, h: 190, init: { n: 12, l: 1 }, curseurs: { n: { nom: "Nombre de carreaux", min: 2, max: 30 }, l: { nom: "Nombre de lignes", min: 1, max: 6 } }, dessine: (sc, s, x) => { const c = Math.ceil(s.n / s.l), e = Math.min(27, 340 / c), ok = s.n % s.l === 0, o = 180 - c * e / 2; for (let i = 0; i < s.n; i++) sc.rect(o + e * (i % c) + 1, 14 + e * Math.floor(i / c), e - 2, e - 2, ok ? V : TRAIT, { rx: 3 }); x.lire(ok ? `$${s.n} = ${s.l} \\times ${s.n / s.l}$ : rectangle complet` : `${s.n} carreaux sur ${s.l} lignes : il en manque, ce n'est pas un rectangle`); } }];
const crible = ["libre", { w: 360, h: 180, init: { k: 0 }, curseurs: { k: { nom: "Barrer", min: 0, max: 3, fmt: (v) => ["rien", "table de 2", "puis de 3", "puis de 5"][v] } }, dessine: (sc, s, x) => { const P = [2, 3, 5].slice(0, s.k); let r = 0; for (let n = 1; n <= 30; n++) { const i = (n - 1) % 10, j = Math.floor((n - 1) / 10), b = P.find((p) => n % p === 0 && n !== p), un = n === 1; if (!b && !un) r++; sc.rect(6 + 35 * i, 10 + 52 * j, 32, 44, un || b ? "#171a2e" : s.k === 3 ? G : V, { rx: 6 }); sc.txt(22 + 35 * i, 38 + 52 * j, n, un || b ? TRAIT : NOIR, { "font-weight": 700, "font-size": 16 }); if (b) sc.seg(10 + 35 * i, 50 + 52 * j, 34 + 35 * i, 14 + 52 * j, [O, B, R][[2, 3, 5].indexOf(b)], { "stroke-width": 2 }); } x.lire(s.k === 3 ? `Il reste **${r}** nombres : les nombres premiers jusqu'à 30.` : "On barre les multiples, mais pas le nombre lui-même."); } }];

export const intro = {
  pourquoi: "Avec 12 carreaux, tu peux faire plusieurs rectangles différents. Avec 13 carreaux, un seul : une longue ligne. Les nombres comme 13 s'appellent des nombres premiers. Ils servent même à protéger les messages secrets sur internet !",
  savoir: ["trouver tous les diviseurs d'un nombre ;", "reconnaître les nombres premiers jusqu'à 30 ;", "décomposer un nombre."],
  avant: ["Divisible : la division tombe juste, reste 0.", "Critères de divisibilité par 2, 3, 5, 9 et 10."],
};
export const etapes = [
  ...partie("1. Les diviseurs", [
    { titre: "Des rectangles", ...E("On range 12 carreaux en lignes égales. Essaie tous les nombres de lignes.", rects, but("Fais un rectangle avec **3** lignes et 12 carreaux.", (s) => s.n === 12 && s.l === 3, { n: 12, l: 3 }, "$12 = 3 \\times 4$. On dit que 3 et 4 sont des **diviseurs** de 12.")) },
    cours("Diviseur et multiple", "Dans $12 = 3 \\times 4$ :\n\n3 et 4 sont des **diviseurs** de 12 ;\n\n12 est un **multiple** de 3 et de 4.\n\nPour trouver **tous** les diviseurs, on cherche par paires : $1 \\times 12$, $2 \\times 6$, $3 \\times 4$. Ensuite, on retombe sur les mêmes. Les diviseurs de 12 sont 1, 2, 3, 4, 6 et 12."),
    { titre: "À toi", ...E("Cherche par paires : $1 \\times 18$, $2 \\times \\ldots$", null, nombre("Combien 18 a-t-il de diviseurs ?", 6, "$1 \\times 18$, $2 \\times 9$, $3 \\times 6$ : 1, 2, 3, 6, 9 et 18.", { i: "Trouve trois paires." })) },
    { titre: "Critères", ...E("", null, tri("Le nombre est-il un multiple de 3 ?", ["Oui", "Non"], [["48", 0], ["52", 1], ["111", 0], ["203", 1]], "Somme des chiffres : $4 + 8 = 12$ et $1 + 1 + 1 = 3$ sont dans la table de 3.")) },
  ]),
  ...partie("2. Les nombres premiers", [
    { titre: "Un seul rectangle", ...E("Essaie maintenant avec **13** carreaux.", rects, choix("Combien de lignes sont possibles ?", ["1 (ou 13)", "2", "3"], 0, "13 n'a que deux diviseurs : 1 et lui-même. C'est un **nombre premier**.")) },
    { titre: "Le grand tri", ...E("Barre les multiples de 2, puis de 3, puis de 5. Ce qui reste n'est dans aucune table.", crible, but("Barre tout ce qu'on peut.", (s) => s.k === 3, { k: 3 }, "Il reste 2, 3, 5, 7, 11, 13, 17, 19, 23 et 29. Ce sont les dix nombres premiers jusqu'à 30, à connaître par cœur.")) },
    { titre: "Et 1 ?", ...E("Un nombre premier a **exactement deux** diviseurs.", null, choix("1 est-il premier ?", ["Non, il n'a qu'un seul diviseur", "Oui"], 0, "1 n'est divisible que par 1. Et 2 est le seul nombre premier pair.")) },
    { titre: "Attention aux imposteurs", ...E("", null, tri("Range ces nombres.", ["Premier", "Pas premier"], [["17", 0], ["21", 1], ["27", 1], ["29", 0], ["9", 1]], "$21 = 3 \\times 7$, $27 = 3 \\times 9$, $9 = 3 \\times 3$. Être impair ne suffit pas !")) },
  ]),
  ...partie("3. Décomposer", [
    exemple("Casser en morceaux", "Décomposer 60 en produit de nombres premiers", [["$60 = 2 \\times 30$", "60 est pair : on sort un 2."], ["$60 = 2 \\times 2 \\times 15$", "30 aussi est pair."], ["$60 = 2 \\times 2 \\times 3 \\times 5$", "15 est dans la table de 3. Il ne reste que des nombres premiers : c'est fini."]]),
    { titre: "À toi", ...E("", null, paires("Associe.", [["$18$", "$2 \\times 3 \\times 3$"], ["$20$", "$2 \\times 2 \\times 5$"], ["$30$", "$2 \\times 3 \\times 5$"], ["$28$", "$2 \\times 2 \\times 7$"]], "On divise par 2 tant qu'on peut, puis par 3, puis par 5...")) },
    { titre: "Partager équitablement", ...E("Un fleuriste a 18 roses et 12 tulipes. Il fait des bouquets **tous identiques**, sans fleur restante.", null, nombre("Combien de bouquets peut-il faire **au maximum** ?", 6, "Il faut un diviseur de 18 **et** de 12. Le plus grand est 6 : 3 roses et 2 tulipes par bouquet.", { i: "Diviseurs de 12 : 1, 2, 3, 4, 6, 12. Lesquels divisent 18 ?" })) },
  ]),
];
export const defi = [E("**Défi.** Je suis un nombre premier plus petit que 30. La somme de mes deux chiffres est 11.", null, nombre("Qui suis-je ?", 29, "$2 + 9 = 11$, et 29 est premier."))];
export const fiche = {
  idee: "Un nombre premier a exactement deux diviseurs : 1 et lui-même.",
  cours: [["Premiers jusqu'à 30", "2, 3, 5, 7, 11, 13, 17, 19, 23, 29"], ["Diviseur, multiple", "$12 = 3 \\times 4$ : 3 divise 12, et 12 est un multiple de 3."], ["Décomposition", "Tout nombre se casse en produit de nombres premiers : $60 = 2 \\times 2 \\times 3 \\times 5$."]],
  methodes: [["Trouver tous les diviseurs", ["Écris les paires : $1 \\times n$, $2 \\times ...$, $3 \\times ...$", "Arrête-toi quand tu retombes sur une paire déjà vue."], "12 : 1, 2, 3, 4, 6, 12"], ["Décomposer", ["Divise par 2 tant que possible.", "Puis par 3, par 5, par 7...", "Arrête-toi quand il ne reste que des premiers."], "60"]],
  pieges: [["Croire que 1 est premier.", "Il n'a qu'un diviseur."], ["Croire que tous les impairs sont premiers.", "9, 15, 21, 27 ne le sont pas."]],
  test: [["23 est-il premier ?", "Oui"], ["Diviseurs de 15 ?", "1, 3, 5, 15"], ["Décompose 50.", "$2 \\times 5 \\times 5$"]],
};
export const cartes = [
  formule("Qu'est-ce qu'un nombre premier ?", "Un nombre qui a exactement deux diviseurs : 1 et lui-même"),
  formule("Les 10 nombres premiers jusqu'à 30", "2, 3, 5, 7, 11, 13, 17, 19, 23, 29"),
  methode("Trouver tous les diviseurs d'un nombre", ["Je cherche par paires : $1 \\times ...$, $2 \\times ...$", "Je m'arrête quand une paire revient"]),
  methode("Décomposer 60 en produit de nombres premiers", ["$2 \\times 30$", "$2 \\times 2 \\times 15$", "$2 \\times 2 \\times 3 \\times 5$"]),
];
export const retenir = ["Premier : exactement deux diviseurs.", "1 n'est pas premier, 2 l'est.", "On cherche les diviseurs par paires."];
export const labo = crible;
