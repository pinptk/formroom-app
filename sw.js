// build.cjs が版と画面の一覧を埋める。服の写真や体型、3D モデルは扱わない。
const SHELL='formroom-shell-cb073dae0a79',shell=["./","manifest.webmanifest","icons/180.png","icons/192.png"]
self.addEventListener('install',e=>e.waitUntil(caches.open(SHELL).then(c=>c.addAll(shell.map(u=>new Request(u,{cache:'reload'}))))))
self.addEventListener('message',e=>{if(e.data==='update')self.skipWaiting()})
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('formroom-shell-')&&k!==SHELL)await caches.delete(k)
})()))
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||!r.url.startsWith(registration.scope))return
 e.respondWith(caches.open(SHELL).then(c=>c.match(r.mode==='navigate'?'./':r)).then(x=>x||fetch(r)))
})
