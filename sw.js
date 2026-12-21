/* Lettres : le site s'ouvre aussi sans internet */
const C='lettres-v6';
const BASE=['./','index.html','livres/','livres/manifest.json','livres/icon-192.png','livres/icon-512.png','lib/pdf.min.js','lib/pdf.worker.min.js','manifest.json','icon-192.png','icon-512.png'];
/* la reconnaissance du texte (PDF scannés) : gardée aussi, pour marcher sans internet */
const OCR=['lib/pdf-lib.min.js','lib/tess/tesseract.min.js','lib/tess/worker.min.js','lib/tess/tesseract-core-lstm.wasm.js','lib/tess/tesseract-core-simd-lstm.wasm.js','lib/tess/lang/fra.traineddata.gz','lib/tess/lang/lat.traineddata.gz','lib/tess/lang/grc.traineddata.gz'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(BASE).then(()=>c.addAll(OCR).catch(()=>{}))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  /* les données (GitHub) sont gérées par la page elle-même */
  if(u.hostname.endsWith('githubusercontent.com')||u.hostname==='api.github.com')return;
  const same=u.origin===location.origin,font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!same&&!font)return;
  const page=r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html');
  if(page){/* la page : toujours la plus récente si internet, sinon la copie */
    const key=/\/livres\/?(index\.html)?$/.test(u.pathname)?'livres/':'index.html';
    e.respondWith(fetch(r).then(res=>{const k=res.clone();caches.open(C).then(c=>c.put(key,k));return res}).catch(()=>caches.match(key)));return}
  /* le reste (outils, polices) : la copie d'abord */
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const k=res.clone();caches.open(C).then(c=>c.put(r,k))}return res})))});
