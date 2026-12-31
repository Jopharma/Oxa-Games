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
 'bc2246 ffdf5c wings','23172c f53b47 scarf','aa733f 91c1ae brim','c42850 ffd570 crown','241f30 d43737 knight','508fd3 94ffff gem'];
 const id=a=>{let n=Number(Array.isArray(a)?a[5]:a);return Number.isInteger(n)&&n>=0&&n<=51?(n<16?n%8:n):0};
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
