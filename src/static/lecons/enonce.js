// Un exercice tel qu'il sera sur la feuille. La graine fixe les nombres : même énoncé pour l'élève et le professeur.
const D = JSON.parse(document.getElementById("donnees").textContent), $ = (id) => document.getElementById(id);
const dire = () => parent.postMessage({ hauteur: Math.ceil(document.body.getBoundingClientRect().height) }, location.origin);
new ResizeObserver(dire).observe(document.body);
try {
  const M = await import(D.moteur); await M.initialiser();
  const P = await M.preparerExercice({ uuid: D.uuid, id: D.id, alea: D.graine, interactif: false, nbQuestions: D.questions }, 0);
  const q = P.questions.slice(0, D.questions), num = (i) => (q.length > 1 ? `<b class="p-num">${i + 1}.</b>` : "");
  const liste = (champ) => q.map((x, i) => `<div class="p-question">${num(i)}<div>${x[champ]}</div></div>`).join("");
  $("enonce").innerHTML = (q[0]?.contexte ? `<div class="p-contexte">${q[0].contexte}</div>` : "") + liste("enonce");
  await M.afficher($("titre")); await M.afficher($("enonce"));
  if ($("n-corrige")) { $("corrections").innerHTML = liste("correction"); $("n-corrige").open = true; await M.afficher($("corrections")); $("n-corrige").open = new URLSearchParams(location.search).has("ouvert"); }
  parent.postMessage({ pret: true }, location.origin);
} catch (e) { console.error(e); $("enonce").textContent = "Cet exercice n'a pas pu s'afficher. Essaie d'autres valeurs."; parent.postMessage({ rate: true }, location.origin); }
dire();
