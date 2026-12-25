const V='rpg-f358003734',SHELL=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png'],KEEP='rpg-files';
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('rpg-')&&k!==V&&k!==KEEP).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.host==='api.github.com')return;
  // 页面：先取新的，没网就用存好的
  if(r.mode==='navigate')return e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put('./',y))}return x}).catch(()=>caches.match('./')));
  // 照片和字体：存一次就一直用
  const own=u.origin===location.origin;
  if((own&&/\/img\/|icon-/.test(u.pathname))||/cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com/.test(u.host))
    e.respondWith(caches.match(r).then(m=>m||fetch(r.url,own?{}:{mode:'cors',credentials:'omit'}).then(x=>{if(x.ok){const y=x.clone();caches.open(KEEP).then(c=>c.put(r,y))}return x})));
});
