/* Borrar historial: por partes o todo, con confirmación y deshacer */
I.borra='M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6';
let hconf='';const igualA=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const ponFavs=a=>{favs=new Set(a);ls.set('favs',a);escribir(()=>priv('favoritos'),{tipo:'favs',ids:a})};
const HIST=[
['ev','Evaluaciones',()=>terrenos.length,()=>{const t=[...terrenos],m=[...marc];terrenos=[];marc=[];sel=null;local();t.forEach(x=>escribir(()=>priv(x.id),null));return()=>{t.reverse().forEach(guardarT);marc=m}},'evaluación','evaluaciones'],
['fa','Guardados',()=>favs.size,()=>{const f=[...favs];ponFavs([]);return()=>ponFavs(f)},'propiedad','propiedades'],
['ch','Chat con Locus Ubi',()=>chat.length,()=>{const c=chat;corte?.abort();chat=[];return()=>{chat=c}},'mensaje','mensajes'],
['bu','Búsquedas y filtros',()=>+!igualA(bt,BT0)+ +!igualA(bd,BD0)+ +!igualA(pf,PF0),()=>{const v=[bt,bd,pf,q,iq],g=()=>{ls.set('busca',bt);ls.set('proyecto',bd)};bt={...BT0};bd={...BD0};pf={...PF0};q=iq='';g();return()=>{[bt,bd,pf,q,iq]=v;g()}},'búsqueda','búsquedas']];
V.historial=()=>{const tot=HIST.reduce((a,h)=>a+h[2](),0),fila=(k,t,n,d)=>`<div class="carta pila"><div class="fila entre"><div><h3>${t}</h3><small>${d}</small></div>${n&&hconf!==k?`<button class="chip" data-hist="${k}" style="min-height:44px" aria-label="Borrar ${t.toLowerCase()}">Borrar</button>`:''}</div>${hconf===k?`<p>¿Seguro que querés borrarlo?</p><div class="fila"><button class="btn sua" data-histno style="flex:1">Cancelar</button><button class="btn" data-histsi="${k}" style="flex:1">Sí, borrar</button></div>`:''}</div>`;
return barraT('Borrar historial')+`<div class="pad pila">${HIST.map(h=>{const n=h[2]();return fila(h[0],h[1],n,n?n+' '+(n===1?h[4]:h[5]):'Nada para borrar')}).join('')}${tot?fila('todo','Todo junto',tot,'Las cuatro cosas de una vez'):''}<small>${nube?'Se borra también de tu espacio privado en la nube.':'Se borra de este equipo.'} Tu cuenta y tu código no se tocan.</small></div>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-hist],[data-histno],[data-histsi]');if(!b)return;const s=b.dataset;
if(s.hist){hconf=s.hist;pintar(true);$('[data-histno]')?.focus({preventScroll:true})}else if('histno'in s){hconf='';pintar(true)}
else{const des=HIST.filter(h=>(s.histsi==='todo'||h[0]===s.histsi)&&h[2]()).map(h=>h[3]());hconf='';pintar(true);aviso('Historial borrado','Deshacer',()=>{des.forEach(f=>f());pintar(true)})}});
