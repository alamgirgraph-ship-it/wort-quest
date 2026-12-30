const C="wq-29",F=["./","index.html","words.json","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
 const updateCache=async n=>{if(n.ok){const k=n.clone();await caches.open(C).then(c=>c.put(e.request,k))}return n};
 e.respondWith(e.request.mode==="navigate"
  ?fetch(e.request).then(updateCache).catch(()=>caches.match(e.request))
  :caches.match(e.request).then(r=>r||fetch(e.request).then(updateCache)));
});
