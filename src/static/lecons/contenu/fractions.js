import { r, E, choix, nombre, but, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { plus } from "./outils.js";


export const intro = {
  pourquoi: "Les fractions reviennent dans tous les chapitres : probabilités, équations, dérivées. Quand elles bloquent, tout bloque. On reprend tout depuis le début, avec des barres à découper.",
  savoir: ["simplifier une fraction ;", "additionner et soustraire ;", "multiplier et diviser."],
  avant: ["Les tables de multiplication.", r`Dans $\dfrac{3}{4}$, le nombre du bas (**dénominateur**) dit en combien on partage, celui du haut (**numérateur**) dit combien de parts on prend.`],
};
export const etapes = [
  ...partie("1. Des fractions égales", [
    { titre: "Redécouper", ...E(r`Voici $\dfrac{2}{3}$ d'une barre. Coupe-la en plus de parts : la partie colorée ne bouge pas, mais son nom change.`, ["barresFractions", { fractions: [[2, 3]], nmax: 12, init: { n: 3 } }], but("Trouve combien cela fait de **douzièmes**.", (s) => s.n === 12, { n: 12 }, r`$\dfrac{2}{3} = \dfrac{8}{12}$. On a coupé chaque part en 4 : il y a 4 fois plus de parts, et on en prend 4 fois plus.`)) },
    cours("Changer l'écriture", r`On peut multiplier, ou diviser, le haut **et** le bas par le même nombre. La fraction reste égale.` + "\n\n" + r`$$\dfrac{2}{3} = \dfrac{2 \times 4}{3 \times 4} = \dfrac{8}{12}$$` + "\n\nQuand on divise, on **simplifie**. Quand on ne peut plus, la fraction est dite **irréductible**."),
    { titre: "Simplifier", ...E("", null, pas(r`Simplifie $\dfrac{56}{72}$ au maximum.`, [[r`$\dfrac{56}{72}$`, [["Diviser en haut et en bas par 8", true], ["Enlever 50 en haut et en bas", false, r`Soustraire change la valeur : $\dfrac{6}{22}$ n'est pas la même quantité.`], ["Diviser en haut et en bas par 6", false, "56 n'est pas divisible par 6."]], "Que peut-on faire ?"]], r`$\dfrac{7}{9}$`, "7 et 9 n'ont plus de diviseur commun. Si tu commences par diviser par 2 ou 4, c'est bon aussi : il faudra juste continuer.")) },
  ]),
  ...partie("2. Additionner et soustraire", [
    { titre: "Des parts de même taille", ...E("", null, choix(r`Trois septièmes plus deux septièmes : $\dfrac{3}{7} + \dfrac{2}{7}$ ?`, [r`$\dfrac{5}{7}$`, r`$\dfrac{5}{14}$`, r`$\dfrac{6}{7}$`], 0, "3 parts et 2 parts font 5 parts, toujours des septièmes. On n'additionne jamais les nombres du bas.", { 1: "La taille des parts ne change pas : ce sont toujours des septièmes." })) },
    { titre: "Des parts différentes", ...E(r`$\dfrac{1}{4} + \dfrac{1}{6}$ : les parts n'ont pas la même taille, on ne peut pas encore additionner. Trouve un découpage qui convient aux deux.`, ["barresFractions", { fractions: [[1, 4], [1, 6]], somme: true }], but("Trouve un nombre de parts qui tombe juste pour les deux.", (s) => s.n % 12 === 0, { n: 12 }, r`Avec des douzièmes : $\dfrac{3}{12} + \dfrac{2}{12} = \dfrac{5}{12}$.`, "Cherche un nombre qui est dans la table de 4 et dans celle de 6.")) },
    exemple("La méthode", r`Calculons $\dfrac{3}{4} - \dfrac{2}{5}$.`, [["Table de 4 et table de 5 : 20", "On cherche un nombre commun aux deux tables. Au pire, on multiplie : $4 \\times 5$."], [r`$\dfrac{3}{4} = \dfrac{15}{20}$`, "4 devient 20, on a multiplié par 5. On fait pareil en haut."], [r`$\dfrac{2}{5} = \dfrac{8}{20}$`, "5 devient 20, on multiplie par 4."], [r`$\dfrac{15}{20} - \dfrac{8}{20} = \dfrac{7}{20}$`, "On calcule en haut, le bas ne bouge pas."]]),
    { titre: "À toi", ...E("", ["barresFractions", { fractions: [[1, 2], [1, 3]], somme: true, nmax: 12 }], choix(r`Que vaut $\dfrac{1}{2} + \dfrac{1}{3}$ ?`, [r`$\dfrac{5}{6}$`, r`$\dfrac{2}{5}$`, r`$\dfrac{2}{6}$`], 0, r`$\dfrac{3}{6} + \dfrac{2}{6} = \dfrac{5}{6}$. Et $\dfrac{2}{5}$ est plus petit que $\dfrac{1}{2}$ : impossible après une addition.`, { 1: "On n'additionne pas les nombres du bas.", 2: "Les demis et les tiers deviennent 3 et 2 sixièmes, pas 1 et 1." })) },
    { titre: "Avec un nombre entier", ...E(r`Un entier est une fraction sur 1 : $2 = \dfrac{2}{1} = \dfrac{6}{3}$.`, null, nombre(r`Calcule $2 + \dfrac{1}{3}$. Tu peux répondre avec une fraction, comme 3/4.`, 7 / 3, r`$\dfrac{6}{3} + \dfrac{1}{3} = \dfrac{7}{3}$.`, { affiche: "7/3", tol: 1e-3, i: "Écris 2 en tiers." })) },
    { titre: "Avec des signes", ...E("Même méthode : un seul dénominateur, puis on calcule en haut.", null, pas(r`Calcule $-\dfrac{5}{12} + \dfrac{3}{8}$.`, [["12 et 8", [["Tout mettre sur 24", true], ["Tout mettre sur 12", false, "12 n'est pas dans la table de 8."], ["Tout mettre sur 20", false, "On n'additionne pas les dénominateurs."]], "Quel dénominateur commun ?"], [r`$-\dfrac{10}{24} + \dfrac{9}{24}$`, [["En haut : $-10 + 9 = -1$", true], ["En haut : $-10 + 9 = 1$", false, "Tu dois 10 et tu as 9 : il manque encore 1."]], "Calcule le haut."]], r`$-\dfrac{1}{24}$`, "")) },
  ]),
  ...partie("3. Multiplier", [
    { titre: "Une part d'une part", ...E(r`$\dfrac{2}{3}$ de $\dfrac{4}{5}$ : prends 4 cinquièmes en largeur, puis 2 tiers en hauteur.`, ["carre", { da: 5, db: 3, init: { a: 1, b: 1 }, nomA: "Cinquièmes", nomB: "Tiers" }], but(r`Construis $\dfrac{2}{3} \times \dfrac{4}{5}$.`, (s) => s.a === 4 && s.b === 2, { a: 4, b: 2 }, r`8 cases violettes sur 15 : $\dfrac{2 \times 4}{3 \times 5} = \dfrac{8}{15}$.`)) },
    cours("La plus simple des opérations", r`On multiplie les hauts entre eux, et les bas entre eux :` + "\n\n" + r`$$\dfrac{a}{b} \times \dfrac{c}{d} = \dfrac{a \times c}{b \times d}$$` + "\n\nPas besoin de dénominateur commun : ça, c'est pour + et −."),
    { titre: "À toi", ...E("", null, choix(r`Que vaut $\dfrac{3}{7} \times \dfrac{2}{5}$ ?`, [r`$\dfrac{6}{35}$`, r`$\dfrac{5}{12}$`, r`$\dfrac{29}{35}$`], 0, r`$\dfrac{3 \times 2}{7 \times 5} = \dfrac{6}{35}$.`, { 1: "On multiplie, on n'additionne pas.", 2: "Ça, c'est le résultat de l'addition." })) },
    { titre: "Simplifier avant", ...E(r`Avant de multiplier, cherche les facteurs communs en haut et en bas : $\dfrac{8}{35} \times \dfrac{10}{16}$. Le 8 est dans 16, et 10 et 35 sont dans la table de 5.`, null, nombre("Calcule, et réponds avec une fraction simplifiée.", 1 / 7, r`$\dfrac{8 \times 10}{35 \times 16} = \dfrac{8 \times 5 \times 2}{7 \times 5 \times 8 \times 2} = \dfrac{1}{7}$.`, { affiche: "1/7", tol: 1e-4, i: "Écris 16 = 8 × 2, 35 = 7 × 5 et 10 = 5 × 2." })) },
  ]),
  ...partie("4. Diviser", [
    { titre: "Combien de fois dedans ?", ...E(r`$\dfrac{3}{4} \div \dfrac{3}{8}$ veut dire : combien de morceaux de $\dfrac{3}{8}$ tiennent dans $\dfrac{3}{4}$ ? Pose-les.`, ["combienDedans", { tout: [3, 4], part: [3, 8], max: 4 }], but("Remplis exactement la barre bleue.", (s) => s.k === 2, { k: 2 }, r`Il en tient 2. Et on remarque que $\dfrac{3}{4} \times \dfrac{8}{3} = \dfrac{24}{12} = 2$ : le même résultat.`)) },
    cours("Multiplier par l'inverse", r`L'**inverse** d'une fraction s'obtient en la retournant : l'inverse de $\dfrac{3}{8}$ est $\dfrac{8}{3}$. L'inverse de 4 est $\dfrac{1}{4}$.` + "\n\nDiviser par une fraction, c'est multiplier par son inverse :\n\n" + r`$$\dfrac{a}{b} \div \dfrac{c}{d} = \dfrac{a}{b} \times \dfrac{d}{c}$$` + "\n\nOn ne retourne que la **deuxième** fraction."),
    { titre: "Les inverses", ...E("Un nombre fois son inverse fait toujours 1.", null, paires("Associe chaque nombre à son inverse.", [["4", r`$\dfrac{1}{4}$`], [r`$\dfrac{5}{3}$`, r`$\dfrac{3}{5}$`], [r`$-\dfrac{1}{5}$`, "−5"], ["0,5", "2"]], "L'inverse garde le signe.")) },
    { titre: "À toi", ...E("", null, pas(r`Calcule $\dfrac{3}{4} \div \dfrac{9}{8}$.`, [[r`$\dfrac{3}{4} \div \dfrac{9}{8}$`, [[r`$\dfrac{3}{4} \times \dfrac{8}{9}$`, true], [r`$\dfrac{4}{3} \times \dfrac{9}{8}$`, false, "On ne retourne que la deuxième fraction."]], "Transforme la division."], [r`$\dfrac{24}{36}$`, [[r`$\dfrac{2}{3}$`, true], [r`$\dfrac{12}{36}$`, false, "Il faut diviser en haut **et** en bas."]], "Simplifie."]], r`$\dfrac{2}{3}$`, "")) },
  ]),
];
export const defi = [
  E("**Défi.** Une fraction de fractions : la grande barre est une division.", null, nombre(r`Calcule $\dfrac{\frac{1}{2} + \frac{1}{3}}{\frac{5}{12}}$.`, 2, r`En haut : $\dfrac{5}{6}$. Puis $\dfrac{5}{6} \times \dfrac{12}{5} = 2$.`, { i: "Calcule le haut, puis multiplie par l'inverse du bas." })),
  E("**Défi.** Attention aux priorités.", null, choix(r`Que vaut $1 - \dfrac{2}{3} \times \dfrac{3}{4}$ ?`, [r`$\dfrac{1}{2}$`, r`$\dfrac{1}{4}$`, r`$\dfrac{1}{12}$`], 0, r`La multiplication d'abord : $\dfrac{2}{3} \times \dfrac{3}{4} = \dfrac{1}{2}$, puis $1 - \dfrac{1}{2}$.`, { 1: "Tu as fait la soustraction en premier : la multiplication est prioritaire." })),
];
export const fiche = {
  idee: "Pour additionner, il faut des parts de même taille. Pour multiplier, non.",
  cours: [["Fractions égales", r`$\dfrac{a}{b} = \dfrac{a \times k}{b \times k}$`], ["Additionner, soustraire", r`Même dénominateur d'abord : $\dfrac{a}{d} + \dfrac{b}{d} = \dfrac{a + b}{d}$`], ["Multiplier", r`$\dfrac{a}{b} \times \dfrac{c}{d} = \dfrac{a \times c}{b \times d}$`], ["Diviser", r`$\dfrac{a}{b} \div \dfrac{c}{d} = \dfrac{a}{b} \times \dfrac{d}{c}$`]],
  methodes: [["Additionner deux fractions", ["Cherche un nombre commun aux deux tables du bas.", "Transforme chaque fraction.", "Additionne les hauts, garde le bas.", "Simplifie."], r`$\dfrac{3}{4} - \dfrac{2}{5} = \dfrac{15}{20} - \dfrac{8}{20} = \dfrac{7}{20}$`],
    ["Diviser", ["Garde la première fraction.", "Retourne la deuxième.", "Multiplie et simplifie."], r`$\dfrac{3}{4} \div \dfrac{9}{8} = \dfrac{3}{4} \times \dfrac{8}{9} = \dfrac{2}{3}$`]],
  pieges: [[r`$\dfrac{1}{2} + \dfrac{1}{3} = \dfrac{2}{5}$`, r`$\dfrac{3}{6} + \dfrac{2}{6} = \dfrac{5}{6}$`], ["Chercher un dénominateur commun pour multiplier.", "Inutile : on multiplie directement."], ["Retourner la première fraction dans une division.", "C'est la deuxième."]],
  test: [[r`Simplifie $\dfrac{18}{24}$.`, r`$\dfrac{3}{4}$`], [r`$\dfrac{2}{3} + \dfrac{1}{4}$ ?`, r`$\dfrac{8}{12} + \dfrac{3}{12} = \dfrac{11}{12}$`], [r`$\dfrac{5}{6} \times \dfrac{3}{10}$ ?`, r`$\dfrac{15}{60} = \dfrac{1}{4}$`], [r`$\dfrac{2}{5} \div 4$ ?`, r`$\dfrac{2}{5} \times \dfrac{1}{4} = \dfrac{1}{10}$`]],
};
export const cartes = [
  methode("Additionner deux fractions", ["Je cherche un dénominateur commun", "Je transforme chaque fraction", "J'additionne les hauts, je garde le bas", "Je simplifie"]),
  formule("Multiplier deux fractions", r`$\dfrac{a}{b} \times \dfrac{c}{d} = \dfrac{a \times c}{b \times d}$`),
  formule("Diviser par une fraction", r`On multiplie par son inverse : $\dfrac{a}{b} \div \dfrac{c}{d} = \dfrac{a}{b} \times \dfrac{d}{c}$`),
  formule(r`Inverse de $\dfrac{3}{8}$, inverse de 4`, r`$\dfrac{8}{3}$ et $\dfrac{1}{4}$`),
  formule("Simplifier une fraction", "On divise le haut et le bas par le même nombre"),
  formule(r`$\dfrac{1}{2} + \dfrac{1}{3}$ (sans piège !)`, r`$\dfrac{3}{6} + \dfrac{2}{6} = \dfrac{5}{6}$`),
];
export const retenir = ["Pour + et − : même dénominateur d'abord.", r`$\dfrac{a}{b} \times \dfrac{c}{d} = \dfrac{ac}{bd}$`, "Diviser, c'est multiplier par l'inverse de la deuxième."];
export const labo = ["barresFractions", { fractions: [[1, 4], [1, 6]], somme: true }];
