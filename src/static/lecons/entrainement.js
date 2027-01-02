// Exercice (MathALÉA ou maison), une question à la fois, avec correction immédiate.
const D = JSON.parse(document.getElementById("donnees").textContent);
const $ = (id) => document.getElementById(id);
const M = await import(D.moteur).catch(echec);
let prepare, k = 0, justes = 0, serie = 0, faites = 0, verifiee = false, contexteFait = false, actives = [];

function echec(e) {
  console.error(e);
  $("chargement").textContent = "Impossible de charger cet exercice. Choisis-en un autre dans la liste.";
  throw e;
}
const jauge = () => $("jauge").replaceChildren(...actives.map((_, i) => { const s = document.createElement("i"); s.className = i < k ? "fait" : i === k ? "ici" : ""; return s; }));

// Position dans la série : gardée sur le serveur pour un élève, dans le navigateur pour le professeur
const cle = `essai-prof:${D.liste}:${D.ref}`;
const local = (v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(cle)); if (v) localStorage.setItem(cle, JSON.stringify(v)); else localStorage.removeItem(cle); } catch { return null; } };
let pause = D.position ? D.pause : local(), file = Promise.resolve();
const envoyer = (url, d) => (file = file.catch(() => {}).then(() => fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d), keepalive: true })).then((r) => { if (!r.ok) throw new Error(r.status); }));
const noter = () => {
  const d = { graine: prepare.graine, position: k + 1, questions: actives.length, justes, comptees: faites };
  if (D.position) envoyer(D.position, d).catch(() => { $("retour").append(" Ta position n'a pas pu être enregistrée : vérifie ta connexion."); }); else local(d);
};

async function charger() {
  await M.initialiser();
  if (!charger.titre) { await M.afficher($("titre")); charger.titre = true; }
  const demande = { uuid: D.uuid, id: D.ref, ...(D.rappel ? { nbQuestions: D.rappel.questions } : {}) };
  prepare = await M.preparerExercice({ ...demande, ...(pause ? { alea: pause.graine } : {}) }, 0)
    .catch(() => { pause = null; return M.preparerExercice(demande, 0); }); // tirage raté, rare : on en demande un autre
  actives = prepare.questions.map((q, i) => i).filter((i) => prepare.questions[i].interactive).slice(0, D.rappel?.questions);
  if (!actives.length) throw new Error("aucune question interactive");
  k = justes = serie = faites = 0;
  const reprise = pause && pause.position > 0 && pause.position <= actives.length ? pause : null; pause = null;
  if (reprise) { k = reprise.position; justes = reprise.justes; faites = reprise.comptees; }
  $("reprise").hidden = !reprise || k >= actives.length; $("reprise").firstElementChild.textContent = `Tu reprends à la question ${k + 1} sur ${actives.length}.`;
  contexteFait = false; $("contexte").innerHTML = prepare.questions[0]?.contexte ?? "";
  $("questions").innerHTML = prepare.questions.map((q, i) => `<section class="e-question" id="q${i}" hidden><div class="enonce">${q.enonce}</div><div class="e-correction" id="c${i}" hidden></div></section>`).join("");
  $("fin").hidden = true; $("pied").hidden = false; $("chargement").hidden = true; $("contexte").hidden = false;
  if (k < actives.length) montrer(); else bilan();
}
async function montrer() {
  document.querySelectorAll(".e-question").forEach((s) => { s.hidden = true; });
  const s = $(`q${actives[k]}`); s.hidden = false; verifiee = false;
  $("retour").className = "e-retour"; $("retour").textContent = ""; $("action").textContent = "Vérifier"; $("action").disabled = true;
  jauge(); await M.afficher(s); if (!contexteFait) { contexteFait = true; await M.afficher($("contexte")); } $("action").disabled = false; scrollTo({ top: 0, behavior: "smooth" });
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
  noter();
  $("action").textContent = k + 1 < actives.length ? "Question suivante" : "Voir mon résultat";
}
function bilan() {
  document.querySelectorAll(".e-question").forEach((s) => { s.hidden = true; });
  k = actives.length; jauge(); $("pied").hidden = true; $("contexte").hidden = true; $("reprise").hidden = true;
  const taux = faites ? justes / faites : 0, f = $("fin"); f.hidden = false;
  if (D.rappel) return bilanRappel(f);
  f.innerHTML = `<div class="e-score">${justes} / ${faites}</div><p>${taux >= .8 ? "C'est maîtrisé, bravo !" : taux >= .5 ? "Tu y es presque. Refais une série avec d'autres nombres." : "Reprends la leçon, puis retente : les nombres changeront."}</p><div class="e-actions"><button type="button" id="refaire" class="${taux >= .8 ? "e-second" : ""}">Refaire avec d'autres nombres</button>${D.suivant ? `<a class="${taux >= .8 ? "" : "e-second"}" href="${D.suivant}">Exercice suivant</a>` : ""}<a class="e-second" href="${D.liste}">Tous les exercices</a></div>`;
  $("refaire").addEventListener("click", () => charger().catch(echec));
  if (D.garder) proposerRappel(f);
  if (!D.position) local(null);
  if (D.resultat && faites) envoyer(D.resultat, { justes, total: faites }).catch(() => f.append("Ton score n'a pas pu être enregistré : vérifie ta connexion."));
}
/** Exercice qui revient : le serveur choisit la prochaine date, puis la révision continue. */
async function bilanRappel(f) {
  const mot = justes === faites && faites ? "C'est acquis." : justes ? "Presque : relis la correction qui t'a manqué." : "Relis la méthode dans la leçon, tu vas la retrouver.";
  f.innerHTML = `<div class="e-score">${justes} / ${faites}</div><p>${mot} <span id="quand"></span></p><div class="e-actions" id="suite"></div>`;
  try {
    await file.catch(() => {});
    const r = await fetch(D.resultat, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ justes, total: faites }) }); if (!r.ok) throw new Error(r.status);
    const { quand } = await r.json(); $("quand").textContent = `Il reviendra ${quand}, avec d'autres nombres.`;
    $("suite").innerHTML = `<a href="${D.rappel.continuer}">Continuer</a>${justes < faites ? `<a class="e-second" href="${D.rappel.lecon}">Revoir la leçon</a>` : ""}`;
  } catch {
    $("quand").textContent = "Ton résultat n'a pas pu être enregistré."; $("suite").innerHTML = "<button type=\"button\">Réessayer</button>";
    $("suite").firstChild.addEventListener("click", () => bilanRappel(f));
  }
}
function proposerRappel(f) {
  const b = document.createElement("button"); b.type = "button"; b.className = "e-garder"; b.textContent = "+ Le revoir dans mes révisions";
  b.addEventListener("click", async () => {
    b.disabled = true;
    try { const r = await fetch(D.garder.url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug: D.garder.slug, ref: D.ref }) }); if (!r.ok) throw new Error(r.status); b.textContent = "✓ Il reviendra demain, avec d'autres nombres"; D.garder = null; }
    catch { b.disabled = false; b.textContent = "Pas enregistré : réessayer"; }
  });
  f.append(b);
}
$("action").addEventListener("click", () => { if (!verifiee) verifier(); else if (++k < actives.length) montrer(); else bilan(); });
$("reprise").lastElementChild.addEventListener("click", () => charger().catch(echec));
$("pouce").addEventListener("click", () => { const f = $("aide").querySelector("iframe"); f.src ||= f.dataset.src; $("aide").showModal(); });
$("fermer").addEventListener("click", () => $("aide").close());
charger().catch(echec);
