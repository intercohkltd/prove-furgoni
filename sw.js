const V='prove-furgoni-v17';const EXT=['https://cdn.tailwindcss.com','https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap'];const EXTH=['cdn.tailwindcss.com','fonts.googleapis.com','fonts.gstatic.com'];const SHELL=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png","fori-alto-3d.png","fori-basso-3d.png","logo-interco-white.svg","logo-interco-black.svg","porta-misure.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>{if(!r.ok)throw new Error(u);return c.put(u,r)})))).then(()=>Promise.all(EXT.map(u=>fetch(new Request(u,{mode:'no-cors'})).then(r=>caches.open(V).then(c=>c.put(u,r))).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
async function pagina(r){const c=await caches.open(V);const hit=await c.match('index.html');
  try{const x=await Promise.race([fetch(r,{cache:'no-store'}),new Promise((_,j)=>setTimeout(j,4000))]);if(x&&x.ok){c.put('index.html',x.clone());return x}}catch(err){}
  return hit||fetch(r)}
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
  if(r.method!=='GET')return;
  if(u.origin!==location.origin){if(EXTH.includes(u.hostname))e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r);const net=fetch(r).then(x=>{if(x.ok||x.type==='opaque')c.put(r,x.clone());return x}).catch(()=>hit);return hit||net}));return} // Tailwind e font si tengono in cache per l'uso offline; Supabase (auth e dati) passa dritto, mai in cache
  if(r.mode==='navigate'&&r.destination!=='iframe'){e.respondWith(pagina(r));return} // la pagina si prende dalla rete se c'è, altrimenti dalla copia
  e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});
    const net=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}).catch(()=>hit);
    return hit||net}))});
