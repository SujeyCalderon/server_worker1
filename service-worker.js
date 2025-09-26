const CACHE_VERSION = 6;
const CACHE_NAME = `mis-estados-cache-v${CACHE_VERSION}`;
const urlsToCache = [
    './',
    './index.html',
    './offline.html',
    './styles.css',
    './app/main.js',
    './manifest.json',
    './images/feliz.png',
    './images/enojado.png',
    './images/Triste.png',
    './images/Miedo.png',
    './images/estresado.png',
    './images/ansioso.png',
    './images/borrar.png'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(urlsToCache))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys => {
            return Promise.all(
                keys.filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            );
        }).then(() => self.clients.claim())
    );
});

//intercepta todas las solicitudes de la app
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(resp => resp || fetch(event.request))
            .catch(() => caches.match('./offline.html'))
    );
});

//maneja sincronización en segundo plano
self.addEventListener('sync', event => {
    if (event.tag === 'sync-registros') {
        event.waitUntil(
            console.log('Sincronizando registros en segundo plano...') 
        );
    }
});
