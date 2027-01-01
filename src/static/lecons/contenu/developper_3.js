import { E, choix, nombre, but, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { plus, cases } from "./outils.js";


const rec = ["rectangle", { haut: [["x", 5], ["3", 3]], gauche: [["x", 5], ["2", 2]], cases: [["x²", "3x"], ["2x", "6"]], fin: "$(x + 2)(x + 3) = x^2 + 5x + 6$" }];
const moins = ["rectangle", { haut: [["3x", 5], ["+1", 2]], gauche: [["2x", 4], ["−5", 2]], cases: [["6x²", "+2x"], ["−15x", "−5"]], fin: "$6x^2 + 2x - 15x - 5$" }];
const car = ["identite", {}];

export const intro = {
  pourquoi: "Un jardin carré de côté $x$ est agrandi : 3 m dans un sens, 2 m dans l'autre. Quelle est sa nouvelle aire ? Tu vas voir qu'il suffit de découper le jardin en quatre morceaux.",
  savoir: ["développer $(a + b)(c + d)$ ;", "gérer les signes moins ;", "développer un carré sans te tromper ;", "utiliser $(a + b)(a - b)$."],
  avant: ["$k(a + b) = ka + kb$.", "$x \\times x = x^2$.", "$3x + 2x = 5x$, mais $3x + 2$ ne se réduit pas."],
};
export const etapes = [
  ...partie("1. Le jardin en quatre morceaux", [
    { titre: "Découper", ...E("Le jardin mesure $(x + 3)$ sur $(x + 2)$. Touche chaque morceau pour voir son aire.", rec, but("Découvre les **quatre** aires.", (s) => s.vues.length === 4, { vues: ["00", "01", "10", "11"] }, "$x^2 + 3x + 2x + 6$. Les deux morceaux en $x$ s'ajoutent : $x^2 + 5x + 6$.")) },
    cours("La double distributivité", "Chaque terme de la première parenthèse multiplie chaque terme de la deuxième : **4 produits**.\n\n$$(a + b)(c + d) = ac + ad + bc + bd$$\n\n**Développer**, c'est transformer un produit en somme. **Réduire**, c'est regrouper ce qui se ressemble."),
    exemple("Pas à pas", "Développer et réduire $(2x + 1)(x + 4)$.", [["$2x \\times x = 2x^2$", "Premier produit."], ["$2x \\times 4 = 8x$", "Deuxième."], ["$1 \\times x = x$ et $1 \\times 4 = 4$", "Les deux derniers."], ["$2x^2 + 8x + x + 4 = 2x^2 + 9x + 4$", "On réduit : $8x + x = 9x$."]]),
    { titre: "À toi", ...E("", null, choix("Développe et réduis $(x + 5)(x + 2)$.", ["$x^2 + 7x + 10$", "$x^2 + 10$", "$x^2 + 10x + 7$", "$2x + 7$"], 0, "$x^2 + 2x + 5x + 10$.", { 1: "Il manque les deux produits croisés : $2x$ et $5x$." })) },
  ]),
  ...partie("2. Avec des moins", [
    { titre: "Le signe voyage avec son nombre", ...E("$2x - 5$, c'est $2x + (-5)$. On colle le signe au nombre.", moins, pas("Développe $(2x - 5)(3x + 1)$.", [["$2x \\times 3x$", [["$6x^2$", true], ["$6x$", false, "$x \\times x = x^2$."]], "Premier produit."], ["$-5 \\times 3x$", [["$-15x$", true], ["$+15x$", false, "Moins par plus : moins."]], "Attention au signe."], ["Réduire $2x - 15x$", [["$-13x$", true], ["$-17x$", false, "$2 - 15 = -13$."]], "Regroupe."]], "$6x^2 - 13x - 5$", "")) },
    { titre: "Deux moins", ...E("", null, choix("$(x - 3)(x - 4) = ?$", ["$x^2 - 7x + 12$", "$x^2 - 7x - 12$", "$x^2 + 12$", "$x^2 - x + 12$"], 0, "$-4x - 3x = -7x$, et $(-3) \\times (-4) = +12$.", { 1: "Moins par moins donne plus." })) },
  ]),
  ...partie("3. Les cas qui reviennent souvent", [
    { titre: "Le carré", ...E("$(a + b)^2$ est l'aire d'un grand carré. Les deux petits carrés $a^2$ et $b^2$ ne suffisent pas à le remplir.", car, but("Règle $a = 7$ et $b = 2$ et regarde ce qui manque.", (s) => s.a === 7 && s.b === 2, { a: 7, b: 2 }, "$81 = 49 + 4 + 28$. Il manque **deux** rectangles de 7 sur 2.")) },
    cours("Trois identités", "$(a + b)^2 = a^2 + 2ab + b^2$\n\n$(a - b)^2 = a^2 - 2ab + b^2$\n\n$(a + b)(a - b) = a^2 - b^2$\n\nLa troisième est magique : les deux produits croisés **s'annulent**. Exemple : $(x + 3)(x - 3) = x^2 - 3x + 3x - 9 = x^2 - 9$.\n\nSi tu oublies une formule, écris le carré comme un produit : $(x + 4)^2 = (x + 4)(x + 4)$."),
    { titre: "Associer", ...E("", null, paires("Trouve la forme développée.", [["$(x + 5)^2$", "$x^2 + 10x + 25$"], ["$(x - 5)^2$", "$x^2 - 10x + 25$"], ["$(x + 5)(x - 5)$", "$x^2 - 25$"]], "Le terme du milieu : $2 \\times x \\times 5 = 10x$.")) },
    { titre: "Calcul mental", ...E("$(a + b)(a - b) = a^2 - b^2$ sert aussi pour calculer vite.", null, nombre("Combien font $21 \\times 19$ ?", 399, "$(20 + 1)(20 - 1) = 20^2 - 1^2 = 400 - 1$.", { i: "21 = 20 + 1 et 19 = 20 - 1." })) },
  ]),
];
export const defi = [E("**Défi.** Choisis un nombre entier. Calcule son carré. Calcule aussi le produit du nombre d'avant par le nombre d'après.", null, choix("De combien le carré dépasse-t-il le produit ?", ["Toujours 1", "Toujours 2", "Cela dépend du nombre"], 0, "$(n - 1)(n + 1) = n^2 - 1$. Par exemple $7 \\times 7 = 49$ et $6 \\times 8 = 48$."))];
export const fiche = {
  idee: "Développer, c'est découper un rectangle en quatre morceaux.",
  cours: [["Double distributivité", "$(a + b)(c + d) = ac + ad + bc + bd$"], ["Carrés", "$(a + b)^2 = a^2 + 2ab + b^2$, $(a - b)^2 = a^2 - 2ab + b^2$"], ["Différence de deux carrés", "$(a + b)(a - b) = a^2 - b^2$"]],
  methodes: [["Développer et réduire", ["Écris les 4 produits, avec leur signe.", "Regroupe les $x^2$, les $x$, les nombres."], "$(2x - 5)(3x + 1) = 6x^2 - 13x - 5$"]],
  pieges: [["$(x + 3)^2 = x^2 + 9$", "Il manque $6x$."], ["Oublier le signe moins.", "Colle le signe à son nombre."], ["$2x \\times 3x = 6x$", "$6x^2$"]],
  test: [["$(x + 1)(x + 6)$ ?", "$x^2 + 7x + 6$"], ["$(x - 2)^2$ ?", "$x^2 - 4x + 4$"], ["$(2x + 1)(2x - 1)$ ?", "$4x^2 - 1$"]],
};
export const cartes = [
  formule("$(a + b)(c + d) = ?$", "$ac + ad + bc + bd$"),
  formule("$(a + b)^2 = ?$", "$a^2 + 2ab + b^2$"),
  formule("$(a - b)^2 = ?$", "$a^2 - 2ab + b^2$"),
  formule("$(a + b)(a - b) = ?$", "$a^2 - b^2$"),
  methode("Développer une expression avec des moins", ["Je colle chaque signe à son nombre", "J'écris les 4 produits", "Je réduis"]),
];
export const retenir = ["Quatre produits, puis on réduit.", "$(a + b)^2$ n'est pas $a^2 + b^2$.", "$(a + b)(a - b) = a^2 - b^2$"];
export const labo = rec;
