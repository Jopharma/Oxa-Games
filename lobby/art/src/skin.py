import bpy,sys,math,random
from mathutils import Vector as V, Euler
name=sys.argv[1]; res=int(sys.argv[2]); spp=int(sys.argv[3]); out=sys.argv[4]
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene; C=S.collection; random.seed(4)
def hx(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in(0,2,4)]
    return [((x+.055)/1.055)**2.4 if x>.04045 else x/12.92 for x in c]+[1]
MC={}
def M(col,r=.35,m=0,e=0,coat=0,tr=0,al=1,sss=0):
    k=(col,r,m,e,coat,tr,al,sss)
    if k in MC:return MC[k]
    a=bpy.data.materials.new('m');
    try:a.use_nodes=True
    except Exception:pass
    b=next(n for n in a.node_tree.nodes if n.type=='BSDF_PRINCIPLED'); I=b.inputs
    I['Base Color'].default_value=hx(col);I['Roughness'].default_value=r;I['Metallic'].default_value=m
    if e:I['Emission Color'].default_value=hx(col);I['Emission Strength'].default_value=e
    if coat:I['Coat Weight'].default_value=coat;I['Coat Roughness'].default_value=.08
    if tr:I['Transmission Weight'].default_value=tr;I['IOR'].default_value=1.4
    if sss:I['Subsurface Weight'].default_value=sss;I['Subsurface Radius'].default_value=(.2,.1,.08)
    I['Alpha'].default_value=al
    MC[k]=a;return a
def fin(o,mat,bev=0,seg=3,smooth=True,sub=0):
    if mat:o.data.materials.append(mat)
    if bev:
        d=o.modifiers.new('b','BEVEL');d.width=bev;d.segments=seg;d.limit_method='ANGLE';d.angle_limit=.6
    if sub:
        d=o.modifiers.new('s','SUBSURF');d.levels=sub;d.render_levels=sub
    if smooth and hasattr(o.data,'polygons'):
        for p in o.data.polygons:p.use_smooth=True
        if not sub:
            d=o.modifiers.new('w','WEIGHTED_NORMAL');d.keep_sharp=True
            if hasattr(o.data,'set_sharp_from_angle'):o.data.set_sharp_from_angle(angle=.7)
    return o
def act(l,r,s=None):
    o=bpy.context.object;o.location=l;o.rotation_euler=r
    if s:o.scale=s
    return o
def box(l,s,mat,bev=.03,r=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1);o=act(l,r);o.scale=s;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);return fin(o,mat,bev)
def cyl(l,r1,r2,h,mat,n=48,bev=.02,r=(0,0,0)):
    if abs(r1-r2)<1e-6:bpy.ops.mesh.primitive_cylinder_add(vertices=n,radius=r1,depth=h)
    else:bpy.ops.mesh.primitive_cone_add(vertices=n,radius1=r1,radius2=r2,depth=h)
    return fin(act(l,r),mat,bev)
def sph(l,r,mat,s=(1,1,1),rot=(0,0,0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=28,radius=r);return fin(act(l,rot,s),mat,sub=0)
def tor(l,R,r,mat,rot=(0,0,0),n=64):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=n,minor_segments=16);return fin(act(l,rot),mat)
def poly(pts,h,mat,l=(0,0,0),r=(0,0,0),bev=.03,holes=[],s=1):
    cu=bpy.data.curves.new('c','CURVE');cu.dimensions='2D';cu.fill_mode='BOTH';cu.extrude=h/2;cu.bevel_depth=bev;cu.bevel_resolution=3
    for P in [pts]+holes:
        sp=cu.splines.new('POLY');sp.points.add(len(P)-1);sp.use_cyclic_u=True
        for q,p in zip(sp.points,P):q.co=(p[0]*s,p[1]*s,0,1)
    o=bpy.data.objects.new('p',cu);C.objects.link(o);o.location=l;o.rotation_euler=r;o.data.materials.append(mat);return o
def text(t,l,size,h,mat,r=(math.pi/2,0,0),bev=.02):
    cu=bpy.data.curves.new('t','FONT');cu.body=t;cu.size=size;cu.extrude=h/2;cu.bevel_depth=bev;cu.bevel_resolution=3;cu.align_x='CENTER';cu.align_y='CENTER';cu.offset=.015*size
    o=bpy.data.objects.new('t',cu);C.objects.link(o);o.location=l;o.rotation_euler=r;o.data.materials.append(mat);return o
def rod(a,b,r,mat,r2=None):
    a,b=V(a),V(b);d=b-a;return cyl((a+b)/2,r,r2 if r2 is not None else r,d.length,mat,24,0,d.to_track_quat('Z','Y').to_euler())
def rr(w,h,r,n=6):
    P=[]
    for cx,cy,a in((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for i in range(n+1):
            t=math.radians(a+90*i/n);P.append((cx+r*math.cos(t),cy+r*math.sin(t)))
    return P
def aim(o,t):o.rotation_euler=(V(t)-o.location).to_track_quat('-Z','Y').to_euler()
def area(l,t,e,col,sz):
    d=bpy.data.lights.new('l','AREA');d.energy=e;d.color=hx(col)[:3];d.size=sz;o=bpy.data.objects.new('l',d);C.objects.link(o);o.location=l;aim(o,t);return o

r90=math.pi/2;sin,cos,pi,tau=math.sin,math.cos,math.pi,math.tau
GOLD=M('#ffb21e',.22,1);GOLD2=M('#ffd76a',.3,.9);DK=M('#101c2e',.45,.2);BLK=M('#0a0d14',.25,.1,0,.6);WH=M('#f4f7fb',.45);SIL=M('#cfdbe6',.24,1);STEEL=M('#8fa0b3',.3,1);LEA=M('#6d4022',.6);LEA2=M('#3d2413',.6);RED=M('#e8303f',.4,0,0,.3)
GL=lambda c,e=5:M(c,.4,0,e)
def FL(c,e=1):
    m=M(c,.9,0,e);p=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED');p.inputs['Base Color'].default_value=(0,0,0,1);p.inputs['Specular IOR Level'].default_value=0;return m
def rb(l,s,mat,b=.12,r=(0,0,0),seg=5):return box(l,s,mat,0,r) and rbv(b,seg)
def rbv(b,seg):
    o=bpy.context.object
    for m in list(o.modifiers):o.modifiers.remove(m)
    d=o.modifiers.new('b','BEVEL');d.width=b;d.segments=seg;d.limit_method='NONE'
    return o
def blob(l,s,mat,e=2.6,r=(0,0,0),n=48):
    """سوبر إهليلج: بين الكرة والمكعب"""
    f=lambda v:math.copysign(abs(v)**(2/e),v);vs=[];fs=[];m=n//2
    for i in range(m+1):
        p=-pi/2+pi*i/m
        for j in range(n):
            t=tau*j/n;vs.append((s[0]*f(cos(p))*f(cos(t)),s[1]*f(cos(p))*f(sin(t)),s[2]*f(sin(p))))
    for i in range(m):
        for j in range(n):fs.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
    me=bpy.data.meshes.new('b');me.from_pydata(vs,[],fs);me.validate();me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));o=bpy.data.objects.new('b',me);C.objects.link(o);o.location=l;o.rotation_euler=r;me.materials.append(mat);return o
def tube(P,R,mat,res=10):
    cu=bpy.data.curves.new('t','CURVE');cu.dimensions='3D';cu.bevel_depth=1;cu.bevel_resolution=6;cu.use_fill_caps=True;cu.resolution_u=res
    sp=cu.splines.new('BEZIER');sp.bezier_points.add(len(P)-1);R=R if isinstance(R,(list,tuple)) else [R]*len(P)
    for q,p,w in zip(sp.bezier_points,P,R):q.co=p;q.radius=w;q.handle_left_type=q.handle_right_type='AUTO'
    o=bpy.data.objects.new('t',cu);C.objects.link(o);cu.materials.append(mat);return o
def sheet(f,nu,nv,mat,th=.03):
    vs=[f(i/nu,j/nv) for j in range(nv+1) for i in range(nu+1)];w=nu+1
    fs=[(j*w+i,j*w+i+1,(j+1)*w+i+1,(j+1)*w+i) for j in range(nv) for i in range(nu)]
    me=bpy.data.meshes.new('s');me.from_pydata(vs,[],fs);me.polygons.foreach_set('use_smooth',[True]*len(fs));o=bpy.data.objects.new('s',me);C.objects.link(o);me.materials.append(mat)
    d=o.modifiers.new('so','SOLIDIFY');d.thickness=th;d=o.modifiers.new('ss','SUBSURF');d.levels=d.render_levels=1;return o
def cape(mat,w=.62,l=1.35,top=1.62,flare=.55,lin=None,wind=.25):
    def f(u,v):
        a=(u-.5)*2;k=v**.8;return(a*(w+flare*k)+wind*k*k*.6,.36+.42*k+.06*sin(u*tau*3)*k-.16*a*a*(1-k),top-l*v+.05*cos(u*tau*3)*k)
    sheet(f,24,14,mat,.035)
    if lin:sheet(lambda u,v:(lambda p:(p[0]*.97,p[1]-.05,p[2]+.02))(f(u,v)),24,14,lin,.02)
def spike(l,d,r,h,mat,n=20):
    q=V(d).to_track_quat('Z','Y').to_euler();dd=V(d).normalized();return cyl(V(l)+dd*h/2,r,.004,h,mat,n,0,q)
def tuft(c,s,mat,n,L=.2,r=.07,zmin=-1,front=None,seed=1):
    """فرو: مخاريط على سطح إهليلج"""
    R=random.Random(seed)
    for i in range(n):
        z=1-2*(i+.5)/n;t=i*2.39996
        if z<zmin:continue
        q=math.sqrt(1-z*z);v=V((q*cos(t),q*sin(t),z))
        if front and v.y<-front[0] and abs(v.x)<front[1] and front[2]<v.z<front[3]:continue
        p=V((c[0]+v.x*s[0],c[1]+v.y*s[1],c[2]+v.z*s[2]));d=V((v.x+R.uniform(-.25,.25),v.y,v.z-.75+R.uniform(-.2,.2)))
        spike(p-d.normalized()*.04,d,r*R.uniform(.8,1.25),L*R.uniform(.8,1.3),mat,7)
def flame(l,s,c1='#ff4e00',c2='#ffc400',e=.72,lean=0):
    x,y,z=l
    for k,c,dy in((1,c1,0),(.62,c2,-.11*s)):
        tube([(x,y+dy,z),(x-.02*s+lean*.3,y+dy,z+.22*s*k),(x+.05*s+lean*.7,y+dy,z+.5*s*k),(x-.03*s+lean,y+dy,z+.86*s*k)],[.13*s*k,.2*s*k,.1*s*k,.004],FL(c,e))
def star5(l,R,h,mat,rot=(r90,0,0)):
    return poly([((R if i%2==0 else R*.45)*sin(i*pi/5),(R if i%2==0 else R*.45)*cos(i*pi/5)) for i in range(10)],h,mat,l,rot,.02)
def hexa(l,R,h,mat,rot=(r90,0,0),bev=.02,hole=0):
    f=lambda q:[(q*cos(i*pi/3),q*sin(i*pi/3)) for i in range(6)];return poly(f(R),h,mat,l,rot,bev,[f(hole)] if hole else [])
def gem(l,r,c,mat=None):
    hexa(l,r*1.35,.05,mat or GOLD);sph((l[0],l[1]-.04,l[2]),r,M(c,.05,0,1.2,1),(1,.55,1))
# ---- الجسم ----
HZ=2.28
def legs(m,boot,sole=DK,w=.32,pant=.215):
    for k in(-1,1):
        tube([(k*.26,0,.95),(k*w,-.01,.6),(k*(w+.02),0,.3)],[pant*1.12,pant,pant*.95],m)
        blob((k*(w+.03),-.09,.2),(.25,.37,.2),boot,2.7,(0,0,k*.18));blob((k*(w+.03),-.09,.06),(.265,.39,.07),sole,3.5,(0,0,k*.18))
        cyl((k*(w+.02),.02,.4),.235,.25,.12,boot,40,.04)
def torso(m,m2=None,w=.52,d=.4,belt=None,buck=None):
    blob((0,0,1.28),(w,d,.5),m,2.8);blob((0,0,.95),(w*.86,d*.93,.24),m2 or m,2.8)
    if belt:
        blob((0,0,1.0),(w*.98,d*1.05,.075),belt,3.2)
        if buck:rb((0,-d*1.05,1.0),(.2,.08,.17),buck,.03)
ARM={'hip':((.86,.05,1.18),(.6,-.3,.98)),'down':((.76,-.02,1.15),(.82,-.2,.85)),'fist':((.86,-.1,1.12),(.78,-.52,1.38)),'wave':((.9,0,1.42),(1.04,-.12,1.95)),'up':((.86,0,1.72),(.84,-.12,2.3)),'open':((.92,-.02,1.32),(1.2,-.25,1.42)),'hold':((.84,-.12,1.12),(.62,-.6,1.2)),'point':((.92,-.1,1.4),(1.28,-.42,1.62)),'cross':((.8,-.2,1.2),(.2,-.55,1.28))}
def arm(k,pose,sl,glove,cuff=None,r=.155,g=.2):
    e,h=ARM[pose] if isinstance(pose,str) else pose;e=(k*e[0],*e[1:]);h=(k*h[0],*h[1:]);s=(k*.46,0,1.55)
    tube([s,e,h],[r*1.2,r*1.02,r*.9],sl);d=(V(h)-V(e)).normalized();c=V(h)+d*.08
    blob(c,(g,g*.92,g),glove,2.4);sph(c+V((-k*.13,-.12,.07)),g*.44,glove)
    if cuff:cyl(V(h)-d*.06,g*.82,g*.95,.11,cuff,40,.03,d.to_track_quat('Z','Y').to_euler())
    return c,d
def eyes(z=HZ,y=-.66,c='#19e8ff',w=.105,h=.17,dx=.26,e=6,tilt=0,shape='o'):
    for k in(-1,1):blob((k*dx,y,z),(w,.045,h),GL(c,e),2.6 if shape=='o' else 5,(-.06,-k*tilt,-k*.2))
def ceyes(z=HZ,y=-.63,iris='#2a7de0',R=.19,dx=.25,brow='#2a1608',ang=.04,lid=None,mean=0):
    """عيون كرتونية"""
    for k in(-1,1):
        sph((k*dx,y,z),R,M('#ffffff',.15,0,.15,.6),(.92,.5,1.12));sph((k*(dx-.03),y-R*.36,z-.01),R*.56,M(iris,.2,0,.2,.8),(1,.45,1.1));sph((k*(dx-.03),y-R*.52,z-.01),R*.32,BLK,(1,.4,1.1));sph((k*(dx-.03)+.05,y-R*.62,z+.07),R*.13,GL('#ffffff',2))
        if brow:rb((k*(dx+.0),y-.09,z+R*1.35),(.3,.1,.085),M(brow,.7),.035,(0,-k*(ang),-k*.2))
def mouth(z=HZ-.33,y=-.69,w=.16,mat=None,smile=1,teeth=False):
    if teeth:
        P=[(-w,.03),(w,.03)]+[(w*cos(t*pi/12),-w*.75*sin(t*pi/12)) for t in range(0,13)];poly(P,.03,M('#5a0d18',.5),(0,y,z),(r90,0,0),.01);rb((0,y-.02,z+.0),(w*1.6,.03,.05),WH,.012)
    else:tube([(-w,y+.03,z+.05*smile),(0,y-.03,z-.05*smile),(w,y+.03,z+.05*smile)],.024,mat or M('#3a1610',.6))
def visor_head(col,eye='#19e8ff',trim=None,acc=True):
    m=col if not isinstance(col,str) else M(col,.28,0,0,.8);blob((0,0,HZ),(.76,.68,.68),m,2.7)
    blob((0,-.22,HZ-.02),(.63,.52,.5),trim or DK,2.9);blob((0,-.27,HZ-.02),(.57,.5,.44),M('#050b14',.06,.1,0,1),2.9)
    eyes(HZ-.02,-.745,eye)
    tube([(-.36,-.735,HZ+.25),(-.2,-.775,HZ+.31),(.0,-.785,HZ+.325)],[.012,.024,.012],GL('#dff8ff',1.5))
    if acc:
        for k in(-1,1):cyl((k*.76,0,HZ-.02),.2,.17,.14,trim or DK,36,.04,(0,k*r90,0));cyl((k*.83,0,HZ-.02),.09,.09,.04,GL(eye,3),24,.01,(0,r90,0))
def face_head(skin='#f0b184',ear=True,s=(.7,.64,.66)):
    m=M(skin,.55,0,0,.1,0,1,.15);blob((0,0,HZ),s,m,2.45)
    if ear:
        for k in(-1,1):sph((k*s[0]*.98,.02,HZ-.08),.14,m,(.55,.8,1.1))
    sph((0,-s[1]-.02,HZ-.12),.085,m,(1.05,.9,.9));return m
def hexchest(c='#ffffff',e=2,z=1.36,y=-.41):hexa((0,y,z),.15,.05,DK,(r90,0,0));hexa((0,y-.03,z),.105,.05,GL(c,e),(r90,0,0))
def hair(m,n=16,L=.35,front=True):
    for i in range(n):
        t=i*2.4;z=.35+.65*(i+.5)/n;q=math.sqrt(1-z*z);v=V((q*cos(t),q*sin(t)*.9,z))
        if v.y<-.55 and v.z<.6:continue
        spike((v.x*.6,v.y*.55+.03,HZ+v.z*.55),(v.x,v.y-.15,v.z+.25),.2,L+.12*z,m,12)
RIM='#35c8ff'
def rim(c):
    global RIM;RIM=c
# ---- الشخصيات ----
BASE=[('#28d4ee','#0c5f86'),('#ffae1f','#8a4a08'),('#ff4562','#7c1030'),('#8d5bff','#3a1c8c'),('#1fd896','#0a6048'),('#3f7dff','#142f8c'),('#ff74dc','#8a2374'),('#f2f6fb','#5a6b80')]
def base(i):
    c,d=BASE[i];rim(c);m=M(c,.3,0,0,.7);p=M(d,.55);legs(p,m);torso(m,p,belt=DK,buck=SIL);visor_head(m,'#ffffff' if i==0 else '#7ff2ff');hexchest('#ffffff');arm(1,'hip',m,WH,DK);arm(-1,'fist',m,WH,DK)
    for k in(-1,1):blob((k*.5,0,1.58),(.2,.24,.15),p,2.6)
    tube([(.3,.1,HZ+.6),(.36,.12,HZ+.85)],.03,DK);sph((.37,.12,HZ+.92),.085,GL(c,3))
def robo():
    rim('#32efff');w=M('#eef5fc',.22,0,0,1);c=M('#19cfe6',.25,.2,0,1);legs(DK,w);torso(w,c,belt=c);blob((0,-.1,1.33),(.36,.36,.28),M('#06182b',.1,0,0,1),3);hexa((0,-.47,1.33),.13,.03,GL('#32efff',6),hole=.07)
    blob((0,0,HZ),(.86,.62,.56),w,2.8);blob((0,-.2,HZ),(.72,.5,.42),M('#040c16',.06,.1,0,1),3);eyes(HZ+.03,-.71,'#32efff',.09,.15);tube([(-.1,-.72,HZ-.2),(0,-.735,HZ-.25),(.1,-.72,HZ-.2)],.02,GL('#32efff',6))
    rb((0,0,HZ+.02),(1.98,.42,.24),c,.1)
    for k in(-1,1):cyl((k*1.0,0,HZ+.02),.22,.22,.12,w,32,.04,(0,r90,0))
    tube([(-.2,.05,HZ+.5),(-.26,.05,HZ+.82)],.03,STEEL);sph((-.27,.05,HZ+.92),.12,GL('#32efff',4));arm(1,'wave',DK,w,c);arm(-1,'hip',DK,w,c)
def chef():
    rim('#ffb45c');w=M('#ffffff',.6);legs(M('#2b3444',.8),BLK);torso(w,belt=None);face_head('#e9a877');ceyes(iris='#7a4316');mouth(HZ-.36,-.66,.17,teeth=True)
    blob((0,-.1,1.12),(.45,.36,.42),M('#d9242f',.6),3)
    for x in(-.14,.14):
        for z in(1.3,1.48):sph((x,-.42,z),.035,GOLD)
    tube([(-.34,-.18,1.72),(0,-.4,1.62),(.34,-.18,1.72)],.1,RED);blob((0,-.42,1.6),(.1,.08,.1),RED)
    cyl((0,.02,HZ+.58),.55,.58,.3,w,48,.05)
    for x,y,z,s in((0,0,1.02,.42),(-.36,0,.92,.32),(.36,0,.92,.32),(0,-.3,.95,.3),(-.2,-.2,1.05,.3),(.22,-.2,1.06,.3)):sph((x,y,HZ+z),s,w)
    mu=M('#3a1e0c',.7)
    for k in(-1,1):tube([(0,-.72,HZ-.2),(k*.16,-.74,HZ-.26),(k*.34,-.62,HZ-.15)],[.07,.075,.01],mu)
    c,_=arm(1,'fist',w,M('#e9a877',.55,0,0,.1,0,1,.15),w);rod((c.x,c.y,c.z-.2),(c.x,c.y-.02,c.z+.45),.045,LEA2);rb((c.x,c.y-.03,c.z+.85),(.42,.05,.62),SIL,.024,(0,0,-.1))
    c,_=arm(-1,'open',w,M('#e9a877',.55,0,0,.1,0,1,.15),w);cyl((c.x,c.y-.05,c.z+.22),.42,.46,.06,SIL,48,.02)
    for i,(cc,z,h,q) in enumerate((('#d98a35',.3,.12,.27),('#4faf3a',.37,.05,.31),('#5a2c14',.43,.09,.28),('#ffc936',.49,.03,.3),('#e2352d',.52,.05,.26),('#e6993f',.63,.18,.28))):
        blob((c.x,c.y-.05,c.z+z),(q,q,h/1.7),M(cc,.6),2.4)
def captain():
    rim('#7dff8a');g=M('#0f8f4d',.55);w=M('#ffffff',.55);sk=M('#c98552',.55,0,0,.1,0,1,.15);legs(sk,BLK,GL('#c6ff3a',1.2),pant=.18)
    for k in(-1,1):tube([(k*.26,0,.98),(k*.31,0,.68)],[.29,.31],w);cyl((k*.34,0,.44),.215,.23,.3,g,40,.04)
    torso(g);
    for x in(-.3,0,.3):rb((x,-.02,1.3),(.1,.82,.86),w,.05) if x else None
    text('10',(0,-.435,1.3),.42,.03,w,bev=.012);face_head('#c98552');ceyes(iris='#2c9a4a',brow='#1a0f08',ang=.35);mouth(HZ-.35,-.655,.16,teeth=True);hair(M('#1d120b',.6),46,.26)
    tor((0,-.0,HZ+.3),.665,.075,w,(.12,0,0));c,_=arm(-1,'hip',g,sk,w);cc,_=arm(1,'up',g,sk,w)
    b=(-.78,-.62,.36);sph(b,.36,w)
    for v in [(0,-1,0),(.75,-.55,.4),(-.75,-.55,.4),(.45,-.6,-.7),(-.45,-.6,-.7),(0,-.5,.88),(0,.5,.88)]:
        v=V(v).normalized();p=V(b)+v*.35;poly([(.13*sin(i*tau/5),.13*cos(i*tau/5)) for i in range(5)],.02,BLK,p,v.to_track_quat('Z','Y').to_euler(),.01)
    tube([(-.4,-.4,1.68),(0,-.52,1.35),(.4,-.4,1.68)],.022,GOLD) if 0 else None;star5((c.x+.02,-.4,1.52),.001,.001,GOLD) if 0 else None;rb((-.62,0,1.42),(.1,.36,.16),GL('#ffd23a',.6),.03)
def detect():
    rim('#7fb0ff');co=M('#a9763e',.75);d=M('#6d4722',.75);legs(M('#26303f',.8),LEA2);torso(co,belt=LEA2,buck=GOLD)
    sheet(lambda u,v:((.46+.2*v)*sin((u-.5)*5.2),-(.38+.16*v)*cos((u-.5)*5.2)*-1,1.02-.5*v),28,6,co,.05)
    for k in(-1,1):poly([(0,0),(k*.32,.1),(k*.36,-.2),(k*.12,-.42)],.05,d,(k*.03,-.42,1.66),(r90-.1,0,0),.02);blob((k*.5,0,1.58),(.22,.3,.13),d,2.6)
    face_head('#f0b184');ceyes(iris='#3d6fd0',ang=-.06);mouth(HZ-.35,-.66,.13);cyl((0,.02,HZ+.34),.98,.95,.05,co,56,.02);cyl((0,.02,HZ+.62),.62,.5,.52,co,48,.1);cyl((0,.02,HZ+.44),.635,.62,.13,LEA2,48,.02)
    for k in(-1,1):tube([(0,-.71,HZ-.21),(k*.15,-.73,HZ-.24),(k*.3,-.66,HZ-.18)],[.05,.055,.01],M('#5a341a',.7))
    c,_=arm(1,'fist',co,LEA,d);rod((c.x,c.y,c.z-.12),(c.x+.05,c.y-.05,c.z+.3),.05,LEA2);tor((c.x+.1,c.y-.08,c.z+.68),.34,.05,GOLD,(r90,0,0));cyl((c.x+.1,c.y-.08,c.z+.68),.32,.32,.03,M('#bfe9ff',.03,0,.1,1,.85,.45),48,0,(r90,0,0));arm(-1,'hip',co,LEA,d)
def shemagh():
    rim('#ff6a6a');th=M('#efe6d2',.8);br=M('#4a2f1c',.8);legs(th,LEA,LEA2);torso(th,belt=LEA,buck=GOLD);sheet(lambda u,v:((.46+.16*v)*sin((u-.5)*tau),(.38+.12*v)*cos((u-.5)*tau),1.02-.6*v),30,6,th,.05)
    for k in(-1,1):sheet(lambda u,v,k=k:(k*(.2+.42*u+.1*v),-.34+.36*u*u-.1*v*(1-u),1.72-1.2*v+.0*u),8,12,br,.05);tube([(k*.2,-.42,1.7),(k*.22,-.47,1.2),(k*.27,-.5,.55)],.02,GOLD)
    face_head('#d79a63');ceyes(iris='#5a3413',brow='#17100a',ang=.18)
    be=M('#17100a',.8)
    for i in range(9):
        t=(i-4)/4;blob((t*.42,-.52+.2*t*t,HZ-.46+.1*t*t),(.13,.12,.16),be,2.2)
    for k in(-1,1):tube([(0,-.7,HZ-.22),(k*.17,-.71,HZ-.27),(k*.34,-.58,HZ-.24)],[.05,.06,.02],be)
    w=M('#ffffff',.85);rd=M('#d3202e',.85)
    f=lambda u,v,o=0:((.78+o+.12*v+.05*sin(u*24)*v)*sin((u-.5)*4.5),(.72+o+.1*v)*cos((u-.5)*4.5)*1.0,HZ+.12-1.02*v-.0*u)
    blob((0,.03,HZ+.24),(.78,.72,.5),w,2.3);sheet(f,44,12,w,.05)
    for j in range(1,12):
        for i in range(0,38):
            if (i+j)%2:continue
            u,v=(i+.5)/38,j/12;p=V(f(u,v,.035));rb(p,(.075,.03,.055),rd,.008,(0,0,-(u-.5)*4.5))
    for i in range(9):
        for j in range(-6,7):
            if(i+j)%2:continue
            a=j*.24;z=.12+i*.055;e=2.3;q=(1-min(1,((z-.24)/.5 if z>.24 else 0))**e)**(1/e);x=.8*q*sin(a);y=-.74*q*cos(a)+.03
            if HZ+z<HZ+.3 and abs(x)<.5:continue
            rb((x,y,HZ+z),(.085,.03,.05),rd,.008,(-.25*z,0,a))
    for z in(.42,.52):tor((0,.03,HZ+z),.72-.07*(z>.45),.055,BLK)
    c,_=arm(1,'hold',th,M('#d79a63',.55,0,0,.1,0,1,.15),br);dx,dy,dz=c.x,c.y-.1,c.z+.12
    sph((dx,dy,dz+.12),.2,GOLD,(1,1,1.05));cyl((dx,dy,dz+.38),.12,.1,.24,GOLD,32,.02);cyl((dx,dy,dz+.56),.14,.02,.2,GOLD,32,.01);sph((dx,dy,dz+.7),.04,GOLD);tube([(dx-.15,dy-.03,dz+.2),(dx-.32,dy-.08,dz+.36),(dx-.42,dy-.12,dz+.52)],[.06,.045,.02],GOLD);tube([(dx+.13,dy,dz+.42),(dx+.32,dy,dz+.36),(dx+.17,dy,dz+.05)],.03,GOLD);cyl((dx,dy,dz-.06),.1,.16,.08,GOLD,32,.02);arm(-1,'hip',th,M('#d79a63',.55,0,0,.1,0,1,.15),br)
def ninja():
    rim('#ff3d55');k1=M('#1b2030',.75);k2=M('#2f374d',.75);legs(k1,k2);torso(k1,belt=RED);tube([(-.42,-.3,1.72),(0,-.47,1.42),(.38,-.38,1.05)],.05,k2);tube([(.42,-.3,1.72),(0,-.46,1.42),(-.38,-.38,1.05)],.05,k2)
    blob((0,0,HZ),(.72,.66,.68),k1,2.5);blob((0,-.2,HZ+.02),(.58,.5,.2),M('#e9a877',.55,0,0,.1,0,1,.15),3.2);ceyes(HZ+.03,-.64,'#e23b3b',.155,.24,'#120a08',.42);cyl((0,0,HZ+.33),.7,.67,.17,RED,56,.04);hexa((0,-.7,HZ+.34),.13,.05,SIL)
    for dz,s in((0,1),(-.16,.8)):tube([(.45,.5,HZ+.33),(.9*s,.72,HZ+.45+dz),(1.25*s,.7,HZ+.25+dz),(1.6*s,.75,HZ+.42+dz)],[.05,.1,.085,.02],RED)
    for k in(-1,1):
        rod((k*.25,.45,1.0),(k*.95,.42,2.55),.045,BLK);rod((k*.8,.42,2.22),(k*1.02,.42,2.72),.06,RED);cyl((k*.79,.42,2.2),.15,.15,.04,GOLD,24,.01,(0,k*.42,0))
        for z in(.35,.45,.55):cyl((k*.335,0,z),.235,.235,.05,k2,30,.02)
    c,_=arm(1,'fist',k1,BLK,k2);arm(-1,'open',k1,BLK,k2);c=V((-1.28,-.5,1.62))
    for i in range(4):
        a=i*pi/2+.3;poly([(-.07,.05),(0,.34),(.07,.05)],.03,SIL,c,(r90,-a,0),.01)
    cyl(c,.09,.09,.05,DK,24,.01,(r90,0,0))
def pirate():
    rim('#ffd257');cr=M('#8c1626',.65);w=M('#f3ead8',.8);legs(M('#23304a',.8),LEA2);torso(w,belt=LEA2,buck=GOLD)
    for k in(-1,1):sheet(lambda u,v,k=k:(k*(.22+.4*u+.14*v),-.36+.42*u*u-.08*v*(1-u),1.74-1.25*v),8,12,cr,.06);tube([(k*.22,-.44,1.72),(k*.25,-.5,1.2),(k*.34,-.5,.55)],.028,GOLD);blob((k*.55,0,1.62),(.22,.27,.09),GOLD,2.4)
    face_head('#dd9a66');ceyes(iris='#2c8a5a',brow='#1a0f08',ang=.3);sph((-.25,-.7,HZ+.0),.21,BLK,(1,.5,1));tube([(-.7,-.1,HZ+.25),(-.25,-.72,HZ+.12),(.35,-.64,HZ+.42)],.03,BLK)
    be=M('#25140b',.85)
    for i in range(9):
        t=(i-4)/4;tube([(t*.44,-.55+.2*t*t,HZ-.4+.12*t*t),(t*.4,-.62+.2*t*t,HZ-.72+.2*t*t)],[.13,.02],be)
    for k in(-1,1):tube([(0,-.71,HZ-.2),(k*.2,-.73,HZ-.27),(k*.42,-.6,HZ-.14)],[.06,.07,.01],be)
    h=M('#161c2b',.7);cyl((0,.05,HZ+.52),.62,.52,.36,h,40,.1)
    def brim(u,v):
        a=u*tau;R=.62+.36*v;fold=v*(.5+.35*abs(cos(a))**1.2+(.25 if sin(a)<0 else 0));return(R*cos(a)*(1.1),.05+R*sin(a)*.95,HZ+.36+fold*.75)
    sheet(brim,48,6,h,.06);tube([(p[0]*1.01,p[1],p[2]+.02) for p in[brim(i/24,1) for i in range(25)]],.03,GOLD)
    s=(0,-.93,HZ+.72);sph(s,.15,WH,(1,.6,.95));rb((0,-.94,HZ+.58),(.14,.1,.09),WH,.03)
    for k in(-1,1):sph((k*.055,-1.01,HZ+.72),.04,BLK);rod((k*-.2,-.9,HZ+.5),(k*.2,-.9,HZ+.62),.025,WH)
    sk=M('#dd9a66',.55,0,0,.1,0,1,.15);c,_=arm(-1,'hip',cr,sk,GOLD);c,_=arm(1,'point',cr,BLK,GOLD);bl=[(c.x,c.y,c.z),(c.x+.1,c.y-.05,c.z+.5),(c.x+.0,c.y-.08,c.z+1.0),(c.x-.22,c.y-.1,c.z+1.4)]
    o=tube(bl,[.09,.11,.12,.01],SIL);o.scale=(1,.35,1);o.location=(0,c.y*.65,0);tor((c.x,c.y,c.z+.16),.16,.035,GOLD);tube([(c.x+.16,c.y,c.z+.16),(c.x+.27,c.y-.02,c.z),(c.x+.08,c.y,c.z-.2)],.03,GOLD)
def astro():
    rim('#8fd8ff');w=M('#f2f5f9',.4,0,0,.4);o=M('#ff6f2a',.4,0,0,.4);g=M('#8b98a8',.5);legs(w,g)
    for k in(-1,1):
        for z in(.55,.7):tor((k*.31,0,z),.215,.035,g)
    torso(w,w,.58,.46,belt=g);rb((0,-.45,1.35),(.52,.16,.34),g,.05)
    for i,cc in enumerate(('#ff4d5e','#ffd23a','#4dff9a')):sph((-.15+i*.15,-.55,1.43),.045,GL(cc,3))
    rb((0,-.54,1.27),(.36,.03,.1),GL('#29d3ff',2),.01);rb((0,.55,1.42),(.95,.4,.95),w,.14)
    for k in(-1,1):cyl((k*.36,.62,1.3),.2,.2,.9,o,32,.1);tube([(k*.3,.5,1.0),(k*.62,-.1,1.15),(k*.2,-.5,1.3)],.045,g);blob((k*.52,0,1.6),(.22,.26,.15),o,2.5)
    tor((0,0,1.74),.5,.09,g);sph((0,0,HZ+.02),.82,w,(1,.95,.93));blob((0,-.24,HZ+.03),(.66,.6,.52),g,2.5);blob((0,-.29,HZ+.03),(.6,.6,.46),M('#ff9d1c',.05,.95,.05,1),2.4)
    tube([(-.36,-.72,HZ+.3),(-.15,-.84,HZ+.36),(.1,-.855,HZ+.36)],[.015,.03,.012],GL('#ffffff',2.5))
    for k in(-1,1):cyl((k*.8,0,HZ),.2,.17,.16,o,32,.04,(0,k*r90,0))
    arm(1,'wave',w,o,g,.175,.215);arm(-1,'hip',w,o,g,.175,.215);poly([(0,0),(.42,.05),(.4,.3),(0,.26)],.02,RED,(-.72,.45,2.6),(r90,0,.2),.005) if 0 else None
def cyber():
    rim('#ff3df0');b=M('#3b2a86',.4,.1,0,.6);p=GL('#ff3df0',6);cy=GL('#22f0ff',6);legs(b,M('#2b2145',.4,0,0,.5),p);torso(b,belt=None)
    tube([(-.5,-.1,1.05),(-.3,-.43,1.25),(0,-.455,1.1),(.3,-.43,1.25),(.5,-.1,1.05)],.022,cy)
    for i,h in enumerate((.1,.22,.14,.28,.18,.24,.1)):rb((-.21+i*.07,-.42,1.42+h/4),(.045,.04,h),p if i%2 else cy,.008)
    ho=M('#ff4fcb',.6);tube([(.52,.1,1.62),(.3,-.28,1.68),(0,-.38,1.62),(-.3,-.28,1.68),(-.52,.1,1.62)],.13,ho);visor_head(M('#4a35a8',.3,.1,0,.9),'#22f0ff',ho,False)
    for i in range(7):
        a=-1.2+i*.4;spike((.1*sin(a),.05-.12*abs(a),HZ+.55),(sin(a)*.5,.25,1),.15,.62-.1*abs(a),M('#ff2fd8',.35,0,.9,.4),14)
    tube([(-.86,0,HZ+.05),(-.62,0,HZ+.68),(0,0,HZ+.88),(.62,0,HZ+.68),(.86,0,HZ+.05)],.07,WH)
    for k in(-1,1):cyl((k*.86,0,HZ-.05),.32,.28,.2,WH,40,.06,(0,k*r90,0));tor((k*.97,0,HZ-.05),.2,.04,cy if k>0 else p,(0,r90,0))
    arm(1,'up',b,DK,p);arm(-1,'hold',b,DK,cy);c=(-.62,-.85,1.32);cyl(c,.4,.4,.05,BLK,64,.01,(.5,0,0));cyl((c[0],c[1]-.015,c[2]+.03),.13,.13,.05,p,40,.01,(.5,0,0))
def cactus():
    rim('#a6ff6a');g=M('#3fae55',.6,0,0,.2);g2=M('#2a8743',.6);y=M('#fff6c8',.7);legs(g2,M('#c4703a',.7),LEA2);blob((0,0,1.75),(.68,.6,1.12),g,2.5)
    for i in range(12):
        a=i*tau/12;tube([(.6*cos(a)*1.03,.53*sin(a)*1.03,.95),(.69*cos(a),.61*sin(a),1.7),(.62*cos(a),.55*sin(a),2.35),(.2*cos(a),.18*sin(a),2.86)],[.05,.075,.07,.03],g2)
    R=random.Random(3)
    for i in range(46):
        a=i*2.4;z=1.0+1.65*i/46
        if sin(a)<-.55 and 1.55<z<2.45:continue
        q=.68*(1-abs((z-1.75)/1.14)**2.5)**(.4);d=(cos(a),sin(a),.1)
        for j in range(3):spike((q*cos(a),q*.88*sin(a),z),(d[0]+R.uniform(-.5,.5),d[1]+R.uniform(-.5,.5),R.uniform(-.4,.5)),.014,.16,y,6)
    ceyes(2.1,-.6,'#6a3b12',.18,.23,'#1c5a2c',.2);mouth(1.78,-.64,.17,teeth=True)
    for a in range(6):
        t=a*tau/6;sph((.34+.17*cos(t),-.12+.0,2.94+.17*sin(t)),.12,M('#ff5fa8',.5),(1,.55,1))
    sph((.34,-.2,2.94),.1,M('#ffd23a',.5));w=M('#b9592a',.85)
    sheet(lambda u,v:((.62+.1*v)*1.12*sin(u*tau),(.56+.1*v)*1.12*cos(u*tau),1.42-.35*v+.13*abs(sin(u*tau*4))*-v),64,5,w,.04);tor((0,0,1.4),.68,.05,M('#ffd23a',.6))
    for k,p in((1,((1.02,0,1.45),(1.08,-.1,2.0))),(-1,((.98,-.05,1.5),(1.12,-.2,1.2)))):
        e,h=p;tube([(k*.55,0,1.6),(k*e[0],e[1],e[2]),(k*h[0],h[1],h[2])],[.2,.22,.19],g);blob((k*h[0],h[1],h[2]+.1*k),(.2,.2,.22),g,2.2)
        for j in range(8):spike((k*h[0]+.17*cos(j),h[1]-.12,h[2]+.17*sin(j)),(cos(j),-.8,sin(j)),.013,.14,y,6)
def knight():
    rim('#8fb8ff');s=M('#c4d2e2',.2,1);s2=M('#6f8198',.3,1);b=M('#1e49b8',.6);cape(M('#c01f35',.65),lin=M('#7a0f22',.7));legs(s2,s,DK)
    for k in(-1,1):sph((k*.33,-.14,.66),.16,s,(1,.8,1));blob((k*.62,0,1.62),(.3,.32,.24),s,2.4);tor((k*.62,0,1.5),.27,.035,GOLD);spike((k*.72,0,1.78),(k*.6,0,1),.09,.28,GOLD)
    torso(s,s2,.56,.44,belt=LEA2,buck=GOLD);sheet(lambda u,v:(-.24+.48*u,-.47-.02*v,1.6-1.05*v),6,10,b,.03);star5((0,-.51,1.32),.17,.04,GOLD)
    blob((0,0,HZ),(.72,.68,.7),s,2.6);rb((0,-.5,HZ+.05),(1.12,.5,.2),BLK,.06);eyes(HZ+.05,-.755,'#5fd0ff',.1,.06,.24,9);rb((0,-.72,HZ-.1),(.12,.14,.95),GOLD,.04);rb((0,-.62,HZ+.22),(1.2,.3,.1),GOLD,.04)
    for k in(-1,1):
        for z in(-.2,-.3,-.4):rb((k*.27,-.69,HZ+z),(.26,.06,.035),BLK,.01,(0,0,-k*.25))
        sph((k*.74,0,HZ+.05),.14,GOLD,(.5,1,1))
    for i in range(9):
        t=i/8;tube([(0,-.25+.55*t,HZ+.62-.12*t),(0,-.12+.85*t,HZ+1.15-.3*t),(0,.2+1.05*t,HZ+1.2-.85*t)],[.09,.15,.02],M('#e8303f',.7))
    c,_=arm(1,'fist',s2,s,GOLD);rod((c.x,c.y,c.z-.28),(c.x,c.y,c.z+.2),.05,LEA2);rb((c.x,c.y,c.z+.24),(.52,.12,.1),GOLD,.04);sph((c.x,c.y,c.z-.32),.08,GOLD);poly([(-.13,0),(.13,0),(.11,1.15),(0,1.4),(-.11,1.15)],.04,M('#dff1ff',.12,1,.15),(c.x,c.y,c.z+.28),(r90,0,-.15),.02)
    arm(-1,'hold',s2,s,GOLD);poly([(-.42,.45),(0,.55),(.42,.45),(.4,-.1),(0,-.6),(-.4,-.1)],.08,GOLD,(-.78,-.8,1.25),(r90,0,-.3),.04);poly([(-.34,.37),(0,.45),(.34,.37),(.32,-.08),(0,-.48),(-.32,-.08)],.1,b,(-.79,-.83,1.25),(r90,0,-.3),.02);star5((-.81,-.91,1.27),.2,.05,GOLD,(r90,0,-.3))
def genie():
    rim('#3fd0ff');sk=M('#2f8cf0',.4,0,.05,.5,0,1,.1);pu=M('#7a2ae0',.5,0,0,.3)
    tube([(0,0,1.0),(.05,0,.78),(-.22,0,.55),(.12,-.05,.36),(.5,-.15,.3),(.62,-.2,.42)],[.42,.4,.3,.24,.14,.02],M('#49b4ff',.3,0,.5,.5))
    for i in range(12):sph((.55*cos(i*1.7)*(.4+.07*i),-.1+.3*sin(i*1.7),.12+.05*(i%4)),.13-.004*i,M('#8fd8ff',.6,0,.5))
    torso(sk,sk,.56,.42);blob((0,0,.99),(.52,.44,.12),RED,3);rb((0,-.45,.99),(.3,.1,.24),GOLD,.06);gem((0,-.5,.99),.08,'#3dffb0')
    for k in(-1,1):sheet(lambda u,v,k=k:(k*(.16+.42*u),-.36+.42*u*u,1.72-.62*v),8,8,pu,.07);tube([(k*.16,-.43,1.74),(k*.17,-.46,1.1)],.03,GOLD);tube([(k*.16,-.43,1.1),(k*.6,.02,1.08)],.03,GOLD)
    face_head('#2f8cf0');ceyes(iris='#ffb21e',brow='#0b1a3a',ang=.32);mouth(HZ-.33,-.66,.2,teeth=True);tube([(0,-.55,HZ-.52),(0,-.68,HZ-.72),(.05,-.66,HZ-.95)],[.1,.07,.01],M('#0b1a3a',.6))
    for k in(-1,1):tor((k*.72,-.04,HZ-.3),.1,.03,GOLD,(0,r90,0))
    w=M('#fff3dc',.7)
    for i,(z,q,rr_) in enumerate(((.36,.56,.19),(.55,.5,.2),(.74,.36,.18))):tor((0,.03,HZ+z),q,rr_,w if i%2==0 else pu,(.12*(-1)**i,.1*(-1)**i,0))
    sph((0,.03,HZ+.86),.24,w);gem((0,-.72,HZ+.48),.13,'#ff3a5e');tube([(0,-.6,HZ+.62),(0,-.55,HZ+1.0),(.12,-.45,HZ+1.3)],[.05,.13,.01],M('#35e0c0',.5))
    arm(1,'open',sk,sk,GOLD);arm(-1,'hip',sk,sk,GOLD);lx,ly,lz=1.28,-.4,1.72;blob((lx,ly,lz+.1),(.3,.2,.16),GOLD,2.1);tube([(lx+.22,ly,lz+.1),(lx+.45,ly-.03,lz+.18),(lx+.56,ly-.03,lz+.34)],[.1,.06,.035],GOLD);tor((lx-.33,ly,lz+.13),.12,.03,GOLD,(r90,0,0));cyl((lx,ly,lz+.26),.12,.03,.14,GOLD,24,.01);flame((lx+.56,ly-.03,lz+.36),.45,'#22c8ff','#c6fbff')
def mummy():
    rim('#7dffb0');b=M('#e9dcb8',.85);bd=M('#c2ac7c',.9);R=random.Random(7);legs(b,b,bd);torso(b,b);blob((0,0,HZ),(.72,.65,.68),b,2.5)
    for i in range(13):tor((0,0,HZ-.6+i*.1),.0+.735*(1-abs((i*.1-.6)/.72)**2.5)**.4,.048,bd if i%3==1 else b,(R.uniform(-.14,.14),R.uniform(-.16,.16),0)).scale=(1,.92,1)
    for i in range(8):tor((0,0,.92+i*.1),.5,.045,bd if i%3==2 else b,(R.uniform(-.12,.12),R.uniform(-.2,.2),0)).scale=(1.02,.8,1)
    for k in(-1,1):
        for i in range(6):tor((k*.32,-.01,.3+i*.1),.22,.035,bd if i%3==0 else b,(R.uniform(-.2,.2),R.uniform(-.3,.3),0))
    blob((0,-.3,HZ+.03),(.6,.44,.19),BLK,3);eyes(HZ+.03,-.72,'#5dffa0',.12,.13,.25,9)
    neck=M('#1f63c8',.3,.2,0,.5)
    for i,q in enumerate((.42,.52,.62)):
        for j in range(17):
            a=pi+(.12+.76*j/16)*pi;rb((q*cos(a)*1.05,q*sin(a)*.82,1.73-i*.1),(.085,.05,.1),GOLD if(j+i)%2 else neck,.012,(0,0,a+r90))
    nm=[M('#1f63c8',.4,.1,0,.4),GOLD]
    for j in range(12):sheet(lambda u,v,j=j:((.74+.12*v)*sin(-2.15+(j+u)/12*4.3+pi),(.68+.02*v)*cos(-2.15+(j+u)/12*4.3+pi)*-1*-1,HZ+.62-.98*v-.1*(1-v)*0),2,8,nm[j%2],.05) if 0 else None
    tor((0,0,HZ+.36),.72,.06,GOLD);tube([(0,-.72,HZ+.38),(0,-.86,HZ+.55),(0,-.76,HZ+.75),(0,-.92,HZ+.82)],[.06,.11,.1,.03],GOLD);
    for k in(-1,1):sph((k*.045,-.93,HZ+.84),.02,GL('#ff3a4e',6))
    for k,p in((1,'open'),(-1,'fist')):
        c,d=arm(k,p,b,b)
        for t in(.05,.15,.25,.35):tor(c-d*(t+.05),.17,.035,bd if t>.1 else b,d.to_track_quat('Z','Y').to_euler())
    tube([(1.15,-.25,1.4),(1.3,-.25,1.1),(1.2,-.3,.85),(1.4,-.3,.62)],[.03,.05,.045,.01],b);tube([(-.5,.3,1.1),(-.85,.4,.85),(-.8,.4,.5)],[.05,.05,.01],b);sph((1.27,-.4,1.72),.16,GL('#5dffa0',7));tor((1.27,-.4,1.72),.26,.02,GL('#5dffa0',4),(.5,.4,0))
def octo():
    rim('#ff8fd0');p=M('#ff5f93',.25,0,0,.9,0,1,.1);p2=M('#ffc1d6',.35,0,0,.6);n=M('#123a66',.5,0,0,.4)
    for i in range(8):
        a=i*tau/8+.2;x,y=cos(a),sin(a)*.8;tube([(x*.2,y*.2,1.05),(x*.5,y*.5,.62),(x*.85,y*.85-.05,.2),(x*1.12,y*1.1-.1,.22),(x*1.2,y*1.15-.1,.5)],[.24,.2,.15,.1,.03],p)
        for t in range(4):sph((x*(.62+.14*t),y*(.62+.14*t)-.12,.48-.12*t+.05*(t==3)),.05,p2)
    torso(n,n,.54,.42);cyl((0,0,1.72),.55,.62,.2,GOLD,48,.05)
    for i in range(8):a=i*tau/8+.4;sph((.6*cos(a),.6*sin(a),1.74),.05,LEA2)
    blob((0,.05,HZ+.2),(.82,.74,.82),p,2.2)
    for x,y,z,q in((-.45,-.42,.62,.12),(.5,-.35,.72,.14),(.18,-.55,.78,.08),(-.2,-.5,.85,.09)):sph((x,y,HZ+z),q,p2,(1,.6,1))
    ceyes(HZ-.02,-.7,'#ffb21e',.22,.28,None);mouth(HZ-.36,-.72,.15,teeth=True)
    for k in(-1,1):rb((k*.28,-.8,HZ+.28),(.34,.1,.09),M('#c22a62',.5),.04,(0,-k*.3,-k*.2))
    hexa((0,-.45,1.35),.2,.06,GOLD);cyl((0,-.5,1.35),.12,.12,.05,M('#bff4ff',.05,0,.6,1),32,.01,(r90,0,0))
    for k,h in((1,[(.5,0,1.5),(.95,-.1,1.3),(1.2,-.3,1.7),(1.05,-.4,2.05),(1.25,-.4,2.25)]),(-1,[(-.5,0,1.5),(-.95,-.1,1.25),(-1.15,-.35,1.5),(-.95,-.5,1.72)])):tube(h,[.19,.17,.14,.1,.04][:len(h)],p)
    rod((1.12,-.52,.9),(1.12,-.52,2.95),.045,GOLD)
    for dx in(-.24,0,.24):tube([(1.12,-.52,2.6),(1.12+dx,-.52,2.72),(1.12+dx,-.52,3.05)],[.04,.045,.04],GOLD);spike((1.12+dx,-.52,3.03),(0,0,1),.08,.22,GOLD)
def wolf():
    rim('#8fc6ff');f=M('#5f7088',.8);l=M('#dfe7ef',.85);j=M('#2b1a4a',.6);legs(M('#232a3a',.8),f,DK);torso(j,belt=LEA2,buck=SIL);blob((0,-.06,1.35),(.3,.4,.4),l,2.3)
    for k in(-1,1):sheet(lambda u,v,k=k:(k*(.18+.4*u),-.38+.44*u*u,1.74-.75*v),8,8,j,.08);tube([(k*.18,-.45,1.74),(k*.2,-.48,1.0)],.02,SIL)
    blob((0,.02,HZ),(.72,.64,.63),f,2.4);tuft((0,.05,HZ),(.72,.62,.62),f,90,.3,.13,-.8,(.35,.72,-.7,.55));tuft((0,.08,1.72),(.62,.5,.2),l,44,.3,.12,-.9,None,4)
    blob((0,-.42,HZ-.2),(.36,.42,.26),l,2.3);blob((0,-.82,HZ-.08),(.12,.09,.08),BLK,2.3);tube([(-.2,-.74,HZ-.27),(0,-.83,HZ-.33),(.2,-.74,HZ-.27)],.022,BLK)
    for k in(-1,1):spike((k*.13,-.78,HZ-.28),(0,-.1,-1),.045,.15,WH);tube([(k*.4,.05,HZ+.42),(k*.55,.05,HZ+.8),(k*.6,.06,HZ+1.08)],[.23,.15,.01],f);tube([(k*.4,-.06,HZ+.48),(k*.53,-.04,HZ+.78),(k*.58,.0,HZ+.96)],[.13,.09,.01],M('#e79bb0',.8));blob((k*.27,-.6,HZ+.12),(.17,.06,.1),GL('#ffc42e',4),2.2,(0,-k*.35,-k*.35));sph((k*.25,-.67,HZ+.12),.045,BLK,(.6,.5,1.5));rb((k*.3,-.62,HZ+.28),(.36,.12,.1),M('#2e3a4c',.8),.04,(0,-k*.4,-k*.3))
    tube([(.2,.4,.95),(.75,.65,.85),(1.05,.6,1.25),(1.0,.5,1.6)],[.1,.22,.2,.02],f)
    for k,p in((1,'fist'),(-1,'open')):
        c,d=arm(k,p,j,f,l)
        for i in(-1,0,1):spike(c+d*.12+V((i*.09,-.08,0)),(i*.2,-.6,.5 if p=='fist' else .3),.035,.17,WH)
    tube([(-.4,-.3,1.72),(0,-.55,1.5),(.4,-.3,1.72)],.022,SIL);poly([(0,.12),(.1,0),(0,-.16),(-.1,0)],.05,GL('#59c8ff',3),(0,-.6,1.42),(r90,0,0),.02)
def falcon():
    rim('#ffe08a');b=M('#7a4a22',.7);w=M('#f8f2e2',.7);n=M('#113a4c',.35,.4,0,.5);legs(n,GOLD,DK);torso(n,n,.54,.42,belt=GOLD,buck=GOLD2)
    poly([(-.42,.32),(0,.18),(.42,.32),(.34,-.1),(0,-.38),(-.34,-.1)],.08,GOLD,(0,-.42,1.42),(r90,0,0),.03);gem((0,-.5,1.4),.12,'#25d8ff')
    for k in(-1,1):
        blob((k*.6,0,1.64),(.28,.3,.18),GOLD,2.4)
        lb=M('#a9743c',.7)
        for row,(nf,L0,w0,yy) in enumerate(((7,1.5,.19,.5),(6,1.02,.17,.42),(5,.6,.16,.34))):
            for i in range(nf):
                t=i/(nf-1);an=.98-t*1.0;L=L0*(1-.38*t);P=[(0,-w0*.6),(L*.55,-w0),(L*.86,-w0*.75),(L,0),(L*.86,w0*.75),(L*.55,w0),(0,w0*.6)]
                ca,sa=cos(an),sin(an);poly([(k*(x*ca-y*sa),x*sa+y*ca) for x,y in P],.035,[b,lb,GOLD][row],(k*.42,yy+.02*i,1.66-.07*i),(r90,0,k*.18),.02)
    blob((0,.02,HZ),(.68,.64,.64),w,2.3);tuft((0,.12,HZ+.05),(.66,.6,.62),b,60,.3,.13,-.6,(-.3,2,-2,2) if 0 else (.1,.75,-.9,.62));tuft((0,.02,1.76),(.55,.45,.16),w,30,.26,.12,-.9,None,3)
    tube([(0,-.55,HZ+.02),(0,-.85,HZ-.02),(0,-.93,HZ-.24)],[.2,.13,.01],M('#ffb21e',.3,.1,0,.6));blob((0,-.62,HZ-.2),(.12,.12,.06),M('#e08a10',.4),2.3)
    for k in(-1,1):sph((k*.3,-.54,HZ+.1),.17,M('#ffca28',.1,0,.8,1),(1,.55,1));sph((k*.28,-.64,HZ+.1),.085,BLK,(1,.5,1));rb((k*.3,-.58,HZ+.27),(.42,.18,.1),M('#4a2a12',.7),.04,(0,-k*.36,-k*.3));tube([(k*.3,-.58,HZ-.08),(k*.36,-.52,HZ-.3)],[.07,.01],M('#4a2a12',.7))
    tor((0,.03,HZ+.4),.62,.05,GOLD);gem((0,-.62,HZ+.46),.1,'#25d8ff')
    for x,h in((0,.55),(-.16,.4),(.16,.4)):tube([(x,-.3,HZ+.52),(x*1.6,-.1,HZ+.52+h*.7),(x*2,.25,HZ+.55+h)],[.09,.1,.01],b)
    arm(1,'fist',n,GOLD,GOLD2);arm(-1,'hip',n,GOLD,GOLD2)
def dragon():
    rim('#ff7a3a');r=M('#d3222a',.3,.1,0,.8);d=M('#7a0d1c',.45,.1,0,.4);y=M('#ffbf4a',.45,0,0,.3);bo=M('#fff0c9',.4,0,0,.4);legs(r,d,DK)
    for k in(-1,1):
        for i in(-1,0,1):spike((k*.35+i*.12,-.42,.12),(i*.15,-1,-.05),.06,.17,bo)
        # جناح
        pts=[(0,0),(.42,.95),(1.35,1.15),(1.02,.5),(1.12,.1),(.72,.12),(.6,-.3),(.3,-.08)];poly([(k*a,b) for a,b in pts],.03,M('#ff8a2e',.5,0,.15),(k*.25,.5,1.45),(r90,0,k*.12),.015)
        for e in((1.35,1.15),(1.12,.1),(.6,-.3)):tube([(k*.67,.47,2.42),(k*(.25+e[0]*.6+.2),.45,1.55+e[1]*.75+.25),(k*(.25+e[0]),.45,1.45+e[1])],[.055,.05,.015],d)
        tube([(k*.25,.5,1.45),(k*.67,.46,2.42)],[.09,.06],d);spike((k*.67,.46,2.4),(0,0,1),.06,.22,bo);blob((k*.58,0,1.62),(.27,.29,.2),d,2.4);spike((k*.68,0,1.74),(k,0,.9),.1,.3,bo)
    torso(r,r,.55,.44)
    for i in range(5):blob((0,-.18-.03*(2-abs(i-2)),.92+i*.165),(.31-.02*abs(i-2),.29,.095),y,2.6)
    blob((0,0,HZ),(.72,.65,.62),r,2.5);blob((0,-.48,HZ-.2),(.45,.42,.27),r,2.6);blob((0,-.46,HZ-.37),(.41,.38,.14),y,2.6)
    for k in(-1,1):
        sph((k*.17,-.87,HZ-.08),.06,BLK);blob((k*.29,-.62,HZ+.14),(.18,.06,.13),GL('#ffd21e',4),2.2,(0,-k*.4,-k*.3));sph((k*.28,-.69,HZ+.14),.05,BLK,(.5,.5,2));rb((k*.31,-.62,HZ+.32),(.4,.2,.13),d,.05,(0,-k*.4,-k*.3))
        tube([(k*.36,.05,HZ+.5),(k*.62,.12,HZ+.85),(k*.62,.1,HZ+1.3),(k*.45,0,HZ+1.5)],[.17,.14,.08,.005],bo)
        for i in range(4):spike((k*(.13+.09*i),-.86+.05*i,HZ-.28),(0,-.1,-1),.04,.13,bo)
        for i in range(3):spike((k*.66,.05,HZ+.1-.2*i),(k,.5,.1),.1,.35-.05*i,y)
    for i in range(5):spike((0,-.4+.2*i,HZ+.55+.05*(2-abs(i-2))),(0,.35,1),.12,.34,y)
    tube([(.2,.4,.9),(.9,.6,.45),(1.35,.4,.5),(1.4,.2,.95)],[.24,.18,.12,.05],r);spike((1.4,.2,.9),(-.1,-.1,1),.15,.4,y)
    c,_=arm(1,'open',r,d,GOLD);flame((c.x+.05,c.y-.05,c.z+.12),1.0);arm(-1,'fist',r,d,GOLD)
def petra():
    rim('#ff9a6a');s=M('#cf7352',.85);s2=M('#9c4a38',.9);s3=M('#e8a07a',.85);g=GL('#ffae1e',1.6)
    for k in(-1,1):rb((k*.36,-.05,.25),(.52,.7,.5),s2,.07);rb((k*.34,0,.68),(.44,.46,.42),s,.07);rb((k*.36,-.3,.34),(.4,.24,.1),GOLD,.03)
    rb((0,0,1.32),(1.2,.84,.92),s,.1);rb((0,0,.92),(1.0,.74,.24),GOLD,.05)
    for x in(-.42,-.21,0,.21,.42):cyl((x,-.43,1.28),.065,.075,.5,s3,20,.01)
    rb((0,-.42,1.58),(1.08,.18,.09),s3,.02);rb((0,-.42,1.0),(1.08,.18,.08),s3,.02);poly([(-.54,0),(0,.26),(.54,0)],.12,s3,(0,-.42,1.63),(r90,0,0),.02);rb((0,-.44,1.24),(.24,.1,.44),GL('#ff8a1e',1.3),.02)
    for k in(-1,1):rb((k*.8,0,1.62),(.52,.62,.44),s2,.08);rb((k*.8,-.02,1.86),(.42,.5,.1),GOLD,.03)
    rb((0,0,HZ+.02),(1.22,1.06,1.02),s,.13);rb((0,-.5,HZ+.24),(1.12,.22,.2),s2,.05);rb((0,-.56,HZ-.1),(.2,.2,.34),s3,.05);rb((0,-.5,HZ-.4),(.86,.22,.26),s2,.06)
    for i in range(6):rb((-.3+i*.12,-.62,HZ-.36),(.07,.03,.1),s3,.012)
    eyes(HZ+.05,-.555,'#ffae1e',.15,.075,.28,2.2,.25)
    for i in range(12):
        a=i*tau/12;rb((.62*cos(a),.54*sin(a),HZ+.68+(.1 if i%2==0 else 0)),(.22,.1,.34+(.2 if i%2==0 else 0)),GOLD,.03,(0,0,a+r90))
    tor((0,0,HZ+.56),.62,.07,GOLD);gem((0,-.62,HZ+.7),.12,'#25e0c0')
    for P in([(.5,-.44,1.1),(.55,-.44,1.3),(.46,-.44,1.5)],[(-.58,-.54,HZ+.3),(-.5,-.55,HZ+.12),(-.56,-.55,HZ-.1),(-.46,-.54,HZ-.25)],[(.4,-.54,HZ+.45),(.5,-.55,HZ+.2)]):tube(P,.018,g)
    for k,p in((1,((1.08,-.05,1.2),(1.1,-.4,.95))),(-1,((1.12,-.05,1.35),(1.2,-.4,1.75)))):
        e,h=p;a,b=V((k*.85,0,1.5)),V((k*e[0],e[1],e[2]));rb((a+b)/2,(.32,.36,.45),s,.06);q=V((k*h[0],h[1],h[2]));rb(q,(.5,.5,.5),s2,.08,(0,k*.15,0));rb(q+V((0,-.02,-.28 if k<0 else .28)),(.44,.44,.12),GOLD,.04)
        for i in range(3):rb(q+V((-.14+.14*i,-.26,.02)),(.11,.1,.34),s3,.03)
    sph((1.1,-.5,.45),.001,g)
    for i in range(7):
        a=i*.9;rb((1.5*cos(a),.9*sin(a)-.1,.2+.33*(i%4)),(.12,.12,.12),s2,.02,(a,a,a))
def galaxy():
    rim('#c08bff');a=bpy.data.materials.new('gal')
    try:a.use_nodes=True
    except Exception:pass
    T=a.node_tree;N=T.nodes;b=next(n for n in N if n.type=='BSDF_PRINCIPLED');no=N.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=2.2;no.inputs['Detail'].default_value=5;no.inputs['Distortion'].default_value=1.6;tc=N.new('ShaderNodeTexCoord');cr=N.new('ShaderNodeValToRGB');e=cr.color_ramp.elements;e[0].position=.36;e[0].color=hx('#0b0730');e[1].position=.68;e[1].color=hx('#ff6fd8')
    for p,c in((.47,'#4a22c8'),(.57,'#1f7be8')):x=e.new(p);x.color=hx(c)
    vo=N.new('ShaderNodeTexVoronoi');vo.inputs['Scale'].default_value=11;lt=N.new('ShaderNodeMath');lt.operation='LESS_THAN';lt.inputs[1].default_value=.1;mx=N.new('ShaderNodeMix');mx.data_type='RGBA';mx.inputs[7].default_value=(4,4,4.6,1)
    L=T.links;L.new(tc.outputs['Object'],no.inputs['Vector']);L.new(tc.outputs['Object'],vo.inputs['Vector']);L.new(no.outputs[0],cr.inputs[0]);L.new(vo.outputs['Distance'],lt.inputs[0]);L.new(lt.outputs[0],mx.inputs[0]);L.new(cr.outputs[0],mx.inputs[6]);L.new(mx.outputs[2],b.inputs['Base Color']);L.new(mx.outputs[2],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=.75;b.inputs['Roughness'].default_value=.15;b.inputs['Coat Weight'].default_value=1
    s=M('#dfe6ff',.2,1);cape(a,.6,1.4,lin=M('#2a1470',.5,0,.3));legs(a,s);torso(a,belt=s,buck=GOLD);blob((0,0,HZ),(.74,.68,.68),a,2.4);eyes(HZ,-.68,'#ffffff',.12,.17,.26,9)
    for k in(-1,1):blob((k*.58,0,1.62),(.26,.28,.18),s,2.4);sph((k*.6,-.02,1.8),.09,GL('#8ff0ff',4))
    o=tor((0,0,HZ+.12),1.12,.05,M('#ffcf6a',.2,1,.3),(.34,.16,0),96);o=tor((0,0,HZ+.12),1.26,.022,GL('#8ff0ff',4),(.34,.16,0),96);sph((-1.14,-.32,HZ+.12),.15,M('#ff9a3c',.5,0,.4));sph((1.02,.5,HZ+.4),.1,M('#35e0c0',.5,0,.5));star5((0,-.44,1.36),.17,.05,GL('#fff0a3',3))
    for i in range(5):
        t=(i-2)*.32;spike((.5*sin(t),-.1,HZ+.6-.06*abs(i-2)),(sin(t)*.7,0,1),.09,.5-.1*abs(i-2),s)
    c,_=arm(1,'open',a,s,GOLD);sph((c.x+.05,c.y-.05,c.z+.42),.22,M('#3c1fd0',.1,0,.9,1));tor((c.x+.05,c.y-.05,c.z+.42),.36,.03,GL('#ff8fe6',4),(.5,.3,0));arm(-1,'hip',a,s,GOLD)
    for i in range(9):
        q=i*2.1;sph((1.35*cos(q),.3,.6+.3*i),.03+.012*(i%3),GL('#ffffff',5))
def fire():
    rim('#ff8a2a');k=M('#2a1512',.65,.2);a=bpy.data.materials.new('lava')
    try:a.use_nodes=True
    except Exception:pass
    T=a.node_tree;N=T.nodes;b=next(n for n in N if n.type=='BSDF_PRINCIPLED');vo=N.new('ShaderNodeTexVoronoi');vo.feature='DISTANCE_TO_EDGE';vo.inputs['Scale'].default_value=3.4;tc=N.new('ShaderNodeTexCoord');cr=N.new('ShaderNodeValToRGB');e=cr.color_ramp.elements;e[0].position=.02;e[0].color=(1.0,.45,.01,1);e[1].position=.12;e[1].color=hx('#24110f');x=e.new(.06);x.color=(.8,.14,0,1);L=T.links;L.new(tc.outputs['Object'],vo.inputs['Vector']);L.new(vo.outputs[0],cr.inputs[0]);b.inputs['Base Color'].default_value=(.012,.006,.005,1);L.new(cr.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=1.1;b.inputs['Roughness'].default_value=.6
    legs(a,k,FL('#ff5a00',1));torso(a,a,.56,.44,belt=GOLD,buck=GOLD2);gem((0,-.46,1.34),.13,'#ffe04a');blob((0,0,HZ),(.72,.66,.66),a,2.5);blob((0,-.24,HZ),(.6,.48,.36),k,3);eyes(HZ+.03,-.725,'#ffc21e',.13,.12,.27,12,.35);
    for i in range(6):spike((-.25+i*.1,-.73,HZ-.2),(0,0,1 if i%2 else -1),.05,.14,GL('#ff9a1e',1.4))
    for i,(x,y,s) in enumerate(((0,-.05,1.35),(-.3,0,1.1),(.3,0,1.1),(-.52,.08,.85),(.52,.08,.85),(-.15,.25,1.2),(.17,.25,1.2),(.1,-.25,.85),(-.14,-.25,.8))):flame((x,y,HZ+.5-.25*abs(x)),s,lean=x*.35)
    for k_ in(-1,1):
        blob((k_*.62,0,1.62),(.28,.3,.2),k,2.4);flame((k_*.68,.05,1.7),.7,lean=k_*.15)
        for z in(1.52,):tor((k_*.62,0,z),.26,.03,GOLD)
    cape(M('#7a120c',.7),lin=FL('#ff4a00',.6));c,_=arm(1,'fist',a,k,GOLD);flame((c.x,c.y-.02,c.z+.1),1.05);c,_=arm(-1,'open',a,k,GOLD);flame((c.x,c.y-.02,c.z+.1),.8)
def scarf(m,m2):
    tube([(.5,.2,1.72),(.42,-.35,1.72),(0,-.52,1.68),(-.42,-.35,1.74),(-.5,.2,1.74)],.15,m);tube([(.3,-.45,1.68),(.36,-.56,1.4),(.32,-.55,1.08)],[.12,.12,.13],m)
    for z in(1.45,1.25):cyl((.35,-.555,z),.135,.135,.08,m2,24,.02)
def winter():
    rim('#8fd4ff');j=M('#1f8fd8',.6);j2=M('#ffc936',.6);w=M('#ffffff',.9);legs(M('#28324a',.8),M('#c98a4a',.7),LEA2)
    for z,q in((1.02,.5),(1.24,.56),(1.46,.55)):blob((0,0,z),(q,.44,.17),j,2.3)
    face_head('#f0b184');ceyes(iris='#2a8ad0');mouth(HZ-.34,-.66,.15,teeth=True);scarf(M('#e8303f',.85),w);bn=M('#e8303f',.85);blob((0,.03,HZ+.42),(.73,.67,.46),bn,2.3)
    for i in range(26):a=i*tau/26;blob((.73*cos(a),.66*sin(a)+.02,HZ+.28),(.1,.1,.15),w,2.3)
    sph((0,.03,HZ+.98),.2,w);tuft((0,.03,HZ+.98),(.19,.19,.19),w,40,.1,.05);arm(1,'wave',j,j2,w);arm(-1,'hip',j,j2,w)
    for k in(-1,1):sph((k*.42,-.56,HZ-.18),.09,M('#ff8f86',.7),(1,.4,.7))
def penguin():
    rim('#8fd4ff');b=M('#1c2a48',.45,0,0,.4);w=M('#f8fbff',.55);o=M('#ff9a1e',.4,0,0,.4);blob((0,0,1.35),(.82,.7,1.2),b,2.3);blob((0,-.2,1.15),(.62,.56,.9),w,2.3);blob((0,-.34,2.05),(.52,.36,.36),w,2.4)
    for k in(-1,1):blob((k*.36,-.25,.1),(.3,.42,.1),o,2.4,(0,0,k*.25));tube([(k*.7,0,1.75),(k*1.05,-.1,1.45),(k*1.18,-.2,1.1 if k<0 else 2.0)],[.18,.2,.05],b)
    ceyes(2.1,-.68,'#1f78d8',.17,.22,'#0c1424',-.05);tube([(0,-.66,1.92),(0,-.9,1.88)],[.14,.02],o);scarf(M('#19c3b0',.85),M('#fff1c4',.85));
    for k in(-1,1):cyl((k*.76,0,2.12),.24,.2,.14,RED,32,.05,(0,k*r90,0))
    tube([(-.76,0,2.15),(-.5,0,2.62),(0,0,2.74),(.5,0,2.62),(.76,0,2.15)],.05,RED);fx,fy,fz=-1.2,-.4,1.0;blob((fx,fy,fz),(.36,.12,.2),M('#4fd0e8',.25,.3,0,.8),2.1,(0,.5,0));poly([(0,0),(.25,.18),(.2,-.18)],.05,M('#4fd0e8',.25,.3),(fx+.28,fy,fz-.16),(r90,.5,0),.02);sph((fx-.2,fy-.1,fz+.13),.035,BLK)
def snowman():
    rim('#bfe9ff');s=M('#f6fbff',.7,0,.06,0,0,1,.3);sph((0,0,.62),.68,s);sph((0,0,1.45),.54,s);sph((0,0,HZ+.02),.66,s)
    for z,q in((1.62,.52),(1.4,.55),(1.18,.5)):sph((0,-q,z),.06,BLK)
    ceyes(HZ+.08,-.58,'#2a7de0',.17,.23,'#2a1608',.0);spike((0,-.6,HZ-.08),(.1,-1,-.05),.1,.5,M('#ff7a1e',.6))
    for i in range(7):t=(i-3)/3;sph((t*.27,-.6+.06*t*t,HZ-.28+.1*t*t),.036,BLK)
    scarf(M('#1fa055',.85),M('#ffd23a',.85));cyl((0,.02,HZ+.56),.72,.72,.06,BLK,48,.02);cyl((0,.02,HZ+.92),.5,.54,.68,M('#1c2030',.5),48,.04);cyl((0,.02,HZ+.68),.525,.525,.16,RED,48,.02);star5((.2,-.53,HZ+.68),.12,.04,GOLD)
    wd=M('#5a3518',.9)
    for k,z in((1,2.25),(-1,1.55)):
        tube([(k*.45,0,1.55),(k*.85,-.05,1.65 if k>0 else 1.4),(k*1.2,-.12,z)],[.06,.05,.035],wd)
        for dx,dz in((.1,.18),(-.06,.22),(.2,.04)):tube([(k*1.18,-.12,z-.03),(k*(1.18+dx),-.14,z+dz)],[.03,.015],wd)
    sph((-1.28,-.25,1.8),.2,s)
def skier():
    rim('#5cf0ff');j=M('#ff3d7f',.5,0,0,.3);b=M('#1a2238',.6);w=M('#ffffff',.5);y=M('#ffe03a',.4,0,0,.4);legs(b,w,DK);torso(j,w,belt=b);rb((0,-.4,1.5),(.7,.14,.12),y,.04);rb((0,-.4,1.3),(.8,.14,.12),w,.04);tube([(.5,.1,1.7),(0,-.4,1.66),(-.5,.1,1.7)],.13,w)
    face_head('#e9a877');mouth(HZ-.33,-.66,.18,teeth=True);blob((0,.03,HZ+.18),(.77,.72,.56),M('#22e0d0',.2,0,0,1),2.4);blob((0,-.3,HZ+.06),(.62,.46,.24),b,3);blob((0,-.36,HZ+.06),(.56,.46,.19),M('#ff8a1e',.04,.7,.35,1),3)
    for i in(-1,0,1):tube([(i*.22,-.5,HZ+.55),(i*.24,0,HZ+.76),(i*.22,.55,HZ+.55)],[.02,.08,.02],y)
    arm(1,'up',j,b,w);arm(-1,'hip',j,b,w);bx=1.02
    rb((bx,.12,1.5),(.5,.07,2.7),M('#5a2ae0',.2,0,0,1),.034) if 0 else poly([(.26*cos(t),1.05*(1 if sin(t)>=0 else -1)+.26*sin(t)) for t in[i*tau/40 for i in range(40)]],.06,M('#5a2ae0',.2,0,0,1),(.98,.45,1.45),(r90,.12,0),.02);star5((.98,.39,1.9),.17,.05,y,(r90,.12,0));hexa((1.0,.39,1.2),.17,.05,GL('#22e0d0',1.5),(r90,.12,0),hole=.09)
def yeti():
    rim('#7fc8ff');f=M('#eaf4ff',.8);s=M('#5fa8e8',.5,0,0,.2);legs(f,s,DK);blob((0,0,1.35),(.74,.6,.72),f,2.3);tuft((0,0,1.35),(.72,.58,.7),f,120,.32,.14,-.95,(.5,.32,-.4,.5));blob((0,-.36,1.28),(.34,.28,.38),s,2.4)
    blob((0,0,HZ+.05),(.78,.66,.7),f,2.4);tuft((0,.03,HZ+.05),(.77,.64,.68),f,110,.3,.14,-.9,(.42,.66,-.72,.5));blob((0,-.26,HZ-.02),(.58,.46,.46),s,2.6);ceyes(HZ+.06,-.7,'#ffb21e',.17,.23,'#ffffff',.38);mouth(HZ-.26,-.725,.26,teeth=True)
    for k in(-1,1):spike((k*.17,-.76,HZ-.34),(0,-.1,1),.05,.2,WH);tube([(k*.52,.0,HZ+.5),(k*.88,.02,HZ+.72),(k*.95,0,HZ+1.12)],[.15,.12,.01],M('#8fa3bd',.5));sph((k*.0,0,0),.001,s)
    for k,p in((1,'up'),(-1,'open')):
        c,d=arm(k,p,f,s,None,.21,.27);tuft(c-d*.35,(.22,.22,.26),f,34,.22,.1,-1,None,5+k)
    ic=M('#bff0ff',.08,0,.4,1,.4)
    for i in range(5):spike((.55*cos(i*1.26),-.1+.4*sin(i*1.26),HZ+.68),(cos(i*1.26)*.4,0,1),.1,.32+.1*(i%2),ic,6)
def frost():
    rim('#5fd0ff');s=M('#3f7fc8',.22,.9);ic=M('#c4f3ff',.06,0,.35,1,.35);d=M('#12294e',.4,.7);cape(M('#0f2f66',.6),lin=M('#5fd0ff',.5,0,.4));legs(d,s);torso(s,d,.56,.44,belt=d,buck=SIL);hexa((0,-.46,1.38),.2,.06,SIL);hexa((0,-.5,1.38),.14,.06,GL('#8fefff',5))
    for k in(-1,1):
        blob((k*.62,0,1.62),(.3,.32,.22),s,2.4)
        for i in range(4):spike((k*(.55+.08*i),.0+.05*(i%2),1.74),(k*(.25+.3*i),.1*(i-1),1),.1,.6-.1*i,ic,6)
    blob((0,0,HZ),(.72,.67,.7),s,2.6);blob((0,-.3,HZ-.02),(.55,.42,.42),BLK,3);eyes(HZ+.03,-.72,'#6fe8ff',.14,.075,.26,12,.3);tube([(0,-.8,HZ+.4),(0,-.8,HZ),(0,-.76,HZ-.3)],[.09,.05,.02],SIL)
    for k in(-1,1):tube([(k*.6,-.05,HZ+.3),(k*.95,.05,HZ+.55),(k*1.0,.05,HZ+1.05)],[.14,.12,.005],ic)
    for i in range(7):t=(i-3)*.24;spike((.55*sin(t),-.15,HZ+.58-.05*abs(i-3)),(sin(t)*.8,.1,1),.11,.6-.1*abs(i-3),ic,6)
    c,_=arm(1,((.95,-.05,1.3),(1.28,-.3,1.42)),d,s,SIL);rod((c.x,c.y,c.z-1.1),(c.x,c.y,c.z+1.0),.05,d)
    for k in(-1,1):poly([(0,-.12),(k*.34,-.36),(k*.46,.05),(k*.34,.36),(0,.14)],.07,ic,(c.x,c.y,c.z+.95),(r90,0,0),.03)
    spike((c.x,c.y,c.z+1.1),(0,0,1),.1,.35,ic,6);arm(-1,'hip',d,s,SIL)
def wking():
    rim('#a8e6ff');w=M('#f3faff',.7);b=M('#1b3fae',.35,.1,0,.6);ic=M('#d4f7ff',.05,0,.5,1,.3);sk=M('#a9d8f6',.4,0,.05,.5,0,1,.2);cape(b,.7,1.55,lin=M('#d8f2ff',.7),flare=.8);tuft((0,.1,1.68),(.68,.5,.17),w,70,.26,.14,-.95,None,2);legs(b,SIL);torso(b,b,.55,.43,belt=SIL,buck=GOLD)
    for x in(-.24,.24):tube([(x,-.42,1.62),(x*.9,-.47,1.25),(x*1.1,-.42,.95)],.028,SIL)
    gem((0,-.45,1.38),.13,'#5fe4ff',SIL);blob((0,0,HZ),(.7,.64,.66),sk,2.45);ceyes(HZ+.06,-.63,'#19c8ff',.18,.25,'#ffffff',.36);sph((0,-.68,HZ-.1),.09,sk)
    for i in range(11):
        t=(i-5)/5;tube([(t*.5,-.5+.24*t*t,HZ-.28+.14*t*t),(t*.42,-.66+.2*t*t,HZ-.6+.2*abs(t)),(t*.2,-.6,HZ-1.05+.45*abs(t))],[.13,.12,.01],w)
    for k in(-1,1):
        tube([(0,-.72,HZ-.2),(k*.2,-.75,HZ-.27),(k*.46,-.56,HZ-.16)],[.07,.08,.01],w)
        for i in range(3):tube([(k*.6,.05*i,HZ+.3),(k*.78,.12*i,HZ-.1),(k*(.7+.07*i),.15*i,HZ-.65)],[.15,.14,.02],w)
    cyl((0,0,HZ+.47),.67,.69,.2,GOLD,56,.03)
    for i in range(10):
        a=i*tau/10-r90;big=i%2==0;spike((.66*cos(a),.6*sin(a),HZ+.52),(cos(a)*.18,sin(a)*.18,1),.13,.75 if big else .45,ic,6)
        if big:sph((.7*cos(a),.7*sin(a),HZ+.47),.065,M('#2a7dff',.05,0,.6,1))
    c,_=arm(1,'fist',b,w,SIL);rod((c.x,c.y,c.z-1.0),(c.x,c.y,c.z+1.0),.05,SIL);tor((c.x,c.y,c.z+1.32),.27,.045,GOLD,(r90,0,0));sph((c.x,c.y,c.z+1.32),.19,M('#8ff0ff',.05,0,3,1))
    for i in range(6):a=i*pi/3;spike((c.x+.3*cos(a),c.y,c.z+1.32+.3*sin(a)),(cos(a),0,sin(a)),.07,.28,ic,6)
    arm(-1,'hip',b,w,SIL)
    for i in range(8):q=i*2.2;hexa((1.45*cos(q),-.3+.3*sin(q),.5+.36*i),.055,.015,GL('#dff8ff',3),(r90,0,q))
def joker():
    rim('#7dffb0');p=M('#7a2ae0',.5,0,0,.3);g=M('#19c96a',.5,0,0,.3);y=M('#ffd23a',.4,0,0,.4)
    for k,m in((1,p),(-1,g)):
        tube([(k*.26,0,.95),(k*.32,0,.6),(k*.34,0,.3)],[.24,.22,.2],m);tube([(k*.36,.05,.18),(k*.4,-.35,.16),(k*.46,-.62,.3),(k*.46,-.55,.48)],[.2,.19,.1,.03],m);sph((k*.46,-.53,.52),.07,GOLD)
        sheet(lambda u,v,k=k:(k*(.54+.0*v)*sin(u*pi)*(1),-.42*cos(u*pi),1.72-.8*v),16,8,m,.05)
    torso(p)
    for i in range(3):poly([(0,.11),(.09,0),(0,-.11),(-.09,0)],.04,y,(0,-.46,1.5-.22*i),(r90,0,0),.015)
    for i in range(12):a=i*tau/12;tube([(.3*cos(a),.25*sin(a),1.78),(.55*cos(a),.46*sin(a),1.7),(.72*cos(a),.6*sin(a),1.52)],[.13,.14,.01],[p,y,g][i%3])
    face_head('#fbe3d2');ceyes(iris='#19a85a',ang=-.12,brow='#3a1a70');mouth(HZ-.3,-.665,.24,teeth=True);sph((0,-.72,HZ-.1),.12,M('#ff3347',.15,0,0,1))
    for k in(-1,1):poly([(0,.17),(.06,0),(0,-.17),(-.06,0)],.02,p if k>0 else g,(k*.42,-.605,HZ-.17),(r90,0,k*.5),.01)
    blob((0,.05,HZ+.36),(.73,.67,.42),p,2.3)
    for P,m in(([(.35,0,HZ+.6),(.85,0,HZ+.95),(1.15,-.05,HZ+.6),(1.12,-.1,HZ+.3)],p),([(-.35,0,HZ+.6),(-.85,0,HZ+.95),(-1.15,-.05,HZ+.6),(-1.12,-.1,HZ+.3)],g),([(0,.05,HZ+.65),(.05,.05,HZ+1.1),(.3,.0,HZ+1.3),(.5,-.05,HZ+1.15)],y)):tube(P,[.34,.24,.13,.05],m);sph(P[-1],.1,GOLD)
    tor((0,.0,HZ+.22),.71,.06,y);c,_=arm(1,'open',p,WH,y);arm(-1,'hip',g,WH,y)
    for i in range(3):o=rb((c.x-.14+.17*i,c.y-.08-.03*i,c.z+.35-.03*abs(i-1)),(.34,.03,.48),WH,.014,(0,-.35+.35*i,0));poly([(0,.12),(.08,0),(0,-.12),(-.08,0)],.02,RED if i%2 else p,(c.x-.14+.17*i,c.y-.12-.03*i,c.z+.35),(r90,-.35+.35*i,0),.005)
def golden():
    rim('#ffe07a');g=M('#ffb81f',.24,.72,0,.8);g2=M('#ffe08a',.25,.7,0,.6);d=M('#a8590a',.35,.6,0,.5);cape(M('#5a1fc0',.5,0,0,.3),lin=M('#ffb01c',.3,.8));legs(d,g);torso(g,d,.55,.43,belt=d,buck=g2);visor_head(g,'#7ff6ff',d);gem((0,-.44,1.38),.14,'#25d8ff',g2)
    for k in(-1,1):blob((k*.6,0,1.62),(.3,.32,.2),g2,2.4);gem((k*.62,-.3,1.62),.07,'#ff3a6a',d)
    cyl((0,0,HZ+.6),.52,.55,.16,g2,48,.03)
    for i in range(7):a=i*tau/7-r90;spike((.52*cos(a),.48*sin(a),HZ+.64),(cos(a)*.35,sin(a)*.35,1),.15,.5,g2,4);sph((.68*cos(a),.63*sin(a),HZ+1.12),.065,M(['#ff3a6a','#25d8ff'][i%2],.05,0,.8,1))
    arm(1,'up',d,g,g2);arm(-1,'hip',d,g,g2);c=(.84,-.2,2.75);cyl((c[0],c[1],c[2]+.02),.13,.07,.12,d,32,.02);cyl((c[0],c[1],c[2]+.15),.03,.05,.16,g2,24,0);cyl((c[0],c[1],c[2]+.42),.1,.27,.4,g2,40,.03);star5((c[0],c[1]-.23,c[2]+.45),.11,.05,GL('#fff6cf',2))
    for k in(-1,1):tor((c[0]+k*.27,c[1],c[2]+.44),.11,.025,g2,(r90,0,0))
def lhair(m,L=1.0,bangs=True,side=True):
    blob((0,.08,HZ+.14),(.78,.7,.66),m,2.3)
    n=9
    for i in range(n):
        a=-1.5+3.0*i/(n-1);x,y=sin(a),cos(a);tube([(x*.66,y*.55+.05,HZ+.2),(x*.78,y*.62+.08,HZ-.3),(x*.74,y*.6+.1,HZ-.3-L*.55),(x*.6,y*.55+.1,HZ-.3-L)],[.2,.23,.19,.02],m)
    if bangs:
        for i in range(6):
            t=(i-2.5)/2.5;tube([(.1+t*.3,-.38,HZ+.72),(t*.52+.05,-.64+.1*abs(t),HZ+.5),(t*.66,-.6+.24*t*t,HZ+.27-.12*abs(t))],[.14,.15,.015],m)
def girl(skin,iris,brow='#2a1608',lip='#d8465a',ang=0):
    m=face_head(skin,True,(.69,.63,.64));ceyes(HZ-.02,-.62,iris,.2,.25,brow,ang)
    for k in(-1,1):
        for j in range(3):spike((k*(.36+.05*j),-.68+.05*j,HZ+.1-.05*j),(k*1,-.2,.7-.35*j),.03,.13,BLK,8)
        sph((k*.44,-.54,HZ-.22),.09,M('#ff9a94',.7),(1,.4,.6))
    mouth(HZ-.33,-.65,.13,teeth=True);return m
def skirt(m,z0=1.05,L=.62,w0=.46,w1=.86,fold=.05,trim=None):
    f=lambda u,v:((w0+(w1-w0)*v+fold*sin(u*tau*10)*v)*sin(u*tau),(w0*.85+(w1-w0)*.85*v+fold*sin(u*tau*10)*v)*cos(u*tau),z0-L*v);sheet(f,80,6,m,.04)
    if trim:tube([f(i/60,1) for i in range(61)],.03,trim,3)
def wizard():
    rim('#c77dff');p=M('#5b2bd0',.55,0,0,.4);p2=M('#2c1470',.6);h=M('#ff5fc4',.5,0,0,.4);legs(p2,M('#3a1c86',.4,0,0,.5),DK);torso(p,belt=GOLD,buck=GOLD2);skirt(p,1.05,.6,.48,.9,.04,GOLD);lhair(h,1.15);girl('#f3c3a0','#9b4dff','#8a2374',ang=.06)
    cyl((0,.05,HZ+.5),1.08,1.02,.06,p,56,.03);tube([(0,.05,HZ+.5),(.02,.08,HZ+.95),(.15,.15,HZ+1.35),(.48,.15,HZ+1.5)],[.62,.42,.2,.02],p);cyl((0,.06,HZ+.6),.63,.6,.15,GOLD,48,.02);star5((0,-.6,HZ+.62),.15,.05,GL('#fff0a3',1.5));sph((.52,.15,HZ+1.5),.08,GL('#ffe36a',2))
    for i,(x,z) in enumerate(((-.25,.85),(.2,.95),(-.05,1.1))):star5((x,-.36+.12*i,HZ+z),.07,.03,GOLD,(r90-.35,0,0))
    c,_=arm(1,'fist',p,M('#f3c3a0',.55),GOLD);rod((c.x,c.y,c.z-1.2),(c.x,c.y,c.z+.7),.045,LEA2);tor((c.x,c.y,c.z+1.0),.27,.045,GOLD,(r90,0,0),6);sph((c.x,c.y,c.z+1.0),.18,M('#b44dff',.05,0,1.6,1));c,_=arm(-1,'open',p,M('#f3c3a0',.55),GOLD);star5((c.x,c.y,c.z+.42),.2,.07,GL('#ffe36a',1.6));tor((c.x,c.y,c.z+.42),.3,.018,GL('#ff8fe6',3),(.6,.3,0))
def hero():
    rim('#ffe14d');b=M('#1557e0',.35,0,0,.7);r_=M('#f0283c',.4,0,0,.6);y=M('#ffd21e',.35,0,0,.6);cape(r_,.6,1.5,lin=y,wind=-.5);legs(b,r_,DK);torso(b,belt=y,buck=GOLD2);skirt(r_,1.02,.3,.5,.72,.05,y);poly([(-.26,.2),(.26,.2),(.32,.05),(0,-.3),(-.32,.05)],.05,y,(0,-.42,1.42),(r90,0,0),.02);poly([(.02,.17),(-.13,-.04),(-.01,-.04),(-.05,-.23),(.13,.02),(.01,.02),(.08,.17)],.05,r_,(0,-.47,1.43),(r90,0,0),.01)
    h=M('#3a1a10',.5,0,0,.4);blob((0,.08,HZ+.14),(.76,.7,.66),h,2.3);girl('#c98552','#2a9de0',ang=.16)
    blob((0,-.3,HZ),(.6,.4,.24),r_,3)
    ceyes(HZ-.01,-.66,'#2a9de0',.17,.25,None)
    for i in range(6):
        t=(i-2.5)/2.5;tube([(.1+t*.3,-.38,HZ+.72),(t*.52+.05,-.62+.1*abs(t),HZ+.52),(t*.66,-.58+.24*t*t,HZ+.32-.1*abs(t))],[.14,.14,.015],h)
    tor((0,.35,HZ+.7),.16,.06,y,(.9,0,0));tube([(0,.35,HZ+.7),(-.3,.6,HZ+.95),(-.85,.7,HZ+.6),(-1.1,.65,HZ+.0)],[.16,.27,.24,.02],h);arm(1,'up',b,r_,y);arm(-1,'hip',b,r_,y)
def thobe():
    rim('#ff5a6a');k_=M('#15131c',.75);rd=M('#d81f35',.7);gr=M('#1d9a54',.7);w=M('#fbf6ec',.85);sk=M('#e9b088',.55,0,0,.1,0,1,.15)
    f=lambda u,v:((.5+.3*v)*sin(u*tau),(.4+.26*v)*cos(u*tau),1.1-1.0*v);sheet(f,60,8,k_,.05);torso(k_)
    for k in(-1,1):blob((k*.28,-.35,.1),(.2,.3,.12),LEA,2.6)
    def st(x,y,z,m,a=0,q=.06):poly([(0,q),(q,0),(0,-q),(-q,0)],.025,m,(x,y,z),(r90,0,a),.006)
    for i in range(7):
        for j in range(-2,3):
            if abs(j)<=2-(i%2==1)*0 and (i+j)%2==0:st(j*.095,-.425-.0*i,1.62-.085*i,rd if j%2==0 else GOLD if i%3 else gr,j*.1)
    tube([(-.27,-.41,1.68),(-.27,-.43,1.05),(.27,-.43,1.05),(.27,-.41,1.68)],.022,GOLD,2)
    for v,ms in((.82,(rd,GOLD)),(.93,(gr,rd))):
        for i in range(44):
            p=f(i/44,v);a=i/44*tau;st(p[0]*1.05,p[1]*1.05,p[2],ms[i%2],-a+pi,.065)
    for i in range(6):
        for u in(.42,.5,.58):p=f(u,.12+i*.11);st(p[0]*1.05,p[1]*1.07,p[2],[rd,GOLD,rd,gr][i%4],-(u*tau)+pi,.07)
    tor((0,0,1.03),.5,.06,rd).scale=(1,.82,1);girl('#e9b088','#6a3b12')
    h=M('#24120b',.5,0,0,.4)
    for k in(-1,1):tube([(0,-.5,HZ+.52),(k*.35,-.56,HZ+.42),(k*.62,-.34,HZ+.1)],[.1,.13,.06],h)
    g=lambda u,v:((.76+.16*v)*sin((u-.5)*4.4),(.7+.1*v)*cos((u-.5)*4.4)+.04,HZ+.2-1.35*v);blob((0,.06,HZ+.24),(.76,.7,.5),w,2.3);sheet(g,40,10,w,.05)
    for i in range(20):p=g(i/19,.99);st(p[0]*1.02,p[1]-.02,p[2]+.06,rd if i%2 else gr,-(i/19-.5)*4.4,.05)
    for i in range(15):
        a=(i-7)*.17;sph((.7*sin(a),-.66*cos(a)+.05,HZ+.42),.055,GOLD);sph((.7*sin(a),-.68*cos(a)+.05,HZ+.33),.035,GOLD)
    gem((0,-.66,HZ+.5),.08,'#ff3a5e');c,_=arm(1,'open',k_,sk,rd);cyl((c.x,c.y-.03,c.z+.18),.3,.38,.12,M('#c9863a',.8),40,.03)
    for i in range(9):sph((c.x+.2*cos(i*2.4)*(i/9)**.5,c.y-.03+.2*sin(i*2.4)*(i/9)**.5,c.z+.3),.1,M('#e8a33a',.5) if i%2 else M('#f6cf7a',.6))
    arm(-1,'hip',k_,sk,rd)
def explorer():
    rim('#7dffc8');k_=M('#c9a26a',.75);g=M('#2f7f56',.7);h=M('#e8622a',.5,0,0,.3);legs(g,LEA,LEA2);torso(k_,belt=LEA,buck=GOLD)
    for x in(-.24,.24):rb((x,-.42,1.42),(.24,.08,.2),k_,.03);sph((x,-.47,1.46),.025,GOLD)
    tube([(.42,.1,1.72),(.1,-.44,1.35),(-.4,-.35,1.02)],.05,LEA2);rb((0,.6,1.35),(.85,.4,.85),g,.12);cyl((0,.6,1.9),.16,.16,.95,M('#d8c39a',.8),28,.05,(0,r90,0));lhair(h,.35);girl('#f3c3a0','#1f9a6a','#a03c12')
    for k in(-1,1):
        for i in range(4):sph((k*(.72+.02*i),-.18,HZ-.35-.19*i),.15-.012*i,h)
        tor((k*.79,-.18,HZ-1.05),.08,.04,M('#19c3b0',.5));spike((k*.79,-.18,HZ-1.06),(0,0,-1),.09,.2,h)
    cyl((0,.03,HZ+.44),.95,.9,.06,k_,56,.03);blob((0,.03,HZ+.6),(.62,.56,.34),k_,2.6);cyl((0,.03,HZ+.52),.64,.62,.12,LEA2,48,.02)
    c,_=arm(1,'wave',k_,LEA,LEA2);rod((c.x,c.y,c.z-.35),(c.x+.03,c.y,c.z+.35),.055,LEA2);cyl((c.x+.03,c.y,c.z+.4),.1,.08,.14,STEEL,24,.02);flame((c.x+.03,c.y,c.z+.42),.62)
    c,_=arm(-1,'hold',k_,LEA,LEA2);rb((c.x-.05,c.y-.12,c.z+.18),(.62,.03,.44),M('#f0dcb0',.85),.012,(-.35,0,-.2));tube([(c.x-.25,c.y-.16,c.z+.1),(c.x-.05,c.y-.17,c.z+.24),(c.x+.14,c.y-.17,c.z+.16)],.015,RED)
def queen():
    rim('#ff8fb8');r_=M('#c4123f',.4,0,0,.5);w=M('#fff4f0',.6);b=M('#141019',.4,0,0,.5);h=M('#1c1018',.4,0,0,.6);cape(r_,.62,1.6,lin=w,flare=.75)
    f=lambda u,v:((.46+.52*v**.8+.03*sin(u*tau*9)*v)*sin(u*tau),(.38+.42*v**.8+.03*sin(u*tau*9)*v)*cos(u*tau),1.08-1.04*v)
    sheet(f,90,8,r_,.05);tube([f(i/60,1) for i in range(61)],.05,GOLD,3)
    for i in range(12):
        for j in range(3):
            p=f((i+.5*(j%2))/12,.3+.27*j);poly([(0,.09),(.07,0),(0,-.09),(-.07,0)],.03,w if j%2 else GOLD,(p[0]*1.04,p[1]*1.05,p[2]),(r90,0,-(i+.5*(j%2))/12*tau+pi),.008)
    torso(b,belt=GOLD,buck=GOLD2);gem((0,-.43,1.4),.12,'#ff2a55')
    for i in range(9):
        a=-.2+i*(pi+.4)/8;tube([(.42*cos(a),.1+.3*sin(a),1.72),(.75*cos(a),.2+.42*sin(a),1.95),(.95*cos(a),.25+.45*sin(a),2.2)],[.1,.13,.02],w)
    girl('#f7d2ba','#c4123f','#1c1018',ang=.14);blob((0,.1,HZ+.2),(.76,.68,.62),h,2.3)
    for k in(-1,1):
        tube([(0,-.45,HZ+.66),(k*.42,-.56,HZ+.42),(k*.68,-.25,HZ+.05)],[.12,.17,.1],h);sph((k*.7,.1,HZ+.45),.3,h);gem((k*.72,-.36,HZ-.32),.05,'#ff2a55')
    cyl((0,.05,HZ+.72),.42,.45,.14,GOLD,48,.03)
    for i in range(8):a=i*tau/8-r90;spike((.42*cos(a),.05+.38*sin(a),HZ+.75),(cos(a)*.3,sin(a)*.3,1),.11,.48 if i%2==0 else .3,GOLD2,4);sph((.42*cos(a),.05+.4*sin(a),HZ+.73),.05,M('#ff2a55',.05,0,.6,1))
    c,_=arm(1,'fist',b,w,GOLD);rod((c.x,c.y,c.z-.9),(c.x,c.y,c.z+.65),.04,GOLD);
    x,y,z=c.x,c.y,c.z+.9
    for k in(-1,1):sph((x+k*.12,y,z+.08),.15,M('#ff2a55',.1,0,.4,1),(1,.7,1))
    cyl((x,y,z-.1),.03,.25,.34,M('#ff2a55',.1,0,.4,1),32,.02,(pi,0,0)).scale=(1,.7,1);arm(-1,'hip',b,w,GOLD)
def samurai():
    rim('#ff5a4a');r_=M('#b81c22',.35,.1,0,.7);b=M('#181a24',.45,.2,0,.4);legs(b,r_,DK);torso(b,belt=GOLD,buck=GOLD2)
    for i in range(4):rb((0,-.4,1.56-.14*i),(.78-.03*i,.14,.11),r_ if i%2==0 else b,.03);rb((0,-.475,1.56-.14*i),(.7,.02,.02),GOLD,.005)
    for i in range(7):
        a=(i-3)*.75;q=V((.52*sin(a),-.46*cos(a),.78));rb(q,(.32,.07,.42),r_,.03,(.18*cos(a),.18*sin(a),a));rb(q+V((.03*sin(a),-.04*cos(a),-.13)),(.3,.05,.05),GOLD,.01,(0,0,a))
    for k in(-1,1):
        for i in range(3):rb((k*(.68+.09*i),0,1.72-.14*i),(.36,.62,.1),r_ if i%2==0 else b,.03,(0,k*.45,0))
    blob((0,0,HZ),(.7,.65,.66),b,2.5);blob((0,-.22,HZ-.14),(.56,.5,.42),M('#f1ead8',.4,0,0,.4),2.7);eyes(HZ+.04,-.755,'#0a0a0a',.15,.075,.25,0,.3)
    for k in(-1,1):spike((k*.2,-.7,HZ-.36),(0,-.1,1),.05,.2,GOLD);tube([(k*.1,-.72,HZ-.12),(k*.3,-.72,HZ-.2),(k*.5,-.55,HZ-.05)],[.02,.06,.01],r_);tube([(k*.1,-.72,HZ+.42),(k*.55,-.7,HZ+.75),(k*.72,-.62,HZ+1.3)],[.09,.1,.01],GOLD)
    blob((0,.05,HZ+.36),(.8,.74,.4),r_,2.2);hexa((0,-.75,HZ+.42),.15,.07,GOLD)
    for i in range(3):tor((0,.06,HZ+.12-.13*i),.8+.06*i,.055,r_ if i%2==0 else b,(-.05,0,0)) if i<1 else sheet(lambda u,v,i=i:((.82+.07*i+.05*v)*sin((u-.5)*4.2),(.78+.07*i)*cos((u-.5)*4.2),HZ+.22-.15*i-.14*v),30,2,r_ if i%2==0 else b,.05)
    c,_=arm(1,((.95,-.05,1.35),(1.15,-.35,1.5)),b,DK,GOLD);rod((c.x,c.y,c.z-.3),(c.x,c.y,c.z+.18),.05,r_);cyl((c.x,c.y,c.z+.2),.15,.15,.04,GOLD,32,.01);o=tube([(c.x,c.y,c.z+.2),(c.x+.02,c.y,c.z+.8),(c.x-.12,c.y,c.z+1.55)],[.055,.06,.01],SIL);arm(-1,'hip',b,DK,GOLD)
    tube([(-.35,.35,.95),(-.8,.45,.75),(-1.25,.5,.65)],[.06,.055,.05],BLK)
def crystal():
    rim('#59fff0');c1=M('#29d9d0',.06,0,.18,1,.25);c2=M('#8d5bff',.06,0,.22,1,.2);rk=M('#3a3560',.8);R=random.Random(11)
    def sh(l,d,r_,h,m):
        q=V(d).to_track_quat('Z','Y').to_euler();dd=V(d).normalized();cyl(V(l)+dd*h*.35,r_*.8,r_,h*.7,m,6,.01,q);cyl(V(l)+dd*h*.82,r_,.01,h*.25,m,6,.005,q)
    for k in(-1,1):rb((k*.36,-.05,.22),(.48,.62,.42),rk,.12);rb((k*.34,0,.64),(.38,.4,.42),rk,.1);sh((k*.42,-.2,.4),(k*.4,-.6,.7),.1,.4,c1)
    blob((0,0,1.3),(.62,.46,.52),rk,3.4);hexa((0,-.43,1.36),.27,.14,GOLD,bev=.03);hexa((0,-.5,1.36),.2,.12,M('#59fff0',.05,0,1.4,1),bev=.05);blob((0,0,HZ),(.68,.6,.62),rk,3.6);blob((0,-.2,HZ),(.56,.46,.34),BLK,3.4);eyes(HZ+.02,-.665,'#59fff0',.15,.1,.25,5,.25)
    tube([(-.2,-.67,HZ-.2),(-.07,-.68,HZ-.24),(.07,-.68,HZ-.2),(.2,-.66,HZ-.24)],.02,GL('#59fff0',4))
    for x,y,dx,L,m in((0,0,0,1.15,c1),(-.28,.05,-.35,.9,c2),(.28,.05,.35,.9,c2),(-.5,.1,-.7,.62,c1),(.5,.1,.7,.62,c1),(.13,-.25,.15,.6,c2),(-.16,-.25,-.15,.5,c1)):sh((x,y,HZ+.42),(dx,-.05,1),.15,L,m)
    for k in(-1,1):
        for i,(dx,L,m) in enumerate(((.3,.75,c2),(.8,.65,c1),(1.6,.5,c2))):sh((k*.62,.08*i-.05,1.6),(k*dx,.1,1),.13,L,m)
        a=(k*.85,-.05,1.28);rb(a,(.32,.36,.46),rk,.1);h=(k*1.08,-.32,1.0 if k<0 else 1.5);blob(h,(.29,.29,.29),rk,3)
        for i in range(4):sh((h[0]+(i-1.5)*.13,h[1]-.12,h[2]+.08),((i-1.5)*.3+k*.3,-.6,.9),.075,.36,c1 if i%2 else c2)
    for i in range(6):q=i*1.7;sh((1.4*cos(q),-.1+.4*sin(q),.4+.5*i),(R.uniform(-1,1),0,1),.05,.2,c1 if i%2 else c2)
FN=[robo,chef,captain,detect,shemagh,ninja,pirate,astro,cyber,cactus,knight,genie,mummy,octo,wolf,falcon,dragon,petra,galaxy,fire,winter,penguin,snowman,skier,yeti,frost,wking,joker,golden,wizard,hero,thobe,explorer,queen,samurai,crystal]
import os
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'skin2.py'),encoding='utf8').read());FN+=FN2
k=int(name)
X3=out.endswith('.oxm')
if X3:exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'skin3d.py'),encoding='utf8').read())
if k<16:base(k)
else:FN[k-16]()
if X3:export(spp,out);sys.exit()
em=bpy.data.objects.new('root',None);C.objects.link(em)
for o in list(C.objects):
    if o is not em and o.parent is None:o.parent=em
em.rotation_euler=(0,0,.2)
d=bpy.data.cameras.new('c');d.lens=117;d.shift_x={'27':.075,'41':.05}.get(name,0);cam=bpy.data.objects.new('c',d);C.objects.link(cam);cam.location=(0,-15.5,2.5);aim(cam,(0,0,1.9));S.camera=cam
if k>51:
    # ضبط تلقائي: ولا إشي بيطلع برّا الصورة، والرجلين دايماً بنفس المكان
    from bpy_extras.object_utils import world_to_camera_view as wv_;S.render.resolution_x=100;S.render.resolution_y=132;bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();P=[]
    for o in C.objects:
        if o.type in('MESH','CURVE','FONT'):
            e=o.evaluated_get(dg);h=e.to_mesh();n=max(1,len(h.vertices)//150);P+=[wv_(S,cam,e.matrix_world@v.co) for v in list(h.vertices)[::n]];e.to_mesh_clear()
    a,b=min(q.x for q in P),max(q.x for q in P);t_=max(q.y for q in P);z_=min(1,.965/(b-a),.885/(t_-.075));d.lens*=z_;q=(a+b)/2;a,b=.5+(a-.5)*z_,.5+(b-.5)*z_
    d.shift_x=(max(0,b-.985) or min(0,a-.015))/1.32;d.shift_y=(.075-.5)*z_+.5-.075
W=bpy.data.worlds.new('w');S.world=W
try:W.use_nodes=True
except Exception:pass
bg=next(n for n in W.node_tree.nodes if n.type=='BACKGROUND');bg.inputs[0].default_value=(.42,.5,.68,1);bg.inputs[1].default_value=.55
t=(0,0,1.7)
area((-4,-7,6.5),t,720,'#fff0dc',3);area((5,-5.5,2.5),t,240,'#cfe0ff',4);area((-4.5,4.5,4),t,1100,RIM,2);area((4.8,4.2,4),t,1000,RIM,2);area((0,-5,-.5),t,60,RIM,4)
S.render.engine='CYCLES';c=S.cycles;c.samples=spp;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.max_bounces=5;c.device='CPU';S.render.film_transparent=True
S.render.resolution_x=res;S.render.resolution_y=int(res*1.32);S.view_settings.view_transform='Khronos PBR Neutral';S.view_settings.exposure=.2
S.render.image_settings.file_format='PNG';S.render.image_settings.color_mode='RGBA';S.render.filepath=out;bpy.ops.render.render(write_still=True)
