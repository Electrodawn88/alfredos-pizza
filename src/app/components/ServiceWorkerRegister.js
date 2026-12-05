"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const CACHEABLE_PAGES = new Set(["/", "/product", "/contact"]);
const ASSET_EXTENSIONS =
  /\.(?:css|js|mjs|webmanifest|woff2?|ttf|otf|eot|svg|png|jpe?g|gif|webp|avif|ico)$/i;

function normalizePathname(pathname) {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "");
}

function isCacheablePage(pathname) {
  return CACHEABLE_PAGES.has(normalizePathname(pathname));
}

async function getActiveWorker() {
  try {
    const registration = await navigator.serviceWorker.ready;
    return registration.active || navigator.serviceWorker.controller;
  } catch {
    return null;
  }
}

function collectAssetUrls() {
  const urls = new Set();

  for (const entry of performance.getEntriesByType("resource")) {
    if (!entry.name) continue;

    try {
      const url = new URL(entry.name);

      if (url.origin === window.location.origin) {
        const isNextStatic = url.pathname.startsWith("/_next/static/");
        const isIcon = url.pathname.startsWith("/icons/");
        const isProductImage =
          url.pathname === "/_next/image" &&
          url.search.includes("upload-products");

        if (
          url.pathname !== "/service-worker.js" &&
          (isNextStatic ||
            isIcon ||
            isProductImage ||
            ASSET_EXTENSIONS.test(url.pathname))
        ) {
          urls.add(url.toString());
        }
      } else if (
        url.pathname.startsWith(
          "/storage/v1/object/public/upload-products/"
        )
      ) {
        urls.add(url.toString());
      }
    } catch {
      continue;
    }
  }

  return Array.from(urls);
}

export default function ServiceWorkerRegister() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    navigator.serviceWorker
      .register("/service-worker.js", {
        scope: "/",
        updateViaCache: "none",
      })
      .catch((error) => {
        console.error("Error al registrar el Service Worker:", error);
      });
  }, []);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    if (!isCacheablePage(pathname)) return;

    let cancelled = false;
    const timers = [];

    if (navigator.onLine) {
      timers.push(
        window.setTimeout(async () => {
          const worker = await getActiveWorker();
          if (!worker || cancelled) return;

          worker.postMessage({
            type: "CACHE_PUBLIC_PAGE",
            pathname: normalizePathname(pathname),
          });
        }, 300)
      );

      timers.push(
        window.setTimeout(async () => {
          const worker = await getActiveWorker();
          if (!worker || cancelled) return;

          const urls = collectAssetUrls();
          if (urls.length === 0) return;

          worker.postMessage({ type: "CACHE_ASSETS", urls });
        }, 1800)
      );
    }

    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [pathname]);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    if (!isCacheablePage(pathname)) return;
    if (!navigator.onLine) return;

    let cancelled = false;
    const cleanups = [];

    async function warmProductImages() {
      const worker = await getActiveWorker();
      if (!worker || cancelled) return;

      const send = (url) => {
        if (!url || cancelled) return;
        worker.postMessage({ type: "CACHE_ASSETS", urls: [url] });
      };

      for (const image of document.querySelectorAll(
        "img[data-product-image]"
      )) {
        if (image.currentSrc) {
          send(image.currentSrc);
          continue;
        }

        const removeListeners = () => {
          image.removeEventListener("load", handleLoad);
          image.removeEventListener("error", removeListeners);
        };

        const handleLoad = () => {
          removeListeners();
          send(image.currentSrc);
        };

        image.addEventListener("load", handleLoad);
        image.addEventListener("error", removeListeners);
        cleanups.push(removeListeners);
      }
    }

    warmProductImages();

    return () => {
      cancelled = true;
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [pathname]);

  useEffect(() => {
    function handleOfflineClick(event) {
      if (navigator.onLine) return;
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const anchor =
        event.target instanceof Element ? event.target.closest("a") : null;

      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:")
      ) {
        return;
      }

      let target;

      try {
        target = new URL(href, window.location.href);
      } catch {
        return;
      }

      if (target.origin !== window.location.origin) return;
      if (
        target.pathname === window.location.pathname &&
        target.search === window.location.search
      ) {
        return;
      }

      event.preventDefault();
      window.location.assign(target.href);
    }

    function handleOfflinePopState() {
      if (!navigator.onLine) {
        window.location.reload();
      }
    }

    document.addEventListener("click", handleOfflineClick, true);
    window.addEventListener("popstate", handleOfflinePopState);

    return () => {
      document.removeEventListener("click", handleOfflineClick, true);
      window.removeEventListener("popstate", handleOfflinePopState);
    };
  }, []);

  return null;
}
