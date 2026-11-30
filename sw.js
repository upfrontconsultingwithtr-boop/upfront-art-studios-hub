const CACHE='upfront-hub-neon-entry-v2';
const PREFIX='upfront-hub-';
const ASSETS=['/','/index.html','/command-hub.html','/hub.webmanifest','/manifest.webmanifest','/icon-192.png','/icon-512.png','/assets/upfront-art-studio-neon.png'];
const FALLBACK_PAGES=new Map([['/','/index.html'],['/index.html','/index.html'],['/command-hub.html','/command-hub.html']]);
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin||!ASSETS.includes(url.pathname))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try{
   const response=await fetch(request);
   if(response.ok){
    try{await cache.put(url.pathname,response.clone());}catch{}
   }
   return response;
  }catch{
   const fallback=request.mode==='navigate'?FALLBACK_PAGES.get(url.pathname):url.pathname;
   return (fallback&&await cache.match(fallback))||Response.error();
  }
 })());
});
