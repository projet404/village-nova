'use strict';
/* ===== fête foraine : grande roue, carrousel, guirlandes, stands (tir au but, grappin, pêche aux canards, roue de la fortune) ===== */
const FG=G(S,[FAIRC.x,0,FAIRC.z],[0,FAIRRY,0]);FG.updateMatrixWorld(true);
const FAIR={anim:[],signs:[],R:19.2};const FDYN=new Set();
const fcolBox=(x,z,hx,hz,r=0)=>{const w=fairW(x,z);colBox(w.x,w.z,hx,hz,FAIRRY+r)},fcolCirc=(x,z,r)=>{const w=fairW(x,z);colCirc(w.x,w.z,r)};
const FFONT='"M PLUS Rounded 1c", system-ui, sans-serif';
/* ---- textures ---- */
const FTX={};
function fTex(key,w,h,draw,o={}){if(FTX[key])return FTX[key];const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);
  const t=new THREE.CanvasTexture(c);t.anisotropy=4;if(o.wrap!==false)t.wrapS=t.wrapT=THREE.RepeatWrapping;if(o.redraw)FAIR.signs.push(()=>{x.clearRect(0,0,w,h);draw(x,w,h);t.needsUpdate=true});return FTX[key]=t}
const rrect=(x,a,b,w,h,r)=>{x.beginPath();if(x.roundRect)x.roundRect(a,b,w,h,r);else x.rect(a,b,w,h)};
/* taille de police qui tient dans max : une mesure puis règle de trois (au lieu de descendre de 3 en 3, très lent au démarrage) */
function fitFont(x,txt,max,fs,min=28){x.font=`800 ${fs}px ${FFONT}`;const w0=x.measureText(txt).width;if(w0>max&&fs>min){fs=Math.max(min,Math.floor(fs*max/w0/3)*3);x.font=`800 ${fs}px ${FFONT}`;
  while(x.measureText(txt).width>max&&fs>min){fs-=3;x.font=`800 ${fs}px ${FFONT}`}}return fs}
const stripeT=(a,b,n=8,hz)=>fTex('st'+a+b+n+(hz?'h':''),256,256,(x,w,h)=>{for(let i=0;i<n;i++){x.fillStyle=i%2?b:a;if(hz)x.fillRect(0,i*h/n,w,h/n+1);else x.fillRect(i*w/n,0,w/n+1,h)}
  for(let i=0;i<500;i++){x.fillStyle=`rgba(255,255,255,${Math.random()*.06})`;x.fillRect(Math.random()*w,Math.random()*h,2,2)}x.fillStyle='rgba(0,0,0,.06)';for(let i=0;i<w;i+=4)x.fillRect(i,0,1,h)});
const barberT=(a,b)=>fTex('bb'+a+b,128,128,(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);x.fillStyle=b;for(let i=-2;i<4;i++){x.beginPath();x.moveTo(i*w/2,0);x.lineTo(i*w/2+w/4,0);x.lineTo(i*w/2+w/4+w,h);x.lineTo(i*w/2+w,h);x.fill()}});
const panelT=(bg,fg)=>fTex('pn'+bg+fg,256,256,(x,w,h)=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.strokeStyle=fg;x.lineWidth=10;rrect(x,18,18,w-36,h-36,26);x.stroke();x.lineWidth=4;rrect(x,34,34,w-68,h-68,18);x.stroke();
  x.fillStyle=fg;x.beginPath();for(let i=0;i<10;i++){const a=i/10*TAU-PI/2,r=i%2?18:42;x.lineTo(w/2+Math.cos(a)*r,h/2+Math.sin(a)*r)}x.fill()});
function fairSign(txt,o={}){const w=o.w||1024,h=o.h||256;return fTex('fs'+txt+w+h+(o.bg||''),w,h,(x)=>{x.clearRect(0,0,w,h);rrect(x,10,10,w-20,h-20,h*.28);x.fillStyle=o.bg||'#3a2a6a';x.fill();x.lineWidth=16;x.strokeStyle=o.br||'#ffd23a';x.stroke();
  const n=Math.round((w+h)/46);for(let i=0;i<n;i++){const u=i/n,per=2*(w+h)-160;let d=u*per,px,py;const L1=w-80,L2=h-80;if(d<L1){px=40+d;py=30}else if((d-=L1)<L2){px=w-30;py=40+d}else if((d-=L2)<L1){px=w-40-d;py=h-30}else{d-=L1;px=30;py=h-40-d}
    x.fillStyle=i%2?'#fff2a0':'#ffb84a';x.beginPath();x.arc(px,py,7,0,7);x.fill()}
  const fs=fitFont(x,txt,w-120,o.fs||Math.round(h*.5));x.textAlign='center';x.textBaseline='middle';x.fillStyle='rgba(20,10,40,.45)';x.fillText(txt,w/2+5,h/2+9);x.fillStyle=o.fg||'#ffd23a';x.fillText(txt,w/2,h/2+4);
  if(o.sub){x.font=`800 ${Math.round(fs*.36)}px ${FFONT}`;x.fillStyle='#fff';x.fillText(o.sub,w/2,h*.83)}},{wrap:false,redraw:true})}
const fsignMat=(txt,o)=>new THREE.MeshBasicMaterial({map:fairSign(txt,o),transparent:true});
const tmap=(tex,rep,o={})=>{const t=tex.clone();t.needsUpdate=true;if(rep)t.repeat.set(rep[0],rep[1]);return new THREE.MeshToonMaterial(Object.assign({map:t,gradientMap:grad},o))};
/* ---- helpers ---- */
function rod(par,a,b,r,mat,ol=.004){const A_=new V3(...a),B_=new V3(...b),L_=A_.distanceTo(B_);const m=FM(CYL(r,r,L_,10),mat,par,null,null,ol);m.position.copy(A_).add(B_).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new V3(0,1,0),B_.clone().sub(A_).normalize());return m}
const BULBC=[0xfff2a0,0xffb84a,0xff7ab0],BULBM=BULBC.map(c=>LIT(c)),G_bulb=SPH(.055,8,6);
let bulbN=0;function fbulb(par,x,y,z){inst('fb'+(bulbN++%3),G_bulb,BULBM[bulbN%3],par,[x,y,z],null,null,false)}
function ibulbs(par,pts){[0,1,2].forEach(k=>{const P_=pts.filter((p,i)=>i%3===k);if(!P_.length)return;const im=new THREE.InstancedMesh(G_bulb,BULBM[k],P_.length);const m=new THREE.Matrix4();P_.forEach((p,i)=>{m.makeTranslation(p[0],p[1],p[2]);im.setMatrixAt(i,m)});par.add(im)})}
FAIR.anim.push((dt,t)=>{const k=Math.floor(t*3.2)%3;BULBM.forEach((m,i)=>m.color.setHex(BULBC[(i+k)%3]))});
function catenary(par,a,b,sag,n,cb){const pts=[];for(let i=0;i<=n;i++){const u=i/n;pts.push(new V3(lerp(a[0],b[0],u),lerp(a[1],b[1],u)-sag*Math.sin(PI*u),lerp(a[2],b[2],u)))}
  const cv=new THREE.CatmullRomCurve3(pts);par.add(new THREE.Mesh(new THREE.TubeGeometry(cv,Math.max(8,n*2),.012,4),PLAIN(0x3a3046)));if(cb)for(let i=1;i<n;i++)cb(cv.getPointAt(i/n),i);return cv}
const FLAGC=[0xe2384a,0xffd23a,0x3a8ae0,0x2fbf8a,0xff7ab0,0xffffff];
/* ---- ground, alley from the market street, fence ---- */
{const gg=new THREE.CircleGeometry(FAIR.R+.3,72);gg.rotateX(-PI/2);wuv(gg,.32);const gm=new THREE.Mesh(gg,tm(0xf4dcb0,'sand'));gm.position.y=.016;gm.receiveShadow=true;FG.add(gm);
 const al=new THREE.PlaneGeometry(4,15.5);al.rotateX(-PI/2);al.translate(0,0,12.2);wuv(al,.45);const am=new THREE.Mesh(al,tm(0xfff0d8,'cobble'));am.position.y=.02;am.receiveShadow=true;FG.add(am);
 const rg=new THREE.RingGeometry(4.6,7,64);rg.rotateX(-PI/2);wuv(rg,.45);const rm=new THREE.Mesh(rg,tm(0xfff0d8,'cobble'));rm.position.set(0,.021,-1);rm.receiveShadow=true;FG.add(rm);
 const brd=new THREE.Mesh(new THREE.TorusGeometry(FAIR.R+.3,.12,6,96),tm(0xd8d0c4,'stone'));brd.rotation.x=PI/2;brd.position.y=.03;FG.add(brd);
 /* alley: E street (z≈3.8) -> fair entrance */
 const e=fairW(0,20.6);const pg=new THREE.PlaneGeometry(3.6,e.z-3.6+1.5);pg.rotateX(-PI/2);pg.translate(28.4,0,(3.6+e.z+1.5)/2);wuv(pg,.45);const pm=new THREE.Mesh(pg,tm(0xf2e6cc,'cobble'));pm.position.y=.015;pm.receiveShadow=true;S.add(pm);
 [-1,1].forEach(s=>{const cb=new THREE.Mesh(new THREE.BoxGeometry(.14,.14,e.z-3.6),vm(0xd2cabe));cb.position.set(28.4+s*1.8,.07,(3.6+e.z)/2);S.add(cb)});
 const fc=new THREE.CircleGeometry(3.4,40);fc.rotateX(-PI/2);fc.translate(e.x,0,e.z);wuv(fc,.45);const fm=new THREE.Mesh(fc,tm(0xf2e6cc,'cobble'));fm.position.y=.017;fm.receiveShadow=true;S.add(fm);
 lampPost(26.1,12);lampPost(30.7,20);lampPost(26.1,24);
 /* (nuit 5) the round fence was replaced by the single fence of the big fairground (fair3.js) */
}
/* ---- entrance arch ---- */
{const g=G(FG,[0,0,FAIR.R]);const gold=SHINY(0xffc83a),red=tmap(barberT('#e2384a','#fff6ea'),[1,3]);
 [-1,1].forEach(s=>{FM(CYL(.42,.5,.4,18),tm(0xd8d0c4,'stone'),g,[s*3.3,.2,0],null,.006);FM(CYL(.3,.3,5,18),red,g,[s*3.3,2.9,0],null,.006);FM(CYL(.42,.36,.25,18),gold,g,[s*3.3,5.5,0],null,.005);
   FM(SPH(.3,16,12),gold,g,[s*3.3,5.9,0],null,.005);FM(new THREE.ConeGeometry(.12,.5,8),PLAIN(0xe2384a),g,[s*3.3,6.4,0],null,.004);fcolCirc(s*3.3,FAIR.R,.5)});
 const arc=FM(new THREE.TorusGeometry(3.3,.16,10,40,PI),gold,g,[0,5.5,0],null,.006);
 const sg=new THREE.Mesh(new THREE.PlaneGeometry(5.6,1.4),fsignMat('FÊTE FORAINE',{bg:'#e2384a',fg:'#fff6ea',br:'#ffd23a',sub:'Stands · Grande roue · Carrousel'}));sg.position.set(0,7.25,.14);g.add(sg);
 const sb=new THREE.Mesh(new THREE.PlaneGeometry(5.6,1.4),fsignMat('FÊTE FORAINE',{bg:'#e2384a',fg:'#fff6ea',br:'#ffd23a',sub:'Stands · Grande roue · Carrousel'}));sb.position.set(0,7.25,-.14);sb.rotation.y=PI;g.add(sb);
 BX(5.7,1.5,.2,0x8a2a3a,g,0,7.25,0,0,true);
 for(let i=0;i<=24;i++){const a=i/24*PI;fbulb(g,Math.cos(a)*3.3,5.5+Math.sin(a)*3.3,.2)}
 catenary(g,[-3.3,5.2,0],[3.3,5.2,0],.9,12,(p,i)=>{const f=new THREE.Mesh(new THREE.ConeGeometry(.16,.36,3),PLAIN(FLAGC[i%6]));f.position.set(p.x,p.y-.2,p.z);f.rotation.set(PI,0,0);g.add(f)})}
/* ---- signposts: plaza (where the old booth stood) + alley mouth ---- */
function arrowPlank(par,txt,y,dir,col){const g=G(par,[0,y,0],[0,dir,0]);
  const mk=flip=>fTex('ap'+txt+flip,512,112,(x,w,h)=>{x.save();if(flip){x.translate(w,0);x.scale(-1,1)}x.fillStyle=col;x.beginPath();x.moveTo(0,8);x.lineTo(w-60,8);x.lineTo(w-4,h/2);x.lineTo(w-60,h-8);x.lineTo(0,h-8);x.closePath();x.fill();
    x.strokeStyle='rgba(31,26,43,.6)';x.lineWidth=6;x.stroke();x.restore();fitFont(x,txt,w-110,56);x.fillStyle='#fffdf6';x.textBaseline='middle';x.textAlign=flip?'right':'left';x.fillText(txt,flip?w-26:26,h/2+3)},{wrap:false,redraw:true});
  [[.07,0,0],[-.07,PI,1]].forEach(([z,r,fl])=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.33),new THREE.MeshBasicMaterial({map:mk(fl),transparent:true}));p.position.set(.75,0,z);p.rotation.y=r;g.add(p)});
  W(1.42,.3,.1,WOOD(0x8a5a3a),g,.72,0,0,0,true);return g}
{const pw=new V3(7.2,0,7.2);const g=G(S,[pw.x,0,pw.z]);FM(CYL(.09,.11,3.4,10),WOOD(0x6b4a34),g,[0,1.7,0],null,.006);FM(SPH(.14,12,8),SHINY(0xffc83a),g,[0,3.45,0],null,.004);colCirc(pw.x,pw.z,.18);
 /* world directions: atan2 on (x,z) then plank points along its local +x => rotation.y = angle - PI/2 */
 const dirTo=(x,z)=>Math.atan2(x,z)-PI/2;
 arrowPlank(g,'Fête foraine',3.0,dirTo(1,0),'#e2384a');arrowPlank(g,'Écuries',2.6,dirTo(1,0.05),'#8a5a3a');arrowPlank(g,'Accrobranche',2.2,dirTo(0,1),'#2f9a5a');arrowPlank(g,'Piscine',1.8,dirTo(-1,0),'#3a8ae0');arrowPlank(g,'Palais',1.4,dirTo(0,-1),'#9a5cff');
 /* little welcome arch at the alley mouth */
 const m=G(S,[28.4,0,4.6]);[-1,1].forEach(s=>{FM(CYL(.1,.12,3.3,10),tmap(barberT('#e2384a','#fff6ea'),[1,2]),m,[s*1.95,1.65,0],null,.005);FM(SPH(.15,12,8),SHINY(0xffc83a),m,[s*1.95,3.35,0],null,.004);colCirc(28.4+s*1.95,4.6,.16)});
 const sg=new THREE.Mesh(new THREE.PlaneGeometry(3.6,.9),fsignMat('Fête foraine ↑',{w:1024,h:256,bg:'#3a2a6a'}));sg.position.set(0,3.05,.06);m.add(sg);const sg2=sg.clone();sg2.rotation.y=PI;sg2.position.z=-.06;m.add(sg2);BX(3.7,.95,.08,0x3a2a6a,m,0,3.05,0,0,false)}
/* ---- string lights around the fair ---- */
{const n=14,R1=17.4,poles=[];for(let i=0;i<n;i++){const a=(i+.5)/n*TAU;if(Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<.25)continue;const x=Math.sin(a)*R1,z=Math.cos(a)*R1;
   inst('fpo',CYL(.07,.09,5,8),PLAIN(0x3a3046),FG,[x,2.5,z]);inst('fpc',new THREE.ConeGeometry(.16,.3,8),PLAIN(0xffc83a),FG,[x,5.1,z]);fcolCirc(x,z,.14);poles.push([x,4.9,z,a])}
 for(let i=0;i<poles.length-1;i++){const a=poles[i],b=poles[i+1];if(b[3]-a[3]>.6)continue;catenary(FG,a,b,.55,9,(p,k)=>fbulb(FG,p.x,p.y-.06,p.z))}
 [0,3,6,9].forEach(k=>{const p=poles[Math.min(k,poles.length-1)];catenary(FG,[0,7.6,-1],p.slice(0,3),1.3,16,(q,j)=>{if(j%2)fbulb(FG,q.x,q.y-.06,q.z);else{const f=new THREE.Mesh(new THREE.ConeGeometry(.14,.3,3),PLAIN(FLAGC[j%6]));f.position.set(q.x,q.y-.18,q.z);f.rotation.x=PI;FG.add(f)}})})}
/* ---- grande roue ---- */
{const g=G(FG,[0,0,-14.6]);const steel=SHINY(0xf4f0fa),blue=SHINY(0x3a6ad8),gold=SHINY(0xffc83a),H=8.3,Rw=6.6;
 W(9,.3,4.6,tm(0xd8d0c4,'stone'),g,0,.15,0,0,true,.7);for(let i=0;i<3;i++)W(2.6,.1,.5,tm(0xd8d0c4,'stone'),g,0,.05+i*.1,2.55+(2-i)*.0,0,true,.7);
 [-1,1].forEach(z=>{[-1,1].forEach(x=>rod(g,[x*3.7,.3,z*1.7],[0,H,z*1.1],.13,blue,.005));rod(g,[-2.4,2.6,z*1.5],[2.4,2.6,z*1.5],.07,blue,.004);rod(g,[-1.4,5,z*1.3],[1.4,5,z*1.3],.06,blue,.004)});
 FM(CYL(.24,.24,2.6,16),gold,g,[0,H,0],[PI/2,0,0],.004);
 const wg=G(g,[0,H,0]);FAIR.wheel=wg;FDYN.add(wg);
 [-.75,.75].forEach(z=>{FM(TOR(Rw,.1,TAU,72),steel,wg,[0,0,z],null,.005);FM(TOR(Rw-.5,.05,TAU,64),steel,wg,[0,0,z],null,0);FM(TOR(2.3,.07,TAU,40),blue,wg,[0,0,z],null,.004);
   for(let i=0;i<16;i++){const a=i/16*TAU;rod(wg,[Math.cos(a)*.35,Math.sin(a)*.35,z*.6],[Math.cos(a)*Rw,Math.sin(a)*Rw,z],.035,steel,0)}});
 for(let i=0;i<32;i++){const a=i/32*TAU,b=(i+1)/32*TAU;rod(wg,[Math.cos(a)*Rw,Math.sin(a)*Rw,-.75],[Math.cos(b)*(Rw-.5),Math.sin(b)*(Rw-.5),.75],.02,steel,0)}
 FM(CYL(.55,.55,.5,24),gold,wg,null,[PI/2,0,0],.005);const star=FM(new THREE.ExtrudeGeometry((()=>{const s=new THREE.Shape();for(let i=0;i<10;i++){const a=i/10*TAU+PI/2,r=i%2?.32:.75;i?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(Math.cos(a)*r,Math.sin(a)*r)}return s})(),{depth:.08,bevelEnabled:false}),PLAIN(0xe2384a),wg,[0,0,.3],null,.004);
 const bp=[];for(let i=0;i<48;i++){const a=i/48*TAU;bp.push([Math.cos(a)*(Rw+.12),Math.sin(a)*(Rw+.12),.82]);bp.push([Math.cos(a)*(Rw+.12),Math.sin(a)*(Rw+.12),-.82])}for(let i=0;i<16;i++){const a=i/16*TAU;for(let k=1;k<4;k++)bp.push([Math.cos(a)*Rw*k/4,Math.sin(a)*Rw*k/4,.8])}ibulbs(wg,bp);
 const gc=[0xe2384a,0xffd23a,0x3a8ae0,0x2fbf8a,0xff7ab0,0x9a5cff,0xff8a3a,0x5ad8ff];FAIR.gond=[];
 for(let i=0;i<8;i++){const a=i/8*TAU;rod(wg,[Math.cos(a)*Rw,Math.sin(a)*Rw,-.85],[Math.cos(a)*Rw,Math.sin(a)*Rw,.85],.05,gold,0);const pv=G(wg,[Math.cos(a)*Rw,Math.sin(a)*Rw,0]);const hg=G(pv);hg.scale.setScalar(1.5);FAIR.gond.push(hg);FM(rbox(1,.06,.34,.03,1),FAB(0xfff6ea),hg,[0,-.66,-.32],null,.003);FM(rbox(1,.4,.06,.03,1),FAB(0xfff6ea),hg,[0,-.46,-.5],null,.003);
   FM(CYL(.03,.03,.5,6),gold,hg,[0,-.25,0],null,0);const c=gc[i];const body=FM(lathe([[0,-.95],[.62,-.95],[.7,-.75],[.72,-.45],[.66,-.42],[.6,-.5],[.58,-.88],[0,-.88]],0,TAU,22),tm(c,'planks'),hg,null,null,.006);
   FM(TOR(.7,.035,TAU,22),gold,hg,[0,-.45,0],[PI/2,0,0],0);for(let k=0;k<6;k++){const b=k/6*TAU;rod(hg,[Math.cos(b)*.66,-.45,Math.sin(b)*.66],[Math.cos(b)*.5,.0,Math.sin(b)*.5],.018,gold,0)}
   FM(new THREE.ConeGeometry(.78,.38,22),tm(c,'shingle'),hg,[0,.12,0],null,.005);FM(SPH(.08,10,8),gold,hg,[0,.36,0],null,0)}
 fcolBox(0,-14.6,4.6,2.4);
 FAIR.anim.push((dt,t)=>{FAIR.wang=(FAIR.wang||0)+(FAIR.wpause&&FRIDE.on==='roue'?0:dt*.16);wg.rotation.z=FAIR.wang;FAIR.gond.forEach(h=>{h.rotation.z=-wg.rotation.z+Math.sin(t*1.3+h.id)*.04})})}
/* ---- carrousel ---- */
function carouselHorse(col,mane){const g=new THREE.Group();const fur=tm(col,null),gold=SHINY(0xffc83a),mm=PLAIN(mane);
  const body=FM(new THREE.CapsuleGeometry(.2,.42,8,14),fur,g,[0,0,0],[PI/2,0,0],.006);body.scale.set(.9,1,1);
  const neck=FM(new THREE.CapsuleGeometry(.11,.28,6,12),fur,g,[0,.2,.3],[-.55,0,0],.005);
  const head=FM(rbox(.17,.18,.36,.07,3),fur,g,[0,.42,.46],[.45,0,0],.005);FM(rbox(.13,.12,.12,.05,2),PLAIN(0xfff0f4),head,[0,-.04,.17],null,.003);
  [-1,1].forEach(s=>{FM(new THREE.ConeGeometry(.04,.12,6),fur,head,[s*.06,.13,-.1],[-.2,0,s*-.2],.003);FM(SPH(.022,8,6),PLAIN(0x1f1a2b),head,[s*.088,.03,.04],null,0);
    const fl=G(g,[s*.11,-.08,.22]);FM(new THREE.CapsuleGeometry(.045,.2,4,8),fur,fl,[0,-.12,.06],[-.7,0,0],.004);FM(new THREE.CapsuleGeometry(.04,.14,4,8),fur,fl,[0,-.2,.24],[.9,0,0],.004);FM(CYL(.05,.055,.05,10),gold,fl,[0,-.26,.32],[.9,0,0],0);
    const bl=G(g,[s*.11,-.1,-.24]);FM(new THREE.CapsuleGeometry(.05,.24,4,8),fur,bl,[0,-.14,-.08],[.5,0,0],.004);FM(CYL(.05,.055,.05,10),gold,bl,[0,-.3,-.18],[.5,0,0],0)});
  for(let k=0;k<5;k++)FM(SPH(.07,10,8),mm,g,[0,.32+k*.035,.12+k*.07],null,.003).scale.set(.6,1,1.2);
  FM(lock([[0,.05,-.3],[0,.05,-.42],[0,-.08,-.52],[0,-.25,-.5]],.06,.6,new V3(0,0,0),12,6),mm,g,null,null,.003);
  FM(rbox(.3,.08,.3,.03,2),PLAIN(0xe2384a),g,[0,.2,-.02],null,.004);FM(TOR(.16,.015,TAU,16),gold,g,[0,.24,-.02],[PI/2,0,0],0);
  FM(new THREE.TorusGeometry(.09,.012,6,12,PI),gold,g,[0,.06,.38],[0,PI/2,0],0);return g}
{const g=G(FG,[0,0,-1]);const gold=SHINY(0xffc83a);
 FM(CYL(4.35,4.45,.42,48),tmap(panelT('#3a6ad8','#ffd23a'),[12,1]),g,[0,.21,0],null,.006);for(let i=0;i<3;i++)FM(CYL(4.4+.4*(2-i)*0,4.4,.01,48),gold,g,[0,.42,0],null,0);
 [[0,1],[PI,1]].forEach(([a])=>{W(1.6,.14,.7,tm(0xd8d0c4,'stone'),g,Math.sin(a)*4.7,.07,Math.cos(a)*4.7,a,true,.7)});
 const rot=G(g,[0,.42,0]);FAIR.carousel=rot;FDYN.add(rot);
 FM(CYL(4.15,4.15,.06,48),tm(0xc8935a,'planks'),rot,[0,.03,0],null,0);
 FM(CYL(.75,.75,3.7,24),tmap(panelT('#2fbf8a','#ffd23a'),[6,1]),rot,[0,1.9,0],null,.006);FM(CYL(.85,.85,.2,24),gold,rot,[0,.12,0],null,.004);FM(CYL(.85,.85,.2,24),gold,rot,[0,3.75,0],null,.004);
 const roof=lathe([[4.75,0],[4.6,.08],[3.6,.55],[2.2,1.15],[1.0,1.7],[.25,2.05],[0,2.1]],0,TAU,40);FM(roof,tmap(stripeT('#e2384a','#fff6ea',16),[1,1],{side:THREE.DoubleSide}),rot,[0,3.85,0],null,.008);
 FM(CYL(4.7,4.7,.3,48,true),tmap(stripeT('#ffd23a','#e2384a',24),[2,1],{side:THREE.DoubleSide}),rot,[0,3.75,0],null,0);
 for(let i=0;i<32;i++){const a=i/32*TAU;const sc=FM(new THREE.CircleGeometry(.3,12,PI,PI),PLAIN(i%2?0xfff6ea:0xe2384a),rot,[Math.sin(a)*4.72,3.6,Math.cos(a)*4.72],[0,a,0],0);sc.material=sc.material.clone();sc.material.side=THREE.DoubleSide}
 const vb=[];for(let i=0;i<48;i++){const a=i/48*TAU;vb.push([Math.sin(a)*4.8,3.88,Math.cos(a)*4.8])}for(let i=0;i<24;i++){const a=i/24*TAU;vb.push([Math.sin(a)*2.6,5.0,Math.cos(a)*2.6])}ibulbs(rot,vb);
 FM(SPH(.35,16,12),gold,rot,[0,6.05,0],null,.005);FM(CYL(.04,.04,1.1,6),gold,rot,[0,6.6,0],null,0);const fl=FM(new THREE.PlaneGeometry(.6,.36),PLAIN(0xe2384a),rot,[.3,6.95,0],null,0);fl.material=fl.material.clone();fl.material.side=THREE.DoubleSide;
 FM(TOR(3.2,.05,TAU,48),gold,rot,[0,3.45,0],[PI/2,0,0],0);
 const HC=[[0xfff6ea,0xffb7d0],[0xffd6e8,0x9a5cff],[0xd8ecff,0x3a8ae0],[0xfff2c0,0xff8a3a],[0xe0ffe8,0x2fbf8a],[0xf4e8ff,0xff7ab0],[0x3a3046,0xffd23a],[0xfff6ea,0xe2384a]];FAIR.horses=[];
 for(let i=0;i<8;i++){const a=i/8*TAU,r=3.15;const pole=G(rot,[Math.sin(a)*r,0,Math.cos(a)*r],[0,a+PI/2,0]);FM(CYL(.045,.045,3.45,10),gold,pole,[0,1.72,0],null,.003);for(let k=0;k<6;k++)FM(TOR(.055,.015,TAU,10),gold,pole,[0,.5+k*.5,0],[PI/2,0,0],0);
   const h=carouselHorse(HC[i][0],HC[i][1]);h.position.set(0,1.2,0);pole.add(h);FAIR.horses.push(h);
   if(i%2===0){const a2=(i+1)/8*TAU,r2=2.05;const p2=G(rot,[Math.sin(a2)*r2,0,Math.cos(a2)*r2],[0,a2+PI/2,0]);FM(CYL(.045,.045,3.45,10),gold,p2,[0,1.72,0],null,.003);const h2=carouselHorse(HC[(i+3)%8][0],HC[(i+3)%8][1]);h2.position.set(0,1.1,0);h2.scale.setScalar(.9);p2.add(h2);FAIR.horses.push(h2)}}
 fcolCirc(0,-1,4.55);
 FAIR.anim.push((dt,t)=>{rot.rotation.y=t*.42;FAIR.horses.forEach((h,i)=>{h.position.y=(i%3===2?1.1:1.2)+Math.sin(t*2.4+i*1.7)*.22;h.rotation.x=Math.sin(t*2.4+i*1.7+1)*.08})})}
/* ---- food kiosks & small decor ---- */
function kiosk(x,z,face,title,col,deco){const g=G(FG,[x,0,z],[0,face,0]);W(2.4,.16,2,tm(0xd8d0c4,'stone'),g,0,.08,0,0,true,.7);
  W(2.2,1.05,1.7,tmap(stripeT(col,'#fff6ea',10),[1,1]),g,0,.68,0,0,true);W(2.36,.1,1.86,WOOD(0xc8935a),g,0,1.25,0,0,true);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>FM(CYL(.05,.05,1.6,8),SHINY(0xffc83a),g,[a*1.05,2.05,b*.8],null,.003));
  const rf=lathe([[1.75,0],[1.5,.25],[.6,.75],[0,.95]],0,TAU,4);rf.rotateY(PI/4);const r=FM(rf,tmap(stripeT(col,'#fff6ea',8),[1,1],{side:THREE.DoubleSide}),g,[0,2.85,0],null,.006);r.scale.set(1,1,.82);
  FM(SPH(.13,10,8),SHINY(0xffc83a),g,[0,3.85,0],null,.004);
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(2,.5),fsignMat(title,{w:768,h:192,bg:'#fff6ea',fg:col,br:col}));sg.position.set(0,1.62,.9);g.add(sg);
  if(deco)deco(g);fcolBox(x,z,1.25,1.05,face);return g}
kiosk(-8.6,-14.1,PI*.2,'Barbe à papa','#ff7ab0',g=>{for(let i=0;i<5;i++){const c=G(g,[-.7+i*.35,1.3,.55]);FM(CYL(.012,.012,.35,5),PLAIN(0xfff6ea),c,[0,.17,0],null,0);FM(SPH(.13,12,10),PLAIN([0xffb7d0,0xbfe8ff,0xfff2a0][i%3]),c,[0,.42,0],null,.003)}
  FM(CYL(.45,.35,.45,20),SHINY(0xd8dde6),g,[0,1.5,-.3],null,.004)});
kiosk(8.8,-13.5,-PI*.2,'Glaces','#3a8ae0',g=>{for(let i=0;i<4;i++){const c=G(g,[-.6+i*.4,1.3,.55]);FM(new THREE.ConeGeometry(.08,.22,10),PLAIN(0xd8a060),c,[0,.11,0],[PI,0,0],.003);FM(SPH(.09,10,8),PLAIN([0xffb7d0,0xfff2c0,0x8a5a3a,0xbff0d0][i]),c,[0,.26,0],null,.003)}});
kiosk(-9.6,1.2,PI*.5,'Churros','#ff8a3a',g=>{for(let i=0;i<6;i++)FM(new THREE.CylinderGeometry(.025,.025,.5,6),PLAIN(0xd8963a),g,[-.6+i*.24,1.5,.5],[0,0,.3],0)});
/* benches, planters, balloon seller */
[[4.2,8.6,PI],[-4.2,8.6,PI],[12.5,4.6,PI],[-8.6,-4.6,PI/2]].forEach(([x,z,r])=>{const g=G(FG,[x,0,z],[0,r,0]);bench(g);fcolBox(x,z,.95,.35,r)});
[[2.6,16.4],[-2.6,16.4],[6.4,5.6],[-6.4,5.6]].forEach(([x,z])=>{const w=fairW(x,z);planter(S,w.x,w.z);colCirc(w.x,w.z,.6)});
{const g=G(FG,[-3.2,0,11.6]);FM(rbox(.9,.7,.6,.08),WOOD(0xc8935a),g,[0,.6,0],null,.005);[-1,1].forEach(s=>FM(CYL(.2,.2,.06,14),PLAIN(0x3a3046),g,[s*.4,.2,.3],[0,0,PI/2],.003));
 const bc=[0xe2384a,0xffd23a,0x3a8ae0,0x2fbf8a,0xff7ab0,0x9a5cff,0xff8a3a];for(let i=0;i<7;i++){const a=i*2.4,r=.18+(i%3)*.1;const p=[Math.cos(a)*r,2.3+(i%3)*.25,Math.sin(a)*r];rod(g,[0,.95,0],p,.004,PLAIN(0xffffff),0);const b=FM(SPH(.2,14,12),T(bc[i],{spec:1}),g,p,null,.004);b.scale.y=1.15}
 fcolBox(-3.2,11.6,.5,.35);FDYN.add(g);FAIR.anim.push((dt,t)=>{g.rotation.y=Math.sin(t*.5)*.05})}
/* ticket booth by the wheel */
{const g=G(FG,[5.6,0,-11.2],[0,-.4,0]);W(1.4,2.1,1.2,tmap(stripeT('#9a5cff','#fff6ea',6),[1,1]),g,0,1.05,0,0,true);W(1.6,.12,1.4,WOOD(0xc8935a),g,0,2.16,0,0,true);
 const r=FM(new THREE.ConeGeometry(1.05,.7,4),tm(0x9a5cff,'shingle'),g,[0,2.55,0],[0,PI/4,0],.005);const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.35),fsignMat('Tickets',{w:512,h:150,bg:'#fff6ea',fg:'#9a5cff',br:'#9a5cff'}));sg.position.set(0,1.75,.62);g.add(sg);
 const win_=new THREE.Mesh(new THREE.PlaneGeometry(.8,.55),new THREE.MeshBasicMaterial({map:TEX.glass}));win_.position.set(0,1.2,.61);g.add(win_);fcolBox(5.6,-11.2,.75,.65,-.4)}
/* ===================== stands & mini-jeux ===================== */
function fstall(x,z,face,o){const g=G(FG,[x,0,z],[0,face,0]);const w=o.w||4.2,d=o.d||2.6,c1=o.c1||'#e2384a',c2=o.c2||'#fff6ea',wood=WOOD(0xb5814f),gold=SHINY(0xffc83a);
  W(w+.3,.16,d+.3,tm(0xc8935a,'planks'),g,0,.08,0,0,true,.9);
  W(w,3,.14,tmap(panelT(o.wall||'#3a2a6a','#ffd23a'),[w/2.2,1.4]),g,0,1.65,-d/2,0,true);
  [-1,1].forEach(s=>{W(.12,2.9,d,tmap(stripeT(c1,c2,6),[d/2,1.4]),g,s*w/2,1.6,0,0,true);FM(CYL(.09,.09,3.3,12),tmap(barberT(c1,c2),[1,2]),g,[s*(w/2+.02),1.75,d/2],null,.004);FM(SPH(.14,12,10),gold,g,[s*(w/2+.02),3.45,d/2],null,.004)});
  if(o.counter!==false){W(w,1,.4,tmap(stripeT(c1,c2,10),[w/1.6,1]),g,0,.58,d/2-.2,0,true);W(w+.1,.08,.56,wood,g,0,1.11,d/2-.2,0,true)}
  const aw=W(w+.5,.07,d+.7,tmap(stripeT(c1,c2,12),[1,1]),g,0,3.35,.2,0,true);aw.rotation.x=-.16;
  for(let i=0;i<Math.round(w/.42);i++){const xx=-w/2+.21+i*.42;FM(new THREE.ConeGeometry(.21,.3,3),PLAIN(i%2?parseInt(c2.slice(1),16):parseInt(c1.slice(1),16)),g,[xx,3.0,d/2+.52],[PI,0,0],.003)}
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(Math.min(w-.2,3.9),.82),fsignMat(o.title,{bg:o.sbg||'#3a2a6a',fg:'#ffd23a'}));sg.position.set(0,3.95,d/2+.6);g.add(sg);BX(Math.min(w-.1,4),.9,.08,0x3a2a6a,g,0,3.95,d/2+.55,0,false);
  for(let i=0;i<=12;i++)fbulb(g,-w/2+i*w/12,3.2,d/2+.62);
  const cw=g.localToWorld(new V3(0,0,0));colBox(cw.x,cw.z,w/2+.15,d/2+.15,FAIRRY+face);return g}
const FGM={st:null,hearts:3,earned:0,streak:0,qi:0,good:0,list:[],q:null,phase:'idle',wait:0,mult:1};const STANDS=[];
const fshuffle=a=>a.slice().sort(()=>Math.random()-.5);
const OPTC=['#e2384a','#3a8ae0','#2fbf8a','#ff8a3a','#9a5cff'];
function fairHud(){$('fStat').innerHTML='<i class="h"></i>'.repeat(Math.max(0,FGM.hearts))+'<i class="h off"></i>'.repeat(3-Math.max(0,FGM.hearts))+`<span>${FGM.st.unit||'Question'} ${Math.min(FGM.qi,FGM.list.length)}/${FGM.list.length}</span><span style="color:#ffd84a">+${FGM.earned} pts</span>`}
function fairFeedback(txt,good){const f=$('fFb');f.textContent=txt;f.className='bfb '+(good?'good':'bad');f.style.opacity=1;clearTimeout(f._t);f._t=setTimeout(()=>f.style.opacity=0,1700)}
function fairQ(title,sub,phrase){$('fQ').innerHTML=(sub?`<small>${esc(sub)}</small>`:'')+esc(title)+(phrase?`<span class="ph">${esc(phrase)}</span>`:'')}
function fairOpts(list,click){$('fOpts').innerHTML=list.map((w,i)=>click?`<button data-o="${i}" style="--c:${OPTC[i%5]}">${esc(w)}</button>`:`<span class="opt" style="--c:${OPTC[i%5]}">${esc(w)}</span>`).join('')}
$('fOpts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!FGM.st||FGM.phase!=='play'||!FGM.st.pick)return;FGM.st.pick(+b.dataset.o)});
function fairBegin(st){if(FGM.st)fairQuit();FGM.st=st;closeSheet();if(typeof closeSheet2==='function')closeSheet2();if(typeof closeShop==='function')closeShop();if(aiming)setAim(false);
  if(carried)throwProp(new V3(0,0,0),.1);act=null;useHold=null;FAIRLOCK=true;ctxKey='';uiKey='';
  const p=st.g.localToWorld(new V3(...st.spot));pl.position.set(p.x,0,p.z);vy=0;yaw=st.yaw();
  $('acts').hidden=true;$('objBtn').hidden=true;$('wardBtn').hidden=true;$('moves').hidden=true;$('movesBtn').setAttribute('aria-expanded','false');$('fairActs').hidden=false;$('fairHud').hidden=false;$('joy').hidden=!st.joy;$('fMain').textContent=st.main||'';$('fMain').hidden=!st.main;$('fAlt').hidden=!st.alt;if(st.alt)$('fAlt').textContent=st.alt;$('fGauge').hidden=!st.gauge;
  FAIRCAM=(dt,t)=>{const k=C.aspect<.8;const P_=st.g.localToWorld(new V3(...(k?st.camP:st.cam)[0])),L_=st.g.localToWorld(new V3(...(k?st.camP:st.cam)[1]));C.position.lerp(P_,Math.min(1,dt*5));camT.lerp(L_,Math.min(1,dt*5));C.lookAt(camT)};
  FAIRCAM.fov=()=>C.aspect<.8?(st.fovP||60):(st.fovL||42);
  FGM.hearts=3;FGM.earned=0;FGM.streak=0;FGM.qi=0;FGM.good=0;FGM.mult=1;FGM.list=fshuffle(st.bank).slice(0,st.n||8);$('gameEnd').hidden=true;
  if(pet)pet.root.visible=false;if(st.start)st.start();fairNext();if(st.hint)toast(st.hint)}
function fairNext(){if(!FGM.st)return;if(FGM.hearts<=0||FGM.qi>=FGM.list.length){fairFinish();return}FGM.q=FGM.list[FGM.qi++];FGM.phase='play';FGM.mult=1;$('fFb').style.opacity=0;FGM.st.ask(FGM.q);fairHud()}
function fairAnswer(ok,pos,right){if(ok){FGM.streak++;FGM.good++;const pts=Math.round((20+Math.min(4,FGM.streak-1)*5)*(FGM.mult||1));FGM.earned+=pts;addPts(pts);
    if(pos){popText('+'+pts,pos);PA.burst(pos.x,pos.y,pos.z,50,2.6,{c:()=>hueC(Math.random()),s:.09,life:1.1,h:1,g:2});PN.burst(pos.x,pos.y,pos.z,20,2,{c:()=>hueC(Math.random()),s:.08,life:1.2,h:3,g:3})}
    fairFeedback(FGM.streak>1?`Bravo ! Série de ${FGM.streak}`:'Bravo !',true)}
  else{FGM.streak=0;FGM.hearts--;if(pos)PN.burst(pos.x,pos.y,pos.z,16,1.4,{c:0x8a8aa0,s:.09,life:.8,g:3});fairFeedback(`Raté : il fallait « ${right} »`,false)}
  FGM.phase='wait';FGM.wait=ok?1.6:2.4;fairHud()}
function fairFinish(){const st=FGM.st,h=FGM.hearts,e=FGM.earned,gd=FGM.good,n=FGM.qi;fairQuit();gameEnd(h<=0?'Plus de vies !':gd===0?'Dommage, retente ta chance !':st.win,`${gd} bonne${gd>1?'s':''} réponse${gd>1?'s':''} sur ${n} · +${e} pts`,()=>fairBegin(st))}
function fairQuit(){const st=FGM.st;if(!st)return;if(st.stop)st.stop();FGM.st=null;FGM.phase='idle';FAIRLOCK=false;if(pet){pet.root.visible=true;const f=new V3(Math.sin(yaw),0,Math.cos(yaw));pet.root.position.set(pl.position.x-f.x*.8,0,pl.position.z-f.z*.8)}FAIRCAM=null;act=null;if(typeof dropTool==='function')dropTool();
  $('acts').hidden=false;$('objBtn').hidden=false;$('wardBtn').hidden=false;$('fairActs').hidden=true;$('fairHud').hidden=true;$('joy').hidden=false;$('fGauge').hidden=true;ctxKey='';uiKey='';cy=yaw+PI;cp=.25;camT.set(pl.position.x,1.15,pl.position.z)}
$('fQuit').addEventListener('click',fairQuit);
$('fMain').addEventListener('click',()=>{if(FGM.st&&FGM.st.mainFn)FGM.st.mainFn()});$('fAlt').addEventListener('click',()=>{if(FGM.st&&FGM.st.altFn)FGM.st.altFn()});
addEventListener('keydown',e=>{if(!FGM.st)return;if(e.code==='Space'||e.code==='Enter'){e.preventDefault();if(FGM.st.mainFn)FGM.st.mainFn()}else if(e.code==='Escape')fairQuit();
  else if(/^Digit[1-5]$/.test(e.code)&&FGM.st.pick&&FGM.phase==='play')FGM.st.pick(+e.code.slice(5)-1)});
{let fd=null;cv.addEventListener('pointerdown',e=>{if(FGM.st)fd={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY}});
 cv.addEventListener('pointermove',e=>{if(!fd||!FGM.st)return;if(FGM.st.drag)FGM.st.drag(e.clientX-fd.x,e.clientY-fd.y);fd.x=e.clientX;fd.y=e.clientY});
 cv.addEventListener('pointerup',e=>{if(fd&&FGM.st&&FGM.st.tap&&Math.hypot(e.clientX-fd.x0,e.clientY-fd.y0)<10)FGM.st.tap(e);fd=null})}
const fray=new THREE.Raycaster();
function screenRay(e){const r=cv.getBoundingClientRect();fray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),C);fray.camera=C;return fray}
function fairTick(dt,t){FAIR.anim.forEach(f=>f(dt,t));const st=FGM.st;if(!st)return;const p=st.g.localToWorld(new V3(...st.spot));pl.position.x=p.x;pl.position.z=p.z;if(!st.freeYaw)yaw=st.yaw();
  if(st.tick)st.tick(dt,t);if(FGM.phase==='wait'&&!FGM.hold){FGM.wait-=dt;if(FGM.wait<=0){if(st.reset)st.reset();fairNext()}}}
CTXP.push(()=>{if(AREA!=='out'||aiming||RIDE.on||FGM.st)return [];for(const st of STANDS){const p=st.g.localToWorld(new V3(...st.spot));if(Math.hypot(pl.position.x-p.x,pl.position.z-p.z)<2.3)return [{label:'Jouer · '+st.name,fn:()=>fairBegin(st),prio:7}]}return []});
/* ---- small pose library for the stands ---- */
FARMPOSE.fkick=(p,t)=>{const a=sm(p/.45),b=sm((p-.45)/.2),c=sm((p-.75)/.25);legs[0].h.rotation.x=lerp(lerp(0,.85,a),-1.25,b)*(1-c);legs[0].k.rotation.x=lerp(lerp(0,1.3,a),.15,b)*(1-c);
  legs[1].k.rotation.x=.25*a*(1-c);ARM_R.sh.rotation.set(.5*a,0,-.6-.3*b);ARM_L.sh.rotation.set(-.6*a*(1-c),0,.7+.3*b);sp.rotation.x=-.1*a+.18*b*(1-c);return p>.5&&p<.9?'happy':'focus'};
FARMPOSE.fhold=(p,t)=>{ARM_R.sh.rotation.set(-1.05,0,.1);ARM_R.e.rotation.x=-.55;ARM_L.sh.rotation.set(-1.0,0,-.1);ARM_L.e.rotation.x=-.6;sp.rotation.x=.08;return 'focus'};
FARMPOSE.frod=(p,t)=>{const k=FGM.pull||0;ARM_R.sh.rotation.set(-1.15-k*.9,0,.12);ARM_R.e.rotation.x=-.4+k*.3;ARM_L.sh.rotation.set(-.9-k*.6,0,-.25);ARM_L.e.rotation.x=-.9;sp.rotation.x=.1-k*.15;return k>.1?'happy':'focus'};
FARMPOSE.fspin=(p,t)=>{const k=Math.max(0,FGM.pull||0);ARM_R.sh.rotation.set(-2.6+k*1.6,0,-.2);ARM_R.e.rotation.x=-.3;ARM_L.sh.rotation.set(0,0,.25);sp.rotation.x=-.05+k*.12;return 'happy'};
function standPose(id){act={id,t:0,dur:1e9,lock:true}}
const faceYaw=g=>()=>{const a=g.localToWorld(new V3(0,0,0)),b=g.localToWorld(new V3(0,0,-1));return Math.atan2(b.x-a.x,b.z-a.z)};
function discTex(word,col){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle=col;x.beginPath();x.arc(128,128,124,0,7);x.fill();x.fillStyle='#fffdf6';x.beginPath();x.arc(128,128,104,0,7);x.fill();
  fitFont(x,word,214,76,26);x.fillStyle='#1f1a2b';x.textAlign='center';x.textBaseline='middle';x.fillText(word,128,134);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
/* ======== 1. TIR AU BUT (conjugaison) ======== */
const QFOOT=[
 ['Passé simple','Le chevalier ___ son épée. (saisir)','saisit',['saisissa','saisirent','saisi']],
 ['Passé simple','Nous ___ le château au loin. (voir)','vîmes',['voyâmes','vîmmes','voyions']],
 ['Passé simple','Ils ___ très tard. (venir)','vinrent',['venirent','vinre','venaient']],
 ['Passé simple','Elle ___ une longue lettre. (écrire)','écrivit',['écrit','écria','écrivut']],
 ['Passé simple','Je ___ très peur. (avoir)','eus',['eut','avus','avais']],
 ['Passé simple','Tu ___ le premier à partir. (être)','fus',['fut','étas','fûs']],
 ['Passé simple','Les marins ___ la tempête. (affronter)','affrontèrent',['affrontairent','affrontirent','affrontaient']],
 ['Imparfait','Nous ___ dans la cour. (jouer)','jouions',['jouons','jouiont','jouâmes']],
 ['Imparfait','Vous ___ souvent ensemble. (rire)','riiez',['riez','rillez','rîtes']],
 ['Futur','Demain, j’___ à la fête. (aller)','irai',['irais','allerai','iré']],
 ['Futur','Vous nous ___ demain. (voir)','verrez',['voirez','verriez','voyez']],
 ['Conditionnel','Si j’avais le temps, je ___ ce roman. (lire)','lirais',['lirai','lisais','lirait']],
 ['Conditionnel','Nous ___ bien partir en voyage. (vouloir)','voudrions',['voudrons','voulions','voudrayons']],
 ['Subjonctif','Il faut que tu ___ tes devoirs. (faire)','fasses',['fais','faisses','feras']],
 ['Subjonctif','Il faut que nous ___ à l’heure. (être)','soyons',['sommes','soyions','étions']],
 ['Subjonctif','Je veux qu’il ___ raison. (avoir)','ait',['a','aie','est']],
 ['Subjonctif','Il faut qu’elles ___ vite. (venir)','viennent',['venent','viendront','vinrent']],
 ['Impératif','___ tes affaires ! (ranger, tu)','Range',['Ranges','Rangez','Rangeons']],
 ['Impératif','___ ensemble ! (chanter, nous)','Chantons',['Chantez','Chante','Chantions']],
 ['Passé composé','Elles sont ___ hier soir. (partir)','parties',['parti','partis','partie']],
 ['Passé composé','Nous avons ___ un gâteau. (manger)','mangé',['mangés','manger','mangez']],
 ['Plus-que-parfait','Quand je suis arrivé, il ___ déjà fini. (avoir)','avait',['avais','avez','a eu']],
];
{const g=G(FG,[7.4,0,-3.5],[0,-PI/2,0]);const FOOT={g,ax:0,ay:1.3,discs:[],shot:null,kx:0,power:0,gt:0};
 const turf=fTex('turf',512,800,(x,w,h)=>{for(let i=0;i<10;i++){x.fillStyle=i%2?'#5cb85a':'#4fa94f';x.fillRect(0,i*h/10,w,h/10+1)}for(let i=0;i<2500;i++){x.fillStyle=`rgba(255,255,255,${Math.random()*.05})`;x.fillRect(Math.random()*w,Math.random()*h,2,3)}
   x.strokeStyle='rgba(255,255,255,.92)';x.lineWidth=7;const sx=w/7.6,sz=h/12,X=v=>(v+3.8)*sx,Z=v=>(2.2-v)*sz;x.strokeRect(X(-3.6),Z(2.0),X(3.6)-X(-3.6),Z(-9.6)-Z(2.0));x.strokeRect(X(-2.9),Z(-6.4),X(2.9)-X(-2.9),Z(-8.6)-Z(-6.4));
   x.beginPath();x.arc(X(0),Z(-6.4),sx*1.6,0,PI,false);x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(X(0),Z(0),9,0,7);x.fill()},{wrap:false});
 const tp=new THREE.PlaneGeometry(7.6,12);tp.rotateX(-PI/2);tp.translate(0,0,-3.8);const tu=new THREE.Mesh(tp,new THREE.MeshToonMaterial({map:turf,gradientMap:grad}));tu.position.y=.03;tu.receiveShadow=true;g.add(tu);
 const ads=['BUT !','Fête foraine','Français 5e','Tir au but','Conjugaison'];
 const adT=(t,i)=>fTex('ad'+t,512,96,(x,w,h)=>{x.fillStyle=['#3346c8','#e2384a','#2fbf8a','#ff8a3a','#9a5cff'][i%5];x.fillRect(0,0,w,h);x.fillStyle='#fff';fitFont(x,t,w-40,62);x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2,h/2+3)},{wrap:false});
 [[-3.95,0],[3.95,0]].forEach(([xx],k)=>{for(let j=0;j<3;j++){const z=1.2-j*3.8-1.6;const b=W(.12,.6,3.7,PLAIN(0xffffff),g,xx,.3,z,0,true);const p=new THREE.Mesh(new THREE.PlaneGeometry(3.6,.5),new THREE.MeshBasicMaterial({map:adT(ads[(j+k*2)%5],j+k)}));p.position.set(xx+(xx<0?.07:-.07),.3,z);p.rotation.y=xx<0?PI/2:-PI/2;g.add(p)}});
 for(let j=0;j<2;j++){const xx=-1.9+j*3.8;W(3.7,.6,.12,PLAIN(0xffffff),g,xx,.3,-10.05,0,true);const p=new THREE.Mesh(new THREE.PlaneGeometry(3.6,.5),new THREE.MeshBasicMaterial({map:adT(ads[j+2],j+2)}));p.position.set(xx,.3,-9.98);g.add(p)}
 /* goal */
 const wM=SHINY(0xffffff);[-2.5,2.5].forEach(xx=>{FM(CYL(.07,.07,2.25,12),wM,g,[xx,1.12,-8.6],null,.004);rod(g,[xx,2.2,-8.6],[xx,.05,-9.6],.04,wM,0);rod(g,[xx,.04,-8.6],[xx,.04,-9.6],.035,wM,0)});
 FM(CYL(.07,.07,5.14,12),wM,g,[0,2.22,-8.6],[0,0,PI/2],.004);rod(g,[-2.5,.04,-9.6],[2.5,.04,-9.6],.035,wM,0);
 const netT=fTex('net',256,256,(x,w,h)=>{x.clearRect(0,0,w,h);x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=3;for(let i=0;i<=w;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke();x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke()}});
 const nm=r=>{const t=netT.clone();t.needsUpdate=true;t.repeat.set(r[0],r[1]);return new THREE.MeshBasicMaterial({map:t,transparent:true,side:THREE.DoubleSide,depthWrite:false})};
 const back=new THREE.Mesh(new THREE.PlaneGeometry(5,2.42),nm([8,4]));back.position.set(0,1.1,-9.12);back.rotation.x=-.43;g.add(back);FOOT.net=back;FDYN.add(back);
 [-1,1].forEach(s=>{const sd=new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new V3(0,2.2,0),new V3(0,0,0),new V3(0,0,-1),new V3(0,2.2,0),new V3(0,0,-1),new V3(0,2.2,0)]),nm([2,4]));
   sd.geometry.setAttribute('uv',new THREE.Float32BufferAttribute([0,1,0,0,1,0,0,1,1,0,0,1],2));sd.position.set(s*2.5,0,-8.6);g.add(sd)});
 /* keeper: plush bear */
 const kp=G(g,[0,0,-8.3]);FOOT.keeper=kp;FDYN.add(kp);{const fur=tm(0xc8935a,null),jer=tm(0xffd23a,'fabric');FM(new THREE.CapsuleGeometry(.24,.35,8,14),jer,kp,[0,.62,0],null,.006);FM(SPH(.24,18,14),fur,kp,[0,1.16,0],null,.006);
   [-1,1].forEach(s=>{FM(SPH(.08,10,8),fur,kp,[s*.17,1.36,0],null,.004);FM(new THREE.CapsuleGeometry(.07,.32,6,10),jer,kp,[s*.36,.9,0],[0,0,s*-2.2],.004);FM(SPH(.09,10,8),tm(0xffffff,'fabric'),kp,[s*.55,1.08,0],null,.004);
     FM(new THREE.CapsuleGeometry(.08,.22,6,10),PLAIN(0x3a3046),kp,[s*.12,.2,0],null,.004);FM(SPH(.028,8,6),PLAIN(0x1f1a2b),kp,[s*.08,1.2,.21],null,0)});FM(SPH(.07,10,8),tm(0xf0d8b0,null),kp,[0,1.1,.21],null,.003);FM(SPH(.025,8,6),PLAIN(0x1f1a2b),kp,[0,1.13,.27],null,0)}
 /* ball, reticle, preview */
 const ballT=fTex('ball',256,128,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#1f1a2b';for(let i=0;i<8;i++)for(let j=0;j<3;j++){const cx=(i+(j%2)*.5)*w/8,cy=(j+.5)*h/3;x.beginPath();for(let k=0;k<5;k++){const a=k/5*TAU-PI/2;x.lineTo(cx+Math.cos(a)*11,cy+Math.sin(a)*11)}x.fill()}});
 const ball=FM(SPH(.14,20,16),new THREE.MeshToonMaterial({map:ballT,gradientMap:grad}),g,[0,.14,0],null,.004);FOOT.ball=ball;FDYN.add(ball);
 const ret=G(g,[0,1.3,-8.5]);FM(TOR(.2,.025,TAU,24),LIT(0xff3a5a),ret,null,null,0);FM(SPH(.04,8,6),LIT(0xff3a5a),ret,null,null,0);[0,1,2,3].forEach(k=>{const a=k*PI/2;FM(new THREE.BoxGeometry(.12,.03,.03),LIT(0xffffff),ret,[Math.cos(a)*.3,Math.sin(a)*.3,0],[0,0,a],0)});FOOT.ret=ret;ret.visible=false;FDYN.add(ret);
 const dots=[];for(let i=0;i<9;i++){const d=new THREE.Mesh(SPH(.04,8,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.75}));g.add(d);dots.push(d);FDYN.add(d)}FOOT.dots=dots;
 const SPOTS=[[-1.45,1.62],[1.45,1.62],[-1.45,.62],[1.45,.62]];
 /* stand dressing: small grandstand sign */
 const sg=new THREE.Mesh(new THREE.PlaneGeometry(3.4,.8),fsignMat('TIR AU BUT',{bg:'#2f9a5a',fg:'#fff6ea'}));sg.position.set(0,3.25,-10.05);g.add(sg);[-1.8,1.8].forEach(xx=>FM(CYL(.06,.06,3.4,8),PLAIN(0x3a3046),g,[xx,1.7,-10.1],null,.003));
 for(let i=0;i<=10;i++)fbulb(g,-1.7+i*.34,3.72,-10.02);
 [[-3.95,-4.3,.12,5.4],[3.95,-4.3,.12,5.4],[0,-10.05,3.9,.12],[0,-9.1,2.6,.6]].forEach(([x,z,hx,hz])=>{const w=g.localToWorld(new V3(x,0,z));colBox(w.x,w.z,hx,hz,FAIRRY-PI/2)});
 const st={name:'Tir au but',g,spot:[-.12,0,.62],yaw:faceYaw(g),joy:true,main:'Tirer',gauge:true,unit:'Tir',bank:QFOOT,n:8,win:'Champion du tir au but !',
   cam:[[-.6,2.8,2.7],[0,.95,-8.6]],camP:[[-1,3.4,2.5],[0,.85,-8.6]],fovL:46,fovP:68,hint:'Vise le bon mot avec le joystick, puis tire quand la jauge est dans le vert.',
   start(){ret.visible=true;dots.forEach(d=>d.visible=true);standPose('fhold');act=null},
   stop(){ret.visible=false;dots.forEach(d=>d.visible=false);FOOT.discs.forEach(d=>g.remove(d.g));FOOT.discs=[];ball.position.set(0,.14,0);FOOT.shot=null},
   ask(q){FOOT.discs.forEach(d=>g.remove(d.g));FOOT.discs=[];const opts=fshuffle([q[2],...q[3]]);FOOT.opts=opts;
     opts.forEach((w,i)=>{const dg=G(g,[SPOTS[i][0],SPOTS[i][1],-8.66]);const col=OPTC[i%5];FM(TOR(.5,.05,TAU,32),SHINY(parseInt(col.slice(1),16)),dg,null,null,.004);
       const p=new THREE.Mesh(new THREE.CircleGeometry(.48,32),new THREE.MeshBasicMaterial({map:discTex(w,col)}));p.position.z=.01;dg.add(p);FOOT.discs.push({g:dg,w,ok:w===q[2],x:SPOTS[i][0],y:SPOTS[i][1]})});
     fairQ(q[1].replace('___','……'),q[0]);fairOpts(opts,false);ball.position.set(0,.14,0);ball.visible=true;FOOT.shot=null;FOOT.ax=0;FOOT.ay=1.15},
   reset(){ball.position.set(0,.14,0);FOOT.shot=null},
   drag(dx,dy){FOOT.ax=clamp(FOOT.ax+dx*.01,-3.2,3.2);FOOT.ay=clamp(FOOT.ay-dy*.01,.2,2.9)},
   mainFn(){if(FGM.phase!=='play'||FOOT.shot||(act&&act.id==='fkick'))return;FOOT.power=FOOT.pw;act={id:'fkick',t:0,dur:.8,lock:true,done:()=>{}};FOOT.kickT=0},
   tick(dt,t){const D=FOOT;if(FGM.phase==='play'&&!D.shot){D.ax=clamp(D.ax+(jx+((keys.ArrowRight||keys.KeyD)?1:0)-((keys.ArrowLeft||keys.KeyA)?1:0))*dt*2.4,-3.2,3.2);D.ay=clamp(D.ay+(jy+((keys.ArrowUp||keys.KeyW)?1:0)-((keys.ArrowDown||keys.KeyS)?1:0))*dt*1.8,.2,2.9)}
     D.gt+=dt;D.pw=(1-Math.cos(D.gt*2.7))/2;$('fGI').style.height=(D.pw*100)+'%';$('fGB').style.bottom=(D.pw*100)+'%';
     ret.position.set(D.ax,D.ay,-8.5);ret.rotation.z=t*1.5;const B0=new V3(0,.14,0),T_=new V3(D.ax,D.ay,-8.6);
     dots.forEach((d,i)=>{const u=(i+1)/10;d.position.set(lerp(B0.x,T_.x,u),lerp(B0.y,T_.y,u)+Math.sin(PI*u)*.6,lerp(B0.z,T_.z,u));d.visible=!D.shot&&FGM.phase==='play'});
     const kxT=Math.sin(t*1.15)*1.3+(D.shot&&!D.shot.done?clamp(D.shot.to.x-D.keeper.position.x,-1,1)*.3:0);D.keeper.position.x=lerp(D.keeper.position.x,kxT,Math.min(1,dt*4));D.keeper.rotation.z=Math.sin(t*3)*.05;
     if(act&&act.id==='fkick'&&!D.shot&&act.t>.5){const p=D.power;let tx=D.ax,ty=D.ay,tz=-8.6,short=false;if(p<.3){short=true;tz=-8.6*(.35+p*1.6);ty=.14}else if(p<.55)ty=Math.max(.15,ty-(.55-p)*4);else if(p>.85)ty+=(p-.85)*10;
       D.shot={u:0,from:B0.clone(),to:new V3(tx,ty,tz),dur:short?.9:.62,short,done:false};const w=g.localToWorld(new V3(0,.2,0));PA.burst(w.x,w.y,w.z,14,1.5,{c:0xffffff,s:.06,life:.4,h:1})}
     const sh=D.shot;if(sh){sh.u+=dt/sh.dur;const u=Math.min(1,sh.u);
       if(!sh.done){ball.position.set(lerp(sh.from.x,sh.to.x,u),lerp(sh.from.y,sh.to.y,u)+Math.sin(PI*u)*(sh.short?.25:.6),lerp(sh.from.z,sh.to.z,u));ball.rotation.x-=dt*20;
         if(u>=1){sh.done=true;sh.after=0;const x=sh.to.x,y=sh.to.y,wpos=g.localToWorld(ball.position.clone());
           if(sh.short){fairFeedback('Trop doux ! Attends que la jauge soit dans le vert.',false);sh.res='retry'}
           else if(Math.abs(x-D.keeper.position.x)<.55&&y<1.55){fairFeedback('Arrêté par le gardien ! Retente ta chance.',false);sh.res='retry';sh.bounce=true;PA.burst(wpos.x,wpos.y,wpos.z,16,1.5,{c:0xffd23a,s:.07,life:.5,h:1})}
           else if(Math.abs(x)>2.42||y>2.15){fairFeedback(y>2.15&&Math.abs(x)<2.6?'Au-dessus ! Vise un peu plus bas.':'À côté ! Recommence.',false);sh.res='retry';sh.out=true}
           else{const hit=D.discs.find(d=>Math.hypot(d.x-x,d.y-y)<.56);if(!hit){fairFeedback('Dans le but, mais sur aucun mot. Retente !',false);sh.res='retry';sh.net=true}
             else{sh.net=true;sh.res='answer';hit.g.children[0].material=SHINY(hit.ok?0x2fbf8a:0xe2384a);hit.g.scale.setScalar(1.15);const right=D.opts.find(w=>w===FGM.q[2]);fairAnswer(hit.ok,g.localToWorld(new V3(hit.x,hit.y,-8.6)),right);
               if(!hit.ok){const good=D.discs.find(d=>d.ok);if(good){good.g.children[0].material=SHINY(0x2fbf8a);good.g.scale.setScalar(1.15)}}}}}}
       else{sh.after+=dt;if(sh.net){const k=Math.min(1,sh.after*3);ball.position.z=lerp(-8.6,-9.25,k);ball.position.y=Math.max(.14,ball.position.y-dt*2.5*k);D.net.position.z=-9.12-.12*Math.sin(PI*Math.min(1,sh.after*2))}
         else if(sh.bounce){ball.position.z+=dt*4;ball.position.y=Math.max(.14,ball.position.y-dt*3)}else if(sh.out){ball.position.z-=dt*6;ball.position.y=Math.max(.14,ball.position.y-dt*2)}
         if(sh.res==='retry'&&sh.after>1.3){ball.position.set(0,.14,0);D.shot=null}}}
     if(!(act&&act.id==='fkick'))standPose('fhold')}};
 STANDS.push(st);FAIR.foot=FOOT}
/* ======== 2. GRAPPIN (orthographe, accords) ======== */
const QCLAW=[
 ['Le ___ part en quête du Graal.','chevalier',['chevallier','chevalié','chevaliers']],
 ['Ulysse affronte un ___ à un seul œil.','cyclope',['ciclope','cyclop','cyclopes']],
 ['Une fête ___ s’installe au village.','foraine',['forraine','forène','foreine']],
 ['Les fleurs que j’ai ___ sont belles.','cueillies',['cueilli','cueillis','cueuillies']],
 ['Elles se sont ___ très tôt.','levées',['levé','levés','lever']],
 ['Elle porte des chaussures ___.','neuves',['neufs','neuve','neuvent']],
 ['Les murs du château sont ___.','blancs',['blanc','blanches','blans']],
 ['Molière a écrit de nombreuses ___.','comédies',['commédies','comédie','comédis']],
 ['Elle a ___ toute la nuit.','dormi',['dormie','dormit','dormis']],
 ['Le ___ du roi est en or.','trône',['trone','thrône','trônne']],
 ['Les ___ du village dansent.','habitants',['abitants','habitans','habittants']],
 ['Nous sommes ___ au marché, Léo et moi.','allés',['allé','aller','allez']],
 ['La ___ du conte est heureuse.','fin',['faim','feint','fein']],
 ['Un poème de quatorze vers est un ___.','sonnet',['sonet','sonnais','sonnette']],
 ['Il fait très ___ ce matin.','froid',['froit','froi','frois']],
 ['Le roi monte sur son ___ blanc.','cheval',['chevale','chevals','cheveau']],
 ['Ces ___ sont délicieux.','gâteaux',['gâteaus','gateaux','gâteau']],
 ['Les héros ont ___ le monstre.','vaincu',['vaincus','vaincut','vincu']],
 ['Pénélope attend ___ le retour d’Ulysse.','patiemment',['patiament','patiement','patiemant']],
 ['C’est un ___ courageux.','guerrier',['guerier','gerrier','guérrier']],
];
{const g=fstall(-7.6,12.4,PI*.86,{w:3.4,d:2.6,c1:'#9a5cff',c2:'#fff6ea',title:'GRAPPIN',counter:false,wall:'#2a2a6a'});
 const m=G(g,[0,0,-.25]);const CL={g,m,cx:0,cz:0,len:0,open:1,caps:[],state:'move',t:0,held:null};
 FM(rbox(1.6,.95,1.3,.08,3),tmap(panelT('#ff7ab0','#ffd23a'),[1.4,1]),m,[0,.55,0],null,.006);
 const con=FM(rbox(1.62,.22,.5,.05,2),PLAIN(0x3a2a6a),m,[0,1.02,.62],[.35,0,0],.005);FM(CYL(.03,.03,.18,8),PLAIN(0x1f1a2b),con,[-.4,.12,0],null,.002);FM(SPH(.07,12,10),SHINY(0xe2384a),con,[-.4,.22,0],null,.003);
 FM(CYL(.09,.1,.06,16),SHINY(0x2fbf8a),con,[.35,.12,0],null,.003);FM(CYL(.09,.1,.06,16),SHINY(0xffd23a),con,[.6,.12,0],null,.003);
 const door=new THREE.Mesh(new THREE.PlaneGeometry(.42,.34),new THREE.MeshBasicMaterial({map:fTex('prix',256,200,(x,w,h)=>{x.fillStyle='#1f1a2b';rrect(x,0,0,w,h,30);x.fill();x.fillStyle='#ffd23a';fitFont(x,'PRIX',w-40,80);x.textAlign='center';x.textBaseline='middle';x.fillText('PRIX',w/2,h/2+4)},{wrap:false})}));door.position.set(-.5,.45,.655);m.add(door);
 FM(rbox(1.7,.5,1.4,.08,3),tmap(panelT('#9a5cff','#ffd23a'),[1.4,.5]),m,[0,2.75,0],null,.006);
 const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.38),fsignMat('GRAPPIN',{w:768,h:192,bg:'#e2384a'}));sg.position.set(0,2.75,.71);m.add(sg);
 for(let i=0;i<=10;i++){fbulb(m,-.8+i*.16,3.02,.71);fbulb(m,-.8+i*.16,2.48,.71)}
 const glass=new THREE.MeshBasicMaterial({color:0xcfeef4,transparent:true,opacity:.16,depthWrite:false,side:THREE.DoubleSide});
 [[0,1.75,.64,1.56,1.55,0],[0,1.75,-.64,1.56,1.55,0],[-.78,1.75,0,1.26,1.55,PI/2],[.78,1.75,0,1.26,1.55,PI/2]].forEach(([x,y,z,w,h,r])=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),glass);p.position.set(x,y,z);p.rotation.y=r;m.add(p)});
 const shine=new THREE.Mesh(new THREE.PlaneGeometry(.12,1.3),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.35,depthWrite:false}));shine.position.set(.45,1.8,.645);shine.rotation.z=-.5;m.add(shine);
 [[-.78,.64],[.78,.64],[-.78,-.64],[.78,-.64]].forEach(([x,z])=>FM(CYL(.035,.035,1.55,8),SHINY(0xffc83a),m,[x,1.75,z],null,.003));
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(1.52,1.24),new THREE.MeshToonMaterial({map:fTex('clawfloor',256,256,(x,w,h)=>{x.fillStyle='#ffe0f0';x.fillRect(0,0,w,h);for(let i=0;i<40;i++){x.fillStyle=['#ffb7d0','#bfe8ff','#fff2a0'][i%3];x.beginPath();x.arc(Math.random()*w,Math.random()*h,6+Math.random()*10,0,7);x.fill()}}),gradientMap:grad}));fl.rotation.x=-PI/2;fl.position.y=1.0;m.add(fl);
 const chute=G(m,[-.5,1.0,.36]);[[0,.12,.2,.36,.24,.02],[0,.12,-.2,.36,.24,.02],[.18,.12,0,.02,.24,.4],[-.18,.12,0,.02,.24,.4]].forEach(([x,y,z,w,h,d])=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:0xbfe8ff,transparent:true,opacity:.4,depthWrite:false}));b.position.set(x,y,z);chute.add(b)});
 const hole=new THREE.Mesh(new THREE.PlaneGeometry(.34,.38),PLAIN(0x1f1a2b));hole.rotation.x=-PI/2;hole.position.y=.005;chute.add(hole);
 /* plush filler */
 [[-.66,-.52],[-.2,-.54],[.2,-.54],[.66,-.52],[-.68,-.1],[.68,-.06],[-.2,.36],[.12,.4],[-.22,-.24],[.22,-.22]].forEach(([x,z],i)=>{const b=FM(SPH(.085,12,10),PLAIN([0xffd84a,0xff8ac0,0x7fd8ff,0xb98aff,0x7fe0a0][i%5]),m,[x,1.06,z],null,.003);b.scale.set(1,.75,1)});
 /* gantry + claw */
 [-1,1].forEach(s=>FM(CYL(.02,.02,1.26,8),SHINY(0xd8dde6),m,[s*.72,2.42,0],[PI/2,0,0],0));
 const gan=G(m,[0,2.42,0]);FDYN.add(gan);FM(CYL(.025,.025,1.46,8),SHINY(0xd8dde6),gan,null,[0,0,PI/2],.002);const car=G(gan,[0,0,0]);FM(rbox(.14,.1,.14,.03,2),SHINY(0xe2384a),car,null,null,.003);
 const cab=FM(CYL(.006,.006,1,5),PLAIN(0x3a3046),car,[0,-.5,0],null,0);const head=G(car,[0,-.1,0]);FM(CYL(.06,.075,.09,14),SHINY(0xffc83a),head,[0,-.03,0],null,.003);
 const prongs=[];for(let k=0;k<3;k++){const pv=G(head,[0,-.07,0],[0,k*TAU/3,0]);const a=G(pv,[.04,0,0]);FM(rbox(.022,.14,.03,.008,1),SHINY(0xd8dde6),a,[0,-.07,0],null,.002);const b=G(a,[0,-.14,0]);FM(rbox(.02,.1,.028,.008,1),SHINY(0xd8dde6),b,[0,-.05,0],null,.002);b.rotation.z=.7;prongs.push(a)}
 Object.assign(CL,{gan,car,cab,head,prongs});
 const FLOOR=1.0,TOP=2.32,CAPY=FLOOR+.16;
 /* viseur : cible au sol + rayon lumineux sous la pince, pour bien voir où elle va descendre */
 const aimR=new THREE.Mesh(new THREE.RingGeometry(.1,.16,28).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:0xff2a5a,transparent:true,opacity:.85,depthTest:false}));aimR.renderOrder=5;m.add(aimR);FDYN.add(aimR);
 const aimD=new THREE.Mesh(new THREE.CircleGeometry(.035,14).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:0xff2a5a,depthTest:false}));aimD.renderOrder=5;m.add(aimD);FDYN.add(aimD);
 const beam=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,1,6),new THREE.MeshBasicMaterial({color:0xff4a7a,transparent:true,opacity:.55}));m.add(beam);FDYN.add(beam);
 function setClaw(){gan.position.z=CL.cz;car.position.x=CL.cx;const L_=.12+CL.len;cab.scale.y=L_;cab.position.y=-L_/2;head.position.y=-L_-.02;prongs.forEach(a=>a.rotation.z=.25+CL.open*.45);
   const hy=2.42-L_-.2;aimR.position.set(CL.cx,FLOOR+.03,CL.cz);aimD.position.set(CL.cx,FLOOR+.031,CL.cz);beam.visible=hy>FLOOR+.05;beam.position.set(CL.cx,(hy+FLOOR)/2,CL.cz);beam.scale.y=Math.max(.01,hy-FLOOR);aimR.rotation.y+=.03}
 function capsule(word,i,n){const cg=G(m);const col=[0xe2384a,0x3a8ae0,0x2fbf8a,0xff8a3a,0x9a5cff][i%5];
   FM(new THREE.SphereGeometry(.15,18,12,0,TAU,0,PI/2),T(col,{spec:1}),cg,[0,0,0],null,.004);FM(new THREE.SphereGeometry(.15,18,12,0,TAU,PI/2,PI/2),T(0xfffdf6,{spec:.6}),cg,null,null,.004);FM(TOR(.15,.012,TAU,24),PLAIN(0x3a3046),cg,null,[PI/2,0,0],0);
   const tg=new THREE.Mesh(new THREE.PlaneGeometry(.44,.183),new THREE.MeshBasicMaterial({map:tagTex(word),transparent:true}));tg.position.set(0,.24,.02);tg.rotation.x=-.75;cg.add(tg);return cg}
 const SLOT=[[-.44,-.4],[.44,-.4],[0,-.04],[.46,.3]];
 const st={name:'Grappin',g,spot:[0,0,1.25],yaw:faceYaw(g),joy:true,main:'Descendre',unit:'Capsule',bank:QCLAW,n:6,win:'Reine du grappin !',
   cam:[[0,2.6,2.4],[0,1.2,-.3]],camP:[[0,2.75,2.9],[0,1.18,-.3]],fovL:50,fovP:64,hint:'Déplace la pince avec le joystick, puis « Descendre » sur la bonne orthographe.',
   start(){standPose('fhold');CL.cx=0;CL.cz=0;CL.len=0;CL.open=1;CL.state='move';setClaw()},
   stop(){CL.caps.forEach(c=>m.remove(c.g));CL.caps=[];CL.held=null;CL.cx=0;CL.cz=0;CL.len=0;CL.state='move';setClaw()},
   ask(q){CL.caps.forEach(c=>m.remove(c.g));CL.caps=[];const opts=fshuffle([q[1],...q[2]]);const slots=fshuffle(SLOT);
     opts.forEach((w,i)=>{const cg=capsule(w,i);cg.position.set(slots[i][0],CAPY,slots[i][1]);cg.rotation.y=(Math.random()-.5)*.4;CL.caps.push({g:cg,w,ok:w===q[1],home:cg.position.clone()})});
     fairQ(q[0].replace('___','……'),'Attrape la bonne orthographe');fairOpts(opts,false);CL.state='move';CL.held=null;CL.len=0;CL.open=1},
   mainFn(){if(FGM.phase==='play'&&CL.state==='move'){CL.state='down';CL.t=0}},
   tick(dt,t){const S_=CL.state;
     if(S_==='move'&&FGM.phase==='play'){CL.cx=clamp(CL.cx+(jx+((keys.ArrowRight||keys.KeyD)?1:0)-((keys.ArrowLeft||keys.KeyA)?1:0))*dt*.75,-.62,.62);CL.cz=clamp(CL.cz-(jy+((keys.ArrowUp||keys.KeyW)?1:0)-((keys.ArrowDown||keys.KeyS)?1:0))*dt*.75,-.5,.45)}
     else if(S_==='down'){CL.len=Math.min(TOP-CAPY-.2,CL.len+dt*1.1);if(CL.len>=TOP-CAPY-.2){CL.state='grab';CL.t=0}}
     else if(S_==='grab'){CL.t+=dt;CL.open=Math.max(0,1-CL.t*2.5);if(CL.t>.5){const hit=CL.caps.filter(c=>c.g.parent===m).sort((a,b)=>Math.hypot(a.g.position.x-CL.cx,a.g.position.z-CL.cz)-Math.hypot(b.g.position.x-CL.cx,b.g.position.z-CL.cz))[0];
         if(hit&&Math.hypot(hit.g.position.x-CL.cx,hit.g.position.z-CL.cz)<.2){CL.held=hit}else{CL.held=null;CL.open=.6}CL.state='up';CL.t=0}}
     else if(S_==='up'){CL.len=Math.max(0,CL.len-dt*.9);if(CL.len<=0){if(CL.held){CL.state='carry';CL.t=0;CL.from=[CL.cx,CL.cz]}else{CL.state='move';CL.open=1;fairFeedback('La pince n’a rien attrapé… Réessaie !',false)}}}
     else if(S_==='carry'){CL.t+=dt/.9;const u=sm(CL.t);CL.cx=lerp(CL.from[0],-.5,u);CL.cz=lerp(CL.from[1],.36,u);if(CL.t>=1){CL.state='drop';CL.t=0}}
     else if(S_==='drop'){CL.t+=dt;CL.open=Math.min(1,CL.t*3);const h=CL.held;if(h){h.g.position.y-=dt*2.2;if(h.g.position.y<.55){const ok=h.ok;const wpos=m.localToWorld(new V3(-.5,.5,.75));
         if(ok){h.g.position.set(-.5,.45,.85)}else{h.g.position.copy(h.home)}const right=FGM.q[1];CL.held=null;CL.state='done';fairAnswer(ok,wpos,right);if(!ok){const gd=CL.caps.find(c=>c.ok);if(gd)gd.g.scale.setScalar(1.25)}}}}
     if(CL.held&&(S_==='up'||S_==='carry'||S_==='grab'))CL.held.g.position.set(CL.cx,2.11-CL.len,CL.cz);
     if(CL.state==='done'){CL.cx=lerp(CL.cx,0,dt*2);CL.cz=lerp(CL.cz,0,dt*2)}
     CL.caps.forEach(c=>{if(c.ok&&FGM.phase==='wait'&&c.g.position.z>.8){c.g.rotation.y+=dt*3}});setClaw()}};
 STANDS.push(st);FAIR.claw=CL}
/* ======== 3. PÊCHE AUX CANARDS (classes grammaticales, fonctions) ======== */
const QDUCK=[
 ['Pêche le verbe conjugué','Le petit chat dort sur le canapé.','dort',['petit','chat','canapé']],
 ['Pêche l’adjectif qualificatif','Une immense vague frappe la digue.','immense',['vague','frappe','digue']],
 ['Pêche l’adverbe','Le chevalier avance lentement vers le dragon.','lentement',['chevalier','avance','dragon']],
 ['Pêche le sujet du verbe','Dans la forêt chantent les oiseaux.','les oiseaux',['la forêt','chantent','Dans']],
 ['Pêche le COD','Ulysse aveugle le Cyclope.','le Cyclope',['Ulysse','aveugle']],
 ['Pêche le COI','Le roi parle à son peuple.','à son peuple',['Le roi','parle']],
 ['Pêche le complément circonstanciel de lieu','Le soir, les enfants jouent dans le parc.','dans le parc',['Le soir','les enfants','jouent']],
 ['Pêche le complément circonstanciel de temps','Le soir, les enfants jouent dans le parc.','Le soir',['dans le parc','les enfants','jouent']],
 ['Pêche l’attribut du sujet','Cette princesse semble très courageuse.','très courageuse',['Cette princesse','semble']],
 ['Pêche le déterminant possessif','','ma',['cette','une','les']],
 ['Pêche le pronom personnel','','nous',['notre','nos','non']],
 ['Pêche la préposition','','avec',['mais','très','joli']],
 ['Pêche la conjonction de coordination','','mais',['mes','mai','sur']],
 ['Pêche le nom commun','','courage',['courageux','courageusement','encourager']],
 ['Pêche l’adjectif','','rapide',['rapidement','rapidité','accélérer']],
 ['Pêche le verbe à l’infinitif','','chanter',['chanté','chantait','chanteur']],
 ['Pêche le mot de la famille de « terre »','','terrain',['tête','tarte','taire']],
 ['Pêche le synonyme de « courageux »','','brave',['peureux','timide','lent']],
 ['Pêche l’antonyme de « généreux »','','avare',['gentil','riche','large']],
 ['Pêche le participe passé','','vendu',['vendre','vendait','vendeur']],
 ['Pêche le nom propre','Hier, Pénélope a tissé une toile.','Pénélope',['Hier','tissé','toile']],
];
function duckTag(word,i){const c=document.createElement('canvas');c.width=480;c.height=160;const x=c.getContext('2d');rrect(x,6,6,468,148,40);x.fillStyle='#fffdf6';x.fill();x.lineWidth=10;x.strokeStyle=OPTC[i%5];x.stroke();
  x.fillStyle=OPTC[i%5];x.beginPath();x.arc(80,80,50,0,TAU);x.fill();x.fillStyle='#fff';x.font=`800 64px ${FFONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText(String(i+1),80,84);
  fitFont(x,word,320,78,30);x.fillStyle='#1f1a2b';x.fillText(word,300,86);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
function duckModel(col){const g=new THREE.Group();const y=T(col,{spec:.8});const bd=FM(SPH(.17,18,14),y,g,[0,.1,0],null,.005);bd.scale.set(1,.78,1.3);
  FM(SPH(.11,16,12),y,g,[0,.27,.13],null,.005);const bk=FM(new THREE.ConeGeometry(.045,.1,10),PLAIN(0xff8a2a),g,[0,.26,.25],[PI/2,0,0],.003);bk.scale.set(1.3,1,.6);
  [-1,1].forEach(s=>{FM(SPH(.022,8,6),PLAIN(0x1f1a2b),g,[s*.06,.3,.21],null,0);FM(SPH(.007,6,4),LIT(0xffffff),g,[s*.065,.31,.225],null,0);const w=FM(SPH(.08,10,8),y,g,[s*.14,.13,-.02],null,.003);w.scale.set(.4,.7,1.1)});
  FM(new THREE.ConeGeometry(.06,.12,8),y,g,[0,.17,-.22],[-1.1,0,0],.003);FM(TOR(.19,.03,TAU,20),PLAIN(0xfff6ea),g,[0,.02,0],[PI/2,0,0],.003);return g}
{const g=G(FG,[7.8,0,12.6],[0,-PI*.86,0]);const DK={g,ducks:[],a:0,catch:null};
 const tub=lathe([[1.75,0],[1.8,.05],[1.8,.7],[1.9,.78],[1.9,.86],[1.62,.86],[1.62,.2],[0,.2]],0,TAU,48);FM(tub,tmap(stripeT('#3a8ae0','#fff6ea',24),[1,1]),g,null,null,.006);
 const wt=fTex('water',256,256,(x,w,h)=>{x.fillStyle='#5ec8ee';x.fillRect(0,0,w,h);x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=3;for(let i=0;i<26;i++){const cx=Math.random()*w,cy=Math.random()*h,r=8+Math.random()*16;x.beginPath();x.arc(cx,cy,r,PI*1.1,PI*1.9);x.stroke()}});
 const wm=new THREE.MeshBasicMaterial({map:wt});const water=new THREE.Mesh(new THREE.CircleGeometry(1.63,48),wm);water.rotation.x=-PI/2;water.position.y=.62;g.add(water);DK.water=wt;
 FM(CYL(.42,.5,.5,24),tmap(stripeT('#ffd23a','#e2384a',12),[1,1]),g,[0,.6,0],null,.005);FM(CYL(.06,.06,1.2,8),SHINY(0xffc83a),g,[0,1.4,0],null,.003);
 const um=lathe([[.85,0],[.6,.22],[.2,.4],[0,.44]],0,TAU,8);FM(um,tmap(stripeT('#e2384a','#fff6ea',8),[1,1],{side:THREE.DoubleSide}),g,[0,1.9,0],null,.004);
 /* canopy on 4 poles */
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{FM(CYL(.07,.07,3.2,10),tmap(barberT('#3a8ae0','#fff6ea'),[1,2]),g,[a*2.05,1.6,b*2.05],null,.004);});
 const rf=lathe([[3.1,0],[2.6,.35],[1.2,1.0],[0,1.25]],0,TAU,4);rf.rotateY(PI/4);FM(rf,tmap(stripeT('#3a8ae0','#fff6ea',12),[1,1],{side:THREE.DoubleSide}),g,[0,3.2,0],null,.006);FM(SPH(.16,12,10),SHINY(0xffc83a),g,[0,4.5,0],null,.004);
 const sg=new THREE.Mesh(new THREE.PlaneGeometry(3.2,.75),fsignMat('PÊCHE AUX CANARDS',{bg:'#3a8ae0',fg:'#fff6ea'}));sg.position.set(0,3.55,2.25);sg.rotation.x=-.25;g.add(sg);
 for(let i=0;i<=14;i++){const a=i/14*TAU;fbulb(g,Math.sin(a)*2.9,3.15,Math.cos(a)*2.9)}
 {const cw=g.localToWorld(new V3(0,0,0));colCirc(cw.x,cw.z,1.95)}
 /* bucket next to Nova */
 const bucket=G(g,[.75,0,2.5]);FM(CYL(.2,.16,.3,16,true),SHINY(0xe2384a),bucket,[0,.15,0],null,.004);FM(TOR(.2,.015,TAU,16),SHINY(0xd8dde6),bucket,[0,.3,0],[PI/2,0,0],0);DK.bucket=bucket;
 /* rod & line */
 const rodG=new THREE.Group();FM(CYL(.012,.02,1.3,8),WOOD(0x8a5a3a),rodG,[0,.55,0],null,.002);FM(CYL(.03,.03,.06,10),SHINY(0x3a3046),rodG,[0,.12,0],[0,0,PI/2],0);const tip=G(rodG,[0,1.2,0]);
 const lineGeo=new THREE.BufferGeometry().setFromPoints([new V3(),new V3()]);const line=new THREE.Line(lineGeo,new THREE.LineBasicMaterial({color:0x1f1a2b}));line.frustumCulled=false;S.add(line);line.visible=false;
 const hook=FM(TOR(.03,.008,PI*1.4,10),SHINY(0xd8dde6),S,null,null,0);hook.visible=false;
 Object.assign(DK,{rodG,tip,line,hook});
 const DC=[0xffd23a,0xff8ac0,0x7fd8ff,0x9ae06a,0xffb05a];
 function setLine(to){const a=new V3();tip.getWorldPosition(a);lineGeo.attributes.position.setXYZ(0,a.x,a.y,a.z);lineGeo.attributes.position.setXYZ(1,to.x,to.y,to.z);lineGeo.attributes.position.needsUpdate=true;hook.position.copy(to)}
 function tryCatch(d){if(FGM.phase!=='play'||DK.catch||!d)return;DK.catch={d,t:0};FGM.pull=0}
 const st={name:'Pêche aux canards',g,spot:[0,0,2.55],yaw:faceYaw(g),joy:false,main:null,unit:'Canard',bank:QDUCK,n:8,win:'Super pêche !',
   cam:[[0,3.3,4.3],[0,.55,-.2]],camP:[[0,3.55,4.25],[0,.35,-.4]],fovL:44,fovP:64,hint:'Touche le canard qui porte la bonne réponse (ou son bouton).',
   start(){standPose('frod');if(EQ.main)EQ.main.g.visible=false;if(rodG.parent)rodG.parent.remove(rodG);AN.handR.add(rodG);rodG.rotation.set(-.9,0,0);line.visible=true;hook.visible=true;DK.catch=null},
   stop(){if(rodG.parent)rodG.parent.remove(rodG);if(EQ.main)EQ.main.g.visible=true;line.visible=false;hook.visible=false;DK.ducks.forEach(d=>g.remove(d.g));DK.ducks=[];DK.catch=null;FGM.pull=0},
   ask(q){DK.ducks.forEach(d=>g.remove(d.g));DK.ducks=[];const opts=fshuffle([q[2],...q[3]]);DK.opts=opts;
     opts.forEach((w,i)=>{const dg=duckModel(DC[i%5]);g.add(dg);const sp_=new THREE.Sprite(new THREE.SpriteMaterial({map:duckTag(w,i),depthTest:false}));sp_.scale.set(.8,.27,1);sp_.position.y=.62;sp_.renderOrder=8;dg.add(sp_);
       DK.ducks.push({g:dg,w,ok:w===q[2],a:i/opts.length*TAU,ph:Math.random()*TAU,sp:sp_})});
     fairQ(q[0],'Pêche aux canards',q[1]?q[1]:'');fairOpts(opts,true);DK.catch=null},
   pick(i){tryCatch(DK.ducks[i])},
   mainFn(){if(FGM.phase!=='play'||DK.catch)return;const v=new V3();let best=null,bd=1e9;DK.ducks.forEach(d=>{d.g.getWorldPosition(v);v.project(C);const dd=Math.hypot(v.x,v.y+.1);if(dd<bd){bd=dd;best=d}});tryCatch(best)},
   tap(e){if(FGM.phase!=='play'||DK.catch)return;const r=screenRay(e);const ms=[];DK.ducks.forEach(d=>d.g.traverse(o=>{if(o.isMesh||o.isSprite){o.userData.duck=d;ms.push(o)}}));const h=r.intersectObjects(ms,false)[0];if(h)tryCatch(h.object.userData.duck)},
   tick(dt,t){DK.a+=dt*.32;wt.offset.x=t*.02;wt.offset.y=t*.013;const v=new V3();
     DK.ducks.forEach((d,i)=>{if(DK.catch&&DK.catch.d===d)return;const a=DK.a+d.a;d.g.position.set(Math.cos(a)*1.12,.6+Math.sin(t*2+d.ph)*.025,Math.sin(a)*1.12);d.g.rotation.y=-a+PI;d.g.rotation.z=Math.sin(t*1.7+d.ph)*.06});
     const c=DK.catch;if(c){c.t+=dt;const d=c.d;d.g.getWorldPosition(v);
       if(c.t<.45){FGM.pull=-.3;const a=new V3();tip.getWorldPosition(a);setLine(a.lerp(v.clone().add(new V3(0,.35,0)),c.t/.45))}
       else{FGM.pull=Math.min(1,(c.t-.45)*3);const u=Math.min(1,(c.t-.45)/.9);if(!c.from)c.from=d.g.position.clone();const to=new V3(.75,.55,2.5);d.g.position.set(lerp(c.from.x,to.x,u),lerp(c.from.y,to.y,u)+Math.sin(PI*u)*1.1,lerp(c.from.z,to.z,u));d.g.rotation.z+=dt*6;
         d.g.getWorldPosition(v);setLine(v.clone().add(new V3(0,.3,0)));
         if(u>=1&&!c.done){c.done=true;const right=FGM.q[2];fairAnswer(d.ok,v.clone().add(new V3(0,.5,0)),right);[...$('fOpts').children].forEach((b,k)=>{b.classList.add(DK.opts[k]===right?'ok':'no')});d.g.position.set(.75,.45,2.5);d.g.scale.setScalar(.7)}}}
     else{const a=new V3();tip.getWorldPosition(a);setLine(a.add(new V3(0,-.5+Math.sin(t*2)*.05,.15)));FGM.pull=lerp(FGM.pull||0,0,dt*4)}}};
 STANDS.push(st);FAIR.duck=DK}
/* ======== 4. ROUE DE LA FORTUNE (figures de style, littérature, vocabulaire, accords) ======== */
const QWHEEL={
 'Figures de style':[['« Ses yeux brillent comme des étoiles. » Quelle figure ?','une comparaison',['une métaphore','une personnification']],['« Cet homme est un lion. » Quelle figure ?','une métaphore',['une comparaison','une énumération']],
   ['« Le vent hurle dans la nuit. » Quelle figure ?','une personnification',['une comparaison','une hyperbole']],['« Je meurs de faim ! » Quelle figure ?','une hyperbole',['une métaphore','une comparaison']],
   ['« Des pommes, des poires, des prunes, des figues… » Quelle figure ?','une énumération',['une comparaison','une personnification']]],
 'Moyen Âge':[['Qui récitait les chansons de geste sur les places ?','le jongleur',['le chevalier','le moine']],['Que cherchent les chevaliers de la Table ronde ?','le Graal',['la Toison d’or','l’Atlantide']],
   ['Qui est le roi de la Table ronde ?','Arthur',['Charlemagne','Louis XIV']],['Lancelot, Perceval et Gauvain sont…','des chevaliers',['des troubadours','des rois de France']],
   ['Le Roman de Renart met en scène…','des animaux',['des dieux grecs','des pirates']],['Un fabliau est…','un récit court et comique',['un long poème épique','une pièce de théâtre']]],
 'Molière':[['Molière a surtout écrit…','des comédies',['des romans','des chansons de geste']],['Dans quelle pièce Harpagon cache-t-il sa cassette ?','L’Avare',['Le Malade imaginaire','Les Fourberies de Scapin']],
   ['Scapin est…','un valet rusé',['un roi','un chevalier']],['Une didascalie, c’est…','une indication de mise en scène',['une réplique','un monologue']],
   ['Un personnage seul en scène qui parle fait…','un monologue',['un dialogue','une didascalie']],['Molière a vécu au…','XVIIe siècle',['XIIe siècle','XXe siècle']]],
 'Ulysse':[['Qui a écrit l’Odyssée ?','Homère',['Virgile','Molière']],['Ulysse est le roi de…','Ithaque',['Troie','Athènes']],['Comment s’appelle la femme d’Ulysse ?','Pénélope',['Hélène','Circé']],
   ['Quel monstre n’a qu’un seul œil ?','le Cyclope',['la Sirène','le Minotaure']],['Les Sirènes attirent les marins par…','leur chant',['leur or','leur danse']],['Quelle magicienne change les compagnons en porcs ?','Circé',['Calypso','Athéna']]],
 'Vocabulaire':[['Que veut dire « intrépide » ?','qui n’a peur de rien',['qui parle beaucoup','qui est très lent']],['Le préfixe « in- » dans « invisible » exprime…','le contraire',['la répétition','l’avant']],
   ['Le suffixe « -ette » dans « maisonnette » indique…','la petitesse',['le métier','l’action']],['Un synonyme de « effrayé » :','apeuré',['joyeux','épuisé']],['« Chevalerie » est de la famille de…','cheval',['chef','chevet']]],
 'Accords':[['Les filles sont ___ en voyage.','parties',['parti','partis']],['Une robe et un manteau ___.','noirs',['noires','noir']],['Les pommes qu’il a ___ étaient mûres.','mangées',['mangé','mangés']],
   ['Quelles belles ___ !','fleurs',['fleur','fleures']],['Ils se sont ___ la main.','serré',['serrés','serrées']],['Ces histoires sont ___.','amusantes',['amusants','amusante']]]};
const WSEG=[['Figures de style',1,'#e2384a'],['Moyen Âge',2,'#3a8ae0'],['Molière',1,'#ffb02e'],['Ulysse',2,'#2fbf8a'],['Vocabulaire',1,'#9a5cff'],['Accords',2,'#ff7ab0'],['Jackpot',3,'#ffd23a'],['Ulysse',1,'#ff8a3a']];
{const g=fstall(13.6,5.6,-PI*.62,{w:4,d:2.5,c1:'#ffb02e',c2:'#fff6ea',title:'ROUE DE LA FORTUNE',wall:'#3a2a6a'});const WH={g,ang:0,vel:0,state:'ready'};
 const wt=fTex('wheel',768,768,(x,w,h)=>{const n=WSEG.length,s=TAU/n,c=w/2;for(let i=0;i<n;i++){x.fillStyle=WSEG[i][2];x.beginPath();x.moveTo(c,c);x.arc(c,c,c-8,i*s,(i+1)*s);x.closePath();x.fill();x.strokeStyle='#fff6ea';x.lineWidth=6;x.stroke();
   x.save();x.translate(c,c);x.rotate((i+.5)*s);x.textAlign='right';x.textBaseline='middle';x.fillStyle=WSEG[i][2]==='#ffd23a'?'#3a2a6a':'#fff';const lab=WSEG[i][0];fitFont(x,lab,c*.58,44,22);x.fillText(lab,c-40,-12);x.font=`800 40px ${FFONT}`;x.fillText('×'+WSEG[i][1],c-40,30);x.restore()}
   x.strokeStyle='#ffd23a';x.lineWidth=16;x.beginPath();x.arc(c,c,c-8,0,TAU);x.stroke()},{wrap:false,redraw:true});
 const wg=G(g,[0,1.95,-1.0]);FM(CYL(1.22,1.22,.12,48),SHINY(0x3a2a6a),wg,[0,0,-.06],[PI/2,0,0],.006);const wd=G(wg,[0,0,.02]);WH.wd=wd;FDYN.add(wd);
 const face_=new THREE.Mesh(new THREE.CircleGeometry(1.15,64),new THREE.MeshBasicMaterial({map:wt}));wd.add(face_);
 for(let i=0;i<WSEG.length;i++){const a=i/WSEG.length*TAU;FM(CYL(.025,.025,.1,8),SHINY(0xffc83a),wd,[Math.cos(a)*1.1,-Math.sin(a)*1.1,.05],[PI/2,0,0],0)}
 FM(CYL(.16,.16,.12,20),SHINY(0xffc83a),wd,[0,0,.06],[PI/2,0,0],.004);FM(SPH(.08,12,10),SHINY(0xe2384a),wd,[0,0,.12],null,.003);
 const ptr=G(wg,[0,1.28,.12]);FDYN.add(ptr);FM(new THREE.ConeGeometry(.12,.3,3),SHINY(0xe2384a),ptr,[0,-.05,0],[0,0,PI],.004);WH.ptr=ptr;
 const ib=[];for(let i=0;i<24;i++){const a=i/24*TAU;ib.push([Math.cos(a)*1.32,Math.sin(a)*1.32,0])}ibulbs(wg,ib);
 const st={name:'Roue de la fortune',g,spot:[.75,0,2.05],yaw:faceYaw(g),joy:false,main:'Lancer',unit:'Tour',bank:WSEG.map((s,i)=>i),n:6,win:'La chance sourit aux savants !',
   cam:[[.2,2.2,4.6],[0,1.6,-.6]],camP:[[.2,2.4,5.6],[0,1.55,-.6]],fovL:46,fovP:62,hint:'Lance la roue, puis réponds à la question du thème obtenu.',
   start(){standPose('fspin');FGM.pull=0;WH.state='ready'},stop(){WH.state='ready';FGM.pull=0},
   ask(){WH.state='ready';fairQ('Lance la roue !','Roue de la fortune','Le thème et le multiplicateur dépendent de la case.');$('fOpts').innerHTML='';$('fMain').textContent='Lancer'},
   mainFn(){if(FGM.phase!=='play'||WH.state!=='ready')return;WH.state='spin';WH.vel=rnd(7,11.5);FGM.pull=1},
   pick(i){if(WH.state!=='ask'||FGM.phase!=='play')return;const ok=WH.opts[i]===WH.q[1];[...$('fOpts').children].forEach((b,k)=>b.classList.add(WH.opts[k]===WH.q[1]?'ok':'no'));
     WH.state='done';fairAnswer(ok,g.localToWorld(new V3(0,2.2,-.8)),WH.q[1])},
   tick(dt,t){if(WH.state==='spin'){WH.ang+=WH.vel*dt;WH.vel=Math.max(0,WH.vel-2.4*dt);wd.rotation.z=WH.ang;const s=TAU/WSEG.length;ptr.rotation.z=Math.sin(((WH.ang%s)/s)*PI)*.35*Math.min(1,WH.vel/3);
       if(WH.vel<=0){const i=Math.floor((((-(PI/2-WH.ang))%TAU+TAU)%TAU)/s)%WSEG.length;const seg=WSEG[i];let theme=seg[0];if(theme==='Jackpot'){const ks=Object.keys(QWHEEL);theme=ks[Math.floor(Math.random()*ks.length)]}
         FGM.mult=seg[1];const pool=QWHEEL[theme];WH.used=WH.used||{};let q;for(let k=0;k<10;k++){q=pool[Math.floor(Math.random()*pool.length)];if(!WH.used[q[0]])break}WH.used[q[0]]=1;WH.q=q;WH.opts=fshuffle([q[1],...q[2]]);WH.state='ask';
         fairQ(q[0].replace('___','……'),`${seg[0]==='Jackpot'?'Jackpot · ':''}${theme} · points ×${seg[1]}`);fairOpts(WH.opts,true);const v=g.localToWorld(new V3(0,3.2,-.8));PA.burst(v.x,v.y,v.z,30,2,{c:()=>hueC(Math.random()),s:.08,life:.9,h:1})}}
     FGM.pull=lerp(FGM.pull||0,WH.state==='spin'&&WH.vel>6?1:0,dt*3)}};
 STANDS.push(st);FAIR.wheelG=WH}
/* redraw canvas signs once the rounded font is ready */
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>FAIR.signs.forEach(f=>f()));
/* ======== 5. CHAMBOULE-TOUT (familles de mots, champs lexicaux, intrus) ======== */
const QCHAMB=[
 ['Champ lexical de la mer : fais tomber l’intrus','montagne',['vague','écume','marin']],
 ['Champ lexical du château fort : l’intrus ?','ordinateur',['donjon','pont-levis','créneau']],
 ['Famille de « terre » : l’intrus ?','terrible',['terrain','enterrer','terrestre']],
 ['Famille de « fleur » : l’intrus ?','flamme',['fleuriste','fleurir','fleuri']],
 ['Famille de « long » : l’intrus ?','louer',['longueur','allonger','longtemps']],
 ['Famille de « jour » : l’intrus ?','jouet',['journée','journal','toujours']],
 ['Synonymes de « peur » : l’intrus ?','courage',['frayeur','crainte','effroi']],
 ['Verbes du 1er groupe : l’intrus ?','finir',['chanter','danser','marcher']],
 ['Verbes du 2e groupe : l’intrus ?','courir',['finir','grandir','rougir']],
 ['Adjectifs : l’intrus ?','rapidement',['rapide','joli','courageux']],
 ['Noms féminins : l’intrus ?','squelette',['victoire','plage','épée']],
 ['Noms masculins : l’intrus ?','énigme',['silence','musée','lycée']],
 ['Personnages de l’Odyssée : l’intrus ?','Lancelot',['Ulysse','Pénélope','Télémaque']],
 ['Personnages de Molière : l’intrus ?','Perceval',['Harpagon','Scapin','Argan']],
 ['Mots du Moyen Âge : l’intrus ?','fusée',['troubadour','seigneur','donjon']],
 ['Verbes au passé simple : l’intrus ?','chantait',['chanta','prirent','vint']],
 ['Pronoms personnels : l’intrus ?','leurs',['nous','elle','vous']],
 ['Mots invariables : l’intrus ?','grande',['toujours','très','avec']],
 ['Antonymes de « triste » : l’intrus ?','malheureux',['joyeux','gai','content']],
 ['Champ lexical de la peur : l’intrus ?','rire',['trembler','frisson','angoisse']],
];
{const g=fstall(-11.2,8.6,PI*.7,{w:4.2,d:2.6,c1:'#2fbf8a',c2:'#fff6ea',title:'CHAMBOULE-TOUT',wall:'#1f3a5a'});const CH={g,piles:[],ball:null,thr:null};
 W(3.9,.12,.7,WOOD(0x8a5a3a),g,0,.98,-.75,0,true);[-1.7,1.7].forEach(x=>FM(rbox(.12,.95,.6,.03,1),WOOD(0x6b4a34),g,[x,.5,-.75],null,.004));
 W(3.9,.08,.3,WOOD(0x8a5a3a),g,0,.2,-.2,0,true);
 const ballG=SPH(.09,14,10);const PX=[-1.35,-.45,.45,1.35],CC=[0xe2384a,0x3a8ae0,0xffb02e,0x9a5cff],canG=CYL(.075,.075,.19,16),rimG=CYL(.077,.077,.02,16);
 const canMat=CC.map(c=>T(c,{spec:.7})),rim=SHINY(0xd8dde6);
 function buildPile(i,word){const P_={i,word,cans:[],g:G(g,[PX[i],1.04,-.75])};const pos=[[-.16,0],[0,0],[.16,0],[-.08,1],[.08,1],[0,2]];
   pos.forEach(([x,r])=>{const c=G(P_.g,[x,.095+r*.19,0]);FM(canG,canMat[i],c,null,null,.003);FM(rimG,rim,c,[0,.095,0],null,0);FM(rimG,rim,c,[0,-.095,0],null,0);c.userData={home:c.position.clone(),vel:new V3(),spin:new V3()};P_.cans.push(c)});
   const tg=new THREE.Mesh(new THREE.PlaneGeometry(.78,.32),new THREE.MeshBasicMaterial({map:tagTex(word),transparent:true}));tg.position.set(0,.85,0);P_.g.add(tg);P_.tag=tg;
   const n=new THREE.Mesh(new THREE.CircleGeometry(.12,20),new THREE.MeshBasicMaterial({map:discTex(String(i+1),OPTC[i]),transparent:true}));n.position.set(-.42,.95,.01);P_.g.add(n);return P_}
 const ball=FM(ballG,T(0xfff6ea,{spec:.5}),g,[0,0,0],null,.003);ball.visible=false;FDYN.add(ball);CH.ball=ball;
 const st={name:'Chamboule-tout',g,spot:[.2,0,2.05],yaw:faceYaw(g),joy:false,main:null,unit:'Lancer',bank:QCHAMB,n:7,win:'Quel lancer !',
   cam:[[.25,2.35,4.7],[0,1.35,-.75]],camP:[[.2,2.55,5.6],[0,1.3,-.75]],fovL:44,fovP:60,hint:'Touche la pile de l’intrus (ou son bouton) : Nova lance la balle !',
   start(){standPose('fhold');CH.thr=null},stop(){CH.piles.forEach(p=>g.remove(p.g));CH.piles=[];ball.visible=false;CH.thr=null},
   ask(q){CH.piles.forEach(p=>g.remove(p.g));CH.piles=[];const opts=fshuffle([q[1],...q[2]]);CH.opts=opts;opts.forEach((w,i)=>CH.piles.push(buildPile(i,w)));fairQ(q[0],'Chamboule-tout');fairOpts(opts,true);CH.thr=null;ball.visible=false},
   pick(i){if(FGM.phase!=='play'||CH.thr)return;CH.thr={i,t:0};act={id:'fthrow',t:0,dur:.75,lock:true}},
   tap(e){if(FGM.phase!=='play'||CH.thr)return;const r=screenRay(e);const ms=[];CH.piles.forEach(p=>p.g.traverse(o=>{if(o.isMesh){o.userData.pile=p;ms.push(o)}}));const h=r.intersectObjects(ms,false)[0];if(h)st.pick(h.object.userData.pile.i)},
   tick(dt,t){const T_=CH.thr;if(T_){T_.t+=dt;const P_=CH.piles[T_.i];
       if(T_.t>.38&&!T_.fly){T_.fly=0;const a=new V3();AN.handR.getWorldPosition(a);T_.from=g.worldToLocal(a);T_.to=P_.g.position.clone().add(new V3(0,.28,0));ball.visible=true}
       if(T_.fly!=null&&!T_.hit){T_.fly+=dt/.42;const u=Math.min(1,T_.fly);ball.position.lerpVectors(T_.from,T_.to,u);ball.position.y+=Math.sin(PI*u)*.35;ball.rotation.x+=dt*14;
         if(u>=1){T_.hit=true;const ok=P_.word===FGM.q[1];P_.cans.forEach(c=>{c.userData.vel.set(rnd(-1.2,1.2),rnd(1.2,2.6),rnd(-2.6,-.6));c.userData.spin.set(rnd(-9,9),rnd(-3,3),rnd(-9,9));c.userData.fall=1});
           const w=g.localToWorld(T_.to.clone());PA.burst(w.x,w.y,w.z,18,1.6,{c:0xffffff,s:.07,life:.5,h:1});fairAnswer(ok,w.clone().add(new V3(0,.6,0)),FGM.q[1]);
           [...$('fOpts').children].forEach((b,k)=>b.classList.add(CH.opts[k]===FGM.q[1]?'ok':'no'));if(!ok){const gd=CH.piles.find(p=>p.word===FGM.q[1]);if(gd)gd.tag.scale.setScalar(1.25)}}}
       if(T_.hit){ball.position.y=Math.max(.25,ball.position.y-dt*2);ball.position.z=Math.max(-1.1,ball.position.z-dt)}}
     CH.piles.forEach(p=>p.cans.forEach(c=>{const u=c.userData;if(!u.fall)return;u.vel.y-=9*dt;c.position.addScaledVector(u.vel,dt);c.rotation.x+=u.spin.x*dt;c.rotation.z+=u.spin.z*dt;
       const wp_=p.g.position.y+c.position.y;if(wp_<.3){c.position.y=.3-p.g.position.y;u.vel.multiplyScalar(.35);u.vel.y=Math.abs(u.vel.y)*.25;u.spin.multiplyScalar(.6)}if(p.g.position.z+c.position.z<-1.15){c.position.z=-1.15-p.g.position.z;u.vel.z=Math.abs(u.vel.z)*.3}}));
     if(!(act&&act.id==='fthrow'))standPose('fhold')}};
 STANDS.push(st);FAIR.chamb=CH}
FARMPOSE.fthrow=(p,t)=>{const a=sm(p/.45),b=sm((p-.45)/.2);ARM_R.sh.rotation.set(lerp(lerp(-.3,-2.7,a),-1.2,b),0,-.2);ARM_R.e.rotation.x=lerp(-.4,-1.4*a,1-b)-.2;ARM_L.sh.rotation.set(-.9*a,0,.3);sp.rotation.y=lerp(.35*a,-.25,b);sp.rotation.x=.12*b;legs[1].h.rotation.x=-.3*a;return 'focus'};
/* ---- balançoires (école, cabane perchée) : s'asseoir et se balancer ---- */
FARMPOSE.fswing=(p,t)=>{body.position.y=.01;const k=FRIDE.sw?FRIDE.sw.ang:0;legs.forEach((l,i)=>{l.h.rotation.set(-1.45-k*.6,0,(i?1:-1)*.1);l.k.rotation.x=.5+k*.9});ARM_R.sh.rotation.set(-2.75,0,.12);ARM_L.sh.rotation.set(-2.75,0,-.12);arms.forEach(a=>a.e.rotation.x=-.25);sp.rotation.x=-k*.3;return Math.abs(k)>.5?'happy':'normal'};
function swingBegin(rec){if(FGM.st||FRIDE.on)return;closeSheet();if(aiming)setAim(false);if(carried)throwProp(new V3(0,0,0),.1);FRIDE.on='balancoire';FRIDE.sw=rec;FRIDE.t0=performance.now()/1000;rec.on=true;rec.ang=0;FAIRLOCK=true;ctxKey='';uiKey='';useHold=null;act={id:'fswing',t:0,dur:1e9,lock:true};
  $('acts').hidden=true;$('fairActs').hidden=false;$('fMain').hidden=true;$('fAlt').hidden=true;$('fQuit').textContent='Descendre';$('joy').hidden=true;cd=4.2;cp=.25;toast('Wiii ! Nova se balance.')}
const _rideEnd=rideEnd;rideEnd=function(){if(FRIDE.on==='balancoire'){const rec=FRIDE.sw;rec.on=false;FRIDE.on=null;FRIDE.sw=null;FAIRLOCK=false;act=null;$('acts').hidden=false;$('fairActs').hidden=true;$('fMain').hidden=false;$('fQuit').textContent='Quitter';$('joy').hidden=false;cd=3.3;
  const v=new V3();rec.sw.localToWorld(v.set(0,0,.9));pl.position.set(v.x,0,v.z);rec.sw.localToWorld(v.set(0,rec.seat,.9));pl.position.set(v.x,0,v.z);vy=0;ctxKey='';uiKey='';return}_rideEnd()};
FAIR.anim.push((dt,t)=>{if(FRIDE.on!=='balancoire')return;const rec=FRIDE.sw,e=t-FRIDE.t0;rec.ang=Math.sin(e*2.3)*Math.min(rec.amp||.85,.12+e*.12);rec.sw.updateWorldMatrix(true,false);const v=new V3();rec.sw.localToWorld(v.set(0,rec.seat+.05,0));pl.position.copy(v);
  const d=new V3();rec.sw.getWorldDirection(d);yaw=Math.atan2(d.x,d.z);vy=0;if(!act||act.id!=='fswing')act={id:'fswing',t:0,dur:1e9,lock:true}});
CTXP.push(()=>{if(AREA!=='out'||aiming||RIDE.on||FGM.st||FRIDE.on||!VILLAGE.swings)return [];const v=new V3();for(const rec of VILLAGE.swings){rec.sw.localToWorld(v.set(0,rec.seat,0));if(Math.hypot(pl.position.x-v.x,pl.position.z-v.z)<1.3&&Math.abs(pl.position.y-(v.y-.5))<2.4)return [{label:'Se balancer',fn:()=>swingBegin(rec),prio:5}]}return []});
/* ---- draw-call diet: bake static meshes of a subtree into one mesh per material ---- */
const _imgId=new WeakMap();let _imgN=0;const imgId=im=>{if(!im)return 0;if(!_imgId.has(im))_imgId.set(im,++_imgN);return _imgId.get(im)};
function matKey(o){const m=o.material;if(!m||Array.isArray(m)||m.visible===false)return null;
  if(o.isLineSegments)return 'L'+m.uuid;
  if(m.isShaderMaterial){if(m.uniforms&&m.uniforms.uW)return 'O'+m.uuid;if(!m.uniforms||!m.uniforms.uCol||Object.keys(m.defines||{}).length||m.uniforms.uFace&&m.uniforms.uFace.value)return null;
    const u=m.uniforms;return 'T'+[u.uCol.value.getHex(),u.uCol2.value.getHex(),u.uTint.value.getHex(),u.uSpec.value,u.uBias.value,m.side].join('|')}
  if(m.isMeshToonMaterial||m.isMeshBasicMaterial){const mp=m.map;return (m.isMeshToonMaterial?'M':'B')+[m.color.getHex(),mp?imgId(mp.image)+':'+mp.repeat.x+':'+mp.repeat.y+':'+mp.offset.x+':'+mp.offset.y+':'+mp.wrapS:0,m.side,m.transparent,m.opacity,m.depthWrite,m.vertexColors].join('|')}
  return null}
function mergeStatic(root,skip){root.updateMatrixWorld(true);const inv=root.matrixWorld.clone().invert(),groups=new Map(),mm=new THREE.Matrix4();
  root.traverse(o=>{if(o===root||!(o.isMesh||o.isLineSegments)||o.isInstancedMesh||o.isSprite||o.isPoints||o.layers.mask!==1)return;let p=o;while(p&&p!==root){if(skip.has(p)||!p.visible)return;p=p.parent}
    const k=matKey(o);if(!k)return;if(!o.isLineSegments&&!o.geometry.attributes.normal)return;let gr=groups.get(k);if(!gr)groups.set(k,gr={mat:o.material,line:!!o.isLineSegments,items:[],cast:false});gr.items.push({o,m:mm.clone().multiplyMatrices(inv,o.matrixWorld)});if(o.castShadow)gr.cast=true});
  let made=0,removed=0;
  /* recopie directe dans des tableaux réservés d'avance (bien plus rapide au démarrage que clone + push) ; même résultat qu'avant */
  const nm=new THREE.Matrix3();
  groups.forEach(gr=>{if(gr.items.length<2)return;let tot=0;gr.items.forEach(({o})=>{const g=o.geometry;tot+=g.index?g.index.count:g.attributes.position.count});
    const P_=new Float32Array(tot*3),N_=gr.line?null:new Float32Array(tot*3),UV=gr.line?null:new Float32Array(tot*2);let w=0;
    gr.items.forEach(({o,m})=>{const g=o.geometry,pa=g.attributes.position,na=g.attributes.normal,ua=g.attributes.uv,ix=g.index,cnt=ix?ix.count:pa.count,e=m.elements;nm.getNormalMatrix(m);const q=nm.elements;
      for(let j=0;j<cnt;j++,w++){const i=ix?ix.getX(j):j,x=pa.getX(i),y=pa.getY(i),z=pa.getZ(i),iw=1/(e[3]*x+e[7]*y+e[11]*z+e[15]);
        P_[w*3]=(e[0]*x+e[4]*y+e[8]*z+e[12])*iw;P_[w*3+1]=(e[1]*x+e[5]*y+e[9]*z+e[13])*iw;P_[w*3+2]=(e[2]*x+e[6]*y+e[10]*z+e[14])*iw;
        if(N_){const a=na.getX(i),b=na.getY(i),c=na.getZ(i);let nx=q[0]*a+q[3]*b+q[6]*c,ny=q[1]*a+q[4]*b+q[7]*c,nz=q[2]*a+q[5]*b+q[8]*c;const l=Math.hypot(nx,ny,nz)||1;N_[w*3]=nx/l;N_[w*3+1]=ny/l;N_[w*3+2]=nz/l;
          UV[w*2]=ua?ua.getX(i):0;UV[w*2+1]=ua?ua.getY(i):0}}
      o.layers.set(31);removed++});
    const G2=new THREE.BufferGeometry();G2.setAttribute('position',new THREE.BufferAttribute(P_,3));if(!gr.line){G2.setAttribute('normal',new THREE.BufferAttribute(N_,3));G2.setAttribute('uv',new THREE.BufferAttribute(UV,2))}
    const M_=gr.line?new THREE.LineSegments(G2,gr.mat):new THREE.Mesh(G2,gr.mat);if(!gr.line){M_.castShadow=gr.cast;M_.receiveShadow=true}root.add(M_);made++});
  return [made,removed]}
FAIR.merge=mergeStatic(FG,FDYN);
mergeStatic(FAIR.wheel,new Set(FAIR.gond));FAIR.gond.forEach(h=>mergeStatic(h,new Set()));mergeStatic(FAIR.carousel,new Set(FAIR.horses));FAIR.horses.forEach(h=>mergeStatic(h,new Set()));
/* ---- rides: carrousel & grande roue (sit, enjoy the view, get down) ---- */
FARMPOSE.fsit=(p,t)=>{body.position.y=.01;legs.forEach((l,i)=>{l.h.rotation.set(-1.45,0,(i?1:-1)*.12);l.k.rotation.x=.35+.06*Math.sin(t+i)});ARM_R.sh.rotation.set(-.3,0,-.35);ARM_L.sh.rotation.set(-.3,0,.35);arms.forEach(a=>a.e.rotation.x=-.5);return Math.sin(t*.7)>.6?'happy':'normal'};
FARMPOSE.fhorse=(p,t)=>{legs.forEach((l,i)=>{l.h.rotation.set(-1.2,0,(i?1:-1)*.42);l.k.rotation.x=1.25});ARM_R.sh.rotation.set(-1.1,0,.25);ARM_R.e.rotation.x=-.9;ARM_L.sh.rotation.set(-.4+Math.sin(t*2)*.2,0,.9);ARM_L.e.rotation.x=-.2;sp.rotation.x=.05;return 'happy'};
const FRIDE={on:null};
function rideBegin(kind){if(FGM.st||FRIDE.on)return;closeSheet();if(typeof closeSheet2==='function')closeSheet2();if(aiming)setAim(false);if(carried)throwProp(new V3(0,0,0),.1);
  FRIDE.on=kind;FRIDE.k=kind==='carrousel'?Math.floor(Math.random()*FAIR.horses.length):Math.floor(Math.random()*FAIR.gond.length);FAIRLOCK=true;ctxKey='';uiKey='';useHold=null;act={id:kind==='carrousel'?'fhorse':'fseat',t:0,dur:1e9,lock:true};FAIR.wpause=false;
  $('acts').hidden=true;$('fairActs').hidden=false;$('fMain').hidden=true;$('fAlt').hidden=kind!=='roue';$('fAlt').textContent='Pause';$('fQuit').textContent='Descendre';$('joy').hidden=true;if(pet)pet.root.visible=false;cd=kind==='roue'?6.5:4.2;cp=kind==='roue'?.35:.3;
  toast(kind==='carrousel'?'En avant la musique ! Glisse pour tourner la caméra.':'Profite de la vue sur le village !')}
function rideEnd(){if(!FRIDE.on)return;const kind=FRIDE.on;FRIDE.on=null;FAIRLOCK=false;act=null;FAIR.wpause=false;$('fAlt').hidden=true;$('acts').hidden=false;$('fairActs').hidden=true;$('fMain').hidden=false;$('fQuit').textContent='Quitter';$('joy').hidden=false;cd=3.3;
  const p=kind==='carrousel'?fairW(0,5.9):fairW(0,-11.4);pl.position.set(p.x,0,p.z);vy=0;yaw=kind==='carrousel'?FAIRRY:FAIRRY;cy=yaw+PI;if(pet){pet.root.visible=true;pet.root.position.set(p.x+.6,0,p.z+.6)}ctxKey='';uiKey=''}
$('fQuit').addEventListener('click',()=>{if(FRIDE.on)rideEnd()});
addEventListener('keydown',e=>{if(FRIDE.on&&(e.code==='Escape'||e.code==='Space'))rideEnd()});
FAIR.anim.push((dt,t)=>{if(FRIDE.on!=='carrousel'&&FRIDE.on!=='roue')return;const v=new V3();
  if(FRIDE.on==='carrousel'){const h=FAIR.horses[FRIDE.k];h.updateWorldMatrix(true,false);h.localToWorld(v.set(0,.25,-.04));pl.position.set(v.x,v.y-.95,v.z);const d=new V3();h.getWorldDirection(d);yaw=Math.atan2(d.x,d.z)}
  else{const g=FAIR.gond[FRIDE.k];g.updateWorldMatrix(true,false);g.localToWorld(v.set(0,-.63,-.3));pl.position.copy(v);yaw=FAIRRY}
  vy=0;if(!act||!act.lock)act={id:FRIDE.on==='carrousel'?'fhorse':'fseat',t:0,dur:1e9,lock:true}});
$('fAlt').addEventListener('click',()=>{if(FRIDE.on!=='roue')return;FAIR.wpause=!FAIR.wpause;$('fAlt').textContent=FAIR.wpause?'Repartir':'Pause';toast(FAIR.wpause?'La grande roue s’arrête : admire la vue !':'C’est reparti !')});
CTXP.push(()=>{if(AREA!=='out'||aiming||RIDE.on||FGM.st||FRIDE.on)return [];const c=fairW(0,-1),dc=Math.hypot(pl.position.x-c.x,pl.position.z-c.z);if(dc<6.3&&dc>4.3)return [{label:'Monter sur le carrousel',fn:()=>rideBegin('carrousel'),prio:5}];
  const w=fairW(0,-11.6);if(Math.hypot(pl.position.x-w.x,pl.position.z-w.z)<2.6)return [{label:'Monter dans la grande roue',fn:()=>rideBegin('roue'),prio:5}];return []});
