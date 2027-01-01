import { r, E, choix, nombre, but, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { O } from "./outils.js";


const som = (f, p) => ["barresFractions", { fractions: f, somme: true, ...p }];
const aire = ["libre", { w: 300, h: 210, init: { a: 1, b: 1 }, curseurs: { a: { nom: "Colonnes (sur 4)", min: 1, max: 4 }, b: { nom: "Lignes (sur 3)", min: 1, max: 3 } }, dessine: (sc, s, x) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const A = i < s.a, C = j < s.b; sc.rect(30 + 60 * i, 12 + 62 * j, 58, 60, A && C ? O : A ? "#2b2760" : C ? "#1c3350" : "#171a2e", { rx: 4 }); } x.lire(`$\\dfrac{${s.b}}{3}$ de $\\dfrac{${s.a}}{4}$ : ${s.a * s.b} case${s.a * s.b > 1 ? "s" : ""} orange sur 12`); } }];

export const intro = {
  pourquoi: "Dans une recette, il faut $\\dfrac{1}{2}$ litre de lait et $\\dfrac{1}{3}$ de litre de crème. Combien de liquide en tout ? Les parts n'ont pas la même taille. Il va falloir les recouper.",
  savoir: ["mettre deux fractions au même dénominateur ;", "additionner, soustraire et comparer des fractions ;", "prendre une fraction d'un nombre."],
  avant: [r`$\dfrac{1}{2} = \dfrac{3}{6}$ : on multiplie le haut et le bas par le même nombre.`, r`$\dfrac{2}{7} + \dfrac{3}{7} = \dfrac{5}{7}$`],
};
export const etapes = [
  ...partie("1. Les mêmes parts pour tous", [
    { titre: "Le lait et la crème", ...E("En haut, une moitié. En dessous, un tiers. Cherche un découpage qui tombe juste pour **les deux**.", som([[1, 2], [1, 3]], { nmax: 12, init: { n: 2 } }), but("Trouve le plus petit découpage commun.", (s) => s.n === 6, { n: 6 }, r`En sixièmes : $\dfrac{1}{2} = \dfrac{3}{6}$ et $\dfrac{1}{3} = \dfrac{2}{6}$. En tout : $\dfrac{5}{6}$ de litre.`, "Le nombre doit être dans la table de 2 et dans celle de 3.")) },
    cours("Le dénominateur commun", "On cherche un nombre qui est à la fois un multiple des deux dénominateurs.\n\nPour 4 et 6 : table de 4 : 4, 8, **12**... Table de 6 : 6, **12**... On prend 12.\n\nAstuce : multiplier les deux dénominateurs marche **toujours**, mais donne parfois un nombre plus grand que nécessaire."),
    { titre: "À toi", ...E("", null, paires("Quel est le plus petit dénominateur commun ?", [["3 et 5", "15"], ["4 et 6", "12"], ["5 et 10", "10"], ["6 et 9", "18"]], "Si l'un est un multiple de l'autre, comme 10 et 5, le plus grand suffit.")) },
  ]),
  ...partie("2. Calculer", [
    exemple("Additionner", r`$\dfrac{3}{4} + \dfrac{5}{6}$`, [["Dénominateur commun : 12", "$12 = 4 \\times 3 = 6 \\times 2$."], [r`$\dfrac{3 \times 3}{4 \times 3} + \dfrac{5 \times 2}{6 \times 2} = \dfrac{9}{12} + \dfrac{10}{12}$`, "On multiplie le haut et le bas de chaque fraction."], [r`$\dfrac{19}{12}$`, "On additionne les numérateurs, on garde le dénominateur."], [r`$1 + \dfrac{7}{12}$`, "C'est plus que 1 : normal, chaque fraction dépassait la moitié."]]),
    { titre: "À toi", ...E(r`Calcule $\dfrac{4}{5} - \dfrac{1}{3}$.`, null, pas("Avance.", [["Dénominateur commun", [["15", true], ["8", false, "8 n'est ni dans la table de 5, ni dans celle de 3."], ["5", false, "5 n'est pas dans la table de 3."]], "Choisis."], [r`Transformer $\dfrac{4}{5}$`, [[r`$\dfrac{12}{15}$`, true], [r`$\dfrac{4}{15}$`, false, "On multiplie aussi le haut par 3."]], "Puis $\\dfrac{1}{3} = \\dfrac{5}{15}$."], ["Soustraire", [[r`$\dfrac{7}{15}$`, true], [r`$\dfrac{7}{0}$`, false, "On garde le dénominateur."]], "Calcule."]], r`$\dfrac{4}{5} - \dfrac{1}{3} = \dfrac{7}{15}$`, "")) },
    { titre: "Comparer", ...E(r`$\dfrac{5}{8}$ ou $\dfrac{2}{3}$ ?`, som([[5, 8], [2, 3]], { somme: false, nmax: 24, init: { n: 8 } }), choix("Laquelle est la plus grande ?", [r`$\dfrac{2}{3}$`, r`$\dfrac{5}{8}$`, "Elles sont égales"], 0, r`En vingt-quatrièmes : $\dfrac{15}{24}$ et $\dfrac{16}{24}$.`)) },
    { titre: "Avec un entier", ...E(r`3, c'est $\dfrac{3}{1}$.`, null, choix(r`$3 - \dfrac{2}{5} =$ ?`, [r`$\dfrac{13}{5}$`, r`$\dfrac{1}{5}$`, r`$\dfrac{1}{4}$`], 0, r`$3 = \dfrac{15}{5}$, et $\dfrac{15}{5} - \dfrac{2}{5} = \dfrac{13}{5}$.`)) },
  ]),
  ...partie("3. Une fraction d'une quantité", [
    { titre: "Une part d'une part", ...E(r`Il reste $\dfrac{3}{4}$ d'une tablette : les colonnes violettes. Tu en manges $\dfrac{2}{3}$ : les lignes. L'orange, c'est ce que tu manges.`, aire, but(r`Montre $\dfrac{2}{3}$ de $\dfrac{3}{4}$.`, (s) => s.a === 3 && s.b === 2, { a: 3, b: 2 }, r`6 cases sur 12 : la moitié de la tablette entière.`)) },
    { titre: "D'un nombre", ...E("On divise par le bas, on multiplie par le haut.", null, nombre(r`Combien font $\dfrac{5}{6}$ de 42 ?`, 35, "$42 \\div 6 = 7$, puis $7 \\times 5 = 35$.")) },
  ]),
];
export const defi = [E(r`**Défi.** Dans un collège, $\dfrac{2}{5}$ des élèves viennent à pied, $\dfrac{1}{4}$ à vélo. Les 140 autres viennent en bus.`, null, nombre("Combien y a-t-il d'élèves ?", 400, r`$\dfrac{8}{20} + \dfrac{5}{20} = \dfrac{13}{20}$. Il reste $\dfrac{7}{20}$, et cela fait 140. Un vingtième : 20. Le tout : 400.`, { i: "Quelle fraction des élèves vient en bus ?" }))];
export const fiche = {
  idee: "Pour additionner, soustraire ou comparer des fractions, il faut des parts de même taille.",
  cours: [["Dénominateur commun", "Un multiple des deux dénominateurs."], ["Somme", r`$\dfrac{a}{c} + \dfrac{b}{c} = \dfrac{a + b}{c}$`], ["Entier", r`$3 = \dfrac{15}{5}$`]],
  methodes: [[r`Calculer $\dfrac{3}{4} + \dfrac{5}{6}$`, ["Trouve un dénominateur commun : 12.", "Transforme chaque fraction.", "Additionne les numérateurs.", "Simplifie si possible."], r`$\dfrac{9}{12} + \dfrac{10}{12} = \dfrac{19}{12}$`]],
  pieges: [[r`$\dfrac{1}{2} + \dfrac{1}{3} = \dfrac{2}{5}$`, r`C'est $\dfrac{5}{6}$. D'ailleurs $\dfrac{2}{5}$ est plus petit que $\dfrac{1}{2}$ !`], ["Changer le bas sans changer le haut.", "On multiplie les deux."]],
  test: [[r`$\dfrac{1}{4} + \dfrac{1}{5}$ ?`, r`$\dfrac{9}{20}$`], [r`$1 - \dfrac{3}{7}$ ?`, r`$\dfrac{4}{7}$`], [r`$\dfrac{3}{8}$ de 24 ?`, "9"]],
};
export const cartes = [
  methode("Additionner deux fractions de dénominateurs différents", ["Je cherche un multiple commun aux deux dénominateurs", "Je transforme chaque fraction", "J'additionne les numérateurs, je garde le dénominateur"]),
  formule("Plus petit dénominateur commun de 4 et 6", "12"),
  formule(r`$\dfrac{1}{2} + \dfrac{1}{3} =$ ?`, r`$\dfrac{5}{6}$, et pas $\dfrac{2}{5}$`),
  formule("Comparer deux fractions", "Je les mets au même dénominateur, puis je compare les numérateurs"),
];
export const retenir = ["Même dénominateur avant d'additionner.", "On transforme le haut et le bas.", "Vérifie l'ordre de grandeur."];
export const labo = som([[1, 2], [1, 3]], { nmax: 12, init: { n: 2 } });
