import { r, E, choix, nombre, but, tri, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { plus } from "./outils.js";
const O = "#ffb648", V = "#35d399", B = "#4ea1ff";
const mp = (plus = {}) => ["repere", { x: [-5, 5], y: [-6, 6], curseurs: { m: { nom: "$m$", min: -3, max: 3, pas: .5 }, p: { nom: "$p$", min: -5, max: 5 } }, init: { m: 1, p: 1 }, courbes: [{ f: (x, s) => s.m * x + s.p }], plus: (d, s) => { d.seg(0, s.p, 1, s.p, V, { "stroke-width": 3 }); d.seg(1, s.p, 1, s.p + s.m, O, { "stroke-width": 3 }); d.pt(0, s.p, "p", V); }, lecture: (s) => `$f(x) = ${eq(s.m, s.p)}$ : ${s.m > 0 ? "croissante" : s.m < 0 ? "décroissante" : "constante"}`, ...plus }];

import { eq, pente } from "./courbe.js";
export const intro = {
  pourquoi: "Un taxi : 4 € au départ, puis 1,50 € par kilomètre. Un forfait, une location, une facture : beaucoup de prix fonctionnent comme ça. Une partie **fixe**, plus une partie qui augmente **régulièrement**. C'est une fonction affine.",
  savoir: ["reconnaître une fonction affine ;", "dire si elle monte ou descend, et la tracer ;", "retrouver sa formule avec deux informations."],
  avant: ["$f(3)$ : on remplace $x$ par 3.", "La pente d'une droite : ce qu'on monte quand on avance de 1."],
};
export const etapes = [
  ...partie("1. Un départ et un pas", [
    { titre: "Le taxi", ...E("4 € de prise en charge, puis 1,50 € par kilomètre. Déplace le point.", ["repere", { x: [0, 12], y: [0, 24], grad: 1, gradY: 2, h: 260, courbes: [{ f: (x) => 1.5 * x + 4 }], points: [{ nom: "x", x: 2, sur: (x) => 1.5 * x + 4, axe: "x" }], lecture: (s) => `${fr(s.x.x)} km : ${fr(s.x.y)} €` }], nombre("Quelle distance peut-on faire avec 16 € ?", 8, r`8 km : $4 + 8 \times 1,50 = 16$ €.`, { u: "km", i: "Déplace le point jusqu'à lire 16 €." })) },
    cours("Fonction affine", "Le prix pour $x$ kilomètres est $f(x) = 1,5x + 4$.\n\nUne **fonction affine** s'écrit\n\n$$f(x) = mx + p$$\n\n$p$ est la valeur de **départ**, quand $x = 0$ (ici 4 €).\n\n$m$ est ce qu'on ajoute à **chaque pas** (ici 1,50 €).\n\nSa courbe est toujours une droite."),
    { titre: "Les deux réglages", ...E("Bouge $m$, puis $p$.", mp(), choix("Que fait $p$ ?", ["Il fait monter ou descendre toute la droite", "Il incline la droite", "Rien"], 0, "$p$ est la hauteur sur l'axe vertical. C'est $m$ qui incline.")) },
    { titre: "Repérer $m$ et $p$", ...E("$m$ est le nombre **collé à $x$**, même s'il n'est pas écrit en premier.", null, paires("Associe chaque fonction à ses réglages.", [["$2 - x$", "$m = -1$, $p = 2$"], ["$1 + 2x$", "$m = 2$, $p = 1$"], ["$5x$", "$m = 5$, $p = 0$"], ["$3$", "$m = 0$, $p = 3$"]], "Quand $p = 0$, on dit que la fonction est **linéaire** : c'est la proportionnalité. Quand $m = 0$, elle est **constante**.")) },
  ]),
  ...partie("2. Monter ou descendre", [
    { titre: "Le signe de $m$", ...E("", mp(), but("Fais une droite qui **descend** et coupe l'axe vertical en 2.", (s) => s.m < 0 && s.p === 2, { m: -1, p: 2 }, "$m$ est négatif : à chaque pas, on enlève. On dit que la fonction est **décroissante**. Avec $m$ positif, elle est **croissante**.")) },
    E("Seul $m$ décide.", null, tri("Croissante, décroissante ou constante ?", ["Croissante", "Décroissante", "Constante"], [["$4x - 7$", 0], ["$-3x + 2$", 1], ["$5$", 2], ["$1 - x$", 1], [r`$\dfrac{x}{2} - 8$`, 0]], r`$\dfrac{x}{2} = \dfrac{1}{2}x$, donc $m = \dfrac{1}{2}$. Et dans $1 - x$, $m = -1$.`)),
    { titre: "Tracer en deux gestes", ...E("Premier geste : place $P$ à la hauteur de départ. Second geste : avance de 1, monte de $m$, place $Q$.", ["repere", { x: [-4, 4], y: [-5, 6], points: [{ nom: "P", x: 0, y: 2, axe: "y" }, { nom: "Q", x: 1, y: 2, axe: "y", c: B }], avant: (d, s) => d.courbe((x) => s.P.y + (s.Q.y - s.P.y) * x), lecture: (s) => `départ : ${fr(s.P.y)}, puis ${s.Q.y - s.P.y >= 0 ? "on monte de" : "on descend de"} ${fr(Math.abs(s.Q.y - s.P.y))}` }], but("Trace $f(x) = 2x - 1$.", (s) => s.P.y === -1 && s.Q.y === 1, { P: { x: 0, y: -1 }, Q: { x: 1, y: 1 } }, "On part de $-1$, on avance de 1, on monte de 2.", "D'abord $P$ : le départ est −1.")) },
  ]),
  ...partie("3. Retrouver la formule", [
    { titre: "Deux informations", ...E("On sait que $f(1) = 4$ et $f(3) = 10$. Place les deux points : la formule de la droite s'écrit toute seule.", ["repere", { x: [-1, 5], y: [-1, 12], gradY: 2, h: 270, points: [{ nom: "A", x: 1, y: 2 }, { nom: "B", x: 3, y: 5, c: B }], avant: (d, s) => { if (s.A.x !== s.B.x) d.courbe((x) => s.A.y + pente(s) * (x - s.A.x)); }, lecture: (s) => s.A.x === s.B.x ? "Droite verticale." : `$f(x) = ${eq(Math.round(pente(s) * 100) / 100, Math.round((s.A.y - pente(s) * s.A.x) * 100) / 100)}$` }], but("Fais passer la droite par les deux points donnés.", (s) => s.A.x !== s.B.x && [s.A, s.B].every((P) => P.y === 3 * P.x + 1), { A: { x: 1, y: 4 }, B: { x: 3, y: 10 } }, "$f(x) = 3x + 1$.", r`$f(1) = 4$ donne le point $(1\,;4)$.`)) },
    exemple("Par le calcul", "Les mêmes données : $f(1) = 4$ et $f(3) = 10$.", [[r`$m = \dfrac{10 - 4}{3 - 1} = \dfrac{6}{2} = 3$`, "Entre 1 et 3, on avance de 2 et on monte de 6."], ["$f(x) = 3x + p$", "Il reste à trouver $p$."], [r`$f(1) = 4$, donc $3 \times 1 + p = 4$`, "On utilise l'une des deux informations."], ["$p = 1$, donc $f(x) = 3x + 1$", r`On vérifie avec l'autre : $f(3) = 9 + 1 = 10$.`]]),
    { titre: "À toi", ...E("", null, pas("$f$ est affine, $f(2) = 1$ et $f(5) = -8$. Trouve $f$.", [["$f(2) = 1$, $f(5) = -8$", [[r`$m = \dfrac{-8 - 1}{5 - 2} = -3$`, true], [r`$m = \dfrac{5 - 2}{-8 - 1} = -\dfrac{1}{3}$`, false, "Les images en **haut**, les $x$ en bas."], [r`$m = \dfrac{-8 + 1}{5 - 2} = -\dfrac{7}{3}$`, false, "$-8 - 1 = -9$."]], "Calcule $m$."], ["$f(x) = -3x + p$", [["$p = 7$", true], ["$p = -5$", false, "$-6 + p = 1$, donc $p = 1 + 6$."]], "Utilise $f(2) = 1$."]], "$f(x) = -3x + 7$", "")) },
  ]),
];
export const defi = [
  E("**Défi.** $f$ est affine, décroissante, et $f(3) = 0$.", null, choix("Que peut-on dire de $f(5)$ ?", ["$f(5) < 0$", "$f(5) > 0$", "On ne peut rien dire"], 0, "Après 3, la droite continue de descendre : elle passe sous l'axe.")),
  E("**Défi.** Location A : 20 € puis 0,30 € par km. Location B : 35 € puis 0,20 € par km.", null, nombre("Pour combien de kilomètres les deux prix sont-ils égaux ?", 150, r`$20 + 0,3x = 35 + 0,2x$, donc $0,1x = 15$ et $x = 150$.`, { u: "km", i: "Écris les deux prix avec $x$, puis l'égalité." })),
];
export const fiche = {
  idee: "Une fonction affine part d'une valeur $p$ et ajoute toujours $m$ à chaque pas. Sa courbe est une droite.",
  cours: [["Formule", "$f(x) = mx + p$. $p$ : ordonnée à l'origine. $m$ : coefficient directeur."], ["Variations", "$m > 0$ : croissante. $m < 0$ : décroissante. $m = 0$ : constante."], ["Cas particulier", "$p = 0$ : fonction **linéaire**, c'est la proportionnalité."], ["Calculer $m$", r`$$m = \dfrac{f(b) - f(a)}{b - a}$$`]],
  methodes: [["Trouver la formule avec deux valeurs", ["Calcule $m$ : différence des images divisée par différence des $x$.", "Écris $f(x) = mx + p$ et remplace avec une des valeurs.", "Trouve $p$, puis vérifie avec l'autre valeur."], "$f(1) = 4$ et $f(3) = 10$ : $m = 3$, $p = 1$."],
    ["Tracer", ["Place $p$ sur l'axe vertical.", "Avance de 1, monte de $m$."], "$2x - 1$ : départ $-1$, puis +2."]],
  pieges: [["Dans $2 - x$, prendre $m = 2$.", "$m$ est collé à $x$ : $m = -1$."], ["Diviser les $x$ par les images.", "Les images en haut."]],
  test: [["$f(x) = 7 - 3x$ : $m$ et $p$ ?", "$m = -3$, $p = 7$ : décroissante."], ["$f(0) = 2$ et $f(1) = 6$ : formule ?", "$f(x) = 4x + 2$"], ["Un abonnement : 10 € plus 2 € par séance. Formule ?", "$f(x) = 2x + 10$"]],
};
export const cartes = [
  formule("Formule d'une fonction affine", "$f(x) = mx + p$\n$p$ : le départ. $m$ : ce qu'on ajoute à chaque pas"),
  formule("Quand une fonction affine est-elle croissante ?", "Quand $m > 0$ (décroissante si $m < 0$)"),
  formule("Calculer $m$ avec $f(a)$ et $f(b)$", r`$\dfrac{f(b) - f(a)}{b - a}$`),
  formule("Dans $2 - x$, que valent $m$ et $p$ ?", "$m = -1$ et $p = 2$"),
  methode("Trouver $f$ avec $f(1) = 4$ et $f(3) = 10$", [r`$m = \dfrac{10 - 4}{3 - 1} = 3$`, "$3 \\times 1 + p = 4$, donc $p = 1$", "$f(x) = 3x + 1$, je vérifie avec $f(3)$"]),
];
export const retenir = ["$f(x) = mx + p$ : on part de $p$, on ajoute $m$ à chaque pas.", "$m > 0$ : croissante. $m < 0$ : décroissante.", r`$m = \dfrac{f(b) - f(a)}{b - a}$`];
export const labo = mp();
