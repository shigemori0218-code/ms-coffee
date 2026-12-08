const CACHE = 'ms-coffee-v1';

const FILES = [

  './',

  './index.html',

  './manifest.json',

  './icon.png'

];

self.addEventListener('install', event => {

  event.waitUntil(

    caches.open(CACHE).then(cache => cache.addAll(FILES))

  );

  self.skipWaiting();

});

self.addEventListener('activate', event => {

  event.waitUntil(self.clients.claim());

});

self.addEventListener('fetch', event => {

  if (event.request.method !== 'GET') return;

  event.respondWith(

    caches.match(event.request).then(response => {

      return response || fetch(event.request);

    })

  );

});
