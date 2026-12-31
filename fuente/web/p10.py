from playwright.sync_api import sync_playwright as P
from PIL import Image
er=[];n=0
MOCK="""window.claude={use:async n=>n!=='sample'?null:(async(h,o)=>{window._h=h;const t=o.tools;const r=t[0].execute({uso:'of',m2_construir:500,presupuesto_usd:400000});window._r=[r,t[1].execute({operacion:'Venta',tipo:'Casa',precio_max:150000}),t[3].execute({barrio:'tres cerritos',destino:'centro'}),t[4].execute({barrio:'Centro'})];o.onText({text:'Buscando',delta:''});await new Promise(r=>setTimeout(r,200));return{text:'Para oficinas de **500 m²**, lo más directo es RM2, CC3 o CC4 (ficha del distrito).\\n- Una opción <b>x</b>\\n- Otra opción\\n\\n¿Qué presupuesto tenés?'}})}"""
with P() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':844});c.add_init_script(MOCK+open('/home/claude/app/pase_prueba.js').read());g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)))
    def f(nm,full=False):
        global n
        g.wait_for_timeout(200);g.screenshot(path=f'z{n}.png',full_page=full);t=g.inner_text('#app');print(n,nm,g.evaluate('document.documentElement.scrollWidth'),[w for w in('NaN','undefined','null','Infinity') if w in t]);n+=1
    g.goto('file:///home/claude/app/dist/index.html');g.evaluate('locusEntrar()');g.click('[data-perfil=desarrollador]');g.evaluate('locusEntrar()');f('inicio dev',True)
    g.click('[data-proy=of]');g.click('[data-db="500"]');g.fill('#d-tope','400000');f('buscar');g.click('[data-dver]');f('proyecto',True)
    g.click('[data-op] >> nth=0');f('oportunidad',True)
    g.evaluate("ir('vivir')");f('vivir',True)
    for u in ['ca','ga','co','vi','in','ho','mejor']:
        g.evaluate("ir('buscar')");g.click(f'[data-pu={u}]');g.fill('#d-tope','');g.click('[data-dver]');t=g.inner_text('#app');print(u,'|',g.inner_text('.osc').replace('\n',' ')[:260],[w for w in('NaN','undefined','null','Infinity') if w in t])
    g.evaluate("ir('oportunidades')");f('oportunidades');
    N=g.evaluate("[...document.querySelectorAll('[data-op]')].map(b=>b.dataset.op)");print(len(N))
    for i in N:
        g.evaluate("i=>document.querySelector(`[data-op=${i}]`).click()",i);t=g.inner_text('#app');w=[w for w in('NaN','undefined','null','Infinity') if w in t]
        if w:print(i,w)
        g.evaluate("ir('oportunidades')")
    g.evaluate("ir('proyecto')");g.evaluate("ir('oportunidades')");g.click('[data-otf=Terreno]');g.click('[data-op] >> nth=3');g.click('[data-evit]');f('ficha evaluada',True)
    g.evaluate("ir('normativa')");g.click('details summary >> nth=0');f('normativa')
    g.evaluate("ir('ia')");f('ia');g.click('[data-iaq] >> nth=0');g.wait_for_timeout(500);f('ia resp');print(g.inner_html('.el')[:300]);print(len(g.evaluate("_h[0].content")));import json;r=g.evaluate("_r");print(json.dumps(r[0],ensure_ascii=False)[:900]);print(json.dumps(r[2],ensure_ascii=False)[:700]);print(r[1]['encontradas'],r[3])
    g.evaluate("ir('perfil')");g.click('[data-perfil=comprador]');g.evaluate('locusEntrar()');f('inicio comp',True);g.evaluate("ir('buscar')");f('buscar comp');g.evaluate("ir('propiedades')");g.click('[data-prop] >> nth=5');f('prop',True)
print(er)
