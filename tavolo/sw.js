// Il Manuale da tavolo si è spostato su https://moebius85-tech.github.io/DEMIOURGOS-tavolo/ : questo service worker si cancella da solo.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tavolo-')).map(x=>caches.delete(x)))).then(()=>self.registration.unregister())));
