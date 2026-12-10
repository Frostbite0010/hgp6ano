// Offline cache. Change VERSION whenever index.html changes so tablets pick up the update.
const VERSION = 'hgp6-v21';
const AUDIO_CACHE = 'hgp6-audio-v1';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './fonts/baloo2-latin.woff2',
  './fonts/baloo2-latin-ext.woff2',
  './fonts/lexend-latin.woff2',
  './fonts/lexend-latin-ext.woff2',
  './icons/lusa.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './img/u1_brasil.jpg',
  './img/u1_djoaov.jpg',
  './img/u1_pombal.jpg',
  './img/u1_sociedade.jpg',
  './img/u1_reformas.jpg',
  './img/u2_invasoes.jpg',
  './img/u2_rev1820.jpg',
  './img/u3_fontismo.jpg',
  './img/u4_republica.jpg',
  './img/u5_ditadura.jpg',
  './img/u6_abril25.jpg',
  './img/u7_populacao.jpg',
  './img/u8_setores.jpg'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== AUDIO_CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.pathname.includes('/audio/')) {
    e.respondWith(
      caches.open(AUDIO_CACHE).then(cache =>
        cache.match(e.request).then(hit => hit || fetch(e.request).then(res => {
          if (res && res.ok) cache.put(e.request, res.clone());
          return res;
        }))
      )
    );
    return;
  }
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request)
        .then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put('./index.html', c)); return r; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
