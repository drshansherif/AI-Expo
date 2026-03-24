// Service Worker for NEURAL-CLAW 2K26
const CACHE_NAME = 'neural-claw-v1'
const RUNTIME_CACHE = 'neural-claw-runtime'

const PRECACHE_ASSETS = [
  '/',
  '/app/page.tsx',
  '/styles/globals.css',
]

// Install event - cache essential assets
self.addEventListener('install', (event) => {
  console.log('[SW] Installing service worker...')
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[SW] Caching core assets')
      return cache.addAll(PRECACHE_ASSETS)
    }).then(() => self.skipWaiting())
  )
})

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating service worker...')
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME && cacheName !== RUNTIME_CACHE) {
            console.log('[SW] Deleting old cache:', cacheName)
            return caches.delete(cacheName)
          }
        })
      )
    }).then(() => self.clients.claim())
  )
})

// Fetch event - implement stale-while-revalidate strategy
self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  // Skip non-GET requests and external requests
  if (request.method !== 'GET' || url.origin !== location.origin) {
    return
  }

  // API calls - network first with cache fallback
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          // Cache successful responses
          if (response.status === 200) {
            const responseClone = response.clone()
            caches.open(RUNTIME_CACHE).then((cache) => {
              cache.put(request, responseClone)
            })
          }
          return response
        })
        .catch(() => {
          // Fall back to cached response
          return caches.match(request).then((response) => {
            return response || new Response('Offline - API unavailable', {
              status: 503,
              statusText: 'Service Unavailable',
            })
          })
        })
    )
    return
  }

  // Static assets - cache first with network fallback
  event.respondWith(
    caches.match(request).then((response) => {
      if (response) {
        return response
      }

      return fetch(request).then((response) => {
        // Cache successful responses for static assets
        if (response.status === 200 && !url.pathname.includes('.map')) {
          const responseClone = response.clone()
          caches.open(RUNTIME_CACHE).then((cache) => {
            cache.put(request, responseClone)
          })
        }
        return response
      }).catch(() => {
        // Return offline page or default response
        return new Response('Offline - Resource unavailable', {
          status: 503,
          statusText: 'Service Unavailable',
        })
      })
    })
  )
})

// Background sync for offline payments (future enhancement)
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-pending-payments') {
    event.waitUntil(
      // Handle pending payment syncing
      Promise.resolve()
    )
  }
})

// Push notifications (future enhancement)
self.addEventListener('push', (event) => {
  if (!event.data) return

  const data = event.data.json()
  const options = {
    body: data.body || 'NEURAL-CLAW Event Update',
    icon: '/icon-192x192.png',
    badge: '/icon-badge.png',
    tag: data.tag || 'neural-claw-notification',
    data: data,
  }

  event.waitUntil(
    self.registration.showNotification(data.title || 'NEURAL-CLAW', options)
  )
})
