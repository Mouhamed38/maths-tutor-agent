import { r, E, choix, nombre, but, tri, paires, pas, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, G, DOUX } from "./outils.js";


const barre = ["libre", { w: 360, h: 120, init: { p: 50 }, curseurs: { p: { nom: "Part coloriée", min: 0, max: 100, pas: 5, fmt: (v) => v + " %" } }, dessine: (sc, s, x) => { for (let i = 0; i < 20; i++) sc.rect(20 + 16 * i, 30, 15, 45, i < s.p / 5 ? V : "#1d2036", { rx: 2 }); for (let i = 0; i <= 4; i++) { sc.seg(20 + 80 * i, 78, 20 + 80 * i, 88, DOUX); sc.txt(20 + 80 * i, 104, 25 * i + " %", DOUX, { "font-size": 11 }); } const g = (a, b) => (b ? g(b, a % b) : a), d = g(s.p, 100); x.lire(`$${s.p}\\,\\% = ${fr(s.p / 100)}${s.p && s.p < 100 ? ` = \\dfrac{${s.p / d}}{${100 / d}}` : ""}$`); } }];
const metres = ["libre", { w: 360, h: 190, init: { n: 2 }, curseurs: { n: { nom: "Côté en dm", min: 1, max: 10, fmt: (v) => v + " dm" } }, dessine: (sc, s, x) => { const e = 16; for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) sc.rect(100 + e * i, 12 + e * j, e - 1, e - 1, i < s.n && j >= 10 - s.n ? G : "#1d2036"); sc.txt(180, 186, "1 m = 10 dm", DOUX, { "font-size": 12 }); x.lire(`$${s.n} \\times ${s.n} = ${s.n * s.n}$ dm², soit $${fr(s.n * s.n / 100)}$ m²`); } }];

export const intro = {
  pourquoi: "L'épreuve de maths du brevet commence par une partie **sans calculatrice** : des questions courtes, une réponse à donner vite. Ce sont des points faciles… si les réflexes sont là. Voici ceux qui reviennent le plus.",
  savoir: ["passer d'une fraction à un pourcentage ;", "convertir des longueurs, des aires, des durées ;", "calculer vite avec des relatifs et des expressions ;", "éviter les pièges classiques."],
  avant: ["Tous tes chapitres de collège. Celui-ci ne t'apprend rien de nouveau : il t'entraîne."],
};
export const etapes = [
  ...partie("1. Fractions et pourcentages", [
    { titre: "Trois écritures, un nombre", ...E("La même part peut s'écrire de trois façons.", barre, but("Colorie **trois quarts** de la barre.", (s) => s.p === 75, { p: 75 }, r`$\dfrac{3}{4} = 0,75 = 75\,\%$.`)) },
    { titre: "Par cœur", ...E("", null, paires("Associe.", [[r`$\dfrac{1}{4}$`, "25 %"], [r`$\dfrac{1}{5}$`, "20 %"], [r`$\dfrac{1}{10}$`, "10 %"], [r`$\dfrac{2}{5}$`, "40 %"]], "50 %, 25 %, 20 %, 10 % : diviser par 2, 4, 5, 10.")) },
    { titre: "De tête", ...E("10 % de 60, c'est 6.", null, nombre("Combien font 30 % de 60 ?", 18, "3 fois 10 %, donc $3 \\times 6 = 18$.")) },
    { titre: "Réduction", ...E("Un jeu à 40 € est soldé à -25 %.", null, choix("Quel est le nouveau prix ?", ["30 €", "15 €", "10 €", "50 €"], 0, "25 %, c'est un quart : 10 €. $40 - 10 = 30$.", { 2: "10 €, c'est la réduction. On demande le prix." })) },
  ]),
  ...partie("2. Convertir", [
    { titre: "Le piège des aires", ...E("Le grand carré mesure 1 m de côté, donc 10 dm.", metres, but("Remplis tout le mètre carré.", (s) => s.n === 10, { n: 10 }, "1 m² = **100** dm², pas 10 ! Pour les aires, on décale de **2** chiffres par unité. Pour les volumes, de 3.")) },
    { titre: "Durées", ...E("Une heure a 60 minutes, pas 100.", null, paires("Associe.", [["0,5 h", "30 min"], ["1,25 h", "1 h 15 min"], ["2,1 h", "2 h 6 min"], ["0,75 h", "45 min"]], "$0,1 \\times 60 = 6$ min.")) },
    { titre: "Volumes", ...E("", null, choix("Combien de litres dans 1 m³ ?", ["1 000", "100", "10"], 0, "1 L = 1 dm³, et 1 m³ = $10 \\times 10 \\times 10 = 1\\,000$ dm³.")) },
  ]),
  ...partie("3. Calculer sans se tromper", [
    { titre: "Relatifs et puissances", ...E("", null, tri("Juste ou faux ?", ["Juste", "Faux"], [["$-7 + 3 = -4$", 0], ["$(-5)^2 = -25$", 1], ["$-3 \\times (-4) = 12$", 0], [r`$3^2 = 6$`, 1]], "$(-5)^2 = 25$ et $3^2 = 9$.")) },
    { titre: "Fractions", ...E("", null, choix(r`$\dfrac{2}{3} + \dfrac{1}{6} = ?$`, [r`$\dfrac{5}{6}$`, r`$\dfrac{3}{9}$`, r`$\dfrac{3}{6}$`], 0, r`$\dfrac{4}{6} + \dfrac{1}{6}$.`, { 1: "On n'additionne jamais les dénominateurs." })) },
    { titre: "Expressions", ...E("", null, paires("Associe.", [["$3x + 2x$", "$5x$"], ["$3x \\times 2x$", "$6x^2$"], ["$3(x + 2)$", "$3x + 6$"], ["$3 + 2x$ pour $x = 4$", "11"]], "$3 + 2x$ : la multiplication d'abord, $3 + 8$.")) },
    { titre: "Écriture scientifique", ...E("", null, choix("Écriture scientifique de 0,0045 ?", ["$4,5 \\times 10^{-3}$", "$45 \\times 10^{-4}$", "$4,5 \\times 10^3$"], 0, "Un seul chiffre non nul avant la virgule, et un petit nombre : exposant négatif.", { 1: "C'est égal, mais 45 est plus grand que 10." })) },
  ]),
  ...partie("4. Le jour J", [
    cours("Ta stratégie", "1. Lis la question **en entier** : prix ou réduction ? rayon ou diamètre ?\n\n2. Tu bloques plus d'une minute ? Passe, et reviens à la fin.\n\n3. Vérifie l'ordre de grandeur : un vélo à 200 km/h, c'est louche.\n\n4. Ne laisse pas de question vide : essaie.\n\nEt avant l'épreuve : cinq minutes d'automatismes par jour valent mieux que trois heures la veille."),
    { titre: "Chasse à l'erreur", ...E("Un élève a répondu : « Le périmètre d'un carré d'aire 36 cm² est 144 cm. »", null, nombre("Quelle est la bonne réponse ?", 24, "Le côté mesure 6 cm, car $6 \\times 6 = 36$. Périmètre : $4 \\times 6 = 24$ cm. L'élève a fait $4 \\times 36$.", { u: "cm" })) },
  ]),
];
export const defi = [E("**Défi.** Un prix augmente de 10 %, puis baisse de 10 %. Il était de 100 €.", null, nombre("Quel est le prix final ?", 99, "$100 \\to 110$, puis on enlève 10 % **de 110**, soit 11 : 99 €.", { u: "€" }))];
export const fiche = {
  idee: "Des réflexes simples, répétés souvent, et une lecture attentive.",
  cours: [["Fractions", r`$\dfrac{1}{2} = 50\,\%$, $\dfrac{1}{4} = 25\,\%$, $\dfrac{1}{5} = 20\,\%$, $\dfrac{1}{10} = 10\,\%$`], ["Aires et volumes", "1 m² = 100 dm², 1 m³ = 1 000 dm³ = 1 000 L"], ["Durées", "0,1 h = 6 min, 0,25 h = 15 min"], ["Carrés", "1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144"]],
  methodes: [["Un pourcentage de tête", ["Cherche 10 % : divise par 10.", "Multiplie ou divise."], "30 % de 60 : $3 \\times 6$"], ["Un relatif", ["Produit : règle des signes.", "Somme : pense à un thermomètre."], "$-7 + 3 = -4$"]],
  pieges: [["1 m² = 10 dm².", "100 dm²."], ["2,5 h = 2 h 50.", "2 h 30."], ["$(-5)^2 = -25$", "25"]],
  test: [["5 % de 80 ?", "4"], ["3 h 12 en heures ?", "3,2 h"], [r`$\dfrac{3}{5}$ en % ?`, "60 %"]],
};
export const cartes = [
  formule(r`$\dfrac{1}{4}$, $\dfrac{1}{5}$, $\dfrac{3}{4}$ en pourcentages`, "25 %, 20 %, 75 %"),
  formule("1 m² en dm² ? 1 m³ en litres ?", "100 dm²\n1 000 L"),
  formule("0,1 h et 0,25 h en minutes", "6 min et 15 min"),
  formule("Les carrés de 11 et 12", "121 et 144"),
  methode("Calculer 30 % de tête", ["Je calcule 10 % : je divise par 10", "Je multiplie par 3"]),
];
export const retenir = ["Un peu chaque jour.", "Lis bien ce qu'on demande.", "Vérifie l'ordre de grandeur."];
export const labo = barre;
