const CACHE='treino-ab-v7';
const APP_SHELL=[
'./',
'./manifest.json',
'./treino-a-poster-8.webp?v=7',
'./treino-b-poster-8.webp?v=7',
'./icon-180.png',
'./icon-192.png',
'./icon-512.png'
];
const HOME_URL=new URL('./',self.registration.scope).href;
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(APP_SHELL);await self.skipWaiting()})())});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{const names=await caches.keys();await Promise.all(names.filter(n=>n.startsWith('treino-ab-')&&n!==CACHE).map(n=>caches.delete(n)));await self.clients.claim()})())});
self.addEventListener('fetch',event=>{
const request=event.request;if(request.method!=='GET')return;
const url=new URL(request.url);if(url.origin!==self.location.origin)return;
if(request.mode==='navigate'){event.respondWith((async()=>{try{const response=await fetch(request,{cache:'no-store'});if(response.ok){const cache=await caches.open(CACHE);await cache.put(request,response.clone())}return response}catch(e){const cache=await caches.open(CACHE);return (await cache.match(request))||(await cache.match(HOME_URL))}})());return}
event.respondWith((async()=>{const cache=await caches.open(CACHE);const cached=await cache.match(request);if(cached)return cached;try{const response=await fetch(request);if(response.ok)await cache.put(request,response.clone());return response}catch(e){return Response.error()}})());
});