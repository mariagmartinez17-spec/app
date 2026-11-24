/* Service worker: la app funciona sin conexión con lo último que se visitó. */
const CACHE = "elpuente-v1";
const CORE = ["./", "index.html", "css/styles.css", "js/config.js", "js/app.js", "assets/favicon.svg", "manifest.webmanifest"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE))); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  // Archivos propios: red primero (para ver cambios al instante), caché si no hay conexión.
  if (url.origin === location.origin) {
    e.respondWith(fetch(e.request).then((r) => { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request).then((r) => r || caches.match("index.html"))));
  } else if (url.hostname === "images.unsplash.com" || url.hostname.endsWith("gstatic.com") || url.hostname.endsWith("googleapis.com")) {
    // Imágenes y fuentes: caché primero.
    e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((r) => { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, cp)); return r; })));
  }
});
