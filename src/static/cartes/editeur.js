// Création d'une carte : on écrit normalement, et les formules s'insèrent au milieu du texte, affichées telles quelles.
import { latex } from "../lecons/base.js";
import { nettoie } from "./carte.js";

const form = document.getElementById("creer-carte"), recto = document.getElementById("recto"), verso = document.getElementById("verso");
const h = (nom, attributs = {}, ...enfants) => {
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
const valeur = (ed) => lire(ed).replace(/[ \t]+\n/g, "\n").trim();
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
function champ(nom, indice, texte = "", options = {}) {
  const ed = h("div", { class: "editeur", contenteditable: "true", role: "textbox", "aria-multiline": "true", "aria-label": nom, "data-indice": indice });
  const bloc = h("div", { class: "champ" }, h("div", { class: "champ-tete" }, h("span", {}, nom),
    h("button", { type: "button", class: "secondaire", onmousedown: (e) => e.preventDefault(), onclick: () => ouvrir(ed) }, "+ Formule"), options.retirer), ed);
  ed.addEventListener("paste", (e) => { e.preventDefault(); document.execCommand("insertText", false, e.clipboardData.getData("text/plain")); });
  ed.addEventListener("drop", (e) => e.preventDefault());
  ed.addEventListener("beforeinput", (e) => { if (e.data === "$") { e.preventDefault(); ouvrir(ed); } });
  ed.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || e.ctrlKey || e.metaKey) return;
    e.preventDefault(); if (options.entree) options.entree(); else document.execCommand("insertLineBreak");
  });
  remplir(ed, texte); return bloc;
}
const zone = (bloc) => bloc.querySelector(".editeur");
function curseurAlaFin(ed) { ed.focus(); const s = getSelection(); s.selectAllChildren(ed); s.collapseToEnd(); }

// --- Saisie d'une formule ---------------------------------------------------------------------------
const TOUCHES = [["\\frac{a}{b}", "\\frac{#@}{#?}"], ["x^2", "#@^2"], ["x^n", "#@^{#?}"], ["u_n", "#@_{#?}"], ["\\sqrt{x}", "\\sqrt{#?}"], ["\\vec{u}", "\\vec{#?}"],
  ["\\overline{A}", "\\overline{#?}"], ["\\int_a^b", "\\int_{#?}^{#?}#?"], ["\\lim", "\\lim_{#?\\to #?}"], ["\\sum", "\\sum_{#?}^{#?}"], ["\\binom{n}{k}", "\\binom{#?}{#?}"],
  ["\\leqslant", "\\leqslant"], ["\\neq", "\\neq"], ["\\times", "\\times"], ["\\Delta", "\\Delta"], ["\\pi", "\\pi"], ["\\infty", "\\infty"], ["\\in", "\\in"], ["\\iff", "\\iff"], ["\\cap", "\\cap"]];
let panneau = null;
function fermer() { if (globalThis.mathVirtualKeyboard?.visible) mathVirtualKeyboard.hide(); panneau?.remove(); panneau = null; }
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

// --- Les deux modèles --------------------------------------------------------------------------------
const modele = () => form.elements.modele.value;
const versos = { formule: null, methode: null }; // on garde ce qui est écrit en passant d'un modèle à l'autre
function etape(texte = "") {
  const bloc = champ("", "Ce qu'on fait, puis Entrée pour l'étape suivante", texte, {
    entree: () => { const b = etape(); bloc.after(b); numeroter(); zone(b).focus(); },
    retirer: h("button", { type: "button", class: "retirer", "aria-label": "Retirer cette étape", onclick: () => { if (versos.methode.querySelectorAll(".champ").length > 1) { fermer(); bloc.remove(); numeroter(); } } }, "✕") });
  return bloc;
}
function numeroter() { versos.methode.querySelectorAll(".champ").forEach((b, i) => { b.querySelector("span").textContent = `Étape ${i + 1}`; zone(b).setAttribute("aria-label", `Étape ${i + 1}`); }); }
function construire(texte) {
  const m = modele(); fermer();
  if (m === "formule" && !versos.formule) versos.formule = champ("Réponse", "Ex : la formule à savoir", texte);
  if (m === "methode" && !versos.methode) {
    const lignes = texte.split("\n").filter((t) => t.trim());
    versos.methode = h("div", { class: "etapes" }, ...(lignes.length ? lignes : [""]).map(etape),
      h("button", { type: "button", class: "secondaire", onclick: (e) => { const b = etape(); e.target.before(b); numeroter(); zone(b).focus(); } }, "+ Étape")); numeroter();
  }
  verso.replaceChildren(versos[m]);
  zone(recto).dataset.indice = m === "methode" ? "Ex : Comment étudier le signe d'un trinôme ?" : "Ex : Dérivée d'un produit ?";
}
recto.append(champ("Question", "", form.dataset.question));
construire(form.dataset.reponse);
for (const r of form.elements.modele) r.addEventListener("change", () => construire(""));

// --- Envoi --------------------------------------------------------------------------------------------
form.addEventListener("submit", (e) => {
  const manque = document.getElementById("manque"), dire = (t, ed) => { e.preventDefault(); manque.textContent = t; manque.hidden = false; ed?.focus(); };
  if (panneau) return dire("Valide d'abord ta formule avec « Insérer ».");
  const champs = [...verso.querySelectorAll(".editeur")];
  form.elements.question.value = valeur(zone(recto));
  form.elements.answer.value = modele() === "methode" ? champs.map((c) => valeur(c).replace(/\n/g, " ")).filter(Boolean).join("\n") : valeur(champs[0]);
  if (form.querySelector("[name=eleve]") && !form.querySelector("[name=eleve]:checked")) return dire("Choisis au moins un élève.");
  if (!form.elements.question.value) return dire("Il manque la question.", zone(recto));
  if (!form.elements.answer.value) return dire("Il manque la réponse.", champs[0]);
  form.querySelector("[type=submit]").disabled = true; // pas de carte en double sur un double clic
});
addEventListener("pageshow", () => { form.querySelector("[type=submit]").disabled = false; });
form.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); form.requestSubmit(); } });

if (globalThis.MathfieldElement || await customElements.whenDefined("math-field")) { MathfieldElement.soundsDirectory = null; }
if (!matchMedia("(pointer: coarse)").matches) (form.dataset.question ? zone(verso) : zone(recto)).focus();
