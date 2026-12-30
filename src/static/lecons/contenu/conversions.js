import { r, E, nombre, but, tri, paires, pas, partie, exemple, cours, formule } from "../dsl.js";
import { fr } from "../base.js";
import { plus } from "./outils.js";
const L = ["km", "hm", "dam", "m", "dm", "cm", "mm"];

export const intro = {
  pourquoi: "Une recette en centilitres, un verre doseur en litres. Une vitesse en m/s, un panneau en km/h. Changer d'unité est l'erreur la plus fréquente en physique comme en maths. On va la supprimer.",
  savoir: ["convertir des longueurs, des masses et des litres ;", "convertir des aires et des volumes ;", "convertir des durées et des vitesses."],
  avant: ["Multiplier et diviser par 10, 100 ou 1 000."],
};
export const etapes = [
  ...partie("1. Longueurs, masses, litres", [
    { titre: "La virgule saute", ...E("Touche les unités du haut. La longueur ne change pas, les chiffres restent en place : seule la virgule se déplace.", ["unites", { unites: L, depart: 3, valeur: 49.37 }], but("Lis 49,37 m en **centimètres**.", (s) => s.u === 5, { u: 5 }, r`$49,37$ m $= 4\,937$ cm. Le mètre et le centimètre sont à deux colonnes : on multiplie par 100.`)) },
    cours("Plus petite unité, plus grand nombre", "Il faut 100 centimètres pour faire 1 mètre. Donc, avec une unité **plus petite**, il en faut **plus** : on multiplie.\n\nVers une unité **plus grande**, il en faut moins : on divise.\n\nÀ connaître : k veut dire 1 000 (km, kg), c veut dire un centième (cm, cL), m veut dire un millième (mm, mL, mg)."),
    { titre: "Multiplier ou diviser ?", ...E("", null, tri("Que fait-on au nombre ?", ["On multiplie", "On divise"], [["km → m", 0], ["cm → m", 1], ["g → kg", 1], ["L → mL", 0]], "Vérifie avec un exemple : 1 km = 1 000 m, le nombre a grandi.")) },
    { titre: "À toi", ...E("", ["unites", { unites: ["kg", "hg", "dag", "g", "dg", "cg", "mg"], depart: 3, valeur: 45.3 }], nombre("Convertis 45,3 g en mg.", 45300, r`Trois colonnes : $\times 1\,000$.`, { u: "mg", i: "Touche « mg » sur la figure." })) },
    E("", null, nombre("Une bouteille contient 75 cL. Combien de litres ?", .75, r`$75 \div 100 = 0,75$ L.`, { u: "L", i: "100 cL font 1 L." })),
  ]),
  ...partie("2. Aires et volumes", [
    { titre: "Un mètre carré", ...E("Voici un carré de 1 m de côté, soit 10 dm sur 10 dm. Chaque petite case est un carré de 1 dm de côté.", ["grille", { cols: 10, ligs: 10, nomN: "Carrés de 1 dm²", lecture: (s) => `${s.n} dm² sur les 100 qui remplissent 1 m²` }], but("Remplis le mètre carré.", (s) => s.n === 100, { n: 100 }, r`Il faut $10 \times 10 = 100$ petits carrés : $1$ m² $= 100$ dm², et pas 10.`)) },
    cours("Deux colonnes, trois colonnes", "Pour une longueur, chaque unité vaut 10 fois la suivante : **1 colonne**.\n\n" + r`Pour une aire, $10 \times 10 = 100$ fois : **2 colonnes**.` + "\n\n" + r`Pour un volume, $10 \times 10 \times 10 = 1\,000$ fois : **3 colonnes**.`),
    { titre: "À toi : une aire", ...E("", ["unites", { unites: ["hm²", "dam²", "m²", "dm²", "cm²"], dim: 2, depart: 2, valeur: 3.5 }], nombre("Convertis 3,5 m² en cm².", 35000, r`Deux unités plus loin, donc 4 colonnes : $\times 10\,000$.`, { u: "cm²", i: "Touche cm² sur la figure." })) },
    { titre: "Litres et volumes", ...E("Deux égalités à connaître : **1 L = 1 dm³** et **1 mL = 1 cm³**. Un litre, c'est donc un cube de 10 cm de côté. Touche dm³ sur la figure.", ["unites", { unites: ["m³", "dm³", "cm³", "mm³"], dim: 3, depart: 0, valeur: 1 }], nombre("Combien de litres dans 1 m³ ?", 1000, r`1 m³ = 1 000 dm³ = 1 000 L.`, { u: "L", i: "Combien de dm³ dans 1 m³ ?" })) },
  ]),
  ...partie("3. Durées et vitesses", [
    { titre: "Une heure a 60 minutes", ...E("1,5 h, ce n'est pas 1 h 50 ! Une demi-heure, c'est 30 minutes.", ["doubleDroite", { haut: "Heures", bas: "Minutes", max: 2, grad: .2, k: 60, u1: r`\text{ h}`, u2: r`\text{ min}` }], but("Place le point sur **1,4 h**.", (s) => Math.abs(s.x - 1.4) < 1e-6, { x: 1.4 }, r`$1,4 \times 60 = 84$ min, soit 1 h 24 min.`)) },
    { titre: "À toi", ...E("Heures vers minutes : on multiplie par 60. Minutes vers heures : on divise par 60.", null, paires("Associe.", [["15 min", "0,25 h"], ["45 min", "0,75 h"], ["6 min", "0,1 h"], ["2 h 30 min", "150 min"]], "15 minutes, c'est un quart d'heure.")) },
    exemple("De m/s à km/h", "Un sprinteur court à 10 m/s. Combien en km/h ?", [["10 m en une seconde", "C'est ce que veut dire 10 m/s."], [r`$10 \times 3\,600 = 36\,000$ m en une heure`, r`Une heure a $60 \times 60 = 3\,600$ secondes.`], ["36 km en une heure : 36 km/h", "On divise par 1 000."], ["En une fois : $10 \\times 3,6 = 36$", "Pour passer de m/s à km/h, on multiplie par 3,6. Dans l'autre sens, on divise."]]),
    { titre: "À toi", ...E("", ["doubleDroite", { haut: "m/s", bas: "km/h", max: 30, grad: 5, k: 3.6, u1: r`\text{ m/s}`, u2: r`\text{ km/h}` }], but("Une voiture roule à **90 km/h**. Combien en m/s ?", (s) => s.x === 25, { x: 25 }, r`$90 \div 3,6 = 25$ m/s. Elle avance de 25 mètres chaque seconde.`, (s) => `Là, tu es à ${fr(s.x * 3.6)} km/h.`)) },
  ]),
];
export const defi = [
  E("**Défi.** Un robinet débite 12 L par minute.", null, nombre("Quel est ce débit en m³ par heure ?", .72, r`$12 \times 60 = 720$ L par heure, et 720 L = 0,72 m³.`, { u: "m³/h", i: "D'abord les litres en une heure, puis 1 m³ = 1 000 L." })),
  E("**Défi.** Un hectare (ha) est un carré de 100 m de côté. Un champ de 2,5 ha est vendu 0,80 € le m².", null, nombre("Quel est son prix ?", 20000, r`$1$ ha $= 10\,000$ m², donc $25\,000 \times 0,8 = 20\,000$ €.`, { u: "€", i: "Combien de m² dans un hectare ?" })),
];
export const fiche = {
  idee: "Unité plus petite : il en faut plus, on multiplie. Unité plus grande : on divise.",
  cours: [["Longueurs, masses, litres", "1 colonne par unité : $\\times 10$ à chaque fois."], ["Aires", "2 colonnes : 1 m² = 100 dm² = 10 000 cm². 1 ha = 10 000 m²."], ["Volumes", "3 colonnes : 1 m³ = 1 000 dm³. 1 L = 1 dm³ et 1 mL = 1 cm³."], ["Durées", "1 h = 60 min = 3 600 s"], ["Vitesses", "m/s vers km/h : $\\times 3,6$. km/h vers m/s : $\\div 3,6$."]],
  methodes: [["Convertir", ["Demande-toi si l'unité d'arrivée est plus petite ou plus grande.", "Compte les colonnes (1, 2 ou 3 par unité).", "Multiplie ou divise.", "Vérifie le bon sens."], r`3,5 m² en cm² : 2 unités, 4 colonnes, $\times 10\,000$ : 35 000 cm².`]],
  pieges: [["1 m² = 10 dm²", "1 m² = 100 dm²"], ["1,5 h = 1 h 50", "1,5 h = 1 h 30"], ["Multiplier pour aller vers une unité plus grande.", "Il en faut moins : on divise."]],
  test: [["2,3 km en m ?", "2 300 m"], ["450 mg en g ?", "0,45 g"], ["250 cm² en dm² ?", "2,5 dm²"], ["0,2 h en minutes ?", "12 min"], ["72 km/h en m/s ?", "20 m/s"]],
};
export const cartes = [
  formule("1 m² en dm² et en cm²", "100 dm² et 10 000 cm²"),
  formule("1 m³ en dm³ et en litres", "1 000 dm³, soit 1 000 L"),
  formule("Litres et volumes : 1 L et 1 mL", "1 L = 1 dm³ et 1 mL = 1 cm³"),
  formule("Passer de m/s à km/h", r`On multiplie par 3,6` + "\nDans l'autre sens, on divise"),
  formule("Passer des heures aux minutes", "On multiplie par 60 : 1,5 h = 90 min"),
  formule("Unité plus petite : multiplier ou diviser ?", "Multiplier : il en faut plus"),
];
export const retenir = ["Longueurs, masses, litres : 1 colonne. Aires : 2. Volumes : 3.", "1 L = 1 dm³ et 1 ha = 10 000 m².", "m/s vers km/h : × 3,6. km/h vers m/s : ÷ 3,6."];
export const labo = ["unites", { unites: L, depart: 3, valeur: 12.5 }];
