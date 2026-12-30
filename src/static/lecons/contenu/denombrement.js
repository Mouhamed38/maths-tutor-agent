import { r, E, choix, nombre, but, tri, ordre, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { V, B, O, TRAIT, ENCRE, FOND, NOIR } from "./outils.js";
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

export const intro = {
  pourquoi: "Combien de codes possibles pour un téléphone ? Combien de mains de cartes au poker ? Impossible de tout écrire. **Dénombrer**, c'est compter sans faire la liste. Et tout tient en deux questions.",
  savoir: ["multiplier des choix qui se suivent ;", "savoir si l'ordre compte ;", r`utiliser $n!$ et $\dbinom{n}{k}$.`],
  avant: ["Les puissances : $10^4 = 10 \\times 10 \\times 10 \\times 10$."],
};
export const etapes = [
  ...partie("1. Des choix qui se suivent", [
    { titre: "Au restaurant", ...E("On choisit une entrée, **puis** un plat. Chaque chemin de l'arbre, de gauche à droite, est un menu. Change les nombres.", menu, but("Obtiens **12** menus.", (s) => s.a * s.b === 12, { a: 3, b: 4 }, r`Par exemple 3 entrées et 4 plats : pour chacune des 3 entrées, il y a 4 suites possibles. $3 \times 4 = 12$.`)) },
    cours("La règle de base", "Quand des choix se suivent, on **multiplie** le nombre de possibilités de chaque choix.\n\nPour s'en sortir, on dessine une case par choix, et on écrit dedans le nombre de possibilités.\n\n" + r`3 entrées, 4 plats, 2 desserts : $3 \times 4 \times 2 = 24$ menus.`),
    { titre: "Un code", ...E("Un code de téléphone a 4 chiffres. On a le droit de répéter, comme dans 7 7 0 3.", null, choix("Combien de codes possibles ?", ["$10^4$", r`$10 \times 4$`, "$4^{10}$"], 0, r`Quatre cases, 10 possibilités dans chacune : $10 \times 10 \times 10 \times 10 = 10\,000$.`, { 1: "Quatre choix qui se suivent : on multiplie quatre fois 10.", 2: "Il y a 4 cases, avec 10 possibilités dans chaque." })) },
    cours("Un mot : k-uplet", "Une liste **ordonnée** de $k$ éléments, avec répétitions permises, s'appelle un **k-uplet**. Le code 7 7 0 3 est un 4-uplet.\n\nAvec $n$ possibilités à chaque place, il y en a\n\n$$n^k$$"),
  ]),
  ...partie("2. Sans répétition", [
    { titre: "Le podium", ...E("L'or, l'argent, le bronze. Personne ne monte deux fois.", null, pas("8 coureurs. Combien de podiums possibles ?", [["L'or", [["8 choix", true], ["3 choix", false, "N'importe lequel des 8 coureurs peut gagner."]], "Combien de choix ?"], ["L'argent", [["7 choix", true], ["8 choix", false, "Le vainqueur n'est plus disponible."]], "Et ensuite ?"], ["Le bronze : 6 choix", [[r`$8 \times 7 \times 6$`, true], ["$8 + 7 + 6$", false, "Des choix qui se suivent : on multiplie."]], "Au total ?"]], "$336$ podiums", "À chaque étape, une possibilité de moins. Une liste ordonnée sans répétition s'appelle un **arrangement**.")) },
    cours("Tout ranger", "Ranger 4 livres sur une étagère : 4 choix pour la première place, puis 3, puis 2, puis 1.\n\n" + r`$$4! = 4 \times 3 \times 2 \times 1 = 24$$` + "\n\n$4!$ se lit « factorielle 4 ». Le point d'exclamation veut dire : on multiplie tous les entiers en descendant jusqu'à 1.\n\nUn rangement de **tous** les éléments s'appelle une **permutation**. Par convention, $0! = 1$."),
    { titre: "À toi", ...E("", null, nombre("De combien de façons peut-on ranger 5 livres sur une étagère ?", 120, r`$5! = 5 \times 4 \times 3 \times 2 \times 1 = 120$.`, { i: "5 choix pour la première place, puis 4…" })) },
  ]),
  ...partie("3. Quand l'ordre ne compte pas", [
    { titre: "Les poignées de main", ...E("Chacun serre la main de tous les autres. La poignée entre Ana et Tom est la **même** que celle entre Tom et Ana.", poignees, but("Trouve combien de personnes se saluent s'il y a **15** poignées de main.", (s) => s.n === 6, { n: 6 }, r`Chacune des 6 personnes serre 5 mains : $6 \times 5 = 30$. Mais chaque poignée est comptée deux fois, une fois par personne. On divise par 2 : 15.`)) },
    exemple("Trois délégués parmi dix", "On choisit un groupe de 3 élèves parmi 10. Les trois ont le même rôle, donc l'ordre ne compte pas.", [[r`$10 \times 9 \times 8 = 720$`, "D'abord, on fait **comme si** l'ordre comptait."], [r`$3! = 6$`, "Un même groupe, par exemple Ana, Tom et Léa, a été compté dans tous ses ordres. Il y en a 6."], [r`$\dfrac{720}{6} = 120$ groupes`, "On divise pour ne compter chaque groupe qu'une fois."]]),
    cours("Les combinaisons", "Un groupe de $k$ éléments choisis parmi $n$, sans ordre, s'appelle une **combinaison**. Leur nombre se note\n\n" + r`$$\dbinom{n}{k} = \dfrac{n!}{k!\,(n-k)!}$$` + "\n\n" + r`On lit « $k$ parmi $n$ ». Ici : $\dbinom{10}{3} = \dfrac{10 \times 9 \times 8}{3 \times 2 \times 1} = 120$.` + "\n\nEn pratique : en haut, $k$ nombres en descendant depuis $n$ ; en bas, $k!$."),
    { titre: "À toi", ...E("", null, nombre(r`Calcule $\dbinom{6}{2}$.`, 15, r`$\dfrac{6 \times 5}{2 \times 1} = 15$. Ce sont les 15 poignées de main de 6 personnes.`, { i: r`En haut : $6 \times 5$. En bas : $2!$` })) },
    { titre: "Les deux questions", ...E("**1.** Est-ce que l'ordre compte ? **2.** Peut-on répéter ?", null, tri("Quel calcul utiliser ?", ["$n^k$", r`$n(n-1)(n-2)$…`, r`$\dbinom{n}{k}$`], [["Un mot de passe de 6 lettres", 0], ["Une main de 5 cartes", 2], ["Le tiercé dans l'ordre", 1], ["4 lancers d'un dé", 0], ["3 livres à emporter en vacances", 2], ["Président, puis trésorier", 1]], "Répétition permise : puissance. Ordre sans répétition : produit qui descend. Sans ordre : combinaison.")) },
  ]),
  ...partie("4. Le triangle de Pascal", [
    { titre: "Tout sans calculer", ...E(r`Ce triangle contient tous les $\dbinom{n}{k}$. Les bords valent 1. Chaque autre case est la somme des deux cases au-dessus d'elle.`, pascal, but(r`Affiche $\dbinom{6}{3}$.`, (s) => s.n === 6 && s.k === 3, { n: 6, k: 3 }, r`$\dbinom{6}{3} = \dbinom{5}{2} + \dbinom{5}{3} = 10 + 10 = 20$.`, "Ligne 6, place 3. Les lignes et les places commencent à 0.")) },
    cours("Pourquoi cette somme ?", "On choisit 3 personnes parmi 6, dont Léa. Deux cas :\n\n**On prend Léa.** " + r`Il reste 2 personnes à choisir parmi les 5 autres : $\dbinom{5}{2}$.` + "\n\n**On ne la prend pas.** " + r`Il faut 3 personnes parmi les 5 autres : $\dbinom{5}{3}$.` + "\n\nLes deux cas réunis font le total. C'est la **relation de Pascal** :\n\n" + r`$$\dbinom{n}{k} = \dbinom{n-1}{k-1} + \dbinom{n-1}{k}$$`),
    { titre: "La symétrie", ...E("Choisir ceux qu'on prend, ou choisir ceux qu'on laisse : c'est pareil. " + r`Donc $\dbinom{n}{k} = \dbinom{n}{n-k}$.`, null, nombre(r`Calcule de tête $\dbinom{20}{19}$.`, 20, "Choisir 19 personnes parmi 20, c'est choisir celle qui reste : 20 façons.", { i: "Combien de personnes laisse-t-on ?" })) },
    { titre: "Tous les groupes possibles", ...E("Un ensemble de $n$ éléments. On forme un groupe de n'importe quelle taille, même vide. Pour chaque élément : on le prend, ou pas.", null, choix("Combien de groupes, qu'on appelle des **parties** ?", ["$2^n$", "$n^2$", "$n!$"], 0, r`2 choix pour chacun des $n$ éléments, à la suite. Donc $\dbinom{n}{0} + \dbinom{n}{1} + \dots + \dbinom{n}{n} = 2^n$.`, { 1: "Une case par élément, 2 possibilités dans chaque case." })) },
  ]),
];
export const defi = [E("**Défi.** 5 filles et 4 garçons sont candidats. On forme une équipe de 3 filles **et** 2 garçons.", null, nombre("Combien d'équipes possibles ?", 60, r`$\dbinom{5}{3} \times \dbinom{4}{2} = 10 \times 6 = 60$.`, { i: "Choisis d'abord les filles, puis les garçons : deux choix qui se suivent." }))];
export const fiche = {
  idee: "Compter sans faire la liste. Deux questions : l'ordre compte-t-il ? Peut-on répéter ?",
  cours: [["Choix successifs", "On multiplie."], ["$k$ choix parmi $n$, avec ordre et répétition", "$n^k$ (k-uplets)"], ["$k$ choix parmi $n$, avec ordre, sans répétition", r`$n \times (n-1) \times \dots$, avec $k$ facteurs (arrangements). C'est aussi $\dfrac{n!}{(n-k)!}$.`], ["Ranger $n$ éléments", r`$n! = n \times (n-1) \times \dots \times 1$ (permutations)`], ["$k$ éléments parmi $n$, sans ordre", r`$$\dbinom{n}{k} = \dfrac{n!}{k!\,(n-k)!}$$`], ["Propriétés", r`$\dbinom{n}{k} = \dbinom{n}{n-k}$. Pascal : $\dbinom{n}{k} = \dbinom{n-1}{k-1} + \dbinom{n-1}{k}$. Nombre de parties : $2^n$.`]],
  methodes: [["Choisir le bon calcul", ["Imagine un exemple de résultat et écris-le.", "Échange deux éléments : est-ce un résultat différent ? Si oui, l'ordre compte.", "Demande-toi si on peut répéter.", "Applique la formule."], "Une main de cartes : échanger deux cartes ne change rien, donc combinaison."], [r`Calculer $\dbinom{n}{k}$ à la main`, ["En haut : $k$ facteurs en descendant depuis $n$.", "En bas : $k!$.", "Simplifie."], r`$\dbinom{10}{3} = \dfrac{10 \times 9 \times 8}{6} = 120$`]],
  pieges: [["Additionner des choix qui se suivent.", "« Puis » et « et » : on multiplie. On additionne des cas **séparés** (« ou »)."], ["Oublier de diviser par $k!$.", "Sans ordre, chaque groupe serait compté $k!$ fois."], ["$0! = 0$", "$0! = 1$"]],
  test: [["Combien de mots de 3 lettres (avec répétition) ?", "$26^3$"], [r`$\dbinom{7}{2}$ ?`, r`$\dfrac{7 \times 6}{2} = 21$`], ["Combien de façons de ranger 4 personnes en file ?", "$4! = 24$"]],
};
export const cartes = [
  formule("$k$ choix parmi $n$, avec ordre et répétition", "$n^k$"),
  formule("Nombre de façons de ranger $n$ objets", r`$n! = n \times (n-1) \times \dots \times 1$`),
  formule(r`$\dbinom{n}{k} =$ ?`, r`$\dfrac{n!}{k!\,(n-k)!}$`),
  formule("Relation de Pascal", r`$\dbinom{n}{k} = \dbinom{n-1}{k-1} + \dbinom{n-1}{k}$`),
  formule("Nombre de parties d'un ensemble de $n$ éléments", "$2^n$"),
  methode("Choisir la bonne formule pour compter", ["L'ordre compte-t-il ?", "Peut-on répéter ?", r`Ordre et répétition : $n^k$. Ordre sans répétition : $n(n-1)\dots$ Sans ordre : $\dbinom{n}{k}$`]),
];
export const retenir = ["Choix qui se suivent : on multiplie. Avec répétition : $n^k$.", "Ranger $n$ objets : $n!$", r`Choisir sans ordre : $\dbinom{n}{k} = \dfrac{n!}{k!(n-k)!}$`];
export const labo = pascal;
