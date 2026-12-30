import { r, E, choix, nombre, but, tri, paires, ordre, partie, exemple, cours, formule, methode } from "../dsl.js";


export const intro = {
  pourquoi: r`$\dfrac{3}{4}$, $0,75$ et $75\,\%$ : c'est le même nombre, habillé de trois façons. Savoir passer de l'une à l'autre fait gagner un temps fou. Et pour les nombres énormes ou minuscules, il y a une écriture spéciale.`,
  savoir: ["passer d'une fraction à un nombre à virgule, et l'inverse ;", "écrire un nombre en notation scientifique."],
  avant: ["Dans 34,52, le 5 est le chiffre des dixièmes et le 2 celui des centièmes.", r`$10^4 = 10\,000$ et $10^{-3} = 0,001$.`],
};
export const etapes = [
  ...partie("1. Dixièmes et centièmes", [
    { titre: "Un carré de 100 cases", ...E("Le carré entier vaut 1. Une colonne, c'est un **dixième**. Une case, c'est un **centième**.", ["grille", { colonnes: true, lecture: (s) => `${Math.floor(s.n / 10)} dixième(s) et ${s.n % 10} centième(s)` }], but("Colorie 3 dixièmes et 7 centièmes.", (s) => s.n === 37, { n: 37 }, r`3 colonnes et 7 cases : $\dfrac{37}{100} = 0,37$.`)) },
    cours("De la virgule à la fraction", r`On regarde le rang du **dernier** chiffre.` + "\n\n" + r`$0,7$ : dixièmes, donc $\dfrac{7}{10}$.` + "\n\n" + r`$0,37$ : centièmes, donc $\dfrac{37}{100}$.` + "\n\n" + r`$0,125$ : millièmes, donc $\dfrac{125}{1\,000}$.` + "\n\nEnsuite, on simplifie si c'est possible."),
    { titre: "À toi", ...E("", null, nombre("Écris $0,35$ en fraction, la plus simple possible (sous la forme a/b).", .35, r`$0,35 = \dfrac{35}{100} = \dfrac{7}{20}$.`, { affiche: "7/20", irr: true, i: "35 centièmes, puis divise en haut et en bas par 5." })) },
    { titre: "Décomposer", ...E("", null, ordre("Décompose 34,52.", ["34", "+", r`$\dfrac{5}{10}$`, "+", r`$\dfrac{2}{100}$`], [r`$\dfrac{52}{10}$`, r`$\dfrac{2}{10}$`], "5 dixièmes et 2 centièmes.", { autres: [["34", "+", r`$\dfrac{2}{100}$`, "+", r`$\dfrac{5}{10}$`]] })) },
  ]),
  ...partie("2. De la fraction à la virgule", [
    { titre: "Chercher des dixièmes", ...E("Première méthode : redécouper en 10, 100 ou 1 000 parts.", ["barresFractions", { fractions: [[3, 5]], nmax: 10 }], but(r`Redécoupe $\dfrac{3}{5}$ en **dixièmes**.`, (s) => s.n === 10, { n: 10 }, r`$\dfrac{3}{5} = \dfrac{6}{10} = 0,6$.`)) },
    exemple("Poser la division", r`Seconde méthode, qui marche toujours : une fraction est une **division**. Écrivons $\dfrac{7}{8}$ avec une virgule.`, [[r`$\dfrac{7}{8} = 7 \div 8$`, "Le haut divisé par le bas."], ["$= 0,875$", "À la main ou à la calculatrice."], [r`$= 87,5\,\%$`, "Fois 100 pour avoir le pourcentage."]]),
    { titre: "À connaître", ...E("", null, paires("Associe les écritures d'un même nombre.", [[r`$\dfrac{3}{4}$`, "75 %"], [r`$\dfrac{1}{5}$`, "0,2"], [r`$\dfrac{3}{2}$`, "150 %"], [r`$\dfrac{1}{8}$`, "0,125"]], r`Quand le haut dépasse le bas, on dépasse 100 % : $\dfrac{3}{2} = 1,5$.`)) },
  ]),
  ...partie("3. La notation scientifique", [
    { titre: "Déplacer la virgule", ...E(r`52 300 s'écrit aussi $523 \times 10^2$. Déplace la virgule : le nombre reste **le même**, c'est la puissance de 10 qui compense.`, ["virgule", { chiffres: "52300", pos: 5 }], but("Place la virgule pour n'avoir qu'**un seul chiffre** devant.", (s) => s.pos === 1, { pos: 1 }, r`$52\,300 = 5,23 \times 10^4$. La virgule a reculé de 4 rangs, l'exposant vaut 4.`)) },
    cours("La définition", r`Un nombre est en **notation scientifique** quand il s'écrit` + "\n\n" + r`$$a \times 10^n$$` + "\n\navec **un seul chiffre, différent de 0**, devant la virgule de $a$. C'est pratique pour les très grands et les très petits nombres."),
    { titre: "Un petit nombre", ...E("Pour un nombre plus petit que 1, la virgule part vers la droite et l'exposant est négatif.", ["virgule", { chiffres: "00074", pos: 1 }], but("Écris 0,0074 en notation scientifique.", (s) => s.pos === 4, { pos: 4 }, r`$0,0074 = 7,4 \times 10^{-3}$. Trois rangs vers la droite, exposant $-3$.`, "Il faut un seul chiffre, **différent de 0**, devant la virgule.")) },
    { titre: "La reconnaître", ...E("", null, tri("Est-ce une notation scientifique ?", ["Oui", "Non"], [[r`$5,23 \times 10^3$`, 0], [r`$52,3 \times 10^2$`, 1], [r`$7,4 \times 10^{-3}$`, 0], [r`$0,74 \times 10^{-2}$`, 1], [r`$1 \times 10^6$`, 0]], "Regarde seulement le premier nombre : un chiffre non nul devant la virgule.")) },
    { titre: "À toi", ...E("La Terre est à environ 150 000 000 km du Soleil.", null, choix("En notation scientifique ?", [r`$1,5 \times 10^8$`, r`$15 \times 10^7$`, r`$1,5 \times 10^7$`, r`$1,5 \times 10^{-8}$`], 0, "On place la virgule après le 1 : elle a reculé de 8 rangs.", { 1: "15 a deux chiffres devant la virgule.", 2: "Compte les rangs après le 1 : 5, puis sept zéros." })) },
  ]),
];
export const defi = [
  E("**Défi.**", null, choix(r`Quelle est la notation scientifique de $30\,000 \times 0,004$ ?`, [r`$1,2 \times 10^2$`, r`$12 \times 10^1$`, r`$1,2 \times 10^1$`, r`$1,2 \times 10^{-2}$`], 0, r`$3 \times 10^4 \times 4 \times 10^{-3} = 12 \times 10^1 = 1,2 \times 10^2$.`, { 1: "La valeur est bonne, mais 12 a deux chiffres devant la virgule." })),
  E("**Défi.**", null, nombre(r`Quel pourcentage correspond à $\dfrac{7}{40}$ ?`, 17.5, r`$7 \div 40 = 0,175 = 17,5\,\%$.`, { u: "%", i: "7 divisé par 40, puis fois 100." })),
];
export const fiche = {
  idee: "Un même nombre peut s'écrire en fraction, avec une virgule ou en pourcentage.",
  cours: [["Virgule vers fraction", r`Le rang du dernier chiffre donne le bas : $0,37 = \dfrac{37}{100}$.`], ["Fraction vers virgule", r`On divise : $\dfrac{7}{8} = 7 \div 8 = 0,875$.`], ["À connaître", r`$\dfrac{1}{2} = 0,5$, $\dfrac{1}{4} = 0,25$, $\dfrac{3}{4} = 0,75$, $\dfrac{1}{5} = 0,2$, $\dfrac{1}{8} = 0,125$`], ["Notation scientifique", r`$a \times 10^n$ avec $1 \leqslant a < 10$`]],
  methodes: [["Écrire en notation scientifique", ["Place la virgule après le premier chiffre non nul.", "Compte de combien de rangs elle a bougé.", "Grand nombre : exposant positif. Nombre plus petit que 1 : exposant négatif."], r`$52\,300 = 5,23 \times 10^4$ et $0,0074 = 7,4 \times 10^{-3}$`]],
  pieges: [[r`$\dfrac{1}{4} = 1,4$`, r`On divise : $1 \div 4 = 0,25$.`], [r`$52,3 \times 10^3$ est une notation scientifique.`, "Un seul chiffre devant la virgule : $5,23 \\times 10^4$."]],
  test: [[r`$0,6$ en fraction simplifiée ?`, r`$\dfrac{6}{10} = \dfrac{3}{5}$`], [r`$\dfrac{9}{4}$ avec une virgule ?`, "$2,25$"], ["$0,00031$ en notation scientifique ?", r`$3,1 \times 10^{-4}$`], [r`$6,02 \times 10^3$ en écriture normale ?`, r`$6\,020$`]],
};
export const cartes = [
  formule(r`Écriture à virgule de $\dfrac{1}{2}$, $\dfrac{1}{4}$, $\dfrac{3}{4}$, $\dfrac{1}{5}$ et $\dfrac{1}{8}$`, "$0,5$ ; $0,25$ ; $0,75$ ; $0,2$ ; $0,125$"),
  formule("Comment passer d'une fraction à un nombre à virgule ?", "On divise le haut par le bas"),
  formule("Qu'est-ce que la notation scientifique ?", r`$a \times 10^n$ avec un seul chiffre non nul devant la virgule de $a$`),
  methode("Écrire un nombre en notation scientifique", ["Je place la virgule après le premier chiffre non nul", "Je compte les rangs", "Grand nombre : exposant positif. Petit : négatif"]),
  formule("$0,37$ en fraction", r`$\dfrac{37}{100}$ : le dernier chiffre est au rang des centièmes`),
];
export const retenir = [r`$\dfrac{3}{4} = 3 \div 4 = 0,75 = 75\,\%$`, r`Notation scientifique : $a \times 10^n$, avec un seul chiffre non nul devant la virgule.`];
export const labo = ["virgule", { chiffres: "52300", pos: 5 }];
