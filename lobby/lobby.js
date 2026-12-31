/* ===== OXA LOBBY: القائمة الرئيسية، اختيار اللعبة، وواجهة اللاعب. بيستعمل نفس أنظمة الموقع (ldS / LVL / sx / arc / rooms) ===== */
const LBA=window.OXART;let lbL=localStorage.getItem('oxa_lang')==='en'?'en':'ar';
const LBT={ar:{play:'العب الآن',party:'العب مع أصحابك',disc:'اكتشف الألعاب',season:'الموسم',tier:'الدرجة',lvl:'المستويات',lv:'مستوى',chal:'تحديات اليوم',rank:'المتصدرين',rankS:'نقطة هالأسبوع',ach:'الإنجازات',set:'الإعدادات',snd:'الأصوات',sndS:'صوت الكبس والتنقل والألعاب',mus:'الموسيقى',fxs:'المؤثرات والحركة',fxsS:'طفيها إذا جهازك بطيء',lang:'لغة القوائم',langS:'الأسئلة وجوّا الألعاب بالعربي',full:'ملء الشاشة',games:'اختار لعبتك',all:'الكل',quiz:'معلومات',fun:'ضحك',trick:'تحقيق',partyC:'حركة ومحاكاة',how:'كيف بدك تلعب؟',room:'مع أصحابك',roomS:'اعمل غرفة وابعثلهم الكود',solo:'لحالك',soloS:'ضد الكمبيوتر',code:'معي كود غرفة',codeS:'ادخل على غرفة أو شوف الغرف العامة',pub:'غرفة عامة',pubS:'أي حدا بيقدر يدخلها',played:'لعبت',won:'فزت',best:'أحسن نتيجة',solved:'قضية حليتها',of:'من',name:'اسمك باللعبة',nameP:'اكتب اسمك',on:'متصل',off:'غير متصل',onF:'متصلين',stats:'الأرقام',ico:'الأيقونة',look:'مظهرك',rounds:'جولة',wins:'فوز',rate:'نسبة الفوز',top:'أعلى نقاط',streak:'أيام ورا بعض',to:'للمستوى',xp:'خبرة',perG:'ألعابك',last:'آخر إشي لعبته',none:'لسا ما لعبت ولا جولة. ابدأ لعبة وأرقامك بتطلع هون.',reset:'مسح كل الإحصاءات والمشتريات',resetQ:'مسح كل الإحصاءات والمشتريات؟',take:'شيله',shop:'افتح المتجر',wear:'اللي لابسه',nowear:'مش لابس إطار ولا لوحة.',win:'فوز',pts:'نقطة',nname:'لاعب جديد',up:'مستوى جديد!',upP:'وصلت المستوى',rew:'شوف جوائزك',ok:'كمّل',next:'اللعبة اللي بعدها',prev:'اللعبة اللي قبلها',close:'إغلاق',wallet:'رصيدك والمتجر',prof:'ملفك',howto:'شرح كل لعبة',day:'أحسن يوم',jd:'دينار',home:'اللوبي',friends:'الأصحاب',gamesN:'الألعاب',shopN:'المتجر',meN:'ملفي',inv:'إنت معزوم على غرفة'},
en:{play:'PLAY NOW',party:'Play with friends',disc:'All games',season:'Season',tier:'Tier',lvl:'Levels',lv:'Level',chal:'Daily quests',rank:'Leaderboard',rankS:'points this week',ach:'Achievements',set:'Settings',snd:'Sound',sndS:'Buttons, menus and games',mus:'Music',fxs:'Effects and motion',fxsS:'Turn off on slow devices',lang:'Menu language',langS:'Questions and in-game text stay Arabic',full:'Full screen',games:'Choose your game',all:'All',quiz:'Trivia',fun:'Laughs',trick:'Mystery',partyC:'Action & sim',how:'How do you want to play?',room:'With friends',roomS:'Create a room and share the code',solo:'Solo',soloS:'Against the computer',code:'I have a room code',codeS:'Join a room or browse public ones',pub:'Public room',pubS:'Anyone can join',played:'Played',won:'Won',best:'Best',solved:'Cases solved',of:'of',name:'Your player name',nameP:'Type your name',on:'Online',off:'Offline',onF:'online',stats:'Stats',ico:'Icon',look:'Your look',rounds:'Rounds',wins:'Wins',rate:'Win rate',top:'Top score',streak:'Day streak',to:'to level',xp:'XP',perG:'Your games',last:'Recently played',none:'No rounds yet. Start a game and your numbers show up here.',reset:'Erase all stats and purchases',resetQ:'Erase all stats and purchases?',take:'Remove',shop:'Open shop',wear:'Equipped',nowear:'No frame or plate equipped.',win:'Win',pts:'pts',nname:'New player',up:'Level up!',upP:'You reached level',rew:'See rewards',ok:'Continue',next:'Next game',prev:'Previous game',close:'Close',wallet:'Coins and shop',prof:'Your profile',howto:'How each game works',day:'Best day',jd:'JOD',home:'Lobby',friends:'Friends',gamesN:'Games',shopN:'Shop',meN:'Profile',inv:'You are invited to room'}};
const lt=k=>LBT[lbL][k]??LBT.ar[k]??k,lbDir=()=>lbL==='en'?'ltr':'rtl';
/* كل زر هون بيشغّل نفس دوال الألعاب الأصلية */
const LBG={
 kd:{c:'32,170,130',cat:'quiz',n:'مملكة المعلومات',e:'Knowledge Kingdom',p:'2-3',d:'ابدأ بسفينة، جاوب صح واحتل خريطة العالم.',de:'Start with one ship, answer right and conquer the map.',pub:'pubKD',room:()=>createKD(),solo:()=>kdPractice()},
 jb:{c:'138,84,240',cat:'fun trick',n:'ألعاب الجمعة',e:'Jam3a Games',p:'3-8',d:'اكتب، صوّت، خمّن واكشف الحرباء والجاسوس.',de:'Write, vote, guess and expose the chameleon.',pub:'pubJB',room:()=>createRoom(),how:1},
 fl:{c:'232,70,58',cat:'quiz',n:'ساعة الحسم',e:'Final Countdown',p:'2-16',d:'سمّي الصورة قبل ما تخلص ساعتك. جرّب الذاكرة والكشف التدريجي وسلاسل الإجابات.',de:'Name the picture before your clock runs out. Over 1000 real photos.',pub:'pubFL',room:()=>createFL(),solo:()=>flPractice()},
 fb:{c:'98,176,34',cat:'quiz',n:'رقم 1',e:'Number 1',p:'2-8',d:'10 ألعاب كرة قدم، والأعلى نقاطاً بياخد التاج.',de:'10 football games. The top score takes the crown.',pub:'pubFB',room:()=>createFB(),solo:()=>fbPractice()},
 df:{c:'232,62,146',cat:'party',n:'دفشة',e:'Dafsha',p:'1-8',d:'20 تحدي ثلاثي الأبعاد بخرائط من الأردن. كل جولة تحدي عشوائي، والنقاط حسب ترتيبك.',de:'20 3D challenges on maps from Jordan. A random one each round.',pub:'pubDF',room:()=>createDF(),solo:()=>dfPractice()},
 sn:{c:'240,130,32',cat:'party',n:'معلّم',e:'M3allem',p:'1-4',d:'من محل صغير لإمبراطورية مطاعم: استأجر محلك بعمّان، اطبخ وبيع بإيدك، ووظّف وتوسّع. لحالك أو شراكة أو حرب مطاعم.',de:'Rent a small shop in Amman, cook, sell, hire and grow it. Solo, partners or restaurant war.',go:()=>snOpen()},
 st:{c:'232,98,44',cat:'party',n:'محطة الصحراوي',e:'Desert Station',p:'1',d:'محطة وقود خربانة عالطريق الصحراوي: عبّي، حاسب، بيع بالبقالة، صلّح سيارات، وكبّرها. لعبة لحالها بتفتح بصفحتها، وبتشتغل بدون نت بعد أول مرة.',de:'Run a gas station on the Desert Highway: pump, sell, repair and grow. Opens on its own page and works offline after the first visit.',go:()=>{location.href='station/'}},
 pt:{c:'24,128,116',cat:'party',n:'ليلة البترا',e:'Petra Night',p:'1',d:'ليلة الحارس · امشِ بالسيق، افتح الخزنة واهرب من المقابر قبل ما يلحقك الحارس. وجّه السراج عليه حتى يتجمّد. مغامرة الكنوز موجودة كمان.',de:'Cross the Siq, open the Treasury and escape the tombs. Face the guardian with your lantern to freeze it. Includes treasure mode.',go:()=>{location.href='petra/'}},
 an:{c:'28,92,190',cat:'party',n:'ليل عمّان',e:'Amman Nights',p:'1',d:'مدينة مفتوحة بالليل: ٢٧ سباق ودرفت وسحبة عالدواوير ووسط البلد وعبدون، و٨ سيارات بتعدّلها قطعة قطعة. لعبة لحالها بتفتح بصفحتها، وبتشتغل بدون نت بعد أول مرة.',de:'An open city at night: 27 races, drifts and drags around the circles, downtown and Abdoun, with 8 cars to tune part by part. Opens on its own page and works offline after the first visit.',go:()=>{location.href='amman/'}},
 cold:{c:'60,130,230',cat:'trick',n:'القضايا الباردة',e:'Cold Cases',p:'1-8',d:'مشتبهون، استجواب، تفتيش، أدلة مضللة، واتهام واحد.',de:'Suspects, interviews, false leads and one accusation.',room:()=>o8ColdCreate(),solo:()=>o8ColdSolo(),soloT:['تحقيق لحالك','دفتر أدلة وتقييم','Solo investigation','Your own case notebook'],rp:'3-8'},
 hub:{c:'18,150,190',cat:'party fun quiz trick',n:'غرفة كل الألعاب',e:'All-games Room',p:'2-8',d:'غرفة وحدة وبدّل فيها بين الألعاب متى ما بدك. أصحابك بيضلوا معك.',de:'One room, switch between games any time. Your friends stay with you.',pub:'pubHUB',room:()=>createHub()}};
const LBK=Object.keys(LBG).filter(k=>k!=='hub'),gN=k=>lbL==='en'?LBG[k].e:LBG[k].n,gD=k=>lbL==='en'?LBG[k].de:LBG[k].d;
const LI=(p,c='')=>`<svg class="lb-ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const LIC={play:'<path d="M7 4.500v15l13-7.500Z"/>',pp:'<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20v-1.500a6.500 6.500 0 0 1 13 0V20M16 4.800a3.500 3.500 0 0 1 0 6.400M18.500 14.200a6.500 6.500 0 0 1 3 5.300v.5"/>',grid:'<path d="M12 2.500l4 2.300v4.600l-4 2.300-4-2.300V4.800ZM7 12l4 2.300v4.600L7 21.200l-4-2.300v-4.600ZM17 12l4 2.300v4.600l-4 2.300-4-2.300v-4.600Z"/>',star:'<path d="M12 3l2.700 5.700 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.8Z"/>',cup:'<path d="M7 3.500h10V9a5 5 0 0 1-10 0ZM7 5H3.500v2A3.500 3.500 0 0 0 7 10.500M17 5h3.500v2a3.500 3.500 0 0 1-3.500 3.500M12 14v3.500M8 20.500h8"/>',tgt:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.500"/><path d="M12 12h.01" stroke-width="3"/>',med:'<circle cx="12" cy="14.500" r="6"/><path d="M8.500 9.500L5.500 3h13l-3 6.500M12 12v5"/>',up:'<path d="M5 13l7-7 7 7M5 20l7-7 7 7"/>',gear:'<circle cx="12" cy="12" r="3.200"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M18.700 5.300l-2.100 2.100M7.400 16.600l-2.100 2.100"/>',x:'<path d="M5.500 5.500l13 13M18.500 5.500l-13 13"/>',l:'<path d="M15 4l-8 8 8 8"/>',r:'<path d="M9 4l8 8-8 8"/>',bot:'<rect x="4.500" y="8" width="15" height="11" rx="3"/><path d="M12 8V4M9 13h.01M15 13h.01M2.500 12v3M21.500 12v3"/>',key:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 10h.01M11 10h.01M15 10h.01M7 14h10"/>'};
const lbCoin='<svg class="lb-coin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.500" fill="#ffc22e"/><path d="M8.500 6h7l3.500 6-3.500 6h-7L5 12Z" fill="#a8650a"/><path d="M10 9h4l1.700 3-1.700 3h-4l-1.700-3Z" fill="#ffc22e"/></svg>';
const lbNum=n=>`<span class="lb-n">${Number(n||0).toLocaleString('en-US')}</span>`,lbFr=(a,b)=>`<span class="lb-fr">${lbNum(a)} / ${lbNum(b)}</span>`,lbName=()=>($('playerName').value||'').trim(),lbR=k=>`--g:${LBG[k].c}`;
const lbKey=g=>LBG[g]?g:g==='cold'?'cold':GAMES[g]?'jb':null;
let lbG=localStorage.getItem('oxa_lb_g');if(!LBK.includes(lbG))lbG=lbKey((ldS().hist||[]).slice(-1)[0]?.g)||'df';
let lbOn=false,lbCat='all',lbTab='st',lbKs={};
const lbHTML=(id,h)=>{if(lbKs[id]===h)return false;lbKs[id]=h;$(id).innerHTML=h;return true};
/* ---- إعدادات ---- */
const lbMotion=()=>localStorage.getItem('oxa_fx')!=='0'&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
const lbStill=()=>document.documentElement.classList.toggle('lb-still',!lbMotion());lbStill();matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change',lbStill);
window.__oxaNoMusic=localStorage.getItem('oxa_music')==='0';
const lbS1=(...a)=>a.forEach(([f,t,d=.09,ty='triangle',v=.07])=>{try{tone(f,d,t,ty,v)}catch(e){}});
const LSN={nav:()=>lbS1([392,0,.06],[587,.05,.09]),sel:()=>lbS1([660,0,.05,'sine',.06]),open:()=>lbS1([330,0,.08],[494,.06,.08],[740,.12,.14]),close:()=>lbS1([494,0,.07],[330,.06,.1]),go:()=>lbS1([262,0,.12,'sawtooth',.04],[392,.09,.12,'sawtooth',.04],[523,.18,.12,'sawtooth',.04],[784,.27,.32,'triangle',.1])};
const lbFx=n=>{if(!mute)LSN[n]?.()};
/* ---- شريط اللاعب ---- */
function lbHud(){const s=ldS(),L=LVL(s),e=EQ(),n=lbName();
 lbHTML('lbHud',`<button type="button" class="me" onclick="oxaNavigate('me')" aria-label="${lt('prof')}"><span class="av">${SK3({av:AV,fr:e.fr},42)}<i class="lb-dot ${lbOn?'on':''}" title="${lt(lbOn?'on':'off')}"></i></span><span class="nm"><b>${esc(n||lt('nname'))}</b><span class="xr"><span class="lb-lv" style="--rk:${RANKS[rankOf(L.lv)][1]}">${L.lv}</span><span class="lb-xp" role="img" aria-label="${L.e-L.lo} / ${L.hi-L.lo} XP"><i style="--v:${L.pc}%"></i></span></span></span></button><span class="sp"></span><span class="lg"><svg viewBox="0 0 164 58" role="img" aria-label="OXA GAMES"><path d="M4 31 22 9h24l18 22-18 22H22L4 31Zm16 0 9 11h10l9-11-9-11H29Z" fill="#16d8ed" fill-rule="evenodd"/><path d="M63 9h16l10 14 10-14h16L97 31l18 22H99L89 39 79 53H63l18-22Z" fill="#69e7f6"/><path d="M129 9h12l21 44h-15l-4-10h-17l-4 10h-15l22-44Zm1 24h9l-4-11Z" fill="#eaf7ff" fill-rule="evenodd"/></svg></span><button type="button" class="co" onclick="oxaNavigate('shop')" aria-label="${lt('wallet')}">${lbCoin}${lbNum(Math.max(0,coinsOf(s)))}</button><button type="button" class="st" onclick="lbSet()" aria-label="${lt('set')}">${LI(LIC.gear)}</button>`)}
// OXA Party. Only finished game snapshots qualify. One record per leg.
const cupPoints=[100,80,65,50,40,30,20,10];
const cupMembers=d=>Object.keys(d.players||{}).filter(i=>isLive(d.players[i])).sort();
function cupDraw(n,count,random=Math.random){
 const eligible=['jb','kd','df','fl','fb'].filter(g=>g==='jb'?n>=3:g==='kd'?n<=3:true);
 const list=[];
 while(list.length<count){
  const pool=eligible.slice();
  while(pool.length&&list.length<count){
   const choices=pool.filter(g=>g!==list[list.length-1]);
   const g=choices[Math.floor(random()*choices.length)];
   list.push(g);pool.splice(pool.indexOf(g),1)
  }
 }
 return list
}
function cupNew(d,n){
 const ids=cupMembers(d);
 if(ids.length<2||ids.length>8||![3,5].includes(n))return null;
 return {id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9),ids,
 names:ids.map(i=>String(d.players[i].name).slice(0,25)),games:cupDraw(ids.length,n),legs:n,
 index:0,totals:ids.map(()=>0),done:false}
}
const cupGame=c=>c.games[c.index];
const cupIsEnd=(d,c)=>!c.done&&hubNow(d)===cupGame(c)&&(cupGame(c)==='jb'?d.state==='results'&&d.rd>=(d.n||5):d[cupGame(c)]?.ph==='end');
function cupScores(d,c){
 const g=cupGame(c),p=d.players||{};
 const out=c.ids.map(()=>null);
 if(g==='fl'){
  const f=d.fl,order=flRank(d);
  c.ids.forEach((id,i)=>{
   if(!order.includes(id))return;
   out[i]=f.md==='team'&&f.wt?(f.tm?.[id]===f.wt?1:0):order.length-order.indexOf(id)
  })
 }else if(g==='df'){
  const seats=arrOf(d.df.L);
  seats.forEach((x,j)=>{const i=c.ids.indexOf(x?.u);if(i>=0&&!x.bot&&Number.isFinite(d.df.tot?.[j]))out[i]=d.df.tot[j]})
 }else{
  const seats=g==='kd'?arrOf(d.kd.ps):[];
  c.ids.forEach((id,i)=>{if(p[id]?.name&&(!seats.length||seats.includes(id)))out[i]=Number(p[id].score)||0})
 }
 return out
}
function cupFinish(d,c){
 if(!cupIsEnd(d,c))return null;
 const raw=cupScores(d,c),decider=c.index===c.legs;
 const scores=raw.map((v,i)=>decider&&!c.tied.includes(i)?null:v);
 if(scores.every(v=>v===null))return null;
 const places=scores.map(v=>v===null?0:1+scores.filter(u=>u!==null&&u>v).length);
 const add=places.map(r=>!r?0:decider?Number(r===1):cupPoints[r-1]);
 const totals=c.totals.map((v,i)=>v+add[i]),best=Math.max(...totals);
 const tied=totals.flatMap((v,i)=>v===best?[i]:[]);
 const index=c.index+1,games=c.games.slice();
 if(index===c.legs&&tied.length>1)games.push(cupGame(c)==='fb'?'fl':'fb');
 return {...c,totals,tied,index,games,done:index>=games.length,
 history:{...c.history,['g'+c.index]:{game:cupGame(c),places,add}}}
}
function cupSwitch(raw,c){
 const g=c.done?'':cupGame(c);
 const d={...raw,cup10:c,players:{...raw.players},hub:1,state:'lobby',rd:0};
 for(const k of ['type','vt','kd','fl','fb','df','zf','coldOnly','answers','votes','skip','target','prompt','cold','cham','ord','gv','rx','tq','ti','sr','sc','stgAt','sAt','gs','gc','scn','pg','deadline','revealAt','showAt','sel','cat','mode','n','game','react','pty'])delete d[k];
 if(g!=='jb')d.vt=g||'hub';
 if(g==='jb')Object.assign(d,{mode:'rand',game:'ending',n:3});
 else if(g){
  d[g]=hubNew(g);
  if(g==='fb')d.fb.N=5;
  if(g==='df')d.df.n=3
 }
 for(const [id,p] of Object.entries(d.players)){
  const v={...p,score:0,kv:3};for(const k of ['mv','zi','hv','pa','ready91','rdy'])delete v[k];d.players[id]=v
 }
 return d
}
function cupMutation(raw,uid,action,expected,proposal){
 if(!raw||raw.host!==uid||!raw.hub)return;
 const c=raw.cup10,d=vtN({...raw});
 if((c?.id||'')!==expected.id||(c?.index||0)!==expected.index)return;
 if(action==='start'){
  if(c||!ptWait(d)||!proposal||JSON.stringify(cupMembers(d))!==JSON.stringify(proposal.ids)||Object.values(d.players).some(p=>p?.name&&p.off))return;
  return cupSwitch(raw,proposal)
 }
 if(!c)return;
 if(action==='cancel'||(action==='close'&&c.done)){
  const result={...raw};delete result.cup10;return result
 }
 if(action==='advance'){
  const next=cupFinish(d,c);
  if(!next||(!next.done&&next.ids.some(id=>!isLive(d.players[id]))))return;
  return cupSwitch(raw,next)
 }
}
const cupPanel=document.createElement('dialog'),cupButton=document.createElement('button');
cupPanel.id='cupPanel';cupPanel.dir='rtl';cupPanel.setAttribute('aria-label','بطولة الشلّة');
cupButton.id='cupFlag';cupButton.type='button';cupButton.hidden=true;cupButton.onclick=()=>cupOpen();
document.body.append(cupPanel,cupButton);
let cupBusy=false,cupLen=3,cupSig='',cupAsk=false;
const cupName=g=>HUBG[g]?.[0]||'';
const cupNote=m=>{if($('cupMsg'))$('cupMsg').textContent=m};
const cupOrder=c=>c.ids.map((_,i)=>i).sort((a,b)=>c.totals[b]-c.totals[a]);
const cupRankAt=(c,i)=>1+c.totals.filter(v=>v>c.totals[i]).length;
function cupPromo(d){
 const c=d.cup10;
 return `<button class="cupPromo" onclick="cupOpen()"><span>♛</span><b>${c?.done?'نتيجة بطولة الشلّة':'بطولة الشلّة'}<small>${c?.done?'شوف التتويج وشارك البطاقة':'٣ أو ٥ محطات • قرعة وترتيب تراكمي'}</small></b><i>‹</i></button>`
}
function cupTable(c,latest){
 return `<div class="cpRows">${cupOrder(c).map((i,j)=>`<div style="--delay:${j*45}ms" class="${cupRankAt(c,i)===1?'cpTop':''}"><strong>${cupRankAt(c,i)}</strong><b>${esc(c.names[i])}</b><small>${latest?'+'+latest.add[i]:''}</small><em>${c.totals[i]}</em></div>`).join('')}</div>`
}
function cupRender(){
 const d=data;if(!d||!room)return;
 const c=d.cup10,host=d.host===me,n=cupMembers(d).length;
 const result=c&&!c.done&&cupIsEnd(d,c)?cupFinish(d,c):null;
 const board=result||c;
 const last=board?.history?.['g'+(board.index-1)];
 const heading=!c?'بطولة الشلّة':c.done?(c.tied.length===1?'ملك الشلّة':'أبطال الشلّة'):result?'نتيجة المحطة':c.index===c.legs?'جولة الحسم':cupName(cupGame(c));
 let body='';
 if(!c){
  body=`<p>كل محطة مباراة كاملة. بتلعبوا بنفس الغرفة، والقرعة بتختار ألعاب بتناسب عددكم.</p>
  <div class="cpLengths">${[3,5].map(x=>`<button data-cp="len${x}" aria-pressed="${cupLen===x}">${x} محطات</button>`).join('')}</div>
  <p>من الأول للثامن، النقاط بالترتيب</p><div class="cpPoints">${cupPoints.map(x=>`<span>${x}</span>`).join('')}</div>
  <p>المتعادلون بياخذوا نفس نقاط المركز. إذا تعادل المتصدرون بنهاية البطولة، منلعب مباراة إضافية بنقطة للحسم بين المتصدرين فقط. إذا ظل التعادل بيتشاركوا اللقب.</p>
  <p>المتصلين الآن <b>${n} / 8</b> • الأسماء بتثبت عند بدء البطولة.</p>
  ${host?'<button class="cpPrimary" data-cp="start">اسحب القرعة وابدأ</button>':'<p>المضيف ببدأ القرعة.</p>'}`
 }else{
  const won=c.done?c.tied.map(i=>esc(c.names[i])).join(' · '):'';
  const upcoming=result&&!result.done?cupGame(result):null;
  body=`${c.done?`<div class="cpWinners">♛<br>${won}</div>`:''}
  <div class="cpRoute">${board.games.map((g,i)=>`<span class="${i<c.index?'passed':i===c.index?'current':''}">${i<c.index?'✓':i===c.legs?'حسم':i+1} · ${cupName(g)}</span>`).join('')}</div>
  ${!c.done&&c.index===c.legs?`<p>الحسم بين ${c.tied.map(i=>esc(c.names[i])).join(' و ')}. الكل بيلعب وأفضل متصدّر بياخذ نقطة.</p>`:''}
  <h3>ترتيب البطولة</h3>${cupTable(board,last)}
  ${last?`<p>بالأخضر نقاط ${cupName(last.game)}${result?' قبل الاعتماد':''}.</p>`:''}
  ${board.index?`<details><summary>نتائج المحطات</summary>${Array.from({length:board.index},(_,i)=>{const u=board.history['g'+i];return `<h4>${i+1} · ${cupName(u.game)}</h4><p>${cupOrder(board).map(j=>esc(board.names[j])+' (+'+u.add[j]+')').join(' · ')}</p>`}).join('')}</details>`:''}
  ${c.done?'<button class="cpPrimary" data-cp="share">شارك بطاقة التتويج</button><button data-cp="save">نزّل البطاقة PNG</button>':result?(host?`<button class="cpPrimary" data-cp="advance">${upcoming?'اعتمد وانتقل إلى '+cupName(upcoming):'اعتمد النتيجة وتوّج الفائز'}</button>`:'<p>بانتظار المضيف يعتمد النتيجة.</p>'):'<button class="cpPrimary" data-cp="dismiss">ارجع للمباراة</button>'}
  ${host?(c.done?'<button data-cp="close">إنهاء البطولة والعودة للشلّة</button>':cupAsk?'<p>إلغاء البطولة بمسح ترتيبها وبيخلّي اللعبة الحالية مفتوحة.</p><button data-cp="cancel">تأكيد الإلغاء</button><button data-cp="keep">تراجع</button>':'<button class="cpCancel" data-cp="ask">إلغاء البطولة</button>'):''}`
 }
 cupPanel.innerHTML=`<section><header><strong dir="ltr">OXA / PARTY CUP</strong><button data-cp="dismiss" aria-label="إغلاق">×</button></header><h2>${heading}</h2>${body}<div role="status" id="cupMsg"></div></section>`;
 cupPanel.scrollTop=0
}
window.cupOpen=()=>{if(!room||!data)return;cupAsk=false;cupRender();if(!cupPanel.open)cupPanel.showModal()};
function cupSync(d){
 const c=d.cup10;
 if(!c){cupButton.hidden=true;if(cupSig&&cupPanel.open)cupPanel.close();cupSig='';if(cupPanel.open&&!cupBusy)cupRender();return}
 const end=cupIsEnd(d,c);
 cupButton.hidden=!!c.done;cupButton.textContent=end?'♛ النتيجة':'♛ '+(c.index===c.legs?'حسم':(c.index+1)+' / '+c.legs);
 cupButton.classList.toggle('earned',end);
 const sig=[c.id,c.index,c.done,end,d.host,hubLive(d)].join('|');
 if(sig===cupSig)return;
 cupSig=sig;
 if(cupPanel.open)cupPanel.close();
 if(c.done||end)setTimeout(()=>{if(room&&cupSig===sig&&!window.__leaving)cupOpen()},c.done?350:1800);
 else if(c.index===0||c.index===c.legs)setTimeout(()=>{if(room&&cupSig===sig&&!window.__leaving&&!hubLive(data)&&!cupPanel.open)cupOpen()},1750)
}
cupPanel.oncancel=e=>{if(cupBusy)e.preventDefault()};
cupPanel.onclick=async e=>{
 if(cupBusy)return;
 const a=e.target.closest('[data-cp]')?.dataset.cp;
 if(e.target===cupPanel||a==='dismiss')return cupPanel.close();
 if(!a)return;
 if(a==='len3'||a==='len5'){cupLen=+a.slice(-1);return cupRender()}
 if(a==='ask'||a==='keep'){cupAsk=a==='ask';return cupRender()}
 if(a==='save'||a==='share')return cupCard(data.cup10,a==='share');
 if(data.host!==me||!room)return;
 const current=data.cup10,expected={id:current?.id||'',index:current?.index||0};
 const proposal=a==='start'?cupNew(data,cupLen):null;
 if(a==='start'&&(!proposal||Object.values(data.players).some(p=>p?.off)))return cupNote('لازم يكون بالغرفة ٢ إلى ٨ لاعبين وكلهم متصلين.');
 cupBusy=true;cupNote('جاري حفظ البطولة…');
 try{
  const response=await runTransaction(R(),raw=>cupMutation(raw,me,a,expected,proposal),{applyLocally:false});
  if(!response.committed)return cupNote('تغيّرت حالة الغرفة. تأكد إن أعضاء الشلّة كلهم متصلين وجرّب مجدداً.');
  cupPanel.close()
 }catch(err){console.warn('Party Cup',err);cupNote(isPerm(err)?'قاعدة البيانات رفضت حفظ البطولة. تأكد من صلاحيات المضيف.':'ما تم الحفظ. تحقق من اتصالك وجرّب مرة ثانية.')}
 finally{cupBusy=false}
};
async function cupCard(c,share){
 if(!c?.done)return;
 const cv=document.createElement('canvas');cv.width=1080;cv.height=1350;
 const ctx=cv.getContext('2d'),fill=ctx.createLinearGradient(0,0,1080,1350);
 fill.addColorStop(0,'#0d4963');fill.addColorStop(.52,'#081931');fill.addColorStop(1,'#070f20');
 ctx.fillStyle=fill;ctx.fillRect(0,0,1080,1350);
 const label=(t,x,y,s,color,w=950)=>{ctx.fillStyle=color;ctx.font='800 '+s+'px OxaD, sans-serif';ctx.textAlign='center';ctx.fillText(t,x,y,w)};
 label('OXA   /   PARTY CUP',540,115,50,'#7bf8ff');
 label(c.tied.length===1?'ملك الشلّة':'أبطال الشلّة',540,224,78,'#ffcf68');
 label(c.tied.map(i=>c.names[i]).join(' · '),540,320,60,'white');
 const spacing=c.ids.length>6?73:c.ids.length>4?87:108;
 cupOrder(c).forEach((i,j)=>{const y=370+j*spacing,h=spacing-9;
 ctx.fillStyle=cupRankAt(c,i)===1?'#795124':'#133351';ctx.beginPath();ctx.roundRect(72,y,936,h,16);ctx.fill();
 const base=y+h*.5+15;
 label(cupRankAt(c,i),929,base,40,'#ffe69b');label(c.names[i],560,base,39,'#fff',570);label(c.totals[i],182,base,43,'#89fbf2')});
 const y0=370+c.ids.length*spacing,step=Math.min(82,(1210-y0-65)/c.index);
 label('الفائز بكل محطة',540,y0+47,33,'#81dfef');
 for(let j=0;j<c.index;j++){
  const row=c.history['g'+j],y=y0+51+step*(j+1);
  ctx.fillStyle='#17415a';ctx.fillRect(90,y-step+8,900,2);
  const names=c.names.filter((_,k)=>row.places[k]===1).join(' · ');
  label(cupName(row.game),805,y-4,Math.min(32,step*.64),'#c2eaff',330);
  label(names,346,y-4,Math.min(31,step*.65),'#ffdb97',470)
 }
 label('عدد المحطات  '+c.index+'     •     عدد اللاعبين  '+c.ids.length,540,1280,36,'#a1dbe8');
 const blob=await new Promise(ok=>cv.toBlob(ok,'image/png'));if(!blob)return cupNote('تعذر تجهيز الصورة.');
 const title='OXA-Party-Cup.png';
 if(share&&navigator.share&&typeof File==='function'){
  const files=[new File([blob],title,{type:'image/png'})];
  try{if(navigator.canShare?.({files})){await navigator.share({files,title:'بطولة الشلّة'});return}}catch(err){if(err.name==='AbortError')return}
 }
 const link=document.createElement('a');link.download=title;link.href=URL.createObjectURL(blob);link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}

const crewReady=p=>isLive(p)&&Number(p.ready91)>now()-120000&&Number(p.ready91)<=now()+3000;
let readyBusy=false;
window.crewReadyToggle=async()=>{
 if(readyBusy||data?.type!=='hub'||!room)return;
 readyBusy=true;const ref91=R('players/'+me+'/ready91');
 try{await set(ref91,crewReady(data.players[me])?null:now())}
 catch{toast('تعذر حفظ الجاهزية. تقدروا تكملوا اللعب بدونها.')}
 finally{readyBusy=false}
};
let crewExpiry=0;
function crewClock(d){
 clearTimeout(crewExpiry);
 const due=Object.values(d.players||{}).filter(crewReady).map(p=>Number(p.ready91)+120000-now());
 if(due.length)crewExpiry=setTimeout(()=>{if(data?.type==='hub'&&$('crewStrip')){$('crewStrip').innerHTML=crewStrip(data);crewClock(data)}},Math.max(50,Math.min(...due)+60))
}
function crewDance(id){
 const player=[...document.querySelectorAll('[data-cid]')].find(el=>el.dataset.cid===id);
 if(player){player.classList.remove('cheer');void player.offsetWidth;player.classList.add('cheer')}
}
window.lbPick=(k,dir)=>{if(!LBG[k]||k===lbG)return;const a=LBK.indexOf(lbG),b=LBK.indexOf(k);dir??=b>a?1:-1;lbG=k;try{localStorage.setItem('oxa_lb_g',k)}catch(e){}lbHome();const st=document.querySelector('#lbHome .ar-game');st.style.setProperty('--fx',(lbL==='en'?1:-1)*dir*70+'px');st.classList.add('go');lbFx('sel')};
window.lbStep=n=>lbPick(LBK[(LBK.indexOf(lbG)+n+LBK.length)%LBK.length],n);
{const H=$('lbHome');let x0=null,y0=0,mv=false;H.addEventListener('pointerdown',e=>{if(!e.target.closest('.ar-game'))return;x0=e.clientX;y0=e.clientY;mv=false},{passive:true});
 H.addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)){mv=true;lbStep((dx<0)===(lbL==='en')?1:-1)}});H.addEventListener('pointercancel',()=>x0=null);
 H.addEventListener('click',e=>{if(mv){mv=false;e.stopPropagation();e.preventDefault()}},true);
 document.addEventListener('keydown',e=>{if(document.body.classList.contains('inroom')||o5Page!=='home'||document.querySelector('dialog[open]')||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)||document.body.classList.contains('o8-open')||$('m3h')||$('dfMenu'))return;if(e.key==='ArrowLeft'||e.key==='ArrowRight')lbStep((e.key==='ArrowRight')===(lbL==='en')?1:-1);else if(e.key==='Enter'&&document.activeElement===document.body)lbPlay()})}
/* ---- كل الألعاب ---- */
window.lbCatGo=k=>{lbCat=k;lbGames()};
/* ---- لوحة اللعبة ---- */
const lbP=document.createElement('dialog');lbP.id='lbP';document.body.append(lbP);const lbS=document.createElement('dialog');lbS.id='lbS';document.body.append(lbS);
let lbPK=null;const lbHowBack=()=>{const h=$('homeGames'),o=document.querySelector('.arc-how');if(h&&o&&h.closest('#lbP'))o.append(h)};
for(const d of[lbP,lbS]){d.addEventListener('click',e=>{if(e.target===d)d.close()});d.addEventListener('close',()=>{lbHowBack();d.innerHTML=''})}
const lbStat=k=>{const s=ldS(),c=s.v3Career||{};if(k==='sn'){const b=+localStorage.getItem('m3_best')||0;return b?[[lbNum(b),`${lt('day')} (${lt('jd')})`]]:[]}
 if(k==='cold'){let o={};try{o=JSON.parse(localStorage.getItem('oxa8-cold-best')||'{}')}catch(e){}const n=Object.keys(o).length;return n?[[lbFr(n,CASES.length),lt('solved')]]:[]}
 if(k==='hub')return[];
 if(k==='pt'||k==='st'){const rec=s.solo?.[k],night=Number(localStorage.oxa_night_time);return !rec?[]:[[rec.n,tx('محاولات مكتملة','Runs')],[rec.w,tx(k==='pt'?'نجاة':'أيام رابحة',k==='pt'?'Escapes':'Profitable days')],...(k==='pt'&&night?[[night,tx('أسرع هروب بالثواني','Best seconds')]]:[])]}
 const L=Object.entries(c).filter(([g])=>lbKey(g)===k||(k==='jb'&&g==='cold')).map(x=>x[1]);if(!L.length)return[];const S=f=>L.reduce((a,x)=>a+(+x[f]||0),0);return[[lbNum(S('played')),lt('played')],[lbNum(S('wins')),lt('won')],[lbNum(Math.max(...L.map(x=>+x.best||0))),lt('best')]]};
const lbMode=(k,m,ic,t,s,cls='')=>`<button type="button" class="${cls}" data-m="${m}" onclick="lbRun('${k}','${m}')">${LI(LIC[ic])}<span><b>${t}</b><small>${s}</small></span><u>${LI(LIC.play)}</u></button>`;
window.lbOpen=k=>{const g=LBG[k];if(!g)return;if(lbP.open)lbP.close();lbPK=k;lbP.dir=lbDir();lbP.style.cssText=lbR(k);lbP.setAttribute('aria-label',gN(k));const st=lbStat(k),pb=g.pub&&$(g.pub),sT=g.soloT?(lbL==='en'?g.soloT.slice(2):g.soloT):[lt('solo'),lt('soloS')],en=lbL==='en';
 lbP.innerHTML=`<div class="hd"><button type="button" class="lb-x" aria-label="${lt('close')}" onclick="this.closest('dialog').close();">${LI(LIC.x)}</button><img alt="" src="${LBA[k]}"></div><div class="bd"><span class="lb-ch" style="--lbg:255,255,255">${LI(LIC.pp)}<span class="lb-n" dir="ltr">${g.p}</span></span><h2>${gN(k)}</h2><p>${gD(k)}</p>${st.length?`<div class="sts">${st.map(([v,l])=>`<div><b>${v}</b>${l}</div>`).join('')}</div>`:''}${lbName()?'':`<label class="lb-nm">${lt('name')}<input id="lbNm" maxlength="15" autocomplete="nickname" placeholder="${lt('nameP')}"></label><button type="button" class="oxGuest" onclick="oxGuest()">${tx('اختَر لي اسم ضيف','Suggest guest name')}</button>`}<div class="lb-md">${g.go?lbMode(k,'go','play',lt('play'),['st','pt','an'].includes(k)?(en?'Solo, saved on this device':'لحالك، والحفظ على جهازك'):en?'Solo, partners or war':'لحالك، شراكة، أو حرب مطاعم','m1'):''}${g.go?'':ptModes(k,g,sT)}</div>${pb&&!room?`<label class="lb-tg"><span>${lt('pub')}<small>${lt('pubS')}</small></span><input type="checkbox" role="switch" ${pb.checked?'checked':''} onchange="document.getElementById('${g.pub}').checked=this.checked"></label>`:''}<div id="lbHow"></div></div>`;
 const lbBd=lbP.querySelector('.bd');if(lbBd){const i=document.createElement('div');i.className='active-fit';i.innerHTML=skFig(skIx(AV),44)+'<b>'+tx('شخصيتك · ','Playing as · ')+skName(skIx(AV))+'</b>';lbBd.querySelector('p')?.after(i)}
 if(g.how&&$('homeGames'))$('lbHow').append($('homeGames'));lbP.showModal();lbP.scrollTop=0;lbFx('open');lbP.querySelector(lbName()?'.m1':'#lbNm')?.focus({preventScroll:true,focusVisible:false})};
// Direct entry. Only the existing joinRoom routine can write membership.
const entry=document.createElement('dialog');
entry.id='oxEntry';
entry.setAttribute('aria-labelledby','oxHeading');
document.body.append(entry);
const tx=(ar,en)=>lbL==='en'?en:ar;
function saveNickname(value){
 const p=$('playerName');
 p.value=value.trim().slice(0,15);
 try{localStorage.setItem('jb_name',p.value)}catch{}
 for(const type of ['input','change'])p.dispatchEvent(new Event(type,{bubbles:true}));
}
function suggestGuest(input){
 input.value=tx('ضيف','Guest')+' '+Math.floor(1000+Math.random()*9000);
 input.dispatchEvent(new Event('input',{bubbles:true}));
}
window.oxGuest=()=>{suggestGuest($('lbNm'));lbP.querySelector('.m1')?.focus()};
const codeFrom=OxaRelay.code;
window.oxEntryOpen=(initial='',draft='')=>{
 if(joiningRoom||room||entry.open)return;
 entry.dir=lbDir();
 entry.innerHTML=`<form>
 <button type="button" class="oxClose" aria-label="${lt('close')}">×</button>
 <strong dir="ltr">OXA &nbsp; / &nbsp; PARTY</strong>
 <h2 id="oxHeading">${tx('انضم للشلّة','Join your party')}</h2>
 <label for="oxPin">${tx('كود الغرفة أو رابط الدعوة','Room code or invite link')}</label>
 <input id="oxPin" inputmode="numeric" autocomplete="off" dir="ltr" placeholder="– – – –" aria-describedby="oxNote">
 <div class="oxLine"><label for="oxNick">${lt('name')}</label><button type="button" id="oxRandom">${tx('اسم ضيف','Guest name')}</button></div>
 <input id="oxNick" maxlength="15" autocomplete="nickname" placeholder="${lt('nameP')}">
 <div role="status" id="oxNote"></div>
 <button id="oxSubmit">${tx('ادخل الغرفة','Join room')}</button>
 <button type="button" id="oxPublic">${tx('تصفّح الغرف العامة','Browse public rooms')}</button>
 </form>`;
 const pin=$('oxPin'),nick=$('oxNick'),note=$('oxNote'),form=entry.querySelector('form');
 nick.value=draft||lbName();pin.value=codeFrom(initial);
 pin.oninput=()=>{const n=codeFrom(pin.value);if(n&&/^\d{0,4}$/.test(n))pin.value=n;note.textContent=''};
 $('oxRandom').onclick=()=>{suggestGuest(nick);note.textContent='';(pin.value?$('oxSubmit'):pin).focus()};
 $('oxPublic').onclick=()=>{if(nick.value.trim())saveNickname(nick.value);entry.close();arcGo('arcJoin',true)};
 entry.querySelector('.oxClose').onclick=()=>entry.close();
 form.onsubmit=async e=>{
  e.preventDefault();if(joiningRoom)return;
  const code=codeFrom(pin.value);
  if(!/^\d{4}$/.test(code)){note.textContent=tx('تأكد إن الكود من ٤ أرقام.','Enter a four-digit code.');pin.focus();return}
  if(!nick.value.trim())suggestGuest(nick);
  saveNickname(nick.value);$('joinCodeInput').value=pin.value=code;
  note.textContent=tx('جاري التحقق من الغرفة…','Checking room…');
  const lock=v=>Array.from(form.elements).forEach(el=>el.disabled=v);
  lock(true);
  try{await window.joinRoom()}finally{lock(false)}
 };
 entry.showModal();lbFx('open');(pin.value?(nick.value?$('oxSubmit'):nick):pin).focus();
};
entry.oncancel=e=>{if(joiningRoom)e.preventDefault()};
entry.onclick=e=>{if(e.target===entry&&!joiningRoom)entry.close()};
let partySize=3;
window.oxFit=()=>{
 if(entry.open||room)return;
 entry.dir=lbDir();
 entry.innerHTML=`<form method="dialog"><button class="oxClose" aria-label="${lt('close')}">×</button>
 <strong dir="ltr">OXA &nbsp; / &nbsp; MATCH</strong>
 <h2 id="oxHeading">${tx('كم واحد رح يلعب؟','How many players?')}</h2>
 <div id="oxCounts">${Array.from({length:16},(_,i)=>`<button type="button" data-size="${i+1}">${i+1}</button>`).join('')}</div>
 <div id="oxChoices"></div></form>`;
 const refresh=()=>{
  entry.querySelectorAll('[data-size]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.size)===partySize));
  $('oxChoices').innerHTML=LBK.filter(k=>{
   const g=LBG[k],[lo,hi]=g.p.split('-').map(Number);
   return k!=='hub'&&(partySize===1?!!(g.solo||g.go):partySize>=lo&&partySize<=hi)
  }).map(k=>`<button type="button" data-fit="${k}"><img alt="" src="${LBA[k]}"><b>${gN(k)}</b><small dir="ltr">${partySize===1?tx('فردي','Solo'):LBG[k].p}</small></button>`).join('');
 };
 entry.querySelector('form').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.size){partySize=Number(b.dataset.size);refresh();lbFx('sel')}
  if(b.dataset.fit){const k=b.dataset.fit;entry.close();lbPick(k);lbOpen(k);if(partySize===1){const s=lbP.querySelector('[data-m=solo]');if(s)s.parentElement.prepend(s)}}
 };
 refresh();entry.showModal();entry.scrollTop=0;lbFx('open')
};

function lbTake(){const i=$('lbNm');if(!i)return true;const v=i.value.trim();if(!v){i.closest('label').classList.remove('er');void i.offsetWidth;i.closest('label').classList.add('er');i.focus();return false}const p=$('playerName');p.value=v;try{localStorage.setItem('jb_name',v)}catch(e){}p.dispatchEvent(new Event('input',{bubbles:true}));p.dispatchEvent(new Event('change',{bubbles:true}));return true}
function lbSplash(k){if(!lbMotion())return;document.getElementById('lbGo')?.remove();const o=document.createElement('div');o.id='lbGo';o.setAttribute('aria-hidden','true');o.style.cssText=lbR(k);o.innerHTML=`<img alt="" src="${LBA[k]}">`;document.body.append(o);setTimeout(()=>o.remove(),870)}
window.lbRun=(k,m)=>{const g=LBG[k];if(!g)return;const draft=$('lbNm')?.value;if(m!=='code'&&!lbTake())return;if(lbP.open)lbP.close();if(k!==lbG){lbG=k;try{localStorage.setItem('oxa_lb_g',k)}catch(e){}lbHome()}if(m==='code')return oxEntryOpen('',draft);if((m==='solo'||k==='sn')&&room)return ptOut(()=>lbRun(k,m));if(!g[m])return ptMode(k,m);lbFx('go');lbSplash(k);return g[m]()};
/* ---- الإعدادات ---- */
window.lbSet=()=>{lbS.dir=lbDir();lbS.setAttribute('aria-label',lt('set'));const tg=(id,t,s,on)=>`<label class="lb-tg"><span>${lt(t)}${s?`<small>${lt(s)}</small>`:''}</span><input type="checkbox" role="switch" data-s="${id}" ${on?'checked':''}></label>`;
 lbS.innerHTML=`<button type="button" class="lb-x" aria-label="${lt('close')}" onclick="this.closest('dialog').close()">${LI(LIC.x)}</button><h2>${lt('set')}</h2>${tg('snd','snd','sndS',!mute)}${tg('mus','mus','',!window.__oxaNoMusic)}${tg('fx','fxs','fxsS',localStorage.getItem('oxa_fx')!=='0')}${document.fullscreenEnabled?tg('full','full','',!!document.fullscreenElement):''}<div class="lb-tg" style="cursor:default;border-top:1px solid #123a52"><span>${lt('lang')}<small>${lt('langS')}</small></span><div class="lng"><button type="button" class="${lbL==='ar'?'on':''}" onclick="lbLang('ar')">عربي</button><button type="button" class="${lbL==='en'?'on':''}" onclick="lbLang('en')">English</button></div></div>${L3.ui()}`;if(!lbS.open){lbS.showModal();lbFx('open')}};
lbS.addEventListener('change',e=>{const k=e.target.dataset.s,v=e.target.checked;if(k==='snd'){if(v===mute)toggleMute()}else if(k==='mus'){window.__oxaNoMusic=!v;localStorage.setItem('oxa_music',v?'1':'0')}else if(k==='fx'){localStorage.setItem('oxa_fx',v?'1':'0');lbStill()}else if(k==='full')(v?document.documentElement.requestFullscreen():document.exitFullscreen()).catch(()=>{e.target.checked=!v})});
window.lbLang=l=>{lbL=l;localStorage.setItem('oxa_lang',l);lbAll();lbSet()};
/* ---- الدوك ---- */
function lbNav(){const s=ldS(),R=sxReady(s),m=(($('friendTop')?.textContent||'').match(/\((\d+)\)/)||[])[1]||0;O5NAV.dir=lbDir();O5NAV.querySelectorAll('button').forEach(b=>{const p=b.dataset.page;b.querySelector('span').textContent=lt({home:'home',friends:'friends',games:'gamesN',shop:'shopN',me:'meN'}[p]);let d=b.querySelector('.lb-bd');const v=p==='friends'?+m:0;if(v){if(!d){d=document.createElement('i');d.className='lb-bd';b.append(d)}d.textContent=v}else d?.remove()})}
/* فتح مستوى جديد: بيطلع مرة وحدة لما ترجع للوبي */
function lbLevelUp(){const lv=LVL(ldS()).lv,k='oxa_lb_lv',old=+localStorage.getItem(k)||0;if(old===lv)return;localStorage.setItem(k,lv);if(!old||lv<old||document.querySelector('dialog[open]'))return;let d=$('lbUp');if(!d){d=document.createElement('dialog');d.id='lbUp';document.body.append(d)}d.dir=lbDir();d.innerHTML=`<div class="b">${lvBadge(lv,96)}</div><div class="cheer">${crewFigure(AV,210)}</div><h2>${lt('up')}</h2><p>${lt('upP')} ${lbNum(lv)}</p><button type="button" class="lb-play" style="width:100%" onclick="this.closest('dialog').close();sxOpen('lv')">${lt('rew')}</button><button type="button" class="lb-sub" style="width:100%;margin-top:12px" onclick="this.closest('dialog').close()">${lt('ok')}</button>`;d.showModal();fx('win',[60,40,60]);if(lbMotion())try{confetti()}catch(e){}}
function lbAll(){try{for(const i of['lbHud','lbHome','lbGames','lbMe'])$(i).dir=lbDir();lbHud();lbNav();lbHome();if(o5Page==='games')lbGames();if(o5Page==='me')lbMe();if(o5Page==='shop')shopR()}catch(e){console.error('OXA lobby',e)}}
const lbDash=homeDash;homeDash=function(){lbDash();if(!document.body.classList.contains('inroom'))lbAll()};
const lbChip=chipR;chipR=function(){lbChip();if(!document.body.classList.contains('inroom'))lbAll()};
