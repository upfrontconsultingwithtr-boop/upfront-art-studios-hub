const CACHE='upfront-art-studios-creative-rooms-v1';
const PREFIX='upfront-art-studios-';
const ASSETS=['./','./index.html','./styles.css?v=creative-rooms-1','./app.js?v=creative-rooms-1','./vision.js?v=collage-1','./vision-pdf.js?v=collage-1','./vision.css?v=collage-1','./manifest.webmanifest','./founders.webp','./luminary-portrait.webp','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;
 const url=new URL(req.url);if(url.origin!==self.location.origin)return;
 event.respondWith(fetch(req).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(req,copy));}return response;}).catch(()=>caches.match(req).then(hit=>hit||(req.mode==='navigate'?caches.match('./index.html'):Response.error()))));
});
