from playwright.sync_api import sync_playwright as P
from PIL import Image
import zipfile
z=zipfile.ZipFile('LocusUbi.apk');T={'html':'text/html','jpg':'image/jpeg','woff2':'font/woff2'}
with P() as p:
    b=p.chromium.launch();er=[];fu=[];im=[]
    d=dict(p.devices['Pixel 5']);d.pop('default_browser_type');x=b.new_context(**d,color_scheme='dark')
    def ruta(r):
        u=r.request.url
        if u.startswith('https://app.locusubi.local/'):
            n=u.split('.local/')[1].split('#')[0]
            try:r.fulfill(body=z.read('assets/www/'+n),content_type=T[n.split('.')[-1]])
            except KeyError:er.append('falta '+n);r.fulfill(status=404)
        else:fu.append(u);r.abort()
    x.route('**/*',ruta);g=x.new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('https://app.locusubi.local/index.html')
    def s():
        g.wait_for_timeout(1500);g.screenshot(path='t.png');im.append(Image.open('t.png').convert('RGB').resize((393,727)))
    s();g.tap('.sigue');s();g.tap('[data-perfil=desarrollador]');g.wait_for_timeout(700);g.tap('.sigue');s();g.tap('[data-proy=ca]');g.select_option('#d-zona','San Lorenzo Chico');g.tap('[data-dver]');s()
    g.go_back();g.wait_for_timeout(300);print('atrás',g.inner_text('h1'));g.evaluate("ir('ia')");g.tap('[data-iaq]');s();g.evaluate("ir('cuenta')");print(g.inner_text('.carta').replace('\n',' ')[:160])
    print('fuentes',g.evaluate("[...document.fonts].filter(f=>f.status==='loaded').length"),'tema',g.evaluate('document.documentElement.dataset.tema'),'ancho',g.evaluate('[document.documentElement.scrollWidth,innerWidth]'),'pedidos afuera',fu,'errores',er)
    i=Image.new('RGB',(403*len(im)+200,727),'#888')
    for k,q in enumerate(im):i.paste(q,(k*403,0))
    q=Image.open('res/mipmap-xxxhdpi/icono.png');i.paste(q,(403*len(im)+4,20),q);i.save('m.png')
