// Hi-Mark web 1.0.0: simpan halaman supaya tetap terbuka tanpa internet.
var C="himark-1.0.0";
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(["./","index.html","qc.html","icon-180.png"]).catch(function(){});}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C;}).map(function(n){return caches.delete(n);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(function(r){if(r&&r.ok&&new URL(e.request.url).origin===location.origin){var k=r.clone();caches.open(C).then(function(c){c.put(e.request,k);});}return r;},function(){return caches.match(e.request,{ignoreSearch:true}).then(function(m){return m||caches.match("index.html");});}));});
