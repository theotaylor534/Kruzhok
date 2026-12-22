/* Page: fresh when there is signal, from the phone when there is none or it is slow. Everything else: from the phone. */
const B="20261222-2026",V="kruzhok-"+B,FILES=["index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "pt-sans-400-normal.woff2", "pt-sans-700-normal.woff2", "pt-serif-400-normal.woff2", "pt-serif-700-normal.woff2", "pt-serif-400-italic.woff2"];
addEventListener("install",e=>e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(FILES.map(u=>new Request(u,{cache:"reload"})));if(!(await(await c.match("index.html")).text()).includes('BUILD="'+B+'"')){await caches.delete(V);throw Error("site still updating")}await skipWaiting()})()));
addEventListener("activate",e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith("kruzhok-")&&k!==V)await caches.delete(k);await clients.claim()})()));
async function page(e){const saved=await caches.match("index.html");const live=fetch(e.request.url,{cache:"no-store"}).then(r=>{if(!r.ok)throw Error(r.status);const copy=r.clone();e.waitUntil(caches.open(V).then(c=>c.put("index.html",copy)));return r});
 if(!saved)return live;const slow=new Promise(r=>setTimeout(()=>r(saved),2500));return Promise.race([live,slow]).catch(()=>saved)}
addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||u.searchParams.has("check"))return;
 if(e.request.mode==="navigate")return e.respondWith(page(e));e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
