// Published only at the public game's own directory. No wildcard caching.
'use strict'
const hashes={"assets/brush.woff": "8e1ee1559080b0bd7747bed034c3177b0985e8046dcf9daf3f38ad20aeda2be3", "assets/card0.webp": "0a9107cb6439507f2733589a1d9b5f53fbb54dca92faafe517af52170256f06f", "assets/card1.webp": "182c208d3e9af80f653589e292185f6bde946619d02010291491e11b042c26f5", "assets/card10.webp": "4a8313a813857944406bcc03c6abf3e3b3485bf5e4f71c4b7d8a3074df58dc48", "assets/card11.webp": "d10ad181c9f053b3f354253c38c737b599ffe9d4b2cd7647509630c246b4d472", "assets/card12.webp": "6950f6ce9ab43431c9229ae03f83ac601ee4d45bf37bd550cc4ca45b43f7f117", "assets/card13.webp": "2fecf9521957b03b1290c3a1add08cfa3e7582adefd732d47d85293eec1c66e0", "assets/card14.webp": "fc08fd778429702a8e4b9071cea657b488a98351866ff05206334642f309a151", "assets/card15.webp": "2374ac24a2295ce7bb4b49714cad7743606a1df9ae46cd5eedd376554053155c", "assets/card16.webp": "4b6ff43f874abb58312ebe7f91a0196bafb23d314a03e28acab237bd582914ef", "assets/card17.webp": "be5836ee457d1d9073eef5edad2e6600e532c5650d05630faca6eb6629f1dccf", "assets/card18.webp": "e1f681111609cac85e22a30b01741e02f0a59f80e634bcbc1007938e43c1d9dc", "assets/card19.webp": "4f337704cbd13a0af7009de31de5c89655a5840af8cbeb935a0b08bf4bb62741", "assets/card2.webp": "444ded192219aa2a41411c0b9e1d7a34f894fb052a341a6c60e916921e4ba0d0", "assets/card20.webp": "8f020ce411978b8fa969416bf7ce94a38b965f5ddf4b043566b89bfcd115fc38", "assets/card21.webp": "65e7baf94823af7b6a8c9bfaee8ab748f6467a032fce2f9dcf28d695ceaf4f7d", "assets/card3.webp": "f18fe02e299e02dff04e91c04135da9596b2eada697a38873ee8abef01327547", "assets/card4.webp": "474c6e5378fce4ef5729b484c66b7d5acfbbd8207f8cd3bf61efbc84ebc96edf", "assets/card5.webp": "0c97fe79638a9637420734e2d7fd41429abc89f6b8420aa411899de7112a3087", "assets/card6.webp": "06b50273660e74f6848cdeca4ddea7285e34dd10f6af9fbeb4927ea5cb4bdeb1", "assets/card7.webp": "6ab87e47a4f084067c06cb25db588d23ce267c511243d521bf10f02e2139aff5", "assets/card8.webp": "39fdffdb0f328ae8305e145bd1b1d9ee19d8c945f02d799a145f0e323c05400c", "assets/card9.webp": "72b62c40074fb565df332027574441117f9dda9d672e6fb469c54fe0c510adbd", "assets/choir.webp": "56decccfb168b85bea1b1148283f0834e136ac3479f00095656ad4105fe2113e", "assets/dao.webp": "680f3ec663d422b8ed95d01594a60b1e19577264f49004b1162a949dc9c9dc05", "assets/egypt.webp": "a416e7053281fbf09c1c8007e92ebbfd0d1e4c672636b27b6f933c8e544856ad", "assets/greek.webp": "cea07f2fa795559f138df2e6a0237a0fb1cfb99a483b9d3acf5139f96c0cf0d5", "assets/look-alien.webp": "f0487d0b4b9a359b4e3092f5b85a9ea002c68946b82da433607f0abb33dbdcea", "assets/look-female.webp": "d6842d49caa1035126d954c28b513f6b44d659351823f46c2f533ecaa70859f7", "assets/look-fox.webp": "d400d17573e77d6d6ddea9aa98093ca2104633117b6b4b9aeb074df3db2a3086", "assets/look-frost.webp": "413815cbfabcaf6d65ea62c5fc6ce7c8fd458d18ab54db8aece00760860c0d68", "assets/look-lumi.webp": "ea443d721664ee306982c80fc4c4dc68aad2f9de100f38082d70c29d45d3b18c", "assets/look-male.webp": "c34d84525e6c2a004483bb280fed6762382d32ea0a4718a7109a9baa42cc0d60", "assets/look-momo.webp": "fa6b02089814d48d2b65e3014386fb11ed076b57f8c36b915c19a95ffb0316a4", "assets/look-orbit.webp": "e834021b1c6b1673a6698995e99ab91244ef8961eed93933c2c7cb48f42004c5", "assets/look-phoenix.webp": "105cdb645ca9a44cc023116946605a8ff3992d17122aca4a23b6bf03d4c6fbd0", "assets/look-pip.webp": "f0fd032dff04499a83caedccec8ab519bab0cbed555f398e70839f04eed84630", "assets/lotus.webp": "7dcb655b387cb62b83d0ba107e5548a5c5bae815ba0377381afc69af461de05f", "assets/tarot.webp": "bd15eaca75e6f0a653cabea1b1cc67fe9739c14cfcbc729862ce1589a2e8787d", "mesh_Palace-f6cb2f7a7d.json": "f6cb2f7a7d0fa89d70c28287411f5f6d397a0e03731ad96b98f080866b8e8efa", "mesh_Seal0-a59161ca1b.json": "a59161ca1b41b0cd307945492ad0c9eaccc2b60330279f703e045b8710f32ce7", "mesh_Seal1-8e1fb7c036.json": "8e1fb7c0366fce005fef1e6d67efc62a7c6bb7833fb371814db289cf0c0ee5e8", "mesh_Seal2-1dd71d4c9a.json": "1dd71d4c9afe385f0f52fb5ebc38579260eb8f25b30f7b433668600aa437d502", "mesh_Seal3-7a31ad518d.json": "7a31ad518d8a94c2704b571d15c924bfd33e5f91982c50c1806188b3945137da", "mesh_Seal4-24436aa899.json": "24436aa899b349237024a6ab2636f6b836ff65a9c2506f9c24a62c7320c2ab67", "mesh_Seal5-358f0551d2.json": "358f0551d2e5dc85d128dc98f8b49e9b1b8264867af5fad50ccfdfc70e185986", "mesh_Toy1-a83d28707f.json": "a83d28707f3090e740c5dfecb9d0a2be8320737f290256ae5e9e9800de6d355b", "mesh_Toy2-13b9cde958.json": "13b9cde958fa4d01683883421f22d996430c7ac764a233859ade0030bc951559", "mesh_Toy3-487eb37392.json": "487eb373922d28d99c9382c1ced5ac7adf10812965ba2e103f6775be74982942", "mesh_Toy4-8c46e61181.json": "8c46e61181ba55a4fcc0cdfa813ddafe115b24c8db4966058a3edf64f2f5dcad", "mesh_Toy5-22663bb869.json": "22663bb869d375e444768df19f75c6c7a8538d8d265e8ff85855d4d788e174ec", "mesh_Toy6-b2cbe912be.json": "b2cbe912be0cc17a46069d79b9b233eadd8be5c5515236a2e1896e6a8d1dec2c", "mesh_Tree-47930ed163.json": "47930ed16392f54c6f34abf3a4c37f2947704ab0c9f6b93086b85b6470efe9ac", "mesh_W-774978cfc6.json": "774978cfc67e0962963f2752a76d4a8b3c8247e4593f63c1a2fe74f8db894ee1", "mesh_echo-c8b224edf3.json": "c8b224edf3bbd7f53236b8edb5ad144b34de9bc8289a64affbed1455ea63bb85", "mesh_ember-318b68f6c3.json": "318b68f6c348cbcb53141164342c879267ffbe529b1a941bc8d4f78a32a20fbe", "mesh_lune-daeeff0d92.json": "daeeff0d921d6e12f2e25efd0ca1155b150cee05a2c1f097ce2b61781ebe57dc", "mesh_nova-bf468acdd4.json": "bf468acdd46170c9964c5d05414d2c50017b540f59ce17f1af5133d74969ee81", "mesh_pulse-5ad63c1f3d.json": "5ad63c1f3d51694f65421c0f634dc3d7d522405df890118f57526a0890c6d8af", "mesh_velvet-f337977d8e.json": "f337977d8e0ad838b81e6703e30282929cb6327d7f05d375b5718f6919038d79", "relay-75edc7f9be.js": "75edc7f9be6a86d5ed6e6dcb76037df682b289fa5db2cd2d927a61608f95b546", "scene-32a4d11996.css": "32a4d11996923b2cd89274aed4d2e1803ea2956447b1f5c7e51a50c484a3ab34", "travel-1d9a165c9f.js": "1d9a165c9f9d424c6eb9e61de43d2c1594a1efe128512c7ce738231f96ab516a", "vendor/qrcode.js": "79ec86f82856005b1c887905cfccfcfbec3821ca61c7fd5a952faa5f778f791c", "vendor/three.min.js": "170c6789f43217c96b3170f4b42fafe135de7f7cd48497a4218f9757ee1d49fa", "index.html": "7980631b1b6e71d4fd04167ca5a66798215d08151e029a552c1283e03f907c28"}
const base=self.registration.scope
const prefix='midnight-pack:'+new URL(base).pathname+':'
const edition="df41c65cc963adb2"
const current=prefix+edition
const files=Object.keys(hashes)
const href=path=>new URL(path,base).href
const marker=href('.complete')
const tab=href('index.html')
let building=null

self.addEventListener('install',ev=>ev.waitUntil(self.skipWaiting()))
self.addEventListener('activate',ev=>ev.waitUntil(self.clients.claim()))

async function matches(path,data){
 if(!data||data.status!==200)return false
 const digest=await crypto.subtle.digest('SHA-256',await data.clone().arrayBuffer())
 return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')===hashes[path]
}
async function verified(path,previous) {
 // After a WeChat cache eviction the previous offline edition often still
 // contains all the large art and models. Trust only this release's digest.
 if(previous){
   const old=await previous.match(href(path),{ignoreVary:true}).catch(()=>null)
   if(old&&await matches(path,old).catch(()=>false))return old
 }
 const limit=new AbortController()
 const timer=setTimeout(()=>limit.abort(),24000)
 try{
  const get=async mode=>{
   const data=await fetch(path==='index.html'?base:href(path),{
      mode:'same-origin',credentials:'omit',redirect:'error',cache:mode,
      signal:limit.signal,priority:'low'
   })
   return await matches(path,data)?data:null
  }
  // Reuse the initial HTTP cache, but never commit an HTML error page as a model.
  const first=await get('force-cache').catch(()=>null)
  const data=first||(!limit.signal.aborted&&await get('reload'))
  if(!data)throw Error('edition')
  return data
 }finally{clearTimeout(timer)}
}

async function pack(parallel){
 const cache=await caches.open(current)
 const entries=new Set((await cache.keys()).map(k=>k.url))
 const remaining=files.filter(path=>!entries.has(href(path)))
 let n=files.length-remaining.length
 if(!remaining.length&&entries.has(marker))return
 if(entries.has(marker))await cache.delete(marker)
 let previous
 for(const key of (await caches.keys()).reverse()){
   if(!key.startsWith(prefix)||key===current)continue
   const older=await caches.open(key)
   if(await older.match(marker)){previous=older;break}
 }
 let failed=false
 async function next(){
  while(!failed&&remaining.length){
   const path=remaining.shift()
   try{
    await cache.put(href(path),await verified(path,previous))
    n++
    if(n%3===0||n===files.length)await status('packing',n)
   }catch{failed=true}
  }
 }
 await Promise.all(Array.from({length:parallel},next))
 if(failed||n!==files.length)throw Error('incomplete')
 await cache.put(marker,new Response(edition))
 // Keep the last good installation usable throughout a failed or interrupted upgrade.
 if((await caches.keys()).filter(k=>k.startsWith(prefix)).at(-1)===current){
  for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==current)await caches.delete(name)
 }
}
async function status(state,count=0){
 const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true})
 for(const client of windows)if(client.url.startsWith(base))client.postMessage({type:'MR_PACK',edition,state,count,total:files.length})
}
self.addEventListener('message',ev=>{
 if(!ev.source?.url.startsWith(base))return
 if(ev.data?.type==='MR_CHECK'){
   ev.waitUntil((async()=>{
     const done=ev.data.edition===edition&&await caches.match(marker,{cacheName:current})
     ev.source.postMessage({type:'MR_PACK',edition:ev.data.edition,
       state:done?'ready':'manual',count:done?files.length:0,total:files.length})
   })())
   return
 }
 if(ev.data?.type!=='MR_PREPARE')return
 if(ev.data.edition!==edition){
  ev.source.postMessage({type:'MR_PACK',edition:ev.data.edition,state:'outdated'})
  return
 }
 const parallel=[1,2,3].includes(ev.data.parallel)?ev.data.parallel:2
 if(!building)building=pack(parallel).then(()=>status('ready',files.length),()=>status('partial')).finally(()=>{building=null})
 ev.waitUntil(building)
})

async function stored(key){
 const names=(await caches.keys()).filter(k=>k.startsWith(prefix)).reverse()
 for(const name of names){
  const cache=await caches.open(name)
  if(!await cache.match(marker))continue
  const hit=await cache.match(key,{ignoreVary:true})
  if(hit)return hit
 }
}
async function enter(req){
 const limit=new AbortController()
 const previous=await stored(tab).catch(()=>null)
 if(previous&&self.navigator.onLine===false)return previous
 const timer=previous&&setTimeout(()=>limit.abort(),3500)
 try{
  const fresh=await fetch(req,{cache:'no-cache',signal:limit.signal})
  if(fresh.ok&&fresh.headers.get('content-type')?.includes('text/html'))return fresh
  return previous||fresh
 }catch{ return previous||Response.error() }
 finally{clearTimeout(timer)}
}
self.addEventListener('fetch',ev=>{
 const r=ev.request
 if(r.method!=='GET'||!r.url.startsWith(base)||r.headers.has('Range'))return
 const u=new URL(r.url)
 u.hash=''
 if(r.mode==='navigate'){
   u.search=''
   if(u.href===base||u.href===tab)ev.respondWith(enter(r))
 }else if(u.href!==marker&&!u.search){
   // Older HTML may be the last complete pack. Match its exact hashed URLs too.
   ev.respondWith(stored(u.href).catch(()=>null).then(data=>data||fetch(r)))
 }
})
