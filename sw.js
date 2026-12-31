/* Service worker SUKO mBANGUN DESO.
 * - Halaman utama: ambil dari jaringan lebih dulu (supaya pembaruan langsung tampil), cadangan dari simpanan saat tidak ada internet.
 * - Aset statis (ikon, manifest): dari simpanan sambil diperbarui di latar belakang.
 * - Permintaan data (POST ke Apps Script), foto Drive, font, dan pustaka CDN TIDAK disentuh sama sekali. */
const VERSI = 'sbd-v1';
const SHELL = ['/', '/index.html', '/manifest.webmanifest', '/icons/icon-192.png', '/icons/icon-512.png',
               '/icons/maskable-192.png', '/icons/maskable-512.png', '/icons/favicon-32.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSI).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== VERSI).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== self.location.origin) return;

  if (r.mode === 'navigate') {
    e.respondWith(
      fetch(r)
        .then((res) => {
          if (res && res.ok) { const cp = res.clone(); caches.open(VERSI).then((c) => c.put('/index.html', cp)); }
          return res;
        })
        .catch(() => caches.match('/index.html').then((x) => x || caches.match('/')))
    );
    return;
  }

  e.respondWith(
    caches.match(r).then((hit) => {
      const net = fetch(r)
        .then((res) => {
          if (res && res.ok) { const cp = res.clone(); caches.open(VERSI).then((c) => c.put(r, cp)); }
          return res;
        })
        .catch(() => hit);
      return hit || net;
    })
  );
});
