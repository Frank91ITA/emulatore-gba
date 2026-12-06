// Service worker: mette in cache tutta l'app per giocare senza internet
const CACHE = "gba-7636197755";
const FILES = [
 "./",
 "data/compression/extract7z.js",
 "data/compression/extractzip.js",
 "data/cores/mgba-legacy-wasm/build.json",
 "data/cores/mgba-legacy-wasm/core.json",
 "data/cores/mgba-legacy-wasm/license.txt",
 "data/cores/mgba-legacy-wasm/mgba_libretro.js",
 "data/cores/mgba-legacy-wasm/mgba_libretro.wasm",
 "data/cores/mgba-wasm/build.json",
 "data/cores/mgba-wasm/core.json",
 "data/cores/mgba-wasm/license.txt",
 "data/cores/mgba-wasm/mgba_libretro.js",
 "data/cores/mgba-wasm/mgba_libretro.wasm",
 "data/cores/reports/mgba.json",
 "data/emulator.css",
 "data/loader.js",
 "data/localization/en-US.json",
 "data/localization/it-IT.json",
 "data/src/GameManager.js",
 "data/src/compression.js",
 "data/src/emulator.js",
 "data/src/gamepad.js",
 "data/src/nipplejs.js",
 "data/src/shaders.js",
 "data/src/socket.io.min.js",
 "data/src/storage.js",
 "icon-192.png",
 "icon-512.png",
 "index.html",
 "manifest.webmanifest"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request)));
});
