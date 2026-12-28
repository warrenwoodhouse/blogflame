/* BlogFlame offline support. Cache first for blog files,
   network first for pages, so new posts still arrive promptly. */
var CACHE = "blogflame-v8";
var CORE = ["./", "./index.html", "./about.html", "./archive/", "./guestbook/", "./likes/", "./store/", "./updates/", "./members/", "./members/warrenwoodhouse/", "./themes/", "./themes/ember/", "./themes/cirralis/", "./themes/parchment/", "./themes/ocean/", "./themes/forest/", "./themes/mono/", "./plugins/", "./assets/config.js", "./assets/data.js", "./assets/members.js", "./assets/plugins.js", "./assets/blogflame.js", "./assets/theme-import.js", "./assets/themes.css", "./assets/style.css", "./assets/logo.png", "./assets/favicon.ico"];
self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) { return cache.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  var url = new URL(event.request.url);
  if (url.origin !== location.origin) return;
  if (event.request.mode === "navigate") {
    event.respondWith(fetch(event.request).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (cache) { cache.put(event.request, copy); });
      return res;
    }).catch(function () { return caches.match(event.request).then(function (hit) { return hit || caches.match("./index.html"); }); }));
    return;
  }
  event.respondWith(caches.match(event.request).then(function (hit) {
    return hit || fetch(event.request).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (cache) { cache.put(event.request, copy); });
      return res;
    });
  }));
});
