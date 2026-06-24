// Этот файл будет перезаписан next-pwa автоматически.
// Он нужен для регистрации в manifest.json.
// Основная логика Service Worker генерируется Workbox через next-pwa.

self.addEventListener('install', (event) => {
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim())
})

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse
      }
      return fetch(event.request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const cacheClone = response.clone()
          caches.open('calm-plan-cache').then((cache) => {
            cache.put(event.request, cacheClone)
          })
        }
        return response
      }).catch(() => {
        return new Response('Вы офлайн. Некоторые функции могут быть недоступны.', {
          status: 503,
          statusText: 'Service Unavailable'
        })
      })
    })
  )
})
