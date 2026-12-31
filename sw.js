"use strict";
const CACHE_NAME = "firststep96-v70";
const PACK_CACHE="firststep96-packs-v65";
// Click-only packs (Sultan, 2026-12-22): initial load precaches only
// the small shell. No photo and no audio is precached. A photo/audio
// pack file is downloaded the first time its category/item is
// pressed, runtime-cached by the fetch handler below, and then
// plays offline. Shell pages stay network-first so updates show.
const CACHE_FILES = ["./", "index.html", "theme.min.css?v=70",
  "privacy-guard.js?v=69","app.js?v=70", "manifest.webmanifest", "icon.svg", "icon-192.png"];

self.addEventListener("install", (event) => {
  // Atomic shell precache (DeepSeek must-fix, 2026-12-23): addAll is
  // all-or-nothing, so a missing shell file fails this install
  // cleanly and the old worker/cache keep serving the open tab.
  // No skipWaiting here: the new worker waits until a parent taps
  // the update button (SKIP_WAITING message below) or every tab is
  // closed, so a child is never reloaded mid-play. No cache cleanup
  // in install or fetch; old caches are deleted only on activate.
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CACHE_FILES))
  );
});

// Coordinated update: only the page, after a parent taps the update
// button, may ask the waiting worker to take over.
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

const SHELL_URLS = new Set(CACHE_FILES.map(path=>new URL(path,self.registration.scope).href));
const base=new URL(self.registration.scope);
function assetType(value){
 const url=new URL(value);
 if(url.origin!==base.origin||!url.pathname.startsWith(base.pathname))return null;
 const rel=url.pathname.slice(base.pathname.length);
 if((/^packs\/(?:photos\/[a-z0-9-]+|audio\/(?:en|ur|ar)\/[a-z0-9-]+)\.js$/.test(rel)||rel==="art.min.js")&&url.search==="?v=65")return "pack";
 if(SHELL_URLS.has(url.href))return "shell";
 if((rel===""||rel==="index.html")&&url.search&&[...url.searchParams.keys()].every(k=>k==="lang"||k==="category"))return "navigation";
 if(/^(?:privacy|credits|learn\/[a-z0-9-]+)\.html$/.test(rel)&&!url.search)return "shell";
 return null;
}
self.addEventListener("activate",event=>{
 event.waitUntil((async()=>{
  const names=await caches.keys(),pack=await caches.open(PACK_CACHE);
  // Preserve only validated original versioned public packs; never copy
  // arbitrary old API/personal responses or unrelated same-origin caches.
  for(const name of names.filter(n=>/^firststep96-v\d+$/.test(n)&&n!==CACHE_NAME)){
   const old=await caches.open(name);
   for(const req of await old.keys()){if(assetType(req.url)==="pack"){const r=await old.match(req);if(r?.ok&&!r.redirected)await pack.put(req,r);}}
   await caches.delete(name);
  }
  await self.clients.claim();
 })());
});
self.addEventListener("fetch",event=>{
 const req=event.request;if(req.method!=="GET"||req.headers.has("Authorization")||req.headers.has("Range"))return;
 const kind=assetType(req.url);if(!kind)return;
 const cacheName=kind==="pack"?PACK_CACHE:CACHE_NAME;
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName);
  if(kind==="navigation"){try{return await fetch(req)}catch{return await cache.match(new URL("index.html",base).href)||Response.error()}}
  if(kind==="pack"){const hit=await cache.match(req);if(hit)return hit;}
  try{
   const res=await fetch(req);
   if(res.ok&&!res.redirected&&res.type!=="opaque")await cache.put(req,res.clone());
   return res;
  }catch{return await cache.match(req)||Response.error();}
 })());
});
