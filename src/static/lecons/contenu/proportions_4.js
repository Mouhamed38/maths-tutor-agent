import { r, E, choix, nombre, but, pas, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, R, DOUX, ENCRE, NOIR, trajet } from "./outils.js";
import { parts } from "./outils_college.js";


const route = ["libre", { w: 360, h: 120, init: { v: 40, t: 1 }, curseurs: { v: { nom: "Vitesse", min: 20, max: 120, pas: 10, fmt: (v) => v + " km/h" }, t: { nom: "Durée", min: .5, max: 4, pas: .5, fmt: (v) => fr(v) + " h" } }, dessine: (sc, s, x) => { const X = (d) => 20 + 320 * d / 480, D = s.v * s.t; sc.seg(20, 70, 340, 70, DOUX, { "stroke-width": 3 }); for (let d = 0; d <= 480; d += 60) { sc.seg(X(d), 64, X(d), 76, DOUX); if (d % 120 === 0) sc.txt(X(d), 94, d, DOUX, { "font-size": 11 }); } for (let h = 1; h <= s.t; h++) sc.seg(X(s.v * (h - 1)), 70, X(s.v * h), 70, h % 2 ? B : V, { "stroke-width": 7 }); if (s.t % 1) sc.seg(X(s.v * Math.floor(s.t)), 70, X(D), 70, G, { "stroke-width": 7 }); sc.txt(X(D), 54, "🚗", ENCRE, { "font-size": 24 }); x.lire(`$${s.v} \\times ${fr(s.t)} = ${fr(D)}$ km`); } }];
const jus = ["libre", { w: 360, h: 120, init: { k: 1 }, curseurs: { k: { nom: "Nombre de recettes", min: 1, max: 6 } }, dessine: (sc, s, x) => { for (let i = 0; i < s.k; i++) { const X = 12 + 57 * i; for (let j = 0; j < 5; j++) sc.rect(X, 92 - 20 * j, 48, 18, j < 2 ? O : B, { rx: 3 }); } x.lire(`${2 * s.k} verres de sirop et ${3 * s.k} verres d'eau : ${5 * s.k} verres en tout`); } }];
const prix = (p = {}) => ["libre", { w: 360, h: 110, init: { p: 10 }, curseurs: { p: { nom: "Réduction", min: 0, max: 60, pas: 5, fmt: (v) => v + " %" } }, dessine: (sc, s, x) => { const l = 320 * (1 - s.p / 100); sc.rect(20, 35, l, 40, G, { rx: 4 }); sc.rect(20 + l, 35, 320 - l, 40, R, { rx: 4, opacity: .5 }); for (let i = 0; i <= 10; i++) { sc.seg(20 + 32 * i, 76, 20 + 32 * i, 83, DOUX); if (i % 2 === 0) sc.txt(20 + 32 * i, 98, 8 * i + " €", DOUX, { "font-size": 11 }); } sc.txt(20 + l / 2, 60, "prix à payer", NOIR, { "font-weight": 700, "font-size": 13 }); x.lire(`${s.p} % de 80 € : ${fr(.8 * s.p)} €. Reste **${fr(80 - .8 * s.p)} €**.`); }, ...p }];

export const intro = {
  pourquoi: "À quelle heure vas-tu arriver ? Combien de sirop pour 20 personnes ? Combien coûte ce blouson à -30 % ? Trois questions de tous les jours, une seule idée derrière : la **proportionnalité**.",
  savoir: ["calculer une vitesse, une distance, une durée ;", "partager selon un ratio ;", "appliquer et retrouver un pourcentage."],
  avant: ["Produit en croix.", "1 h = 60 min, donc 0,5 h = 30 min."],
};
export const etapes = [
  ...partie("1. La vitesse", [
    { titre: "60 km/h, ça veut dire quoi ?", ...E("Rouler à 60 km/h, c'est parcourir 60 km **en une heure**. Chaque morceau de couleur est une heure. Règle la vitesse et la durée.", route, but("Parcours exactement **240 km en 3 heures**.", (s) => s.v === 80 && s.t === 3, { v: 80, t: 3 }, "240 km partagés en 3 heures : 80 km par heure.", "Partage 240 en 3.")) },
    cours("Trois calculs", "$$\\text{distance} = \\text{vitesse} \\times \\text{durée}$$\n\n" + r`$$\text{vitesse} = \dfrac{\text{distance}}{\text{durée}} \qquad \text{durée} = \dfrac{\text{distance}}{\text{vitesse}}$$` + "\n\nRetiens la première. Les deux autres s'en déduisent.\n\nC'est une vitesse **moyenne** : en vrai, on accélère et on freine."),
    { titre: "Le piège des minutes", ...E("Un vélo roule à 20 km/h pendant 1 h 30 min.", null, pas("Calcule la distance.", [["Durée en heures", [["1,5 h", true], ["1,30 h", false, "30 min, c'est la **moitié** d'une heure : 0,5 h."]], "Convertis."], ["Distance", [["$20 \\times 1,5 = 30$ km", true], ["$20 \\div 1,5$", false, "Distance = vitesse × durée."]], "Calcule."]], "30 km", "20 km la première heure, puis 10 km la demi-heure suivante.")) },
    { titre: "À toi", ...E("Un train parcourt 210 km en 1 h 45 min.", null, nombre("Quelle est sa vitesse moyenne ?", 120, "45 min = 0,75 h. $210 \\div 1,75 = 120$.", { u: "km/h", i: "1 h 45 min = 1,75 h." })) },
  ]),
  ...partie("2. Le ratio", [
    { titre: "2 pour 3", ...E("Une boisson se prépare avec 2 verres de sirop **pour** 3 verres d'eau. On dit : dans le **ratio 2 : 3** (on lit « 2 pour 3 »).", jus, but("Prépare **20 verres** en tout.", (s) => s.k === 4, { k: 4 }, "Une recette fait $2 + 3 = 5$ verres. $20 \\div 5 = 4$ recettes : 8 de sirop et 12 d'eau.")) },
    cours("Partager selon un ratio", "Partager 60 € entre Ana et Tom dans le ratio **2 : 3**.\n\n1. Compte les **parts** : $2 + 3 = 5$ parts.\n\n2. Trouve la valeur d'**une** part : $60 \\div 5 = 12$ €.\n\n3. Ana a 2 parts, 24 €. Tom a 3 parts, 36 €.\n\nVérifie : $24 + 36 = 60$."),
    { titre: "À toi", ...E("Un béton contient du ciment et du sable dans le ratio 1 : 3. On veut 48 kg de mélange.", null, nombre("Combien de kilogrammes de sable ?", 36, "$1 + 3 = 4$ parts. $48 \\div 4 = 12$ kg par part. Sable : $3 \\times 12 = 36$.", { u: "kg" })) },
    { titre: "Ratio ou fraction ?", ...E("Sirop et eau sont dans le ratio 2 : 3.", null, choix("Quelle fraction de la boisson est du sirop ?", [r`$\dfrac{2}{5}$`, r`$\dfrac{2}{3}$`, r`$\dfrac{3}{2}$`], 0, "Il y a 5 parts en tout, dont 2 de sirop.", { 1: "2/3 compare le sirop à l'eau, pas à toute la boisson." })) },
  ]),
  ...partie("3. Les pourcentages", [
    { titre: "Le blouson à 80 €", ...E("Règle la réduction.", prix(), but("Trouve la réduction qui fait payer **56 €**.", (s) => s.p === 30, { p: 30 }, "30 % de 80 € : 24 €. Et $80 - 24 = 56$.")) },
    cours("Deux questions différentes", "**Calculer** un pourcentage : 30 % de 80.\n\n" + r`$$\dfrac{30}{100} \times 80 = 24$$` + "\n\n**Trouver** un pourcentage : 12 élèves sur 30 font du sport, cela fait combien pour 100 ?\n\n" + r`$$\dfrac{12}{30} \times 100 = 40 \quad \text{donc } 40\,\%$$`),
    { titre: "À toi", ...E("Dans une classe de 25 élèves, 9 viennent à vélo.", null, nombre("Quel pourcentage cela fait-il ?", 36, r`$\dfrac{9}{25} \times 100 = 36$. Pour passer de 25 à 100, on multiplie par 4 : $9 \times 4 = 36$.`, { u: "%" })) },
  ]),
];
export const defi = [E("**Défi.** À l'aller, tu roules 30 km à 15 km/h. Au retour, les mêmes 30 km à 30 km/h.", null, nombre("Quelle est ta vitesse moyenne sur tout le trajet ?", 20, "2 h à l'aller, 1 h au retour : 60 km en 3 h. Pas 22,5 : on roule plus **longtemps** à petite vitesse.", { u: "km/h", i: "Calcule le temps total et la distance totale." }))];
export const fiche = {
  idee: "Vitesse, ratio et pourcentage : trois façons de parler de proportionnalité.",
  cours: [["Vitesse", r`$d = v \times t$, $v = \dfrac{d}{t}$, $t = \dfrac{d}{v}$`], ["Ratio $a : b$", "$a$ parts pour $b$ parts. Total : $a + b$ parts."], ["Pourcentage", r`$p\,\%$ de $N$ : $\dfrac{p}{100} \times N$`]],
  methodes: [["Partager selon un ratio", ["Additionne les parts.", "Divise le total : valeur d'une part.", "Multiplie pour chacun."], "60 € en 2 : 3 : 24 € et 36 €"], ["Convertir des minutes en heures", ["Divise par 60."], "$45 \\div 60 = 0,75$ h"], ["Trouver un pourcentage", ["Partie ÷ total.", "Multiplie par 100."], "$9 \\div 25 \\times 100 = 36$ %"]],
  pieges: [["1 h 30 = 1,30 h.", "1 h 30 = 1,5 h."], ["Ratio 2 : 3, donc $\\dfrac{2}{3}$ du total.", "$\\dfrac{2}{5}$ du total."], ["Faire la moyenne de deux vitesses.", "Distance totale ÷ durée totale."]],
  test: [["90 km/h pendant 20 min ?", "30 km"], ["45 partagé en 4 : 5 ?", "20 et 25"], ["15 % de 60 ?", "9"]],
};
export const cartes = [
  formule("Distance, vitesse, durée", r`$d = v \times t$ donc $v = \dfrac{d}{t}$ et $t = \dfrac{d}{v}$`),
  formule("45 minutes en heures", "$45 \\div 60 = 0,75$ h"),
  methode("Partager selon un ratio a : b", ["J'additionne les parts : a + b", "Je divise le total pour avoir une part", "Je multiplie par a, puis par b"]),
  formule("Trouver un pourcentage", r`$\dfrac{\text{partie}}{\text{total}} \times 100$`),
  formule("Calculer 30 % de 80", r`$\dfrac{30}{100} \times 80 = 24$`),
];
export const retenir = ["Distance = vitesse × durée, avec les heures en écriture décimale.", "Ratio : compte d'abord toutes les parts.", "Pourcentage : combien pour 100."];
export const labo = route;
