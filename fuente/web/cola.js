function campo([k,n,t,o]){const v=bor[k],id='f-'+k;
if(t==='s'&&o===SN)return`<div class="campo"><span>${n}</span><div class="seg">${[...SN,['','—']].map(a=>`<button type="button" data-sn="${k}:${a[0]}" aria-pressed="${(v||'')===a[0]}" aria-label="${n}: ${a[1]==='—'?'Sin dato':a[1]}">${a[1]}</button>`).join('')}</div></div>`;
if(t==='s')return`<label class="campo ancho"><span>${n}</span><select id="${id}"><option value="">Sin dato</option>${o.map(a=>`<option value="${a[0]}" ${v===a[0]?'selected':''}>${a[1]}</option>`).join('')}</select></label>`;
if(t==='a')return`<label class="campo ancho"><span>${n}</span><textarea id="${id}" rows="4" placeholder="${esc(o||'')}">${esc(v)}</textarea></label>`;
if(t==='m')return`<label class="campo ancho"><span>${n}</span><input id="${id}" value="${esc(v)}" placeholder="-24.7859, -65.4117"><small id="mapest"></small></label>`;
const ph=k==='fotProy'?nf(S.fot,2):k==='venta'?nf(S.venta):t==='n'?'':o||'';return`<label class="campo ${t==='n'?'':'ancho'}"><span>${n}</span><input id="${id}" placeholder="${ph}" ${t==='n'?'inputmode="decimal"':''} ${t==='b'?'list="barrios"':''} value="${esc(t==='n'&&typeof v==='number'?String(v).replace('.',','):v)}">${t==='b'?`<datalist id="barrios">${listaZonas().map(b=>`<option>${esc(b)}</option>`).join('')}</datalist>`:''}</label>`}
function vivo(){const r=ev(bor),me=$('#mapest'),mc=coords(bor.mapa);
if(me)me.textContent=!bor.mapa?'En Google Maps, mantené apretado el lote (o clic derecho en la compu) y copiá los números que aparecen.':mc?(enSalta(mc)?'Ubicación reconocida.':'Ubicación reconocida, pero queda fuera de Salta.'):esMaps(bor.mapa)?'El link sirve para abrir el mapa. Para el satélite y lo cercano hacen falta las coordenadas.':'No reconozco la ubicación: pegá las coordenadas o un link de Google Maps.';
const ms=$('#f-muni');if(ms&&!bor.muni){const z=muniZona(bor.barrio);ms.options[0].textContent=z&&z!=='verificar'?MUNI[z]+' (según la zona)':'Sin confirmar'}
$('#vivoc').innerHTML=`<div class="fila entre" style="margin-bottom:6px"><b>${r.cat==='veto'?'Restricción Excluyente':r.score===null?'Sin Puntaje Todavía':'Puntaje '+nf(r.score,1)}</b><small>Cobertura ${r.cob}%</small></div>${barra(r.cob)}`;
}
const sinT=t=>plano(t);
function pintaLista(){const t=sinT(q),max=num(t),esN=/^[\d.,\s]+$/.test(t)&&max;const a=todos().filter(d=>!t||(esN?d.precio<=max:sinT([d.nombre,d.barrio,MUNI[muniDe(d)],d.direccion,d.usoPret,d.distrito].join(' ')).includes(t)));
if(!todos().length){$('#lista').innerHTML=VACIO.replace('class="pad"','');return}$('#lista').innerHTML=a.map(d=>{const r=ev(d);return`<div class="carta"><button class="item" data-ver="${esc(d.id)}">${aro(r)}<span><h3>${esc(d.nombre)}</h3><small>${esc(d.barrio||'Sin zona')} · ${nf(d.sup)} m²</small><b>${usd(d.precio)}</b></span>${ic('ir')}</button><div class="fila entre" style="margin-top:12px">${chipCat(r)}<button data-marca="${esc(d.id)}" aria-pressed="${marc.includes(d.id)}" class="chip ${marc.includes(d.id)?'v':''}" style="min-height:40px">${marc.includes(d.id)?'✓ Comparando':'Comparar'}</button></div></div>`}).join('')||'<div class="carta"><p>Ningún terreno coincide con la búsqueda.</p></div>'}
function pintaComps(){const c=comps().sort((a,b)=>a.precio/a.m2-b.precio/b.m2),p=c.map(x=>x.precio/x.m2);$('#ccif').innerHTML=[[nf(c.length),'Avisos'],[p.length?'USD '+nf(Motor.mediana(p),1):'—','Mediana Por m²']].map(a=>`<div style="background:var(--carta)"><b>${a[0]}</b><small>${a[1]}</small></div>`).join('');
const zs=[...new Map([...ZONAS.filter(z=>z[3]).map(z=>z[0]),...c.map(x=>x.barrio)].map(b=>[plano(b),b]).reverse()).values()].reverse();
$('#czona').innerHTML=zs.map(z=>{const n=c.filter(x=>plano(x.barrio)===plano(z)).length;return`<div class="dim"><div class="cab"><span>${esc(z)}</span><span>${n}</span></div>${barra(Math.min(100,n/6*100))}<small>${n>=6?'Alcanza para comparar':n>=3?'Alcanza lo mínimo; lo ideal son 6':n?`Faltan ${3-n} para el mínimo`:'Faltan 3 para empezar a comparar'}</small></div>`}).join('');
$('#clista').innerHTML=c.map((x,i)=>`<div class="sub" ${i?'':'style="border:0"'}><span><b style="font-weight:600">${esc(x.ubic||x.barrio)}</b></span><b>USD ${nf(x.precio/x.m2,1)}</b><small>${esc(x.barrio)} · ${nf(x.m2)} m² · ${usd(x.precio)} · ${esc(x.portal||'Sin fuente')} · ${fecha(x.fecha)}${dias(x.fecha)>60?' · Desactualizado':''} <button data-qc="${esc(x.id)}" aria-label="Quitar aviso ${esc(x.ubic)}" style="min-height:36px;padding:0 6px;font-weight:600;text-decoration:underline">Quitar</button></small></div>`).join('')}
function pintaBarrio(b){const z=zonaDe(b),e=$('#nres');if(!z){e.innerHTML='';return}const D=DISTRITOS.find(x=>x.id===z[2]&&x.muni===z[1]);e.innerHTML=`<div class="carta osc pila"><div class="fila entre"><div><h2>${z[0]}</h2><small>${z[1]==='verificar'?'Municipio sin confirmar':MUNI[z[1]]}</small></div>${z[2]?`<span class="chip" style="color:var(--carbon)">${z[2]}</span>`:''}</div>${D?cifN({...D,...factores(D,D.sup)}):z[2]==='DSA-R6'?'<p>Barrio cerrado existente (DSA-R6): rigen su reglamento interno y la ficha del Anexo 4.3 del código.</p>':'<p>El código divide esta zona en varios distritos. Consultá el mapa de zonificación.</p>'}</div>`}
INFORME
/* Navegación */
const NAV=()=>modo==='comprador'?[['inicio','Inicio','casa'],['propiedades','Buscar','lupa'],['buscar','','mas'],['guardados','Guardados','cor'],['mas','Más','menu']]:[['inicio','Inicio','casa'],['oportunidades','Comprar','lotes'],['buscar','','mas'],['normativa','Normativa','norma'],['mas','Más','menu']],GRUPO={ficha:'oportunidades',terrenos:'oportunidades',comparar:'oportunidades',precios:'inicio',propiedad:'propiedades',mercado:'oportunidades',oportunidad:'oportunidades',proyecto:'buscar',vivir:'inicio',identidad:'mas',opciones:'buscar'};
Object.assign(I,{luna:'M20 14.5A8.5 8.5 0 119.5 4a7 7 0 0010.500 10.500z',soli:'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400'});
/* Aviso de versión nueva: lo llama la app de Android */
window.locusNueva=()=>{if(document.getElementById('carga'))return setTimeout(locusNueva,800);aviso('Hay una versión nueva','Actualizar',()=>location.reload());clearTimeout(ta)};window.locusAviso=t=>aviso(t);
/* Efectos: onda al tocar y cambio de tema en círculo */
const quieta=matchMedia('(prefers-reduced-motion:reduce)');
document.addEventListener('pointerdown',e=>{const b=e.target.closest('button,.lis>a');if(!b||quieta.matches||b.disabled)return;const r=b.getBoundingClientRect(),d=2*Math.hypot(Math.max(e.clientX-r.left,r.right-e.clientX),Math.max(e.clientY-r.top,r.bottom-e.clientY)),o=document.createElement('span'),i=document.createElement('i');o.className='ondas';i.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;o.append(i);b.append(o);setTimeout(()=>o.remove(),600)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-tema]');if(!b||b===document.documentElement)return;const x=b.dataset.tema,n=x==='cambia'?(document.documentElement.dataset.tema==='oscuro'?'claro':'oscuro'):x,f=()=>{locusTema.pon(n);pintar(true)};if(!document.startViewTransition||quieta.matches)return f();const r=b.getBoundingClientRect(),X=r.left+r.width/2,Y=r.top+r.height/2,t=document.startViewTransition(f);t.ready.then(()=>document.documentElement.animate({clipPath:[`circle(0 at ${X}px ${Y}px)`,`circle(${Math.hypot(Math.max(X,innerWidth-X),Math.max(Y,innerHeight-Y))}px at ${X}px ${Y}px)`]},{duration:520,easing:'cubic-bezier(.4,0,.2,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{})});
document.addEventListener('click',e=>{const b=e.target.closest('[data-fav]');if(b)requestAnimationFrame(()=>document.querySelector(`[data-fav="${b.dataset.fav}"]`)?.classList.add('late'))});
let tent;const entra=window.locusEntra=()=>{const c=$('#cel');clearTimeout(tent);c.classList.remove('entra');void c.offsetWidth;c.classList.add('entra');tent=setTimeout(()=>c.classList.remove('entra'),1700)};
function pintar(quieto){const y=scrollY,f=document.activeElement?.id;app.innerHTML=V[vista]();if(vista==='terrenos')pintaLista();if(vista==='precios')pintaComps();if(vista==='evaluar')vivo();if($('#plista'))pintaProps();
$('#cel').classList.toggle('p',vista==='perfil');$('#cel').classList.toggle('l',vista==='ia');const act=(vista==='propiedad'&&modo!=='comprador'?'oportunidades':GRUPO[vista])||(['metodo','glosario','supuestos','nosotros','soporte','legal','planes'].includes(vista)?'mas':vista);$('#nav').style.display=['evaluar','perfil','cuenta','ia'].includes(vista)?'none':'';
$('#nav').innerHTML=NAV().map(n=>`<button data-ir="${n[0]}" ${n[1]?'':'class="mas" aria-label="Buscar o evaluar un terreno"'} ${n[0]===act?'aria-current="page"':''}>${ic(n[2])}${n[1]}</button>`).join('');
if(quieto){scrollTo(0,y);if(f==='q'){const e=$('#q');e?.focus();e?.setSelectionRange(q.length,q.length)}}else{scrollTo(0,0);entra()}}
function ir(v){if(typeof hoja!=='undefined')hoja=false;vista=V[v]?v:'inicio';const h='#'+({ficha:'terrenos',propiedad:'propiedades',oportunidad:'oportunidades'}[vista]||vista);if(location.hash!==h)try{history.pushState(null,'',h)}catch{}pintar();app.focus({preventScroll:true})}
const setModo=m=>{modo=m;ls.set('modo',m)};
function guardarForm(){if(!bor.precio||!bor.sup){paso=0;pintar();return aviso('Cargá al menos el precio y la superficie')}const n=GRUPOS.flatMap(g=>g[1]).find(c=>c[2]==='n'&&bor[c[0]]!=null&&bor[c[0]]<0);if(n)return aviso(n[1]+': no puede ser negativo');autoNorma();const t={...bor,id:bor.id||uidn('t'),mod:Date.now()};t.nombre=(t.nombre||'').trim()||[t.direccion,t.barrio].filter(Boolean)[0]||'Terreno sin nombre';bor=null;paso=0;sel=t.id;tab='resumen';guardarT(t);ir('ficha')}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=b.dataset,d=todos().find(t=>t.id===sel);
if(s.ir){if(s.ir==='evaluar'&&bor?.id){bor=null;paso=0}ir(s.ir);if('foco'in s)$('#q')?.focus()}
else if(s.modo){setModo(s.modo);pintar(true)}
else if(s.ver){sel=s.ver;tab='resumen';ir('ficha')}
else if(s.tab){tab=s.tab;pintar()}
else if(s.nmuni){nmuni=s.nmuni;pintar(true)}
else if(s.zona){const z=zonaDe(s.zona);nmuni=z[1]==='sanlorenzo'?'sanlorenzo':'salta';ir('normativa');$('#nq').value=z[0];pintaBarrio(z[0])}
else if(s.sn){const[k,v]=s.sn.split(':');bor[k]=v;pintar(true)}
else if(s.paso){paso=+s.paso;pintar()}
else if('terminar'in s)guardarForm()
else if(s.marca){const i=s.marca;if(marc.includes(i))marc=marc.filter(x=>x!==i);else if(marc.length>2)return aviso('Podés comparar hasta tres terrenos');else marc.push(i);pintaLista()}
else if('editar'in s){bor={...d};paso=0;ir('evaluar')}
else if('dup'in s){const{id,piloto,...c}=d;bor={...c,nombre:d.nombre+' (copia)'};paso=0;ir('evaluar')}
else if('borrar'in s)borrarT(d)
else if('cancelar'in s){bor=null;paso=0;ir('terrenos')}
else if('copiar'in s)navigator.clipboard.writeText(informe(d)).then(()=>aviso('Informe copiado'),()=>aviso('El navegador no permitió copiar'));
else if('orig'in s){S={...Motor.SUP};local();escribir(()=>priv('ajustes'),{...S,tipo:'sup'});pintar(true);aviso('Valores de la tesis restaurados')}
else if(s.qc){const c=comps().find(x=>x.id===s.qc);guardarC({...c,oculto:true});pintaComps();aviso('Aviso quitado','Deshacer',()=>{guardarC({...c,oculto:false});if(vista==='precios')pintaComps()})}});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='q'){q=t.value;pintaLista()}else if(t.id==='nq')pintaBarrio(t.value);else if(t.id.startsWith('f-')){const k=t.id.slice(2);bor[k]=TIPO[k]==='n'?num(t.value):t.value;vivo()}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target.id;
if(f==='form'){if(paso<GRUPOS.length-1){paso++;pintar()}else guardarForm()}
else if(f==='cform'){const v=i=>$('#'+i).value.trim(),m2=num(v('cm2')),p=num(v('cprecio'));if(!(m2>0)||!(p>0)||!v('cbarrio'))return aviso('Completá barrio, superficie y precio');guardarC({id:uidn('c'),barrio:v('cbarrio'),ubic:v('cubic'),m2,precio:p,portal:v('cportal'),fecha:v('cfecha')||hoy()});['cubic','cm2','cprecio'].forEach(i=>$('#'+i).value='');pintaComps();aviso('Aviso agregado')}
else if(f==='sform'){const n={...S};for(const k in Motor.SUP){const el=$('#s-'+k);if(k==='costoFecha')n[k]=el.value||S[k];else{const x=num(el.value);if(x===null||x<0||(['costo','venta','fot','vendible'].includes(k)&&!x))return aviso('Revisá los valores: hay uno vacío o inválido');n[k]=x}}S=n;local();escribir(()=>priv('ajustes'),{...S,tipo:'sup'});aviso('Cambios guardados')}});
addEventListener('popstate',()=>{const v=location.hash.slice(1);vista=V[v]&&!['ficha','propiedad','oportunidad'].includes(v)?v:'inicio';pintar()});
const h=window.claude?.hot;h?.snapshot?.(()=>({vista,sel,bor,q,marc,tab,paso,nmuni,pf,psel,bt,bd,oid,ot,viv,chat,modo}));
function arrancar(d){if(d?.vista){locusEntrar();vista=V[d.vista]?d.vista:'inicio';sel=d.sel;bor=d.bor;q=d.q||'';marc=(d.marc||[]).filter(i=>!/^piloto-/.test(i));tab=d.tab||'resumen';paso=d.paso||0;nmuni=d.nmuni||'salta';pf={...PF0,...d.pf};psel=d.psel;bt={...BT0,...(d.bt||bt)};bd={...BD0,...(d.bd||bd)};oid=d.oid;ot=d.ot||'';viv=d.viv||viv;chat=d.chat||[];modo=d.modo||modo}else{const v=location.hash.slice(1);vista=V[v]&&!['ficha','propiedad','oportunidad','evaluar'].includes(v)?v:'perfil'}pintar()}
h?.ready?h.ready(arrancar):arrancar(h?.data);
}
</script></body></html>
