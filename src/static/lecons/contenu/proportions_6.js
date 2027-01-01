import { r, E, choix, nombre, but, tri, paires, pas, partie, cours, formule, methode } from "../dsl.js";
import { V, O, NOIR, plan } from "./outils.js";
import { tableau } from "./outils_college.js";


const pates = ["libre", { w: 360, h: 130, init: { n: 4 }, curseurs: { n: { nom: "Personnes", min: 1, max: 10 } }, dessine: (sc, s, x) => { for (let i = 0; i < s.n; i++) { sc.rond(22 + 35 * i, 30, 12, V); sc.rect(7 + 35 * i, 56, 30, 30, O, { rx: 5 }); sc.txt(22 + 35 * i, 76, "80", NOIR, { "font-size": 13, "font-weight": 700 }); } sc.txt(180, 116, `${80 * s.n} g de pâtes`, O, { "font-weight": 700, "font-size": 17 }); x.lire(`**${s.n}** personne${s.n > 1 ? "s" : ""} : $${s.n} \\times 80 = ${80 * s.n}$ g`); } }];
const plan1 = ["doubleDroite", { haut: "Sur le plan (cm)", bas: "En vrai (m)", max: 10, grad: 1, k: 2, u1: r`\text{ cm}`, u2: r`\text{ m}` }];

export const intro = {
  pourquoi: "Une recette est prévue pour 4 personnes, et vous êtes 6. Que faire ? Si tu sais combien il faut pour **une seule** personne, tu sais tout faire. C'est le secret de la proportionnalité.",
  savoir: ["reconnaître une situation de proportionnalité ;", "passer par une seule unité ;", "utiliser une échelle."],
  avant: ["Multiplier et diviser."],
};
export const etapes = [
  ...partie("1. Pour une personne", [
    { titre: "La recette", ...E("Chaque personne mange 80 g de pâtes. Change le nombre de personnes.", pates, but("Prépare pour **6** personnes.", (s) => s.n === 6, { n: 6 }, "$6 \\times 80 = 480$ g. Deux fois plus de personnes, deux fois plus de pâtes : c'est une situation de **proportionnalité**.")) },
    { titre: "Retrouver une unité", ...E("5 cahiers identiques coûtent 15 €.", null, pas("Combien coûtent 8 cahiers ?", [["Prix d'**un** cahier", [["$15 \\div 5 = 3$ €", true], ["$15 \\times 5 = 75$ €", false, "Un seul cahier coûte moins que cinq."], ["$15 - 5 = 10$ €", false, "On partage 15 € entre 5 cahiers."]], "Commence par une unité."], ["Prix de 8 cahiers", [["$8 \\times 3 = 24$ €", true], ["$15 + 8 = 23$ €", false, "On ajoute 3 cahiers, pas 8 €."]], "Puis multiplie."]], "8 cahiers coûtent 24 €.", "On est passé par le prix d'un seul cahier.")) },
    cours("La méthode de l'unité", "1. On cherche la valeur pour **une seule** unité : on **divise**.\n\n2. On **multiplie** par le nombre voulu.\n\nOn appelle cela le **retour à l'unité**. Il marche à chaque fois que la situation est proportionnelle."),
  ]),
  ...partie("2. Est-ce proportionnel ?", [
    { titre: "Attention !", ...E("À 10 ans, Karim mesurait 1,40 m.", null, choix("Combien mesurera-t-il à 20 ans ?", ["On ne peut pas savoir", "2,80 m", "1,50 m"], 0, "On ne grandit pas de la même façon toute sa vie. La taille n'est **pas proportionnelle** à l'âge.")) },
    { titre: "Trier", ...E("Demande-toi : si je double l'un, l'autre double-t-il ?", null, tri("Est-ce proportionnel ?", ["Oui", "Non"], [["Le prix des pommes et leur masse", 0], ["La taille d'une personne et son âge", 1], ["La quantité de farine et le nombre de gâteaux", 0], ["Un abonnement de 10 € plus 2 € par film", 1]], "Avec l'abonnement : 1 film 12 €, 2 films 14 €. Le prix ne double pas.")) },
  ]),
  ...partie("3. Des raccourcis", [
    { titre: "Ajouter, doubler, partager", ...E("3 kg de pommes coûtent 6 € et 5 kg coûtent 10 €.", tableau(["kg", "€"], [[3, 6], [5, 10], [8, "?"]], { lien: "3 kg + 5 kg = 8 kg" }), nombre("Combien coûtent 8 kg ?", 16, "$6 + 10 = 16$. On peut additionner deux colonnes, ou multiplier une colonne. Pour 6 kg, on double les 3 kg : 12 €.", { u: "€" })) },
    { titre: "À toi", ...E("4 tickets coûtent 10 €.", tableau(["Tickets", "€"], [[4, 10], [2, "?"], [12, "?"]]), paires("Associe.", [["2 tickets", "5 €"], ["12 tickets", "30 €"], ["6 tickets", "15 €"]], "2, c'est la moitié de 4. 12, c'est 3 fois 4. Et 6, c'est 4 + 2.")) },
  ]),
  ...partie("4. Les échelles", [
    { titre: "Le plan de l'appartement", ...E("Sur un plan, 1 cm représente 2 m. Fais glisser.", plan1, but("Trouve la longueur réelle d'un couloir de **7 cm** sur le plan.", (s) => s.x === 7, { x: 7 }, "$7 \\times 2 = 14$ m.")) },
    { titre: "À toi", ...E("Sur une carte, 1 cm représente 5 km. Deux villes sont à 30 km l'une de l'autre.", null, nombre("À quelle distance sont-elles sur la carte ?", 6, "$30 \\div 5 = 6$ : il y a 6 fois 5 km, donc 6 cm.", { u: "cm", i: "Combien de fois 5 km dans 30 km ?" })) },
  ]),
];
export const defi = [E("**Défi.** 3 robots fabriquent 3 jouets en 3 minutes.", null, nombre("Combien de minutes mettent 6 robots pour fabriquer 6 jouets ?", 3, "Chaque robot fabrique un jouet en 3 minutes. 6 robots travaillent en même temps : 6 jouets en 3 minutes.", { u: "min", i: "Que fait **un seul** robot ?" }))];
export const fiche = {
  idee: "Deux grandeurs sont proportionnelles si, quand l'une double, l'autre double aussi.",
  cours: [["Retour à l'unité", "On divise pour trouver la valeur d'une unité, puis on multiplie."], ["Raccourcis", "On peut multiplier une colonne, ou additionner deux colonnes."], ["Échelle", "Les longueurs du plan sont proportionnelles aux longueurs réelles."]],
  methodes: [["5 cahiers coûtent 15 €, prix de 8 cahiers ?", ["Un cahier : $15 \\div 5 = 3$ €.", "8 cahiers : $8 \\times 3 = 24$ €."], ""]],
  pieges: [["Ajouter au lieu de multiplier.", "De 5 à 8 cahiers, on n'ajoute pas 3 € !"], ["Croire que tout est proportionnel.", "La taille et l'âge ne le sont pas."]],
  test: [["6 œufs pour 3 €. Prix de 10 œufs ?", "5 €"], ["1 cm pour 50 m. 4 cm ?", "200 m"], ["Abonnement fixe plus prix par film : proportionnel ?", "Non"]],
};
export const cartes = [
  methode("Le retour à l'unité", ["Je divise pour trouver la valeur d'UNE unité", "Je multiplie par le nombre voulu"]),
  formule("Comment vérifier que deux grandeurs sont proportionnelles ?", "Si l'une double, l'autre double. Si l'une triple, l'autre triple"),
  formule("Une situation non proportionnelle", "La taille et l'âge, ou un abonnement plus un prix par film"),
  formule("Que veut dire « 1 cm représente 5 km » ?", "Chaque centimètre du plan vaut 5 km en vrai : on multiplie par 5"),
];
export const retenir = ["Cherche d'abord la valeur pour un seul.", "Vérifie que doubler l'un double l'autre."];
export const labo = pates;
