import { E, choix, nombre, but, tri, pas, partie, exemple, cours, formule } from "../dsl.js";
import { V, B, G, O, R, TRAIT, ENCRE } from "./outils.js";


const sacs = (n, d, p = {}) => ["libre", { w: 360, h: 150, init: { q: 0 }, curseurs: { q: { nom: "Paquets remplis", min: 0, max: Math.floor(n / d) + 1 } }, dessine: (sc, s, x) => {
  const pris = s.q * d, trop = pris > n, e = 350 / Math.ceil(n / 2); let k = 0;
  for (let i = 0; i < n; i++) { const g = Math.floor(i / d), on = i < pris && !trop; sc.rond(8 + (i % Math.ceil(n / 2)) * e + e / 2, 30 + 46 * Math.floor(i / Math.ceil(n / 2)), Math.min(9, e / 2 - 1.5), on ? [V, B, G, O][g % 4] : TRAIT); k++; }
  sc.txt(180, 132, trop ? `Il faudrait ${pris} billes !` : `${s.q} paquet${s.q > 1 ? "s" : ""} de ${d}, il reste ${n - pris}`, trop ? R : ENCRE, { "font-weight": 700, "font-size": 16 }); x.lire(trop ? "Trop de paquets." : `$${n} = ${d} \\times ${s.q} + ${n - pris}$`);
}, ...p }];

export const intro = {
  pourquoi: "47 élèves partent en sortie dans des voitures de 5 places. Combien de voitures ? 47 divisé par 5 ne tombe pas juste. Et on ne peut pas couper un élève en morceaux ! Alors on fait des paquets, et on regarde ce qui reste.",
  savoir: ["faire une division euclidienne ;", "comprendre quotient et reste ;", "reconnaître multiples et diviseurs."],
  avant: ["Les tables de multiplication."],
};
export const etapes = [
  ...partie("1. Faire des paquets", [
    { titre: "Ranger des billes", ...E("Tu as **23 billes** et tu les ranges par paquets de **5**.", sacs(23, 5), but("Remplis le plus de paquets possible.", (s) => s.q === 4, { q: 4 }, "4 paquets, et il reste 3 billes : pas assez pour un cinquième paquet.")) },
    cours("Les mots", "$$23 = 5 \\times 4 + 3$$\n\n**23** est le **dividende** : ce qu'on partage.\n\n**5** est le **diviseur** : la taille d'un paquet.\n\n**4** est le **quotient** : le nombre de paquets.\n\n**3** est le **reste**. Il est toujours **plus petit que le diviseur**, sinon on pourrait encore faire un paquet.\n\nCela s'appelle une **division euclidienne**, du nom du mathématicien grec Euclide."),
    { titre: "Trouver l'erreur", ...E("Léo écrit : $38 = 6 \\times 5 + 8$.", null, choix("Est-ce la division euclidienne de 38 par 6 ?", ["Non, le reste 8 est trop grand", "Oui, car $30 + 8 = 38$", "Non, le calcul est faux"], 0, "Avec 8 billes qui restent, on fait encore un paquet de 6 : $38 = 6 \\times 6 + 2$.")) },
    { titre: "À toi", ...E("", null, pas("Divise 52 par 7.", [["Dans la table de 7, le plus grand nombre qui ne dépasse pas 52", [["$7 \\times 7 = 49$", true], ["$7 \\times 8 = 56$", false, "56 dépasse 52."], ["$7 \\times 6 = 42$", false, "On peut encore ajouter un paquet."]], "Cherche."], ["$52 - 49$", [["Reste 3", true], ["Reste 7", false, "$49 + 3 = 52$."]], "Calcule le reste."]], "$52 = 7 \\times 7 + 3$", "Le reste 3 est bien plus petit que 7.")) },
  ]),
  ...partie("2. Poser la division", [
    exemple("Chiffre par chiffre", "$674 \\div 5$", [["Dans 6, combien de fois 5 ? 1 fois, reste 1", "On commence par la **gauche** : 6 centaines. J'écris 1 au quotient."], ["J'abaisse le 7 : dans 17, combien de fois 5 ? 3 fois, reste 2", "$3 \\times 5 = 15$ et $17 - 15 = 2$."], ["J'abaisse le 4 : dans 24, combien de fois 5 ? 4 fois, reste 4", "$4 \\times 5 = 20$ et $24 - 20 = 4$."], ["Quotient 134, reste 4", "On vérifie : $5 \\times 134 + 4 = 670 + 4 = 674$."]]),
    { titre: "À toi", ...E("Pose-la sur une feuille.", null, nombre("Quel est le quotient de 857 par 6 ?", 142, "$6 \\times 142 = 852$, et il reste 5.", { i: "Commence par : dans 8, combien de fois 6 ?" })) },
  ]),
  ...partie("3. Quand le reste est 0", [
    { titre: "Pile", ...E("24 billes, en paquets de 6.", sacs(24, 6), but("Fais tous les paquets.", (s) => s.q === 4, { q: 4 }, "Il ne reste rien. On dit que 24 est un **multiple** de 6, et que 6 est un **diviseur** de 24.")) },
    cours("Reconnaître vite", "Un nombre est divisible...\n\npar **2** s'il finit par 0, 2, 4, 6 ou 8 (il est pair) ;\n\npar **5** s'il finit par 0 ou 5 ;\n\npar **10** s'il finit par 0 ;\n\npar **3** si la **somme de ses chiffres** est dans la table de 3 ;\n\npar **9** si la somme de ses chiffres est dans la table de 9.\n\n$471$ : $4 + 7 + 1 = 12$, donc 471 est divisible par 3, mais pas par 9."),
    { titre: "À toi", ...E("", null, tri("Ce nombre est-il divisible par 3 ?", ["Oui", "Non"], [["123", 0], ["103", 1], ["555", 0], ["98", 1], ["2 001", 0]], "$1 + 2 + 3 = 6$, $5 + 5 + 5 = 15$, $2 + 1 = 3$ : oui. $1 + 3 = 4$ et $9 + 8 = 17$ : non.")) },
  ]),
  ...partie("4. Répondre à la question posée", [
    { titre: "Les voitures", ...E("47 élèves, 5 par voiture : $47 = 5 \\times 9 + 2$.", null, choix("Combien faut-il de voitures ?", ["10", "9", "2"], 0, "Avec 9 voitures, 2 élèves restent sur le trottoir. Il en faut une de plus.", { 1: "Et les 2 élèves qui restent ?" })) },
    { titre: "Les boîtes", ...E("Une poule a pondu 50 œufs. On remplit des boîtes de 6 : $50 = 6 \\times 8 + 2$.", null, nombre("Combien de boîtes **pleines** ?", 8, "Cette fois, on compte seulement les boîtes pleines. Le même calcul, mais pas la même réponse : relis toujours la question.")) },
  ]),
];
export const defi = [E("**Défi.** Aujourd'hui, c'est mardi. Une semaine dure 7 jours.", null, choix("Quel jour serons-nous dans 100 jours ?", ["Jeudi", "Mercredi", "Mardi", "Lundi"], 0, "$100 = 7 \\times 14 + 2$ : 14 semaines complètes, puis 2 jours."))];
export const fiche = {
  idee: "Diviser, c'est faire des paquets égaux et regarder ce qui reste.",
  cours: [["Division euclidienne", "dividende = diviseur × quotient + reste, avec reste < diviseur"], ["Multiple et diviseur", "$24 = 6 \\times 4$ : 24 est un multiple de 6, et 6 est un diviseur de 24."], ["Critères", "Par 2 : chiffre des unités pair. Par 5 : 0 ou 5. Par 10 : 0. Par 3 ou 9 : somme des chiffres."]],
  methodes: [["Poser une division", ["Commence par la gauche.", "Combien de fois le diviseur ? Multiplie, soustrais.", "Abaisse le chiffre suivant et recommence."], "$674 = 5 \\times 134 + 4$"]],
  pieges: [["Un reste plus grand que le diviseur.", "On peut encore faire un paquet."], ["Répondre le quotient sans relire la question.", "Parfois il faut un paquet de plus."]],
  test: [["Quotient et reste de 31 par 4 ?", "7, reste 3"], ["135 est-il divisible par 9 ?", "Oui : $1 + 3 + 5 = 9$"], ["Un multiple de 8 entre 50 et 60 ?", "56"]],
};
export const cartes = [
  formule("L'égalité de la division euclidienne", "dividende = diviseur × quotient + reste\navec reste plus petit que le diviseur"),
  formule("Divisible par 3 ? Par 9 ?", "La somme des chiffres est dans la table de 3 (ou de 9)"),
  formule("Divisible par 2, par 5, par 10 ?", "Par 2 : finit par 0, 2, 4, 6, 8\nPar 5 : finit par 0 ou 5\nPar 10 : finit par 0"),
  formule("Dans $24 = 6 \\times 4$, qui est multiple ? Qui est diviseur ?", "24 est un multiple de 6\n6 est un diviseur de 24"),
];
export const retenir = ["Le reste est toujours plus petit que le diviseur.", "Reste 0 : c'est un multiple.", "Relis la question avant de répondre."];
export const labo = sacs(23, 5);
