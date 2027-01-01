import { E, choix, nombre, but, paires, pas, partie, cours, formule } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, plus, plan, trajet } from "./outils.js";


const rep = (p) => ["repere", { x: [-5.5, 5.5], y: [-4.5, 4.5], points: [{ nom: "M", x: 1, y: 1 }], lecture: (s) => `M(**${fr(s.M.x)}** ; **${fr(s.M.y)}**) : ${trajet(s.M.x, s.M.y)}`, ...p }];
const dr = ["droite", { min: -2, max: 2, grad: .5, pas: .5, etiq: (v) => fr(v), points: [{ nom: "A", x: .5 }], lecture: (s) => `Abscisse de A : **${fr(s.A)}**` }];

export const intro = {
  pourquoi: "« B7, touché ! » À la bataille navale, deux informations suffisent pour viser une case. En maths, c'est pareil : deux nombres suffisent pour dire exactement où se trouve un point. C'est aussi comme ça que marche un GPS.",
  savoir: ["lire l'abscisse d'un point sur une droite ;", "lire et placer un point dans un repère ;", "ne pas inverser les deux coordonnées."],
  avant: ["Les nombres relatifs, positifs et négatifs."],
};
export const etapes = [
  ...partie("1. Sur une droite", [
    { titre: "Un seul nombre", ...E("Sur une droite graduée, un point est repéré par **un** nombre : son **abscisse**. Ici, un intervalle vaut 0,5.", dr, but("Place A à l'abscisse $-1,5$.", (s) => s.A === -1.5, { A: -1.5 }, "On part de 0 et on recule de trois intervalles.")) },
    { titre: "Une distance", ...E("A a pour abscisse $-3$, et B a pour abscisse $4$.", null, nombre("Quelle est la distance AB ?", 7, "3 pour aller jusqu'à 0, puis 4. Ou bien : $4 - (-3) = 7$.")) },
  ]),
  ...partie("2. Dans un plan", [
    { titre: "Deux nombres", ...E("Dans un plan, on utilise deux droites graduées qui se croisent en **O**, l'origine. Déplace M et regarde.", rep(), but("Place M à **3 vers la droite et 2 vers le haut**.", (s) => s.M.x === 3 && s.M.y === 2, { M: { x: 3, y: 2 } }, "On écrit $M(3\\ ;\\ 2)$.")) },
    cours("Les coordonnées", "$M(3\\ ;\\ 2)$\n\nLe premier nombre, **3**, est l'**abscisse** : on se déplace **horizontalement**.\n\nLe second, **2**, est l'**ordonnée** : on se déplace **verticalement**.\n\nToujours dans cet ordre. Astuce : l'avion **roule** d'abord sur la piste, puis il **décolle**.\n\nNégatif en abscisse : vers la gauche. Négatif en ordonnée : vers le bas."),
    { titre: "Avec des négatifs", ...E("", rep(), but("Place M aux coordonnées $(-4\\ ;\\ 3)$.", (s) => s.M.x === -4 && s.M.y === 3, { M: { x: -4, y: 3 } }, "4 vers la gauche, puis 3 vers le haut.")) },
    { titre: "L'ordre compte", ...E("Compare $(2\\ ;\\ -3)$ et $(-3\\ ;\\ 2)$.", rep(), choix("Est-ce le même point ?", ["Non", "Oui"], 0, "Le premier est à droite et en bas, le second à gauche et en haut.")) },
  ]),
  ...partie("3. Se repérer vite", [
    { titre: "Sur les axes", ...E("", null, paires("Associe.", [["$(0\\ ;\\ 0)$", "l'origine O"], ["$(4\\ ;\\ 0)$", "sur l'axe horizontal"], ["$(0\\ ;\\ -2)$", "sur l'axe vertical"], ["$(-1\\ ;\\ -1)$", "en bas à gauche"]], "Une ordonnée de 0 : on ne monte pas, on reste sur l'axe horizontal.")) },
    { titre: "Compléter un rectangle", ...E("ABCD est un rectangle avec $A(-3\\ ;\\ -1)$, $B(4\\ ;\\ -1)$ et $C(4\\ ;\\ 3)$.", rep({ plus: (d) => { d.seg(-3, -1, 4, -1, V); d.seg(4, -1, 4, 3, V); d.pt(-3, -1, "A", B); d.pt(4, -1, "B", B); d.pt(4, 3, "C", B); } }), but("Place M à l'endroit du sommet D.", (s) => s.M.x === -3 && s.M.y === 3, { M: { x: -3, y: 3 } }, "D est au-dessus de A (même abscisse $-3$) et à la même hauteur que C (même ordonnée 3).")) },
  ]),
];
export const defi = [E("**Défi.** Un robot part de $(2\\ ;\\ -1)$. Il avance de 5 vers la gauche, puis de 4 vers le haut.", null, choix("Où arrive-t-il ?", ["$(-3\\ ;\\ 3)$", "$(7\\ ;\\ 3)$", "$(-3\\ ;\\ -5)$", "$(3\\ ;\\ -3)$"], 0, "$2 - 5 = -3$ et $-1 + 4 = 3$."))];
export const fiche = {
  idee: "Deux nombres suffisent pour repérer un point : d'abord l'abscisse (horizontal), puis l'ordonnée (vertical).",
  cours: [["Sur une droite", "Un point est repéré par son abscisse."], ["Dans un repère", "$M(x\\ ;\\ y)$ : abscisse, puis ordonnée."], ["Signes", "Gauche et bas : négatif."]],
  methodes: [["Lire les coordonnées d'un point", ["Descends ou monte tout droit jusqu'à l'axe horizontal : tu lis l'abscisse.", "Va tout droit jusqu'à l'axe vertical : tu lis l'ordonnée.", "Écris-les dans cet ordre."], "$M(-4\\ ;\\ 3)$"]],
  pieges: [["Inverser les deux nombres.", "L'avion roule, puis décolle."], ["Mal lire la graduation.", "Cherche combien vaut un intervalle."]],
  test: [["Abscisse de $(5\\ ;\\ -2)$ ?", "5"], ["Coordonnées de l'origine ?", "$(0\\ ;\\ 0)$"], ["Où est $(0\\ ;\\ 3)$ ?", "Sur l'axe vertical"]],
};
export const cartes = [
  formule("Dans $M(3\\ ;\\ 2)$, que disent 3 et 2 ?", "3 : l'abscisse, horizontalement\n2 : l'ordonnée, verticalement"),
  formule("Une astuce pour ne pas inverser les coordonnées", "L'avion roule d'abord (horizontal), puis décolle (vertical)"),
  formule("Signe des coordonnées à gauche ? En bas ?", "À gauche : abscisse négative\nEn bas : ordonnée négative"),
  formule("Coordonnées de l'origine O", "$(0\\ ;\\ 0)$"),
];
export const retenir = ["D'abord l'abscisse, puis l'ordonnée.", "Gauche et bas : négatif."];
export const labo = rep();
