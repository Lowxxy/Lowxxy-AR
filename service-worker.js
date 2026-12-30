/* LOWXXY AR V268 shortened terms notice + original install guide + single-shirt four-press cycle + conveyor pickup recovery + printer stability + original animated TV welcome + Fast Start: small AR shell, immutable assets on demand,
   latest workshop only when requested. */
const CACHE_NAME='lowxxy-ar-v369-reel-fast';
const SCOPE=new URL(self.registration.scope);
const local=path=>new URL(path,SCOPE).href;
const CORE=[
 'index.html','collection.html','selfie.html','preview.html','legal.html','manifest.webmanifest',
 'assets/chainmail.webp','assets/popart.webp','assets/grounded-gains.webp','assets/hang.webp',
 'assets/lowxxy-wordmark.png?v=239','assets/back-button.png?v=240',
 'icons/lowxxy-logo-white.png','icons/lowxxy-character-192.png?v=278','icons/lowxxy-character-512.png?v=278'
].map(local);
const WARM=[
 'assets/targets.mind?v=239','assets/pop-art.glb?v=239','assets/grounded-gains.glb?v=239','assets/hang-v77.glb?v=239',
 'assets/lowxxy-crown.png?v=239','assets/Lowxxy_Shoulder.glb',
 'https://esm.sh/three@0.180.0','https://esm.sh/three@0.180.0/examples/jsm/loaders/GLTFLoader.js',
 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/+esm',
 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task'
].map(local);
const pageNames=new Set(['index.html','collection.html','selfie.html','preview.html','playground.html','reel-run.html','legal.html']);
function pageName(url){
 if(url.origin!==SCOPE.origin||!url.pathname.startsWith(SCOPE.pathname))return null;
 const path=url.pathname.slice(SCOPE.pathname.length);
 return path===''?'index.html':pageNames.has(path)?path:null
}
function isStatic(url){
 return url.origin===SCOPE.origin&&url.pathname.startsWith(SCOPE.pathname)&&/^(assets|icons)\//.test(url.pathname.slice(SCOPE.pathname.length))
}
function pinnedDependency(url){
 return (url.origin==='https://aframe.io'&&url.pathname==='/releases/1.5.0/aframe.min.js')||
 (url.origin==='https://cdn.jsdelivr.net'&&(
   url.pathname.startsWith('/npm/mind-ar@1.2.5/')||
   url.pathname.startsWith('/npm/aframe-extras@7.5.4/')||
   url.pathname.startsWith('/npm/@mediapipe/tasks-vision@0.10.35/')))||
 (url.origin==='https://esm.sh'&&(/^\/three@0\.180\.0(?:\/|$)/.test(url.pathname)))||
 (url.origin==='https://storage.googleapis.com'&&url.pathname==='/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task')
}
function good(response){return !!response&&(response.ok||response.type==='opaque')&&response.status!==206}
async function store(cache,key,response){if(good(response)){try{await cache.put(key,response.clone())}catch(e){/* storage quota/private mode: network remains usable */}}return response}
async function fetchStored(cache,request,key,options={}){
 const response=await fetch(request,options);
 return store(cache,key,response);
}
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE_NAME);
  // Only require the AR entry; do not make a missing optional image prevent installs.
  const root=await fetch(local('index.html'),{cache:'reload'});if(!root.ok)throw new Error('AR entry unavailable');
  await cache.put(local('index.html'),root);
  await Promise.allSettled(CORE.filter(u=>u!==local('index.html')).map(async url=>{const r=await fetch(url,{cache:'reload'});if(r.ok)await cache.put(url,r)}));
  await self.skipWaiting()
 })())
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  const old=keys.filter(key=>key.startsWith('lowxxy-ar-')&&key!==CACHE_NAME),fresh=await caches.open(CACHE_NAME);
  for(const name of old){try{const prev=await caches.open(name);for(const url of WARM){if(await fresh.match(url))continue;const hit=await prev.match(url);if(hit)await fresh.put(url,hit)}}catch(e){/* cache quota: AR can fetch normally */}}
  await Promise.all(old.map(key=>caches.delete(key)));
  await self.clients.claim()
 })())
});
const REEL_PAGE=local('reel-run.html?v=283'),REEL_ASSET=local('assets/reel-run-v283.bin');
const reelRequests=new Map();
async function reelResource(key){
 let cache=await caches.open(CACHE_NAME),hit=await cache.match(key);if(hit)return hit;
 let flight=reelRequests.get(key);
 if(!flight){flight=(async()=>{
   const r=await fetch(key,{cache:'default',credentials:'same-origin'});
   if(r.ok){try{await cache.put(key,r.clone())}catch(e){}}
   return r;
 })().finally(()=>reelRequests.delete(key));reelRequests.set(key,flight)}
 return (await flight).clone();
}
let reelWarming=null;
let warming=null;
self.addEventListener('message',event=>{
 if(event.data?.type==='LOWXXY_WARM_REEL'){
  // only playground clients request this, after their hub is visible and idle.
  if(!event.source?.url||pageName(new URL(event.source.url))!=='playground.html')return;
  if(!reelWarming)reelWarming=(async()=>{try{await reelResource(REEL_PAGE);await reelResource(REEL_ASSET)}catch(e){}})().finally(()=>reelWarming=null);
  event.waitUntil(reelWarming);return;
 }
 if(event.data?.type!=='LOWXXY_WARM_AR')return;
 if(!warming)warming=(async()=>{
   const cache=await caches.open(CACHE_NAME);
   // Sequential, low priority and never a game request. Request each only if missing.
   for(const url of WARM){
    try{if(!await cache.match(url))await fetchStored(cache,new Request(url,{mode:'cors',credentials:'same-origin'}),url,{priority:'low'})}catch(e){}
   }
 })().finally(()=>warming=null);
 event.waitUntil(warming)
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||request.headers.has('range'))return;
 const url=new URL(request.url),name=pageName(url),page=name&&request.mode==='navigate',manifest=url.origin===SCOPE.origin&&url.pathname===new URL('manifest.webmanifest',SCOPE).pathname,staticAsset=manifest||isStatic(url)||pinnedDependency(url);
 if(url.href===REEL_ASSET||page&&name==='reel-run.html'&&url.searchParams.get('v')==='283'){
  event.respondWith(reelResource(url.href===REEL_ASSET?REEL_ASSET:REEL_PAGE).catch(()=>new Response('Reel Run is not available offline yet. Reconnect and try again.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})));return
 }
 if(!page&&!staticAsset)return; // no shop/Instagram/PeerJS interception
 const key=page?local(name):manifest?local('manifest.webmanifest'):request;
 const cachePromise=caches.open(CACHE_NAME);
 if((name==='playground.html'||name==='reel-run.html'||name==='legal.html')&&page){
  event.respondWith((async()=>{
   const cache=await cachePromise;
   try{
    // No workshop fetch until its navigation. Always prefer deployed version.
    const response=await fetch(request,{cache:'no-store'});
    if(response.ok){event.waitUntil(store(cache,key,response));return response}
    return await cache.match(key)||response;
   }catch(e){return await cache.match(key)||new Response(name==='legal.html'?'Legal information is not cached yet. Connect to the internet and try again.':(name==='reel-run.html'?'Reel Run is not cached yet. Connect to the internet and try again.':'The workshop is not cached yet. Connect to the internet and try again.'),{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}
  })());return
 }
 if(page){
  // Serve the cached page instantly, then refresh for the next navigation.
  const network=cachePromise.then(cache=>fetchStored(cache,request,key,{cache:'no-store'})).catch(()=>null);
  event.waitUntil(network.then(()=>{}));
  event.respondWith((async()=>{
   const cache=await cachePromise,cached=await cache.match(key);
   if(cached)return cached;
   return await network||new Response('Offline. Reconnect and try again.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})
  })());return
 }
 // Versioned GLBs, image targets, JS libraries, WASM and thumbnails are stable
 // during this release and should work from cache without a network round-trip.
 event.respondWith((async()=>{
  const cache=await cachePromise,hit=await cache.match(key);if(hit)return hit;
  const response=await fetch(request);event.waitUntil(store(cache,key,response));return response
 })())
});
