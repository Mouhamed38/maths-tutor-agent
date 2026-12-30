import { r, E, choix, nombre, but, tri, ordre, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, R, DOUX, tangente } from "./outils.js";
const f = (x) => (x ** 3 - 12 * x) / 4, df = (x) => (3 * x * x - 12) / 4;
const montagne = ["repere", { x: [-5, 5], y: [-6, 6], h: 310, points: [{ nom: "A", x: -4, y: f(-4), sur: f, dom: [-4, 4], etiq: "" }], avant: (d) => { d.courbe((x) => df(x) >= 0 ? f(x) : NaN, G); d.courbe((x) => df(x) <= 0 ? f(x) : NaN, R); }, plus: (d, s) => tangente(d, s.A.x, f(s.A.x), df(s.A.x)), lecture: (s) => { const v = df(s.A.x); return `$f'(${fr(s.A.x)}) = ${fr(v)}$ : **${v > 0 ? "ça monte" : v ? "ça descend" : "tangente horizontale"}**`; } }];
const vol = (x) => x * (12 - 2 * x) ** 2;
const boite = ["libre", { w: 360, h: 215, init: { x: 1 }, curseurs: { x: { nom: "Découpe $x$", max: 6, pas: .5, fmt: (v) => fr(v) + " cm" } }, dessine: (sc, s, x) => {
  const e = 13, c = s.x * e, L = 12 * e, u = 8, v = 28; sc.rect(u, v, L, L, V, { opacity: .8 });
  for (const [a, b] of [[u, v], [u + L - c, v], [u, v + L - c], [u + L - c, v + L - c]]) sc.rect(a, b, c, c, "#171a2a", { stroke: DOUX, "stroke-dasharray": "3 3" });
  sc.rect(u + c, v + c, L - 2 * c, L - 2 * c, "none", { stroke: O, "stroke-width": 2 }); sc.txt(u + L / 2, 20, "feuille de 12 cm", DOUX, { "font-size": 11 });
  const X = (a) => 200 + 24 * a, Y = (b) => 185 - 1.15 * b; sc.seg(200, 185, 350, 185, DOUX); sc.seg(200, 25, 200, 185, DOUX); sc.txt(275, 20, "volume (cm³)", DOUX, { "font-size": 11 });
  let t = ""; for (let i = 0; i <= 60; i++) t += `${i ? "L" : "M"}${X(i / 10)} ${Y(vol(i / 10))}`; sc.chemin(t, B); for (let i = 0; i <= 6; i++) { sc.seg(X(i), 182, X(i), 188, DOUX); sc.txt(X(i), 202, i, DOUX, { "font-size": 10 }); }
  sc.seg(X(s.x), Y(vol(s.x)), X(s.x), 185, O, { "stroke-dasharray": "3 4" }); sc.rond(X(s.x), Y(vol(s.x)), 6, O);
  x.lire(`$V = ${fr(s.x)} \\times ${fr(12 - 2 * s.x)}^2 = ${fr(vol(s.x))}$ cm³`);
} }];

export const intro = {
  pourquoi: "Quel prix rapporte le plus ? Quelle boîte contient le plus avec le moins de carton ? Chercher « le plus » ou « le moins », c'est chercher le sommet ou le creux d'une courbe. La dérivée les trouve sans dessin.",
  savoir: ["trouver où une fonction monte et descend ;", "dresser son tableau de variations ;", "trouver un maximum ou un minimum dans un problème."],
  avant: ["Dériver un polynôme.", "Trouver le signe d'un trinôme."],
};
export const etapes = [
  ...partie("1. La pente raconte tout", [
    { titre: "Une randonnée", ...E("Tu marches sur cette courbe, de gauche à droite. En vert ça monte, en rouge ça descend. Déplace A et regarde la pente écrite dessous, $f'$.", montagne, choix("Quand la courbe descend, que peux-tu dire de $f'(x)$ ?", ["Il est négatif", "Il est positif", "Il est nul"], 0, "Une pente négative, c'est une descente. Une pente positive, c'est une montée. Et sur les sommets et les creux, la pente est nulle.")) },
    cours("Deux mots et une règle", "Une fonction qui monte est dite **croissante**. Une fonction qui descend est dite **décroissante**.\n\nSi $f'(x) > 0$ sur un intervalle, $f$ y est croissante.\n\nSi $f'(x) < 0$ sur un intervalle, $f$ y est décroissante.\n\nAttention : on regarde le signe de $f'$, la pente. Pas le signe de $f$, la hauteur. On peut très bien monter en étant sous le niveau de la mer."),
    E("", null, tri("Que fait la fonction $f$ ?", ["Elle monte", "Elle descend", "On ne peut pas savoir"], [["$f'(x) = 5$ partout", 0], ["$f'(x) < 0$ sur l'intervalle", 1], ["$f(x) > 0$ sur l'intervalle", 2], ["$f'(x) = -x^2 - 1$", 1]], "$f(x) > 0$ dit seulement que la courbe est au-dessus de l'axe. Elle peut monter ou descendre. Et $-x^2 - 1$ est toujours négatif.")),
  ]),
  ...partie("2. Le tableau de variations", [
    exemple("Une étude complète", "On étudie $f(x) = x^3 - 3x^2 + 1$.", [["$f'(x) = 3x^2 - 6x$", "1. On dérive."], ["$f'(x) = 3x(x - 2)$ : racines 0 et 2", "2. On cherche où la dérivée vaut 0. Ici, on met $3x$ en facteur."], [r`Signe de $f'$ : $+\ 0\ -\ 0\ +$`, "3. $3x^2 - 6x$ est un trinôme avec $a = 3$ positif : positif à l'extérieur des racines."], ["$f$ monte, descend, puis remonte", "4. On traduit les signes en flèches."], ["$f(0) = 1$ et $f(2) = 8 - 12 + 1 = -3$", "5. On calcule les hauteurs aux tournants. On utilise $f$, pas $f'$."]], ["repere", { x: [-2, 4], y: [-5, 4], h: 260, courbes: [{ f: (x) => x ** 3 - 3 * x * x + 1 }], points: [{ nom: "A", x: -1, y: -3, sur: (x) => x ** 3 - 3 * x * x + 1, dom: [-1, 3], etiq: "" }], lecture: (s) => `$f(${fr(s.A.x)}) = ${fr(s.A.y)}$` }]),
    { titre: "L'ordre des étapes", ...E("Pour étudier une fonction, l'ordre est toujours le même.", null, ordre("Remets les étapes dans l'ordre.", ["calculer $f'(x)$", "étudier le signe de $f'(x)$", "en déduire les variations", "calculer les hauteurs aux tournants"], ["étudier le signe de $f(x)$"], "Le signe de $f(x)$ ne dit rien sur les variations.")) },
    { titre: "À toi", ...E("", null, pas("Étudie $f(x) = x^3 - 12x$.", [["$f(x) = x^3 - 12x$", [["$f'(x) = 3x^2 - 12$", true], ["$f'(x) = 3x^2 - 12x$", false, "La dérivée de $12x$ est 12."]], "Dérive."], ["$3x^2 - 12 = 0$", [["$x^2 = 4$ : racines $-2$ et $2$", true], ["$x^2 = 4$ : racine 2 seulement", false, "$(-2)^2 = 4$ aussi."]], "Où la dérivée est-elle nulle ?"], ["$a = 3$, racines $-2$ et $2$", [[r`$+\ 0\ -\ 0\ +$`, true], [r`$-\ 0\ +\ 0\ -$`, false, "$a$ est positif : positif à l'extérieur des racines."]], "Le signe de $f'$ ?"], [r`$+\ 0\ -\ 0\ +$`, [["Monte, descend, monte", true], ["Descend, monte, descend", false, "Plus : ça monte."]], "Que fait $f$ ?"]], "$f(-2) = 16$ et $f(2) = -16$", r`$f(-2) = -8 + 24 = 16$ et $f(2) = 8 - 24 = -16$.`)) },
  ]),
  ...partie("3. Maximum et minimum", [
    { titre: "Sommet ou creux ?", ...E("Un **extremum** est un maximum ou un minimum. Imagine que tu marches : tu descends, puis tu remontes.", null, choix("$f'$ est négative avant 3, puis positive après 3. Qu'y a-t-il en $x = 3$ ?", ["Un minimum", "Un maximum", "$f(3) = 0$"], 0, "Ça descend, puis ça monte : on est au fond d'un creux.", { 1: "Pour un maximum, il faut monter puis descendre.", 2: "C'est $f'(3)$ qui est nul, la pente. Pas la hauteur." })) },
    { titre: "Un cas qui trompe", ...E("Voici $f(x) = \\dfrac{x^3}{4}$. Amène A en 0, puis continue vers la droite.", ["repere", { x: [-4, 4], y: [-6, 6], h: 280, courbes: [{ f: (x) => x ** 3 / 4 }], points: [{ nom: "A", x: -2, y: -2, sur: (x) => x ** 3 / 4, dom: [-2, 2], etiq: "" }], plus: (d, s) => tangente(d, s.A.x, s.A.x ** 3 / 4, 3 * s.A.x ** 2 / 4), lecture: (s) => `$f'(${fr(s.A.x)}) = ${fr(3 * s.A.x ** 2 / 4)}$` }], choix("La pente vaut 0 en $x = 0$. Est-ce un maximum ou un minimum ?", ["Ni l'un ni l'autre", "Un minimum", "Un maximum"], 0, "La courbe fait une pause, puis continue de monter. Pour avoir un extremum, $f'$ doit s'annuler **et changer de signe**.")) },
  ]),
  ...partie("4. Trouver le meilleur choix", [
    { titre: "Plier une boîte", ...E("On coupe un carré de côté $x$ dans chaque coin d'une feuille de 12 cm, puis on relève les bords. On obtient une boîte sans couvercle. Change la découpe et regarde le volume.", boite, but("Trouve la découpe qui donne le plus grand volume.", (s) => s.x === 2, { x: 2 }, "128 cm³ pour $x = 2$ cm. Mais est-ce qu'une découpe de $2,1$ cm ferait mieux ? La dérivée va répondre.")) },
    exemple("Le prouver", r`La hauteur de la boîte est $x$, le fond mesure $12 - 2x$. Donc $V(x) = x(12 - 2x)^2$. En développant : $V(x) = 4x^3 - 48x^2 + 144x$, pour $x$ entre 0 et 6.`, [["$V'(x) = 12x^2 - 96x + 144$", "On dérive."], ["$V'(x) = 12(x^2 - 8x + 12)$, racines 2 et 6", r`$\Delta = 64 - 48 = 16$, donc $\dfrac{8 - 4}{2} = 2$ et $\dfrac{8 + 4}{2} = 6$.`], ["Positif avant 2, négatif entre 2 et 6", "Signe de $a = 12$ à l'extérieur des racines."], ["$V$ monte jusqu'à 2, puis descend", "C'est donc bien un maximum, et rien ne peut faire mieux."], [r`$V(2) = 2 \times 8^2 = 128$ cm³`, "Le volume maximal."]]),
    { titre: "À toi", ...E("Un magasin gagne $B(x) = -2x^2 + 80x - 300$ euros quand il vend $x$ objets.", null, pas("Combien d'objets donnent le plus grand bénéfice ?", [["$B(x) = -2x^2 + 80x - 300$", [["$B'(x) = -4x + 80$", true], ["$B'(x) = -4x + 80 - 300$", false, "Le nombre seul disparaît."]], "Dérive."], ["$-4x + 80 = 0$", [["$x = 20$", true], ["$x = -20$", false, r`$4x = 80$, donc $x = 80 \div 4$.`]], "Où la dérivée est-elle nulle ?"], ["$B'(x)$ avant et après 20", [["Positif avant, négatif après", true], ["Négatif avant, positif après", false, "Teste avec $x = 0$ : $B'(0) = 80$, positif."]], "Quel signe ?"]], "Maximum pour 20 objets", r`$B(20) = -800 + 1\,600 - 300 = 500$ €.`)) },
  ]),
];
export const defi = [E("**Défi.** Les variations servent aussi à prouver une inégalité : $f(x) = x^3 - 3x + 2$ pour $x \\geqslant 0$.", null, nombre("Quel est le minimum de $f$ sur cet intervalle ?", 0, "$f'(x) = 3(x - 1)(x + 1)$ : pour $x \\geqslant 0$, $f$ descend jusqu'à 1 puis monte. $f(1) = 0$, donc $f$ n'est jamais négative : $x^3 + 2 \\geqslant 3x$.", { i: "Cherche où $f'$ s'annule, puis calcule $f$ en ce point." }))];
export const fiche = {
  idee: "Le signe de la dérivée dit si la fonction monte ou descend. Là où la dérivée s'annule en changeant de signe, il y a un sommet ou un creux.",
  cours: [["Signe et variations", "$f' > 0$ : $f$ croissante. $f' < 0$ : $f$ décroissante. $f' = 0$ sur tout un intervalle : $f$ constante."], ["Extremum", "$f'$ passe de $+$ à $-$ : maximum. $f'$ passe de $-$ à $+$ : minimum. Si $f'$ s'annule sans changer de signe, ce n'est pas un extremum."]],
  methodes: [["Étudier les variations d'une fonction", ["Calcule $f'(x)$.", "Cherche où $f'(x) = 0$.", "Fais le tableau de signes de $f'$.", "Traduis : $+$ monte, $-$ descend.", "Calcule $f$ aux tournants."], "$f(x) = x^3 - 3x^2 + 1$ : $f'(x) = 3x(x - 2)$. Monte jusqu'à 0, descend jusqu'à 2, remonte. $f(0) = 1$, $f(2) = -3$."],
    ["Résoudre un problème d'optimisation", ["Choisis l'inconnue $x$ et dis entre quelles valeurs elle varie.", "Écris la quantité à optimiser en fonction de $x$.", "Étudie ses variations.", "Réponds avec une phrase et l'unité."], "$B(x) = -2x^2 + 80x - 300$ : $B'$ s'annule en 20, maximum pour 20 objets."]],
  pieges: [["Utiliser le signe de $f$ pour les variations.", "C'est le signe de $f'$ qui compte."], ["Calculer les hauteurs avec $f'$.", "Aux tournants, on calcule $f(x)$."], ["Conclure « extremum » dès que $f'(a) = 0$.", "Il faut aussi un changement de signe, comme le montre $x^3$ en 0."]],
  test: [["$f'(x) = 2x - 6$. Où $f$ a-t-elle un extremum, et lequel ?", "En $x = 3$ : négatif avant, positif après, donc un minimum."], ["$f(x) = -x^2 + 4x$ : variations ?", "$f'(x) = -2x + 4$ : croissante jusqu'à 2, décroissante après."], ["$f'(x) = x^2 + 1$ : que fait $f$ ?", "$f'$ est toujours positive : $f$ monte partout."]],
};
export const cartes = [
  formule("Lien entre le signe de $f'$ et les variations de $f$", "$f' > 0$ : $f$ croissante\n$f' < 0$ : $f$ décroissante"),
  formule("Quand y a-t-il un extremum en $a$ ?", "Quand $f'$ s'annule en $a$ en changeant de signe"),
  formule("$f'$ passe de $+$ à $-$ : maximum ou minimum ?", "Maximum : ça monte, puis ça descend"),
  methode("Étudier les variations d'une fonction", ["Je calcule $f'(x)$", "Je cherche où $f'(x) = 0$", "Je fais le tableau de signes de $f'$", "$+$ monte, $-$ descend", "Je calcule $f$ aux tournants"]),
  methode("Résoudre un problème d'optimisation", ["Je choisis $x$ et son intervalle", "J'écris la quantité en fonction de $x$", "J'étudie ses variations", "Je réponds avec une phrase et l'unité"]),
];
export const retenir = ["$f' > 0$ : $f$ monte. $f' < 0$ : $f$ descend.", "Extremum : $f'$ s'annule **en changeant de signe**.", "Aux tournants, on calcule la hauteur avec $f$, pas avec $f'$."];
export const labo = montagne;
