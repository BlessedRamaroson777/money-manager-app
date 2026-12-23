const CACHE_NAME = 'porte-monnaie-v2';
const urlsToCache = [
    '/',
    '/index.html',
    '/manifest.json'
];

// Installation
self.addEventListener('install', event => {
    // Ne pas attendre que l'app soit fermée : la nouvelle version prend la main tout de suite
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Cache ouvert');
                return cache.addAll(urlsToCache);
            })
    );
});

// Fetch - Network first, then cache
self.addEventListener('fetch', event => {
    // Skip API calls - always go to network
    if (event.request.url.includes('/api/')) {
        return;
    }
    
    event.respondWith(
        fetch(event.request, { cache: 'no-cache' })
            .then(response => {
                // Clone and cache the response
                if (response.status === 200) {
                    const responseClone = response.clone();
                    caches.open(CACHE_NAME).then(cache => {
                        cache.put(event.request, responseClone);
                    });
                }
                return response;
            })
            .catch(() => {
                // Network failed, try cache
                return caches.match(event.request);
            })
    );
});

// Activation - Clean old caches
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.filter(name => name !== CACHE_NAME)
                    .map(name => caches.delete(name))
            );
        }).then(() => self.clients.claim())
    );
});
