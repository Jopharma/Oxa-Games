/* التنقل: نفس o5Set مع حركة وصوت */
const lbSetP=o5Set;let lbFirst=true;o5Set=function(p,h=true){const was=o5Page;if(p!=='games')arnPick=false;lbSetP(p,h);if(document.body.classList.contains('inroom'))return;document.body.dataset.lbt=lbTab;if(p==='friends'){tab('join');const a=document.activeElement;if(a?.closest?.('.arc-dialog-tabs'))a.blur()}lbAll();if(was!==p&&!lbFirst){lbFx('nav');O5HOME.classList.remove('lb-pg');void O5HOME.offsetWidth;O5HOME.classList.add('lb-pg');setTimeout(()=>O5HOME.classList.remove('lb-pg'),300)}if(p==='home')setTimeout(()=>{if(o5Page==='home'&&!document.body.classList.contains('inroom'))lbLevelUp()},450)};
const lbShow=show;show=function(id){lbShow(id);if(id==='home'){lbAll();arnWin();setTimeout(lbLevelUp,700)}};
/* الغرف والدخول بالكود صاروا مع الأصحاب */
const lbArcGo=window.arcGo;window.arcGo=(id,pub=false)=>{if(id!=='arcJoin')return lbArcGo(id,pub);o5Set('friends');tab(pub?'pub':'join');requestAnimationFrame(()=>{$('arcJoin').scrollIntoView({block:'center'});if(!pub&&matchMedia('(pointer:fine)').matches)$('joinCodeInput').focus({preventScroll:true})})};
window.oxaRoomSection=r=>{if(!r)return o5Set('games');o5Set('friends');tab('pub');requestAnimationFrame(()=>$('arcJoin').scrollIntoView({block:'center'}))};
onValue(ref(db,'.info/connected'),v=>{lbOn=!!v.val();if(!document.body.classList.contains('inroom'))lbAll()},()=>{});
{const B=$('lbBg');if(!document.documentElement.classList.contains('lite')){let h='';for(let i=0;i<26;i++){const w=3+(i*37%6),d=9+(i*53%11);h+=`<u style="left:${(i*83+7)%100}%;--w:${w}px;--d:${d}s;--e:-${(i*61)%d}s;--x:${(i%2?1:-1)*(20+i*7%60)}px"></u>`}B.insertAdjacentHTML('beforeend',h)}}
for(const mq of['(min-width:900px) and (min-height:520px)','(max-height:519px) and (orientation:landscape)'])matchMedia(mq).addEventListener?.('change',()=>lbHome());
$('oxaBootStatus').hidden=true;lbAll();
setTimeout(()=>{if(q&&!document.body.classList.contains('inroom'))oxEntryOpen(q);lbFirst=false;const b=$('lbBoot');if(b){b.classList.add('off');setTimeout(()=>b.remove(),400)}},0);
if($('friendTop'))new MutationObserver(()=>lbNav()).observe($('friendTop'),{childList:true,characterData:true,subtree:true});
window.lbRank=()=>{arcSocial('rank');requestAnimationFrame(()=>requestAnimationFrame(()=>{const t=$('arcSocialTitle');if(t)scrollTo({top:Math.max(0,t.getBoundingClientRect().top+scrollY-90),behavior:document.documentElement.classList.contains('lb-still')?'auto':'smooth'})}))};

