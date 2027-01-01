import { E, choix, nombre, but, tri, pas, partie, exemple, cours, formule, methode } from "../dsl.js";
import { B, O, TRAIT, plus } from "./outils.js";
import { schema } from "./outils_college.js";


const barre = (ls, p) => schema(ls, p);
const comp = barre([[[["Lina : 24", 24]], ""], [[["24", 24], ["+ 9", 9, O]], ""]]);
const regle = ["barres", { min: 0, max: 30, echelle: 50, grad: 10, nomX: "Prix du livre", u: "€", lignes: [{ nom: "livre", morceaux: [["", (x) => x]] }, { nom: "jeu", morceaux: [["", (x) => x], ["", (x) => x]] }], lecture: (s) => `Livre et jeu ensemble : **${3 * s.x} €**` }];

export const intro = {
  pourquoi: "« Je ne sais pas quelle opération faire ! » C'est la phrase qu'on entend le plus devant un problème. Il existe une arme très simple : faire un **schéma avec des barres**. Une fois le dessin fait, l'opération saute aux yeux.",
  savoir: ["dessiner un schéma en barres ;", "choisir la bonne opération ;", "résoudre un problème en plusieurs étapes."],
  avant: ["Les quatre opérations."],
};
export const etapes = [
  ...partie("1. Dessiner avant de calculer", [
    { titre: "Le tout et les parties", ...E("Un bus transporte 52 personnes. 17 descendent. Combien en reste-t-il ?\n\nLa grande barre est le tout. On connaît une partie, on cherche l'autre.", schema([[[["17", 17, B], ["?", 35, O]], ""]], { total: "52" }), nombre("Combien de personnes restent dans le bus ?", 35, "On cherche la partie qui manque : $52 - 17 = 35$. C'est une **soustraction**.")) },
    { titre: "De plus que", ...E("Lina a 24 cartes. Sam en a 9 **de plus** qu'elle.", comp, nombre("Combien Sam a-t-il de cartes ?", 33, "La barre de Sam, c'est celle de Lina et 9 en plus : $24 + 9 = 33$.")) },
    { titre: "Le piège des mots", ...E("Tom a 15 billes. Il en a 6 **de plus** que Zoé. Combien Zoé en a-t-elle ?", schema([[[["15", 15]], "Tom"], [[["?", 9, O], ["6", 6, TRAIT]], "Zoé"]]), choix("Quel calcul ?", ["$15 - 6$", "$15 + 6$", "$15 \\times 6$"], 0, "C'est **Tom** qui en a le plus. Zoé en a donc moins : 9. Le mot « plus » n'annonce pas toujours une addition : fais le dessin.", { 1: "Qui en a le plus, Tom ou Zoé ?" })) },
  ]),
  ...partie("2. Répéter ou partager", [
    { titre: "Trois fois plus", ...E("Un crayon coûte 2 €. Un compas coûte **3 fois plus**.", schema([[[["2", 2, B]], "crayon"], [[["2", 2], ["2", 2], ["2", 2]], "compas"]]), nombre("Combien coûte le compas ?", 6, "Trois barres de 2 € : $3 \\times 2 = 6$. « 3 fois plus » est une multiplication, « 3 de plus » est une addition.", { u: "€" })) },
    { titre: "Quel schéma ?", ...E("", null, tri("Quelle opération ?", ["Addition", "Soustraction", "Multiplication", "Division"], [["7 sachets de 12 bonbons : combien en tout ?", 2], ["84 bonbons dans 7 sachets : combien par sachet ?", 3], ["De 84 à 100 : combien manque-t-il ?", 1], ["84 bonbons rouges et 12 verts : combien en tout ?", 0]], "Plusieurs fois la même barre : multiplication. Un tout coupé en parts égales : division.")) },
    { titre: "Une barre inconnue", ...E("Un jeu coûte **2 fois plus** cher qu'un livre. Les deux ensemble coûtent 45 €. Fais varier le prix du livre.", regle, but("Trouve le prix du livre.", (s) => s.x === 15, { x: 15 }, "Le livre, c'est une barre. Le jeu, c'est deux barres. En tout, 3 barres égales pour 45 € : $45 \\div 3 = 15$.", "Combien de barres identiques en tout ?")) },
  ]),
  ...partie("3. Plusieurs étapes", [
    cours("Une méthode qui marche", "1. **Lire deux fois.** De quoi parle-t-on ? Que cherche-t-on ?\n\n2. **Trier** : quelles informations sont utiles ? Il y en a parfois en trop.\n\n3. **Dessiner** un schéma.\n\n4. **Calculer**, une étape à la fois.\n\n5. **Relire** : le résultat est-il possible ? Ai-je répondu à la question, avec l'unité ?"),
    exemple("Les courses", "Maya, 12 ans, achète 3 cahiers à 2,50 € et un stylo à 1,80 €. Elle paie avec un billet de 10 €. Combien lui rend-on ?", [["L'âge ne sert à rien", "On trie les informations."], ["Cahiers : $3 \\times 2,50 = 7,50$ €", "Première étape."], ["Total : $7,50 + 1,80 = 9,30$ €", "Deuxième étape."], ["Rendu : $10 - 9,30 = 0,70$ €", "Troisième étape. On rend 70 centimes : c'est possible, puisque le total est proche de 10."]]),
    { titre: "À toi", ...E("Un cinéma vend 45 places à 6 € et 20 places à 9 €.", null, pas("Combien d'argent a-t-il gagné ?", [["Places à 6 €", [["$45 \\times 6 = 270$", true], ["$45 + 6 = 51$", false, "45 personnes paient chacune 6 €."]], "Calcule."], ["Places à 9 €", [["$20 \\times 9 = 180$", true], ["$20 \\times 6 = 120$", false, "Relis le prix."]], "Calcule."], ["En tout", [["$270 + 180 = 450$", true], ["$270 - 180 = 90$", false, "On veut tout l'argent."]], "Termine."]], "Le cinéma a gagné 450 €.", "")) },
  ]),
];
export const defi = [E("**Défi.** Anna et Hugo ont 30 billes à eux deux. Anna en a 6 de plus que Hugo.", schema([[[["?", 12, O]], "Hugo"], [[["?", 12, O], ["6", 6]], "Anna"]]), nombre("Combien Hugo a-t-il de billes ?", 12, "On enlève les 6 billes en plus : il reste 24, pour deux barres égales. $24 \\div 2 = 12$.", { i: "Si on enlève 6, les deux barres sont pareilles." }))];
export const fiche = {
  idee: "Un schéma en barres montre l'opération à faire. Ne te fie pas à un seul mot de l'énoncé.",
  cours: [["Addition", "On réunit des parties différentes."], ["Soustraction", "On cherche une partie, ou un écart."], ["Multiplication", "On répète plusieurs fois la même quantité."], ["Division", "On partage en parts égales, ou on fait des paquets."]],
  methodes: [["Résoudre un problème", ["Lis deux fois.", "Trie les informations.", "Dessine.", "Calcule étape par étape.", "Relis et réponds avec l'unité."], ""]],
  pieges: [["Voir « de plus » et additionner tout de suite.", "« Tom en a 6 de plus que Zoé » : Zoé en a moins."], ["Confondre « 3 de plus » et « 3 fois plus ».", "Addition, multiplication."], ["Utiliser tous les nombres de l'énoncé.", "Certains ne servent à rien."]],
  test: [["5 places coûtent 40 €. Prix d'une place ?", "$40 \\div 5 = 8$ €"], ["J'ai 12 €, il me manque 7 €. Prix de l'objet ?", "19 €"], ["8 est 4 fois plus grand que... ?", "2"]],
};
export const cartes = [
  formule("« 3 de plus » et « 3 fois plus » : quelles opérations ?", "3 de plus : addition\n3 fois plus : multiplication"),
  formule("Comment savoir quelle opération faire ?", "Je dessine un schéma en barres"),
  methode("Résoudre un problème", ["Je lis deux fois et je trie les informations", "Je dessine un schéma", "Je calcule une étape à la fois", "Je vérifie et je réponds avec l'unité"]),
  formule("Parts égales : je connais le tout et le nombre de parts. Quelle opération ?", "Une division"),
];
export const retenir = ["Dessine des barres avant de calculer.", "Un mot seul ne donne pas l'opération.", "Vérifie que ta réponse est possible."];
export const labo = regle;
