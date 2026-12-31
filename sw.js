const C='nvrgrd-hoops',F=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const saved=k=>caches.open(C).then(c=>c.match(k));
  if(e.request.mode!=='navigate'){e.respondWith(saved(e.request).then(r=>r||fetch(e.request)));return}
  const stop=new AbortController();setTimeout(()=>stop.abort(),4000);
  const get=fetch('./',{cache:'no-cache',signal:stop.signal}).then(async r=>{
    if(!r.ok)throw 0;const c=await caches.open(C);await c.put('./',r.clone());return r});
  e.respondWith(get.catch(()=>saved('./').then(r=>r||Response.error())));
});
