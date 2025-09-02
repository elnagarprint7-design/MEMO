// Service Worker لنظام إدارة الطلبات المتقدم
const CACHE_NAME = 'orders-system-v5.1-blobs';
const urlsToCache = [
    './',
    './index.html',
    './manifest.json',
    './css/main.css',
    './js/core/app.js',
    './js/core/storage.js',
    './js/core/utils.js',
    './js/core/notifications.js',
    './js/pages/dashboard.js',
    './js/pages/order-entry.js',
    './js/pages/products.js',
    './js/pages/clients.js',
    './js/pages/suppliers.js',
    './js/pages/orders.js',
    './js/pages/accounts.js',
    './js/pages/reports.js',
    './pages/order-entry.html',
    './pages/products.html',
    './pages/clients.html',
    './pages/suppliers.html',
    './pages/orders.html',
    './pages/accounts.html',
    './pages/reports.html',
    'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.rtl.min.css',
    'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
    'https://cdn.jsdelivr.net/npm/chart.js',
    'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'
];

// تثبيت Service Worker
self.addEventListener('install', function(event) {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(function(cache) {
                console.log('📱 تم فتح الكاش');
                return cache.addAll(urlsToCache);
            })
    );
    self.skipWaiting();
});

// تفعيل Service Worker
self.addEventListener('activate', function(event) {
    event.waitUntil(
        caches.keys().then(function(cacheNames) {
            return Promise.all(
                cacheNames.map(function(cacheName) {
                    if (cacheName !== CACHE_NAME) {
                        console.log('🗑️ حذف كاش قديم:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    self.clients.claim();
});

// معالجة الطلبات
self.addEventListener('fetch', function(event) {
    event.respondWith(
        caches.match(event.request)
            .then(function(response) {
                // إرجاع الملف من الكاش إذا كان موجوداً
                if (response) {
                    return response;
                }
                return fetch(event.request);
            }
        )
    );
});