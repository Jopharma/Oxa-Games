#!/usr/bin/env python3
"""يحط واجهة اللوبي (css / html / js) جوّا index.html بين العلامات، ويحدّث أرقام نسخ الملفات اللي جنبه. شغّله بعد أي تعديل: python3 lobby/build.py"""
import base64,hashlib,json,re
from pathlib import Path
D=Path(__file__).resolve().parent;R=D.parent;I=R/'index.html'
b=lambda p,t:f'data:{t};base64,'+base64.b64encode((D/'art'/p).read_bytes()).decode()
css=(D/'lobby.css').read_text().replace('__CHA__',b('changa-arabic-800-normal.woff2','font/woff2')).replace('__CHL__',b('changa-latin-800-normal.woff2','font/woff2'))
art={k:f'covers/{k}.webp' for k in('kd','jb','fl','fb','df','sn','st','pt','an','cold','hub')}
sk={int(p.stem):'skins/'+p.name for p in sorted((R/'skins').glob('*.webp'),key=lambda p:int(p.stem))}
for v in art.values():assert (R/v).exists(),v
s=I.read_text()
def put(n,v,o,c):
    global s
    a,z=f'{o}LB:{n}{c}',f'{o}/LB:{n}{c}';i,j=s.index(a)+len(a),s.index(z);s=s[:i]+v+s[j:]
J=('season','skins','lobby','arena','party','stage','boot')
put('css','<style id="lb-css">'+css+(D/'arena.css').read_text()+(D/'party.css').read_text()+(D/'stage.css').read_text()+'</style>','<!--','-->')
put('html',(D/'lobby.html').read_text(),'<!--','-->')
put('art','<script>window.OXART='+json.dumps(art)+';window.OXSK='+json.dumps(sk)+'</script>','<!--','-->')
put('js','\n'+''.join((D/f'{n}.js').read_text().rstrip()+'\n' for n in J),'/*','*/')
# ملفات القضايا الباردة: رقم الحزمة جوّا world.js، ورقمه ورقم الستايل جوّا index.html
def ver(t,f,q=None):
    h=hashlib.md5((R/(q or f)).read_bytes()).hexdigest()[:8];t,n=re.subn(re.escape(f)+r'\?v=[0-9a-z]+',f'{f}?v={h}',t);assert n,f;return t
W=R/'cold/world.js';W.write_text(ver(W.read_text(),'cold.oxp','cold/cold.oxp'));s=ver(ver(s,'cold/world.js'),'cold/cold.css')
# رقم نسخة لكل ملف جنب index.html عشان المتصفح ما يضل على القديم
for f in('identity.js','arena.js','relay.js','dfmaps.js','m3allem.js','arena.css','club.css','stability.css'):
    h=hashlib.md5((R/f).read_bytes()).hexdigest()[:8]
    s,n=re.subn(r'(?<=["\'])'+re.escape(f)+r'\?v=[0-9a-z]+',f'{f}?v={h}',s);assert n,f
I.write_text(s);print('index.html',len(s))
