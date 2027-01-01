import { r, E, choix, nombre, but, paires, pas, partie, cours, formule, methode } from "../dsl.js";
import { B, O, ENCRE } from "./outils.js";


const aire = ["libre", { w: 320, h: 215, init: { a: 1, b: 1 }, curseurs: { a: { nom: "Cinquièmes (largeur)", min: 1, max: 5 }, b: { nom: "Tiers (hauteur)", min: 1, max: 3 } }, dessine: (sc, s, x) => { for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const A = i < s.a, C = j < s.b; sc.rect(30 + 52 * i, 12 + 64 * j, 50, 62, A && C ? O : A ? "#2b2760" : C ? "#1c3350" : "#171a2e", { rx: 3 }); } x.lire(`$\\dfrac{${s.b}}{3} \\times \\dfrac{${s.a}}{5} = \\dfrac{${s.a * s.b}}{15}$ : ${s.a * s.b} case${s.a * s.b > 1 ? "s" : ""} orange sur 15`); } }];
const verres = ["libre", { w: 360, h: 150, init: { k: 0 }, curseurs: { k: { nom: "Verres remplis", min: 0, max: 9 } }, dessine: (sc, s, x) => { const r = Math.min(s.k, 8); for (let i = 0; i < 2; i++) { sc.rect(20 + 60 * i, 20, 48, 110, "none", { stroke: ENCRE, "stroke-width": 2 }); const plein = Math.max(0, Math.min(4, 4 - Math.max(0, r - 4 * i))); for (let j = 0; j < plein; j++) sc.rect(22 + 60 * i, 128 - 26.5 * (j + 1), 44, 25, B); } for (let i = 0; i < r; i++) sc.rect(160 + 46 * (i % 4), 22 + 58 * Math.floor(i / 4), 32, 40, O, { rx: 4 }); x.lire(s.k > 8 ? "Il n'y a plus d'eau !" : `${s.k} verre${s.k > 1 ? "s" : ""} de $\\dfrac{1}{4}$ L`); } }];

export const intro = {
  pourquoi: "Combien font les deux tiers de quatre cinquièmes ? Et combien de verres d'un quart de litre dans une bouteille de 2 litres ? La multiplication des fractions est plus simple que l'addition. Et la division se transforme en multiplication.",
  savoir: ["multiplier des fractions ;", "trouver l'inverse d'un nombre ;", "diviser par une fraction."],
  avant: ["Prendre une fraction d'un nombre : « de » devient ×.", "Simplifier une fraction.", "La règle des signes."],
};
export const etapes = [
  ...partie("1. Une part d'une part", [
    { titre: "Le gâteau découpé", ...E(r`Il reste $\dfrac{4}{5}$ d'un gâteau. Tu en prends $\dfrac{2}{3}$. Règle la figure : l'orange est ta part.`, aire, but(r`Montre $\dfrac{2}{3}$ de $\dfrac{4}{5}$.`, (s) => s.a === 4 && s.b === 2, { a: 4, b: 2 }, r`8 cases sur 15 : $\dfrac{2}{3} \times \dfrac{4}{5} = \dfrac{8}{15}$. Le 8, c'est $2 \times 4$. Le 15, c'est $3 \times 5$.`)) },
    cours("La règle", r`$$\dfrac{a}{b} \times \dfrac{c}{d} = \dfrac{a \times c}{b \times d}$$` + "\n\nHaut × haut, bas × bas. **Pas besoin** de dénominateur commun !"),
    { titre: "Simplifier avant", ...E(r`$\dfrac{7}{15} \times \dfrac{5}{14}$ : au lieu de calculer $7 \times 5$ et $15 \times 14$, on cherche les facteurs communs.`, null, pas("Calcule malin.", [[r`$\dfrac{7 \times 5}{15 \times 14}$`, [[r`$\dfrac{7 \times 5}{3 \times 5 \times 2 \times 7}$`, true], [r`$\dfrac{35}{210}$`, false, "Juste, mais bien plus long à simplifier."]], "Décompose le bas."], ["Rayer 7 et 5", [[r`$\dfrac{1}{6}$`, true], [r`$\dfrac{0}{6}$`, false, "Quand tout est rayé en haut, il reste 1."]], "Simplifie."]], r`$\dfrac{7}{15} \times \dfrac{5}{14} = \dfrac{1}{6}$`, "")) },
  ]),
  ...partie("2. L'inverse", [
    { titre: "Combien de verres ?", ...E(r`Deux bouteilles d'un litre. Chaque verre contient $\dfrac{1}{4}$ de litre. Remplis les verres.`, verres, but("Vide les deux bouteilles.", (s) => s.k === 8, { k: 8 }, r`8 verres : $2 \div \dfrac{1}{4} = 8$. Et $8 = 2 \times 4$. Diviser par un quart, c'est multiplier par 4 !`)) },
    cours("L'inverse d'un nombre", "Deux nombres sont **inverses** si leur produit vaut **1**.\n\n" + r`L'inverse de 4 est $\dfrac{1}{4}$. L'inverse de $\dfrac{2}{3}$ est $\dfrac{3}{2}$ : on retourne la fraction.` + "\n\n" + r`$$\dfrac{2}{3} \times \dfrac{3}{2} = \dfrac{6}{6} = 1$$` + "\n\nSeul 0 n'a pas d'inverse."),
    { titre: "Inverse ou opposé ?", ...E("L'opposé change le signe, l'inverse retourne.", null, paires("Associe.", [["Inverse de 5", r`$\dfrac{1}{5}$`], ["Opposé de 5", "$-5$"], [r`Inverse de $-\dfrac{3}{4}$`, r`$-\dfrac{4}{3}$`], ["Inverse de 0,5", "$2$"]], r`$0,5 = \dfrac{1}{2}$, retourné : 2. L'inverse garde le signe.`)) },
  ]),
  ...partie("3. Diviser", [
    cours("La règle", "Diviser par un nombre, c'est **multiplier par son inverse**.\n\n" + r`$$\dfrac{a}{b} \div \dfrac{c}{d} = \dfrac{a}{b} \times \dfrac{d}{c}$$` + "\n\nOn garde la première, on retourne **seulement** la seconde."),
    { titre: "À toi", ...E("", null, choix(r`$\dfrac{3}{5} \div \dfrac{2}{7} =$ ?`, [r`$\dfrac{21}{10}$`, r`$\dfrac{6}{35}$`, r`$\dfrac{10}{21}$`], 0, r`$\dfrac{3}{5} \times \dfrac{7}{2} = \dfrac{21}{10}$.`, { 1: "Tu as oublié de retourner la seconde.", 2: "Tu as retourné la première." })) },
    { titre: "Par un entier", ...E(r`On partage $\dfrac{3}{4}$ de litre de jus en 6 verres égaux.`, null, choix("Quelle fraction de litre dans chaque verre ?", [r`$\dfrac{1}{8}$`, r`$\dfrac{18}{4}$`, r`$\dfrac{1}{2}$`], 0, r`$\dfrac{3}{4} \div 6 = \dfrac{3}{4} \times \dfrac{1}{6} = \dfrac{3}{24} = \dfrac{1}{8}$.`)) },
    { titre: "Tout ensemble", ...E("Priorités : la multiplication d'abord.", null, choix(r`$\dfrac{1}{2} + \dfrac{3}{2} \times \dfrac{1}{5} =$ ?`, [r`$\dfrac{4}{5}$`, r`$\dfrac{2}{5}$`, r`$\dfrac{4}{9}$`], 0, r`$\dfrac{1}{2} + \dfrac{3}{10} = \dfrac{5}{10} + \dfrac{3}{10} = \dfrac{8}{10} = \dfrac{4}{5}$.`, { 1: "L'addition a été faite en premier." })) },
  ]),
];
export const defi = [E(r`**Défi.** Paul dépense $\dfrac{1}{3}$ de son argent, puis $\dfrac{1}{4}$ de **ce qui lui reste**. Il a encore 30 €.`, null, nombre("Combien avait-il au départ ?", 60, r`Après le premier achat : $\dfrac{2}{3}$. Après le second : $\dfrac{3}{4} \times \dfrac{2}{3} = \dfrac{1}{2}$. La moitié vaut 30 €.`, { u: "€", i: "Quelle fraction reste-t-il après chaque achat ?" }))];
export const fiche = {
  idee: "Multiplier : haut × haut, bas × bas. Diviser : multiplier par l'inverse.",
  cours: [["Produit", r`$\dfrac{a}{b} \times \dfrac{c}{d} = \dfrac{ac}{bd}$`], ["Inverse", r`Inverse de $\dfrac{a}{b}$ : $\dfrac{b}{a}$. Leur produit vaut 1.`], ["Quotient", r`$\dfrac{a}{b} \div \dfrac{c}{d} = \dfrac{a}{b} \times \dfrac{d}{c}$`]],
  methodes: [["Diviser deux fractions", ["Recopie la première.", "Change ÷ en ×.", "Retourne la seconde.", "Simplifie, puis multiplie."], r`$\dfrac{3}{5} \div \dfrac{2}{7} = \dfrac{3}{5} \times \dfrac{7}{2} = \dfrac{21}{10}$`]],
  pieges: [["Chercher un dénominateur commun pour multiplier.", "Inutile : c'est pour l'addition."], ["Retourner la première fraction.", "On retourne celle **après** le ÷."], ["Confondre inverse et opposé.", r`Inverse de 5 : $\dfrac{1}{5}$. Opposé : $-5$.`]],
  test: [[r`$\dfrac{2}{3} \times \dfrac{9}{4}$ ?`, r`$\dfrac{3}{2}$`], [r`$6 \div \dfrac{1}{2}$ ?`, "12"], [r`Inverse de $\dfrac{7}{2}$ ?`, r`$\dfrac{2}{7}$`]],
};
export const cartes = [
  formule("Multiplier deux fractions", r`$\dfrac{a}{b} \times \dfrac{c}{d} = \dfrac{a \times c}{b \times d}$`),
  formule("Diviser par une fraction", "Je multiplie par son inverse"),
  formule(r`Inverse et opposé de $\dfrac{2}{3}$`, r`Inverse : $\dfrac{3}{2}$` + "\n" + r`Opposé : $-\dfrac{2}{3}$`),
  methode("Calculer un produit malin", ["J'écris tout sur une seule fraction", "Je décompose et je raye les facteurs communs", "Je multiplie ce qui reste"]),
  formule(r`$2 \div \dfrac{1}{4} =$ ?`, "$2 \\times 4 = 8$"),
];
export const retenir = ["Pas de dénominateur commun pour multiplier.", "Diviser, c'est multiplier par l'inverse.", "Simplifie avant de multiplier."];
export const labo = aire;
