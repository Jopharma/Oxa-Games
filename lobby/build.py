#!/usr/bin/env python3
"""يحط واجهة اللوبي (lobby.css / lobby.html / lobby.js / art) جوّا index.html بين العلامات. شغّله بعد أي تعديل: python3 lobby/build.py"""
import base64,json,re
from pathlib import Path
D=Path(__file__).resolve().parent;I=D.parent/'index.html'
b=lambda p,t:f'data:{t};base64,'+base64.b64encode((D/'art'/p).read_bytes()).decode()
css=(D/'lobby.css').read_text().replace('__CHA__',b('changa-arabic-800-normal.woff2','font/woff2')).replace('__CHL__',b('changa-latin-800-normal.woff2','font/woff2'))
art={k:b(k+'.webp','image/webp') for k in('kd','jb','fl','fb','df','sn','st','pt','an','cold','hub')}
sk={int(p.stem):b('skins/'+p.name,'image/webp') for p in sorted((D/'art/skins').glob('*.webp'),key=lambda p:int(p.stem))}
s=I.read_text()
def put(n,v,o,c):
    global s
    a,z=f'{o}LB:{n}{c}',f'{o}/LB:{n}{c}';i,j=s.index(a)+len(a),s.index(z);s=s[:i]+v+s[j:]
put('css','<style id="lb-css">'+css+(D/'arena.css').read_text()+'</style>','<!--','-->')
put('html',(D/'lobby.html').read_text(),'<!--','-->')
put('art','<script>window.OXART='+json.dumps(art)+';window.OXSK='+json.dumps(sk)+'</script>','<!--','-->')
put('js','\n'+''.join((D/f'{n}.js').read_text().rstrip()+'\n' for n in('season','skins','lobby','arena','boot')),'/*','*/')
I.write_text(s);print('index.html',len(s))
