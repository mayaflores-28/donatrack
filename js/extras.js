/* DonaTrack | extras.js — contadores, validación del formulario de contacto y menú sticky */
(function(){'use strict';
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('[data-count]').forEach(el=>{const t=+el.dataset.count,suf=el.dataset.suf||'';
 const set=v=>el.textContent=v+suf; if(rm){set(t);return;}
 const io=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;io.disconnect();let s=null;
  const step=ts=>{s=s||ts;const p=Math.min((ts-s)/1200,1);set(Math.round(t*p));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)});io.observe(el);});
const f=document.getElementById('contactForm');if(!f)return;
const chk=(id,eid,msg,ok)=>{const i=document.getElementById(id),e=document.getElementById(eid),v=i.value.trim();
 const bad=!v||(ok&&!ok(v));e.textContent=bad?msg:'';i.setAttribute('aria-invalid',bad);return !bad;};
f.addEventListener('submit',e=>{e.preventDefault();
 const a=chk('cNom','eNom','Ingresa tu nombre completo.'),
 b=chk('cMail','eMail','Ingresa un correo válido, por ejemplo nombre@correo.com.',v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)),
 c=chk('cMsg','eMsg','Escribe tu mensaje.');
 const ok=document.getElementById('cOk');
 if(a&&b&&c){ok.hidden=false;f.reset();ok.focus&&ok.setAttribute('tabindex','-1');ok.focus();}else{ok.hidden=true;f.querySelector('[aria-invalid="true"]').focus();}});
})();
