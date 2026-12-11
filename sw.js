/* عيادتي — service worker: network-first للصفحة، والكاش للطوارئ */
var VERSION='1.6';
var CACHE='eyada-shell-'+VERSION;
var SHELL=['./index.html','./manifest.webmanifest','./icon.svg','./fonts.css','./config.js','./eyada-sync.js'];
self.addEventListener('install',function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function(c){return Promise.all(SHELL.map(function(u){return c.add(new Request(u,{cache:'reload'})).catch(function(){});}));}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){if(k!==CACHE)return caches.delete(k);}));}).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET')return;
  var url=new URL(req.url);
  if(url.origin!==location.origin)return;
  var isDoc=req.mode==='navigate'||/\.html$/.test(url.pathname);
  if(isDoc){
    e.respondWith(fetch(req,{cache:'no-store'}).then(function(r){
      var cp=r.clone();caches.open(CACHE).then(function(c){c.put('./index.html',cp);});return r;
    }).catch(function(){return caches.match('./index.html').then(function(r){return r||fetch(req);});}));
    return;
  }
  var isCode=/\.(js|css)$/i.test(url.pathname);
  if(isCode){
    /* الكود: الشبكة الأول دايماً (no-store) عشان التحديث يوصل، والكاش للطوارئ بس */
    e.respondWith(fetch(req,{cache:'no-store'}).then(function(r){
      var cp=r.clone();caches.open(CACHE).then(function(c){c.put(req,cp);});return r;
    }).catch(function(){return caches.match(req,{ignoreSearch:true}).then(function(h){return h||Response.error();});}));
    return;
  }
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(function(hit){
    if(hit)return hit;
    return fetch(req).then(function(r){var cp=r.clone();caches.open(CACHE).then(function(c){c.put(req,cp);});return r;}).catch(function(){return hit;});
  }));
});
