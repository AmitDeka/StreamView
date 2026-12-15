const CACHE_VERSION = "v1";
const STATIC_CACHE = `streamview-static-${CACHE_VERSION}`;
const SHELL_CACHE = `streamview-shell-${CACHE_VERSION}`;

const PRECACHE_URLS = [
  "/multi-view",
  "/",
  "/how-it-works",
  "/manifest.webmanifest",
  "/icon-192.png",
  "/icon-512.png",
  "/icon.svg",
  "/favicon.ico",
];

function isStaticAsset(pathname) {
  return (
    pathname.startsWith("/_next/static/") ||
    pathname === "/manifest.webmanifest" ||
    pathname === "/icon-32.png" ||
    pathname === "/icon-192.png" ||
    pathname === "/icon-512.png" ||
    pathname === "/icon.svg" ||
    pathname === "/favicon.ico"
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) =>
        Promise.allSettled(
          PRECACHE_URLS.map((url) =>
            fetch(url, { cache: "reload" }).then((response) => {
              if (response && response.ok && response.type === "basic") {
                const targetCache = isStaticAsset(url) ? STATIC_CACHE : SHELL_CACHE;
                return caches.open(targetCache).then((c) => c.put(url, response));
              }
              return null;
            })
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  const validCaches = new Set([STATIC_CACHE, SHELL_CACHE]);
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.map((key) => {
            if (key.startsWith("streamview-") && !validCaches.has(key)) {
              return caches.delete(key);
            }
            return null;
          })
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (
    url.pathname.startsWith("/api/") ||
    url.pathname === "/sw.js" ||
    url.pathname === "/opengraph-image"
  ) {
    return;
  }

  if (isStaticAsset(url.pathname)) {
    event.respondWith(
      caches.open(STATIC_CACHE).then((cache) =>
        cache.match(request).then((cached) => {
          if (cached) return cached;
          return fetch(request).then((networkResponse) => {
            if (networkResponse && networkResponse.ok && networkResponse.type === "basic") {
              cache.put(request, networkResponse.clone());
            }
            return networkResponse;
          });
        })
      )
    );
    return;
  }

  if (request.mode === "navigate") {
    const shellKey = url.pathname || "/";
    event.respondWith(
      caches.open(SHELL_CACHE).then((cache) =>
        cache.match(shellKey).then((cached) => {
          const networkFetch = fetch(request)
            .then((networkResponse) => {
              const contentType = networkResponse.headers.get("content-type") || "";
              if (
                networkResponse &&
                networkResponse.ok &&
                networkResponse.type === "basic" &&
                contentType.includes("text/html")
              ) {
                cache.put(shellKey, networkResponse.clone());
              }
              return networkResponse;
            })
            .catch(() => cached);

          return cached || networkFetch;
        })
      )
    );
  }
});
