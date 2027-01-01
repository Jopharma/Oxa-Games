# بيطلّع الأماكن الحقيقية اللي بتنحط جنب الشوارع: دواوير، ممرات مشاة، مواقف باص، جسور مشاة، ومدارس ومستشفيات. الناتج src/1c-poi.js
import sys,json,math,pickle,importlib,re,numpy as np,shapely,pyarrow.parquet as pq
from shapely.ops import polygonize,unary_union
from scipy.spatial import cKDTree
R=importlib.import_module('3-roads');D=sys.argv[1]+'/';OUT=sys.argv[2];B=R.B
pt=lambda lon,lat:((lon-R.LON0)*R.KX,-(lat-R.LAT0)*R.KZ)
inb=lambda r:r['bbox']['xmin']>B[0] and r['bbox']['xmax']<B[2] and r['bbox']['ymin']>B[1] and r['bbox']['ymax']<B[3]
ce=lambda r:pt((r['bbox']['xmin']+r['bbox']['xmax'])/2,(r['bbox']['ymin']+r['bbox']['ymax'])/2)
E,_,_=pickle.load(open(D+'roads.pkl','rb'));P=[];I=[]
for i,e in enumerate(E):P+=e['P'].tolist();I+=[(i,j) for j in range(len(e['P']))]
kt=cKDTree(P)
AR=re.compile('[\u0600-\u06ff]');nmr=lambda r:((r['names'] or {}).get('primary') or '')
def ar(r):
    n=r['names'] or {};p=n.get('primary') or ''
    if AR.search(p):return p.strip()
    c=dict(n.get('common') or []);return(c.get('ar') or '').strip()
# ---- دواوير: حلقة شوارع اتجاه واحد شكلها دائري
L=[shapely.LineString(e['P']) for e in E if e['ow'] and not e['K'].any() and e['hw']>1.5];rb=[]
for g in polygonize(unary_union(L)):
    c=g.centroid;r=math.sqrt(g.area/math.pi);ci=4*math.pi*g.area/g.length**2
    if ci<.86 or not 5<r<75:continue
    d,k=kt.query([(c.x+math.cos(a)*r,c.y+math.sin(a)*r) for a in np.arange(0,6.28,.3)]);es=[E[I[q][0]] for q in k];hw=max(e['hw'] for e in es);ir=min(shapely.Point(c).distance(shapely.LineString(e['P']))-e['hw'] for e in es)
    if ir<2:continue
    nm=next((e['nm'] for e in es if 'دوار' in e['nm']),'');rb.append([round(c.x,1),round(c.y,1),round(ir-.3,1),round(float(np.mean([E[I[q][0]]['H'][I[q][1]] for q in k])),1),nm])
print('roundabouts',len(rb),[r for r in rb if r[4]][:30])
inf=[r for r in pq.read_table(D+'infrastructure.parquet',columns=['class','names','bbox']).to_pylist() if inb(r)]
def near(cls,mx,cmax):
    o=[];seen=set()
    for r in inf:
        if r['class']!=cls:continue
        x,z=ce(r);d,k=kt.query([x,z],8)
        for a,b in zip(d,k):
            e=E[I[b][0]]
            if a<mx and e['c']<=cmax and not e['K'].any():
                key=(round(x/14),round(z/14))
                if key in seen:break
                seen.add(key);o.append([round(P[b][0]),round(P[b][1])]);break
    return o
cr=near('crossing',9,7);bs=near('bus_stop',22,6);print('cross',len(cr),'bus',len(bs))
# ---- جسور مشاة حقيقية فوق الشوارع العريضة
t=pq.read_table(D+'segment.parquet');print(t.column_names);fb=[]
for r in t.to_pylist():
    if r.get('class') not in('footway','steps','pedestrian','path') or not inb(r):continue
    fl=[f for q in(r.get('road_flags') or []) for f in(q.get('values') or [])]
    if 'is_bridge' not in fl:continue
    q=np.array([pt(*c) for c in shapely.from_wkb(r['geometry']).coords]);l=np.hypot(*(q[-1]-q[0]))
    if l>14:fb.append([round(v,1) for v in(*q[0],*q[-1])])
print('foot bridges',len(fb),fb[:6])
# ---- مدارس ومستشفيات وجامعات وحدائق بأسمائها
po=[];KD={'school':0,'hospital':1,'university':2,'college':2,'park':3,'cemetery':4}
for r in pq.read_table(D+'land_use.parquet',columns=['class','names','bbox','geometry']).to_pylist():
    if r['class'] not in KD or not inb(r):continue
    n=ar(r)
    if not n or len(n)>34 or not re.match('مدرس|مستشف|جامعة|الجامعة|كلية|حديق|حدائق|متنز|مقبر',n):continue
    c=shapely.from_wkb(r['geometry']);c=[pt(*p) for p in np.array(shapely.get_coordinates(c)).tolist()];best=None
    for x,z in c:
        d,k=kt.query([x,z],5)
        for a,b in zip(d,k):
            e=E[I[b][0]]
            if e['c']<=7 and not e['K'].any() and a>e['hw'] and a<45 and(best is None or a+e['c']*3<best[0]):best=(a+e['c']*3,x,z)
    if best:po.append([round(best[1]),round(best[2]),KD[r['class']],n])
print('poi',len(po),po[:12])
open(OUT,'w').write('/* أماكن حقيقية من بيانات الخرائط (data/4b-poi.py): rb دواوير، cr ممرات مشاة، bs مواقف باص، fb جسور مشاة، po مدارس ومستشفيات وحدائق */\nconst APOI='+json.dumps(dict(rb=rb,cr=cr,bs=bs,fb=fb,po=po),ensure_ascii=False,separators=(',',':'))+';\nif(typeof module!==\'undefined\')module.exports=APOI;\n')
