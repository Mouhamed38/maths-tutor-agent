import { r, E, choix, nombre, but, tri, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, R, DOUX } from "./outils.js";
export const loi = (n, p, k) => comb(n, k) * p ** k * (1 - p) ** (n - k);
export const barres = (sc, n, p, { on = () => false, h = 150, bas = 175, w = 350 } = {}) => {
  const e = (w - 30) / (n + 1), P = Array.from({ length: n + 1 }, (_, k) => loi(n, p, k)), M = Math.max(...P); sc.seg(15, bas, w - 10, bas, DOUX);
  P.forEach((v, k) => { const x = 18 + e * k; sc.rect(x, bas - h * v / M, Math.max(2, e - 3), h * v / M, on(k) ? O : V, { rx: 2 }); if (n <= 20 && (n <= 12 || k % 2 === 0)) sc.txt(x + e / 2 - 1, bas + 15, k, on(k) ? O : DOUX, { "font-size": 11 }); else if (n > 20 && k % 10 === 0) sc.txt(x + e / 2 - 1, bas + 15, k, DOUX, { "font-size": 11 }); }); return P;
};
const histo = ["libre", { w: 350, h: 200, init: { n: 10, p: 50, k: 5 }, curseurs: { n: { nom: "$n$", min: 2, max: 20 }, p: { nom: "$p$", min: 10, max: 90, pas: 10, fmt: (v) => fr(v / 100) }, k: { nom: "$k$", max: 20 } }, dessine: (sc, s, x) => { const P = barres(sc, s.n, s.p / 100, { on: (k) => k === s.k }); x.lire(s.k > s.n ? `Impossible : pas plus de ${s.n} succès` : r`$P(X = ${s.k}) \approx ${fr(P[s.k], 3)}$ et $E(X) = ${fr(s.n * s.p / 100)}$`); } }];
const arbre = ["libre", { w: 350, h: 230, init: { v: 0 }, boutons: [["2 succès sur 3", (s) => { s.v = s.v ? 0 : 1; }]], dessine: (sc, s, x) => {
  const go = (px, py, n, ch) => { if (n === 3) { const ok = ch.split("S").length - 1 === 2; sc.txt(325, py + 4, ch, s.v && ok ? O : DOUX, { "font-weight": 700, "font-size": 12 }); return; } const e = 104 / 2 ** n; for (const [c, dy] of [["S", -e / 2], ["E", e / 2]]) { const nx = px + 92, ny = py + dy, bon = s.v && ["SSE", "SES", "ESS"].some((m) => m.startsWith(ch + c)); sc.seg(px, py, nx, ny, bon ? O : c === "S" ? G : R, { "stroke-width": bon ? 3 : 1.5, opacity: s.v && !bon ? .3 : 1 }); go(nx, ny, n + 1, ch + c); } }; go(20, 115, 0, "");
  x.lire(s.v ? r`**3** chemins, chacun de probabilité $p^2(1 - p)$` : "S : succès, E : échec");
} }];

import { comb } from "./denombrement.js";
export const intro = {
  pourquoi: "Tu tires 10 lancers francs et tu en réussis en général 7 sur 10. Quelle est la chance d'en réussir exactement 8 ? On répète la même chose, on compte les succès : c'est la loi binomiale, partout dans la vie et au bac.",
  savoir: ["reconnaître une situation binomiale ;", "calculer $P(X = k)$ et comprendre la formule ;", "utiliser l'espérance, et « au moins un »."],
  avant: ["Dans un arbre, on multiplie le long d'un chemin.", r`$\dbinom{n}{k}$ : nombre de façons de choisir $k$ éléments parmi $n$.`],
};
export const etapes = [
  ...partie("1. Succès ou échec", [
    cours("Répéter la même épreuve", "Une **épreuve de Bernoulli** est une expérience avec deux résultats : **succès** ou **échec**. La probabilité du succès se note $p$, celle de l'échec $1 - p$.\n\nOn la répète $n$ fois, toujours pareil, sans qu'un essai influence les autres : on dit que les essais sont **indépendants**.\n\nOn note $X$ le **nombre de succès**. On dit que $X$ suit la **loi binomiale** " + r`$\mathcal B(n\,;p)$.`),
    { titre: "Reconnaître", ...E("Trois conditions : deux résultats, un nombre d'essais fixé à l'avance, des essais indépendants.", null, tri("Est-ce une loi binomiale ?", ["Oui", "Non"], [["10 lancers d'un dé, on compte les 6", 0], ["5 cartes tirées sans les remettre, on compte les as", 1], ["20 lancers francs, réussis à 70 %, on compte les réussites", 0], ["Lancer un dé jusqu'au premier 6", 1]], "Sans remettre les cartes, le paquet change à chaque tirage. Et « jusqu'au premier 6 » : on ne connaît pas le nombre d'essais.")) },
    { titre: "Lire les paramètres", ...E("On lance 12 fois un dé et on compte les 6.", null, choix("Quelle est la loi de $X$ ?", [r`$\mathcal B\left(12\,;\dfrac{1}{6}\right)$`, r`$\mathcal B(6\,;12)$`, r`$\mathcal B\left(6\,;\dfrac{1}{12}\right)$`], 0, "D'abord le nombre d'essais, puis la probabilité d'un succès.")) },
  ]),
  ...partie("2. La formule", [
    { titre: "Compter les chemins", ...E("Trois essais. S pour succès, E pour échec. Affiche les chemins qui contiennent exactement 2 succès.", arbre, choix("Que remarques-tu ?", ["Ils ont tous la même probabilité", "Ils ont des probabilités différentes", "Il n'y en a qu'un"], 0, r`SSE, SES, ESS : deux succès et un échec, dans un ordre différent. On multiplie à chaque fois $p \times p \times (1 - p)$.`)) },
    cours("La formule, morceau par morceau", r`$$P(X = k) = \dbinom{n}{k} \times p^k \times (1 - p)^{n - k}$$` + "\n\n" + r`$p^k$ : les $k$ succès.` + "\n\n" + r`$(1 - p)^{n-k}$ : les autres essais sont des échecs.` + "\n\n" + r`$\dbinom{n}{k}$ : le nombre de chemins, c'est-à-dire les façons de placer les $k$ succès parmi les $n$ essais.`),
    exemple("Un calcul", r`On lance 4 pièces. $X$ compte les piles : $\mathcal B(4\,;0,5)$. On cherche $P(X = 2)$.`, [[r`$\dbinom{4}{2} = \dfrac{4 \times 3}{2} = 6$`, "Six chemins avec 2 piles."], [r`$0,5^2 = 0,25$`, "Les 2 piles."], [r`$0,5^2 = 0,25$`, "Les 2 faces."], [r`$6 \times 0,25 \times 0,25 = 0,375$`, "Moins d'une chance sur deux !"]]),
    { titre: "À toi", ...E(r`Un QCM de 3 questions, 4 réponses chacune, une seule juste. On répond au hasard : $\mathcal B(3\,;0,25)$.`, null, pas("Probabilité d'avoir exactement 1 bonne réponse ?", [[r`Nombre de chemins`, [[r`$\dbinom{3}{1} = 3$`, true], ["$1$", false, "La bonne réponse peut être la 1ʳᵉ, la 2ᵉ ou la 3ᵉ."]], "Combien ?"], ["Probabilité d'un chemin", [[r`$0,25 \times 0,75^2$`, true], [r`$0,25 \times 0,75$`, false, "Il y a **deux** mauvaises réponses."]], "Un succès, deux échecs."], [r`$3 \times 0,25 \times 0,5625$`, [[r`$\approx 0,42$`, true], [r`$\approx 1,69$`, false, "Une probabilité ne dépasse jamais 1."]], "Calcule."]], r`$P(X = 1) \approx 0,42$`, "")) },
  ]),
  ...partie("3. En moyenne", [
    { titre: "La bosse", ...E("Chaque barre est la probabilité d'un nombre de succès. Change $n$ et $p$ : la bosse se déplace.", histo, but("Avec $n = 20$, place la bosse exactement sur 12, et sélectionne cette barre avec $k$.", (s) => s.n === 20 && s.p === 60 && s.k === 12, { n: 20, p: 60, k: 12 }, r`$20 \times 0,6 = 12$. Avec 60 % de réussite sur 20 essais, on s'attend à 12 succès.`)) },
    cours("Espérance et écart-type", "L'**espérance** est le nombre moyen de succès auquel on s'attend :\n\n$$E(X) = np$$\n\nLa **variance** et l'**écart-type** disent si on s'en écarte beaucoup :\n\n" + r`$$V(X) = np(1 - p) \qquad \sigma = \sqrt{np(1-p)}$$`),
    { titre: "À toi", ...E("On lance 100 pièces et on compte les piles.", null, nombre("Quel est l'écart-type ?", 5, r`$\sqrt{100 \times 0,5 \times 0,5} = \sqrt{25} = 5$. On obtient le plus souvent entre 40 et 60 piles.`, { i: r`$\sqrt{np(1 - p)}$, avec $n = 100$ et $p = 0,5$.` })) },
  ]),
  ...partie("4. Au moins, au plus", [
    { titre: "Passer par le contraire", ...E(r`La calculatrice donne $P(X \leqslant k)$ : « au plus $k$ succès ». Pour le reste, on utilise le contraire.`, null, paires("Associe.", [["Au moins un succès", "$1 - P(X = 0)$"], ["Au plus 3 succès", r`$P(X \leqslant 3)$`], ["Au moins 4 succès", r`$1 - P(X \leqslant 3)$`], ["Plus de 4 succès", r`$1 - P(X \leqslant 4)$`]], "Le contraire de « au moins 4 », c'est « 3 ou moins ».")) },
    { titre: "Entre deux valeurs", ...E("", null, choix(r`Comment calculer $P(3 \leqslant X \leqslant 7)$ ?`, [r`$P(X \leqslant 7) - P(X \leqslant 2)$`, r`$P(X \leqslant 7) - P(X \leqslant 3)$`, r`$P(X \leqslant 7) + P(X \geqslant 3)$`], 0, "On prend tout jusqu'à 7, et on enlève 0, 1 et 2. On garde bien 3.", { 1: "Tu as aussi enlevé 3." })) },
    { titre: "Combien d'essais ?", ...E("Une joueuse réussit 1 tir sur 10. Combien d'essais pour avoir au moins 90 % de chances d'en réussir **au moins un** ? Tout rater a pour probabilité $0,9^n$.", null, pas(r`On cherche $n$ tel que $1 - 0,9^n \geqslant 0,9$.`, [[r`$1 - 0,9^n \geqslant 0,9$`, [[r`$0,9^n \leqslant 0,1$`, true], [r`$0,9^n \geqslant 0,1$`, false, "Tout rater doit être **rare** : au plus 0,1."]], "Isole la puissance."], [r`$n \ln 0,9 \leqslant \ln 0,1$`, [[r`$n \geqslant \dfrac{\ln 0,1}{\ln 0,9} \approx 21,9$`, true], [r`$n \leqslant 21,9$`, false, r`$\ln 0,9$ est négatif : le sens change.`]], "Divise."]], "Il faut 22 essais.", "")) },
  ]),
];
export const defi = [E("**Défi.** Un QCM de 5 questions, 4 réponses possibles à chacune, une seule juste. On répond au hasard.", null, choix("Quelle est la probabilité d'avoir tout faux ?", [r`$0,75^5 \approx 0,24$`, r`$0,25^5 \approx 0,001$`, r`$5 \times 0,75$`, r`$1 - 0,25^5$`], 0, r`Cinq échecs de suite. La formule donne pareil : $\dbinom{5}{0} \times 0,25^0 \times 0,75^5$.`))];
export const fiche = {
  idee: "On répète $n$ fois la même épreuve, et on compte les succès.",
  cours: [["Conditions", "Deux résultats, $n$ essais identiques et **indépendants**, $p$ la probabilité d'un succès."], ["Formule", r`$$P(X = k) = \dbinom{n}{k} p^k (1 - p)^{n - k}$$`], ["Paramètres", r`$E(X) = np$, $V(X) = np(1-p)$, $\sigma = \sqrt{np(1-p)}$`], ["Au moins un", r`$P(X \geqslant 1) = 1 - (1 - p)^n$`]],
  methodes: [["Justifier une loi binomiale", ["Décris l'épreuve : succès, échec, valeur de $p$.", "« On répète $n$ fois cette épreuve, de façon identique et indépendante. »", r`« $X$ compte les succès, donc $X$ suit $\mathcal B(n\,;p)$. »`], ""], ["Traduire une phrase", [r`Au plus $k$ : $P(X \leqslant k)$, à la calculatrice.`, r`Au moins $k$ : $1 - P(X \leqslant k - 1)$.`, r`Entre $a$ et $b$ : $P(X \leqslant b) - P(X \leqslant a - 1)$.`], r`$P(3 \leqslant X \leqslant 7) = P(X \leqslant 7) - P(X \leqslant 2)$`]],
  pieges: [[r`Oublier $\dbinom{n}{k}$.`, "Il y a plusieurs chemins, pas un seul."], [r`« Au moins 4 » : $1 - P(X \leqslant 4)$.`, r`$1 - P(X \leqslant 3)$ : on garde 4.`], ["Utiliser la loi binomiale sans remise.", "Les essais ne sont plus indépendants, sauf si l'énoncé dit que la population est très grande."]],
  test: [[r`$\mathcal B(50\,;0,2)$ : espérance ?`, "10"], [r`$\mathcal B(2\,;0,5)$ : $P(X = 1)$ ?`, r`$2 \times 0,5 \times 0,5 = 0,5$`], ["Au moins un 6 en 4 lancers ?", r`$1 - \left(\dfrac{5}{6}\right)^4 \approx 0,52$`]],
};
export const cartes = [
  formule(r`$X$ suit $\mathcal B(n\,;p)$ : $P(X = k) =$ ?`, r`$\dbinom{n}{k} p^k (1 - p)^{n - k}$`),
  formule(r`Espérance de $\mathcal B(n\,;p)$`, "$np$"),
  formule(r`Variance et écart-type de $\mathcal B(n\,;p)$`, r`$np(1 - p)$` + "\n" + r`$\sqrt{np(1-p)}$`),
  formule("Probabilité d'avoir au moins un succès", "$1 - (1 - p)^n$"),
  formule(r`« Au moins $k$ » avec la calculatrice`, r`$1 - P(X \leqslant k - 1)$`),
  methode("Justifier une loi binomiale", ["Épreuve à deux issues, avec sa probabilité $p$", "Répétée $n$ fois, de façon identique et indépendante", "$X$ compte les succès"]),
];
export const retenir = [r`$P(X = k) = \dbinom{n}{k} p^k (1-p)^{n-k}$`, r`$E(X) = np$, $V(X) = np(1-p)$`, r`Au moins un : $1 - (1 - p)^n$`];
export const labo = histo;
