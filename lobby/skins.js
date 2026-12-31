/* ===== السكينات: 100 شخصية 3D: 92 خاصة و8 ألوان مجانية (المصدر lobby/art/src/skin.py وskin2.py). الرقم هو خانة اللبس AV[5]، فبيمشي مع اللاعب بكل الغرف بدون حقل جديد ===== */
const SKA=window.OXSK,SKB=['سماوي','برتقالي','أحمر','بنفسجي','أخضر','أزرق','زهري','أبيض'],SKBE=['Cyan','Orange','Red','Purple','Green','Blue','Pink','White'];
/* [عربي، إنجليزي، ندرة 2-6، السعر، المصدر، وصف] المصدر: shop / f الباس المجاني / v باس VIP / l مستوى / m إتقان لعبة / g الإتقان الذهبي / c تاج مجموعة / x سرّي */
const SKDB={
16:['أوكس','Ox',2,0,'l5','الروبوت اللي بلّش كل القصة.'],
17:['الشيف','The Chef',3,0,'msn','برغره بيحكوا عنه بكل عمّان.'],
18:['الكابتن','The Captain',3,0,'mfb','رقم 10، وما بيضيّع بلنتي.'],
19:['المحقق','The Detective',3,0,'mcold','بيشوف اللي غيره ما بيشوفه.'],
20:['النشمي','Al Nashmi',4,9500,'shop','دلّته دايماً سخنة، وبيته مفتوح.'],
21:['النينجا','The Ninja',4,0,'mdf','بتسمع صوته بعد ما تطيح.'],
22:['القبطان','The Pirate',4,11000,'shop','ضيّع الخريطة، ولقى الكنز.'],
23:['الرائد','The Astronaut',3,0,'l15','أول واحد لعب جمعة بوكس بدون جاذبية.'],
24:['الدي جي','DJ Neon',3,4800,'shop','إذا وقفت الموسيقى، وقفت اللعبة.'],
25:['صبّور','Sabbour',2,2600,'shop','صبّار، بس بيحب الحضن.'],
26:['الفارس','The Knight',4,0,'mkd','حارس مملكة المعلومات.'],
27:['المارد','The Genie',4,12500,'shop','ثلاث أمنيات، والرابعة بعملات.'],
28:['المومياء','The Mummy',3,0,'l25','نامت 3000 سنة وصحيت تلعب.'],
29:['ملك البحر','Sea King',4,10500,'shop','ثمن إيدين، وكلهم بيكبسوا الجواب.'],
30:['الذئب','The Wolf',3,6200,'shop','بيطلع بالليل وبيلعب للفجر.'],
31:['الصقر الذهبي','Golden Falcon',5,26000,'shop','بيشوف الجواب من فوق الغيم.'],
32:['التنين','The Dragon',5,30000,'shop','لا تلعب معه إذا خسران.'],
33:['حارس البترا','Petra Guardian',5,28000,'shop','واقف بالسيق من قبل ما ينكتب التاريخ.'],
34:['المجرّة','Galaxy',5,32000,'shop','جوّاه نجوم أكثر من السما.'],
35:['ملك النار','Fire King',5,29000,'shop','خطوته بتترك أثر.'],
36:['ولد الثلج','Snow Kid',2,0,'f2','أول ثلجة، وأول واحد برّا.'],
37:['البطريق','The Penguin',3,0,'f22','سمّاعاته ما بينزلوا عن راسه.'],
38:['رجل الثلج','Snowman',2,0,'f10','لا تلعبوا جنب الصوبة.'],
39:['المتزلّج','Snowboarder',3,0,'v5','نازل بسرعة وما بيعرف يوقف.'],
40:['وحش الجليد','The Yeti',5,0,'f40','شكله بيخوّف، وقلبه أبيض مثله.'],
41:['محارب الصقيع','Frost Warrior',4,0,'v26','فاسه بتجمّد الوقت.'],
42:['ملك الشتاء','Winter King',5,0,'v40','صاحب الموسم، وآخر باب بالباس.'],
43:['الجوكر','The Joker',4,0,'mjb','بيضحك قبل ما تعرف ليش.'],
44:['البطل الذهبي','Golden Champion',5,0,'l45','الكأس ما بيترك إيده.'],
45:['الساحرة','The Witch',4,11500,'shop','كل نجمة إلها تعويذة.'],
46:['البطلة','Super Star',4,12000,'shop','بتوصل قبل ما تطلب المساعدة.'],
47:['بنت التطريز','Embroidery Girl',4,10000,'shop','كل غرزة بثوبها إلها حكاية.'],
48:['المغامرة','The Explorer',3,5400,'shop','خريطتها ما بتخلص.'],
49:['ملكة القلوب','Queen of Hearts',5,25000,'shop','كلمتها آخر كلمة بالطاولة.'],
50:['الساموراي','The Samurai',5,0,'mfl','ضربة وحدة قبل ما تدق الساعة.'],
51:['الكريستال','Crystal',4,13000,'shop','صخر من برّا، وضو من جوّا.'],
52:['الجندي النبطي','Nabataean Soldier',4,0,'gpt','حارس القوافل، وعارف كل درب بالسيق.'],
53:['ملك الأنباط','Nabataean King',5,0,'cjo','الوردة اللي انحفرت بالصخر إلها صاحب.'],
54:['فارسة البادية','Desert Rider',4,14500,'shop','صقرها بيرجع لإيدها من آخر الدنيا.'],
55:['بيّاع القهوة','Coffee Seller',3,5600,'shop','رنّة فناجينه بتصحّي الحارة.'],
56:['غوّاص العقبة','Aqaba Diver',3,6400,'shop','حافظ المرجان بالاسم.'],
57:['روح وادي رم','Spirit of Wadi Rum',5,34000,'shop','رمل ونجوم، وهدوء ما بيخوّف.'],
58:['الجمل','The Camel',4,0,'gst','صبره أطول من الصحراوي.'],
59:['سوّاق عمّان','Amman Driver',3,5200,'shop','بيعرف طريق ما فيه أزمة.'],
60:['الدبّيك','The Dabke Dancer',4,13500,'shop','أول الصف، والأرض بتردّ عليه.'],
61:['حبّة الفلافل','Falafel',2,0,'gsn','مقرمش من برّا وطري من جوّا.'],
62:['سائق الرالي','Rally Driver',3,6800,'shop','الفرامل عنده اقتراح.'],
63:['الملاكم','The Boxer',3,0,'gfb','بيوقف كل مرة بعد العدّ.'],
64:['الإطفائي','The Firefighter',3,6000,'shop','بيوصل قبل ما تكمّل الجملة.'],
65:['الدكتورة','The Doctor',3,5800,'shop','وصفتها: جولة قبل النوم.'],
66:['العالِم المجنون','Mad Scientist',5,0,'cct','التجربة رقم 100 نجحت. تقريباً.'],
67:['السكيتر','The Skater',3,0,'gfl','وقع ألف مرة، وقام ألف وواحدة.'],
68:['الطيّار','The Pilot',3,7200,'shop','الغيم بالنسبة إله شارع.'],
69:['فنّان الشارع','Street Artist',4,0,'gjb','كل حيط أبيض هو سؤال.'],
70:['الميكانيكي','The Mechanic',2,3400,'shop','بيعرف العطل من الصوت.'],
71:['الأسد','The Lion',5,0,'can','ما بيزأر إلا إذا في داعي.'],
72:['الثعلب','The Fox',3,7000,'shop','عنده خطة، وعنده خطة للخطة.'],
73:['الباندا','The Panda',3,0,'gdf','بيدفش بلُطف.'],
74:['القط المحظوظ','Lucky Cat',2,4000,'shop','بيلوّحلك، والحظ بيلحقه.'],
75:['القرش','The Shark',4,15500,'shop','بيبتسم كثير، وهاي المشكلة.'],
76:['الضفدع','The Frog',2,3000,'shop','نطّة وحدة بتكفّي.'],
77:['الأرنب','The Rabbit',3,5400,'shop','سريع، وبيعرف إنه سريع.'],
78:['البومة','The Owl',3,6600,'shop','بتجاوب قبل ما تخلص السؤال.'],
79:['الدب','The Bear',3,7600,'shop','حضنه بيوزن 300 كيلو.'],
80:['الميكا','The Mecha',5,0,'l48','عشرين طن، وبيرقص.'],
81:['الفضائي','The Alien',3,7800,'shop','إجا زيارة، وعجبه المنسف.'],
82:['الروبوت القديم','Retro Bot',2,3800,'shop','ما بيحدّث حاله، وما بيخرب.'],
83:['السايبورغ','The Cyborg',4,0,'l35','نصّه إنسان، ونصّه تحديث.'],
84:['صيّادة النجوم','Star Huntress',4,16000,'shop','بتجمع نجوم، وما بترجّع ولا وحدة.'],
85:['الهولوغرام','The Hologram',5,36000,'shop','مش موجود، بس بيفوز.'],
86:['الثقب الأسود','Black Hole',6,0,'csp','حتى الضو ما بيقدر يتركه.'],
87:['قطعة القمر','Piece of the Moon',4,15000,'shop','بيسهر معك للآخر.'],
88:['الزومبي','The Zombie',3,6200,'shop','رجع بس عشان يكمّل الجولة.'],
89:['الهيكل العظمي','The Skeleton',4,14000,'shop','بيعزف عود، وإيقاعه من عظامه.'],
90:['مصّاص الدماء','The Vampire',4,16000,'shop','بيشرب عصير رمّان. بيحكي.'],
91:['الشبح','The Ghost',3,5000,'shop','بيخاف من العتمة، فحامل فانوس.'],
92:['راس اليقطين','Pumpkin Head',3,7400,'shop','ضحكته بتضوّي الطريق.'],
93:['حاصد الأرواح','The Reaper',6,0,'cnt','بيستنى دوره بكل أدب.'],
94:['الفزّاعة','The Scarecrow',3,5800,'shop','الغراب صاحبه الوحيد.'],
95:['طبيب الطاعون','Plague Doctor',4,0,'gcold','عنده دوا لكل إشي، إلا الخسارة.'],
96:['العنقاء','The Phoenix',5,38000,'shop','كل خسارة عندها بداية جديدة.'],
97:['حورية البحر','The Mermaid',4,14500,'shop','البحر بيسكت لما تحكي.'],
98:['القزم الحدّاد','Dwarf Smith',3,8000,'shop','طوله متر، وشاكوشه مترين.'],
99:['رامية الغابة','Forest Archer',4,13000,'shop','السهم بيوصل قبل صوته.'],
100:['الفالكيري','The Valkyrie',5,0,'gkd','بتنزل من فوق، والمعركة بتخلص.'],
101:['ميدوسا','Medusa',5,40000,'shop','لا تطلّع بعيونها أكثر من ثانيتين.'],
102:['المينوتور','The Minotaur',4,15500,'shop','المتاهة بيته، وإنت الضيف.'],
103:['فارس الظل','Shadow Knight',6,0,'clg','آخر واحد بيضل واقف.'],
104:['سيّد العاصفة','Storm Lord',5,39000,'shop','الغيمة الوحيدة اللي إلها رأي.'],
105:['أوكس الأسود','Black Ox',6,0,'x1','أول سرّ. ذهب وصخر بركاني.'],
106:['أوكس الكروم','Chrome Ox',6,0,'x2','كل ما تحرّك، بيتغيّر لونه.'],
107:['إمبراطور أوكسا','Emperor of OXA',6,0,'x3','ما في بعده إشي.']};
SKDB[33][4]='mpt';SKDB[33][3]=0;SKDB[48][4]='mst';SKDB[48][3]=0;
const SKK=Object.keys(SKDB).map(Number),skNo=id=>/^sk\d+$/.test(id||'')?+id.slice(2):0;
const SKC=['','#19d9ef','#35d07f','#3f9bff','#a56bff','#ffb72e','#ff4f8b'];
const skOwn=(n,s=ldS())=>n<16||arrOf(s.own).includes('sk'+n);
const skIx=a=>{const n=Number(a?.[5])||0;return n<16?((n%8)+8)%8:SKA[n]?n:0};
const skName=n=>n<16?(lbL==='en'?SKBE:SKB)[n%8]:SKDB[n][lbL==='en'?1:0];
/* ===== المجموعات: كمّل العدد المطلوب من أي مجموعة، والتاج إلك. ما بينشرى ===== */
const SETS={
 jo:{n:['أهل الأردن','People of Jordan'],c:53,q:8,m:[20,25,33,47,48,52,54,55,56,57,58,59,60,61]},
 ct:{n:['أبطال المدينة','City Heroes'],c:66,q:8,m:[17,18,19,24,46,62,63,64,65,67,68,69,70]},
 an:{n:['مملكة الحيوانات','Animal Kingdom'],c:71,q:9,m:[29,30,31,37,40,72,73,74,75,76,77,78,79]},
 sp:{n:['الفضاء والآلات','Space and Machines'],c:86,q:9,m:[16,23,34,51,80,81,82,83,84,85,87]},
 nt:{n:['سكّان الليل','Night Crew'],c:93,q:8,m:[28,43,45,88,89,90,91,92,94,95]},
 lg:{n:['الأساطير','Legends'],c:103,q:12,m:[21,22,26,27,32,35,41,44,49,50,96,97,98,99,100,101,102,104]}};
const setN=(k,s)=>SETS[k].m.filter(n=>skOwn(n,s)).length,skSet=n=>Object.keys(SETS).find(k=>SETS[k].c===n||SETS[k].m.includes(n));
const crownN=s=>Object.values(SETS).filter(x=>skOwn(x.c,s)).length;
/* السرّيات: [رقم، المطلوب، العدّاد، الشرح] */
const SECR={x1:[105,3,crownN,['خذ 3 تيجان','Claim 3 crowns']],x2:[106,55,s=>SKK.filter(n=>n!==106&&n!==107&&skOwn(n,s)).length,['اجمع 55 سكين خاص','Collect 55 special skins']],x3:[107,6,crownN,['خذ التيجان الستة','Claim all 6 crowns']]};
const setGoal=n=>{const c=SKDB[n][4],k=c.slice(1);return c[0]==='c'?[s=>setN(k,s),SETS[k].q]:c[0]==='x'?[SECR[c][2],SECR[c][1]]:null};
const setCan=(n,s)=>{const g=setGoal(n);return !!g&&!skOwn(n,s)&&g[0](s)>=g[1]},setReady=s=>SKK.filter(n=>setCan(n,s));
/* ===== الخزنة: الأسطوري بينباع هون بس. 4 كل أسبوع بالدور، فولا واحد بيغيب أكثر من أسبوعين ===== */
const VLT=[31,57,101,34,96,49,85,32,104,35],vltW=()=>{const [y,m,d]=WEEKK().slice(1).split('-').map(Number);return Math.round((Date.UTC(y,m-1,d)-Date.UTC(2026,11,26))/6048e5)};
const vault=(w=vltW())=>[0,1,2,3].map(i=>VLT[(((w*4+i)%10)+10)%10]),vltIn=n=>{const w=vltW();for(let i=0;i<9;i++)if(vault(w+i).includes(n))return i;return 0},skSale=n=>SKDB[n][4]==='shop'&&(SKDB[n][2]<5||vault().includes(n));
/* مقعد بغرف الانتظار: السكين واقف وصورته بالزاوية */
function skSeat(p,s){return `<span class="skw">${crewFigure(p?.av,s)}<span class="n-av">${SK3(p||{},34)}</span></span>`}
function crewFigure(a,size,cls=''){return `<span class="skf ${cls}" ${size?`style="--s:${size}px"`:''} aria-hidden="true"><img alt="" src="${SKA[skIx(a)]}" draggable="false" decoding="async"></span>`}
const skFig=(n,size,cls)=>crewFigure([0,0,0,0,0,n,0,0],size,cls);
for(const n of SKK)O5ITEM['sk'+n]={id:'sk'+n,type:'cr',name:SKDB[n][0],price:SKDB[n][3],color:SKC[SKDB[n][2]],rare:SKDB[n][2],src:SKDB[n][4]==='shop'?'':SKDB[n][4],sk:n};
window.skWear=n=>{if(!SKA[n]||!skOwn(n))return;AV[5]=n;avEd();const s=ldS();s.eq=s.eq||{};s.eq.cr=n<16?'':'sk'+n;svS(s);if(room&&data?.players?.[me])update(R('players/'+me),{av:AV}).catch(()=>{});arcSync()};
/* مظهر محفوظ ما عاد إلك (مثلاً بعد مسح الحساب) بيرجع لبدلة مجانية */
const skFix=()=>{const s=ldS(),e=skNo(s.eq?.cr);if(AV[5]>15&&!skOwn(AV[5],s))AV[5]%=8;else if(e&&AV[5]<16&&skOwn(e,s)&&!localStorage.getItem('jb_skset')){AV[5]=e;localStorage.setItem('jb_av',JSON.stringify(AV))}try{localStorage.setItem('jb_skset','1')}catch(e){}};
/* ===== إتقان الألعاب: من أرقامك الحقيقية من أول يوم لعبت ===== */
const mstC=(s,k,f)=>{if(k==='cold'){let o={};try{o=JSON.parse(localStorage.getItem('oxa8-cold-best')||'{}')}catch(e){}return Math.max(Object.keys(o).length,s.solved||0)}if(k==='sn')return s.m3d||0;const solo=s.solo?.[k]?.[f==='wins'?'w':'n']||0;
 if(k==='pt'||k==='st')return solo;return solo+Object.entries(s.v3Career||{}).filter(([g])=>g!=='cold'&&lbKey(g)===k).reduce((a,[,x])=>a+(+x[f]||0),0)};
const mP=n=>['played',n],mW=n=>['wins',n],MST={
 pt:[[mW(2),RW.c(100)],[mW(5),RW.x(200)],[mW(10),RW.c(250)],[mW(16),RW.x(400)],[mW(25),RW.i('sk33')]],
 st:[[mP(3),RW.c(100)],[mP(7),RW.x(200)],[mP(14),RW.c(250)],[mP(22),RW.x(400)],[mP(35),RW.i('sk48')]],
 kd:[[mP(3),RW.c(150)],[mP(8),RW.x(250)],[mW(3),RW.c(300)],[mP(20),RW.c(400)],[mW(8),RW.i('sk26')]],
 jb:[[mP(5),RW.c(150)],[mP(20),RW.x(250)],[mW(3),RW.c(300)],[mP(50),RW.c(400)],[mW(12),RW.i('sk43')]],
 fl:[[mP(3),RW.c(150)],[mP(8),RW.x(250)],[mW(3),RW.c(300)],[mP(25),RW.c(400)],[mW(10),RW.i('sk50')]],
 fb:[[mP(2),RW.c(150)],[mP(6),RW.x(250)],[mW(2),RW.c(300)],[mP(12),RW.c(400)],[mW(5),RW.i('sk18')]],
 df:[[mP(3),RW.c(150)],[mP(10),RW.x(250)],[mW(3),RW.c(300)],[mP(25),RW.c(400)],[mW(8),RW.i('sk21')]],
 sn:[[mP(1),RW.c(150)],[mP(3),RW.x(250)],[mP(7),RW.c(300)],[mP(12),RW.c(400)],[mP(20),RW.i('sk17')]],
 cold:[[mP(1),RW.c(150)],[mP(3),RW.x(250)],[mP(6),RW.c(300)],[mP(10),RW.c(400)],[mP(15),RW.i('sk19')]]};
/* الإتقان الذهبي: 3 خطوات بعد الطريق العادي */
{const G={pt:[mW(35),mW(50),mW(70),52],st:[mP(50),mP(75),mP(100),58],kd:[mW(14),mW(22),mW(35),100],jb:[mW(20),mW(32),mW(50),69],fl:[mW(16),mW(25),mW(40),67],fb:[mW(9),mW(15),mW(25),63],df:[mW(14),mW(22),mW(35),73],sn:[mP(30),mP(45),mP(60),61],cold:[mP(20),mP(26),mP(32),95]};for(const k in G)MST[k].push([G[k][0],RW.x(600)],[G[k][1],RW.c(800)],[G[k][2],RW.i('sk'+G[k][3])])}
const mstG=s=>s.mst=s.mst||{},mstV=(s,k,i)=>Math.min(MST[k][i][0][1],mstC(s,k,MST[k][i][0][0])),mstOk=(s,k,i)=>mstV(s,k,i)>=MST[k][i][0][1],mstHas=(s,k,i)=>arrOf(mstG(s)[k]).includes(i+1);
const mstReady=s=>Object.keys(MST).flatMap(k=>MST[k].map((_,i)=>[k,i])).filter(([k,i])=>mstOk(s,k,i)&&!mstHas(s,k,i));
const mstT=(k,i)=>{const [f,n]=MST[k][i][0];return k==='pt'?tx(`انجُ ${n} مرّات`,`Escape ${n} times`):k==='st'?tx(`أيام خدمة · ${n}`,`Service days · ${n}`):k==='cold'?tx(`احلّ ${n} قضايا`,`Solve ${n} cases`):k==='sn'?tx(n===1?'خلّص أول يوم':`خلّص ${n} أيام`,`Finish ${n} days`):f==='wins'?tx(`اربح ${n} مرات`,`Win ${n} times`):tx(`العب ${n} مرات`,`Play ${n} times`)};
/* ===== مهام الموسم: قائمة طويلة بتضل لآخر الموسم ===== */
const SQ=[['r',25,'العب 25 جولة',250,100],['w',5,'اربح 5 مرات',300,100],['rm',10,'العب 10 مرات مع أصحابك',350,150],['pd',5,'العب دفشة 5 مرات',250,100],['pk',5,'العب مملكة المعلومات 5 مرات',250,100],['pf',5,'العب ساعة الحسم 5 مرات',250,100],['pb',5,'العب رقم 1 خمس مرات',250,100],['sv',4,'احلّ 4 قضايا باردة',300,100],['sd',5,'خلّص 5 أيام بمعلّم',300,100],['f',6,'كمّل 6 جلسات من ألعاب الجمعة',300,100],['w',20,'اربح 20 مرة',700,250],['r',120,'العب 120 جولة',800,300],['pn',3,'انجُ من البترا 3 مرات',450,160],['sh',5,'كمّل 5 أيام بالمحطة مع زبائن',400,150],['solo',12,'كمّل 12 لعبة فردية',350,120]];
window.snBase=(s,old)=>{const q=snOf(s);if(!q.qb)q.qb=Object.fromEntries(Object.keys(MET).map(m=>[m,MET[m](old)]))};
const sqV=(s,i)=>{const [t,n]=SQ[i],b=snOf(s).qb;return b?Math.min(n,Math.max(0,MET[t](s)-(b[t]??MET[t](s)))):0},sqHas=(s,i)=>arrOf(snOf(s).qc).includes(i),sqReady=s=>SQ.map((_,i)=>i).filter(i=>sqV(s,i)>=SQ[i][1]&&!sqHas(s,i));
/* ===== هدية اليوم: 7 أيام بتعيد نفسها، واليوم اللي بتغيبه ما بيضيّع دورك ===== */
const DGF=[60,80,100,120,150,200,400],dgOk=s=>s.dl?.k!==DAYK(),dgAt=s=>(s.dl?.n||0)%7;
/* ===== كم جائزة بتستناك بصفحة المهام ===== */
const qReady=s=>{let n=dgOk(s)?1:0;for(const P of['d','w']){const p=s.ch?.[P],k=P==='d'?DAYK():WEEKK();if(p?.k!==k)continue;const cl=p.cld?arrOf(p.cl):arrOf(p.done);n+=arrOf(p.done).filter(i=>!cl.includes(i)).length+(cl.length>=3&&!p.all?1:0)}return n+sqReady(s).length+mstReady(s).length};
