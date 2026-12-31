/* ===== الساحة: اللوبي، التذاكر، الشلّة، غرفة اللبس، الملف، المهام والإتقان ===== */
const AI={plus:'<path d="M12 5v14M5 12h14"/>',ok:'<path d="M5 12.500l4.500 4.500L19 7"/>',sw:'<path d="M4 8h14l-4-4M20 16H6l4 4"/>',tag:'<path d="M3 12V4h8l10 10-7 7Z"/><path d="M7.500 8h.01" stroke-width="3"/>',gift:'<path d="M4 11h16v9H4ZM3 7h18v4H3ZM12 7v13M12 7C9 7 6.500 5.500 7.500 3.800S11.500 4 12 7c.5-3 3.500-4.900 4.500-3.200S15 7 12 7Z"/>',shirt:'<path d="M8 3L3 6.500 5 11l2-1v11h10V10l2 1 2-4.500L16 3a4 4 0 0 1-8 0Z"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2.500"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',heart:'<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1.500A4 4 0 0 1 20 9c0 6-8 11-8 11Z"/>',dots:'<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.600"/>'};
const aB=(c,on,html,x='')=>`<button type="button" class="${c}" onclick="${on}" ${x}>${html}</button>`,aEn=()=>lbL==='en',aBar=(v,m)=>`<span class="ar-bar"><i style="width:${Math.min(100,Math.round(v/m*100))}%"></i><em>${lbNum(v)} / ${lbNum(m)}</em></span>`;
/* ---- خلفية الموسم: ليل وثلج فوق بيوت عمّان ---- */
(function(){let q=41;const R=()=>(q=q*16807%2147483647)/2147483647,rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const hill=(y,a,c,s)=>{let x=-40,d=`M-60 900V${y}`;while(x<1500){x+=70+R()*90;d+=`L${x|0} ${(y-R()*a)|0}`}return `<path d="${d}V900Z" fill="${c}"/>${s?`<path d="${d}" fill="none" stroke="#d8f3ff" stroke-width="${s}" stroke-linejoin="round" opacity=".5"/>`:''}`};
 const homes=(y,c,l,n)=>rep(n,i=>{const w=46+R()*50,h=40+R()*110,x=i*(1520/n)-40+R()*14;return `<g transform="translate(${x|0} ${(y-h)|0})"><path d="M0 0h${w|0}v${h+260|0}H0Z" fill="${c}"/><path d="M-3-5h${w+6|0}v7H-3Z" fill="#dff5ff" opacity=".85"/>${rep(Math.floor(h/26)+2,k=>rep(Math.floor(w/20),m=>R()<.34?`<path d="M${m*19+8} ${k*24+12}h8v11h-8Z" fill="${l}"/>`:''))}</g>`});
 const el=document.createElement('div');el.id='arSky';el.innerHTML=`<svg viewBox="0 0 1440 810" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="aSky" x2="0" y2="1"><stop stop-color="#050f2c"/><stop offset=".55" stop-color="#0f3f74"/><stop offset="1" stop-color="#2b86a8"/></linearGradient><linearGradient id="aAur" x2="1"><stop stop-color="#19d9ef" stop-opacity="0"/><stop offset=".45" stop-color="#4ff0d2" stop-opacity=".5"/><stop offset="1" stop-color="#a66bff" stop-opacity="0"/></linearGradient></defs><rect width="1440" height="810" fill="url(#aSky)"/><path d="M-20 170Q330 40 700 150T1460 90V210Q1080 250 700 250T-20 300Z" fill="url(#aAur)"/><g fill="#fff">${rep(90,()=>`<circle cx="${R()*1440|0}" cy="${R()*360|0}" r="${(.5+R()*1.5).toFixed(1)}" opacity="${(.25+R()*.7).toFixed(1)}"/>`)}</g>${hill(470,150,'#174a78',5)}${hill(560,110,'#123a63',4)}<g opacity=".95">${homes(650,'#0d2c50','#ffd37a',22)}</g>${homes(760,'#081e3b','#ffc04d',16)}</svg><b></b><i class="b1"></i><i class="b2"></i><i class="b3"></i>`;
 $('lbBg').innerHTML='';$('lbBg').append(el)})();
/* ---- المنصة ---- */
const arPod=(c='rgb(var(--lbg))')=>`<svg class="ar-pod" viewBox="0 0 400 122" aria-hidden="true"><path d="M0 50v20l90 50h220l90-50V50l-90 46H90Z" fill="#04111f"/><path d="M0 50L90 4h220l90 46-90 46H90Z" fill="#123d5e"/><path d="M0 50L90 4h220l90 46-6 3L308 9H92L6 53Z" fill="#fff" opacity=".22"/><path d="M4 65l87 48h218l87-48" fill="none" stroke="${c}" stroke-width="6" stroke-linejoin="round"/><path d="M42 50l66-33h184l66 33-66 33H108Z" fill="${c}" fill-opacity=".16" stroke="${c}" stroke-width="2.500"/></svg>`;
/* شخص واقف: الاسم فوق راسه وحالته تحت رجليه */
const arMan=(p,o={})=>`<div class="ar-man ${o.c||''}" ${o.id?`data-cid="${esc(o.id)}" data-sk="${skIx(p.av)}"`:''}><span class="ar-nm ${o.me?'me':''}">${o.host?'♛ ':''}${esc(p.name||'؟')}</span>${crewFigure(p.av,0)}${o.b?`<span class="ar-st ${o.k||''}">${o.b}</span>`:''}</div>`;
/* ---- الشلّة: مين معزوم قبل ما تبدأ ---- */
let crewFriends=[];
function crewList(){if(!document.body.classList.contains('inroom'))lbHome();if(arnD.open&&arnD.dataset.k==='inv')ptSheet()}
const frSkin=x=>{const n=Number(x?.skin);if(Number.isInteger(n)&&n>=0&&n<108)return n;return(Number(x?.portrait)||0)%8},frAv=f=>[0,0,0,0,0,frSkin(f.x),0,0];
const arnD=document.createElement('dialog');arnD.id='arnD';arnD.className='arn';document.body.append(arnD);
arnD.addEventListener('click',e=>{if(e.target===arnD)arnD.close()});arnD.addEventListener('close',()=>{if(!arnD.open)arnD.innerHTML='';lbHome()});
const arnOpen=(k,h)=>{arnD.dir=lbDir();arnD.dataset.k=k;arnD.innerHTML=h;if(!arnD.open){arnD.showModal();lbFx('open')}};
const arnX=()=>aB('ar-x',"document.getElementById('arnD').close()",LI(LIC.x),`aria-label="${lt('close')}"`);
window.lbGame=()=>lbG;
window.arnCup=()=>room?cupOpen():arnOpen('cup',`<header><h2>${tx('بطولة الشلّة','Party Cup')}</h2>${arnX()}</header><div class="ar-cup">♛</div><p>${tx('3 أو 5 محطات، والقرعة بتختار ألعاب بتناسب عددكم. نقاط كل محطة بتنجمع، والأول بيتوّج.','3 or 5 stops. The draw picks games that fit your group, points add up, and the winner is crowned.')}</p><p>${tx('ادعُ أصحابك عاللوبي (2 لـ 8) وبعدها اكبس «بطولة الشلّة» مرة ثانية.','Invite friends to your lobby (2 to 8), then open Party Cup again.')}</p>${aB('ar-b gold',"document.getElementById('arnD').close();ptInvite()",tx('ادعُ أصحابك','Invite friends'))}`);
/* ---- المهام ---- */
const QEN={pn:n=>`Escape Petra ${n} time(s)`,sh:n=>`Serve customers for ${n} station day(s)`,solo:n=>`Finish ${n} solo game(s)`,r:n=>`Play ${n} rounds`,w:n=>`Win ${n} times`,b:n=>`Play ${n} main games`,sv:n=>`Solve ${n} cold cases`,f:n=>`Finish ${n} Jam3a sessions`,gk:n=>`Play ${n} different games`,ca:()=>'Expose the chameleon by vote',pk:n=>`Knowledge Kingdom rooms: ${n}`,pf:n=>`Final Countdown rooms: ${n}`,pb:n=>`Number 1 rooms: ${n}`,pd:n=>`Finish Dafsha: ${n}`,rm:n=>`Play with friends ${n} times`,sd:n=>`Finish ${n} M3allem days`};
const qN=c=>aEn()?QEN[c[0]](c[1]):c[2],QG={pn:'pt',sh:'st',sv:'cold',f:'jb',ca:'jb',pk:'kd',pf:'fl',pb:'fb',pd:'df',sd:'sn'};
const qI=t=>QG[t]?`<img alt="" src="${LBA[QG[t]]}">`:`<span class="ic" style="--c:${(CHI[t]||CHI.r)[0]}">${LI((CHI[t]||(t==='rm'?['',LIC.pp]:CHI.r))[1])}</span>`;
const qList=(s,P)=>{const p=s.ch?.[P],k=P==='d'?DAYK():WEEKK(),live=p?.k===k,q=live?p:{k,done:[],cl:[],cld:1};const cl=q.cld?arrOf(q.cl):arrOf(q.done);return chQ(P,q).map((c,i)=>({c,i,v:live?Math.min(c[1],chProg(s,P,c)):0,dn:arrOf(q.done).includes(i),got:cl.includes(i)}))};
const qRw=(c,p)=>`<span class="rw">${lbCoin}${lbNum(c)}<u>+${lbNum(p)} ${tx('باس','pass')}</u></span>`;
const qCard=(x,on,c,p)=>`<div class="ar-qc ${x.got?'got':x.dn?'can':''}">${qI(x.c[0])}<div><b>${qN(x.c)}</b>${aBar(x.dn?x.c[1]:x.v,x.c[1])}${qRw(c,p)}</div>${x.got?`<span class="dn">${LI(AI.ok)}</span>`:x.dn?aB('ar-b gold',on,tx('استلم','Claim')):''}</div>`;
function arnQst(s){const D=qList(s,'d'),W=qList(s,'w'),ok=dgOk(s),at=dgAt(s),pd=s.ch?.d?.k===DAYK()?s.ch.d:{},pw=s.ch?.w?.k===WEEKK()?s.ch.w:{},SR=SQ.map((q,i)=>({c:q,i,v:sqV(s,i),dn:sqV(s,i)>=q[1],got:sqHas(s,i)})),L=P=>left(P);
 const all=(P,p,L,n,x)=>{const c=L.filter(q=>q.got).length;return `<div class="ar-all ${p.all?'got':''}"><span>${LI(AI.gift)}</span><div><b>${tx('استلمت الثلاثة؟ إلك زيادة','Claim all three for a bonus')}</b>${aBar(c,3)}</div>${p.all?`<span class="dn">${LI(AI.ok)}</span>`:c>=3?aB('ar-b gold',`arnQAll('${P}')`,tx('استلم','Claim')):qRw(n,x)}</div>`};
 return `<div class="arn ar-q"><section class="ar-dg"><h3>${tx('هدية اليوم','Daily gift')}<small>${ok?tx('جاهزة','Ready'):tx('ارجع بكرا','Back tomorrow')}</small></h3><div>${DGF.map((c,i)=>{const got=ok?i<at:i<(at||7),now0=ok&&i===at;return `<${now0?'button type="button" onclick="arnGift()"':'div'} class="${got?'got':now0?'now':''}"><small>${tx('يوم','Day')} ${lbNum(i+1)}</small>${coinP(c,38)}<b>${lbNum(c)}</b>${got?LI(AI.ok):''}</${now0?'button':'div'}>`}).join('')}</div></section>
 <p class="club-info">${tx('أول خمس محاولات فردية مكتملة باليوم بتعطيك نقاط باس. مكافأة معلّم بتيجي من المطعم نفسه.','The first five solo finishes each day give pass points. Restaurant coins come from M3allem.')}</p><h3>${tx('مهام اليوم','Today')}<small>${L('d')}</small></h3><div class="ar-ql">${D.map(x=>qCard(x,`arnQ('d',${x.i})`,x.c[3],20)).join('')}${all('d',pd,D,100,30)}</div>
 <h3>${tx('مهام الأسبوع','This week')}<small>${L('w')}</small></h3><div class="ar-ql">${W.map(x=>qCard(x,`arnQ('w',${x.i})`,x.c[3],60)).join('')}${all('w',pw,W,300,100)}</div>
 <h3>${tx('مهام الموسم','Season quests')}<small>${lbFr(SR.filter(x=>x.got).length,SQ.length)}</small></h3><div class="ar-ql">${SR.sort((a,b)=>(a.got-b.got)||(b.dn-a.dn)||(b.v/b.c[1]-a.v/a.c[1])).map(x=>qCard(x,`arnSq(${x.i})`,x.c[3],x.c[4])).join('')}</div>
 <p class="ar-mut">${tx('نقاط الباس بتنزل مع الجائزة. اللي ما بتستلمه من مهام اليوم والأسبوع بينزل لحسابك لحاله لما تتجدد.','Pass points come with the reward. Unclaimed daily and weekly rewards are added for you when they refresh.')}</p></div>`}
const arnPay=(s,L)=>{sxSave(s);sxShow(L);chipR()};
window.arnQ=(P,i)=>{const s=ldS(),p=s.ch?.[P];if(!p||p.k!==(P==='d'?DAYK():WEEKK()))return;const n=chGive(s,P,p,i);if(n)arnPay(s,[RW.c(n)])};
window.arnQAll=P=>{const s=ldS(),p=s.ch?.[P];if(!p||p.k!==(P==='d'?DAYK():WEEKK()))return;const n=chAll(s,P,p);if(n)arnPay(s,[RW.c(n)])};
window.arnGift=()=>{const s=ldS();if(!dgOk(s))return;const n=DGF[dgAt(s)];s.dl={k:DAYK(),n:(s.dl?.n||0)+1};s.bonus=(s.bonus||0)+n;arnPay(s,[RW.c(n)])};
window.arnSq=i=>{const s=ldS();if(!SQ[i]||!sqReady(s).includes(i))return;const q=snOf(s);q.qc=arrOf(q.qc);q.qc.push(i);s.bonus=(s.bonus||0)+SQ[i][3];s.chDone=(s.chDone||0)+1;snAdd(s,SQ[i][4]);arnPay(s,[RW.c(SQ[i][3])])};
/* ---- الإتقان ---- */
const mstSk=(k,s)=>skNo(MST[k][mstOk(s,k,4)?7:4][1].id);
const masteryPrize=(s,k,i,r)=>i===4&&(k==='pt'||k==='st')&&skOwn(skNo(r.id),s)&&!mstHas(s,k,i)?RW.c(750):r;
function arnMst(s){return `<div class="arn ar-q"><p class="ar-mut">${tx('كل لعبة إلها طريق وآخره سكين ما بينشرى، وبعده طريق ذهبي أصعب آخره سكين ثاني. اللعب لحالك بينحسب كمان. إذا السكين معك من قبل، جائزتك 750 عملة.','Every game has a track that ends with a skin you cannot buy, then a harder gold track with a second one. Practice counts too. Previous owners get 750 coins.')}</p>${Object.keys(MST).map(k=>{const T=MST[k],g=mstSk(k,s),o=skOwn(g,s),h=mstG(s)[k],nx=T.findIndex((_,i)=>!mstOk(s,k,i));return `<section class="ar-ms" style="${lbR(k)}"><div class="hd"><img alt="" src="${LBA[k]}"><div><h3>${gN(k)}</h3><small>${nx<0?tx('خلّصت الطريق كله','Track complete'):mstT(k,nx)}</small>${nx<0?'':aBar(mstV(s,k,nx),T[nx][0][1])}</div>${skFig(g,92,o?'':'sil')}</div><div class="tr">${T.map(([m,r],i)=>{r=masteryPrize(s,k,i,r);const gd=i===5?`<h4>${LI(LIC.star)}${tx('الإتقان الذهبي','Gold mastery')}</h4>`:'';const st=mstHas(s,k,i)?'got':mstOk(s,k,i)?'can':'no';return gd+`<${st==='can'?`button type="button" onclick="arnMs('${k}',${i})"`:'div'} class="${st}${i>4?' gd':''}" title="${esc(mstT(k,i))}"><span>${rwPic(r,r.t==='i'?44:36)}</span><b>${r.t==='i'?skName(skNo(r.id)):lbNum(r.v)}</b><small>${st==='can'?tx('استلم','Claim'):mstT(k,i)}</small>${st==='got'?LI(AI.ok):''}</${st==='can'?'button':'div'}>`}).join('')}</div></section>`}).join('')}</div>`}
window.arnMs=(k,i)=>{const s=ldS();if(!MST[k]?.[i]||!mstOk(s,k,i)||mstHas(s,k,i))return;const r=masteryPrize(s,k,i,MST[k][i][1]),m=mstG(s);m[k]=arrOf(m[k]);m[k].push(i+1);if(r.t==='c'){s.bonus=(s.bonus||0)+r.v;s.nx=(s.nx||0)+r.v}else if(r.t==='x')s.xp=(s.xp||0)+r.v;else{s.own=arrOf(s.own);if(!s.own.includes(r.id))s.own.push(r.id)}sxSave(s);sxShow([r])};
/* ---- اللوبي ---- */
const arRail=(ic,t,sub,act,b,c)=>aB('ar-r',act,`${b?`<i class="lb-bd">${b}</i>`:''}<span style="--c:${c}">${LI(ic)}</span><b>${t}</b><small>${sub}</small>`);
function arPass(s){const q=snOf(s),t=snTier(q.p),n=sxReady(s).pass.length,x=PASS.find(z=>z.n>t&&(skNo(z.f.id)||skNo(z.v.id))),g=x?skNo(x.f.id)||skNo(x.v.id):42;return aB('ar-pass',"sxOpen('pass')",`${n?`<i class="lb-bd">${n}</i>`:''}<span class="t"><small>${left2()}</small><b>${tx(SEAS.n,'Winter Season')}</b><span class="ar-bar"><i style="width:${t>=SEAS.max?100:q.p%SEAS.per}%"></i><em>${tx('درجة','Tier')} ${lbNum(t)} / ${lbNum(SEAS.max)}</em></span></span>${skFig(g,76)}<span class="nx"><small>${x?`${tx('درجة','Tier')} ${lbNum(x.n)}${skNo(x.f.id)?'':' VIP'}`:'VIP'}</small><b>${skName(g)}</b></span>`)}
let arnWinT=0;
function lbHome(){const g=LBG[lbG],s=ldS(),wide=matchMedia('(min-width:900px) and (min-height:520px)').matches,flat=matchMedia('(max-height:519px) and (orientation:landscape)').matches,D=qList(s,'d'),mr=mstReady(s).length,qr=qReady(s)-mr,F=arnOffers()[0],on=arcOn()?crewFriends.filter(f=>f.on).length:0;
 document.documentElement.style.setProperty('--lbg',g.c);
 const U=ptUI(wide,flat);
 const rail=`<div class="ar-rail r">${arRail(LIC.tgt,tx('المهام','Quests'),lbFr(D.filter(x=>x.dn).length,3),"sxOpen('ch')",qr,'#7df0a8')}${arRail(LIC.med,tx('إتقان','Mastery'),tx('طريق كل لعبة','Game tracks'),"sxOpen('ms')",mr,'#ffb46b')}${arRail(LIC.up,lt('lvl'),`${lt('lv')} ${lbNum(LVL(s).lv)}`,"sxOpen('lv')",sxReady(s).lv.length,'#8fe6ff')}</div><div class="ar-rail l">${arRail(AI.tag,tx('عروض اليوم','Deals'),skName(F),"arnShop('sk')",0,'#ff7aa8')}${arRail(LIC.cup,tx('بطولة الشلّة','Party Cup'),tx('3 أو 5 محطات','3 or 5 stops'),"arnCup()",0,'#ffd23f')}${arRail(LIC.star,lt('rank'),`${lbNum(arcScore(s).weekPoints)} ${lt('pts')}`,"lbRank()",0,'#c79bff')}</div>`;
 const h=`<div class="ar-a">${arPass(s)}</div><div class="ar-b0">${rail}<div class="ar-stage" id="lbStage"><div class="ar-in">${U.stage}</div></div></div>
 <div class="ar-c">${quickGames()}<div class="ar-game"  style="${lbR(lbG)}">${aB('m',`lbOpen('${lbG}')`,`<img alt="" src="${LBA[lbG]}" draggable="false"><span><small>${lbG==='pt'?tx('رعب · فردي','Horror · Solo'):(g.p+'  '+tx('لاعب','players'))}</small><b>${gN(lbG)}</b><u>${gS(lbG)}</u></span>`)}<div class="k">${aB('ar',"lbStep(-1)",LI(LIC[aEn()?'l':'r']),`aria-label="${lt('prev')}"`)}${aB('w',"arnSwap()",tx('بدّل','Change'))}${aB('ar',"lbStep(1)",LI(LIC[aEn()?'r':'l']),`aria-label="${lt('next')}"`)}</div></div>
 ${U.play}</div>
 ${wide?`<div class="ar-d"><section><h3>${tx('أصحابك','Friends')}<small>${arcOn()?`${lbNum(on)} ${lt('onF')}`:''}</small></h3>${crewFriends.length?crewFriends.slice(0,4).map(f=>`<div class="ar-fr ${f.on?'on':''}">${crewFigure(frAv(f),46)}<div><b>${esc(f.name)}</b><small>${lt(f.on?'on':'off')}</small></div>${f.on&&!ptHas(f.id)?aB(ptSent.has(f.id)?'on':'',`ptCall('${f.id}')`,LI(ptSent.has(f.id)?AI.ok:AI.plus),`aria-label="${tx('ادعُ','Invite')} ${esc(f.name)}"`):''}</div>`).join(''):`<p>${arcOn()?tx('ضيف أصحابك بكودهم وبيطلعوا هون.','Add friends by code and they show up here.'):tx('فعّل قائمة الأصحاب عشان تشوف مين متصل وتعزمهم.','Turn on friends to see who is online.')}</p>`}${aB('ar-b2',"oxaNavigate('friends')",tx('كل الأصحاب','All friends'))}</section><section><h3>${tx('مهام اليوم','Today')}<small>${left('d')}</small></h3>${D.map(x=>`<div class="ar-mq ${x.got?'got':x.dn?'can':''}">${qI(x.c[0])}<div><b>${qN(x.c)}</b>${aBar(x.dn?x.c[1]:x.v,x.c[1])}</div></div>`).join('')}${aB('ar-b2',"sxOpen('ch')",qr?tx('استلم جوائزك','Claim rewards'):tx('كل المهام','All quests'))}</section></div>`:''}`;
 $('lbHome').classList.toggle('flat',flat);lbHTML('lbHome',h)}
document.addEventListener('click',e=>{const m=e.target.closest('.ar-man:not(.pend)');if(!m||e.target.closest('button'))return;m.classList.remove('cheer');void m.offsetWidth;m.classList.add('cheer');lbFx('sel')});
/* فزت؟ شخصيتك بتحتفل أول ما ترجع للوبي */
const arnWin=()=>{const h=(ldS().hist||[]).slice(-1)[0];if(h?.w&&Date.now()-h.t<18e4&&localStorage.getItem('oxa_wt')!==String(h.t)){localStorage.setItem('oxa_wt',h.t);arnWinT=Date.now()+4000;lbHome()}};
/* ---- تذاكر الألعاب ---- */
const GSH={kd:['جاوب صح واحتل الخريطة','Answer and conquer the map'],jb:['ضحك وكتابة وتصويت','Write, laugh and vote'],fl:['سمّي الصورة قبل الوقت','Name it before time runs out'],fb:['10 ألعاب كرة قدم','10 football games'],df:['20 تحدي بخرائط من الأردن','20 challenges on Jordan maps'],sn:['افتح مطعمك بعمّان','Run your Amman restaurant'],st:['كبّر محطتك عالصحراوي','Grow your highway station'],pt:['رعب ونجاة في السيق والخزنة','Survive the guardian of the Siq'],an:['درفت وسباقات بشوارع عمّان','Drift and race across Amman'],cold:['استجوب، فتّش، واتهم','Question, search, accuse'],hub:['غرفة وحدة لكل الألعاب','One room for every game']},gS=k=>GSH[k][aEn()?1:0];
let arnPick=false;window.arnSwap=()=>{arnPick=true;oxaNavigate('games')};window.arnGame=k=>{if(!arnPick)return lbOpen(k);arnPick=false;lbPick(k);o5Set('home')};
function lbGames(){const last=lbKey((ldS().hist||[]).slice(-1)[0]?.g),s=ldS();lbHTML('lbGames',`<h1 class="lb-h">${arnPick?tx('اختار لعبة الشلّة','Choose your game'):tx('الألعاب','Games')}</h1><div class="lb-f" role="group">${[['all','all'],['quiz','quiz'],['fun','fun'],['trick','trick'],['party','partyC']].map(([k,l])=>`<button type="button" class="${lbCat===k?'on':''}" aria-pressed="${lbCat===k}" onclick="lbCatGo('${k}')">${lt(l)}</button>`).join('')}</div><div class="ar-tk">${LBK.filter(k=>lbCat==='all'||LBG[k].cat.split(' ').includes(lbCat)).map(k=>{const m=MST[k]?MST[k].slice(0,5).filter((_,i)=>mstOk(s,k,i)).length:-1,mg=m===5&&mstOk(s,k,7);return `<button type="button" class="${k===lbG?'on':''}" data-g="${k}" style="${lbR(k)}" onclick="arnGame('${k}')"><img alt="" src="${LBA[k]}" draggable="false"><span class="t">${k===last?`<i>${tx('آخر لعبة','Last played')}</i>`:''}<b>${gN(k)}</b><small>${gS(k)}</small>${m<0?'':`<u class="sr${mg?' gd':''}" role="img" aria-label="${tx('إتقان','Mastery')} ${m} / 5">${[0,1,2,3,4].map(i=>`<i class="${i<m?'y':''}"></i>`).join('')}</u>`}</span><span class="n"><b dir="ltr">${LBG[k].p}</b><small>${LBG[k].p==='1'?tx('لاعب','player'):tx('لاعبين','players')}</small></span></button>`}).join('')}</div>`)}
/* ---- غرفة اللبس ---- */
const SKSH=SKK.filter(n=>SKDB[n][4]==='shop');
function arnOffers(){const d=DAYK();return SKSH.filter(n=>SKDB[n][2]<5).sort((a,b)=>v3Hash(d+'|sk|'+a)-v3Hash(d+'|sk|'+b)).slice(0,3)}
const skPrice=n=>arnOffers().includes(n)?Math.round(SKDB[n][3]*.8/50)*50:SKDB[n][3];
const skHow=n=>{const c=SKDB[n][4],k=c[0],v=c.slice(1);return c==='shop'?'':k==='f'?tx(`الباس، درجة ${v}`,`Pass tier ${v}`):k==='v'?tx(`باس VIP، درجة ${v}`,`VIP tier ${v}`):k==='l'?tx(`المستوى ${v}`,`Level ${v}`):k==='c'?tx('تاج المجموعة','Set crown'):k==='x'?SECR[c][3][aEn()?1:0]:k==='g'?tx(`${gN(v)} ذهبي`,`${gN(v)} gold`):tx(`إتقان ${gN(v)}`,`${gN(v)} mastery`)};
const skGo=n=>{const k=SKDB[n][4][0];return k==='l'?'lv':k==='m'||k==='g'?'ms':'pass'};
/* زر «كيف باخده» لسكين ما بينشرى */
const skBtn=(n,s)=>{const c=SKDB[n][4][0];if(c!=='c'&&c!=='x')return aB('ar-b',`sxOpen('${skGo(n)}')`,skHow(n));const [f,q]=setGoal(n);return setCan(n,s)?aB('ar-b gold',`arnCrown(${n})`,tx('استلم','Claim')):arnTab==='set'?`<span class="ar-sh">${lbFr(Math.min(q,f(s)),q)}</span>`:aB('ar-b',"arnTb('set')",`${tx('المجموعة','Set')} ${lbFr(Math.min(q,f(s)),q)}`)};
const vltT=n=>{const w=vltIn(n);return w===1?tx('بالخزنة الأسبوع الجاي','In the vault next week'):tx('بالخزنة بعد أسبوعين','In the vault in 2 weeks')};
window.arnCrown=n=>{const s=ldS();if(!setCan(n,s))return;s.own=arrOf(s.own);s.own.push('sk'+n);svS(s);skWear(n);arnTry={};renderProfile();lbAll();shopR();fx('win',[60,40,60]);try{confetti()}catch(e){}document.querySelector('#shopCard .ar-man')?.classList.add('cheer');toast(tx('صار إلك: ','You got ')+skName(n))};
let arnTab='sk',arnTry={},arnSure=0;
window.arnShop=t=>{dressFilter='all';arnTab=t||'sk';arnTry={};if(o5Page!=='shop')oxaNavigate('shop');else shopR()};
window.arnSet=(t,id)=>{arnTry=arnTry[t]===id?{}:{[t]:id};arnSure=0;lbFx('sel');shopR();if(scrollY>220&&innerWidth<900)scrollTo({top:0,behavior:lbMotion()?'smooth':'auto'})};
window.arnBuy=()=>{const t=Object.keys(arnTry)[0],id=arnTry[t];if(!t)return;const s=ldS(),n=skNo(id),pr=n?skPrice(n):O5ITEM[id]?.price;if(!Number.isSafeInteger(pr)||pr<0||!Number.isSafeInteger(coinsOf(s))||!Number.isSafeInteger((s.spent||0)+pr))return;if(arrOf(s.own).includes(id))return;if(coinsOf(s)<pr)return toast(tx('رصيدك ما بيكفي','Not enough coins'));if(arnSure!==id+'|'+pr){arnSure=id+'|'+pr;shopR();return}
 arnSure=0;if(!n){buy(id);arnTry={};shopR();return}if(!skSale(n))return;s.spent=(s.spent||0)+pr;s.own=arrOf(s.own);s.own.push(id);svS(s);skWear(n);arnTry={};shopR();renderProfile();lbAll();fx('win',[60,40,60]);try{confetti()}catch(e){}document.querySelector('#shopCard .ar-man')?.classList.add('cheer');{const k=skSet(n),r=setReady(s);toast(r.length?tx('مبروك! سكين جديد جاهز للاستلام بالمجموعات','A set skin is ready to claim'):tx('صار إلك: ','You got ')+skName(n)+(k?` · ${tx(...SETS[k].n)} ${setN(k,s)}/${SETS[k].q}`:''))}};
window.arnWear=(t,id)=>{if(t==='cr'){const n=skNo(id);skWear(n);arnTry={};lbAll();shopR()}else{arnTry={};o5Equip(t,id);lbAll()}lbFx('sel')};
window.arnColor=n=>{skWear(n);arnTry={};lbFx('sel');lbAll();shopR()};
const rBg=r=>`--c:${SKC[r]}`,rN=r=>aEn()?['','','Rare','Super rare','Epic','Legendary','Mythic'][r]:OXR[r];
const hid=(n,s)=>SKDB[n]?.[4][0]==='x'&&!skOwn(n,s);
function skCell(n,s,w){const id='sk'+n,own=skOwn(n,s),on=AV[5]===n,sh=skSale(n),vl=!sh&&SKDB[n][4]==='shop',pr=skPrice(n),off=sh&&pr<SKDB[n][3];return aB(`ar-it sk ${on?'on':''} ${arnTry.cr===id?'try':''}`,`arnSet('cr','${id}')`,`${off&&!own?'<i class="of">-20%</i>':''}${w.includes(id)&&!own?`<i class="ht">${LI(AI.heart)}</i>`:''}${skFig(n,118,SKDB[n][4][0]==='x'&&!own?'sil':'').replace('<img','<img loading="lazy"')}<b>${hid(n,s)?'؟؟؟':skName(n)}</b>${own?`<span class="ow">${on?tx('لابسه','Wearing'):tx('عندك','Owned')}</span>`:sh?`<span class="pr">${lbCoin}${lbNum(pr)}</span>`:`<span class="hw">${vl?vltT(n):skHow(n)}</span>`}`,`style="${rBg(SKDB[n][2])}" aria-label="${esc(hid(n,s)?tx('سكين سرّي','Secret skin'):skName(n))}"`)}
function itCell(it,s,w){const own=arrOf(s.own).includes(it.id),on=s.eq?.[it.type]===it.id;return aB(`ar-it ${it.type} ${on?'on':''} ${arnTry[it.type]===it.id?'try':''}`,`arnSet('${it.type}','${it.id}')`,`${w.includes(it.id)&&!own?`<i class="ht">${LI(AI.heart)}</i>`:''}<span class="pv">${it.type==='fr'?SK3({av:AV,fr:it.id},70):NP({name:oxsName(),np:it.id})}</span><b>${esc(it.name)}</b>${own?`<span class="ow">${on?tx('لابسه','Wearing'):tx('عندك','Owned')}</span>`:it.src?`<span class="hw">${it.src==='season'?tx('الباس','Pass'):tx('المستويات','Levels')}</span>`:`<span class="pr">${lbCoin}${lbNum(it.price)}</span>`}`,`style="${rBg(it.rare)}"`)}
const arnLeft=()=>{const n=new Date(),e=new Date(n);e.setHours(24,0,0,0);const m=Math.max(1,Math.ceil((e-n)/6e4));return `${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`};
shopR=function(){const box=$('shopCard');if(!box||o5Page!=='shop'||document.body.classList.contains('inroom'))return;try{const s=ldS(),own=arrOf(s.own),w=arrOf(v3Load('wish_'+me,[])),e=EQ(),t=Object.keys(arnTry)[0],id=arnTry[t],it=O5ITEM[id],n=t==='cr'?skNo(id):AV[5],c=coinsOf(s),has=it&&own.includes(id),pr=it&&(t==='cr'?skPrice(n):it.price),G=(L,f,k='')=>`<div class="ar-g ${k}">${L.map(x=>f(x,s,w)).join('')}</div>`,H=(a,b='')=>`<h3>${a}<small>${b}</small></h3>`;
 const wearing=t==='cr'?AV[5]===n:it&&s.eq?.[t]===id,bar=!it?`<div><small>${tx('لابس هسا','Wearing now')}</small><b>${skName(AV[5]>15?AV[5]:AV[5]%8)}</b></div>${aB('ar-b',"oxaNavigate('me')",tx('ملفي','Profile'))}`
 :`<div><small>${has?tx('عندك','You own it'):tx('بتجرّب','Trying')} · ${rN(it.rare)}</small><b>${t==='cr'?hid(n,s)?'؟؟؟':skName(n):esc(it.name)}</b></div>${has?aB('ar-b',wearing&&t!=='cr'?`arnWear('${t}','')`:`arnWear('${t}','${id}')`,wearing?(t==='cr'?tx('لابسه','Wearing'):tx('شيله','Remove')):tx('البسه','Wear')):it.src?(it.sk?skBtn(n,s):aB('ar-b',`sxOpen('${it.src==='season'?'pass':'lv'}')`,tx('كيف باخده؟','How to get'))):`${aB('ar-h '+(w.includes(id)?'on':''),`o5Wish('${id}')`,LI(AI.heart),`aria-label="${tx('الأمنيات','Wishlist')}" aria-pressed="${w.includes(id)}"`)}${t==='cr'&&!skSale(n)?`<span class="ar-sh vl">${vltT(n)}</span>`:c>=pr?aB('ar-b gold',"arnBuy()",arnSure===id+'|'+pr?tx('أكيد؟','Sure?')+` ${lbNum(pr)}`:`${lbCoin}${lbNum(pr)}`):`<span class="ar-sh">${lbCoin}${lbNum(pr)}<small>${tx('ضايلك','Need')} ${lbNum(pr-c)}</small></span>`}`}`;
 const F=arnOffers(),earn=SKK.filter(x=>SKDB[x][4]!=='shop'),rare=(a,b)=>SKDB[b][2]-SKDB[a][2]||SKDB[b][3]-SKDB[a][3];let h='';
 if(arnTab==='sk')h=skinShelves(s,F,earn,G,H,rare);
 else if(arnTab==='set')h=setShelves(s,G,H);
 else if(arnTab==='own'){const S=SKK.filter(x=>skOwn(x,s)),I=[...OXS.list,...OXS.extra].filter(x=>own.includes(x.id)),W=[...new Set(w)].filter(x=>O5ITEM[x]&&!own.includes(x)&&(skNo(x)||O5ITEM[x].nw)),old=SHOP.filter(x=>['fr','np'].includes(x[3])&&!O5ITEM[x[0]]?.nw&&own.includes(x[0]));
  h=(S.length?H(tx('السكينات','Skins'),lbFr(S.length,SKK.length))+G(S.sort(rare),skCell):'')+(I.length?H(tx('الإطارات واللوحات','Frames and plates'))+G(I,itCell):'')+(!S.length&&!I.length?`<p class="lb-em">${tx('لسا ما عندك إشي. العب واجمع عملات، أو افتح الباس.','Nothing yet. Play for coins or open the pass.')}</p>`:'')+(W.length?H(tx('الأمنيات','Wishlist'))+`<div class="ar-g">${W.map(x=>skNo(x)?skCell(skNo(x),s,w):itCell(O5ITEM[x],s,w)).join('')}</div>`:'')+(old.length?H(tx('مقتنياتك القديمة','Older items'),tx('ما عادت تنباع، بس بتضل إلك','No longer sold, still yours'))+old.map(x=>{const on=s.eq?.[x[3]]===x[0];return `<div class="lb-row"><span>${esc(x[1])}</span>${aB('',`o5Equip('${x[3]}','${on?'':x[0]}')`,on?tx('شيله','Remove'):tx('البسه','Wear'))}</div>`}).join(''):'')}
 else h=[5,4,3,2].map(r=>{const L=OXS.list.filter(x=>x.type===arnTab&&x.rare===r);return L.length?H(rN(r))+G(L,itCell,arnTab):''}).join('');
 const ff=t==='fr'?id:e.fr,np=t==='np'?id:e.np,hh=`<div class="arn ar-shop"><h1 class="lb-h">${tx('غرفة اللبس','Dressing room')}</h1><div class="ar-top"><div class="ar-dress" style="--rc:${SKC[n>15?SKDB[n][2]:1]}">${arPod('#ffc93c')}<div class="ar-man">${skFig(n,0,hid(n,s)?'sil':'')}</div><button class="try3" ${hid(n,s)?'hidden':''} type="button" onclick="oxaTry(${skIx([0,0,0,0,0,n])})">${tx('جرّب 3D','Try 3D')}</button><div hidden></div><div class="fr">${SK3({av:AV,fr:ff},74)}</div>${np?`<div class="pl">${NP({name:oxsName(),np})}</div>`:''}${t==='cr'?`<p>${hid(n,s)?tx('السرّ بينكشف لما تاخده.','Revealed when you unlock it.'):aEn()?'':SKDB[n][5]}</p>`:''}<div class="cl" role="group" aria-label="${tx('ألوان البدلة المجانية','Free suit colours')}">${SKB.map((_,i)=>`<button type="button" class="${AV[5]%8===i&&AV[5]<16?'on':''}" aria-label="${skName(i)}" onclick="arnColor(${i})" style="background:${['#28c9ea','#ff9a32','#ff4d63','#8a5cff','#22cf83','#3f78ff','#ff6fd0','#eef6ff'][i]}"></button>`).join('')}</div><div class="bar">${bar}</div></div></div>
 <div class="ar-rest"><div class="ar-tb" role="group">${[['sk',tx('السكينات','Skins')],['set',tx('المجموعات','Sets')],['fr',tx('الإطارات','Frames')],['np',tx('اللوحات','Plates')],['own',tx('عندي','Mine')]].map(([k,l])=>aB(arnTab===k?'on':'',`arnTb('${k}')`,l+(k==='set'&&setReady(s).length?`<i class="lb-bd">${setReady(s).length}</i>`:''),`aria-pressed="${arnTab===k}"`)).join('')}</div>${h}<div class="ar-two" style="margin-top:22px">${aB('ar-b2',"sxOpen('pass')",tx('باس الموسم','Season pass'))}${aB('ar-b2',"v4OpenGifts()",tx('الهدايا','Gifts'))}</div></div></div>`;
 if(box.dataset.k!==hh){box.dir=lbDir();box.innerHTML=hh;box.dataset.k=hh}}catch(err){console.error('OXA shop',err)}};
window.arnTb=k=>{dressFilter='all';arnTab=k;arnTry={};arnSure=0;lbFx('sel');shopR()};
setInterval(()=>{if(o5Page==='shop'&&!document.hidden)shopR()},60000);
/* ---- ملف اللاعب ---- */
window.lbMeTab=t=>{lbTab=t;document.body.dataset.lbt=t;lbMe()};
function lbMe(){const s=ldS(),L=LVL(s),b=rankOf(L.lv),e=EQ(),n=lbName(),A=ACH.filter(a=>s.ach[a.id]).sort((x,y)=>Number(s.ach[y.id])-Number(s.ach[x.id])),w=(s.wins||0)+(s.kdw||0),pl=(s.finals||0)+(s.kdn||0),r=(s.rounds||0)+(s.kdn||0);
 const day=DAYK(),y=new Date();y.setDate(y.getDate()-1);const sk=s.day===day||s.day===dKey(y)?s.streak||0:0,rows=LBK.map(k=>[k,lbStat(k)]).filter(x=>x[1].length);
 const H=(s.hist||[]).slice(-6).reverse(),el=$('lbMe'),wear=[['fr',e.fr],['np',e.np]].filter(x=>x[1]),own=SKK.filter(x=>skOwn(x,s)).length;
 const sec=lbTab==='ac'?`<div class="lb-sec"><div class="lb-ach">${[...ACH].sort((a,b)=>!!s.ach[b.id]-!!s.ach[a.id]).map(a=>`<div class="${s.ach[a.id]?'y':''}"><span aria-hidden="true">${a.ic}</span><b>${esc(a.n)}</b><small>${esc(a.d)}</small></div>`).join('')}</div></div>`
 :lbTab==='lk'?`<div class="lb-sec"><div class="lb-row">${skFig(skIx(AV),44)}<span>${skName(AV[5]>15?AV[5]:AV[5]%8)}<small>${tx('السكينات عندك','Skins owned')} ${lbFr(own,SKK.length)}</small></span><button type="button" onclick="arnShop('own')">${tx('بدّل','Change')}</button></div>${wear.map(([t,id])=>`<div class="lb-row"><span>${t==='fr'?SK3({av:AV,fr:id},44):NP({name:n||lt('nname'),np:id})}</span><b>${esc(O5ITEM[id]?.name||'')}</b><button type="button" onclick="equip('${t}','');lbAll()">${lt('take')}</button></div>`).join('')}<button type="button" class="lb-sub" style="width:100%;margin-top:10px" onclick="arnShop('sk')">${lt('shop')}</button></div>`
 :lbTab==='ico'?'':`<div class="lb-sec"><h3>${tx('رفّ الجوائز','Trophy shelf')} <small>${lbFr(A.length,ACH.length)}</small></h3><button type="button" class="ar-shelf" onclick="lbMeTab('ac')" aria-label="${lt('ach')}">${[0,1,2,3,4].map(i=>A[i]?`<span class="y" title="${esc(A[i].n)}">${A[i].ic}</span>`:`<span>${LI(AI.lock)}</span>`).join('')}</button>${rows.length?`<h3>${lt('perG')}</h3>${rows.map(([k,x])=>`<div class="lb-row"><img alt="" src="${LBA[k]}"><span>${gN(k)}<small>${x.map(([v,l])=>`${l} ${v}`).join(' · ')}</small></span></div>`).join('')}`:''}${soloStats(s)}${H.length?`<h3>${lt('last')}</h3>${H.map(h=>{const k=lbKey(h.g)||'jb';return `<div class="lb-row"><img alt="" src="${LBA[k]}"><span>${k==='jb'&&GAMES[h.g]?esc(GAMES[h.g].n):gN(k)}<small>${ago(h.t)}</small></span><b>${h.w?lt('win'):h.sc?`${lbNum(h.sc)} ${lt('pts')}`:''}</b></div>`}).join('')}`:rows.length?'':`<p class="lb-em">${lt('none')}</p>`}<button type="button" class="dng" onclick="if(confirm('${lt('resetQ')}')){resetStats();AV[5]%=8;avEd();lbAll()}">${lt('reset')}</button></div>`;
 const h=`<div class="ar-pf" style="--rd:${RANKS[b][2]};--rk:${RANKS[b][1]}"><div class="pst">${arPod(RANKS[b][1])}<div class="ar-man">${crewFigure(AV,0)}</div></div><div class="nu">${[[lvBadge(L.lv,44)+`<span>${aEn()?['Bronze','Silver','Gold','Diamond','Legend'][b]:RANKS[b][0]}</span>`,''],[lbNum(r),lt('rounds')],[lbNum(w),lt('wins')],[lbNum(s.best),lt('top')],[`<span class="lb-fr">${lbNum(pl?Math.min(100,Math.round(w/pl*100)):0)}%</span>`,lt('rate')],[lbNum(sk),lt('streak')]].map(([v,l])=>`<div class="${l?'':'rk'}"><b>${v}</b>${l}</div>`).join('')}</div><div class="nmp">${e.np?NP({name:n||lt('nname'),np:e.np}):`<strong>${esc(n||lt('nname'))}</strong>`}</div><div class="xb"><span class="lb-xp"><i style="--v:${L.pc}%"></i></span><p><span>${lbFr(L.e-L.lo,L.hi-L.lo)} ${lt('xp')}</span><span>${lbNum(L.hi-L.e)} ${lt('to')} ${lbNum(L.lv+1)}</span></p></div></div>
 ${passport(s)}${sync111.card()}<div class="lb-f" role="group">${[['st','stats'],['ac','ach'],['ico','ico'],['lk','look']].map(([k,l])=>`<button type="button" class="${lbTab===k?'on':''}" aria-pressed="${lbTab===k}" onclick="lbMeTab('${k}')">${lt(l)}</button>`).join('')}</div>`;
 /* حقل الاسم ثابت عشان الكتابة ما تنقطع لما تتحدث الأرقام */
 if(!$('lbMeA')){el.innerHTML='<div id="lbMeA"></div><label class="lb-nm" id="lbMeN"><span></span><input class="nmi" id="lbNm2" maxlength="15"></label><div id="lbMeB"></div>';const i=$('lbNm2');i.addEventListener('input',()=>{const p=$('playerName');p.value=i.value;try{localStorage.setItem('jb_name',i.value.trim())}catch(e){}p.dispatchEvent(new Event('input',{bubbles:true}));lbHud()});i.addEventListener('change',()=>$('playerName').dispatchEvent(new Event('change',{bubbles:true})))}
 lbHTML('lbMeA',h);lbHTML('lbMeB',sec);$('lbMeN').firstChild.textContent=lt('name');if(!n)$('lbMeN').classList.add('need');const i=$('lbNm2');if(document.activeElement!==i)i.value=$('playerName').value;i.placeholder=lt('nameP')}
/* ---- شلّتي ---- */
let arnFilt='all';window.arnFl=k=>{arnFilt=k;arcSocial('friends')};
arcFriends=async function(seq){const [inc,out,inv]=await Promise.all([arcGet('requests/'+me),arcGet('out/'+me),arcGet('invites/'+me)]);const og=await Promise.all(Object.keys(out).filter(arcId).map(async u=>[u,await arcGet('requests/'+u+'/'+me)]));if(seq!==arcSeq)return;
 const p=arcCache.profiles,ids=[...new Set([...Object.keys(inc).filter(k=>inc[k]?.status==='accepted'),...og.filter(x=>x[1].status==='accepted').map(x=>x[0])])].filter(arcId),on=id=>!!p[id]?.online&&now()-Number(p[id]?.updated||0)<300000,nm=id=>esc(p[id]?.name||'لاعب'),fg=(id,z)=>crewFigure([0,0,0,0,0,frSkin(p[id]),0,0],z);
 ids.sort((a,b)=>Number(on(b))-Number(on(a))||Number(v3Fav(b))-Number(v3Fav(a)));const L=ids.filter(i=>arnFilt!=='on'||on(i));
 const card=id=>`<article class="ar-fc ${on(id)?'on':''}"><div class="f">${fg(id,128)}${v3Fav(id)?`<i class="fv">${LI(LIC.star)}</i>`:''}</div><div class="b"><b>${p[id]?.plate&&O5ITEM[p[id].plate]?NP({name:p[id].name,np:p[id].plate}):nm(id)}</b><small>${lt(on(id)?'on':'off')}</small></div><div class="a">${aB('ar-b',`arcInvite('${id}')`,tx('دعوة','Invite'))}<details><summary aria-label="${tx('خيارات','More')}">${LI(AI.dots)}</summary><div>${aB('',`v3JoinFriend('${id}')`,tx('ادخل غرفته العامة','Join public room'))}${aB('',`v3ToggleFav('${id}')`,v3Fav(id)?tx('شيله من المفضلين','Unfavourite'):tx('حطه بالمفضلين','Favourite'))}${aB('rd',`arcRemove('${id}')`,tx('إزالة الصديق','Remove friend'))}</div></details></div></article>`;
 const line=(id,t,b)=>`<div class="lb-row">${fg(id,42)}<span>${nm(id)}<small>${t}</small></span>${b}</div>`;
 const V=Object.entries(inv).filter(([i,v])=>arcId(i)&&/^\d{4}$/.test(String(v?.room))&&now()-v.ts<3600000),Q=Object.keys(inc).filter(i=>arcId(i)&&inc[i]?.status==='pending'),S=og.filter(x=>x[1].status==='pending');
 $('arcSocialBody').innerHTML=`<div class="arn ar-fp" dir="${lbDir()}">${V.length?`<h3>${tx('معزوم على','You are invited')}</h3>${V.map(([i,v])=>line(i,`${tx('غرفة','Room')} ${esc(String(v.room))}`,aB('go',`arcJoinInvite('${i}','${v.room}')`,tx('ادخل','Join'))+aB('',`arcDismiss('${i}')`,tx('رفض','Decline')))).join('')}`:''}${Q.length?`<h3>${tx('طلبات صداقة','Requests')}</h3>${Q.map(i=>line(i,tx('بده يصير صاحبك','Wants to be friends'),aB('go',`arcAccept('${i}',true)`,tx('قبول','Accept'))+aB('',`arcAccept('${i}',false)`,tx('رفض','Decline')))).join('')}`:''}
 ${ids.length?`<div class="ar-tb two">${[['all',tx('الكل','All')],['on',tx('المتصلين','Online')]].map(([k,l])=>aB(arnFilt===k?'on':'',`arnFl('${k}')`,l)).join('')}</div>`:''}<div class="ar-fg">${L.map(card).join('')}<div class="ar-add"><b>${LI(AI.plus)}${tx('ضيف صاحب','Add a friend')}</b><div class="ln"><input id="arcFriendCode" placeholder="${tx('كود صاحبك','Friend code')}" aria-label="${tx('كود صاحبك','Friend code')}" maxlength="128" dir="ltr">${aB('ar-b','arcRequest()',tx('ضيفه','Add'))}</div><small>${tx('كودك','Your code')}</small><div class="ln"><code dir="ltr">${esc(me)}</code>${aB('ar-b2',`arcCopy('${me}')`,tx('انسخ','Copy'))}</div></div></div>
 ${S.length?`<h3>${tx('طلبات بعثتها','Sent requests')}</h3>${S.map(([i])=>line(i,tx('بانتظار الموافقة','Pending'),aB('',`arcRemove('${i}')`,tx('إلغاء','Cancel')))).join('')}`:''}<div class="ar-two">${aB('ar-b2',"v4OpenGifts()",tx('هدايا الأصحاب','Gifts'))}${aB('ar-b2',"lbRank()",lt('rank'))}</div></div>`;friendPreview()};
/* السكين بالقائمة بيحتاج سطر بقواعد Firebase. إذا القاعدة رفضته، الأصحاب بيشوفوا لون البدلة العادي وكل إشي ثاني شغّال */
let skSyn='';{const f=window.arcSync;window.arcSync=async()=>{await f();if(!arcOn()||!arcName()||skSyn==='x'||skSyn===String(AV[5]))return;const v=AV[5];try{await arcSet('profiles/'+me+'/skin',v);skSyn=String(v)}catch(e){skSyn='x'}}}
/* دعوة وصلت وإنت باللوبي: كرت فوق بكبسة دخول */
const arCall=document.createElement('div');arCall.id='arCall';arCall.className='arn';arCall.hidden=true;arCall.setAttribute('role','status');document.body.append(arCall);
let arCallF=null,arCallT=0;const arCallSeen=new Set();window.arCallX=()=>{clearTimeout(arCallT);arCall.hidden=true;arCall.innerHTML=''};
async function arCallGot(sn){const L=Object.entries(sn.val()||{}).filter(([i,v])=>arcId(i)&&v&&/^\d{4}$/.test(String(v.room))&&now()-v.ts<600000&&!arCallSeen.has(i+v.ts)).sort((a,b)=>b[1].ts-a[1].ts);
 if(!L.length||room||document.body.classList.contains('o8-open'))return;const [i,v]=L[0];arCallSeen.add(i+v.ts);let x={};try{x=await arcGet('profiles/'+i)}catch(e){}if(room)return;
 arCall.dir=lbDir();arCall.innerHTML=`${crewFigure(frAv({x}),62)}<div><b>${esc(x.name||tx('صاحبك','A friend'))}</b><small>${tx('بدعوك على غرفة','invites you to room')} <bdi dir="ltr">${v.room}</bdi></small></div>${aB('ar-b',`arCallX();arcJoinInvite('${i}','${v.room}')`,tx('ادخل','Join'))}${aB('ar-x','arCallX()',LI(LIC.x),`aria-label="${lt('close')}"`)}`;arCall.hidden=false;lbFx('open');clearTimeout(arCallT);arCallT=setTimeout(arCallX,30000)}
{const f=window.arcSync;window.arcSync=async()=>{await f();if(!arcOn()||!arcName()||(arCallF&&arcUnsub.includes(arCallF)))return;arCallF=onValue(arcRef('invites/'+me),arCallGot,()=>{});arcUnsub.push(arCallF)}}
/* المزامنة الأولى بتسبق هالملف، فبنعيدها مرة؛ وكل ما يتغير السكين */
let arSyT=0;const arSyn=ms=>{clearTimeout(arSyT);arSyT=setTimeout(()=>{if(arcOn()&&arcName())arcSync().catch(()=>{})},ms)};arSyn(1800);
/* ---- جوّا الغرفة: الشلّة الحقيقية عالمنصة ---- */
function crewStrip(d){const E=Object.entries(d.players||{}).filter(([,p])=>p?.name).sort((a,b)=>(b[0]===me)-(a[0]===me)),k=E.filter(([,p])=>crewReady(p)).length,mine=crewReady(d.players[me]),o=E.slice(1),m=Math.ceil(o.length/2),R=[...o.slice(0,m).reverse(),E[0],...o.slice(m)].filter(Boolean);
 return `<div class="arn ar-crew n${Math.min(8,R.length)}"><div class="row">${R.map(([id,p])=>arMan(p,{id,me:id===me,host:id===d.host,c:(p.off?'away ':'')+(id===me?'c0':''),k:p.off?'off':crewReady(p)?'ok':'wait',b:p.off?LI(LIC.x):crewReady(p)?LI(AI.ok):'…'})).join('')}${R.length<4?aB('ar-slot',"copyInvite()",`<span>${LI(AI.plus)}</span><small>ابعت الرابط</small>`):''}</div>${arPod('#19d9ef')}<div class="ln"><b>جاهزين ${k} / ${liveN(d.players)}</b>${aB(mine?'ar-b2':'ar-b','crewReadyToggle()',mine?'إلغاء الجاهزية':'أنا جاهز',`aria-pressed="${mine}"`)}</div><div class="em">${O6EM.slice(0,6).map(([e,n])=>aB('',`react('${e}')`,e,`aria-label="${n}"`)).join('')}</div><small class="ar-mut">الجاهزية بتضل دقيقتين، والمضيف بيقدر يبدأ بأي وقت.</small></div>`}
function crewVS(d){if(!lbMotion()||document.hidden)return;const L=Object.values(d.players||{}).filter(isLive);if(L.length<2)return;$('crewVS')?.remove();const el=document.createElement('div');el.id='crewVS';const f=p=>`<div>${crewFigure(p.av,L.length===2?150:L.length<5?112:84)}<b>${esc(p.name)}</b></div>`;el.innerHTML=`<section><h2>${esc(HUBG[hubNow(d)][0])}</h2><div>${L.length===2?f(L[0])+'<strong>VS</strong>'+f(L[1]):L.map(f).join('')}</div></section>`;document.body.append(el);setTimeout(()=>el.remove(),1650)}
function crewPodium(s){const pt=p=>Number(p.score)||0,W=s.filter(p=>pt(p)===pt(s[0])),rk=p=>s.findIndex(q=>pt(q)===pt(p))+1,F=s.filter(p=>rk(p)<=3).slice(0,6),O=F.length===3?[F[1],F[0],F[2]]:F;
 return `<section class="arn ar-win"><h3>${W.length>1?'تعادل على القمّة':'بطل الشلّة'}</h3><div>${O.map(p=>`<article class="r${rk(p)} ${rk(p)===1?'cheer':''}">${crewFigure(p.av,rk(p)===1?132:98)}<b>${esc(p.name)}</b><em><strong>${rk(p)}</strong>${pt(p)} نقطة</em></article>`).join('')}</div></section><button class="secondary" onclick="shareRes()">شارك النتيجة</button>`}
// Separate practice records from ranked results. Offline expeditions are settled
// on return to the lobby, by receipt, once. The same daily limit applies to all.
function settleTrips(){
 let pending;try{pending=JSON.parse(localStorage.oxa_trip_queue||'[]')}catch{return}
 if(!Array.isArray(pending)||!pending.length)return;
 const s=ldS(),games=['kd','fl','fb','cold','df','st','pt','sn'],today=DAYK();
 const ids=arrOf(s.tripIds),pay=s.tripPay?.day===today?s.tripPay:{day:today,n:0};
 let tokens=0,points=0,added=0;
 s.solo=s.solo||{};s.hist=arrOf(s.hist);
 for(const x of pending.slice(-40)){
  if(!games.includes(x?.g)||typeof x.id!=='string'||ids.includes(x.id))continue;
  const r=s.solo[x.g]||{n:0,w:0,best:0},sc=clampTrip(x.sc),win=x.w===1;
  ids.push(x.id);r.n++;r.w+=+win;r.best=Math.max(r.best,sc);s.solo[x.g]=r;
  s.hist.push({g:x.g,t:+x.t||Date.now(),sc,w:+win,solo:1});added++;
  if(pay.n<5){tokens+=x.g==='sn'?0:x.g==='pt'&&win?90:win?50:25;points+=x.g==='pt'&&win?35:win?20:12;pay.n++}
 }
 if(added){
  s.tripIds=ids.slice(-80);s.tripPay=pay;s.hist=s.hist.slice(-100);
  s.bonus=(s.bonus||0)+tokens;snAdd(s,points);svS(s);
  const saved=arrOf(ldS().tripIds);
  if(!ids.slice(-Math.min(added,40)).every(i=>saved.includes(i)))return;
  if(points)setTimeout(()=>toast(tx('مكافأة اللعب الفردي','Solo rewards')+'  +'+tokens+' 🪙  ·  +'+points+' '+tx('باس','pass')),450)
 }
 localStorage.removeItem('oxa_trip_queue')
}
function clampTrip(n){return Math.floor(Math.max(0,Math.min(999999,Number(n)||0)))}
window.oxaSoloDone=(g,sc,w)=>{OxaLook.record(g,sc,w);settleTrips();if(!room)lbAll()};
window.addEventListener('pageshow',e=>{if(e.persisted){settleTrips();lbAll()}});
function settledPractice(loc,k,d){
 if(!loc||loc.paid)return;loc.paid=true;
 const player=d.players[me],sc=k==='fl'?d.fl.ok?.[me]?.n||0:player?.score||0;
 const won=k==='fl'?flRank(d)[0]===me:sc>0&&sc===Math.max(...Object.values(d.players).map(p=>p.score||0));
 window.oxaSoloDone(k,sc,won)
}
function soloStats(s){
 const rows=Object.entries(s.solo||{}).filter(([k,v])=>LBG[k]&&v.n).sort((a,b)=>b[1].n-a[1].n);
 if(!rows.length)return '';
 return '<h3>'+tx('لعبك الفردي','Solo record')+'</h3>'+rows.map(([g,v])=>`<div class="lb-row"><img alt="" src="${LBA[g]}"><span>${gN(g)}<small>${tx('المحاولات المكتملة','Finished')} ${lbNum(v.n)} · ${tx('الفوز','Wins')} ${lbNum(v.w)}</small></span><b>${g==='pt'&&+localStorage.oxa_night_time?lbNum(+localStorage.oxa_night_time)+'s':lbNum(v.best)}</b></div>`).join('')
}
const closet=document.createElement('dialog');closet.id='closet';document.body.append(closet);
function ownedSkins(){let s=ldS();return [0,1,2,3,4,5,6,7,...SKK.filter(k=>skOwn(k,s))]}
window.quickWear=(n=-1)=>{
 const owned=ownedSkins();if(n!==-1){if(!owned.includes(n))return;skWear(n);lbAll();closet.close();return}
 closet.dir=lbDir();closet.innerHTML=`<header><h2>${tx('خزانتك','Your locker')}</h2>${aB('closeX','closeCloset()',LI(LIC.x),'aria-label="'+lt('close')+'"')}</header>
 <p>${tx('اختار شخصيتك لكل الألعاب','Choose your player for all games')}</p><div class="closet-items">${owned.map(k=>`<button type="button" onclick="quickWear(${k})" aria-pressed="${skIx(AV)===k}">${skFig(k,82)}<b>${skName(k)}</b></button>`).join('')}</div>
 ${aB('shop-more','openSkins()',LI(AI.shirt)+tx('غرفة اللبس والمتجر','Shop & dressing room'))}`;
 if(!closet.open)closet.showModal()
};
window.closeCloset=()=>closet.close();
window.openSkins=()=>{closet.close();arnShop('sk')};
let previewDispose=()=>{};
closet.addEventListener('close',()=>previewDispose());
window.oxaTry=async n=>{
 if(!SKA[n])return;
 previewDispose();let disposed=false,id=0,renderer;
 previewDispose=()=>{disposed=true;cancelAnimationFrame(id);renderer?.dispose();renderer?.forceContextLoss?.();renderer=null};
 closet.dir=lbDir();closet.innerHTML=`<header><h2>${esc(skName(n))}</h2>${aB('closeX','closeCloset()',LI(LIC.x),'aria-label="'+lt('close')+'"')}</header><div class="oxa-rotate">${skFig(n,234)}</div><p class="hint">${tx('جاري تجهيز مجسّم دفشة','Loading Dafsha preview')}</p><div class="try-foot">${aB('shop-more','closeCloset()',tx('رجوع للمتجر','Back to shop'))}</div>`;
 if(!closet.open)closet.showModal();
 const pane=closet.querySelector('.oxa-rotate'),msg=closet.querySelector('.hint');
 try{
  const kill=await L3.view(pane,n,()=>disposed).catch(e=>null);if(kill){if(disposed)return kill();const o=previewDispose;previewDispose=()=>{o();kill()};msg.textContent=tx('اسحب لتدويره، واكبس عليه','Drag to rotate, tap it');return}if(disposed)return;
  const T=await K3.load();if(disposed)return;
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(34,1,.1,50);
  const hero=DFG.hero(0,dfAv(AV),'',n);scene.add(hero.g);
  const key=new T.DirectionalLight(0xfff4e6,2.4);key.position.set(3,5,4);
  scene.add(key,new T.HemisphereLight(0xfffaff,0x91afd9,2.1));
  renderer=new T.WebGLRenderer({alpha:true,antialias:true});const w=pane.clientWidth,h=pane.clientHeight;renderer.setSize(w,h);renderer.setPixelRatio(Math.min(1.5,devicePixelRatio));cam.aspect=w/h;cam.updateProjectionMatrix();cam.position.set(0,1.28,4.15);cam.lookAt(0,1,0);
  pane.replaceChildren(renderer.domElement);msg.textContent=tx('مجسّم دفشة · اسحب لتدويره','Dafsha model · drag to rotate');
  let angle=.28,start=null,prev=0;
  pane.onpointerdown=e=>{start=e.clientX;pane.setPointerCapture(e.pointerId)};
  pane.onpointermove=e=>{if(start==null)return;angle+=(e.clientX-start)*.021;start=e.clientX};
  pane.onpointercancel=pane.onlostpointercapture=pane.onpointerup=()=>start=null;
  function spin(t){
   if(disposed||!closet.open)return;id=requestAnimationFrame(spin);
   if(t-prev<32)return;prev=t;
   hero.g.rotation.y=angle+(start==null&&lbMotion()?.15*Math.sin(t*.001):0);renderer.render(scene,cam)
  }spin(100)
 }catch{msg.textContent=tx('معاينة السكن بوضع التوافق','Compatibility preview')}
};
let dressFilter='all';
window.pickFilter=key=>{dressFilter=key;shopR()};
function dressFilters(){
 return '<div class="gear-filters">'+[['all','الكل','All'],['cheap','ضمن رصيدك','Affordable'],['new','غير مملوك','Unowned'],['earned','مكافآت','Earned'],['r2','مميز','Rare'],['r3','نادر','Super rare'],['r4','ملحمي','Epic'],['r5','أسطوري','Legendary'],['r6','خرافي','Mythic']].map(([k,a,b])=>aB(k===dressFilter?'sel':'',`pickFilter('${k}')`,tx(a,b))).join('')+'</div>'
}
function skinList(list,s){
 return list.filter(n=>dressFilter==='all'||(dressFilter==='new'&&!skOwn(n,s))||(dressFilter[0]==='r'&&SKDB[n][2]===+dressFilter[1])||(dressFilter==='cheap'&&skSale(n)&&!skOwn(n,s)&&skPrice(n)<=coinsOf(s))||(dressFilter==='earned'&&SKDB[n][4]!=='shop'))
}
function skinShelves(s,F,earn,G,H,rare){
 const offer=skinList(F,s),V=vault(),safe=skinList(V,s),away=skinList(VLT.filter(n=>!V.includes(n)).sort((a,b)=>vltIn(a)-vltIn(b)),s),regular=skinList(SKSH.filter(n=>!F.includes(n)&&SKDB[n][2]<5),s),gifts=skinList(earn,s);
 let out=dressFilters();
 if(safe.length)out+=`<section class="ar-vlt">${H(tx('الخزنة','The Vault'),left('w'))}<p>${tx('السكينات الأسطورية بتنباع هون بس، أربعة كل أسبوع.','Legendary skins are only sold here, four each week.')}</p>${G(safe,skCell,'vl')}</section>`;
 if(offer.length)out+=H(tx('عروض اليوم','Today’s deals'),tx('بتتبدل بعد ','New in ')+`<b dir="ltr">${arnLeft()}</b>`)+G(offer,skCell,'of');
 if(regular.length)out+=H(tx('سكينات المتجر','Shop skins'),lbFr(regular.filter(x=>skOwn(x,s)).length,regular.length))+G(regular.sort(dressFilter==='cheap'?(a,b)=>skPrice(a)-skPrice(b):rare),skCell);
 if(away.length)out+=H(tx('راجعين للخزنة','Coming back to the vault'))+G(away,skCell);
 if(gifts.length)out+=H(tx('سكينات المكافآت','Earned skins'),tx('ما بتنشرى','Not for sale'))+G(gifts.sort(rare),skCell);
 if(!offer.length&&!regular.length&&!gifts.length&&!safe.length&&!away.length)out+='<p class="no-gear">'+tx('ما في سكن ضمن هالاختيار. اجمع مكافآت المهام أو غيّر الفلتر.','No matches. Claim quest rewards or switch filters.')+'</p>'+aB('ar-b2',"sxOpen('ch')",tx('مهماتك','Quests'));
 return out
}
function setShelves(s,G,H){
 const crown=(n,t,sub)=>{const [f,q]=setGoal(n),v=Math.min(q,f(s)),own=skOwn(n,s);return `<button type="button" class="st-hd ${own?'got':setCan(n,s)?'can':''}" style="${rBg(SKDB[n][2])}" onclick="${setCan(n,s)?`arnCrown(${n})`:`arnSet('cr','sk${n}')`}">${skFig(n,104,own||SKDB[n][4][0]==='c'?'':'sil')}<span class="tt"><small>${sub}</small><b>${t}</b>${own?`<em class="ok">${tx('التاج معك','Crown claimed')}</em>`:aBar(v,q)}</span>${setCan(n,s)?`<span class="ar-b gold">${tx('استلم','Claim')}</span>`:''}</button>`};
 return `<p class="ar-mut">${tx('كمّل العدد من أي مجموعة وبيفتح تاجها. التيجان والسرّيات ما بتنشرى بالعملات.','Collect enough skins from a set to unlock its crown. Crowns and secrets are never sold.')}</p>`+Object.entries(SETS).map(([k,x])=>`<div class="ar-set">${crown(x.c,tx(...x.n),skName(x.c))}<details ${setOpen[k]?'open':''} ontoggle="setOpen['${k}']=this.open"><summary><span class="mr">${x.m.length} ${tx('سكين','skins')}${LI('<path d="M6 9l6 6 6-6"/>')}</span></summary>${G(x.m.slice().sort((a,b)=>skOwn(b,s)-skOwn(a,s)||SKDB[a][2]-SKDB[b][2]),skCell)}</details></div>`).join('')+H(tx('السرّيات','Secrets'),lbFr(Object.values(SECR).filter(x=>skOwn(x[0],s)).length,3))+Object.values(SECR).map(x=>crown(x[0],skOwn(x[0],s)?skName(x[0]):'؟؟؟',x[3][aEn()?1:0])).join('')
}
const setOpen=window.setOpen={};
function passport(s){
 const skin=skIx(AV),n=SKK.filter(k=>skOwn(k,s)).length+8,t=snTier(snOf(s).p),d=qList(s,'d').filter(q=>q.dn).length;
 return `<div class="passport">${aB('',"quickWear()",LI(AI.shirt)+`<b>${skName(skin)}</b><small>${lbFr(n,SKK.length+8)} ${tx('سكن','skins')}</small>`)}${aB('',"sxOpen('pass')",LI(LIC.med)+`<b>${tx('الباس','Pass')}</b><small>${lbFr(t,SEAS.max)}</small>`)}${aB('',"sxOpen('ch')",LI(LIC.tgt)+`<b>${tx('مهام اليوم','Today')}</b><small>${lbFr(d,3)}</small>`)}</div>`
}
window.fastSelect=k=>{if(!LBG[k])return;if(k===lbG)lbOpen(k);else lbPick(k)};
function quickGames(){
 const f=[...new Set(['df','pt',lbG,'an','sn','st','cold','fb','kd','fl','jb'])].slice(0,5);
 return '<div class="fast-row">'+f.map(k=>aB(k===lbG?'selected':'',`fastSelect('${k}')`,`<img alt="" src="${LBA[k]}"><b>${k==='pt'?tx('البترا','Petra'):gN(k)}</b>`,`aria-label="${gN(k)}" aria-pressed="${k===lbG}"`)).join('')+'</div>'
}

skFix();
try{localStorage.jb_av=JSON.stringify(AV);settleTrips()}catch(err){console.warn('Trip',err)}
