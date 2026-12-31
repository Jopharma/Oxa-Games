// Connection state is scoped to the current browser and room.
window.OxaRelay=(()=>{
 const delay=n=>new Promise(ok=>setTimeout(ok,n));
 function limit(p,ms=8000){
  let t;return Promise.race([p,new Promise((_,bad)=>{t=setTimeout(()=>bad(Error('timeout')),ms)})]).finally(()=>clearTimeout(t))
 }
 const clean=v=>String(v??'').normalize('NFKC').replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/[۰-۹]/g,d=>d.charCodeAt(0)-1776).replace(/[\u200b-\u200f\u061c\u202a-\u202e\u2066-\u2069\ufeff]/g,'');
 const digits=v=>clean(v).replace(/[\s–—‐-]/g,'');
 function code(value){
  const raw=clean(value).trim(),path=u=>u.pathname.replace(/\/index\.html$/i,'/').replace(/\/+$/,'');
  const urls=raw.match(/https?:\/\/[^\s<>]+/ig);
  if(!urls)return digits(raw).replace(/^(?:كود(?:الغرفة)?|room(?:code)?|code)[:：]?/i,'');
  if(urls.length!==1)return '';
  try{
   const url=new URL(urls[0].replace(/[.,!،؛)]+$/,''));
   if(url.origin!==location.origin||path(url)!==path(location)||url.searchParams.getAll('room').length!==1)return '';
   return digits(url.searchParams.get('room'))
  }catch{return ''}
 }
 function watch({db,ref,onValue,onDisconnect,set,get,runTransaction,room,user,state,now,publish,again,ready,stopped}){
  let lastDraw="";const status=document.createElement('aside');status.id='net111';status.hidden=true;status.dir='rtl';
  status.innerHTML='<i></i><span role="status"></span><button type="button" hidden>إعادة المحاولة</button>';document.body.append(status);
  const msg=status.querySelector('span'),btn=status.querySelector('button'),listeners=new Set();
  let online=false,gen=0,marked=false,marking=false,missing=null,lastPublic=0,working=false,issue='',timer=0,lastClose=0;
  const current=()=>room()&&!window.__leaving,valid=(id,r)=>id===gen&&current()&&r===room()&&online;
  function show(t,can=false,ok=false){
   const sig=t+can+ok;if(sig===lastDraw)return;lastDraw=sig;if(msg.textContent!==t)msg.textContent=t;
   status.hidden=!t;btn.hidden=!can;status.classList.toggle('ready',ok)
  }
  function draw(){
   if(!current()){show('');return}
   if(!online){show('انقطع الاتصال · بنحاول نرجّعك للغرفة '+room(),true);return}
   if(issue){show(issue,true);return}
   if(missing){
    const left=Math.ceil((missing.until-performance.now())/1000);
    show(left>0?'بانتظار المضيف · '+left+' ث':'جاري نقل الاستضافة…');return
   }
   if(lastClose>Date.now()){show('رجع الاتصال بالغرفة '+room(),false,true);return}
   show('')
  }
  function clear(){
   gen++;marked=false;marking=false;missing=null;lastPublic=0;working=false;issue='';lastClose=0;
   clearTimeout(timer);draw()
  }
  function connection(yes){
   if(yes===online)return;
   online=yes;clear();if(!yes)stopped();
   if(online){
    document.documentElement.classList.remove('offline-oxa');
    if(current()){lastClose=Date.now()+2000;draw()}
    for(const f of listeners)f();
    queueMicrotask(tick);Promise.resolve().then(ready).catch(()=>{})
   }
  }
  const normal=p=>!!(p?.name&&!p.off);
  const successor=d=>Object.keys(d?.players||{}).filter(k=>normal(d.players[k])).sort()[0];
  async function register(id,r,u){
   const path=ref(db,'rooms/'+r+'/players/'+u+'/off');
   marking=true;
   try{
    await limit(onDisconnect(path).set(true));
    if(!valid(id,r)||!state()?.players?.[u]?.name)return;
    await limit(set(path,null));
    if(valid(id,r)){marked=true;issue=''}
   }catch{if(valid(id,r)){issue='تعذّر تحديث حالة اتصالك';timer=setTimeout(()=>{if(valid(id,r)){issue='';tick()}},9000)}}
   finally{if(valid(id,r))marking=false}
  }
  async function transfer(id,r,u,h){
   working=true;
   try{
    const d=(await limit(get(ref(db,'rooms/'+r)),4500)).val();
    if(!valid(id,r)||d?.host!==h||normal(d.players?.[h])||successor(d)!==u)return;
    const path=ref(db,'rooms/'+r+'/host');
    await limit(runTransaction(path,old=>{
     const live=state();
     if(!valid(id,r)||old!==h||live?.host!==h||normal(live.players?.[h])||successor(live)!==u)return;
     return u
    },{applyLocally:false}),6200)
   }catch(e){if(valid(id,r)&&missing){missing.retry=performance.now()+7000;issue='تعذّر نقل الاستضافة. حاول مجدداً'}}
   finally{if(valid(id,r))working=false}
  }
  function tick(){
   const d=state(),u=user(),r=room(),id=gen;
   if(!valid(id,r)||!d?.players?.[u]?.name){draw();return}
   if(!marked&&!marking&&!issue)register(id,r,u);
   if(d.host===u&&d.pub&&Date.now()-lastPublic>55000){lastPublic=Date.now();publish(r,d)}
   const h=d.host;
   if(!h||h===u||normal(d.players[h])){
    if(missing)issue='';missing=null
   }else{
    if(missing?.h!==h)missing={h,until:performance.now()+(d.players[h]?.name?20000:900),retry:0};
    if(performance.now()>=Math.max(missing.until,missing.retry)&&!working&&marked&&successor(d)===u)transfer(id,r,u,h)
   }
   draw()
  }
  btn.onclick=async()=>{
   if(btn.disabled)return;btn.disabled=true;
   try{issue='';if(missing)missing.retry=0;await again();if(online)tick()}
   finally{setTimeout(()=>btn.disabled=false,1400)}
  };
  function wait(ms=6000){
   if(online)return Promise.resolve();
   let f;return limit(new Promise(ok=>{f=ok;listeners.add(ok)}),ms).finally(()=>listeners.delete(f))
  }
  onValue(ref(db,'.info/connected'),s=>connection(!!s.val()),()=>connection(false));
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
  window.addEventListener('online',()=>{if(!online)Promise.resolve().then(again).catch(()=>{})});
  setInterval(()=>{if(current()&&(!document.hidden||!marked))tick()},1000);
  return {wait,clear,tick,get online(){return online},get marked(){return marked},failure(t){issue=t;draw()}}
 }
 return {watch,code,digits,limit,delay}
})();
// Count completed resources and actual initialization work. A failed image uses the normal lobby fallback.
window.OxaBoot=(()=>{
 let count=0,failed=false;
 function paint(){
  const bar=document.getElementById('bootP');if(!bar)return;
  bar.value=count;document.getElementById('bootLabel').textContent=(failed?'تجهيز اللوبي الأساسي':'تجهيز اللوبي')+'  '+Math.floor(100*count/bar.max)+'٪'
 }
 function done(){count++;paint()}
 function begin(){
  const paths=['df','pt','hub','sn','st'].map(k=>'covers/'+k+'.webp');paths.push(OxaLook.current().img);
  const bar=document.getElementById('bootP');bar.max=paths.length+2;paint();
  this.images=Promise.all(paths.map(src=>new Promise(resolve=>{
   const img=new Image();img.onload=()=>{done();resolve()};img.onerror=()=>{failed=true;done();resolve()};img.src=src
  })))
 }
 document.addEventListener('visibilitychange',()=>document.documentElement.classList.toggle('oxa-asleep',document.hidden));
 return {begin,done,async finish(){done();await Promise.race([this.images,OxaRelay.delay(2500)])}}
})();
