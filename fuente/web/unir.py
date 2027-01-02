import re
v=open('v3.html').read()
base=v[v.index("const $=s=>"):v.index("/* Vistas */")]
# mapas como lista de la app; identidad en tarjetas
a=base.index("function mapas(t)");b=base.index("const listaZonas")
base=base[:a]+'''function mapas(t){const c=coords(t.mapa),G='https://www.google.com/maps/';
if(!c)return lista([['mapa','Ver en Google Maps','',esMaps(t.mapa)?t.mapa.trim():G+'search/?api=1&query='+encodeURIComponent([t.direccion,t.barrio,MUNI[t.muni==='otro'?'':muniDe(t)],'Salta, Argentina'].filter(Boolean).join(', '))]]);
const p=c.join(','),cerca=x=>G+'search/'+encodeURIComponent(x)+'/@'+p+',15z';
return lista([['mapa','Ver en Google Maps','',G+'search/?api=1&query='+p],['sat','Vista satelital','',G+'@?api=1&map_action=map&basemap=satellite&zoom=18&center='+p],['ver','Street View','',G+'@?api=1&map_action=pano&viewpoint='+p]])+'<h2>Servicios cercanos</h2>'+lista([['bus','Paradas de colectivo','',cerca('parada de colectivo')],['salud','Centros de salud','',cerca('centro de salud')],['escuela','Escuelas','',cerca('escuela')],['precio','Supermercados','',cerca('supermercado')]])}
'''+base[b:]
a=base.index("return`<section class=\"pila\" style=\"margin-top:36px\"><h2>Identidad");b=base.index("/* Piezas */")
base=base[:a]+'''return`<h2>Identidad del lugar</h2>${p.length?p.map(([k,n,x])=>`<div class="carta"><h3>${n}</h3><p style="white-space:pre-line;margin-top:6px">${esc(x.t)}</p>${k==='informe'&&x.o.informeF?`<small>Fuente: ${esc(x.o.informeF)}</small>`:''}${x.o!==d?`<small>Cargado en ${esc(x.o.nombre)}</small>`:''}</div>`).join(''):'<div class="carta"><p>Todavía no hay testimonios de vecinos ni informe del municipio para esta zona.</p></div>'}<small>Acompaña al puntaje, pero no lo modifica.</small>`}
'''+base[b:]
i=base.index("const banda=");j=base.index("const CORTO");base=base[:i]+base[j:]
base=base.replace("local();refrescar()},()=>{});\n db","const fv=r.find(x=>x.tipo==='favs');if(fv){favs=new Set(fv.ids||[]);ls.set('favs',[...favs])}local();refrescar()},()=>{});\n db",1)
assert "x.tipo==='favs'" in base
base=base.replace("!['evaluar','supuestos','precios']","!['evaluar','supuestos','precios','propiedades','mercado']")
base=base.replace("marc=['piloto-a','piloto-b'],","marc=[],",1)
det=v[v.index("function detalle"):v.index("/* Formulario */")]
form=v[v.index("/* Formulario */"):v.index("function campo(")].replace("Por ejemplo: R3, M2","Por ejemplo: RM5").replace("'Comercio','Uso mixto'","'Comercio','Galpón o depósito','Industria','Hotel','Uso mixto'")
inf=v[v.index("function informe(d)"):v.index("/* Navegación */")].replace("...alertas(d,r).map(","...alertasT(d,r).map(").replace("normativa de referencia CPUA, Ordenanza N.º 16.486.","normativa: ${fichaDe(d)?.muni==='sanlorenzo'?'Código de San Lorenzo, Ord. 2.034/20':'CPUA 2025, Ord. 16.486'}.")
base=base.replace("const ev=d=>Motor.evaluar(d,comps(),S)","/* Los casos piloto usan solo los 11 avisos de la tesis, para que el puntaje sea el de la tesis */\nconst ev=d=>Motor.evaluar(d,d.piloto?comps().filter(c=>/^c\\d+$/.test(c.id)):comps(),S)")
assert 'd.piloto?comps()' in base
base=base.replace('const ev=d=>','const evb=d=>',1).replace('const pasos=(r,t)','const pasos0=(r,t)',1);det=det.replace('function detalle(','function detalle0(',1)
assert 'const evb=' in base and 'pasos0=' in base and 'detalle0(' in det
base=base.replace('fill="#4B7A62"','fill="#F0E8DA" fill-opacity=".3"').replace('#87917F','#F0E8DA')
s=open('cabeza.html').read()+base+open('vistas.js').read()+open('compr.js').read()+det+form+open('busca.js').read()+open('entorno.js').read()+open('dev.js').read()+open('ident.js').read()+open('padron.js').read()+open('inmos.js').read()+open('puerta.js').read()+open('claves.js').read()+open('auto.js').read()+open('historial.js').read()+open('local.js').read()+open('ia.js').read()+open('cola.js').read().replace("INFORME",inf)
open('index.html','w').write(s)
s=s.replace('#D8C9B2','#F0E8DA').replace('#141A17','#202923').replace('#4B7A62','#35473B')
open('index.html','w').write(s)
