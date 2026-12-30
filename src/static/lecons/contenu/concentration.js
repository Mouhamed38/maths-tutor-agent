import { r, E, choix, nombre, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, DOUX } from "./outils.js";
const ecarts = ["libre", { w: 350, h: 200, init: { k: 1 }, curseurs: { k: { nom: "Écart toléré", min: 1, max: 5, fmt: (v) => `${v}σ` } }, dessine: (sc, s, x) => {
  const P = barres(sc, 36, .5, { on: (k) => Math.abs(k - 18) >= 3 * s.k }); const v = P.reduce((a, p, k) => a + (Math.abs(k - 18) >= 3 * s.k ? p : 0), 0); x.lire(r`En orange : probabilité $\approx ${fr(v, 4)}$. Garantie du théorème : $\leqslant ${s.k === 1 ? 1 : r`\dfrac{1}{${s.k * s.k}}`}$`);
} }];
const lancers = ["libre", { w: 350, h: 220, init: { n: 10, g: 1 }, curseurs: { n: { nom: "Lancers", min: 10, max: 1000, pas: 10 } }, boutons: [["Autre série", (s) => { s.g++; }]], dessine: (sc, s, x) => {
  const X = (n) => 32 + 305 * n / 1000, Y = (f) => 190 - 170 * f; for (const f of [0, .25, .5, .75, 1]) { sc.seg(32, Y(f), 340, Y(f), f === .5 ? G : "#1f2338"); sc.txt(15, Y(f) + 4, fr(f), DOUX, { "font-size": 10 }); } for (const n of [0, 250, 500, 750, 1000]) sc.txt(X(n), 210, n, DOUX, { "font-size": 10 });
  let a = s.g * 7919 + 13, k = 0, c = ""; for (let n = 1; n <= s.n; n++) { a = (a * 1103515245 + 12345) % 2147483648; a = Number(BigInt.asUintN(31, BigInt(Math.floor(a)))); k += (a / 2147483648) < .5 ? 1 : 0; if (n > 1) c += `${c ? "L" : "M"}${X(n).toFixed(1)} ${Y(k / n).toFixed(1)}`; } sc.chemin(c, O, { "stroke-width": 2 }); x.lire(r`Fréquence de pile : $${fr(k / s.n, 3)}$`);
} }];

import { barres } from "./binomiale.js";
export const intro = {
  pourquoi: "Un sondage interroge 1 000 personnes et parle pour tout un pays. Comment peut-on lui faire confiance ? Parce qu'une moyenne s'éloigne rarement beaucoup de la vraie valeur, et on sait mesurer ce « rarement ».",
  savoir: ["garantir qu'on s'éloigne peu de la moyenne ;", "comprendre la loi des grands nombres ;", "choisir une taille d'échantillon."],
  avant: ["L'espérance $E(X)$ est la valeur moyenne, la variance $V(X)$ mesure l'étalement.", r`La moyenne $M_n$ de $n$ épreuves a pour variance $\dfrac{V}{n}$.`],
};
export const etapes = [
  ...partie("1. Loin de la moyenne, c'est rare", [
    { titre: "La partie orange", ...E(r`Une variable a pour moyenne 18 et pour écart-type $\sigma = 3$. En orange, les valeurs qui s'éloignent trop de 18. Change l'écart toléré.`, ecarts, choix("Que fait la partie orange quand on tolère un écart plus grand ?", ["Elle fond très vite", "Elle grandit", "Elle ne change pas"], 0, "S'éloigner beaucoup de la moyenne arrive rarement.")) },
    cours("Mesurer l'éloignement", "Combien $X$ est-il loin de sa moyenne ? On calcule la distance entre les deux, sans le signe :\n\n" + r`$$|X - E(X)|$$` + "\n\n" + r`Par exemple, avec une moyenne de 50, $|X - 50| \geqslant 10$ veut dire : $X$ est à 10 **ou plus** de la moyenne. Donc $X \leqslant 40$ ou $X \geqslant 60$.`),
    { titre: "À toi", ...E(r`La moyenne est 50. Que veut dire $|X - 50| < 10$ ?`, null, choix("Choisis.", ["$40 < X < 60$", "$X < 60$", "$X < 40$ ou $X > 60$"], 0, "À moins de 10 de la moyenne, d'un côté ou de l'autre.", { 1: "Et 5 ? Il est loin de 50.", 2: "Ça, c'est le contraire : loin de la moyenne." })) },
  ]),
  ...partie("2. Une garantie", [
    cours("L'inégalité de Bienaymé-Tchebychev", r`On choisit un écart, noté $\delta$ (« delta »). La probabilité de s'éloigner d'au moins $\delta$ est limitée :` + "\n\n" + r`$$P(|X - E(X)| \geqslant \delta) \leqslant \dfrac{V(X)}{\delta^2}$$` + "\n\nPetite variance : la limite est basse, on s'éloigne rarement. Grand écart : la limite est basse aussi.\n\nCela marche pour **toutes** les variables aléatoires, même si on ne connaît pas leur loi."),
    { titre: "Pas à pas", ...E("$E(X) = 50$ et $V(X) = 25$.", null, pas("Que dire de la probabilité de s'éloigner d'au moins 10 ?", [[r`$P(|X - 50| \geqslant 10)$`, [[r`$\leqslant \dfrac{25}{10^2}$`, true], [r`$\leqslant \dfrac{25}{10}$`, false, r`On divise par $\delta^2$, le carré de l'écart.`]], "Applique l'inégalité."], [r`$\dfrac{25}{100}$`, [["$0,25$", true], ["$0,025$", false, r`$25 \div 100 = 0,25$.`]], "Calcule."]], r`Au plus $0,25$.`, "Au plus une chance sur quatre d'être à 10 ou plus de la moyenne.")) },
    { titre: "Dans l'autre sens", ...E("On garde les mêmes valeurs. Être **près** de la moyenne, c'est le contraire d'être loin.", null, choix(r`Que dire de $P(40 < X < 60)$ ?`, [r`Elle vaut au moins $0,75$`, "Elle vaut exactement $0,75$", r`Elle vaut au plus $0,25$`], 0, r`Loin : au plus 0,25. Donc près : au moins $1 - 0,25 = 0,75$.`, { 1: "L'inégalité donne une garantie, pas une valeur exacte." })) },
    { titre: "Une garantie très prudente", ...E(r`Règle l'écart sur $2\sigma$ et compare la vraie probabilité avec la garantie.`, ecarts, choix("Que constates-tu ?", [r`La vraie probabilité est bien plus petite que $\dfrac{1}{4}$`, r`Elle vaut $\dfrac{1}{4}$`, r`Elle dépasse $\dfrac{1}{4}$`], 0, "Environ $0,065$, contre $0,25$ garanti. Comme l'inégalité doit marcher pour toutes les lois, elle ne peut pas être précise.")) },
  ]),
  ...partie("3. Répéter, encore et encore", [
    { titre: "La loi des grands nombres", ...E("On lance une pièce, et on note la part de piles. Augmente le nombre de lancers, puis change de série.", lancers, choix("Que fait cette part ?", ["Elle finit par se stabiliser près de 0,5", "Elle vaut 0,5 dès 10 lancers", "Elle bouge toujours autant"], 0, "Plus on répète, plus la moyenne se rapproche de l'espérance. C'est la **loi des grands nombres**. C'est pour cela qu'un casino gagne toujours à la fin.")) },
    { titre: "La pièce n'a pas de mémoire", ...E("La pièce vient de tomber 10 fois de suite sur pile.", null, choix("Quelle est la probabilité de face au lancer suivant ?", [r`$\dfrac{1}{2}$`, r`Plus de $\dfrac{1}{2}$, pour compenser`, r`Moins de $\dfrac{1}{2}$, pile est en forme`], 0, "La loi des grands nombres ne **compense** pas. Elle **noie** ces 10 piles dans des milliers d'autres lancers.")) },
    cours("L'inégalité de concentration", r`On applique la garantie à la moyenne $M_n$. Sa variance est $\dfrac{V}{n}$, et on note $\mu$ (« mu ») l'espérance :` + "\n\n" + r`$$P(|M_n - \mu| \geqslant \delta) \leqslant \dfrac{V}{n\delta^2}$$` + "\n\n$n$ est en bas : plus on répète, plus la limite est petite, plus on est sûr."),
  ]),
  ...partie("4. Combien de personnes interroger ?", [
    exemple("Un sondage", r`On veut connaître une proportion à 0,1 près, avec au plus 5 % de risque de se tromper. On sait que $V \leqslant 0,25$.`, [[r`$\dfrac{0,25}{n \times 0,1^2} \leqslant 0,05$`, "Le risque ne doit pas dépasser 0,05."], [r`$\dfrac{25}{n} \leqslant 0,05$`, r`$0,1^2 = 0,01$ et $0,25 \div 0,01 = 25$.`], [r`$n \geqslant \dfrac{25}{0,05} = 500$`, "On isole $n$."], ["500 personnes suffisent", "Et cela ne dépend pas de la taille du pays !"]]),
    { titre: "À toi", ...E(r`Même calcul, mais avec $V = 4$, un écart $\delta = 1$ et un risque d'au plus 0,1.`, null, nombre(r`Quel est le plus petit $n$ qui convient ?`, 40, r`$\dfrac{4}{n \times 1^2} \leqslant 0,1$, donc $n \geqslant \dfrac{4}{0,1} = 40$.`, { i: r`Écris $\dfrac{V}{n\delta^2} \leqslant 0,1$ avec $V = 4$ et $\delta = 1$.` })) },
  ]),
];
export const defi = [E(r`**Défi.** $X$ suit la loi $\mathcal B(100\,;0,5)$, donc $V(X) = 25$.`, null, nombre(r`Pour quel $\delta$ l'inégalité garantit-elle $P(|X - 50| \geqslant \delta) \leqslant 0,01$ ?`, 50, r`$\dfrac{25}{\delta^2} = 0,01$ donne $\delta^2 = 2\,500$, soit $\delta = 50$. La garantie est vraiment très prudente !`, { i: r`Résous $\dfrac{25}{\delta^2} = 0,01$.` }))];
export const fiche = {
  idee: "On s'éloigne rarement beaucoup de la moyenne. Plus on répète, plus la moyenne observée est fiable.",
  cours: [["Bienaymé-Tchebychev", r`$$P(|X - E(X)| \geqslant \delta) \leqslant \dfrac{V(X)}{\delta^2}$$`], ["Concentration", r`$$P(|M_n - \mu| \geqslant \delta) \leqslant \dfrac{V}{n\delta^2}$$`], ["Loi des grands nombres", r`Quand $n$ grandit, la probabilité que $M_n$ soit loin de $\mu$ tend vers 0.`]],
  methodes: [["Utiliser l'inégalité", ["Repère $E(X)$, $V(X)$ et l'écart.", r`« Loin » : majore par $\dfrac{V}{\delta^2}$.`, r`« Près » : passe au contraire, $1 - \dfrac{V}{\delta^2}$.`], r`$P(40 < X < 60) \geqslant 1 - \dfrac{25}{100} = 0,75$`], ["Trouver une taille d'échantillon", [r`Écris $\dfrac{V}{n\delta^2} \leqslant$ risque.`, "Isole $n$.", "Arrondis à l'entier au-dessus."], r`$\dfrac{25}{n} \leqslant 0,05$ : $n \geqslant 500$.`]],
  pieges: [[r`Oublier le carré de $\delta$.`, r`On divise par $\delta^2$.`], ["Écrire une égalité.", "C'est une limite, pas la valeur exacte."], ["Croire que le hasard compense.", "Chaque lancer repart de zéro."]],
  test: [[r`$V = 4$ et $\delta = 4$ : quelle limite ?`, r`$\dfrac{4}{16} = 0,25$`], [r`$E(X) = 20$ : traduis $15 < X < 25$.`, r`$|X - 20| < 5$`], ["On multiplie $n$ par 10 : que devient la limite pour $M_n$ ?", "Elle est divisée par 10."]],
};
export const cartes = [
  formule("Inégalité de Bienaymé-Tchebychev", r`$P(|X - E(X)| \geqslant \delta) \leqslant \dfrac{V(X)}{\delta^2}$`),
  formule("Inégalité de concentration", r`$P(|M_n - \mu| \geqslant \delta) \leqslant \dfrac{V}{n\delta^2}$`),
  formule("Loi des grands nombres, en une phrase", "Plus on répète, plus la moyenne observée se rapproche de l'espérance"),
  methode("Trouver une taille d'échantillon $n$", [r`J'écris $\dfrac{V}{n\delta^2} \leqslant$ risque`, "J'isole $n$", "J'arrondis à l'entier au-dessus"]),
  formule(r`Traduis $|X - 50| < 10$`, "$40 < X < 60$"),
];
export const retenir = [r`Bienaymé-Tchebychev : $P(|X - E(X)| \geqslant \delta) \leqslant \dfrac{V(X)}{\delta^2}$`, r`Concentration : $P(|M_n - \mu| \geqslant \delta) \leqslant \dfrac{V}{n\delta^2}$`, "Loi des grands nombres : la moyenne se rapproche de l'espérance."];
export const labo = lancers;
