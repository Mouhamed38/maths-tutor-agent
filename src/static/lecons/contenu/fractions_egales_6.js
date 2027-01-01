import { r, E, choix, nombre, but, tri, paires, ordre, pas, partie, cours, formule, methode } from "../dsl.js";
import { parts } from "./outils_college.js";


const deux = (f, p) => ["barresFractions", { fractions: f, ...p }];

export const intro = {
  pourquoi: "Une demi-pizza, ou deux quarts de pizza : tu manges exactement la même chose ! Une même quantité peut s'écrire avec plusieurs fractions. C'est la clé pour comparer et pour calculer.",
  savoir: ["trouver des fractions égales ;", "simplifier une fraction ;", "comparer deux fractions."],
  avant: [r`$\dfrac{3}{4}$ : on coupe en 4, on prend 3 parts.`, "Les tables de multiplication."],
};
export const etapes = [
  ...partie("1. Recouper les parts", [
    { titre: "Plus de traits, même quantité", ...E(r`La barre montre $\dfrac{1}{2}$. Change le nombre de parts : la couleur ne bouge pas, seuls les traits changent.`, deux([[1, 2]], { nmax: 12, init: { n: 2 } }), but("Recoupe en **6** parts.", (s) => s.n === 6, { n: 6 }, r`3 parts sur 6 : $\dfrac{1}{2} = \dfrac{3}{6}$. Il y a 3 fois plus de parts, et on en prend 3 fois plus.`)) },
    cours("La règle d'or", "On ne change pas une fraction quand on **multiplie** le haut et le bas par le **même** nombre (pas 0). Et pareil quand on **divise** le haut et le bas.\n\n" + r`$$\dfrac{2}{3} = \dfrac{2 \times 4}{3 \times 4} = \dfrac{8}{12}$$`),
    { titre: "À toi", ...E("Par combien a-t-on multiplié le bas ?", null, nombre(r`$\dfrac{3}{5} = \dfrac{\ldots}{20}$. Quel nombre manque ?`, 12, r`$5 \times 4 = 20$, donc $3 \times 4 = 12$.`)) },
    { titre: "Ajouter ne marche pas", ...E(r`Zoé écrit $\dfrac{1}{2} = \dfrac{1 + 2}{2 + 2} = \dfrac{3}{4}$.`, deux([[1, 2], [3, 4]], { nmax: 8, init: { n: 4 } }), choix("A-t-elle raison ?", ["Non, on ne peut que multiplier ou diviser", "Oui"], 0, "On le voit sur les barres : trois quarts, c'est plus qu'une moitié.")) },
  ]),
  ...partie("2. Simplifier", [
    cours("Diviser le haut et le bas", r`**Simplifier**, c'est écrire la même fraction avec des nombres plus petits. On cherche un nombre qui divise **à la fois** le haut et le bas.` + "\n\n" + r`$$\dfrac{18}{24} = \dfrac{18 \div 6}{24 \div 6} = \dfrac{3}{4}$$` + "\n\nOn peut aussi y aller en plusieurs fois : par 2, puis par 3."),
    { titre: "À toi", ...E("", null, paires("Associe chaque fraction à sa version simplifiée.", [[r`$\dfrac{10}{15}$`, r`$\dfrac{2}{3}$`], [r`$\dfrac{12}{16}$`, r`$\dfrac{3}{4}$`], [r`$\dfrac{7}{14}$`, r`$\dfrac{1}{2}$`], [r`$\dfrac{30}{50}$`, r`$\dfrac{3}{5}$`]], "On divise par 5, par 4, par 7, par 10.")) },
    { titre: "Vers les décimaux", ...E(r`Si on arrive à 10 ou 100 en bas, on peut écrire avec une virgule : $\dfrac{2}{5} = \dfrac{4}{10} = 0,4$.`, null, nombre(r`Écris $\dfrac{7}{25}$ avec une virgule.`, .28, r`$\dfrac{7 \times 4}{25 \times 4} = \dfrac{28}{100} = 0,28$.`, { i: "$25 \\times 4 = 100$" })) },
  ]),
  ...partie("3. Comparer", [
    { titre: "Mêmes parts", ...E("Cinq huitièmes ou trois huitièmes ? Les parts ont la même taille : on compte combien on en prend.", null, choix(r`Quelle est la plus grande : $\dfrac{5}{8}$ ou $\dfrac{3}{8}$ ?`, [r`$\dfrac{5}{8}$`, r`$\dfrac{3}{8}$`], 0, "Même dénominateur : la plus grande est celle qui a le plus grand numérateur.")) },
    { titre: "Des parts différentes", ...E(r`$\dfrac{2}{3}$ ou $\dfrac{5}{9}$ ? Redécoupe les barres pour que **toutes** les parts aient la même taille.`, deux([[2, 3], [5, 9]], { nmax: 12, init: { n: 3 } }), but("Trouve un nombre de parts qui convient aux deux.", (s) => s.n === 9, { n: 9 }, r`$\dfrac{2}{3} = \dfrac{6}{9}$, et $\dfrac{6}{9} > \dfrac{5}{9}$. Donc $\dfrac{2}{3}$ est plus grand.`, "Cherche un nombre qui est dans la table de 3 et de 9.")) },
    { titre: "Le repère 1", ...E("Parfois, pas besoin de calcul : on compare à 1, ou à une moitié.", null, tri("Range ces fractions.", [r`Plus petite que $\dfrac{1}{2}$`, r`Entre $\dfrac{1}{2}$ et 1`, "Plus grande que 1"], [[r`$\dfrac{3}{8}$`, 0], [r`$\dfrac{7}{9}$`, 1], [r`$\dfrac{11}{10}$`, 2], [r`$\dfrac{2}{7}$`, 0], [r`$\dfrac{5}{8}$`, 1]], "La moitié de 8 est 4 : 3 huitièmes, c'est moins de la moitié.")) },
  ]),
];
export const defi = [E("**Défi.** Mets tout en douzièmes.", null, ordre("Range de la plus petite à la plus grande.", [r`$\dfrac{1}{4}$`, r`$\dfrac{1}{3}$`, r`$\dfrac{5}{12}$`, r`$\dfrac{1}{2}$`], [], r`$\dfrac{3}{12} < \dfrac{4}{12} < \dfrac{5}{12} < \dfrac{6}{12}$.`))];
export const fiche = {
  idee: "Recouper les parts ne change pas la quantité : on multiplie ou on divise le haut et le bas par le même nombre.",
  cours: [["Fractions égales", r`$\dfrac{a}{b} = \dfrac{a \times k}{b \times k}$`], ["Comparer", "Même dénominateur : on compare les numérateurs. Sinon, on met au même dénominateur."], ["Écriture décimale", r`$\dfrac{2}{5} = \dfrac{4}{10} = 0,4$`]],
  methodes: [["Simplifier", ["Cherche un nombre qui divise le haut et le bas.", "Divise les deux.", "Recommence tant que c'est possible."], r`$\dfrac{18}{24} = \dfrac{9}{12} = \dfrac{3}{4}$`], ["Comparer $\\dfrac{2}{3}$ et $\\dfrac{5}{9}$", ["Transforme les tiers en neuvièmes.", "Compare les numérateurs."], r`$\dfrac{6}{9} > \dfrac{5}{9}$`]],
  pieges: [["Ajouter le même nombre en haut et en bas.", "Seules la multiplication et la division marchent."], ["Diviser seulement le haut.", "Toujours les deux."]],
  test: [[r`$\dfrac{4}{6} = \dfrac{\ldots}{3}$ ?`, "2"], [r`Plus grande : $\dfrac{3}{5}$ ou $\dfrac{7}{10}$ ?`, r`$\dfrac{7}{10}$`], [r`$\dfrac{3}{20}$ avec une virgule ?`, "0,15"]],
};
export const cartes = [
  formule("Comment obtenir une fraction égale ?", "On multiplie (ou on divise) le haut et le bas par le même nombre"),
  methode(r`Simplifier $\dfrac{18}{24}$`, ["6 divise 18 et 24", r`$\dfrac{18 \div 6}{24 \div 6} = \dfrac{3}{4}$`]),
  formule("Même dénominateur : quelle fraction est la plus grande ?", "Celle qui a le plus grand numérateur"),
  methode(r`Comparer $\dfrac{2}{3}$ et $\dfrac{5}{9}$`, [r`$\dfrac{2}{3} = \dfrac{6}{9}$`, r`$\dfrac{6}{9} > \dfrac{5}{9}$`]),
];
export const retenir = ["Haut et bas multipliés par le même nombre : fraction égale.", "Pour comparer, on met au même dénominateur."];
export const labo = deux([[2, 3], [5, 9]], { nmax: 18, init: { n: 3 } });
