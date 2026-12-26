var V='app-5',A='audio-v1',F=['./','index.html','app.css','app.js','quran.js','tajwid.js','web.js','warsh3.ttf','ui-l.woff2','ui-x.woff2','ui-a.woff2','manifest.webmanifest','icon180.png','icon192.png','icon512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(F.map(function(u){return new Request(u,{cache:'reload'})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.map(function(x){return x!==V&&x!==A?caches.delete(x):0}))}).then(function(){return self.clients.claim()}))});
function part(r,h){return r.blob().then(function(b){var m=/bytes=(\d+)-(\d*)/.exec(h||''),n=b.size;if(!m)return new Response(b,{headers:{'Content-Type':'audio/mpeg','Content-Length':n,'Accept-Ranges':'bytes'}});
 var s=+m[1],t=m[2]?Math.min(+m[2],n-1):n-1;return new Response(b.slice(s,t+1,'audio/mpeg'),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Range':'bytes '+s+'-'+t+'/'+n,'Content-Length':t-s+1,'Accept-Ranges':'bytes'}})})}
self.addEventListener('fetch',function(e){var q=e.request,u=q.url;if(q.method!=='GET')return;
 if(u.indexOf('.mp3?local')>0){var k=u.split('?')[0];e.respondWith(caches.open(A).then(function(c){return c.match(k)}).then(function(r){return r?part(r,q.headers.get('range')):fetch(k)}));return}
 if(/\.mp3(#|$)/.test(u))return;
 if(u.indexOf(self.registration.scope)===0)e.respondWith(caches.match(q,{ignoreSearch:true}).then(function(r){return r||fetch(q)}))});
