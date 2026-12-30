// newest copy when online, saved copy when offline
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.location.origin))return;
 e.respondWith(fetch(r.url,{cache:'no-cache'}).then(res=>{if(res.ok){const c=res.clone();caches.open('stage').then(x=>x.put(r.url.split('?')[0],c))}return res}).catch(()=>caches.match(r.url,{ignoreSearch:true})))});
