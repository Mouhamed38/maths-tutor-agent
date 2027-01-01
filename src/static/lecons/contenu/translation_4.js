import { E, choix, but, tri, paires, ordre, pas, partie, cours, formule } from "../dsl.js";
import { V, B, G, O, plan, trajet } from "./outils.js";


const glis = plan({ pts: { M: [6, 3, O] }, w: 15, h: 9, avant: (d, s) => { const T = [{ x: 2, y: 2 }, { x: 5, y: 2 }, { x: 3, y: 4 }], u = s.M.x - 5, v = s.M.y - 2; d.poly(T, V, { opacity: .55 }); d.poly(T.map((q) => ({ x: q.x + u, y: q.y + v })), G, { opacity: .55 }); T.forEach((q) => d.seg(q, { x: q.x + u, y: q.y + v }, O, { "stroke-dasharray": "4 4" })); d.pt(T[0], "A", V, -8, 14); d.pt(T[1], "B", V, -2, 18); d.pt(T[2], "C", V); }, lecture: (s) => `Chaque point glisse : ${trajet(s.M.x - 5, s.M.y - 2)}` });
const fri = ["libre", { w: 360, h: 120, init: { n: 1, t: 90 }, curseurs: { n: { nom: "Copies", min: 1, max: 8 }, t: { nom: "Glissement", min: 30, max: 90, pas: 15, fmt: () => "" } }, dessine: (sc, s, x) => { for (let i = 0; i < s.n; i++) { const o = 8 + s.t * i; if (o > 350) break; sc.poly([[o, 90], [o + 15, 30], [o + 30, 90]], i ? G : V, { opacity: .85 }); sc.rond(o + 15, 22, 7, O); } x.lire(s.t === 45 && s.n === 8 ? "Une frise régulière !" : `${s.n} motif${s.n > 1 ? "s" : ""}`); } }];

export const intro = {
  pourquoi: "Un téléphérique monte, un ascenseur, un tiroir qui s'ouvre, un carrelage qui se répète : tout glisse, sans tourner et sans se retourner. Ce mouvement s'appelle une **translation**.",
  savoir: ["reconnaître une translation ;", "construire l'image d'une figure ;", "comprendre frises et pavages."],
  avant: ["Le parallélogramme.", "Symétries axiale et centrale."],
};
export const etapes = [
  ...partie("1. Glisser", [
    { titre: "Tout part ensemble", ...E("Le triangle violet glisse et devient le vert. Déplace le point orange : c'est l'image de B.", glis, but("Fais glisser la figure de **6 vers la droite et 3 vers le haut**.", (s) => s.M.x === 11 && s.M.y === 5, { M: { x: 11, y: 5 } }, "Les trois pointillés ont la même direction, le même sens et la même longueur.")) },
    cours("La translation", "La **translation qui transforme A en A'** fait glisser **tous** les points de la même façon que A vers A' :\n\nla même **direction** (des droites parallèles) ;\n\nle même **sens** (du même côté) ;\n\nla même **longueur**.\n\nOn représente ce glissement par une flèche."),
    { titre: "Est-ce une translation ?", ...E("", null, tri("Range ces mouvements.", ["Translation", "Autre mouvement"], [["Un ascenseur", 0], ["Une porte qui s'ouvre", 1], ["Une voiture en ligne droite", 0], ["L'aiguille d'une montre", 1], ["Ton image dans le miroir", 1]], "Une porte et une aiguille tournent. Un miroir retourne.")) },
  ]),
  ...partie("2. Construire", [
    { titre: "Un parallélogramme caché", ...E("La translation qui transforme A en A' transforme B en B'.", null, choix("Quelle figure forment A, A', B' et B, dans cet ordre ?", ["Un parallélogramme", "Un trapèze quelconque", "Un triangle"], 0, "[AA'] et [BB'] sont parallèles et de même longueur : AA'B'B est un **parallélogramme**. C'est la clé de la construction.")) },
    { titre: "Sur un quadrillage", ...E("La translation transforme $A(1\\ ;\\ 2)$ en $A'(5\\ ;\\ 1)$.", null, choix("En quoi transforme-t-elle $B(2\\ ;\\ 6)$ ?", ["$(6\\ ;\\ 5)$", "$(6\\ ;\\ 7)$", "$(-2\\ ;\\ 7)$"], 0, "De A à A' : 4 vers la droite, 1 vers le bas. Pareil pour B : $2 + 4 = 6$ et $6 - 1 = 5$.")) },
    { titre: "Ce qui est conservé", ...E("La figure glisse, elle ne se déforme pas.", null, tri("Après une translation...", ["Ça ne change pas", "Ça change"], [["Les longueurs", 0], ["Les angles", 0], ["L'aire", 0], ["La position", 1]], "Une droite devient même une droite **parallèle**.")) },
  ]),
  ...partie("3. Frises et pavages", [
    { titre: "Fabriquer une frise", ...E("Une frise, c'est un motif qu'on translate encore et encore **dans une seule direction**.", fri, but("Fabrique une frise de **8 motifs** qui tient dans la largeur.", (s) => s.n === 8 && s.t <= 45, { n: 8, t: 45 }, "Le même glissement, répété.")) },
    cours("Le pavage", "Un **pavage** recouvre tout le plan, sans trou ni superposition. On translate un motif dans **deux** directions : un carrelage, des briques, les alvéoles des abeilles.\n\nPour trouver les translations : choisis un point bien visible du motif, et cherche le **même point** dans un motif voisin."),
    { titre: "Quel mouvement ?", ...E("", null, paires("Associe.", [["La figure est retournée comme dans un miroir", "symétrie axiale"], ["La figure est la tête en bas", "symétrie centrale"], ["La figure est juste décalée", "translation"]], "On regarde d'abord l'orientation de la figure.")) },
  ]),
];
export const defi = [E("**Défi.** On fait glisser une figure de 5 vers la droite et 2 vers le haut. Puis on fait glisser le résultat de 3 vers la gauche et 4 vers le haut.", null, choix("Quel seul glissement donne le même résultat ?", ["2 vers la droite et 6 vers le haut", "8 vers la droite et 6 vers le haut", "2 vers la gauche et 2 vers le bas"], 0, "$5 - 3 = 2$ et $2 + 4 = 6$. Deux translations à la suite font encore une translation."))];
export const fiche = {
  idee: "Une translation fait glisser tous les points dans la même direction, le même sens, de la même longueur.",
  cours: [["Image d'un point", "B' est l'image de B par la translation qui transforme A en A' : AA'B'B est un parallélogramme."], ["Conservation", "Longueurs, angles, aires. Une droite devient une droite parallèle."], ["Frise, pavage", "Un motif répété dans une direction, ou dans deux."]],
  methodes: [["Construire l'image d'une figure", ["Lis le glissement de A vers A'.", "Applique-le à chaque sommet.", "Relie les images."], ""]],
  pieges: [["Mesurer dans le mauvais sens.", "De A **vers** A', pas l'inverse."], ["Tourner la figure.", "Elle garde exactement la même orientation."]],
  test: [["Image d'un cercle de rayon 3 ?", "Un cercle de rayon 3"], ["A(0 ; 0) devient (2 ; 5). Image de (1 ; 1) ?", "(3 ; 6)"], ["Image d'une droite ?", "Une droite parallèle"]],
};
export const cartes = [
  formule("Trois choses identiques pour tous les points d'une translation", "La direction, le sens, la longueur"),
  formule("La translation qui transforme A en A' transforme B en B' : quelle figure ?", "AA'B'B est un parallélogramme"),
  formule("Que conserve une translation ?", "Longueurs, angles, aires"),
  formule("Différence entre frise et pavage", "Frise : une seule direction\nPavage : tout le plan, deux directions"),
];
export const retenir = ["Translation : on glisse, sans tourner.", "Même direction, même sens, même longueur.", "AA'B'B est un parallélogramme."];
export const labo = glis;
