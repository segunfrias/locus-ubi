"""Arma el APK: web + íconos + compilación + firma. Uso: python3 armar.py"""
import os,re,shutil,subprocess as S,hashlib,datetime,sys
ahora=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=-3)));V=ahora.strftime('%Y%m%d%H%M')
from playwright.sync_api import sync_playwright as P
A='/home/claude/app/dist';J='/usr/lib/android-sdk/platforms/android-23/android.jar'
os.chdir('/home/claude/android')
h=open(A+'/index.html').read()
h,n=re.subn(r'<link rel="stylesheet" href="https://fonts.googleapis[^>]*>','<style>'+''.join(f"@font-face{{font-family:Montserrat;font-weight:{w};font-display:block;src:url(f/m{w}.woff2) format('woff2')}}" for w in(400,500,600,700))+'</style><script>window.LOCUS={v:"'+ahora.strftime('%d/%m/%Y, %H:%M')+'"}</script>',h);assert n==1
for x,y in(("quedan solo en este navegador. Para tenerlos en otros dispositivos, abrí la app con tu cuenta de Claude iniciada.","quedan solo en este celular. Si desinstalás la app, se borran."),("Sin Conexión Con Tu Cuenta","Guardado En Este Celular")):
    assert x in h,x;h=h.replace(x,y)
open('assets/www/index.html','w').write(h)
for i in('cerro','iglesia'):shutil.copy(f'{A}/img/{i}.jpg','assets/www/img/')
for w in(400,500,600,700):shutil.copy(f'npm/package/files/montserrat-latin-{w}-normal.woff2',f'assets/www/f/m{w}.woff2')
# lista de archivos con su huella; la misma carpeta va al repositorio
L=sorted(os.path.relpath(os.path.join(r,f),'assets/www') for r,_,F in os.walk('assets/www') for f in F if f!='version.txt')
open('assets/www/version.txt','w').write(f'version {V}\nminapk 2\n'+''.join(hashlib.sha256(open('assets/www/'+f,'rb').read()).hexdigest()+' '+f+'\n' for f in L))
if '--web' in sys.argv:print('web',V);raise SystemExit
d=open('/home/claude/app/logo.txt').read()
with P() as p:
    b=p.chromium.launch()
    for q,k in(('mdpi',1),('hdpi',1.5),('xhdpi',2),('xxhdpi',3),('xxxhdpi',4)):
        os.makedirs(f'res/mipmap-{q}',exist_ok=True)
        for nom,t,an,bg in(('icono',48,.66,'#35473B'),('icono_frente',108,.44,'transparent')):
            z=int(t*k);g=b.new_page(viewport={'width':z,'height':z});r='22%' if nom=='icono' else 0
            g.set_content(f'<body style="margin:0;background:transparent"><div style="width:{z}px;height:{z}px;background:{bg};border-radius:{r};display:grid;place-items:center"><svg viewBox="15 10 582 290" fill="#F0E8DA" style="width:{an*100}%"><path fill-rule="evenodd" d="{d}"/></svg></div>');g.screenshot(path=f'res/mipmap-{q}/{nom}.png',omit_background=True);g.close()
def r(*c):
    x=S.run(c,capture_output=True,text=True);o='\n'.join(l for l in(x.stdout+x.stderr).split('\n') if 'JAVA_TOOL' not in l and l.strip())
    if x.returncode:raise SystemExit(' '.join(c)+'\n'+o)
    return o
shutil.rmtree('out',ignore_errors=True);os.makedirs('out/gen');os.makedirs('out/cls')
r('aapt','package','-f','-m','-J','out/gen','-M','AndroidManifest.xml','-S','res','-A','assets','-0','woff2','-0','jpg','-0','arsc','-I',J,'-F','out/a.apk')
r('javac','-source','8','-target','8','-Xlint:-options','-bootclasspath',J,'-d','out/cls','src/com/locusubi/app/MainActivity.java','src/com/locusubi/app/Actualizador.java','out/gen/com/locusubi/app/R.java')
r('dalvik-exchange','--dex','--min-sdk-version=24','--output=out/classes.dex','out/cls')
os.chdir('out');r('aapt','add','a.apk','classes.dex');os.chdir('..')
r('zipalign','-f','-p','4','out/a.apk','out/b.apk')
if not os.path.exists('firma.jks'):
    c=os.urandom(18).hex();open('firma.txt','w').write(c);os.chmod('firma.txt',0o600)
    r('keytool','-genkeypair','-keystore','firma.jks','-alias','locus','-keyalg','RSA','-keysize','2048','-validity','10950','-storepass:file','firma.txt','-keypass:file','firma.txt','-dname','CN=Locus Ubi, L=Salta, C=AR')
r('apksigner','sign','--ks','firma.jks','--ks-pass','file:firma.txt','--v1-signing-enabled','true','--v2-signing-enabled','true','--v3-signing-enabled','true','--out','LocusUbi.apk','out/b.apk')
print(r('apksigner','verify','-v','--min-sdk-version','24','LocusUbi.apk'));print(os.path.getsize('LocusUbi.apk'))
