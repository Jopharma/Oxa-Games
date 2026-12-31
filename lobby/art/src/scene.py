"""خلفيات اللوبي: مشهد كامل لكل لعبة. python scene.py <kd|jb|...> <w> <h> <spp> <out.png>
بيطلع <out.png> (شفافة السما) و<out>-z.png (العمق). بعدها scenepost.py بيركّب السما والضباب ويضغطهم."""
import os,sys
A_=sys.argv[:];sys.argv=[A_[0],'0','0','0','x']
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'skin.py'),encoding='utf8').read();exec(src[:src.index('# ---- الجسم ----')])
NAME,W_,H_,SPP,OUT=A_[1],int(A_[2]),int(A_[3]),int(A_[4]),A_[5];PORT=H_>W_;R=random.Random(7)
# نسخ سريعة من الأدوات: شبكة وحدة لكل شكل بدل bpy.ops (المشهد فيه آلاف القطع)
import bmesh
_C={};_MC={};_M0=M
def GL(c,e=5):return M(c,.4,0,round(e**.62*.72,2))
def M(*a,**k):
    q=(a,tuple(k.items()))
    if q not in _MC:_MC[q]=_M0(*a,**k)
    return _MC[q]
def _in(key,f,mat,l,r,s=(1,1,1),bev=0):
    key=key+(mat.name,)
    if key not in _C:
        me=bpy.data.meshes.new('q');bm=bmesh.new();f(bm);bm.to_mesh(me);bm.free();me.materials.append(mat);me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));me.set_sharp_from_angle(angle=.7);_C[key]=me
    o=bpy.data.objects.new('q',_C[key]);C.objects.link(o);o.location=l;o.rotation_euler=r;o.scale=s
    if bev:
        d=o.modifiers.new('b','BEVEL');d.width=bev;d.segments=2;d.limit_method='ANGLE';d.angle_limit=.6;d=o.modifiers.new('w','WEIGHTED_NORMAL');d.keep_sharp=True
    return o
def box(l,s,mat,bev=.03,r=(0,0,0)):
    if min(s)<.12 or bev<.012:return _in(('b',),lambda bm:bmesh.ops.create_cube(bm,size=1),mat,l,r,s)
    s=tuple(round(x,4) for x in s);return _in(('b',s),lambda bm:(bmesh.ops.create_cube(bm,size=1),bmesh.ops.scale(bm,vec=s,verts=bm.verts)),mat,l,r,(1,1,1),bev)
def cyl(l,r1,r2,h,mat,n=48,bev=.02,r=(0,0,0)):
    k=r2/r1
    return _in(('c',round(k,4),n),lambda bm:bmesh.ops.create_cone(bm,cap_ends=True,segments=n,radius1=1,radius2=k,depth=1),mat,l,r,(r1,r1,h)) if bev<.012 or r1<.12 else _in(('c',round(r1,3),round(r2,3),round(h,3),n),lambda bm:bmesh.ops.create_cone(bm,cap_ends=True,segments=n,radius1=r1,radius2=r2,depth=h),mat,l,r,(1,1,1),bev)
def sph(l,r,mat,s=(1,1,1),rot=(0,0,0)):
    n=(40,24) if r>.25 else (16,10);return _in(('s',n),lambda bm:bmesh.ops.create_uvsphere(bm,u_segments=n[0],v_segments=n[1],radius=1),mat,l,rot,tuple(r*x for x in s))
def rod(a,b,r,mat,r2=None):
    a,b=V(a),V(b);d=b-a;return cyl((a+b)/2,r,r2 if r2 is not None else r,d.length,mat,12,0,d.to_track_quat('Z','Y').to_euler())
def rb(l,s,mat,b=.12,r=(0,0,0),seg=5):
    s=tuple(round(x,4) for x in s);o=_in(('b',s),lambda bm:(bmesh.ops.create_cube(bm,size=1),bmesh.ops.scale(bm,vec=s,verts=bm.verts)),mat,l,r);d=o.modifiers.new('b','BEVEL');d.width=min(b,min(s)*.49);d.segments=4;d.limit_method='NONE';return o
def world(c,s):
    W=bpy.data.worlds.new('w');S.world=W
    try:W.use_nodes=True
    except Exception:pass
    b=next(n for n in W.node_tree.nodes if n.type=='BACKGROUND');b.inputs[0].default_value=hx(c);b.inputs[1].default_value=s
def sun(rot,e,c,ang=.05):
    d=bpy.data.lights.new('s','SUN');d.energy=e;d.color=hx(c)[:3];d.angle=ang;o=bpy.data.objects.new('s',d);C.objects.link(o);o.rotation_euler=rot
def pt(l,e,c,r=.15):
    d=bpy.data.lights.new('p','POINT');d.energy=e;d.color=hx(c)[:3];d.shadow_soft_size=r;o=bpy.data.objects.new('p',d);C.objects.link(o);o.location=l;o.visible_glossy=False
def spot(l,t,e,c,a=.6,b=.6,r=.3):
    d=bpy.data.lights.new('p','SPOT');d.energy=e;d.color=hx(c)[:3];d.spot_size=a;d.spot_blend=b;d.shadow_soft_size=r;o=bpy.data.objects.new('p',d);C.objects.link(o);o.location=l;aim(o,t)
def rough(col,col2,sc=1,r=.85,bump=.3,met=0,coat=0,lay=0):
    """خامة طبيعية: لونين بضجيج + بروز. lay>0 طبقات أفقية (صخر البترا)"""
    m=bpy.data.materials.new('r')
    try:m.use_nodes=True
    except Exception:pass
    T=m.node_tree;N=T.nodes;L=T.links;b=next(n for n in N if n.type=='BSDF_PRINCIPLED');g=N.new('ShaderNodeNewGeometry');no=N.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=sc;no.inputs['Detail'].default_value=8;L.new(g.outputs['Position'],no.inputs['Vector']);cr=N.new('ShaderNodeValToRGB');e=cr.color_ramp.elements;e[0].position=.35;e[0].color=hx(col);e[1].position=.65;e[1].color=hx(col2);f=no.outputs[0]
    if lay:
        w=N.new('ShaderNodeTexWave');w.bands_direction='Z';w.inputs['Scale'].default_value=lay;w.inputs['Distortion'].default_value=5;w.inputs['Detail'].default_value=4;w.inputs['Detail Scale'].default_value=.6;L.new(g.outputs['Position'],w.inputs['Vector']);mx=N.new('ShaderNodeMath');mx.operation='MULTIPLY_ADD';mx.inputs[1].default_value=.32;ad=N.new('ShaderNodeMath');ad.operation='MULTIPLY';ad.inputs[1].default_value=.68;L.new(no.outputs[0],ad.inputs[0]);L.new(w.outputs['Fac'],mx.inputs[0]);L.new(ad.outputs[0],mx.inputs[2]);f=mx.outputs[0]
    L.new(f,cr.inputs[0]);L.new(cr.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=r;b.inputs['Metallic'].default_value=met;b.inputs['Coat Weight'].default_value=coat
    if bump:
        bp=N.new('ShaderNodeBump');bp.inputs['Strength'].default_value=bump;bp.inputs['Distance'].default_value=.12;L.new(f,bp.inputs['Height']);L.new(bp.outputs[0],b.inputs['Normal'])
    return m
def ground(m,h=None,x=70,y0=-8,y1=90,n=90):
    from mathutils import noise
    h=h or (lambda x,y:0)
    sheetm([((-x+2*x*i/n),(y0+(y1-y0)*(j/n)**1.6)) for j in range(n+1) for i in range(n+1)],n,h,m)
def sheetm(P,n,h,m):
    vs=[(x,y,h(x,y)) for x,y in P];w=n+1;fs=[(j*w+i,j*w+i+1,(j+1)*w+i+1,(j+1)*w+i) for j in range(n) for i in range(n)];me=bpy.data.meshes.new('g');me.from_pydata(vs,[],fs);me.polygons.foreach_set('use_smooth',[True]*len(fs));o=bpy.data.objects.new('g',me);C.objects.link(o);me.materials.append(m);return o
from mathutils import noise as NZ
fr=lambda x,y,s,o=4:NZ.fractal(V((x*s,y*s,3.1)),1,2,o)
def rockwall(side,x0,y0,y1,h,m,amp=1.6,top=0):
    """جدار صخري عمودي بتعرّجات"""
    nu,nv=70,44;vs=[]
    for j in range(nv+1):
        for i in range(nu+1):
            y=y0+(y1-y0)*i/nu;z=h*j/nv;d=NZ.fractal(V((y*.16,z*.22,side*5)),1,2,5)*amp+NZ.fractal(V((y*.7,z*1.6,side*9)),1,2,3)*.3+sin(y*.33+side)*.9;vs.append((side*(x0(y)+d+top*(z/h)**2),y,z))
    w=nu+1;fs=[(j*w+i,j*w+i+1,(j+1)*w+i+1,(j+1)*w+i) for j in range(nv) for i in range(nu)];me=bpy.data.meshes.new('g');me.from_pydata(vs,[],fs);me.polygons.foreach_set('use_smooth',[True]*len(fs));o=bpy.data.objects.new('g',me);C.objects.link(o);me.materials.append(m)
def strl(a,b,n,c,sag=.8,r=.07,e=9):
    a,b=V(a),V(b);P=[a.lerp(b,i/n)-V((0,0,sag*4*(i/n)*(1-i/n))) for i in range(n+1)];tube([tuple(p) for p in P[::max(1,n//6)]],.012,DK)
    for i,p in enumerate(P[1:-1]):sph(p-V((0,0,.1)),r,GL(c if isinstance(c,str) else c[i%len(c)],e))
def palm(x,y,h=5,s=1):
    tube([(x,y,0),(x+.15*s,y,h*.5),(x+.5*s,y,h)],[.24,.18,.14],M('#7a5636',.9));g=M('#3f7a35',.7)
    for i in range(13):
        a=i*2.4;L=2.1+.4*(i%3);u=.5+.3*(i%3);tube([(x+.5*s,y,h),(x+.5*s+L*.5*cos(a),y+L*.5*sin(a),h+u),(x+.5*s+L*cos(a),y+L*sin(a),h-.3+u*.3)],[.05,.16,.01],g)
def tree(x,y,z=0,s=1,c='#2c6b42'):
    cyl((x,y,z+.4*s),.12*s,.1*s,.8*s,M('#5a3d26',.9),8,0)
    for i in range(4):cyl((x,y,z+(1.0+.62*i)*s),(.95-.2*i)*s,.05*s,1.05*s,M(c,.85),9,0)
def house(x,y,z,w,d,h,wall,lit=.45,seed=0,win='#ffcf7a',shop=None,face=-1):
    q=random.Random(seed*7+int(x*13));box((x,y,z+h/2),(w,d,h),wall,.02);box((x,y,z+h+.05),(w+.16,d+.16,.14),wall,.02);nx=max(2,int(w/1.0));nz=max(1,int(h/1.25));dk=M('#1a2433',.15,.3)
    for i in range(nx):
        for j in range(nz):
            if shop and j==0:continue
            wx=x-w/2+w*(i+.5)/nx;wz=z+h*(j+.55)/nz;l=q.random()<lit;box((wx,y-d/2-.01,wz),(.46,.05,.62),GL(q.choice([win,'#ffe2a6','#ffb75e']),q.choice((1.3,2,2.9))) if l else dk,.005)
            if q.random()<.28:box((wx,y-d/2-.22,wz-.4),(.74,.42,.06),wall,.01);[rod((wx+k*.09-.32,y-d/2-.42,wz-.38),(wx+k*.09-.32,y-d/2-.42,wz-.08),.01,DK) for k in range(8)]
    if q.random()<.7:cyl((x+w*.2,y,z+h+.55),.32,.32,.7,M('#e8edf2',.4),14,.03)
    if q.random()<.6:rod((x-w*.25,y,z+h),(x-w*.25,y,z+h+1.1),.02,DK);cyl((x-w*.25,y-.1,z+h+.9),.3,.12,.12,M('#cfd6de',.4),16,0,(1.1,0,.4))
def hill(cx,cy,rx,ry,hz):return lambda x,y:hz*math.exp(-((x-cx)/rx)**2-((y-cy)/ry)**2)
def lamp(x,y,h=4,c='#ffd08a',e=160,side=1):
    rod((x,y,0),(x,y,h),.06,DK);tube([(x,y,h),(x-side*.3,y,h+.35),(x-side*.9,y,h+.3)],.04,DK);sph((x-side*.9,y,h+.18),.15,GL(c,14),(1,1,.6));spot((x-side*.9,y,h+.05),(x-side*.9,y-.2,0),e,c,1.9,.9)
SKY={};FOCUS=9
# ---- المشاهد ----
def kd():
    global SKY;SKY=dict(top='#1a2f78',mid='#5a6fd0',hor='#ffb98a',sun=(.3,.02,'#ffe0b0'),cloud='#ffd9c8',fog='#c99ab8',fd=(20,95,.75))
    world('#8fa4e8',.55);sun((1.05,0,.9),4.2,'#ffc890',.03);f=hill(0,31,17,12,7.5);g=lambda x,y:max(-.0,f(x,y)+hill(-30,62,20,16,11)(x,y)+hill(34,58,20,15,12)(x,y)+.5*fr(x,y,.12)*min(1,max(0,y-5)/8))
    ground(rough('#3f7a3a','#7fae4a',.35,.95,.4),g);st=rough('#b8a888','#dccfb2',1.4,.9,.5);s2=M('#a89a80',.9);rf=M('#1f6fe0',.4,0,0,.4);w=GL('#ffcf7a',5)
    def tw(x,y,r,h,rh,z):
        cyl((x,y,z+h/2),r*1.08,r,h,st,28,.02);cyl((x,y,z+h),r*1.05,r*1.3,.35,s2,28,.03)
        for i in range(12):a=i/12*tau;box((x+r*1.2*cos(a),y+r*1.2*sin(a),z+h+.35),(.32*r,.32*r,.4),st,.02,(0,0,a))
        cyl((x,y,z+h+.4+rh/2),r*1.16,.02,rh,rf,28,.01);sph((x,y,z+h+.45+rh),.12,GOLD);rod((x,y,z+h+rh+.3),(x,y,z+h+rh+1.7),.035,GOLD);poly([(0,0),(1.2,.3),(0,.62)],.03,RED,(x,y,z+h+rh+1.0),(r90,0,.15),.01)
        for k in range(3):box((x-.0+(k-1)*r*.55,y-r*.96+abs(k-1)*r*.14,z+h*(.4+.2*(k%2))),(.2,.15,.6),w,.03)
    z=6.2;
    for x,y,r,h,rh in((-6,26,1.2,4.4,2.6),(6,26,1.2,4.4,2.6),(-2.9,29,1.05,7.4,2.8),(3.2,29.5,1.0,6.6,2.6),(0,31,2.0,8.6,4.2),(-6.2,34,1.1,5.4,2.4),(6.3,34,1.1,5.4,2.4)):tw(x,y,r,h,rh,z-1)
    for x,w_ in((-3.6,3.8),(3.6,3.8)):
        box((x,26,z+.6),(w_,.8,3.6),st,.03);[box((x-w_/2+.3+i*.62,26,z+2.65),(.36,.8,.5),st,.02) for i in range(6)]
    box((0,25.7,z+.9),(3.6,1.2,4.6),st,.05);cyl((0,25.0,z+.4),1.0,1.0,.3,M('#4a2c18',.7),32,.02,(r90,0,0));box((0,25.0,z-.6),(2,.3,2),M('#4a2c18',.7),.02);tor((0,24.9,z+.4),1.05,.12,GOLD,(r90,0,0));spot((0,18,4),(0,27,9),1500,'#ffb060',1.1)
    pts=[(1.2*sin(i*.5)*(i/9),3+i*2.3) for i in range(10)];pm=rough('#c9a878','#e4cfa0',1.2,.95,.3);n_=60;Q=[];
    for j in range(n_+1):
        y=-8+32.5*j/n_;c_=1.3*sin(y*.25)*max(0,min(1,(24-y)/12));w_=1.75-.028*y
        for i in range(9):x=c_+w_*(i/8*2-1)*(1+.08*sin(y*3+i));Q.append((x,y,g(x,y)+.16-(.2 if i in(0,8) else 0)))
    me=bpy.data.meshes.new('g');me.from_pydata(Q,[],[(j*9+i,j*9+i+1,j*9+i+10,j*9+i+9) for j in range(n_) for i in range(8)]);o=bpy.data.objects.new('g',me);C.objects.link(o);me.materials.append(pm);me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    for i in range(120):
        x=R.uniform(-32,32);y=R.uniform(7,55)
        if abs(x)<3.4+.06*y or (abs(x)<9 and 21<y<38):continue
        tree(x,y,g(x,y)-.1,R.uniform(.9,1.9),R.choice(['#2c6b42','#24583a','#3c7d44']))
    for k in(-1,1):
        x=k*4.3;rod((x,4.5,0),(x,4.5,6.2),.09,GOLD);poly([(-.75,0),(.75,0),(.75,-2.6),(0,-3.2),(-.75,-2.6)],.04,M('#1f4fc8',.7),(x-k*.8,4.45,5.9),(r90,0,k*.1),.01);star5((x-k*.8,4.35,4.5),.42,.05,GOLD);sph((x,4.5,6.3),.16,GOLD);[blob((k*(5.2+j*.9),5+j*.7,.3),(.7,.6,.5-.08*j),rough('#8a8478','#b4ac9c',1.5),2.6) for j in range(3)]
def jb():
    """سطح بعمّان بليل: قعدة وأضوية"""
    global SKY;SKY=dict(top='#0a0f33',mid='#3a1f6a',hor='#c25a8a',stars=1,moon=(-.28,.3),fog='#6a3a78',fd=(25,110,.7))
    world('#5a4aa0',.4);amman(26,110,2.0,.55);tl=rough('#8a7a78','#b09a90',.9,.7,.15);box((0,4,-.2),(26,24,.4),tl,.02);[box((x,4,.005),(.03,24,.02),M('#5a4e50',.9),0) for x in range(-12,13,2)];wl=rough('#cbb9a0','#e6d6bc',1.1,.9,.3);box((0,14,.55),(26,.4,1.1),wl,.04);[box((k*12,4,.55),(.4,20,1.1),wl,.04) for k in(-1,1)]
    a=['#ffd27a','#ff7ac8','#7ae8ff','#ffd27a','#b48aff']
    for k in(-1,1):rod((k*7,3,0),(k*7,3,6.2),.07,DK);rod((k*7,13.5,0),(k*7,13.5,6.4),.07,DK);strl((k*7,3,6.1),(k*7,13.5,6.3),16,a);strl((k*7,3,6.1),(0,13.5,6.0),18,a,1)
    strl((-7,3,6.1),(7,3,6.1),24,a,.9);strl((-7,13.5,6.3),(7,13.5,6.3),24,a,.9);strl((-7,8,6.2),(7,8,6.2),24,a,1)
    rd=rough('#8a1f3a','#b02a4a',3,.85,.1);cu=[M(c,.8) for c in('#ffb52e','#2ab8c8','#f4ead8','#7a3ac8')]
    for k in(-1,1):
        rb((k*6.0,8.4,.45),(1.7,6,.7),rd,.2);rb((k*6.8,8.4,1.05),(.5,6,1.3),rd,.2);[rb((k*6.2,6.3+1.25*i,1.15),(.35,.95,.8),cu[(i+k)%4],.14,(0,-k*.3,0)) for i in range(4)]
    rb((0,12.3,.45),(9,1.6,.7),rd,.2);rb((0,13.0,1.05),(9,.5,1.3),rd,.2);[rb((-3.6+1.45*i,12.4,1.15),(1.0,.35,.8),cu[i%4],.14,(.25,0,0)) for i in range(6)]
    box((0,8.6,.02),(8.2,5.2,.05),M('#7a1f3a',.95),.01);box((0,8.6,.05),(7.4,4.4,.03),M('#d8b06a',.95),.01);box((0,8.6,.07),(6.8,3.8,.03),M('#5a1430',.95),.01);cyl((0,8.8,.5),1.3,1.2,.12,M('#7a4a26',.4,0,0,.5),40,.03);cyl((0,8.8,.25),.25,.5,.5,M('#5a3418',.5),20,.02);sph((-.4,8.6,.85),.28,GOLD,(1,1,1.1));tube([(-.4,8.6,1.1),(-.4,8.6,1.4)],[.14,.05],GOLD);[cyl((.2+.32*i,8.4+.2*(i%2),.65),.09,.07,.16,WH,16,.01) for i in range(4)]
    # فقاعات نيون
    for x,y,z,c,s in((-3.6,15.5,5.4,'#ff5ac0',1.5),(3.8,16,5.0,'#ffc53a',1.25)):
        P=rr(2.4*s,1.6*s,.4*s);tube([(x+p[0],y,z+p[1]) for p in P]+[(x+P[0][0],y,z+P[0][1])],.075,GL(c,8));tube([(x-.3*s,y,z-.8*s),(x-.6*s,y,z-1.3*s),(x+.15*s,y,z-.8*s)],.07,GL(c,8));[sph((x+(i-1)*.55*s,y,z),.15*s,GL('#ffffff',5)) for i in range(3)];pt((x,y-1.2,z),140,c,.5);rod((x,y+.1,0),(x,y+.1,z-.8*s),.06,DK)
    pt((0,8,5.4),1100,'#ffc080',1.2);area((0,-3,9),(0,8,0),900,'#ffb8d8',6);pt((-5,6,4.5),160,'#ff8ad0',.8);pt((5,6,4.5),160,'#8ac8ff',.8);[(cyl((k*8.6,5+3*j,.4),.45,.35,.8,M('#a8502c',.8),20,.03),[blob((k*8.6+.4*cos(i*2),5+3*j+.4*sin(i*2),1.1+.12*i),(.36,.36,.32),M('#3a7a40',.8),2) for i in range(6)]) for k in(-1,1) for j in range(3)]
def amman(y0,y1,z=0,lit=.5,g=None,n=170,wide=1):
    """تلال عمّان: بيوت حجر أبيض فوق بعض"""
    h=lambda x,y:-3+(5.5*fr(x+9,y,.035,2)+9*max(0,(y-y0)/(y1-y0))**.8+3.4*(abs(x)/40))+z
    ground(M('#2a2838',.95),h,95,y0-6,y1+12);W=[rough(a,b,.8,.9,.1) for a,b in(('#b8a88e','#d8cab0'),('#a8987e','#ccbc9c'),('#c4b8a4','#e2d8c4'))];q=random.Random(3)
    for i in range(n):
        y=y0+(y1-y0)*(i/n)**1.2;x=q.uniform(-1,1)*(16+y*.62)*wide;H=q.uniform(2.2,5.5);house(x,y,h(x,y)-1,q.uniform(2.2,4.2),q.uniform(2,3.4),H+1,q.choice(W),lit,i)
    return h
def fl():
    """استوديو مسابقات"""
    global SKY;SKY=dict(top='#12040c',mid='#3a0a1a',hor='#7a1a24',fog='#5a1220',fd=(16,48,.55))
    world('#5a2030',.25);box((0,14,-.1),(70,60,.2),M('#2a0f18',.3,.2,0,.6),.01);wp=[M('#4a1020',.4,.3,0,.5),M('#5c1626',.4,.3,0,.5),M('#38101c',.4,.3,0,.5)]
    for i in range(-13,14):
        for j in range(8):
            hx_=i*2.1;hz_=j*2.42+(i%2)*1.21+.6;hexa((hx_,27+R.uniform(-.5,.3)-abs(i)*.45,hz_),1.36,.5,GL(['#ff4a5a','#ffb03a','#ff6ab0'][(i+j)%3],2.6) if R.random()<.13 else wp[(i*3+j)%3],(r90,0,0),.08)
    for k in(-1,1):
        for i in range(4):x=k*(8.4+i*2.6);cyl((x,19-i*1.6,5),.42,.42,10,M('#2a0c16',.3,.4,0,1),20,.05);[tor((x,19-i*1.6,1.2+1.5*q),.47,.07,GL(['#ffb03a','#ff4a5a'][(q+i)%2],7)) for q in range(6)]
    y=17;z=6.4;cyl((0,y,z),5.0,5.0,1.1,M('#d82a2a',.25,.1,0,1),96,.2,(r90,0,0));tor((0,y-.6,z),4.75,.38,GOLD,(r90,0,0),96);cyl((0,y-.5,z),4.5,4.5,.2,M('#fff6e6',.4,0,.8),96,0,(r90,0,0));ink=M('#1a1a28',.4)
    for i in range(60):a=i/60*tau;b=i%5==0;q=3.9 if b else 4.15;box((q*sin(a),y-.68,z+q*cos(a)),(.22 if b else .07,.06,.75 if b else .28),ink,.01,(0,a,0))
    poly([(0,0)]+[(4.3*sin(math.radians(t)),4.3*cos(math.radians(t))) for t in range(-62,1,4)],.03,M('#ff3a34',.4,0,1.6),(0,y-.64,z),(r90,0,0),.004)
    for a,L,w_ in((-62,2.6,.34),(0,3.7,.24)):a=math.radians(a);box((L*.42*sin(a),y-.8,z+L*.42*cos(a)),(w_,.1,L),ink,.04,(0,a,0))
    sph((0,y-.85,z),.36,GOLD)
    for k in(-1,1):sph((k*3.1,y,z+5.1),1.4,GOLD,(1,1,.72),(0,k*.55,0));rod((k*2.6,y,.2),(k*2.2,y,z-4.2),.4,GOLD)
    for i in range(5):q=7+i*2.0;tube([(q*cos(t),y+1.5+i*1.4,.2+q*.9*sin(t)) for t in [pi*j/14 for j in range(15)]],.1,GL(['#ff4a5a','#ffb03a'][i%2],7-i))
    for k in(-1,1):
        for i in range(4):
            x=k*(6.6+i*2.7);yy=13-i*2.3;box((x,yy,1.9+.25*i),(1.9,.16,2.5),WH,.06,(0,0,-k*.35));c=['#7fd0ff','#ffd08a','#9affc0','#ffb0d8'][i];box((x-k*.03,yy-.1,2.1+.25*i),(1.6,.1,1.7),M(c,.5,0,.7),.02,(0,0,-k*.35));e=[lambda x,y,z:cyl((x,y,z),.6,.02,.9,M('#c88a4a',.8),4,.01),lambda x,y,z:sph((x,y,z),.42,M('#ff8a3a',.4)),lambda x,y,z:star5((x,y-.05,z),.55,.1,GOLD),lambda x,y,z:tor((x,y,z),.36,.12,M('#5a5af0',.3),(r90,0,0))][i];e(x-k*.05,yy-.25,2.0+.25*i);rod((x,yy,0),(x,yy,.8),.07,SIL)
        for i in range(3):spot((k*(3+3.4*i),6+3*i,13),(k*(1.5+2*i),12,0),2200,['#ff5a5a','#ffc45a','#ff8ab0'][i],.4,.5)
        [cyl((k*(9.5-.0*j),5+j*3.2,j*.0+.35),1.1,1.1,.7,M('#3a0f1c',.3,.3,0,.8),6,.05) for j in range(3)];[tor((k*9.5,5+j*3.2,.72),.95,.05,GL('#ff6a5a',8)) for j in range(3)]
    for i in range(26):a=i/26*tau;pass
    area((0,2,12),(0,17,6),3200,'#fff0dc',6);[area((k*12,4,9),(k*3,18,6),1500,'#ff9a7a',5) for k in(-1,1)];[pt((k*6,24,6),1500,'#ff5a6a',1) for k in(-1,1)]
def fb():
    global SKY;SKY=dict(top='#050b22',mid='#12306a',hor='#3a78a8',stars=.5,fog='#4a90b8',fd=(22,95,.35))
    world('#6a90d0',.55);g1,g2=M('#2f9a3c',.9),M('#43b24a',.9)
    for i in range(16):box((0,-6+i*4,-.1),(70,4,.2),g1 if i%2 else g2,0)
    ln=M('#ffffff',.6,0,.3);tor((0,8,.02),5.5,.09,ln);box((0,8,.02),(60,.16,.03),ln,0);[box((k*9,28,.02),(.16,14,.03),ln,0) for k in(-1,1)];box((0,21,.02),(18,.16,.03),ln,0);box((0,35,.02),(60,.16,.03),ln,0)
    for s in(-1,1):rod((s*5,35,0),(s*5,35,3.6),.14,WH);rod((s*5,35,3.6),(s*5,38,0),.06,WH)
    rod((-5.1,35,3.6),(5.1,35,3.6),.14,WH);net=M('#dfe9f2',.6);[rod((x*.5-5,35,3.6),(x*.5-5,38,0),.02,net) for x in range(21)];[rod((-5,35+3*t/8,3.6-3.6*t/8),(5,35+3*t/8,3.6-3.6*t/8),.02,net) for t in range(9)]
    cw=['#e8323a','#f4f4f4','#111318','#2a9a4a','#e8b48a','#ffd23a','#2a6ad8'];CM=[M(c,.8) for c in cw];co=M('#2a3448',.8)
    # مدرجات وجمهور
    me=[];
    def crowd(f,n):
        """جمهور: مكعبات صغيرة بلون عشوائي"""
        by=[[[],[]] for _ in cw]
        for _ in range(n):
            p,k=f();V_,F_=by[R.randrange(len(cw))];b=len(V_);s=.23;h=R.uniform(.55,.85)
            for dx,dy,dz in((-s,-s,0),(s,-s,0),(s,s,0),(-s,s,0),(-s*.6,-s*.6,h),(s*.6,-s*.6,h),(s*.6,s*.6,h),(-s*.6,s*.6,h)):V_.append((p[0]+dx,p[1]+dy,p[2]+dz))
            F_+=[(b,b+1,b+5,b+4),(b+1,b+2,b+6,b+5),(b+2,b+3,b+7,b+6),(b+3,b,b+4,b+7),(b+4,b+5,b+6,b+7)]
        for i,(a,b) in enumerate(by):m=bpy.data.meshes.new('c');m.from_pydata(a,[],b);o=bpy.data.objects.new('c',m);C.objects.link(o);m.materials.append(CM[i])
    for r_ in range(16):
        box((0,44+r_*1.0,1.2+r_*.75),(76,1.0,.75),co,0)
        for k in(-1,1):box((k*(26+r_*1.0),18,1.2+r_*.75),(1.0,56,.75),co,0)
    crowd(lambda:((lambda r_:((R.uniform(-36,36),43.9+r_,1.58+r_*.75),0))(R.randrange(16))),2600);crowd(lambda:((lambda r_,k:((k*(25.9+r_),R.uniform(-4,44),1.58+r_*.75),0))(R.randrange(16),R.choice((-1,1)))),2600)
    box((0,42.6,1.1),(76,.2,1.6),M('#0f3f8a',.4,0,.4),.02);[box((-34+i*6.2,42.45,1.1),(4.6,.1,1.0),GL(['#28d4ee','#ffc53a','#ff5a7a','#7aff9a'][i%4],2.5),.05) for i in range(12)]
    box((0,60,15.4),(82,8,.4),DK,.05)
    for x in(-27,-9.5,9.5,27):
        rod((x*1.12,57,0),(x*1.12,57,22),.4,STEEL);box((x*1.12,56.5,23),(7,.5,3.4),DK,.1);[sph((x*1.12-2.7+1.08*i,56.1,22+1.0*j),.42,GL('#f4faff',22)) for i in range(6) for j in range(3)];spot((x*1.12,54,23),(x*.2,14,0),14000,'#e8f4ff',.9,.5,1)
    area((0,-4,18),(0,14,0),6500,'#dff0ff',12)
    for k in(-1,1):cyl((k*4.4,4.2,.3),.3,.06,.62,M('#ff7a1c',.4),28,.01);sph((k*3.5,6.2,.42),.42,WH);[sph((k*3.5+.36*cos(a),6.2+.36*sin(a)*.9,.42+.2*sin(a*2)),.14,BLK) for a in range(6)]
def khazneh(y,s,sd,sd2,dk,glow=None):
    B=lambda x,yy,z,a,b,c,m,bv=.03:box((x*s,y+yy*s,z*s),(a*s,b*s,c*s),m,bv*s);K=lambda x,yy,z,r1,r2,h,m,n=20:cyl((x*s,y+yy*s,z*s),r1*s,r2*s,h*s,m,n,.01*s)
    B(0,.3,.12,3.1,1.1,.24,sd);xs=(-1.25,-.78,-.32,.32,.78,1.25)
    for x in xs:K(x,-.1,1.12,.135,.12,1.62,sd,24);B(x,-.1,2.0,.34,.34,.16,sd);B(x,-.1,.3,.34,.34,.14,sd)
    B(0,.3,1.2,3.0,.35,1.9,sd2);B(0,.1,1.05,.62,.1,1.5,GL(glow,1.1) if glow else dk);B(0,.0,2.18,3.1,.62,.2,sd);poly([(-.95*s,0),(.95*s,0),(0,.42*s)],.4*s,sd,(0,y-.05*s,2.3*s),(r90,0,0),.02*s);B(0,.35,2.85,3.0,.3,1.3,sd2)
    for x in(-1.12,1.12):
        [K(x+k*.24,-.05,3.0,.09,.08,.9,sd) for k in(-1,1)];B(x,.02,3.52,.82,.5,.14,sd);poly([(-.42*s,0),(.42*s,0),((.42 if x<0 else -.42)*s,.36*s)],.35*s,sd,(x*s,y+.0*s,3.6*s),(r90,0,0),.02*s)
    K(0,.0,3.0,.34,.34,.9,sd2,32);[K(.4*cos(a),.0+.4*sin(a),3.0,.075,.065,.9,sd) for a in[pi+i*pi/5 for i in range(6)]];K(0,0,3.52,.54,.54,.14,sd,36);K(0,0,3.82,.52,.08,.5,sd,36);sph((0,y,4.2*s),.17*s,sd,(1,1,1.2))
def df():
    global SKY;SKY=dict(top='#2a78d8',mid='#7ac0f4',hor='#ffe6c0',cloud='#ffffff',sun=(-.3,.3,'#fff6e0'),fog='#f0c8a0',fd=(22,80,.45))
    world('#b8d4f8',.7);sun((.75,.0,-.6),4.6,'#fff0d8',.03);sd=rough('#de845a','#f0a478',1.5,.9,.3,0,0,.5);sd2=rough('#c0603c','#e0906a',.8,.92,.6,0,0,.22);ground(rough('#e8b478','#f6d29c',.6,.95,.25),lambda x,y:.25*fr(x,y,.2))
    khazneh(27,4.0,sd,sd2,M('#4a1f14',.95));rockwall(-1,lambda y:7.2+.12*(27-y) if y<30 else 6,12,46,26,sd2,2.2,-1);rockwall(1,lambda y:7.2+.12*(27-y) if y<30 else 6,12,46,25,sd2,2.2,-1);ro=sheetm([(-26+52*i/60,21*j/60) for j in range(61) for i in range(61)],60,lambda x,z:0,sd2);ro.data.vertices.foreach_set('co',[c for v in ro.data.vertices for c in(v.co.x,30.5+2*fr(v.co.x,v.co.y,.2)-(.0 if v.co.y<17 else (v.co.y-17)*.5),v.co.y*1.25)])
    P=['#ff4f9e','#22c8ee','#ffc42e','#8be03a','#8d5bff'];CC=[M(c,.3,0,0,.8) for c in P]
    for k in(-1,1):
        for i in range(3):
            x=k*(4.9+i*.9);y=7+i*4.2;cyl((x,y,.8),.55,.55,1.6,CC[i],32,.08);cyl((x,y,1.75),.62,.62,.25,WH,32,.05);rod((x-1.6,y-.6,1.5),(x+1.6,y+.6,1.5),.2,CC[(i+2)%5]);[sph((x+s*1.6,y+s*.6,1.5),.32,WH) for s in(-1,1)]
        rod((k*3.9,17,0),(k*3.9,17,5.2),.18,CC[1 if k>0 else 0]);sph((k*3.9,17,5.3),.32,GOLD)
        rod((k*6.6,5.5,0),(k*6.6,5.5,5),.06,WH);[box((k*6.6+.85,5.5,4.72-.3*i),(1.7,.03,.3),M(c,.8),0) for i,c in enumerate(('#111318','#f4f4f4','#0f8a4a'))];poly([(0,.45),(.85,0),(0,-.45)],.05,M('#d8202e',.8),(k*6.6+.0,5.47,4.42),(r90,0,0),.002);poly([((.13 if q%2==0 else .058)*sin(q*pi/7),(.13 if q%2==0 else .058)*cos(q*pi/7)) for q in range(14)],.03,M('#ffffff',.6,0,.3),(k*6.6+.27,5.42,4.42),(r90,0,0),.001)
    box((0,17,4.7),(7.6,.3,1.0),M('#ffffff',.5),.1);[box((-3.3+.6*i,16.8,4.95-.5*(i%2)),(.6,.06,.45),BLK,0) for i in range(12)];strl((-3.9,17,5.3),(-7,9,6),10,P,.6,.1,3);strl((3.9,17,5.3),(7,9,6),10,P,.6,.1,3)
def shopfront(x,y,w,h,awn,sign,wall,k=0,food=True):
    box((x,y+2,h/2),(w,4,h),wall,.04);box((x,y-.02,1.5),(w-.5,.1,2.5),M('#3a2412',.7),.02);box((x,y-.06,1.5),(w-.8,.1,2.2),M('#ffd08a',.5,0,2.6),.01);n=int(w/.42)
    for i in range(n):sheet(lambda u,v,i=i:(x-w/2+w*(i+u)/n,y-.1-1.5*v,3.3-.75*v-.12*(1-abs(2*u-1))*v*v),2,5,M(awn if i%2 else '#fff2dc',.7),.04)
    box((x,y-.15,3.95),(w-.3,.2,.9),M('#14202e',.4),.06);[sph((x-w/2+.3+(w-.6)*i/12,y-.3,3.95+s*.42),.06,GL('#ffe0a0',9)) for i in range(13) for s in(-1,1)];hexa((x,y-.3,3.95),.3,.08,GL(sign,5));[box((x+s*(.75+.42*j),y-.28,3.95),(.3,.06,.12),GL(sign,5),.02) for s in(-1,1) for j in range(max(1,int(w/2.2)))];pt((x,y-1.2,2.4),130,'#ffc070',.4)
    if food:box((x,y-.75,.6),(w-1.2,.7,1.15),M('#c8282a',.5,0,0,.4),.05);box((x,y-.78,1.22),(w-1,.9,.1),M('#9a5a2c',.5),.03);cyl((x-w*.25,y-.7,1.95),.34,.22,1.1,rough('#8a3f1a','#c8702e',4,.6,.6),20,.06);rod((x-w*.25,y-.7,1.2),(x-w*.25,y-.7,2.75),.04,SIL);[sph((x+w*.12+.24*i,y-.8,1.4),.13,rough('#7a4a18','#b0742a',9,.9,.6)) for i in range(5)]
def sn():
    """شارع أكل بوسط البلد"""
    global SKY;SKY=dict(top='#0a1030',mid='#3a2458',hor='#e07a4a',stars=.5,fog='#a05a4a',fd=(18,75,.6))
    world('#6a5a90',.4);amman(36,100,3,.6,n=110);box((0,14,-.1),(60,60,.2),rough('#3a3a42','#50505a',2,.45,.15,0,.3),0);W=[rough('#bcae94','#dccfb4',1,.9,.2),rough('#a89878','#cabb98',1,.9,.2)]
    for k in(-1,1):
        box((k*7.4,14,.08),(5,50,.26),rough('#8a8680','#a8a49c',2,.8,.1),.05)
        for i in range(5):
            y=6+i*6.4;c=['#e2322c','#1f8a5a','#d8a01e','#2a5ac8','#c8327a'][(i+(k>0)*2)%5];e=bpy.data.objects.new('e',None);C.objects.link(e);b4=set(C.objects);shopfront(0,0,5.6,9,c,['#ff6a4a','#5affb0','#ffd23a','#5ac8ff','#ff7ad0'][(i+(k>0)*2)%5],W[i%2],0,i%2==0);house(0,2,4.8,5.6,4,R.uniform(3.5,6),W[(i+1)%2],.6,i+k*9)
            for o in set(C.objects)-b4:
                if o.parent is None:o.parent=e
            e.location=(k*8.2,y,0);e.rotation_euler=(0,0,-k*(r90-.28))
        lamp(k*4.9,4.6,4.6,'#ffd08a',260,k);lamp(k*4.9,17,4.6,'#ffd08a',260,k)
        for i in range(2):x,y=k*(4.9+.2*i),7.6+4.4*i;cyl((x,y,.78),.5,.5,.06,M('#e8e0d0',.4),28,.02);cyl((x,y,.4),.05,.05,.75,SIL,12,0);[(cyl((x+s*.75,y+.1,.5),.2,.2,.08,RED,20,.02),cyl((x+s*.75,y+.1,.25),.03,.03,.5,SIL,8,0)) for s in(-1,1)]
    for i in range(4):strl((-5.6,8+6*i,5.4),(5.6,8+6*i,5.4),20,['#ffd27a','#ff8a5a','#7ae8ff'],1.1,.085)
def car(x,y,c,rz=0,s=1):
    e=bpy.data.objects.new('e',None);C.objects.link(e);b4=set(C.objects);m=M(c,.2,.3,0,1);blob((0,0,.62),(.92,2.1,.36),m,4);blob((0,.15,1.05),(.76,1.15,.4),M('#0c1420',.05,.2,0,1),3);blob((0,.15,1.36),(.68,.95,.1),m,3);[(cyl((sx*.86,sy*1.3,.36),.36,.36,.26,BLK,28,.05,(0,r90,0)),cyl((sx*.98,sy*1.3,.36),.2,.2,.06,SIL,20,.02,(0,r90,0))) for sx in(-1,1) for sy in(-1,1)];[rb((sx*.6,-2.08,.68),(.42,.08,.16),GL('#fff2d0',14),.03) for sx in(-1,1)];[rb((sx*.6,2.08,.7),(.42,.08,.14),GL('#ff2a2a',9),.03) for sx in(-1,1)]
    for o in set(C.objects)-b4:
        if o.parent is None:o.parent=e
    e.location=(x,y,0);e.rotation_euler=(0,0,rz);e.scale=(s,)*3
def st():
    """محطة الصحراوي وقت الغروب"""
    global SKY;SKY=dict(top='#2a2a6a',mid='#c8587a',hor='#ffb35a',sun=(.2,.03,'#fff0c0'),cloud='#ff9a7a',fog='#f09a6a',fd=(25,100,.65))
    world('#c88a90',.5);sun((1.28,0,.75),4.4,'#ffa060',.03);ground(rough('#c88a50','#e8b478',.3,.95,.3),lambda x,y:(0 if y<26 else (y-26)*.02)+.4*fr(x,y,.09)*min(1,max(0,abs(x)-9)/6)+hill(-32,75,20,14,13)(x,y)+hill(30,82,24,12,16)(x,y)+hill(2,95,30,10,10)(x,y));rk=rough('#a85a38','#d88a5a',.5,.95,.5,0,0,.2)
    box((0,12,.03),(26,56,.08),rough('#3a3c44','#4c4e56',1.6,.75,.15),0);or_=M('#e8622c',.35,0,0,.5);tl=M('#2b5d66',.4)
    for x in(-4.6,4.6):
        for y in(15,22):cyl((x,y,2.7),.24,.24,5.4,WH,24,.03);cyl((x,y,.4),.5,.5,.8,or_,24,.04)
        box((x,18.5,.12),(1.6,9.5,.26),M('#d8d4c8',.8),.08)
        for y in(16.6,20.4):rb((x,y,1.15),(.95,.65,1.9),or_,.12);rb((x,y-.34,1.55),(.7,.06,.6),GL('#9affd8',2.2),.03);rb((x,y,2.2),(1.05,.7,.3),WH,.08);tube([(x+.5,y-.1,1.6),(x+.85,y-.3,.9),(x+.5,y-.34,1.2)],.035,BLK)
    box((0,18.5,5.75),(15,11,.7),WH,.12);box((0,12.95,5.75),(15.1,.12,.5),or_,.03);box((0,18.5,5.36),(14.4,10.4,.06),M('#fff6e0',.4,0,1.2),0);[box((x,18.5,5.3),(.35,8,.06),GL('#fff2d8',9),0) for x in(-5,-1.7,1.7,5)];hexa((0,12.85,5.75),.62,.14,GOLD);area((0,18.5,5.2),(0,18.5,0),900,'#fff0d8',9)
    box((0,33,2.2),(17,5,4.4),rough('#d8c4a0','#eadcbc',1,.9,.2),.06);box((0,30.4,1.7),(12,.1,2.6),GL('#ffd49a',2.4),.02);[box((-6+1.5*i,30.3,1.7),(.12,.1,2.7),DK,0) for i in range(9)];box((0,30.1,3.7),(15,.5,1.0),tl,.05);[hexa((-5+2.5*i,29.8,3.7),.3,.06,GL('#ffe0a0',4)) for i in range(5)]
    car(-2.2,17.2,'#f2c21e',.0);car(2.3,20,'#2a6ad8',pi)
    for k in(-1,1):palm(k*9.6,9,6.4,k);palm(k*12,20,7.4,-k);palm(k*8.3,28,6,k);[blob((k*(8+j*1.4),6+j*2.2,.25),(.8,.6,.5),rk,2.5) for j in range(3)]
    rod((-8.4,12.5,0),(-8.4,12.5,8.5),.16,SIL);rb((-8.4,12.4,8.2),(3,.4,3.4),tl,.15);hexa((-8.4,12.1,8.8),.8,.1,GL('#ffb04a',3));[rb((-8.4,12.15,7.5-.42*j),(2.2,.06,.22),GL('#fff2d8',3),.03) for j in range(2)]
def petra():
    """السيق بليل: شموع عالأرض والخزنة بالآخر"""
    global SKY;SKY=dict(top='#050a24',mid='#101f4a',hor='#2a3a6a',stars=1.4,moon=(.03,.36),fog='#6a3a3a',fd=(16,60,.35))
    world('#3a4a90',.22);sun((.4,.25,.2),.7,'#8aa8ff',.1);sd=rough('#b8683e','#d08658',1.3,.92,.35,0,0,.5);sd2=rough('#8a3a22','#c8704a',.6,.95,.8,0,0,.2);ground(rough('#a87048','#c89468',.8,.95,.5),lambda x,y:.2*fr(x,y,.3))
    khazneh(33,3.7,sd,sd2,M('#2a0f0a',.95),'#ff9a3a');ro=sheetm([(-30+60*i/60,22*j/60) for j in range(61) for i in range(61)],60,lambda x,z:0,sd2);ro.data.vertices.foreach_set('co',[c for v in ro.data.vertices for c in(v.co.x,36.5+2*fr(v.co.x,v.co.y,.2),v.co.y*1.3)])
    WX=(4.6 if PORT else 7.4);[rockwall(k,lambda y:WX+.07*max(0,y-6)+(1.6 if y>24 else 0),-9,38,30,sd2,1.5,-1.6) for k in(-1,1)];bg=M('#ffd49a',.6,0,1.6)
    for k in(-1,1):
        for i in range(12):x=k*(3.6+.35*sin(i)+.05*i);y=4.5+i*2.3;cyl((x,y,.28),.2,.24,.55,bg,12,.03);sph((x,y,.42),.12,GL('#ffc060',16),(1,1,1.5));pt((x,y-.1,.85),60,'#ffb468',.12)
    for i in range(40):x,y=R.uniform(-6,6),R.uniform(25,31);cyl((x,y,.2),.14,.17,.4,bg,8,.02);sph((x,y,.3),.08,GL('#ffc060',16))
    for x in(-4,0,4):pt((x*1.0,29.0,1.2),620,'#ffc488',.6)
    pt((0,26,8),900,'#ffd0a0',1);pt((0,12,7),260,'#7a90ff',2);[blob((k*(4.8+.5*j),3.5+3*j,.3),(.8,.6,.55),sd2,2.4) for k in(-1,1) for j in range(3)]
def amn():
    """ليل عمّان: شارع وسيارات والجبال مضوية"""
    global SKY;SKY=dict(top='#04081e',mid='#101f58',hor='#4a4aa0',stars=.8,moon=(.27,.33),fog='#3a3a80',fd=(28,120,.6))
    world('#4a5ab0',.32);h=amman(30,120,2.5,.62,n=220);road=rough('#1c1e26','#2a2c36',1.4,.25,.1,0,.6);box((0,22,.0),(17,70,.1),road,0);[box((x,-4+i*4.5,.06),(.16,2.2,.02),M('#f4f4e0',.6,0,.5),0) for x in(-2.9,2.9) for i in range(13)];[box((k*8.2,22,.06),(.18,70,.02),M('#ffcf3a',.6,0,.4),0) for k in(-1,1)]
    for k in(-1,1):
        box((k*11.4,22,.15),(5,70,.36),rough('#7a7880','#94929a',2,.8,.1),.05);[lamp(k*8.9,5+9*i,5.6,'#ffcf8a',520,k) for i in range(5)]
        for i in range(5):house(k*14.6,7+7*i,0,5.4,6,R.uniform(6.5,11.5),rough('#b0a28a','#d4c6aa',.8,.9,.15),.55,i+k*5);c=['#ff4a7a','#3ad8ff','#ffc23a','#7aff9a','#b06aff'][(i+(k>0))%5];box((k*11.8,7+7*i,3.4),(.16,4.4,.9),GL(c,5),.1);pt((k*10.8,7+7*i,3.2),220,c,.5)
        [tube([(k*(1.2+3.2*j)+k*.55*s,1+j,.62),(k*(1.2+3.2*j)+k*.55*s,24,.62),(k*(1.2+3.2*j)+k*.55*s+2*sin(j),46,.62)],.045,GL('#ff3040' if k>0 else '#fff0d0',7)) for j in(1,) for s in(-1,1)]
    car(-4.6,9.5,'#e8501e',.25,1.15);car(4.7,12.5,'#1f6ae8',-.2,1.15);car(1.6,30,'#f2c21e',pi);car(-1.8,38,'#e8ecf2',0)
def cold():
    """مكتب المحقق"""
    global SKY;SKY=dict(top='#0a1020',mid='#1a2a4a',hor='#2a4a7a',fog='#1a2a48',fd=(20,60,.2))
    world('#5a7ac0',.75);area((0,0,11),(0,16,5),2600,'#ffdcb0',5);[pt((k*7.4,8.5,5.5),420,'#8ab8ff',.6) for k in(-1,1)];pt((0,9.5,3.4),260,'#ffcf8a',.3);wd=rough('#3a2214','#5c3820',2.4,.45,.15,0,.3);wl=rough('#25344a','#324560',1,.9,.15);box((0,6,-.1),(34,30,.2),wd,0);[box((-16+i*1.1,6,.005),(.025,30,.02),M('#1a0e08',.9),0) for i in range(30)];box((0,17,6),(34,.4,14),wl,0);box((0,16.7,1.4),(34,.2,2.8),wd,.02);box((0,16.55,2.85),(34,.3,.16),wd,.03)
    r=M('#c89a62',.9);box((0,16.45,6.9),(10.5,.2,6.4),M('#5a3620',.6),.08);box((0,16.33,6.9),(9.9,.1,5.8),rough('#b8864e','#d2a368',5,.95,.2),0);P=[(-3.6,8.6),(-.2,8.8),(3.4,8.5),(-3.0,5.6),(3.2,5.4),(.1,6.2)]
    for i,(x,z) in enumerate(P):a=R.uniform(-.1,.1);box((x,16.22,z),(1.7,.05,2.0),WH,.02,(0,a,0));box((x,16.17,z+.18),(1.4,.05,1.35),M(['#8ab8d8','#d8b88a','#8ad8a8','#d88a9a','#b09ad8','#e8d88a'][i],.6),0,(0,a,0));sph((x,16.12,z+.35),.3,DK,(1,.3,1.15));blob((x,16.12,z-.22),(.5,.08,.3),DK,2.3);sph((x,16.1,z+.95),.1,RED)
    for a,b in((0,1),(1,2),(0,3),(3,5),(5,4),(2,4),(1,5)):rod((P[a][0],16.05,P[a][1]+.95),(P[b][0],16.05,P[b][1]+.95),.025,M('#ff2a3a',.5,0,1.2))
    for x,z in((-1.9,7),(1.8,7.1),(-4.2,7),(4.3,6.9),(1.7,4.8)):box((x,16.2,z),(.9,.04,.7),M(['#fff2a0','#ffd0d8','#d0f0ff'][int(abs(x*7))%3],.8),0,(0,R.uniform(-.2,.2),0))
    spot((0,9,12),(0,16.5,6.8),5200,'#ffd8a0',.75,.7)
    for k in(-1,1):
        box((k*9.6,16.3,7.4),(5,.2,6.2),M('#0f1a2e',.1,.2,0,1),.05);box((k*9.6,16.25,7.4),(4.6,.1,5.8),GL('#4a78c8',.9),0);[box((k*9.6,16.05,4.7+.36*i),(4.7,.28,.03),M('#a8b4c4',.6),0,(.5,0,0)) for i in range(16)];spot((k*13,20,11),(k*4,6,0),2000,'#7aa8ff',.5,.3)
        box((k*7.4,10.5,1.6),(2.2,1.8,3.2),STEEL,.05);[(box((k*7.4,9.57,.55+1.0*i),(2.0,.06,.9),M('#6a7a8c',.35,.8),.03),box((k*7.4,9.5,.62+1.0*i),(.5,.08,.1),GOLD,.02)) for i in range(3)];[box((k*7.4+.3*j-.6,10.4,3.5+.1*j),(.25,1.4,.7),M(['#a83a2a','#c89a3a','#3a6a4a','#3a4a8a'][j%4],.8),.02) for j in range(5)]
    box((0,11.6,1.55),(7.4,2.4,.2),wd,.05);[box((k*3.1,11.6,.75),(1.0,2.1,1.5),wd,.04) for k in(-1,1)];cyl((-2.5,11.6,1.7),.4,.45,.1,DK,24,.02);tube([(-2.5,11.6,1.7),(-2.6,11.6,2.7),(-1.9,11.4,3.0)],.05,GOLD);cyl((-1.7,11.3,2.85),.5,.18,.45,M('#1f7a5a',.3,0,0,.8),32,.02,(0,.35,0));pt((-1.7,11.2,2.55),170,'#ffd890',.1);[box((1.6+.1*i,11.3-.05*i,1.7+.09*i),(1.5,1.1,.08),M(['#e8d09a','#d8b878'][i%2],.8),.01,(0,0,.2*i)) for i in range(4)];tor((.4,11.1,1.72),.42,.06,GOLD);rod((.75,10.9,1.72),(1.3,10.5,1.72),.07,LEA2);cyl((-.6,11.0,1.85),.18,.16,.34,WH,24,.02)
def hub():
    """ساحة أوكسا: بوابات سداسية بالفضاء"""
    global SKY;SKY=dict(top='#040a20',mid='#0a2a5a',hor='#1a7a9a',stars=1.2,neb='#7a3ad8',fog='#1a6a90',fd=(20,80,.5))
    world('#3a80b8',.3);box((0,25,-.2),(90,90,.4),M('#0a1a30',.08,.4,0,1),0);Cc=['#28d4ee','#ff5aa8','#ffc53a','#8d5bff','#4dff9a','#ff6a4a']
    for j in range(9):
        for i in range(-7,8):
            x=i*2.7+(j%2)*1.35;y=2+j*2.35
            if abs(x)>2.6 or y>6:hexa((x,y,.03),1.42,.06,M('#12304e',.2,.5,0,.8),(0,0,pi/6),.03)
            if (i*7+j*3)%11==0 and abs(x)>4:hexa((x,y,.09),1.2,.03,GL(Cc[(i+j)%6],2.2),(0,0,pi/6),.01)
    for i in range(7):
        a=(i-3)*.42;d=24;x,y=d*sin(a),4+d*cos(a);s=5.4 if i==3 else 3.6;c=Cc[i%6] if i!=3 else '#28d4ee';e=bpy.data.objects.new('e',None);C.objects.link(e);b4=set(C.objects);hexa((0,0,s*.95),s,.9,M('#16263e',.25,.6,0,.8),(r90,0,0),.12,s*.8);hexa((0,-.55,s*.95),s*.86,.12,GL(c,9),(r90,0,0),.03,s*.8);hexa((0,.2,s*.95),s*.8,.05,M(c,.4,0,.9),(r90,0,0),0);[hexa((0,-.1-.02*q,s*.95),s*(.62-.16*q),.04,GL(c,2.5+q),(r90,0,q*.0),0,s*(.58-.16*q)) for q in range(3)];pt((0,-3,s*.8),700,c,1)
        for o in set(C.objects)-b4:
            if o.parent is None:o.parent=e
        e.location=(x,y,0);e.rotation_euler=(0,0,-a)
    for i in range(26):
        x=R.choice((-1,1))*R.uniform(6,24);y=R.uniform(8,34);z=R.uniform(4,17);b=M(Cc[i%6],.2,.2,.25,1);hexa((x,y,z),R.uniform(.3,.9),.35,b,(R.uniform(0,3),R.uniform(0,3),0),.08)
    for k in(-1,1):cyl((k*6.4,7,.9),1.1,1.35,1.8,M('#16263e',.25,.6,0,.8),6,.06);hexa((k*6.4,7,2.7),.8,.3,GL(Cc[0 if k<0 else 2],3.5),(r90,0,.3*k),.08);area((k*9,2,9),(0,12,2),500,Cc[0 if k<0 else 3],5)
{'kd':kd,'jb':jb,'fl':fl,'fb':fb,'df':df,'sn':sn,'st':st,'pt':petra,'an':amn,'cold':cold,'hub':hub}[NAME]()
d=bpy.data.cameras.new('c');cam=bpy.data.objects.new('c',d);C.objects.link(cam);cam.location=(0,-9,2.1);cam.rotation_euler=(r90,0,0);S.camera=cam;d.sensor_fit='HORIZONTAL';d.sensor_width=36;d.clip_end=400
d.lens=58 if PORT else 27;SKY['sh']=d.shift_y=(.05 if PORT else .05);d.shift_y*=(H_/W_ if PORT else 1);SKY['sh']=d.shift_y;d.dof.use_dof=True;d.dof.focus_distance=22;d.dof.aperture_fstop=.35
S.render.engine='CYCLES';c=S.cycles;c.samples=SPP;c.use_adaptive_sampling=True;c.adaptive_threshold=.04;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.max_bounces=5;c.diffuse_bounces=2;c.glossy_bounces=3;c.device='CPU';c.sample_clamp_indirect=4
S.render.film_transparent=True;S.render.resolution_x=W_;S.render.resolution_y=H_;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.render.image_settings.file_format='PNG';S.render.image_settings.color_mode='RGBA';S.render.filepath=OUT;bpy.ops.render.render(write_still=True)
# العمق
m=bpy.data.materials.new('z')
try:m.use_nodes=True
except Exception:pass
T=m.node_tree;T.nodes.clear();cd=T.nodes.new('ShaderNodeCameraData');mt=T.nodes.new('ShaderNodeMath');mt.operation='DIVIDE';mt.inputs[1].default_value=130;em=T.nodes.new('ShaderNodeEmission');ou=T.nodes.new('ShaderNodeOutputMaterial');T.links.new(cd.outputs['View Z Depth'],mt.inputs[0]);T.links.new(mt.outputs[0],em.inputs[0]);T.links.new(em.outputs[0],ou.inputs[0])
S.view_layers[0].material_override=m;d.dof.use_dof=False;c.samples=4;c.use_denoising=False;c.max_bounces=0;S.view_settings.view_transform='Raw';S.view_settings.look='None';S.render.filepath=OUT[:-4]+'-z.png';S.render.image_settings.color_depth='16';bpy.ops.render.render(write_still=True)
import json;open(OUT[:-4]+'.json','w').write(json.dumps(SKY))
