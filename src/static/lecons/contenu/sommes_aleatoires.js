import { r, E, choix, nombre, but, tri, pas, partie, exemple, cours, formule } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, DOUX, NOIR } from "./outils.js";
const des = ["libre", { w: 330, h: 262, init: { s: 2 }, curseurs: { s: { nom: "Somme", min: 2, max: 12 } }, dessine: (sc, s, x) => {
  let n = 0; for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6; j++) { if (!i && !j) continue; const on = i && j && i + j === s.s; n += on ? 1 : 0; sc.rect(30 + 38 * j, 4 + 36 * i, 35, 33, on ? O : i && j ? "#171a2a" : "none", { rx: 5 }); sc.txt(47 + 38 * j, 25 + 36 * i, i && j ? i + j : i || j, on ? NOIR : i && j ? DOUX : i ? B : G, { "font-weight": 700 }); }
  x.lire(r`$P(X + Y = ${s.s}) = \dfrac{${n}}{36}$`);
} }];
const moy = ["libre", { w: 350, h: 190, init: { n: 1 }, curseurs: { n: { nom: "Nombre de dés", min: 1, max: 12 } }, dessine: (sc, s, x) => {
  let P = [1]; for (let k = 0; k < s.n; k++) { const Q = Array(P.length + 5).fill(0); P.forEach((p, i) => { for (let j = 0; j < 6; j++) Q[i + j] += p / 6; }); P = Q; }
  const X = (v) => 20 + 310 * (v - 1) / 5, M = Math.max(...P), e = 310 / (5 * s.n); sc.seg(15, 160, 340, 160, DOUX); for (let v = 1; v <= 6; v++) sc.txt(X(v), 178, v, DOUX);
  P.forEach((p, i) => { const h = 130 * p / M; if (h > .3) sc.rect(X(1 + i / s.n) - Math.max(1.5, e * .4), 160 - h, Math.max(3, e * .8), h, V); }); sc.seg(X(3.5), 20, X(3.5), 160, O, { "stroke-dasharray": "5 4", "stroke-width": 2 }); x.lire(r`Moyenne de $${s.n}$ dé${s.n > 1 ? "s" : ""} : $E = 3,5$ et $\sigma \approx ${fr(Math.sqrt(35 / 12 / s.n))}$`);
} }];

export const intro = {
  pourquoi: "On lance deux dés et on ajoute les résultats. On interroge cent personnes et on fait la moyenne. Dès qu'on combine plusieurs hasards, on peut prévoir le résultat moyen et l'étalement avec des règles très simples.",
  savoir: ["calculer l'espérance d'une somme ;", "calculer une variance, sans se faire piéger ;", "comprendre pourquoi une moyenne varie peu."],
  avant: ["Une **variable aléatoire** est un nombre qui dépend du hasard. Son espérance $E(X)$ est sa valeur moyenne.", r`La variance $V(X)$ mesure l'étalement, et $\sigma = \sqrt{V(X)}$.`],
};
export const etapes = [
  ...partie("1. Ajouter deux hasards", [
    { titre: "Deux dés", ...E("En bleu le premier dé, $X$. En vert le second, $Y$. Chaque case contient la somme $X + Y$. Déplace le curseur pour éclairer une somme.", des, but("Trouve la somme la plus probable.", (s) => s.s === 7, { s: 7 }, r`Six cases sur 36, soit $\dfrac{1}{6}$. $X + Y$ est une nouvelle variable aléatoire, avec ses propres probabilités.`)) },
    cours("L'espérance d'une somme", "Pour connaître la moyenne d'une somme, pas besoin du tableau :\n\n$$E(X + Y) = E(X) + E(Y)$$\n\nC'est **toujours** vrai. Si tu gagnes en moyenne 10 € à un jeu et 5 € à un autre, tu gagnes en moyenne 15 € en tout."),
    { titre: "À toi", ...E("Un dé donne en moyenne $3,5$.", null, nombre("Que donne en moyenne la somme de 10 dés ?", 35, r`$10 \times 3,5 = 35$.`)) },
    { titre: "Multiplier et ajouter", ...E("Si on double tous les gains, la moyenne double. Si on ajoute 5 € à tous les gains, la moyenne augmente de 5 € :\n\n$$E(aX + b) = a\\,E(X) + b$$", null, nombre("$E(X) = 4$. Que vaut $E(3X - 2)$ ?", 10, r`$3 \times 4 - 2 = 10$.`)) },
  ]),
  ...partie("2. L'étalement", [
    cours("La variance ne fait pas pareil", "**Ajouter un nombre** : si toutes les notes montent de 2, elles sont décalées, mais pas plus étalées. La variance ne change pas.\n\n**Multiplier par $a$** : les écarts sont multipliés par $a$. Or la variance est faite de **carrés** d'écarts : elle est multipliée par $a^2$.\n\n$$V(aX + b) = a^2\\,V(X)$$"),
    { titre: "À toi", ...E("", null, pas("$V(X) = 5$. Calcule $V(3X - 2)$.", [["Le $-2$", [["Ne change rien", true], ["Enlève 2 à la variance", false, "On décale tout, les écarts restent les mêmes."]], "Quel effet ?"], ["Le $3$", [[r`Multiplie la variance par 9`, true], ["Multiplie la variance par 3", false, "La variance utilise des **carrés** : $3^2$."]], "Quel effet ?"]], r`$V(3X - 2) = 9 \times 5 = 45$`, "")) },
    cours("La variance d'une somme", "$$V(X + Y) = V(X) + V(Y)$$\n\nMais **seulement** si $X$ et $Y$ sont **indépendantes** : connaître l'une ne dit rien sur l'autre, comme deux dés.\n\nContre-exemple : $X$ et $X$. Si le premier est grand, le second l'est aussi, forcément. Et on a $V(X + X) = V(2X) = 4V(X)$, pas $2V(X)$."),
    { titre: "Le piège de la différence", ...E("$X$ et $Y$ sont indépendantes, $V(X) = 3$ et $V(Y) = 4$.", null, choix("Que vaut $V(X - Y)$ ?", ["$7$", "$-1$", "$1$"], 0, r`$-Y = (-1) \times Y$, et $(-1)^2 = 1$ : $V(-Y) = V(Y)$. Les étalements s'ajoutent, même pour une différence.`, { 1: "Une variance n'est jamais négative." })) },
    { titre: "Trier", ...E("", null, tri("Toujours vrai, ou seulement si $X$ et $Y$ sont indépendantes ?", ["Toujours", "Si indépendantes"], [["$E(X + Y) = E(X) + E(Y)$", 0], ["$V(X + Y) = V(X) + V(Y)$", 1], ["$E(5X) = 5E(X)$", 0], ["$V(2X) = 4V(X)$", 0]], "Seule la variance d'une **somme** demande l'indépendance.")) },
  ]),
  ...partie("3. Retour sur la loi binomiale", [
    { titre: "D'où vient $np$ ?", ...E("À chaque essai, on compte 1 pour un succès, 0 pour un échec. Le nombre total de succès est la somme de ces $n$ petites variables.", null, pas(r`$X = X_1 + X_2 + \dots + X_n$, et chaque $X_i$ vaut 1 avec la probabilité $p$.`, [["$E(X_i)$", [["$p$", true], [r`$\dfrac{1}{2}$`, false, r`$1 \times p + 0 \times (1 - p)$.`]], "L'espérance d'un seul essai ?"], ["On ajoute $n$ fois $p$", [["$E(X) = np$", true], ["$E(X) = p^n$", false, "On **ajoute**, on ne multiplie pas."]], "L'espérance du total ?"], ["$V(X_i) = p(1 - p)$, et les essais sont indépendants", [["$V(X) = np(1-p)$", true], ["$V(X) = n^2p(1-p)$", false, "Ce sont $n$ variables indépendantes : les variances s'ajoutent simplement."]], "La variance du total ?"]], "On retrouve les formules de la loi binomiale.", "")) },
  ]),
  ...partie("4. Faire une moyenne", [
    { titre: "Ajouter des dés", ...E(r`On lance $n$ dés et on calcule leur **moyenne**, notée $M_n$. Ajoute des dés.`, moy, choix("Que se passe-t-il ?", ["Le centre reste à 3,5 et la forme se resserre", "Le centre se déplace vers 6", "La forme s'étale"], 0, "Avec un seul dé, tout est possible. Avec 12 dés, obtenir une moyenne de 1 est presque impossible : il faudrait douze fois 1.")) },
    cours("Les formules", "Pour une moyenne de $n$ épreuves identiques et indépendantes :\n\n" + r`$$E(M_n) = E(X) \qquad V(M_n) = \dfrac{V(X)}{n}$$` + "\n\n" + r`Donc l'écart-type est divisé par $\sqrt n$ :` + "\n\n" + r`$$\sigma(M_n) = \dfrac{\sigma(X)}{\sqrt n}$$` + "\n\nC'est pour ça qu'on répète les mesures en sciences."),
    { titre: "À toi", ...E("L'écart-type d'une mesure est 10.", null, nombre(r`Combien de mesures faut-il pour que l'écart-type de leur moyenne soit 2 ?`, 25, r`$\dfrac{10}{\sqrt n} = 2$ donne $\sqrt n = 5$, donc $n = 25$.`, { i: r`Résous $\dfrac{10}{\sqrt n} = 2$.` })) },
  ]),
];
export const defi = [E("**Défi.** $X$ et $Y$ sont indépendantes, $V(X) = 3$ et $V(Y) = 4$.", null, nombre("Que vaut $V(2X - Y)$ ?", 16, r`$2^2 \times 3 + (-1)^2 \times 4 = 12 + 4 = 16$.`, { i: "Chaque nombre devant une variable est mis au carré." }))];
export const fiche = {
  idee: "Les espérances s'ajoutent toujours. Les variances s'ajoutent seulement si les variables sont indépendantes.",
  cours: [["Espérance", "$E(X + Y) = E(X) + E(Y)$ et $E(aX + b) = aE(X) + b$, toujours."], ["Variance", "$V(aX + b) = a^2V(X)$.\n\nSi $X$ et $Y$ sont **indépendantes** : $V(X + Y) = V(X) + V(Y)$."], ["Moyenne de $n$ épreuves", r`$E(M_n) = E(X)$, $V(M_n) = \dfrac{V(X)}{n}$, $\sigma(M_n) = \dfrac{\sigma(X)}{\sqrt n}$`], ["Loi binomiale", "Une somme de $n$ variables qui valent 1 ou 0 : $E = np$, $V = np(1-p)$."]],
  methodes: [["Calculer l'espérance et la variance d'une combinaison", ["Espérance : garde les nombres devant.", "Vérifie et écris que les variables sont indépendantes.", "Variance : mets les nombres devant au **carré**, et ajoute.", "Les nombres seuls ne comptent pas dans la variance."], r`$V(2X - Y) = 4V(X) + V(Y)$`]],
  pieges: [["$V(3X) = 3V(X)$", "$9V(X)$"], ["$V(X - Y) = V(X) - V(Y)$", "Les variances s'**ajoutent**."], ["Oublier l'indépendance.", "Écris le mot sur ta copie."]],
  test: [["$E(X) = 2$, $E(Y) = 5$ : $E(4X + Y)$ ?", "13"], ["$V(X) = 2$ : $V(5X + 1)$ ?", "50"], [r`$\sigma(X) = 6$, 9 mesures : $\sigma(M_9)$ ?`, "2"]],
};
export const cartes = [
  formule("$E(aX + b)$ et $E(X + Y)$", "$aE(X) + b$\n$E(X) + E(Y)$, toujours"),
  formule("$V(aX + b) =$ ?", "$a^2V(X)$"),
  formule("Quand a-t-on $V(X + Y) = V(X) + V(Y)$ ?", "Quand $X$ et $Y$ sont indépendantes"),
  formule("$X$ et $Y$ indépendantes : $V(X - Y) =$ ?", "$V(X) + V(Y)$"),
  formule("Moyenne $M_n$ de $n$ épreuves : espérance et variance", r`$E(X)$` + "\n" + r`$\dfrac{V(X)}{n}$`),
];
export const retenir = [r`$E(aX + b) = aE(X) + b$ et $E(X + Y) = E(X) + E(Y)$, toujours.`, r`$V(aX + b) = a^2V(X)$, et $V(X + Y) = V(X) + V(Y)$ si $X$ et $Y$ sont indépendantes.`, r`Moyenne de $n$ épreuves : $E(M_n) = E(X)$ et $V(M_n) = \dfrac{V(X)}{n}$`];
export const labo = moy;
