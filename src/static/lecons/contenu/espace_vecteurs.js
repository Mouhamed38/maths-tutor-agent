import { r, E, choix, nombre, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { V, B, G, O, DOUX } from "./outils.js";
import { co, espace, cube } from "./espace.js";
const placer = espace({ init: { x: 1, y: 1, z: 1 }, curseurs: { x: { nom: "$x$", max: 5 }, y: { nom: "$y$", max: 5 }, z: { nom: "$z$", max: 5 } }, dessine: (e, s, x) => {
  const { x: a, y: b, z: c } = s, t = { "stroke-dasharray": "4 4", "stroke-width": 1.5 }; e.seg([0, 0, 0], [a, 0, 0], B, { "stroke-width": 4 }); e.seg([a, 0, 0], [a, b, 0], G, { "stroke-width": 4 }); e.seg([a, b, 0], [a, b, c], O, { "stroke-width": 4 });
  e.seg([0, 0, 0], [a, b, 0], DOUX, t); e.seg([0, b, 0], [a, b, 0], DOUX, t); e.pt([a, b, c], "M", V); x.lire(`$M${co([a, b, c])}$`);
} });
const U = [2, 1, 0], W = [0, 1, 2], combi = (s) => U.map((u, i) => s.a * u + s.b * W[i]);
const plan = espace({ init: { a: 0, b: 1, rot: 80 }, curseurs: { a: { nom: "$a$", max: 2 }, b: { nom: "$b$", max: 2 } }, dessine: (e, s, x) => {
  e.poly([[0, 0, 0], [4, 2, 0], [4, 4, 4], [0, 2, 4]], "rgba(154,143,255,.18)", { stroke: V }); const D = U.map((u) => s.a * u); e.seg([0, 0, 0], D, B, { "stroke-width": 5, opacity: .5 }); e.vec([0, 0, 0], U, B, "u"); e.vec([0, 0, 0], W, G, "v"); e.vec(D, W.map((w) => s.b * w), G); e.pt([4, 3, 2], "C", O); e.pt(combi(s), "", V);
  x.lire(r`$${s.a}\,\vec u + ${s.b}\,\vec v = ${co(combi(s))}$`);
} });

export const intro = {
  pourquoi: "Un drone ne se repère pas avec deux nombres : il en faut un troisième, l'altitude. Tout ce que tu sais sur les vecteurs continue de marcher, avec une ligne de plus.",
  savoir: ["repérer un point dans l'espace ;", "calculer avec des vecteurs à trois coordonnées ;", "savoir si des points sont alignés, si des vecteurs sont coplanaires ;", "reconnaître la position de deux droites."],
  avant: [r`Dans le plan, $\overrightarrow{AB}(x_B - x_A\,;y_B - y_A)$.`, "Un vecteur est un déplacement : une direction, un sens, une longueur."],
};
export const etapes = [
  ...partie("1. Se repérer en 3D", [
    { titre: "Avancer, tourner, monter", ...E("Trois nombres : on avance de $x$, on part sur le côté de $y$, puis on **monte** de $z$. Fais tourner la figure avec le dernier curseur pour bien voir.", placer, but(r`Place $M$ en $(3\,;2\,;4)$.`, (s) => s.x === 3 && s.y === 2 && s.z === 4, { x: 3, y: 2, z: 4 }, "Bleu 3, vert 2, orange 4. La troisième coordonnée s'appelle la **cote** : c'est la hauteur.")) },
    { titre: "Le sol", ...E("", placer, choix("Où se trouvent tous les points dont la cote $z$ vaut 0 ?", ["Sur le sol, le plan de $x$ et $y$", "Sur l'axe vertical", "À l'origine seulement"], 0, "On ne monte pas : on reste au sol, mais on peut aller partout dessus. Règle $z$ sur 0 et promène-toi.")) },
  ]),
  ...partie("2. Calculer avec des vecteurs", [
    exemple("Arrivée moins départ", r`$A(1\,;2\,;3)$ et $B(4\,;0\,;5)$. On cherche $\overrightarrow{AB}$, le déplacement de $A$ vers $B$.`, [["$x$ : $4 - 1 = 3$", "Coordonnée de l'arrivée moins celle du départ."], ["$y$ : $0 - 2 = -2$", "Attention aux signes."], ["$z$ : $5 - 3 = 2$", "La ligne de plus."], [r`$\overrightarrow{AB}(3\,;-2\,;2)$`, "Exactement comme dans le plan."]]),
    { titre: "À toi", ...E("", null, choix(r`$C(2\,;5\,;1)$ et $D(0\,;6\,;4)$. Que vaut $\overrightarrow{CD}$ ?`, [r`$(-2\,;1\,;3)$`, r`$(2\,;-1\,;-3)$`, r`$(2\,;11\,;5)$`], 0, "$0 - 2$, $6 - 5$, $4 - 1$.", { 1: r`Ça, c'est $\overrightarrow{DC}$.`, 2: "On soustrait, on n'additionne pas." })) },
    { titre: "Le milieu", ...E("Pour le milieu, on fait la moyenne de chaque coordonnée.", null, nombre(r`$A(1\,;4\,;-2)$ et $B(5\,;0\,;8)$. Quelle est la cote ($z$) du milieu de $[AB]$ ?`, 3, r`$\dfrac{-2 + 8}{2} = 3$. Le milieu est $(3\,;2\,;3)$.`, { i: "Moyenne de $-2$ et de 8." })) },
  ]),
  ...partie("3. Même direction", [
    cours("Vecteurs colinéaires", "Deux vecteurs sont **colinéaires** quand ils ont la même direction : l'un est l'autre multiplié par un nombre.\n\n" + r`$\vec u(2\,;-1\,;3)$ et $\vec v(4\,;-2\,;6)$ : tout est multiplié par 2, donc $\vec v = 2\vec u$.` + "\n\nIl faut le **même** nombre pour les trois coordonnées."),
    { titre: "À toi", ...E("", null, tri(r`Colinéaires à $\vec u(2\,;-1\,;3)$ ?`, ["Oui", "Non"], [[r`$(4\,;-2\,;6)$`, 0], [r`$(-2\,;1\,;-3)$`, 0], [r`$(4\,;-2\,;3)$`, 1], [r`$(1\,;-0,5\,;1,5)$`, 0], [r`$(3\,;0\,;4)$`, 1]], r`On multiplie par $2$, par $-1$, par $0,5$. Pour $(4\,;-2\,;3)$, la dernière coordonnée ne suit pas.`)) },
    { titre: "Points alignés", ...E(r`$A$, $B$ et $C$ sont alignés quand $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires : même direction en partant du même point.`, null, pas(r`$A(1\,;0\,;2)$, $B(3\,;1\,;1)$ et $C(7\,;3\,;-1)$ sont-ils alignés ?`, [[r`$\overrightarrow{AB}(2\,;1\,;-1)$`, [[r`$\overrightarrow{AC}(6\,;3\,;-3)$`, true], [r`$\overrightarrow{AC}(8\,;3\,;1)$`, false, "On soustrait les coordonnées de $A$, on ne les ajoute pas."]], r`Et $\overrightarrow{AC}$ ?`], [r`$(2\,;1\,;-1)$ et $(6\,;3\,;-3)$`, [[r`$\overrightarrow{AC} = 3\overrightarrow{AB}$`, true], ["Pas de lien", false, r`Compare chaque coordonnée : $6 = 3 \times 2$…`]], "Compare."]], "Oui, ils sont alignés.", "")) },
  ]),
  ...partie("4. Se déplacer dans un plan", [
    { titre: "Deux vecteurs font un plan", ...E(r`Tu ne peux avancer que dans deux directions : $\vec u(2\,;1\,;0)$ en bleu et $\vec v(0\,;1\,;2)$ en vert. Avec eux, tu atteins les points de la surface violette, et seulement ceux-là.`, plan, but(r`Atteins le point $C(4\,;3\,;2)$.`, (s) => s.a === 2 && s.b === 1, { a: 2, b: 1 }, r`Deux fois $\vec u$ et une fois $\vec v$ : $2\vec u + \vec v = (4\,;3\,;2)$.`)) },
    cours("Vecteurs coplanaires", r`Trois vecteurs sont **coplanaires** quand ils tiennent dans un même plan, comme trois crayons posés à plat sur une table.` + "\n\n" + r`$\vec w$ est dans le plan de $\vec u$ et $\vec v$ si on peut l'écrire` + "\n\n" + r`$$\vec w = a\vec u + b\vec v$$` + "\n\nCette écriture s'appelle une **combinaison linéaire** de $\\vec u$ et $\\vec v$."),
    exemple("Trouver a et b", r`$\vec u(2\,;1\,;0)$, $\vec v(0\,;1\,;2)$ et $\vec w(6\,;5\,;4)$ sont-ils coplanaires ?`, [["$2a = 6$, donc $a = 3$", "Première coordonnée."], ["$2b = 4$, donc $b = 2$", "Troisième coordonnée."], ["$a + b = 3 + 2 = 5$", "On **vérifie** avec la deuxième coordonnée : elle doit donner 5. C'est bon."], [r`$\vec w = 3\vec u + 2\vec v$`, "Oui, ils sont coplanaires. Si la vérification avait échoué, la réponse serait non."]]),
    { titre: "Une base de l'espace", ...E("Pour aller **partout**, il faut trois vecteurs non coplanaires. On dit qu'ils forment une **base** de l'espace.", null, choix(r`$\vec u(1\,;0\,;0)$, $\vec v(0\,;1\,;0)$ et $\vec w(2\,;3\,;0)$ forment-ils une base ?`, ["Non, ils sont coplanaires", "Oui, car il y en a trois", "Oui, car aucun n'est nul"], 0, r`Leur cote est toujours 0 : avec eux, impossible de quitter le sol. Et en effet $\vec w = 2\vec u + 3\vec v$.`)) },
  ]),
  ...partie("5. Deux droites dans l'espace", [
    { titre: "Un troisième cas", ...E("Sur une feuille, deux droites qui ne se coupent pas sont parallèles. Dans l'espace, non ! Pense à un pont au-dessus d'une route. Tourne le cube et regarde $(AB)$ et $(CG)$.", cube([["AB", B], ["CG", O]]), choix("Que peut-on dire de ces deux droites ?", ["Elles ne se coupent pas et ne sont pas parallèles", "Elles sont parallèles", "Elles se coupent"], 0, "On dit qu'elles sont **non coplanaires** : aucun plan ne les contient toutes les deux.")) },
    { titre: "À toi", ...E("Sécantes veut dire : elles se coupent. Tourne le cube pour vérifier.", cube([]), tri("Dans le cube, comment sont ces droites ?", ["Parallèles", "Sécantes", "Non coplanaires"], [["$(AB)$ et $(HG)$", 0], ["$(AC)$ et $(BD)$", 1], ["$(AE)$ et $(FG)$", 2], ["$(AF)$ et $(DG)$", 0], ["$(AG)$ et $(CE)$", 1]], r`$(AC)$ et $(BD)$ sont les diagonales d'une face. $(AG)$ et $(CE)$ se coupent au centre du cube.`)) },
  ]),
];
export const defi = [E(r`**Défi.** $A(1\,;1\,;1)$, $B(2\,;3\,;0)$ et $C(4\,;y\,;-2)$ sont alignés.`, null, nombre("Que vaut $y$ ?", 7, r`$\overrightarrow{AB}(1\,;2\,;-1)$ et $\overrightarrow{AC}(3\,;y-1\,;-3)$ : on multiplie par 3, donc $y - 1 = 6$.`, { i: r`Trouve d'abord par combien on multiplie $\overrightarrow{AB}$ pour avoir $\overrightarrow{AC}$.` }))];
export const fiche = {
  idee: "Comme dans le plan, avec une troisième coordonnée : la hauteur.",
  cours: [["Vecteur", r`$\overrightarrow{AB}(x_B - x_A\,;y_B - y_A\,;z_B - z_A)$`], ["Milieu", "La moyenne de chaque coordonnée."], ["Colinéaires", r`$\vec v = k\vec u$ : même direction. $A$, $B$, $C$ alignés : $\overrightarrow{AB}$ et $\overrightarrow{AC}$ colinéaires.`], ["Coplanaires", r`$\vec w = a\vec u + b\vec v$ : les trois tiennent dans un même plan.`], ["Base", "Trois vecteurs non coplanaires."], ["Deux droites", "Parallèles, sécantes, ou non coplanaires."]],
  methodes: [["Montrer que des points sont alignés", [r`Calcule $\overrightarrow{AB}$ et $\overrightarrow{AC}$.`, "Cherche un nombre $k$ qui marche pour les trois coordonnées.", "Conclus."], r`$(2\,;1\,;-1)$ et $(6\,;3\,;-3)$ : $k = 3$.`], ["Montrer que trois vecteurs sont coplanaires", [r`Écris $\vec w = a\vec u + b\vec v$ : trois équations.`, "Trouve $a$ et $b$ avec deux d'entre elles.", "Vérifie avec la troisième."], r`$2a = 6$, $2b = 4$, puis $a + b = 5$ ✓`]],
  pieges: [["Départ moins arrivée.", "C'est **arrivée moins départ**."], ["Oublier de vérifier la troisième équation.", "C'est elle qui décide."], ["« Elles ne se coupent pas, donc elles sont parallèles ».", "Faux dans l'espace."]],
  test: [[r`$A(0\,;1\,;2)$, $B(3\,;1\,;0)$ : $\overrightarrow{AB}$ ?`, r`$(3\,;0\,;-2)$`], [r`$(1\,;2\,;3)$ et $(2\,;4\,;5)$ sont-ils colinéaires ?`, r`Non : $2 \times 3 = 6 \neq 5$.`], ["Que faut-il pour former une base de l'espace ?", "Trois vecteurs non coplanaires."]],
};
export const cartes = [
  formule(r`Coordonnées de $\overrightarrow{AB}$ dans l'espace`, r`$(x_B - x_A\,;y_B - y_A\,;z_B - z_A)$`),
  formule(r`Quand $\vec u$ et $\vec v$ sont-ils colinéaires ?`, r`Quand $\vec v = k\vec u$`),
  formule(r`Quand $\vec u$, $\vec v$ et $\vec w$ sont-ils coplanaires ?`, r`Quand $\vec w = a\vec u + b\vec v$`),
  methode("Montrer que $A$, $B$ et $C$ sont alignés", [r`Je calcule $\overrightarrow{AB}$ et $\overrightarrow{AC}$`, r`Je cherche $k$ tel que $\overrightarrow{AC} = k\overrightarrow{AB}$`, "Je vérifie les trois coordonnées"]),
  formule("Trois positions possibles de deux droites dans l'espace", "Parallèles\nSécantes\nNon coplanaires"),
];
export const retenir = [r`$\overrightarrow{AB}$ : arrivée moins départ, sur trois coordonnées.`, r`Coplanaires : $\vec w = a\vec u + b\vec v$`, "Deux droites : parallèles, sécantes **ou non coplanaires**."];
export const labo = placer;
