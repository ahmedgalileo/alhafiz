const name='hafiz-ios-shell-221a'
const assets=['iphone.html','sound-ios.js','family-ios.js','192.png','512.png','noor.png','garden.png','hafiz.webmanifest','stories0.js',...[0, 1, 2, 3, 4, 5, 6, 7].map(i=>'audio'+i+'.js')]
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(name)
 for(const path of assets)await c.add(new Request(path,{cache:'reload'}))
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('hafiz-ios-shell-')&&k!==name)await caches.delete(k)
 await clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!assets.some(x=>new URL(x,self.registration.scope).href===e.request.url))return
 e.respondWith(caches.open(name).then(async c=>await c.match(e.request)||fetch(e.request)))
})
