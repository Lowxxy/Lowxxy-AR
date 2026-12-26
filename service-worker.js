const CACHE_NAME = 'lowxxy-ar-v335-playground-v165';
const APP_SHELL = [
  './',
  './index.html?v=313',
  './manifest.webmanifest?v=313',
  './playground.html',
  './playground.html?v=100',
  './collection.html',
  './preview.html',
  './selfie.html',
  './assets/targets.mind',
  './assets/chainmail.glb',
  './assets/grounded-gains.glb',
  './assets/hang-v77.glb',
  './assets/pop-art.glb',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/lowxxy-character-192.png?v=278',
  './icons/lowxxy-character-512.png?v=278',
  './icons/lowxxy-logo-white.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith('lowxxy-ar-') && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const pageNames = ['index.html','playground.html','collection.html','preview.html','selfie.html'];
  const pageUrl = pageNames.map(p => new URL(p,self.registration.scope).href).find(p => p === url.href.split('?')[0]);
  const isPlayground = pageUrl && pageUrl.endsWith('/playground.html');
  const key = pageUrl && !pageUrl.endsWith('/index.html') ? pageUrl : event.request;
  event.respondWith((async () => {
    try {
      const response = await fetch(event.request, pageUrl ? {cache:'no-store'} : {});
      if (response && response.ok) {
        try { const cache = await caches.open(CACHE_NAME); await cache.put(key, response.clone()); if (pageUrl && url.search) await cache.put(event.request,response.clone()); } catch (err) {}
      }
      return response;
    } catch (err) {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(event.request) || await cache.match(key);
      if (cached) return cached;
      if (event.request.mode === 'navigate' && !isPlayground) {
        const home = await cache.match('./index.html?v=313');
        if (home) return home;
      }
      return new Response(isPlayground ? 'Playground is not cached yet. Connect to the internet and try once.' : 'Offline. Reconnect and try again.', {status:503, headers:{'Content-Type':'text/plain; charset=utf-8'}});
    }
  })());
});
