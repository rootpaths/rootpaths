/* ==========================================================================
   Upside.Zone — service worker
   --------------------------------------------------------------------------
   Cache busting strategy
   • HTML / CSS / JS  → network-first, bypassing the HTTP cache (GitHub Pages
     sends max-age=600), so a fresh deploy is visible on the next load.
     The cached copy is only used when offline.
   • Images / fonts   → stale-while-revalidate: instant from cache, refreshed
     in the background.
   • VERSION          → bump on deploy (keep in sync with ?v= in index.html).
     The new worker activates immediately and deletes all older caches.
   ========================================================================== */

const VERSION = "2026-11-28.team-svg";
const CORE_CACHE = `uz-core-${VERSION}`;
const ASSET_CACHE = `uz-assets-${VERSION}`;

// Relative to the worker's location, so it works on a custom domain or a /repo/ sub-path.
const CORE = [
  "./",
  "./index.html",
  `./styles.css?v=${VERSION}`,
  `./app.js?v=${VERSION}`,
  "./manifest.webmanifest",
  "./images/logo-dark.png",
  "./images/favicon.ico",
  "./images/icons/favicon.svg",
  "./images/icons/icon-192.png",
  "./images/icons/icon-512.png",
  "./images/icons/icon-maskable-512.png",
  "./images/icons/apple-touch-icon.png",
  "./images/hero.svg",
  "./images/crown.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CORE_CACHE)
      // cache: "reload" makes sure we precache what's on the server, not a stale HTTP-cached copy
      .then((cache) => cache.addAll(CORE.map((url) => new Request(url, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith("uz-") && key !== CORE_CACHE && key !== ASSET_CACHE)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

function isCore(request, url) {
  return request.mode === "navigate" ||
    request.destination === "document" ||
    request.destination === "script" ||
    request.destination === "style" ||
    /\.(?:html|css|js|webmanifest)$/.test(url.pathname);
}

async function networkFirst(request) {
  const cache = await caches.open(CORE_CACHE);
  try {
    const response = await fetch(request, { cache: "no-store" });
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch (err) {
    const cached = await cache.match(request, { ignoreSearch: request.mode === "navigate" });
    if (cached) return cached;
    // Hash routing means every page is index.html — serve it for any offline navigation.
    if (request.mode === "navigate") {
      const shell = await cache.match("./index.html");
      if (shell) return shell;
    }
    throw err;
  }
}

async function staleWhileRevalidate(event) {
  const cache = await caches.open(ASSET_CACHE);
  const cached = await cache.match(event.request);
  const refresh = fetch(event.request)
    .then((response) => {
      // opaque responses (cross-origin without CORS) have status 0 but are still usable for fonts/images
      if (response.ok || response.type === "opaque") cache.put(event.request, response.clone());
      return response;
    })
    .catch(() => cached);
  if (cached) {
    event.waitUntil(refresh);
    return cached;
  }
  return refresh;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";

  if (sameOrigin && isCore(request, url)) {
    event.respondWith(networkFirst(request));
  } else if (sameOrigin || isFont) {
    event.respondWith(staleWhileRevalidate(event));
  }
  // anything else (mailto, other origins): let the browser handle it
});
