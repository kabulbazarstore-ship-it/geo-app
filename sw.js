const CACHE_NAME = 'travel-office-pro-v15';
const APP_SHELL = ['./','./index.html','./manifest.json','./assets/geo-192.png','./assets/geo-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req=event.request;
  const url=new URL(req.url);
  if(req.method!=='GET' || url.origin!==self.location.origin) return;
  event.respondWith(fetch(req).then(res=>{
    if(res && res.status===200){const copy=res.clone();caches.open(CACHE_NAME).then(cache=>cache.put(req,copy));}
    return res;
  }).catch(()=>caches.match(req).then(cached=>cached || caches.match('./index.html'))));
});
