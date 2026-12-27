import { E, choix, nombre, but, tri, paires, r } from "../dsl.js";
import { fr } from "../base.js";
const L = ["km", "hm", "dam", "m", "dm", "cm", "mm"];
export const etapes = [
  { titre: "La longueur ne change pas, seule la lecture change", ...E("Touche les unités du haut. Les chiffres **restent en place** : c'est la virgule qui saute.", ["unites", { unites: L, depart: 1, valeur: 49.37 }]) },
  E("Voici 49,37 hm.", ["unites", { unites: L, depart: 1, valeur: 49.37 }], but("Lis cette longueur en **dm**.", (s) => s.u === 4, { u: 4 }, "$49,37$ hm $= 49\\,370$ dm. Unité plus petite → nombre plus grand : trois colonnes, donc $\\times 1\\,000$.")),
  E("L'unité devient plus petite, il en faut **plus**.", null, tri("Que fait le nombre ?", ["On multiplie", "On divise"], [["km → m", 0], ["cm → m", 1], ["g → kg", 1], ["L → mL", 0], ["t → kg", 0]], "Vers une unité plus petite on multiplie, vers une plus grande on divise.")),
  E("", ["unites", { unites: ["kg", "hg", "dag", "g", "dg", "cg", "mg"], depart: 3, valeur: 45.3 }], nombre("Convertis 45,3 g en mg.", 45300, "Trois colonnes plus loin : $\\times 1\\,000$.", { u: "mg", i: "Touche « mg » sur la figure pour vérifier." })),
  { titre: "Les aires : deux colonnes", ...E("Un carré de 1 m de côté, c'est 10 dm sur 10 dm. Colorie une ligne, puis tout le carré.", ["grille", { cols: 10, ligs: 10, nomN: "Carrés de 1 dm²", lecture: (s) => `${s.n} dm² sur les 100 qui remplissent 1 m²` }], but("Remplis le mètre carré.", (s) => s.n === 100, { n: 100 }, "$1$ m² $= 10 \\times 10 = 100$ dm². D'où **2 colonnes** par unité d'aire.")) },
  E("Deux chiffres par unité, cette fois.", ["unites", { unites: ["hm²", "dam²", "m²", "dm²", "cm²"], dim: 2, depart: 2, valeur: 3.5 }], nombre("Convertis 3,5 m² en dam².", .035, "On recule d'une unité, donc on divise par 100 : $0,035$ dam².", { u: "dam²", i: "Touche dam² sur la figure." })),
  { titre: "Les volumes : trois colonnes", ...E("Empile des cubes de 1 dm : pour un cube de 1 m de côté, il en faudrait $10 \\times 10 \\times 10$. Regarde déjà comment les couches se multiplient.", ["solide", { types: ["pave"], init: { L: 2, l: 2, h: 1 } }], choix("Combien de dm³ dans 1 m³ ?", ["1 000", "100", "10", "10 000"], 0, "$10 \\times 10 \\times 10 = 1\\,000$ : **3 colonnes** par unité de volume.", { 1: "Ça, c'est une seule couche.", 2: "Ça, c'est une seule rangée." })) },
  E("À retenir : **1 L = 1 dm³** et **1 mL = 1 cm³**.", ["unites", { unites: ["m³", "dm³", "cm³", "mm³"], dim: 3, depart: 1, valeur: 2.34 }], nombre("Convertis 234 cL en dm³.", 2.34, "$234$ cL $= 2,34$ L $= 2,34$ dm³.", { u: "dm³", i: "Passe d'abord en litres." })),
  { titre: "Les durées : on compte par 60", ...E("Une heure, c'est 60 minutes, pas 100 !", ["doubleDroite", { haut: "Heures", bas: "Minutes", max: 3, grad: .5, pas: .1, k: 60, u1: r`\text{ h}`, u2: r`\text{ min}` }], but("Place le curseur sur **2,4 h**.", (s) => Math.abs(s.x - 2.4) < 1e-6, { x: 2.4 }, "$2,4$ h $= 144$ min $= 2$ h $24$ min, et surtout pas 2 h 40.")) },
  E("", null, paires("Associe.", [["15 min", "0,25 h"], ["45 min", "0,75 h"], ["6 min", "0,1 h"], ["2 h 30", "150 min"]], "Pour passer des minutes aux heures décimales, on divise par 60.")),
  { titre: "Les vitesses", ...E("1 m/s, c'est 3 600 m en une heure, donc 3,6 km/h.", ["doubleDroite", { haut: "m/s", bas: "km/h", max: 30, grad: 5, k: 3.6, u1: r`\text{ m/s}`, u2: r`\text{ km/h}` }], but("À quelle vitesse en m/s roule une voiture à **90 km/h** ?", (s) => s.x === 25, { x: 25 }, "$90 \\div 3,6 = 25$ m/s. Elle avance de 25 mètres **chaque seconde**.", (s) => `Là, tu es à ${fr(s.x * 3.6)} km/h.`)) },
];
export const defi = [
  E("**Défi de Première.** Un robinet débite 12 L par minute.", null, nombre("Quel est ce débit en m³ par heure ?", .72, "$12 \\times 60 = 720$ L par heure, et $720$ L $= 0,72$ m³.", { u: "m³/h", i: "D'abord les litres en une heure, puis 1 m³ = 1 000 L." })),
  E("", null, nombre("Un champ de 2,5 ha est vendu 0,80 € le m². Quel est son prix ?", 20000, "$1$ ha $= 10\\,000$ m², donc $25\\,000 \\times 0,8 = 20\\,000$ €.", { u: "€", i: "Un hectare est un carré de 100 m de côté." })),
];
export const retenir = ["Longueurs, masses, capacités : 1 colonne. Aires : 2. Volumes : 3.", "1 L = 1 dm³, 1 ha = 10 000 m²", "m/s → km/h : × 3,6. km/h → m/s : ÷ 3,6."];
export const labo = ["unites", { unites: L, depart: 3, valeur: 12.5 }];
