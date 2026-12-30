import { r, E, choix, nombre, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { V, B, G, O, R, TRAIT, ENCRE, FOND, NOIR } from "./outils.js";


const rangs = (N0 = 12) => ["libre", { w: 360, h: 150, init: { N: N0, d: 5 }, curseurs: { N: { nom: "Carreaux", min: 2, max: 30 }, d: { nom: "Par ligne", min: 1, max: 12 } }, dessine: (sc, s, x) => {
  const reste = s.N % s.d, lig = Math.ceil(s.N / s.d), t = Math.min(26, 140 / lig, 340 / s.d), x0 = 180 - s.d * t / 2;
  for (let i = 0; i < s.N; i++) { const l = Math.floor(i / s.d), dern = reste && l === lig - 1; sc.rect(x0 + (i % s.d) * t + 1, 4 + l * t + 1, t - 2, t - 2, dern ? R : G, { rx: 3 }); }
  x.lire(reste ? `$${s.N} = ${s.d} \\times ${Math.floor(s.N / s.d)} + ${reste}$ : il reste ${reste}, le rectangle n'est pas complet` : `$${s.N} = ${s.d} \\times ${s.N / s.d}$ : ${s.d} est un diviseur de ${s.N}`);
} }];
const crible = ["libre", { w: 360, h: 160, init: { e: 0 }, boutons: [["Barrer les multiples suivants", (s) => { s.e = Math.min(4, s.e + 1); }], ["Recommencer", (s) => { s.e = 0; }]], dessine: (sc, s, x) => {
  const P = [2, 3, 5, 7].slice(0, s.e), COL = [B, V, O, R];
  for (let n = 1; n <= 50; n++) { const i = (n - 1) % 10, j = Math.floor((n - 1) / 10), k = P.findIndex((p) => n % p === 0 && n > p), pr = s.e === 4 && n > 1 && k < 0; sc.rect(6 + i * 35, 3 + j * 31, 32, 28, pr ? G : FOND, { rx: 6, stroke: k >= 0 ? COL[k] : TRAIT }); sc.txt(22 + i * 35, 22 + j * 31, n, pr ? NOIR : k >= 0 || n === 1 ? TRAIT : ENCRE, { "font-weight": 700 }); if (k >= 0) sc.seg(11 + i * 35, 26 + j * 31, 33 + i * 35, 8 + j * 31, COL[k], { "stroke-width": 1.5 }); }
  x.lire(s.e === 0 ? "Les nombres de 1 à 50. On va barrer ceux qui se découpent." : s.e < 4 ? `On a barré les multiples de ${P.join(", ")}, sauf ${P.length > 1 ? "ces nombres eux-mêmes" : "2 lui-même"}.` : "En vert, ceux qui restent : les **nombres premiers**.");
} }];
const parite = ["libre", { w: 360, h: 90, init: { n: 7 }, curseurs: { n: { nom: "Nombre", min: 1, max: 20 } }, dessine: (sc, s, x) => {
  for (let i = 0; i < s.n; i++) sc.rond(22 + 34 * Math.floor(i / 2), 26 + 34 * (i % 2), 12, s.n % 2 && i === s.n - 1 ? O : B);
  const k = Math.floor(s.n / 2); x.lire(s.n % 2 ? `$${s.n} = 2 \\times ${k} + 1$ : un jeton est tout seul, le nombre est **impair**` : `$${s.n} = 2 \\times ${k}$ : tout le monde est par deux, le nombre est **pair**`);
} }];

export const intro = {
  pourquoi: "Peut-on ranger 24 chaises en lignes égales, sans qu'il en reste ? De combien de façons ? Derrière cette question toute simple, il y a les diviseurs, les nombres premiers, et la sécurité des cartes bancaires.",
  savoir: ["utiliser les mots multiple et diviseur ;", "reconnaître un nombre premier ;", "rendre une fraction irréductible ;", "prouver une propriété avec des lettres."],
  avant: ["Les tables de multiplication.", r`$2 \times k$ s'écrit $2k$.`],
};
export const etapes = [
  ...partie("1. Ranger sans reste", [
    { titre: "Des lignes complètes", ...E("On range 12 carreaux en lignes. En rouge, la ligne incomplète. Change le nombre de carreaux par ligne.", rangs(), but("Range les 12 carreaux en lignes complètes, avec plus de 4 carreaux par ligne.", (s) => s.N === 12 && s.d > 4 && 12 % s.d === 0, { N: 12, d: 6 }, r`$12 = 6 \times 2$. Avec 12 par ligne, ça marche aussi : une seule ligne.`, "Essaie 5, 6, 7...")) },
    cours("Deux mots pour la même chose", r`$12 = 6 \times 2$, avec des nombres entiers. On peut le dire de deux façons :` + "\n\n" + "12 est un **multiple** de 6 : il est dans la table de 6.\n\n6 est un **diviseur** de 12 : on peut partager 12 en 6 sans reste.\n\nUn repère : pour un nombre positif, le multiple est le plus grand des deux, ou ils sont égaux."),
    { titre: "À toi", ...E("", null, choix("Quelle phrase est vraie ?", ["35 est un multiple de 7", "35 est un diviseur de 7", "7 est un multiple de 35"], 0, r`$35 = 7 \times 5$. Et 7 est un diviseur de 35.`)) },
    { titre: "Tous les diviseurs", ...E(r`On les cherche deux par deux : $24 = 1 \times 24 = 2 \times 12 = 3 \times 8 = 4 \times 6$.`, rangs(24), nombre("Combien 24 a-t-il de diviseurs positifs ?", 8, "1, 2, 3, 4, 6, 8, 12 et 24. Après $4 \\times 6$, on retombe sur les mêmes : on s'arrête.", { i: "Compte les nombres qui apparaissent dans les quatre produits." })) },
    { titre: "Sans poser la division", ...E("Des raccourcis à connaître :\n\nPar 2 : le nombre finit par 0, 2, 4, 6 ou 8.\n\nPar 5 : il finit par 0 ou 5.\n\nPar 3 : la **somme de ses chiffres** est dans la table de 3. Pour 471 : $4 + 7 + 1 = 12$, donc oui.", null, tri("Multiple de 3 ?", ["Oui", "Non"], [["$123$", 0], ["$250$", 1], ["$702$", 0], ["$43$", 1]], "$1 + 2 + 3 = 6$, oui. $2 + 5 + 0 = 7$, non. $7 + 0 + 2 = 9$, oui. $4 + 3 = 7$, non.")) },
  ]),
  ...partie("2. Pair, impair, et des lettres", [
    { titre: "Par deux", ...E("Range les jetons deux par deux et change le nombre.", parite, choix("Comment écrire **n'importe quel** nombre impair ?", ["$2k + 1$, avec $k$ entier", "$2k$, avec $k$ entier", "$k + 1$, avec $k$ entier"], 0, "$k$ est le nombre de paires. Il reste toujours un jeton seul : + 1.")) },
    exemple("Une vraie preuve", "Montrer que la somme de deux multiples de 7 est toujours un multiple de 7. Des exemples ne suffisent pas : il y en a une infinité. On utilise des lettres.", [["Premier nombre : $7k$. Second nombre : $7m$", "Un multiple de 7, c'est 7 fois un entier. On prend deux lettres différentes, car les nombres peuvent être différents."], ["$7k + 7m$", "On fait la somme."], ["$7(k + m)$", "On met 7 en facteur."], ["$k + m$ est un entier, donc c'est un multiple de 7", "C'est bien 7 fois un entier. C'est prouvé pour tous les cas d'un coup."]]),
    { titre: "Le carré d'un impair", ...E("On veut montrer que le carré d'un nombre impair est impair.", null, pas("On part d'un nombre impair.", [["Le nombre s'écrit...", [["$2k + 1$", true], ["$2k$", false, "Ça, c'est un nombre pair."]], "Traduis « impair »."], ["$(2k + 1)^2$", [["$4k^2 + 4k + 1$", true], ["$4k^2 + 1$", false, "Il manque le double produit."]], "Développe."], ["$4k^2 + 4k + 1$", [["$2(2k^2 + 2k) + 1$", true], ["$2(4k^2 + 4k) + 1$", false, "Quand on sort le 2, les nombres dedans sont divisés par 2."]], "Fais apparaître « 2 fois un entier, plus 1 »."]], "C'est 2 fois un entier, plus 1 : le carré est impair.", "")) },
  ]),
  ...partie("3. Les nombres premiers", [
    { titre: "Ceux qui résistent", ...E("Certains nombres ne se rangent qu'en une seule ligne. Barre les multiples de 2, puis de 3, de 5 et de 7.", crible, choix("Lequel reste après avoir tout barré ?", ["$29$", "$27$", "$49$"], 0, r`$27 = 3 \times 9$ et $49 = 7 \times 7$ sont barrés. 29 ne se découpe pas.`)) },
    cours("Définition", "Un nombre **premier** est un entier qui a exactement **deux** diviseurs : 1 et lui-même.\n\nLes premiers : 2, 3, 5, 7, 11, 13, 17, 19, 23, 29...\n\n**1 n'est pas premier** : il n'a qu'un seul diviseur. **2 est premier** : c'est le seul qui soit pair."),
    { titre: "À toi", ...E("", null, tri("Premier ou pas ?", ["Premier", "Pas premier"], [["$13$", 0], ["$21$", 1], ["$1$", 1], ["$2$", 0], ["$51$", 1]], r`$21 = 3 \times 7$ et $51 = 3 \times 17$ : pour 51, la somme des chiffres vaut 6.`)) },
  ]),
  ...partie("4. Simplifier une fraction", [
    exemple("Tout découper en nombres premiers", r`Simplifier $\dfrac{84}{60}$.`, [[r`$84 = 2 \times 2 \times 3 \times 7$`, "On divise par 2 tant qu'on peut, puis par 3, puis par 5, puis par 7."], [r`$60 = 2 \times 2 \times 3 \times 5$`, "Pareil pour le bas."], [r`$\dfrac{2 \times 2 \times 3 \times 7}{2 \times 2 \times 3 \times 5}$`, "On écrit la fraction avec ces produits."], [r`$\dfrac{84}{60} = \dfrac{7}{5}$`, r`On simplifie les facteurs communs. On ne peut plus rien faire : la fraction est **irréductible**.`]]),
    { titre: "À toi", ...E(r`$90 = 2 \times 3 \times 3 \times 5$ et $126 = 2 \times 3 \times 3 \times 7$.`, null, choix(r`Écris $\dfrac{90}{126}$ sous forme irréductible.`, [r`$\dfrac{5}{7}$`, r`$\dfrac{15}{21}$`, r`$\dfrac{45}{63}$`], 0, r`On simplifie par $2 \times 3 \times 3 = 18$.`, { 1: "On peut encore diviser par 3.", 2: "On peut encore diviser par 9." })) },
  ]),
];
export const defi = [E("**Défi.** Pour savoir si un nombre est premier, on essaie de le diviser par 2, 3, 5, 7, 11... On peut s'arrêter dès que le diviseur, multiplié par lui-même, dépasse le nombre.", null, choix("$91$ est-il premier ?", [r`Non, $91 = 7 \times 13$`, "Oui", r`Non, $91 = 3 \times 31$`], 0, r`On teste 2, 3, 5, puis 7 : $7 \times 13 = 91$. Sans cela, on se serait arrêté à 11, car $11 \times 11 = 121$.`))];
export const fiche = {
  idee: "Un diviseur partage un nombre sans reste. Un nombre premier n'a que deux diviseurs, 1 et lui-même.",
  cours: [["Multiple et diviseur", r`$a = b \times k$ avec $k$ entier : $a$ est un multiple de $b$, et $b$ est un diviseur de $a$.`], ["Pair, impair", "Pair : $2k$. Impair : $2k + 1$. ($k$ entier)"], ["Nombre premier", "Exactement deux diviseurs positifs. 2, 3, 5, 7, 11, 13, 17, 19, 23... Et 1 n'est pas premier."], ["Critères", "Par 2 : dernier chiffre pair. Par 5 : finit par 0 ou 5. Par 3 : somme des chiffres multiple de 3."]],
  methodes: [["Rendre une fraction irréductible", ["Décompose le haut et le bas en nombres premiers.", "Simplifie les facteurs communs.", "Multiplie ce qui reste."], r`$\dfrac{84}{60} = \dfrac{2 \times 2 \times 3 \times 7}{2 \times 2 \times 3 \times 5} = \dfrac{7}{5}$`], ["Prouver qu'un nombre est un multiple de $a$", ["Traduis l'énoncé avec des lettres.", "Calcule.", r`Mets $a$ en facteur : il faut arriver à $a \times$ (un entier).`], "$7k + 7m = 7(k + m)$"]],
  pieges: [["Dire que 1 est premier.", "Il n'a qu'un diviseur."], ["Prouver avec un exemple.", "Un exemple ne prouve rien pour tous les nombres. Il faut des lettres."], ["Utiliser la même lettre pour deux nombres différents.", "$7k$ et $7m$, pas $7k$ et $7k$."]],
  test: [["Les diviseurs de 18 ?", "1, 2, 3, 6, 9, 18"], ["57 est-il premier ?", r`Non : $5 + 7 = 12$, et $57 = 3 \times 19$.`], ["Écris un nombre impair avec la lettre $k$.", "$2k + 1$"]],
};
export const cartes = [
  formule("Que veut dire « $a$ est un multiple de $b$ » ?", r`$a = b \times k$ avec $k$ entier`),
  formule("Écriture d'un nombre pair, d'un nombre impair", "Pair : $2k$\nImpair : $2k + 1$"),
  formule("Qu'est-ce qu'un nombre premier ?", "Un entier qui a exactement deux diviseurs : 1 et lui-même\n2, 3, 5, 7, 11, 13..."),
  formule("Comment voir qu'un nombre est multiple de 3 ?", "La somme de ses chiffres est un multiple de 3"),
  methode("Rendre une fraction irréductible", ["Je décompose le haut et le bas en nombres premiers", "Je simplifie les facteurs communs", "Je multiplie ce qui reste"]),
  methode("Prouver que la somme de deux multiples de 7 est un multiple de 7", ["J'écris les nombres $7k$ et $7m$", "$7k + 7m = 7(k + m)$", "$k + m$ est entier, donc c'est un multiple de 7"]),
];
export const retenir = [r`$a = b \times k$ : $a$ est un multiple de $b$, $b$ est un diviseur de $a$.`, "Pair : $2k$. Impair : $2k + 1$.", "Un nombre premier a exactement deux diviseurs. 1 n'est pas premier."];
export const labo = crible;
