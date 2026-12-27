import { E, choix, nombre, but, tri, paires, ordre, r } from "../dsl.js";
export const etapes = [
  { titre: "Un nombre, plusieurs costumes", ...E("Colorie le carré : tu vois au même moment la fraction, le décimal et le pourcentage.", ["grille", { colonnes: true, init: { n: 10 } }]) },
  E("Un dixième, c'est une colonne. Un centième, c'est une case.", ["grille", { colonnes: true, lecture: (s) => `${Math.floor(s.n / 10)} dixième(s) et ${s.n % 10} centième(s)` }], but("Fais apparaître $\\dfrac{3}{10} + \\dfrac{7}{100}$.", (s) => s.n === 37, { n: 37 }, "3 colonnes et 7 cases : $0,37 = \\dfrac{37}{100}$.")),
  E("", null, ordre("Décompose 34,52.", ["34", "+", r`$\dfrac{5}{10}$`, "+", r`$\dfrac{2}{100}$`], [r`$\dfrac{52}{10}$`, r`$\dfrac{2}{10}$`], "Le 5 est le chiffre des dixièmes, le 2 celui des centièmes. En une seule fraction : $\\dfrac{3\\,452}{100}$.", { autres: [["34", "+", r`$\dfrac{2}{100}$`, "+", r`$\dfrac{5}{10}$`]] })),
  E("Passer d'une fraction à un décimal : on cherche un dénominateur 10, 100 ou 1 000, ou on pose la division.", ["barresFractions", { fractions: [[3, 5]], nmax: 10 }], but("Redécoupe $\\dfrac{3}{5}$ en **dixièmes**.", (s) => s.n === 10, { n: 10 }, "$\\dfrac{3}{5} = \\dfrac{6}{10} = 0,6 = 60\\%$.")),
  E("", null, paires("Associe les écritures d'un même nombre.", [[r`$\dfrac{3}{4}$`, "75 %"], [r`$\dfrac{1}{5}$`, "0,2"], [r`$\dfrac{3}{2}$`, "150 %"], [r`$\dfrac{1}{8}$`, "0,125"]], "Plus de 100 % quand le numérateur dépasse le dénominateur : $\\dfrac{3}{2} = 1,5$.")),
  E("", null, nombre("Écris 0,35 en fraction irréductible.", .35, "$0,35 = \\dfrac{35}{100} = \\dfrac{7}{20}$.", { affiche: "7/20", irr: true, i: "35 centièmes, puis simplifie par 5. Écris ta réponse sous la forme a/b." })),
  { titre: "La notation scientifique", ...E("Déplace la virgule : le nombre reste **le même**, c'est la puissance de 10 qui compense.", ["virgule", { chiffres: "52300", pos: 5 }], but("Place la virgule pour n'avoir qu'**un seul chiffre** devant.", (s) => s.pos === 1, { pos: 1 }, "$52\\,300 = 5,23 \\times 10^4$. La virgule a reculé de 4 rangs, l'exposant vaut 4.")) },
  E("Pour un petit nombre, la virgule avance et l'exposant devient négatif.", ["virgule", { chiffres: "00074", pos: 1 }], but("Écris 0,0074 en notation scientifique.", (s) => s.pos === 4, { pos: 4 }, "$0,0074 = 7,4 \\times 10^{-3}$. Trois rangs vers la droite, exposant $-3$.", "Il faut un seul chiffre, **non nul**, devant la virgule.")),
  E("$a \\times 10^n$ avec $1 \\leqslant a < 10$.", null, tri("Est-ce une notation scientifique ?", ["Oui", "Non"], [[r`$5,23 \times 10^3$`, 0], [r`$52,3 \times 10^2$`, 1], [r`$7,4 \times 10^{-3}$`, 0], [r`$0,74 \times 10^{-2}$`, 1], [r`$1 \times 10^6$`, 0]], "Tout se joue sur le premier facteur : un seul chiffre non nul avant la virgule.")),
];
export const defi = [
  E("**Défi de Première.**", null, choix("Quelle est la notation scientifique de $30\\,000 \\times 0,004$ ?", [r`$1,2 \times 10^2$`, r`$12 \times 10^1$`, r`$1,2 \times 10^1$`, r`$1,2 \times 10^{-2}$`], 0, "$3 \\times 10^4 \\times 4 \\times 10^{-3} = 12 \\times 10^1 = 1,2 \\times 10^2$.", { 1: "La valeur est bonne, mais 12 a deux chiffres avant la virgule." })),
  E("", null, nombre("Quel pourcentage correspond à $\\dfrac{7}{40}$ ?", 17.5, "$7 \\div 40 = 0,175 = 17,5\\%$.", { u: "%", i: "Le quarantième vaut 2,5 %." })),
];
export const retenir = [r`Fraction → décimal : $\dfrac{3}{4} = 3 \div 4 = 0,75 = 75\%$`, r`Notation scientifique : $a \times 10^n$ avec $1 \leqslant a < 10$`];
export const labo = ["virgule", { chiffres: "52300", pos: 5 }];
