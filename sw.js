// Guarda la app en el teléfono para que abra al instante y sin internet. Los datos no pasan por aquí.
// Abre siempre la copia guardada y, si hay internet, baja la versión nueva para la próxima vez.
const V='fitness-v1';
const FILES=['./','./index.html','./config.js','./supabase.js','./manifest.json','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('fitness-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  const clave=r.mode==='navigate'?'./index.html':r;
  e.respondWith((async()=>{
    const c=await caches.open(V),hay=await c.match(clave,{ignoreSearch:true});
    const red=fetch(r,{cache:'no-cache'}).then(async x=>{if(x.ok)await c.put(clave,x.clone());return x});
    if(hay){e.waitUntil(red.catch(()=>{}));return hay}
    return red;
  })());
});
