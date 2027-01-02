"""Arma la app web, la prueba y la deja lista en app/. Es lo que corre cada viernes.
  python3 fuente/actualizar.py            arma + prueba + deja en app/ (si la prueba falla, no toca app/)
  python3 fuente/actualizar.py --lista    lista de avisos cargados, del más viejo al más nuevo
Necesita: playwright con chromium (pip install playwright --break-system-packages; playwright install chromium)"""
import os,re,sys,json,shutil,hashlib,datetime,subprocess as S
F=os.path.dirname(os.path.abspath(__file__));W=F+'/web';A=os.path.dirname(F)+'/app';D=W+'/dist'
os.makedirs(D,exist_ok=True)
for x in('unir.py','armar.py'):S.run([sys.executable,x],cwd=W,check=True,stdout=S.DEVNULL)
shutil.copytree(W+'/img',D+'/img',dirs_exist_ok=True)
from playwright.sync_api import sync_playwright as P
pase=re.search(r"const PASE='(\w{64})'",open(W+'/puerta.js').read())[1]  # huella pública, no es el código
ENTRA="try{localStorage.setItem('locus-cuenta',JSON.stringify({mail:'prueba@example.com',plan:'OCULUS',sal:'x',clave:'x',pase:'%s'}));localStorage.setItem('locus-sesion','true')}catch{}"%pase
N=json.load(open(W+'/novedades.json'));mal=[];hoy=datetime.date.today().isoformat()
with P() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':844},reduced_motion='reduce');c.add_init_script(ENTRA);g=c.new_page();g.on('pageerror',lambda e:mal.append('error: '+str(e)))
    g.route(re.compile('^https?:'),lambda r:r.abort());g.goto('file://'+D+'/index.html');g.evaluate('locusEntrar()');T=g.evaluate('locusAvisos()')
    if '--lista' in sys.argv:
        for x in sorted(T,key=lambda x:x['fecha']):print('|'.join(str(x.get(k) if x.get(k) is not None else '') for k in('id','fecha','op','tipo','barrio','dir','mon','usd','exp','m2','lote','inmo','url')))
        raise SystemExit
    ids=[x['id'] for x in T]
    mal+=['id repetido '+i for i in set(ids) if ids.count(i)>1]
    if len(T)<120:mal.append(f'quedaron solo {len(T)} avisos')
    for x in N['altas']:
        i=x.get('id','?')
        if not re.fullmatch(r'[pa]\d{5,}',i):mal.append('id inválido '+i)
        if x.get('op') not in('Venta','Alquiler') or x.get('tipo') not in('Casa','Departamento','Terreno') or x.get('mon','USD') not in('USD','ARS'):mal.append(i+': op, tipo o moneda')
        if not all(isinstance(x.get(k),str) and x[k] for k in('barrio','inmo','fecha')) or not str(x.get('url','')).startswith('https://'):mal.append(i+': falta barrio, inmo, fecha o url')
        u=x.get('usd');lim=(100,20000) if x.get('op')=='Alquiler' else (5000,5000000)
        if x.get('mon')=='ARS':lim=(80000,20000000)
        if not isinstance(u,(int,float)) or not lim[0]<=u<=lim[1]:mal.append(f'{i}: precio fuera de rango {u}')
        if x.get('tipo')=='Terreno' and not x.get('lote'):mal.append(i+': terreno sin superficie')
    for i,x in N['cambios'].items():
        if set(x)-{'usd','exp','det','fecha','m2','lote','estado','mon'}:mal.append(i+': campo no permitido en cambios')
    mal+=['fecha futura '+x['id'] for x in T if x['fecha']>hoy]
    vistas=['inicio','propiedades','oportunidades','mercado','buscar','guardados','precios','normativa','vivir','inmobiliarias','identidad','comparar','terrenos','mas','ia','historial','evaluar','supuestos','metodo']
    def mira(n):
        g.wait_for_timeout(120);t=g.inner_text('#app');m=[w for w in('NaN','undefined','Infinity','[object') if w in t];an=g.evaluate('document.documentElement.scrollWidth')
        if m or an>390:mal.append(f'{n}: {m} ancho {an}')
    for pf in('desarrollador','comprador'):
        g.evaluate("ir('perfil')");g.click(f'[data-perfil={pf}]');g.evaluate('locusEntrar()')
        for v in vistas:g.evaluate(f"ir('{v}')");mira(pf+' '+v)
    for x in N['altas']:
        g.evaluate("ir('propiedades')");g.evaluate("i=>{const b=document.createElement('button');b.dataset.prop=i;document.querySelector('#app').append(b);b.click()}",x['id']);mira(x['id'])
if mal:print('\n'.join(mal));sys.exit('NO SE ACTUALIZÓ: corregir lo de arriba')
ahora=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=-3)));V=ahora.strftime('%Y%m%d%H%M')
h=open(D+'/index.html').read()
h,n=re.subn(r'<link rel="stylesheet" href="https://fonts.googleapis[^>]*>',lambda m:'<style>'+''.join(f"@font-face{{font-family:Montserrat;font-weight:{w};font-display:block;src:url(f/m{w}.woff2) format('woff2')}}" for w in(400,500,600,700))+'</style><script>window.LOCUS={v:"'+ahora.strftime('%d/%m/%Y, %H:%M')+'"}</script>',h);assert n==1
x="'Quedan solo en este equipo.'";assert x in h;h=h.replace(x,"'Quedan solo en este celular. Si desinstalás la app, se borran.'")
open(A+'/index.html','w').write(h)
for i in('cerro','iglesia'):shutil.copy(f'{W}/img/{i}.jpg',A+'/img/')
# lista de archivos con su huella: así sabe el celular qué bajar
L=sorted(os.path.relpath(os.path.join(r,f),A) for r,_,X in os.walk(A) for f in X if f!='version.txt')
open(A+'/version.txt','w').write(f'version {V}\nminapk 2\n'+''.join(hashlib.sha256(open(A+'/'+f,'rb').read()).hexdigest()+' '+f+'\n' for f in L))
print(f'LISTO versión {V}: {len(T)} avisos, {len(N["altas"])} altas, {len(N["cambios"])} cambios, {len(N["bajas"])} bajas')
