'use strict';
/* ===== procedural textures, rounded boxes, world-UV geometry, furniture materials ===== */
const TEX={};
function ctex(name,size,draw){if(TEX[name])return TEX[name];const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d');draw(x,size);
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return TEX[name]=t}
let _sd=12345;const srnd=()=>(_sd=_sd*16807%2147483647)/2147483647;
const shade=(v)=>`rgb(${v|0},${v|0},${v|0})`;
ctex('plaster',256,(x,s)=>{x.fillStyle='#fff';x.fillRect(0,0,s,s);for(let i=0;i<900;i++){const v=225+srnd()*30;x.fillStyle=shade(v);x.fillRect(srnd()*s,srnd()*s,1+srnd()*2,1+srnd()*2)}
  for(let i=0;i<18;i++){const g=x.createRadialGradient(0,0,0,0,0,40);const v=238+srnd()*14;g.addColorStop(0,`rgba(${v},${v},${v},.5)`);g.addColorStop(1,'rgba(255,255,255,0)');x.save();x.translate(srnd()*s,srnd()*s);x.fillStyle=g;x.fillRect(-40,-40,80,80);x.restore()}});
ctex('brick',256,(x,s)=>{x.fillStyle='#b9b4b0';x.fillRect(0,0,s,s);const rh=s/8,bw=s/4;for(let r=0;r<8;r++)for(let q=-1;q<5;q++){const v=228+srnd()*27;x.fillStyle=shade(v);const ox=(r%2)*bw/2;
  x.fillRect(q*bw+ox+3,r*rh+3,bw-6,rh-6);x.fillStyle='rgba(255,255,255,.35)';x.fillRect(q*bw+ox+3,r*rh+3,bw-6,3)}});
ctex('siding',256,(x,s)=>{const n=6,h=s/n;for(let i=0;i<n;i++){const v=238+srnd()*14;x.fillStyle=shade(v);x.fillRect(0,i*h,s,h);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,i*h+h-5,s,5);x.fillStyle='rgba(255,255,255,.5)';x.fillRect(0,i*h,s,2)}
  for(let i=0;i<60;i++){x.fillStyle='rgba(0,0,0,.05)';x.fillRect(srnd()*s,srnd()*s,20+srnd()*60,1)}});
ctex('shingle',256,(x,s)=>{x.fillStyle='#9a9a9a';x.fillRect(0,0,s,s);const rows=8,h=s/rows,w=s/6;for(let r=rows-1;r>=0;r--)for(let q=-1;q<7;q++){const v=200+srnd()*45,ox=(r%2)*w/2;x.fillStyle=shade(v);
  x.beginPath();x.moveTo(q*w+ox+2,r*h);x.lineTo(q*w+ox+w-2,r*h);x.lineTo(q*w+ox+w-2,r*h+h*.7);x.quadraticCurveTo(q*w+ox+w/2,r*h+h*1.25,q*w+ox+2,r*h+h*.7);x.closePath();x.fill();
  x.fillStyle='rgba(255,255,255,.25)';x.fillRect(q*w+ox+4,r*h+2,w-8,3)}});
ctex('stone',256,(x,s)=>{x.fillStyle='#a8a4a0';x.fillRect(0,0,s,s);let y=0;while(y<s){const h=26+srnd()*22;let xx=-srnd()*30;while(xx<s){const w=34+srnd()*44,v=205+srnd()*45;x.fillStyle=shade(v);
  x.beginPath();if(x.roundRect)x.roundRect(xx+3,y+3,w-6,h-6,9);else x.rect(xx+3,y+3,w-6,h-6);x.fill();x.fillStyle='rgba(255,255,255,.3)';x.fillRect(xx+8,y+5,w-16,3);xx+=w}y+=h}});
ctex('cobble',256,(x,s)=>{x.fillStyle='#b6aa94';x.fillRect(0,0,s,s);for(let r=0;r<8;r++)for(let q=-1;q<9;q++){const v=[236,226,246][(r*7+q*3)%3]+srnd()*8,ox=(r%2)*16;x.fillStyle=`rgb(${v},${v-8},${v-22})`;
  x.beginPath();if(x.roundRect)x.roundRect(q*32+ox+2,r*32+2,28,28,8);else x.rect(q*32+ox+2,r*32+2,28,28);x.fill();x.fillStyle='rgba(255,255,255,.35)';x.fillRect(q*32+ox+7,r*32+5,18,3)}});
ctex('planks',256,(x,s)=>{const n=5,w=s/n;for(let i=0;i<n;i++){const v=225+srnd()*28;x.fillStyle=shade(v);x.fillRect(i*w,0,w,s);for(let k=0;k<16;k++){x.strokeStyle=`rgba(0,0,0,${.03+srnd()*.05})`;x.lineWidth=1;x.beginPath();const xx=i*w+srnd()*w;x.moveTo(xx,0);x.bezierCurveTo(xx+6,s/3,xx-6,s*2/3,xx,s);x.stroke()}
  x.fillStyle='rgba(0,0,0,.22)';x.fillRect(i*w,0,3,s);const j=srnd()*s;x.fillRect(i*w,j,w,3)}});
ctex('tiles',256,(x,s)=>{x.fillStyle='#bdbdbd';x.fillRect(0,0,s,s);const n=4,w=s/n;for(let r=0;r<n;r++)for(let q=0;q<n;q++){const v=240+srnd()*15;x.fillStyle=shade(v);x.fillRect(q*w+3,r*w+3,w-6,w-6);x.fillStyle='rgba(255,255,255,.6)';x.fillRect(q*w+6,r*w+6,w*.4,4)}});
ctex('wood',256,(x,s)=>{x.fillStyle='#e6e6e6';x.fillRect(0,0,s,s);for(let k=0;k<70;k++){const v=200+srnd()*45;x.strokeStyle=`rgba(${v*.8|0},${v*.8|0},${v*.8|0},.35)`;x.lineWidth=1+srnd()*2;x.beginPath();const y=srnd()*s;x.moveTo(0,y);
  x.bezierCurveTo(s/3,y+srnd()*10-5,2*s/3,y+srnd()*10-5,s,y);x.stroke()}for(let k=0;k<3;k++){x.strokeStyle='rgba(120,120,120,.25)';x.lineWidth=2;x.beginPath();x.ellipse(srnd()*s,srnd()*s,10,4,0,0,7);x.stroke()}});
ctex('fabric',128,(x,s)=>{x.fillStyle='#f0f0f0';x.fillRect(0,0,s,s);for(let i=0;i<s;i+=4){x.fillStyle='rgba(0,0,0,.05)';x.fillRect(i,0,2,s);x.fillRect(0,i,s,2)}for(let i=0;i<300;i++){x.fillStyle='rgba(255,255,255,.35)';x.fillRect(srnd()*s,srnd()*s,2,1)}});
ctex('grass',256,(x,s)=>{x.fillStyle='#eaeaea';x.fillRect(0,0,s,s);for(let i=0;i<1400;i++){const v=200+srnd()*55;x.strokeStyle=shade(v);x.lineWidth=1.5;const a=srnd()*s,b=srnd()*s;x.beginPath();x.moveTo(a,b);x.lineTo(a+srnd()*4-2,b-4-srnd()*5);x.stroke()}});
ctex('sand',256,(x,s)=>{x.fillStyle='#f2f2f2';x.fillRect(0,0,s,s);for(let i=0;i<3000;i++){const v=200+srnd()*55;x.fillStyle=shade(v);x.fillRect(srnd()*s,srnd()*s,2,2)}});
ctex('pooltile',256,(x,s)=>{x.fillStyle='#d8e8f0';x.fillRect(0,0,s,s);const n=8,w=s/n;for(let r=0;r<n;r++)for(let q=0;q<n;q++){const v=225+srnd()*30;x.fillStyle=`rgb(${v-40|0},${v-8|0},${v})`;x.fillRect(q*w+2,r*w+2,w-4,w-4)}});
ctex('stripes',128,(x,s)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#ffffff':'#e8e8e8';x.fillRect(i*s/8,0,s/8,s)}});
ctex('dotsw',128,(x,s)=>{x.fillStyle='#fafafa';x.fillRect(0,0,s,s);x.fillStyle='#e2e2e2';for(let r=0;r<4;r++)for(let q=0;q<4;q++){x.beginPath();x.arc(q*32+16+(r%2)*16,r*32+16,5,0,7);x.fill()}});
ctex('bark',128,(x,s)=>{x.fillStyle='#d8d8d8';x.fillRect(0,0,s,s);for(let i=0;i<40;i++){x.strokeStyle=`rgba(0,0,0,${.08+srnd()*.12})`;x.lineWidth=2+srnd()*3;const xx=srnd()*s;x.beginPath();x.moveTo(xx,0);x.bezierCurveTo(xx+8,s/3,xx-8,2*s/3,xx,s);x.stroke()}});
ctex('slat',128,(x,s)=>{x.fillStyle='#f2f2f2';x.fillRect(0,0,s,s);for(let i=0;i<8;i++){x.fillStyle='rgba(0,0,0,.2)';x.fillRect(0,i*16+12,s,4);x.fillStyle='rgba(255,255,255,.6)';x.fillRect(0,i*16,s,2)}});
ctex('glass',128,(x,s)=>{const g=x.createLinearGradient(0,0,s,s);g.addColorStop(0,'#cfeaff');g.addColorStop(1,'#7fa8d8');x.fillStyle=g;x.fillRect(0,0,s,s);x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=10;x.beginPath();x.moveTo(s*.15,s*.6);x.lineTo(s*.6,s*.15);x.stroke();x.lineWidth=5;x.beginPath();x.moveTo(s*.35,s*.75);x.lineTo(s*.75,s*.35);x.stroke()});
/* materials */
const TMC={};
function tm(c,tex,o={}){const k=c+'|'+tex+'|'+JSON.stringify(o);if(TMC[k])return TMC[k];const m=new THREE.MeshToonMaterial(Object.assign({color:c,gradientMap:grad,map:tex?TEX[tex]:null},o));return TMC[k]=m}
/* world-scale UVs: project each vertex on the plane its normal faces */
function wuv(g,sc=1){const p=g.attributes.position,n=g.attributes.normal,uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){const ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i)),az=Math.abs(n.getZ(i));let u,v;
  if(ay>=ax&&ay>=az){u=p.getX(i);v=p.getZ(i)}else if(ax>=az){u=p.getZ(i);v=p.getY(i)}else{u=p.getX(i);v=p.getY(i)}uv[i*2]=u*sc;uv[i*2+1]=v*sc}g.setAttribute('uv',new THREE.BufferAttribute(uv,2));return g}
/* rounded box with true rounded normals */
function rbox(w,h,d,r=.03,s=4){r=Math.min(r,w/2-.001,h/2-.001,d/2-.001);const g=new THREE.BoxGeometry(w,h,d,s*2,s*2,s*2),p=g.attributes.position,n=g.attributes.normal,v=new V3(),c=new V3(),hx=w/2-r,hy=h/2-r,hz=d/2-r;
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);c.set(clamp(v.x,-hx,hx),clamp(v.y,-hy,hy),clamp(v.z,-hz,hz));const dv=v.clone().sub(c);if(dv.lengthSq()<1e-12)dv.fromBufferAttribute(n,i);dv.normalize();v.copy(c).addScaledVector(dv,r);p.setXYZ(i,v.x,v.y,v.z);n.setXYZ(i,dv.x,dv.y,dv.z)}
  return g}
const tbox=(w,h,d,sc=1)=>wuv(new THREE.BoxGeometry(w,h,d),sc);
/* furniture helpers: toon + backside outline */
function FM(geo,mat,par,p,r,ol=.008){const m=new THREE.Mesh(geo,mat);m.castShadow=m.receiveShadow=true;if(p)m.position.set(...p);if(r)m.rotation.set(...r);par.add(m);if(ol){const o=new THREE.Mesh(geo,OLm(ol));o.userData.ol=1;m.add(o)}return m}
const WOOD=(c)=>tm(c,'wood'),FAB=(c)=>tm(c,'fabric'),PLAIN=(c)=>tm(c,null),SHINY=(c)=>T(c,{spec:1,tint:0xb8b0d8}),LIT=(c)=>new THREE.MeshBasicMaterial({color:c});
