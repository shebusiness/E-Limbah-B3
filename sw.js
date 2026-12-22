// Network-first: berkas selalu satu versi; cache hanya cadangan saat offline. API GAS & font tidak di-cache.
const V='elb3-v6',A=['./','./index.html','./css/style.css?v=6','./js/app.js?v=6','./js/config.js','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const lama=(await caches.keys()).filter(x=>x!==V);await Promise.all(lama.map(x=>caches.delete(x)));await self.clients.claim();if(lama.length)(await self.clients.matchAll({type:'window'})).forEach(c=>c.navigate(c.url));})());});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(V).then(c=>c.put(e.request,k));}return r;}).catch(()=>caches.match(e.request)));});
