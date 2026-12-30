const version='okra-v2'
const files=['./','index.html','app.webmanifest','192.png','512.png','style.css','mobile.js','app.js','help.js','drills.js','lessons.js','icons.js','logo.svg','wizard.svg','coast.svg','font.woff2','LICENSES.txt']
async function refresh(){
 const cache=await caches.open(version)
 // addAll commits the full set together, keeping the previous copy on failure.
 await cache.addAll(files.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})))
}
self.addEventListener('install',e=>e.waitUntil(refresh().then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('okra-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('message',e=>{
 if(e.data==='refresh'&&e.ports[0])e.waitUntil(refresh().then(()=>e.ports[0].postMessage(true),()=>e.ports[0].postMessage(false)))
})
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(version).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))
})
