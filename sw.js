/* Service worker for the Grand Hôtel Bois de Boulogne digital menu.
 * Precaches all core pages and assets so guests can browse the menu offline,
 * and runtime-caches CDN resources (GSAP, Font Awesome, Google Fonts, icons).
 */
"use strict";

var CACHE = "hotel-menu-v1";

// Relative paths resolve against this file's location (the site root),
// so the same worker works from any subdirectory deployment.
var CORE = [
  "./",
  "./index.html",
  "./food.html",
  "./beverages.html",
  "./dessert.html",
  "./feedback.html",
  "./about.html",
  "./thankyou.html",
  "./qr.html",
  "./style.css",
  "./script.js",
  "./menu-data.js",
  "./i18n.js",
  "./manifest.json",
  "./logo_transparent.png",
  "./logo_transparent.svg"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches
      .open(CACHE)
      .then(function (cache) {
        return cache.addAll(CORE);
      })
      .then(function () {
        return self.skipWaiting();
      })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches
      .keys()
      .then(function (keys) {
        return Promise.all(
          keys
            .filter(function (key) {
              return key !== CACHE;
            })
            .map(function (key) {
              return caches.delete(key);
            })
        );
      })
      .then(function () {
        return self.clients.claim();
      })
  );
});

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;

  var url = new URL(request.url);

  if (url.origin === self.location.origin) {
    // Same-origin: cache-first, fall back to network, then to the home page.
    event.respondWith(
      caches.match(request).then(function (cached) {
        if (cached) return cached;
        return fetch(request)
          .then(function (response) {
            var copy = response.clone();
            caches.open(CACHE).then(function (cache) {
              cache.put(request, copy);
            });
            return response;
          })
          .catch(function () {
            return caches.match("./index.html");
          });
      })
    );
  } else {
    // CDN assets: stale-while-revalidate.
    event.respondWith(
      caches.match(request).then(function (cached) {
        var network = fetch(request)
          .then(function (response) {
            var copy = response.clone();
            caches.open(CACHE).then(function (cache) {
              cache.put(request, copy);
            });
            return response;
          })
          .catch(function () {
            return cached;
          });
        return cached || network;
      })
    );
  }
});
