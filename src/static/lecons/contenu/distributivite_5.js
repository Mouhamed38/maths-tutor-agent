import { E, choix, nombre, but, paires, partie, exemple, cours, formule, methode } from "../dsl.js";
import { V, B, O } from "./outils.js";


const rect = ["libre", { w: 360, h: 170, init: { k: 3, b: 2, c: 0 }, curseurs: { k: { nom: "Hauteur $k$", min: 1, max: 5 }, b: { nom: "Largeur ajoutée", min: 1, max: 6 }, c: { nom: "Couper", min: 0, max: 1, fmt: (v) => (v ? "en deux" : "non") } }, dessine: (sc, s, x) => { const e = 24, h = s.k * 26, g = s.c ? 22 : 0, o = 180 - (10 * e - 0 + (s.b - 3) * e + g) / 2 + 10; sc.rect(o, 24, 5 * e, h, V, { rx: 3 }); sc.rect(o + 5 * e + g, 24, s.b * e, h, O, { rx: 3 }); sc.txt(o + 2.5 * e, 17, "10", V, { "font-weight": 700 }); sc.txt(o + 5 * e + g + s.b * e / 2, 17, s.b, O, { "font-weight": 700 }); sc.txt(o - 12, 29 + h / 2, s.k, B, { "font-weight": 700 }); x.lire(s.c ? `$${s.k} \\times 10 + ${s.k} \\times ${s.b} = ${10 * s.k} + ${s.k * s.b} = \\mathbf{${s.k * (10 + s.b)}}$` : `$${s.k} \\times (10 + ${s.b}) = ${s.k} \\times ${10 + s.b} = \\mathbf{${s.k * (10 + s.b)}}$`); } }];

export const intro = {
  pourquoi: "Tu achètes 3 menus. Dans chaque menu : un burger et une boisson. Tu peux payer menu par menu, ou tous les burgers puis toutes les boissons. Le total est le même ! Cette idée toute simple permet de calculer très vite de tête.",
  savoir: ["développer : distribuer une multiplication ;", "factoriser : retrouver ce qui est commun ;", "calculer malin."],
  avant: ["Les priorités : la parenthèse d'abord.", "$3 \\times x = 3x$"],
};
export const etapes = [
  ...partie("1. Deux façons de compter", [
    { titre: "Couper un rectangle", ...E("L'aire du grand rectangle, c'est $3 \\times 12$. On le coupe en deux.", rect, but("Coupe un rectangle de hauteur **4** et de largeur $10 + 3$.", (s) => s.k === 4 && s.b === 3 && s.c === 1, { k: 4, b: 3, c: 1 }, "$4 \\times 13 = 4 \\times 10 + 4 \\times 3 = 52$. L'aire totale n'a pas changé.")) },
    cours("La distributivité", "$$k \\times (a + b) = k \\times a + k \\times b$$\n\nLe $k$ est **distribué** à chaque terme de la parenthèse, comme on distribue des cartes : tout le monde en reçoit.\n\nAvec un moins, c'est pareil :\n\n$$k \\times (a - b) = k \\times a - k \\times b$$"),
    { titre: "Tout le monde en reçoit", ...E("Nino écrit : $5 \\times (x + 2) = 5x + 2$.", null, choix("Que penses-tu de son calcul ?", ["Faux : le 2 doit aussi être multiplié par 5", "Juste", "Faux : on trouve $7x$"], 0, "$5 \\times (x + 2) = 5x + 10$. 5 menus, ce sont 5 burgers **et** 5 boissons.")) },
  ]),
  ...partie("2. Calculer de tête", [
    exemple("Des nombres presque ronds", "$7 \\times 99$", [["$7 \\times (100 - 1)$", "99 est tout près de 100."], ["$7 \\times 100 - 7 \\times 1$", "On distribue le 7."], ["$700 - 7 = 693$", "Facile de tête !"]]),
    { titre: "À toi", ...E("Pense à $102 = 100 + 2$.", null, nombre("$6 \\times 102$", 612, "$6 \\times 100 + 6 \\times 2 = 600 + 12$.")) },
    { titre: "Dans l'autre sens", ...E("$8 \\times 37 + 8 \\times 63$ : le 8 est partout.", null, nombre("Calcule de tête.", 800, "$8 \\times (37 + 63) = 8 \\times 100 = 800$. On a regroupé, on n'a rien calculé de compliqué.", { i: "Combien font $37 + 63$ ?" })) },
  ]),
  ...partie("3. Avec des lettres", [
    cours("Développer et factoriser", "**Développer** : enlever la parenthèse en distribuant.\n\n$3(x + 4) = 3x + 12$\n\n**Factoriser** : faire l'inverse, sortir ce qui est commun.\n\n$5x + 5 \\times 3 = 5(x + 3)$"),
    { titre: "Développe", ...E("", null, paires("Associe.", [["$2(x + 5)$", "$2x + 10$"], ["$5(x - 2)$", "$5x - 10$"], ["$10(x + 1)$", "$10x + 10$"], ["$2(x - 5)$", "$2x - 10$"]], "Le nombre devant multiplie les deux termes.")) },
    { titre: "Factorise", ...E("$6x + 18$ : on remarque que $18 = 6 \\times 3$.", null, choix("Quelle est la forme factorisée ?", ["$6(x + 3)$", "$6(x + 18)$", "$24x$"], 0, "$6 \\times x + 6 \\times 3 = 6(x + 3)$. On vérifie en développant.")) },
    { titre: "Réduire", ...E("$7x + 2x$, c'est $(7 + 2) \\times x$.", null, choix("$7x - 2x + x =$ ?", ["$6x$", "$5x$", "$6$"], 0, "$(7 - 2 + 1)x = 6x$. Un $x$ tout seul compte pour $1x$.", { 1: "N'oublie pas le dernier $x$." })) },
  ]),
];
export const defi = [E("**Défi.** Utilise $25 = 100 \\div 4$, ou découpe malin.", null, nombre("Calcule de tête $12 \\times 25$.", 300, "$10 \\times 25 + 2 \\times 25 = 250 + 50 = 300$."))];
export const fiche = {
  idee: "Multiplier une somme, c'est multiplier chaque morceau.",
  cours: [["Développer", "$k(a + b) = ka + kb$ et $k(a - b) = ka - kb$"], ["Factoriser", "$ka + kb = k(a + b)$"], ["Réduire", "$7x + 2x = 9x$"]],
  methodes: [["Calculer $7 \\times 99$", ["$99 = 100 - 1$", "$7 \\times 100 - 7 \\times 1$", "$693$"], ""], ["Factoriser $6x + 18$", ["Cherche le nombre commun : $18 = 6 \\times 3$.", "Mets-le devant la parenthèse.", "Vérifie en développant."], "$6(x + 3)$"]],
  pieges: [["$5(x + 2) = 5x + 2$", "$5x + 10$ : le 5 multiplie aussi le 2."], ["Distribuer dans $5 \\times (x \\times 2)$.", "C'est une multiplication : $10x$, pas de distribution."]],
  test: [["Développe $4(x + 3)$.", "$4x + 12$"], ["$13 \\times 7 + 13 \\times 3$ ?", "130"], ["Factorise $2x + 8$.", "$2(x + 4)$"]],
};
export const cartes = [
  formule("Développer $k(a + b)$ et $k(a - b)$", "$ka + kb$\n$ka - kb$"),
  formule("Factoriser $ka + kb$", "$k(a + b)$"),
  methode("Calculer de tête $7 \\times 99$", ["$7 \\times (100 - 1)$", "$700 - 7 = 693$"]),
  formule("$5(x + 2) =$ ?", "$5x + 10$ : le 5 multiplie les deux"),
];
export const retenir = ["On distribue à chaque terme.", "Factoriser, c'est l'inverse de développer.", "Très utile pour calculer de tête."];
export const labo = rect;
