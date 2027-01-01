import { r, E, choix, nombre, but, tri, ordre, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { B, tangente } from "./outils.js";
import { angle } from "./outils_college.js";


const t = (a = 35, h = 6) => ["trigo", { init: { a, r: h } }];

export const intro = {
  pourquoi: "Comment connaître la hauteur d'une falaise sans la mesurer ? On recule, on mesure un angle, et trois boutons de la calculatrice font le reste : cos, sin et tan.",
  savoir: ["nommer les côtés par rapport à un angle ;", "choisir entre cosinus, sinus et tangente ;", "calculer une longueur ou un angle."],
  avant: ["Cosinus : adjacent ÷ hypoténuse.", "Produit en croix."],
};
export const etapes = [
  ...partie("1. Trois côtés, trois noms", [
    { titre: "Opposé, adjacent, hypoténuse", ...E("Dans un triangle **rectangle**, choisis un angle aigu. Orange : l'hypoténuse, en face de l'angle droit. Vert : l'adjacent, il touche l'angle. Bleu : l'**opposé**, il est en face.", t(), choix("ABC est rectangle en A. Quel est le côté opposé à $\\widehat{C}$ ?", ["[AB]", "[AC]", "[BC]"], 0, "En face de C : le côté qui ne contient pas C.")) },
    { titre: "La taille ne compte pas", ...E("Change l'hypoténuse, puis l'angle. Regarde les trois nombres.", t(), but("Trouve l'angle dont le sinus vaut exactement **0,5**.", (s) => s.a === 30, { a: 30 }, "À 30°, l'opposé fait la moitié de l'hypoténuse. Quand on change seulement la taille, les trois nombres ne bougent pas.")) },
    cours("Les trois formules", r`$$\cos = \dfrac{\text{adjacent}}{\text{hypoténuse}}$$` + "\n\n" + r`$$\sin = \dfrac{\text{opposé}}{\text{hypoténuse}}$$` + "\n\n" + r`$$\tan = \dfrac{\text{opposé}}{\text{adjacent}}$$` + "\n\nPour retenir : **CAH SOH TOA** (« casse-toi »).\n\n**C**os = **A**djacent / **H**ypoténuse, et ainsi de suite."),
  ]),
  ...partie("2. Choisir la bonne", [
    { titre: "Quels côtés sont en jeu ?", ...E("Regarde le côté qu'on **connaît** et celui qu'on **cherche**.", null, tri("Quelle formule ?", ["cos", "sin", "tan"], [["On connaît l'hypoténuse, on cherche l'opposé", 1], ["On connaît l'adjacent, on cherche l'opposé", 2], ["On connaît l'hypoténuse, on cherche l'adjacent", 0], ["On connaît l'opposé, on cherche l'hypoténuse", 1]], "Si l'hypoténuse n'apparaît pas, c'est la tangente.")) },
    exemple("La falaise", "À 50 m du pied de la falaise, on voit le sommet sous un angle de 40°.", [["On connaît l'adjacent (50 m), on cherche l'opposé", "Donc la tangente."], [r`$\tan(40^\circ) = \dfrac{h}{50}$`, "On écrit la formule."], [r`$h = 50 \times \tan(40^\circ)$`, "Produit en croix."], ["$h \\approx 42$ m", "Calculatrice en **degrés**."]]),
    { titre: "À toi", ...E(r`Une échelle de 4 m fait un angle de 30° avec le sol. $\sin(30^\circ) = 0,5$.`, null, nombre("À quelle hauteur arrive-t-elle ?", 2, r`L'échelle est l'hypoténuse, la hauteur est l'opposé. $h = 4 \times \sin(30^\circ) = 2$.`, { u: "m" })) },
    { titre: "L'inconnue en bas", ...E(r`$\sin(30^\circ) = \dfrac{7}{BC}$`, null, choix("Combien vaut BC ?", [r`$7 \div \sin(30^\circ) = 14$`, r`$7 \times \sin(30^\circ) = 3,5$`], 0, "Produit en croix : $BC \\times 0,5 = 7$. Et l'hypoténuse doit être plus grande que 7.", { 1: "3,5 serait plus petit que 7 : impossible pour une hypoténuse." })) },
  ]),
  ...partie("3. Chercher un angle", [
    cours("Les touches inverses", "On connaît deux côtés, on cherche l'angle :\n\n1. choisis la formule avec ces deux côtés ;\n\n2. calcule le rapport ;\n\n3. utilise **arccos**, **arcsin** ou **arctan** (touches cos⁻¹, sin⁻¹, tan⁻¹).\n\n" + r`Exemple : $\tan(\widehat{B}) = \dfrac{3}{4}$, donc $\widehat{B} = \arctan(0,75) \approx 37^\circ$.`),
    { titre: "À toi", ...E("Une rampe monte de 1 m quand on avance de 1 m à l'horizontale.", t(20, 6), but("Affiche l'angle de cette rampe.", (s) => s.a === 45, { a: 45 }, r`$\tan = \dfrac{1}{1} = 1$, donc 45°. Opposé et adjacent sont égaux.`, "Cherche l'angle dont la tangente vaut 1.")) },
    { titre: "Remettre dans l'ordre", ...E("ABC est rectangle en A, AB = 5 et BC = 9. On cherche $\\widehat{B}$.", null, ordre("Reconstitue la rédaction.", ["ABC est rectangle en A", r`$\cos(\widehat{B}) = \dfrac{AB}{BC}$`, r`$\cos(\widehat{B}) = \dfrac{5}{9}$`, r`$\widehat{B} = \arccos\left(\dfrac{5}{9}\right) \approx 56^\circ$`], [r`$\sin(\widehat{B}) = \dfrac{AB}{BC}$`], "[AB] touche B : c'est l'adjacent.")) },
  ]),
];
export const defi = [E(r`**Défi.** Pour tout angle aigu, $\cos^2 + \sin^2$ donne toujours le même nombre. (On met chaque nombre au carré et on additionne.)`, t(), nombre("Lequel ?", 1, r`$\dfrac{\text{adjacent}^2 + \text{opposé}^2}{\text{hypoténuse}^2} = 1$ : c'est le théorème de Pythagore !`, { i: "Essaie avec une hypoténuse de longueur 1 et pense à Pythagore." }))];
export const fiche = {
  idee: "Dans un triangle rectangle, l'angle fixe les rapports entre les côtés.",
  cours: [["CAH", r`$\cos = \dfrac{\text{adjacent}}{\text{hypoténuse}}$`], ["SOH", r`$\sin = \dfrac{\text{opposé}}{\text{hypoténuse}}$`], ["TOA", r`$\tan = \dfrac{\text{opposé}}{\text{adjacent}}$`]],
  methodes: [["Calculer une longueur", ["Nomme les côtés par rapport à l'angle.", "Choisis la formule avec le connu et le cherché.", "Remplace, produit en croix.", "Vérifie que c'est cohérent."], r`$h = 50 \times \tan(40^\circ) \approx 42$`], ["Calculer un angle", ["Calcule le rapport.", "Utilise arccos, arcsin ou arctan."], r`$\arctan(0,75) \approx 37^\circ$`]],
  pieges: [["Calculatrice en radians.", r`$\sin(30)$ doit donner 0,5.`], ["Confondre opposé et adjacent.", "Ils changent quand on change d'angle !"], ["Utiliser ces formules sans angle droit.", "Triangle rectangle obligatoire."]],
  test: [["Hypoténuse 10, opposé 5 : angle ?", "30°"], ["Opposé et adjacent connus : formule ?", "tangente"], ["sin peut-il valoir 1,2 ?", "Non"]],
};
export const cartes = [
  formule("Que veut dire CAH SOH TOA ?", "Cos = Adjacent / Hypoténuse\nSin = Opposé / Hypoténuse\nTan = Opposé / Adjacent"),
  methode("Choisir entre cos, sin et tan", ["Je repère l'angle", "Je nomme le côté connu et le côté cherché", "Je prends la formule qui contient les deux"]),
  methode("Calculer un angle", ["Je calcule le rapport des deux côtés", "J'utilise arccos, arcsin ou arctan"]),
  formule("Vérifier que la calculatrice est en degrés", r`$\sin(30)$ doit donner 0,5`),
];
export const retenir = ["CAH SOH TOA.", "Regarde le côté connu et le côté cherché.", "Calculatrice en degrés."];
export const labo = t();
