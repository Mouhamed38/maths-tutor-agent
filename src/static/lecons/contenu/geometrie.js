import { E, choix, nombre, but, tri, paires, ordre, r } from "../dsl.js";
export const etapes = [
  { titre: "Pythagore, avec des carrés", ...E("Un carré sur chaque côté. Change l'angle en $A$ : à quel moment les deux petits carrés font-ils **exactement** le grand ?", ["pythagore", { angle: true, init: { an: 70 }, max: 5 }], but("Trouve l'angle qui rend l'égalité vraie.", (s) => s.an === 90, { an: 90 }, "Seulement à l'angle **droit** : $BC^2 = AB^2 + AC^2$. $[BC]$, face à l'angle droit, est l'hypoténuse.")) },
  E("", ["pythagore", { init: { b: 2, c: 2 } }], but("Trouve des côtés entiers pour que l'hypoténuse mesure **5**.", (s) => s.b ** 2 + s.c ** 2 === 25, { b: 4, c: 3 }, "$3^2 + 4^2 = 9 + 16 = 25 = 5^2$.")),
  E("$ABC$ est rectangle en $A$, avec $BC = 10$ et $AB = 8$.", null, nombre("Calcule $AC$.", 6, "$AC^2 = BC^2 - AB^2 = 100 - 64 = 36$, donc $AC = 6$. Pour un **petit** côté, on soustrait.", { i: "L'hypoténuse est $BC$ : $10^2 = 8^2 + AC^2$." })),
  { titre: "Thalès : un même zoom", ...E("$(MN)$ reste parallèle à $(BC)$. Fais glisser $M$ et regarde les trois rapports.", ["thales", {}]) },
  E("Le petit triangle est une **réduction** du grand : un seul coefficient pour tous les côtés.", ["thales", {}], but("Place $M$ pour obtenir une réduction de rapport **0,6**.", (s) => s.k === 6, { k: 6 }, "$\\dfrac{AM}{AB} = \\dfrac{AN}{AC} = \\dfrac{MN}{BC} = 0,6$.")),
  E("Continue de l'autre côté de $A$ : c'est la configuration **papillon**, avec les mêmes égalités.", ["thales", { papillon: true, init: { k: 5 } }], but("Fais passer $M$ de l'autre côté de $A$.", (s) => s.k < 0, { k: -5 }, "Les triangles sont tête-bêche, mais les rapports restent égaux entre eux.")),
  E("$AM = 2$, $AB = 5$, $MN = 3$ et $(MN)$ est parallèle à $(BC)$.", null, nombre("Calcule $BC$.", 7.5, "$\\dfrac{2}{5} = \\dfrac{3}{BC}$, donc $BC = \\dfrac{3 \\times 5}{2} = 7,5$.", { i: "$\\dfrac{AM}{AB} = \\dfrac{MN}{BC}$." })),
  { titre: "La trigonométrie : seul l'angle compte", ...E("Agrandis le triangle : les côtés changent, mais pas les rapports. Puis change l'angle.", ["trigo", {}]) },
  E("Opposé, adjacent, hypoténuse : tout dépend de l'angle qu'on regarde.", ["trigo", { }], paires("Associe (pense à SOH-CAH-TOA).", [[r`$\sin \alpha$`, "opposé ÷ hypoténuse"], [r`$\cos \alpha$`, "adjacent ÷ hypoténuse"], [r`$\tan \alpha$`, "opposé ÷ adjacent"]], "")),
  E("", ["trigo", { init: { a: 50, r: 6 } }], but("Trouve l'angle dont le **sinus** vaut exactement 0,5.", (s) => s.a === 30, { a: 30 }, "$\\sin 30^\\circ = 0,5$ : le côté opposé fait la moitié de l'hypoténuse.")),
  E("$ABC$ est rectangle en $A$, $\\widehat{B} = 30^\\circ$ et $BC = 8$.", ["trigo", { init: { a: 45, r: 4 } }], nombre("Calcule $AC$.", 4, "$\\sin 30^\\circ = \\dfrac{AC}{BC}$, donc $AC = 8 \\times 0,5 = 4$.", { i: "$[AC]$ est opposé à l'angle $B$, $[BC]$ est l'hypoténuse. Règle la figure pour vérifier." })),
  E("", null, tri("Quel outil ?", ["Pythagore", "Thalès", "Trigonométrie"], [["Triangle rectangle, 2 côtés connus, on veut le 3ᵉ", 0], ["Deux droites parallèles coupées", 1], ["Triangle rectangle, 1 angle et 1 côté connus", 2], ["Mesurer un arbre avec son ombre et un bâton", 1]], "Commence toujours par repérer ce qu'on te **donne**.")),
];
export const defi = [
  E("**Défi de Première.** Un triangle a pour côtés 5, 12 et 13.", null, choix("Est-il rectangle ?", ["Oui, car $5^2 + 12^2 = 13^2$", "Non, car $5 + 12 \\neq 13$", "Oui, car 13 est le plus grand", "On ne peut pas savoir"], 0, "$25 + 144 = 169 = 13^2$ : c'est la **réciproque** de Pythagore, l'angle droit est face au côté 13.")),
  E("Une échelle de 5 m est posée à 3 m d'un mur.", ["pythagore", { init: { b: 3, c: 2 } }], nombre("À quelle hauteur touche-t-elle le mur ?", 4, "$5^2 - 3^2 = 16$, donc 4 m.", { u: "m", i: "L'échelle est l'hypoténuse." })),
];
export const retenir = [r`Pythagore (rectangle en $A$) : $BC^2 = AB^2 + AC^2$`, r`Thalès : $\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$`, r`$\sin = \dfrac{\text{opp}}{\text{hyp}}$, $\cos = \dfrac{\text{adj}}{\text{hyp}}$, $\tan = \dfrac{\text{opp}}{\text{adj}}$`];
export const labo = ["pythagore", { angle: true }];
