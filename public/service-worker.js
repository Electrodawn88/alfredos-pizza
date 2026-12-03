const STATIC_CACHE = "alfredos-static-v1";
const IMAGE_CACHE = "alfredos-images-v1";

const PRECACHE_URLS = [
  "/manifest.webmanifest",
  "/offline.html",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
];

const PUBLIC_PAGES = new Set(["/", "/contact", "/login", "/register", "/product"]);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames
          .filter((name) => name !== STATIC_CACHE && name !== IMAGE_CACHE)
          .map((name) => caches.delete(name))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "CLEAR_CACHES") {
    event.waitUntil(
      caches.keys().then((cacheNames) =>
        Promise.all(cacheNames.map((name) => caches.delete(name)))
      )
    );
  }
});

function isSupabaseProductImage(url) {
  return url.pathname.startsWith("/storage/v1/object/public/upload-products/");
}

function isNextPublicImage(url) {
  return (
    url.origin === self.location.origin &&
    url.pathname === "/_next/image" &&
    url.search.includes("upload-products")
  );
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);

  if (cached) return cached;

  const response = await fetch(request);
  if (response && response.ok) {
    cache.put(request, response.clone());
  }
  return response;
}

async function networkOnly(request) {
  return fetch(request);
}

async function navigationNetworkFirst(request) {
  try {
    return await fetch(request);
  } catch {
    const url = new URL(request.url);
    if (PUBLIC_PAGES.has(url.pathname)) {
      const offline = await caches.match("/offline.html");
      if (offline) return offline;
    }
    throw new Error("Offline");
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.method !== "GET" || !request.url.startsWith("http")) return;

  const url = new URL(request.url);

  // Assets estáticos inmutables de Next.js
  if (
    url.origin === self.location.origin &&
    url.pathname.startsWith("/_next/static/")
  ) {
    event.respondWith(cacheFirst(request, STATIC_CACHE));
    return;
  }

  // Imágenes públicas del bucket de productos
  if (isSupabaseProductImage(url) || isNextPublicImage(url)) {
    event.respondWith(cacheFirst(request, IMAGE_CACHE));
    return;
  }

  // Navegación: network-first sin guardar HTML ni respuestas RSC
  if (request.mode === "navigate") {
    event.respondWith(navigationNetworkFirst(request));
    return;
  }

  // Todo lo demás: solo red (nunca cachear datos autenticados)
  event.respondWith(networkOnly(request));
});
