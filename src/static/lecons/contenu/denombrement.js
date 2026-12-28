import { E, choix, nombre, but, tri, pas, paires } from "../dsl.js";
import { fr } from "../base.js";
import { r, V, B, G, O, DOUX, TRAIT, NOIR, FOND, ENCRE } from "./outils.js";
export const comb = (n, k) => { let c = 1; for (let i = 0; i < k; i++) c = c * (n - i) / (i + 1); return Math.round(c); };
const menu = ["libre", { w: 350, h: 200, init: { a: 2, b: 2 }, curseurs: { a: { nom: "Entrées", min: 1, max: 4 }, b: { nom: "Plats", min: 1, max: 4 } }, dessine: (sc, s, x) => {
  for (let i = 0; i < s.a; i++) { const y = 200 * (i + .5) / s.a; sc.seg(24, 100, 120, y, V); sc.rond(120, y, 8, V); for (let j = 0; j < s.b; j++) { const z = y + 200 / s.a * ((j + .5) / s.b - .5); sc.seg(128, y, 250, z, B, { "stroke-width": 1.5 }); sc.rond(250, z, 5, B); } }
  sc.rond(24, 100, 6, O); x.lire(r`$${s.a} \times ${s.b} = ${s.a * s.b}$ menus`);
} }];
const poignees = ["libre", { w: 320, h: 230, init: { n: 3 }, curseurs: { n: { nom: "Personnes", min: 2, max: 8 } }, dessine: (sc, s, x) => {
  const P = (i) => [160 + 95 * Math.sin(2 * Math.PI * i / s.n), 115 - 95 * Math.cos(2 * Math.PI * i / s.n)];
  for (let i = 0; i < s.n; i++) for (let j = 0; j < i; j++) sc.seg(...P(i), ...P(j), V, { "stroke-width": 1.8 });
  for (let i = 0; i < s.n; i++) sc.rond(...P(i), 10, O); x.lire(r`${s.n} personnes : $\dfrac{${s.n} \times ${s.n - 1}}{2} = ${s.n * (s.n - 1) / 2}$ poignées de main`);
} }];
const pascal = ["libre", { w: 350, h: 245, init: { n: 2, k: 1 }, curseurs: { n: { nom: "Ligne $n$", min: 1, max: 7 }, k: { nom: "Place $k$", max: 7 } }, dessine: (sc, s, x) => {
  const k = Math.min(s.k, s.n), X = (n, j) => 175 + 42 * (j - n / 2), Y = (n) => 18 + 30 * n;
  for (let n = 0; n <= 7; n++) for (let j = 0; j <= n; j++) { const ici = n === s.n && j === k, parent = n === s.n - 1 && (j === k || j === k - 1); sc.rect(X(n, j) - 18, Y(n) - 13, 36, 26, ici ? O : parent ? V : FOND, { rx: 6, stroke: TRAIT }); sc.txt(X(n, j), Y(n) + 5, comb(n, j), ici || parent ? NOIR : ENCRE, { "font-weight": 700 }); }
  x.lire(r`$\dbinom{${s.n}}{${k}} = ${k > 0 && k < s.n ? `${comb(s.n - 1, k - 1)} + ${comb(s.n - 1, k)} = ` : ""}${comb(s.n, k)}$`);
} }];
export const etapes = [
  { titre: "Des choix qui se suivent", ...E("Un menu, c'est une entrée **puis** un plat. Chaque chemin de l'arbre est un menu.", menu, nombre("Avec 3 entrées, 4 plats et 2 desserts, combien de menus ?", 24, r`$3 \times 4 \times 2 = 24$. Des choix successifs : on **multiplie**.`)) },
  E("Un code de carte bancaire : 4 chiffres, et on a le droit de répéter.", null, choix("Combien de codes possibles ?", ["$10^4$", r`$10 \times 4$`, "$4^{10}$", r`$10 \times 9 \times 8 \times 7$`], 0, r`10 choix pour chaque chiffre : $10 \times 10 \times 10 \times 10 = 10\,000$. On appelle cela un **4-uplet**.`, { 3: "Ce serait le cas si les chiffres devaient être tous différents." })),
  { titre: "Sans répétition", ...E("Un podium : l'or, l'argent, le bronze. Personne ne peut monter deux fois.", null, pas("8 coureurs. Combien de podiums possibles ?", [["L'or", [["8 choix", true], ["3 choix", false, "N'importe lequel des 8 coureurs peut gagner."]], "Combien de choix ?"], ["L'argent", [["7 choix", true], ["8 choix", false, "Le vainqueur n'est plus disponible."]], "Et ensuite ?"], ["Le bronze : 6 choix", [[r`$8 \times 7 \times 6$`, true], ["$8 + 7 + 6$", false, "Des choix qui se suivent : on multiplie."]], "Au total ?"]], "$336$ podiums", "")) },
  E("Ranger **tous** les éléments d'un ensemble, c'est une [[permutation|Un ordre possible pour tous les éléments.]].", null, nombre("De combien de façons peut-on ranger 5 livres sur une étagère ?", 120, r`$5! = 5 \times 4 \times 3 \times 2 \times 1 = 120$. On lit « factorielle 5 ».`)),
  { titre: "Quand l'ordre ne compte plus", ...E("Chacun serre la main de tous les autres. La poignée entre Ana et Tom est la **même** que celle entre Tom et Ana.", poignees, but("Trouve combien de personnes se saluent s'il y a **15** poignées de main.", (s) => s.n === 6, { n: 6 }, r`$\dfrac{6 \times 5}{2} = 15$. On compte $6 \times 5$ couples, puis on divise par 2, car chaque paire a été comptée deux fois.`)) },
  E(r`Choisir $k$ éléments parmi $n$ sans ordre, c'est une **combinaison** : $$\dbinom{n}{k} = \dfrac{n!}{k!\,(n-k)!}$$`, null, nombre("On choisit 3 délégués parmi 10 élèves. Combien de groupes possibles ?", 120, r`$\dfrac{10 \times 9 \times 8}{3 \times 2 \times 1} = \dfrac{720}{6} = 120$. On divise par $3!$, le nombre d'ordres d'un même groupe.`, { i: r`$\dfrac{10 \times 9 \times 8}{3!}$` })),
  E("Deux questions à se poser : est-ce que l'ordre compte ? Peut-on répéter ?", null, tri("Quel calcul utiliser ?", ["$n^k$", r`$n(n-1)(n-2)$…`, r`$\dbinom{n}{k}$`], [["Un mot de passe de 6 lettres", 0], ["Une main de 5 cartes", 2], ["Le tiercé dans l'ordre", 1], ["4 lancers d'un dé", 0], ["3 livres à emporter en vacances", 2], ["Président, puis trésorier", 1]], "Répétition permise : puissance. Ordre sans répétition : produit qui descend. Ni l'un ni l'autre : combinaison.")),
  { titre: "Le triangle de Pascal", ...E("Chaque case est la somme des deux cases au-dessus d'elle.", pascal, but(r`Affiche $\dbinom{6}{3}$.`, (s) => s.n === 6 && s.k === 3, { n: 6, k: 3 }, r`$\dbinom{6}{3} = \dbinom{5}{2} + \dbinom{5}{3} = 10 + 10 = 20$. Pour former un groupe de 3 parmi 6, soit on prend Léa (2 autres parmi 5), soit on ne la prend pas (3 parmi 5).`, "Ligne 6, place 3. Les places commencent à 0.")) },
  E(r`Regarde la symétrie du triangle : $\dbinom{n}{k} = \dbinom{n}{n-k}$.`, null, nombre(r`Calcule de tête $\dbinom{20}{19}$.`, 20, r`$\dbinom{20}{19} = \dbinom{20}{1} = 20$ : choisir 19 personnes parmi 20, c'est choisir celle qui reste.`)),
  E("Combien de **parties** un ensemble de $n$ éléments possède-t-il, de toutes les tailles ?", null, choix("Pense à chaque élément : on le prend, ou pas.", ["$2^n$", "$n^2$", "$n!$", "$2n$"], 0, r`2 choix pour chacun des $n$ éléments. On en déduit : $\dbinom{n}{0} + \dbinom{n}{1} + \dots + \dbinom{n}{n} = 2^n$.`)),
];
export const defi = [E("**Défi.** Une classe compte 5 filles et 4 garçons candidats. On forme une équipe de 3 filles **et** 2 garçons.", null, nombre("Combien d'équipes possibles ?", 60, r`$\dbinom{5}{3} \times \dbinom{4}{2} = 10 \times 6 = 60$.`, { i: "Choisis d'abord les filles, puis les garçons." }))];
export const retenir = ["Choix successifs : on multiplie. $k$ choix avec répétition : $n^k$.", "Ranger $n$ objets : $n!$", r`Choisir sans ordre : $\dbinom{n}{k} = \dfrac{n!}{k!(n-k)!}$`, r`Pascal : $\dbinom{n}{k} = \dbinom{n-1}{k-1} + \dbinom{n-1}{k}$`];
export const labo = pascal;
