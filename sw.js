// Only immutable application resources are cached. No pairing or signalling data.
const prefix='mydesk-iphone:'+self.registration.scope+':'
const cacheName=prefix+'5e8a1bab05ecb8f4c9ed'
const assets=['./','./index.html','./manifest.webmanifest','./icon.png','./icon-192.png','./icon-512.png'].map(x=>new URL(x,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k))))))
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!assets.includes(e.request.url))return
  e.respondWith(fetch(e.request).then(r=>r.ok?r:Promise.reject()).catch(async()=>(await caches.open(cacheName)).match(e.request)))
})
