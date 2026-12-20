"use strict";
const CACHE_NAME = "firststep96-v21";
const CACHE_FILES = ["./", "index.html", "theme.css?v=21", "app.js?v=21", "manifest.webmanifest", "photos-manifest.js?v=21", "photos-data.js?v=21", "credits.html", "icons-data.js?v=21", "icon.svg", "audio-ur.js?v=21", "audio-ar.js?v=21", "audio-en.js?v=21"];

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
