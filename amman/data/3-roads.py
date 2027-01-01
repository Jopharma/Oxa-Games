# شوارع عمّان: بيقص البيانات عند التقاطعات، بيحسب العرض من المسافة عن العمارات، والارتفاع مع الجسور والأنفاق
import sys,math,pickle,collections as C,numpy as np,shapely,pyarrow.parquet as pq,scipy.sparse as sp,scipy.sparse.linalg as sl
from scipy.ndimage import gaussian_filter,map_coordinates
from scipy.spatial import cKDTree
D=sys.argv[1]+'/';LON0,LAT0=35.9020,31.9545;KX=111320*math.cos(math.radians(31.965));KZ=110870
B=(35.80,31.88,36.00,32.05);XY=lambda c:np.column_stack([(c[:,0]-LON0)*KX,-(c[:,1]-LAT0)*KZ])
# ---- ارتفاع الأرض
Z=np.load(D+'dem.npz');A=Z['A'];NT=2**int(Z['z']);mpp=40075016.7*math.cos(math.radians(31.965))/256/NT
DG=gaussian_filter(A,18/mpp);
def dem(x,z):
    lon=x/KX+LON0;lat=-z/KZ+LAT0;u=((lon+180)/360*NT-Z['x0'])*256-.5;v=((1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)/2*NT-Z['y0'])*256-.5
    return map_coordinates(DG,[v,u],order=1,mode='nearest')
if __name__=='__main__':
    HW=dict(motorway=(5.6,9),trunk=(5.4,8.5),primary=(4.9,7),secondary=(4.5,6.2),tertiary=(3.8,4.7),unclassified=(3.3,3.8),residential=(3.1,3.5),living_street=(2.8,3.1),service=(2.4,2.6),unknown=(2.6,3.))
    CL={k:i for i,k in enumerate(['motorway','trunk','primary','secondary','tertiary','unclassified','residential','living_street','service','unknown'])}
    S=[];use=C.Counter()
    for r in pq.read_table(D+'segment.parquet',columns=['id','names','subtype','class','subclass','connectors','road_flags','level_rules','access_restrictions','geometry','bbox']).to_pylist():
        b=r['bbox']
        if r['subtype']!='road' or r['class'] not in HW or r['subclass'] in('driveway','parking_aisle') or not(b['xmin']>B[0] and b['xmax']<B[2] and b['ymin']>B[1] and b['ymax']<B[3]):continue
        fl=[(v,f['between'] or [0,1]) for f in r['road_flags'] or [] for v in f['values']]
        if any(v in('is_under_construction','is_abandoned','is_indoor') for v,_ in fl):continue
        p=XY(shapely.get_coordinates(shapely.from_wkb(r['geometry'])));d=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]
        if d[-1]<1:continue
        ow=0
        for a in r['access_restrictions'] or []:
            w=a['when'] or {}
            if a['access_type']=='denied' and w.get('heading') and not w.get('mode') and not w.get('using') and not w.get('during') and not w.get('vehicle'):ow=1 if w['heading']=='backward' else -1
        if ow<0:p=p[::-1]
        fx=(lambda t:t) if ow>=0 else (lambda t:1-t)
        lv=[(l['value'],*sorted(map(fx,l['between'] or [0,1]))) for l in r['level_rules'] or []]
        fs=[(v,*sorted(map(fx,t))) for v,t in fl]
        cn=sorted((fx(c['at']),c['connector_id']) for c in r['connectors'])
        S.append(dict(p=p,d=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))],c=CL[r['class']],ow=1 if ow else 0,lk=any(v=='is_link' for v,*_ in fs),nm=(r['names'] or {}).get('primary') or '',lv=lv,fs=[f for f in fs if f[0] in('is_bridge','is_tunnel')],cn=cn))
        for _,c in cn:use[c]+=1
    print('segments',len(S))
    # ---- حواف بين التقاطعات، وكل حافة إلها مستوى
    E=[];nid={}
    N=lambda k:nid.setdefault(k,len(nid))
    at=lambda s,t:np.array([np.interp(t*s['d'][-1],s['d'],s['p'][:,0]),np.interp(t*s['d'][-1],s['d'],s['p'][:,1])])
    for si,s in enumerate(S):
        cut={0.:None,1.:None}
        for a,c in s['cn']:
            if a<1e-6:a=0.
            if a>1-1e-6:a=1.
            if use[c]>1 or a in(0.,1.):cut[a]=c
        for _,a,b in s['lv']+s['fs']:
            for t in(a,b):
                if 0<t<1 and min(abs(t-q) for q in cut)*s['d'][-1]>2:cut[t]=None
        T=sorted(cut)
        for a,b in zip(T,T[1:]):
            L=(b-a)*s['d'][-1]
            if L<.05:continue
            m=(a+b)/2;lv=next((v for v,x,y in s['lv'] if x<=m<=y),0);f=[v for v,x,y in s['fs'] if x<=m<=y]
            q=s['d']/s['d'][-1];P=np.vstack([at(s,a),s['p'][(q>a+1e-9)&(q<b-1e-9)],at(s,b)])
            E.append(dict(a=N(cut[a] or (si,a)),b=N(cut[b] or (si,b)),P=P,c=s['c'],ow=s['ow'],lk=s['lk'],nm=s['nm'],lv=lv or (1 if 'is_bridge' in f else -1 if 'is_tunnel' in f else 0),br='is_bridge' in f,tn='is_tunnel' in f))
    print('edges',len(E),'nodes',len(nid))
    # ---- أكبر شبكة موصولة بس
    def comp(E,nn):
        from scipy.sparse.csgraph import connected_components as cc
        a=np.array([e['a'] for e in E]);b=np.array([e['b'] for e in E]);_,l=cc(sp.coo_matrix((np.ones(len(a)),(a,b)),(nn,nn)),directed=False);k=np.bincount(l[a]).argmax();return[e for e,q in zip(E,l[a]==k) if q]
    E=comp(E,len(nid))
    # ---- دمج الحواف اللي ما بينهم تقاطع حقيقي
    def merge(E):
        inc=C.defaultdict(list)
        for i,e in enumerate(E):inc[e['a']].append(i);inc[e['b']].append(i)
        key=lambda e:(e['c'],e['ow'],e['lk'],e['nm'],e['lv'],e['br'],e['tn']);dead=set()
        for nd,l in list(inc.items()):
            if len(l)!=2 or l[0]==l[1]:continue
            i,j=l;x,y=E[i],E[j]
            if i in dead or j in dead or key(x)!=key(y):continue
            if x['ow']:
                if x['b']!=nd:x,y,i,j=y,x,j,i
                if x['b']!=nd or y['a']!=nd:continue
            X=x['P'] if x['b']==nd else x['P'][::-1];xa=x['a'] if x['b']==nd else x['b'];Y=y['P'] if y['a']==nd else y['P'][::-1];yb=y['b'] if y['a']==nd else y['a']
            if xa==yb or len(X)+len(Y)>220:continue
            x.update(P=np.vstack([X,Y[1:]]),a=xa,b=yb);dead.add(j);l2=inc[yb];l2[l2.index(j)]=i;inc[nd]=[]
        return[e for i,e in enumerate(E) if i not in dead]
    E=merge(E);print('merged',len(E))
    # ---- تنعيم وتقسيم كل ~٩ متر
    def sm(P,st=9.):
        P=P[np.r_[True,np.hypot(*np.diff(P,axis=0).T)>.05]];
        if len(P)<2:return None
        d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];L=d[-1];n=max(1,round(L/3));t=np.linspace(0,L,n+1);Q=np.column_stack([np.interp(t,d,P[:,0]),np.interp(t,d,P[:,1])])
        for _ in range(3):
            if len(Q)>2:Q[1:-1]=(Q[:-2]+2*Q[1:-1]+Q[2:])/4
        d=np.r_[0,np.cumsum(np.hypot(*np.diff(Q,axis=0).T))];n=max(1,round(d[-1]/st));t=np.linspace(0,d[-1],n+1);return np.column_stack([np.interp(t,d,Q[:,0]),np.interp(t,d,Q[:,1])])
    for e in E:e['P']=sm(e['P'])
    E=[e for e in E if e['P'] is not None]
    # ---- العمارات: للمسافة
    BL=pickle.load(open(D+'bld.pkl','rb'));tr=shapely.STRtree(BL);
    ln=[shapely.LineString(e['P']) for e in E]
    q=tr.query(ln,predicate='intersects');bad=set(q[1][[not E[i]['tn'] for i in q[0]]]);print('buildings on road',len(bad));pickle.dump(bad,open(D+'bad.pkl','wb'));keep=np.array([i for i in range(len(BL)) if i not in bad]);tr=shapely.STRtree([BL[i] for i in keep])
    pts=np.vstack([e['P'] for e in E]);ei=np.repeat(np.arange(len(E)),[len(e['P']) for e in E]);pg=shapely.points(pts)
    idx,ds=tr.query_nearest(pg,max_distance=16,return_distance=True,all_matches=False);clr=np.full(len(pts),16.);clr[idx[0]]=ds
    # مسافة لأقرب شارع موازي
    tan=np.vstack([np.gradient(e['P'],axis=0) if len(e['P'])>1 else 0*e['P'] for e in E]);tan/=np.hypot(*tan.T)[:,None]+1e-9
    kt=cKDTree(pts);par=np.full(len(pts),40.);nA=np.array([e['a'] for e in E]);nB=np.array([e['b'] for e in E]);LV=np.array([e['lv'] for e in E])
    dd,jj=kt.query(pts,k=14,distance_upper_bound=26)
    for k in range(1,14):
        ok=np.isfinite(dd[:,k]);i=np.nonzero(ok)[0];j=jj[i,k];a,b=ei[i],ei[j];dv=pts[j]-pts[i];lat=np.abs(dv[:,0]*-tan[i,1]+dv[:,1]*tan[i,0]);m=(a!=b)&(np.abs((tan[i]*tan[j]).sum(1))>.9)&(lat>dd[i,k]*.75)&(LV[a]==LV[b]);par[i[m]]=np.minimum(par[i[m]],lat[m])
    o=0
    for e in E:
        n=len(e['P']);c=clr[o:o+n];r=par[o:o+n];o+=n;lo,hi=HW[list(CL)[e['c']]];h=(lo if e['ow'] else hi)
        if e['lk']:h=2.9 if e['ow'] else 3.6
        inn=slice(1,-1) if n>4 else slice(None);rc=np.percentile(c[inn],15);rp=np.percentile(r[inn],25);h0=h;h=min(h,max(2.3,rc-.5));h=min(h,max(2.3,rp/2-.35)) if rp<40 else h
        e['hw']=round(float(h),2);e['sw']=round(float(np.clip(min(rc-h-.15,(rp/2-h) if rp<40 else 9),0,2.4)),2)
        if e['c']==8:e['sw']=0.
    # ---- تقاطعات فوق بعض
    ln=[shapely.LineString(e['P']) for e in E];t2=shapely.STRtree(ln);q=t2.query(ln,predicate='intersects');q=q[:,q[0]<q[1]];X=[]
    for i,j in q.T:
        a,b=E[i],E[j]
        if {a['a'],a['b']}&{b['a'],b['b']} and a['lv']==b['lv']:continue
        if a['lv']==b['lv']:continue
        g=ln[i].intersection(ln[j])
        for p in(getattr(g,'geoms',[g])):
            if p.geom_type!='Point':continue
            s,t=ln[i].project(p),ln[j].project(p)
            if min(s,ln[i].length-s)<4 and min(t,ln[j].length-t)<4:continue
            X.append((i,s/ln[i].length,j,t/ln[j].length) if a['lv']>b['lv'] else (j,t/ln[j].length,i,s/ln[i].length))
    print('crossings',len(X))
    # ---- حل الارتفاعات
    V=len(nid);ids=[]
    for e in E:n=len(e['P']);ids.append(np.r_[e['a'],np.arange(V,V+n-2),e['b']] if n>2 else np.array([e['a'],e['b']]));V+=max(0,n-2)
    pos=np.zeros((V,2))
    for e,i in zip(E,ids):pos[i]=e['P']
    h0=dem(pos[:,0],pos[:,1]);w=np.full(V,.05);
    for e,i in zip(E,ids):
        if e['br']:w[i[1:-1]]=1e-5
    used=np.zeros(V,bool);used[np.concatenate(ids)]=True;w[~used]=1
    R,Cc,Vv=[],[],[];m=0
    def row(c,v):
        global m
        R.extend([m]*len(c));Cc.extend(c);Vv.extend(v);m+=1
    for e,i in zip(E,ids):
        st=np.hypot(*(e['P'][1]-e['P'][0]))
        for k in range(1,len(i)-1):row([i[k-1],i[k],i[k+1]],[1.,-2.,1.])
    # استمرار الميل عبر التقاطع لأقرب حافة مستقيمة
    inc=C.defaultdict(list)
    for e,i in zip(E,ids):inc[e['a']].append((i[1],e));inc[e['b']].append((i[-2],e))
    for nd,l in inc.items():
        if len(l)<2:continue
        for x in range(len(l)):
            u=pos[l[x][0]]-pos[nd];lu=np.hypot(*u)+1e-6;best=None
            for y in range(x+1,len(l)):
                v=pos[l[y][0]]-pos[nd];lv=np.hypot(*v)+1e-6;c=-(u@v)/lu/lv
                if c>.8 and(best is None or c>best[0]):best=(c,y,lv)
            if best:_,y,lv=best;s=2/(lu+lv);a,b=lv*s,lu*s;row([l[x][0],nd,l[y][0]],[a*.9,-(a+b)*.9,b*.9])
    G=sp.csr_matrix((Vv,(R,Cc)),(m,V));H0=(G.T@G)
    def solve(w,ex):
        M=H0*1.0+sp.diags(w);r=w*h0
        if ex:
            a=sp.csr_matrix((np.concatenate([x[1] for x in ex]),(np.repeat(np.arange(len(ex)),[len(x[0]) for x in ex]),np.concatenate([x[0] for x in ex]))),(len(ex),V));M=M+40*a.T@a;r=r+40*a.T@np.array([x[2] for x in ex])
        return sl.spsolve(M.tocsc(),r)
    base=solve(w,[]);print('base',np.abs(base-h0)[used].mean())
    # وزن الأرض بيخف حوالين الجسور والأنفاق
    w2=w.copy()
    for e,i in zip(E,ids):
        if e['lv']:w2[i[1:-1]]=np.minimum(w2[i[1:-1]],2e-4)
    adj=C.defaultdict(list)
    for e,i in zip(E,ids):
        for a,b in zip(i,i[1:]):adj[a].append(b);adj[b].append(a)
    CR=[]
    for u,s,l,t in X:
        cs=[]
        for k,f in((u,s),(l,t)):
            n=len(ids[k])-1;q=min(n-1,int(f*n));g=f*n-q;cs.append(([ids[k][q],ids[k][q+1]],[1-g,g]))
        CR.append((cs[0][0]+cs[1][0],cs[0][1]+[-v for v in cs[1][1]],6.0));
        for k,f in((u,s),(l,t)):
            if E[k]['lv']==0:continue
            n=len(ids[k])-1;fr={ids[k][min(n,max(0,round(f*n)))]:0};Q=list(fr)
            for v in Q:
                if fr[v]>13:continue
                w2[v]=min(w2[v],2e-4*(1+fr[v]))
                for z in adj[v]:
                    if z not in fr:fr[z]=fr[v]+1;Q.append(z)
    act=[];h=solve(w2,[])
    for it in range(7):
        new=[c for c in CR if np.dot(h[c[0]],c[1])<c[2]-.25 and c not in act];
        if not new:break
        act+=new;h=solve(w2,act);print('it',it,len(act))
    off=h-base;sl_=[];cnt=C.Counter()
    for e,i in zip(E,ids):
        e['H']=h[i].astype(np.float32);o=off[i];g=h[i]-h0[i];st=np.hypot(*np.diff(e['P'],axis=0).T);sl_.append(np.abs(np.diff(h[i]))/np.maximum(st,1));k=np.zeros(len(i),int)
        if e['br']:k[(g>1.2)]=1
        k[o>1.0]=1;k[o<-1.0]=3 if e['tn'] else 2;e['K']=k;cnt.update(k.tolist())
    s=np.concatenate(sl_);print('slope',np.percentile(s,[50,90,99,99.9]),s.max(),cnt,'off',off[used].min(),off[used].max());vi=[round(float(np.dot(h[c[0]],c[1])),1) for c in CR];print('clear',np.percentile(vi,[0,5,25,50]))
    ks=C.Counter(e['hw'] for e in E);print('hw',np.percentile([e['hw'] for e in E],[5,25,50,75,95]),'sw',np.percentile([e['sw'] for e in E],[10,25,50,75]),'pts',sum(len(e['P']) for e in E))
    m2={}
    for e in E:
        for k in'ab':e[k]=m2.setdefault(e[k],len(m2))
    pickle.dump((E,len(m2),X),open(D+'roads.pkl','wb'));print('final',len(E),len(m2))
