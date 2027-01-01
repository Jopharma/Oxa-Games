# بيدوّر على أرض مناسبة لكراج البيت وكراج التصليح: جنب شارع، مستوية، وبأقل عدد عمارات بتنشال
import sys,json,math,pickle,importlib,numpy as np,shapely
R=importlib.import_module('3-roads');D=sys.argv[1]+'/';E,_,_=pickle.load(open(D+'roads.pkl','rb'));BL=pickle.load(open(D+'bld.pkl','rb'));bt=shapely.STRtree(BL)
RB=[shapely.LineString(e['P']).buffer(e['hw']+e['sw']+.6) for e in E];rt=shapely.STRtree(RB);out=[]
for k,n,ll,rad,w,d in[('home','كراجك',(35.8735,31.9540),900,34,26),('tune','كراج التصليح',(35.8385,31.9440),800,36,28)]:
    x0=(ll[0]-R.LON0)*R.KX;z0=-(ll[1]-R.LAT0)*R.KZ;best=[]
    for ei,e in enumerate(E):
        if e['c'] not in(2,3,4,5) or e['lk'] or e['K'].any() or len(e['P'])<8:continue
        P,H=e['P'],e['H']
        if np.hypot(*(P[len(P)//2]-[x0,z0]))>rad:continue
        for i in range(4,len(P)-4):
            t=P[i+2]-P[i-2];t/=np.hypot(*t);N=np.array([-t[1],t[0]])
            for s in((1,) if e['ow'] else (1,-1)):
                m=N*s;c=P[i]+m*(e['hw']+e['sw']+1.0+d/2);q=shapely.Polygon([c+t*a*w/2+m*b*d/2 for a,b in((-1,-1),(1,-1),(1,1),(-1,1))])
                if any(j!=ei for j in rt.query(q,predicate='intersects')) or q.intersects(shapely.LineString(P).buffer(e['hw']+e['sw']+.2)):continue
                b=bt.query(q.buffer(3),predicate='intersects');ar=sum(BL[j].area for j in b);h=R.dem(c[0]+t[0]*np.array([-18,0,18,0,0]),c[1]+np.array([0,0,0,-15,15]));sl=abs(H[i+3]-H[i-3])
                best.append((ar/60+sl*9+np.ptp(h)*2+abs(e['c']-3)*3+np.hypot(*(c-[x0,z0]))/200,len(b),sl,np.ptp(h),c,math.atan2(m[0],m[1]),H[i],e['nm'],e['c']))
    best.sort(key=lambda v:v[0]);b=best[0];print(k,[(round(v[0],1),v[1],round(float(v[2]),1),round(float(v[3]),1),v[7],v[8]) for v in best[:4]])
    c=b[4];out.append(dict(k=k,n=n,ll=[round(c[0]/R.KX+R.LON0,6),round(-c[1]/R.KZ+R.LAT0,6)],w=w,d=d,a=round(b[5],4),y=round(float(b[6]),2),r=22,st=b[7]))
json.dump(out,open('places.json','w'),ensure_ascii=False,indent=0);print(out)
