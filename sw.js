var V="ks-v132";
var SHELL=["./","index.html","app.html","fb.js","manifest.webmanifest","icon-192.png","icon-512.png","icons/apple-touch-icon-180.png","icons/badge-96.png","avatar.jpg","hero.jpg","home-hero.jpg","fonts/amiri-quran.woff2","fonts/cairo-arabic-400-normal.woff2","fonts/cairo-arabic-600-normal.woff2","fonts/cairo-arabic-800-normal.woff2","fonts/cairo-latin-400-normal.woff2","fonts/cairo-latin-600-normal.woff2","fonts/cairo-latin-800-normal.woff2","fonts/barlow-condensed-latin-600-normal.woff2","fonts/barlow-condensed-latin-700-normal.woff2","fonts/jetbrains-mono-latin-500-normal.woff2"];
self.addEventListener("install",function(e){ e.waitUntil(caches.open(V).then(function(c){ return c.addAll(SHELL); }).then(function(){ return self.skipWaiting(); })); });
self.addEventListener("activate",function(e){ e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k!==V&&k!=="ks-diag"; }).map(function(k){ return caches.delete(k); })); }).then(function(){ return self.clients.claim(); })); });
self.addEventListener("fetch",function(e){
  var r=e.request; if(r.method!=="GET") return;
  var u=new URL(r.url);
  if(u.origin===location.origin && u.pathname.indexOf("/bio/")===0) return;
  var lib=u.hostname==="www.gstatic.com"||u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com";
  if(lib){
    e.respondWith(caches.open(V).then(function(c){ return c.match(r).then(function(m){
      var f=fetch(r).then(function(res){ if(res && (res.ok||res.type==="opaque")) c.put(r,res.clone()); return res; }).catch(function(){ return m; });
      return m||f;
    }); }));
    return;
  }
  /* KFIT-FASTOPEN: app.html و fb.js يفتحوا من الكاش فوراً، وبيتحدّثوا في الخلفية للفتحة الجاية */
  if(u.origin===location.origin && (u.pathname===new URL("app.html",self.registration.scope).pathname || u.pathname===new URL("fb.js",self.registration.scope).pathname)){
    var key=u.origin+u.pathname;
    e.respondWith(caches.open(V).then(function(c){ return c.match(key).then(function(m){
      var f=fetch(r).then(function(res){ if(res && res.ok) c.put(key,res.clone()); return res; }).catch(function(){ return m||caches.match("app.html"); });
      if(m){ e.waitUntil(f.catch(function(){})); return m; }
      return f;
    }); }));
    return;
  }
  if(u.origin===location.origin){
    e.respondWith(fetch(r).then(function(res){ if(res && res.ok){ var cp=res.clone(); caches.open(V).then(function(c){ c.put(r,cp); }); } return res; }).catch(function(){ return caches.match(r).then(function(m){ return m||caches.match("app.html"); }); }));
  }
});
self.addEventListener("push",function(e){
  var j={}; try{ j=e.data?e.data.json():{}; }catch(x){}
  var d=j.data||j.notification||j||{};
  var t=d.title||"دفتر تمرين", o={body:d.body||"",icon:"icon-192.png",badge:"icons/badge-96.png",tag:d.tag||"ks",data:{url:d.url||"./app.html"}};
  /* عربي = يمين لشمال، إنجليزي = شمال لليمين */
  var ar=/[\u0600-\u06FF]/.test(t+" "+o.body); o.dir=ar?"rtl":"ltr"; o.lang=ar?"ar":"en";
  if(d.sticky==="1") o.requireInteraction=true;
  var rec=JSON.stringify({sent:+d.sent||0,recv:Date.now(),t:t});
  e.waitUntil(Promise.all([self.registration.showNotification(t,o),caches.open("ks-diag").then(function(c){ return c.put("d",new Response(rec)); }).catch(function(){})]));
});
self.addEventListener("notificationclick",function(e){
  e.notification.close();
  var u=(e.notification.data&&e.notification.data.url)||"./app.html";
  var full=new URL(u,self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(function(l){
    for(var i=0;i<l.length;i++){ if("focus" in l[i]){ var c=l[i]; return c.focus().then(function(w){ return (w||c).navigate(full).catch(function(){}); }).catch(function(){ return self.clients.openWindow(full); }); } }
    return self.clients.openWindow(full);
  }));
});
