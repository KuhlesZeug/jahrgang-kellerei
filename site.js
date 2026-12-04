/* Marken der Kellerei aus der Spielwelt rechnen */
WELT.EMB.falke_blut='bilder/e_falke.png';
document.querySelectorAll('[data-logo]').forEach(el=>{const k=el.dataset.logo,w=+el.dataset.w||300,inv=!!el.dataset.inv;
 el.innerHTML=k==='medaille'?WELT.falkenrath(w,inv?{bg:'none',ink:'#efe6d6'}:{}):k==='hoch'?WELT.falkenrathHoch(w,inv?{ink:'#efe6d6'}:{}):WELT.falkenrathWort(w,inv?{ink:'#efe6d6',akz:'#d9c08a'}:{})});
/* Rahmen der Einladungskarte aus dem Flechtband */
document.querySelectorAll('[data-rahmen]').forEach(el=>{el.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none"><rect x=".5" y=".5" width="99" height="99" fill="none" stroke="currentColor" stroke-width=".3" vector-effect="non-scaling-stroke"/><rect x="2" y="2" width="96" height="96" fill="none" stroke="currentColor" stroke-width=".15" vector-effect="non-scaling-stroke"/></svg>'});
/* Kopfzeile: über dem Startbild durchsichtig, danach fest */
const k=document.querySelector(".kopf"),held=document.querySelector(".held");if(!held)k.classList.add("fest");
const set=()=>k.classList.toggle('fest',!held||window.scrollY>held.offsetHeight-90);set();addEventListener('scroll',set,{passive:true});
/* Startbild: Fortschritt beim Scrollen. p = 0 ganz oben, 1 wenn die Bühne fertig aufgebaut ist */
(()=>{const h=document.querySelector('.held');if(!h||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const r=document.documentElement;let f=0;
const upd=()=>{f=0;const weg=h.offsetHeight-innerHeight,p=Math.min(1,Math.max(0,scrollY/(weg*.7||1))),t=Math.min(1,Math.max(0,(p-.12)/.5));
h.style.setProperty('--p',p.toFixed(3));h.style.setProperty('--t',t.toFixed(3));r.style.setProperty('--t',t.toFixed(3))};
upd();addEventListener('scroll',()=>{if(!f){f=1;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd)})();
