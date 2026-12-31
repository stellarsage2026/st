/* 星创学社前端加速 Service Worker：静态资源缓存优先，页面与公开 API 采用 stale-while-revalidate。 */
const VERSION = 'stsg-20261227-11';
const STATIC = VERSION + '-static';
const PAGES = VERSION + '-pages';
const API = VERSION + '-api';
const API_PUBLIC = ['/api/home','/api/daily-recommendations','/api/posts','/api/channels','/api/music','/api/circles','/api/work-plans','/api/site-content','/api/birthday/submissions','/api/birthday/history','/api/questionnaire/questions'];
const STATIC_RE = /\.(?:png|jpe?g|webp|avif|gif|svg|ico|woff2?|ttf|otf|css|js|mp3|mp4|webm|json)$/i;

// 不使用预取/预热抢占通道：只为当前访问者实际打开的页面与资源做缓存，访问者之间平均使用带宽。
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('stsg-') && !k.startsWith(VERSION)).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res && res.ok && res.status === 200) cache.put(request, res.clone()).catch(() => {});
  return res;
}

async function pageNetworkFirst(request) {
  const cache = await caches.open(PAGES);
  try {
    const res = await fetch(request);
    if (res && res.ok) cache.put(request, res.clone()).catch(() => {});
    return res;
  } catch (e) {
    const hit = await cache.match(request);
    if (hit) return hit;
    throw e;
  }
}

async function pageStaleWhileRevalidate(request) {
  const cache = await caches.open(PAGES);
  const hit = await cache.match(request);
  const network = fetch(request).then((res) => {
    if (res && res.ok) cache.put(request, res.clone()).catch(() => {});
    return res;
  }).catch(() => null);
  if (hit) return hit;
  const res = await network;
  if (res) return res;
  throw new Error('OFFLINE');
}

async function apiStaleWhileRevalidate(request) {
  const cache = await caches.open(API);
  const hit = await cache.match(request);
  const network = fetch(request).then((res) => {
    if (res && res.ok && res.status === 200) cache.put(request, res.clone()).catch(() => {});
    return res;
  }).catch(() => null);
  if (hit) {
    // 先返回缓存（毫秒级），同时后台更新；下次访问即最新。
    return hit;
  }
  const res = await network;
  if (res) return res;
  return new Response(JSON.stringify({ error: { code: 'OFFLINE', message: '网络暂时不可用，请稍后再试。' } }), { status: 503, headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch { return; }
  if (url.origin === self.location.origin) {
    if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
      // 管理后台始终走最新页面；其余页面先返回缓存并后台更新，刷新/二次访问接近即时。
      event.respondWith(url.pathname.startsWith('/admin') ? pageNetworkFirst(req) : pageStaleWhileRevalidate(req));
      return;
    }
    if (url.pathname.startsWith('/stsg/') || STATIC_RE.test(url.pathname)) {
      event.respondWith(cacheFirst(req, STATIC).catch(() => fetch(req)));
      return;
    }
    return;
  }
  if (url.origin === 'https://api.stsge.cn' && API_PUBLIC.indexOf(url.pathname) >= 0) {
    event.respondWith(apiStaleWhileRevalidate(req));
  }
});
