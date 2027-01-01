import { E, choix, nombre, but, tri, paires, pas, partie, cours, formule } from "../dsl.js";
import { fr } from "../base.js";
import { V, O, DOUX, TRAIT, ENCRE } from "./outils.js";


const film = ["libre", { w: 360, h: 130, init: { v: 3, t: 2 }, curseurs: { v: { nom: "Vitesse", min: -3, max: 3, fmt: (v) => fr(v) + " m/s" }, t: { nom: "Temps", min: -4, max: 4, fmt: (v) => fr(v) + " s" } }, dessine: (sc, s, x) => { const X = (v) => 180 + 13 * v, p = s.v * s.t; sc.seg(12, 80, 348, 80, TRAIT, { "stroke-width": 2 }); for (let i = -12; i <= 12; i += 3) { sc.seg(X(i), 75, X(i), 85, TRAIT); sc.txt(X(i), 102, fr(i), i ? DOUX : O, { "font-size": 11 }); } sc.rond(X(0), 80, 4, O); const u = X(p); sc.rect(u - 15, 52, 30, 16, V, { rx: 5 }); sc.rond(u - 8, 71, 5, ENCRE); sc.rond(u + 8, 71, 5, ENCRE); if (s.v) { const d = s.v > 0 ? 1 : -1; sc.seg(u, 40, u + 20 * d, 40, O, { "stroke-width": 3 }); sc.poly([[u + 28 * d, 40], [u + 18 * d, 34], [u + 18 * d, 46]], O); } x.lire(`$(${fr(s.v)}) \\times (${fr(s.t)}) = \\mathbf{${fr(p || 0)}}$<br>${s.t < 0 ? `Il y a ${-s.t} s` : s.t ? `Dans ${s.t} s` : "Maintenant"}, la voiture ${s.t < 0 ? "était" : "est"} à ${fr(p || 0)} m`); } }];

export const intro = {
  pourquoi: "Moins par moins donne plus. Tout le monde connaît la phrase, mais presque personne ne sait pourquoi ! Avec une voiture filmée, qu'on regarde à l'endroit puis à l'envers, tu vas le voir de tes yeux.",
  savoir: ["multiplier et diviser des nombres relatifs ;", "trouver le signe d'un long produit ;", "calculer avec les priorités."],
  avant: ["Additionner et soustraire des relatifs.", "L'opposé de 5 est $-5$."],
};
export const etapes = [
  ...partie("1. Pourquoi moins par moins donne plus", [
    { titre: "La voiture", ...E("La voiture passe au point 0 **maintenant**. Une vitesse négative veut dire : elle va vers la gauche. Un temps négatif veut dire : on regarde **avant**.", film, but("La voiture roule à $-3$ m/s. Où était-elle il y a **4 secondes** (temps $-4$) ?", (s) => s.v === -3 && s.t === -4, { v: -3, t: -4 }, "Elle va vers la gauche, donc avant elle était **à droite** : à $+12$. Voilà pourquoi $(-3) \\times (-4) = 12$.")) },
    { titre: "Les quatre cas", ...E("Sers-toi de la voiture si besoin.", film, paires("Associe.", [["$3 \\times 2$", "$6$"], ["$(-3) \\times 2$", "$-6$"], ["$(-3) \\times (-3)$", "$9$"], ["$3 \\times (-3)$", "$-9$"]], "Un seul signe moins : résultat négatif. Deux signes moins : résultat positif.")) },
    cours("La règle des signes", "On multiplie les distances à zéro, puis on cherche le signe.\n\n**Même signe** : le produit est **positif**.\n\n**Signes contraires** : le produit est **négatif**.\n\nPour la division, c'est exactement la même règle.\n\nAttention : cette règle ne concerne **pas** les additions. $-3 - 4 = -7$."),
  ]),
  ...partie("2. Multiplier et diviser", [
    { titre: "À toi", ...E("", null, nombre("$(-7) \\times 6$", -42, "Signes contraires : négatif. $7 \\times 6 = 42$.")) },
    { titre: "Diviser", ...E("", null, nombre("$(-45) \\div (-9)$", 5, "Même signe : positif. On vérifie : $5 \\times (-9) = -45$.")) },
    { titre: "Addition ou multiplication ?", ...E("Le piège numéro un : mélanger les deux règles.", null, tri("Le résultat est-il positif ou négatif ?", ["Positif", "Négatif"], [["$(-5) \\times (-2)$", 0], ["$-5 - 2$", 1], ["$(-5) + (-2)$", 1], ["$(-10) \\div (-2)$", 0], ["$-5 + 2$", 1]], "Deux dettes ajoutées font une plus grosse dette : $-7$. La règle des signes, c'est seulement pour × et ÷.")) },
  ]),
  ...partie("3. De longs calculs", [
    { titre: "Compter les moins", ...E("$(-1) \\times (-2) \\times (-3) \\times 4$ : on ne regarde que les signes moins. Ils s'annulent par paires.", null, choix("Quel est le signe du résultat ?", ["Négatif", "Positif"], 0, "3 signes moins : une paire s'annule, il en reste un. Le produit vaut $-24$.")) },
    cours("La règle du nombre de moins", "Nombre de facteurs négatifs **pair** : produit positif.\n\nNombre de facteurs négatifs **impair** : produit négatif.\n\nEt si l'un des facteurs est 0, le produit vaut 0."),
    { titre: "Avec les priorités", ...E("", null, pas("Calcule $5 - 3 \\times (-4)$.", [["Par quoi commencer ?", [["$3 \\times (-4) = -12$", true], ["$5 - 3 = 2$", false, "La multiplication est prioritaire."]], "Choisis."], ["$5 - (-12)$", [["$5 + 12 = 17$", true], ["$5 - 12 = -7$", false, "Soustraire $-12$, c'est ajouter 12."]], "Termine."]], "$5 - 3 \\times (-4) = 17$", "")) },
    { titre: "Un carré de négatif", ...E("$(-5)^2 = (-5) \\times (-5)$. Mais dans $-5^2$, seul 5 est au carré.", null, paires("Associe.", [["$(-5)^2$", "$25$"], ["$-5^2$", "$-25$"], ["$(-2)^3$", "$-8$"]], "Les parenthèses changent tout. $(-2)^3$ : trois facteurs négatifs.")) },
  ]),
];
export const defi = [E("**Défi.** Je pense à deux nombres entiers relatifs. Leur produit est $12$, leur somme est $-7$.", null, choix("Quels sont ces nombres ?", ["$-3$ et $-4$", "$3$ et $4$", "$-2$ et $-6$", "$3$ et $-4$"], 0, "$(-3) \\times (-4) = 12$ et $-3 + (-4) = -7$."))];
export const fiche = {
  idee: "Pour × et ÷ : même signe, positif ; signes contraires, négatif.",
  cours: [["Produit, quotient", "Même signe : $+$. Signes contraires : $-$."], ["Plusieurs facteurs", "Nombre pair de moins : positif. Impair : négatif."], ["Carré", "$(-5)^2 = 25$, mais $-5^2 = -25$"]],
  methodes: [["Calculer un produit", ["Compte les signes moins.", "Écris le signe.", "Multiplie les distances à zéro."], "$(-1)(-2)(-3) \\times 4 = -24$"]],
  pieges: [["$-3 - 4 = +7$", "C'est une addition de dettes : $-7$."], ["$-5^2 = 25$", "$-25$ : il n'y a pas de parenthèses."]],
  test: [["$(-8) \\times (-5)$ ?", "40"], ["$36 \\div (-4)$ ?", "$-9$"], ["$2 - 5 \\times 3$ ?", "$-13$"]],
};
export const cartes = [
  formule("Règle des signes pour × et ÷", "Même signe : positif\nSignes contraires : négatif"),
  formule("Signe d'un produit de plusieurs facteurs", "Nombre de facteurs négatifs pair : positif\nImpair : négatif"),
  formule("$(-5)^2$ et $-5^2$", "$25$ et $-25$"),
  formule("$-3 - 4 =$ ?", "$-7$ : la règle des signes ne sert pas pour une addition"),
];
export const retenir = ["Même signe : plus. Signes contraires : moins.", "Cette règle est pour × et ÷ seulement.", "On compte les moins."];
export const labo = film;
