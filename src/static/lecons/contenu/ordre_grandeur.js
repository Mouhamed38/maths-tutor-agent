import { r, E, choix, nombre, but, tri, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";


export const intro = {
  pourquoi: "Ta calculatrice affiche un résultat. Est-il plausible, ou as-tu oublié une virgule ? Une estimation de tête, en trois secondes, permet de le savoir.",
  savoir: ["arrondir un nombre pour calculer vite ;", "vérifier un résultat ;", "repérer une réponse absurde."],
  avant: ["Multiplier par 10, 100 ou 1 000.", "Les tables de multiplication."],
};
export const etapes = [
  ...partie("1. Simplifier un nombre", [
    { titre: "Garder moins de chiffres", ...E("La France métropolitaine mesure environ 549 192 km². Garde de moins en moins de chiffres, et observe l'écart.", ["arrondir", { valeur: 549192, max: 5, init: { c: 5 } }], but("Garde seulement **deux** chiffres.", (s) => s.c === 2, { c: 2 }, "550 000 : bien plus facile à retenir, et l'écart est minuscule.")) },
    cours("Un ordre de grandeur", "Un **ordre de grandeur** est une valeur approchée très simple : on garde 1 ou 2 chiffres, et on met des zéros.\n\nPour arrondir, on regarde le premier chiffre qu'on enlève. De 0 à 4, on garde le chiffre d'avant. De 5 à 9, on lui ajoute 1.\n\n$203 \\approx 200$ et $48 \\approx 50$. Le signe $\\approx$ se lit « environ égal à »."),
    { titre: "À toi", ...E("", null, paires("Associe chaque nombre à son ordre de grandeur.", [["4 870", "5 000"], ["521", "500"], ["0,098", "0,1"], ["51 300", "50 000"]], "On garde le premier chiffre, arrondi.")) },
  ]),
  ...partie("2. Calculer de tête", [
    exemple("D'abord arrondir, ensuite calculer", r`Estimons $203 \times 48$.`, [["$203 \\approx 200$ et $48 \\approx 50$", "On arrondit chaque nombre."], [r`$200 \times 50 = 10\,000$`, r`$2 \times 5 = 10$, et on ajoute les trois zéros.`], [r`Le vrai résultat est $9\,744$`, "On est tout près : l'estimation suffit pour vérifier."]]),
    { titre: "À toi", ...E("", null, choix(r`$54,36 + 23,18 + 196,9$ est proche de :`, ["270", "27", "2 700"], 0, r`$50 + 20 + 200 = 270$. Le résultat exact est $274,44$.`, { 1: "Rien que 196,9, c'est déjà presque 200 !" })) },
    E("", null, nombre(r`Donne un ordre de grandeur de $398 \times 21$.`, 8000, r`$400 \times 20 = 8\,000$. Le résultat exact est $8\,358$.`, { i: "398 ≈ 400 et 21 ≈ 20." })),
  ]),
  ...partie("3. Repérer une erreur", [
    { titre: "La virgule oubliée", ...E(r`Quelqu'un tape $39,8 \times 5,1$ et lit **2 029,8**.`, null, choix("Est-ce plausible ?", ["Non, on attend environ 200", "Oui", "Non, on attend environ 20"], 0, r`$40 \times 5 = 200$ : la virgule est mal placée. Le vrai résultat est $202,98$.`)) },
    { titre: "Le bon sens", ...E("Garde des repères : une porte mesure 2 m, un litre d'eau pèse 1 kg, un adulte marche à 5 km/h.", null, tri("Plausible ou absurde ?", ["Plausible", "Absurde"], [["Un élève pèse 55 kg", 0], ["Une table mesure 12 m de haut", 1], ["Une voiture roule à 90 km/h", 0], ["Un stylo pèse 3 kg", 1], ["Une salle de classe fait 50 m²", 0]], "Avant d'encadrer un résultat, demande-toi toujours s'il a du sens.")) },
    { titre: "Avec des puissances de 10", ...E("On traite séparément les nombres et les puissances.", null, pas(r`Estime $6,1 \times 10^4 \times 2,9 \times 10^{-2}$.`, [["$6,1 \\times 2,9$", [["Environ 18", true], ["Environ 9", false, "$6 \\times 3$, pas $6 + 3$."]], "Les nombres ?"], [r`$10^4 \times 10^{-2}$`, [["$10^2$", true], ["$10^{-8}$", false, "On additionne les exposants : $4 + (-2)$."]], "Les puissances ?"]], r`Environ $18 \times 100 = 1\,800$`, "")) },
  ]),
];
export const defi = [E("**Défi.** Ton cœur bat environ 70 fois par minute.", null, choix("Combien de battements en une année, en ordre de grandeur ?", [r`$4 \times 10^7$`, r`$4 \times 10^5$`, r`$4 \times 10^9$`], 0, r`$70 \times 60 \times 24 \times 365 \approx 3,7 \times 10^7$ : près de 40 millions.`, { 1: "Ça, c'est à peine quatre jours." }))];
export const fiche = {
  idee: "Un ordre de grandeur est une valeur simple, proche du nombre. Il sert à vérifier un résultat en quelques secondes.",
  cours: [["Arrondir", "On regarde le premier chiffre enlevé : de 0 à 4, on garde ; de 5 à 9, on ajoute 1 au chiffre d'avant."], ["Ordre de grandeur", "On garde 1 ou 2 chiffres et on complète avec des zéros."]],
  methodes: [["Vérifier un calcul", ["Arrondis chaque nombre à un chiffre.", "Calcule de tête.", "Compare : le résultat doit être du même ordre."], r`$39,8 \times 5,1$ : $40 \times 5 = 200$. Un résultat de 2 029 est faux.`]],
  pieges: [["Arrondir le résultat au lieu des nombres.", "On arrondit **avant** de calculer, c'est tout l'intérêt."], ["Oublier des zéros : $200 \\times 50 = 1\\,000$.", r`$2 \times 5 = 10$ et trois zéros : $10\,000$.`]],
  test: [[r`Ordre de grandeur de $612 \times 9,8$ ?`, r`$600 \times 10 = 6\,000$`], [r`$7\,950 \div 19$ ?`, r`$8\,000 \div 20 = 400$`], ["Un résultat dit qu'un vélo pèse 1 200 kg. Que penses-tu ?", "Absurde : sans doute 12 kg."]],
};
export const cartes = [
  formule("Qu'est-ce qu'un ordre de grandeur ?", "Une valeur approchée simple, avec 1 ou 2 chiffres et des zéros"),
  formule("Comment arrondir ?", "Premier chiffre enlevé de 0 à 4 : on garde\nDe 5 à 9 : on ajoute 1 au chiffre d'avant"),
  methode("Vérifier un résultat", ["J'arrondis chaque nombre", "Je calcule de tête", "Je compare avec le résultat affiché"]),
  formule(r`Ordre de grandeur de $203 \times 48$`, r`$200 \times 50 = 10\,000$`),
];
export const retenir = ["On garde 1 ou 2 chiffres, puis on calcule de tête.", "Un ordre de grandeur sert à **vérifier** un résultat."];
export const labo = ["arrondir", { valeur: 549192, max: 5 }];
