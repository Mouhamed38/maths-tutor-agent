import { r, E, choix, nombre, but, paires, partie, cours, formule } from "../dsl.js";


const blocs = ["facteurs", { base: "3" }];
const quot = ["facteurs", { base: "2", quotient: true, init: { n: 5, p: 2 } }];
const esc = ["escalier", {}];

export const intro = {
  pourquoi: "Une vidéo est partagée par 3 personnes, chacune la partage à 3 autres, et ainsi de suite. Au bout de 10 étapes : 59 049 personnes ! Pour écrire $3 \\times 3 \\times 3 \\times ...$ sans se fatiguer, il y a les puissances.",
  savoir: ["comprendre $a^n$ et $a^{-n}$ ;", "multiplier et diviser des puissances ;", "calculer avec des puissances."],
  avant: ["$5^2 = 5 \\times 5$ et $5^3 = 5 \\times 5 \\times 5$", "La règle des signes."],
};
export const etapes = [
  ...partie("1. Répéter une multiplication", [
    cours("L'écriture", "$$3^4 = \\underbrace{3 \\times 3 \\times 3 \\times 3}_{4 \\text{ facteurs}} = 81$$\n\nOn lit « **3 puissance 4** » ou « 3 exposant 4 ».\n\nLe petit nombre en haut, l'**exposant**, compte les facteurs.\n\n$3^1 = 3$. Et par convention, $3^0 = 1$."),
    { titre: "Attention au piège", ...E("", null, choix("$2^5 =$ ?", ["$32$", "$10$", "$25$"], 0, "$2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$. On ne multiplie pas 2 par 5.")) },
    { titre: "Avec un négatif", ...E("$(-2)^4$ : quatre facteurs $-2$.", null, paires("Associe.", [["$(-2)^4$", "$16$"], ["$-2^4$", "$-16$"], ["$(-2)^3$", "$-8$"], ["$(-1)^{10}$", "$1$"]], "Exposant pair : les moins s'annulent par paires. Sans parenthèses, le moins reste dehors.")) },
  ]),
  ...partie("2. Descendre l'escalier", [
    { titre: "Sous zéro", ...E("Quand on monte d'une marche, on multiplie par la base. Quand on descend, on **divise**. Touche les marches et descends après 0.", esc, but("Trouve $2^{-3}$.", (s) => s.base === 2 && s.n === -3, { base: 2, n: -3 }, r`$2^0 = 1$, puis $\dfrac{1}{2}$, puis $\dfrac{1}{4}$, puis $\dfrac{1}{8}$. Donc $2^{-3} = \dfrac{1}{2^3} = \dfrac{1}{8}$.`)) },
    cours("Exposant négatif", r`$$a^{-n} = \dfrac{1}{a^n}$$` + "\n\n" + r`C'est l'**inverse** de $a^n$. En particulier $a^{-1} = \dfrac{1}{a}$.` + "\n\nUn exposant négatif ne donne **pas** un nombre négatif : il donne un petit nombre."),
    { titre: "À toi", ...E("", null, paires("Associe.", [["$5^{-1}$", r`$\dfrac{1}{5}$`], ["$3^{-2}$", r`$\dfrac{1}{9}$`], ["$2^{-1}$", "$0,5$"], ["$7^0$", "$1$"]], r`$3^{-2} = \dfrac{1}{3^2} = \dfrac{1}{9}$.`)) },
  ]),
  ...partie("3. Calculer", [
    { titre: "Mettre bout à bout", ...E("$3^n \\times 3^p$ : on aligne tous les facteurs. Change les exposants.", blocs, but("Fabrique $3^4 \\times 3^3$.", (s) => s.n === 4 && s.p === 3, { n: 4, p: 3 }, "$4 + 3 = 7$ facteurs : $3^7$. Pour multiplier, on **ajoute** les exposants.")) },
    { titre: "Rayer", ...E("$\\dfrac{2^5}{2^2}$ : on raye les facteurs communs. Touche les paires.", quot, choix(r`$\dfrac{2^5}{2^2} =$ ?`, ["$2^3$", "$2^7$", "$1^3$"], 0, "Deux paires s'en vont, il reste $5 - 2 = 3$ facteurs. Pour diviser, on **soustrait** les exposants.")) },
    cours("Les trois règles", "$$a^n \\times a^p = a^{n+p}$$\n\n" + r`$$\dfrac{a^n}{a^p} = a^{n-p}$$` + "\n\n$$(a^n)^p = a^{n \\times p}$$\n\nPas besoin de les apprendre comme un poème : si tu doutes, écris les facteurs.\n\nElles ne marchent que pour **la même base**, et jamais avec une addition : $2^3 + 2^2 = 8 + 4 = 12$."),
    { titre: "À toi", ...E("", null, paires("Écris avec une seule puissance.", [["$5^3 \\times 5^4$", "$5^7$"], ["$(5^3)^4$", "$5^{12}$"], [r`$\dfrac{5^3}{5^4}$`, "$5^{-1}$"], ["$5 \\times 5^3$", "$5^4$"]], "$5 = 5^1$. Et $(5^3)^4$, c'est quatre paquets de trois facteurs.")) },
  ]),
];
export const defi = [E("**Défi.** Un nénuphar double de surface chaque jour. Il couvre tout l'étang le 30e jour.", null, nombre("Quel jour en couvrait-il la **moitié** ?", 29, "S'il double chaque jour, la veille il en couvrait la moitié !", { i: "Que se passe-t-il entre la veille et le dernier jour ?" }))];
export const fiche = {
  idee: "L'exposant compte les facteurs. Monter d'une marche : multiplier. Descendre : diviser.",
  cours: [["Définition", "$a^n = a \\times a \\times ... \\times a$ ($n$ facteurs), $a^1 = a$, $a^0 = 1$"], ["Exposant négatif", r`$a^{-n} = \dfrac{1}{a^n}$`], ["Règles", r`$a^n \times a^p = a^{n+p}$, $\dfrac{a^n}{a^p} = a^{n-p}$, $(a^n)^p = a^{np}$`]],
  methodes: [["Retrouver une règle oubliée", ["Écris les facteurs pour de petits exposants.", "Compte-les."], "$2^3 \\times 2^2 = (2 \\times 2 \\times 2) \\times (2 \\times 2) = 2^5$"]],
  pieges: [["$2^5 = 10$", "32."], ["$2^{-3} = -8$", r`$\dfrac{1}{8}$`], ["$2^3 + 2^2 = 2^5$", "$8 + 4 = 12$. Les règles sont pour × et ÷."]],
  test: [["$10^4$ ?", "10 000"], ["$4^{-1}$ ?", r`$\dfrac{1}{4}$`], ["$7^5 \\times 7^{-2}$ ?", "$7^3$"]],
};
export const cartes = [
  formule("$a^n \\times a^p$", "$a^{n+p}$"),
  formule(r`$\dfrac{a^n}{a^p}$`, "$a^{n-p}$"),
  formule("$(a^n)^p$", "$a^{n \\times p}$"),
  formule("$a^{-n}$ et $a^0$", r`$\dfrac{1}{a^n}$ et $1$`),
  formule("$(-2)^4$ et $-2^4$", "$16$ et $-16$"),
];
export const retenir = ["L'exposant compte les facteurs.", "Exposant négatif : l'inverse.", "On multiplie : on ajoute les exposants."];
export const labo = esc;
