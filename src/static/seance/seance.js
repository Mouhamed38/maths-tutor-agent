// La page de la séance : donner des cartes, faire revenir une méthode, donner un exercice, sans changer de page.
import { afficherCartes, rendreCarte } from "../cartes/carte.js";
import { champ, formuleOuverte, h, valeur, zone } from "../cartes/champ.js";
import { choixImage } from "../cartes/image.js";
import "../lecons/cadres.js";

const D = JSON.parse(document.getElementById("seance").textContent), $ = (id) => document.getElementById(id);
const envoyer = async (url, d) => {
  const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
  if (!r.ok) throw new Error(r.status); return r.json();
};
async function actualiser() {
  const r = await fetch(D.ajouts); if (!r.ok) return;
  $("ajouts").innerHTML = await r.text(); afficherCartes($("ajouts"));
}
$("ajouts").addEventListener("click", async (e) => {
  const b = e.target.closest("[data-type]"); if (!b) return; b.disabled = true;
  try { await envoyer(D.retirer, { type: b.dataset.type, id: +b.dataset.id }); location.hash = "bilan"; location.reload(); }
  catch { b.disabled = false; b.title = "Impossible : l'élève l'a déjà rendu, ou la connexion a coupé."; b.textContent = "!"; }
});

// --- Cartes prêtes ------------------------------------------------------------------------------------
const pretes = $("pretes"), donnerCartes = $("donner-cartes"), cases = [];
const compter = () => {
  const n = cases.filter((c) => c.case.checked && !c.case.disabled).length;
  donnerCartes.disabled = !n; donnerCartes.textContent = n ? `Donner ${n} carte${n > 1 ? "s" : ""}` : "Coche des cartes à donner";
};
(async () => {
  const [L, deja] = await Promise.all([import(D.contenu), fetch(D.deja).then((r) => r.json())]), la = new Set(deja.questions);
  pretes.replaceChildren(...L.cartes.map((c) => {
    const coche = h("input", { type: "checkbox", "aria-label": "Donner cette carte", onchange: compter }); coche.disabled = la.has(c.q);
    const resume = h("summary"), rep = h("div"); resume.innerHTML = rendreCarte(c.q) + (coche.disabled ? " <small>déjà dans ses cartes</small>" : "");
    rep.innerHTML = c.modele === "methode" ? `<ol>${c.r.split("\n").map((e) => `<li>${rendreCarte(e)}</li>`).join("")}</ol>` : rendreCarte(c.r);
    const li = h("li", { class: coche.disabled ? "la" : "" }, coche, h("details", {}, resume, rep)); cases.push({ case: coche, c, li, resume }); return li;
  })); compter();
})().catch((e) => { console.error(e); pretes.textContent = "Les cartes prêtes n'ont pas pu se charger."; });
donnerCartes.addEventListener("click", async () => {
  const prises = cases.filter((c) => c.case.checked && !c.case.disabled); donnerCartes.disabled = true;
  try {
    await envoyer(D.cartes, { cartes: prises.map((p) => p.c), eleves: D.eleves });
    for (const p of prises) { p.case.disabled = true; p.li.classList.add("la"); p.resume.insertAdjacentHTML("beforeend", " <small>✓ donnée</small>"); }
    compter(); actualiser();
  } catch { donnerCartes.disabled = false; donnerCartes.textContent = "Rien n'a été donné. Réessayer"; }
});

// --- Exercices ------------------------------------------------------------------------------------------
const lignes = [...document.querySelectorAll(".s-exos > li")], apercu = $("apercu"), cadre = apercu.querySelector("iframe");
const VISIBLES = 6; // les autres restent à un toucher ; ceux qui reviennent déjà sont toujours visibles
if (lignes.length > VISIBLES + 2) {
  lignes.forEach((l, i) => { l.hidden = i >= VISIBLES && !l.querySelector(".actif"); });
  $("plus").hidden = false; $("plus").textContent = `Voir les ${lignes.length} exercices`;
  $("plus").addEventListener("click", () => { lignes.forEach((l) => { l.hidden = false; }); $("plus").hidden = true; });
}
let ref = null, graine = null;
const tirer = () => {
  graine = Math.random().toString(36).slice(2, 8); $("apercu-dit").textContent = ""; $("donner").disabled = true; $("donner").textContent = "Donner à rendre";
  cadre.src = `${D.enonce.replace("REF", encodeURIComponent(ref))}?graine=${graine}&questions=${$("nombre").value}&corrige=1`;
};
addEventListener("message", (e) => { if (e.origin === location.origin && e.source === cadre.contentWindow && e.data?.pret) $("donner").disabled = false; });
for (const l of lignes) {
  for (const b of l.querySelectorAll(".s-titre, .s-voir")) b.addEventListener("click", () => { ref = l.dataset.ref; tirer(); apercu.showModal(); });
  const b = l.querySelector(".s-revenir");
  b.addEventListener("click", async () => {
    const actif = b.getAttribute("aria-pressed") !== "true"; b.disabled = true;
    try { await envoyer(D.suivre, { eleves: D.eleves, slug: D.slug, ref: l.dataset.ref, actif }); b.setAttribute("aria-pressed", actif); b.classList.toggle("actif", actif); b.textContent = actif ? "✓ Revient" : "Faire revenir"; actualiser(); }
    catch { b.textContent = "Réessayer"; }
    b.disabled = false;
  });
}
$("autres").addEventListener("click", tirer); $("nombre").addEventListener("change", tirer);
$("fermer").addEventListener("click", () => apercu.close());
$("donner").addEventListener("click", async () => {
  $("donner").disabled = true;
  try {
    await envoyer(D.donner, { eleves: D.eleves, slug: D.slug, ref, graine, questions: +$("nombre").value, pour_le: $("pour-le").value });
    $("donner").textContent = "✓ Donné"; $("apercu-dit").textContent = "L'élève aura exactement ces nombres, sans le corrigé."; actualiser();
  } catch { $("donner").disabled = false; $("apercu-dit").textContent = "Rien n'a été donné. Vérifie ta connexion et réessaie."; }
});

// --- Mon propre exercice ----------------------------------------------------------------------------------
const mien = $("mon-exercice"), image = choixImage("enonce", null, "image");
const enonce = champ("Énoncé", "Écris l'énoncé, ou colle une image", "", { bouton: image.bouton, image: image.mettre }), rep = champ("Réponse attendue (pour toi)", "Facultatif");
$("mon-enonce").append(enonce, image.cadre); $("ma-reponse").append(rep);
mien.addEventListener("submit", (e) => {
  mien.elements.enonce.value = valeur(zone(enonce)); mien.elements.reponse.value = valeur(zone(rep));
  const manque = formuleOuverte() ? "Valide d'abord ta formule avec « Insérer »." : !mien.elements.enonce.value && !image.pleine() ? "Il manque l'énoncé." : "";
  if (manque) { e.preventDefault(); $("exo-manque").textContent = manque; $("exo-manque").hidden = false; }
  else mien.querySelector("[type=submit]").disabled = true;
});
