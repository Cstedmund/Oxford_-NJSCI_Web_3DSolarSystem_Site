const cacheName = "oupchina-Oxford_ NJSCI_Web_3DSolarSystem-0.1.7.0";
const contentToCache = [
    "Build/8e8cffc41f843786a03d4fc71e6e5870.loader.js",
    "Build/adeb2de7992b0886f3c4ec5f047f686d.framework.js",
    "Build/b22b59100ac7527afd0d0397c57d6795.data",
    "Build/27bcc32a7a0da3733e07479a4bb7a4c7.wasm",
    "TemplateData/style.css"

];

self.addEventListener('install', function (e) {
    console.log('[Service Worker] Install');
    
    e.waitUntil((async function () {
      const cache = await caches.open(cacheName);
      console.log('[Service Worker] Caching all: app shell and content');
      await cache.addAll(contentToCache);
    })());
});

self.addEventListener('fetch', function (e) {
    e.respondWith((async function () {
      let response = await caches.match(e.request);
      console.log(`[Service Worker] Fetching resource: ${e.request.url}`);
      if (response) { return response; }

      response = await fetch(e.request);
      const cache = await caches.open(cacheName);
      console.log(`[Service Worker] Caching new resource: ${e.request.url}`);
      cache.put(e.request, response.clone());
      return response;
    })());
});
