import { E, choix, nombre, but, tri, pas, partie, cours, formule, methode } from "../dsl.js";


const pts = (v, p = {}) => ["points", { min: 0, max: 20, valeurs: v, montre: ["mediane"], ...p }];
const range = (s) => [...s.v].sort((a, b) => a - b);

export const intro = {
  pourquoi: "Cinq amis gagnent 10 € d'argent de poche, et un sixième en gagne 1 000. La moyenne dit 175 €, ce qui ne ressemble à personne. Pour décrire un groupe, il faut parfois un autre nombre : la **médiane**.",
  savoir: ["trouver la médiane d'une série ;", "calculer l'étendue ;", "choisir entre moyenne et médiane."],
  avant: ["Moyenne : somme ÷ nombre de valeurs.", "Effectif : combien de fois."],
};
export const etapes = [
  ...partie("1. Celui du milieu", [
    { titre: "Ranger, puis couper", ...E("On range les élèves du plus petit au plus grand. La **médiane** est la taille de celui du milieu.\n\n142, 145, **150**, 158, 171.", null, choix("Combien d'élèves sont plus petits que 150, et combien plus grands ?", ["2 et 2", "3 et 2", "1 et 3"], 0, "Autant avant qu'après : la médiane coupe le groupe en deux moitiés.")) },
    { titre: "Attention à l'ordre", ...E("Notes : 12, 7, 15, 9, 11.", null, pas("Trouve la médiane.", [["D'abord", [["Ranger : 7, 9, 11, 12, 15", true], ["Prendre celle du milieu : 15", false, "La série n'est pas rangée !"]], "Que fait-on en premier ?"], ["Puis", [["Le milieu : 11", true], ["La moyenne : 10,8", false, "On cherche la valeur du milieu."]], "5 valeurs : la 3e."]], "La médiane est 11.", "")) },
    { titre: "Avec des points", ...E("Chaque point est une note. La ligne verte est la médiane. Déplace les points.", pts([4, 7, 9, 12, 16]), but("Amène la médiane à **14**.", (s) => range(s)[2] === 14, { v: [4, 7, 14, 15, 16] }, "Il faut 2 notes en dessous et 2 au-dessus. Les autres peuvent être n'importe où.")) },
    cours("Et si le nombre est pair ?", "Avec 6 valeurs, il n'y a pas une seule valeur au milieu, mais **deux**.\n\n5, 8, **10, 13**, 14, 18\n\nOn prend le nombre à mi-chemin : $(10 + 13) \\div 2 = 11,5$.\n\nIl y a bien 3 valeurs avant et 3 après."),
    { titre: "À toi", ...E("Températures : 3, 5, 8, 12, 14, 20.", null, nombre("Quelle est la médiane ?", 10, "Les deux du milieu sont 8 et 12. $(8 + 12) \\div 2 = 10$.")) },
  ]),
  ...partie("2. L'étendue", [
    cours("De la plus petite à la plus grande", "L'**étendue** mesure si les valeurs sont serrées ou éparpillées.\n\n$$\\text{étendue} = \\text{plus grande} - \\text{plus petite}$$\n\nNotes 7, 9, 11, 12, 15 : $15 - 7 = 8$."),
    { titre: "Serrer le groupe", ...E("", pts([3, 8, 11, 14, 19]), but("Obtiens une étendue de **6** sans changer la médiane 11.", (s) => { const v = range(s); return v[4] - v[0] === 6 && v[2] === 11; }, { v: [8, 10, 11, 12, 14] }, "Par exemple de 8 à 14. Même médiane, mais un groupe bien plus homogène.")) },
  ]),
  ...partie("3. Moyenne ou médiane ?", [
    { titre: "Le millionnaire", ...E("La ligne verte est la médiane, le triangle orange est la moyenne. Tire le point le plus à droite jusqu'au bout.", pts([4, 5, 6, 7, 8], { montre: ["moyenne", "mediane"] }), but("Emmène la plus grande valeur à **20**.", (s) => range(s)[4] === 20 && range(s)[2] === 6, { v: [4, 5, 6, 7, 20] }, "La moyenne monte à 8,4, mais la médiane reste à 6. Une valeur extrême **tire** la moyenne, pas la médiane.")) },
    { titre: "Que disent-elles ?", ...E("", null, tri("Médiane ou moyenne ?", ["Médiane", "Moyenne"], [["La moitié du groupe gagne moins que ce nombre", 0], ["Si tout le monde avait pareil, chacun aurait ce nombre", 1], ["Elle résiste à une valeur extrême", 0], ["On additionne tout pour la calculer", 1]], "")) },
    { titre: "Dans un tableau", ...E("Livres lus ce mois-ci :\n\n0 livre : 3 élèves\n\n1 livre : 5 élèves\n\n2 livres : 2 élèves\n\n5 livres : 1 élève", null, nombre("Quel est le nombre médian de livres ?", 1, "$3 + 5 + 2 + 1 = 11$ élèves : on cherche le 6e. Les 3 premiers ont lu 0 livre, du 4e au 8e, 1 livre. Le 6e : 1.", { u: "livre", i: "Il y a 11 élèves. Le 6e est au milieu." })) },
  ]),
];
export const defi = [E("**Défi.** Cinq nombres entiers. Médiane 10, étendue 6, moyenne 10. Le plus petit est 7.", null, nombre("Quelle est la somme des deux nombres qui restent, à part 7, 10 et le plus grand ?", 20, "Le plus grand : $7 + 6 = 13$. Somme totale : $5 \\times 10 = 50$. $50 - 7 - 10 - 13 = 20$, par exemple 9 et 11."))];
export const fiche = {
  idee: "La médiane coupe une série rangée en deux moitiés. L'étendue dit si elle est éparpillée.",
  cours: [["Médiane", "Autant de valeurs avant qu'après."], ["Nombre pair de valeurs", "Le milieu des deux valeurs centrales."], ["Étendue", "Plus grande valeur - plus petite valeur."]],
  methodes: [["Trouver une médiane", ["Range dans l'ordre croissant.", "Compte les valeurs.", "Impair : celle du milieu. Pair : le milieu des deux du centre."], "5, 8, 10, 13, 14, 18 : 11,5"]],
  pieges: [["Oublier de ranger.", "Toujours l'ordre croissant d'abord."], ["Oublier les valeurs répétées.", "Chaque élève compte une fois."]],
  test: [["Médiane de 9, 2, 5 ?", "5"], ["Étendue de 9, 2, 5 ?", "7"], ["Médiane de 1, 3, 7, 9 ?", "5"]],
};
export const cartes = [
  methode("Trouver la médiane", ["Je range dans l'ordre croissant", "Nombre impair : je prends la valeur du milieu", "Nombre pair : je prends le milieu des deux du centre"]),
  formule("Que veut dire « la médiane est 12 » ?", "La moitié des valeurs est inférieure ou égale à 12, l'autre moitié supérieure ou égale"),
  formule("Étendue", "Plus grande valeur - plus petite valeur"),
  formule("Une valeur extrême change surtout...", "La moyenne, pas la médiane"),
];
export const retenir = ["Range avant de chercher la médiane.", "La médiane résiste aux valeurs extrêmes, pas la moyenne."];
export const labo = pts([4, 7, 9, 12, 16], { montre: ["moyenne", "mediane"] });
