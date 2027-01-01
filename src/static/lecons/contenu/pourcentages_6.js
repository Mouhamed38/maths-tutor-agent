import { r, E, choix, nombre, but, paires, partie, exemple, cours, formule, methode } from "../dsl.js";
import { TRAIT, plus } from "./outils.js";
import { parts, schema } from "./outils_college.js";


const jauge = ["grille", { cols: 10, ligs: 10, nomN: "Cases", lecture: (s) => `**${s.n}** cases sur 100 : **${s.n} %**` }];
const dd = ["doubleDroite", { haut: "Pourcentage", bas: "Euros", max: 100, grad: 10, k: .6, u1: r`\ \%`, u2: r`\text{ €}` }];

export const intro = {
  pourquoi: "« Batterie : 75 % ». « Soldes : −30 % ». Un pourcentage est une fraction déguisée : c'est un nombre de parts sur **cent**. Prendre une part d'un nombre, c'est ce qu'on va apprendre ici.",
  savoir: ["calculer une fraction d'un nombre ;", "comprendre ce qu'est un pourcentage ;", "calculer un pourcentage simple."],
  avant: [r`$\dfrac{3}{4}$ : on coupe en 4, on prend 3 parts.`, "Diviser par 10 et par 100."],
};
export const etapes = [
  ...partie("1. Une fraction d'un nombre", [
    { titre: "Trois quarts de 20 €", ...E("20 €, c'est toute la barre. On la coupe en 4 parts égales : 5 € chacune.", schema([[[["5", 5], ["5", 5], ["5", 5], ["5", 5, TRAIT]], ""]], { total: "20 €" }), nombre(r`Combien font $\dfrac{3}{4}$ de 20 € ?`, 15, "On coupe : $20 \\div 4 = 5$. On prend 3 parts : $3 \\times 5 = 15$.", { u: "€" })) },
    cours("La méthode", "On **divise** par le bas, on **multiplie** par le haut.\n\n" + r`$$\dfrac{3}{4} \times 20 = (20 \div 4) \times 3 = 15$$` + "\n\nLe petit mot « **de** » devient une multiplication."),
    { titre: "À toi", ...E("Une classe a 27 élèves. Deux tiers mangent à la cantine.", null, nombre("Combien d'élèves mangent à la cantine ?", 18, "$27 \\div 3 = 9$, puis $2 \\times 9 = 18$.", { i: "D'abord un tiers de 27." })) },
  ]),
  ...partie("2. Sur cent", [
    { titre: "Cent cases", ...E("La grille a 100 cases. « Pour cent » veut dire « sur cent ».", jauge, but("Colorie **25 %** de la grille.", (s) => s.n === 25, { n: 25 }, r`25 cases sur 100, c'est aussi un **quart** de la grille : $25\,\% = \dfrac{25}{100} = \dfrac{1}{4}$.`)) },
    { titre: "Ceux à connaître par cœur", ...E("", null, paires("Associe.", [["50 %", "la moitié"], ["25 %", "un quart"], ["75 %", "trois quarts"], ["10 %", "un dixième"], ["100 %", "tout"]], "Prendre 50 %, c'est diviser par 2. Prendre 10 %, c'est diviser par 10.")) },
    { titre: "Calculer de tête", ...E("10 % de 80 €, c'est 8 €.", null, nombre("Combien font **30 %** de 80 € ?", 24, "3 fois 10 % : $3 \\times 8 = 24$.", { u: "€", i: "30 %, c'est trois fois 10 %." })) },
    { titre: "Sur deux droites", ...E("Un jeu coûte 60 € : c'est 100 %. Fais glisser pour lire les autres pourcentages.", dd, but("Montre combien font **20 %** de 60 €.", (s) => s.x === 20, { x: 20 }, "12 €. Avec 10 %, on a 6 €, et on double.")) },
  ]),
  ...partie("3. Trouver le pourcentage", [
    exemple("Une note en pourcentage", "Dans un sac, 12 billes sur 50 sont rouges. Quel pourcentage ?", [[r`$\dfrac{12}{50}$`, "La partie sur le tout."], [r`$\dfrac{12 \times 2}{50 \times 2} = \dfrac{24}{100}$`, "On veut 100 en bas : on multiplie le haut et le bas par 2."], ["24 %", "24 sur cent."]]),
    { titre: "À toi", ...E("Sur 20 tirs, une joueuse en réussit 13.", null, nombre("Quel est son pourcentage de réussite ?", 65, r`$\dfrac{13}{20} = \dfrac{65}{100}$ : 65 %.`, { u: "%", i: "$20 \\times 5 = 100$" })) },
    { titre: "Les soldes", ...E("Un pull à 40 € est soldé à −25 %.", null, choix("Combien vas-tu payer ?", ["30 €", "10 €", "15 €", "39,75 €"], 0, "25 % de 40, c'est un quart : 10 €. C'est la **réduction**. On paie $40 - 10 = 30$ €.", { 1: "Ça, c'est la réduction." })) },
  ]),
];
export const defi = [E("**Défi.** Un quart de la classe porte des lunettes, et cela fait 7 élèves.", null, nombre("Combien y a-t-il d'élèves dans la classe ?", 28, "Une part sur 4 vaut 7. Les 4 parts : $4 \\times 7 = 28$.", { i: "Dessine une barre coupée en 4." }))];
export const fiche = {
  idee: "Prendre une fraction d'un nombre : on divise par le bas, on multiplie par le haut. Un pourcentage est une fraction sur 100.",
  cours: [["Fraction d'un nombre", r`$\dfrac{3}{4}$ de 20 : $20 \div 4 \times 3 = 15$`], ["Pourcentage", r`$t\,\% = \dfrac{t}{100}$`], ["À connaître", "50 % : moitié. 25 % : quart. 75 % : trois quarts. 10 % : dixième."]],
  methodes: [["Calculer 30 % de 80", ["10 % de 80 : 8.", "3 fois plus : 24."], ""], ["Trouver un pourcentage", ["Écris partie sur tout.", "Transforme pour avoir 100 en bas."], r`$\dfrac{13}{20} = \dfrac{65}{100}$ : 65 %`]],
  pieges: [["Donner la réduction au lieu du prix à payer.", "Relis la question : prix moins réduction."], ["Croire que 20 %, c'est diviser par 20.", "20 %, c'est un cinquième : on divise par 5."]],
  test: [[r`$\dfrac{2}{5}$ de 30 ?`, "12"], ["50 % de 46 ?", "23"], ["3 sur 10, en pourcentage ?", "30 %"]],
};
export const cartes = [
  formule("Calculer une fraction d'un nombre", "Je divise par le dénominateur, je multiplie par le numérateur"),
  formule("50 %, 25 %, 75 %, 10 % : quelles fractions ?", "La moitié, un quart, trois quarts, un dixième"),
  methode("Calculer 30 % de 80", ["10 % de 80 font 8", "30 %, c'est 3 fois plus : 24"]),
  methode("Transformer 13 sur 20 en pourcentage", [r`$\dfrac{13}{20} = \dfrac{65}{100}$`, "65 %"]),
];
export const retenir = ["« De » devient une multiplication.", "Pour cent veut dire sur cent.", "10 % : on divise par 10."];
export const labo = jauge;
