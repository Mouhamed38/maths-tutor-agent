import { r, E, choix, nombre, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { B, O, axe } from "./outils.js";


const mult = ["libre", { w: 360, h: 150, init: { k: 1 }, curseurs: { k: { nom: "Multiplier par", min: -3, max: 3 } }, dessine: (sc, s, x) => {
  const X = axe(sc, -6, 6, 30); axe(sc, -6, 6, 112);
  for (const [v, c, n] of [[1, B, "a"], [2, O, "b"]]) { sc.seg(X(v), 30, X(v * s.k), 112, c, { opacity: .6 }); sc.rond(X(v), 30, 7, c); sc.txt(X(v), 16, n, c, { "font-weight": 700 }); sc.rond(X(v * s.k), 112, 7, c); }
  x.lire(s.k > 0 ? `$1 < 2$ et $${s.k} < ${2 * s.k}$ : **même ordre**` : s.k < 0 ? `$1 < 2$ mais $${s.k} > ${2 * s.k}$ : **l'ordre est inversé**` : "Tout tombe sur 0 : on ne peut plus comparer");
} }];

export const intro = {
  pourquoi: "Un pull coûte entre 20 et 30 €, une livraison entre 4 et 6 €. Combien vas-tu payer ? Sans connaître les prix exacts, tu peux déjà donner une fourchette. C'est ce que permet le calcul avec des inégalités.",
  savoir: ["transformer une inégalité sans se tromper de sens ;", "encadrer un résultat ;", "comparer deux nombres en calculant leur différence."],
  avant: [r`$a < b$ : $a$ est à gauche de $b$ sur la droite graduée.`, "$-5 < -2$ : plus un négatif est « grand », plus il est loin à gauche."],
};
export const etapes = [
  ...partie("1. Ce qu'on a le droit de faire", [
    { titre: "Tout le monde avance", ...E("Léa a moins d'argent que Tom : $a < b$. On donne 10 € à chacun.", null, choix("Qui a le moins d'argent maintenant ?", ["Toujours Léa", "Tom", "On ne peut pas savoir"], 0, "Ajouter ou enlever **le même nombre** des deux côtés ne change pas l'ordre. $a + 10 < b + 10$.")) },
    { titre: "Multiplier", ...E("En haut, $a = 1$ et $b = 2$. En bas, les mêmes nombres multipliés. Change le nombre par lequel on multiplie.", mult, choix("Quand l'ordre s'inverse-t-il ?", ["Quand on multiplie par un négatif", "Quand on multiplie par un positif", "Toujours"], 0, "Un nombre négatif retourne la droite, comme un miroir. Ce qui était à gauche passe à droite.")) },
    cours("Les règles", "**Ajouter ou soustraire** le même nombre : l'ordre ne change pas.\n\n**Multiplier ou diviser par un positif** : l'ordre ne change pas.\n\n**Multiplier ou diviser par un négatif** : l'ordre s'inverse, $<$ devient $>$."),
    { titre: "À toi", ...E("On sait que $x < 4$.", null, tri("Le sens change-t-il ?", ["Même sens", "Sens inversé"], [["$x + 7$ et $11$", 0], ["$-2x$ et $-8$", 1], ["$3x$ et $12$", 0], ["$-x$ et $-4$", 1], ["$x - 9$ et $-5$", 0]], "$x + 7 < 11$, $3x < 12$, $x - 9 < -5$. Mais $-2x > -8$ et $-x > -4$.")) },
  ]),
  ...partie("2. Encadrer", [
    exemple("Pas à pas", r`On sait que $2 \leqslant x \leqslant 5$. Encadrer $-3x + 1$.`, [[r`$2 \leqslant x \leqslant 5$`, "On part de ce qu'on sait. On applique chaque opération aux trois membres."], [r`$-6 \geqslant -3x \geqslant -15$`, "On multiplie par $-3$, un négatif : les signes s'inversent."], [r`$-15 \leqslant -3x \leqslant -6$`, "On réécrit du plus petit au plus grand."], [r`$-14 \leqslant -3x + 1 \leqslant -5$`, "On ajoute 1 partout."]]),
    { titre: "Ajouter deux inégalités", ...E(r`Le pull : $20 \leqslant p \leqslant 30$. La livraison : $4 \leqslant l \leqslant 6$. Le moins cher possible : 20 + 4. Le plus cher possible : 30 + 6.`, null, choix("Dans quelle fourchette est le total $p + l$ ?", [r`$24 \leqslant p + l \leqslant 36$`, r`$26 \leqslant p + l \leqslant 34$`, r`$20 \leqslant p + l \leqslant 36$`], 0, "On peut **ajouter** deux inégalités de même sens, membre à membre.")) },
    { titre: "Mais pas soustraire", ...E("On a $20 \\leqslant p \\leqslant 30$ et une remise $r$ entre 4 et 6 €. Attention : pour payer le moins, il faut le pull le moins cher **et** la remise la plus grande.", null, choix("Dans quelle fourchette est $p - r$ ?", [r`$14 \leqslant p - r \leqslant 26$`, r`$16 \leqslant p - r \leqslant 24$`, r`$14 \leqslant p - r \leqslant 24$`], 0, r`Au minimum $20 - 6 = 14$, au maximum $30 - 4 = 26$. Soustraire $r$, c'est ajouter $-r$, avec $-6 \leqslant -r \leqslant -4$.`, { 1: "Avec une remise de 6 €, un pull à 20 € revient à 14 €." })) },
  ]),
  ...partie("3. Comparer grâce à la différence", [
    cours("L'idée", "Pour comparer deux nombres $A$ et $B$ compliqués, on calcule $A - B$ et on regarde son **signe**.\n\nSi $A - B$ est positif, c'est que $A$ est plus grand que $B$.\n\nSi $A - B$ est négatif, c'est que $A$ est plus petit.\n\nComme deux comptes en banque : la différence dit qui a le plus."),
    exemple("Un exemple", r`Pour tout nombre $x$, comparer $x^2 + 9$ et $6x$.`, [["$(x^2 + 9) - 6x$", "On calcule la différence."], ["$= x^2 - 6x + 9$", "On range les termes."], ["$= (x - 3)^2$", "On reconnaît un carré : $(a - b)^2$ avec $a = x$ et $b = 3$."], [r`$(x - 3)^2 \geqslant 0$`, "Un carré n'est jamais négatif."], [r`$x^2 + 9 \geqslant 6x$`, "La différence est positive ou nulle, donc le premier est le plus grand. Et c'est vrai pour **tous** les $x$."]]),
    { titre: "À toi", ...E("", null, pas(r`Soit $x$ un nombre. Compare $A = (x + 1)^2$ et $B = 2x + 1$.`, [["$A - B$", [["$x^2 + 2x + 1 - 2x - 1$", true], ["$x^2 + 2x + 1 - 2x + 1$", false, "On enlève **tout** $B$ : le + 1 devient − 1."]], "Développe et enlève $B$."], ["$x^2 + 2x + 1 - 2x - 1$", [["$x^2$", true], ["$x^2 + 4x$", false, "$2x - 2x = 0$."]], "Réduis."], ["$x^2$", [[r`Toujours $\geqslant 0$`, true], ["Son signe dépend de $x$", false, "Un carré n'est jamais négatif."]], "Quel est son signe ?"]], r`$A \geqslant B$ pour tout $x$.`, "")) },
  ]),
  ...partie("4. Résoudre un problème", [
    { titre: "La salle de sport", ...E("Formule A : 5 € la séance. Formule B : 20 € d'abonnement, puis 3 € la séance. On cherche à partir de combien de séances la formule B est moins chère.", null, pas("On appelle $n$ le nombre de séances.", [["B moins chère que A", [["$20 + 3n < 5n$", true], ["$20 + 3n > 5n$", false, "Moins cher : le prix de B est **plus petit**."]], "Traduis."], ["$20 + 3n < 5n$", [["$20 < 2n$", true], ["$20 < 8n$", false, "On enlève $3n$ de chaque côté."]], "Regroupe les $n$."], ["$20 < 2n$", [["$n > 10$", true], ["$n < 10$", false, "$10 < n$, c'est bien $n$ plus grand que 10."]], "Divise par 2, qui est positif."]], "À partir de 11 séances, la formule B est moins chère.", "Pour 10 séances, elles coûtent pareil : 50 €.")) },
  ]),
];
export const defi = [E("**Défi.** Avec des nombres positifs, on peut aussi comparer avec un **quotient** : si $\\dfrac{A}{B} > 1$, alors $A > B$.", null, choix(r`Compare $A = \dfrac{7}{5}$ et $B = \dfrac{4}{3}$ avec leur différence.`, ["$A > B$", "$A < B$", "$A = B$"], 0, r`$\dfrac{7}{5} - \dfrac{4}{3} = \dfrac{21 - 20}{15} = \dfrac{1}{15}$, positif. Avec le quotient : $\dfrac{7}{5} \div \dfrac{4}{3} = \dfrac{21}{20} > 1$.`))];
export const fiche = {
  idee: "On peut presque tout faire avec une inégalité comme avec une égalité, sauf multiplier par un négatif sans changer le sens.",
  cours: [["Ajouter, soustraire un nombre", "L'ordre ne change pas."], ["Multiplier, diviser", "Par un positif : même ordre. Par un négatif : l'ordre s'inverse."], ["Ajouter deux inégalités", "Si $a < b$ et $c < d$, alors $a + c < b + d$."], ["Signe de la différence", r`$A - B > 0$ revient à $A > B$.`]],
  methodes: [["Encadrer une expression", ["Pars de l'encadrement de $x$.", "Multiplie d'abord, en inversant les signes si c'est un négatif.", "Ajoute ensuite."], r`$2 \leqslant x \leqslant 5$ donne $-14 \leqslant -3x + 1 \leqslant -5$`], ["Comparer $A$ et $B$", ["Calcule $A - B$ et réduis.", "Factorise si possible pour voir le signe.", "Conclus."], r`$x^2 + 9 - 6x = (x - 3)^2 \geqslant 0$, donc $x^2 + 9 \geqslant 6x$.`]],
  pieges: [["$x < 4$ donc $-2x < -8$", "$-2x > -8$"], ["Soustraire deux encadrements.", "On change d'abord $r$ en $-r$, puis on ajoute."], ["Comparer avec un seul exemple.", "Il faut le signe de $A - B$ pour tous les $x$."]],
  test: [["$x > 3$ : que dire de $-x$ ?", "$-x < -3$"], [r`$1 \leqslant x \leqslant 4$ : encadre $2x - 1$.`, r`$1 \leqslant 2x - 1 \leqslant 7$`], ["$A - B = -5$ : qui est le plus grand ?", "$B$"]],
};
export const cartes = [
  formule("Quand une inégalité change-t-elle de sens ?", "Quand on multiplie ou divise par un nombre négatif"),
  formule("$a < b$ et $c < d$ : que peut-on écrire ?", "$a + c < b + d$"),
  formule("Que veut dire $A - B > 0$ ?", "$A > B$"),
  methode("Comparer deux expressions $A$ et $B$", ["Je calcule $A - B$", "Je réduis, je factorise", "Je regarde le signe et je conclus"]),
  methode(r`Encadrer $-3x + 1$ quand $2 \leqslant x \leqslant 5$`, [r`Fois $-3$, j'inverse : $-15 \leqslant -3x \leqslant -6$`, r`Plus 1 : $-14 \leqslant -3x + 1 \leqslant -5$`]),
];
export const retenir = ["Multiplier ou diviser par un négatif inverse le sens de l'inégalité.", "Pour comparer $A$ et $B$, on cherche le signe de $A - B$.", "On peut ajouter deux inégalités de même sens, pas les soustraire."];
export const labo = mult;
