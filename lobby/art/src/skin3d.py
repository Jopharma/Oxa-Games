"""تصدير السكين كمجسّم 3D خفيف (models/<id>.oxm) من نفس رسمة skin.py. الشغل: python skin.py <id> 0 <تراي> models/<id>.oxm
الملف gzip: 'OXM1' | طول الترويسة u32 | ترويسة JSON | رؤوس 16 بايت | مثلثات u16
الرأس: مكان i16×3 (÷7000) | عمودي i8×2 (ثماني) | لون u8×3 | خشونة | معدن<<4|شفافية | توهّج×25 | ظل | قطعة
القطع: 0 جسم، 1/2 إيد يمين/شمال، 3 خاص، 4 عيون، 5 حواجب، 6 رداء، 7 جناح"""
import gzip,json,struct,bmesh
from mathutils import noise,Matrix
from mathutils.bvhtree import BVHTree
TG={'hand':{},'eyez':[],'sp':0}
def _wrap(n,f):
    fn=globals()[n]
    def w(*a,**k):
        b=set(C.objects);r=fn(*a,**k);f([o for o in C.objects if o not in b],a,k,r);return r
    globals()[n]=w
def _arm(N,a,k,r):
    s=1 if a[0]>0 else 2;TG['hand'][s]=tuple(r[0])
    for o in N:o['pt']=s
def _ceye(N,a,k,r):
    for o in N:o['pt']=4 if o.data.name.startswith('Sphere') else 5
    TG['eyez'].append(sum(o.location.z for o in N if o['pt']==4)/max(1,sum(o['pt']==4 for o in N)))
def _eye(N,a,k,r):
    for o in N:o['pt']=4
    TG['eyez'].append(sum(o.location.z for o in N)/len(N))
def _tag(p):
    def f(N,a,k,r):
        for o in N:o['pt']=p
    return f
_wrap('arm',_arm);_wrap('ceyes',_ceye);_wrap('eyes',_eye);_wrap('cape',_tag(6));_wrap('wingf',_tag(7))
def _lin(c):return tuple(max(0,min(1,(12.92*x if x<=.0031308 else 1.055*x**(1/2.4)-.055))) for x in c[:3])
def _ramp(r,v):
    c=r.color_ramp.evaluate(v);return tuple(c)
def _mat(m):
    """بيرجع دالة لون حسب المكان + أرقام الخامة"""
    nt=m.node_tree;b=next((n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'),None)
    if not b:return (lambda p:(.5,.5,.5)),.6,0,0,1,0
    I=b.inputs;g=lambda k:I[k].default_value;e=g('Emission Strength');al=g('Alpha');tr=g('Transmission Weight');ec=tuple(g('Emission Color'))[:3];bc=tuple(g('Base Color'))[:3]
    if tr:al=min(al,1-.5*tr)
    sp=1 if m.name.startswith('ho') else 2 if m.name.startswith('ir') else 0
    if sp==1:return (lambda p:hx('#38b8ff')[:3]),.4,0,.9,.72,1
    if sp==2:return (lambda p:hx('#f4d8ff')[:3]),.15,.6,.1,1,2
    L=I['Base Color'].links or I['Emission Color'].links;ramp=None
    if L:
        st=[L[0].from_node];seen=set();vor=None;nz=None;wv=None
        while st:
            n=st.pop()
            if n in seen:continue
            seen.add(n)
            if n.type=='VALTORGB' and not ramp:ramp=n
            if n.type=='TEX_VORONOI':vor=n
            if n.type=='TEX_NOISE':nz=n
            if n.type=='TEX_WAVE':wv=n
            for i in n.inputs:st+= [l.from_node for l in i.links]
        if ramp:
            if wv:
                s,d=wv.inputs['Scale'].default_value,wv.inputs['Distortion'].default_value
                f=lambda p:.5+.5*sin(p.z*s*20*.314*1.0+d*2*noise.fractal(p*1.2,1,2,2))
            elif nz:
                s=nz.inputs['Scale'].default_value;f=lambda p:max(0,min(1,.5+.62*noise.fractal(p*s,1,2,4)))
            else:
                s=vor.inputs['Scale'].default_value if vor else 3
                def f(p):
                    d,_=noise.voronoi(p*s);return max(0,min(1,(d[1]-d[0])*.6))
            if I['Emission Color'].links and not I['Base Color'].links:e=max(e,.8)
            if I['Emission Strength'].links:e=max(e,.5)
            return (lambda p:_ramp(ramp,f(p))[:3]),g('Roughness'),g('Metallic'),min(e,3),al,0
    fl=e and max(bc)<.001
    return (lambda p:ec if fl or e>=1 else bc),g('Roughness'),g('Metallic'),(max(e,1.01) if fl else e),al,0
def _oct(n):
    x,y,z=n;s=abs(x)+abs(y)+abs(z) or 1;x/=s;y/=s
    if z<0:x,y=(1-abs(y))*(1 if x>=0 else -1),(1-abs(x))*(1 if y>=0 else -1)
    return max(-127,min(127,round(x*127))),max(-127,min(127,round(y*127)))
def export(budget,path):
    for o in C.objects:
        # القماش وجه واحد (الخامة بتبين من الجهتين) بدل طبقتين بيتداخلوا لما نخفف المثلثات
        for m in list(o.modifiers):
            if m.type=='SOLIDIFY' and m.thickness<=.07:o.modifiers.remove(m);o['sh']=1
    bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();L=[]
    for o in list(C.objects):
        if o.type not in('MESH','CURVE','FONT'):continue
        e=o.evaluated_get(dg);me=bpy.data.meshes.new_from_object(e,depsgraph=dg);me.transform(o.matrix_world)
        if o.matrix_world.determinant()<0:me.flip_normals()
        if not len(me.polygons):continue
        bm=bmesh.new();bm.from_mesh(me);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=.0008);bmesh.ops.triangulate(bm,faces=bm.faces);bmesh.ops.dissolve_degenerate(bm,edges=bm.edges,dist=.0005);bm.to_mesh(me);bm.free()
        co=[v.co for v in me.vertices]
        if not co:continue
        lo=V([min(c[i] for c in co) for i in(0,1,2)]);hi=V([max(c[i] for c in co) for i in(0,1,2)])
        L.append({'o':o,'me':me,'lo':lo,'hi':hi,'n':len(me.polygons),'d':(hi-lo).length,'p':int(o.get('pt',0)),'sh':o.get('sh',0)})
    free={1:1,2:1}
    for s,h in TG['hand'].items():
        for q in L:
            if q['p']:continue
            if all(q['lo'][i]-.16<h[i]<q['hi'][i]+.16 for i in(0,1,2)):
                k=1 if s==1 else -1;far=min(k*q['lo'].x,k*q['hi'].x)
                if q['d']>3.4 or q['hi'].z-q['lo'].z>2.9 and far<.3:continue
                if far<-.2:free[s]=0
                elif far>.3:q['p']=s
    # قطع صغيرة قريبة من الإيد (شرر، لهب) بتمشي معها
        for q in L:
            m=(q['lo']+q['hi'])/2;k=1 if s==1 else -1
            if q['p']==0 and q['d']<.95 and k*m.x>.78 and (m-V(h)).length<.85:q['p']=s
    # توزيع المثلثات حسب الحجم والتفصيل
    lo,hi=0,4000
    cnt=lambda K:sum(min(q['n'],max(12,K*q['d']**.8*(1.5 if q['p'] in(4,) else 1)*min(1,(q['n']/900)**.35))) for q in L)
    for _ in range(40):
        K=(lo+hi)/2
        if cnt(K)>budget:hi=K
        else:lo=K
    P=[];bv=[];bi=[]
    for q in L:
        t=min(q['n'],max(12,lo*q['d']**.8*(1.5 if q['p']==4 else 1)*min(1,(q['n']/900)**.35)));me=q['me']
        if t<q['n']*.97:
            ob=bpy.data.objects.new('x',me);C.objects.link(ob);d=ob.modifiers.new('d','DECIMATE');d.ratio=t/q['n'];d.use_collapse_triangulate=True;bpy.context.view_layer.update();g=bpy.context.evaluated_depsgraph_get();m2=bpy.data.meshes.new_from_object(ob.evaluated_get(g),depsgraph=g);bpy.data.objects.remove(ob);me=m2
        for f in me.polygons:f.use_smooth=True
        if hasattr(me,'set_sharp_from_angle'):me.set_sharp_from_angle(angle=.85)
        q['me']=me;b0=len(bv);bv+=[v.co.copy() for v in me.vertices];bi+=[tuple(b0+i for i in f.vertices) for f in me.polygons if len(f.vertices)==3]
    T=BVHTree.FromPolygons(bv,bi);dirs=[]
    for i in range(20):
        z=1-(i+.5)/20;t=i*2.39996;r_=math.sqrt(1-z*z);dirs.append(V((r_*cos(t),r_*sin(t),z)))
    vs=[];key={};ix=[]
    for q in L:
        me=q['me'];cn=me.corner_normals;ms=[_mat(m) for m in me.materials if m] or [_mat(DK)];ao={};co_={};p=q['p']
        for f in me.polygons:
            if len(f.vertices)!=3:continue
            m=ms[min(f.material_index,len(ms)-1)];tri=[]
            for li in f.loop_indices:
                vi=me.loops[li].vertex_index;c=me.vertices[vi].co;n=cn[li].vector
                if n.length<.5:n=f.normal
                on=_oct(n);k=(id(q),vi,on,f.material_index)
                if k not in key:
                    if vi not in ao:
                        nn=me.vertices[vi].normal
                        if nn.length<.5:nn=f.normal
                        h=99 if q['sh'] else 0
                        if m[3]<1:
                            for sg in((1,-1) if q['sh'] else (1,)):
                                ns=nn*sg;R=ns.to_track_quat('Z','Y').to_matrix();h1=0
                                for d in dirs:
                                    hit=T.ray_cast(c+ns*.012,R@d,.7)
                                    if hit[0] is not None:h1+=(1-hit[3]/.7)**.6
                                h=min(h,h1) if q['sh'] else h1
                        else:h=0
                        gz=max(0,1-c.z/.5)*.25;ao[vi]=max(.12,1-1.15*h/len(dirs))*(1-gz)
                    col=_lin(m[0](c));al=m[4];key[k]=len(vs)
                    vs.append(struct.pack('<hhhbbBBBBBBBB',*[max(-32767,min(32767,round(x*7000))) for x in c],*on,*[round(x*255) for x in col],round(max(0,min(1,m[1]))*255),(round(m[2]*15)<<4)|round(max(0,min(1,al))*15),min(255,round(m[3]*25)),round(ao[vi]*255),p|(m[5]<<4)))
                tri.append(key[k])
            if len(set(tri))==3:ix.append((tri,m[4]<.97))
    assert len(vs)<65536,len(vs)
    ix.sort(key=lambda t:t[1]);sol=sum(1 for t in ix if not t[1]);z=[struct.unpack('<h',v[4:6])[0]/7000 for v in vs];x=[struct.unpack('<h',v[0:2])[0]/7000 for v in vs]
    H={'v':len(vs),'t':len(ix),'s':sol,'ez':round(sum(TG['eyez'])/len(TG['eyez']),3) if TG['eyez'] else 0,'fr':[free[1] if 1 in TG['hand'] else 0,free[2] if 2 in TG['hand'] else 0],'h':round(max(z),2),'x':[round(min(x),2),round(max(x),2)],'rim':RIM}
    h=json.dumps(H,separators=(',',':')).encode();h+=b' '*((4-(8+len(h))%4)%4)
    raw=b'OXM1'+struct.pack('<I',len(h))+h+b''.join(vs)+b''.join(struct.pack('<HHH',*t[0]) for t in ix)
    with open(path,'wb') as F:F.write(gzip.compress(raw,9,mtime=0))
    print('OXM',name,H,len(raw)//1024,'KB ->',len(gzip.compress(raw,9))//1024,'KB')
