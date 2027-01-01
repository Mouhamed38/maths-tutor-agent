import { r, E, choix, but, tri, pas, proche, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { parts } from "./outils_college.js";


const pizza = (p) => parts({ forme: "disque", d: 4, ...p });
const bande = (p) => parts(p);
const dr = ["droite", { min: 0, max: 3, grad: 1 / 3, pas: 1 / 3, etiq: (v) => (Math.abs(v - Math.round(v)) < .01 ? fr(Math.round(v)) : ""), points: [{ nom: "A", x: 1 / 3 }], lecture: (s) => `A est à $\\dfrac{${Math.round(s.A * 3)}}{3}$` }];

export const intro = {
  pourquoi: "Trois quarts d'heure, un demi-litre, un tiers de la pizza. Les fractions sont partout dès qu'on partage. Une fraction dit deux choses : en combien de parts on coupe, et combien de parts on prend.",
  savoir: ["lire et colorier une fraction ;", "placer une fraction sur une droite ;", "comprendre qu'une fraction est aussi une division."],
  avant: ["Partager en parts **égales**."],
};
export const etapes = [
  ...partie("1. Couper et prendre", [
    { titre: "Une pizza", ...E("La pizza est coupée en 4 parts **égales**. Touche les parts pour les colorier.", pizza(), but("Colorie **trois quarts** de la pizza.", (s) => s.n === 3, { n: 3 }, r`3 parts sur 4. On écrit $\dfrac{3}{4}$ et on lit « trois quarts ».`)) },
    cours("Lire une fraction", r`$$\dfrac{3}{4}$$` + "\n\nEn bas, le **dénominateur** : en combien de parts égales on a coupé. Ici 4, des quarts.\n\nEn haut, le **numérateur** : combien de parts on prend. Ici 3.\n\nOn dit : demi, tiers, quart, puis cinquième, sixième, septième..."),
    { titre: "Des parts égales", ...E("On coupe un gâteau en deux morceaux, un gros et un petit.", null, choix("Le petit morceau est-il la moitié ?", ["Non, les parts ne sont pas égales", "Oui, il y a deux morceaux"], 0, "Une fraction n'a de sens que si toutes les parts sont **égales**.")) },
    { titre: "Plus de parts, plus petites parts", ...E("Change le nombre de parts et regarde leur taille.", parts({ n: 1, d: 2, dmax: 12 }), choix(r`Quel morceau est le plus grand : $\dfrac{1}{3}$ ou $\dfrac{1}{8}$ ?`, [r`$\dfrac{1}{3}$`, r`$\dfrac{1}{8}$`, "Ils sont égaux"], 0, "Plus on coupe, plus les parts sont petites. Partager à 3 est plus intéressant qu'à 8 !")) },
  ]),
  ...partie("2. Plus grand que 1", [
    { titre: "Plusieurs pizzas", ...E("Voici deux pizzas, chacune coupée en 4.", parts({ forme: "disque", u: 2, d: 4 }), but(r`Colorie $\dfrac{7}{4}$ de pizza.`, (s) => s.n === 7, { n: 7 }, r`Une pizza entière ($\dfrac{4}{4} = 1$) et 3 quarts : $\dfrac{7}{4} = 1 + \dfrac{3}{4}$. Une fraction peut être plus grande que 1.`)) },
    { titre: "Par rapport à 1", ...E("Compare le haut et le bas.", null, tri("Range ces fractions.", ["Plus petite que 1", "Égale à 1", "Plus grande que 1"], [[r`$\dfrac{5}{8}$`, 0], [r`$\dfrac{6}{6}$`, 1], [r`$\dfrac{9}{7}$`, 2], [r`$\dfrac{99}{100}$`, 0], [r`$\dfrac{3}{2}$`, 2]], "Haut plus petit que le bas : moins d'une unité. Égaux : une unité. Plus grand : plus d'une unité.")) },
    { titre: "Sur une droite", ...E("Chaque unité est coupée en 3 : un petit intervalle vaut un tiers.", dr, but(r`Place A à $\dfrac{7}{3}$.`, (s) => proche(s.A, 7 / 3, .01), { A: 7 / 3 }, r`7 sauts d'un tiers. On dépasse 2, car $\dfrac{6}{3} = 2$. Donc $\dfrac{7}{3} = 2 + \dfrac{1}{3}$. Une fraction est un **nombre** : elle a sa place sur la droite.`)) },
  ]),
  ...partie("3. Une fraction est une division", [
    { titre: "3 gâteaux pour 4", ...E("On partage 3 gâteaux entre 4 personnes. On coupe chaque gâteau en 4 et on donne un morceau de chaque à chacun.", parts({ u: 3, d: 4, lecture: (s) => `${s.n} morceau${s.n > 1 ? "x" : ""} : $\\dfrac{${s.n}}{4}$ de gâteau` }), choix("Quelle part de gâteau reçoit chaque personne ?", [r`$\dfrac{3}{4}$`, r`$\dfrac{4}{3}$`, r`$\dfrac{1}{3}$`], 0, r`3 morceaux d'un quart. Donc $3 \div 4 = \dfrac{3}{4}$.`)) },
    cours("Le quotient", r`$$\dfrac{a}{b} = a \div b$$` + "\n\n" + r`$\dfrac{3}{4} = 3 \div 4 = 0,75$.` + "\n\n" + r`Et $\dfrac{3}{4}$ est le nombre qui, multiplié par 4, donne 3 : $4 \times \dfrac{3}{4} = 3$.` + "\n\n" + r`Parfois la division ne s'arrête pas : $\dfrac{1}{3} = 0,333...$ Alors la fraction est la seule écriture exacte.`),
    { titre: "Entier, décimal, ou ni l'un ni l'autre", ...E("Fais la division.", null, tri("Range ces nombres.", ["Entier", "Décimal, pas entier", "Ni entier ni décimal"], [[r`$\dfrac{12}{4}$`, 0], [r`$\dfrac{5}{2}$`, 1], [r`$\dfrac{2}{3}$`, 2], [r`$\dfrac{1}{4}$`, 1], [r`$\dfrac{20}{5}$`, 0]], r`$12 \div 4 = 3$, $5 \div 2 = 2,5$, $1 \div 4 = 0,25$. Et $2 \div 3 = 0,666...$ ne s'arrête jamais.`)) },
    { titre: "Le trou", ...E("", null, choix(r`$7 \times \ldots = 5$. Quel nombre manque ?`, [r`$\dfrac{5}{7}$`, r`$\dfrac{7}{5}$`, "$2$"], 0, r`C'est $5 \div 7 = \dfrac{5}{7}$.`)) },
  ]),
];
export const defi = [E("**Défi.** Cherche d'abord combien il y a d'unités entières.", null, choix(r`$\dfrac{23}{5}$ est entre quels entiers ?`, ["4 et 5", "5 et 6", "2 et 3"], 0, r`$\dfrac{20}{5} = 4$ et $\dfrac{25}{5} = 5$. Donc $\dfrac{23}{5} = 4 + \dfrac{3}{5}$.`))];
export const fiche = {
  idee: "Le bas dit en combien de parts égales on coupe l'unité. Le haut dit combien on en prend.",
  cours: [["Vocabulaire", "Numérateur en haut, dénominateur en bas."], ["Par rapport à 1", "Haut = bas : égale à 1. Haut > bas : plus grande que 1."], ["Quotient", r`$\dfrac{a}{b} = a \div b$, et $b \times \dfrac{a}{b} = a$`]],
  methodes: [["Placer $\\dfrac{7}{3}$ sur une droite", ["Coupe chaque unité en 3.", "Avance de 7 petits intervalles."], r`$\dfrac{7}{3} = 2 + \dfrac{1}{3}$`], ["Décomposer", ["Cherche combien de fois le bas va dans le haut : ce sont les unités.", "Le reste va au numérateur."], r`$23 = 5 \times 4 + 3$ : $\dfrac{23}{5} = 4 + \dfrac{3}{5}$`]],
  pieges: [[r`$\dfrac{1}{8} > \dfrac{1}{3}$ car 8 > 3`, "Plus on coupe, plus c'est petit."], ["Compter des parts inégales.", "Les parts doivent être égales."], [r`$3 \div 4 = \dfrac{4}{3}$`, r`$3 \div 4 = \dfrac{3}{4}$`]],
  test: [[r`$\dfrac{8}{4}$ ?`, "2"], [r`$\dfrac{1}{2}$ en écriture à virgule ?`, "0,5"], [r`$\dfrac{9}{4}$ en unités et quarts ?`, r`$2 + \dfrac{1}{4}$`]],
};
export const cartes = [
  formule(r`Dans $\dfrac{3}{4}$, que disent le 4 et le 3 ?`, "4, le dénominateur : on coupe en 4 parts égales\n3, le numérateur : on en prend 3"),
  formule(r`$\dfrac{a}{b}$ est le résultat de quelle opération ?`, r`$a \div b$`),
  formule("Quand une fraction est-elle plus grande que 1 ?", "Quand le numérateur est plus grand que le dénominateur"),
  formule(r`$\dfrac{1}{2}$, $\dfrac{1}{4}$, $\dfrac{3}{4}$ avec une virgule`, "0,5 puis 0,25 puis 0,75"),
  methode(r`Écrire $\dfrac{23}{5}$ comme un entier plus une fraction`, [r`$23 = 5 \times 4 + 3$`, r`$\dfrac{23}{5} = 4 + \dfrac{3}{5}$`]),
];
export const retenir = ["En bas : en combien de parts on coupe. En haut : combien on prend.", "Les parts doivent être égales.", r`$\dfrac{a}{b} = a \div b$`];
export const labo = parts({ n: 1, d: 4, dmax: 12 });
