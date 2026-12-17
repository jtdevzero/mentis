const key='mentis-core-34'
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html','./mark.svg','./manifest.webmanifest'].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())))
// Claim first, then delete old caches: deleting first left a window where the previous worker still controlled the page but its cache was gone.
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim().then(()=>caches.keys()).then(k=>Promise.all(k.filter(n=>n.startsWith('mentis-core-')&&n!==key).map(n=>caches.delete(n))))))
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(fetch(e.request).catch(()=>caches.open(key).then(c=>c.match(e.request,{ignoreSearch:true}))))})
