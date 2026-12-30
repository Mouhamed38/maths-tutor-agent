import { r, E, choix, nombre, but, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { B, O, lin, plus, cases } from "./outils.js";


const croise = ["repere", { x: [-2, 9], y: [-2, 8], h: 290, courbes: [{ f: (x) => 7 - x }, { f: (x) => x - 1, c: B }], points: [{ nom: "M", x: 2, y: 2 }], lecture: (s) => { const a = s.M.x + s.M.y, b = s.M.x - s.M.y; return `$x + y = ${a}$ ${a === 7 ? "(juste)" : "(non)"} et $x - y = ${b}$ ${b === 1 ? "(juste)" : "(non)"}`; } }];
const cas = ["repere", { x: [-4, 5], y: [-4, 6], h: 290, init: { m: 1, p: 0 }, curseurs: { m: { nom: "Pente de la bleue", min: -2, max: 3 }, p: { nom: "Départ de la bleue", min: -3, max: 4 } }, courbes: [{ f: (x) => 2 * x + 1 }, { f: (x, s) => s.m * x + s.p, c: B }], plus: (d, s) => { if (s.m !== 2) { const u = (s.p - 1) / (2 - s.m); d.pt(u, 2 * u + 1, "", O); } }, lecture: (s) => `Violette : $y = 2x + 1$. Bleue : $y = ${lin(s.m, s.p)}$.<br>${s.m !== 2 ? "**Un** point commun" : s.p === 1 ? "La même droite : une **infinité** de points communs" : "**Aucun** point commun"}` }];

export const intro = {
  pourquoi: "2 cafés et 1 croissant coûtent 5 €. 1 café et 1 croissant coûtent 3,20 €. Quel est le prix de chacun ? Deux inconnues, deux informations : c'est un **système**. Et sur un dessin, c'est le point où deux droites se croisent.",
  savoir: ["comprendre ce que veut dire résoudre un système ;", "le résoudre par substitution ou par combinaison ;", "trouver le point d'intersection de deux droites."],
  avant: ["Résoudre $3x + 5 = 11$.", "$y = mx + p$ est l'équation d'une droite."],
};
export const etapes = [
  ...partie("1. Deux conditions en même temps", [
    { titre: "Le point commun", ...E("Je pense à deux nombres $x$ et $y$. Leur somme vaut 7 (droite violette). Leur différence $x - y$ vaut 1 (droite bleue).", croise, but("Trouve le point qui vérifie les **deux** conditions.", (s) => s.M.x === 4 && s.M.y === 3, { M: { x: 4, y: 3 } }, "$4 + 3 = 7$ et $4 - 3 = 1$. C'est le point où les droites se croisent.")) },
    cours("Le mot", r`Deux équations à vérifier **en même temps** forment un **système**. On les regroupe avec une accolade :` + "\n\n" + r`$$\begin{cases} x + y = 7 \\ x - y = 1 \end{cases}$$` + "\n\nUne solution est un **couple** $(x\\,;y)$ : deux nombres, qui marchent dans les deux équations. Ici, $(4\\,;3)$."),
    { titre: "Tester un couple", ...E(r`$$\begin{cases} 2x + y = 8 \\ x - y = 1 \end{cases}$$`, null, choix("Quel couple est la solution ?", ["$(3\\,;2)$", "$(2\\,;4)$", "$(5\\,;4)$"], 0, "$2 \\times 3 + 2 = 8$ et $3 - 2 = 1$.", { 1: "La première marche, mais $2 - 4 = -2$.", 2: "La seconde marche, mais $2 \\times 5 + 4 = 14$." })) },
  ]),
  ...partie("2. Première méthode : remplacer", [
    exemple("La substitution", r`$\begin{cases} y = 2x - 1 \\ 3x + y = 14 \end{cases}$`, [["$y = 2x - 1$", "La première équation donne $y$. On peut donc le **remplacer** dans la seconde."], ["$3x + (2x - 1) = 14$", "Il n'y a plus qu'une inconnue !"], ["$5x = 15$, donc $x = 3$", "On résout comme d'habitude."], [r`$y = 2 \times 3 - 1 = 5$`, "On revient à la première équation pour trouver $y$."], ["La solution est $(3\\,;5)$", r`On vérifie : $3 \times 3 + 5 = 14$. Juste.`]]),
    { titre: "À toi", ...E(r`$$\begin{cases} x = y + 4 \\ 2x + y = 11 \end{cases}$$`, null, pas("Résous par substitution.", [["Remplace $x$ dans la seconde", [["$2(y + 4) + y = 11$", true], ["$2y + 4 + y = 11$", false, "Il faut des parenthèses : on double **tout** $x$."]], "Remplace."], ["$2(y + 4) + y = 11$", [["$3y = 3$, donc $y = 1$", true], ["$3y = 7$", false, r`$2 \times 4 = 8$, et $11 - 8 = 3$.`]], "Résous."], ["$y = 1$", [["$x = 5$", true], ["$x = -3$", false, "$x = y + 4$."]], "Trouve $x$."]], "La solution est $(5\\,;1)$.", "")) },
  ]),
  ...partie("3. Seconde méthode : combiner", [
    { titre: "Au café", ...E("2 cafés et 1 croissant : 5 €. 1 café et 1 croissant : 3,20 €.", null, nombre("Combien coûte un café ?", 1.8, "La différence entre les deux commandes, c'est exactement **un café** : $5 - 3,20 = 1,80$ €. On a soustrait les deux équations.", { u: "€", i: "Qu'y a-t-il en plus dans la première commande ?" })) },
    cours("L'idée", "On peut **additionner** ou **soustraire** deux équations, membre à membre. Le but : faire **disparaître** une inconnue.\n\nSi ce n'est pas possible tout de suite, on multiplie d'abord une équation par un nombre, des deux côtés."),
    exemple("La combinaison", r`$\begin{cases} 3x + 2y = 16 \\ 5x - y = 5 \end{cases}$`, [["$10x - 2y = 10$", "On multiplie la seconde par 2, pour avoir $+2y$ et $-2y$."], ["$13x = 26$", "On additionne avec la première : les $y$ s'en vont."], ["$x = 2$", "On divise par 13."], [r`$3 \times 2 + 2y = 16$, donc $y = 5$`, "On remplace $x$ dans une équation du départ."], ["La solution est $(2\\,;5)$", "On vérifie dans l'autre : $10 - 5 = 5$. Juste."]]),
    { titre: "À toi", ...E(r`$$\begin{cases} x + 3y = 10 \\ 2x - 3y = 2 \end{cases}$$`, null, choix("Quelle est la meilleure première étape ?", ["Additionner les deux équations", "Soustraire les deux équations", "Multiplier la première par 3"], 0, "$+3y$ et $-3y$ s'annulent : $3x = 12$, donc $x = 4$. Puis $4 + 3y = 10$ donne $y = 2$.")) },
  ]),
  ...partie("4. Avec des droites", [
    { titre: "Zéro, un, ou une infinité", ...E("La droite violette est fixe. Règle la bleue.", cas, but("Obtiens un système **sans solution**.", (s) => s.m === 2 && s.p !== 1, { m: 2, p: -2 }, "Même pente, départs différents : les droites sont parallèles, elles ne se croisent jamais.", "Des droites qui ne se croisent jamais sont...")) },
    exemple("Trouver l'intersection par le calcul", "Où se croisent $y = 3x - 4$ et $y = -x + 8$ ?", [["$3x - 4 = -x + 8$", "Au point commun, les deux hauteurs sont égales."], ["$4x = 12$, donc $x = 3$", "On résout."], [r`$y = 3 \times 3 - 4 = 5$`, "On calcule la hauteur avec l'une des deux."], ["Le point est $(3\\,;5)$", "On vérifie avec l'autre : $-3 + 8 = 5$. Juste."]]),
    { titre: "À toi", ...E("Deux forfaits : $y = 2x + 10$ et $y = 4x + 4$, où $x$ est le nombre d'heures et $y$ le prix.", null, nombre("Pour combien d'heures coûtent-ils le même prix ?", 3, "$2x + 10 = 4x + 4$ donne $6 = 2x$, donc $x = 3$. Le prix est alors 16 €.", { u: "h" })) },
  ]),
];
export const defi = [E("**Défi.** Dans une ferme, il y a des poules et des lapins : 20 têtes et 56 pattes.", null, nombre("Combien y a-t-il de lapins ?", 8, r`$p + l = 20$ et $2p + 4l = 56$. Avec $p = 20 - l$ : $40 - 2l + 4l = 56$, donc $l = 8$. Et 12 poules.`, { i: "Une poule a 2 pattes, un lapin en a 4." }))];
export const fiche = {
  idee: "Résoudre un système, c'est trouver le couple $(x\\,;y)$ qui vérifie deux équations à la fois : le point commun de deux droites.",
  cours: [["Solution", "Un couple $(x\\,;y)$ qui marche dans les **deux** équations."], ["Nombre de solutions", "Droites sécantes : une. Parallèles : aucune. Confondues : une infinité."], ["Intersection de $y = mx + p$ et $y = m'x + p'$", "On résout $mx + p = m'x + p'$."]],
  methodes: [["Substitution", ["Isole une inconnue dans une équation.", "Remplace-la dans l'autre, avec des parenthèses.", "Résous, puis calcule la seconde inconnue.", "Vérifie."], "Pratique quand on a déjà $y = \\ldots$ ou $x = \\ldots$"], ["Combinaison", ["Multiplie pour avoir des nombres opposés devant une inconnue.", "Additionne les équations : elle disparaît.", "Résous, puis remplace.", "Vérifie."], r`$3x + 2y = 16$ et $10x - 2y = 10$ : $13x = 26$`]],
  pieges: [["S'arrêter après avoir trouvé $x$.", "Il faut aussi $y$ : la solution est un couple."], ["Oublier les parenthèses en remplaçant.", "$2x$ avec $x = y + 4$ : $2(y + 4)$."], ["Multiplier un seul côté.", "On multiplie toute l'équation."]],
  test: [["$x + y = 10$ et $x - y = 4$ ?", "$(7\\,;3)$"], ["$y = 2x$ et $y = 2x + 1$ : combien de solutions ?", "Aucune : droites parallèles."], ["$y = x + 1$ et $y = 5$ : intersection ?", "$(4\\,;5)$"]],
};
export const cartes = [
  formule("Qu'est-ce qu'une solution d'un système ?", "Un couple $(x\\,;y)$ qui vérifie les deux équations en même temps"),
  formule("Combien de solutions selon les droites ?", "Sécantes : une\nParallèles : aucune\nConfondues : une infinité"),
  methode("Résoudre par substitution", ["J'isole une inconnue dans une équation", "Je la remplace dans l'autre, avec des parenthèses", "Je résous, puis je trouve la seconde", "Je vérifie"]),
  methode("Résoudre par combinaison", ["Je multiplie pour avoir des nombres opposés", "J'additionne : une inconnue disparaît", "Je résous, puis je remplace", "Je vérifie"]),
  methode("Trouver le point commun de deux droites", ["J'écris $mx + p = m'x + p'$", "Je trouve $x$", "Je calcule $y$ avec l'une des deux équations"]),
];
export const retenir = ["Une solution est un couple qui marche dans les deux équations.", "Substitution : on remplace. Combinaison : on additionne pour faire disparaître une inconnue.", "C'est le point commun de deux droites."];
export const labo = croise;
