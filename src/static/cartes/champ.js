// Zone d'écriture, pour les cartes et les énoncés : on écrit normalement, et les formules s'insèrent au milieu du texte, affichées telles quelles.
import { latex } from "../lecons/base.js";
import { nettoie } from "./carte.js";

export const h = (nom, attributs = {}, ...enfants) => {
  const e = document.createElement(nom);
  for (const [k, v] of Object.entries(attributs)) k.startsWith("on") ? e.addEventListener(k.slice(2), v) : e.setAttribute(k, v);
  e.append(...enfants.filter(Boolean)); return e;
};

// --- Une formule posée dans le texte --------------------------------------------------------------
function puce(tex) {
  const e = h("span", { class: "puce", contenteditable: "false", role: "button", title: "Toucher pour modifier" });
  ecrire(e, tex);
  e.addEventListener("click", () => ouvrir(e.closest(".editeur"), e));
  return e;
}
function ecrire(e, tex) { e.dataset.tex = tex; e.innerHTML = latex(tex); }

function lire(n) {
  return [...n.childNodes].map((c) => {
    if (c.nodeType === 3) return c.nodeValue.replace(/\u200b/g, "").replace(/\u00a0/g, " ");
    if (c.classList?.contains("puce")) return `$${c.dataset.tex}$`;
    if (c.nodeName === "BR") return "\n";
    return (c.nodeName === "DIV" || c.nodeName === "P" ? "\n" : "") + lire(c);
  }).join("");
}
export const valeur = (ed) => lire(ed).replace(/[ \t]+\n/g, "\n").trim();
function remplir(ed, texte) {
  ed.replaceChildren(...texte.split(/(\$[^$]+\$)/).map((m, i) => (i % 2 ? puce(nettoie(m.slice(1, -1))) : document.createTextNode(m))));
  if (ed.lastChild?.classList?.contains("puce")) ed.append("\u200b"); // sans texte après, le curseur ne peut pas sortir de la formule
}

// --- Zone de texte ---------------------------------------------------------------------------------
let dernierePlace = null; // endroit du curseur, gardé quand on passe dans la formule
document.addEventListener("selectionchange", () => {
  const s = getSelection(); if (!s.rangeCount) return;
  const ed = (s.anchorNode?.nodeType === 1 ? s.anchorNode : s.anchorNode?.parentElement)?.closest?.(".editeur");
  if (ed) dernierePlace = { ed, r: s.getRangeAt(0).cloneRange() };
});
export function champ(nom, indice, texte = "", options = {}) {
  const ed = h("div", { class: "editeur", contenteditable: "true", role: "textbox", "aria-multiline": "true", "aria-label": nom, "data-indice": indice });
  const bloc = h("div", { class: "champ" }, h("div", { class: "champ-tete" }, h("span", {}, nom),
    h("button", { type: "button", class: "secondaire", onmousedown: (e) => e.preventDefault(), onclick: () => ouvrir(ed) }, "+ Formule"), options.bouton, options.retirer), ed);
  ed.addEventListener("paste", (e) => { e.preventDefault(); const f = [...e.clipboardData.files].find((x) => x.type.startsWith("image/")); if (f && options.image) return options.image(f); document.execCommand("insertText", false, e.clipboardData.getData("text/plain")); });
  ed.addEventListener("drop", (e) => e.preventDefault());
  ed.addEventListener("beforeinput", (e) => { if (e.data === "$") { e.preventDefault(); ouvrir(ed); } });
  ed.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || e.ctrlKey || e.metaKey) return;
    e.preventDefault(); if (options.entree) options.entree(); else document.execCommand("insertLineBreak");
  });
  remplir(ed, texte); return bloc;
}
export const zone = (bloc) => bloc.querySelector(".editeur");
function curseurAlaFin(ed) { ed.focus(); const s = getSelection(); s.selectAllChildren(ed); s.collapseToEnd(); }

export const formuleOuverte = () => panneau !== null;

// --- Saisie d'une formule ---------------------------------------------------------------------------
const TOUCHES = [["\\frac{a}{b}", "\\frac{#@}{#?}"], ["x^2", "#@^2"], ["x^n", "#@^{#?}"], ["u_n", "#@_{#?}"], ["\\sqrt{x}", "\\sqrt{#?}"], ["\\vec{u}", "\\vec{#?}"],
  ["\\overline{A}", "\\overline{#?}"], ["\\int_a^b", "\\int_{#?}^{#?}#?"], ["\\lim", "\\lim_{#?\\to #?}"], ["\\sum", "\\sum_{#?}^{#?}"], ["\\binom{n}{k}", "\\binom{#?}{#?}"],
  ["\\leqslant", "\\leqslant"], ["\\neq", "\\neq"], ["\\times", "\\times"], ["\\Delta", "\\Delta"], ["\\pi", "\\pi"], ["\\infty", "\\infty"], ["\\in", "\\in"], ["\\iff", "\\iff"], ["\\cap", "\\cap"]];
let panneau = null;
export function fermer() { if (globalThis.mathVirtualKeyboard?.visible) mathVirtualKeyboard.hide(); panneau?.remove(); panneau = null; }
async function ouvrir(ed, existante = null) {
  fermer();
  const place = dernierePlace?.ed === ed ? dernierePlace.r : null;
  await customElements.whenDefined("math-field");
  const mf = document.createElement("math-field"); mf.setAttribute("aria-label", "Formule");
  const valider = () => {
    const tex = nettoie(mf.getValue("latex-without-placeholders"));
    fermer();
    if (existante) { if (tex) ecrire(existante, tex); else existante.remove(); curseurAlaFin(ed); return; }
    if (!tex) { curseurAlaFin(ed); return; }
    const p = puce(tex), apres = document.createTextNode("\u200b"); ed.focus();
    if (place && ed.contains(place.startContainer) && !place.startContainer.parentElement?.closest(".puce")) { place.deleteContents(); place.insertNode(apres); place.insertNode(p); } else ed.append(p, apres);
    getSelection().collapse(apres, 1);
  };
  panneau = h("div", { class: "panneau-formule" }, mf,
    h("div", { class: "panneau-actions" }, h("button", { type: "button", class: "reveal-btn", onclick: valider }, existante ? "Remplacer" : "Insérer"), h("button", { type: "button", class: "secondaire", onclick: () => { fermer(); curseurAlaFin(ed); } }, "Annuler")),
    h("div", { class: "touches" }, ...TOUCHES.map(([montre, insere]) => {
      const b = h("button", { type: "button", "aria-label": montre, onmousedown: (e) => e.preventDefault(), onclick: () => { mf.executeCommand(["insert", insere]); mf.focus(); } });
      b.innerHTML = latex(montre); return b;
    })));
  ed.after(panneau);
  mf.mathVirtualKeyboardPolicy = "auto"; if (existante) mf.value = existante.dataset.tex;
  mf.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); valider(); } else if (e.key === "Escape") { e.preventDefault(); fermer(); curseurAlaFin(ed); } }, { capture: true });
  mf.addEventListener("beforeinput", (e) => { if (e.inputType === "insertLineBreak") { e.preventDefault(); valider(); } }); // touche Entrée du clavier affiché à l'écran
  mf.focus(); ed.closest(".champ").scrollIntoView({ block: "start" });
}

if (globalThis.MathfieldElement || await customElements.whenDefined("math-field")) { MathfieldElement.soundsDirectory = null; }
