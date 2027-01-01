import { r, E, choix, nombre, but, tri, pas, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { B, O, R, DOUX, NOIR, cases } from "./outils.js";


const lec = (s) => `**${s.sel.length}** issue${s.sel.length > 1 ? "s" : ""} sur 36`;
const des = []; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) des.push(i + j);
const idx = (f) => des.map((v, i) => (f(v) ? i : -1)).filter((i) => i >= 0);
const arb = ["libre", { w: 360, h: 210, init: { c: -1 }, choix: "c", boutons: [["RR", 0], ["RB", 1], ["BR", 2], ["BB", 3]], dessine: (sc, s, x) => { const p = [.6, .4], N = ["R", "B"], C = [R, B], u = [[130, 55], [130, 155]], f = [[260, 25], [260, 80], [260, 130], [260, 185]]; for (let i = 0; i < 2; i++) { const on = Math.floor(s.c / 2) === i && s.c >= 0; sc.seg(25, 105, u[i][0] - 14, u[i][1], on ? O : DOUX, { "stroke-width": on ? 4 : 1.5 }); sc.txt(65, i ? 148 : 68, fr(p[i]), on ? O : DOUX, { "font-weight": 700 }); for (let j = 0; j < 2; j++) { const k = 2 * i + j, v = s.c === k; sc.seg(u[i][0] + 14, u[i][1], f[k][0] - 14, f[k][1], v ? O : DOUX, { "stroke-width": v ? 4 : 1.5 }); sc.txt(195, (u[i][1] + f[k][1]) / 2 + (j ? 16 : -8), fr(p[j]), v ? O : DOUX, { "font-weight": 700 }); sc.rond(...f[k], 13, C[j]); sc.txt(f[k][0], f[k][1] + 5, N[j], NOIR, { "font-weight": 700 }); if (v) sc.txt(312, f[k][1] + 5, fr(Math.round(100 * p[i] * p[j]) / 100), O, { "font-weight": 700 }); } sc.rond(...u[i], 13, C[i]); sc.txt(u[i][0], u[i][1] + 5, N[i], NOIR, { "font-weight": 700 }); } x.lire(s.c < 0 ? "Choisis un chemin." : `$${fr(p[Math.floor(s.c / 2)])} \\times ${fr(p[s.c % 2])} = ${fr(Math.round(100 * p[Math.floor(s.c / 2)] * p[s.c % 2]) / 100)}$`); } }];

export const intro = {
  pourquoi: "Tu lances deux dés. Parier sur une somme de 7 ou de 12 : c'est pareil ? Pas du tout. Quand une expérience se fait en **deux étapes**, il faut compter tous les cas avec méthode.",
  savoir: ["utiliser un tableau à double entrée ;", "utiliser un arbre ;", "calculer une probabilité à deux épreuves."],
  avant: ["Probabilité : issues qui conviennent ÷ toutes les issues.", "Contraire : $1 - P(A)$."],
};
export const etapes = [
  ...partie("1. Deux dés, un tableau", [
    { titre: "Toutes les sommes", ...E("Chaque ligne est un résultat du premier dé, chaque colonne un résultat du deuxième. La case contient la somme. Il y a $6 \\times 6 = 36$ cases, toutes avec la même chance.", ["issues", { issues: des, cols: 6, lecture: lec }], but("Touche toutes les cases où la somme vaut **7**.", (s) => [...s.sel].sort((a, b) => a - b).join() === idx((v) => v === 7).join(), { sel: idx((v) => v === 7) }, r`6 cases sur 36 : $\dfrac{6}{36} = \dfrac{1}{6}$. Pour 12, une seule case : $\dfrac{1}{36}$. Le 7 est six fois plus probable !`)) },
    { titre: "Au moins 10", ...E("« Au moins 10 » veut dire 10, 11 ou 12.", ["issues", { issues: des, cols: 6, lecture: lec }], choix("Quelle est la probabilité d'obtenir au moins 10 ?", [r`$\dfrac{1}{6}$`, r`$\dfrac{3}{11}$`, r`$\dfrac{1}{12}$`], 0, r`3 cases pour 10, 2 pour 11, 1 pour 12 : $\dfrac{6}{36} = \dfrac{1}{6}$.`, { 1: "Les 11 sommes n'ont pas la même chance : compte les cases." })) },
    { titre: "Un tableau d'effectifs", ...E("Dans un collège de 200 élèves, 120 sont demi-pensionnaires. Parmi eux, 45 font de l'anglais renforcé. Parmi les externes, 15 en font.", null, pas("On choisit un élève au hasard.", [["Combien font de l'anglais renforcé ?", [["60", true], ["45", false, "Ajoute les externes."]], "$45 + 15$."], ["Probabilité d'en faire", [[r`$\dfrac{60}{200} = 0,3$`, true], [r`$\dfrac{60}{120} = 0,5$`, false, "On choisit parmi les 200 élèves."]], "Sur tous les élèves."]], "La probabilité est 0,3.", "")) },
  ]),
  ...partie("2. L'arbre", [
    { titre: "Suivre un chemin", ...E("Un sac contient 6 rouges et 4 bleues. On tire une boule, on la **remet**, puis on tire encore. Chaque chemin est une issue.", arb, but("Affiche le chemin **rouge puis bleu**.", (s) => s.c === 1, { c: 1 }, "$0,6 \\times 0,4 = 0,24$. Le long d'un chemin, on **multiplie**.")) },
    cours("Deux règles", "**Le long** d'un chemin : on **multiplie** les probabilités.\n\nPourquoi ? Sur 100 parties, 60 commencent par rouge. Parmi ces 60, il y en a 40 % qui continuent par bleu : 24.\n\n**Entre** plusieurs chemins qui conviennent : on **additionne**.\n\nLes branches qui partent d'un même point ont toujours une somme de 1."),
    { titre: "Une de chaque couleur", ...E("Même sac. L'ordre n'a pas d'importance.", arb, nombre("Quelle est la probabilité d'avoir une rouge et une bleue ?", .48, "RB : 0,24. BR : 0,24. On additionne : 0,48.", { i: "Deux chemins conviennent." })) },
  ]),
  ...partie("3. Aller plus vite", [
    { titre: "Au moins une", ...E("Même sac. On veut **au moins une** rouge.", null, choix("Quel est le calcul le plus rapide ?", ["$1 - 0,4 \\times 0,4 = 0,84$", "$0,6 + 0,6 = 1,2$", "$0,6 \\times 0,6 = 0,36$"], 0, "Le contraire de « au moins une rouge » est « aucune rouge », donc deux bleues : 0,16.", { 1: "Une probabilité ne dépasse jamais 1.", 2: "Ça, c'est **deux** rouges." })) },
    { titre: "Quel outil ?", ...E("", null, tri("Tableau ou arbre ?", ["Plutôt un tableau", "Plutôt un arbre"], [["Somme de deux dés", 0], ["Trois lancers de pièce", 1], ["Filles et garçons, sportifs ou non", 0], ["Deux tirages avec des probabilités différentes", 1]], "Les deux peuvent marcher. Le tableau est pratique quand toutes les cases ont la même chance, l'arbre quand il y a plusieurs étapes.")) },
  ]),
];
export const defi = [E("**Défi.** On lance une pièce équilibrée trois fois.", null, nombre("Quelle est la probabilité d'avoir au moins un pile ? (en décimal)", .875, r`Aucun pile : $\dfrac{1}{2} \times \dfrac{1}{2} \times \dfrac{1}{2} = 0,125$. Donc $1 - 0,125 = 0,875$.`, { i: "Passe par le contraire." }))];
export const fiche = {
  idee: "Deux étapes : on compte tous les cas avec un tableau ou un arbre.",
  cours: [["Tableau", "Une case par issue. Deux dés : 36 cases."], ["Arbre", "Le long d'un chemin : ×. Entre les chemins : +."], ["Au moins un", "1 - probabilité d'aucun."]],
  methodes: [["Calculer avec un arbre", ["Dessine les étapes et écris les probabilités.", "Repère les chemins qui conviennent.", "Multiplie le long de chacun.", "Additionne."], "$0,24 + 0,24 = 0,48$"]],
  pieges: [["Croire que toutes les sommes de deux dés ont la même chance.", "7 est bien plus fréquent que 12."], ["Oublier un chemin.", "RB **et** BR."], ["Additionner le long d'un chemin.", "On multiplie."]],
  test: [["Deux 6 avec deux dés ?", r`$\dfrac{1}{36}$`], ["Deux piles de suite ?", "0,25"], ["Contraire de « au moins un » ?", "« aucun »"]],
};
export const cartes = [
  formule("Sur un arbre, le long d'un chemin", "On multiplie les probabilités"),
  formule("Sur un arbre, avec plusieurs chemins qui conviennent", "On additionne leurs probabilités"),
  formule("Probabilité d'« au moins un »", "$1 - P(\\text{aucun})$"),
  formule("Deux dés : combien d'issues ?", "$6 \\times 6 = 36$"),
  methode("Expérience à deux épreuves", ["Je fais un arbre ou un tableau", "Je repère tout ce qui convient", "Je multiplie le long, j'additionne entre"]),
];
export const retenir = ["Le long d'un chemin : on multiplie.", "Entre les chemins : on additionne.", "« Au moins un » : pense au contraire."];
export const labo = arb;
