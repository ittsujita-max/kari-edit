// Cache first, refresh in the background: opens instantly with weak or no signal.
const N='kari-1',F=['./','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=N&&x.startsWith('kari-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),base=new URL('./',self.location).href,k=e.request.mode=='navigate'?base:u.href;if(!F.some(f=>new URL(f,base).href==k))return;
 e.respondWith(caches.open(N).then(async c=>{const hit=await c.match(k),net=fetch(k,{cache:'no-store'}).then(r=>{if(r.ok)c.put(k,r.clone());return r});if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
