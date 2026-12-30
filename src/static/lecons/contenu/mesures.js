import { r, E, choix, nombre, but, tri, paires, partie, exemple, cours, formule } from "../dsl.js";
import { R } from "./outils.js";


export const intro = {
  pourquoi: "Combien de grillage, combien de peinture, combien d'eau ? Trois questions, trois mesures : une longueur, une surface, un volume. Et presque toutes les formules viennent d'une seule idée.",
  savoir: ["choisir entre périmètre, aire et volume ;", "calculer pour le triangle et le disque ;", "calculer le volume d'un solide simple."],
  avant: ["Aire d'un rectangle : longueur × largeur.", "$R^2$ veut dire $R \\times R$."],
};
export const etapes = [
  ...partie("1. Que mesure-t-on ?", [
    cours("Trois mesures", "Le **périmètre** est la longueur du contour. Il se mesure en cm ou en m.\n\nL'**aire** est la surface à l'intérieur. On compte des petits carrés : cm², m².\n\nLe **volume** est la place occupée. On compte des petits cubes : cm³, m³."),
    { titre: "À toi", ...E("", null, tri("Périmètre, aire ou volume ?", ["Périmètre", "Aire", "Volume"], [["Clôturer un jardin", 0], ["Peindre un mur", 1], ["Remplir une piscine", 2], ["Poser du carrelage", 1], ["Encadrer une photo", 0]], "Se demander ce qu'on mesure évite la plupart des erreurs de formule.")) },
  ]),
  ...partie("2. Le triangle", [
    { titre: "La moitié d'un rectangle", ...E("Ce triangle est dans un rectangle de même **base** et de même **hauteur**. La hauteur est le trait qui descend du sommet, tout droit sur la base. Fais glisser le sommet.", ["triangle", {}], but("Obtiens une aire de **12**.", (s) => s.b * s.h === 24, { b: 8, h: 3 }, "Le triangle vaut toujours la moitié du rectangle :\n\n" + r`$$\text{aire} = \dfrac{\text{base} \times \text{hauteur}}{2}$$`)) },
    { titre: "À toi", ...E("", null, nombre("Un triangle a une base de 10 cm et une hauteur de 6 cm. Quelle est son aire ?", 30, r`$\dfrac{10 \times 6}{2} = 30$ cm².`, { u: "cm²", i: "Calcule le rectangle, puis prends la moitié." })) },
  ]),
  ...partie("3. Le cercle", [
    { titre: "Dérouler le contour", ...E("Le **rayon** $R$ va du centre au bord. Le **diamètre** traverse tout le cercle : c'est 2 rayons. Combien de diamètres mesure le contour ?", ["cercle", {}], but("Déroule le contour en entier.", (s) => s.d === 100, { d: 100 }, r`Un peu plus de 3 diamètres, pour tous les cercles. Ce nombre s'appelle $\pi$ (« pi »), environ 3,14.` + "\n\n" + r`$$\text{périmètre} = \pi \times \text{diamètre} = 2\pi R$$`)) },
    { titre: "Valeur exacte", ...E(r`$\pi$ a une infinité de décimales. La réponse **exacte** garde la lettre $\pi$.`, null, choix("Quel est le périmètre exact d'un cercle de rayon 3 cm ?", [r`$6\pi$ cm`, "18,84 cm", r`$9\pi$ cm`, r`$3\pi$ cm`], 0, r`$2 \times \pi \times 3 = 6\pi$.`, { 1: "C'est une valeur approchée.", 2: "Ça, c'est l'aire.", 3: "Il faut 2 rayons." })) },
    { titre: "L'aire du disque", ...E("Découpe le disque comme une pizza et range les parts tête-bêche.", ["disque", {}], but("Recolle complètement, avec au moins **24** parts.", (s) => s.g === 100 && s.n >= 24, { n: 30, g: 100 }, r`On obtient presque un rectangle. Sa longueur est la moitié du contour, $\pi R$. Sa hauteur est $R$. Donc :` + "\n\n" + r`$$\text{aire} = \pi R \times R = \pi R^2$$`)) },
    { titre: "Ne pas mélanger", ...E("", null, paires("Associe.", [["Aire du disque", r`$\pi R^2$`], ["Périmètre du cercle", r`$2 \pi R$`], ["Aire du triangle", r`$\dfrac{b \times h}{2}$`], ["Aire du rectangle", r`$L \times l$`]], "Une aire se mesure en cm² : elle contient deux longueurs multipliées, comme $R \\times R$.")) },
  ]),
  ...partie("4. Les volumes", [
    { titre: "Couche par couche", ...E("Un pavé, c'est une boîte. On pose une couche de cubes, puis on **empile**.", ["solide", { types: ["pave"], init: { L: 2, l: 2, h: 1 } }], but("Construis un pavé de volume **24**, haut de 2 couches.", (s) => s.L * s.l * s.h === 24 && s.h === 2, { L: 4, l: 3, h: 2 }, "Une couche de 12 cubes, deux fois.\n\n" + r`$$\text{volume} = \text{aire de la base} \times \text{hauteur}$$`)) },
    { titre: "Cylindre et cône", ...E(r`Le **cylindre** (une boîte de conserve) suit la même idée : la base est un disque, donc $\pi R^2 \times h$. Le **cône** de même base et de même hauteur en remplit exactement le **tiers**.`, ["solide", { types: ["cylindre", "cone"] }], choix("Un cylindre contient 90 cL. Combien contient le cône de même base et de même hauteur ?", ["30 cL", "45 cL", "90 cL"], 0, "Un tiers de 90. Il faut verser trois cônes pour remplir le cylindre.", { 1: "Le tiers, pas la moitié." })) },
    exemple("Volume d'un cône", "Rayon 3 cm, hauteur 4 cm.", [[r`Base : $\pi \times 3^2 = 9\pi$ cm²`, "L'aire du disque."], [r`Cylindre : $9\pi \times 4 = 36\pi$ cm³`, "Base × hauteur."], [r`Cône : $\dfrac{36\pi}{3} = 12\pi$ cm³`, "On prend le tiers."], [r`$12\pi \approx 37,7$ cm³`, "La valeur approchée, à la calculatrice."]]),
    { titre: "À toi", ...E("", null, nombre(r`Un cylindre a un rayon de 2 cm et une hauteur de 5 cm. Son volume est $k\pi$ cm³. Combien vaut $k$ ?`, 20, r`$\pi \times 2^2 \times 5 = 20\pi$.`, { i: "$2^2 = 4$, puis fois 5." })) },
  ]),
];
export const defi = [
  E(r`**Défi.** Le volume d'une boule est $\dfrac{4}{3}\pi R^3$. On double son rayon.`, ["solide", { types: ["boule"], init: { R: 1 } }], choix("Son volume est multiplié par…", ["8", "2", "4", "6"], 0, "$2 \\times 2 \\times 2 = 8$. Longueurs × 2, aires × 4, volumes × 8.", { 2: "Ça, c'est pour les aires." })),
  E("**Défi.**", null, nombre(r`Une piscine cylindrique a un rayon de 2 m et contient $6\pi$ m³ d'eau. Quelle est la hauteur d'eau ?`, 1.5, r`$\pi \times 4 \times h = 6\pi$, donc $h = 1,5$ m.`, { u: "m", i: "Écris le volume avec $h$, puis isole $h$." })),
];
export const fiche = {
  idee: "Périmètre : le contour. Aire : la surface. Volume : la place occupée.",
  cours: [["Cercle et disque", r`Périmètre : $2\pi R$. Aire : $\pi R^2$.`], ["Triangle", r`$$\dfrac{\text{base} \times \text{hauteur}}{2}$$`], ["Pavé, prisme, cylindre", "Aire de la base × hauteur."], ["Cône, pyramide", "Le tiers de (aire de la base × hauteur)."], ["Boule", r`$\dfrac{4}{3}\pi R^3$`], ["Agrandir par $k$", "Longueurs × $k$, aires × $k^2$, volumes × $k^3$."]],
  methodes: [["Calculer un volume", ["Reconnais la base et calcule son aire.", "Multiplie par la hauteur.", "Cône ou pyramide : divise par 3.", "Écris l'unité au cube."], r`Cône, $R = 3$ et $h = 4$ : $\dfrac{\pi \times 9 \times 4}{3} = 12\pi$ cm³.`]],
  pieges: [[r`Confondre $2\pi R$ et $\pi R^2$.`, "Celle avec le carré est l'aire."], ["Utiliser le diamètre à la place du rayon.", "Le rayon est la moitié du diamètre."], ["Prendre un côté penché comme hauteur.", "La hauteur est perpendiculaire à la base."]],
  test: [["Aire d'un disque de rayon 5 cm ?", r`$25\pi$ cm²`], ["Périmètre d'un cercle de diamètre 10 cm ?", r`$10\pi$ cm`], ["Volume d'une pyramide de base 12 m² et de hauteur 5 m ?", r`$\dfrac{12 \times 5}{3} = 20$ m³`]],
};
export const cartes = [
  formule("Périmètre d'un cercle", r`$2\pi R$`),
  formule("Aire d'un disque", r`$\pi R^2$`),
  formule("Aire d'un triangle", r`$\dfrac{\text{base} \times \text{hauteur}}{2}$`),
  formule("Volume d'un cylindre ou d'un prisme", "Aire de la base × hauteur"),
  formule("Volume d'un cône ou d'une pyramide", r`$\dfrac{\text{aire de la base} \times \text{hauteur}}{3}$`),
  formule("Volume d'une boule", r`$\dfrac{4}{3}\pi R^3$`),
];
export const retenir = [r`Cercle : $2\pi R$. Disque : $\pi R^2$. Triangle : $\dfrac{b \times h}{2}$.`, "Pavé, cylindre : base × hauteur. Cône, pyramide : le tiers.", r`Boule : $\dfrac{4}{3}\pi R^3$.`];
export const labo = ["solide", { types: ["pave", "cylindre", "cone", "boule"] }];
