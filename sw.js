// Offline support for Ugama. Bump the version when you change any file.
const C = 'alisa-ugama-v23';
const A = 'alisa-ugama-audio';
const SHELL = ['./', 'index.html', 'config.js', 'manifest.webmanifest',
  'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('alisa-ugama-v') && k !== C).map(k => caches.delete(k))))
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
  if (same && /\/audio\/c\d+-[0-9a-f]+\.json$/.test(u.pathname)) {
    // Recorded voice clips never change (the name includes a checksum): saved copy first.
    e.respondWith(caches.open(A).then(c => c.match(e.request).then(r => r || fetch(e.request).then(res => { if (res.ok) c.put(e.request, res.clone()); return res; }))));
    return;
  }
  if (same) {
    // Network first so updates arrive; fall back to the saved copy offline.
    e.respondWith(fetch(e.request).then(put).catch(() =>
      caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('index.html'))));
  } else {
    // Fonts and the Firebase library: saved copy first.
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(put)));
  }
});
