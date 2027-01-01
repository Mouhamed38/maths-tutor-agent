import { E, choix, nombre, but, tri, pas, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { G, R, TRAIT, NOIR } from "./outils.js";


const jet = ["libre", { w: 360, h: 130, init: { p: 2, n: 1 }, curseurs: { p: { nom: "Jetons +1", min: 0, max: 8 }, n: { nom: "Jetons −1", min: 0, max: 8 } }, dessine: (sc, s, x) => { const k = Math.min(s.p, s.n); for (let i = 0; i < k; i++) sc.rect(24 + 39 * i, 10, 36, 106, "rgba(255,255,255,.05)", { rx: 16, stroke: TRAIT, "stroke-dasharray": "4 4" }); for (let i = 0; i < s.p; i++) { sc.rond(42 + 39 * i, 36, 15, G, { opacity: i < k ? .35 : 1 }); sc.txt(42 + 39 * i, 42, "+", NOIR, { "font-weight": 700, "font-size": 18 }); } for (let i = 0; i < s.n; i++) { sc.rond(42 + 39 * i, 90, 15, R, { opacity: i < k ? .35 : 1 }); sc.txt(42 + 39 * i, 96, "−", NOIR, { "font-weight": 700, "font-size": 18 }); } x.lire(`$(+${s.p}) + (-${s.n}) = \\mathbf{${s.p - s.n}}$`); } }];
const asc = (d, p) => ["droite", { min: -8, max: 8, grad: 1, pas: 1, etiq: (v) => (v % 2 ? "" : fr(v)), points: [{ nom: "départ", x: d, fixe: true }, { nom: "A", x: d }], ...p }];

export const intro = {
  pourquoi: "Tu gagnes 5 points, puis tu en perds 8. Où en es-tu ? Il fait 3 degrés et la température baisse de 7. Combien fait-il ? Ce sont des additions et des soustractions... avec des nombres négatifs.",
  savoir: ["additionner des nombres relatifs ;", "soustraire, en ajoutant l'opposé ;", "enchaîner plusieurs opérations."],
  avant: ["L'opposé de 5 est $-5$.", "Négatif : à gauche de zéro."],
};
export const etapes = [
  ...partie("1. Additionner", [
    { titre: "Gains et pertes", ...E("Un jeton vert vaut $+1$. Un jeton rouge vaut $-1$. Ensemble, un vert et un rouge s'**annulent**.", jet, but("Calcule $(+3) + (-5)$ avec les jetons.", (s) => s.p === 3 && s.n === 5, { p: 3, n: 5 }, "3 paires s'annulent, il reste 2 jetons rouges : $-2$.")) },
    { titre: "Deux pertes", ...E("Tu perds 4 points, puis encore 3 : $(-4) + (-3)$.", null, nombre("Combien cela fait-il ?", -7, "Deux pertes s'ajoutent : 7 de perdu, donc $-7$.")) },
    cours("La règle", "**Même signe** : on additionne les distances à zéro, on garde le signe.\n\n$(-4) + (-3) = -7$\n\n**Signes contraires** : on soustrait les distances à zéro, et on prend le signe de celui qui est le plus loin de zéro. Le plus fort gagne.\n\n$(+3) + (-5) = -2$"),
    { titre: "Quel signe ?", ...E("Cherche seulement qui gagne.", null, tri("Le résultat est-il positif ou négatif ?", ["Positif", "Négatif"], [["$(+9) + (-4)$", 0], ["$(-12) + (+5)$", 1], ["$(-6) + (-1)$", 1], ["$(-2) + (+20)$", 0]], "On compare les distances à zéro.")) },
  ]),
  ...partie("2. Soustraire", [
    { titre: "La température baisse", ...E("Il fait $2$ °C, et la température baisse de 5 degrés : $2 - 5$. Déplace A.", asc(2, { lecture: (s) => `On est à **${fr(s.A)}**` }), but("Place A au résultat de $2 - 5$.", (s) => s.A === -3, { A: -3 }, "On recule de 5 : $2 - 5 = -3$. C'est pareil que $2 + (-5)$.")) },
    { titre: "Enlever une dette", ...E("Tu as une dette de 3 €, soit $-3$. Un ami gentil **enlève** cette dette.", null, choix("Que se passe-t-il ?", ["C'est comme recevoir 3 €", "C'est comme perdre 3 €", "Rien ne change"], 0, "Soustraire $-3$, c'est **ajouter 3** : $0 - (-3) = 0 + 3 = 3$.")) },
    cours("La règle", "Soustraire un nombre, c'est **ajouter son opposé**.\n\n$7 - (+10) = 7 + (-10) = -3$\n\n$4 - (-6) = 4 + (+6) = 10$\n\nDeux signes moins côte à côte, $-(-6)$, deviennent un plus."),
    { titre: "À toi", ...E("", null, pas("Calcule $(-5) - (-8)$.", [["Transformer la soustraction", [["$(-5) + (+8)$", true], ["$(-5) + (-8)$", false, "On ajoute l'**opposé** de $-8$."], ["$(+5) + (+8)$", false, "Le premier nombre ne change pas."]], "Ajoute l'opposé."], ["Additionner", [["$3$", true], ["$-3$", false, "8 est plus loin de zéro que 5 : le signe est $+$."], ["$13$", false, "Signes contraires : on soustrait."]], "Calcule."]], "$(-5) - (-8) = 3$", "")) },
  ]),
  ...partie("3. Écrire plus simplement", [
    { titre: "Moins de parenthèses", ...E("$(-4) + (+9) - (+2)$ s'écrit plus simplement $-4 + 9 - 2$.", null, nombre("Combien vaut $-4 + 9 - 2$ ?", 3, "$-4 + 9 = 5$, puis $5 - 2 = 3$. De gauche à droite.")) },
    { titre: "Regrouper", ...E("$5 - 8 + 3 - 7 + 2$ : on peut regrouper les gains et les pertes.", null, nombre("Calcule.", -5, "Gains : $5 + 3 + 2 = 10$. Pertes : $8 + 7 = 15$. Bilan : $10 - 15 = -5$.", { i: "Additionne tous les gains, puis toutes les pertes." })) },
    { titre: "Un écart", ...E("À midi il fait 6 °C, la nuit $-4$ °C.", null, nombre("De combien de degrés la température a-t-elle baissé ?", 10, "$6 - (-4) = 6 + 4 = 10$. Un écart se calcule en soustrayant.", { u: "°C" })) },
  ]),
];
export const defi = [E("**Défi.** Complète : $-7 + \\ldots = 2$.", null, nombre("Quel nombre manque ?", 9, "Pour aller de $-7$ à $2$, on avance de 7 puis de 2. Ou : $2 - (-7) = 9$."))];
export const fiche = {
  idee: "Un gain et une perte s'annulent. Soustraire, c'est ajouter l'opposé.",
  cours: [["Même signe", "On additionne les distances à zéro et on garde le signe."], ["Signes contraires", "On soustrait, et le plus loin de zéro donne le signe."], ["Soustraire", "$a - b = a + (\\text{opposé de } b)$"]],
  methodes: [["Une longue suite", ["Transforme les soustractions en additions.", "Regroupe les positifs, puis les négatifs.", "Fais le bilan."], "$5 - 8 + 3 - 7 + 2 = 10 - 15 = -5$"]],
  pieges: [["$(-4) + (-3) = 7$", "Deux pertes : $-7$."], ["$4 - (-6) = -2$", "Enlever une dette : $4 + 6 = 10$."], ["$-5 + 3 = -8$", "Signes contraires : $-2$."]],
  test: [["$-6 + 2$ ?", "$-4$"], ["$3 - 9$ ?", "$-6$"], ["$-1 - (-5)$ ?", "4"]],
};
export const cartes = [
  formule("Additionner deux nombres de même signe", "J'additionne les distances à zéro et je garde le signe"),
  formule("Additionner deux nombres de signes contraires", "Je soustrais les distances à zéro ; le plus loin de zéro donne le signe"),
  formule("Soustraire un nombre relatif", "J'ajoute son opposé"),
  formule("$4 - (-6) =$ ?", "$4 + 6 = 10$"),
  methode("Calculer une longue suite de + et de −", ["Je regroupe les gains", "Je regroupe les pertes", "Je fais le bilan"]),
];
export const retenir = ["Même signe : on ajoute. Signes contraires : le plus fort gagne.", "Soustraire, c'est ajouter l'opposé."];
export const labo = jet;
