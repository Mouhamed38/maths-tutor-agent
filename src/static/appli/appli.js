// Accueil : icône sur le téléphone et rappel du soir.
const bloc = document.getElementById("appli"), info = document.getElementById("appli-info");
const rappel = document.getElementById("rappel"), heure = document.getElementById("rappel-heure"), installer = document.getElementById("installer");
const dire = (t) => { info.textContent = t; };
const iphone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const installee = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const pret = "serviceWorker" in navigator ? navigator.serviceWorker.register("/sw.js").then(() => navigator.serviceWorker.ready).catch(() => null) : Promise.resolve(null);
const envoyer = (url, d) => fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });

// --- Icône ---
let proposition = null;
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); proposition = e; });
if (installee) installer.closest(".reglage").hidden = true;
installer.addEventListener("click", async () => {
  if (proposition) { proposition.prompt(); await proposition.userChoice; proposition = null; return; }
  dire(iphone ? "Dans Safari : touche le bouton Partager, puis « Sur l'écran d'accueil »." : "Dans le menu ⋮ du navigateur : « Installer l'application » ou « Ajouter à l'écran d'accueil ».");
});

// --- Rappel ---
const CLE = "rappel-heure";
const lireHeure = () => { try { return localStorage.getItem(CLE); } catch { return null; } };
const noterHeure = (v) => { try { v ? localStorage.setItem(CLE, v) : localStorage.removeItem(CLE); } catch { /* stockage refusé */ } };
let abonnement = null;
const afficher = () => { rappel.textContent = abonnement ? "Arrêter" : "Activer"; };
async function abonner() {
  const j = abonnement.toJSON();
  const r = await envoyer(bloc.dataset.activer, { endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth, heure: Number(heure.value) });
  noterHeure(heure.value); afficher();
  dire(r.essai ? `C'est réglé : rappel vers ${heure.value} h. Une notification d'essai vient de partir.` : `Rappel réglé vers ${heure.value} h, mais la notification d'essai n'est pas partie. Réessaie plus tard.`);
}
pret.then(async (sw) => {
  if (sw?.pushManager && lireHeure()) { abonnement = await sw.pushManager.getSubscription(); if (abonnement) heure.value = lireHeure(); }
  afficher();
});
rappel.addEventListener("click", async () => {
  const sw = await pret;
  if (!sw?.pushManager || !("Notification" in window)) {
    dire(iphone && !installee ? "Sur iPhone, ajoute d'abord l'icône à l'écran d'accueil, puis active le rappel depuis cette icône." : "Ce navigateur ne permet pas les rappels sur cette adresse."); return;
  }
  rappel.disabled = true;
  try {
    if (abonnement) {
      const { endpoint } = abonnement; await envoyer(bloc.dataset.arreter, { endpoint }); await abonnement.unsubscribe();
      abonnement = null; noterHeure(null); afficher(); dire("Rappel arrêté."); return;
    }
    if (await Notification.requestPermission() !== "granted") { dire("Les notifications sont refusées. Tu peux les autoriser dans les réglages du navigateur."); return; }
    const { cle } = await fetch(bloc.dataset.cle).then((r) => r.json());
    abonnement = await sw.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: cle });
    await abonner();
  } catch (e) { console.warn(e); abonnement = null; afficher(); dire("Le rappel n'a pas pu être activé. Vérifie ta connexion et réessaie."); } finally { rappel.disabled = false; }
});
heure.addEventListener("change", () => { if (abonnement) abonner().catch(() => dire("L'heure n'a pas pu être changée.")); });
