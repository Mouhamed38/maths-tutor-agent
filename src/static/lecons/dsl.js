// Petites fonctions pour écrire les leçons de façon lisible.
//
// Un chapitre (contenu/<module>.js) exporte :
//   intro   { pourquoi, savoir: [ce qu'on saura faire], avant: [ce qu'il faut déjà savoir] }
//   etapes  la leçon de découverte, écrite pour quelqu'un qui n'a jamais vu le chapitre : une situation concrète
//           sans vocabulaire, puis le mot, puis un exemple fait devant l'élève, puis « à toi ». Une idée par écran.
//           Toute notation nouvelle est lue à voix haute et expliquée avant la première question qui l'utilise.
//   defi    questions en plus (Première et Terminale)
//   fiche   feuille de révision { idee, cours: [[titre, texte]], methodes: [[titre, [étapes], exemple]],
//           pieges: [[erreur, correction]], test: [[question, réponse]] }
//   cartes  cartes prêtes à ajouter : formule(question, réponse) ou methode(question, [étapes])
//   retenir deux à quatre phrases, montrées à la fin de la leçon et en coup de pouce pendant un exercice
//   labo    la figure du chapitre
export const r = String.raw;
/** Écran : texte, figure, question. */
export const E = (t, fig, q) => ({ t, fig, q });
export const choix = (q, o, bon, e, n, fixe) => ({ k: "choix", q, o, r: bon, e, n, fixe });
export const nombre = (q, rep, e, plus = {}) => ({ k: "nombre", q, r: rep, e, ...plus });
/** Défi sur la figure : ok(s) dit si c'est réussi, sol est un état qui réussit. */
export const but = (q, ok, sol, e, i) => ({ k: "but", q, ok, sol, e, i });
export const tri = (q, bacs, c, e) => ({ k: "tri", q, bacs, c, e });
export const paires = (q, p, e) => ({ k: "paires", q, p, e });
/** Morceaux à remettre dans l'ordre. bon = liste de jetons ; autres = autres ordres acceptés ; pieges = jetons en trop. */
export const ordre = (q, bon, pieges, e, { autres = [], i } = {}) => ({ k: "ordre", q, j: [...bon, ...pieges], r0: bon, r: [bon, ...autres].map((l) => l.join(" ")), e, i });
/** Résolution pas à pas : pas = [équation, [[opération, bonne ?, commentaire]...], texte]. */
export const pas = (q, p, fin, e) => ({ k: "pas", q, pas: p.map(([eq, o, t]) => ({ eq, o, t })), fin, e });
export const proche = (a, b, tol = 1e-9) => Math.abs(a - b) <= tol;
export const memes = (a, b) => a.length === b.length && a.every((v) => b.includes(v));
/** Une partie de la leçon : son nom s'affiche au-dessus de chacun de ses écrans. */
export const partie = (nom, ecrans) => ecrans.map((e) => ({ ...e, partie: nom }));
/** Exemple fait devant l'élève, une étape à la fois : lignes = [[calcul, explication]...]. */
export const exemple = (titre, enonce, lignes, fig) => ({ titre, t: enonce, ex: lignes, fig });
/** Écran de cours sans question : titre et texte, figure facultative. */
export const cours = (titre, t, fig) => ({ titre, t, fig });
export const formule = (q, rep) => ({ modele: "formule", q, r: rep });
export const methode = (q, etapes) => ({ modele: "methode", q, r: etapes.join("\n") });
