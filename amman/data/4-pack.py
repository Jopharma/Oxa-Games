# بيجمع كل إشي بملف amman.map: شوارع، عمارات، أرض، حدائق، مساجد، إشارات، وأسماء
import sys,json,gzip,math,pickle,importlib,collections as C,numpy as np,shapely,pyarrow.parquet as pq
from scipy.spatial import cKDTree
R=importlib.import_module('3-roads');D=sys.argv[1]+'/';OUT=sys.argv[2];B=R.B;rng=np.random.default_rng(7)
pt=lambda lon,lat:((lon-R.LON0)*R.KX,-(lat-R.LAT0)*R.KZ)
W,N=pt(B[0],B[3]);EE,SS=pt(B[2],B[1]);TS=400;X0=math.floor(W/TS)*TS;Z0=math.floor(N/TS)*TS;NX=math.ceil((EE-X0)/TS);NZ=math.ceil((SS-Z0)/TS);print('tiles',NX,NZ,X0,Z0)
secs=[];
def add(name,a):secs.append((name,a.dtype.str[1:],a.tobytes()))
zz=lambda a:np.where(a>=0,a*2,-a*2-1).astype(np.int64)
def varint(a):
    a=np.asarray(a,np.int64);o=bytearray()
    for v in a.tolist():
        while v>127:o.append(v&127|128);v>>=7
        o.append(v)
    return np.frombuffer(bytes(o),np.uint8)
# ---------- شوارع
E,NN,_=pickle.load(open(D+'roads.pkl','rb'));nm={'':0};
def dp(P,H,K,eps=.22):
    n=len(P)
    if n<3:return np.arange(n)
    Q=np.column_stack([P,H*.9]);keep={0,n-1};keep.update((np.nonzero(np.diff(K))[0]).tolist());keep.update((np.nonzero(np.diff(K))[0]+1).tolist());k=sorted(keep);st=list(zip(k,k[1:]))
    while st:
        a,b=st.pop()
        if b-a<2:continue
        d=Q[b]-Q[a];l=d@d+1e-9;t=np.clip((Q[a+1:b]-Q[a])@d/l,0,1);e=np.linalg.norm(Q[a+1:b]-Q[a]-t[:,None]*d,axis=1);i=int(e.argmax())
        if e[i]>eps:m=a+1+i;keep.add(m);st+=[(a,m),(m,b)]
    return np.array(sorted(keep))
E.sort(key=lambda e:(math.floor((e['P'][0][1]-Z0)/TS),math.floor((e['P'][0][0]-X0)/TS),e['P'][0][0]))
ren={}
for e in E:
    for k in'ab':e[k]=ren.setdefault(e[k],len(ren))
s=C.defaultdict(list);px=pz=ph=pa=0
for e in E:
    K=e['K'].copy();i=dp(e['P'],e['H'],K);P=np.round(e['P'][i]*10).astype(int);H=np.round(e['H'][i]*10).astype(int)
    s['a'].append(e['a']-pa);pa=e['a'];s['b'].append(e['b']-e['a']);s['c'].append(e['c']|e['ow']<<4|(1 if e['lk'] else 0)<<5|(1 if e['br'] else 0)<<6|(1 if e['tn'] else 0)<<7)
    s['w'].append(round(e['hw']*10));s['s'].append(round(e['sw']*10));s['n'].append(nm.setdefault(e['nm'],len(nm)));s['l'].append(len(i));s['x']+=np.diff(P[:,0],prepend=px).tolist();s['z']+=np.diff(P[:,1],prepend=pz).tolist();s['h']+=np.diff(H,prepend=ph).tolist();px,pz=P[-1];ph=H[-1];s['k']+=K[i].tolist()
print('edges',len(E),'pts',len(s['x']),'names',len(nm))
for k in'ab':add('e'+k,varint(zz(np.array(s[k]))))
for k in'cws':add('e'+k,np.array(s[k],np.uint8))
add('en',varint(s['n']));add('el',varint(s['l']))
for k in'xzh':add('e'+k,varint(zz(np.array(s[k]))))
kk=np.array(s['k'],np.uint8);kk=np.pad(kk,(0,-len(kk)%4));add('ek',(kk[::4]|kk[1::4]<<2|kk[2::4]<<4|kk[3::4]<<6).astype(np.uint8))
# ---------- أرض كل ٢٥ متر
GS=25;gx=np.arange(X0-GS,X0+NX*TS+GS*2,GS);gz=np.arange(Z0-GS,Z0+NZ*TS+GS*2,GS);U,V=np.meshgrid(gx,gz);G=np.round(R.dem(U.ravel(),V.ravel()).reshape(U.shape)*5).astype(int);print('grid',G.shape,G.min()/5,G.max()/5)
p=G.copy();p[1:,1:]=G[1:,1:]-(G[1:,:-1]+G[:-1,1:]-G[:-1,:-1]);p[0,1:]=np.diff(G[0]);p[1:,0]=np.diff(G[:,0]);add('gh',varint(zz(p.ravel())))
# ---------- أماكن
def rows(f,c):
    return[r for r in pq.read_table(D+f+'.parquet',columns=c).to_pylist() if r['bbox']['xmin']>B[0] and r['bbox']['xmax']<B[2] and r['bbox']['ymin']>B[1] and r['bbox']['ymax']<B[3]]
ce=lambda r:pt((r['bbox']['xmin']+r['bbox']['xmax'])/2,(r['bbox']['ymin']+r['bbox']['ymax'])/2)
PL=rows('place',['names','basic_category','confidence','bbox']);SH={'restaurant','fashion_and_apparel_store','personal_or_beauty_service','hardware_home_and_garden_store','shopping','food_and_beverage_store','electronics_store','casual_eatery','cafe','coffee_shop','pharmacy_and_drug_store','flowers_and_gifts_store','fast_food_restaurant','vehicle_parts_store','automotive_service','bakery','books_music_and_video_store','specialty_store','laundry_service','personal_care_and_beauty_store','dental_clinic','travel_service','real_estate_service','printing_service','financial_service'}
shp=np.array([ce(r) for r in PL if r['basic_category'] in SH]);print('shops',len(shp))
DV=[(r['names']['primary'],*ce(r),r['subtype']) for r in rows('division',['names','subtype','bbox']) if r['subtype'] in('neighborhood','microhood') or(r['subtype']=='locality' and r['names']['primary']!='عمان')]
DV=[(n.replace('Abdoun-','').replace('Paris Circle','دوار باريس').replace('Hashemite Plaza','الساحة الهاشمية').replace('Sweileh','صويلح'),x,z,t) for n,x,z,t in DV if 'Jabal' not in n]
dk=cKDTree([(d[1],d[2]) for d in DV])
# ---------- عمارات
BL=pickle.load(open(D+'bld.pkl','rb'));BI=pickle.load(open(D+'bldi.pkl','rb'));bad=pickle.load(open(D+'bad.pkl','rb'))
LMK=json.load(open('landmarks.json'));clear=[shapely.Point(pt(*l['ll'])).buffer(l['r']) for l in LMK if l.get('r')]+[shapely.Point(pt(*g['ll'])).buffer(g['r']) for g in json.load(open('places.json'))]
bt=shapely.STRtree(BL);
for c in clear:bad|=set(bt.query(c,predicate='intersects').tolist())
LU=[(r['class'],shapely.Polygon(R.XY(np.array(q.exterior.coords)))) for f in('land_use','land','water') for r in rows(f,['class','geometry','bbox']) for q in[shapely.from_wkb(r['geometry'])] for q in getattr(q,'geoms',[q]) if q.geom_type=='Polygon']
ind=shapely.STRtree([q for c,q in LU if c=='industrial']);
pts=np.vstack([e['P'] for e in E]);pc=np.concatenate([np.full(len(e['P']),e['c']) for e in E]);rt=cKDTree(pts[pc<=4]);sk=cKDTree(shp)
ld=dict(motorway=0)
HUS=pt(35.93467,31.94967);VIL=('عبدون','دابوق','الرونق','السهل','الكرسي','الصنوبر','الجندويل','الكمالية','الحمر','أم السماق','الرحمانية','قرطبة')
TALL=('الشميساني','العبدلي','الصويفية','ام اذينة','الجاردنز','العدلية','الرابية','تلاع العلي')
T=C.defaultdict(list);st=C.Counter()
cen=np.array([(b.centroid.x,b.centroid.y) for b in BL]);ct=cKDTree(cen);dens=np.array(ct.query_ball_point(cen,70,return_length=True));_,dz=dk.query(cen);dr,_=rt.query(cen)
ns=np.array(sk.query_ball_point(cen,np.sqrt([b.area for b in BL])*.6+9,return_length=True))
indu=set(ind.query(shapely.points(cen),predicate='intersects')[0].tolist())
for i,b in enumerate(BL):
    if i in bad:continue
    cl,sub,ht,nf,name=BI[i];x,z=cen[i];a=b.area;h=rng.random();dn=DV[dz[i]][0];old=math.hypot(x-HUS[0],z-HUS[1])<800;ty=0
    rc=b.minimum_rotated_rectangle;q=np.array(rc.exterior.coords) if rc.geom_type=='Polygon' else None
    if q is None:continue
    sd=sorted([math.dist(q[0],q[1]),math.dist(q[1],q[2])]);
    if sd[0]<2.5:continue
    if cl in('mosque',):ty=6;f=2
    elif i in indu or cl in('warehouse','industrial','hangar'):ty=4;f=1+(h<.35)
    elif old:ty=2;f=2+int(h*2.6) if a>60 else 1+int(h*2)
    elif cl in('house','detached','villa'):f=2+(h<.25)
    elif any(v in dn for v in VIL) and a<620 and dens[i]<22:f=2+(h<.4);ty=5
    elif a<70:f=1+int(h*2)
    elif a>1700:f=2+int(h*2.4);ty=3 if h<.3 else 0
    else:
        f=(3 if x>HUS[0]-1800 and dens[i]>26 else 4)+(0 if h<.6 else 1 if h<.9 else -1)
        if dr[i]<30 and a>170:f+=int(rng.random()*2.6)
        if any(v in dn for v in TALL) and dr[i]<60 and a>260 and rng.random()<.3:f=6+int(rng.random()*6)
        if x>HUS[0]-600 and rng.random()<.25:ty=3
    if nf:f=int(nf)
    elif ht:f=max(1,round(ht/3.3))
    if f>=9 or(cl=='office' and a>350 and f>4):ty=1
    f=min(60,max(1,f));sh=ns[i]>0 and ty not in(5,6) and(dr[i]<45 or old or ns[i]>1)
    s2=b.simplify(.55);v=np.array(s2.exterior.coords)[:-1] if s2.geom_type=='Polygon' else q[:-1]
    if a/rc.area>.87 or len(v)<4:v=q[:-1];rect=1
    else:rect=0
    if len(v)>24:v=np.array(b.simplify(1.6).exterior.coords)[:-1]
    if len(v)>30:v=q[:-1];rect=1
    # ترتيب ثابت للاتجاه
    if sum(v[k][0]*v[(k+1)%len(v)][1]-v[(k+1)%len(v)][0]*v[k][1] for k in range(len(v)))<0:v=v[::-1]
    T[(int((z-Z0)//TS),int((x-X0)//TS))].append((x,z,f,ty|(8 if sh else 0),rect,v));st[ty]+=1;st['f%d'%f]+=1;st['sh']+=sh;st['rect']+=rect
print(st.most_common(24))
cnt=np.zeros(NX*NZ,np.uint16);S={k:[] for k in('f','t','n','x','z','w','d','r','v')}
for tz in range(NZ):
    for tx in range(NX):
        L=sorted(T.get((tz,tx),[]),key=lambda b:(int(b[1]//40),b[0]));cnt[tz*NX+tx]=len(L)
        for x,z,f,t,rect,v in L:
            ox,oz=X0+tx*TS,Z0+tz*TS;S['f'].append(f);S['t'].append(t)
            if rect:
                c=v.mean(0);u=v[1]-v[0];w=np.hypot(*u);d=math.dist(v[1],v[2]);r=math.atan2(u[1],u[0])%math.pi
                if r>=math.pi/2:r-=math.pi/2;w,d=d,w
                S['n'].append(0);S['x'].append(round((c[0]-ox)*5)+200);S['z'].append(round((c[1]-oz)*5)+200);S['w'].append(round(w*5));S['d'].append(round(d*5));S['r'].append(min(255,round(r/(math.pi/2)*255)))
            else:
                g=np.round((v-[ox,oz])*5).astype(int);S['n'].append(len(v));S['x'].append(g[0][0]+200);S['z'].append(g[0][1]+200);S['v']+=zz(np.diff(g,axis=0)).ravel().tolist()
add('bc',cnt)
for k in'ftnr':add('b'+k,np.array(S[k],np.uint8))
for k in'xz':a=np.array(S[k]);print(k,a.min(),a.max());add('b'+k,np.clip(a,0,65535).astype(np.uint16))
add('bw',varint(S['w']));add('bd',varint(S['d']));add('bv',varint(S['v']))
# ---------- مساحات خضرا وغيرها
KD={**{k:1 for k in('park','grass','garden','village_green','meadow','grassland','flowerbed','recreation_ground','theme_park','playground')},**{k:2 for k in('forest','wood','orchard','scrub','shrub','heath')},'cemetery':3,'grave_yard':3,'pitch':4,'track':4,'stadium':4,'water':5,'reservoir':5,'basin':5,'pond':5,'plaza':6,'pedestrian':6}
LP=[]
for c,q in LU:
    k=KD.get(c)
    if not k or q.area<150:continue
    v=np.round(np.array(q.simplify(2).exterior.coords)[:-1]).astype(int)
    if len(v)>2:LP.append([k]+v.ravel().tolist())
print('land',len(LP))
# ---------- مساجد وإشارات وبنزين وشجر
IN=rows('infrastructure',['class','bbox','names']);sig=[ce(r) for r in IN if r['class']=='traffic_signals'];tw=[ce(r) for r in IN if r['class']=='communication_tower']
mos=[ce(r) for r in PL if r['basic_category']=='muslim_place_of_worship' and(r['confidence'] or 0)>.5]+[tuple(cen[i]) for i in range(len(BL)) if BI[i][0]=='mosque']
mq=[]
for m in mos:
    if all(math.dist(m,o)>70 for o in mq) and all(math.dist(m,pt(*l['ll']))>110 for l in LMK if 'mosque' in l['k']):mq.append(m)
gas=[];PLg=[r for r in PL if r['basic_category'] in('gas_station','fuel_station','gas_or_service_station')];
for r in PLg:
    m=ce(r)
    if all(math.dist(m,o)>60 for o in gas):gas.append(m)
tree=[ce(r) for r in rows('land',['class','bbox']) if r['class']=='tree']
print('mosques',len(mq),'signals',len(sig),'gas',len(gas),'tree',len(tree),C.Counter(r['basic_category'] for r in PL if r['basic_category'] and('gas' in r['basic_category'] or 'fuel' in r['basic_category'])))
ri=lambda L:[v for p in L for v in(round(p[0],1),round(p[1],1))]
H=dict(v=1,X0=X0,Z0=Z0,TS=TS,NX=NX,NZ=NZ,GS=GS,GW=len(gx),GH=len(gz),ne=len(E),nn=NN,nb=int(cnt.sum()),names=list(nm),div=[[n,round(x),round(z)] for n,x,z,_ in DV],land=LP,mos=ri(mq),sig=ri(sig),gas=ri(gas),tree=ri(tree),twr=ri(tw),lm=[dict(l,x=round(pt(*l['ll'])[0],1),z=round(pt(*l['ll'])[1],1)) for l in LMK],pl=[dict(l,x=round(pt(*l['ll'])[0],1),z=round(pt(*l['ll'])[1],1)) for l in json.load(open('places.json'))],ll=[R.LON0,R.LAT0,R.KX,R.KZ])
for r in secs:print(r[0],r[1],len(r[2]),len(gzip.compress(r[2],6)))
H['sec']=[[a,t,len(b)] for a,t,b in secs];h=json.dumps(H,ensure_ascii=False,separators=(',',':')).encode();raw=len(h).to_bytes(4,'little')+h+b''.join(b for *_,b in secs)
open(OUT,'wb').write(gzip.compress(raw,9,mtime=0));print('raw',len(raw),'json',len(h),'gz',len(open(OUT,'rb').read()))
