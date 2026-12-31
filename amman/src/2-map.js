/* ===== ليل عمّان | الخريطة: دواوير، شوارع، جبال، عمارات. كلها أرقام بدون رسم ===== */
const AM=(()=>{
const TAU=Math.PI*2,hy=Math.hypot,cl=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},hash=(a,b=0)=>{let t=(a*374761393+b*668265263)|0;t=(t^t>>>13)*1274126177|0;return((t^t>>>16)>>>0)/4294967296};
const vn=(x,z)=>{const i=Math.floor(x),j=Math.floor(z),u=x-i,v=z-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return(hash(i,j)*(1-a)+hash(i+1,j)*a)*(1-b)+(hash(i,j+1)*(1-a)+hash(i+1,j+1)*a)*b};
const SW=2.6,CURB=.15;
/* دواوير: x, z, ارتفاع, نص قطر, اسم */
const CIR={c6:[-860,-40,66,30,'الدوار السادس'],c5:[-620,-70,64,26,'الدوار الخامس'],c4:[-380,-50,62,28,'الدوار الرابع'],c3:[-150,-40,58,26,'الدوار الثالث'],c2:[60,-20,54,22,'الدوار الثاني'],c1:[250,10,50,20,'الدوار الأول'],ab:[250,-300,38,28,'دوار العبدلي'],sc:[-640,-470,72,32,'دوار المدينة الرياضية'],ac:[-560,420,50,28,'دوار عبدون']};
/* تقاطعات */
const JN={dt:[590,190,7],dw:[495,225,8],md:[770,160,12],rg:[930,50,24],k1:[470,-80,20],ql:[655,-95,60],n1:[60,-335,44],n2:[-395,-400,66],w1:[-590,230,48],b1:[-350,150,57],b2:[-245,440,52],kz:[-190,560,50],ra:[210,335,14],e1:[250,570,40],s1:[-700,745,48],hs:[-1010,120,62],l1:[-768,-572,72],l2:[-400,620,51],rb:[340,-60,42]};
/* نقاط ارتفاع إضافية: وديان وقمم */
const HT=[[-310,300,8],[-430,270,20],[-100,330,9],[0,335,11],[350,300,9],[640,-60,62],[700,-30,56],[560,60,12],[520,0,16],[650,430,62],[760,420,55],[430,120,30],[350,60,46],[1000,-40,46],[880,-330,48],[700,-420,46],[480,-400,40],[0,600,46],[-150,-200,60],[150,-160,46],[-250,150,44],[-450,150,52],[-1100,0,66],[-1100,700,50],[-1000,400,56],[0,850,60],[500,800,66],[1050,400,58],[1050,-700,66],[200,-800,72],[-500,-850,82],[-1050,-600,78],[-300,-650,74],[120,170,40],[-60,130,44],[800,20,34],[590,-160,44],[430,-250,36],[-500,900,58],[450,420,30],[900,300,40]];
const R1=8.2,R2=6.2,R3=10.5;
/* شوارع: [اسم، نص العرض، نقط..., {خيارات}] */
const STR=[
['شارع زهران',R1,'c6',[-740,-72],'c5',[-500,-48],'c4',[-265,-62],'c3',[-45,-18],'c2',[155,12],'c1'],
['شارع الرينبو',R2,'c1',[338,28],[418,82],[462,155],'dw'],
['شارع الهاشمي',R1,'ra',[340,296],'dw','dt',[680,185],'md',[850,112],'rg'],
['شارع الملك حسين',R1,'dt',[572,92],[520,0],'k1',[415,-175],[345,-252],'ab'],
['طلعة القلعة',R2,'md',[822,96],[806,44],[742,42],[716,2],[762,-34],[790,-84],[738,-122],'ql',[590,-132],[532,-112],'k1'],
['شارع الاستقلال',R1,'ab',[160,-338],'n1',[-90,-340],[-250,-372],'n2',[-520,-432],'sc'],
['البوليفارد',R2,'n1',[48,-430],[120,-486],[215,-470],[262,-398],'ab'],
['شارع الكلية',R2,'c2',[78,-130],[130,-215],[200,-255],'ab'],
['شارع الشريف',R2,'c1',[285,-55],'rb',[400,-85],'k1'],
['شارع عرار',R1,'c4',[-372,-180],[-420,-290],'n2'],
['شارع مكة',R1,'c6',[-872,-180],[-842,-320],[-750,-420],'sc'],
['شارع القاهرة',R1,'c5',[-628,80],'w1',[-548,320],'ac'],
['طلعة الجسر',R1,'c4',[-372,50],'b1'],
['جسر عبدون',R1,'b1',[-330,245],[-292,335],'b2',{br:1}],
['كوريدور عبدون',R1,'b2',[-222,505],'kz',[-60,604],[110,600],'e1',[370,540],[455,450],[430,350],[440,270],'dw'],
['شارع وادي عبدون',R2,'w1',[-505,262],[-400,290],[-306,300],[-200,322],[-60,336],[80,338],'ra'],
['شارع الأميرة بسمة',R2,'ac',[-470,500],'l2',[-300,612],'kz'],
['شارع المطار',R3,'c6',[-955,22],'hs',[-1010,250],[-1010,420],[-1010,580],[-985,690],[-880,755],'s1',[-480,735],[-300,672],'kz'],
['شارع الجيش',R1,'rg',[985,-70],[962,-205],[872,-318],[720,-392],[560,-408],[400,-370],'ab'],
['طلعة الأشرفية',R2,'md',[818,250],[792,350],[700,405],[600,470],[430,590],[330,600],'e1'],
['شارع المسرح',R2,'ra',[185,240],[130,165],[95,80],'c2'],
['شارع الثقافة',R1,'c3',[-165,80],[-230,150],'b1'],
['مدخل الاستاد',R2,'sc',[-700,-512],[-752,-540],'l1'],
];
/* ساحات للدرفت: مستطيلات مستوية */
const LOT=[{k:'l1',n:'ساحة الاستاد',x:-790,z:-632,w:170,d:120,h:72},{k:'l2',n:'ساحة عبدون',x:-425,z:664,w:120,d:66,h:51}];
/* معالم: [مفتاح، x، z، نص قطر المنع] */
const LM=[['qala',655,-28,62],['theater',722,250,40],['mosque',345,-440,44],['towers',-880,100,34],['stadium',-560,-640,74],['flag',1045,-85,30],['husseini',560,262,34],['abdali1',130,-405,44],['abdali2',195,-410,30],['hotel',-455,-120,26]],WD=[[-335,215,42],[-318,265,46],[-300,315,46],[-275,375,34]];
const NM=n=>CIR[n]||JN[n],AN=[...Object.values(CIR),...Object.values(JN),...HT,...LOT.map(l=>[l.x,l.z,l.h])];
const base=(x,z)=>{let s=0,w=0;for(const a of AN){const d=(a[0]-x)**2+(a[1]-z)**2,k=1/(d*Math.sqrt(d)+4e4);s+=a[2]*k;w+=k}return s/w+(vn(x*.012+9,z*.012+3)-.5)*7};
function build(){const E=[],ED={},AT={};
 const cat=(P,s=4)=>{const o=[];const n=P.length;for(let i=1;i<n-2;i++){const[a,b,c,d]=[P[i-1],P[i],P[i+1],P[i+2]],L=hy(c[0]-b[0],c[1]-b[1]),m=Math.max(4,Math.ceil(L/1.5));/* catmull centripetal مبسّط */for(let k=0;k<m;k++){const t=k/m,t2=t*t,t3=t2*t,la=hy(b[0]-a[0],b[1]-a[1])||1,lb=hy(d[0]-c[0],d[1]-c[1])||1,m0=[0,1].map(q=>(c[q]-a[q])/(la+L)*L),m1=[0,1].map(q=>(d[q]-b[q])/(lb+L)*L);o.push([0,1].map(q=>(2*t3-3*t2+1)*b[q]+(t3-2*t2+t)*m0[q]+(-2*t3+3*t2)*c[q]+(t3-t2)*m1[q]))}}o.push(P[n-2]);return resam(o,s)};
 const add=(a,b,P,o)=>{const e={i:E.length,a,b,P,hw:o.hw,nm:o.nm,br:o.br||0,ow:o.ow||0,L:0};e.L=(P.length-1)*seg(P);E.push(e);return e};
 for(const s of STR){const o=typeof s[s.length-1]==='object'&&!Array.isArray(s[s.length-1])?s[s.length-1]:{},pt=s.slice(2).filter(q=>typeof q==='string'||Array.isArray(q)),nd=pt.map((q,i)=>typeof q==='string'?i:-1).filter(i=>i>=0),xy=q=>typeof q==='string'?NM(q):q;
  for(let k=0;k<nd.length-1;k++){const i=nd[k],j=nd[k+1],a=pt[i],b=pt[j],P=pt.slice(i,j+1).map(q=>[xy(q)[0],xy(q)[1]]);const cut=(c,p)=>{const d=hy(p[0]-c[0],p[1]-c[1]);return[c[0]+(p[0]-c[0])/d*c[3],c[1]+(p[1]-c[1])/d*c[3]]};let g0,g1;const n=P.length;
   if(CIR[a]){P[0]=cut(CIR[a],P[1]);(AT[a]??=[]).push(Math.atan2(-(P[0][1]-CIR[a][1]),P[0][0]-CIR[a][0]));g0=[CIR[a][0],CIR[a][1]]}else g0=i>0?xy(pt[i-1]):[2*P[0][0]-P[1][0],2*P[0][1]-P[1][1]];
   if(CIR[b]){P[n-1]=cut(CIR[b],P[n-2]);(AT[b]??=[]).push(Math.atan2(-(P[n-1][1]-CIR[b][1]),P[n-1][0]-CIR[b][0]));g1=[CIR[b][0],CIR[b][1]]}else g1=j<pt.length-1?xy(pt[j+1]):[2*P[n-1][0]-P[n-2][0],2*P[n-1][1]-P[n-2][1]];
   const e=add(a,b,cat([g0,...P,g1]),{hw:s[1],nm:s[0],br:o.br});const al=ED[a+'>'+b]?'*':'';ED[a+al+'>'+b]=[e,1];ED[b+al+'>'+a]=[e,-1]}}
 for(const k in CIR){const[x,z,h,r]=CIR[k],n=Math.round(TAU*r/4),P=[];for(let i=0;i<=n;i++){const a=i/n*TAU;P.push([x+Math.cos(a)*r,z-Math.sin(a)*r])}const e=add(k,k,P,{hw:6.4,nm:CIR[k][4],ow:1});e.ring=k;ED[k]=e}
 /* ارتفاعات */for(const e of E){const n=e.P.length;if(e.ring){e.H=e.P.map(()=>CIR[e.ring][2]);continue}const ha=NM(e.a)[2],hb=NM(e.b)[2];if(e.br){e.H=e.P.map((p,i)=>{const t=i/(n-1);return ha+(hb-ha)*ss(0,1,t)+Math.sin(t*Math.PI)*1.2});continue}const raw=e.P.map(p=>base(...p)),w=11,sm=raw.map((_,i)=>{let s=0,c=0;for(let k=-w;k<=w;k++){const q=raw[cl(i+k,0,n-1)],f=w+1-Math.abs(k);s+=q*f;c+=f}return s/c}),da=ha-sm[0],db=hb-sm[n-1];const se=e.L/(n-1);e.H=sm.map((h,i)=>{const s=i*se,t=e.L-s,q=Math.min(110,e.L*.5);let v=h+da*(1-ss(6,q,s))+db*(1-ss(6,q,t));/* مستوي عند التقاطع */const f=Math.max(CIR[e.a]?14:10,8);v=ha+(v-ha)*ss(f*.6,f*2.4,s);v=hb+(v-hb)*ss(f*.6,f*2.4,t);return v});const g=.135*se,fl=(CIR[e.a]?2:3);for(let q=0;q<60;q++){let ch=0;for(let i=1;i<n;i++){const v=cl(e.H[i],e.H[i-1]-g,e.H[i-1]+g);if(Math.abs(v-e.H[i])>.01&&i<n-fl){e.H[i]+=(v-e.H[i])*.6;ch=1}}for(let i=n-2;i>=0;i--){const v=cl(e.H[i],e.H[i+1]-g,e.H[i+1]+g);if(Math.abs(v-e.H[i])>.01&&i>=fl){e.H[i]+=(v-e.H[i])*.6;ch=1}}if(!ch)break}for(let k=0;k<4;k++)e.H=e.H.map((v,i)=>i<3||i>n-4?v:(e.H[i-1]+v*2+e.H[i+1])/4)}
 for(const e of E){e.N=e.P.map((p,i)=>{const a=e.P[Math.max(0,i-1)],b=e.P[Math.min(e.P.length-1,i+1)];let u=[b[0]-a[0],b[1]-a[1]];if(e.ring&&(i===0||i===e.P.length-1)){const q=e.P[1],w=e.P[e.P.length-2];u=[q[0]-w[0],q[1]-w[1]]}const l=hy(...u)||1;return[-u[1]/l,u[0]/l]})/* يمين الاتجاه */}
 /* فهرس القطع */const CS=20,hsh=new Map(),ky=(i,j)=>i*4096+j;for(const e of E)for(let i=0;i<e.P.length-1;i++){const a=e.P[i],b=e.P[i+1],m=e.hw+SW+1;for(let u=Math.floor((Math.min(a[0],b[0])-m)/CS);u<=Math.floor((Math.max(a[0],b[0])+m)/CS);u++)for(let v=Math.floor((Math.min(a[1],b[1])-m)/CS);v<=Math.floor((Math.max(a[1],b[1])+m)/CS);v++){const k=ky(u+2048,v+2048);let l=hsh.get(k);if(!l)hsh.set(k,l=[]);l.push([e,i])}}
 const none=[],near=(x,z)=>hsh.get(ky(Math.floor(x/CS)+2048,Math.floor(z/CS)+2048))||none;
 /* الأرض */const GN=441,GS=5,G0=-1100,gd=new Float32Array(GN*GN).fill(1e4),gh=new Float32Array(GN*GN),gw=new Float32Array(GN*GN);
 for(const e of E){if(e.br)continue;const R=34;for(let i=0;i<e.P.length;i++){const[x,z]=e.P[i],h=e.H[i];for(let u=Math.ceil((x-R-G0)/GS);u<=(x+R-G0)/GS;u++)for(let v=Math.ceil((z-R-G0)/GS);v<=(z+R-G0)/GS;v++){if(u<0||v<0||u>=GN||v>=GN)continue;const k=v*GN+u,d=hy(G0+u*GS-x,G0+v*GS-z)-e.hw-SW;if(d<gd[k])gd[k]=d;const w=1/(Math.max(0,d)+.7)**4*(d<0?1+-d*2:1);gh[k]+=h*w;gw[k]+=w}}}
 for(const l of LOT)for(let u=0;u<GN;u++)for(let v=0;v<GN;v++){const d=Math.max(Math.abs(G0+u*GS-l.x)-l.w/2,Math.abs(G0+v*GS-l.z)-l.d/2)-1;if(d<34){const k=v*GN+u;if(d<gd[k])gd[k]=d;const w=1/(Math.max(0,d)+.7)**4*(d<0?9:1);gh[k]+=l.h*w;gw[k]+=w}}
 const TG=new Float32Array(GN*GN);for(let v=0;v<GN;v++)for(let u=0;u<GN;u++){const k=v*GN+u,x=G0+u*GS,z=G0+v*GS;let b=base(x,z)+vn(x*.05,z*.05)*1.6;const ed=ss(960,1100,Math.max(Math.abs(x),Math.abs(z)));b+=ed*22;if(gw[k]){const r=gh[k]/gw[k],d=gd[k];b=r+(b-r)*ss(6,30,d);b-=d<0?.4:d<5?.4*(1-d/5)+.02:0}TG[k]=b}
 const terr=(x,z)=>{const u=cl((x-G0)/GS,0,GN-1.001),v=cl((z-G0)/GS,0,GN-1.001),i=u|0,j=v|0,a=u-i,b=v-j,k=j*GN+i;return a+b<1?TG[k]+(TG[k+1]-TG[k])*a+(TG[k+GN]-TG[k])*b:TG[k+GN+1]+(TG[k+GN]-TG[k+GN+1])*(1-a)+(TG[k+1]-TG[k+GN+1])*(1-b)};
 const inLot=(x,z,m=0)=>LOT.find(l=>Math.abs(x-l.x)<l.w/2+m&&Math.abs(z-l.z)<l.d/2+m);
 /* سؤال الأرض: y بيحدد إذا فوق الجسر ولا تحته. بيرجّع الارتفاع وبيعبّي Q */
 const Q={e:null,i:0,t:0,d:0,on:0,br:0};
 const H=(x,z,y=1e3)=>{const L=near(x,z);let s=0,w=0,bd=1e9,on=0;Q.e=null;Q.on=0;Q.br=0;for(let q=0;q<L.length;q++){const e=L[q][0],i=L[q][1],a=e.P[i],b=e.P[i+1],dx=b[0]-a[0],dz=b[1]-a[1],l2=dx*dx+dz*dz;let t=((x-a[0])*dx+(z-a[1])*dz)/l2;t=t<0?0:t>1?1:t;const px=a[0]+dx*t-x,pz=a[1]+dz*t-z,d=Math.sqrt(px*px+pz*pz),m=e.hw+SW;if(d>m)continue;const h=e.H[i]+(e.H[i+1]-e.H[i])*t;if(e.br){if(y<h-2.6)continue;Q.e=e;Q.i=i;Q.t=t;Q.d=d;Q.on=d<e.hw?1:0;Q.br=1;return h+(d<e.hw?0:CURB)}const c=d<e.hw?0:CURB,k=(1-d/m)**2+1e-4;if(!c)on=1;s+=h*k;w+=k;if(d-e.hw<bd){bd=d-e.hw;Q.e=e;Q.i=i;Q.t=t;Q.d=d}}
  if(w){Q.on=on;return s/w+(on?0:CURB)}const l=inLot(x,z);if(l){Q.on=2;return l.h}return terr(x,z)};
 /* مسافة لأقرب شارع مش جسر (سالب = جوّاه) */const rdist=(x,z,skip,br)=>{let b=99;for(const[e,i]of near(x,z)){if(e===skip||e.br&&!br)continue;const a=e.P[i],c=e.P[i+1],dx=c[0]-a[0],dz=c[1]-a[1];const t=cl(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz),0,1),d=hy(a[0]+dx*t-x,a[1]+dz*t-z)-e.hw;if(d<b)b=d}return b};
 const gdist=(x,z)=>{const u=Math.round((x-G0)/GS),v=Math.round((z-G0)/GS);return u<0||v<0||u>=GN||v>=GN?99:gd[v*GN+u]};
 const M={E,ED,CIR,JN,LOT,LM,AT,TG,GN,GS,G0,H,Q,terr,rdist,gdist,inLot,base,near,SW,CURB};
 city(M);return M}
const seg=P=>hy(P[1][0]-P[0][0],P[1][1]-P[0][1]);
function resam(P,s,closed){let L=0;const D=[0];for(let i=1;i<P.length;i++){L+=hy(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);D.push(L)}const n=Math.max(2,Math.round(L/s)),o=[];let j=0;for(let i=0;i<=n;i++){const d=L*i/n;while(j<D.length-2&&D[j+1]<d)j++;const t=(d-D[j])/((D[j+1]-D[j])||1);o.push(P[j].map((v,q)=>v+(P[j+1][q]-v)*t))}return o}
/* ---------- عمارات وأعمدة وشجر وسيارات واقفة ---------- */
const zone=(x,z)=>x>380&&z>-60&&z<330?'dt':x>-40&&x<330&&z<-290&&z>-560?'ab':x<-300&&z>330?'vil':x<-560&&z>-250?'west':x>450?'east':'mid';
function city(M){const B=[],LP=[],TR=[],PK=[],cell=new Map(),k=(x,z)=>(Math.floor(x/30)+99)*999+Math.floor(z/30)+99;
 const hit=(b,m=1)=>{const r=hy(b.w,b.d)/2;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(const o of cell.get(k(b.x+i*30,b.z+j*30))||[]){const dx=o.x-b.x,dz=o.z-b.z;if(hy(dx,dz)>r+hy(o.w,o.d)/2+m)continue;/* محاور فاصلة */const ax=[[Math.cos(b.a),-Math.sin(b.a)],[Math.sin(b.a),Math.cos(b.a)],[Math.cos(o.a),-Math.sin(o.a)],[Math.sin(o.a),Math.cos(o.a)]];let sep=0;for(const[u,v]of ax){const p=q=>q.w/2*Math.abs(Math.cos(q.a)*u-Math.sin(q.a)*v)+q.d/2*Math.abs(Math.sin(q.a)*u+Math.cos(q.a)*v);if(Math.abs(dx*u+dz*v)>p(b)+p(o)+m){sep=1;break}}if(!sep)return 1}return 0};
 const cor=(b,g=0)=>[[1,1],[1,-1],[-1,-1],[-1,1],[0,1],[0,-1],[1,0],[-1,0]].map(([i,j])=>{const u=i*(b.w/2+g),v=j*(b.d/2+g);return[b.x+Math.cos(b.a)*u+Math.sin(b.a)*v,b.z-Math.sin(b.a)*u+Math.cos(b.a)*v]});
 const put=(b,rg=SW+.6)=>{for(const[x,z]of cor(b)){if(Math.abs(x)>1080||Math.abs(z)>1080||M.rdist(x,z,null,1)<rg||M.inLot(x,z,6))return 0}for(const l of LM)if(hy(b.x-l[1],b.z-l[2])<l[3]+hy(b.w,b.d)*.42)return 0;for(const l of WD)if(hy(b.x-l[0],b.z-l[1])<l[2])return 0;if(hit(b))return 0;const c=cor(b).map(p=>M.terr(...p));b.y=Math.max(M.terr(b.x,b.z),Math.min(...c)+(Math.max(...c)-Math.min(...c))*.6);b.y0=Math.min(...c)-1.5;b.i=B.length;B.push(b);for(const q of[k(b.x,b.z)])(cell.get(q)||cell.set(q,[]).get(q)).push(b);return 1};
 let n=0;for(let row=0;row<4;row++)for(const e of M.E){if(e.br||e.ring)continue;for(const s of[1,-1]){let u=row?hash(e.i,row)*10:14;while(u<e.L-10){n++;const r=i=>hash(n,i),i=Math.min(e.P.length-1,Math.round(u/e.L*(e.P.length-1))),p=e.P[i],N=e.N[i],z=zone(...p);let fw=z==='dt'?9+r(1)*8:z==='vil'?14+r(1)*6:13+r(1)*9,dp=z==='dt'?11+r(2)*5:12+r(2)*6,fl=z==='dt'?2+Math.floor(r(3)*4):z==='vil'?2+Math.floor(r(3)*2.4):z==='ab'?6+Math.floor(r(3)*8):3+Math.floor(r(3)*3.4);let ty=0;if(!row&&(z==='west'||z==='mid')&&r(4)<.13){fl=8+Math.floor(r(5)*9);ty=1;fw=20+r(1)*8;dp=18}if(z==='ab'&&r(4)<.6)ty=1;const off=e.hw+SW+1+dp/2+(row?row*(17+r(6)*5)+3:z==='vil'?3.5:.2),x=p[0]+N[0]*off*s,zz=p[1]+N[1]*off*s,a=Math.atan2(-N[1]*s,N[0]*s)+Math.PI/2;/* الواجهة باتجاه -d محلياً */
   if(hash(n,8)<(row?.86:z==='vil'?.8:.94)){const b={x,z:zz,w:fw,d:dp,a,h:fl*3.3+(ty?1.2:.9),fl,ty,row,zn:z,sh:!row&&(z==='dt'||z!=='vil'&&r(7)<.62)&&!ty?1:0,sd:Math.floor(r(9)*9999),nm:e.nm};put(b)}u+=fw+(z==='dt'?.4+r(10)*1.6:z==='vil'?6+r(10)*8:2.5+r(10)*6)}}}
 /* بيوت الجبال */for(let i=0;i<88;i++)for(let j=0;j<88;j++){const x=-1060+i*24+hash(i,j)*9,z=-1060+j*24+hash(j,i+7)*9;if(M.gdist(x,z)<34||hash(i*3,j*5)<.2)continue;const q=hash(i,j+400),e=2.2;const gx=M.base(x+e,z)-M.base(x-e,z),gz=M.base(x,z+e)-M.base(x,z-e);put({x,z,w:12+q*7,d:12+hash(j,i+90)*5,a:Math.atan2(-gx,-gz)+(q-.5)*.3,h:(2+Math.floor(q*3.6))*3.3+.9,fl:2+Math.floor(q*3.6),ty:0,row:5,zn:zone(x,z),sh:0,sd:Math.floor(q*9999)})}
 /* أعمدة إنارة */for(const e of M.E){const st=e.ring?1e9:e.hw>9?34:e.hw>7?30:26;let sd=1;for(let u=e.br?12:20;u<e.L-10;u+=st){const i=Math.round(u/e.L*(e.P.length-1)),p=e.P[i],N=e.N[i];for(const s of e.hw>7?[1,-1]:[sd]){const o=e.hw+(e.br?.7:1),x=p[0]+N[0]*o*s,z=p[1]+N[1]*o*s;if(!e.br&&M.rdist(x,z,e)<1)continue;const zn=zone(x,z);LP.push({x,z,y:e.H[i],a:Math.atan2(-N[1]*-s,N[0]*-s),c:e.br||zn==='west'||zn==='ab'||e.hw>9?1:0,br:e.br})}sd=-sd}}
 for(const c in CIR){const[x,z,h,r]=CIR[c];for(let i=0;i<4;i++){const a=i/4*TAU+.4;LP.push({x:x+Math.cos(a)*(r-7.6),z:z-Math.sin(a)*(r-7.6),y:h,a,c:1,cr:1})}}
 for(const l of LOT)for(const i of[-1,0,1])for(const j of[-1,1]){const x=l.x+i*(l.w/2-1.5),z=l.z+j*(l.d/2+.6);if(M.rdist(x,z)<2)continue;LP.push({x,z,y:l.h,a:j>0?Math.PI/2:-Math.PI/2,c:1,lot:1})}
 /* شجر وسيارات واقفة */for(const e of M.E){if(e.br||e.ring)continue;for(const s of[1,-1])for(let u=24;u<e.L-24;u+=6.2){const i=Math.round(u/e.L*(e.P.length-1)),p=e.P[i],N=e.N[i],h=hash(e.i*50+i,s+5),zn=zone(...p);if(e.hw<7&&h<.4){const o=e.hw-1.05,x=p[0]+N[0]*o*s,z=p[1]+N[1]*o*s;if(M.rdist(x,z,e)<3)continue;PK.push({x,z,y:e.H[i],a:Math.atan2(N[0]*s,N[1]*s)+(hash(i,e.i)-.5)*.05,k:Math.floor(h*977)%5,c:Math.floor(h*7919)%10,g:Math.atan2(e.H[Math.min(e.H.length-1,i+1)]-e.H[Math.max(0,i-1)],e.L/(e.P.length-1)*2)*-s})}
   else if(h>.82&&zn!=='dt'){const o=e.hw+SW-.9,x=p[0]+N[0]*o*s,z=p[1]+N[1]*o*s;if(M.rdist(x,z,e)<2.5)continue;TR.push({x,z,y:e.H[i]+.1,s:.8+hash(i,s)*.5,k:zn==='vil'||e.hw>9?1:0})}}}
 for(let i=0;i<1500;i++){const x=(hash(i,71)*2-1)*1060,z=(hash(i,72)*2-1)*1060;if(M.gdist(x,z)<7||hit({x,z,w:4,d:4,a:0}))continue;if(LM.some(l=>hy(x-l[1],z-l[2])<l[3]*.8))continue;TR.push({x,z,y:M.terr(x,z)-.1,s:.8+hash(i,73)*.9,k:hash(i,74)<.7?2:0})}
 M.B=B;M.LP=LP;M.TR=TR;M.PK=PK;
 /* مصدّات للتصادم: مستطيلات ودوائر */const CG=new Map(),cs=24,ck=(x,z)=>(Math.floor(x/cs)+99)*999+Math.floor(z/cs)+99,col=o=>{const r=o.r||hy(o.w,o.d)/2;for(let i=Math.floor((o.x-r-3)/cs);i<=Math.floor((o.x+r+3)/cs);i++)for(let j=Math.floor((o.z-r-3)/cs);j<=Math.floor((o.z+r+3)/cs);j++){const q=(i+99)*999+j+99;(CG.get(q)||CG.set(q,[]).get(q)).push(o)}return o};
 for(const b of B)col({x:b.x,z:b.z,w:b.w,d:b.d,a:b.a,y0:b.y0,y1:b.y+b.h});for(const p of PK)p.col=col({x:p.x,z:p.z,w:4.3,d:1.75,a:p.a,y0:p.y-1,y1:p.y+1.5,car:1});for(const l of LP)if(!l.br)col({x:l.x,z:l.z,r:.16,y0:l.y-1,y1:l.y+8,pole:1});for(const t of TR)if(t.k<2)col({x:t.x,z:t.z,r:.2,y0:t.y-1,y1:t.y+4,pole:1});
 for(const c in CIR){const[x,z,h,r]=CIR[c];col({x,z,r:r-6.9,y0:h-2,y1:h+3})}
 const LC={qala:[[0,0,46,30]],theater:[[0,6,52,40]],mosque:[[0,0,48,48]],towers:[[-13,0,17,17],[13,0,17,17]],stadium:[[0,0,120,96]],flag:[[0,0,7,7]],husseini:[[0,4,44,30]],abdali1:[[-14,0,30,30],[22,14,20,20]],abdali2:[[0,0,28,28]],hotel:[[0,0,26,18]]};for(const[k,x,z]of LM)for(const[a,b,w,d]of LC[k])col({x:x+a,z:z+b,w,d,a:0,y0:-50,y1:300});
 M.col=col;M.cols=(x,z)=>CG.get(ck(x,z))||[];M.rem=o=>{for(const l of CG.values()){const i=l.indexOf(o);if(i>=0)l.splice(i,1)}}}
/* ---------- مسار من أسماء ---------- */
function route(M,ns,closed){let P=[];const pieces=[],used=new Set(),n=closed?ns.length:ns.length-1,ang=(c,p)=>Math.atan2(-(p[1]-CIR[c][1]),p[0]-CIR[c][0]);
 const L=[];for(let i=0;i<n;i++){const a=ns[i],b=ns[(i+1)%ns.length],q=M.ED[a+'>'+b.replace('*','')];if(!q)throw Error('ما في شارع '+a+'>'+b);const[e,d]=q;used.add(e);const v=e.P.map((p,j)=>[p[0],p[1],e.H[j],e.hw,e.br]);L.push({a,b:b.replace('*',''),p:d>0?v:v.reverse()})}
 for(let i=0;i<L.length;i++){P.push(...L[i].p);const nx=closed?L[(i+1)%L.length]:L[i+1];if(nx&&CIR[L[i].b]){const c=L[i].b,[x,z,h,r]=CIR[c];used.add(M.ED[c]);let t0=ang(c,L[i].p.at(-1)),t1=ang(c,nx.p[0]);while(t1<=t0+.05)t1+=TAU;const m=Math.max(1,Math.round((t1-t0)*r/3));for(let k=1;k<m;k++){const t=t0+(t1-t0)*k/m;P.push([x+Math.cos(t)*r,z-Math.sin(t)*r,h,6,0])}}}
 P=P.filter((p,i)=>!i||hy(p[0]-P[i-1][0],p[1]-P[i-1][1])>.4);if(closed)P.push(P[0].slice());P=resam(P,3);if(closed)P.pop();const N=P.length,at=i=>closed?(i%N+N)%N:cl(i,0,N-1);
 /* تنعيم اللفات */for(let k=0;k<14;k++)P=P.map((p,i)=>{if(!closed&&(i<2||i>N-3))return p;const a=P[at(i-1)],b=P[at(i+1)];return[(a[0]+p[0]*2+b[0])/4,(a[1]+p[1]*2+b[1])/4,(a[2]+p[2]*2+b[2])/4,(a[3]+p[3]*2+b[3])/4,p[4]]});if(closed)P.push(P[0].slice());P=resam(P,3);if(closed)P.pop();
 const n2=P.length,A=i=>closed?(i%n2+n2)%n2:cl(i,0,n2-1);let s=0;const ds=hy(P[1][0]-P[0][0],P[1][1]-P[0][1]);const R=P.map((p,i)=>{const a=P[A(i-3)],b=P[A(i+3)],u=[p[0]-a[0],p[1]-a[1]],v=[b[0]-p[0],b[1]-p[1]],l1=hy(...u)||1,l2=hy(...v)||1,cr=(u[0]*v[1]-u[1]*v[0])/(l1*l2),t=[b[0]-a[0],b[1]-a[1]],l=hy(...t)||1;return{x:p[0],z:p[1],h:p[2],hw:p[3],br:p[4],tx:t[0]/l,tz:t[1]/l,k:Math.asin(cl(cr,-1,1))/((l1+l2)/2)}});
 return{P:R,n:n2,ds,L:n2*ds,closed:!!closed,at:A,used,ns}}
return{build,route,CIR,JN,LOT,LMK:LM,STR,zone,hash,vn,ss,cl,resam}})();
if(typeof module!=='undefined')module.exports=AM;
