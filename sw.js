// Guarda o app para uso sem internet. Com internet, busca sempre a versão mais nova.
const C='teleprompter-v1',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png',
 ...['barlow-latin-500','barlow-latin-600','barlow-latin-700','atkinson-hyperlegible-latin-400','atkinson-hyperlegible-latin-700'].map(f=>`fonts/${f}-normal.woff2`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('teleprompter-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&r.status===200){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r})
    .catch(async()=>await caches.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?caches.match('./'):Response.error())));
});
