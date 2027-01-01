import { r, E, choix, but, ordre, pas, proche, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";


const som = (f, p) => ["barresFractions", { fractions: f, somme: true, ...p }];
const dr = ["droite", { min: -2, max: 2, grad: .25, pas: .25, etiq: (v) => (Number.isInteger(v) ? fr(v) : ""), points: [{ nom: "A", x: .25 }], lecture: (s) => `A est à $${s.A < 0 ? "-" : ""}\\dfrac{${Math.abs(s.A * 4)}}{4}$` }];

export const intro = {
  pourquoi: "Un réservoir est aux $\\dfrac{3}{4}$. On en retire $\\dfrac{5}{6}$ de litre... ou on en ajoute ? Cette année, les fractions rencontrent les nombres négatifs. Les deux règles que tu connais vont simplement travailler ensemble.",
  savoir: ["additionner et soustraire des fractions, même négatives ;", "trouver un bon dénominateur commun ;", "comparer des fractions."],
  avant: ["Même dénominateur : on additionne les numérateurs.", "$-3 + 5 = 2$ et $-3 - 5 = -8$"],
};
export const etapes = [
  ...partie("1. Un découpage commun", [
    { titre: "Recouper", ...E("Trouve le plus petit nombre de parts qui va aux **deux** fractions.", som([[3, 4], [1, 6]], { nmax: 24, init: { n: 4 } }), but(r`Prépare le calcul $\dfrac{3}{4} + \dfrac{1}{6}$.`, (s) => s.n === 12, { n: 12 }, r`12 est dans la table de 4 et de 6. $\dfrac{9}{12} + \dfrac{2}{12} = \dfrac{11}{12}$.`)) },
    cours("Trouver le dénominateur commun", "On écrit les multiples du **plus grand** dénominateur, et on s'arrête au premier qui convient à l'autre.\n\nPour 8 et 12 : 12, **24**. 24 est dans la table de 8. C'est bon.\n\nAvec les facteurs premiers, pour de grands nombres : $12 = 2^2 \\times 3$ et $45 = 3^2 \\times 5$. On prend tout ce qu'il faut : $2^2 \\times 3^2 \\times 5 = 180$."),
    { titre: "À toi", ...E("", null, choix(r`$\dfrac{5}{8} + \dfrac{1}{12} =$ ?`, [r`$\dfrac{17}{24}$`, r`$\dfrac{6}{20}$`, r`$\dfrac{6}{24}$`], 0, r`$\dfrac{15}{24} + \dfrac{2}{24} = \dfrac{17}{24}$.`, { 2: "N'oublie pas de multiplier aussi les numérateurs." })) },
  ]),
  ...partie("2. Avec des négatifs", [
    { titre: "Sous zéro", ...E("Une fraction aussi peut être négative. Ici, un intervalle vaut un quart.", dr, but(r`Place A à $-\dfrac{5}{4}$.`, (s) => proche(s.A, -1.25), { A: -1.25 }, r`$-\dfrac{5}{4} = -1 - \dfrac{1}{4}$ : un peu à gauche de $-1$.`)) },
    cours("Où mettre le signe ?", r`$$-\dfrac{5}{4} = \dfrac{-5}{4} = \dfrac{5}{-4}$$` + "\n\nC'est le même nombre. Pour calculer, on met le signe moins **en haut** : on additionne alors des numérateurs relatifs.\n\n" + r`Et $\dfrac{-5}{-4} = \dfrac{5}{4}$ : deux moins donnent un plus.`),
    { titre: "Étape par étape", ...E(r`Calcule $-\dfrac{2}{3} + \dfrac{1}{4}$.`, null, pas("Avance.", [["Dénominateur commun 12", [[r`$\dfrac{-8}{12} + \dfrac{3}{12}$`, true], [r`$\dfrac{-2}{12} + \dfrac{1}{12}$`, false, "On multiplie aussi les numérateurs."], [r`$\dfrac{8}{12} + \dfrac{3}{12}$`, false, "Le signe moins a disparu."]], "Transforme."], ["$-8 + 3$", [[r`$\dfrac{-5}{12}$`, true], [r`$\dfrac{-11}{12}$`, false, "Signes contraires : on soustrait, $-8 + 3 = -5$."]], "Calcule."]], r`$-\dfrac{2}{3} + \dfrac{1}{4} = -\dfrac{5}{12}$`, "")) },
    { titre: "Soustraire", ...E(r`$\dfrac{1}{5} - \left(-\dfrac{3}{10}\right)$`, null, choix("Combien cela fait-il ?", [r`$\dfrac{1}{2}$`, r`$-\dfrac{1}{10}$`, r`$\dfrac{4}{15}$`], 0, r`Soustraire un négatif, c'est ajouter : $\dfrac{2}{10} + \dfrac{3}{10} = \dfrac{5}{10} = \dfrac{1}{2}$.`)) },
  ]),
  ...partie("3. Comparer", [
    { titre: "Le signe d'abord", ...E("", null, ordre("Range du plus petit au plus grand.", [r`$-\dfrac{3}{2}$`, r`$-\dfrac{3}{4}$`, "$0$", r`$\dfrac{2}{5}$`, r`$\dfrac{1}{2}$`], [], r`Chez les négatifs, le plus loin de zéro est le plus petit. Et $\dfrac{2}{5} = 0,4$ est plus petit que $0,5$.`)) },
    { titre: "Calculer une différence", ...E(r`Pour comparer deux nombres, on peut regarder le signe de leur différence. $\dfrac{7}{12} - \dfrac{5}{9} = \dfrac{21}{36} - \dfrac{20}{36} = \dfrac{1}{36}$`, null, choix("Lequel est le plus grand ?", [r`$\dfrac{7}{12}$`, r`$\dfrac{5}{9}$`], 0, "La différence est positive : le premier est le plus grand.")) },
  ]),
];
export const defi = [E("**Défi.** Un tiers de la classe vient à pied, deux cinquièmes en bus, le reste à vélo.", null, choix("Quelle fraction de la classe vient à vélo ?", [r`$\dfrac{4}{15}$`, r`$\dfrac{11}{15}$`, r`$\dfrac{3}{8}$`], 0, r`$1 - \dfrac{5}{15} - \dfrac{6}{15} = \dfrac{4}{15}$.`))];
export const fiche = {
  idee: "Même dénominateur, puis on calcule avec les numérateurs, signes compris.",
  cours: [["Somme", r`$\dfrac{a}{c} + \dfrac{b}{c} = \dfrac{a+b}{c}$`], ["Signe", r`$-\dfrac{a}{b} = \dfrac{-a}{b} = \dfrac{a}{-b}$`], ["Comparer", "Même dénominateur, ou signe de la différence."]],
  methodes: [["Additionner", ["Cherche le plus petit multiple commun.", "Transforme le haut et le bas.", "Mets les signes en haut et calcule.", "Simplifie."], r`$-\dfrac{2}{3} + \dfrac{1}{4} = \dfrac{-8 + 3}{12} = -\dfrac{5}{12}$`]],
  pieges: [[r`$\dfrac{5}{8} + \dfrac{1}{12} = \dfrac{6}{20}$`, "On n'additionne jamais les dénominateurs."], ["Oublier le signe en chemin.", "Écris-le dans le numérateur."]],
  test: [[r`$\dfrac{1}{2} - \dfrac{3}{4}$ ?`, r`$-\dfrac{1}{4}$`], [r`$-\dfrac{1}{3} - \dfrac{1}{6}$ ?`, r`$-\dfrac{1}{2}$`], ["Dénominateur commun de 6 et 15 ?", "30"]],
};
export const cartes = [
  methode("Trouver le plus petit dénominateur commun", ["J'écris les multiples du plus grand dénominateur", "Je m'arrête au premier qui est aussi dans la table de l'autre"]),
  formule(r`Trois écritures de $-\dfrac{5}{4}$`, r`$-\dfrac{5}{4} = \dfrac{-5}{4} = \dfrac{5}{-4}$`),
  methode(r`Calculer $-\dfrac{2}{3} + \dfrac{1}{4}$`, [r`$\dfrac{-8}{12} + \dfrac{3}{12}$`, r`$\dfrac{-5}{12}$`]),
  formule("Comparer deux fractions négatives", "La plus petite est la plus loin de zéro"),
];
export const retenir = ["Même dénominateur d'abord.", "Le signe moins se met en haut.", "On simplifie à la fin."];
export const labo = som([[3, 4], [1, 6]], { nmax: 24, init: { n: 4 } });
