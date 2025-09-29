// sw.js - PWA3 basado en Listings 3.2 y 3.3
// Implementación de Service Worker caching

var cacheName = 'helloWorld';

self.addEventListener('install', event => {
  console.log('Service Worker: Instalando...');
  event.waitUntil(
    caches.open(cacheName)
      .then(cache => {
        console.log('Service Worker: Cache abierto');
        return cache.addAll([
          './',
          './index.html',
          './lib1.js',
          './lib2.js',
          './hola.jpg',
          './manifest.json'
        ]);
      })
      .then(() => {
        console.log('Service Worker: Todos los archivos cacheados');
      })
      .catch(error => {
        console.log('Service Worker: Error al cachear archivos', error);
      })
  );
});

self.addEventListener('fetch', function(event) {
  console.log('Service Worker: Interceptando petición para', event.request.url);
  
  event.respondWith(
    caches.match(event.request)
      .then(function(response) {
        if (response) {
          console.log('Service Worker: Sirviendo desde cache:', event.request.url);
          return response;
        }
        
        console.log('Service Worker: Petición al servidor:', event.request.url);
        return fetch(event.request);
      })
      .catch(error => {
        console.log('Service Worker: Error en fetch:', error);
      })
  );
});

self.addEventListener('activate', event => {
  console.log('Service Worker: Activando...');
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== cacheName) {
            console.log('Service Worker: Eliminando cache antiguo:', cache);
            return caches.delete(cache);
          }
        })
      );
    })
  );
});