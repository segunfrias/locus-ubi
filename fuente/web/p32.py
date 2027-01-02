# toca todos los botones y desplegables de todas las pantallas, en los dos perfiles
from playwright.sync_api import sync_playwright as P
import sys,collections
with P() as p:
    b=p.chromium.launch();tot=0;mal=collections.OrderedDict()
    for modo in ['comprador','desarrollador']:
        c=b.new_context(viewport={'width':390,'height':844},reduced_motion='reduce');c.add_init_script(open('pase_prueba.js').read()+";window.open=()=>null;navigator.clipboard.writeText=async()=>{}");g=c.new_page();D=['']
        g.on('pageerror',lambda e:mal.setdefault(modo+' '+D[0],str(e)))
        g.goto('file:///home/claude/app/dist/index.html');g.evaluate('locusEntrar()');g.click(f'[data-perfil={modo}]');g.evaluate('locusEntrar()')
        pasos={'opciones':["ir('buscar')","[data-uso=casa]","[data-bver]"] if modo=='comprador' else ["ir('buscar')","[data-pu=ca]","[data-dver]"],
         'propiedad':["ir('propiedades')","[data-oper=Venta]","[data-pt=Terreno]","[data-prop]"],'alquiler':["ir('propiedades')","[data-oper=Alquiler]","[data-prop]"],
         'oportunidad':["ir('oportunidades')","[data-op]"],'ficha':["ir('oportunidades')","[data-op=p21155856]","[data-evit]"],'barrio':["ir('vivir')"]}
        V=['inicio','propiedades','oportunidades','buscar','evaluar','terrenos','comparar','precios','guardados','normativa','identidad','inmobiliarias','vivir','mas','historial','supuestos','metodo','glosario','planes','nosotros','soporte','legal','ia','cuenta','mercado']
        for w in V+list(pasos):
            def abre():
                for s in pasos.get(w,[f"ir('{w}')"]):
                    if s.startswith('ir('):g.evaluate(s)
                    else:g.evaluate("s=>document.querySelector(s)?.click()",s)
            D[0]=w;abre();n=g.evaluate("document.querySelectorAll('#app button').length")
            vist=set()
            for i in range(n):
                abre();k=g.evaluate("i=>{const x=document.querySelectorAll('#app button')[i];if(!x)return null;const k=Object.keys(x.dataset)[0];return[k||'',JSON.stringify(x.dataset)+x.innerText.slice(0,25)]}",i)
                if not k or k[0] in('perfil','pta','tema','histsi') or (k[0] in('prop','op','fav','fav','ver','evop') and sum(v[0]==k[0] for v in vist)>3):continue
                vist.add(tuple(k));D[0]=w+' → '+k[1].replace('\n',' ');tot+=1
                g.evaluate("i=>document.querySelectorAll('#app button')[i].click()",i);t=g.inner_text('#app')
                if any(x in t for x in('undefined','NaN','[object')):mal.setdefault(modo+' '+D[0],'texto roto')
                if modo=='comprador' and w not in('oportunidades','oportunidad','ficha') and g.evaluate('location.hash') in('#oportunidades','#proyecto'):mal.setdefault(modo+' '+D[0],'cruce')
            g.evaluate("document.querySelectorAll('#app select').forEach(s=>{for(const o of[...s.options].slice(0,4)){s.value=o.value;s.dispatchEvent(new Event('change',{bubbles:true}))}})")
    print(tot,'toques;',len(mal),'fallas')
    for k,v in mal.items():print('-',k,'|',v[:140])
