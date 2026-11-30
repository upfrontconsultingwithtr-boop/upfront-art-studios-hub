const CACHE='upfront-art-studios-visual-examples-v1';
const PREFIX='upfront-art-studios-';
const ASSETS=['./','./index.html','./journal.html','./journal.js?v=secret-ink-1','./journal-crypto.js','./journal.css?v=secret-ink-1','./styles.css?v=visual-examples-1','./app.js?v=visual-examples-1','./examples.js?v=1','./vision.js?v=editing-1','./vision-pdf.js?v=clippings-1','./vision.css?v=editing-1','./manifest.webmanifest','./founders.webp','./luminary-portrait.webp','./icon-192.png','./icon-512.png','./clippings/18122642.webp','./clippings/28896139.webp','./clippings/31756484.webp','./clippings/36051516.webp','./clippings/36854135.webp','./clippings/37827254.webp','./clippings/3819970.webp','./clippings/38935545.webp','./clippings/40312886.webp','./clippings/712098.webp'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;
 const url=new URL(req.url);if(url.origin!==self.location.origin)return;
 event.respondWith(fetch(req).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(req,copy));}return response;}).catch(()=>caches.match(req).then(hit=>hit||(req.mode==='navigate'?caches.match('./index.html'):Response.error()))));
});
