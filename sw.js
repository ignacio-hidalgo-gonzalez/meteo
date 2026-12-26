// Guarda la app para abrirla sin conexión. Los datos del tiempo no pasan por aquí.
const C="tiempo-2026.12.26-e8cb",F=["./","index.html","manifest.webmanifest","icono-mapa-192.png","icono-mapa-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  const old=(await caches.keys()).filter(x=>x.startsWith("tiempo-")&&x!==C);
  await Promise.all(old.map(x=>caches.delete(x)));
  await self.clients.claim();
  // Si había una versión anterior, recarga las ventanas abiertas para mostrar la nueva
  if(old.length)for(const w of await self.clients.matchAll({type:"window"}))w.navigate(w.url).catch(()=>{});
})()));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request.url,{cache:"no-cache"}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
