import { r, E, choix, nombre, but, paires, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { fr } from "../base.js";


export const intro = {
  pourquoi: "Un prix a augmenté de 25 %. De combien doit-il baisser pour revenir **exactement** au départ ? Presque tout le monde répond 25 %. C'est faux, et on va voir pourquoi.",
  savoir: ["trouver l'évolution qui annule une hausse ou une baisse ;", "retrouver un prix hors taxe."],
  avant: ["Coefficient d'une hausse : $1 + t\\,\\%$. D'une baisse : $1 - t\\,\\%$.", "Deux évolutions à la suite : on multiplie les coefficients.", "$T = CM - 1$"],
};
export const etapes = [
  ...partie("1. Revenir au départ", [
    { titre: "Le chemin du retour", ...E("Le prix était de 100 €. Il vient d'augmenter de 25 %. La ligne pointillée marque le prix de départ.", ["evolution", { deux: true, t1Fixe: true, init: { t1: 25 }, nom2: "Évolution retour" }], but("Trouve la baisse qui ramène exactement au départ.", (s) => s.t2 === -20, { t2: -20 }, "−20 %. La baisse porte sur 125 €, une somme plus grande : 20 % de 125 €, c'est 25 €.")) },
    { titre: "Après une baisse", ...E("Cette fois, le prix a perdu 50 %.", ["evolution", { deux: true, t1Fixe: true, init: { t1: -50 }, nom2: "Évolution retour" }], but("Reviens au prix de départ.", (s) => s.t2 === 100, { t2: 100 }, "On est à 50 €. Pour revenir à 100 €, il faut **doubler** : +100 %.")) },
    E("Regarde bien ces deux exemples.", null, choix("Que faut-il pour annuler une **hausse** ?", ["Une baisse d'un pourcentage plus petit", "Une baisse du même pourcentage", "Une baisse d'un pourcentage plus grand"], 0, "Après une hausse, le prix est plus grand. Un pourcentage plus petit suffit pour enlever la même somme.")),
  ]),
  ...partie("2. Le calcul", [
    cours("L'évolution réciproque", "L'évolution qui annule la première s'appelle l'**évolution réciproque**.\n\nÀ l'aller, on multiplie par $CM$. Pour revenir, on fait l'opération contraire : on **divise** par $CM$. Et diviser par un nombre, c'est multiplier par son inverse :\n\n" + r`$$CM_{\text{retour}} = \dfrac{1}{CM}$$`),
    exemple("Fait ensemble", "Un prix baisse de 20 %. Quelle évolution l'annule ?", [["$CM = 1 - 0,2 = 0,8$", "1. Le coefficient de l'aller."], [r`$\dfrac{1}{0,8} = 1,25$`, "2. L'inverse, à la calculatrice."], [r`$1,25 - 1 = 0,25 = 25\,\%$`, "3. On enlève 1 pour avoir le taux."], ["Il faut une hausse de 25 %", r`On vérifie : $0,8 \times 1,25 = 1$. On est bien revenu au départ.`]]),
    { titre: "À toi", ...E("Un prix augmente de 60 %.", null, pas("Quelle évolution l'annule ?", [["+60 %", [["$CM = 1,6$", true], ["$CM = 0,6$", false, "Hausse : $1 + 0,6$."]], "Le coefficient de l'aller ?"], ["$CM = 1,6$", [[r`$1 \div 1,6 = 0,625$`, true], ["$1 - 0,6 = 0,4$", false, r`$1,6 \times 0,4 = 0,64$ : on ne revient pas à 1.`]], "Le coefficient du retour ?"], ["$0,625$", [["$0,625 - 1 = -0,375$", true], ["$0,625$ : hausse de 62,5 %", false, "Un coefficient plus petit que 1 est une **baisse**."]], "Le taux ?"]], "Une baisse de 37,5 %", "")) },
    { titre: "Vérifier par la multiplication", ...E("Deux évolutions s'annulent quand le produit de leurs coefficients vaut 1. Par exemple : prix doublé ($2$) et −50 % ($0,5$).", null, paires("Associe chaque évolution à celle qui l'annule.", [["Prix doublé", "−50 %"], ["+25 %", "−20 %"], ["−75 %", "+300 %"], ["−20 %", "+25 %"]], r`$1,25 \times 0,8 = 1$. Et −75 % donne $0,25$, dont l'inverse est 4 : +300 %.`)) },
  ]),
  ...partie("3. Hors taxe et toutes taxes", [
    exemple("La TVA", "Un livre coûte 24 € toutes taxes comprises. La TVA est de 20 %. Quel est le prix hors taxe ?", [[r`hors taxe $\times\ 1,2 = 24$`, "La taxe **ajoute** 20 % au prix hors taxe."], [r`$24 \div 1,2 = 20$ €`, "Pour revenir en arrière, on divise."], ["Enlever 20 % à 24 € donnerait 19,20 € : c'est faux", "Les 20 % ont été calculés sur le prix hors taxe."]]),
    { titre: "À toi", ...E("", null, nombre("Un produit coûte 60 € toutes taxes comprises, avec une TVA de 20 %. Quel est son prix hors taxe ?", 50, r`$60 \div 1,2 = 50$ €.`, { u: "€", i: "hors taxe × 1,2 = 60" })) },
  ]),
];
export const defi = [E("**Défi.** L'inverse d'un nombre plus grand que 1 est plus petit que 1. Déplace le point : en abscisse l'aller, en ordonnée le retour.", ["repere", { x: [0, 4], y: [0, 4], grad: .25, h: 280, pas: .25, courbes: [{ f: (x) => (x > .24 ? 1 / x : NaN) }], points: [{ nom: "CM", x: 1.25, sur: (x) => 1 / x, axe: "x", dom: [.25, 4] }], plus: (d) => { d.seg(1, 0, 1, 1, "#35d399", { "stroke-dasharray": "4 4" }); d.seg(0, 1, 1, 1, "#35d399", { "stroke-dasharray": "4 4" }); }, lecture: (s) => `aller $\\times ${fr(s.CM.x)}$, retour $\\times ${fr(1 / s.CM.x, 3)}$, soit $${fr(100 / s.CM.x - 100, 1)}\\%$` }], but("Quel aller a pour retour une hausse de **300 %** ?", (s) => s.CM.x === .25, { CM: { x: .25, y: 4 } }, r`Retour $\times 4$, donc aller $\times 0,25$ : une baisse de 75 %.`, "+300 %, c'est multiplier par 4."))];
export const fiche = {
  idee: "Pour annuler une évolution, on divise par son coefficient. Le pourcentage du retour n'est pas le même que celui de l'aller.",
  cours: [["Coefficient réciproque", r`$$CM_{\text{retour}} = \dfrac{1}{CM}$$`], ["Taux réciproque", r`$T_{\text{retour}} = \dfrac{1}{CM} - 1$`]],
  methodes: [["Trouver l'évolution réciproque", ["Écris le coefficient de l'aller.", r`Calcule $1 \div CM$.`, "Enlève 1 et mets en pourcentage."], r`−20 % : $CM = 0,8$, $1 \div 0,8 = 1,25$, donc +25 %.`], ["Trouver un prix hors taxe", ["Divise le prix toutes taxes par $1,2$ (TVA à 20 %)."], r`$24 \div 1,2 = 20$ €`]],
  pieges: [["+25 % s'annule avec −25 %.", "Avec −20 % : $1,25 \\times 0,8 = 1$."], ["Enlever 20 % au prix TTC pour avoir le prix HT.", "On divise par $1,2$."]],
  test: [["Évolution qui annule +100 % ?", "−50 %"], ["Coefficient réciproque de $0,5$ ?", "$2$"], ["Annuler une baisse de 60 % ?", r`$1 \div 0,4 = 2,5$ : +150 %`]],
};
export const cartes = [
  formule("Coefficient de l'évolution qui annule une autre", r`$\dfrac{1}{CM}$`),
  methode("Trouver l'évolution réciproque", ["J'écris le coefficient de l'aller", r`Je calcule $1 \div CM$`, "J'enlève 1 et je mets en pourcentage"]),
  formule("+25 % s'annule avec −25 % : vrai ou faux ?", "Faux : avec −20 %, car $1,25 \\times 0,8 = 1$"),
  formule("Prix hors taxe à partir du prix TTC (TVA 20 %)", r`prix TTC $\div\ 1,2$`),
];
export const retenir = [r`$CM_{\text{retour}} = \dfrac{1}{CM}$, puis on enlève 1.`, "Une hausse de $t\\,\\%$ ne s'annule pas avec une baisse de $t\\,\\%$."];
export const labo = ["evolution", { deux: true, pas2: 2.5, init: { t1: 25, t2: -20 } }];
