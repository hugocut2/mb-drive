// Garde l'application sur l'appareil pour l'ouvrir sans Internet. Ne voit jamais vos données.
const V = 'mbdp-b58b11a17a5e', F = ["./","app.bin","app.css","fonts/hanken.woff2","fonts/marcellus.woff2","icone-192.png","icone-512.png","icone.svg","lanceur.js","manifest.webmanifest","pdf.js"];
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(f => new Request(f, { cache: 'reload' }))))));
addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('mbdp-') && k !== V) await caches.delete(k); await clients.claim(); })()));
addEventListener('message', e => { if (e.data === 'activer') skipWaiting(); });
addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; e.respondWith(caches.open(V).then(async c => (await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })) || fetch(e.request))); });
