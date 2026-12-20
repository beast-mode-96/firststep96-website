"use strict";
const CACHE_NAME = "firststep96-v8";
const CACHE_FILES = ["./", "index.html", "theme.css?v=8", "app.js?v=8", "manifest.webmanifest", "photos-manifest.js?v=8", "photos-data.js?v=8", "credits.html", "icons-data.js?v=8", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "audio-ur.js?v=8", "audio-ar.js?v=8", "audio-en.js?v=8"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CACHE_FILES))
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
