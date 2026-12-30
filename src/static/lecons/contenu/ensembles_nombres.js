import { r, E, choix, nombre, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, R, DOUX, FOND, axe } from "./outils.js";


const NB = [["7", 0], ["−3", 1], ["0,25", 2], ["1/3", 3], ["√2", 4], ["12/4", 0], ["π", 4], ["−5,8", 2]];
const NOMS = ["\\mathbb{N}", "\\mathbb{Z}", "\\mathbb{D}", "\\mathbb{Q}", "\\mathbb{R}"], L5 = ["ℕ", "ℤ", "𝔻", "ℚ", "ℝ"], C5 = [V, B, G, O, R], MOTS = ["entiers naturels", "entiers relatifs", "décimaux", "rationnels", "réels"];
const boites = ["libre", { w: 360, h: 215, init: { k: 0 }, choix: "k", boutons: NB.map(([t], i) => [t, i]), dessine: (sc, s, x) => {
  const [t, e] = NB[s.k];
  for (let i = 4; i >= 0; i--) { const m = 4 - i, u = 6 + 14 * m, v = 6 + 5 * m, w = 348 - 66 * m, h = 203 - 38 * m; sc.rect(u, v + 13 * m, w, h - 0, i === e ? "#1d2036" : FOND, { rx: 16, stroke: C5[i], "stroke-width": i === e ? 4 : 1.5 }); sc.txt(u + w - 20, v + 13 * m + 22, L5[i], C5[i], { "font-weight": 700, "font-size": 16 }); }
  const w = 348 - 66 * (4 - e), px = 6 + 14 * (4 - e) + w - 38; sc.txt(e ? px : 95, e ? 18 * (4 - e) + 24 + (203 - 38 * (4 - e)) - 40 : 120, t, O, { "font-weight": 700, "font-size": 19 });
  x.lire(`$${t.replace("−", "-").replace("√2", "\\sqrt 2").replace("π", "\\pi").replace(/(\d+)\/(\d+)/, "\\dfrac{$1}{$2}")}$ : la plus petite boîte est $${NOMS[e]}$, les ${MOTS[e]}.${s.k === 5 ? " En effet $12 \\div 4 = 3$." : ""}`);
} }];
const division = ["libre", { w: 360, h: 92, init: { n: 0 }, boutons: [["Un chiffre de plus", (s) => { s.n = Math.min(8, s.n + 1); }], ["Recommencer", (s) => { s.n = 0; }]], dessine: (sc, s, x) => {
  const q = "25".slice(0, s.n), t = "3".repeat(s.n);
  for (const [y, nom, c, v] of [[30, "1 ÷ 4 =", G, "0" + (s.n ? "," : "") + q], [70, "1 ÷ 3 =", O, "0" + (s.n ? "," : "") + t]]) { sc.txt(120, y, nom, DOUX, { "text-anchor": "end", "font-size": 17 }); sc.txt(135, y, v, c, { "text-anchor": "start", "font-size": 20, "font-weight": 700 }); }
  x.lire(s.n < 2 ? "Continue la division." : `La première est terminée : **reste 0**. La seconde a toujours un reste de 1${s.n > 5 ? " : elle ne finira jamais." : "."}`);
} }];
const zoom = ["libre", { w: 360, h: 100, init: { n: 0 }, boutons: [["Zoomer", (s) => { s.n = Math.min(4, s.n + 1); }], ["Revenir", (s) => { s.n = 0; }]], dessine: (sc, s, x) => {
  const p = 10 ** -s.n, a = Math.floor(Math.SQRT2 / p + 1e-9) * p, m = s.n ? Math.floor(Math.SQRT2 / (10 * p) + 1e-9) * 10 * p : 0, M = s.n ? m + 10 * p : 3;
  const X = axe(sc, m, M, 55, p, (v) => { const k = Math.round((v - m) / p); return s.n < 1 || k % 5 === 0 || Math.abs(v - a) < p / 2 && s.n < 3 ? fr(v, 5) : ""; });
  sc.rect(X(a), 51, X(a + p) - X(a), 8, G, { opacity: .8 }); sc.rond(X(Math.SQRT2), 55, 6, O); sc.txt(X(Math.SQRT2), 34, "√2", O, { "font-weight": 700 });
  x.lire(`$${fr(a, 5)} < \\sqrt 2 < ${fr(a + p, 5)}$`);
} }];

export const intro = {
  pourquoi: "Pour compter des chaises, 1, 2, 3 suffisent. Pour une température, il faut des nombres négatifs. Pour partager un gâteau, des fractions. Et pour mesurer la diagonale d'un carré, il a fallu inventer encore autre chose. Ce chapitre range tous ces nombres.",
  savoir: [r`reconnaître les ensembles $\mathbb N$, $\mathbb Z$, $\mathbb D$, $\mathbb Q$ et $\mathbb R$ ;`, r`utiliser les signes $\in$ et $\subset$ ;`, "encadrer et arrondir un nombre."],
  avant: ["Une fraction est une division : $\\dfrac{3}{4} = 3 \\div 4 = 0,75$."],
};
export const etapes = [
  ...partie("1. Les entiers", [
    cours("Compter", r`$0,\ 1,\ 2,\ 3\ldots$ Ce sont les **entiers naturels**. On met tous ces nombres dans un grand sac, qu'on appelle un **ensemble**, et on lui donne un nom : $\mathbb N$.` + "\n\n" + r`Avec les négatifs, $\ldots -2,\ -1,\ 0,\ 1,\ 2 \ldots$, on obtient les **entiers relatifs** : $\mathbb Z$.`),
    { titre: "Un signe pour dire « est dedans »", ...E(r`Le signe $\in$ se lit « **appartient à** ». $5 \in \mathbb N$ veut dire : 5 est dans le sac des entiers naturels. Barré, $\notin$, il veut dire « n'appartient pas à ».`, null, choix("Quelle phrase est vraie ?", [r`$-3 \in \mathbb Z$`, r`$-3 \in \mathbb N$`, r`$0,5 \in \mathbb Z$`], 0, r`$-3$ est un entier, mais négatif : il est dans $\mathbb Z$, pas dans $\mathbb N$.`, { 1: r`Dans $\mathbb N$, on commence à 0.`, 2: "0,5 n'est pas un entier." })) },
    { titre: "Un sac dans un sac", ...E(r`Tous les entiers naturels sont aussi des entiers relatifs. Le sac $\mathbb N$ est donc rangé **à l'intérieur** du sac $\mathbb Z$. On écrit $\mathbb N \subset \mathbb Z$, et on lit « $\mathbb N$ est **inclus** dans $\mathbb Z$ ».`, null, choix("7 est dans quel(s) sac(s) ?", [r`Dans $\mathbb N$ et dans $\mathbb Z$`, r`Seulement dans $\mathbb N$`, r`Seulement dans $\mathbb Z$`], 0, "Le petit sac est dans le grand : être dans le petit, c'est être aussi dans le grand.")) },
  ]),
  ...partie("2. Les nombres à virgule", [
    { titre: "Deux divisions", ...E("On pose $1 \\div 4$ et $1 \\div 3$, un chiffre à la fois.", division, choix("Quelle est la différence ?", ["L'une s'arrête, l'autre ne s'arrête jamais", "Elles s'arrêtent toutes les deux", "Aucune ne s'arrête"], 0, r`$\dfrac{1}{4} = 0,25$ exactement. Mais $\dfrac{1}{3} = 0,333\ldots$ avec des 3 sans fin.`)) },
    cours("Décimaux et rationnels", r`Si l'écriture à virgule **s'arrête**, le nombre est **décimal**. Exemples : $0,25$ ; $-5,8$ ; $7$. L'ensemble s'appelle $\mathbb D$.` + "\n\n" + r`Si le nombre peut s'écrire comme une **fraction d'entiers**, il est **rationnel**. L'ensemble s'appelle $\mathbb Q$, comme « quotient ».` + "\n\n" + r`$\dfrac{1}{3}$ est rationnel, mais pas décimal.`),
    { titre: "À toi", ...E("Pour savoir, fais la division.", null, tri("Range ces fractions.", ["Décimal", "Rationnel, pas décimal"], [[r`$\dfrac{3}{4}$`, 0], [r`$\dfrac{2}{3}$`, 1], [r`$\dfrac{7}{10}$`, 0], [r`$\dfrac{1}{7}$`, 1], [r`$\dfrac{9}{3}$`, 0]], r`$\dfrac{3}{4} = 0,75$ ; $\dfrac{7}{10} = 0,7$ ; $\dfrac{9}{3} = 3$. Les autres divisions ne s'arrêtent pas.`)) },
    exemple(r`Prouver que $\frac{1}{3}$ n'est pas décimal`, "On fait semblant que c'est vrai, et on cherche ce qui cloche.", [[r`Supposons que $\dfrac{1}{3}$ s'arrête, par exemple après $n$ chiffres`, "C'est notre supposition."], [r`$\dfrac{1}{3} = \dfrac{a}{10^n}$, avec $a$ entier`, r`Un décimal, c'est une fraction sur 10, 100, 1 000... Comme $0,25 = \dfrac{25}{100}$.`], [r`$10^n = 3 \times a$`, "On multiplie en croix."], [r`$10^n$ serait un multiple de 3`, r`Impossible : la somme des chiffres de $1\,000\ldots0$ vaut 1.`], [r`$\dfrac{1}{3}$ n'est pas décimal`, "La supposition mène à une absurdité, donc elle était fausse. C'est un raisonnement **par l'absurde**."]]),
  ]),
  ...partie("3. Des nombres qui ne sont pas des fractions", [
    { titre: "La diagonale du carré", ...E(r`La diagonale d'un carré de côté 1 mesure $\sqrt 2$ : c'est le nombre positif dont le carré vaut 2. Zoome pour voir ses chiffres.`, zoom, choix(r`Que peut-on dire de $\sqrt 2$ ?`, [r`Il est entre 1,4 et 1,5`, r`Il vaut exactement 1,41`, r`Il vaut exactement 1,5`], 0, r`$1,41^2 = 1,9881$, pas 2. On trouve toujours plus de chiffres, sans fin et sans motif qui se répète.`)) },
    cours("Irrationnels et réels", r`On a prouvé que $\sqrt 2$ ne peut s'écrire avec **aucune** fraction. On dit qu'il est **irrationnel**. $\pi$ l'est aussi.` + "\n\n" + r`Tous les nombres ensemble, rationnels ou non, forment les **nombres réels** : $\mathbb R$. Chaque point d'une droite graduée correspond à un nombre réel.`),
    { titre: "Les boîtes", ...E(r`Chaque ensemble contient le précédent : $\mathbb N \subset \mathbb Z \subset \mathbb D \subset \mathbb Q \subset \mathbb R$. Touche les nombres.`, boites, tri("Quelle est la **plus petite** boîte de chaque nombre ?", [r`$\mathbb Z$`, r`$\mathbb D$`, r`$\mathbb Q$`, r`$\mathbb R$`], [["$-8$", 0], ["$2,6$", 1], [r`$\dfrac{5}{3}$`, 2], [r`$\sqrt 2$`, 3], [r`$\dfrac{1}{2}$`, 1]], r`$\dfrac{1}{2} = 0,5$ s'arrête : il est décimal.`)) },
    { titre: "Attention au déguisement", ...E("On calcule toujours avant de ranger.", null, choix(r`Quelle est la plus petite boîte de $\sqrt{9}$ ?`, [r`$\mathbb N$`, r`$\mathbb R$`, r`$\mathbb Q$`], 0, r`$\sqrt 9 = 3$. Une racine carrée n'est pas toujours irrationnelle.`)) },
  ]),
  ...partie("4. Encadrer et arrondir", [
    cours("Encadrer au centième", r`**Encadrer**, c'est coincer un nombre entre deux décimaux qui se suivent.` + "\n\n" + r`Pour $\pi = 3,14159\ldots$ au centième, on garde deux chiffres après la virgule : $3,14$. Puis on prend le suivant : $3,15$.` + "\n\n" + r`$$3,14 < \pi < 3,15$$`),
    { titre: "Arrondir", ...E("**Arrondir**, c'est choisir le plus proche des deux. On regarde le premier chiffre qu'on enlève : 0, 1, 2, 3, 4, on garde ; 5, 6, 7, 8, 9, on monte.", null, nombre(r`$\sqrt 3 = 1,73205\ldots$ Arrondis au dixième.`, 1.7, "On garde un chiffre après la virgule. Le suivant est 3 : on ne monte pas.", { i: "Au dixième : un seul chiffre après la virgule." })) },
    { titre: "À toi", ...E("", null, nombre(r`$\dfrac{2}{3} = 0,66666\ldots$ Arrondis au centième.`, 0.67, "On garde 0,66. Le chiffre suivant est 6 : on monte à 0,67.")) },
  ]),
];
export const defi = [E("**Défi.** Une affirmation est fausse dès qu'on trouve un seul exemple qui ne marche pas. On l'appelle un **contre-exemple**.", null, choix("« Tout nombre rationnel est décimal. » Quel contre-exemple le montre ?", [r`$\dfrac{1}{3}$`, r`$\dfrac{1}{2}$`, r`$\sqrt 2$`], 0, r`$\dfrac{1}{3}$ est rationnel et n'est pas décimal. $\sqrt 2$ ne convient pas : il n'est même pas rationnel.`))];
export const fiche = {
  idee: "Les nombres sont rangés dans des ensembles emboîtés, des entiers jusqu'aux réels.",
  cours: [["Les cinq ensembles", r`$\mathbb N$ : entiers naturels, $0, 1, 2\ldots$` + "\n\n" + r`$\mathbb Z$ : entiers relatifs, avec les négatifs.` + "\n\n" + r`$\mathbb D$ : décimaux, l'écriture à virgule s'arrête.` + "\n\n" + r`$\mathbb Q$ : rationnels, les fractions d'entiers.` + "\n\n" + r`$\mathbb R$ : réels, tous les nombres de la droite graduée.`], ["Inclusion", r`$\mathbb N \subset \mathbb Z \subset \mathbb D \subset \mathbb Q \subset \mathbb R$`], ["Irrationnels", r`$\sqrt 2$ et $\pi$ ne sont pas des fractions.`]],
  methodes: [["Trouver la plus petite boîte", ["Simplifie ou calcule d'abord.", "Entier ? Positif ou négatif ?", "Sinon, l'écriture à virgule s'arrête-t-elle ?", "Sinon, est-ce une fraction d'entiers ?"], r`$\dfrac{12}{4} = 3 \in \mathbb N$`], ["Arrondir", ["Garde le nombre de chiffres demandé.", "Regarde le chiffre suivant : à partir de 5, on monte."], r`$\pi \approx 3,14$ au centième.`]],
  pieges: [[r`Écrire $\dfrac{1}{3} = 0,33$.`, r`$\dfrac{1}{3} \approx 0,33$ : ce n'est pas égal.`], ["Croire que toutes les racines sont irrationnelles.", r`$\sqrt 9 = 3$`], [r`Confondre $\in$ et $\subset$.`, r`Un nombre **appartient** ($\in$), un ensemble est **inclus** ($\subset$).`]],
  test: [[r`$-4$ appartient-il à $\mathbb N$ ?`, r`Non, mais il appartient à $\mathbb Z$.`], [r`$\dfrac{7}{2}$ est-il décimal ?`, "Oui : 3,5."], [r`Encadre $\pi$ au dixième.`, r`$3,1 < \pi < 3,2$`]],
};
export const cartes = [
  formule(r`$\mathbb N$, $\mathbb Z$, $\mathbb D$, $\mathbb Q$, $\mathbb R$ : que contient chacun ?`, r`$\mathbb N$ : entiers positifs et 0` + "\n" + r`$\mathbb Z$ : tous les entiers` + "\n" + r`$\mathbb D$ : décimaux` + "\n" + r`$\mathbb Q$ : fractions d'entiers` + "\n" + r`$\mathbb R$ : tous les nombres`),
  formule(r`Que veulent dire $\in$ et $\subset$ ?`, r`$\in$ : appartient à (un nombre)` + "\n" + r`$\subset$ : est inclus dans (un ensemble)`),
  formule("Donne un rationnel qui n'est pas décimal", r`$\dfrac{1}{3}$`),
  formule("Donne deux nombres irrationnels", r`$\sqrt 2$ et $\pi$`),
  methode("Arrondir un nombre", ["Je garde le nombre de chiffres demandé", "Je regarde le chiffre suivant", "De 0 à 4 je garde, de 5 à 9 je monte"]),
];
export const retenir = [r`$\mathbb N \subset \mathbb Z \subset \mathbb D \subset \mathbb Q \subset \mathbb R$`, "Décimal : l'écriture à virgule s'arrête. Rationnel : c'est une fraction d'entiers.", r`$\sqrt 2$ et $\pi$ sont irrationnels.`];
export const labo = boites;
