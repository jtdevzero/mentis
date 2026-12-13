const key='mentis-core-5'
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html','./mark.svg','./manifest.webmanifest'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(fetch(e.request).catch(()=>caches.open(key).then(c=>c.match(e.request,{ignoreSearch:true}))))})
