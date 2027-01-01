import { r, E, choix, nombre, but, tri, paires, ordre, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { O, DOUX, TRAIT, ENCRE } from "./outils.js";


const zoom = ["libre", { w: 360, h: 150, init: { n: 0 }, curseurs: { n: { nom: "Exposant", min: -9, max: 11 } }, dessine: (sc, s, x) => { const T = { "-9": "une molécule", "-6": "une bactérie", "-5": "une cellule", "-4": "l'épaisseur d'un cheveu", "-3": "une puce", "-2": "un ongle", "-1": "une main", 0: "un enfant", 1: "une maison", 2: "un terrain de foot", 3: "un village", 4: "l'Everest", 5: "un département", 6: "la France", 7: "la Terre", 9: "bien plus loin que la Lune", 11: "la Terre au Soleil" }; const t = T[s.n] || "entre les deux"; sc.seg(20, 110, 340, 110, TRAIT, { "stroke-width": 2 }); for (let i = -9; i <= 11; i++) { const X = 20 + 16 * (i + 9); sc.seg(X, 105, X, 115, i === s.n ? O : TRAIT); if (i % 3 === 0) sc.txt(X, 132, fr(i), DOUX, { "font-size": 11 }); } sc.rond(20 + 16 * (s.n + 9), 110, 7, O); sc.txt(180, 50, t, ENCRE, { "font-weight": 700, "font-size": 19 }); const d = s.n >= 0 ? fr(10 ** s.n) : "0," + "0".repeat(-s.n - 1) + "1"; x.lire(`$10^{${s.n}}$ m = ${d} m`); } }];
const vir = ["virgule", { chiffres: "384000", pos: 6 }];

export const intro = {
  pourquoi: "La Terre est à 150 000 000 000 mètres du Soleil. Une bactérie mesure 0,000 001 mètre. Avec tous ces zéros, on se trompe à chaque fois ! Les scientifiques ont une écriture courte et sûre pour les très grands et les très petits nombres.",
  savoir: ["écrire et utiliser les puissances de 10 ;", "passer à la notation scientifique ;", "comparer des ordres de grandeur."],
  avant: ["$a^n \\times a^p = a^{n+p}$", r`$a^{-n} = \dfrac{1}{a^n}$`],
};
export const etapes = [
  ...partie("1. Les puissances de 10", [
    { titre: "Du minuscule à l'immense", ...E("Chaque cran multiplie la taille par 10. Promène-toi.", zoom, but("Trouve la taille d'une **bactérie**.", (s) => s.n === -6, { n: -6 }, "$10^{-6}$ m : un millionième de mètre.", "Va du côté des exposants négatifs.")) },
    cours("Compter les zéros", "$10^5 = 100\\,000$ : un 1 suivi de **5 zéros**.\n\n$10^{-3} = 0,001$ : le 1 est à la **3e** place après la virgule.\n\nLes règles : $10^n \\times 10^p = 10^{n+p}$, " + r`$\dfrac{10^n}{10^p} = 10^{n-p}$, $(10^n)^p = 10^{np}$.`),
    { titre: "À toi", ...E("", null, paires("Associe.", [["$10^4$", "10 000"], ["$10^{-2}$", "0,01"], ["$10^3 \\times 10^{-4}$", "$10^{-1}$"], [r`$\dfrac{10^7}{10^2}$`, "$10^5$"]], "On ajoute les exposants pour multiplier, on les soustrait pour diviser.")) },
    { titre: "Les préfixes", ...E("", null, paires("Associe.", [["kilo", "$10^3$"], ["méga", "$10^6$"], ["giga", "$10^9$"], ["milli", "$10^{-3}$"], ["micro", "$10^{-6}$"]], "1 giga-octet, c'est un milliard d'octets.")) },
  ]),
  ...partie("2. La notation scientifique", [
    { titre: "Déplacer la virgule", ...E("La Lune est à 384 000 km. Le nombre ne change pas, mais on déplace la virgule, et la puissance de 10 compense.", vir, but("Laisse **un seul** chiffre avant la virgule.", (s) => s.pos === 1, { pos: 1 }, "$384\\,000 = 3,84 \\times 10^5$. C'est la **notation scientifique**.")) },
    cours("La définition", "$$a \\times 10^n$$\n\navec **un seul chiffre, différent de 0**, avant la virgule : $1 \\leq a < 10$.\n\nGrand nombre : exposant positif. Petit nombre : exposant négatif.\n\n$0,00052 = 5,2 \\times 10^{-4}$ : la virgule avance de 4 rangs."),
    { titre: "Bonne écriture ?", ...E("", null, tri("Est-ce une notation scientifique ?", ["Oui", "Non"], [["$4,7 \\times 10^6$", 0], ["$47 \\times 10^5$", 1], ["$0,47 \\times 10^7$", 1], ["$9 \\times 10^{-3}$", 0], ["$12,5 \\times 10^2$", 1]], "47 a deux chiffres avant la virgule. 0,47 commence par un zéro.")) },
    { titre: "À toi", ...E("0,0036", null, choix("Quelle est sa notation scientifique ?", ["$3,6 \\times 10^{-3}$", "$36 \\times 10^{-4}$", "$3,6 \\times 10^3$", "$3,6 \\times 10^{-2}$"], 0, "La virgule passe de 0,0036 à 3,6 : 3 rangs. Petit nombre : exposant négatif.")) },
  ]),
  ...partie("3. Calculer et comparer", [
    exemple("Un produit", "$3 \\times 10^5 \\times 4 \\times 10^3$", [["$3 \\times 4 \\times 10^5 \\times 10^3$", "On regroupe les nombres, puis les puissances."], ["$12 \\times 10^8$", "$5 + 3 = 8$."], ["$1,2 \\times 10^9$", "12 a deux chiffres : on corrige pour avoir une notation scientifique."]]),
    { titre: "Le plus grand", ...E("On regarde **d'abord** les exposants.", null, ordre("Range du plus petit au plus grand.", ["$9 \\times 10^{-4}$", "$8,5 \\times 10^2$", "$1,2 \\times 10^3$", "$3 \\times 10^3$"], [], "Même si 9 est le plus grand chiffre, $10^{-4}$ est minuscule.")) },
    { titre: "La lumière", ...E("La lumière parcourt $3 \\times 10^8$ mètres par seconde.", null, choix("Quelle distance en 500 secondes ?", ["$1,5 \\times 10^{11}$ m", "$1,5 \\times 10^{10}$ m", "$15 \\times 10^8$ m"], 0, "$3 \\times 10^8 \\times 5 \\times 10^2 = 15 \\times 10^{10} = 1,5 \\times 10^{11}$ m : c'est la distance de la Terre au Soleil !")) },
  ]),
];
export const defi = [E("**Défi.** Une feuille de papier a une épaisseur de $10^{-4}$ m.", null, choix("Quelle est la hauteur d'une pile d'un million de feuilles ?", ["100 m", "10 m", "1 km"], 0, "$10^6 \\times 10^{-4} = 10^2 = 100$ m."))];
export const fiche = {
  idee: "Notation scientifique : un seul chiffre non nul avant la virgule, fois une puissance de 10.",
  cours: [["Puissances de 10", "$10^5 = 100\\,000$ et $10^{-3} = 0,001$"], ["Notation scientifique", "$a \\times 10^n$ avec $1 \\leq a < 10$"], ["Préfixes", "giga $10^9$, méga $10^6$, kilo $10^3$, milli $10^{-3}$, micro $10^{-6}$, nano $10^{-9}$"]],
  methodes: [["Passer en notation scientifique", ["Place la virgule après le premier chiffre non nul.", "Compte les rangs.", "Grand nombre : exposant positif. Petit : négatif."], "$0,0036 = 3,6 \\times 10^{-3}$"]],
  pieges: [["$47 \\times 10^5$ est une notation scientifique.", "Non : $4,7 \\times 10^6$."], ["Se tromper de signe dans l'exposant.", "Demande-toi : le nombre est-il grand ou petit ?"]],
  test: [["$52\\,000$ en notation scientifique ?", "$5,2 \\times 10^4$"], ["$10^{-2} \\times 10^6$ ?", "$10^4$"], ["$2 \\times 10^{-3}$ en décimal ?", "0,002"]],
};
export const cartes = [
  formule("Qu'est-ce que la notation scientifique ?", "$a \\times 10^n$ avec un seul chiffre non nul avant la virgule dans $a$"),
  formule("$10^5$ et $10^{-3}$ en décimal", "100 000 et 0,001"),
  methode("Écrire 0,0036 en notation scientifique", ["Virgule après le premier chiffre non nul : 3,6", "3 rangs, petit nombre : $10^{-3}$", "$3,6 \\times 10^{-3}$"]),
  formule("giga, méga, kilo, milli, micro, nano", "$10^9$, $10^6$, $10^3$, $10^{-3}$, $10^{-6}$, $10^{-9}$"),
  formule("Comparer deux notations scientifiques", "D'abord les exposants, puis les nombres devant"),
];
export const retenir = ["Un seul chiffre non nul avant la virgule.", "Grand : exposant positif. Petit : exposant négatif.", "Pour comparer, on regarde d'abord les exposants."];
export const labo = zoom;
