/* Werftkoje – Offline-Speicher. App-Dateien werden beim Installieren abgelegt,
   three.js und Schriften beim ersten Laden aus dem Netz zwischengespeichert. */
const VERSION = 'werftkoje-v82';
const APP = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon-32.png', 'schiff-zk10gfk.js', 'schiff-zk10.js', 'schiff-imoca2.js', 'schiff-achim401.js', 'schiff-kranich.js', 'schiff-kormoran.js', 'schiff-topcatk2.js', 'schiff-knuddel.js', 'schiff-panther.js', 'schiff-ruderboot.js', 'schiff-opti.js', 'schiff-riemenzk.js', 'schiff-riemenzkkurz.js', 'schiff-riemenboot.js'];
const CDN = ['https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js', 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(APP.map(u => new Request(u, { cache: 'reload' }))).then(() => Promise.all(CDN.map(u => c.add(new Request(u, { mode: 'no-cors' })).catch(() => {}))))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
