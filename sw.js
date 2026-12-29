// build.cjs が版と画面の一覧を埋める。服の写真や体型、3D モデルは扱わない。
const SHELL='formroom-shell-17da8fe741c2',shell=["./","manifest.webmanifest","icons/180.png","icons/192.png"]
self.addEventListener('install',e=>e.waitUntil(caches.open(SHELL).then(c=>c.addAll(shell.map(u=>new Request(u,{cache:'reload'}))))))
self.addEventListener('message',e=>{if(e.data==='update')self.skipWaiting()})
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('formroom-shell-')&&k!==SHELL)await caches.delete(k)
})()))
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||!r.url.startsWith(registration.scope))return
 e.respondWith((async()=>{
  const c=await caches.open(SHELL),old=await c.match(r.mode==='navigate'?'./':r);if(old)return old
  const res=await fetch(r)
  // HEIF の読み込み部品は大きいので、必要になったときに保存する
  if(res.ok&&r.url.endsWith('/heic.js'))e.waitUntil(c.put(r,res.clone()).catch(()=>{}))
  return res
 })())
})
