import { r, E, choix, nombre, but, tri, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";


export const intro = {
  pourquoi: r`$(x + 3)^2$, est-ce $x^2 + 9$ ? Non, et c'est l'erreur la plus fréquente du lycée. Avec un dessin, tu ne la feras plus jamais.`,
  savoir: ["développer $(a + b)(c + d)$ ;", "utiliser les trois identités remarquables ;", "factoriser avec elles."],
  avant: ["$k(a + b) = ka + kb$", "Réduire : $3x + 2x = 5x$.", r`$(3x)^2 = 9x^2$, car $3x \times 3x = 9x^2$.`],
};
export const etapes = [
  ...partie("1. La double distributivité", [
    { titre: "Un rectangle, quatre morceaux", ...E("Ce rectangle a pour côtés $x + 3$ et $x + 2$. Son aire est $(x + 3)(x + 2)$. Touche chaque case.", ["rectangle", { haut: [["x", 5], ["3", 3]], gauche: [["x", 5], ["2", 2]], cases: [["x²", "3x"], ["2x", "6"]], fin: "$x^2 + 3x + 2x + 6 = x^2 + 5x + 6$" }], but("Découvre les quatre aires.", (s) => s.vues.length === 4, { vues: ["00", "01", "10", "11"] }, "Quatre morceaux, donc quatre produits.")) },
    cours("La règle", "$$(a + b)(c + d) = ac + ad + bc + bd$$\n\nChaque terme de la première parenthèse multiplie chaque terme de la seconde : **quatre** produits, puis on réduit."),
    { titre: "Avec des moins", ...E("On garde le signe devant chaque terme. Le tableau aide à ne rien oublier : touche les cases.", ["rectangle", { haut: [["4x", 5], ["+5", 3]], gauche: [["3x", 4], ["−1", 2]], cases: [["12x²", "15x"], ["−4x", "−5"]], fin: "Il reste à réduire." }], choix("Développe et réduis $(3x - 1)(4x + 5)$.", ["$12x^2 + 11x - 5$", "$12x^2 - 5$", "$12x^2 + 19x - 5$"], 0, "$12x^2 + 15x - 4x - 5$, et $15x - 4x = 11x$.", { 1: "Il manque les deux produits croisés.", 2: "$15x - 4x$, pas $15x + 4x$." })) },
  ]),
  ...partie("2. Le carré d'une somme", [
    { titre: "Ce qui manque", ...E("Un carré de côté $a + b$. À l'intérieur, un carré d'aire $a^2$ et un autre d'aire $b^2$. Règle $a = 6$ et $b = 3$.", ["identite", {}], but("Combien vaut ce qui manque ?", (s) => s.a === 6 && s.b === 3, { a: 6, b: 3 }, r`Deux rectangles de 6 sur 3 : $2 \times 6 \times 3 = 36$. Les deux petits carrés ne remplissent **jamais** le grand.`)) },
    cours("Deux identités remarquables", "$$(a + b)^2 = a^2 + 2ab + b^2$$\n\n$$(a - b)^2 = a^2 - 2ab + b^2$$\n\nLe terme $2ab$ s'appelle le **double produit** : ce sont les deux rectangles. Avec un moins, seul le double produit devient négatif. $b^2$ reste positif."),
    exemple("Sans se perdre", "Développons $(3x + 5)^2$.", [["$a = 3x$ et $b = 5$", "On repère qui joue le rôle de $a$ et de $b$."], ["$a^2 = (3x)^2 = 9x^2$", "Le 3 est aussi au carré."], [r`$2ab = 2 \times 3x \times 5 = 30x$`, "Le double produit."], ["$b^2 = 25$", "Le dernier carré."], ["$9x^2 + 30x + 25$", "On assemble."]]),
    { titre: "À toi", ...E("", null, choix("Développe $(2x - 7)^2$.", ["$4x^2 - 28x + 49$", "$4x^2 - 28x - 49$", "$4x^2 - 49$", "$2x^2 - 28x + 49$"], 0, r`$(2x)^2 - 2 \times 2x \times 7 + 7^2$.`, { 1: "$b^2$ est toujours positif.", 2: "Il manque le double produit.", 3: "$(2x)^2 = 4x^2$." })) },
  ]),
  ...partie("3. La différence de deux carrés", [
    { titre: "Un puzzle", ...E("Un grand carré de côté $a$, auquel on a enlevé un petit carré de côté $b$. Il reste une aire $a^2 - b^2$. Déplace le morceau bleu.", ["identite", { type: "difference", init: { a: 7, b: 2 } }], but("Transforme la figure en un vrai rectangle.", (s) => s.g === 100, { g: 100 }, "Le rectangle a pour côtés $a + b$ et $a - b$, et aucune aire n'a été perdue.", "Pousse le morceau jusqu'au bout.")) },
    cours("La troisième identité", "$$(a + b)(a - b) = a^2 - b^2$$\n\nPas de double produit, car les deux produits croisés $-ab$ et $+ab$ s'annulent.\n\nExemple : $(x + 5)(x - 5) = x^2 - 25$."),
    { titre: "Les trois ensemble", ...E("", null, paires("Associe chaque produit à sa forme développée.", [["$(4x+3)(4x-3)$", "$16x^2 - 9$"], ["$(x+3)^2$", "$x^2 + 6x + 9$"], ["$(x-3)^2$", "$x^2 - 6x + 9$"], ["$(x+3)(x-3)$", "$x^2 - 9$"]], "Même signe : un carré, avec un double produit. Signes opposés : une différence de deux carrés.")) },
  ]),
  ...partie("4. Factoriser", [
    exemple("Reconnaître une différence de carrés", "Factorisons $x^2 - 36$.", [["Facteur commun ? Non", "C'est toujours la première question."], ["$x^2 - 36 = x^2 - 6^2$", "Deux carrés séparés par un **moins**."], ["$= (x + 6)(x - 6)$", "On applique la troisième identité à l'envers."]]),
    { titre: "Trois termes", ...E("Avec trois termes, on cherche un carré : $a^2 - 2ab + b^2$.", null, pas("Factorise $4x^2 - 20x + 25$.", [["$4x^2$ et $25$", [["Ce sont les carrés de $2x$ et de $5$", true], ["Ce sont les carrés de $4x$ et de $25$", false, r`$(4x)^2 = 16x^2$. On cherche les racines.`]], "Que valent $a$ et $b$ ?"], [r`$2ab = 2 \times 2x \times 5 = 20x$`, [["C'est bien le terme du milieu : $(2x - 5)^2$", true], ["$(2x + 5)^2$", false, "Le terme du milieu est négatif."]], "Vérifie le double produit et conclus."]], "$(2x - 5)^2$", "")) },
    { titre: "Quelle stratégie ?", ...E("", null, tri("Comment factoriser ?", ["Facteur commun", "Identité remarquable", "Impossible"], [["$7x^2 + 3x$", 0], ["$x^2 - 36$", 1], ["$x^2 + 36$", 2], ["$5x + 10$", 0], ["$x^2 + 2x + 1$", 1]], "$x^2 + 36$ est une **somme** de deux carrés : elle ne se factorise pas.")) },
  ]),
];
export const defi = [
  E("**Défi.** Sans calculatrice.", null, nombre("Combien vaut $101^2$ ?", 10201, r`$(100 + 1)^2 = 10\,000 + 200 + 1 = 10\,201$.`, { i: "$101 = 100 + 1$." })),
  E("**Défi.** Ici, $a = x + 4$ et $b = 3$.", null, choix("Factorise $(x+4)^2 - 9$.", ["$(x+7)(x+1)$", "$(x+4)(x-5)$", "$(x+7)(x-1)$"], 0, "$(x + 4 + 3)(x + 4 - 3)$.", { 2: "$4 - 3 = +1$." })),
];
export const fiche = {
  idee: "Développer, c'est découper un rectangle en morceaux. Factoriser, c'est le recoller.",
  cours: [["Double distributivité", "$(a + b)(c + d) = ac + ad + bc + bd$"], ["Identités remarquables", "$(a+b)^2 = a^2 + 2ab + b^2$\n\n$(a-b)^2 = a^2 - 2ab + b^2$\n\n$(a+b)(a-b) = a^2 - b^2$"]],
  methodes: [["Développer un carré", ["Repère $a$ et $b$.", "Écris $a^2$, puis le double produit $2ab$, puis $b^2$."], "$(3x + 5)^2 = 9x^2 + 30x + 25$"],
    ["Factoriser", ["Cherche d'abord un facteur commun.", "Deux carrés avec un moins : $(a + b)(a - b)$.", "Trois termes : cherche $(a + b)^2$ ou $(a - b)^2$, et vérifie $2ab$."], "$x^2 - 36 = (x + 6)(x - 6)$ et $4x^2 - 20x + 25 = (2x - 5)^2$"]],
  pieges: [["$(x + 3)^2 = x^2 + 9$", "$x^2 + 6x + 9$ : n'oublie pas le double produit."], ["$(3x)^2 = 3x^2$", "$9x^2$"], ["$(x - 3)^2$ finit par $-9$.", "Un carré est positif : $+9$."], ["Factoriser $x^2 + 36$.", "Impossible : c'est une somme."]],
  test: [["Développe $(x + 4)(x - 2)$.", "$x^2 + 2x - 8$"], ["Développe $(5x - 1)^2$.", "$25x^2 - 10x + 1$"], ["Factorise $9x^2 - 16$.", "$(3x + 4)(3x - 4)$"], ["Factorise $x^2 + 10x + 25$.", "$(x + 5)^2$"]],
};
export const cartes = [
  formule("$(a + b)^2$", "$a^2 + 2ab + b^2$"),
  formule("$(a - b)^2$", "$a^2 - 2ab + b^2$"),
  formule("$(a + b)(a - b)$", "$a^2 - b^2$"),
  formule("$(a + b)(c + d)$", "$ac + ad + bc + bd$"),
  methode("Factoriser une expression", ["Je cherche un facteur commun", "Sinon, deux carrés avec un moins : $(a+b)(a-b)$", "Trois termes : $(a+b)^2$ ou $(a-b)^2$, je vérifie $2ab$"]),
  formule("$(x + 3)^2$ : développe sans piège", "$x^2 + 6x + 9$"),
];
export const retenir = [r`$(a+b)^2 = a^2 + 2ab + b^2$`, r`$(a-b)^2 = a^2 - 2ab + b^2$`, r`$(a+b)(a-b) = a^2 - b^2$`];
export const labo = ["identite", {}];
