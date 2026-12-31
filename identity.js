// One outfit ID travels with the existing avatar, including in legacy rooms.
window.OxaLook=(()=>{
 const prefix=new URL('.',document.currentScript.src),read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
 const bases=['26d7ee','ff9839','fa4558','9260ef','28ce81','4182fa','ff79bb','e3eef7'];
 const kits=[
 '59cfe6 fff4d3 bot','e8e7dd e34c37 chef','095aa8 ffc931 sport','855140 e6bf78 brim','b6383d fbf1e6 scarf','28203f e45778 ninja',
 '472239 e3ae3c brim','e5edef ff8144 bot','7337ce 21f5da phones','49b775 e5e253 spines','485ea2 f3cd65 knight','2177cc f3cd65 gem',
 'd2b383 fcf1d9 ninja','227596 40ead6 crown','52607e c1ffff ears','b6781f ffef90 wings','2b9269 ffb854 horns','bd5d43 f9d080 knight',
 '29245e c070fe gem','b82e1c ffc232 crown','1284b9 e8404e wool','192a45 ffb332 phones','e6f5fd d54a37 wool','4f479e 65e7f9 sport',
 'bde5f1 53aaca horns','27508c 92e0ff knight','284291 c2ffff crown','7730a3 74ef92 horns','df9625 fffff1 crown','5f379d f792cf witch',
 'bc2246 ffdf5c wings','23172c f53b47 scarf','aa733f 91c1ae brim','c42850 ffd570 crown','241f30 d43737 knight','508fd3 94ffff gem',
 'a8442f f0c060 crown','c4142f ffc42e crown','8a2f5a f4d9a0 scarf','7a4a2c ffc42e brim','ff9a2e 3fd8ff bot','d8653a ffb070 horns','c98a4a d8322e ears','f2c21e 22252e sport','1f3a5a f2f2f2 scarf','6f9a3a e0a040 spines',
 'e0262e f4f6fa bot','c8202e ffd23a sport','e09a1e e0262e brim','4fb8c8 ffffff sport','eef4f4 6aff7a horns','6a3fd8 c8f03a sport','7a4a2a 7ac8ff phones','22222e ff4aa0 phones','5a6472 f08a1e phones',
 'e0952a ffc42e crown','e8702a fff0e0 ears','f4f4f4 1b1b24 ears','ff8fb0 fff0d8 ears','4a78a8 d8e4f0 horns','4fb83a ffd23a ears','f4e4e0 ff8fb0 ears','8a5a34 f0d8a0 horns','6a4226 e0b080 ears',
 'f2b01c 4ff0ff bot','6fd83a b04aff horns','5fb0a8 d8432e bot','3a2530 ff2a3e bot','2f3a5c ff7a2a phones','2a9ae0 b8ffff bot','12081f a04aff crown','c8ccd8 4a62e0 witch',
 '86b86a 5a4a6a spines','f0ead8 14161e brim','14131c b8102c wings','eef6ff 5a4ab8 witch','ff8a1a 3a2356 spines','14161f 3affb8 scarf','d8b46a 8a5a30 witch','22242c 6affb0 brim',
 'e0301a ffd23a wings','17b8a8 ff5a7a gem','3a5a3a d86a1a knight','2f7a3f f2d27a ears','dfe8f4 ffc42e wings','2f8a4a d8d86a spines','6a3a22 f0e4c8 horns','1a1630 8a3aff knight','6f9ad8 ffe84a crown',
 '14151d ffc02e crown','f0b8f4 9ae8ff wings','f8fbff ffc42e crown'];
 const id=a=>{let n=Number(Array.isArray(a)?a[5]:a);return Number.isInteger(n)&&n>=0&&n<=107?(n<16?n%8:n):0};
 function suit(a){const n=id(a),[c,b,hat]=(kits[n-16]||bases[n]+' e4f8ff bot').split(' ');return {n,c:'#'+c,b:'#'+b,hat,img:new URL('skins/'+n+'.webp',prefix).href}}
 function current(){const a=read('jb_av',[]),n=id(a),owned=read('jb_stats2',{}).own||[];return suit(n>=16&&!Object.values(owned).includes('sk'+n)?0:n)}
 function dress(d,av){const s=av?suit(av):current(),c={...d.cfg,tc:s.c,pn:s.n===20?'#ffefda':'#202a3b',in:s.b,pc:s.b};
  if(s.n===20)Object.assign(c,{top:'thobe',hs:'shemagh'});
  if(s.hat==='chef')Object.assign(c,{toque:1,apron:s.b});
  if(['brim','sport','phones'].includes(s.hat))c.cap=s.b;
  return {...d,cfg:c}}
 function badge(el){
  if(!el)return;const s=current(),img=document.createElement('img');img.src=s.img;img.alt='شخصيتك';img.style.cssText='width:43px;height:46px;object-fit:contain;vertical-align:middle;filter:drop-shadow(0 3px 4px #0007)';
  el.prepend(img);el.style.setProperty('--suit',s.c)
 }
 function record(g,sc,won){
  try{const k='oxa_trip_queue',list=read(k,[]);if(!Array.isArray(list))return;
  list.push({g,sc:Math.max(0,Math.min(999999,Math.round(sc)||0)),w:won?1:0,t:Date.now(),id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10)});
  localStorage.setItem(k,JSON.stringify(list.slice(-40)))}catch{}
 }
 return {id,suit,current,dress,badge,record}
})();
