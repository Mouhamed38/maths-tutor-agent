// Petites fonctions pour écrire les leçons de façon lisible.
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
