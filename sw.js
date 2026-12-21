const CACHE="daily-v11";
const ASSETS="./"," ./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./apple-touch-icon.png"].slice(1);
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).catch(()=>{}));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 var url=new URL(e.request.url);
 var isHTML=(e.request.mode==="navigate")||url.pathname==="/"||url.pathname==="/daily-report/"||/\.html?$/.test(url.pathname);
 if(isHTML){
  e.respondWith(fetch(e.request).then(function(resp){var cp=resp.clone();caches.open(CACHE).then(function(c){c.put("./index.html",cp);}).catch(function(){});return resp;}).catch(function(){return caches.match("./index.html");}));
  return;
 }
 e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request).then(function(resp){var cp=resp.clone();caches.open(CACHE).then(function(c){c.put(e.request,cp);}).catch(function(){});return resp;}).catch(function(){return caches.match("./index.html");});}));
});
