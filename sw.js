const CACHE_NAME = 'shopee-manager-v1';
const urlsToCache = [
  './index.html',
  './manifest.json'
];

// 安裝並快取檔案
self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        return cache.addAll(urlsToCache);
      })
  );
});

// 攔截請求，實現離線使用
self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request)
      .then(function(response) {
        return response || fetch(event.request);
      })
  );
});