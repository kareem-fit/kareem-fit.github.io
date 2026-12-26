var V="ks-v137";
var SHELL=["./","index.html","app.html","fb.js","manifest.webmanifest","icon-192.png","icon-512.png","icons/apple-touch-icon-180.png","icons/badge-96.png","avatar.jpg","hero.jpg","home-hero.jpg","fonts/amiri-quran.woff2","fonts/cairo-arabic-400-normal.woff2","fonts/cairo-arabic-600-normal.woff2","fonts/cairo-arabic-800-normal.woff2","fonts/cairo-latin-400-normal.woff2","fonts/cairo-latin-600-normal.woff2","fonts/cairo-latin-800-normal.woff2","fonts/barlow-condensed-latin-600-normal.woff2","fonts/barlow-condensed-latin-700-normal.woff2","fonts/jetbrains-mono-latin-500-normal.woff2"];
self.addEventListener("install",function(e){ e.waitUntil(caches.open(V).then(function(c){ return c.addAll(SHELL); }).then(function(){ return self.skipWaiting(); })); });
self.addEventListener("activate",function(e){ e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k!==V&&k!=="ks-diag"&&k!=="ks-ex"; }).map(function(k){ return caches.delete(k); })); }).then(function(){ return self.clients.claim(); })); });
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
  /* KFIT-EXIMG: صور التمارين من الموبايل فوراً (حتى من غير نت أو والنت ضعيف)، وبتتحدّث في الخلفية */
  if(u.origin===location.origin && u.pathname.indexOf("/assets/ex/")>-1){
    e.respondWith(caches.open("ks-ex").then(function(c){ return c.match(r).then(function(m){
      var f=fetch(r).then(function(res){ if(res && res.ok) c.put(r,res.clone()); return res; }).catch(function(){ return m; });
      if(m){ e.waitUntil(f.catch(function(){})); return m; }
      return f;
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
var EXF=["abduct-0.webp", "abduct-1.webp", "birddog-0.webp", "birddog-1.webp", "calf-0.webp", "calf-1.webp", "calfst2-0.webp", "calfst2-1.webp", "catcow-0.webp", "catcow-1.webp", "ccrunch-0.webp", "ccrunch-1.webp", "cdips-0.webp", "cdips-1.webp", "chestst-0.webp", "chestst-1.webp", "crdf-0.webp", "crdf-1.webp", "crossst-0.webp", "crossst-1.webp", "crunch-0.webp", "crunch-1.webp", "dbrdl-0.webp", "dbrdl-1.webp", "dbsp-0.webp", "dbsp-1.webp", "deadbug-0.webp", "deadbug-1.webp", "dlr-0.webp", "dlr-1.webp", "fdbp-0.webp", "fdbp-1.webp", "fig4-0.webp", "fig4-1.webp", "forest-0.webp", "forest-1.webp", "hammer-0.webp", "hammer-1.webp", "hamst-0.webp", "hamst-1.webp", "hilo-0.webp", "hilo-1.webp", "hipfl-0.webp", "hipfl-1.webp", "hipthrust-0.webp", "hipthrust-1.webp", "incfly-0.webp", "incfly-1.webp", "incurl-0.webp", "incurl-1.webp", "latst-0.webp", "latst-1.webp", "legcurl-0.webp", "legcurl-1.webp", "legext-0.webp", "legext-1.webp", "legpress-0.webp", "legpress-1.webp", "msp-0.webp", "msp-1.webp", "openbook-0.webp", "openbook-1.webp", "pallof-0.webp", "pallof-1.webp", "pecdeck-0.webp", "pecdeck-1.webp", "plank-0.webp", "plank-1.webp", "preacher-0.webp", "preacher-1.webp", "pullup-0.webp", "pullup-1.webp", "rpd-0.webp", "rpd-1.webp", "salp-0.webp", "salp-1.webp", "salr-0.webp", "salr-1.webp", "sapd-0.webp", "sapd-1.webp", "sapush-0.webp", "sapush-1.webp", "shrug-0.webp", "shrug-1.webp", "sideplank-0.webp", "sideplank-1.webp", "ssoh-0.webp", "ssoh-1.webp", "sspd-0.webp", "sspd-1.webp", "tbar-0.webp", "tbar-1.webp", "tristr-0.webp", "tristr-1.webp", "wgpd-0.webp", "wgpd-1.webp", "wgsr-0.webp", "wgsr-1.webp", "wrist-0.webp", "wrist-1.webp"];
self.addEventListener("message",function(e){
  if(!e.data||e.data.t!=="ex") return;
  e.waitUntil(caches.open("ks-ex").then(function(c){
    var i=0;
    function nx(){ if(i>=EXF.length) return Promise.resolve(); var p="assets/ex/"+EXF[i++]; return c.match(p).then(function(m){ if(m) return nx(); return fetch(p).then(function(res){ if(res&&res.ok) return c.put(p,res); }).then(nx,function(){ return null; }); }); }
    return nx();
  }));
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
