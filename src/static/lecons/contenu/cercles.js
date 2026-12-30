import { r, E, choix, nombre, but, tri, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { V, B, G, O, R, DOUX, plus } from "./outils.js";
const rond = (d, a, b, R, col, p = {}) => d.sc.add("ellipse", { cx: d.X(a), cy: d.Y(b), rx: d.X(R) - d.X(0), ry: d.Y(0) - d.Y(R), fill: "none", stroke: col, "stroke-width": 2.5, ...p });
const carre = (v, x) => v ? `(${x} ${plus(-v)})^2` : `${x}^2`;
const reglable = (p = {}, cible) => ["repere", { x: [-7, 7], y: [-6, 6], h: 291, init: { R: 2 }, curseurs: { R: { nom: "Rayon $R$", min: 1, max: 5 } }, points: [{ nom: "C", x: 0, y: 0 }], avant: (d, s) => { if (cible) rond(d, ...cible, DOUX, { "stroke-dasharray": "6 5" }); rond(d, s.C.x, s.C.y, s.R, V); d.seg(s.C.x, s.C.y, s.C.x + s.R, s.C.y, B); }, lecture: (s) => `$${carre(s.C.x, "x")} + ${carre(s.C.y, "y")} = ${s.R ** 2}$`, ...p }];
const parabole = ["repere", { x: [-2, 8], y: [-1, 9], h: 300, init: { a: 0 }, courbes: [{ f: (x) => (x - 3) ** 2 + 2 }], curseurs: { a: { nom: "Axe $x =$", min: 0, max: 6 } }, plus: (d, s) => { d.seg(s.a, -1, s.a, 9, O, { "stroke-dasharray": "5 4" }); for (const e of [1, 2]) { const u = 3 - e, v = 2 * s.a - u, y = e * e + 2; d.pt(u, y, "", B); if (v > -2 && v < 8) d.pt(v, y, "", G, false); } } }];

export const intro = {
  pourquoi: "Une antenne couvre 3 km autour d'elle. Quels endroits sont juste à la limite ? Tous les points à la **même distance** : un cercle. On va apprendre à décrire un cercle par une équation.",
  savoir: ["écrire l'équation d'un cercle ;", "lire son centre et son rayon ;", "dire si un point est dedans, dessus ou dehors ;", "reconnaître un cercle dans une équation développée."],
  avant: [r`La distance entre deux points vient de Pythagore : $AB^2 = (x_B - x_A)^2 + (y_B - y_A)^2$.`, "$(x - 3)^2 = x^2 - 6x + 9$."],
};
export const etapes = [
  ...partie("1. La même distance partout", [
    { titre: "La limite de l'antenne", ...E("L'antenne est en $O(0\\,;0)$ et porte à 5 km. Déplace $M$. Les points **exactement** à la limite restent en vert.", ["repere", { x: [-7, 7], y: [-6, 6], h: 291, init: { ok: [] }, points: [{ nom: "M", x: 1, y: 2 }], avant: (d, s) => { const { x, y } = s.M; if (x * x + y * y === 25 && !s.ok.some(([a, b]) => a === x && b === y)) s.ok = [...s.ok, [x, y]]; for (const [a, b] of s.ok) d.pt(a, b, "", G); d.seg(0, 0, x, y, B); d.pt(0, 0, "O", V); }, lecture: (s) => `$OM^2 = ${s.M.x ** 2} + ${s.M.y ** 2} = ${s.M.x ** 2 + s.M.y ** 2}$, il faut 25` }], but("Trouve au moins **quatre** points à 5 km.", (s) => s.ok.length >= 4, { ok: [[3, 4], [4, 3], [0, 5], [5, 0]], M: { x: 5, y: 0 } }, r`Tous vérifient $x^2 + y^2 = 25$. C'est l'équation du cercle : 25, c'est $5^2$.`, (s) => s.ok.length ? `Déjà ${s.ok.length}.` : "Essaie $(3\\,;4)$ : $9 + 16 = 25$.")) },
    cours("L'équation d'un cercle", r`Un point $M(x\,;y)$ est sur le cercle de centre $(a\,;b)$ et de rayon $R$ quand sa distance au centre vaut $R$. Avec Pythagore, au carré :` + "\n\n" + "$$(x - a)^2 + (y - b)^2 = R^2$$\n\n" + r`Exemple : centre $(2\,;1)$ et rayon 3 donnent $(x - 2)^2 + (y - 1)^2 = 9$.`),
    { titre: "À toi", ...E("Déplace le centre et règle le rayon. L'équation s'écrit sous la figure.", reglable({}, [2, -1, 3]), but("Amène ton cercle sur le cercle en pointillés.", (s) => s.C.x === 2 && s.C.y === -1 && s.R === 3, { C: { x: 2, y: -1 }, R: 3 }, r`$(x - 2)^2 + (y + 1)^2 = 9$. Le centre a pour ordonnée $-1$, et on lit $y + 1$ : le signe est inversé, car $y - (-1) = y + 1$.`, (s) => s.C.x !== 2 || s.C.y !== -1 ? "Commence par placer le centre." : "Ajuste le rayon.")) },
  ]),
  ...partie("2. Lire une équation", [
    exemple("Centre et rayon", "Quel cercle se cache derrière cette équation ?\n\n$(x + 4)^2 + (y - 2)^2 = 36$", [["$x + 4 = x - (-4)$", "La formule contient $x - a$, donc $a = -4$."], ["$y - 2$", "Donc $b = 2$."], ["$R^2 = 36$, donc $R = 6$", "Le nombre de droite est le rayon **au carré**."], [r`Centre $(-4\,;2)$, rayon 6`, "Signes opposés pour le centre, racine carrée pour le rayon."]]),
    { titre: "À toi", ...E("", null, paires("Associe équation et cercle.", [["$(x - 3)^2 + (y - 1)^2 = 4$", r`Centre $(3\,;1)$, rayon 2`], ["$(x + 3)^2 + (y - 1)^2 = 4$", r`Centre $(-3\,;1)$, rayon 2`], ["$(x - 3)^2 + (y - 1)^2 = 16$", r`Centre $(3\,;1)$, rayon 4`], ["$x^2 + y^2 = 4$", r`Centre $(0\,;0)$, rayon 2`]], "$x^2$ tout seul, c'est $(x - 0)^2$.")) },
    { titre: "Dedans, dessus ou dehors ?", ...E("Remplace $x$ et $y$ dans $x^2 + y^2$, puis compare à 25. Plus petit : le point est dedans. Égal : dessus. Plus grand : dehors.", null, tri("Où sont ces points par rapport au cercle $x^2 + y^2 = 25$ ?", ["Dedans", "Dessus", "Dehors"], [[r`$(3\,;4)$`, 1], [r`$(1\,;2)$`, 0], [r`$(5\,;1)$`, 2], [r`$(0\,;-5)$`, 1], [r`$(-3\,;3)$`, 0]], "$25 + 1 = 26$ : dehors. $9 + 9 = 18$ : dedans.")) },
    { titre: "Avec un diamètre", ...E(r`On connaît seulement un diamètre $[AB]$. Où est le centre ? Combien mesure le rayon ?`, reglable({ points: [{ nom: "C", x: 0, y: 0 }], plus: (d) => { d.seg(-1, 2, 5, 2, G, { "stroke-dasharray": "4 4" }); d.pt(-1, 2, "A", G); d.pt(5, 2, "B", G); } }), but("Construis ce cercle.", (s) => s.C.x === 2 && s.C.y === 2 && s.R === 3, { C: { x: 2, y: 2 }, R: 3 }, r`Le centre est le milieu $(2\,;2)$. Le rayon est la moitié de $AB = 6$. D'où $(x - 2)^2 + (y - 2)^2 = 9$.`, "Le centre est le milieu de $[AB]$.")) },
  ]),
  ...partie("3. Une équation déguisée", [
    cours("Le problème", r`Si on développe $(x - 2)^2 + (y + 3)^2 = 25$, on obtient $x^2 + y^2 - 4x + 6y - 12 = 0$. Le centre et le rayon ne se voient plus.` + "\n\n" + r`Pour revenir en arrière, on refait les carrés. L'idée : $x^2 - 4x$ est le début de $(x - 2)^2 = x^2 - 4x + 4$. On écrit donc` + "\n\n" + "$$x^2 - 4x = (x - 2)^2 - 4$$"),
    { titre: "Refaire un carré", ...E("On prend la **moitié** du nombre devant $x$, puis on enlève son carré.", null, choix("$x^2 - 10x$ est égal à :", ["$(x - 5)^2 - 25$", "$(x - 10)^2 - 100$", "$(x - 5)^2 + 25$"], 0, "La moitié de 10 est 5, et $(x - 5)^2 = x^2 - 10x + 25$. On enlève le 25 en trop.", { 1: "Prends la moitié : 5.", 2: "Le 25 est en trop, il faut l'enlever." })) },
    exemple("Retrouver le cercle", "Cherchons le centre et le rayon de :\n\n$x^2 + y^2 - 6x + 2y + 1 = 0$", [["$x^2 - 6x = (x - 3)^2 - 9$", "On s'occupe des $x$."], ["$y^2 + 2y = (y + 1)^2 - 1$", "Puis des $y$."], ["$(x - 3)^2 - 9 + (y + 1)^2 - 1 + 1 = 0$", "On remplace dans l'équation."], ["$(x - 3)^2 + (y + 1)^2 = 9$", "On range les nombres à droite."], [r`Centre $(3\,;-1)$, rayon 3`, "On lit."]]),
    { titre: "À toi", ...E("", null, pas("Quel est ce cercle : $x^2 + y^2 - 4x + 6y - 12 = 0$ ?", [["$x^2 - 4x$", [["$(x - 2)^2 - 4$", true], ["$(x - 4)^2 - 16$", false, "La moitié de 4, c'est 2."]], "Refais le carré en $x$."], ["$y^2 + 6y$", [["$(y + 3)^2 - 9$", true], ["$(y + 3)^2 + 9$", false, "On **enlève** le 9 en trop."]], "Et en $y$."], ["$(x - 2)^2 + (y + 3)^2 - 4 - 9 - 12 = 0$", [["$(x - 2)^2 + (y + 3)^2 = 25$", true], ["$(x - 2)^2 + (y + 3)^2 = -25$", false, "Les nombres changent de signe en passant à droite."]], "Range."]], r`Centre $(2\,;-3)$, rayon 5`, "")) },
    { titre: "Un faux cercle", ...E("On a transformé une équation, et on arrive à $(x + 1)^2 + y^2 = -4$.", null, choix("Que représente-t-elle ?", ["Rien : aucun point ne convient", r`Un cercle de centre $(-1\,;0)$ et de rayon 2`, "Un seul point"], 0, "Une somme de carrés ne peut pas être négative.")) },
  ]),
  ...partie("4. La parabole et son axe", [
    { titre: "Chercher le miroir", ...E("$y = x^2 - 6x + 11$ est une parabole. Fais glisser l'axe : chaque point bleu a un reflet vert. L'axe est bon quand tous les reflets tombent sur la courbe.", parabole, but("Trouve l'axe de symétrie.", (s) => s.a === 3, { a: 3 }, r`L'axe est $x = 3$. On le calcule avec $x = -\dfrac{b}{2a}$, ici $\dfrac{6}{2} = 3$. Le sommet est sur l'axe : $y = 9 - 18 + 11 = 2$, donc $S(3\,;2)$.`)) },
  ]),
];
export const defi = [E("**Défi.** Le cercle $x^2 + y^2 = 25$ rencontre la droite $y = 3$ en deux points.", null, nombre("Quelle distance les sépare ?", 8, "$x^2 = 25 - 9 = 16$, donc $x = 4$ ou $x = -4$. La distance vaut 8.", { i: "Remplace $y$ par 3." }))];
export const fiche = {
  idee: "Un cercle est l'ensemble des points à la même distance du centre. Son équation est le théorème de Pythagore écrit avec des lettres.",
  cours: [["Équation d'un cercle", r`Centre $(a\,;b)$ et rayon $R$ :` + "\n\n$$(x - a)^2 + (y - b)^2 = R^2$$"], ["Position d'un point", "On remplace : résultat plus petit que $R^2$, dedans ; égal, dessus ; plus grand, dehors."], ["Parabole $y = ax^2 + bx + c$", r`Axe de symétrie : $x = -\dfrac{b}{2a}$. Le sommet est sur l'axe.`]],
  methodes: [["Lire le centre et le rayon", ["Centre : prends les nombres avec le signe opposé.", "Rayon : prends la racine carrée du nombre de droite."], r`$(x + 4)^2 + (y - 2)^2 = 36$ : centre $(-4\,;2)$, rayon 6.`],
    ["Partir de la forme développée", ["Regroupe les $x$, puis les $y$.", r`Refais les carrés : $x^2 - 6x = (x - 3)^2 - 9$.`, "Passe les nombres à droite.", "Lis le centre et le rayon."], r`$x^2 + y^2 - 6x + 2y + 1 = 0$ devient $(x - 3)^2 + (y + 1)^2 = 9$.`]],
  pieges: [["Rayon 36 pour $\\dots = 36$.", "36 est le rayon **au carré** : $R = 6$."], [r`$(x + 4)^2$ donne un centre en $4$.`, "Le signe est opposé : $-4$."], ["Oublier d'enlever le carré en trop.", "$x^2 - 6x = (x - 3)^2 - 9$, pas $(x - 3)^2$."]],
  test: [[r`Équation du cercle de centre $(1\,;-2)$ et de rayon 4 ?`, "$(x - 1)^2 + (y + 2)^2 = 16$"], ["Centre et rayon de $x^2 + (y - 5)^2 = 49$ ?", r`$(0\,;5)$ et 7`], [r`$(2\,;2)$ et le cercle $x^2 + y^2 = 9$ ?`, "$4 + 4 = 8$ : dedans."], ["Écris $x^2 + 8x$ avec un carré.", "$(x + 4)^2 - 16$"]],
};
export const cartes = [
  formule(r`Équation du cercle de centre $(a\,;b)$ et de rayon $R$`, "$(x - a)^2 + (y - b)^2 = R^2$"),
  formule(r`Centre et rayon de $(x + 4)^2 + (y - 2)^2 = 36$`, r`Centre $(-4\,;2)$, rayon 6` + "\nSignes opposés, racine carrée"),
  formule("Refaire un carré : $x^2 - 6x$", "$(x - 3)^2 - 9$\nLa moitié, puis on enlève son carré"),
  methode("Reconnaître un cercle dans une forme développée", ["Je regroupe les $x$ et les $y$", "Je refais chaque carré", "Je passe les nombres à droite", "Je lis le centre et le rayon"]),
  formule("Axe de symétrie de la parabole $y = ax^2 + bx + c$", r`$x = -\dfrac{b}{2a}$`),
];
export const retenir = [r`Centre $(a\,;b)$, rayon $R$ : $(x - a)^2 + (y - b)^2 = R^2$.`, "Forme développée : on refait les carrés.", r`Parabole : axe $x = -\dfrac{b}{2a}$.`];
export const labo = reglable();
