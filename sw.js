const C='pool8-v12';
const F=['./', 'index.html', 'torneo.html', 'config.js', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js', 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js', 'https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok&&(e.request.url.startsWith(self.location.origin)||F.includes(e.request.url))){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
