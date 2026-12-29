/* Keeps the whole site on the device so it works without internet. */
const CACHE="notes-offline-v1";
const FILES=["./", "anatomy/", "physics/", "manifest.webmanifest", "icon-192.png", "icon-512.png", "physics/pages/01.webp", "physics/pages/02.webp", "physics/pages/03.webp", "physics/pages/04.webp", "physics/pages/05.webp", "physics/pages/06.webp", "physics/pages/07.webp", "physics/pages/08.webp", "physics/pages/09.webp", "physics/pages/10.webp", "physics/pages/11.webp", "physics/pages/12.webp", "physics/pages/13.webp", "physics/pages/14.webp", "physics/pages/15.webp", "physics/pages/16.webp", "physics/pages/17.webp", "physics/pages/18.webp", "physics/pages/19.webp", "physics/pages/20.webp", "physics/pages/21.webp", "physics/pages/22.webp", "physics/pages/23.webp", "physics/pages/24.webp", "physics/pages/25.webp", "physics/pages/26.webp", "physics/pages/27.webp", "physics/pages/28.webp", "physics/pages/29.webp", "physics/pages/30.webp", "physics/pages/31.webp", "physics/pages/32.webp", "physics/pages/33.webp", "physics/pages/34.webp", "physics/pages/35.webp", "physics/pages/36.webp", "physics/pages/37.webp", "physics/pages/38.webp", "physics/pages/39.webp", "physics/pages/40.webp"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("notes-offline-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const req=e.request; if(req.method!=="GET")return;
  const url=new URL(req.url), font=/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if(url.origin!==location.origin&&!font)return;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    const key=url.origin===location.origin?url.origin+url.pathname.replace(/index\.html$/,""):req.url;
    const hit=await c.match(key);
    const net=fetch(req).then(res=>{if(res.ok||res.type==="opaque")c.put(key,res.clone()).catch(()=>{});return res;});
    /* pages: newest when online. pictures and fonts: saved copy first. */
    if(req.mode==="navigate")return net.catch(()=>hit||Response.error());
    if(hit){e.waitUntil(net.catch(()=>{}));return hit;}
    return net;
  })());
});
