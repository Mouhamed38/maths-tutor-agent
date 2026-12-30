import { r, E, choix, nombre, but, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, DOUX, NOIR, cases } from "./outils.js";


const gauss = (p = {}) => ["libre", { w: 340, h: 200, init: { n: 5, g: 0 }, curseurs: { n: { nom: "$n$", min: 2, max: 8 }, g: { nom: "Emboîter la copie", max: 100, fmt: () => "" } }, dessine: (sc, s, x) => {
  const c = 21, n = s.n, x0 = 20, bas = 192, dx = (1 - s.g / 100) * 125;
  for (let i = 0; i < n; i++) { for (let j = 0; j <= i; j++) sc.rect(x0 + c * i, bas - c * (j + 1), c - 2, c - 2, V, { rx: 3 }); for (let j = i + 1; j <= n; j++) sc.rect(x0 + c * i + dx, bas - c * (j + 1), c - 2, c - 2, O, { rx: 3 }); }
  const T = n * (n + 1) / 2; x.lire(s.g === 100 ? r`Rectangle : $${n} \times ${n + 1} = ${2 * T}$ carrés, donc un escalier en a $\dfrac{${n} \times ${n + 1}}{2} = ${T}$` : r`$1 + 2 + \dots + ${n}$ = nombre de carrés violets`);
}, ...p }];
const moities = ["libre", { w: 300, h: 215, init: { n: 1 }, curseurs: { n: { nom: "Termes $n$", min: 1, max: 10 } }, dessine: (sc, s, x) => {
  let u = 50, v = 5, w = 200, h = 200; sc.rect(u, v, w, h, "none", { stroke: DOUX });
  for (let k = 1; k <= s.n; k++) { const c = [V, B, G, O][k % 4]; if (k % 2) { w /= 2; sc.rect(u, v, w, h, c, { opacity: .85, stroke: NOIR }); if (w > 20) sc.txt(u + w / 2, v + h / 2 + 5, "1/" + 2 ** k, NOIR, { "font-weight": 700 }); u += w; } else { h /= 2; sc.rect(u, v, w, h, c, { opacity: .85, stroke: NOIR }); if (h > 20) sc.txt(u + w / 2, v + h / 2 + 5, "1/" + 2 ** k, NOIR, { "font-weight": 700 }); v += h; } }
  x.lire(r`Surface remplie : $1 - \dfrac{1}{2^{${s.n}}} \approx ${fr(1 - .5 ** s.n, 4)}$`);
} }];

export const intro = {
  pourquoi: "Combien auras-tu épargné au total en un an ? Combien de sièges dans un théâtre où chaque rang en compte un peu plus que le précédent ? Il faut **additionner** les termes d'une suite. Avec une bonne astuce, on évite de le faire un par un.",
  savoir: ["additionner tous les entiers de 1 à $n$ en un calcul ;", "additionner les termes d'une suite arithmétique ou géométrique ;", "compter correctement le nombre de termes."],
  avant: ["Suite arithmétique : on ajoute toujours le même nombre.", r`Suite géométrique : on multiplie toujours par le même nombre.`],
};
export const etapes = [
  ...partie("1. L'escalier", [
    { titre: "Additionner sans additionner", ...E("On veut calculer $1 + 2 + 3 + 4 + 5$. Chaque colonne violette contient 1, 2, 3, 4 puis 5 carrés. En orange, le même escalier, à l'envers. Fais glisser l'orange contre le violet.", gauss(), but("Emboîte complètement les deux escaliers.", (s) => s.g === 100, { g: 100 }, "Les deux escaliers forment un rectangle. Et compter les carrés d'un rectangle, c'est facile : une multiplication.")) },
    exemple("Compter les carrés", "Le rectangle a 5 colonnes, et chaque colonne a 6 carrés.", [[r`$5 \times 6 = 30$ carrés`, "C'est le rectangle entier."], ["Il contient 2 escaliers pareils", "Le violet et l'orange."], [r`Un escalier : $30 \div 2 = 15$`, "Donc $1 + 2 + 3 + 4 + 5 = 15$. Tu peux vérifier à la main."]], gauss({ init: { n: 5, g: 100 } })),
    { titre: "À toi", ...E("Avec 8 marches, le rectangle a 8 colonnes de 9 carrés.", gauss({ init: { n: 8, g: 100 }, curseurs: { g: { nom: "Emboîter la copie", max: 100, fmt: () => "" } } }), nombre("Combien vaut $1 + 2 + 3 + \\dots + 8$ ?", 36, r`$8 \times 9 = 72$, puis $72 \div 2 = 36$.`, { i: r`Le rectangle contient $8 \times 9$ carrés, et il faut en prendre la moitié.` })) },
    cours("La formule", r`Avec $n$ marches, le rectangle a $n$ colonnes de $n + 1$ carrés. L'escalier en est la moitié :` + "\n\n" + r`$$1 + 2 + 3 + \dots + n = \dfrac{n \times (n + 1)}{2}$$` + "\n\nLes points de suspension veulent dire : on continue de la même façon, sans rien oublier.", gauss({ init: { n: 4, g: 100 } })),
    E("On raconte que le mathématicien Gauss, enfant, a trouvé la réponse en quelques secondes.", null, nombre("Calcule $1 + 2 + 3 + \\dots + 100$.", 5050, r`$\dfrac{100 \times 101}{2} = \dfrac{10\,100}{2} = 5\,050$.`, { i: r`$n = 100$ : calcule $100 \times 101$, puis la moitié.` })),
  ]),
  ...partie("2. Les suites arithmétiques", [
    { titre: "La même astuce", ...E("$3 + 5 + 7 + 9 + 11 + 13$ : on ajoute 2 à chaque fois. Emboîte la copie retournée et regarde la hauteur de chaque colonne.", ["libre", { w: 340, h: 175, init: { g: 0 }, curseurs: { g: { nom: "Emboîter", max: 100, fmt: () => "" } }, dessine: (sc, s, x) => { const t = [3, 5, 7, 9, 11, 13], e = 9.5; t.forEach((v, i) => { const X = 40 + 44 * i, w = t[5 - i]; sc.rect(X, 168 - v * e, 40, v * e, V, { rx: 4 }); sc.txt(X + 20, 162, v, NOIR, { "font-weight": 700 }); const y = 168 - 16 * e; sc.rect(X, y, 40, w * e, O, { rx: 4, opacity: .15 + .75 * s.g / 100 }); if (s.g > 50) sc.txt(X + 20, y + 16, w, NOIR, { "font-weight": 700 }); }); x.lire(s.g > 95 ? "6 colonnes, toutes de hauteur $3 + 13 = 16$" : "$3 + 5 + 7 + 9 + 11 + 13$"); } }], nombre("Toutes les colonnes ont la même hauteur. Combien ?", 16, "$3 + 13 = 16$, $5 + 11 = 16$, $7 + 9 = 16$… C'est toujours le premier terme plus le dernier.", { i: "Regarde la première colonne : 3 et 13." })) },
    exemple("Finir le calcul", "6 colonnes de hauteur 16.", [[r`$6 \times 16 = 96$`, "Le rectangle entier : violet et orange."], [r`$96 \div 2 = 48$`, "On garde la moitié."], ["$3 + 5 + 7 + 9 + 11 + 13 = 48$", "On a multiplié le nombre de termes par (premier + dernier), puis divisé par 2."]]),
    cours("La règle avec des mots", r`Pour une suite arithmétique :` + "\n\n" + r`$$S = N \times \dfrac{\text{premier} + \text{dernier}}{2}$$` + "\n\nLa fraction est la moyenne des termes. On multiplie donc le nombre de termes par leur moyenne."),
    { titre: "À toi", ...E("$10 + 14 + 18 + 22 + 26$ : il y a 5 termes.", null, nombre("Calcule cette somme avec la règle.", 90, r`$5 \times \dfrac{10 + 26}{2} = 5 \times 18 = 90$.`, { i: r`La moyenne du premier et du dernier est $(10 + 26) \div 2$.` })) },
  ]),
  ...partie("3. Compter les termes", [
    { titre: "Le piège des extrémités", ...E("De $u_3$ à $u_5$, il y a $u_3$, $u_4$ et $u_5$ : 3 termes. Pourtant $5 - 3 = 2$. La soustraction compte les sauts, pas les termes : il faut ajouter 1.", cases([3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23]), nombre("Combien de termes de $u_3$ à $u_{10}$, les deux compris ?", 8, "$10 - 3 + 1 = 8$. Il y a 7 sauts, donc 8 termes.", { i: "Compte les cases sur la figure, de 3 à 10." })) },
    exemple("Quand on ne connaît pas les rangs", "$S = 3 + 7 + 11 + \\dots + 39$. On avance de 4 en 4.", [["De 3 à 39 : $39 - 3 = 36$", "C'est la distance à parcourir."], [r`$36 \div 4 = 9$ sauts`, "Chaque saut avance de 4."], ["$9 + 1 = 10$ termes", "Toujours un terme de plus que de sauts."], [r`$S = 10 \times \dfrac{3 + 39}{2} = 10 \times 21 = 210$`, "On applique la règle."]]),
    { titre: "À toi", ...E("Tu mets 100 € de côté en janvier, 110 € en février, 120 € en mars… et 210 € en décembre.", null, nombre("Combien as-tu économisé en tout sur l'année ?", 1860, r`12 mois, donc 12 termes : $12 \times \dfrac{100 + 210}{2} = 12 \times 155 = 1\,860$.`, { u: "€", i: "Combien y a-t-il de mois ? Quel est le premier terme, le dernier ?" })) },
  ]),
  ...partie("4. Les suites géométriques", [
    { titre: "Remplir un carré", ...E(r`$\dfrac{1}{2} + \dfrac{1}{4} + \dfrac{1}{8} + \dots$ : chaque morceau remplit la moitié de ce qui reste. Ajoute des morceaux.`, moities, but("Combien de morceaux faut-il au minimum pour remplir plus de 99 % du carré ?", (s) => s.n === 7, { n: 7 }, r`7 morceaux remplissent environ 99,2 %. La somme s'approche de 1 sans jamais l'atteindre.`, (s) => s.n > 7 ? "Ça marche, mais un peu moins suffirait." : "On n'est pas encore à 0,99.")) },
    exemple("L'astuce du doublement", "$S = 1 + 2 + 4 + 8 + 16$. On double chaque terme, puis on compare.", [["$S = 1 + 2 + 4 + 8 + 16$", "La somme cherchée."], ["$2S = 2 + 4 + 8 + 16 + 32$", "On a tout multiplié par 2. Presque tous les nombres sont les mêmes."], ["$2S - S = 32 - 1$", "2, 4, 8 et 16 sont dans les deux lignes : ils disparaissent."], ["$S = 31$", "Il ne reste que le dernier, 32, moins le premier, 1."]]),
    { titre: "À toi", ...E("Même astuce, avec des puissances de 2 jusqu'à $2^{10}$.", null, pas("Calcule $S = 1 + 2 + 4 + \\dots + 2^{10}$.", [["$S = 1 + 2 + 4 + \\dots + 2^{10}$", [["$2S = 2 + 4 + 8 + \\dots + 2^{11}$", true], ["$2S = 2 + 4 + 8 + \\dots + 2^{20}$", false, r`$2 \times 2^{10}$, c'est un facteur 2 de plus : $2^{11}$.`]], "Multiplie tout par 2."], ["$2S - S$", [["$S = 2^{11} - 1$", true], ["$S = 2^{11}$", false, "Il reste aussi le 1 du début, qu'on enlève."]], "Que reste-t-il après la soustraction ?"]], r`$S = 2\,048 - 1 = 2\,047$`, "")) },
    cours("La formule", r`On fait la même chose avec n'importe quelle raison $q$ différente de 1 :` + "\n\n" + r`$$1 + q + q^2 + \dots + q^n = \dfrac{1 - q^{n+1}}{1 - q}$$` + "\n\nL'exposant $n + 1$ est le **nombre de termes** : de $1$ (qui est $q^0$) à $q^n$, il y en a $n + 1$.\n\nSi la suite ne commence pas par 1, on multiplie par le premier terme."),
    { titre: "À toi", ...E("", null, nombre("Calcule $1 + 3 + 9 + 27 + 81$ avec la formule.", 121, r`5 termes et $q = 3$ : $\dfrac{1 - 3^5}{1 - 3} = \dfrac{1 - 243}{-2} = \dfrac{-242}{-2} = 121$.`, { i: "$q = 3$, il y a 5 termes et $3^5 = 243$." })) },
  ]),
];
export const defi = [E("**Défi.** La légende de l'échiquier : 1 grain de blé sur la première case, puis le double sur chaque case, jusqu'à la 64ᵉ.", null, choix("Combien de grains en tout ?", [r`$2^{64} - 1$`, r`$2^{63}$`, r`$64 \times 2$`, r`$2^{64}$`], 0, r`64 termes et $q = 2$ : $\dfrac{1 - 2^{64}}{1 - 2} = 2^{64} - 1$, plus de 18 milliards de milliards de grains.`, { 1: "Ça, c'est seulement la dernière case.", 3: "Presque : il manque le $-1$." }))];
export const fiche = {
  idee: "Pour additionner les termes d'une suite arithmétique, on emboîte deux copies et on prend la moitié d'un rectangle. Pour une suite géométrique, on multiplie la somme par $q$ et presque tout s'annule.",
  cours: [["Entiers de 1 à $n$", r`$$1 + 2 + \dots + n = \dfrac{n(n+1)}{2}$$`], ["Suite arithmétique", r`$$S = N \times \dfrac{\text{premier} + \text{dernier}}{2}$$`], ["Suite géométrique, $q \\neq 1$", r`$$1 + q + \dots + q^n = \dfrac{1 - q^{n+1}}{1 - q}$$` + "\n\n" + r`En général : $S = \text{premier terme} \times \dfrac{1 - q^{\text{nombre de termes}}}{1 - q}$.`], ["Nombre de termes", "De $u_p$ à $u_n$ : $n - p + 1$ termes."]],
  methodes: [["Additionner les termes d'une suite arithmétique", ["Repère le premier et le dernier terme.", "Compte les termes : nombre de sauts plus 1.", "Multiplie par la moyenne du premier et du dernier."], r`$3 + 7 + \dots + 39$ : 9 sauts de 4, donc 10 termes, et $S = 10 \times 21 = 210$.`],
    ["Additionner les termes d'une suite géométrique", ["Repère le premier terme et la raison $q$.", "Compte les termes.", "Applique la formule."], r`$5 + 10 + 20 + 40$ : premier 5, $q = 2$, 4 termes. $S = 5 \times \dfrac{1 - 2^4}{1 - 2} = 5 \times 15 = 75$.`]],
  pieges: [["Compter 7 termes de $u_3$ à $u_{10}$.", "Il y en a 8 : on compte les deux extrémités, $10 - 3 + 1$."], ["Oublier de diviser par 2.", "Le rectangle contient deux escaliers."], ["Mettre l'exposant $n$ au lieu de $n + 1$.", "L'exposant est le nombre de termes, et $q^0 = 1$ compte pour un."]],
  test: [[r`$1 + 2 + \dots + 50$ ?`, r`$\dfrac{50 \times 51}{2} = 1\,275$`], ["Combien de termes de $u_0$ à $u_{12}$ ?", "13 termes."], ["$2 + 5 + 8 + \\dots + 32$ ?", r`$30 \div 3 = 10$ sauts, donc 11 termes : $11 \times \dfrac{2 + 32}{2} = 187$.`], ["$1 + 2 + 4 + \\dots + 2^6$ ?", "$2^7 - 1 = 127$"]],
};
export const cartes = [
  formule(r`$1 + 2 + 3 + \dots + n = $ ?`, r`$\dfrac{n(n+1)}{2}$`),
  formule("Somme des termes d'une suite arithmétique", r`nombre de termes $\times \dfrac{\text{premier} + \text{dernier}}{2}$`),
  formule(r`$1 + q + q^2 + \dots + q^n = $ ? (avec $q \neq 1$)`, r`$\dfrac{1 - q^{n+1}}{1 - q}$`),
  formule("Combien de termes de $u_p$ à $u_n$ inclus ?", "$n - p + 1$"),
  methode("Additionner les termes d'une suite arithmétique", ["Je repère le premier et le dernier terme", "Je compte les sauts, et j'ajoute 1 pour avoir les termes", "Je multiplie par la moyenne du premier et du dernier"]),
  methode("Additionner les termes d'une suite géométrique", ["Je repère le premier terme et la raison $q$", "Je compte les termes : ce sera l'exposant", r`premier $\times \dfrac{1 - q^{\text{nombre de termes}}}{1 - q}$`]),
];
export const retenir = [r`$1 + 2 + \dots + n = \dfrac{n(n+1)}{2}$`, r`Arithmétique : nombre de termes $\times \dfrac{\text{premier} + \text{dernier}}{2}$.`, r`Géométrique : $1 + q + \dots + q^n = \dfrac{1 - q^{n+1}}{1 - q}$ si $q \neq 1$.`];
export const labo = gauss();
