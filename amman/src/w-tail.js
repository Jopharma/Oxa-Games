/* ===== عامل بناء البلاطات ===== */
let M=null,A=null;AT.setT(T3);
self.onmessage=e=>{const d=e.data;if(d.init){M=AM.load(new Uint8Array(d.map));M.raw=null;A=AT.Maker(T3,M,d.q);self.postMessage({ok:1});return}
 try{const r=d.l==='n'?A.near(d.x,d.z):A.far(d.x,d.z),tr=new Set();for(const k in r)if(r[k]?.a){for(const a of r[k].a)tr.add(a.a.buffer);tr.add(r[k].i.buffer)}let props,grid;if(d.l==='n'){const p=M.props(d.x,d.z),g=M.grid(d.x,d.z);props={...p,keep:0,BD:p.BD.map(b=>({i:b.i,x:b.x,z:b.z,w:b.w,d:b.d,a:b.a,V:b.V,lo:b.lo,y1:b.y1}))};grid={...g}}self.postMessage({id:d.id,r,props,grid},[...tr])}catch(x){self.postMessage({id:d.id,err:String(x&&x.stack||x).slice(0,400)})}};
