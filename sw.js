const key='mentis-core-49'
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(async c=>{await c.addAll(['./','./index.html','./mark.svg','./manifest.webmanifest'].map(u=>new Request(u,{cache:'reload'})))
// The lesson texts have a content hash in their URL; take the exact one the cached page asks for.
const m=(await (await c.match('./index.html')).text()).match(/<script src="(lessons\.js\?v=[0-9a-f]+)"/);if(m)await c.add('./'+m[1])}).then(()=>self.skipWaiting())))
// Claim first, then delete old caches: deleting first left a window where the previous worker still controlled the page but its cache was gone.
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim().then(()=>caches.keys()).then(k=>Promise.all(k.filter(n=>n.startsWith('mentis-core-')&&n!==key).map(n=>caches.delete(n))))))
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith((e.request.url.includes('lessons.js?v=')?hashed(e.request):fetch(e.request)).catch(()=>caches.open(key).then(c=>c.match(e.request,{ignoreSearch:true}))))})
// A versioned file never changes, so the cached copy is served without a download.
async function hashed(req){const c=await caches.open(key),hit=await c.match(req);if(hit)return hit;const res=await fetch(req);if(res.ok)await c.put(req,res.clone());return res}
