import re,os
if not os.path.exists('logo.txt'):
    open('logo.txt','w').write(re.search(r'fill-rule="evenodd" d="([^"]+)"',open('dist/index.html').read()).group(1))
s=open('index.html').read().replace('d="LOGO"','d="%s"'%open('logo.txt').read())
for k,f in(('MOTOR','motor.js'),('DATOS','datos.js'),('PROPIEDADES_JS','propiedades.js')):
    t=re.sub(r"\nif \(typeof module.*","",open(f).read()); s=s.replace('\n'+k+'\n','\n'+t+'\n')
open('dist/index.html','w').write(s);print(len(s))
