import { r, E, choix, nombre, but, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { B, O, DOUX, ENCRE } from "./outils.js";


const vit = ["libre", { w: 360, h: 120, init: { v: 18 }, curseurs: { v: { nom: "Vitesse", min: 18, max: 126, pas: 18, fmt: (v) => v + " km/h" } }, dessine: (sc, s, x) => { const m = s.v / 3.6, X = (d) => 20 + 8.8 * d; sc.seg(20, 70, 340, 70, DOUX, { "stroke-width": 3 }); for (let d = 0; d <= 35; d += 5) { sc.seg(X(d), 64, X(d), 76, DOUX); sc.txt(X(d), 94, d + (d === 35 ? " m" : ""), DOUX, { "font-size": 11 }); } sc.seg(20, 70, X(m), 70, O, { "stroke-width": 7 }); sc.txt(X(m), 52, "🚴", ENCRE, { "font-size": 24 }); x.lire(`$${s.v}$ km/h : $${1000 * s.v}$ m en 3 600 s, soit **${fr(m)} m chaque seconde**`.replace(/(\d)(000\$)/, "$1\\,$2")); } }];
const mat = { bois: ["Bois", .6, "#b98a5a"], eau: ["Eau", 1, B], alu: ["Aluminium", 2.7, DOUX], fer: ["Fer", 7.9, ENCRE] };
const mv = ["libre", { w: 360, h: 120, init: { t: "eau", v: 1 }, choix: "t", boutons: Object.entries(mat).map(([k, m]) => [m[0], k]), curseurs: { v: { nom: "Volume", min: 1, max: 10, fmt: (v) => v + " cm³" } }, dessine: (sc, s, x) => { const [n, d, c] = mat[s.t]; for (let i = 0; i < s.v; i++) sc.rect(20 + 33 * i, 30, 30, 30, c, { rx: 3 }); sc.txt(180, 95, `${n} : ${fr(d)} g dans chaque cube de 1 cm³`, c, { "font-weight": 700, "font-size": 13 }); x.lire(`$${fr(d)} \\times ${s.v} = ${fr(Math.round(10 * d * s.v) / 10)}$ g`); } }];

export const intro = {
  pourquoi: "Un sprinteur court à 10 m/s, une voiture en ville roule à 30 km/h. Lequel est le plus rapide ? Impossible à dire sans parler la même langue. Les grandeurs composées, comme la vitesse, mélangent deux unités : il faut savoir passer de l'une à l'autre.",
  savoir: ["lire une unité composée ;", "convertir km/h et m/s ;", "utiliser une masse volumique, un débit, une énergie."],
  avant: ["$d = v \\times t$.", "1 km = 1 000 m et 1 h = 3 600 s."],
};
export const etapes = [
  ...partie("1. Lire l'unité", [
    cours("« Par » veut dire diviser", "km**/**h se lit « kilomètres **par** heure » : on divise des kilomètres par des heures.\n\ng/cm³ : grammes par centimètre cube.\n\nL/min : litres par minute.\n\nL'unité **donne la formule** : pour des km/h, on fait km ÷ h.\n\nIl existe aussi des produits : 2 kW pendant 3 h font $2 \\times 3 = 6$ **kWh** (kilowattheures)."),
    { titre: "Quelle opération ?", ...E("", null, paires("Associe chaque grandeur à son calcul.", [["Débit en L/min", "volume ÷ durée"], ["Masse volumique en g/cm³", "masse ÷ volume"], ["Énergie en kWh", "puissance × durée"], ["Prix au kilo en €/kg", "prix ÷ masse"]], "On lit l'unité, et on a la formule.")) },
  ]),
  ...partie("2. Changer de langue", [
    { titre: "En une seconde", ...E("Le vélo avance pendant exactement **une seconde**. La graduation est en mètres.", vit, but("Trouve la vitesse en km/h qui fait **10 m par seconde**.", (s) => s.v === 36, { v: 36 }, "36 km/h = 10 m/s. Le sprinteur est donc plus rapide que la voiture à 30 km/h !")) },
    exemple("Convertir 90 km/h en m/s", "On change les deux unités.", [["90 km = 90 000 m", "Les kilomètres deviennent des mètres."], ["1 h = 3 600 s", "L'heure devient des secondes."], ["$90\\,000 \\div 3\\,600 = 25$ m/s", "On divise : mètres par seconde."]]),
    { titre: "Dans l'autre sens", ...E("Une gazelle court à 20 m/s.", null, pas("Convertis en km/h.", [["En une heure", [["$20 \\times 3\\,600 = 72\\,000$ m", true], ["$20 \\times 60 = 1\\,200$ m", false, "Ça, c'est en une minute."]], "Il y a 3 600 secondes."], ["En kilomètres", [["72 km", true], ["7,2 km", false, "Divise par 1 000."]], "Convertis les mètres."]], "72 km/h", "Raccourci : on multiplie par 3,6.")) },
  ]),
  ...partie("3. D'autres grandeurs", [
    { titre: "Lourd ou léger ?", ...E("La **masse volumique** dit combien pèse 1 cm³ de matière. Change de matière et de volume.", mv, but("Fabrique un objet de **27 g**.", (s) => s.t === "alu" && s.v === 10, { t: "alu", v: 10 }, "$2,7 \\times 10 = 27$ g d'aluminium. Un objet moins lourd que l'eau pour le même volume flotte : le bois, par exemple.")) },
    { titre: "La bague", ...E("Une bague « en or » pèse 30 g et occupe 2 cm³. L'or pèse environ 19 g/cm³.", null, choix("Est-elle en or pur ?", ["Non, elle fait 15 g/cm³", "Oui", "Non, elle fait 60 g/cm³"], 0, "$30 \\div 2 = 15$ g/cm³ : c'est trop peu.", { 2: "g/cm³ : on divise les grammes par les cm³." })) },
    { titre: "La baignoire", ...E("Un robinet débite 12 L/min. La baignoire contient 150 L.", null, nombre("Combien de minutes faut-il pour la remplir ?", 12.5, "$150 \\div 12 = 12,5$ min, soit 12 min 30 s.", { u: "min" })) },
    { titre: "La facture", ...E("Un radiateur de 1,5 kW fonctionne 4 h. Le kWh coûte 0,20 €.", null, nombre("Combien cela coûte-t-il ?", 1.2, "$1,5 \\times 4 = 6$ kWh, puis $6 \\times 0,20 = 1,20$ €.", { u: "€" })) },
  ]),
];
export const defi = [E("**Défi.** On voit un éclair, et on entend le tonnerre 6 secondes après. Le son parcourt 340 m/s.", null, nombre("À combien de kilomètres est tombé l'éclair ?", 2.04, "$340 \\times 6 = 2\\,040$ m = 2,04 km. D'où l'astuce : secondes ÷ 3 donne à peu près les kilomètres.", { u: "km" }))];
export const fiche = {
  idee: "L'unité dit la formule : km/h, c'est des kilomètres divisés par des heures.",
  cours: [["Vitesse", r`$v = \dfrac{d}{t}$`], ["Masse volumique", r`$\dfrac{\text{masse}}{\text{volume}}$, en g/cm³ ou kg/m³`], ["Débit", r`$\dfrac{\text{volume}}{\text{durée}}$`], ["Énergie", "puissance × durée, en kWh"]],
  methodes: [["km/h en m/s", ["Multiplie par 1 000.", "Divise par 3 600.", "Raccourci : divise par 3,6."], "90 km/h = 25 m/s"], ["m/s en km/h", ["Multiplie par 3,6."], "20 m/s = 72 km/h"]],
  pieges: [["Changer une seule des deux unités.", "km **et** h."], ["Multiplier par 60 pour passer des secondes aux heures.", "3 600 s dans une heure."]],
  test: [["54 km/h en m/s ?", "15 m/s"], ["5 cm³ de fer à 7,9 g/cm³ ?", "39,5 g"], ["2 kW pendant 30 min ?", "1 kWh"]],
};
export const cartes = [
  formule("Passer de km/h à m/s", "On divise par 3,6 (par exemple 36 km/h = 10 m/s)"),
  formule("Passer de m/s à km/h", "On multiplie par 3,6"),
  formule("Masse volumique", r`$\dfrac{\text{masse}}{\text{volume}}$`),
  formule("Énergie en kWh", "puissance (kW) × durée (h)"),
  methode("Retrouver une formule avec l'unité", ["Je lis l'unité à voix haute", "« par » : je divise", "Je vérifie que tout est dans ces unités"]),
];
export const retenir = ["« Par » veut dire diviser.", "36 km/h = 10 m/s.", "Convertis avant de calculer."];
export const labo = vit;
