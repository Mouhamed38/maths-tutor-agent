// Moteur des exercices maison : mêmes fonctions que le moteur MathALÉA, pour que les pages servent aux deux.
import { rendu } from "./base.js";
import { EXOS } from "./exos_maison.js";

/** Hasard rejouable : la même graine redonne les mêmes nombres. */
function hasard(graine) {
  let a = 2166136261; for (const c of graine) a = Math.imul(a ^ c.charCodeAt(0), 16777619);
  const u = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const e = (m, n) => m + Math.floor(u() * (n - m + 1));
  return { e, z: (m, n) => { let v = 0; while (!v) v = e(m, n); return v; }, c: (l) => l[e(0, l.length - 1)],
    m: (l) => { const r = [...l]; for (let i = r.length - 1; i > 0; i--) { const j = e(0, i); [r[i], r[j]] = [r[j], r[i]]; } return r; } };
}
const para = (t) => t.split("\n\n").map((x) => `<p>${rendu(x)}</p>`).join("");
const sur = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
let numero = 0;

function monter(f, nom, interactif) {
  let html = para(f.q) + (f.code ? `<pre class="m-code">${f.code.map(sur).join("\n")}</pre>` : "");
  if (f.bonne === undefined) html += interactif ? `<p class="m-saisie"><input type="text" inputmode="text" autocomplete="off" name="${nom}" aria-label="Ta réponse">${f.u ? ` <span>${f.u}</span>` : ""}</p>` : `<p class="m-papier">Réponse : <span></span>${f.u || ""}</p>`;
  else html += `<div class="m-choix">${f.options.map((o, i) => (interactif ? `<label><input type="radio" name="${nom}" value="${i}"><span>${rendu(o)}</span></label>` : `<div class="m-case">${rendu(o)}</div>`)).join("")}</div>`;
  return html;
}

export async function initialiser() {}
export async function afficher() {}
export const connait = (ref) => ref in EXOS;

export async function preparerExercice({ id, alea, interactif = true, nbQuestions: n = 5 }) {
  const graine = alea || Math.random().toString(36).slice(2, 8), h = hasard(id + graine), vus = new Set(), faits = [], groupe = `m${++numero}`;
  for (let essai = 0; faits.length < n && essai < 60 * n; essai++) {
    const f = EXOS[id](h), cle = f.q + (f.code || []).join();
    if (vus.has(cle)) continue;
    vus.add(cle);
    if (f.bonne !== undefined) f.options = f.fixe || h.m([f.bonne, ...f.fausses]);
    faits.push(f);
  }
  const questions = faits.map((f, i) => ({ f, nom: `${groupe}-${i}`, contexte: "", interactive: true, enonce: monter(f, `${groupe}-${i}`, interactif),
    correction: (f.bonne !== undefined ? `<p><strong>Réponse : ${rendu(f.bonne)}</strong></p>` : "") + para(f.corr) }));
  return { graine, questions };
}

/** « 1 200,5 », « -3/4 », « 1,2 € » -> nombre, ou NaN */
export function lireNombre(t) {
  const c = t.replace(/[−–]/g, "-").replace(/[\s\u202f\u00a0]/g, "").replace(/(cm³|cm²|m³|m²|cm|m|%|€|L|min|ans|h)$/i, "").replace(",", ".");
  const f = /^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(c);
  return f ? f[1] / f[2] : /^[+-]?(\d+\.?\d*|\.\d+)$/.test(c) ? +c : NaN;
}

export function verifier(prepare, i) {
  const { f, nom } = prepare.questions[i], champs = [...document.getElementsByName(nom)];
  for (const c of champs) c.disabled = true;
  let juste, retour = "";
  if (f.bonne !== undefined) {
    const pris = champs.find((c) => c.checked); juste = !!pris && f.options[pris.value] === f.bonne;
    champs.forEach((c) => { const l = c.closest("label"); if (f.options[c.value] === f.bonne) l.classList.add("bon"); else if (c.checked) l.classList.add("mauvais"); });
    if (!pris) retour = "Tu n'as rien choisi.";
  } else {
    const v = lireNombre(champs[0].value); juste = Math.abs(v - f.rep) < 1e-6; champs[0].classList.add(juste ? "bon" : "mauvais");
    if (Number.isNaN(v)) retour = champs[0].value.trim() ? "Écris seulement un nombre." : "Tu n'as rien écrit.";
  }
  return { juste, points: juste ? 1 : 0, total: 1, retour };
}
