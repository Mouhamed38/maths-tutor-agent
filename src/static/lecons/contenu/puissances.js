import { r, E, choix, nombre, but, tri, paires, partie, cours, formule } from "../dsl.js";


export const intro = {
  pourquoi: r`Une bactérie se divise en deux toutes les heures. Après 20 heures, il y en a $2 \times 2 \times 2 \times \dots$, vingt fois. Les **puissances** servent à écrire et à calculer ces longues multiplications.`,
  savoir: ["comprendre $a^n$, $a^0$ et $a^{-n}$ ;", "multiplier et diviser des puissances ;", "retrouver les règles en comptant, sans les apprendre bêtement."],
  avant: ["Simplifier une fraction en barrant un facteur en haut et en bas."],
};
export const etapes = [
  ...partie("1. Compter les facteurs", [
    cours("Une écriture courte", r`$$2^5 = 2 \times 2 \times 2 \times 2 \times 2 = 32$$` + "\n\nLe petit nombre en haut, l'**exposant**, compte combien de fois on écrit 2. On lit « 2 puissance 5 ».\n\nAttention : $2^5$ n'est pas $2 \\times 5$.\n\nEt $a$ tout seul, c'est $a^1$."),
    { titre: "À toi", ...E("", null, choix("Combien vaut $3^4$ ?", ["81", "12", "64"], 0, r`$3 \times 3 = 9$, puis $9 \times 3 = 27$, puis $27 \times 3 = 81$.`, { 1: "$3 \\times 4 = 12$ : ce n'est pas une puissance.", 2: "Ça, c'est $4^3$." })) },
    { titre: "Multiplier", ...E("Mets côte à côte les facteurs de $3^n$ et ceux de $3^p$, et compte-les.", ["facteurs", { init: { n: 1, p: 1 }, base: "3" }], but("Construis $3^2 \\times 3^5$.", (s) => s.n === 2 && s.p === 5, { n: 2, p: 5 }, "$2 + 5 = 7$ facteurs, donc $3^2 \\times 3^5 = 3^7$. On **additionne** les exposants, et la base reste 3.")) },
    E(r`La règle : $a^n \times a^p = a^{n + p}$.`, null, choix("Que vaut $5^3 \\times 5$ ?", ["$5^4$", "$5^3$", "$25^3$", "$25^4$"], 0, "$5$, c'est $5^1$ : $3 + 1 = 4$ facteurs.", { 1: "Le 5 tout seul compte pour un facteur.", 2: "La base ne change pas." })),
  ]),
  ...partie("2. Diviser", [
    { titre: "Barrer des paires", ...E(r`$\dfrac{a^5}{a^2}$ : il y a 5 facteurs en haut et 2 en bas. Chaque paire $\dfrac{a}{a}$ vaut 1 et disparaît. Touche la fraction pour les barrer.`, ["facteurs", { quotient: true, init: { n: 5, p: 2 } }], but("Barre toutes les paires.", (s) => s.n === 5 && s.p === 2 && s.barres === 2, { n: 5, p: 2, barres: 2 }, r`Il reste $5 - 2 = 3$ facteurs : $\dfrac{a^5}{a^2} = a^3$. On **soustrait** les exposants.`, "Garde 5 facteurs en haut et 2 en bas, puis touche la fraction.")) },
    { titre: "Et s'il y en a plus en bas ?", ...E("", ["facteurs", { quotient: true, init: { n: 2, p: 5 } }], but(r`Simplifie $\dfrac{a^2}{a^5}$ jusqu'au bout.`, (s) => s.n === 2 && s.p === 5 && s.barres === 2, { n: 2, p: 5, barres: 2 }, r`Il reste trois facteurs **en bas** : $\dfrac{1}{a^3}$. Or la règle donne $a^{2 - 5} = a^{-3}$. Donc $a^{-3} = \dfrac{1}{a^3}$.`)) },
    cours("Les exposants négatifs", r`$$a^{-n} = \dfrac{1}{a^n}$$` + "\n\n" + r`Un exposant négatif donne un **inverse**, pas un nombre négatif. $2^{-3} = \dfrac{1}{2^3} = \dfrac{1}{8}$, c'est positif.` + "\n\nEt $a^0 = 1$ : quand on enlève autant de facteurs qu'il y en a, il reste 1."),
    { titre: "L'escalier", ...E("Une marche à droite : on multiplie par la base. Une marche à gauche : on divise. Descends jusqu'à 0, puis continue.", ["escalier", { init: { n: 3, base: 2 } }], but("Trouve $5^{-2}$ sur l'escalier.", (s) => s.base === 5 && s.n === -2, { base: 5, n: -2 }, r`$5^{-2} = \dfrac{1}{5^2} = \dfrac{1}{25}$.`, "Choisis d'abord la base 5.")) },
    E("", null, tri("Range chaque nombre.", ["Vaut 1", "Entre 0 et 1", "Plus grand que 1"], [["$13^0$", 0], ["$3^{-2}$", 1], ["$2^4$", 2], ["$10^{-1}$", 1], ["$7^1$", 2]], r`$3^{-2} = \dfrac{1}{9}$ et $10^{-1} = 0,1$.`)),
  ]),
  ...partie("3. Puissance de puissance", [
    { titre: "Des paquets", ...E(r`$\left(7^6\right)^4$, ce sont 4 paquets de 6 facteurs. Remplis 4 lignes de 6 cases.`, ["grille", { cols: 6, ligs: 4, lecture: (s) => `${Math.floor(s.n / 6)} paquet(s) complet(s), soit ${s.n} facteurs`, nomN: "Facteurs" }], nombre(r`Combien de facteurs 7 cela fait-il en tout ?`, 24, r`$6 \times 4 = 24$, donc $\left(7^6\right)^4 = 7^{24}$. On **multiplie** les exposants.`, { i: "4 paquets de 6." })) },
    { titre: "Même exposant", ...E(r`$5^3 \times 2^3$ : on peut former des paires $5 \times 2$. Il y en a 3.`, null, nombre("Calcule $5^3 \\times 2^3$ de tête.", 1000, r`$(5 \times 2)^3 = 10^3 = 1\,000$. En général : $a^n \times b^n = (ab)^n$.`, { i: "Regroupe chaque 5 avec un 2." })) },
    { titre: "Quelle règle ?", ...E("En cas de doute, imagine les facteurs et compte-les.", null, paires("Associe chaque calcul à son résultat.", [[r`$a^5 \times a^3$`, "$a^8$"], [r`$\dfrac{a^9}{a^4}$`, "$a^5$"], [r`$\left(a^3\right)^2$`, "$a^6$"], [r`$a^4 \times b^4$`, "$(ab)^4$"]], "Multiplier : on ajoute. Diviser : on soustrait. Puissance de puissance : on multiplie.")) },
  ]),
  ...partie("4. Le signe moins", [
    cours("Une question de parenthèses", r`$(-2)^4$ : tout le $-2$ est répété. $(-2) \times (-2) \times (-2) \times (-2) = 16$.` + "\n\n" + r`$-2^4$ : seul le 2 est répété, et on met un moins devant. $-(2 \times 2 \times 2 \times 2) = -16$.` + "\n\nAvec des parenthèses : un nombre **pair** de moins donne un résultat positif, un nombre **impair** donne un résultat négatif."),
    { titre: "À toi", ...E("", null, paires("Associe.", [["$-3^2$", "−9"], ["$(-3)^2$", "9"], ["$(-2)^3$", "−8"], ["$2^{-3}$", r`$\dfrac{1}{8}$`]], "$2^{-3}$ est un inverse, il reste positif.")) },
  ]),
];
export const defi = [
  E("**Défi.** Tout écrire avec la même base.", null, nombre(r`$\dfrac{8^3 \times 2^{-4}}{4^2} = 2^{?}$`, 1, "$8^3 = 2^9$ et $4^2 = 2^4$. Donc $9 - 4 - 4 = 1$.", { i: "$8 = 2^3$ et $4 = 2^2$." })),
  E("**Défi.**", null, choix("Que vaut $3^{10} + 3^{10} + 3^{10}$ ?", ["$3^{11}$", "$3^{30}$", "$9^{10}$"], 0, r`Trois fois $3^{10}$ : $3 \times 3^{10} = 3^{11}$.`, { 1: "On additionne ici, on ne multiplie pas les trois termes entre eux." })),
];
export const fiche = {
  idee: "Une puissance compte des facteurs. Toutes les règles se retrouvent en les comptant.",
  cours: [["Définition", r`$a^n = a \times a \times \dots \times a$ ($n$ fois), $a^1 = a$ et $a^0 = 1$`], ["Exposant négatif", r`$a^{-n} = \dfrac{1}{a^n}$`], ["Règles", r`$a^n \times a^p = a^{n+p}$` + "\n\n" + r`$\dfrac{a^n}{a^p} = a^{n-p}$` + "\n\n" + r`$\left(a^n\right)^p = a^{n \times p}$` + "\n\n" + r`$a^n \times b^n = (ab)^n$`]],
  methodes: [["Simplifier un calcul de puissances", ["Écris tout avec la même base si c'est possible.", "Ajoute les exposants du haut.", "Soustrais ceux du bas."], r`$\dfrac{2^5 \times 2^3}{2^6} = 2^{5 + 3 - 6} = 2^2 = 4$`]],
  pieges: [["$2^5 = 10$", r`$2^5 = 2 \times 2 \times 2 \times 2 \times 2 = 32$`], ["$2^{-3} = -8$", r`$2^{-3} = \dfrac{1}{8}$`], ["$3^2 \\times 3^5 = 9^7$", "La base reste 3 : $3^7$."], ["$-3^2 = 9$", "Sans parenthèses, seul le 3 est au carré : $-9$."]],
  test: [["$10^4 \\times 10^{-6}$ ?", "$10^{-2} = 0,01$"], [r`$\left(2^3\right)^2$ ?`, "$2^6 = 64$"], ["$4^{-1}$ ?", r`$\dfrac{1}{4}$`], ["$(-1)^{7}$ ?", "$-1$"]],
};
export const cartes = [
  formule(r`$a^n \times a^p$`, "$a^{n+p}$ : on additionne"),
  formule(r`$\dfrac{a^n}{a^p}$`, "$a^{n-p}$ : on soustrait"),
  formule(r`$\left(a^n\right)^p$`, r`$a^{n \times p}$ : on multiplie`),
  formule("$a^{-n}$ et $a^0$", r`$a^{-n} = \dfrac{1}{a^n}$ et $a^0 = 1$`),
  formule(r`$a^n \times b^n$`, "$(ab)^n$"),
  formule("$-3^2$ et $(-3)^2$", "$-9$ et $9$"),
];
export const retenir = [r`$a^n \times a^p = a^{n+p}$, $\dfrac{a^n}{a^p} = a^{n-p}$, $\left(a^n\right)^p = a^{np}$`, r`$a^{-n} = \dfrac{1}{a^n}$ et $a^0 = 1$`, "En cas de doute, écris les facteurs et compte-les."];
export const labo = ["facteurs", { quotient: true, init: { n: 5, p: 2 } }];
