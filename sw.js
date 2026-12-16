const CACHE_NAME = "fisio-rutina-v4-4";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/favicon.png",
  "./assets/icons/apple-touch-icon.png",
  // Exercises (editorial pilot + complete set)
  "./assets/exercises/abduccion_cadera.webp",
  "./assets/exercises/aduccion_cadera.webp",
  "./assets/exercises/automasaje_gluteo.webp",
  "./assets/exercises/automasaje_muslo.webp",
  "./assets/exercises/automasaje_pantorrilla.webp",
  "./assets/exercises/cadera_90_90.webp",
  "./assets/exercises/chin_tuck.webp",
  "./assets/exercises/chin_tuck_banda.webp",
  "./assets/exercises/elevacion_piernas.webp",
  "./assets/exercises/equilibrio_unipodal.webp",
  "./assets/exercises/extension_codo.webp",
  "./assets/exercises/extension_torax.webp",
  "./assets/exercises/flexion_codo.webp",
  "./assets/exercises/movilidad_hombro.webp",
  "./assets/exercises/movilidad_tobillo.webp",
  "./assets/exercises/movimiento_adelante.webp",
  "./assets/exercises/patadas_multidireccionales.webp",
  "./assets/exercises/plancha_frontal.webp",
  "./assets/exercises/plancha_lateral.webp",
  "./assets/exercises/presion_antebrazo.webp",
  "./assets/exercises/presion_cuello.webp",
  "./assets/exercises/presion_rodilla.webp",
  "./assets/exercises/presion_torax.webp",
  "./assets/exercises/puente_gluteos.webp",
  "./assets/exercises/respiracion_abdominal.webp",
  "./assets/exercises/retraccion.webp",
  "./assets/exercises/rotacion_externa.webp",
  "./assets/exercises/rotacion_torax_1.webp",
  "./assets/exercises/rotacion_torax_2.webp",
  "./assets/exercises/stretch_aductores.webp",
  "./assets/exercises/stretch_cuadriceps.webp",
  "./assets/exercises/stretch_gemelos.webp",
  "./assets/exercises/stretch_gluteos.webp",
  "./assets/exercises/stretch_hombro.webp",
  "./assets/exercises/stretch_interescapular.webp",
  "./assets/exercises/stretch_isquiotibiales.webp",
  "./assets/exercises/stretch_lumbar.webp",
  "./assets/exercises/stretch_nuca.webp",
  "./assets/exercises/stretch_pectoral.webp",
  "./assets/exercises/stretch_piramidal.webp",
  "./assets/exercises/stretch_psoas.webp",
  "./assets/exercises/stretch_soleo.webp",
  "./assets/exercises/stretch_trapecio.webp",
  "./assets/exercises/stretch_triceps.webp",
  "./assets/exercises/tobillo_multidireccional.webp",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(names.filter((n) => n !== CACHE_NAME).map((n) => caches.delete(n)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => caches.match("./index.html").then((r) => r || caches.match("./")))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchPromise = fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return networkResponse;
        })
        .catch(() => cached);

      return cached || fetchPromise;
    })
  );
});
