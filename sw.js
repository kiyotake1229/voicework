const CACHE="voicework-v1";
const ASSETS=["./","./index.html","./manifest.json","./icon.svg","./icon-192.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));self.skipWaiting();});
// 消すのは、このアプリの古い控え（voicework-〜）だけ。同じ公開先（kiyotake1229.github.io）にあるほかのアプリの控えには触らない
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("voicework-")&&k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  if(new URL(e.request.url).origin!==location.origin)return; // Anthropic API などの外部通信は触らない
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
    const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return res;
  }).catch(()=>caches.match("./index.html"))));
});
