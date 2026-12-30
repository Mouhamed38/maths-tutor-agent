import { r, E, choix, nombre, but, tri, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { B, G, O, DOUX, plus } from "./outils.js";
const pente = ["repere", { x: [-3, 3], y: [-1, 8], h: 310, courbes: [{ f: Math.exp }], points: [{ nom: "k", x: 0, y: 1, axe: "y", etiq: "", pas: 1, c: G }], plus: (d, s) => { const k = s.k.y; if (k > 0) { d.seg(0, k, Math.log(k), k, G, { "stroke-dasharray": "5 4", "stroke-width": 2 }); d.seg(Math.log(k), k, Math.log(k), 0, O, { "stroke-dasharray": "5 4", "stroke-width": 2 }); d.pt(Math.log(k), 0, "", O); } }, lecture: (s) => s.k.y > 0 ? r`$\mathrm e^x = ${s.k.y}$ pour $x = \ln ${s.k.y} ${s.k.y === 1 ? "= 0" : r`\approx ${fr(Math.log(s.k.y))}`}$` : r`$\mathrm e^x = ${s.k.y}$ : aucune solution` }];
const regle = ["libre", { w: 350, h: 150, init: { a: 2, b: 3 }, curseurs: { a: { nom: "$a$", min: 1, max: 6 }, b: { nom: "$b$", min: 1, max: 6 } }, dessine: (sc, s, x) => {
  const L = 88, X = (v) => 15 + L * Math.log(v); sc.seg(15, 105, 340, 105, DOUX); for (const v of [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 18, 20, 24, 30, 36]) { sc.seg(X(v), 100, X(v), 110, DOUX); if (v < 9 || [10, 12, 18, 24, 36].includes(v)) sc.txt(X(v), 126, v, v === s.a * s.b ? O : DOUX, { "font-size": 11 }); }
  sc.rect(15, 78, X(s.a) - 15, 16, B, { rx: 3 }); sc.rect(X(s.a), 78, X(s.b) - 15, 16, G, { rx: 3 }); sc.seg(X(s.a * s.b), 60, X(s.a * s.b), 105, O, { "stroke-width": 2 }); sc.txt(X(s.a * s.b), 50, `${s.a} × ${s.b} = ${s.a * s.b}`, O, { "font-weight": 700, "text-anchor": s.a * s.b > 20 ? "end" : "middle" });
  x.lire(r`$\ln ${s.a} + \ln ${s.b} = \ln ${s.a * s.b}$`);
} }];

export const intro = {
  pourquoi: r`Un placement gagne 5 % par an. Au bout de combien d'années aura-t-il doublé ? L'inconnue est dans l'**exposant** : $1,05^n = 2$. Pour la faire descendre, il faut un nouvel outil, le logarithme.`,
  savoir: [r`comprendre $\ln$ ;`, "utiliser ses règles de calcul ;", "résoudre des équations et trouver un exposant."],
  avant: [r`$\mathrm e \approx 2,718$ est un nombre. $\mathrm e^0 = 1$, $\mathrm e^1 = \mathrm e$, et $\mathrm e^x$ est toujours positif.`, r`$\mathrm e^a \times \mathrm e^b = \mathrm e^{a+b}$`],
};
export const etapes = [
  ...partie("1. La question à l'envers", [
    { titre: "Remonter l'exponentielle", ...E(r`D'habitude, on choisit $x$ et on calcule $\mathrm e^x$. Cette fois, on choisit la **hauteur** $k$, et on cherche $x$. Déplace le point vert.`, pente, choix("Que se passe-t-il quand $k$ est négatif ou nul ?", ["Il n'y a aucune solution", "Il y a deux solutions", "La solution est négative"], 0, r`$\mathrm e^x$ est toujours strictement positif.`)) },
    cours("Le logarithme népérien", r`Pour $k > 0$, l'unique solution de $\mathrm e^x = k$ s'appelle le **logarithme népérien** de $k$. On la note $\ln k$.` + "\n\n" + r`$$\mathrm e^x = k \iff x = \ln k$$` + "\n\n" + r`$\ln k$ répond à la question : « $\mathrm e$ puissance **combien** donne $k$ ? »` + "\n\n" + r`$\ln$ et l'exponentielle s'annulent : $\ln(\mathrm e^x) = x$ et $\mathrm e^{\ln x} = x$.`),
    { titre: "À toi", ...E(r`Demande-toi à chaque fois : $\mathrm e$ puissance combien ?`, null, paires("Associe.", [[r`$\ln 1$`, "$0$"], [r`$\ln \mathrm e$`, "$1$"], [r`$\ln \mathrm e^5$`, "$5$"], [r`$\mathrm e^{\ln 7}$`, "$7$"], [r`$\ln \dfrac{1}{\mathrm e}$`, "$-1$"]], r`$\mathrm e^0 = 1$, donc $\ln 1 = 0$. Et $\dfrac{1}{\mathrm e} = \mathrm e^{-1}$.`)) },
    { titre: "Une équation simple", ...E("", null, choix(r`Quelle est la solution de $\mathrm e^{2x} = 5$ ?`, [r`$\dfrac{\ln 5}{2}$`, r`$\ln \dfrac{5}{2}$`, r`$2 \ln 5$`], 0, r`$2x = \ln 5$, puis on divise par 2.`, { 1: r`On applique $\ln$ d'abord : $2x = \ln 5$. On divise ensuite.` })) },
  ]),
  ...partie("2. Transformer un produit en somme", [
    { titre: "Bout à bout", ...E(r`Sur cette règle, chaque nombre $v$ est placé à la distance $\ln v$ du départ. En bleu, la longueur $\ln a$. En vert, la longueur $\ln b$. Mises bout à bout, où arrivent-elles ?`, regle, but("Obtiens 24.", (s) => s.a * s.b === 24, { a: 4, b: 6 }, r`$\ln 4 + \ln 6 = \ln 24$. On additionne les longueurs, et les nombres se multiplient.`)) },
    cours("Les règles", r`$$\ln(a \times b) = \ln a + \ln b$$` + "\n\n" + r`$$\ln \dfrac{a}{b} = \ln a - \ln b$$` + "\n\n" + r`$$\ln(a^n) = n \ln a$$` + "\n\n" + r`Produit : on additionne. Quotient : on soustrait. Puissance : elle passe devant.` + "\n\n" + r`Attention : il n'y a **aucune** formule pour $\ln(a + b)$.`),
    { titre: "À toi", ...E("", null, tri("Vrai ou faux ?", ["Vrai", "Faux"], [[r`$\ln 6 = \ln 2 + \ln 3$`, 0], [r`$\ln 5 = \ln 2 + \ln 3$`, 1], [r`$\ln 8 = 3 \ln 2$`, 0], [r`$\ln \dfrac{1}{4} = -\ln 4$`, 0], [r`$\ln \sqrt 7 = \dfrac{1}{2}\ln 7$`, 0]], r`$\ln \dfrac{1}{4} = \ln 1 - \ln 4 = 0 - \ln 4$. Et une racine carrée, c'est la puissance $\dfrac{1}{2}$.`)) },
    { titre: "Regrouper", ...E("", null, pas(r`Écris $2\ln 3 + \ln 5$ avec un seul logarithme.`, [[r`$2 \ln 3 + \ln 5$`, [[r`$\ln 9 + \ln 5$`, true], [r`$\ln 6 + \ln 5$`, false, r`Le 2 devient une **puissance** : $3^2$.`]], "Rentre le 2."], [r`$\ln 9 + \ln 5$`, [[r`$\ln 45$`, true], [r`$\ln 14$`, false, "Une somme de logarithmes donne un **produit**."]], "Regroupe."]], r`$\ln 45$`, "")) },
  ]),
  ...partie("3. Résoudre une équation", [
    cours("D'abord, la condition", r`$\ln$ n'existe que pour un nombre **strictement positif**. Avant de résoudre, on écrit que ce qui est dans le $\ln$ est positif.` + "\n\nEnsuite, on utilise :\n\n" + r`$$\ln a = \ln b \iff a = b$$` + "\n\nÀ la fin, on vérifie que la solution respecte la condition."),
    { titre: "Pas à pas", ...E("", null, pas(r`Résous $\ln(2x - 4) = 0$.`, [["Condition", [["$2x - 4 > 0$, donc $x > 2$", true], ["$x > 0$", false, r`C'est ce qui est **dans** le $\ln$ qui doit être positif.`]], "Quelle est-elle ?"], [r`$\ln(2x - 4) = 0$, c'est-à-dire $\ln(2x - 4) = \ln 1$`, [["$2x - 4 = 1$", true], ["$2x - 4 = 0$", false, r`$0 = \ln 1$, donc on compare avec 1.`]], "Enlève les $\\ln$."], ["$x = 2,5$", [["Acceptée, car $2,5 > 2$", true], ["Refusée", false, "Compare avec la condition $x > 2$."]], "Vérifie."]], "$x = 2,5$", "")) },
    { titre: "Le piège de la condition", ...E(r`$\ln x + \ln(x - 3) = \ln 4$. On regroupe : $x(x - 3) = 4$, ce qui donne $x = 4$ ou $x = -1$.`, null, choix("Quelles solutions garde-t-on ?", ["$4$ seulement", "$4$ et $-1$", "$-1$ seulement"], 0, "Il faut $x > 0$ et $x - 3 > 0$, donc $x > 3$. On rejette $-1$.", { 1: r`Peut-on calculer $\ln(-1)$ ?` })) },
  ]),
  ...partie("4. Trouver un exposant", [
    exemple("Quand le capital double-t-il ?", "Il augmente de 5 % par an.", [[r`$1,05^n \geqslant 2$`, "On multiplie par 1,05 chaque année, et on veut 2 fois le départ."], [r`$\ln(1,05^n) \geqslant \ln 2$`, r`On applique $\ln$. Comme $\ln$ est croissante, le sens est conservé.`], [r`$n \ln 1,05 \geqslant \ln 2$`, "L'exposant **descend** : c'est tout l'intérêt."], [r`$n \geqslant \dfrac{\ln 2}{\ln 1,05} \approx 14,2$`, r`On divise par $\ln 1,05$, qui est positif.`], ["Au bout de 15 ans", "$n$ est un entier, et 14 ans ne suffisent pas."]]),
    { titre: "Quand ça diminue", ...E(r`Si $q < 1$, alors $\ln q$ est **négatif**. Diviser par un nombre négatif retourne l'inégalité.`, null, choix(r`Résous $0,8^n \leqslant 0,1$.`, [r`$n \geqslant \dfrac{\ln 0,1}{\ln 0,8}$`, r`$n \leqslant \dfrac{\ln 0,1}{\ln 0,8}$`, r`$n \geqslant \dfrac{0,1}{0,8}$`], 0, r`On trouve environ 10,3, donc $n \geqslant 11$. C'est logique : pour devenir petit, il faut attendre assez longtemps.`, { 1: r`Quel est le signe de $\ln 0,8$ ?` })) },
  ]),
];
export const defi = [E(r`**Défi.** $(\ln x)^2 - 3\ln x + 2 = 0$. Pose $X = \ln x$.`, null, nombre(r`Le produit des deux solutions s'écrit $\mathrm e^k$. Combien vaut $k$ ?`, 3, r`$X^2 - 3X + 2 = 0$ donne $X = 1$ ou $X = 2$, donc $x = \mathrm e$ ou $x = \mathrm e^2$. Leur produit est $\mathrm e^3$.`, { i: "Résous d'abord $X^2 - 3X + 2 = 0$." }))];
export const fiche = {
  idee: r`$\ln k$ est l'exposant qu'il faut mettre à $\mathrm e$ pour obtenir $k$.`,
  cours: [["Définition", r`Pour $k > 0$ : $\mathrm e^x = k \iff x = \ln k$. Et $\ln 1 = 0$, $\ln \mathrm e = 1$.`], ["Règles", r`$\ln(ab) = \ln a + \ln b$` + "\n\n" + r`$\ln \dfrac{a}{b} = \ln a - \ln b$` + "\n\n" + r`$\ln(a^n) = n \ln a$` + "\n\n" + r`$\ln \sqrt a = \dfrac{1}{2} \ln a$`], ["Comparer", r`$\ln a = \ln b \iff a = b$ et $\ln a < \ln b \iff a < b$, pour $a$ et $b$ positifs.`]],
  methodes: [["Résoudre une équation avec $\\ln$", [r`Condition : ce qui est dans chaque $\ln$ est strictement positif.`, r`Regroupe pour avoir $\ln A = \ln B$.`, "Résous $A = B$.", "Garde les solutions qui respectent la condition."], r`$\ln(2x - 4) = 0$ : $x > 2$, puis $2x - 4 = 1$, $x = 2,5$.`], ["Trouver un exposant $n$", [r`Écris $q^n \geqslant \dots$`, r`Applique $\ln$ : l'exposant descend.`, r`Divise par $\ln q$, en changeant le sens si $q < 1$.`, "Arrondis au bon entier."], r`$1,05^n \geqslant 2$ : $n \geqslant 14,2$, donc 15.`]],
  pieges: [[r`$\ln(a + b) = \ln a + \ln b$`, r`Faux. C'est $\ln(a \times b)$.`], ["Oublier la condition.", r`$\ln$ d'un nombre négatif n'existe pas.`], [r`Ne pas retourner l'inégalité avec $\ln 0,8$.`, r`$\ln q < 0$ quand $q < 1$.`]],
  test: [[r`$\ln \mathrm e^3$ ?`, "3"], [r`$\ln 12 - \ln 4$ ?`, r`$\ln 3$`], [r`Solution de $\mathrm e^x = 10$ ?`, r`$x = \ln 10 \approx 2,3$`]],
};
export const cartes = [
  formule(r`$\mathrm e^x = k$, avec $k > 0$ : que vaut $x$ ?`, r`$x = \ln k$`),
  formule(r`$\ln(a \times b) =$ ?`, r`$\ln a + \ln b$`),
  formule(r`$\ln \dfrac{a}{b} =$ ?`, r`$\ln a - \ln b$`),
  formule(r`$\ln(a^n) =$ ?`, r`$n \ln a$`),
  formule(r`$\ln 1$ et $\ln \mathrm e$`, r`$\ln 1 = 0$` + "\n" + r`$\ln \mathrm e = 1$`),
  methode(r`Résoudre une équation avec $\ln$`, [r`J'écris la condition : l'intérieur de chaque $\ln$ est positif`, r`Je regroupe pour avoir $\ln A = \ln B$`, "Je résous $A = B$", "Je vérifie la condition"]),
  methode(r`Trouver $n$ dans $q^n \geqslant k$`, [r`J'applique $\ln$ : $n \ln q \geqslant \ln k$`, r`Je divise par $\ln q$ (si $q < 1$, je change le sens)`, "J'arrondis au bon entier"]),
];
export const retenir = [r`$\mathrm e^x = k \iff x = \ln k$, et $\ln x$ existe seulement pour $x > 0$.`, r`$\ln(ab) = \ln a + \ln b$, $\ln \dfrac{a}{b} = \ln a - \ln b$, $\ln a^n = n\ln a$`, r`Avec $q^n$ : attention au signe de $\ln q$.`];
export const labo = regle;
