// Offline support for Ugama. Bump the version when you change any file.
const C = 'alisa-ugama-v11';
const SHELL = ['./', 'index.html', 'config.js', 'manifest.webmanifest',
  'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  const same = u.origin === location.origin;
  const lib = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname) ||
    (u.hostname === 'www.gstatic.com' && u.pathname.startsWith('/firebasejs/'));
  if (!same && !lib) return; // sync traffic to Firebase goes straight to the network
  const put = res => { if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return res; };
  if (same) {
    // Network first so updates arrive; fall back to the saved copy offline.
    e.respondWith(fetch(e.request).then(put).catch(() =>
      caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('index.html'))));
  } else {
    // Fonts and the Firebase library: saved copy first.
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(put)));
  }
});
