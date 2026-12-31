"""بيجمع مخرجات assets.py بملف واحد: python pack.py <مجلد> ../cold.oxp   الملف gzip: 'OXP1' | طول | JSON [{n,...}] | رؤوس ثم مثلثات كل قطعة"""
import gzip,json,struct,sys,glob,os
H=[];B=b''
for f in sorted(glob.glob(sys.argv[1]+'/*.oxm')):
    r=gzip.open(f).read();l=struct.unpack('<I',r[4:8])[0];h=json.loads(r[8:8+l]);b=r[8+l:];b+=b'\0'*(-len(b)%4);H.append({'n':os.path.basename(f)[:-4],'v':h['v'],'t':h['t'],'s':h['s'],'ez':h['ez'],'o':len(B)});B+=b
h=json.dumps(H,separators=(',',':')).encode();h+=b' '*(-(8+len(h))%4);R=b'OXP1'+struct.pack('<I',len(h))+h+B;z=gzip.compress(R,9,mtime=0);open(sys.argv[2],'wb').write(z);print(len(H),'pieces',sum(x['t'] for x in H),'tris',len(z)//1024,'KB')
