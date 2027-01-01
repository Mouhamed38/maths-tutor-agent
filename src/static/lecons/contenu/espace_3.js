import { r, E, choix, nombre, but, paires, pas, partie, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";
import { V, B, G, O, R, DOUX, TRAIT, ENCRE, plan } from "./outils.js";


const boule = ["solide", { types: ["boule"], init: { R: 1 } }];
const coupe = ["libre", { w: 360, h: 200, init: { d: 0 }, curseurs: { d: { nom: "Distance au centre", min: 0, max: 10, fmt: (v) => v + " cm" } }, dessine: (sc, s, x) => { const e = 8, cx = 100, cy = 100, r2 = Math.sqrt(100 - s.d * s.d), y = cy - s.d * e; sc.rond(cx, cy, 80, V, { opacity: .25, stroke: V, "stroke-width": 2 }); sc.add("ellipse", { cx, cy: y, rx: r2 * e, ry: r2 * e * .22, fill: O, opacity: .75 }); sc.rond(cx, cy, 3, ENCRE); sc.txt(cx - 12, cy + 14, "O", ENCRE, { "font-weight": 700 }); if (s.d) { sc.seg(cx, cy, cx, y, B, { "stroke-width": 2.5 }); sc.seg(cx, y, cx + r2 * e, y, G, { "stroke-width": 2.5 }); sc.seg(cx, cy, cx + r2 * e, y, R, { "stroke-width": 2.5 }); } sc.rond(280, 100, Math.max(1, r2 * 7), O, { opacity: .75 }); sc.txt(280, 190, "vue de dessus", DOUX, { "font-size": 12 }); x.lire(s.d === 10 ? "Le plan touche la sphère en **un point**" : `Rayon du disque : $\\sqrt{10^2 - ${s.d}^2} ${Number.isInteger(r2) ? "=" : "\\approx"} ${fr(Math.round(r2 * 10) / 10)}$ cm`); } }];
const terre = ["libre", { w: 340, h: 250, init: { lat: 0, lon: 0 }, curseurs: { lat: { nom: "Latitude", min: -90, max: 90, pas: 15, fmt: (v) => Math.abs(v) + "°" + (v > 0 ? " Nord" : v < 0 ? " Sud" : "") }, lon: { nom: "Longitude", min: -75, max: 75, pas: 15, fmt: (v) => Math.abs(v) + "°" + (v > 0 ? " Est" : v < 0 ? " Ouest" : "") } }, dessine: (sc, s, x) => { const q = Math.PI / 180, P = (la, lo) => [170 + 110 * Math.cos(la * q) * Math.sin(lo * q), 125 - 110 * Math.sin(la * q)]; sc.rond(170, 125, 110, B, { opacity: .25, stroke: B, "stroke-width": 2 }); for (let la = -75; la <= 75; la += 15) sc.seg(...P(la, -90), ...P(la, 90), la ? TRAIT : G, { "stroke-width": la ? 1 : 3 }); for (let lo = -75; lo <= 75; lo += 15) sc.chemin("M" + Array.from({ length: 37 }, (_, i) => P(-90 + 5 * i, lo).map((v) => v.toFixed(1)).join(" ")).join("L"), lo ? TRAIT : R, { "stroke-width": lo ? 1 : 3 }); sc.txt(300, 121, "équateur", G, { "font-size": 11 }); sc.txt(170, 11, "Nord", DOUX, { "font-size": 11 }); sc.rond(...P(s.lat, s.lon), 8, O); x.lire(`(${Math.abs(s.lat)}° ${s.lat < 0 ? "S" : "N"} ; ${Math.abs(s.lon)}° ${s.lon < 0 ? "O" : "E"})`); } }];

export const intro = {
  pourquoi: "Un ballon, une bulle, la Terre : la sphère est partout. Ton téléphone te situe à sa surface avec deux angles seulement. Et si on coupe une orange, quelle forme apparaît ?",
  savoir: ["calculer le volume d'une boule ;", "reconnaître la section d'un solide par un plan ;", "te repérer sur la Terre ;", "calculer un volume après agrandissement."],
  avant: ["Volumes du pavé, du cylindre, du cône.", "Pythagore."],
};
export const etapes = [
  ...partie("1. La boule", [
    cours("Sphère ou boule ?", "La **sphère** est la peau : tous les points à la distance $R$ du centre. Une bulle de savon.\n\nLa **boule** est pleine : tous les points à une distance inférieure ou égale à $R$. Une bille.\n\n" + r`$$\text{volume de la boule} = \dfrac{4}{3} \pi R^3$$` + "\n\n$R^3$ se lit « R au cube » : $R \\times R \\times R$."),
    { titre: "Doubler le rayon", ...E("Passe le rayon de 1 à 2 et regarde le volume.", boule, choix("Par combien le volume est-il multiplié ?", ["8", "2", "4"], 0, "$2^3 = 2 \\times 2 \\times 2 = 8$. Le volume grandit très vite !", { 1: "Le rayon est au **cube** dans la formule." })) },
    { titre: "À toi", ...E("Une boule a un rayon de 3 cm.", null, choix("Quel est son volume exact ?", [r`$36\pi$ cm³`, r`$12\pi$ cm³`, r`$27\pi$ cm³`, r`$108\pi$ cm³`], 0, r`$\dfrac{4}{3} \times \pi \times 27 = 36\pi \approx 113$ cm³.`, { 2: "N'oublie pas de multiplier par 4/3." })) },
  ]),
  ...partie("2. Couper un solide", [
    { titre: "Couper la boule", ...E("Une boule de rayon 10 cm est coupée par un plan horizontal. Déplace le plan.", coupe, but("Obtiens un disque de rayon **6 cm**.", (s) => s.d === 8, { d: 8 }, "La section est toujours un disque. Le triangle bleu, vert, rouge est rectangle : $10^2 = 8^2 + 6^2$.", "Triangle rectangle : hypoténuse 10, un côté 6.")) },
    { titre: "Et les autres ?", ...E("On coupe avec un plan **parallèle** à la base ou à une face.", null, paires("Quelle forme apparaît ?", [["Cylindre coupé parallèlement à la base", "un disque de même rayon"], ["Cône coupé parallèlement à la base", "un disque plus petit"], ["Pavé coupé parallèlement à une face", "un rectangle identique à cette face"], ["Cylindre coupé parallèlement à son axe", "un rectangle"]], "Dans un cône ou une pyramide, la section est une **réduction** de la base.")) },
    cours("Le petit cône", "On coupe un cône à mi-hauteur. Le petit cône du haut est une réduction de rapport **0,5**.\n\nLongueurs × 0,5\n\nAires × $0,5^2 = 0,25$\n\nVolumes × $0,5^3 = 0,125$\n\nLe petit cône ne fait donc qu'**un huitième** du grand."),
    { titre: "Le verre à moitié", ...E("Un verre conique contient 80 mL quand il est plein. On le remplit jusqu'à la moitié de la **hauteur**.", null, nombre("Combien de millilitres contient-il ?", 10, "$80 \\times 0,5^3 = 80 \\times 0,125 = 10$. Étonnant, non ?", { u: "mL" })) },
  ]),
  ...partie("3. Sur la Terre", [
    { titre: "Deux angles", ...E("La **latitude** dit combien on est au nord ou au sud de l'équateur (ligne verte). La **longitude** dit combien on est à l'est ou à l'ouest du méridien de Greenwich (ligne rouge).", terre, but("Place le point à **45° Nord, 30° Est**.", (s) => s.lat === 45 && s.lon === 30, { lat: 45, lon: 30 }, "On donne toujours la latitude en premier.")) },
    { titre: "Qui suis-je ?", ...E("", null, paires("Associe.", [["Latitude 90° Nord", "le pôle Nord"], ["Latitude 0°", "l'équateur"], ["Longitude 0°", "le méridien de Greenwich"], ["48° N, 2° E", "Paris"]], "Les cercles de même latitude s'appellent des **parallèles**, les demi-cercles de même longitude des **méridiens**.")) },
  ]),
];
export const defi = [E("**Défi.** On fond une boule de plomb de rayon 4 cm pour fabriquer des billes de rayon 1 cm.", null, nombre("Combien de billes obtient-on ?", 64, r`Le rayon est divisé par 4, donc le volume par $4^3 = 64$. Pas besoin de $\pi$.`))];
export const fiche = {
  idee: "Boule : quatre tiers de pi R cube. Couper une boule donne un disque.",
  cours: [["Volume d'une boule", r`$\dfrac{4}{3}\pi R^3$`], ["Sections", "Sphère : cercle. Pavé, cylindre : même forme que la base. Cône, pyramide : réduction de la base."], ["Repérage", "Latitude (Nord ou Sud), puis longitude (Est ou Ouest)."], ["Rapport $k$", "Longueurs × $k$, aires × $k^2$, volumes × $k^3$."]],
  methodes: [["Rayon d'une section de sphère", ["Dessine le triangle rectangle : centre, centre du disque, bord.", "L'hypoténuse est $R$.", "Applique Pythagore."], "$\\sqrt{10^2 - 8^2} = 6$"], ["Volume réduit", ["Trouve le rapport $k$.", "Multiplie par $k^3$."], "$80 \\times 0,5^3 = 10$"]],
  pieges: [["Calculer $3R$ au lieu de $R^3$.", "$R \\times R \\times R$"], ["Prendre le diamètre pour le rayon.", "Divise par 2 d'abord."], ["Multiplier un volume par $k$.", "Par $k^3$."]],
  test: [["Boule de rayon 6 ?", r`$288\pi$`], ["Agrandissement 3 : volume ?", "× 27"], ["Section d'une sphère par un plan ?", "Un cercle"]],
};
export const cartes = [
  formule("Volume d'une boule de rayon $R$", r`$\dfrac{4}{3}\pi R^3$`),
  formule("Différence entre sphère et boule", "Sphère : la surface\nBoule : l'intérieur aussi"),
  formule("Agrandissement de rapport $k$", "Longueurs × $k$\nAires × $k^2$\nVolumes × $k^3$"),
  formule("Latitude et longitude", "Latitude : nord ou sud de l'équateur\nLongitude : est ou ouest de Greenwich"),
  methode("Rayon de la section d'une sphère", ["Je dessine le triangle rectangle, hypoténuse R", "J'applique Pythagore"]),
];
export const retenir = [r`Boule : $\dfrac{4}{3}\pi R^3$.`, "Volumes : rapport au cube.", "Latitude d'abord, longitude ensuite."];
export const labo = coupe;
