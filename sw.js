"use strict";
const CACHE_NAME = "firststep96-v25";
const CACHE_FILES = ["./", "index.html", "theme.css?v=25", "app.js?v=25", "manifest.webmanifest", "photos-manifest.js?v=25", "photos-data.js?v=25", "credits.html", "icons-data.js?v=25", "icon.svg", "audio-ur.js?v=25", "audio-ar.js?v=25", "audio-en.js?v=25"];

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
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true }))
  );
});
