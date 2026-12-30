import { r, E, choix, nombre, but, tri, proche, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { B, plus } from "./outils.js";
const plan = (plus = {}) => ["repere", { x: [-6, 6], y: [-5, 5], points: [{ nom: "M", x: 1, y: 1 }], plus: (d, s) => { d.seg(s.M.x, 0, s.M.x, s.M.y, "#35d399", { "stroke-dasharray": "4 4" }); d.seg(0, s.M.y, s.M.x, s.M.y, "#4ea1ff", { "stroke-dasharray": "4 4" }); }, lecture: (s) => `$M(${fr(s.M.x)}\\,;${fr(s.M.y)})$`, ...plus }];
const tiers = (v) => { const n = Math.round(v * 3); return n % 3 ? "" : fr(n / 3); };

export const intro = {
  pourquoi: "« Troisième rue à droite, puis deux maisons plus haut. » Pour dire où se trouve un point, on fait la même chose, avec des nombres. C'est la base des courbes, des vecteurs et des cartes.",
  savoir: ["lire une abscisse sur une droite graduée ;", "lire et placer un point dans un repère ;", "utiliser les coordonnées dans une figure."],
  avant: ["Les nombres négatifs."],
};
export const etapes = [
  ...partie("1. Sur une droite", [
    { titre: "Une adresse", ...E("Une droite graduée ressemble à un thermomètre couché. Le nombre qui dit où se trouve un point s'appelle son **abscisse**. On écrit $A(2)$ : le point $A$ est en 2. Fais glisser $A$.", ["droite", { min: -3, max: 3, grad: .5, pas: .5, etiq: (v) => (Number.isInteger(v) ? fr(v) : ""), points: [{ nom: "A", x: 1 }], lecture: (s) => `$A(${fr(s.A)})$` }], but("Place $A$ à l'abscisse $-2$.", (s) => s.A === -2, { A: -2 }, "Les nombres négatifs sont à gauche de 0.")) },
    { titre: "Combien vaut un petit pas ?", ...E("Tous les nombres ne sont pas écrits. On regarde alors en combien de parts chaque unité est coupée.", ["droite", { min: 1, max: 2, grad: .1, pas: .1, etiq: (v) => (proche(v, 1) || proche(v, 2) ? fr(v) : ""), points: [{ nom: "B", x: 1.4, fixe: true }], lecture: () => "Entre 1 et 2, il y a 10 petits pas." }], nombre("Quelle est l'abscisse de $B$ ?", 1.4, "Un petit pas vaut $0,1$. $B$ est quatre pas après 1.", { i: "10 petits pas pour faire 1 : combien vaut un seul ?" })) },
    { titre: "Avec des fractions", ...E("Ici, chaque unité est coupée en **3**. Un petit pas vaut un tiers.", ["droite", { min: -3, max: 3, grad: 1 / 3, pas: 1 / 3, etiq: tiers, points: [{ nom: "A", x: 1 }] }], but(r`Place $A$ à l'abscisse $-\dfrac{5}{3}$.`, (s) => proche(s.A, -5 / 3, .01), { A: -5 / 3 }, "5 petits pas à **gauche** de 0.", "Pars de 0, va vers la gauche, compte 5 petits pas.")) },
  ]),
  ...partie("2. Dans un plan", [
    cours("Deux nombres", "Sur une feuille, un seul nombre ne suffit plus. On trace deux droites graduées, les **axes**. Elles se croisent en $O$, l'**origine**.\n\nOn donne deux nombres : les **coordonnées**.\n\nD'abord l'**abscisse** : de combien on va à droite ou à gauche.\n\nEnsuite l'**ordonnée** : de combien on va en haut ou en bas.\n\n" + r`$M(4\,;2)$ : 4 à droite, 2 en haut. On entre dans l'immeuble avant de prendre l'ascenseur.`),
    { titre: "Placer un point", ...E("", plan({ lecture: () => "Horizontal d'abord, vertical ensuite." }), but(r`Place $M$ en $(4\,;-2)$.`, (s) => s.M.x === 4 && s.M.y === -2, { M: { x: 4, y: -2 } }, "4 vers la droite, 2 vers le bas.", (s) => s.M.x === -2 && s.M.y === 4 ? "Tu as inversé les deux coordonnées !" : "Lis d'abord l'abscisse : 4 vers la droite.")) },
    { titre: "Lire un point", ...E("", plan({ points: [{ nom: "B", x: -2, y: 3, fixe: true }], plus: undefined, lecture: () => "" }), choix("Quelles sont les coordonnées de $B$ ?", [r`$(-2\,;3)$`, r`$(3\,;-2)$`, r`$(2\,;3)$`, r`$(-2\,;-3)$`], 0, "2 vers la gauche, 3 vers le haut.", { 1: "L'abscisse, horizontale, vient en premier.", 2: "À gauche de l'axe, l'abscisse est négative." })) },
    { titre: "Les quatre coins", ...E("Le signe des coordonnées dit dans quel coin se trouve le point.", plan({ lecture: (s) => s.M.x === 0 || s.M.y === 0 ? "Sur un axe" : `abscisse ${s.M.x > 0 ? "positive" : "négative"}, ordonnée ${s.M.y > 0 ? "positive" : "négative"}` }), but("Place $M$ là où l'abscisse **et** l'ordonnée sont négatives.", (s) => s.M.x < 0 && s.M.y < 0, { M: { x: -3, y: -2 } }, "En bas à gauche.")) },
    { titre: "Un zéro", ...E("Un 0 dans les coordonnées : le point est sur un axe.", null, tri("Où se trouve chaque point ?", ["Sur l'axe horizontal", "Sur l'axe vertical", "Ailleurs"], [[r`$(3\,;0)$`, 0], [r`$(0\,;-2)$`, 1], [r`$(1\,;1)$`, 2], [r`$(-5\,;0)$`, 0]], r`$(3\,;0)$ : on avance de 3 et on ne monte pas. On reste sur l'axe horizontal.`)) },
  ]),
  ...partie("3. S'en servir dans une figure", [
    { titre: "Le quatrième sommet", ...E(r`$A(-3\,;-1)$, $B(2\,;-1)$ et $C(4\,;2)$ sont fixés. Dans un parallélogramme $ABCD$, le trajet de $A$ à $D$ est le même que celui de $B$ à $C$.`, ["repere", { x: [-6, 6], y: [-4, 5], points: [{ nom: "A", x: -3, y: -1, fixe: true }, { nom: "B", x: 2, y: -1, fixe: true }, { nom: "C", x: 4, y: 2, fixe: true }, { nom: "D", x: 0, y: 4 }], avant: (d, s) => d.poly([s.A, s.B, s.C, s.D].map((P) => [P.x, P.y]), "#7c6fff", { opacity: .35, stroke: "#9a8fff" }), lecture: (s) => `$D(${fr(s.D.x)}\\,;${fr(s.D.y)})$` }], but("Place $D$.", (s) => s.D.x === -1 && s.D.y === 2, { D: { x: -1, y: 2 } }, r`De $B$ à $C$ : 2 à droite, 3 en haut. Même trajet depuis $A$ : $D(-1\,;2)$.`, "Compte le trajet de B à C, et refais-le depuis A.")) },
    { titre: "Au milieu", ...E("$I$ est le milieu de $[AB]$. Son abscisse est la moyenne des deux abscisses, et son ordonnée la moyenne des deux ordonnées.", null, nombre(r`$A(2\,;1)$ et $B(8\,;5)$. Quelle est l'**abscisse** du milieu ?`, 5, r`$\dfrac{2 + 8}{2} = 5$. L'ordonnée est $\dfrac{1 + 5}{2} = 3$ : $I(5\,;3)$.`, { i: "Quel nombre est pile entre 2 et 8 ?" })) },
  ]),
];
export const defi = [E("**Défi.**", ["repere", { x: [-6, 6], y: [-4, 5], points: [{ nom: "A", x: -4, y: 1 }, { nom: "B", x: 2, y: 3 }], plus: (d, s) => { d.seg(s.A.x, s.A.y, s.B.x, s.B.y, "#9a8fff"); d.pt((s.A.x + s.B.x) / 2, (s.A.y + s.B.y) / 2, "I", "#35d399"); }, lecture: (s) => `$I(${fr((s.A.x + s.B.x) / 2)}\\,;${fr((s.A.y + s.B.y) / 2)})$` }], but(r`Déplace $A$ et $B$, sans les superposer, pour que leur milieu soit $I(1\,;-1)$.`, (s) => s.A.x + s.B.x === 2 && s.A.y + s.B.y === -2 && (s.A.x !== s.B.x || s.A.y !== s.B.y), { A: { x: -2, y: 0 }, B: { x: 4, y: -2 } }, "Les abscisses ont pour somme 2 et les ordonnées $-2$."))];
export const fiche = {
  idee: "Des nombres pour dire où est un point : un seul sur une droite, deux dans un plan.",
  cours: [["Coordonnées", r`$M(x\,;y)$ : $x$ est l'abscisse (horizontal), $y$ l'ordonnée (vertical).`], ["Sur un axe", "Ordonnée 0 : sur l'axe horizontal. Abscisse 0 : sur l'axe vertical."], ["Milieu de $[AB]$", r`$$\left(\dfrac{x_A + x_B}{2}\,;\dfrac{y_A + y_B}{2}\right)$$`]],
  methodes: [["Lire une abscisse", ["Trouve deux nombres écrits.", "Compte les petits pas entre les deux : combien vaut un pas ?", "Compte jusqu'au point."], "10 pas entre 1 et 2 : un pas vaut 0,1. Quatre pas après 1 : 1,4."], ["Placer un point", ["Pars de l'origine.", "Va à droite (+) ou à gauche (−).", "Puis monte (+) ou descends (−)."], r`$(4\,;-2)$ : 4 à droite, 2 en bas.`]],
  pieges: [["Inverser les deux coordonnées.", "Horizontal d'abord, vertical ensuite."], ["Croire qu'un petit pas vaut toujours 1.", "Toujours vérifier la graduation."]],
  test: [[r`Où est $(0\,;4)$ ?`, "Sur l'axe vertical, 4 en haut."], [r`Milieu de $A(0\,;2)$ et $B(6\,;4)$ ?`, r`$(3\,;3)$`], ["5 petits pas entre 0 et 1 : un pas vaut ?", "0,2"]],
};
export const cartes = [
  formule(r`Dans $M(x\,;y)$, comment s'appellent $x$ et $y$ ?`, "$x$ : l'abscisse, horizontale\n$y$ : l'ordonnée, verticale"),
  formule("Coordonnées du milieu de $[AB]$", r`$\left(\dfrac{x_A + x_B}{2}\,;\dfrac{y_A + y_B}{2}\right)$`),
  methode("Lire un point sur une droite graduée", ["Je compte les petits pas entre deux nombres écrits", "Je calcule combien vaut un pas", "Je compte jusqu'au point"]),
  formule(r`Où se trouve un point de coordonnées $(a\,;0)$ ?`, "Sur l'axe horizontal"),
];
export const retenir = ["Abscisse d'abord (horizontal), ordonnée ensuite (vertical).", "Sur une droite graduée, on cherche combien vaut un petit pas.", "Milieu : la moyenne des abscisses et la moyenne des ordonnées."];
export const labo = plan();
