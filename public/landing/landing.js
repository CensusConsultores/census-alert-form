

// ── Héroe: demo en vivo que se repite
(()=>{const hx=document.querySelector('[data-hx]'),val=hx.querySelector('[data-val]'),ir=hx.querySelector('[data-ir]'),prog=hx.querySelector('[data-prog]'),bar=prog.querySelector('.barra2 i'),tt=hx.querySelector('[data-t]'),por=hx.querySelector('[data-portal]'),mini=hx.querySelector('[data-mini]'),av=hx.querySelector('[data-aviso2]');
 
 const NOM=['SRI · deudas','Supercías','SATJE','Fiscalía','IESS','ANT','ATM Guayaquil','SENAE','Municipios','Contraloría','OFAC','ONU','Unión Europea','Reino Unido','Banco Mundial','Prensa','PEP','SERCOP','MDT','Función Judicial'];
 const quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;const w=ms=>new Promise(r=>setTimeout(r,quieto?0:ms));
 async function ciclo(){val.textContent='';prog.classList.remove('on');mini.classList.remove('on','trabaja');av.classList.remove('on');bar.style.setProperty('--p','0%');tt.textContent='00:00';
  await w(700);for(const ch of '09xxxxxxxx'){val.textContent+=ch;await w(85)}
  await w(350);ir.classList.add('pulsa');await w(180);ir.classList.remove('pulsa');
  prog.classList.add('on');const T=2600,t0=performance.now();
  await new Promise(res=>{const f=n=>{const p=quieto?1:Math.min(1,(n-t0)/T);bar.style.setProperty('--p',(p*100)+'%');const s=Math.round(p*120);tt.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');por.textContent=NOM[Math.min(NOM.length-1,Math.floor(p*NOM.length))]+'  ✓';if(p<1)requestAnimationFrame(f);else res()};requestAnimationFrame(f)});
  por.textContent='Todos los portales consultados';await w(300);
  mini.classList.add('on');await w(2600);av.classList.add('on');await w(3800);ciclo()}
 new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();ciclo()}},{threshold:.3}).observe(hx);})();

const ROBOT="/landing/robot-4c32ff.webp";document.querySelectorAll('img[data-r]').forEach(i=>i.src=ROBOT);
const GRUPOS=[['Tributario','SRI · SENAE · Municipios','DEUDA','mal'],['Societario','Supercías · SEPS','SIN NOVEDAD','ok'],['Judicial','SATJE · Insolvencias','2 CAUSAS','mal'],['Penal','Fiscalía · Resoluciones COIP','LIMPIO','ok'],['Laboral','IESS · Ministerio del Trabajo','SIN MORA','ok'],['Tránsito','ANT · ATM Guayaquil','1 MULTA','mal'],['Listas','OFAC · ONU · UE · Reino Unido','LIMPIO','ok'],['Reputación','Prensa · PEP','LIMPIO','ok']];
const FILAS=[['SRI','Deudas tributarias','Deuda vigente','$12.150,00','r'],['SATJE','Causas judiciales','Causas registradas','2 causas','r'],['ANT','Multas nacionales','Multa pendiente','$330,50','r'],['Supercías','Ficha societaria','Sin participaciones','Sin registros','a'],['IESS','Mora patronal','Sin mora','Sin deudas',''],['Fiscalía','Noticias del delito','Sin novedades','Sin denuncias',''],['Función Judicial','Materia penal','Sin resoluciones','Sin procesos',''],['OFAC','Sanciones de EE.UU.','Sin coincidencias','—',''],['ONU','Lista consolidada','Sin coincidencias','—',''],['Prensa','Medios ecuatorianos','Sin menciones adversas','—','']];
const CAP=[['01 · LA CÉDULA','Empieza con <span>una cédula</span>','Escribe la cédula o el RUC de tu contraparte. Nada más.'],
 ['02 · LOS PORTALES','La consultamos en <span>más de 30 portales</span>','Todos a la vez, agrupados por lo que responden:'],
 ['03 · EL INFORME SE ARMA','La IA lee y <span>arma el informe</span>','Cada portal entrega su resultado; la IA lo lee, lo ordena y separa lo que importa de lo que no.'],
 ['04 · LISTO','Tu informe, <span>en 2 minutos</span>','Un PDF con lo que consta y lo que no se pudo verificar. Y desde hoy, la vigilamos cada madrugada.']];
const NP=32;
const hd=document.querySelector('[data-hd]'),marco=document.querySelector('.hd-esc'),cap=document.querySelector('[data-cap]'),ced=document.querySelector('[data-ced]'),orb=document.querySelector('[data-orb]'),gira=document.querySelector('[data-gira]'),hoja=document.querySelector('[data-hoja]'),tb=document.querySelector('[data-filas]'),rel=document.querySelector('[data-reloj]'),cta=document.querySelector('[data-cta]'),fl=document.querySelector('[data-flecha]'),pz=document.querySelector('[data-piensa]'),av=document.querySelector('[data-avance]'),pu=document.querySelector('[data-punta]'),ptx=document.querySelector('[data-pt]');
for(let i=0;i<NP;i++){const a=i/NP*Math.PI*2,p=document.createElement('span');p.className='pt';p.style.left=(50+50*Math.cos(a))+'%';p.style.top=(50+50*Math.sin(a))+'%';gira.appendChild(p)}
const pts=[...gira.children];
tb.innerHTML=FILAS.map(f=>`<tr class="${f[4]}"><td class="f"><b>${f[0]}</b><small>${f[1]}</small></td><td>${f[2]}</td><td>${f[3]}</td></tr>`).join('');
const filas=[...tb.children];
let fase=-1,encendidos=0;
function pintaCap(c,p2){if(c!==fase){fase=c;const [a,b,s]=CAP[c];cap.innerHTML=`<div class="entra"><div class="paso">${a}</div><h3>${b}</h3><p>${s}</p>${c===1?'<ul class="grupos">'+GRUPOS.map(g=>`<li class="${g[3]==='mal'?'mal':''}"><i>${g[3]==='mal'?'!':'✓'}</i><b>${g[0]}</b><small>${g[1]}</small><span class="res ${g[3]}">${g[2]}</span></li>`).join('')+'</ul>':''}</div>`}
  if(c===1){cap.querySelectorAll('.grupos li').forEach((li,i)=>li.classList.toggle('on',p2>=i/GRUPOS.length))}}
function cometa(i){const P=pts[i].getBoundingClientRect(),H=hoja.getBoundingClientRect(),E=marco.getBoundingClientRect();
  const x1=P.left+3-E.left,y1=P.top+3-E.top,x2=H.left+H.width/2-E.left,y2=H.top+H.height*.45-E.top;
  const ang=Math.atan2(y2-y1,x2-x1),len=Math.min(140,Math.hypot(x2-x1,y2-y1)*.5);
  const c=document.createElement('span');c.className='cometa';c.style.width=len+'px';c.style.left=(x1-len)+'px';c.style.top=y1+'px';c.style.transform=`rotate(${ang}rad)`;c.style.transformOrigin='100% 50%';
  marco.appendChild(c);
  const d=Math.hypot(x2-x1,y2-y1);c.animate([{transform:`translate(0,0) rotate(${ang}rad)`,opacity:1},{transform:`translate(${Math.cos(ang)*d}px,${Math.sin(ang)*d}px) rotate(${ang}rad)`,opacity:.9}],{duration:620,easing:'cubic-bezier(.5,0,.6,1)'}).onfinish=()=>{c.remove();hoja.classList.remove('recibe');void hoja.offsetWidth;hoja.classList.add('recibe')}}
function pinta(){const R=hd.getBoundingClientRect(),max=R.height-innerHeight,p=Math.max(0,Math.min(1,max>0?-R.top/max:0));
  const c=p<.14?0:p<.42?1:p<.8?2:3;const p2=(p-.14)/.28,p3=Math.max(0,Math.min(1,(p-.42)/.38));
  pintaCap(c,p2);document.body.classList.toggle('fase2',c===1);fl.style.opacity=p<.04?1:0;
  // cédula: escaneo en fase 1-2, se va en fase 3
  const esc=c===0?Math.min(1,p/.14):Math.max(0,Math.min(1,p2));ced.style.setProperty('--esc',(esc*110-5)+'%');ced.style.setProperty('--vis',p>.02&&p<.42?1:0);
  ced.style.opacity=p<.42?1:Math.max(0,1-(p-.42)*14);ced.style.transform=(matchMedia('(max-width:760px)').matches?'scale(.7) ':'')+(p<.42?'rotate(-2deg)':`translateY(-30px) scale(.85) rotate(0deg)`);
  // hoja + órbita + reloj
  const verHoja=c>=2;hoja.classList.toggle('on',verHoja);hoja.classList.toggle('trabaja',c===2);hoja.classList.toggle('vacia',c===2);pz.classList.toggle('on',c===2);const fr=Math.min(1,p3);av.style.strokeDashoffset=String(100-fr*100);const an=fr*Math.PI*2-Math.PI/2;pu.style.left=(50+46*Math.cos(an))+'%';pu.style.top=(50+46*Math.sin(an))+'%';pu.style.opacity=fr>0.005?1:0;hoja.classList.toggle('final',c===3);
  orb.style.opacity=0;rel.style.opacity=c===3?1:0;
  const seg=Math.round(p3*120);rel.firstChild.textContent=String(Math.floor(seg/60)).padStart(2,'0')+':'+String(seg%60).padStart(2,'0');rel.classList.toggle('fin',seg>=120);ptx.firstChild.textContent=rel.firstChild.textContent;
  // portales que disparan: uno por tramo
  const objetivo=c>=2?Math.floor(p3*NP):0;
  while(encendidos<objetivo){pts[encendidos].classList.add('on');encendidos++}
  while(encendidos>objetivo){encendidos--;pts[encendidos].classList.remove('on')}
  const nFilas=c===3?FILAS.length:Math.floor(p3*1.15*FILAS.length);filas.forEach((f,i)=>f.classList.toggle('on',i<nFilas));
  cta.classList.toggle('on',c===3)}
addEventListener('scroll',pinta,{passive:true});addEventListener('resize',pinta);pinta();
document.querySelectorAll('.vista button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.vista button').forEach(x=>x.setAttribute('aria-pressed',x===b));marco.classList.toggle('esc',b.dataset.v==='esc');marco.classList.toggle('cel',b.dataset.v==='cel');pinta()}));

;

const ICON_SRC="/landing/icon-src-d71506.webp";document.querySelectorAll('img[data-icon]').forEach(i=>i.src=ICON_SRC);
document.querySelectorAll('[data-anio]').forEach(e=>e.textContent=new Date().getFullYear());
const nav=document.querySelector('[data-nav]');const solida=()=>nav.classList.toggle('solida',scrollY>40);addEventListener('scroll',solida,{passive:true});solida();
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('ve')}),{threshold:.25});document.querySelectorAll('.foto').forEach(f=>io2.observe(f));

// ── Entrada de los elementos: una sola vez, al entrar en la ventana.
// Los que entran juntos aparecen en orden, uno tras otro.
(()=>{const raiz=document.documentElement;window.__rvListo=true;
 const SEL='.sec .kick,.sec .st,.sec .ss,.pq,.forma,.pc,.nota-p2,.reco>div,.faq__item,.cierre .acc';
 const els=[...document.querySelectorAll(SEL)];
 if(!('IntersectionObserver' in window)){raiz.classList.remove('rv-on');return;}
 const io=new IntersectionObserver((ents)=>{
   const nuevos=ents.filter(e=>e.isIntersecting).map(e=>e.target)
     .sort((a,b)=>a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);
   nuevos.forEach((el,i)=>{el.style.setProperty('--rv-d',Math.min(i*80,320)+'ms');el.classList.add('rv-vis');io.unobserve(el);});
 },{threshold:0,rootMargin:'0px 0px 8% 0px'});
 els.forEach(el=>io.observe(el));
})();

// ── Fondo de portales: pausado fuera de la vista.
(()=>{const f=document.querySelector('.portales-fondo');if(!f||!('IntersectionObserver' in window))return;
 new IntersectionObserver(([e])=>f.classList.toggle('quieto',!e.isIntersecting)).observe(f);})();

// ── Desplazamiento suave solo al pulsar enlaces a secciones de esta página.
document.addEventListener('click',(ev)=>{const a=ev.target.closest&&ev.target.closest('a[href^="#"],a[href^="/#"]');if(!a)return;
 const id=a.getAttribute('href').split('#')[1];const d=id&&document.getElementById(id);if(!d)return;
 ev.preventDefault();d.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});history.replaceState(null,'','#'+id);});

// ── Al recargar (o volver atrás), regresar a la misma sección y distancia, de golpe.
// El navegador lo hacía en píxeles antes de que la página se acomodara y caía en otro lado.
(()=>{const K='ca-pos';
 const secciones=()=>[...document.querySelectorAll('section[id]')];
 addEventListener('pagehide',()=>{let ref=null,top=0;for(const s of secciones()){const t=s.getBoundingClientRect().top+scrollY;if(t<=scrollY+1){ref=s;top=t;}}
   try{sessionStorage.setItem(K,JSON.stringify({id:ref?ref.id:'',dy:ref?scrollY-top:scrollY}))}catch(e){}});
 let tipo='navigate';try{tipo=performance.getEntriesByType('navigation')[0].type}catch(e){}
 let p=null;try{p=JSON.parse(sessionStorage.getItem(K)||'null')}catch(e){}
 if(location.hash){const d=document.getElementById(location.hash.slice(1));if(d)d.scrollIntoView();return;}
 if(!p||(tipo!=='reload'&&tipo!=='back_forward')){scrollTo(0,0);return;}
 let movio=false;['wheel','touchstart','keydown','mousedown'].forEach(t=>addEventListener(t,()=>{movio=true},{once:true,passive:true}));
 const ir=()=>{if(movio)return;const s=p.id&&document.getElementById(p.id);scrollTo({top:s?s.getBoundingClientRect().top+scrollY+p.dy:p.dy,behavior:'instant'})};
 ir();(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(ir);addEventListener('load',ir,{once:true});
})();

// ── Fondo de portales: en celular la sección es el doble de alta y las 13 filas
// quedaban muy separadas. Se repiten filas hasta la misma densidad que en pantalla grande.
(()=>{const g=document.querySelector('.portales-fondo .giro');if(!g)return;const base=[...g.children];
 const fs=parseFloat(getComputedStyle(g.querySelector('.pista-p span')).fontSize)||60;
 const objetivo=Math.min(48,Math.ceil(g.offsetHeight/(fs*1.6)));
 for(let i=0;g.children.length<objetivo;i++)g.appendChild(base[i%base.length].cloneNode(true));})();

// ── Preguntas frecuentes: apertura y cierre suaves (altura + fundido de la respuesta).
(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 document.querySelectorAll('.faq details').forEach(d=>{const s=d.querySelector('summary');if(!s)return;let an=null;
  const fin=()=>{d.classList.remove('anima','cierra');d.style.height='';an=null;};
  s.addEventListener('click',e=>{e.preventDefault();
   const desde=d.offsetHeight;if(an){an.cancel();}
   if(!d.open||d.classList.contains('cierra')){
     d.classList.remove('cierra');d.open=true;const hasta=d.scrollHeight+ (d.offsetHeight-d.clientHeight);
     d.classList.add('anima');
     an=d.animate([{height:desde+'px'},{height:hasta+'px'}],{duration:380,easing:'cubic-bezier(.2,.8,.2,1)'});
     const r=[...d.children].filter(x=>x!==s);r.forEach(x=>x.animate([{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],{duration:380,delay:60,easing:'ease-out',fill:'backwards'}));
     an.onfinish=fin;an.oncancel=null;
   }else{
     d.classList.add('anima','cierra');
     const cs=getComputedStyle(d);const hasta=s.offsetHeight+parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom)+parseFloat(cs.borderBottomWidth||0);
     an=d.animate([{height:desde+'px'},{height:hasta+'px'}],{duration:280,easing:'cubic-bezier(.4,0,.2,1)'});
     an.onfinish=()=>{d.open=false;fin();};
   }
  });
 });
})();
