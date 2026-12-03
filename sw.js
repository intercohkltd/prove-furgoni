const V='prove-furgoni-v11';const SHELL=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","fori-alto-3d.png","fori-basso-3d.png","logo-interco-black.png","logo-interco-white.png","porta-misure.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>{if(!r.ok)throw new Error(u);return c.put(u,r)})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
async function pagina(r){const c=await caches.open(V);const hit=await c.match('index.html');
  try{const x=await Promise.race([fetch(r,{cache:'no-store'}),new Promise((_,j)=>setTimeout(j,4000))]);if(x&&x.ok){c.put('index.html',x.clone());return x}}catch(err){}
  return hit||fetch(r)}
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return; // Supabase (auth e dati) passa dritto, mai in cache
  if(r.mode==='navigate'&&r.destination!=='iframe'){e.respondWith(pagina(r));return} // la pagina si prende dalla rete se c'è, altrimenti dalla copia
  e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});
    const net=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}).catch(()=>hit);
    return hit||net}))});
