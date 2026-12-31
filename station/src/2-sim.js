/* ===== محطة الصحراوي | المحاكاة: سيارات، ناس، وقود، بقالة، كراج. بدون أي رسم، وكل فعل بيمر من cmd عشان الأونلاين بعدين ===== */
const SS=(()=>{
const D=typeof SD!=='undefined'?SD:require('./1-data.js'),{FUEL,ITEM,UNIT,UP,ROLE,JOB,EV,GOAL,BAY,PARK}=D;
const r2=v=>Math.round(v*100)/100,r5=v=>Math.round(v*20)/20,cl=(v,a,b)=>v<a?a:v>b?b:v,R=()=>Math.random(),pk=a=>a[Math.floor(R()*a.length)],ri=(a,b)=>a+Math.floor(R()*(b-a+1));
/* مسار ناعم من نقاط: [x,z,المسافة] */
function curve(P){const L=[];const n=P.length,g=i=>P[cl(i,0,n-1)];for(let i=0;i<n-1;i++){const[a,b,c,d]=[g(i-1),g(i),g(i+1),g(i+2)],l=Math.hypot(c[0]-b[0],c[1]-b[1]),k=Math.max(2,Math.ceil(l/.7)),la=Math.hypot(b[0]-a[0],b[1]-a[1])||l,ld=Math.hypot(d[0]-c[0],d[1]-c[1])||l,t1=[0,1].map(j=>(c[j]-a[j])/(la+l)*l),t2=[0,1].map(j=>(d[j]-b[j])/(l+ld)*l);for(let q=i?1:0;q<=k;q++){const t=q/k,t2_=t*t,t3=t2_*t,h=[2*t3-3*t2_+1,t3-2*t2_+t,-2*t3+3*t2_,t3-t2_];L.push([0,1].map(j=>h[0]*b[j]+h[1]*t1[j]+h[2]*c[j]+h[3]*t2[j]))}}let s=0;L.forEach((p,i)=>{if(i)s+=Math.hypot(p[0]-L[i-1][0],p[1]-L[i-1][1]);p[2]=s});L.len=s;return L}
const at=(L,s)=>{s=cl(s,0,L.len);let a=0,b=L.length-1;while(b-a>1){const m=(a+b)>>1;L[m][2]<=s?a=m:b=m}const p=L[a],q=L[b],k=(s-p[2])/((q[2]-p[2])||1);return[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k,Math.atan2(-(q[1]-p[1]),q[0]-p[0])]};
const near=(L,x,z)=>{let b=0,d=1e9;for(const p of L){const q=(p[0]-x)**2+(p[1]-z)**2;if(q<d){d=q;b=p[2]}}return b};
const RIN=[[100,18.5],[60,18.5],[45,18.2],[36,14.6]],ROUT=[[-36,16.4],[-47,18.5],[-100,18.5]],RT={};
RT.in=curve([...RIN,[27,9.8],[20.5,7],[13.5,5]]);const QS=[[13.5,5],[20.5,7],[27,9.8]].map(p=>near(RT.in,...p));
BAY.forEach(([x,z],i)=>{RT['b'+i]=curve([[13.5,5],[9.5,5+(z-5)*.35],[5,5+(z-5)*.93],[x,z]]);RT['o'+i]=curve([[x,z],[-6,z],[-15,z+(12-z)*.35],[-26,11.5],...ROUT]);PARK.forEach((p,j)=>RT['p'+i+j]=curve([[x,z],[-5,z],[p+3,z>5?3:Math.min(z,1)],[p,-2.6],[p,-7]]))});
PARK.forEach((p,j)=>{RT['s'+j]=curve([[100,18.5],[60,18.5],[45,18.2],[36,15.6],[26,13.4],[10,13.2],[-4,12.6],[p+3,4.5],[p,-1],[p,-7]]);RT['r'+j]=curve([[p,-7],[p,-3.2],[p+1.7,-.5],[p+5,.2]]);RT['x'+j]=curve([[p+5,.2],[p,1.2],[-26,9.5],...ROUT])});
RT.g=curve([...RIN.slice(0,3),[37,13.6],[31,5],[24,-1],[19.5,-5],[19.5,-11.5]]);RT.gr=curve([[19.5,-11.5],[19.5,-5.2],[21,-3.7],[25,-3.4]]);RT.gx=curve([[25,-3.4],[10,-3.4],[-6,-3.2],[-14,.6],[-26,9.5],...ROUT]);
RT.w=curve([[100,18.5],[60,18.5],[45,18.2],[36,15.6],[26,13.4],[10,13.2],[-4,12.9],[-15,8.6],[-24.6,3],[-27,-2],[-27,-8]]);RT.wr=curve([[-27,-8],[-27,-2.2],[-25.4,.8],[-22,1.6]]);RT.wx=curve([[-22,1.6],[-28,5.5],...ROUT]);
RT.lq=curve([[13.5,5],[9,.6],[3,-3.1],[-6,-3.2],[-14,.6],[-26,9.5],...ROUT]);
RT.v=curve([...RIN.slice(0,3),[37,13.6],[31,5],[20,-2.6],[8,-3.4],[1,-3.4]]);RT.vx=curve([[1,-3.4],[-6,-3.2],[-14,.6],[-26,9.5],...ROUT]);
RT.t=curve([[100,18.5],[60,18.5],[45,18.2],[36,15.6],[26,13.4],[10,13.2],[-3,13.2]]);RT.tx=curve([[-3,13.2],[-16,13.2],[-27,13.2],...ROUT]);
const LEN={sedan:2.3,taxi:2.3,hatch:2,suv:2.3,van:2.6,pick:2.65,truck:3.9,tanker:4.6,bus:5.4,supply:2.6};
const busyT=(G,k)=>G.del.some(d=>d.k===k)||G.cars.some(c=>c.dl===k&&c.st!=='go');
const need=l=>Math.round(70*Math.pow(l,1.45));
const NEW=()=>({v:1,nm:'محطة الصحراوي',day:1,h:D.OPEN,ph:'prep',money:180,rep:3,xp:0,lvl:1,pr:{g90:0,g95:0,ds:0},tank:{g90:900,g95:500,ds:700},up:{},stock:Object.fromEntries(Object.keys(ITEM).map(k=>[k,['fridge','snack'].includes(ITEM[k].u)?Math.ceil(ITEM[k].q*.6):0])),staff:[],trash:[],wc:18,cars:[],ppl:[],del:[],ev:null,evq:[],nid:1,st:{},d:{in:{fuel:0,shop:0,gr:0,wash:0,tip:0},out:{fuel:0,shop:0,wage:0,etc:0},cars:0,lost:0},hist:[],goal:0,pow:1,genOn:0});
function Sim(G,hook=()=>{}){
 G=G||NEW();const S={G,P:{},t:0};let acc=0,nx=4,bgT=0;
 const ev=(k,o)=>hook(k,o),id=()=>G.nid++,st=(k,n=1)=>{G.st[k]=r2((G.st[k]||0)+n);goal()},pay=(n,k)=>{n=r2(n);G.money=r2(G.money+n);G.d.in[k]=r2(G.d.in[k]+n)},cost=(n,k)=>{n=r2(n);G.money=r2(G.money-n);G.d.out[k]=r2(G.d.out[k]+n)};
 const xp=n=>{G.xp+=n;while(G.xp>=need(G.lvl)){G.xp-=need(G.lvl);G.lvl++;ev('level',{l:G.lvl})}},rate=v=>{G.rep=cl(r2(G.rep+(cl(v,0,5)-G.rep)*.05),.5,5);if(G.rep>=4.5&&!G.st.rep45)st('rep45')};
 const goal=()=>{const g=GOAL[G.goal];if(g&&(G.st[g.k]||0)>=g.n){G.goal++;G.money=r2(G.money+g.r);xp(12);ev('goal',{t:g.t,r:g.r});goal()}};
 S.need=()=>need(G.lvl);S.price=f=>r2(FUEL[f].p+G.pr[f]);S.cap=()=>G.up.tank?4000:2000;S.bays=()=>G.up.pump2?4:2;S.power=()=>G.pow||G.genOn;S.units=()=>['fridge','snack',...(G.up.auto2?['auto']:[]),...(G.up.freezer?['freezer']:[]),...(G.up.gift?['gift']:[])];S.items=()=>Object.keys(ITEM).filter(k=>S.units().includes(ITEM[k].u));S.max=k=>ITEM[k].q*2;
 S.car=i=>G.cars.find(c=>c.id===i);S.per=i=>G.ppl.find(p=>p.id===i);S.actor=p=>S.P[p]||(S.P[p]={x:0,z:-5,hold:null});
 S.pos=c=>{const L=RT[c.r];if(!L)return[0,0,0];const p=at(L,c.s);if(c.rev)p[2]+=Math.PI;return p};
 const go=(c,r,stt,o={})=>{c.r=r;c.s=0;c.v=0;c.rev=!!o.rev;c.st=stt;c.end=o.end??RT[r].len};
 /* ---------- سيارة جديدة ---------- */
 const mk=(k,o={})=>{const c={id:id(),k:k||pk(D.CARS),col:pk(D.COL),lk:ri(1,99999),sx:R()<.26?'f':'m',v:9,s:0,st:'in',pat:1,mud:R()<.5?r2(.3+R()*.7):0,pl:ri(10,99)+'-'+ri(10000,99999),...o};G.cars.push(c);return c};
 const fuelCar=(k,o)=>{const c=mk(k,o),dies=c.k==='truck'||c.k==='bus'||((c.k==='van'||c.k==='pick')&&R()<.75)||(c.k==='suv'&&R()<.2);c.f=dies?'ds':R()<.72?'g90':'g95';c.fcap=c.k==='truck'?ri(70,130):ri(22,48);c.full=R()<.28;const mx=c.fcap*S.price(c.f);c.amt=c.full?r5(mx):Math.min(pk(c.k==='truck'?[30,40,50]:G.lvl<3?[5,5,10,10,15]:[5,10,10,15,20,20]),Math.floor(mx));if(c.amt<3)c.amt=5;c.out=0;c.card=R()<.4;c.shop=R()<(G.ev?.k==='storm'?.7:.36);c.r='in';c.s=0;c.tq=1;return c};
 const qn=()=>G.cars.filter(c=>c.st==='in'&&c.tq).length+G.cars.filter(c=>c.st==='q').length;
 const freeBay=c=>{const n=S.bays();const L=[];for(let i=0;i<n;i++)if(!G.cars.some(q=>q.bay===i))L.push(i);if(!L.length)return-1;if(c.k==='truck')return L.includes(n-1)?n-1:-1;return L[0]},freePark=()=>PARK.findIndex((_,i)=>!G.cars.some(q=>q.park===i));
 const traffic=()=>{const h=G.h,b=h<7?.6:h<10?1.15:h<13?.95:h<16?.8:h<20?1.25:h<22?.85*(G.up.light?1.25:.8):.55*(G.up.light?1.4:.7);let p=0;for(const f in G.pr)p+=G.pr[f]/FUEL[f].p/3;return b*(.55+G.rep*.15)*(G.up.totem?1.22:1)*(G.up.paint?1.15:1)*cl(1-p*4,.4,1.35)*(1+Math.min(.5,G.lvl*.05))*(G.ev?.k==='storm'?1.3:1)*(G.day===1?.8:1)};S.traffic=traffic;
 function arrive(){if(G.ev?.k==='camel'){G.d.lost++;return}const x=R(),gw=G.up.garage&&!G.cars.some(c=>c.job),ws=G.up.wash&&!G.cars.some(c=>c.ws);
  if(gw&&x<.16){const c=mk(pk(['sedan','hatch','suv','taxi','pick']));c.job=pk(Object.keys(JOB));c.say=pk(JOB[c.job].say);c.ji=-1;c.r='g';c.card=R()<.5;return}
  if(ws&&x>.86){const c=mk(pk(['sedan','hatch','suv','taxi','pick']));c.ws=1;c.mud=1;c.sp=[1,1,1,1,1,1];c.r='w';c.card=R()<.5;return}
  if(x>.6&&x<.78){const p=freePark();if(p>=0){const c=mk(pk(['sedan','hatch','suv','taxi']));c.park=p;c.r='s'+p;c.shop=1;return}}
  if(qn()>=3){G.d.lost++;return}fuelCar()}
 /* ---------- الناس ---------- */
 const person=(c,x,z,o={})=>{const p={id:id(),lk:ri(1,99999),sx:R()<.4?'f':'m',x,z,f:0,v:0,st:'w',w:[],car:c?.id,bk:[],pat:1,...o};G.ppl.push(p);return p};
 const DOOR=[[0,-6.6],[0,-9]],shopList=p=>{const L=S.items(),n=ri(1,p.big?4:3),hot=G.h>10&&G.h<18;p.want=[];for(let i=0;i<n;i++){let k=pk(L);if(hot&&R()<.3)k=pk(['water','cola',...(G.up.freezer?['ice','ice']:[])]);if(p.big&&G.up.gift&&R()<.6)k=pk(['hat','masb','sand','magnet']);p.want.push(k)}if(G.up.cafe&&R()<.4)p.tea=1};
 const toShop=(c,n=1,big)=>{for(let i=0;i<n;i++){const[x,z]=S.pos(c),p=person(c,x+(big?-5+i*1.1:1.35),z+(big?-1.7:0),{big});if(R()<.25){p.st='wcgo';p.w=[[x+1.4,-5.4],[10.4,-5.6],[10.4,-8.4]]}else{shopList(p);p.w=[...(big?[[-5.2,9],[-5.2,-5.2]]:[[x+1.4,-5.2]]),...DOOR];p.st='shin'}p.dl=i*.5}};
 const queue=()=>G.ppl.filter(p=>p.st==='cq'||p.st==='cw').sort((a,b)=>a.qi-b.qi),qpos=i=>[4.4-i*.95,-9.75+(i>4?.6:0)];
 const nextWant=p=>{const k=p.want.shift();if(!k){if(p.bk.length||p.tea){p.qi=id();p.st='cq';p.w=[]}else{p.st='leave';ev('empty',{p:p.id});rate(1.6);p.w=[[0,-9],[0,-6.6]];home(p)}return}const u=UNIT[ITEM[k].u];p.k=k;p.st='pick';p.w=[u.r?[u.x+1.35,u.z+(R()-.5)]:[u.x+(R()-.5)*1.4,u.z+1.15]];p.tw=.9};
 const home=p=>{const c=S.car(p.car);if(c){const[x,z]=S.pos(c);p.w.push(...(c.k==='bus'?[[-5.2,-5.2],[-5.2,9],[x,z-1.7]]:[[x+1.4,-5.2],[x+1.35,z]]))}else p.w.push([-5,-5.2],[-40,-4]);p.st='home'};
 const walk=(p,dt)=>{if(p.dl>0){p.dl-=dt;p.v=0;return false}const w=p.w[0];if(!w){p.v=0;return true}const dx=w[0]-p.x,dz=w[1]-p.z,d=Math.hypot(dx,dz),v=p.sp||1.45,s=v*dt;p.f=Math.atan2(dx,dz);if(d<=s){p.x=w[0];p.z=w[1];p.w.shift();return!p.w.length}p.x+=dx/d*s;p.z+=dz/d*s;p.v=v;return false};
 const tot=p=>r2(p.bk.reduce((a,k)=>a+ITEM[k].p,0)+(p.tea?.35:0));S.tot=tot;
 function people(dt){for(const p of[...G.ppl]){const a=walk(p,dt);switch(p.st){
  case'shin':if(a)nextWant(p);break;
  case'pick':if(a){p.f=ITEM[p.k].u==='freezer'?-Math.PI/2:Math.PI;if((p.tw-=dt)<=0){if(G.stock[p.k]>0){G.stock[p.k]--;p.bk.push(p.k)}else{p.miss=(p.miss||0)+1;if(!G.told?.[p.k]){(G.told=G.told||{})[p.k]=1;ev('out',{i:p.k})}}nextWant(p)}}break;
  case'cq':{const i=queue().indexOf(p),q=qpos(i);if(!p.w.length&&Math.hypot(p.x-q[0],p.z-q[1])>.1)p.w=[q];if(a||!p.w.length){p.f=i?Math.PI/2:Math.PI;if(!i)p.st='cw'}p.pat-=dt/(G.day<3?140:115);if(p.pat<=0)bail(p);break}
  case'cw':p.f=Math.PI;if(!p.by)p.pat-=dt/80;if(p.pat<=0&&!p.by)bail(p);break;
  case'wcgo':if(a){p.st='wc';p.tw=5;p.hid=1}break;
  case'wc':if((p.tw-=dt)<=0){p.hid=0;if(G.wc>70){rate(1);ev('wcbad',{p:p.id})}else rate(G.wc<30?4.6:3.4);G.wc=cl(G.wc+(G.up.wc?5:10),0,100);p.w=[];if(R()<.5&&!p.big){shopList(p);p.want.length=1;p.w=[[10.4,-5.6],...DOOR];p.st='shin'}else{p.w=[[10.4,-5.6]];home(p)}}break;
  case'home':if(a){G.ppl.splice(G.ppl.indexOf(p),1);const c=S.car(p.car);if(c&&!G.ppl.some(q=>q.car===c.id))c.rdy=1}break}}}
 const bail=p=>{for(const k of p.bk)G.stock[k]=Math.min(S.max(k),G.stock[k]+1);p.bk=[];p.tea=0;rate(.6);ev('bail',{p:p.id});p.w=[[0,-9],[0,-6.6]];home(p)};
 const sold=(p,ok=1)=>{const t=tot(p);pay(t,'shop');for(const k of p.bk)G.d.cogs=r2((G.d.cogs||0)+ITEM[k].k);rate(3.1+p.pat*1.6+(ok?.3:-1.4)-(p.miss||0)*.5);xp(5);st('shop');p.w=[[2.6,-9.1],[0,-8.9],[0,-6.6]];home(p);ev('sold',{p:p.id,t})};
 /* ---------- حركة السيارات ---------- */
 const blocked=(c,p)=>{const L=LEN[c.k]||2.3,fx=Math.cos(p[2])*(c.rev?-1:1),fz=-Math.sin(p[2])*(c.rev?-1:1);let m=99;for(const o of G.cars){if(o===c||c.gh>0)continue;const q=o._p;if(!q)continue;const dx=q[0]-p[0],dz=q[1]-p[1],a=dx*fx+dz*fz;if(a<=0||a>14)continue;const b=Math.abs(dx*fz-dz*fx),al=Math.abs(Math.cos(q[2]-p[2])),Lo=(LEN[o.k]||2.3)*al+1*(1-al),Wo=1.05*al+(LEN[o.k]||2.3)*(1-al);if(b<1.0+Wo)m=Math.min(m,a-L-Lo-.7)}
  let ped=0;for(const q of Object.values(S.P)){const dx=q.x-p[0],dz=q.z-p[1],a=dx*fx+dz*fz;if(a>0&&a<L+4&&Math.abs(dx*fz-dz*fx)<1.35){m=Math.min(m,a-L-.9);ped=1}}for(const q of G.ppl){if(q.hid)continue;const dx=q.x-p[0],dz=q.z-p[1],a=dx*fx+dz*fz;if(a>0&&a<L+2.5&&Math.abs(dx*fz-dz*fx)<1.15&&q.car!==c.id)m=Math.min(m,a-L-.6)}if(G.ev?.k==='camel'&&p[0]>38){const a=Math.hypot(37-p[0],14.4-p[1]);if(c.st==='in'&&c.r!==undefined&&a<12)m=Math.min(m,a-L-2)}return[m,ped]};
 function cars(dt){for(const c of G.cars){c.end??=RT[c.r].len;c._p=S.pos(c)}const Q=G.cars.filter(c=>c.tq&&(c.st==='in'||c.st==='q')).sort((a,b)=>b.s-a.s||a.id-b.id);Q.forEach((c,i)=>{c.end=QS[Math.min(i,2)]-(i>2?(i-2)*7:0)});
  for(const c of[...G.cars]){const p=c._p;c.gh=Math.max(0,(c.gh||0)-dt);const mv=['in','to','go','rv','pk'].includes(c.st)||c.st==='q'&&c.s<c.end-.02;if(mv){const rd=Math.abs(p[1]-18.5)<.6,mx=c.st==='rv'?2.2:rd?13:c.k==='truck'||c.k==='tanker'||c.k==='bus'?4.6:5.6,L=c.end-c.s,[b,ped]=blocked(c,p),vt=Math.min(mx,Math.sqrt(Math.max(0,2*3.2*Math.min(L,Math.max(0,b)))));c.v+=cl(vt-c.v,-9*dt,3.4*dt);if(c.v<.05&&vt<.05)c.v=0;if(c.v<.12&&L>.2){c.bl=(c.bl||0)+dt;if(ped&&c.bl>1.5&&!c.hk){c.hk=1;ev('honk',{c:c.id})}if(!ped&&c.bl>5){c.gh=2.5;c.bl=0}}else{c.bl=0;c.hk=0}c.s=Math.min(c.end,c.s+Math.max(c.v,L>.02&&b>.3?.25:0)*dt)}else c.v=0;
   const done=c.s>=c.end-.12;
   if(c.tq&&(c.st==='in'||c.st==='q')){if(done&&c.st==='in'){c.st='q'}if(c.st==='q'){c.pat-=dt/130;if(Q[0]===c&&done&&c.end===QS[0]){const b=freeBay(c);if(b>=0&&S.power()){c.tq=0;c.bay=b;go(c,'b'+b,'to')}}if(c.pat<=0&&Q[0]===c){c.tq=0;lost(c);go(c,'lq','go')}}continue}
   switch(c.st){
   case'to':if(done){c.st='ask';ev('arrive',{c:c.id})}break;
   case'in':if(done){if(c.job){c.st='job';ev('garage',{c:c.id})}else if(c.ws){c.st='wash';ev('washin',{c:c.id})}else if(c.dl){c.st='unl';c.tw=c.k==='bus'?0:c.dl==='fuel'?9:6;if(c.k==='bus'){toShop(c,c.n,1);ev('busin',{})}}else if(c.park>=0){c.st='pk0';toShop(c,R()<.3?2:1);c.rdy=0}}break;
   case'ask':case'ord':if(!c.by)c.pat-=dt/(c.st==='ask'?85:110);if(c.pat<=0&&!c.by){lost(c);leave(c)}break;
   case'pay':if(!c.by)c.pat-=dt/90;if(c.pat<=0&&!c.by){/* زهق وراح بدون ما يدفع */c.run=1;ev('runaway',{c:c.id});G.d.lost++;rate(1);leave(c)}break;
   case'pk':if(done){c.st='pk0';toShop(c,R()<.25?2:1);c.rdy=0}break;
   case'pk0':if(c.rdy&&clear(c.r='r'+c.park,c)){c.v=0;go(c,'r'+c.park,'rv',{rev:1})}break;
   case'rv':if(done){if(c.job){go(c,'gx','go')}else if(c.ws)go(c,'wx','go');else{const q=c.park;c.park=undefined;go(c,'x'+q,'go')}}break;
   case'job':case'jpay':if(!c.by)c.pat-=dt/200;if(c.pat<=0&&!c.by&&c.ji<0){lost(c);go(c,'gr','rv',{rev:1})}break;
   case'wash':case'wpay':if(!c.by)c.pat-=dt/190;if(c.pat<=0&&!c.by&&c.st==='wash'){lost(c);go(c,'wr','rv',{rev:1})}break;
   case'unl':if(c.k==='bus'){if(c.rdy)go(c,'tx','go')}else if((c.tw-=dt)<=0){land(c);go(c,c.dl==='fuel'?'tx':'vx','go')}break;
   case'go':if(done)G.cars.splice(G.cars.indexOf(c),1)}
   if(c.pmp)fill(c,dt)}}
 const clear=(r,c)=>{const e=RT[r][RT[r].length-1];return!G.cars.some(o=>o!==c&&o._p&&(o.v>.1||o.st==='rv')&&Math.hypot(o._p[0]-e[0]-(o.st==='rv'?0:2),o._p[1]-e[1])<7&&!o.dl)||(c.wr=(c.wr||0)+.05)>12};
 const lost=c=>{G.d.lost++;rate(.8);ev('left',{c:c.id})};
 const leave=c=>{c.pmp=0;c.noz=null;for(const p of Object.values(S.P))if(p.car===c.id){p.car=null}const b=c.bay;c.bay=undefined;if(c.shop&&!c.run&&c.paid){const k=freePark();if(k>=0){c.park=k;go(c,'p'+b+k,'pk');return}}go(c,'o'+b,'go')};
 const land=c=>{if(c.dl==='fuel'){for(const f in c.ld)G.tank[f]=Math.min(S.cap(),r2(G.tank[f]+c.ld[f]))}else for(const k in c.ld){G.stock[k]=Math.min(S.max(k),G.stock[k]+c.ld[k]);if(G.told)delete G.told[k]}ev('landed',{k:c.dl})};
 /* ---------- التعباية: الضغط بيبلش هادي وبيقوى ---------- */
 const fill=(c,dt)=>{if(!c.noz||!S.power()){c.pmp=0;return}c.pv=Math.min(2.9,(c.pv||.25)+dt*1.9);const pr=S.price(c.f);let m=c.pv*dt*(c.k==='truck'?1.8:1);const cap=c.full?c.amt:c.amt*1.35;if((c.full||G.up.auto||c.by)&&c.out+m>=c.amt){m=c.amt-c.out;c.pmp=0;ev('stop',{c:c.id})}if(c.out+m>cap){m=Math.max(0,cap-c.out);c.pmp=0}const l=m/pr;if(G.tank[c.noz]<l){c.pmp=0;ev('dry',{f:c.noz});return}G.tank[c.noz]=G.tank[c.noz]-l;G.d.cogs=(G.d.cogs||0)+l*FUEL[c.noz].k;c.out+=m;if(!c.pmp)c.out=r2(c.out)};
 const note=t=>{const L=[1,5,10,20,50];if(R()<.45)for(const n of L)if(n>=t)return n;for(const n of[5,10,15,20,25,30,40,50,60,100,150])if(n>=t)return n;return Math.ceil(t/10)*10};S.due=c=>r5(Math.min(c.out,c.amt));
 const finFuel=(c,change)=>{const due=S.due(c),ex=Math.abs(c.out-c.amt)<=.051,given=c.card?due:c.giv,give=c.card?0:r2(change??r2(given-due)),df=r2(given-due-give);/* + يعني نقصنا الزبون */let sc=2.7+c.pat*1.9+(ex?.45:c.out<c.amt*.97?-.7:0)+(c.wiped?.45:0)-(G.trash.length>6?.5:0);if(df>.04){sc-=1.6;ev('short',{c:c.id})}if(c.bad)sc=0;pay(r2(given-give),'fuel');let tip=0;if(sc>4.1&&R()<.6&&!c.by){tip=pk([.25,.5,.5,1]);if(ex&&c.wiped)tip+=.5;pay(tip,'tip')}rate(sc);xp(8+(ex?3:0));if(ex&&!c.full&&!c.by)st('exact');st('cars');G.d.cars++;c.paid=1;ev('paid',{c:c.id,t:due,tip,ex,by:c.by});c.by=null;leave(c)};
 const finJob=c=>{const j=JOB[c.job];pay(j.p,'gr');xp(26);st('jobs');rate(3.2+c.pat*1.7);ev('jobok',{c:c.id,t:j.p});c.by=null;go(c,'gr','rv',{rev:1})},finWash=c=>{pay(4,'wash');xp(14);st('washed');c.mud=0;rate(3.4+c.pat*1.6);ev('washok',{c:c.id});c.by=null;go(c,'wr','rv',{rev:1})};
 /* ---------- الموظفين ---------- */
 function staff(dt){for(const w of G.staff){const sp=1+w.sk*.25;w.sp=1.7;if(w.w?.length){walk(w,dt);continue}w.v=0;if(w.t>0){w.t-=dt;if(w.t<=0){const j=w.j;w.j=null;w.act='';work(w,j)}continue}
  if(w.role==='fuel'){const no=G.cars.find(c=>c.bay>=0&&!c.by&&!c.noz&&['ask','ord'].includes(c.st)&&G.tank[c.f]<c.amt/S.price(c.f)&&c.pat<.6);if(no){rate(2.2);G.d.lost++;leave(no);continue}const c=G.cars.filter(c=>c.bay>=0&&!c.by&&!c.noz&&['ask','ord'].includes(c.st)&&(!c.own||c.pat<.45)).sort((a,b)=>a.pat-b.pat)[0];if(c&&G.tank[c.f]>c.amt/S.price(c.f)&&S.power()){c.by=w.id;const b=BAY[c.bay],s=b[1]<b[2]?-1:1;w.w=[[-3.2,w.z],[-3.2,b[2]+s*.72],[-.9,b[2]+s*.72]];if(Math.abs(w.x+.9)<.3&&Math.abs(w.z-(b[2]+s*.72))<.3)w.w=[];w.j={k:'fill',c:c.id};w.t=9/sp;w.act='work:tap'}}
  else if(w.role==='cash'){const p=queue()[0];if(p&&p.st==='cw'&&!p.by){p.by=w.id;w.j={k:'cash',p:p.id};w.t=(4.6+(p.tea?2:0))/sp;w.act='work:tap'}w.x=4.7;w.z=-12.1;w.f=0}
  else if(w.role==='clean'){const t=G.trash[0];if(t){w.w=[[w.x,-5],[t.x,-5],[t.x+.5,t.z]];w.j={k:'trash',i:t.id};w.t=1.4;w.act='work:mop'}else if(G.wc>38){w.w=[[w.x,-5.4],[10.4,-5.6],[10.4,-8.3]];w.j={k:'wc'};w.t=5/sp;w.act='work:mop'}}
  else if(w.role==='mech'){const c=G.cars.find(c=>c.st==='job'&&!c.by&&c.ji<=0||c.st==='wash'&&!c.by&&c.sp.every(v=>v===1));if(c){c.by=w.id;const g=c.st==='job';w.w=[[w.x,-5],[g?17.6:-24.9,-5],[g?17.6:-24.9,g?-10:-7]];w.j={k:g?'job':'wash',c:c.id};w.t=(g?20:13)/sp;w.act=g?'work':'work:wash'}}}}
 function work(w,j){if(j.k==='fill'){const c=S.car(j.c);if(!c||!c.bay&&c.bay!==0)return;const l=c.amt/S.price(c.f);if(G.tank[c.f]<l){c.by=null;return}G.tank[c.f]-=l;G.d.cogs=(G.d.cogs||0)+l*FUEL[c.f].k;c.out=c.amt;c.giv=c.amt;c.st='pay';finFuel(c);w.n2=(w.n2||0)+1}else if(j.k==='cash'){const p=S.per(j.p);if(p)sold(p)}else if(j.k==='trash'){G.trash=G.trash.filter(t=>t.id!==j.i)}else if(j.k==='wc')G.wc=0;else{const c=S.car(j.c);if(!c)return;if(j.k==='job'){cost(JOB[c.job].k,'etc');finJob(c)}else finWash(c)}w.x2=(w.x2||0)+1;if(w.x2>=25*(w.sk+1)&&w.sk<4){w.sk++;ev('skill',{n:w.n,s:w.sk})}}
 /* ---------- أحداث ---------- */
 const plan=()=>{G.evq=[];if(G.day<2)return;const L=['camel','storm','bus','wed','insp',...(G.up.gen?['cut']:[])].filter(k=>k!==G.lev),n=G.day<5?1:2;let h=9;for(let i=0;i<n;i++){const k=G.day===2?'camel':G.day===3?'bus':G.day===4?'storm':L.splice(ri(0,L.length-1),1)[0];h+=1+R()*5;G.evq.push([r2(h),k]);G.lev=k}};
 function start(k){G.ev={k,t:{storm:75,cut:200,camel:999,bus:90,wed:40,insp:45}[k]};ev('event',{k});if(k==='bus'){const c=mk('bus',{dl:'bus',n:ri(6,9),r:'t',col:'#f2f2ef'});c.mud=0}if(k==='cut')G.pow=0;if(k==='wed')G.ev.n=4}
 function events(dt){if(G.evq[0]&&G.h>=G.evq[0][0]&&!G.ev)start(G.evq.shift()[1]);const e=G.ev;if(!e)return;e.t-=dt;if(e.k==='wed'&&e.n>0&&(e.n2=(e.n2||0)-dt)<=0){e.n2=3;e.n--;if(qn()<3){const c=fuelCar(pk(['sedan','suv','hatch']));c.wed=1;c.shop=0;ev('honk',{c:c.id,z:1})}}if(e.t<=0){if(e.k==='cut'){G.pow=1;G.genOn=0}if(e.k==='insp'){const v=5-(G.trash.length*.35)-(G.wc/28)-(Object.values(G.pr).some(p=>p>.06)?1.5:0);if(v>=3){pay(25,'tip');rate(5);ev('insp',{ok:1})}else{cost(30,'etc');rate(1);ev('insp',{ok:0})}}G.ev=null;ev('evend',{k:e.k})}}
 /* ---------- الوقت ---------- */
 function newDay(){G.day++;G.h=D.OPEN;G.ph='prep';G.d={in:{fuel:0,shop:0,gr:0,wash:0,tip:0},out:{fuel:0,shop:0,wage:0,etc:0},cars:0,lost:0};G.cars=G.cars.filter(c=>c.dl&&c.dl!=='bus');G.ppl=[];G.ev=null;G.pow=1;G.genOn=0;plan();for(const w of G.staff){w.w=[];w.t=0;w.j=null;w.act=''}}
 function endDay(){let w=0;for(const s of G.staff)w+=ROLE[s.role].w+s.sk*3;if(w)cost(w,'wage');const rent=6+G.day*.5;cost(Math.min(rent,24),'etc');const i=Object.values(G.d.in).reduce((a,b)=>a+b,0),o=G.d.out.wage+G.d.out.etc,pf=r2(i-(G.d.cogs||0)-o);G.d.pf=pf;G.d.day=G.day;G.d.rep=G.rep;G.hist.push({day:G.day,pf,cars:G.d.cars});if(G.hist.length>14)G.hist.shift();G.st.best=Math.max(G.st.best||0,pf);goal();G.ph='end';for(const p of Object.values(S.P)){p.hold=null;p.car=null}ev('dayend',G.d)}
 S.tick=dt=>{acc+=Math.min(dt,.25);while(acc>=.05){acc-=.05;step(.05)}};
 function step(dt){S.t+=dt;if(G.ph==='end')return;for(const q of[...G.del])if((q.t-=dt)<=0){G.del.splice(G.del.indexOf(q),1);const c=mk(q.k==='fuel'?'tanker':'supply',{dl:q.k,ld:q.ld,r:q.k==='fuel'?'t':'v',col:'#e9e9e6'});c.mud=0}
  cars(dt);people(dt);staff(dt);if(G.ph!=='open')return;G.h+=dt/D.HR;events(dt);if(G.h<D.CLOSE){if((nx-=dt)<=0){nx=(13.5/traffic())*(G.day<2?1.25:G.day<3?1.1:1)*(.65+R()*.7);arrive()}if((bgT-=dt)<=0){bgT=26+R()*22;if(G.trash.length<12){const z=R()<.5?-5.4+R()*1:11.4+R()*2;G.trash.push({id:id(),x:r2(-11+R()*20),z:r2(z),k:ri(0,2)})}}}
  else if(!G.cars.some(c=>!c.dl&&c.st!=='go')&&!G.ppl.length||G.h>D.CLOSE+1.2)endDay()}
 /* ---------- أوامر اللاعبين ---------- */
 const er=t=>({err:t}),nearC=(p,c,d=4.6)=>{const q=S.pos(c);return Math.hypot(p.x-q[0],p.z-q[1])<d+(LEN[c.k]||2.3)-2.3};
 const C={
 open(){if(G.ph!=='prep')return er('المحطة فاتحة');G.ph='open';nx=1.5;st('opened');return{}},
 next(){if(G.ph==='end')newDay();return{}},closeUp(){if(G.ph!=='open'||G.h<18)return er('بكير، سكّر بعد الستة المسا');G.h=Math.max(G.h,D.CLOSE);return{}},
 ask(p,i){const c=S.car(i);if(!c||c.st!=='ask'||c.by)return er('ما في طلب');if(!nearC(p,c))return er('قرّب عالسيارة');c.st='ord';c.own=1;c.pat=Math.min(1,c.pat+.25);st('asked');return{say:c.full?`فلّ ${FUEL[c.f].s} لو سمحت`:`${FUEL[c.f].s==='ديزل'?'ديزل':'بنزين '+FUEL[c.f].s} بـ ${c.amt} دنانير`}},
 sorry(p,i){const c=S.car(i);if(!c||c.by||!['ask','ord'].includes(c.st)||c.out>.05)return er('ما بزبط هسّا');rate(2.2);G.d.lost++;leave(c);return{}},
 noz(p,f,b){if(b*2>=S.bays())return er('هاي المضخة لسا مش شغالة');if(!S.power())return er('ما في كهربا');p.hold=p.hold===f&&p.isl===b?null:f;p.isl=b;p.car=null;return{}},
 drop(p){p.hold=null;return{}},
 ins(p,i){const c=S.car(i);if(!c||!FUEL[p.hold])return er('خذ مسدس الوقود أول');if(c.st==='ask')return er('خذ الطلب أول');if(c.st!=='ord'||c.noz)return er('مش هاي السيارة');if((c.bay>>1)!==p.isl)return er('الخرطوم ما بيوصل لهون');c.noz=p.hold;p.hold=null;c.pv=0;c.pat=Math.min(1,c.pat+.2);if(c.noz!==c.f)ev('wrongf',{c:i});return{}},
 pump(p,i,on){const c=S.car(i);if(!c||!c.noz)return er('حط المسدس بالسيارة أول');if(on&&!S.power())return er('ما في كهربا');if(on&&G.tank[c.noz]<1)return er('الخزان فاضي، اطلب وقود');if(on&&!c.pmp)c.pv=.25;c.pmp=on?1:0;if(!on)c.out=r2(c.out);return{}},
 out(p,i){const c=S.car(i);if(!c||!c.noz)return er('ما في مسدس');if(c.out<.05){c.noz=null;return{}}c.pmp=0;c.out=r2(c.out);const w=c.noz!==c.f;const dz=(c.noz==='ds')!==(c.f==='ds');c.noz=null;if(w&&dz){/* ديزل ببنزين أو العكس: الماتور راح */c.bad=1;cost(35,'etc');rate(0);ev('broke',{c:i});G.d.lost++;c.paid=0;c.shop=0;leave(c);return{}}c.st='pay';c.giv=note(S.due(c));if(c.giv<S.due(c))c.giv=S.due(c);return{}},
 wipe(p,i){const c=S.car(i);if(!c||c.wiped||!c.mud)return er('القزاز نظيف');c.wiped=1;c.pat=Math.min(1,c.pat+.18);st('wipe');xp(2);return{}},
 pay(p,i,ch){const c=S.car(i);if(!c||c.by)return er('ما في حساب');if(c.st==='pay'){finFuel(c,ch);return{}}if(c.st==='jpay'){finJob(c);return{}}if(c.st==='wpay'){finWash(c);return{}}return er('لسا ما خلصت')},
 sell(p,i,ch){const q=S.per(i);if(!q||q.st!=='cw'||q.by)return er('ما في زبون');if(q.tea===1)return er('بده كرك، اعمله من المكنة');const t=tot(q),g=q.giv||t,give=ch??r2(g-t),d=r2(g-t-give);if(d<-.04)cost(-d,'etc');if(d>.04)G.money=r2(G.money+d);sold(q,Math.abs(d)<.05);return{}},
 cust(p,i){const q=S.per(i);if(!q||q.st!=='cw')return er('ما في زبون');if(q.card===undefined){q.card=R()<.4;q.giv=q.card?tot(q):note(tot(q))}return{}},
 tea(p){if(!G.up.cafe)return er('زاوية الكرك مش موجودة');if(p.hold)return er('إيدك مليانة');p.hold='tea';return{}},
 gtea(p,i){const q=S.per(i);if(!q||q.tea!==1||p.hold!=='tea')return er('ما طلب كرك');p.hold=null;q.tea=2;q.pat=Math.min(1,q.pat+.2);return{}},
 trash(p,i){const t=G.trash.find(t=>t.id===i);if(!t)return er('راحت');G.trash=G.trash.filter(x=>x!==t);st('trash');xp(2);return{}},
 wc(){if(G.wc<8)return er('الحمّام نظيف');G.wc=0;st('wc');xp(4);return{}},
 gen(){if(!G.up.gen)return er('ما عندك مولّد');if(G.pow)return er('الكهربا شغالة');G.genOn=1;xp(6);ev('genon',{});return{}},
 camel(){if(G.ev?.k!=='camel')return er('وين الجمل؟');G.ev.t=0;xp(10);st('camel');return{}},
 plate(p,i){const c=S.car(i);if(!c?.run||c.pl2)return er('ما لحقت');c.pl2=1;pay(S.due(c),'fuel');pay(5,'tip');xp(12);st('caught');return{}},
 diag(p,i,k){const c=S.car(i);if(!c||c.st!=='job'||c.ji>=0||c.by)return er('مش وقتها');if(!c.seen)return er('افحص السيارة أول');if(G.money<JOB[k].k)return er('ما معك ثمن القطعة');if(k!==c.job){cost(JOB[k].k*.5,'etc');c.pat-=.25;rate(2);return er('غلط بالتشخيص. خسرت نص ثمن القطعة')}cost(JOB[k].k,'etc');c.ji=0;c.up=0;return{}},
 seen(p,i){const c=S.car(i);if(!c||c.st!=='job')return er('ما في سيارة');c.seen=1;return{}},
 step(p,i){const c=S.car(i);if(!c||c.st!=='job'||c.ji<0||c.by)return er('مش وقتها');const s=JOB[c.job].st[c.ji];if(s[2]==='lift')c.up=c.up?0:1;c.ji++;const n=JOB[c.job].st[c.ji];if(!n)c.st='jpay';else if(n[0]==='w')c.wt=S.t+n[3];return{}},
 spray(p,i,k){const c=S.car(i);if(!c||c.st!=='wash'||c.by||!c.sp[k])return er('نظيف');c.sp[k]=0;c.mud=c.sp.reduce((a,b)=>a+b)/6;if(!c.mud)c.st='wpay';return{}},
 fuel(p,o){if(busyT(G,'fuel'))return er('في تنكر بالطريق، استنى يوصل');let L=0,m=0;const ld={};for(const f in o){const q=Math.min(o[f]|0,Math.floor(S.cap()-G.tank[f]-G.del.concat(G.cars.filter(c=>c.dl==='fuel'&&c.st!=='go')).reduce((a,d)=>a+(d.ld?.[f]||0),0)));if(q>0){ld[f]=q;L+=q;m+=q*FUEL[f].k}}if(!L)return er('الخزانات مليانة أو في تنكر بالطريق');if(m>G.money+150)return er('المصاري ما بتكفي، والمورد بيدينك لحد 150 دينار بس');cost(m,'fuel');G.del.push({k:'fuel',ld,t:14});st('fueled');return{m:r2(m)}},
 stock(p,o){if(busyT(G,'shop'))return er('في طلبية بالطريق، استنى توصل');let m=0;const ld={};for(const k in o){const q=Math.min(o[k]|0,S.max(k)-G.stock[k]-G.del.concat(G.cars.filter(c=>c.dl==='shop'&&c.st!=='go')).reduce((a,d)=>a+(d.ld?.[k]||0),0));if(q>0){ld[k]=q;m+=q*ITEM[k].k}}if(!m)return er('الرفوف مليانة أو البضاعة بالطريق');m=r2(m);if(m>G.money)return er('المصاري ما بتكفي');cost(m,'shop');G.del.push({k:'shop',ld,t:9});return{m}},
 buy(p,k){const u=UP[k];if(!u||G.up[k])return er('عندك إياها');if(G.lvl<u.l)return er('بدها لفل '+u.l);if(G.money<u.c)return er('المصاري ما بتكفي');G.money=r2(G.money-u.c);G.d.cap=(G.d.cap||0)+u.c;G.up[k]=1;st('ups');if(k==='garage')st('garage');for(const i in ITEM)if(ITEM[i].u===({auto2:'auto',freezer:'freezer',gift:'gift'})[k])G.stock[i]=Math.ceil(ITEM[i].q*.5);ev('built',{k});return{}},
 hire(p,r){const o=ROLE[r];if(G.lvl<o.l)return er('بدها لفل '+o.l);if(G.staff.some(s=>s.role===r)&&(r!=='fuel'||G.staff.filter(s=>s.role===r).length>1))return er('عندك واحد');if(r==='mech'&&!G.up.garage&&!G.up.wash)return er('بده كراج أو مغسلة');const h={fuel:[-3.2,-4.8],clean:[9,-5.4],cash:[4.7,-12.1],mech:[15.6,-5.6]}[r];G.staff.push({id:id(),role:r,n:pk(D.NAMES.filter(n=>!G.staff.some(s=>s.n===n))),lk:ri(1,99999),sx:'m',sk:0,x:h[0],z:h[1],f:0,v:0,w:[],t:0,act:''});st('hired');return{}},
 fire(p,i){for(const c of G.cars)if(c.by===i)c.by=null;for(const q of G.ppl)if(q.by===i)q.by=null;G.staff=G.staff.filter(s=>s.id!==i);return{}},
 price(p,f,d){G.pr[f]=cl(r2(G.pr[f]+d),-.1,.12);return{}},name(p,n){n=String(n||'').trim().slice(0,22);if(!n)return er('اكتب اسم');G.nm=n;return{}}};
 S.cmd=(pid,n,...a)=>C[n]?C[n](S.actor(pid),...a):er('؟');S.queue=queue;S.freeBay=freeBay;S.start=start;S.fuelCar=fuelCar;S.mk=mk;S.arrive=arrive;S.save=()=>{const g=JSON.parse(JSON.stringify(G,(k,v)=>k==='_p'?undefined:v));/* بالحفظ: السيارات والزباين بيبلشوا من جديد، والبضاعة اللي بالطريق ما بتضيع */for(const c of g.cars)if(c.dl&&c.dl!=='bus'&&c.st!=='go')g.del.push({k:c.dl,ld:c.ld,t:3});for(const p of g.ppl)for(const k of p.bk)g.stock[k]++;g.cars=[];g.ppl=[];for(const w of g.staff){w.w=[];w.t=0;w.j=null;w.act=''}return g};
 if(!G.evq.length&&G.day>1&&G.ph==='prep')plan();return S}
return{Sim,NEW,RT,LEN,at,r2,r5}})();
if(typeof module!=='undefined')module.exports=SS;
