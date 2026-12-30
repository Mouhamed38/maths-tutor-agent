import { r, E, choix, nombre, but, tri, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, DOUX, cases } from "./outils.js";
import { co, espace } from "./espace.js";
const M = (t) => [1 + t, 2 * t, 1 + t];
const droite = espace({ init: { t: 0 }, curseurs: { t: { nom: "Paramètre $t$", min: -1, max: 2.5, pas: .5 } }, dessine: (e, s, x) => {
  e.seg(M(-1), M(2.5), V, { "stroke-width": 2.5 }); for (let t = -1; t <= 2.5; t += .5) e.sc.rond(...e.P(M(t)), 2.5, DOUX); e.vec([1, 0, 1], [1, 2, 1], B, "u"); e.pt([1, 0, 1], "A", G); e.pt(M(s.t), s.t ? "M" : "", O); x.lire(`$t = ${fr(s.t)}$ : $M${co(M(s.t))}$`);
} });
const plan = espace({ taille: 7, ech: 27, centre: [2.4, 2.4, 2.2], init: { d: 3 }, curseurs: { d: { nom: "$d$", min: 1, max: 7 } }, dessine: (e, s, x) => {
  const d = s.d; e.poly([[d, 0, 0], [0, d, 0], [0, 0, d]], "rgba(154,143,255,.35)", { stroke: V, "stroke-width": 2 }); e.vec([d / 3, d / 3, d / 3], [1, 1, 1], O, "n"); e.pt([2, 1, 3], "A", G); x.lire(`$x + y + z = ${d}$`);
} });

export const intro = {
  pourquoi: "Un avion part d'un point et suit une direction. Où est-il au bout de $t$ minutes ? Traverse-t-il un nuage plat ? On décrit les droites et les plans par des équations, et les questions deviennent de simples calculs.",
  savoir: ["écrire et lire la représentation paramétrique d'une droite ;", "écrire l'équation d'un plan ;", "trouver où une droite coupe un plan, où deux droites se coupent."],
  avant: [r`$\overrightarrow{AB}$ : arrivée moins départ.`, r`Un vecteur normal est perpendiculaire à tout le plan. Orthogonaux : $\vec u \cdot \vec v = 0$.`],
};
export const etapes = [
  ...partie("1. Une droite : un départ, une direction", [
    { titre: "Avancer sur la droite", ...E(r`On part de $A(1\,;0\,;1)$ et on suit la flèche $\vec u(1\,;2\,;1)$. Le nombre $t$ dit combien de fois on avance de $\vec u$. Déplace-toi.`, droite, but(r`Quelle valeur de $t$ mène au point $(3\,;4\,;3)$ ?`, (s) => s.t === 2, { t: 2 }, "Départ, plus deux fois la flèche : $1 + 2$, $0 + 4$, $1 + 2$.")) },
    cours("La représentation paramétrique", "On écrit chaque coordonnée : **départ + t × direction**.\n\n" + r`$$\begin{cases} x = 1 + t \\ y = 0 + 2t \\ z = 1 + t \end{cases}$$` + "\n\n$t$ s'appelle le **paramètre**. Chaque valeur de $t$ donne un point de la droite. Une valeur négative : on recule.\n\n" + r`$\vec u$ s'appelle un **vecteur directeur** de la droite.`),
    { titre: "Lire une droite", ...E("Les nombres seuls donnent le point de départ. Les nombres devant $t$ donnent la direction.", null, choix("Quelle droite est donnée par $x = 2 - t$, $y = 5$, $z = 3t$ ?", [r`Départ $(2\,;5\,;0)$, direction $(-1\,;0\,;3)$`, r`Départ $(-1\,;0\,;3)$, direction $(2\,;5\,;0)$`, r`Départ $(2\,;5\,;3)$, direction $(-1\,;5\,;3)$`], 0, "Pas de $t$ dans $y$ : la direction a 0 à cet endroit. Pas de nombre seul dans $z$ : le départ a 0.", { 1: "Tu as échangé le départ et la direction.", 2: "$z = 3t$, c'est $0 + 3t$ : le départ est 0." })) },
    { titre: "Écrire une droite", ...E("", null, choix(r`Droite passant par $A(3\,;1\,;0)$, de direction $\vec u(2\,;0\,;-1)$.`, ["$x = 3 + 2t$, $y = 1$, $z = -t$", "$x = 2 + 3t$, $y = t$, $z = -1$", "$x = 3 + 2t$, $y = 1 + t$, $z = -t$"], 0, "Départ + $t$ × direction, ligne par ligne.", { 2: "La direction a 0 pour $y$ : $1 + 0t = 1$." })) },
    { titre: "Le point est-il dessus ?", ...E("Il faut le **même** $t$ pour les trois coordonnées.", null, pas(r`$B(4\,;6\,;5)$ est-il sur la droite $x = 1 + t$, $y = 2t$, $z = 1 + t$ ?`, [["$1 + t = 4$", [["$t = 3$", true], ["$t = 5$", false, "$4 - 1 = 3$."]], "Trouve $t$ avec $x$."], ["Avec $t = 3$ : $y = 6$", [["$y$ convient, mais $z = 4$ et pas $5$", true], ["Tout convient", false, "Calcule aussi $z = 1 + 3$."]], "Vérifie les autres."]], "Non, $B$ n'est pas sur la droite.", "")) },
  ]),
  ...partie("2. L'équation d'un plan", [
    { titre: "Un plan et sa flèche", ...E(r`Le plan violet contient tous les points tels que $x + y + z = d$. La flèche orange $\vec n(1\,;1\,;1)$ lui est perpendiculaire : c'est un vecteur normal. Change $d$ : le plan glisse sans tourner.`, plan, but(r`Fais passer le plan par $A(2\,;1\,;3)$.`, (s) => s.d === 6, { d: 6 }, "$2 + 1 + 3 = 6$. Un point est dans le plan quand ses coordonnées vérifient l'équation.")) },
    cours("Lire le vecteur normal", "Un plan a une équation de la forme\n\n$$ax + by + cz + d = 0$$\n\n" + r`Les nombres devant $x$, $y$ et $z$ donnent un vecteur normal : $\vec n(a\,;b\,;c)$.` + "\n\n" + r`$2x - y + 5 = 0$ : $\vec n(2\,;-1\,;0)$. Il n'y a pas de $z$, donc 0.`),
    { titre: "À toi", ...E("", null, paires("Associe chaque plan à un vecteur normal.", [["$x + 3z - 1 = 0$", r`$(1\,;0\,;3)$`], ["$x + 3y = 0$", r`$(1\,;3\,;0)$`], ["$3y - z + 1 = 0$", r`$(0\,;3\,;-1)$`]], "Une lettre absente : 0 à sa place. Le nombre seul ne compte pas.")) },
    exemple("Trouver l'équation d'un plan", r`Le plan passe par $A(1\,;2\,;1)$ et a pour vecteur normal $\vec n(2\,;-1\,;3)$.`, [["$2x - y + 3z + d = 0$", r`Les coefficients viennent de $\vec n$. Il reste à trouver $d$.`], ["$2 \\times 1 - 2 + 3 \\times 1 + d = 0$", "$A$ est dans le plan : on remplace $x$, $y$, $z$ par ses coordonnées."], ["$3 + d = 0$, donc $d = -3$", "On résout."], ["$2x - y + 3z - 3 = 0$", "Voilà le plan."]]),
    { titre: "À toi", ...E(r`Le plan passe par $B(0\,;1\,;4)$ et a pour vecteur normal $\vec n(5\,;2\,;-1)$. Son équation est $5x + 2y - z + d = 0$.`, null, nombre("Combien vaut $d$ ?", 2, "$0 + 2 - 4 + d = 0$, donc $d = 2$.", { i: "Remplace $x$, $y$, $z$ par $0$, $1$, $4$." })) },
  ]),
  ...partie("3. Où ça se coupe ?", [
    { titre: "Une droite et un plan", ...E("Le point cherché est sur la droite **et** dans le plan. On met les formules de la droite dans l'équation du plan : il ne reste que $t$.", null, pas("Où la droite $x = 1 + t$, $y = 2t$, $z = 1 + t$ coupe-t-elle le plan $x + y + z = 10$ ?", [["Remplace", [["$(1 + t) + 2t + (1 + t) = 10$", true], ["$1 + 2 + 1 = 10$", false, "Garde les $t$."]], "Écris l'équation."], ["$2 + 4t = 10$", [["$t = 2$", true], ["$t = 3$", false, "$4t = 8$."]], "Résous."], ["Avec $t = 2$", [[r`$(3\,;4\,;3)$`, true], [r`$(2\,;2\,;2)$`, false, "Remplace $t$ par 2 dans $x$, $y$ et $z$."]], "Donne le point."]], r`Elles se coupent en $(3\,;4\,;3)$`, "")) },
    { titre: "Parallèle au plan", ...E(r`Une droite est parallèle au plan quand sa direction est perpendiculaire à la flèche normale : $\vec u \cdot \vec n = 0$. Sinon, elle coupe le plan.`, null, tri(r`Plan $x + 2y - z = 3$, donc $\vec n(1\,;2\,;-1)$. Que fait une droite de cette direction ?`, ["Coupe le plan", "Parallèle au plan"], [[r`$(1\,;1\,;3)$`, 1], [r`$(1\,;0\,;0)$`, 0], [r`$(2\,;-1\,;0)$`, 1], [r`$(1\,;2\,;-1)$`, 0]], r`Produits scalaires avec $\vec n$ : 0, 1, 0 et 6. La dernière a la même direction que $\vec n$ : elle est même perpendiculaire au plan.`)) },
    { titre: "Deux droites", ...E("Chaque droite a **son** paramètre : $t$ pour l'une, $s$ pour l'autre. Deux voitures peuvent passer au même carrefour à des moments différents.", null, pas(r`$d : (1 + t\,;2 - t\,;3t)$ et $d' : (4 - 2s\,;s\,;1 + 2s)$.`, [["$1 + t = 4 - 2s$ et $2 - t = s$", [["$t = 1$ et $s = 1$", true], ["$t = 2$ et $s = 0$", false, "Vérifie la première : $3 = 4$ ?"]], "Résous ces deux équations."], ["Il reste la troisième : $3t = 1 + 2s$", [["$3 = 3$ : elles se coupent", true], ["Inutile de vérifier", false, "Si : c'est elle qui dit si le croisement a vraiment lieu."]], "Et ensuite ?"]], r`Elles se coupent en $(2\,;1\,;3)$.`, "Si la troisième équation avait été fausse, les droites ne se couperaient pas : parallèles ou non coplanaires.")) },
  ]),
];
export const defi = [E("**Défi.** Les plans $mx + 2y + 4z = 1$ et $x + y + 2z = 5$ sont parallèles.", null, nombre("Que vaut $m$ ?", 2, r`Les flèches normales ont la même direction : $(m\,;2\,;4) = 2 \times (1\,;1\,;2)$.`, { i: "Les vecteurs normaux doivent être colinéaires." }))];
export const fiche = {
  idee: "Une droite : un point et une direction. Un plan : un point et une flèche perpendiculaire.",
  cours: [["Droite", r`Par $A$, de vecteur directeur $\vec u(a\,;b\,;c)$ : $$\begin{cases} x = x_A + at \\ y = y_A + bt \\ z = z_A + ct \end{cases}$$`], ["Plan", r`$ax + by + cz + d = 0$, de vecteur normal $\vec n(a\,;b\,;c)$.`], ["Droite et plan", r`$\vec u \cdot \vec n = 0$ : parallèles (ou droite contenue dans le plan). Sinon : un point commun.`], ["Deux plans", "Parallèles quand leurs vecteurs normaux sont colinéaires. Sinon, ils se coupent selon une droite."]],
  methodes: [["Équation d'un plan", [r`Écris $ax + by + cz + d = 0$ avec les coordonnées de $\vec n$.`, "Remplace $x$, $y$, $z$ par un point du plan.", "Trouve $d$."], "$2x - y + 3z - 3 = 0$"], ["Intersection d'une droite et d'un plan", ["Remplace $x$, $y$, $z$ par les formules de la droite.", "Résous l'équation en $t$.", "Remets $t$ dans la droite."], "$2 + 4t = 10$, $t = 2$."], ["Intersection de deux droites", ["Utilise deux lettres : $t$ et $s$.", "Résous avec deux équations.", "Vérifie avec la troisième."], ""]],
  pieges: [["Échanger le point et la direction.", "Les nombres devant $t$ sont la direction."], ["Garder la même lettre $t$ pour deux droites.", "Il faut deux paramètres différents."], ["Oublier la troisième vérification.", "Le même $t$ doit marcher partout."]],
  test: [["Direction de $x = 4$, $y = 1 - 2t$, $z = t$ ?", r`$(0\,;-2\,;1)$`], [r`$(1\,;1\,;1)$ est-il dans le plan $x + 2y - 3z = 0$ ?`, "$1 + 2 - 3 = 0$ : oui."], ["Vecteur normal de $z = 5$ ?", r`$(0\,;0\,;1)$ : c'est un plan horizontal.`]],
};
export const cartes = [
  formule(r`Représentation paramétrique : droite par $A$, direction $\vec u(a\,;b\,;c)$`, "$x = x_A + at$\n$y = y_A + bt$\n$z = z_A + ct$"),
  formule("Vecteur normal du plan $ax + by + cz + d = 0$", r`$\vec n(a\,;b\,;c)$`),
  formule("Quand une droite est-elle parallèle à un plan ?", r`Quand $\vec u \cdot \vec n = 0$`),
  methode("Équation d'un plan avec un point et un vecteur normal", [r`J'écris $ax + by + cz + d = 0$ avec $\vec n(a\,;b\,;c)$`, "Je remplace par les coordonnées du point", "Je trouve $d$"]),
  methode("Où une droite coupe-t-elle un plan ?", ["Je remplace $x$, $y$, $z$ dans l'équation du plan", "Je trouve $t$", "Je remets $t$ dans la droite"]),
];
export const retenir = [r`Droite : départ + $t$ × direction.`, r`Plan $ax + by + cz + d = 0$ : vecteur normal $\vec n(a\,;b\,;c)$.`, "Intersection : on remplace, puis on cherche $t$."];
export const labo = droite;
