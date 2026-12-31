// The Siq and Treasury use the game's original camp geometry. The tombs use
// one walkable grid for wall placement, the guardian, pickups and collision.
window.PetraNight=({W,K,art,audio,settings,root,back})=>{
 const T=K.T,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),dist=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z);
 const grid=[
  '###############',
  '#......E......#',
  '#.###.###.###.#',
  '#...#.....#...#',
  '###.###.###.#.#',
  '#...#.....#.#.#',
  '#.###.###.#.#.#',
  '#.....#.....#.#',
  '#.###.#.#####.#',
  '#...#...#.....#',
  '#.#.###.#.###.#',
  '#.#....S....#.#',
  '###############'];
 const C=2.9,cell=(x,z)=>({x:(x-7)*C,z:(z-6)*C}),coord=p=>[Math.round(p.x/C)+7,Math.round(p.z/C)+6];
 const solid=(x,z)=>grid[z]?.[x]==='#'||!grid[z]?.[x],exit=cell(7,1);
 let indoor=false,player,enemy,items=[],won=false,done=false,paused=false,active=false,lit=true,elapsed=0,clock=0,phase=0,charge=100,energy=100,motion=0,noise=0,breathe=0,drag=0,beat=0,notice=0,reach=null,boost=false,scare=0,seed=0;
 const scene=new T.Group(),tomb=new T.Group(),outer=new T.Group(),loot=new T.Group();scene.add(tomb,outer,loot);W.sc.add(scene);
 const fox=OxaLook.current(),ui=document.createElement('section');ui.id='night';ui.hidden=true;
 ui.innerHTML=`<div class="n-top"><button data-n="pause" aria-label="إيقاف">Ⅱ</button><div class="n-goal"><strong></strong><small></small></div><img src="${fox.img}" alt="شخصيتك"></div>
 <div class="n-hint" aria-live="polite"></div><div class="n-target"></div><div class="n-joy"><i></i></div>
 <div class="n-acts"><button data-n="use">التقط</button><button data-n="beam">السراج <i></i></button><button data-n="run">اركض <i></i></button></div>
 <div class="n-card" hidden><div><h2></h2><p></p><button data-n="continue"></button><button data-n="home">ارجع للمخيم</button></div></div>`;
 root.append(ui);const $=q=>ui.querySelector(q),button=k=>$('[data-n="'+k+'"]');
 const rock=art.rock('crypt',['#885449','#bf8060','#81534c','#bd7961','#69454a'],{pale:.14}),guardM=art.rock('guard',['#b98a68','#a87858','#c9a07c','#96705a'],{obj:1,sc:2.2,pale:.45});
 const hero=art.guard(guardM),shade=hero?.g||new T.Group();scene.add(shade);shade.scale.setScalar(1.2);
 if(!hero){const b=K.mk();b.add(K.G.cyl(.26,.47,1.55,9),'#fff',{p:[0,.82,0]}).add(K.G.sph(.25),'#fff',{p:[0,1.78,0]});shade.add(new T.Mesh(b.geo('v'),guardM))}
 const eyeM=new T.MeshBasicMaterial({color:'#ff3914',toneMapped:false});
 if(!hero)for(const x of [-.08,.08]){const m=new T.Mesh(K.G.sph(.027),eyeM);m.position.set(x,1.81,.24);shade.add(m)}
 const glow=new T.MeshBasicMaterial({color:'#ffc879'}),brass=new T.MeshStandardMaterial({color:'#af5d1e',metalness:.64,roughness:.39,emissive:'#793008'});
 const glyphs=['sun','eye','camel','grape','snake'].map((name,i)=>{
  const g=new T.Group(),ring=new T.Mesh(K.G.tor(.28,.045,10,26),glow);g.add(ring);
  const m=new T.Mesh(new T.CylinderGeometry(.25,.25,.065,28),brass);m.rotation.x=Math.PI/2;g.add(m);
  const tile=new T.Mesh(new T.PlaneGeometry(.4,.4),new T.MeshBasicMaterial({map:art.plate((x,w,h)=>art.sym(x,name,w/2,h/2,154,'#582010',10)),side:T.DoubleSide}));
  tile.position.z=.041;g.add(tile);g.add(art.gl('#ffad47',1.45,.36));loot.add(g);return g
 });
 const gateLight=art.gl('#8df5fa',2,.75);scene.add(gateLight);
 const key={},stick=$('.n-joy'),touch={move:null,view:null},fx=(k,...a)=>audio.fx(k,...a);
 function reset(){for(const k in key)delete key[k];touch.move=touch.view=null;boost=false;stick.style.transform='';stick.firstChild.style.transform='';stick.classList.remove('moving')}
 function info(t,n=3){$('.n-hint').textContent=t;notice=n}
 let built=false;
 function build(){
  if(built)return;built=true;
  const walls=K.mk(),trim=K.mk(),G=K.G,slab=(x,y,z,a,b,c,shade='#fff')=>walls.add(G.box(a,b,c),shade,{p:[x,y,z],g:.35});
  slab(0,-.17,0,45,.34,39);slab(0,4.73,0,45,.45,39);
  for(let z=0;z<grid.length;z++)for(let x=0;x<grid[z].length;x++){
   const p=cell(x,z);
   if(solid(x,z)){if([[1,0],[-1,0],[0,1],[0,-1]].every(([u,v])=>solid(x+u,z+v)))continue;
    slab(p.x,2.25,p.z,C+.002,4.6,C+.002);
    slab(p.x,.19,p.z,C+.23,.38,C+.23,'#e4dccf');slab(p.x,3.8,p.z,C+.24,.18,C+.24);
    if((x+z)%2===0)for(const a of [-1,1])for(const b of [-1,1]){
     const ox=p.x+a*1.36,oz=p.z+b*1.36;
     trim.add(G.cyl(.2,.255,3.45,9),'#fff',{p:[ox,1.95,oz]});
     trim.add(G.cyl(.32,.21,.36,9),'#fff',{p:[ox,3.58,oz]});
    }
   }else{
    for(let j=0;j<3;j++){const r=K.hash(x+z*10,j+5);trim.add(G.sph(.05+.13*r,5,4),'#eee',{p:[p.x+(r-.5)*2.7,0,p.z+(K.hash(x+12,z+j)-.5)*2.8],s:[1,.6,1.4]})}
    if((x+z)%7===0)slab(p.x,.006,p.z,2.7,.012,2.7,'#b79d92');
   }
  }
  for(const b of [walls,trim]){const m=new T.Mesh(b.geo('v'),rock);m.castShadow=m.receiveShadow=true;tomb.add(m)}
  const frame=K.mk();art.gate(frame,1.5,2.4);const gate=new T.Mesh(frame.geo('v'),rock);gate.position.set(0,0,exit.z-1);gate.scale.setScalar(.77);tomb.add(gate);
  const door=new T.Mesh(new T.PlaneGeometry(1.32,2.05),new T.MeshBasicMaterial({color:0x040301}));door.position.set(0,1,exit.z-1.04);tomb.add(door);
  const specks=new Float32Array(1350);for(let i=0;i<450;i++)specks.set([(K.hash(i,2)-.5)*40,K.hash(i,7)*4.3,(K.hash(i,8)-.5)*36],i*3);
  const geom=new T.BufferGeometry();geom.setAttribute('position',new T.BufferAttribute(specks,3));
  const dust=new T.Points(geom,new T.PointsMaterial({color:'#fbdca3',size:.027,opacity:.46,transparent:true,depthWrite:false}));tomb.add(dust);
 }
 const can=(x,z)=>{
  if(!indoor)return z>=-27.3&&z<=13.4&&Math.abs(x)<(1.27+cl((-z-7)*1.2,0,10));
  for(const a of [-.29,.29])for(const b of [-.29,.29])if(solid(...coord({x:x+a,z:z+b})))return false;return true
 };
 function clear(a,b){
  const n=Math.ceil(dist(a,b)/.32);for(let i=1;i<n;i++)if(!can(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n))return false;return true
 }
 function way(a,b){
  if(clear(a,b))return b;
  if(!indoor)return {x:0,z:-11};
  const [x,z]=coord(a),[tx,tz]=coord(b),q=[[x,z,null]],seen=new Set([z*20+x]);
  for(let i=0;i<q.length;i++){const [j,k,first]=q[i];if(j===tx&&k===tz){const next=first||b;return clear(a,next)?next:cell(x,z)}
   for(const [dx,dz]of [[0,1],[0,-1],[1,0],[-1,0]]){const u=j+dx,v=k+dz,h=v*20+u;if(!solid(u,v)&&!seen.has(h)){seen.add(h);q.push([u,v,first||cell(u,v)])}}
  }return b
 }
 const move=(p,x,z)=>{if(can(p.x+x,p.z))p.x+=x;if(can(p.x,p.z+z))p.z+=z};
 function stage(level){
  reset();indoor=!!level;if(indoor)build();tomb.visible=indoor;outer.visible=!indoor;scene.visible=true;
  player={...(indoor?cell(7,11):{x:0,z:12.2}),yaw:0,pit:.055};
  enemy={...(indoor?cell(5,3):{x:0,z:-20}),wake:indoor,grace:indoor?5:0};
  phase=level;charge=energy=100;lit=true;clock=beat=drag=motion=scare=0;done=won=paused=false;reach=null;$('.n-card').hidden=true;ui.hidden=false;active=true;
  const locations=indoor?(seed%2?[[1,7],[11,9],[9,3]]:[[3,9],[13,5],[3,1]]).map(a=>cell(...a)):[{x:.57,z:1.6},{x:-6,z:-20}];
  items=locations.map((p,i)=>({...p,i,hit:false}));
  glyphs.forEach((g,i)=>{g.visible=!!items[i];if(items[i])g.position.set(items[i].x,1.25,items[i].z)});
  info(indoor?'ثلاثة أختام وباب شمالي. وجّه السراج للحارس حتى يتجمّد.':'اتبع الشموع. خذ قرص الشمس من السيق.',4);
  if(indoor){fx('rumble',1.4);fx('drip')}
 }
 function prompt(t,d,go){
  reset();paused=true;audio.hush();$('.n-card').hidden=false;$('.n-card h2').textContent=t;$('.n-card p').textContent=d;button('continue').textContent=go
 }
 function finish(ok){
  if(done)return;done=true;won=ok;
  if(ok){
   fx('lever');const sec=Math.ceil(elapsed);let best=0;try{best=Number(localStorage.oxa_night_time)||0;if(!best||sec<best)localStorage.oxa_night_time=String(sec)}catch{}
   OxaLook.record('pt',Math.max(100,2200-sec*3),true);
   prompt('طلعت مع الفجر','هربت خلال '+sec+' ثانية. '+(!best||sec<best?'هذا أسرع وقت إلك.':'أفضل وقت إلك '+best+' ثانية.')+' تقدّمك بينحسب باللوبي.','ليلة جديدة')
  }else{fx('hurt');fx('wake');prompt('لحقك الحارس','لما تسمع جرّ السيف، لفّ عليه ووجّه السراج نحوه. اركض بس عشان تكسر خط النظر.','أعد من '+(indoor?'المقابر':'السيق'))}
 }
 function act(){
  if(paused||!active)return;
  if(!reach){info('اقترب من الضوء الذهبي أو من البوابة.',1.6);return}
  if(reach.gate){if(indoor)finish(true);else stage(1);return}
  const o=reach;o.hit=true;glyphs[o.i].visible=false;reach=null;charge=Math.min(100,charge+24);fx('lever');fx('crack');
  if(!indoor&&o.i===0){enemy.wake=true;enemy.grace=3;fx('wake');info('الحارس صحا. دور على العين يسار ساحة الخزنة.',3.4)}
  else if(!items.some(i=>!i.hit)){fx('rumble',.9);info(indoor?'انفتح الباب. اتبع الضوء الأزرق.':'ادخل من البوابة بنص الخزنة.');enemy.grace=1.2}
  else{info('انكسر الختم. السراج استعاد جزء من زيته.');fx('drag',.7,-.8)}
 }
 function input(k){
  if(!active)return;
  if(k==='home'){reset();active=false;ui.hidden=true;scene.visible=false;W.endNight();audio.hush();back();return}
  if(k==='continue'){if(done){if(won)begin();else stage(phase)}else{paused=false;$('.n-card').hidden=true}return}
  if(paused)return;
  if(k==='pause')prompt('وقفة','اسحب يسار الشاشة للمشي ويمينها للنظر. على الكمبيوتر استخدم الأسهم أو WASD واسحب بالماوس. E للتفاعل وF للضوء وShift للركض.','كمّل');
  if(k==='use')act();
  if(k==='beam'){lit=!lit&&charge>3;fx('click2');if(!lit)info('السراج مطفأ وعم يستعيد زيته.',1.4)}
 }
 const turn=(x,y)=>{player.yaw-=x*.005*settings.sens;player.pit=cl(player.pit-y*.004*settings.sens,-1.06,1.22)};
 ui.addEventListener('click',e=>{const k=e.target.closest('[data-n]')?.dataset.n;if(k)input(k)});
 ui.addEventListener('pointerdown',e=>{
  const b=e.target.closest('button');if(b){if(b.dataset.n==='run'){boost=true;b.setPointerCapture(e.pointerId)}return}
  if(paused)return;const left=e.pointerType!=='mouse'&&e.clientX<innerWidth*.46;
  const slot=left?'move':'view';if(touch[slot])return;
  ui.setPointerCapture(e.pointerId);touch[slot]={id:e.pointerId,x:e.clientX,y:e.clientY,u:0,v:0};if(left){const box=stick.getBoundingClientRect();stick.style.transform='translate('+(e.clientX-box.left-box.width/2)+'px,'+(e.clientY-box.top-box.height/2)+'px)';stick.classList.add('moving')}
 });
 ui.addEventListener('pointermove',e=>{if(paused)return;const m=touch.move,v=touch.view;if(m?.id===e.pointerId){const x=e.clientX-m.x,y=e.clientY-m.y,d=Math.max(38,Math.hypot(x,y));m.u=x/d;m.v=y/d;stick.firstChild.style.transform='translate('+m.u*27+'px,'+m.v*27+'px)'}
 if(v?.id===e.pointerId){turn(e.clientX-v.x,e.clientY-v.y);v.x=e.clientX;v.y=e.clientY}});
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])ui.addEventListener(ev,e=>{if(e.target.closest('[data-n="run"]'))boost=false;if(touch.move?.id===e.pointerId){touch.move=null;stick.style.transform='';stick.firstChild.style.transform='';stick.classList.remove('moving')}if(touch.view?.id===e.pointerId)touch.view=null});
 window.addEventListener('keydown',e=>{if(!active)return;key[e.code]=1;if(!e.repeat){if(e.code==='Escape'&&!done)input(paused?'continue':'pause');if(e.code==='KeyF')input('beam');if(e.code==='KeyE')input('use')}});
 window.addEventListener('keyup',e=>delete key[e.code]);window.addEventListener('blur',()=>input('pause'));document.addEventListener('visibilitychange',()=>{if(document.hidden)input('pause')});
 function tick(dt){
  if(!active||paused)return;
  elapsed+=dt;clock+=dt;notice-=dt;const m=touch.move,p=player,e=enemy;
  let x=m?m.u:(key.KeyD||key.ArrowRight||0)-(key.KeyA||key.ArrowLeft||0),y=m?m.v:(key.KeyS||key.ArrowDown||0)-(key.KeyW||key.ArrowUp||0);
  const length=Math.hypot(x,y),run=(boost||key.ShiftLeft||key.ShiftRight)&&energy>1&&length>.2,sp=(run?5.2:2.92)*dt/Math.max(1,length);
  energy=cl(energy+dt*(run?-23:10),0,100);
  const sn=Math.sin(p.yaw),cs=Math.cos(p.yaw);move(p,sp*(x*cs+y*sn),sp*(y*cs-x*sn));
  if(length>.1){motion+=sp*length*2.3;noise-=dt;if(noise<0){fx('step');noise=run?.26:.43}}
  charge=cl(charge+dt*(lit?-.95:2.8),0,100);if(charge<=0&&lit){lit=false;info('خلّيه مطفي شوي. الزيت برجع مع الوقت.')}
  const n=items.filter(i=>i.hit).length,door=indoor?exit:{x:0,z:-26.8},all=n===items.length;
  let near=items.filter(q=>!q.hit).sort((a,b)=>dist(a,p)-dist(b,p))[0]||{...door,gate:1};
  if(!indoor&&!items[0].hit)near=items[0];
  reach=dist(near,p)<(near.gate?2.05:1.72)&&clear(p,near)?near:null;
  button('use').disabled=!reach;button('use').textContent=reach?.gate?(indoor?'اهرب':'ادخل'):'التقط';
  for(let i=0;i<items.length;i++){const o=glyphs[i];o.rotation.y=Math.atan2(p.x-o.position.x,p.z-o.position.z)+Math.sin(clock)*.23;o.position.y=1.24+Math.sin(clock*2+i)*.08}
  gateLight.visible=all;gateLight.position.set(door.x,1.5,door.z);
  const distance=dist(p,e),facing=(-(e.x-p.x)*sn-(e.z-p.z)*cs)/Math.max(.001,distance);
  const freeze=lit&&distance<12&&facing>.885&&Math.abs(p.pit)<.58&&clear(e,p);
  e.grace-=dt;
  if(e.wake&&e.grace<=0&&!freeze){
   const t=way(e,p),l=dist(e,t)||1,v=Math.min(l,dt*(indoor?1.47+n*.18:1.63)*(run?1.23:1));
   move(e,(t.x-e.x)*v/l,(t.z-e.z)*v/l);
   if((drag-=dt)<0){fx('drag',cl(1-distance/19,.05,1),cl(((e.x-p.x)*cs-(e.z-p.z)*sn)/Math.max(.01,distance),-1,1));drag=.74}
   if(distance<1.04){finish(false);return}
  }
  shade.position.set(e.x,0,e.z);shade.rotation.y=Math.atan2(p.x-e.x,p.z-e.z);
  const pose=!e.wake?0:distance<2.6?3:distance<5?2:1;if(hero&&hero.pz!==pose){hero.pz=pose;art.gpose(hero,pose)}
  if(hero)for(const m of hero.eyes)m.visible=e.wake;
  const danger=e.wake?cl(1-distance/12,0,1):0;
  if(danger>0&&(beat-=dt)<0){fx('beat');beat=1.25-danger*.83}
  if((breathe-=dt)<0){if(indoor)fx('drip');else fx('tock',Math.sin(clock));breathe=4+Math.random()*6}
  audio.lev('wind',indoor?.014:.033,180+noise*20,.55);
  const next=way(p,near),ang=Math.atan2(-(next.x-p.x),-(next.z-p.z))-p.yaw;
  $('.n-top strong').textContent=indoor?'المقابر الملكية':p.z<-9?'ساحة الخزنة':'السيـق';
  $('.n-top small').textContent=(all?'اتجه للبوابة':indoor?'الأختام \u2066'+n+' / 3\u2069':'الرموز \u2066'+n+' / 2\u2069')+'  ·  '+Math.ceil(dist(p,near))+' م';
  $('.n-target').style.transform='rotate('+(-ang)+'rad)';
  if(notice<=0)$('.n-hint').textContent=reach?'اضغط '+button('use').textContent:freeze&&e.wake?'تجمّد الحارس':danger>.64?'خطواته قريبة':clock<10?'يسار للمشي · يمين للنظر':'';
  ui.style.setProperty('--fear',(danger*.68).toFixed(2));button('beam').classList.toggle('unlit',!lit);
  button('beam').firstElementChild.style.width=charge+'%';button('run').firstElementChild.style.width=energy+'%';
  W.night(p,clock,motion,lit,indoor,danger,near,all,settings.fov);W.draw();
 }
 function begin(){elapsed=0;seed=Math.random()*2|0;audio.resume();stage(0)}
 return {begin,tick,get state(){return {player,enemy,indoor,items,done,won,paused}}}
};
