const CACHE='mindweave-v3.3';
const ASSETS=['./index.html','./style.css?v=3.3','./language.js?v=3.3','./onboarding.js?v=3.3','./games.js?v=3.3','./games-en.js?v=3.3','./games-hi.js?v=3.3','./app.js?v=3.3','./app-en.js?v=3.3','./app-hi.js?v=3.3','./memory-plots.js?v=3.3','./story-inventory.js?v=3.3','./journey-engine.js?v=3.3','./journey-player.js?v=3.3'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith('moner-janala-')||k.startsWith('mindweave-'))&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 // Do not cache configuration or admin pages; do not substitute player pages for admin URLs.
 if(u.pathname.endsWith('/config.js')||u.pathname.endsWith('/admin.html'))return;
 if(e.request.mode==='navigate'){
  if(u.pathname.endsWith('/')||u.pathname.endsWith('/index.html'))e.respondWith(fetch(e.request).catch(()=>caches.match('./index.html').then(r=>r||Response.error())));
  return;
 }
 // Versioned public scripts and CSS are cache-first, avoiding network round trips on repeat visits.
 if(u.searchParams.get('v')==='3.3')e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
