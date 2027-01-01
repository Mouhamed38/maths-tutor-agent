import { E, choix, nombre, but, paires, pas, partie, cours, formule, methode } from "../dsl.js";
import { V, B, O, DOUX, TRAIT, ENCRE } from "./outils.js";
import { tableau } from "./outils_college.js";


const pisc = (p = {}) => ["libre", { w: 360, h: 200, init: { t: 0 }, curseurs: { t: { nom: "Temps", min: 0, max: 8, fmt: (v) => v + " min" } }, dessine: (sc, s, x) => { const h = 20 + 10 * s.t, X = (t) => 180 + 20 * t, Y = (v) => 170 - 1.4 * v; sc.rect(20, 30, 110, 140, "none", { stroke: ENCRE, "stroke-width": 2.5 }); sc.rect(21.5, 170 - 1.25 * h, 107, 1.25 * h - 1.5, B, { opacity: .8 }); sc.txt(75, 190, h + " cm", B, { "font-weight": 700 }); for (let v = 0; v <= 100; v += 20) { sc.seg(180, Y(v), 345, Y(v), TRAIT, { "stroke-width": 1 }); sc.txt(168, Y(v) + 4, v, DOUX, { "font-size": 10 }); } for (let t = 0; t <= 8; t++) { sc.txt(X(t), 186, t, DOUX, { "font-size": 10 }); if (t <= s.t) { sc.rond(X(t), Y(20 + 10 * t), 4, O); if (t) sc.seg(X(t - 1), Y(10 + 10 * t), X(t), Y(20 + 10 * t), O, { "stroke-width": 2 }); } } x.lire(`À ${s.t} min, il y a **${h} cm** d'eau.`); }, ...p }];
const carre = ["libre", { w: 360, h: 180, init: { c: 2 }, curseurs: { c: { nom: "Côté", min: 1, max: 8, fmt: (v) => v + " cm" } }, dessine: (sc, s, x) => { const e = 18; sc.rect(20, 165 - e * s.c, e * s.c, e * s.c, V, { opacity: .8 }); [[`Périmètre : ${4 * s.c} cm`, 4 * s.c, B], [`Aire : ${s.c * s.c} cm²`, s.c * s.c, O]].forEach(([t, v, c], i) => { sc.rect(190, 50 + 60 * i, Math.max(3, v * 2.4), 22, c, { rx: 4 }); sc.txt(190, 42 + 60 * i, t, c, { "text-anchor": "start", "font-weight": 700, "font-size": 14 }); }); x.lire(`Pour $c = ${s.c}$ : périmètre $4c = ${4 * s.c}$, aire $c^2 = ${s.c * s.c}$`); } }];

export const intro = {
  pourquoi: "Plus tu pédales longtemps, plus tu vas loin. Plus la piscine se remplit, plus l'eau monte. Souvent, une grandeur **dépend** d'une autre. Si on connaît le lien, on peut prévoir.",
  savoir: ["dire quelle grandeur dépend de l'autre ;", "passer d'une phrase à un tableau, une formule, un graphique ;", "lire une information sur un graphique."],
  avant: ["Une lettre remplace un nombre.", "Lire les coordonnées d'un point."],
};
export const etapes = [
  ...partie("1. L'une dépend de l'autre", [
    { titre: "La piscine se remplit", ...E("Au départ, il y a 20 cm d'eau. Fais passer le temps et regarde l'eau monter.", pisc(), but("Attends que l'eau arrive à **70 cm**.", (s) => s.t === 5, { t: 5 }, "Il faut 5 minutes. La hauteur de l'eau **dépend** du temps. On dit : la hauteur **en fonction du** temps.")) },
    cours("« En fonction de »", "« La hauteur **en fonction du** temps » veut dire : si tu me donnes le temps, je te donne la hauteur.\n\nLe temps est la grandeur qu'on choisit. La hauteur est celle qui en dépend."),
    { titre: "Qui dépend de qui ?", ...E("", null, paires("Complète : « ... en fonction de ... »", [["Le prix à la pompe", "du nombre de litres"], ["Le périmètre d'un carré", "de son côté"], ["La distance parcourue", "de la durée du trajet"]], "On se demande : quelle grandeur je choisis, laquelle j'obtiens ?")) },
  ]),
  ...partie("2. Trois façons de le dire", [
    { titre: "La formule", ...E("L'eau part de 20 cm et monte de 10 cm par minute. On note $t$ le temps en minutes.", null, choix("Quelle formule donne la hauteur ?", ["$20 + 10 \\times t$", "$20 \\times t + 10$", "$30 \\times t$"], 0, "20 au départ, puis 10 pour **chaque** minute. Vérifie avec $t = 5$ : $20 + 50 = 70$.", { 2: "À $t = 0$, il n'y aurait pas d'eau." })) },
    { titre: "Le tableau", ...E("", tableau(["Temps", "Hauteur"], [[0, 20], [1, 30], [2, 40], [6, "?"]]), nombre("Quelle hauteur à 6 minutes ?", 80, "$20 + 10 \\times 6 = 80$.", { u: "cm" })) },
    cours("Le graphique", "On met **en bas** la grandeur qu'on choisit (le temps), et **en hauteur** celle qui en dépend.\n\nChaque colonne du tableau devient un point : le couple $(2\\ ;\\ 40)$ veut dire « à 2 minutes, 40 cm ».\n\nIci, les points sont alignés, mais la droite ne part pas de l'origine : la hauteur n'est **pas proportionnelle** au temps, parce qu'il y avait déjà 20 cm."),
    { titre: "Lire à l'envers", ...E("Sur le graphique, on peut partir de la hauteur pour trouver le temps.", pisc({ init: { t: 8 } }), nombre("À quel moment y a-t-il 60 cm d'eau ?", 4, "On part de 60 sur l'axe vertical, on va jusqu'au point orange, on descend : 4.", { u: "min" })) },
  ]),
  ...partie("3. Ça ne monte pas toujours pareil", [
    { titre: "Le carré qui grandit", ...E("Le périmètre et l'aire dépendent tous les deux du côté. Agrandis le carré.", carre, choix("Quand le côté double, que fait l'aire ?", ["Elle est multipliée par 4", "Elle double aussi", "Elle ne change pas"], 0, "Côté 2 : aire 4. Côté 4 : aire 16. Le périmètre, lui, double : il est proportionnel au côté.")) },
    { titre: "Raconte l'histoire", ...E("Un graphique montre la distance de Zoé à sa maison selon l'heure.", null, paires("Que fait Zoé ?", [["La courbe monte", "elle s'éloigne de chez elle"], ["La courbe est plate", "elle est arrêtée"], ["La courbe descend", "elle rentre"], ["La courbe touche l'axe du bas", "elle est à la maison"]], "Un graphique raconte une histoire : on le lit de gauche à droite.")) },
  ]),
];
export const defi = [E("**Défi.** Une bougie de 20 cm fond de 2 cm par heure. $h$ est la durée en heures.", null, choix("Quelle formule donne sa taille ?", ["$20 - 2h$", "$2h - 20$", "$18h$", "$20 + 2h$"], 0, "Elle part de 20 et perd 2 par heure. Au bout de 10 heures, elle est terminée : $20 - 20 = 0$."))];
export const fiche = {
  idee: "« A en fonction de B » : je choisis B, et cela me donne A.",
  cours: [["Trois écritures", "Une formule, un tableau, un graphique : la même information."], ["Graphique", "En bas, ce qu'on choisit. En hauteur, ce qui en dépend."], ["Proportionnel ou non", "Proportionnel seulement si la droite passe par l'origine."]],
  methodes: [["Trouver une formule", ["Cherche la valeur au départ.", "Cherche ce qui s'ajoute à chaque fois.", "Écris : départ + ajout × nombre de fois.", "Teste avec une valeur connue."], "$20 + 10t$"]],
  pieges: [["Confondre les deux axes.", "« En fonction du temps » : le temps est en bas."], ["Oublier la valeur de départ.", "$10t$ au lieu de $20 + 10t$."]],
  test: [["Taxi : 4 € puis 2 € par km. Formule ?", "$4 + 2k$"], ["Courbe plate ?", "La grandeur ne change pas"], ["Point (3 ; 50) : temps et hauteur ?", "À 3 min, 50 cm"]],
};
export const cartes = [
  formule("« La hauteur en fonction du temps » : que met-on en bas du graphique ?", "Le temps, la grandeur qu'on choisit"),
  methode("Trouver une formule", ["Je repère la valeur de départ", "Je repère ce qui s'ajoute à chaque fois", "Départ + ajout × nombre de fois", "Je teste"]),
  formule("Une courbe qui monte, plate, qui descend", "La grandeur augmente, ne change pas, diminue"),
  formule("$20 + 10t$ : que veulent dire 20 et 10 ?", "20 : la valeur au départ\n10 : ce qui s'ajoute à chaque minute"),
];
export const retenir = ["Une formule, un tableau ou un graphique : la même histoire.", "En bas, ce qu'on choisit."];
export const labo = pisc();
