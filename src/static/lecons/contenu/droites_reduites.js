import { r, E, choix, nombre, but, tri, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, TRAIT, lin, plus } from "./outils.js";


const regle = (p = {}) => ["repere", { x: [-5, 6], y: [-5, 6], h: 300, init: { m: 1, p: 1 }, curseurs: { m: { nom: "Pente $m$", min: -3, max: 3 }, p: { nom: "Hauteur au départ $p$", min: -4, max: 4 } }, courbes: [{ f: (x, s) => s.m * x + s.p }], avant: (d, s) => { d.seg(0, s.p, 1, s.p, G, { "stroke-width": 4 }); d.seg(1, s.p, 1, s.p + s.m, B, { "stroke-width": 4 }); }, plus: (d, s) => d.pt(0, s.p, "", O), lecture: (s) => `$y = ${lin(s.m, s.p)}$`, ...p }];
const pente = ["repere", { x: [-4, 7], y: [-4, 6], h: 285, points: [{ nom: "A", x: -1, y: 1, c: V }, { nom: "B", x: 2, y: 4 }], avant: (d, s) => { const { A, B: b } = s; if (A.x !== b.x) d.courbe((x) => A.y + (b.y - A.y) / (b.x - A.x) * (x - A.x), TRAIT); else d.seg(A.x, -4, A.x, 6, TRAIT); d.seg(A.x, A.y, b.x, A.y, G, { "stroke-width": 3 }); d.seg(b.x, A.y, b.x, b.y, B, { "stroke-width": 3 }); }, lecture: (s) => { const u = s.B.x - s.A.x, v = s.B.y - s.A.y; return u ? `$m = \\dfrac{${v}}{${u}}${Number.isInteger(v / u) ? ` = ${v / u}` : Number.isInteger(100 * v / u) ? ` = ${fr(v / u)}` : ""}$` : "Droite verticale : **pas de pente**"; } }];
const mystere = ["repere", { x: [-4, 5], y: [-3, 6], h: 285, courbes: [{ f: (x) => -2 * x + 3 }], plus: (d) => { d.pt(0, 3, "", O); d.pt(1, 1, "", O); d.pt(2, -1, "", O); } }];

export const intro = {
  pourquoi: "Sur un panneau de montagne, « 8 % » donne la pente de la route. Pour décrire une droite, il suffit de la même information, plus un point de départ. Deux nombres, et la droite est entièrement connue.",
  savoir: ["lire l'équation réduite d'une droite ;", "la calculer avec deux points ;", "reconnaître des droites parallèles."],
  avant: ["Un point $(x\\,;y)$ est sur une courbe quand ses coordonnées vérifient l'équation.", "Une fonction affine : $f(x) = mx + p$."],
};
export const etapes = [
  ...partie("1. Deux réglages", [
    { titre: "Construire une droite", ...E("Le point orange est le départ, à la hauteur $p$. Ensuite, quand on avance de 1 (vert), on monte de $m$ (bleu).", regle(), but("Règle la droite pour qu'elle parte de la hauteur $-2$ et monte de 3 à chaque pas.", (s) => s.m === 3 && s.p === -2, { m: 3, p: -2 }, "Son équation est $y = 3x - 2$.")) },
    cours("L'équation réduite", r`Une droite qui n'est pas verticale a une équation $y = mx + p$.` + "\n\n$m$ est la **pente**, ou **coefficient directeur** : de combien on monte quand on avance de 1.\n\n$p$ est l'**ordonnée à l'origine** : la hauteur où la droite coupe l'axe vertical.\n\nUn point est sur la droite quand ses coordonnées vérifient l'équation."),
    { titre: "Lire", ...E("", null, paires("Associe chaque équation à sa description.", [["$y = 2x - 5$", "pente 2, départ −5"], ["$y = -5x + 2$", "pente −5, départ 2"], ["$y = 4$", "horizontale, à la hauteur 4"], ["$y = x$", "pente 1, passe par l'origine"]], "$y = 4$, c'est $y = 0x + 4$ : la pente vaut 0.")) },
    { titre: "Est-il dessus ?", ...E("On remplace $x$, et on regarde si on trouve $y$.", null, tri("Ces points sont-ils sur la droite $y = 2x - 5$ ?", ["Oui", "Non"], [["$(3\\,;1)$", 0], ["$(0\\,;5)$", 1], ["$(-1\\,;-7)$", 0], ["$(4\\,;2)$", 1]], r`$2 \times 3 - 5 = 1$, oui. $2 \times 0 - 5 = -5$, non. $2 \times (-1) - 5 = -7$, oui. $2 \times 4 - 5 = 3$, non.`)) },
  ]),
  ...partie("2. Lire une équation sur un dessin", [
    { titre: "Deux questions", ...E("1. Où coupe-t-elle l'axe vertical ? 2. Quand j'avance de 1, de combien je monte ou je descends ?", mystere, choix("Quelle est l'équation de cette droite ?", ["$y = -2x + 3$", "$y = 2x + 3$", "$y = 3x - 2$"], 0, "Elle part de la hauteur 3, et descend de 2 à chaque pas.", { 1: "Elle descend de gauche à droite.", 2: "$p$ est la hauteur sur l'axe vertical." })) },
  ]),
  ...partie("3. Avec deux points", [
    { titre: "La pente", ...E("Déplace A et B. Vert : l'avancée. Bleu : la montée.", pente, choix("Comment calcule-t-on la pente ?", ["Montée divisée par avancée", "Avancée divisée par montée", "Montée moins avancée"], 0, r`$m = \dfrac{y_B - y_A}{x_B - x_A}$. Si la droite est verticale, l'avancée vaut 0 et il n'y a pas de pente.`)) },
    exemple("Trouver l'équation", "La droite passe par $A(2\\,;1)$ et $B(4\\,;7)$.", [[r`$m = \dfrac{7 - 1}{4 - 2} = \dfrac{6}{2} = 3$`, "La pente : différence des $y$ sur différence des $x$."], ["$y = 3x + p$", "Il manque $p$."], [r`$1 = 3 \times 2 + p$`, "Le point $A$ est sur la droite : ses coordonnées vérifient l'équation."], ["$p = 1 - 6 = -5$", "On isole $p$."], ["$y = 3x - 5$", r`On vérifie avec $B$ : $3 \times 4 - 5 = 7$. Juste.`]]),
    { titre: "À toi", ...E("La droite passe par $A(1\\,;5)$ et $B(3\\,;1)$.", null, pas("Trouve son équation réduite.", [["La pente", [[r`$\dfrac{1 - 5}{3 - 1} = -2$`, true], [r`$\dfrac{3 - 1}{1 - 5} = -0,5$`, false, "Les $y$ sont en haut."]], "Calcule."], ["$y = -2x + p$, avec $A(1\\,;5)$", [["$5 = -2 + p$, donc $p = 7$", true], ["$5 = -2 + p$, donc $p = 3$", false, "$5 + 2 = 7$."]], "Trouve $p$."]], "$y = -2x + 7$", r`Vérification avec $B$ : $-2 \times 3 + 7 = 1$.`)) },
  ]),
  ...partie("4. Parallèles et cas particulier", [
    cours("Même pente", "Deux droites sont **parallèles** quand elles ont la **même pente**.\n\n$y = 3x - 5$ et $y = 3x + 2$ sont parallèles : elles montent au même rythme, à partir de hauteurs différentes.\n\n**Droite verticale** : tous ses points ont le même $x$. Son équation est $x = 4$, par exemple. Elle n'a pas de pente, et pas d'équation $y = mx + p$."),
    { titre: "À toi", ...E("", null, choix("Quelle droite est parallèle à $y = 4x - 1$ et passe par $(0\\,;6)$ ?", ["$y = 4x + 6$", "$y = -4x + 6$", "$y = 6x - 1$"], 0, "Même pente, 4. Et elle coupe l'axe vertical en 6.")) },
    { titre: "Laquelle est verticale ?", ...E("", null, choix("La droite qui passe par $(3\\,;1)$ et $(3\\,;8)$ a pour équation :", ["$x = 3$", "$y = 3$", "$y = 7x + 3$"], 0, "Les deux points ont le même $x$ : on monte sans avancer.", { 1: "$y = 3$ est horizontale." })) },
  ]),
];
export const defi = [E("**Défi.** Une droite coupe l'axe horizontal quand $y = 0$.", null, nombre("En quelle abscisse la droite $y = 4x - 10$ coupe-t-elle l'axe horizontal ?", 2.5, "$4x - 10 = 0$ donne $x = 2,5$."))];
export const fiche = {
  idee: "$y = mx + p$ : $m$ dit comment la droite monte, $p$ dit où elle coupe l'axe vertical.",
  cours: [["Équation réduite", "$y = mx + p$, pour toute droite non verticale. $m$ : pente. $p$ : ordonnée à l'origine."], ["Pente", r`$$m = \dfrac{y_B - y_A}{x_B - x_A}$$`], ["Droite verticale", "$x = c$. Pas de pente."], ["Parallèles", "Même pente."]],
  methodes: [["Trouver l'équation avec deux points", ["Calcule la pente $m$.", "Remplace $x$ et $y$ par les coordonnées d'un point pour trouver $p$.", "Vérifie avec l'autre point."], "$A(2\\,;1)$, $B(4\\,;7)$ : $y = 3x - 5$"], ["Tracer une droite", ["Place le point $(0\\,;p)$.", "Avance de 1, monte de $m$, place un deuxième point.", "Relie."], ""]],
  pieges: [["Mettre les $x$ en haut dans la pente.", "Les $y$ sont en haut : montée sur avancée."], ["Confondre $x = 3$ et $y = 3$.", "$x = 3$ est verticale, $y = 3$ est horizontale."], ["Dans $y = 5 - 2x$, lire une pente de 5.", "La pente est $-2$, le nombre devant $x$."]],
  test: [["Pente de $y = 7 - x$ ?", "$-1$"], ["Pente de la droite passant par $(0\\,;2)$ et $(5\\,;12)$ ?", "2"], ["$y = 2x + 1$ et $y = 2x - 8$ ?", "Parallèles."]],
};
export const cartes = [
  formule("Dans $y = mx + p$, que désignent $m$ et $p$ ?", "$m$ : la pente\n$p$ : la hauteur où la droite coupe l'axe vertical"),
  formule("Pente de la droite $(AB)$", r`$m = \dfrac{y_B - y_A}{x_B - x_A}$`),
  formule("Équation d'une droite verticale, d'une droite horizontale", "Verticale : $x = c$\nHorizontale : $y = p$"),
  formule("Comment voir que deux droites sont parallèles ?", "Elles ont la même pente (ou elles sont toutes deux verticales)"),
  methode("Trouver l'équation réduite avec deux points", ["Je calcule la pente $m$", "Je remplace avec un point pour trouver $p$", "Je vérifie avec l'autre point"]),
];
export const retenir = ["$y = mx + p$ : $m$ est la pente, $p$ l'ordonnée à l'origine.", r`$m = \dfrac{y_B - y_A}{x_B - x_A}$`, "Même pente : droites parallèles."];
export const labo = regle();
