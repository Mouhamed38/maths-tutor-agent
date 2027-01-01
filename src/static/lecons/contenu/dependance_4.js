import { E, choix, nombre, but, tri, paires, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, DOUX, TRAIT, ENCRE, axe } from "./outils.js";


const boite = ["libre", { w: 360, h: 120, init: { x: 1 }, curseurs: { x: { nom: "Nombre qui entre", min: -3, max: 8 } }, dessine: (sc, s, x) => { sc.rect(110, 25, 140, 70, V, { rx: 12, opacity: .35, stroke: V, "stroke-width": 2 }); sc.txt(180, 55, "× 3", ENCRE, { "font-weight": 700, "font-size": 18 }); sc.txt(180, 80, "+ 2", ENCRE, { "font-weight": 700, "font-size": 18 }); sc.txt(50, 68, fr(s.x), B, { "font-weight": 700, "font-size": 26 }); sc.txt(90, 66, "→", DOUX, { "font-size": 20 }); sc.txt(270, 66, "→", DOUX, { "font-size": 20 }); sc.txt(315, 68, fr(3 * s.x + 2), O, { "font-weight": 700, "font-size": 26 }); x.lire(`$3 \\times ${s.x < 0 ? `(${s.x})` : s.x} + 2 = ${3 * s.x + 2}$`); } }];
const C4 = [[0, 10], [2, 6], [4, 4], [7, 10], [10, 18], [13, 20], [16, 18], [20, 12], [24, 8]];
const temp = (u) => { for (let i = 1; i < C4.length; i++) if (u <= C4[i][0]) { const [a, b] = C4[i - 1], [c, d] = C4[i]; return b + (d - b) * (u - a) / (c - a); } return NaN; };
const jour = ["repere", { x: [-2, 25], y: [-3, 22], h: 250, grad: 2, gradY: 2, courbes: [{ f: (x) => (x < 0 || x > 24 ? NaN : temp(x)) }], points: [{ nom: "P", x: 0, sur: temp, axe: "x", dom: [0, 24] }], lecture: (s) => `À **${s.P.x} h**, il fait **${fr(temp(s.P.x), 1)} °C**` }];
const rect = ["libre", { w: 360, h: 190, init: { x: 1 }, curseurs: { x: { nom: "Largeur $x$", min: 1, max: 9, fmt: (v) => v + " m" } }, dessine: (sc, s, x) => { const e = 13, L = 10 - s.x; sc.rect(15, 20, L * e, s.x * e, G, { opacity: .6, stroke: G, "stroke-width": 2 }); sc.txt(15 + L * e / 2, 14, L + " m", B, { "font-size": 12, "font-weight": 700 }); const X = (v) => 165 + 18 * v, Y = (v) => 165 - 5.4 * v; for (let v = 0; v <= 25; v += 5) { sc.seg(X(0), Y(v), X(10), Y(v), TRAIT); sc.txt(X(0) - 11, Y(v) + 4, v, DOUX, { "font-size": 10 }); } for (let i = 0; i <= 10; i++) { sc.txt(X(i), 182, i, DOUX, { "font-size": 10 }); sc.rond(X(i), Y(i * (10 - i)), i === s.x ? 7 : 3, i === s.x ? O : V); } x.lire(`Largeur ${s.x} m, longueur ${L} m : aire **${s.x * L} m²**`); } }];

export const intro = {
  pourquoi: "La température dépend de l'heure. Le prix dépend du nombre de places. L'aire d'un enclos dépend de sa largeur. Quand une grandeur en commande une autre, on peut la suivre avec un graphique ou une formule.",
  savoir: ["dire « en fonction de » ;", "utiliser une formule ;", "lire un graphique dans les deux sens ;", "chercher une valeur la plus grande."],
  avant: ["Remplacer une lettre par un nombre.", "Lire des coordonnées."],
};
export const etapes = [
  ...partie("1. La machine à nombres", [
    { titre: "Un nombre entre, un nombre sort", ...E("Cette machine multiplie par 3, puis ajoute 2.", boite, but("Fais sortir **20**.", (s) => s.x === 6, { x: 6 }, "$3 \\times 6 + 2 = 20$.", "Remonte la machine : 20, puis - 2, puis ÷ 3.")) },
    cours("« En fonction de »", "Si $x$ entre, il sort $3x + 2$.\n\nLe résultat change quand $x$ change. On dit qu'il **dépend** de $x$, ou qu'il s'exprime **en fonction de** $x$.\n\nDans la vie : le prix **en fonction du** nombre de places, la distance **en fonction du** temps."),
    { titre: "Écrire la formule", ...E("Un cinéma : 15 € la carte, puis 5 € par film. On note $n$ le nombre de films.", null, choix("Quel est le prix total en fonction de $n$ ?", ["$15 + 5n$", "$20n$", "$15n + 5$"], 0, "La carte se paie une seule fois, les 5 € pour chaque film.", { 1: "On ne paie pas la carte à chaque film." })) },
    { titre: "Utiliser la formule", ...E("Prix : $15 + 5n$.", null, paires("Associe.", [["Prix de 4 films", "35 €"], ["Prix de 10 films", "65 €"], ["Nombre de films pour 50 €", "7 films"]], "Pour 50 € : $50 - 15 = 35$, puis $35 \\div 5 = 7$.")) },
  ]),
  ...partie("2. Lire une courbe", [
    { titre: "La température du jour", ...E("En bas, l'heure. À gauche, la température. Déplace le point P sur la courbe.", jour, but("Place P au moment le plus **chaud**.", (s) => s.P.x === 13, { P: { x: 13, y: 20 } }, "Le point le plus haut : 20 °C à 13 h.")) },
    { titre: "Dans l'autre sens", ...E("On connaît la température, on cherche l'heure. Attention, il peut y avoir plusieurs réponses !", jour, choix("À quelles heures fait-il exactement 18 °C ?", ["À 10 h et à 16 h", "À 10 h seulement", "À 13 h"], 0, "On trace une ligne horizontale à 18 : elle coupe la courbe **deux** fois.")) },
    cours("Deux lectures", "**De l'heure vers la température** : pars du bas, monte jusqu'à la courbe, va à gauche. Il y a **une seule** réponse.\n\n**De la température vers l'heure** : pars de la gauche, va jusqu'à la courbe, descends. Il peut y avoir **zéro, une ou plusieurs** réponses."),
  ]),
  ...partie("3. Chercher le maximum", [
    { titre: "L'enclos du lapin", ...E("Avec 20 m de grillage, on fait un enclos rectangulaire. Largeur plus longueur font 10 m. À droite, l'aire en fonction de la largeur.", rect, but("Trouve l'enclos qui a la **plus grande aire**.", (s) => s.x === 5, { x: 5 }, "Un carré de 5 m : 25 m². Le périmètre n'a pas changé, mais l'aire, oui.")) },
    { titre: "Proportionnel ?", ...E("", null, tri("La deuxième grandeur est-elle proportionnelle à la première ?", ["Oui", "Non"], [["Nombre de croissants et prix", 0], ["Largeur de l'enclos et aire", 1], ["Nombre de films avec la carte à 15 €", 1], ["Côté d'un carré et périmètre", 0]], "Proportionnel : on multiplie toujours par le même nombre. Sur un graphique, c'est une droite **qui passe par l'origine**.")) },
  ]),
];
export const defi = [E("**Défi.** Sans carte, un film coûte 8 €. Avec la carte à 15 €, chaque film coûte 5 €.", null, nombre("À partir de combien de films la carte rend-elle le prix total plus petit ou égal ?", 5, "On gagne 3 € par film. Il faut rembourser 15 € : $15 \\div 3 = 5$ films. À 5 films, les deux coûtent 40 €.", { u: "films" }))];
export const fiche = {
  idee: "Une grandeur dépend d'une autre : on l'écrit avec une formule, un tableau ou un graphique.",
  cours: [["En fonction de", "$15 + 5n$ : le prix en fonction du nombre de films $n$."], ["Lire un graphique", "Du bas vers la courbe, puis à gauche. Ou l'inverse."], ["Proportionnalité", "Droite qui passe par l'origine."]],
  methodes: [["Écrire une formule", ["Choisis une lettre pour la grandeur qu'on connaît.", "Essaie avec 2 ou 3 nombres.", "Remplace le nombre par la lettre."], "$15 + 5 \\times 2$, donc $15 + 5n$"]],
  pieges: [["Oublier une réponse sur la courbe.", "La ligne horizontale peut la couper plusieurs fois."], ["Confondre les deux axes.", "Lis toujours leurs noms."]],
  test: [["$2x - 3$ pour $x = 5$ ?", "7"], ["Quel $x$ donne $2x - 3 = 11$ ?", "7"], ["Droite qui ne passe pas par l'origine ?", "Pas proportionnel"]],
};
export const cartes = [
  formule("« Le prix en fonction du nombre de places »", "Le prix dépend du nombre de places"),
  methode("Lire l'heure où il fait 18 °C", ["Je pars de 18 sur l'axe vertical", "Je vais à l'horizontale jusqu'à la courbe", "Je descends lire l'heure", "Je regarde s'il y a d'autres points"]),
  formule("Graphique d'une situation proportionnelle", "Une droite qui passe par l'origine"),
  methode("Trouver une formule", ["J'essaie avec quelques nombres", "Je repère ce qui change", "Je remplace par une lettre"]),
];
export const retenir = ["« En fonction de » veut dire « dépend de ».", "Une valeur de départ donne une seule réponse, l'inverse pas toujours."];
export const labo = jour;
