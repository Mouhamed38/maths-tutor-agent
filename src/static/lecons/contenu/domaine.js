import { r, E, choix, nombre, tri, paires, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, R, DOUX, ENCRE, FOND, NOIR, plus, axe } from "./outils.js";


const trajet = (x) => x < -1 ? 2 * x + 6 : x < 2 ? 4 - (x + 1) : 1 + (x - 2) / 2;
const promene = ["repere", { x: [-5, 6], y: [-2, 6], h: 260, points: [{ nom: "x", x: 5, y: 0, axe: "x" }], courbes: [{ f: trajet, dom: [-3, 4] }], plus: (d, s) => { d.pt(-3, 0, "", V); d.pt(4, 2, "", V); const u = s.x.x; if (u >= -3 && u <= 4) { d.seg(u, 0, u, trajet(u), G, { "stroke-width": 3 }); d.pt(u, trajet(u), "", G); } }, lecture: (s) => s.x.x >= -3 && s.x.x <= 4 ? `$f(${s.x.x}) = ${fr(trajet(s.x.x))}$` : `Rien au-dessus ni en dessous de $${s.x.x}$ : $f(${s.x.x})$ **n'existe pas**` }];
const machine = ["libre", { w: 360, h: 110, init: { x: 5, m: 0 }, choix: "m", boutons: [["$\\dfrac{1}{x - 3}$", 0], ["$\\sqrt{x - 2}$", 1]], curseurs: { x: { nom: "Entrée $x$", min: -2, max: 8 } }, dessine: (sc, s, x) => {
  const d = s.m ? s.x - 2 : s.x - 3, ok = s.m ? d >= 0 : d !== 0;
  sc.rond(42, 55, 24, B); sc.txt(42, 61, fr(s.x), NOIR, { "font-weight": 700, "font-size": 17 }); sc.txt(84, 60, "→", DOUX, { "font-size": 20 }); sc.rect(105, 20, 140, 70, FOND, { rx: 14, stroke: ok ? V : R, "stroke-width": 3 }); sc.txt(175, 60, s.m ? `√(${fr(d)})` : `1 ÷ ${d < 0 ? `(${fr(d)})` : d}`, ENCRE, { "font-weight": 700, "font-size": 17 }); sc.txt(264, 60, "→", DOUX, { "font-size": 20 });
  sc.rond(312, 55, 28, ok ? G : R); sc.txt(312, 60, ok ? fr(s.m ? Math.sqrt(d) : 1 / d) : "✗", NOIR, { "font-weight": 700, "font-size": 15 });
  x.lire(ok ? `L'entrée ${fr(s.x)} est acceptée.` : s.m ? `Impossible : on ne prend pas la racine d'un nombre négatif.` : "Impossible : on ne divise jamais par 0.");
} }];
const enclos = ["libre", { w: 360, h: 150, init: { x: 1 }, curseurs: { x: { nom: "Largeur $x$", min: 0, max: 10, fmt: (v) => v + " m" } }, dessine: (sc, s, x) => { const e = 13, y = 10 - s.x; sc.rect(180 - y * e, 10, y * 2 * e, Math.max(3, s.x * e), G, { opacity: .7, rx: 3 }); sc.txt(180, 6 + s.x * e / 2 + 9, s.x && y ? `${s.x * y} m²` : "", NOIR, { "font-weight": 700 }); x.lire(`Largeur ${s.x} m, longueur ${y} m, tour ${2 * (s.x + y)} m, aire $${s.x} \\times ${y} = ${s.x * y}$ m²`); } }];

export const intro = {
  pourquoi: "La température selon l'heure, le prix selon la quantité, l'aire selon la largeur : une fonction relie deux grandeurs. Mais certaines entrées sont impossibles, comme une largeur négative. Il faut savoir lesquelles sont permises.",
  savoir: ["passer d'une formule à un tableau ou à une courbe ;", "trouver l'ensemble de définition d'une fonction ;", "fabriquer une fonction à partir d'une situation."],
  avant: [r`$f(3) = 7$ : pour l'entrée 3, la sortie est 7.`, r`Un intervalle : $[-3\,;4]$ contient les nombres de $-3$ à $4$.`],
};
export const etapes = [
  ...partie("1. Une entrée, une sortie", [
    { titre: "Le programme", ...E("« Choisis un nombre. Multiplie-le par 2. Ajoute 1. » Si tu choisis 3, tu obtiens 7. Si tu choisis $-1$, tu obtiens $-1$.", null, nombre("Tu choisis 5. Qu'obtiens-tu ?", 11, r`$5 \times 2 + 1 = 11$. À chaque nombre choisi correspond **un seul** résultat : c'est une **fonction**.`)) },
    cours("Quatre façons de la montrer", "**Programme** : fois 2, puis plus 1.\n\n**Formule** : $f(x) = 2x + 1$. $x$ est l'entrée, $f(x)$ est la sortie. On lit « f de x ».\n\n**Tableau de valeurs** : quelques entrées et leurs sorties.\n\n**Courbe** : on place un point pour chaque couple $(x\\,;f(x))$."),
    { titre: "Du tableau à la formule", ...E("Un tableau donne : 0 → 1, 1 → 3, 2 → 5, 3 → 7.", null, choix("Quelle formule donne ces résultats ?", ["$f(x) = 2x + 1$", "$f(x) = x + 1$", "$f(x) = 3x$"], 0, "On teste chaque colonne. $x + 1$ marche pour 0, mais donne 2 pour 1.")) },
    { titre: "Le bon mot", ...E("On sait que $f(3) = 7$.", null, tri("Vrai ou faux ?", ["Vrai", "Faux"], [["7 est l'image de 3", 0], ["3 est un antécédent de 7", 0], ["3 est l'image de 7", 1], ["Le point $(3\\,;7)$ est sur la courbe", 0], ["Le point $(7\\,;3)$ est sur la courbe", 1]], "L'image, c'est la sortie. L'antécédent, c'est l'entrée. Sur la courbe, on écrit d'abord l'entrée.")) },
  ]),
  ...partie("2. Les entrées permises", [
    { titre: "Là où la courbe existe", ...E("Déplace $x$ sur l'axe horizontal. Quand la courbe existe à cet endroit, l'image apparaît en vert.", promene, choix("Pour quels $x$ la courbe existe-t-elle ?", [r`De $-3$ à $4$`, "De $0$ à $4$", "Pour tous les nombres"], 0, r`On dit que l'**ensemble de définition** de $f$ est $[-3\,;4]$. On le lit sur l'axe horizontal, comme l'ombre de la courbe.`, { 1: "Ça, ce sont les hauteurs. On regarde l'axe horizontal." })) },
    cours("Ensemble de définition", "C'est l'ensemble de toutes les entrées **permises**. On le note souvent $D_f$.\n\nAvec une courbe, on le lit sur l'axe horizontal.\n\nAvec une formule, on cherche ce qui poserait problème."),
    { titre: "Deux interdits", ...E("Choisis une formule, puis change l'entrée. Quand la machine refuse-t-elle ?", machine, choix("Quelles sont les deux opérations impossibles ?", ["Diviser par 0 et prendre la racine d'un négatif", "Multiplier par 0 et diviser par 1", "Prendre le carré d'un négatif et ajouter 0"], 0, r`Avec $\dfrac{1}{x - 3}$, une seule entrée est refusée : 3. Avec $\sqrt{x - 2}$, toutes celles plus petites que 2.`)) },
    exemple("Fait ensemble", r`Trouver l'ensemble de définition de $f(x) = \dfrac{5}{2x + 6}$.`, [["Il y a une division", r`Le bas ne doit pas être nul : $2x + 6 \neq 0$.`], [r`$2x + 6 = 0$ donne $x = -3$`, "On cherche la **valeur interdite**."], ["Tous les nombres sauf $-3$", r`On écrit $D_f = \mathbb R \setminus \{-3\}$. Le trait $\setminus$ se lit « privé de ».`]]),
    { titre: "À toi", ...E("", null, paires("Associe chaque fonction à son ensemble de définition.", [[r`$\dfrac{1}{x - 5}$`, r`tous les nombres sauf $5$`], [r`$\sqrt{x - 5}$`, r`$[5\,;+\infty[$`], ["$x^2 - 5$", r`$\mathbb R$, tous les nombres`], [r`$\dfrac{1}{x + 5}$`, r`tous les nombres sauf $-5$`]], r`$\sqrt{x - 5}$ : il faut $x - 5 \geqslant 0$, donc $x \geqslant 5$. $\sqrt 0 = 0$ est permis.`)) },
  ]),
  ...partie("3. Fabriquer une fonction", [
    { titre: "L'enclos", ...E("Tu as 20 m de grillage pour faire un enclos rectangulaire. Change la largeur : la longueur s'ajuste pour utiliser tout le grillage.", enclos, choix("Si la largeur est $x$, combien vaut la longueur ?", ["$10 - x$", "$20 - x$", r`$\dfrac{20}{x}$`], 0, "Une largeur et une longueur font la **moitié** du tour : 10 m. Donc la longueur vaut $10 - x$.", { 1: "20 m, c'est le tour complet : deux largeurs et deux longueurs." })) },
    { titre: "L'aire", ...E("Largeur $x$, longueur $10 - x$.", null, choix("Quelle fonction donne l'aire, et pour quels $x$ ?", [r`$A(x) = x(10 - x)$ sur $[0\,;10]$`, r`$A(x) = x(10 - x)$ sur $\mathbb R$`, r`$A(x) = 20x$ sur $[0\,;20]$`], 0, "La formule accepte tous les nombres, mais une longueur ne peut pas être négative. C'est la **situation** qui impose l'ensemble de définition.", { 1: "Une largeur de 15 m ? La longueur serait négative." })) },
    { titre: "Appartenir à une courbe", ...E("Un point est sur la courbe de $f$ quand son ordonnée est l'image de son abscisse : $y = f(x)$. Ici, $f(x) = x^2 - 3$.", null, tri("Ce point est-il sur la courbe ?", ["Oui", "Non"], [["$(2\\,;1)$", 0], ["$(-1\\,;-2)$", 0], ["$(3\\,;3)$", 1], ["$(0\\,;3)$", 1]], "$f(2) = 1$, $f(-1) = 1 - 3 = -2$, $f(3) = 6$, $f(0) = -3$.")) },
  ]),
];
export const defi = [E("**Défi.** Il y a deux interdits à la fois.", null, choix(r`Quel est l'ensemble de définition de $\dfrac{\sqrt{x}}{x - 4}$ ?`, [r`Les nombres positifs ou nuls, sauf 4`, "Tous les nombres sauf 4", r`$[4\,;+\infty[$`], 0, r`La racine impose $x \geqslant 0$, et la division interdit 4. On écrit $[0\,;4[\ \cup\ ]4\,;+\infty[$.`))];
export const fiche = {
  idee: "Une fonction donne une seule sortie pour chaque entrée permise. L'ensemble de définition est l'ensemble des entrées permises.",
  cours: [["Vocabulaire", "$f(3) = 7$ : 7 est l'**image** de 3, et 3 est un **antécédent** de 7."], ["Courbe", "L'ensemble des points $(x\\,;y)$ avec $y = f(x)$."], ["Ensemble de définition", "Sur un graphique, il se lit sur l'axe horizontal."], ["Les deux interdits", "Diviser par 0. Prendre la racine carrée d'un nombre strictement négatif."]],
  methodes: [["Trouver un ensemble de définition", ["Y a-t-il une division ? Le bas doit être non nul.", "Y a-t-il une racine ? L'intérieur doit être positif ou nul.", "Est-ce une situation concrète ? Pense aux longueurs, aux durées."], r`$\sqrt{x - 5}$ : $x \geqslant 5$, donc $[5\,;+\infty[$.`], ["Modéliser une situation", ["Choisis la grandeur qui varie : c'est $x$.", "Exprime les autres avec $x$.", "Écris la formule, puis les valeurs possibles de $x$."], r`Enclos de 20 m : $A(x) = x(10 - x)$ sur $[0\,;10]$.`]],
  pieges: [["Lire l'ensemble de définition sur l'axe vertical.", "Il se lit sur l'axe **horizontal**."], ["Oublier que 0 est permis sous une racine.", r`$\sqrt 0 = 0$`], ["Oublier la situation.", "La formule accepte parfois des nombres impossibles dans la réalité."]],
  test: [[r`Valeur interdite de $\dfrac{1}{x + 7}$ ?`, "$-7$"], [r`Ensemble de définition de $\sqrt{x + 1}$ ?`, r`$[-1\,;+\infty[$`], ["$(2\\,;5)$ est-il sur la courbe de $f(x) = x^2 + 1$ ?", "Oui : $f(2) = 5$."]],
};
export const cartes = [
  formule("Qu'est-ce que l'ensemble de définition d'une fonction ?", "L'ensemble des entrées $x$ permises"),
  formule("Quels sont les deux calculs interdits ?", "Diviser par 0\nPrendre la racine d'un nombre négatif"),
  formule("Quand un point $(x\\,;y)$ est-il sur la courbe de $f$ ?", "Quand $y = f(x)$"),
  methode(r`Trouver l'ensemble de définition de $\dfrac{5}{2x + 6}$`, [r`Je résous $2x + 6 = 0$ : $x = -3$`, "C'est la valeur interdite", r`$D_f$ : tous les nombres sauf $-3$`]),
  methode(r`Trouver l'ensemble de définition de $\sqrt{x - 5}$`, [r`Il faut $x - 5 \geqslant 0$`, r`Donc $x \geqslant 5$`, r`$D_f = [5\,;+\infty[$`]),
];
export const retenir = ["L'ensemble de définition est l'ensemble des entrées permises.", "On ne divise pas par 0, et on ne prend pas la racine d'un nombre négatif.", "Un point $(x\\,;y)$ est sur la courbe quand $y = f(x)$."];
export const labo = machine;
