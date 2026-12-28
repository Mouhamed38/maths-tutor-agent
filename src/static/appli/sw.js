// Reçoit le rappel du soir et ouvre l'app quand on touche la notification. Aucune page n'est gardée hors ligne.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => {
  const d = e.data ? e.data.json() : { titre: "Maths Tutor", texte: "Des cartes t'attendent.", lien: "/dashboard" };
  e.waitUntil(self.registration.showNotification(d.titre, { body: d.texte, icon: "/static/appli/icone-192.png", tag: "rappel", lang: "fr", data: d.lien }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window" }).then((f) => (f[0] ? f[0].focus().then((c) => c.navigate(e.notification.data)) : self.clients.openWindow(e.notification.data))));
});
