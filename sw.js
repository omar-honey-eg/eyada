/* عيادتي — service worker: الكود من الكاش فورًا، والتحديث في الخلفية (stale-while-revalidate)
   النسخة الجديدة بتتحمّل في الخلفية وبتشتغل من الفتحة اللي بعدها، عشان الفتح يبقى سريع على شبكة بطيئة */
var VERSION='3.0.12';
var CACHE='eyada-shell-'+VERSION+'-3';  /* -3: كاش جديد مع نفس رقم الإصدار — أي تغيير في index/specialties/interactions لازم يزوّد الرقم ده */
var SHELL=['./index.html','./manifest.webmanifest','./icon.svg','./fonts.css','./config.js','./eyada-sync.js','./specialties.js','./interactions.js'];

self.addEventListener('install',function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function(c){
    return Promise.all(SHELL.map(function(u){
      return c.add(new Request(u,{cache:'reload'})).catch(function(){});
    }));
  }));
});

self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.map(function(k){ if(k!==CACHE) return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});

/* بنجيب النسخة الجديدة في الخلفية وبنحدّث الكاش، من غير ما نستنى الشبكة قبل الرد */
function revalidate(req,key){
  return fetch(req,{cache:'no-store'}).then(function(r){
    if(r && r.ok){
      var cp=r.clone();
      caches.open(CACHE).then(function(c){ c.put(key,cp).catch(function(){}); });
    }
    return r;
  }).catch(function(){ return null; });
}

self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET') return;
  var url=new URL(req.url);
  if(url.origin!==location.origin) return;

  var isDoc = req.mode==='navigate' || /\.html$/.test(url.pathname);
  var key = isDoc ? './index.html' : req;      // الصفحة مفتاحها ثابت عشان الـ?query ميعملش نسخ

  e.respondWith(
    caches.open(CACHE).then(function(c){
      return c.match(key,{ignoreSearch:true}).then(function(hit){
        if(hit){
          revalidate(req,key);                 // تحديث في الخلفية، الرد فورًا من الكاش
          return hit;
        }
        return revalidate(req,key).then(function(r){
          if(r) return r;
          return c.match(key,{ignoreSearch:true}).then(function(h2){
            return h2 || (isDoc ? c.match('./index.html') : Response.error());
          });
        });
      });
    })
  );
});
/* ملاحظة: VERSION لازم يساوي APP_VER في index.html في كل إصدار — تحقق منه بسكربت قبل أي رفع */
