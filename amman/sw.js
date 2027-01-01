/* بعد أول فتحة اللعبة بتشتغل بدون نت */
const V='15bc9684',C='amman-'+V,F=['./','amman.js?v='+V,'amman-w.js?v='+V,'amman.map?v='+V,'amman.css?v='+V,'three.module.min.js','font-ar.woff2','font-title.woff2','font-la.woff2','manifest.json','icon-192.png','m3people.bin'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('amman-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put('./',c))}return r}).catch(()=>caches.match('./')));return}e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
