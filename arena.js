// Canvas renderer uses the same collisions, timers, input and network packets as WebGL.
window.OxaArena=(parent,ctx,F,picture)=>{
 const canvas=document.createElement('canvas'),g=canvas.getContext('2d',{alpha:false});
 parent.replaceChildren(canvas);
 const sprites=ctx.L.map(o=>{const i=new Image();i.src=OxaLook.suit(o.outfit).img;return i});
 const dust=[],particles={
  put(x,y,z,o){if(dust.length<55)dust.push({x,y,z,c:o.c||'#fff',life:.35,vx:o.vx||0,vz:o.vz||0})},
  burst(x,y,z,c,n,v){for(let j=0;j<Math.min(n,16);j++)this.put(x,y,z,{vx:(Math.random()-.5)*v,vz:(Math.random()-.5)*v,c:c[j%c.length]})}
 };
 function draw(st,t,dt){
  const w=parent.clientWidth,h=parent.clientHeight,r=Math.min(1.5,devicePixelRatio||1);
  if(!w||!h)return;
  if(canvas.width!==Math.round(w*r)||canvas.height!==Math.round(h*r)){canvas.width=Math.round(w*r);canvas.height=Math.round(h*r)}
  g.setTransform(r,0,0,r,0,0);
  const bg=g.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#396c92');bg.addColorStop(1,'#0b233e');g.fillStyle=bg;g.fillRect(0,0,w,h);
  if(!st.P||!st.S||st.end)return;
  const S=st.S,me=st.P[ctx.me],a=S.kind!=='fin',u=a?Math.min(w/(S.mode==='tail'?30:25),(h-95)/23):Math.min(w/17,(h-80)/16,39);
  const ref=a?0:me.z,base=a?h*.52:h*.66,H=a?0:(S.cps[me.cp]?.y||0),v=u*(a?.75:.82);
  const X=x=>w/2-x*u,Y=(z,y=0)=>base-(z-ref)*v-(y-H)*u*.34;
  const dot=(x,y,rad,c)=>{g.beginPath();g.ellipse(x,y,rad,rad*.84,0,0,Math.PI*2);g.fillStyle=c;g.fill()};
  const line=(x,y,l,b,c,m)=>{g.beginPath();g.moveTo(x,y);g.lineTo(l,b);g.lineWidth=m;g.strokeStyle=c;g.stroke()};
  // Water, shallow shadows, platform rims and inlaid route marks.
  g.save();g.globalAlpha=.14;g.lineCap='round';
  for(let j=0;j<13;j++)for(let k=0;k<4;k++){
   const cx=((k+.24*Math.sin(21*j)+.39)*w/4+Math.sin(t*.65+j)*7),cy=((j*h/13+ref*v*.27)%h+h)%h;
   line(cx,cy,cx+18+(j%3)*8,cy,'#93e5ff',1.5);
   if((j+k)%3===0)line(cx+6,cy+4,cx+15,cy+4,'#d2f6ff',1);
  }
  g.restore();
  const block=(x,y,z,W,D,c)=>{
    const L=X(x)-W*u/2,T=Y(z,y)-D*v/2;if(T>h||T+D*v<0)return;
    const rw=W*u,rh=D*v;
    g.fillStyle='#11283f85';g.fillRect(L+3,T+9,rw,rh);
    g.fillStyle='#1e3351';g.fillRect(L,T+5,rw,rh);g.fillStyle=c||'#efab78';g.fillRect(L,T,rw,rh);
    const shade=g.createLinearGradient(L,T,L+rw,T+rh);shade.addColorStop(0,'#ffffff3b');shade.addColorStop(.45,'#ffffff08');shade.addColorStop(1,'#300f3826');
    g.fillStyle=shade;g.fillRect(L,T,rw,rh);
    g.lineWidth=1.5;g.strokeStyle='#ffffffab';g.strokeRect(L,T,rw,rh);
    if(W>3&&D>3){
     g.strokeStyle='#1a253735';g.strokeRect(L+4,T+4,rw-8,rh-8);
     for(let j=1;j<W/2;j++)line(L+2*j*u,T+4,L+2*j*u,T+rh-4,'#20123b16',1);
     for(let j=1;j<D/2;j++)line(L+4,T+2*j*v,L+rw-4,T+2*j*v,'#20123b16',1);
     if(!a)for(let k=0;k<2;k++){
      const cx=L+rw/2,cy=T+rh/2+.46*u*k;
      for(const d of [-1,1])line(cx,cy,cx+d*.49*u,cy+.29*u,'#ffffffb8',2.5);
     }
    }
  };
  if(S.hex){
   const layer=me.y<-7.38?2:me.y<-.38?1:0;
   S.hex.forEach(([x,z,j],i)=>{let b=S.mk[layer][i];if(t>=Math.min(b+.55,40+j*32+layer*5))return;
    g.beginPath();for(let a=0;a<6;a++){let p=a*Math.PI/3;g.lineTo(X(x+Math.sin(p)*1.51),Y(z+Math.cos(p)*1.51))}
    g.closePath();g.fillStyle=b<t?'#e52240':['#ffc340','#ef7491','#5dcbed'][layer];g.fill()
   })
  }
  if(S.disc)for(const [d,c]of[[1,'#ffab47'],[.87,'#fff1cf'],[.61,'#ff739a'],[.35,'#fff0b5']]){
    g.beginPath();g.ellipse(w/2,base,u*F.discR(S,t)*d,v*F.discR(S,t)*d,0,0,Math.PI*2);g.fillStyle=c;g.fill()}
  for(const s of S.sol){
   if(s.nd&&s.off||s.tile!=null&&!F.tileOk(S,s.tile,t))continue;
   let [dx,dy,dz]=s.mv?s.mv(t):[0,0,0],x=s.x+dx,z=s.z+dz,y=s.y+dy;
   block(x,y,z,s.w,s.d,s.door?'#f75776':s.mv?'#78ecc1':s.cv?'#69c0c8':s.c);
   if(s.tile!=null){const q=S.T.find(q=>t<q.t3);if(q&&t>=q.t0&&t<q.t1){g.save();g.translate(X(x)-u,Y(z)-u);g.scale(u/64,u/64);picture(g,q.ic[s.tile]);g.restore()}}
   if(s.cv){g.fillStyle='#fff';g.font='bold 18px sans-serif';g.fillText(s.cv[1]>0?'↑':'↓',X(x),Y(z,y))}
  }
  for(const q of S.ramp)block(q.x,(q.y1+q.y0)/2,(q.z0+q.z1)/2,q.w,(q.z1-q.z0)*1.14,'#d59170');
  if(S.fz)for(let i=-6;i<6;i++)block(i+.5,S.fy,S.fz,1,.65,i%2?'#192733':'#ffffff');
  if(S.cr){dot(X(0),Y(S.cr.z,F.crownY(S,t)),u,'#faaf13');g.fillStyle='#fff';g.fillText('♛',X(0)-5,Y(S.cr.z,F.crownY(S,t))+4)}
  if(S.W)for(const wall of S.W)wall.h.forEach((val,i)=>{if(val)block(-5.2+i*2.6,0,F.wallZ(wall,t),2.55,.9,val>2?'#e32d57':'#ffc239')});
  for(const b of S.hz){
   if(b.k==='bar'){for(let j=0;j<b.n;j++){const ang=F.bAng(b,t)+j*2*Math.PI/b.n;line(X(b.x),Y(b.z),X(b.x+Math.cos(ang)*b.L),Y(b.z+Math.sin(ang)*b.L),b.y>2?'#7553d5':'#ff2e55',u*b.r*2)}}
   else if(b.k==='bump'||b.k==='post'){
    const x=X(b.x),y=Y(b.z,b.y),r=u*(b.r||.9);
    dot(x,y+4,r,'#8d1f45');dot(x,y,r,'#f84d63');dot(x,y,.7*r,'#fff1c4');dot(x,y,.5*r,'#de2f4b');
   }
   else for(const [x,y,z]of F.balls(b,t,[])){const r=u*(b.r||.85),cx=X(x),cy=Y(z,y);
    const orb=g.createRadialGradient(cx-.26*r,cy-.35*r,.05*r,cx,cy,r);orb.addColorStop(0,'#ffa259');orb.addColorStop(.55,'#ff5049');orb.addColorStop(1,'#a9163b');
    dot(cx,cy+.36*r,r,'#1a163a59');dot(cx,cy,r,orb);dot(cx-.35*r,cy-.24*r,r*.2,'#fff4cf')}
  }
  for(const p of [...st.P].sort((a,b)=>(a.i===ctx.me)-(b.i===ctx.me)||b.z-a.z)){
   if(p.out)continue;
   const img=sprites[p.i],self=p.i===ctx.me,x=X(p.x),y=Y(p.z,S.hex?p.y+7*(p.y<-7.38?2:p.y<-.38?1:0):p.y),d=Math.max(23,u*2.1);
   if(self){dot(x,y,d*.59,'#fff');dot(x,y,d*.5,'#00bba2')}
   else dot(x,y,d*.42,'#13253f66');
   if(img.complete&&img.naturalWidth)g.drawImage(img,x-d/2,y-d*.87,d,d);
   else dot(x,y,d*.34,OxaLook.suit(ctx.L[p.i].outfit).c);
   if(!self&&st.P.some(q=>q.i!==p.i&&(q.i===ctx.me||q.i<p.i)&&!q.out&&Math.abs(q.x-p.x)<2.55&&Math.abs(q.z-p.z)<1.85))continue;
   g.textAlign='center';g.font='bold 12px sans-serif';g.lineWidth=3;g.strokeStyle='#0a2042';g.fillStyle=self?'#fff081':'#fff';
   const name=(p.tail?'★ ':'')+ctx.L[p.i].n;g.strokeText(name,x,y-d*.94);g.fillText(name,x,y-d*.94)
  }
  for(let i=dust.length-1;i>=0;i--){const d=dust[i];if((d.life-=dt)<=0){dust.splice(i,1);continue}d.x+=d.vx*dt;d.z+=d.vz*dt;dot(X(d.x),Y(d.z,d.y),d.life*10,d.c)}
 }
 return {lite:true,S:{D:particles,free:()=>canvas.remove(),wipe(){},ren:{}},draw,H:[],w:{up(){}}}
};
