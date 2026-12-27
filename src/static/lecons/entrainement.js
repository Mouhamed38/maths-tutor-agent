// Exercice MathALÉA, une question à la fois, avec correction immédiate.
const D = JSON.parse(document.getElementById("donnees").textContent);
const $ = (id) => document.getElementById(id);
const M = await import(D.moteur).catch(echec);
let prepare, k = 0, justes = 0, serie = 0, faites = 0, verifiee = false, actives = [];

function echec(e) {
  console.error(e);
  $("chargement").textContent = "Impossible de charger cet exercice. Choisis-en un autre dans la liste.";
  throw e;
}
const jauge = () => $("jauge").replaceChildren(...actives.map((_, i) => { const s = document.createElement("i"); s.className = i < k ? "fait" : i === k ? "ici" : ""; return s; }));

async function charger() {
  await M.initialiser();
  if (!charger.titre) { await M.afficher($("titre")); charger.titre = true; }
  prepare = await M.preparerExercice({ uuid: D.uuid, id: D.ref }, 0);
  actives = prepare.questions.map((q, i) => i).filter((i) => prepare.questions[i].interactive);
  if (!actives.length) throw new Error("aucune question interactive");
  k = justes = serie = faites = 0;
  $("contexte").innerHTML = prepare.questions[0]?.contexte ?? "";
  $("questions").innerHTML = prepare.questions.map((q, i) => `<section class="e-question" id="q${i}" hidden><div class="enonce">${q.enonce}</div><div class="e-correction" id="c${i}" hidden></div></section>`).join("");
  $("fin").hidden = true; $("pied").hidden = false; $("chargement").hidden = true; $("contexte").hidden = false;
  montrer();
}
async function montrer() {
  document.querySelectorAll(".e-question").forEach((s) => { s.hidden = true; });
  const s = $(`q${actives[k]}`); s.hidden = false; verifiee = false;
  $("retour").className = "e-retour"; $("retour").textContent = ""; $("action").textContent = "Vérifier"; $("action").disabled = true;
  jauge(); await M.afficher(s); if (!k) await M.afficher($("contexte")); $("action").disabled = false; scrollTo({ top: 0, behavior: "smooth" });
}
async function verifier() {
  const i = actives[k]; let r;
  try { r = M.verifier(prepare, i); } catch (e) { console.error(e); r = null; }
  verifiee = true;
  if (r) { faites++; if (r.juste) { justes++; serie++; } else serie = 0; }
  $("serie").textContent = serie >= 2 ? `🔥 ${serie} de suite` : "";
  const z = $("retour"); z.className = "e-retour " + (r ? (r.juste ? "juste" : "faux") : "");
  z.innerHTML = r ? `<strong>${r.juste ? ["Exact !", "Bien joué !", "Parfait !"][k % 3] : "Pas cette fois."}</strong> ${r.retour || ""}${r.juste ? "" : " Regarde la correction."}` : "Cette question ne peut pas être corrigée automatiquement : compare avec la correction. Elle ne compte pas.";
  const c = $(`c${i}`); c.innerHTML = prepare.questions[i].correction; c.hidden = false; await M.afficher(c);
  $("action").textContent = k + 1 < actives.length ? "Question suivante" : "Voir mon résultat";
}
function bilan() {
  document.querySelectorAll(".e-question").forEach((s) => { s.hidden = true; });
  k = actives.length; jauge(); $("pied").hidden = true; $("contexte").hidden = true;
  const taux = faites ? justes / faites : 0, f = $("fin"); f.hidden = false;
  f.innerHTML = `<div class="e-score">${justes} / ${faites}</div><p>${taux >= .8 ? "C'est maîtrisé, bravo !" : taux >= .5 ? "Tu y es presque. Refais une série avec d'autres nombres." : "Reprends la leçon, puis retente : les nombres changeront."}</p><div class="e-actions"><button type="button" id="refaire" class="${taux >= .8 ? "e-second" : ""}">Refaire avec d'autres nombres</button>${D.suivant ? `<a class="${taux >= .8 ? "" : "e-second"}" href="${D.suivant}">Exercice suivant</a>` : ""}<a class="e-second" href="${D.liste}">Tous les exercices</a></div>`;
  $("refaire").addEventListener("click", () => charger().catch(echec));
  if (D.resultat && faites) fetch(D.resultat, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ justes, total: faites }) })
    .then((r) => { if (!r.ok) throw new Error(r.status); }).catch(() => f.append("Ton score n'a pas pu être enregistré : vérifie ta connexion."));
}
$("action").addEventListener("click", () => { if (!verifiee) verifier(); else if (++k < actives.length) montrer(); else bilan(); });
$("pouce").addEventListener("click", () => { const f = $("aide").querySelector("iframe"); f.src ||= f.dataset.src; $("aide").showModal(); });
$("fermer").addEventListener("click", () => $("aide").close());
charger().catch(echec);
