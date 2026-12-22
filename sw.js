"use strict";
const CACHE_NAME = "firststep96-v43";
// Audio packs are NOT precached: only the selected language pack is
// fetched by app.js on load/language change and runtime-cached by the
// fetch handler below, so one-language users do not download all three.
const CACHE_FILES = ["./", "index.html", "theme.css?v=43", "app.js?v=43", "manifest.webmanifest", "photos-manifest.js?v=43", "photos-data.js?v=43", "credits.html", "privacy.html", "learn/index.html", "sitemap.xml", "icons-data.js?v=43", "icon.svg"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.allSettled(CACHE_FILES.map((f) => cache.add(f))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(
        names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name))
      ))
      .then(() => self.clients.claim())
  );
});

// Network-first so new data shows immediately when online;
// cache fallback keeps offline play after the first load.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  // Child safety: never intercept or cache cross-origin requests.
  if (new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true }))
  );
});
