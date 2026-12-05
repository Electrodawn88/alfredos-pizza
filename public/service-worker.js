const STATIC_CACHE = "alfredos-static-v3";
const ASSETS_CACHE = "alfredos-assets-v3";
const IMAGE_CACHE = "alfredos-images-v3";
const PAGES_CACHE = "alfredos-pages-v3";

const CURRENT_CACHES = [
  STATIC_CACHE,
  ASSETS_CACHE,
  IMAGE_CACHE,
  PAGES_CACHE,
];

const PRECACHE_URLS = [
  "/manifest.webmanifest",
  "/offline.html",
  "/offline-auth.html",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
];

const PRECACHED_PATHS = new Set(PRECACHE_URLS);

const CACHEABLE_PAGES = new Set(["/", "/product", "/contact"]);
const AUTH_PAGES = new Set(["/login", "/register"]);
const MAX_IMAGE_ENTRIES = 200;
const ASSET_EXTENSIONS =
  /\.(?:css|js|mjs|webmanifest|woff2?|ttf|otf|eot|svg|png|jpe?g|gif|webp|avif|ico)$/i;
const IMAGE_EXTENSIONS = /\.(?:svg|png|jpe?g|gif|webp|avif|ico)$/i;

function normalizePathname(pathname) {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "");
}

function pageCacheKey(pathname) {
  return new URL(normalizePathname(pathname), self.location.origin).toString();
}

function isCacheablePage(pathname) {
  return CACHEABLE_PAGES.has(normalizePathname(pathname));
}

function isPrecachedUrl(url) {
  return (
    url.origin === self.location.origin &&
    PRECACHED_PATHS.has(normalizePathname(url.pathname))
  );
}

function decodeSearch(search) {
  try {
    return decodeURIComponent(search);
  } catch {
    return search;
  }
}

function isSupabaseProductImage(url) {
  return url.pathname.startsWith(
    "/storage/v1/object/public/upload-products/"
  );
}

function isNextProductImage(url) {
  if (
    url.origin !== self.location.origin ||
    url.pathname !== "/_next/image"
  ) {
    return false;
  }

  return (
    url.search.includes("upload-products") ||
    decodeSearch(url.search).includes("upload-products")
  );
}

function isAllowedAssetUrl(url) {
  if (url.protocol !== "https:" && url.protocol !== "http:") return false;
  if (isSupabaseProductImage(url) || isNextProductImage(url)) return true;
  if (url.origin !== self.location.origin) return false;
  if (url.pathname === "/service-worker.js") return false;
  if (url.pathname.startsWith("/_next/static/")) return true;
  if (url.pathname.startsWith("/icons/")) return true;
  return ASSET_EXTENSIONS.test(url.pathname);
}

function assetCacheName(url) {
  if (
    url.origin === self.location.origin &&
    (url.pathname.startsWith("/_next/static/") ||
      url.pathname === "/manifest.webmanifest")
  ) {
    return STATIC_CACHE;
  }

  if (
    isSupabaseProductImage(url) ||
    isNextProductImage(url) ||
    IMAGE_EXTENSIONS.test(url.pathname)
  ) {
    return IMAGE_CACHE;
  }

  return ASSETS_CACHE;
}

function isCacheableAssetResponse(response) {
  if (!response) return false;
  if (response.headers.get("vary") === "*") return false;
  if (response.type === "opaque") return true;
  if (!response.ok || response.status === 206) return false;
  return response.type === "basic" || response.type === "cors";
}

function isCacheableHtmlResponse(response, expectedUrl) {
  if (!response || !response.ok || response.type !== "basic") return false;
  if (response.redirected) return false;
  if (response.headers.get("vary") === "*") return false;

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("text/html")) return false;

  try {
    const finalUrl = new URL(response.url);
    const expected = new URL(expectedUrl);

    return (
      finalUrl.origin === expected.origin &&
      normalizePathname(finalUrl.pathname) ===
        normalizePathname(expected.pathname)
    );
  } catch {
    return false;
  }
}

async function trimCache(cacheName, maxEntries) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();

  if (keys.length <= maxEntries) return;

  await Promise.all(
    keys.slice(0, keys.length - maxEntries).map((key) => cache.delete(key))
  );
}

async function readCachedPage(pathname) {
  const cache = await caches.open(PAGES_CACHE);
  return cache.match(pageCacheKey(pathname), { ignoreVary: true });
}

async function getOfflineFallback(pathname) {
  if (AUTH_PAGES.has(normalizePathname(pathname))) {
    const authFallback = await caches.match("/offline-auth.html");
    if (authFallback) return authFallback;
  }

  return caches.match("/offline.html");
}

async function cachePublicPage(pathname) {
  const normalized = normalizePathname(pathname);
  if (!CACHEABLE_PAGES.has(normalized)) return;

  const key = pageCacheKey(normalized);
  const cache = await caches.open(PAGES_CACHE);

  if (await cache.match(key, { ignoreVary: true })) return;

  try {
    const response = await fetch(key, {
      credentials: "omit",
      cache: "no-store",
      headers: { Accept: "text/html" },
    });

    if (!isCacheableHtmlResponse(response, key)) return;

    await cache.put(key, response);
  } catch {
    return;
  }
}

async function fetchAndCache(request, cache, cacheName) {
  const response = await fetch(request);

  if (isCacheableAssetResponse(response)) {
    await cache.put(request, response.clone());

    if (cacheName === IMAGE_CACHE) {
      await trimCache(cacheName, MAX_IMAGE_ENTRIES);
    }
  }

  return response;
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request, { ignoreVary: true });

  if (cached) return cached;

  try {
    return await fetchAndCache(request, cache, cacheName);
  } catch (error) {
    const fallback = await cache.match(request, { ignoreVary: true });
    if (fallback) return fallback;
    throw error;
  }
}

async function staleWhileRevalidate(request, cacheName, event) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request, { ignoreVary: true });
  const network = fetchAndCache(request, cache, cacheName).catch(() => null);

  if (event) event.waitUntil(network);
  if (cached) return cached;

  const response = await network;
  if (response) return response;

  throw new Error("Offline");
}

async function networkOnly(request) {
  try {
    return await fetch(request);
  } catch {
    const cached = await caches.match(request);
    if (cached) return cached;
    return new Response(null, { status: 503, statusText: "Offline" });
  }
}

async function handleNavigation(request) {
  const url = new URL(request.url);
  const cacheable = isCacheablePage(url.pathname);

  try {
    const response = await fetch(request);

    if (!cacheable || response.ok) return response;

    const cached = await readCachedPage(url.pathname);
    if (cached) return cached;

    const fallback = await getOfflineFallback(url.pathname);
    return fallback || response;
  } catch (error) {
    if (cacheable) {
      const cached = await readCachedPage(url.pathname);
      if (cached) return cached;
    }

    const fallback = await getOfflineFallback(url.pathname);
    if (fallback) return fallback;

    throw error;
  }
}

async function runLimited(items, limit, task) {
  let index = 0;

  const workers = Array.from(
    { length: Math.min(limit, items.length) },
    async () => {
      while (index < items.length) {
        const item = items[index];
        index += 1;
        await task(item);
      }
    }
  );

  await Promise.all(workers);
}

async function cacheAssets(urls) {
  const uniqueUrls = Array.from(new Set(urls)).slice(0, 120);

  await runLimited(uniqueUrls, 6, async (rawUrl) => {
    let url;

    try {
      url = new URL(rawUrl);
    } catch {
      return;
    }

    if (!isAllowedAssetUrl(url)) return;

    const cacheName = assetCacheName(url);
    const cache = await caches.open(cacheName);

    if (await cache.match(url.toString(), { ignoreVary: true })) return;

    try {
      const response = await fetch(url.toString(), {
        credentials:
          url.origin === self.location.origin ? "same-origin" : "omit",
        cache: "no-cache",
      });

      if (!isCacheableAssetResponse(response)) return;

      await cache.put(url.toString(), response.clone());

      if (cacheName === IMAGE_CACHE) {
        await trimCache(cacheName, MAX_IMAGE_ENTRIES);
      }
    } catch {
      return;
    }
  });
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) =>
      Promise.all(
        PRECACHE_URLS.map(async (url) => {
          try {
            await cache.add(url);
          } catch {
            return;
          }
        })
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames
          .filter((name) => !CURRENT_CACHES.includes(name))
          .map((name) => caches.delete(name))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("message", (event) => {
  const data = event.data || {};

  if (data.type === "CACHE_PUBLIC_PAGE" && typeof data.pathname === "string") {
    event.waitUntil(cachePublicPage(data.pathname));
    return;
  }

  if (data.type === "CACHE_ASSETS" && Array.isArray(data.urls)) {
    event.waitUntil(cacheAssets(data.urls));
    return;
  }

  if (data.type === "CLEAR_PRIVATE_CACHES") {
    event.waitUntil(caches.delete(PAGES_CACHE));
    return;
  }

  if (data.type === "CLEAR_CACHES") {
    event.waitUntil(
      caches
        .keys()
        .then((cacheNames) =>
          Promise.all(cacheNames.map((name) => caches.delete(name)))
        )
    );
  }
});

self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.method !== "GET" || !request.url.startsWith("http")) return;

  const url = new URL(request.url);

  if (isPrecachedUrl(url)) {
    event.respondWith(cacheFirst(request, STATIC_CACHE));
    return;
  }

  if (
    url.origin === self.location.origin &&
    url.pathname.startsWith("/_next/static/")
  ) {
    event.respondWith(cacheFirst(request, STATIC_CACHE));
    return;
  }

  if (isSupabaseProductImage(url) || isNextProductImage(url)) {
    event.respondWith(cacheFirst(request, IMAGE_CACHE));
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(handleNavigation(request));
    return;
  }

  if (isAllowedAssetUrl(url)) {
    const cacheName = assetCacheName(url);
    event.respondWith(
      cacheName === STATIC_CACHE
        ? cacheFirst(request, cacheName)
        : staleWhileRevalidate(request, cacheName, event)
    );
    return;
  }

  event.respondWith(networkOnly(request));
});
