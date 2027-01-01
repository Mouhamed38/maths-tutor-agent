import { E, choix, nombre, but, pas, partie, cours, formule, methode } from "../dsl.js";
import { V, B, G, O } from "./outils.js";
import { schema } from "./outils_college.js";


const allum = (p = {}) => ["libre", { w: 360, h: 120, init: { n: 1 }, curseurs: { n: { nom: "Étape", min: 1, max: 8 } }, dessine: (sc, s, x) => {
  const e = 38, o = (360 - e * s.n) / 2; sc.seg(o, 40, o, 40 + e, O, { "stroke-width": 5, "stroke-linecap": "round" }); for (let i = 0; i < s.n; i++) { const u = o + e * i; for (const [a, b, c, d] of [[u + 3, 40, u + e - 3, 40], [u + 3, 40 + e, u + e - 3, 40 + e], [u + e, 43, u + e, 37 + e]]) sc.seg(a, b, c, d, [V, B, G][i % 3], { "stroke-width": 5, "stroke-linecap": "round" }); }
  x.lire(`Étape ${s.n} : **${3 * s.n + 1}** bâtons`);
}, ...p }];
const points = ["libre", { w: 360, h: 190, init: { n: 1 }, curseurs: { n: { nom: "Étape", min: 1, max: 6 } }, dessine: (sc, s, x) => { const e = 24, o = 180 - e * s.n / 2; for (let i = 0; i < s.n; i++) for (let j = 0; j < s.n; j++) sc.rond(o + e * (i + .5), 180 - e * (j + .5), 9, i === s.n - 1 || j === s.n - 1 ? O : V); x.lire(`Étape ${s.n} : **${s.n * s.n}** point${s.n > 1 ? "s" : ""}. En orange, ceux qu'on vient d'ajouter.`); } }];
const bal = ["balance", { eq: [3, 0, 0, 12], boite: "kg" }];

export const intro = {
  pourquoi: "Un carrelage, une guirlande, un escalier de cubes : tout cela suit une règle qui se répète. Si tu trouves la règle, tu peux prévoir la suite, même très loin, sans tout dessiner.",
  savoir: ["trouver la règle d'un motif qui grandit ;", "prévoir une étape lointaine ;", "trouver un nombre caché avec des barres ou une balance."],
  avant: ["Les tables de multiplication."],
};
export const etapes = [
  ...partie("1. Un motif qui grandit", [
    { titre: "Des carrés en bâtons", ...E("À chaque étape, on ajoute un carré. Avance étape par étape et compte les bâtons.", allum(), nombre("Combien de bâtons **ajoute**-t-on à chaque étape ?", 3, "4, puis 7, puis 10... On ajoute toujours 3 bâtons : le quatrième côté est déjà là, c'est celui du carré d'avant.", { i: "Compte les bâtons d'une même couleur." })) },
    { titre: "La règle", ...E("Le bâton orange est là depuis le début. Ensuite, chaque carré apporte 3 bâtons.", allum({ init: { n: 4 } }), choix("Comment trouver le nombre de bâtons à l'étape 4 ?", ["$1 + 3 \\times 4$", "$4 \\times 4$", "$3 + 4$"], 0, "1 bâton de départ, puis 4 fois 3 bâtons : 13.", { 1: "On compterait deux fois les bâtons partagés." })) },
    { titre: "Très loin", ...E("Pas question de dessiner 100 carrés !", null, nombre("Combien de bâtons à l'étape **100** ?", 301, "$1 + 3 \\times 100 = 301$. Voilà la force d'une règle.")) },
    { titre: "Une autre croissance", ...E("Ici, on n'ajoute pas toujours la même chose.", points, nombre("Combien de points à l'étape 10 ?", 100, "À l'étape 5, c'est un carré de 5 sur 5. À l'étape 10, 10 sur 10 : 100 points.", { i: "Combien de lignes, combien de colonnes ?" })) },
  ]),
  ...partie("2. Trouver un nombre caché", [
    { titre: "La balance", ...E("Trois boîtes identiques pèsent autant que 12 kg. Les deux plateaux sont en équilibre.", bal, but("Trouve le poids **d'une** boîte.", (s) => s.a === 1 && s.d === 4, { a: 1, b: 0, c: 0, d: 4 }, "On partage chaque plateau en 3 parts égales : une boîte pèse 4 kg.", "Appuie sur « Partager en parts égales ».")) },
    { titre: "Avec des barres", ...E("3 gommes identiques et un cahier à 2 € coûtent 8 € en tout.", schema([[[["?", 2, O], ["?", 2, O], ["?", 2, O], ["2", 2, B]], ""]], { total: "8 €" }), pas("Combien coûte une gomme ?", [["J'enlève le cahier", [["$8 - 2 = 6$", true], ["$8 + 2 = 10$", false, "Le cahier fait partie des 8 €."]], "Commence."], ["3 gommes coûtent 6 €", [["$6 \\div 3 = 2$", true], ["$6 \\times 3 = 18$", false, "On cherche le prix d'une seule gomme."]], "Termine."]], "Une gomme coûte 2 €.", "On enlève ce qui est connu, puis on partage.")) },
    { titre: "Je pense à un nombre", ...E("« Je pense à un nombre. Je le multiplie par 5, puis j'ajoute 4. Je trouve 39. » Pour retrouver le nombre, on fait le chemin **à l'envers**.", null, nombre("Quel est ce nombre ?", 7, "On enlève 4 : 35. On divise par 5 : 7. On vérifie : $7 \\times 5 + 4 = 39$.", { i: "La dernière chose faite était « ajouter 4 » : commence par l'annuler." })) },
    cours("Retourner en arrière", "Chaque opération a son contraire :\n\najouter 4 se défait en **enlevant** 4 ;\n\nmultiplier par 5 se défait en **divisant** par 5.\n\nOn défait en commençant par la **dernière** opération. Comme des chaussures et des chaussettes : on enlève d'abord les chaussures !"),
  ]),
];
export const defi = [E("**Défi.** Une table a 6 places. Deux tables collées bout à bout ont 10 places, trois tables en ont 14.", null, nombre("Combien de places avec 10 tables ?", 42, "On ajoute 4 places par table : $2 + 4 \\times 10 = 42$.", { i: "Combien de places ajoute-t-on à chaque table ? Et qu'y a-t-il au départ ?" }))];
export const fiche = {
  idee: "Trouver une règle, c'est repérer ce qui ne change pas et ce qui s'ajoute à chaque étape.",
  cours: [["Motif régulier", "Ce qu'on a au départ, plus ce qu'on ajoute × le nombre d'étapes."], ["Nombre caché", "On enlève ce qui est connu, puis on partage."], ["Opérations contraires", "+ et − ; × et ÷."]],
  methodes: [["Prévoir une étape lointaine", ["Compte les premières étapes.", "Regarde ce qu'on ajoute à chaque fois.", "Écris le calcul avec le numéro de l'étape.", "Vérifie sur une étape connue."], "Étape 100 : $1 + 3 \\times 100 = 301$"], ["Retrouver un nombre", ["Pars du résultat.", "Défais les opérations, de la dernière à la première."], "39, puis $39 - 4 = 35$, puis $35 \\div 5 = 7$"]],
  pieges: [["Croire que l'étape 10 a deux fois plus de bâtons que l'étape 5.", "16 bâtons à l'étape 5, mais 31 à l'étape 10, pas 32."], ["Défaire dans le mauvais ordre.", "On commence par la dernière opération."]],
  test: [["Motif : 5, 9, 13, 17... Le suivant ?", "21"], ["Je triple un nombre et j'obtiens 24 ?", "8"], ["J'ajoute 6 puis je double : 20. Nombre de départ ?", "4"]],
};
export const cartes = [
  methode("Trouver la règle d'un motif", ["Je compte les premières étapes", "Je regarde ce qu'on ajoute à chaque fois", "J'écris : départ + ajout × numéro de l'étape", "Je vérifie sur une étape connue"]),
  formule("Quelle opération défait « × 5 » ? Et « + 4 » ?", "× 5 se défait par ÷ 5\n+ 4 se défait par − 4"),
  methode("« Je multiplie par 5, j'ajoute 4, je trouve 39 »", ["$39 - 4 = 35$", "$35 \\div 5 = 7$", "Je vérifie : $7 \\times 5 + 4 = 39$"]),
  formule("3 objets identiques et 2 € coûtent 8 €. Que fait-on d'abord ?", "On enlève les 2 € : il reste 6 € pour 3 objets"),
];
export const retenir = ["Une règle permet de prévoir très loin.", "On défait les opérations en commençant par la dernière."];
export const labo = allum();
