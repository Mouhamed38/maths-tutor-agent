// Feuille d'exercices du professeur : on coche, on prépare, on montre le corrigé, on imprime.
// L'adresse garde les exercices et leurs graines : la rouvrir redonne exactement la même feuille.
const D = JSON.parse(document.getElementById("donnees").textContent);
const $ = (id) => document.getElementById(id);
const cases = [...document.querySelectorAll("#liste input")];
const moteurs = {};
const moteur = (c) => (moteurs[c.dataset.maison ? "maison" : "moteur"] ||= (async () => { const M = await import(c.dataset.maison ? D.maison : D.moteur); await M.initialiser(); return M; })());
const compter = () => { const n = cases.filter((c) => c.checked).length; $("compte").textContent = n; $("faire").disabled = !n; };
const el = (type, classe, html = "") => { const d = document.createElement(type); d.className = classe; d.innerHTML = html; return d; };
let tour = 0, feuille = [];

const lireAdresse = () => {
  const [liste, n] = decodeURIComponent(location.hash.slice(1)).split("!"); if (n) $("nombre").value = n;
  return new Map(liste.split(",").filter(Boolean).map((t) => t.split("~")));
};

/** Un exercice : énoncé et corrigé dans deux blocs, pour pouvoir imprimer l'un sans l'autre. */
async function monter(c, rang, graine) {
  const M = await moteur(c), titre = c.parentElement.querySelector("span").innerHTML;
  const demande = { uuid: c.dataset.uuid, id: c.value, interactif: false, ...($("nombre").value ? { nbQuestions: +$("nombre").value } : {}) };
  // Un tirage raté est rare : on en demande un autre
  const P = await M.preparerExercice({ ...demande, ...(graine ? { alea: graine } : {}) }, rang).catch(() => M.preparerExercice(demande, rang));
  const seul = P.questions.length === 1, num = (i) => (seul ? "" : `<b class="p-num">${i + 1}.</b>`);
  const bloc = el("section", "p-exo"), corr = el("section", "p-exo p-corr"), dedans = el("div", "p-dedans");
  bloc.append(el("h2", "", `<span>Exercice ${rang + 1}</span> ${titre}`));
  const autre = el("button", "p-lien p-autre", "Autres valeurs"); autre.type = "button"; bloc.firstChild.append(autre);
  if (P.questions[0]?.contexte) bloc.append(el("div", "p-contexte", P.questions[0].contexte));
  P.questions.forEach((q, i) => { bloc.append(el("div", "p-question", `${num(i)}<div>${q.enonce}</div>`)); dedans.append(el("div", "p-question", `${num(i)}<div>${q.correction}</div>`)); });
  corr.append(el("h2", "", `Exercice ${rang + 1}`), dedans);
  return { c, M, bloc, corr, autre, graine: P.graine };
}
const noter = () => history.replaceState(null, "", "#" + feuille.map((f) => `${f.c.value}~${f.graine}`).join(",") + ($("nombre").value ? "!" + $("nombre").value : ""));

async function preparer(graines = new Map()) {
  const moi = ++tour, pris = cases.filter((c) => c.checked); feuille = [];
  $("feuille").hidden = false; $("enonces").replaceChildren(); $("corrections").replaceChildren(); $("impressions").hidden = true; $("faire").disabled = true;
  const rates = [];
  for (const [i, c] of pris.entries()) {
    $("etat").textContent = `Préparation : ${i + 1} sur ${pris.length}…`;
    try {
      const f = await monter(c, feuille.length, graines.get(c.value)); if (moi !== tour) return;
      feuille.push(f); await poser(f);
    } catch (e) { console.error(c.value, e); rates.push(c.parentElement.textContent.trim()); }
  }
  $("etat").textContent = rates.length ? `Impossible de préparer : ${rates.join(", ")}.` : "";
  $("faire").textContent = "Nouvelles valeurs pour tout"; $("corriges").disabled = $("impressions").hidden = !feuille.length; compter(); noter();
}
async function poser(f, ancien) {
  f.autre.addEventListener("click", async () => {
    f.autre.disabled = true; const n = await monter(f.c, feuille.indexOf(f)); feuille[feuille.indexOf(f)] = n; await poser(n, f); noter();
  });
  if (ancien) { ancien.bloc.replaceWith(f.bloc); ancien.corr.replaceWith(f.corr); } else { $("enonces").append(f.bloc); $("corrections").append(f.corr); }
  await f.M.afficher(f.bloc); await f.M.afficher(f.corr); ranger();
}
// À l'écran, chaque corrigé est sous son exercice ; sur papier, ils sont tous à la fin
let visibles = false;
function ranger(papier = false) {
  for (const f of feuille) if (papier) $("corrections").append(f.corr); else f.bloc.after(f.corr);
  document.body.classList.toggle("p-avec", visibles);
}
$("corriges").addEventListener("click", () => { visibles = !visibles; $("corriges").setAttribute("aria-pressed", visibles); $("corriges").textContent = visibles ? "Cacher les corrigés" : "Afficher les corrigés"; ranger(); });
for (const b of document.querySelectorAll("[data-imprimer]")) b.addEventListener("click", () => { document.body.dataset.papier = b.dataset.imprimer; print(); });
addEventListener("beforeprint", () => { document.body.dataset.papier ||= visibles ? "tout" : "enonces"; ranger(true); });
addEventListener("afterprint", () => { delete document.body.dataset.papier; ranger(); });
$("faire").addEventListener("click", () => preparer());
$("liste").addEventListener("change", compter);
$("tout").addEventListener("click", () => { cases.forEach((c) => { c.checked = true; }); compter(); });
$("rien").addEventListener("click", () => { cases.forEach((c) => { c.checked = false; }); compter(); });

const avant = lireAdresse(), connus = cases.filter((c) => avant.has(c.value));
(connus.length ? connus : cases.slice(0, 3)).forEach((c) => { c.checked = true; });
compter();
if (D.moteur) import(D.moteur).then(async (M) => { await M.initialiser(); await M.afficher($("liste")); }).catch(console.error).finally(() => { if (connus.length) preparer(avant); });
else { cases.filter((c) => !c.dataset.maison).forEach((c) => { c.disabled = true; c.checked = false; }); compter(); if (connus.length) preparer(avant); }
