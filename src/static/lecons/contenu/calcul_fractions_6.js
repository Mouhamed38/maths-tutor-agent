import { r, E, choix, but, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { parts } from "./outils_college.js";


const som = (f, p) => ["barresFractions", { fractions: f, somme: true, ...p }];

export const intro = {
  pourquoi: "Tu bois un quart de litre le matin et deux quarts à midi. Combien en tout ? C'est comme compter des pommes : 1 quart et 2 quarts font 3 quarts. Le nom des parts ne change pas.",
  savoir: ["additionner et soustraire des fractions ;", "multiplier une fraction par un entier."],
  avant: [r`$\dfrac{1}{2} = \dfrac{2}{4}$ : on multiplie le haut et le bas par le même nombre.`, r`$\dfrac{5}{5} = 1$`],
};
export const etapes = [
  ...partie("1. Les mêmes parts", [
    { titre: "Compter des huitièmes", ...E(r`Colorie d'abord $\dfrac{3}{8}$, puis ajoute $\dfrac{2}{8}$.`, parts({ d: 8 }), but(r`Montre $\dfrac{3}{8} + \dfrac{2}{8}$.`, (s) => s.n === 5, { n: 5 }, r`3 huitièmes et 2 huitièmes font 5 huitièmes : $\dfrac{5}{8}$.`)) },
    { titre: "Le piège célèbre", ...E(r`Léo écrit $\dfrac{3}{8} + \dfrac{2}{8} = \dfrac{5}{16}$.`, null, choix("Quelle est son erreur ?", ["Il a additionné les dénominateurs", "Il a mal additionné 3 et 2", "Il n'y a pas d'erreur"], 0, "Le bas donne la **taille** des parts. En additionnant des huitièmes, on obtient des huitièmes. 3 pommes et 2 pommes font 5 pommes, pas 5 pommes-pommes !")) },
    cours("La règle", "Quand les dénominateurs sont **les mêmes** :\n\non additionne (ou on soustrait) les **numérateurs** ;\n\non **garde** le dénominateur.\n\n" + r`$$\dfrac{7}{9} - \dfrac{5}{9} = \dfrac{2}{9}$$`),
    { titre: "Ce qui manque à 1", ...E(r`1 pizza entière, c'est $\dfrac{8}{8}$.`, parts({ forme: "disque", d: 8, n: 3 }), choix(r`Combien vaut $1 - \dfrac{3}{8}$ ?`, [r`$\dfrac{5}{8}$`, r`$\dfrac{2}{8}$`, r`$\dfrac{3}{7}$`], 0, r`$\dfrac{8}{8} - \dfrac{3}{8} = \dfrac{5}{8}$.`)) },
  ]),
  ...partie("2. Des parts différentes", [
    { titre: "Il faut recouper", ...E(r`$\dfrac{1}{2} + \dfrac{1}{4}$ : une moitié et un quart n'ont pas la même taille. Recoupe pour avoir les mêmes parts partout.`, som([[1, 2], [1, 4]], { nmax: 8, init: { n: 2 } }), but("Trouve un bon nombre de parts.", (s) => s.n === 4, { n: 4 }, r`$\dfrac{1}{2} = \dfrac{2}{4}$, donc $\dfrac{2}{4} + \dfrac{1}{4} = \dfrac{3}{4}$.`, "Le plus petit nombre de parts qui marche pour les moitiés et les quarts.")) },
    exemple("Un calcul complet", r`$\dfrac{2}{3} + \dfrac{1}{12}$`, [["12 est dans la table de 3", "On peut transformer les tiers en douzièmes."], [r`$\dfrac{2}{3} = \dfrac{2 \times 4}{3 \times 4} = \dfrac{8}{12}$`, "On multiplie le haut et le bas par 4."], [r`$\dfrac{8}{12} + \dfrac{1}{12} = \dfrac{9}{12}$`, "Mêmes parts : on additionne les numérateurs."], [r`$\dfrac{9}{12} = \dfrac{3}{4}$`, "On simplifie si possible."]]),
    { titre: "À toi", ...E(r`Calcule $\dfrac{4}{5} - \dfrac{3}{10}$.`, null, pas("Avance étape par étape.", [[r`$\dfrac{4}{5}$ en dixièmes`, [[r`$\dfrac{8}{10}$`, true], [r`$\dfrac{4}{10}$`, false, "On multiplie aussi le haut par 2."], [r`$\dfrac{9}{10}$`, false, "On multiplie par 2, on n'ajoute pas 5."]], "Transforme."], [r`$\dfrac{8}{10} - \dfrac{3}{10}$`, [[r`$\dfrac{5}{10} = \dfrac{1}{2}$`, true], [r`$\dfrac{5}{0}$`, false, "On ne soustrait pas les dénominateurs."]], "Calcule."]], r`$\dfrac{4}{5} - \dfrac{3}{10} = \dfrac{1}{2}$`, "")) },
  ]),
  ...partie("3. Multiplier par un entier", [
    { titre: "Plusieurs fois la même part", ...E(r`$3 \times \dfrac{2}{5}$, c'est $\dfrac{2}{5} + \dfrac{2}{5} + \dfrac{2}{5}$.`, parts({ u: 2, d: 5 }), but(r`Colorie $3 \times \dfrac{2}{5}$.`, (s) => s.n === 6, { n: 6 }, r`6 cinquièmes : $\dfrac{3 \times 2}{5} = \dfrac{6}{5} = 1 + \dfrac{1}{5}$. On multiplie seulement le **haut**.`)) },
    { titre: "À toi", ...E("", null, paires("Calcule.", [[r`$4 \times \dfrac{1}{7}$`, r`$\dfrac{4}{7}$`], [r`$2 \times \dfrac{3}{7}$`, r`$\dfrac{6}{7}$`], [r`$7 \times \dfrac{1}{7}$`, "$1$"], [r`$5 \times \dfrac{2}{7}$`, r`$\dfrac{10}{7}$`]], r`7 septièmes, c'est $\dfrac{7}{7} = 1$.`)) },
  ]),
];
export const defi = [E("**Défi.** Un réservoir est plein. On utilise un tiers le matin et la moitié l'après-midi.", null, choix("Quelle fraction reste-t-il ?", [r`$\dfrac{1}{6}$`, r`$\dfrac{3}{5}$`, r`$\dfrac{5}{6}$`], 0, r`$\dfrac{1}{3} + \dfrac{1}{2} = \dfrac{2}{6} + \dfrac{3}{6} = \dfrac{5}{6}$ utilisés. Il reste $\dfrac{1}{6}$.`))];
export const fiche = {
  idee: "On ne peut additionner que des parts de même taille. Le dénominateur est le nom de la part.",
  cours: [["Même dénominateur", r`$\dfrac{a}{c} + \dfrac{b}{c} = \dfrac{a + b}{c}$`], ["Dénominateurs différents", "On transforme d'abord pour avoir le même."], ["Par un entier", r`$k \times \dfrac{a}{b} = \dfrac{k \times a}{b}$`]],
  methodes: [["Calculer $\\dfrac{2}{3} + \\dfrac{1}{12}$", ["Transforme les tiers en douzièmes.", "Additionne les numérateurs.", "Simplifie."], r`$\dfrac{8}{12} + \dfrac{1}{12} = \dfrac{9}{12} = \dfrac{3}{4}$`]],
  pieges: [["Additionner les dénominateurs.", "On les garde."], [r`$3 \times \dfrac{2}{5} = \dfrac{6}{15}$`, r`$\dfrac{6}{5}$ : on multiplie seulement le haut.`]],
  test: [[r`$\dfrac{2}{9} + \dfrac{5}{9}$ ?`, r`$\dfrac{7}{9}$`], [r`$1 - \dfrac{1}{4}$ ?`, r`$\dfrac{3}{4}$`], [r`$\dfrac{1}{2} + \dfrac{1}{6}$ ?`, r`$\dfrac{4}{6} = \dfrac{2}{3}$`]],
};
export const cartes = [
  formule("Additionner deux fractions de même dénominateur", "J'additionne les numérateurs, je garde le dénominateur"),
  formule("Multiplier une fraction par un entier", "Je multiplie seulement le numérateur"),
  methode(r`Calculer $\dfrac{2}{3} + \dfrac{1}{12}$`, [r`$\dfrac{2}{3} = \dfrac{8}{12}$`, r`$\dfrac{8}{12} + \dfrac{1}{12} = \dfrac{9}{12}$`, r`Je simplifie : $\dfrac{3}{4}$`]),
  formule("Écrire 1 avec des huitièmes", r`$\dfrac{8}{8}$`),
];
export const retenir = ["Mêmes parts : on additionne le haut, on garde le bas.", "Parts différentes : on transforme d'abord.", "Multiplier par un entier : on multiplie le haut."];
export const labo = som([[1, 2], [1, 4]], { nmax: 12, init: { n: 4 } });
