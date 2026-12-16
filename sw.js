const C='coffee-lab-v10-3';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.add('./index.html')));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>caches.match('./index.html')))});
