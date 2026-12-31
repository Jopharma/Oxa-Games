/* ===== الشلّة: لوبي واحد. الغرفة هي نفس الشاشة الرئيسية، و«العب» بتدخّل الكل عالقيم دغري ===== */
const PTM={kd:[2,3],jb:[3,8],cold:[3,8],fl:[2,6],fb:[2,8],df:[2,8]},PT4=['kd','fl','fb','df'];
Object.assign(LIC,{out:'<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/>',glob:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',crown:'<path d="M4 18V7l4.500 4L12 5l3.500 6L20 7v11Z"/>',link:'<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14.500a4.500 4.500 0 0 0 8 0M9 9.500h.01M15 9.500h.01" stroke-width="2.600"/>'});
window.ptWait=d=>{const t=d.type;if(t==='hub')return true;if(PT4.includes(t))return['lobby',undefined].includes(d[t]?.ph);return d.state==='lobby'};
const ptG=d=>d.coldOnly?'cold':hubNow(d)||lbG,ptAll=d=>Object.entries(d?.players||{}).filter(([,p])=>p?.name),ptMin=k=>PTM[k]?.[0]||1;
let ptIn=false,ptSee='',ptPend='',ptT=0,ptQ=null,ptAuto=0,ptBusy=false,ptEm=false,ptNu=0;const ptSent=new Set();
window.ptOn=()=>!!(room&&data&&ptIn);
const ptHas=id=>!!(room&&data?.players?.[id]?.name),ptHost=()=>!!data&&data.host===me,ptCup=d=>d?.cup10&&!d.cup10.done;
const ptUp=u=>update(R(),u).catch(e=>toast(netErr(e)));
function ptName(){if(lbName())return;suggestGuest($('playerName'));try{localStorage.setItem('jb_name',lbName())}catch(e){}toast(tx('سميناك ','Your name is ')+lbName()+tx('، وبتقدر تغيّره من ملفك','. Change it in your profile'))}
/* ---- فتح الشلّة ---- */
async function ptMake(k,o={}){if(room)return true;if(ptBusy||opening111||joiningRoom)return false;ptName();ptBusy=true;opening111=true;
 try{if(!await ensureAuth()){toast(AUTHMSG);return false}const c=await freeCode(),g=k==='cold'?'jb':k in HUBG?k:'df';
  const d={host:me,pub:!!o.pub,hub:1,state:'lobby',rd:0,players:{[me]:{...fbProfile(lbName()),kv:3}}};
  if(g!=='jb')Object.assign(d,{vt:g,[g]:hubNew(g)});else Object.assign(d,k==='cold'?{mode:'custom',sel:['cold'],coldOnly:true,n:3,game:'cold'}:{mode:'rand',n:5,game:'ending'});
  if(o.seek)d.pty={s:now(),p:1};
  await putRoom(c,d);if(o.ok&&!o.ok())return void await set(ref(db,'rooms/'+c),null).catch(()=>{});
  listen(c);for(let i=0;i<40&&!data;i++)await OxaRelay.delay(100);return !!data
 }catch(e){toast(netErr(e));return false}finally{ptBusy=false;opening111=false;lbHome()}}
const ptPub=k=>!!$(LBG[k]?.pub)?.checked;
for(const [f,k] of [['createRoom','jb'],['createKD','kd'],['createFL','fl'],['createFB','fb'],['createDF','df'],['o8ColdCreate','cold'],['createHub','']])window[f]=async()=>{if(document.body.classList.contains('o8-open'))O8close();const g=k||(PTM[lbG]?lbG:'df');if(await ptMake(g,{pub:ptPub(g)}))o5Set('home')};
/* طلوع بدون إعادة تحميل */
window.ptLeave=async quiet=>{if(!room)return;const n=ptAll(data).length;if(!quiet&&n>1&&!confirm(tx('بدك تطلع من الشلّة؟','Leave the party?')))return false;
 ptQ=null;ptAuto=0;ptSent.clear();await leave(true);ptIn=false;ptSee='';if(arnD.open)arnD.close();lbAll();return true};
const ptOut=async f=>{if(ptAll(data).length>1&&!confirm(tx('هاي لعبة لحالك. بتطلع من الشلّة؟','This one is solo. Leave the party?')))return;if(await ptLeave(1)!==false)f()};
/* ---- كل تحديث للغرفة ---- */
window.ptSnap=d=>{
 if(!ptWait(d)){if(ptIn||ptR!==room){ptR=room;ptIn=false;ptAuto=0;ptQ=null;clearTimeout(ptT);ptPend=ptSee='';ptShut();crewVS(d)}return false}
 const mine=d.players[me],back=!ptIn||ptR!==room;
 if(back){ptR=room;ptIn=true;ptSee='';ptOld=null;ptNu=d.pty?.nu||0;kdKey=flKey=fbKey=dfKey=hubKey='';
  if(document.body.classList.contains('inroom')){try{KX.hide();FLV.hide();N1V.hide();if(DFG.on)DFG.close()}catch(e){console.warn('OXA back',e)}document.querySelectorAll('.intro,#ffOv').forEach(e=>e.remove());$('skipBtn').classList.add('hidden');show('home');o5Set('home')}musicSet('lobby')}
 /* شكلك تغيّر من الخزانة؟ بيوصل للشلّة */
 const p=fbProfile(mine.name),u={};for(const k of['av','fr','np','ti'])if(JSON.stringify(mine[k]||'')!==JSON.stringify(p[k]||''))u[k]=p[k];
 const g=ptG(d);if(g==='df'&&(mine.dsk||'')!==(dfSkin()||''))u.dsk=dfSkin()||null;if(Object.keys(u).length)update(R('players/'+me),u).catch(()=>{});
 if(g==='df')K3.load().catch(()=>{});if(g==='kd')window.K2?.load?.()?.catch?.(()=>{});
 if(ptOld)for(const [i,x] of ptAll(d))if(!ptOld[i]&&i!==me){toast(x.name+tx(' دخل عالشلّة',' joined'));lbFx('open')}
 ptOld=Object.fromEntries(ptAll(d));for(const i of ptSent)if(ptOld[i])ptSent.delete(i);
 if(d.pty?.nu&&d.pty.nu!==ptNu){ptNu=d.pty.nu;if(d.host!==me&&!mine.rdy){toast(tx('المضيف بيستنّاك. اكبس «جاهز»','The host is waiting. Tap Ready'));fx('vote',[60,40,60])}}
 if(ptPend===g)ptPend='';if(!ptSee&&!ptPend&&lbG!==g&&LBK.includes(g)){lbG=g;try{localStorage.setItem('oxa_lb_g',g)}catch(e){}}
 if(ptAuto&&d.host===me&&ptIdle(d).length===0){ptAuto=0;setTimeout(ptGo,60)}
 if(arnD.open){const k=arnD.dataset.k;if(k==='inv')ptSheet();if(k==='opt')ptOpt();if(k==='mem')arnD.close()}
 lbHome();return true};
let ptR='',ptOld=null;
function ptShut(){for(const e of document.querySelectorAll('dialog[open]'))if(e.id!=='cupPanel')e.close();$('dfMenu')?.remove();if(document.body.classList.contains('o8-open'))O8close()}
const ptIdle=d=>ptAll(d).filter(([i,p])=>i!==d.host&&!p.off&&!p.rdy);
/* رجوع بعد المباراة: نفس الشلّة ونفس اللعبة */
window.ptBack=()=>{const d=data,t=d?.type;if(!d||d.host!==me)return;if(t==='kd')return kdLobby();if(t==='fl')return flLobby();if(t==='fb')return fbLobby();if(t==='df')return update(R(),{'df/ph':'lobby','df/b':null});return backToLobby()};
/* ---- البدء ---- */
async function ptGo(){const d=data;if(!d||d.host!==me||!ptWait(d)||ptBusy)return;const k=ptG(d),n=liveN(d.players);
 if(n<(k==='df'?1:ptMin(k))||(PTM[k]&&!hubNow(d)))return;ptBusy=true;ptAuto=0;ptQ=null;
 const u={pty:null};if(d.pty?.p)u.pub=false;for(const [i] of ptAll(d)){u[`players/${i}/rdy`]=null;u[`players/${i}/hv`]=null}
 try{await update(R(),u);lbFx('go');const r=k==='kd'?kdGo():k==='fl'?flGo():k==='fb'?fbGo():k==='df'?dfGo():begin(1);await r}catch(e){toast(netErr(e))}finally{ptBusy=false}}
window.lbPlay=async()=>{const k=lbG,g=LBG[k];ptName();if(g.go)return lbRun(k,'go');
 if(ptQ&&!room){ptQ=null;return lbHome()}
 if(!room)return ptSeek(k);const d=data;if(!d||ptBusy)return;
 if(d.host!==me){if(k!==ptG(d)){lbFx('sel');fx('vote',[20]);ptSee='';lbG=ptG(d);toast(tx('وصل اقتراحك للمضيف','Sent to the host'));return set(R('players/'+me+'/hv'),k).catch(e=>toast(netErr(e)))}
  lbFx('sel');return set(R('players/'+me+'/rdy'),d.players[me].rdy?null:1).catch(e=>toast(netErr(e)))}
 if(ptCup(d)&&!hubNow(d))return cupOpen();
 if(ptPend||k!==ptG(d)||!hubNow(d)){clearTimeout(ptT);ptPend='';await hubGo(k);for(let i=0;i<25&&data&&(ptG(data)!==k||!hubNow(data));i++)await OxaRelay.delay(80);if(ptOn()&&hubNow(data)&&ptG(data)===k&&lbG===k)return lbPlay();return}
 if(d.pty?.s)return ptStop();
 if(liveN(d.players)<ptMin(k)){if(ptCup(d))return toast(tx('ناقصكم لاعبين','Not enough players'));return ptSeekOn()}
 if(ptIdle(d).length&&!ptAuto&&!ptCup(d)){ptAuto=1;lbHome();return ptUp({'pty/nu':now()})}
 ptAuto=0;return ptGo()};
/* ---- اختيار اللعبة: المضيف بيبدّلها للكل، والضيف بيتفرج وبيقترح ---- */
{const pick=window.lbPick;window.lbPick=(k,dir)=>{if(!LBK.includes(k)||k===lbG)return;pick(k,dir);if(!room||!data){if(ptQ)ptQ=null;return}
 const same=k===ptG(data);ptSee=same?'':k;clearTimeout(ptT);ptPend='';if(data.host===me&&PTM[k]&&!same&&!ptCup(data)){ptPend=k;ptSee='';ptT=setTimeout(()=>{ptPend=k;hubGo(k).finally(()=>{setTimeout(()=>{if(ptPend===k){ptPend='';lbHome()}},1500)})},450)}lbHome()}}
window.ptTake=k=>{if(!ptHost()||!PTM[k])return;const u={};for(const [i,p] of ptAll(data))if(p.hv===k)u[`players/${i}/hv`]=null;ptUp(u);if(k===lbG&&k===ptG(data))return lbHome();lbPick(k)};
/* لوحة اللعبة: العب، مع أصحابك، لحالك، بالكود */
const ptBt=(k,m,ic,t,s,c='')=>lbMode(k,m,ic,t,s,c);
function ptModes(k,g,sT){if(room&&data)return ptHost()?ptBt(k,'pick','play',tx('اختارها للشلّة','Pick for the party'),tx('بتتبدل عند الكل','Changes for everyone'),'m1'):ptBt(k,'pick','up',tx('اقترحها','Suggest it'),tx('المضيف بيختار','The host decides'),'m1');
 return ptBt(k,'seek','play',tx('العب','Play'),tx('بندوّرلك على لاعبين وبتدخلوا دغري','We find players and you go straight in'),'m1')+ptBt(k,'room','pp',tx('مع أصحابك','With friends')+` <span class="lb-n" dir="ltr" style="font-size:14px">${g.rp||g.p}</span>`,tx('بيدخلوا معك عاللوبي','They join your lobby'))+(g.solo?lbMode(k,'solo',g.soloT?'med':'bot',...sT):'')+lbMode(k,'code','key',lt('code'),lt('codeS'))}
const ptMode=(k,m)=>{o5Set('home');if(m==='pick'){if(k!==lbG)lbPick(k);if(!ptHost()&&k!==ptG(data))lbPlay();return}if(m==='seek')return ptSeek(k)};
for(const k of Object.keys(PTM))LBG[k].room=async()=>{if(await ptMake(k,{pub:ptPub(k)})){o5Set('home');ptSheet()}};
/* ---- البحث عن لاعبين ---- */
const ptList=async(k,not)=>Object.values((await get(ref(db,'publicRooms'))).val()||{}).filter(r=>r&&/^\d{4}$/.test(String(r.code))&&String(r.code)!==String(not||'')&&(r.g||pubK(r))===k&&r.cnt<r.mx&&now()-(r.ts||0)<150000);
async function ptJoin(c){$('joinCodeInput').value=c;await joinRoom();for(let i=0;i<20&&room&&!data;i++)await OxaRelay.delay(100);return!!room}
async function ptSeek(k){if(room||ptQ||!PTM[k])return;ptName();const q=ptQ={k,t:Date.now()};o5Set('home');lbFx('go');lbHome();
 try{if(!await ensureAuth()){toast(AUTHMSG);return}
  const L=(await ptList(k)).sort((a,b)=>(b.sk||0)-(a.sk||0)||b.cnt-a.cnt).slice(0,3);
  for(const r of L){if(ptQ!==q)return;const w=toast;if(await ptJoin(String(r.code)))return}
  if(ptQ===q)await ptMake(k,{pub:true,seek:true,ok:()=>ptQ===q})
 }catch(e){toast(netErr(e))}finally{if(!room&&ptQ===q){ptQ=null}lbHome()}}
const ptSeekOn=()=>{ptQ={k:lbG,t:Date.now()};return ptUp({pub:true,'pty/s':now(),'pty/p':data.pub&&!data.pty?.p?null:1,'pty/go':null})};
window.ptStop=()=>{ptQ=null;const d=data;if(!d||d.host!==me)return;return ptUp({pty:null,...(d.pty?.p?{pub:false}:{})})};
window.ptBots=async()=>{const k=lbG;if(k==='df')return ptGo();await ptLeave(1);LBG[k].solo?.()};
/* المضيف بيدير العدّاد: وصل العدد؟ ٦ ثواني وبتبلش. دفشة بتكمّل بلاعبين كمبيوتر */
let ptP=0,ptTk=false;
setInterval(async()=>{const d=data;if(!ptOn()||!d.pty?.s){if(ptQ&&!room)ptClock();return}ptClock();if(d.host!==me||ptTk||ptBusy||ptPend||!relay.online)return;
 const k=ptG(d),n=liveN(d.players),el=now()-d.pty.s,[mn,mx]=PTM[k]||[2,8],go=d.pty.go,ok=n>=mn||k==='df'&&el>12000;ptTk=true;
 try{if(ok&&!go)await update(R(),{'pty/go':now()+(n>=mx?2500:n>=mn?6000:3000)});else if(!ok&&go)await update(R(),{'pty/go':null});else if(ok&&go&&now()>=go)await ptGo();
  else if(n===1&&ptAll(d).length===1&&Date.now()-ptP>3500){ptP=Date.now();const L=(await ptList(k,room)).filter(r=>!r.sk||Number(r.code)<Number(room));if(L.length&&room&&data?.pty?.s&&ptAll(data).length===1){const c=String(L[0].code);await leave(true);ptIn=false;ptQ={k,t:Date.now()-el};if(!await ptJoin(c)&&ptQ)await ptMake(k,{pub:true,seek:true});}}
 }catch(e){console.warn('OXA seek',e)}finally{ptTk=false}},1000);
function ptClock(){const e=$('ptClk'),d=data,go=d?.pty?.go,t0=d?.pty?.s||0,s=Math.max(0,Math.floor((t0?now()-t0:Date.now()-(ptQ?.t||Date.now()))/1000)),v=go?String(Math.max(0,Math.ceil((go-now())/1000))):`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
 if(e&&e.textContent!==v){e.textContent=v;if(go)lbFx('sel')}if(!go&&s>=20&&d&&d.host===me&&!d.pty.of&&LBG[lbG].solo&&lbG!=='df'){d.pty.of=1;lbHome()}}
/* ---- الدعوات ---- */
window.ptInvite=async()=>{if(arcOn()&&arcName())friendPreview();if(room)return ptSheet();ptSheet();if(await ptMake(PTM[lbG]?lbG:'df'))ptSheet();else arnD.close()};window.arnInvite=window.ptInvite;
window.ptCall=async id=>{if(ptSent.has(id)||ptHas(id))return;if(!room&&!await ptMake(PTM[lbG]?lbG:'df'))return;
 try{await arcSet('invites/'+id+'/'+me,{room:String(room),ts:now()});ptSent.add(id);setTimeout(()=>{ptSent.delete(id);if(arnD.open&&arnD.dataset.k==='inv')ptSheet();lbHome()},45000);toast(tx('وصلت الدعوة','Invite sent'));lbFx('sel')}catch(e){toast(tx('الدعوة ما وصلت. ابعثله الرابط','Invite failed. Send the link'))}
 if(arnD.open&&arnD.dataset.k==='inv')ptSheet();lbHome()};
{const f=window.arcInvite;window.arcInvite=async id=>{if(!arcId(id))return f(id);if(room&&!ptOn())return f(id);await ptCall(id)};window.arcInviteGame=id=>ptCall(id)}
{const swap=(n,f)=>window[n]=async(...a)=>{if(room&&ptOn()&&await ptLeave()===false)return;await f(...a);if(room){o5Set('home');if($('arcSocialDialog').open)$('arcSocialDialog').close()}};for(const n of['joinPub','arcJoinInvite','v3JoinFriend'])swap(n,window[n])}
/* رابط الدعوة: عندك اسم؟ بتدخل دغري */
async function ptLink(c){if(!lbName())return oxEntryOpen(c);for(let i=0;i<60&&!relay.online;i++)await OxaRelay.delay(150);if(room)return;try{await ptJoin(OxaRelay.code(c))}catch(e){}if(!room&&!entry.open)oxEntryOpen(c)}
window.ptCode=async()=>{try{await navigator.clipboard.writeText(room);toast(tx('انتسخ الكود','Code copied'))}catch(e){prompt(tx('الكود','Code'),room)}};
function ptSheet(){const L=crewFriends.filter(f=>!ptHas(f.id)),on=L.filter(f=>f.on),off=crewFriends.length-crewFriends.filter(f=>f.on).length,d=data;
 arnOpen('inv',`<header><h2>${tx('الشلّة','Party')} ${room&&d?lbFr(ptAll(d).length,8):''}</h2>${arnX()}</header>${room&&d?`<div class="pt-code"><small>${tx('كود الشلّة','Party code')}</small><b dir="ltr">${esc(room)}</b><div>${aB('ar-b',"copyInvite()",LI(LIC.link)+tx('ابعت الرابط','Send link'))}${aB('ar-b2',"ptCode()",tx('انسخ الكود','Copy code'))}</div></div>`:`<p role="status">${tx('ثانية، بنجهّز شلّتك…','Setting up your party…')}</p>`}
 ${on.length?`<h3>${tx('أصحابك المتصلين','Friends online')}</h3><div class="ar-inv">${on.map(f=>aB(ptSent.has(f.id)?'on':'',`ptCall('${f.id}')`,`${crewFigure(frAv(f),84)}<b>${esc(f.name)}</b><small>${ptSent.has(f.id)?tx('وصلته الدعوة','Invited'):tx('ادعُه','Invite')}</small><i>${LI(ptSent.has(f.id)?AI.ok:AI.plus)}</i>`,ptSent.has(f.id)?'disabled':'')).join('')}</div>`:`<p>${!arcOn()?tx('فعّل قائمة الأصحاب عشان تعزمهم بكبسة. ولهسا ابعثلهم الرابط.','Turn on friends to invite in one tap. For now, send the link.'):crewFriends.length?tx('ولا واحد من أصحابك متصل هسّا. ابعثلهم الرابط.','No friends online. Send them the link.'):tx('ضيف أصحابك بكودهم من صفحة الأصحاب، أو ابعثلهم الرابط.','Add friends by code, or send the link.')}</p>`}
 ${room&&ptHost()?`<label class="lb-tg"><span>${tx('خلّيها مفتوحة','Open party')}<small>${tx('أي لاعب بيقدر يدخل بدون كود','Anyone can join without a code')}</small></span><input type="checkbox" role="switch" ${d.pub?'checked':''} onchange="toggleRoomPub()"></label>`:''}
 ${aB('ar-b2',"document.getElementById('arnD').close();oxaNavigate('friends')",tx('قائمة الأصحاب','Friends list'))}${off?`<small class="ar-mut">${tx('غير متصلين:','Offline:')} ${lbNum(off)}</small>`:''}`)}
/* ---- لاعب من الشلّة ---- */
window.ptMem=id=>{const p=data?.players?.[id];if(!p||id===me)return;arnOpen('mem',`<header><h2>${esc(p.name)}</h2>${arnX()}</header><div class="pt-mem">${crewFigure(p.av,150)}<p>${tx('مستوى','Level')} ${lbNum(p.x?.lv||p.x?.l||LVL({xp:p.x?.x||0}).lv)} · ${p.off?tx('انقطع اتصاله','Disconnected'):id===data.host?tx('المضيف','Host'):p.rdy?tx('جاهز','Ready'):tx('لسا مش جاهز','Not ready')}</p></div>${ptHost()?`<div class="ar-two">${aB('ar-b',`ptLead('${id}')`,LI(LIC.crown)+tx('سلّمه القيادة','Make leader'))}${aB('ar-b2 dng',`ptKick('${id}')`,tx('شيله من الشلّة','Remove'))}</div>`:''}`)};
window.ptLead=id=>{if(!ptHost()||!data.players[id]?.name)return;if(data.players[id].off)return toast(tx('مش متصل هسّا','Offline right now'));arnD.close();ptAuto=0;ptUp({host:id,[`players/${id}/rdy`]:null})};
window.ptKick=id=>{if(!ptHost())return;arnD.close();kick(id)};
document.addEventListener('click',e=>{const m=e.target.closest('#lbStage .ar-man[data-cid]');if(m&&ptOn()&&m.dataset.cid!==me&&m.dataset.cid!=='me')ptMem(m.dataset.cid)});
window.ptEmo=()=>{ptEm=!ptEm;lbHome()};window.ptEmit=e=>{react(e);crewDance(me)};
/* ---- إعدادات اللعبة: نفس إعدادات كل لعبة، بلوحة وحدة ---- */
const ptSeg=(t,L,cur,f)=>`<h3>${t}</h3><div class="pt-seg">${L.map(([v,n,s])=>aB(v===cur?'on':'',f(v),`<b>${n}</b>${s?`<small>${s}</small>`:''}`,`aria-pressed="${v===cur}" ${ptHost()?'':'disabled'}`)).join('')}</div>`,qv=v=>typeof v==='number'?v:`'${v}'`;
window.ptOpt=()=>{const d=data;if(!ptOn())return;const k=ptG(d),t=d[d.type]||{};let h='';
 if(k==='kd'){const L=ptAll(d);h=ptSeg(tx('طول المباراة','Match length'),[[4,tx('4 جولات','4 rounds')],[3,tx('سريعة، 3','Quick, 3')]],t.R===3?3:4,v=>`kdSet('R',${v})`)+ptSeg(tx('الأسئلة','Questions'),['all',...KCATS].map(c=>[c,c==='all'?tx('كل التصنيفات','All'):esc(c)]),t.cat||'all',v=>`kdSet('cat',${qv(v)})`)+(L.length>3?kdSeatHtml(d):'')}
 if(k==='fl')h=ptSeg(tx('نظام اللعب','Mode'),[['duel',tx('تحدي وبطولة','Duel'),tx('2 أو أكثر','2+')],['ffa',tx('فردي','Free for all'),tx('لحد 6','Up to 6')],['team',tx('فرق','Teams'),tx('4 وأكثر','4+')]],t.md||'duel',v=>`flSet('md','${v}')`)+(t.md==='team'?`<div class="ar-two">${[0,1].map(i=>aB(t.tm?.[me]===i?'ar-b':'ar-b2',`flTeamPick(${i})`,tx('فريق ','Team ')+(i+1))).join('')}</div>`:'')+ptSeg(tx('ساعة كل لاعب','Clock'),[45,60,90].map(n=>[n,n+tx(' ثانية','s')]),flTime(t),v=>`flSet('T',${v})`)+ptSeg(tx('تحدّي الصورة','Picture'),[['classic',tx('عادي','Classic')],['fog',tx('كشف تدريجي','Reveal')],['memory',tx('ذاكرة','Memory')]],t.vision||'classic',v=>`flSet('vision','${v}')`);
 if(k==='fb'){const sel=t.sel||[];h=ptSeg(tx('الجولات','Rounds'),[5,8,10,15].map(n=>[n,n]),t.N||8,v=>`fbSet('N',${v})`)+`<h3>${tx('الألعاب','Games')}</h3><div class="pt-seg">${aB(sel.length?'':'on',"fbMode('all')",`<b>${tx('كلها، عشوائي','All, random')}</b>`,ptHost()?'':'disabled')}${N1T.map(x=>aB(sel.includes(x)?'on':'',`fbMode('${x}')`,`<b>${N1G[x].n}</b>`,ptHost()?'':'disabled')).join('')}</div>`}
 if(k==='df')h=ptSeg(tx('الجولات','Rounds'),DFR.map(n=>[n,n]),t.n||5,v=>`dfSet(${v})`);
 if(k==='jb'){const sel=d.mode==='custom'?d.sel||[]:[];h=ptSeg(tx('الجولات','Rounds'),[3,5,10,15].map(n=>[n,n]),d.n||5,v=>`setN(${v})`)+`<h3>${tx('الألعاب، لحد 5','Games, up to 5')}</h3><div class="pt-seg">${aB(sel.length?'':'on',"pickGame('rand')",`<b>${tx('عشوائي','Random')}</b>`,ptHost()?'':'disabled')}${Object.entries(GAMES).filter(([x])=>x!=='cold').map(([x,g])=>aB(sel.includes(x)?'on':'',`pickGame('${x}')`,`<b>${g.n}</b><small>${g.d}</small>`,ptHost()?'':'disabled')).join('')}</div>`}
 if(k==='cold')h=ptSeg(tx('عدد القضايا','Cases'),[1,3,5].map(n=>[n,n]),d.n||3,v=>`setN(${v})`);
 const y=arnD.open&&arnD.dataset.k==='opt'?arnD.scrollTop:0;arnOpen('opt',`<header><h2>${gN(k)}</h2>${arnX()}</header>${ptHost()?'':`<p>${tx('المضيف بس بيغيّر الإعدادات.','Only the host can change these.')}</p>`}<div class="pt-opt">${h}</div>${aB('ar-b',"document.getElementById('arnD').close()",tx('تمام','Done'))}`);arnD.scrollTop=y};
/* ---- رسم المنصة وأزرار اللعب ---- */
const PTX=[0,[50],[34,66],[20,50,80],[20,80,37,63],[20,50,80,34,66],[14,38,62,86,30,70],[14,38,62,86,26,50,74],[14,38,62,86,12,37,63,88]];
function ptStage(wide,flat){const tight=wide||flat;const d=ptOn()?data:null,E=d?ptAll(d).sort((a,b)=>(b[0]===me)-(a[0]===me)||(b[0]===d.host)-(a[0]===d.host)).slice(0,8):[[me,{name:lbName()||lt('nname'),av:AV}]],n=E.length;
 const mid={1:0,2:0,3:1,4:0,5:1}[n]??1,ord=E.slice(1);ord.splice(mid,0,E[0]);const F=n<4?n:n===4?2:n===5?3:4;
 const men=ord.map(([i,p],j)=>{const my=i===me,b=j>=F;return arMan(d&&!my?p:{...p,av:AV,name:p.name},{me:my,id:my?'me':i,host:d&&n>1&&i===d.host,c:`pt-${b?'b':'f'} ${p.off?'away ':''}${my&&arnWinT>Date.now()?'cheer':''}" style="left:${n===1?50:50+(PTX[n][j]-50)*(tight&&n>3?.74:1)}%`,b:!d||n<2?'':p.off?LI(LIC.x):i===d.host||p.rdy?LI(AI.ok):'…',k:p.off?'off':i===d?.host||p.rdy?'ok':'wait'})}).join('');
 const slot=x=>`<div class="ar-slot pt-s" style="left:${x}%">${aB('',"ptInvite()",`<span>${LI(AI.plus)}</span><small>${tx('ادعُ صاحب','Invite')}</small>`)}</div>`;
 const bar=d?`<div class="pt-bar">${aB('c',"ptInvite()",`<small>${tx('كود','Code')}</small><b dir="ltr">${esc(room)}</b>${LI(LIC.link)}`,`aria-label="${tx('كود الشلّة والدعوات','Party code and invites')}"`)}${n<8&&n>1?aB('i',"ptInvite()",LI(AI.plus),`aria-label="${tx('ادعُ صاحب','Invite')}"`):''}${n>1?aB('i'+(ptEm?' on':''),"ptEmo()",LI(LIC.smile),`aria-label="${tx('تعابير','Reactions')}" aria-expanded="${ptEm}"`):''}${aB('i x',"ptLeave()",LI(LIC.out),`aria-label="${tx('اطلع من الشلّة','Leave party')}"`)}</div>${ptEm&&n>1?`<div class="pt-em">${O6EM.map(([e,t])=>aB('',`ptEmit('${e}')`,e,`aria-label="${t}"`)).join('')}</div>`:''}`:'';
 return `${arPod()}<div class="pt-in n${n}">${n===1?slot(17)+slot(83):n===2?slot(wide?90:92):''}${men}</div>${bar}`}
function ptUI(wide,flat){const k=lbG,g=LBG[k],d=ptOn()?data:null,mn=ptMin(k),stage=ptStage(wide,flat)+aB('ar-wear',"quickWear()",LI(AI.shirt)+skName(skIx(AV))+' · '+tx('بدّل','Change'));
 const big=(t,s='',c='')=>`<button type="button" class="lb-play ${c}" id="lbPlay" onclick="lbPlay()">${c.includes('wt')?'<i class="pt-sp"></i>':LI(c.includes('rd')?AI.ok:LIC.play)}<span><em>${t}</em>${s?`<small>${s}</small>`:''}</span></button>`;
 const sub=(...L)=>`<div class="ar-sub">${L.map(([f,ic,t])=>aB('lb-sub',f,LI(ic)+`<span>${t}</span>`)).join('')}</div>`,clk='<b id="ptClk" dir="ltr">0:00</b>',inv=["ptInvite()",LIC.pp,tx('ادعُ أصحابك','Invite')],opt=["ptOpt()",LIC.gear||AI.dots,tx('إعدادات اللعبة','Game settings')],code=["oxEntryOpen()",LIC.key,tx('عندي كود','I have a code')],solo=[`lbRun('${k}','solo')`,LIC[g.soloT?'med':'bot'],lt('solo')];
 let play;if(g.go)play=big(tx('العب','PLAY'),d&&ptAll(d).length>1?tx('لحالك','Solo'):'')+sub(d?["lbPick('"+ptG(d)+"')",AI.sw,tx('ارجع للعبة الشلّة','Party game')]:inv,code.concat());
 else if(!d)play=ptQ?big(tx('بندوّر على لاعبين','Finding players')+' '+clk,tx('اكبس للإلغاء','Tap to cancel'),'wt')+sub(solo.slice(),code):big(tx('العب','PLAY'))+sub(g.solo?solo:inv,code);
 else{const h=d.host===me,n=liveN(d.players),p=d.pty||{},my=d.players[me],host=d.players[d.host]?.name||'',id=ptIdle(d).length;
  if(!h&&k!==ptG(d))play=big(tx('اقترحها عالمضيف','Suggest to host'),tx('الشلّة عند: ','Party is on: ')+gN(ptG(d)))+sub(["lbPick('"+ptG(d)+"')",AI.sw,tx('رجوع','Back')],inv);
  else if(p.go)play=big(`${tx('بتبلّش بعد','Starting in')} ${clk}`,h?tx('اكبس للإلغاء','Tap to cancel'):'','wt go')+sub(opt,inv);
  else if(p.s)play=big(tx('بندوّر على لاعبين','Finding players')+' '+clk,h?tx('اكبس للإلغاء','Tap to cancel'):`${n} / ${mn}`,'wt')+sub(p.of||h&&k==='df'?["ptBots()",LIC.bot,tx('العب ضد الكمبيوتر','Play vs computer')]:opt,inv);
  else if(!h)play=big(my?.rdy?tx('جاهز','READY'):tx('أنا جاهز','READY UP'),my?.rdy?tx('بنستنّى ','Waiting for ')+esc(host):tx('المضيف ','Host: ')+esc(host),my?.rdy?'rd':'')+sub(opt,inv);
  else play=big(ptAuto&&id?tx('ابدأ بدونهم','Start anyway'):tx('العب','PLAY'),n<mn?(ptCup(d)?tx('ناقصكم ','Need ')+(mn-n):tx('ناقص ','Need ')+(mn-n)+tx('، بندوّرلكم',' more, we search')):id?(ptAuto?tx('بنستنّى ','Waiting for ')+id:tx('مش جاهزين: ','Not ready: ')+id):n>1?tx('الكل جاهز','Everyone is ready'):'')+sub(opt,g.solo&&n<2?solo:inv)}
 const hv=d&&d.host===me?Object.entries(ptAll(d).reduce((a,[i,p])=>{if(p.hv&&PTM[p.hv]&&p.hv!==ptG(d)&&i!==me)(a[p.hv]??=[]).push(p.name);return a},{})):[];
 if(hv.length)play=`<div class="pt-hv">${hv.slice(0,2).map(([x,L])=>aB('',`ptTake('${x}')`,`<img alt="" src="${LBA[x]}"><span><b>${esc(L[0])}${L.length>1?' +'+(L.length-1):''}</b>${tx('بده ','wants ')}${gN(x)}</span><u>${tx('يلا','OK')}</u>`)).join('')}</div>`+play;
 queueMicrotask(ptClock);return{stage,play}}
