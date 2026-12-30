import { r, E, choix, nombre, but, tri, partie, exemple, cours, formule, methode } from "../dsl.js";


export const intro = {
  pourquoi: "Mesurer un arbre sans grimper, vérifier qu'un mur est droit, calculer une pente : trois outils suffisent, Pythagore, Thalès et la trigonométrie. Le plus important est de savoir lequel choisir.",
  savoir: ["calculer un côté avec Pythagore ;", "calculer une longueur avec Thalès ;", "utiliser cosinus, sinus et tangente."],
  avant: ["$5^2 = 25$, et $\\sqrt{25} = 5$ : la racine carrée défait le carré.", "Le produit en croix."],
};
export const etapes = [
  ...partie("1. Pythagore", [
    { titre: "Trois carrés", ...E("On dessine un carré sur chaque côté du triangle. Change l'angle en $A$. À quel moment les deux petits carrés font-ils **exactement** le grand ?", ["pythagore", { angle: true, init: { an: 70 }, max: 5 }], but("Trouve l'angle qui rend l'égalité vraie.", (s) => s.an === 90, { an: 90 }, "Seulement quand l'angle est **droit**, donc quand le triangle est rectangle.")) },
    cours("Le théorème", "Dans un triangle rectangle, le côté en face de l'angle droit est le plus long. On l'appelle l'**hypoténuse**.\n\nSi l'angle droit est en $A$ :\n\n$$BC^2 = AB^2 + AC^2$$\n\nL'hypoténuse au carré est la somme des carrés des deux autres côtés."),
    { titre: "Avec des nombres entiers", ...E("", ["pythagore", { init: { b: 2, c: 2 } }], but("Trouve des côtés entiers pour que l'hypoténuse mesure **5**.", (s) => s.b ** 2 + s.c ** 2 === 25, { b: 4, c: 3 }, "$3^2 + 4^2 = 9 + 16 = 25 = 5^2$.")) },
    exemple("Chercher un petit côté", "$ABC$ est rectangle en $A$, $BC = 10$ et $AB = 8$. Combien mesure $AC$ ?", [["$BC^2 = AB^2 + AC^2$", "L'hypoténuse est $BC$, face à l'angle droit."], ["$100 = 64 + AC^2$", "On remplace."], ["$AC^2 = 100 - 64 = 36$", "Pour un petit côté, on **soustrait**."], ["$AC = 6$", r`$\sqrt{36} = 6$. C'est bien plus petit que l'hypoténuse.`]]),
    { titre: "À toi", ...E("Une échelle de 5 m est posée contre un mur. Son pied est à 3 m du mur.", ["pythagore", { init: { b: 3, c: 2 }, lecture: () => "L'échelle est le côté en face de l'angle droit." }], nombre("À quelle hauteur touche-t-elle le mur ?", 4, "$5^2 - 3^2 = 16$, donc 4 m.", { u: "m", i: "L'échelle est l'hypoténuse : on soustrait." })) },
  ]),
  ...partie("2. Thalès", [
    { titre: "Le même triangle, en petit", ...E("$(MN)$ reste parallèle à $(BC)$. Le petit triangle $AMN$ est alors une **réduction** du grand triangle $ABC$ : tous les côtés sont multipliés par le même nombre.", ["thales", {}], but("Place $M$ pour obtenir une réduction de **0,6**.", (s) => s.k === 6, { k: 6 }, r`$$\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$$` + "\n\nEn haut le petit triangle, en bas le grand.")) },
    exemple("Calculer une longueur", "$(MN)$ est parallèle à $(BC)$, $AM = 2$, $AB = 5$ et $MN = 3$. Combien mesure $BC$ ?", [[r`$\dfrac{AM}{AB} = \dfrac{MN}{BC}$`, "On garde les deux rapports utiles."], [r`$\dfrac{2}{5} = \dfrac{3}{BC}$`, "On remplace."], [r`$BC = \dfrac{5 \times 3}{2} = 7,5$`, "Produit en croix. C'est bien plus grand que 3."]]),
    { titre: "À toi", ...E("$(MN)$ est parallèle à $(BC)$, $AM = 3$, $AB = 4$ et $BC = 8$.", null, nombre("Combien mesure $MN$ ?", 6, r`$\dfrac{3}{4} = \dfrac{MN}{8}$, donc $MN = \dfrac{3 \times 8}{4} = 6$.`, { i: r`$\dfrac{AM}{AB} = \dfrac{MN}{BC}$` })) },
    { titre: "Le papillon", ...E("Continue de l'autre côté de $A$.", ["thales", { papillon: true, init: { k: 5 } }], but("Fais passer $M$ de l'autre côté de $A$.", (s) => s.k < 0, { k: -5 }, "Les triangles sont tête-bêche, comme les ailes d'un papillon. Les mêmes égalités restent vraies.")) },
  ]),
  ...partie("3. La trigonométrie", [
    { titre: "Seul l'angle compte", ...E("Dans un triangle rectangle, choisis un angle. Le côté **opposé** est en face de lui. Le côté **adjacent** le touche, sans être l'hypoténuse. Agrandis le triangle, puis change l'angle.", ["trigo", {}], choix("Quand on agrandit le triangle sans changer l'angle, que font les rapports ?", ["Ils ne changent pas", "Ils grandissent", "Ils diminuent"], 0, "C'est une idée de Thalès : même angle, même forme. Le rapport ne dépend que de l'angle.")) },
    cours("Trois rapports", r`$$\cos \alpha = \dfrac{\text{adjacent}}{\text{hypoténuse}}$$` + "\n\n" + r`$$\sin \alpha = \dfrac{\text{opposé}}{\text{hypoténuse}}$$` + "\n\n" + r`$$\tan \alpha = \dfrac{\text{opposé}}{\text{adjacent}}$$` + "\n\n" + r`$\alpha$ (« alpha ») est le nom de l'angle. On lit « cosinus, sinus, tangente de alpha ».` + "\n\nPour s'en souvenir : **CAH SOH TOA**. Cosinus Adjacent Hypoténuse, et ainsi de suite."),
    { titre: "Un angle à connaître", ...E("", ["trigo", { init: { a: 50, r: 6 } }], but("Trouve l'angle dont le **sinus** vaut exactement 0,5.", (s) => s.a === 30, { a: 30 }, r`$\sin 30^\circ = 0,5$ : le côté opposé fait la moitié de l'hypoténuse.`)) },
    exemple("Calculer un côté", r`$ABC$ est rectangle en $A$, l'angle en $B$ mesure $30^\circ$ et $BC = 8$. Combien mesure $AC$ ?`, [["$BC$ : hypoténuse. $AC$ : opposé à l'angle en $B$.", "On nomme les côtés d'abord."], [r`$\sin 30^\circ = \dfrac{AC}{BC}$`, "Opposé et hypoténuse : c'est le sinus."], [r`$0,5 = \dfrac{AC}{8}$`, "On remplace."], ["$AC = 8 \\times 0,5 = 4$", "On multiplie par 8."]]),
    { titre: "Quel rapport ?", ...E("On connaît un angle.", null, tri("Lequel utiliser ?", ["Cosinus", "Sinus", "Tangente"], [["Je connais l'hypoténuse, je cherche l'adjacent", 0], ["Je connais l'hypoténuse, je cherche l'opposé", 1], ["Je connais l'adjacent, je cherche l'opposé", 2]], "On regarde les deux côtés dont on parle, et on cherche leurs lettres dans CAH SOH TOA.")) },
  ]),
  ...partie("4. Choisir l'outil", [
    E("Commence par repérer ce qu'on te **donne**.", null, tri("Quel outil ?", ["Pythagore", "Thalès", "Trigonométrie"], [["Triangle rectangle, 2 côtés connus, on veut le 3ᵉ", 0], ["Deux droites parallèles", 1], ["Triangle rectangle, 1 angle et 1 côté connus", 2], ["Mesurer un arbre avec son ombre et un bâton", 1]], "L'arbre et le bâton font deux triangles de même forme : c'est une réduction, donc Thalès.")),
  ]),
];
export const defi = [
  E("**Défi.** Un triangle a pour côtés 5, 12 et 13.", null, choix("Est-il rectangle ?", ["Oui, car $5^2 + 12^2 = 13^2$", r`Non, car $5 + 12 \neq 13$`, "Oui, car 13 est le plus grand", "On ne peut pas savoir"], 0, "$25 + 144 = 169 = 13^2$. Quand l'égalité est vraie, l'angle est droit : c'est la **réciproque** de Pythagore.")),
];
export const fiche = {
  idee: "Trois outils pour calculer des longueurs. On choisit selon ce que l'énoncé donne.",
  cours: [["Pythagore", "Triangle rectangle en $A$ : $BC^2 = AB^2 + AC^2$. $BC$ est l'hypoténuse."], ["Réciproque", "Si $BC^2 = AB^2 + AC^2$, alors le triangle est rectangle en $A$."], ["Thalès", r`Si $(MN)$ est parallèle à $(BC)$ : $$\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$$`], ["Trigonométrie", r`$\cos = \dfrac{\text{adj}}{\text{hyp}}$, $\sin = \dfrac{\text{opp}}{\text{hyp}}$, $\tan = \dfrac{\text{opp}}{\text{adj}}$`]],
  methodes: [["Pythagore", ["Repère l'hypoténuse, face à l'angle droit.", "Hypoténuse cherchée : additionne les carrés. Petit côté : soustrais.", "Prends la racine carrée."], "$10^2 - 8^2 = 36$, donc $AC = 6$."], ["Trigonométrie", ["Nomme les côtés : hypoténuse, opposé, adjacent.", "Choisis le rapport qui contient les deux côtés utiles.", "Remplace et isole."], r`$AC = 8 \times \sin 30^\circ = 4$`]],
  pieges: [["Additionner toujours les carrés.", "Pour un petit côté, on soustrait."], ["Oublier la racine carrée.", "$AC^2 = 36$ donne $AC = 6$."], ["Thalès sans droites parallèles.", "Il faut le vérifier et l'écrire."], ["Calculatrice en radians.", "Mets-la en **degrés**."]],
  test: [["Côtés de l'angle droit 6 et 8 : hypoténuse ?", r`$\sqrt{36 + 64} = 10$`], ["6, 7 et 9 : triangle rectangle ?", r`$36 + 49 = 85 \neq 81$ : non.`], ["Je connais l'angle et l'adjacent, je cherche l'opposé ?", "La tangente."]],
};
export const cartes = [
  formule("Théorème de Pythagore, triangle rectangle en $A$", "$BC^2 = AB^2 + AC^2$"),
  formule("Théorème de Thalès, $(MN)$ parallèle à $(BC)$", r`$\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$`),
  formule("Cosinus, sinus, tangente", r`$\cos = \dfrac{\text{adj}}{\text{hyp}}$` + "\n" + r`$\sin = \dfrac{\text{opp}}{\text{hyp}}$` + "\n" + r`$\tan = \dfrac{\text{opp}}{\text{adj}}$`),
  methode("Montrer qu'un triangle est rectangle", ["Je calcule le carré du plus grand côté", "Je calcule la somme des carrés des deux autres", "Si c'est égal, il est rectangle (réciproque de Pythagore)"]),
  formule("Pythagore, Thalès ou trigo ?", "Deux côtés d'un triangle rectangle : Pythagore\nDes parallèles : Thalès\nUn angle et un côté : trigonométrie"),
];
export const retenir = ["Pythagore, rectangle en $A$ : $BC^2 = AB^2 + AC^2$.", r`Thalès : $\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$.`, "CAH SOH TOA pour cosinus, sinus et tangente."];
export const labo = ["pythagore", { angle: true }];
