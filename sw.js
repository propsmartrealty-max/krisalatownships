const CACHE = "krisala-v1";
const PRECACHE = [
  "/",
  "/index.html",
  "/css/styles.css",
  "/css/project-page.css",
  "/js/data.js",
  "/js/blueprints.js",
  "/js/app.js",
  "/js/webmcp.js",
  "/assets/krisala-logo.svg",
  "/projects/index.html",
  "/locations/index.html",
  "/compare/index.html",
  "/emi-calculator/index.html",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const accept = req.headers.get("accept") || "";
  if (accept.includes("text/markdown")) return; // always let network negotiate Markdown
  event.respondWith(
    caches.match(req).then((cached) => {
      const fetchPromise = fetch(req)
        .then((res) => {
          if (res && res.ok && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
