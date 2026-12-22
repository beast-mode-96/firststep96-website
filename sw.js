"use strict";
const CACHE_NAME = "firststep96-v53";
// Click-only packs (Sultan, 2026-12-22): initial load precaches only
// the small shell. No photo and no audio is precached. A photo/audio
// pack file is downloaded the first time its category/item is
// pressed, runtime-cached by the fetch handler below, and then
// plays offline. Shell pages stay network-first so updates show.
const CACHE_FILES = ["./", "index.html", "theme.min.css?v=53",
  "app.min.js?v=53", "manifest.webmanifest", "icon.svg"];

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

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  // Child safety: never intercept or cache cross-origin requests.
  if (new URL(event.request.url).origin !== self.location.origin) return;
  const url = new URL(event.request.url);
  // Downloaded packs and ?v= versioned shell/art files never change
  // for that version: cache-first, so a clicked photo/audio and the
  // app itself replay offline with no network wait. A new version
  // number in index.html is how updates arrive.
  if (url.pathname.includes("/packs/") || url.searchParams.has("v")) {
    event.respondWith(
      caches.match(event.request, { ignoreSearch: true }).then((hit) => {
        if (hit) return hit;
        return fetch(event.request).then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        });
      })
    );
    return;
  }
  // Shell: network-first so new data shows immediately when online;
  // cache fallback keeps offline play after the first load.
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
