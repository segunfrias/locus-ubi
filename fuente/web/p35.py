# oscuro + 320 px: capturas, desbordes y contraste de texto
import re,sys
from playwright.sync_api import sync_playwright as P
J='''()=>{const L=c=>{const v=c.match(/[\\d.]+/g).map(Number);return v},lum=v=>{const f=v.slice(0,3).map(x=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4});return .2126*f[0]+.7152*f[1]+.0722*f[2]};const out=[];
if(document.documentElement.scrollWidth>innerWidth)out.push('ancho '+document.documentElement.scrollWidth);
for(const e of document.querySelectorAll('#cel *,#nav *')){const t=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());if(!t||!e.getClientRects().length||e.closest('svg,.porta,.porton,.holaia,.fia,select'))continue;const c=L(getComputedStyle(e).color);let b=null;for(let p=e;p;p=p.parentElement){const q=L(getComputedStyle(p).backgroundColor);if(q.length<4||q[3]>.9){b=q;break}}if(!b)continue;const a=lum(c),d=lum(b),k=(Math.max(a,d)+.05)/(Math.min(a,d)+.05);if(k<4.5)out.push(k.toFixed(1)+' '+e.className+' '+e.tagName+' '+e.textContent.trim().slice(0,30));
const r=e.getBoundingClientRect();if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflowX==='hidden')out.push('corta '+e.textContent.trim().slice(0,30))}return [...new Set(out)]}'''
with P() as p:
    b=p.chromium.launch();n=0
    for w in(320,390):
        for t in('mixto','oscuro'):
            g=b.new_page(viewport={'width':w,'height':844});g.on('pageerror',lambda e:print('ERR',e));g.add_init_script(path='pase_prueba.js');g.add_init_script(f"try{{localStorage.setItem('locus-tema','{t}')}}catch(e){{}}")
            g.goto('file:///home/claude/app/dist/index.html');g.evaluate('locusEntrar()');g.wait_for_timeout(900)
            for pf in('desarrollador','comprador'):
                g.evaluate("ir('perfil')");g.wait_for_timeout(500);g.click(f'[data-perfil={pf}]');g.wait_for_timeout(900);g.evaluate('locusEntrar()');g.wait_for_timeout(500);g.evaluate(f"locusTema.pon('{t}')")
                for v in('inicio','propiedades','oportunidades','buscar','mas','cuenta','normativa','precios','vivir','inmobiliarias','identidad','evaluar','historial','guardados','ia','planes','metodo','glosario','DET'):
                    if v=='DET':
                        g.evaluate("ir('%s')"%('propiedades' if pf=='comprador' else 'oportunidades'));g.wait_for_timeout(300);g.locator('#app [data-prop],#app [data-op]').first.click()
                    else:g.evaluate(f"ir('{v}')")
                    g.wait_for_timeout(700);r=g.evaluate(J);n+=1
                    if r:print(w,t,pf,v,r[:6])
                    if t=='oscuro' and w==390 and v in('inicio','propiedades','oportunidades','DET','buscar','precios'):g.screenshot(path=f'/tmp/o_{pf[0]}_{v}.png')
                    if t=='mixto' and w==320 and v in('inicio','DET','evaluar','buscar'):g.screenshot(path=f'/tmp/x_{pf[0]}_{v}.png')
            g.close()
    print(n,'pantallas')
