import { E, choix, nombre, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { r, V, G, O, R, DOUX, ENCRE } from "./outils.js";


const range = ["libre", { w: 360, h: 170, init: { n: 12, l: 5 }, curseurs: { n: { nom: "Nombre de carreaux", min: 2, max: 40 }, l: { nom: "Par rangée", min: 2, max: 12 } }, dessine: (sc, s, x) => { const q = Math.floor(s.n / s.l), z = s.n % s.l; const e = Math.min(26, 160 / Math.ceil(s.n / s.l)); for (let i = 0; i < s.n; i++) sc.rect(20 + e * (i % s.l), 5 + e * Math.floor(i / s.l), e - 3, e - 3, i < q * s.l ? V : R, { rx: 3 }); x.lire(`$${s.n} = ${s.l} \\times ${q}${z ? ` + ${z}` : ""}$${z ? ` : il reste ${z}` : ` : **${s.l} divise ${s.n}**`}`); } }];
const deco = (n) => { const f = []; for (let p = 2; n > 1; p++) while (n % p === 0) { f.push(p); n /= p; } return f; };
const arbre = (p = {}) => ["libre", { w: 360, h: 190, init: { n: 30, i: 0 }, curseurs: { n: { nom: "Nombre", min: 12, max: 120, pas: 2 } }, boutons: [["Diviser encore", (s) => { s.i = Math.min(s.i + 1, deco(s.n).length); }], ["↺ Recommencer", (s) => { s.i = 0; }]], dessine: (sc, s, x) => { const f = deco(s.n), k = Math.min(s.i, f.length); let m = s.n; sc.seg(180, 5, 180, 30 + 24 * k, DOUX, { "stroke-width": 2 }); for (let i = 0; i <= k; i++) { sc.txt(150, 25 + 24 * i, m, m === 1 ? G : ENCRE, { "font-weight": 700, "font-size": 17 }); if (i < k) { sc.txt(210, 25 + 24 * i, f[i], O, { "font-weight": 700, "font-size": 17 }); m /= f[i]; } } x.lire(k === f.length ? `$${s.n} = ${f.join(" \\times ")}$` : k ? `$${s.n} = ${f.slice(0, k).join(" \\times ")} \\times ${m}$` : "Divise par le plus petit nombre premier possible."); }, ...p }];

export const intro = {
  pourquoi: "Tu as 84 roses et 60 tulipes. Tu veux faire le plus de bouquets **identiques** possible, sans rien jeter. Combien de bouquets ? Les nombres premiers, les « briques » de tous les nombres, donnent la réponse.",
  savoir: ["décomposer un nombre en facteurs premiers ;", "rendre une fraction irréductible ;", "trouver le plus grand diviseur commun ;", "résoudre un problème de partage ou d'engrenages."],
  avant: ["Critères de divisibilité par 2, 3, 5, 9.", "Nombre premier : exactement deux diviseurs, 1 et lui-même."],
};
export const etapes = [
  ...partie("1. Diviser sans reste", [
    { titre: "Des rangées complètes", ...E("On range des carreaux. Si toutes les rangées sont complètes, le nombre par rangée est un **diviseur**.", range, but("Range **36** carreaux en rangées complètes de plus de 6.", (s) => s.n === 36 && s.l > 6 && 36 % s.l === 0, { n: 36, l: 9 }, "$36 = 9 \\times 4$. On dit : 9 **divise** 36, ou 36 est un **multiple** de 9. 12 marchait aussi.")) },
    cours("Diviser avec un reste", "47 œufs, des boîtes de 6 :\n\n$$47 = 6 \\times 7 + 5$$\n\n7 boîtes pleines, et 5 œufs restent. C'est la **division euclidienne**.\n\nLe reste est toujours **plus petit** que le diviseur. Si le reste est 0, on a trouvé un diviseur."),
    { titre: "Rappel des critères", ...E("", null, tri("216 est-il divisible par...", ["Oui", "Non"], [["2", 0], ["3", 0], ["5", 1], ["9", 0], ["10", 1]], "Il finit par 6 : pair. La somme des chiffres, $2 + 1 + 6 = 9$, est divisible par 3 et par 9.")) },
  ]),
  ...partie("2. Les briques des nombres", [
    { titre: "Casser un nombre", ...E("On divise par le plus petit nombre premier possible, et on recommence avec le résultat, jusqu'à 1.", arbre(), but("Casse **84** complètement.", (s) => s.n === 84 && s.i >= 4, { n: 84, i: 4 }, "$84 = 2 \\times 2 \\times 3 \\times 7 = 2^2 \\times 3 \\times 7$. Les nombres orange sont tous premiers.")) },
    cours("Une seule façon", "Tout nombre entier plus grand que 1 s'écrit comme un **produit de nombres premiers**, et d'**une seule** façon (à l'ordre près).\n\n$60 = 2 \\times 2 \\times 3 \\times 5 = 2^2 \\times 3 \\times 5$\n\nC'est sa **décomposition en facteurs premiers**, comme une carte d'identité."),
    { titre: "À toi", ...E("", null, choix("Quelle est la décomposition de 90 en facteurs premiers ?", ["$2 \\times 3^2 \\times 5$", "$9 \\times 10$", "$2 \\times 5 \\times 9$", "$2^2 \\times 3 \\times 5$"], 0, "$90 \\to 45 \\to 15 \\to 5 \\to 1$, en divisant par 2, 3, 3 et 5.", { 1: "9 et 10 ne sont pas premiers.", 2: "9 n'est pas premier." })) },
  ]),
  ...partie("3. Ce qui est commun", [
    exemple("Les bouquets", "84 roses et 60 tulipes, le plus de bouquets identiques possible.", [["$84 = \\mathbf{2} \\times \\mathbf{2} \\times \\mathbf{3} \\times 7$", "On décompose."], ["$60 = \\mathbf{2} \\times \\mathbf{2} \\times \\mathbf{3} \\times 5$", "Les briques communes : 2, 2 et 3."], ["$2 \\times 2 \\times 3 = 12$", "C'est le **plus grand diviseur commun** : 12 bouquets."], ["$84 \\div 12 = 7$ et $60 \\div 12 = 5$", "Chaque bouquet a 7 roses et 5 tulipes."]]),
    { titre: "Fraction irréductible", ...E(r`Une fraction est **irréductible** si on ne peut plus la simplifier. On veut simplifier $\dfrac{84}{60}$.`, null, choix("Qu'obtient-on ?", [r`$\dfrac{7}{5}$`, r`$\dfrac{42}{30}$`, r`$\dfrac{14}{10}$`], 0, r`On barre les briques communes, 2, 2 et 3. Il reste $\dfrac{7}{5}$.`, { 1: "On peut encore diviser par 2 et par 3.", 2: "On peut encore diviser par 2." })) },
    { titre: "Les deux bus", ...E("Un bus passe toutes les 12 min, un autre toutes les 18 min. Ils partent ensemble à 8 h.", null, nombre("Au bout de combien de minutes repartent-ils ensemble pour la première fois ?", 36, "On cherche le plus petit **multiple** commun. 12, 24, **36** et 18, **36**.", { u: "min", i: "Liste les multiples de 18 et regarde lequel est aussi un multiple de 12." })) },
    { titre: "Diviseur ou multiple ?", ...E("", null, tri("Que cherche-t-on ?", ["Diviseur commun", "Multiple commun"], [["Partager en groupes identiques", 0], ["Quand deux feux clignotent ensemble", 1], ["Couper deux ficelles en morceaux égaux", 0], ["Quand deux engrenages reviennent au départ", 1]], "On partage : diviseur. On attend une rencontre : multiple.")) },
  ]),
];
export const defi = [E("**Défi.** On carrelle une pièce de 360 cm sur 270 cm avec des carreaux carrés entiers, les plus grands possibles.", null, nombre("Combien faut-il de carreaux ?", 12, "$360 = 2^3 \\times 3^2 \\times 5$ et $270 = 2 \\times 3^3 \\times 5$. Commun : $2 \\times 3^2 \\times 5 = 90$ cm. $4 \\times 3 = 12$ carreaux.", { i: "Cherche d'abord le côté du carreau." }))];
export const fiche = {
  idee: "Tout nombre entier se casse en briques : les nombres premiers.",
  cours: [["Division euclidienne", "$47 = 6 \\times 7 + 5$, avec un reste plus petit que 6."], ["Nombre premier", "2, 3, 5, 7, 11, 13, 17, 19, 23, 29..."], ["Décomposition", "$84 = 2^2 \\times 3 \\times 7$, unique."]],
  methodes: [["Décomposer", ["Divise par 2 tant que c'est possible.", "Puis par 3, 5, 7...", "Arrête-toi à 1."], "$84 \\to 42 \\to 21 \\to 7 \\to 1$"], ["Plus grand diviseur commun", ["Décompose les deux nombres.", "Multiplie les facteurs communs."], "84 et 60 : 12"], ["Fraction irréductible", ["Décompose en haut et en bas.", "Barre les facteurs communs."], r`$\dfrac{84}{60} = \dfrac{7}{5}$`]],
  pieges: [["1 est premier.", "Non : il n'a qu'un seul diviseur."], ["Laisser un 9 ou un 4 dans la décomposition.", "Ils ne sont pas premiers."]],
  test: [["Décompose 50.", "$2 \\times 5^2$"], ["51 est-il premier ?", "Non : $3 \\times 17$"], ["Plus petit multiple commun de 6 et 8 ?", "24"]],
};
export const cartes = [
  methode("Décomposer en facteurs premiers", ["Je divise par 2 tant que possible", "Puis par 3, par 5, par 7...", "Je m'arrête quand j'obtiens 1"]),
  formule("Les nombres premiers jusqu'à 30", "2, 3, 5, 7, 11, 13, 17, 19, 23, 29"),
  methode("Plus grand diviseur commun de deux nombres", ["Je décompose les deux", "Je multiplie les facteurs communs"]),
  formule("Partager en groupes identiques, ou attendre une rencontre ?", "Groupes identiques : diviseur commun\nRencontre : multiple commun"),
];
export const retenir = ["Une seule décomposition en facteurs premiers.", "Facteurs communs : on simplifie, on partage.", "Rencontre : multiple commun."];
export const labo = arbre();
