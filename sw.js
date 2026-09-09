const CACHE_NAME = 'fisio-app-v5';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/favicon.png',
  './assets/icons/apple-touch-icon.png',
  // Exercises
  './assets/exercises/abduccion_cadera.webp',
  './assets/exercises/aduccion_cadera.webp',
  './assets/exercises/cadera_90_90.webp',
  './assets/exercises/chin_tuck.webp',
  './assets/exercises/chin_tuck_banda.webp',
  './assets/exercises/elevacion_piernas.webp',
  './assets/exercises/equilibrio_unipodal.webp',
  './assets/exercises/extension_codo.webp',
  './assets/exercises/extension_torax.webp',
  './assets/exercises/flexion_codo.webp',
  './assets/exercises/movilidad_hombro.webp',
  './assets/exercises/movilidad_tobillo.webp',
  './assets/exercises/movimiento_adelante.webp',
  './assets/exercises/patadas_multidireccionales.webp',
  './assets/exercises/plancha_frontal.webp',
  './assets/exercises/plancha_lateral.webp',
  './assets/exercises/presion_antebrazo.webp',
  './assets/exercises/presion_cuello.webp',
  './assets/exercises/presion_rodilla.webp',
  './assets/exercises/presion_torax.webp',
  './assets/exercises/puente_gluteos.webp',
  './assets/exercises/respiracion_abdominal.webp',
  './assets/exercises/retraccion.webp',
  './assets/exercises/rotacion_externa.webp',
  './assets/exercises/rotacion_torax.webp',
  './assets/exercises/stretch_aductores.webp',
  './assets/exercises/stretch_cuadriceps.webp',
  './assets/exercises/stretch_gemelos.webp',
  './assets/exercises/stretch_gluteos.webp',
  './assets/exercises/stretch_hombro.webp',
  './assets/exercises/stretch_interescapular.webp',
  './assets/exercises/stretch_isquiotibiales.webp',
  './assets/exercises/stretch_lumbar.webp',
  './assets/exercises/stretch_nuca.webp',
  './assets/exercises/stretch_pectoral.webp',
  './assets/exercises/stretch_piramidal.webp',
  './assets/exercises/stretch_psoas.webp',
  './assets/exercises/stretch_soleo.webp',
  './assets/exercises/stretch_trapecio.webp',
  './assets/exercises/stretch_triceps.webp',
  './assets/exercises/tobillo_multidireccional.webp'
];

// Install event: cache assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Opened cache');
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  // Force the waiting service worker to become the active service worker.
  self.skipWaiting();
});

// Activate event: cleanup old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  // Tell the active service worker to take control of the page immediately.
  self.clients.claim();
});

// Fetch event: serve using Stale-While-Revalidate for assets, Network-First for navigation
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  // For HTML navigation requests, try network first, then cache
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
          }
          return response;
        })
        .catch(() => caches.match('./index.html') || caches.match('./'))
    );
    return;
  }

  // Stale-While-Revalidate for everything else
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      // Always fetch in background to update cache
      const fetchPromise = fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, networkResponse.clone());
          });
        }
        return networkResponse;
      }).catch(() => { /* ignore offline errors */ });

      // Return cached response immediately if available, otherwise wait for network
      return cachedResponse || fetchPromise;
    })
  );
});
