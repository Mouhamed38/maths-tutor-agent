import { E, choix, but, tri, ordre, pas, partie, cours, formule, methode } from "../dsl.js";
import { V, B, G, O, TRAIT, ENCRE, axe, plan, trajet } from "./outils.js";


const tour = plan({ pts: { A: [3, 6, V], B: [6, 7, V], C: [5, 3, V] }, w: 15, h: 9, init: { t: 0 }, curseurs: { t: { nom: "Tourner", min: 0, max: 180, pas: 15, fmt: (v) => v + "°" } }, avant: (d, s) => { const O0 = { x: 7.5, y: 4.5 }, a = s.t * Math.PI / 180, f = (q) => ({ x: 7.5 + (q.x - 7.5) * Math.cos(a) + (q.y - 4.5) * Math.sin(a), y: 4.5 - (q.x - 7.5) * Math.sin(a) + (q.y - 4.5) * Math.cos(a) }); d.poly([s.A, s.B, s.C], V, { opacity: .5 }); if (s.t) { const F = [s.A, s.B, s.C].map(f); d.poly(F, G, { opacity: .65 }); if (s.t === 180) [s.A, s.B, s.C].forEach((q, i) => d.seg(q, F[i], TRAIT, { "stroke-dasharray": "4 4" })); } d.pt(O0, "O", O); }, lecture: (s) => (s.t === 180 ? "Un demi-tour : O est le milieu de chaque pointillé." : "On fait tourner la figure autour de O.") });
const pl = (Ox, Oy, Ax, Ay) => plan({ pts: { M: [Ox + 1, Oy - 2, O] }, w: 15, h: 9, avant: (d, s) => { const c = { x: Ox, y: Oy }, a = { x: Ax, y: Ay }; d.seg(a, c, B, { "stroke-width": 2 }); d.seg(c, s.M, O, { "stroke-width": 2 }); d.pt(c, "O", ENCRE); d.pt(a, "A", B); }, lecture: (s) => `De A à O : ${trajet(Ox - Ax, Oy - Ay)}.<br>De O à M : ${trajet(s.M.x - Ox, s.M.y - Oy)}.` });

export const intro = {
  pourquoi: "Regarde une carte à jouer, comme la dame de cœur. Retourne-la la tête en bas : elle est pareille ! Cette figure est symétrique, mais pas comme dans un miroir. Il y a un point au centre, et on fait un **demi-tour**.",
  savoir: ["construire le symétrique par rapport à un point ;", "reconnaître un centre de symétrie ;", "utiliser ses propriétés."],
  avant: ["La symétrie axiale : un pliage le long d'une droite.", "Le milieu d'un segment."],
};
export const etapes = [
  ...partie("1. Un demi-tour", [
    { titre: "Tourner autour d'un point", ...E("Fais tourner le triangle autour du point O.", tour, but("Fais un **demi-tour** complet.", (s) => s.t === 180, { t: 180 }, "Un demi-tour, c'est 180°. Le triangle vert est le **symétrique** du violet par rapport au **point** O.")) },
    cours("Symétrie centrale", "Deux figures sont **symétriques par rapport à un point** O si on passe de l'une à l'autre par un **demi-tour** autour de O.\n\nO s'appelle le **centre** de symétrie.\n\nLe symétrique d'un point A est le point A' tel que **O est le milieu de [AA']**."),
    { titre: "Plier ou tourner ?", ...E("", null, tri("De quelle symétrie s'agit-il ?", ["Axiale (un pli)", "Centrale (un demi-tour)"], [["Un papillon", 0], ["La lettre S", 1], ["La lettre A", 0], ["Une hélice à deux pales", 1], ["Ton reflet dans un lac", 0]], "S retourné la tête en bas reste un S, mais pas dans un miroir.")) },
  ]),
  ...partie("2. Construire", [
    { titre: "Tout droit, pareil", ...E("Pour aller de A à son symétrique : on va jusqu'à O, et on **continue tout droit**, de la même distance.", pl(7, 4, 4, 6), but("Place M au symétrique de A par rapport à O.", (s) => s.M.x === 10 && s.M.y === 2, { M: { x: 10, y: 2 } }, "3 vers la droite et 2 vers le bas, et encore 3 vers la droite et 2 vers le bas.")) },
    { titre: "Encore", ...E("", pl(6, 5, 8, 2), but("Place M au symétrique de A par rapport à O.", (s) => s.M.x === 4 && s.M.y === 8, { M: { x: 4, y: 8 } }, "On refait le même trajet de l'autre côté de O.")) },
    { titre: "Sans quadrillage", ...E("", null, ordre("Remets les étapes dans l'ordre.", ["Tracer la demi-droite [AO)", "Prendre la longueur OA au compas", "Reporter cette longueur après O", "Nommer A' le point obtenu"], [], "On vérifie que O est bien le milieu de [AA'].")) },
  ]),
  ...partie("3. Ce que ça conserve", [
    cours("Les propriétés", "La symétrie centrale conserve les **longueurs**, les **angles**, les **aires** et l'alignement.\n\nEt une propriété très utile : le symétrique d'une droite est une droite **parallèle**."),
    { titre: "À toi", ...E("[AB] mesure 5 cm. A' et B' sont les symétriques de A et B par rapport à O.", null, choix("Que peut-on dire de [A'B'] ?", ["Il mesure 5 cm et (A'B') est parallèle à (AB)", "Il mesure 10 cm", "Il est perpendiculaire à [AB]"], 0, "Même longueur, et direction parallèle.")) },
    { titre: "Centre de symétrie", ...E("Une figure a un **centre de symétrie** si un demi-tour autour de ce point la laisse inchangée.", null, tri("Cette figure a-t-elle un centre de symétrie ?", ["Oui", "Non"], [["Un rectangle", 0], ["Un triangle équilatéral", 1], ["Un cercle", 0], ["La lettre Z", 0], ["La lettre E", 1]], "Un triangle retourné a la pointe en bas : ce n'est plus la même figure.")) },
  ]),
];
export const defi = [E("**Défi.** O est le centre. $A(2\\ ;\\ 5)$ et $O(3\\ ;\\ 1)$ dans un repère.", null, choix("Quelles sont les coordonnées du symétrique de A ?", ["$(4\\ ;\\ -3)$", "$(-2\\ ;\\ -5)$", "$(1\\ ;\\ 9)$"], 0, "De A à O : 1 à droite, 4 vers le bas. On recommence depuis O : $3 + 1 = 4$ et $1 - 4 = -3$."))];
export const fiche = {
  idee: "La symétrie centrale est un demi-tour autour d'un point.",
  cours: [["Symétrique de A", "Le point A' tel que O est le milieu de [AA']."], ["Propriétés", "Conserve longueurs, angles, aires. Une droite devient une droite parallèle."], ["Centre de symétrie", "Un demi-tour laisse la figure inchangée : rectangle, cercle, parallélogramme."]],
  methodes: [["Construire le symétrique d'un point", ["Trace la demi-droite [AO).", "Reporte la longueur OA après O.", "Place A'."], ""]],
  pieges: [["Confondre avec le pliage.", "Un axe : on plie. Un point : on tourne."], ["Partir de O vers A au lieu de traverser O.", "O doit être **entre** A et A'."]],
  test: [["OA = 4 cm. Que vaut AA' ?", "8 cm"], ["Symétrique d'une droite ?", "Une droite parallèle"], ["Centre de symétrie d'un rectangle ?", "Le croisement des diagonales"]],
};
export const cartes = [
  formule("Symétrie centrale : quel mouvement ?", "Un demi-tour autour du centre"),
  formule("A' est le symétrique de A par rapport à O : qu'est-ce que cela veut dire ?", "O est le milieu de [AA']"),
  formule("Le symétrique d'une droite par rapport à un point est...", "Une droite parallèle"),
  methode("Construire le symétrique de A par rapport à O", ["Je trace [AO)", "Je reporte la longueur OA après O"]),
];
export const retenir = ["Centrale : demi-tour. Axiale : pliage.", "O est le milieu de [AA'].", "Droite et image sont parallèles."];
export const labo = tour;
