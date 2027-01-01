import { E, choix, but, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { B, G, O, DOUX, ENCRE, trajet } from "./outils.js";
import { horloge } from "./outils_college.js";


const frise = (deb, fin, sauts, p = {}) => ["libre", { w: 360, h: 120, init: { n: 0 }, curseurs: { n: { nom: "Sauts", min: 0, max: sauts.length } }, dessine: (sc, s, x) => {
  const X = (t) => 25 + 310 * (t - deb) / (fin - deb), h = (t) => `${Math.floor(t / 60)} h ${String(t % 60).padStart(2, "0")}`; sc.seg(15, 75, 345, 75, DOUX, { "stroke-width": 2 }); let t = deb, tot = 0; sc.seg(X(t), 69, X(t), 81, ENCRE); sc.txt(X(t), 99, h(t), ENCRE, { "font-size": 12 });
  sauts.slice(0, s.n).forEach((d, i) => { const a = X(t), b = X(t + d); sc.chemin(`M${a} 72Q${(a + b) / 2} ${72 - Math.min(55, 18 + (b - a) * .3)} ${b} 72`, [O, G, B][i % 3], { "stroke-width": 3 }); sc.txt((a + b) / 2, Math.max(16, 50 - (b - a) * .15), d >= 60 ? `${d / 60} h` : `${d} min`, [O, G, B][i % 3], { "font-weight": 700, "font-size": 13 }); t += d; tot += d; sc.seg(b, 69, b, 81, ENCRE); sc.txt(b, i % 2 ? 99 : 113, h(t), ENCRE, { "font-size": 12 }); });
  x.lire(s.n ? `Depuis le départ : **${tot >= 60 ? Math.floor(tot / 60) + " h " : ""}${tot % 60 || tot < 60 ? tot % 60 + " min" : ""}**` : "Fais avancer les sauts.");
}, ...p }];

export const intro = {
  pourquoi: "Le film commence à 14 h 45 et dure 1 h 50. À quelle heure finit-il ? Si tu additionnes comme d'habitude, tu trouves 15 h 95... qui n'existe pas ! Avec le temps, les paquets ne sont pas de 10, mais de **60**.",
  savoir: ["lire une horloge ;", "calculer une durée ou une heure d'arrivée ;", "convertir des heures, minutes et secondes."],
  avant: ["La division euclidienne : quotient et reste."],
};
export const etapes = [
  ...partie("1. Lire l'heure", [
    { titre: "Les deux aiguilles", ...E("La petite aiguille orange montre les heures. La grande aiguille bleue montre les minutes : chaque nombre compte pour 5 minutes.", horloge({ h: 8, m: 0 }), but("Règle l'horloge sur **14 h 35**.", (s) => s.h === 14 && s.m === 35, { h: 14, m: 35 }, "La grande aiguille est sur le 7 : $7 \\times 5 = 35$. La petite est entre 2 et 3, car 14 h, c'est 2 h de l'après-midi.")) },
    { titre: "Le langage de tous les jours", ...E("", null, paires("Associe.", [["Cinq heures et quart", "5 h 15"], ["Six heures moins le quart", "5 h 45"], ["Cinq heures et demie", "5 h 30"], ["Six heures moins dix", "5 h 50"]], "« Et quart » : 15 min de plus. « Moins le quart » : 15 min avant.")) },
  ]),
  ...partie("2. Des paquets de 60", [
    cours("Les unités de temps", "1 minute = **60** secondes\n\n1 heure = **60** minutes = 3 600 secondes\n\n1 jour = **24** heures\n\nOn écrit h pour heure, min pour minute, s pour seconde."),
    exemple("Convertir 200 minutes", "200 min, c'est combien d'heures et de minutes ?", [["$200 = 60 \\times 3 + 20$", "On fait des paquets de 60 : c'est une division euclidienne."], ["3 h 20 min", "3 paquets, donc 3 heures, et 20 minutes qui restent."]]),
    { titre: "À toi", ...E("", null, paires("Associe.", [["90 min", "1 h 30 min"], ["2 h 10 min", "130 min"], ["75 s", "1 min 15 s"], ["3 h", "180 min"]], "$2 \\times 60 + 10 = 130$.")) },
    { titre: "Le piège de la virgule", ...E("1,5 h, c'est 1 heure et la **moitié** d'une heure.", null, choix("1,5 h, c'est...", ["1 h 30 min", "1 h 50 min", "1 h 05 min"], 0, "La moitié de 60 minutes : 30 minutes. La virgule compte en dixièmes, pas en minutes.")) },
  ]),
  ...partie("3. Calculer avec le temps", [
    { titre: "Avancer par sauts", ...E("Le film commence à 14 h 45 et dure 1 h 50. On avance par petits sauts : d'abord jusqu'à l'heure juste.", frise(885, 995, [15, 60, 35]), but("Fais tous les sauts.", (s) => s.n === 3, { n: 3 }, "15 min jusqu'à 15 h, puis 1 h jusqu'à 16 h, puis 35 min. Il finit à **16 h 35**. Et $15 + 60 + 35 = 110$ min, c'est bien 1 h 50.")) },
    { titre: "Combien de temps ?", ...E("Le train part à 9 h 40 et arrive à 12 h 15.", frise(580, 735, [20, 120, 15]), choix("Combien de temps dure le trajet ?", ["2 h 35 min", "3 h 25 min", "2 h 75 min"], 0, "20 min jusqu'à 10 h, 2 h jusqu'à 12 h, puis 15 min.")) },
    exemple("En posant", "2 h 45 min + 1 h 30 min", [["3 h 75 min", "On additionne les heures, puis les minutes."], ["75 min = 1 h 15 min", "75 dépasse 60 : on fait un paquet."], ["4 h 15 min", "On ajoute cette heure."]]),
    { titre: "À toi", ...E("Un cours commence à 10 h 50 et dure 55 minutes.", null, pas("À quelle heure finit-il ?", [["De 10 h 50 à 11 h", [["10 min", true], ["50 min", false, "$50 + 10 = 60$."]], "Premier saut."], ["Il reste à avancer de", [["45 min", true], ["55 min", false, "On a déjà avancé de 10 min."]], "Ensuite."], ["11 h et 45 min", [["11 h 45", true], ["11 h 05", false, "On ajoute 45 min à 11 h."]], "Termine."]], "Il finit à 11 h 45.", "")) },
  ]),
];
export const defi = [E("**Défi.** Un avion part à 22 h 50 et vole pendant 3 h 25 min.", null, choix("À quelle heure arrive-t-il ?", ["2 h 15", "1 h 75", "26 h 15", "2 h 05"], 0, "10 min jusqu'à 23 h, 1 h jusqu'à minuit, et il reste 2 h 15 min."))];
export const fiche = {
  idee: "Le temps se compte par paquets de 60, pas de 10. On avance par petits sauts.",
  cours: [["Unités", "1 h = 60 min ; 1 min = 60 s ; 1 jour = 24 h"], ["Attention", "1,5 h = 1 h 30 min"], ["Repères", "Un quart d'heure : 15 min. Trois quarts d'heure : 45 min."]],
  methodes: [["Trouver une durée", ["Avance jusqu'à l'heure juste.", "Avance d'heures en heures.", "Ajoute les dernières minutes."], "9 h 40 à 12 h 15 : 20 min + 2 h + 15 min"], ["Convertir des minutes", ["Divise par 60.", "Le quotient donne les heures, le reste les minutes."], "$200 = 60 \\times 3 + 20$"]],
  pieges: [["14 h 45 + 1 h 50 = 15 h 95", "95 min, c'est 1 h 35 min : 16 h 35."], ["1,5 h = 1 h 50", "1 h 30."]],
  test: [["100 min ?", "1 h 40 min"], ["De 8 h 50 à 9 h 20 ?", "30 min"], ["0,25 h ?", "15 min"]],
};
export const cartes = [
  formule("1 h = ? min ; 1 min = ? s ; 1 h = ? s", "60 min ; 60 s ; 3 600 s"),
  formule("1,5 h en heures et minutes", "1 h 30 min, et pas 1 h 50"),
  methode("Calculer une durée", ["J'avance jusqu'à l'heure juste", "J'avance d'heure en heure", "J'ajoute les dernières minutes"]),
  methode("Convertir 200 min", ["$200 = 60 \\times 3 + 20$", "3 h 20 min"]),
];
export const retenir = ["Le temps se compte par 60.", "On avance par sauts, en passant par l'heure juste."];
export const labo = horloge({ h: 8, m: 0 });
