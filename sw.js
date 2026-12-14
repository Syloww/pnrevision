const CACHE = "prepa-pn-v6";
const ASSETS = [
  "./",
  "./index.html",
  "./css/styles.css",
  "./manifest.webmanifest",
  "./js/util.js",
  "./js/schemas.js",
  "./js/insignia.js",
  "./js/quiz.js",
  "./js/cards.js",
  "./js/app.js",
  "./js/data/catalogue.js",
  "./js/data/grades.js",
  "./js/data/institution.js",
  "./js/data/francais.js",
  "./js/data/anglais.js",
  "./assets/favicon.svg",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/icon-maskable-192.png",
  "./assets/icon-maskable-512.png",
  "./assets/source-sans-3-400.woff2",
  "./assets/source-sans-3-600.woff2",
  "./assets/source-sans-3-700.woff2",
  "./assets/outfit-500.woff2",
  "./assets/outfit-600.woff2",
  "./assets/outfit-700.woff2",
  "./assets/grades/cadet.png",
  "./assets/grades/pa.png",
  "./assets/grades/gpx-eleve.png",
  "./assets/grades/gpx-stagiaire.png",
  "./assets/grades/gpx.png",
  "./assets/grades/sous-brigadier.png",
  "./assets/grades/bch.png",
  "./assets/grades/major.png",
  "./assets/grades/rulp.png",
  "./assets/grades/eleve-off.png",
  "./assets/grades/off-stagiaire.png",
  "./assets/grades/lieutenant.png",
  "./assets/grades/capitaine.png",
  "./assets/grades/commandant.png",
  "./assets/grades/cmdt-div.png",
  "./assets/grades/cmdt-fonc.png",
  "./assets/grades/com-eleve.png",
  "./assets/grades/commissaire.png",
  "./assets/grades/divisionnaire.png",
  "./assets/grades/general.png",
  "./assets/grades/controleur.png",
  "./assets/grades/inspecteur.png",
  "./assets/grades/dsa.png",
  "./assets/grades/dgpn.png"
];

function isShell(url) {
  return url.pathname.endsWith("/") || /\.(html|css|js|webmanifest)$/.test(url.pathname);
}

self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) {
    return cache.addAll(ASSETS);
  }));
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (key) { return key !== CACHE; }).map(function (key) {
      return caches.delete(key);
    }));
  }));
  self.clients.claim();
});

self.addEventListener("fetch", function (event) {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (isShell(url)) {
    event.respondWith(
      fetch(request).then(function (response) {
        const copy = response.clone();
        caches.open(CACHE).then(function (cache) { cache.put(request, copy); }).catch(function () {});
        return response;
      }).catch(function () {
        return caches.match(request).then(function (hit) {
          return hit || caches.match("./index.html");
        });
      })
    );
    return;
  }
  event.respondWith(
    caches.match(request).then(function (hit) {
      return hit || fetch(request).then(function (response) {
        const copy = response.clone();
        caches.open(CACHE).then(function (cache) { cache.put(request, copy); }).catch(function () {});
        return response;
      }).catch(function () {
        return caches.match("./index.html");
      });
    })
  );
});
