// 인터넷이 잠깐 끊겨도 앱 화면은 열리게 마지막 화면을 보관한다. 항상 새 화면을 먼저 찾는다. 접수 기록은 보관하지 않는다
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open('wait').then(x => x.put(u.pathname, c))); } return r; }, async x => { const r = await caches.match(u.pathname); if (r) return r; throw x; }));
});
