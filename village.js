'use strict';
/* ===== village v3: streets from the plaza, textured buildings, shops, garden, collisions ===== */
const COL=[];let COLHOP=null;/* P3 : COLHOP(o,p) → true = on passe par-dessus cet obstacle (effets.js) */
function colBox(x,z,hx,hz,ry=0,area='out',lv){COL.push({t:'b',x,z,hx,hz,c:Math.cos(ry),s:Math.sin(ry),area,lv})}
function colCirc(x,z,r,area='out',lv){COL.push({t:'c',x,z,r,area,lv})}
function collide(p,r,area){const _H=(typeof inRoom!=='undefined'&&inRoom&&inRoom.room.area===area)?inRoom.room.H:3.2,lv=Math.max(0,Math.floor(p.y/_H+.5));for(let k=0;k<2;k++)for(const o of COL){if(o.area!==area||(o.lv!=null&&o.lv!==lv))continue;
  if(o.t==='c'){const dx=p.x-o.x,dz=p.z-o.z,d=Math.hypot(dx,dz),m=o.r+r;if(d<m&&d>1e-6&&!(COLHOP&&COLHOP(o,p))){p.x=o.x+dx/d*m;p.z=o.z+dz/d*m}}
  else{const dx=p.x-o.x,dz=p.z-o.z;if(Math.abs(dx)>o.hx+o.hz+r+1&&Math.abs(dz)>o.hx+o.hz+r+1)continue;
    const lx=dx*o.c-dz*o.s,lz=dx*o.s+dz*o.c;const cx=clamp(lx,-o.hx,o.hx),cz=clamp(lz,-o.hz,o.hz);let ex=lx-cx,ez=lz-cz,d=Math.hypot(ex,ez);
    if(d<r&&!(COLHOP&&COLHOP(o,p))){let nx,nz;if(d>1e-6){nx=ex/d;nz=ez/d}else{const px=o.hx-Math.abs(lx),pz=o.hz-Math.abs(lz);if(px<pz){nx=Math.sign(lx)||1;nz=0}else{nx=0;nz=Math.sign(lz)||1}d=-(px<pz?px:pz)}
      const push=r-d,wx=nx*o.c+nz*o.s,wz=-nx*o.s+nz*o.c;p.x+=wx*push;p.z+=wz*push}}}
  if(area==='out'){for(const f of VILLAGE.block)f(p,r);PROPS.forEach(q=>{if(q.held)return;const dx=p.x-q.g.position.x,dz=p.z-q.g.position.z,d=Math.hypot(dx,dz),m=q.r+r;if(d<m&&d>1e-6){p.x=q.g.position.x+dx/d*m;p.z=q.g.position.z+dz/d*m;q.vel.x-=dx/d*.6;q.vel.z-=dz/d*.6}})}}
const VMC={};const vm=c=>VMC[c]||(VMC[c]=tE(c));
/* instancing (falls back to plain meshes once the village is built, e.g. for thumbnails) */
const INS={};let INS_DONE=false;const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(),_s=new V3(),_p=new V3();
function inst(key,geo,mat,par,pos,rot,scl,cast=true){if(INS_DONE){const m=new THREE.Mesh(geo,mat);m.position.set(...pos);if(rot)m.rotation.set(...rot);if(scl)m.scale.set(...scl);m.castShadow=cast;par.add(m);return}
  const I=INS[key]||(INS[key]={geo,mat,m:[],cast});par.updateWorldMatrix(true,false);_m.compose(_p.set(...pos),_q.setFromEuler(_e.set(...(rot||[0,0,0]))),_s.set(...(scl||[1,1,1])));I.m.push(par.matrixWorld.clone().multiply(_m))}
function buildInst(){Object.values(INS).forEach(I=>{const im=new THREE.InstancedMesh(I.geo,I.mat,I.m.length);I.m.forEach((m,i)=>im.setMatrixAt(i,m));im.castShadow=I.cast;im.receiveShadow=true;S.add(im)});INS_DONE=true}
/* textured box with outline edges */
function W(w,h,d,mat,par,x,y,z,ry=0,edge=true,sc=1){const g=tbox(w,h,d,sc);const m=new THREE.Mesh(g,mat);m.position.set(x,y,z);m.rotation.y=ry;m.castShadow=m.receiveShadow=true;par.add(m);if(edge)m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g,30),edgeM));return m}
const BX=(w,h,d,c,par,x,y,z,ry,edge=true)=>W(w,h,d,vm(c),par,x,y,z,ry||0,edge);
function signTex(txt,bg,fg,w=512,h=160){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,w,h);x.strokeStyle=fg;x.lineWidth=10;x.strokeRect(8,8,w-16,h-16);
  let fs=72;x.font=`800 ${fs}px "M PLUS Rounded 1c", system-ui, sans-serif`;while(x.measureText(txt).width>w-50&&fs>24){fs-=4;x.font=`800 ${fs}px "M PLUS Rounded 1c", system-ui, sans-serif`}
  x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,w/2,h/2+4);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
const glassM=new THREE.MeshBasicMaterial({map:TEX.glass});
const VILLAGE={hills:[],houses:[],shops:[],anim:[],occ:[],beds:[],block:[],ground:[]};
/* lake of the park (SE): star-shaped around (x,z), radius factor f(θ) */
const LAKE={x:74,z:-74,rx:29,rz:22,/* lac agrandi (≈ 2 fois plus grand) */f:a=>1+.13*Math.sin(2*a+.7)+.08*Math.sin(3*a+2.1)+.05*Math.sin(5*a+.4)};
LAKE.pt=(a,k)=>{const r=LAKE.f(a)*k;return [LAKE.x+Math.cos(a)*LAKE.rx*r,LAKE.z+Math.sin(a)*LAKE.rz*r]};
LAKE.k=(x,z)=>{const u=(x-LAKE.x)/LAKE.rx,v=(z-LAKE.z)/LAKE.rz;return Math.hypot(u,v)/LAKE.f(Math.atan2(v,u))};
/* ---------- small parts ---------- */
const G_frame=rbox(.96,1.22,.12,.03,2),G_glass=new THREE.PlaneGeometry(.8,1.04),G_mv=new THREE.BoxGeometry(.05,1.04,.05),G_mh=new THREE.BoxGeometry(.8,.05,.05),G_sill=rbox(1.12,.09,.24,.02,2),G_shut=new THREE.BoxGeometry(.42,1.14,.05),
  G_box=rbox(1,.22,.24,.03,2),G_fl=new THREE.IcosahedronGeometry(.075,0),G_leaf=new THREE.SphereGeometry(.09,6,4);
const FLC=[0xff6a9a,0xffd84a,0xffffff,0xb98aff,0xff8a3a,0xe2384a];
function win(par,x,y,z,ry,o={}){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;par.add(g);const tr=o.trim??0xffffff;
  inst('wf'+tr,G_frame,PLAIN(tr),g,[0,0,0]);inst('wg',G_glass,glassM,g,[0,0,.065],null,null,false);inst('wmv'+tr,G_mv,PLAIN(tr),g,[0,0,.07]);inst('wmh'+tr,G_mh,PLAIN(tr),g,[0,.1,.07]);inst('ws'+tr,G_sill,PLAIN(tr),g,[0,-.64,.1]);
  if(o.shut!=null){[-1,1].forEach(s=>inst('wsh'+o.shut,G_shut,tm(o.shut,'slat'),g,[s*.72,0,.04],[0,s*.12,0]))}
  if(o.box){inst('wb',G_box,WOOD(0x8a5a3a),g,[0,-.76,.2]);for(let i=0;i<5;i++){inst('fl'+FLC[(i+o.box)%6],G_fl,PLAIN(FLC[(i+o.box)%6]),g,[-.36+i*.18,-.58,.22+(i%2)*.04]);inst('lf',G_leaf,PLAIN(0x5aa45a),g,[-.36+i*.18+.08,-.63,.2],null,[1,.6,1])}}}
const DOORSTEPS=[],STEPB=[];addEventListener("load",()=>{DOORSTEPS.forEach(D=>D.m=null);STEPB.forEach(D=>D.m=null)});
function door(par,x,z,o={}){const g=G(par,[x,0,z]);DOORSTEPS.push({g,w:o.w||1.05,m:null});const c=o.c??0x6b4a34,tr=o.trim??0xffffff,w=o.w||1.05,h=o.h||2.15;
  FM(rbox(w+.28,h+.16,.18,.04,2),PLAIN(tr),g,[0,.45+h/2,0],null,0);FM(rbox(w,h,.1,.03,2),WOOD(c),g,[0,.45+h/2,.06],null,0);
  [.3,.72].forEach(f=>FM(rbox(w*.66,h*.3,.04,.02,2),WOOD(new THREE.Color(c).multiplyScalar(.82).getHex()),g,[0,.45+h*f,.12],null,0));
  FM(SPH(.045,10,8),SHINY(0xd9a441),g,[w*.34,.45+h*.48,.14],null,0);W(w+.7,.16,.7,tm(0xd8d0c4,'stone'),g,0,.08+.37,.45,0,true,.8);W(w+.9,.42,.9,tm(0xd8d0c4,'stone'),g,0,.21,.5,0,true,.8);
  if(o.awn!==false){const ar=G(g,[0,.45+h+.34,.2]);[-1,1].forEach(s=>{const m=W(w/2+.45,.08,.95,tm(o.rc??0x9a4e4e,'shingle'),ar,s*(w/4+.2),.12,.1,0,true,2.5);m.rotation.z=-s*.42});
    [-1,1].forEach(s=>BX(.08,.5,.08,tr,g,s*(w/2+.3),.45+h+.05,.55,0,false))}
  if(o.lamp!==false){const L=G(g,[w/2+.42,.45+h*.72,.16]);BX(.06,.06,.24,0x2a2733,L,0,0,-.08,0,false);FM(rbox(.16,.24,.16,.03,2),PLAIN(0x2a2733),L,[0,-.05,.06],null,0);const gl=new THREE.Mesh(new THREE.BoxGeometry(.11,.16,.11),LIT(0xffe6a0));gl.position.set(0,-.05,.06);L.add(gl)}
  return g}
/* ---------- generic house ---------- */
function house(g,o){const w=o.w,d=o.d,fl=o.fl||1,fh=o.fh||2.8,H=fl*fh,top=.45+H,tr=o.trim??0xffffff;
  W(w+.36,.45,d+.36,tm(0xd2cabe,'stone'),g,0,.225,0,0,true,.7);
  const wsc=o.wt==='brick'?.75:o.wt==='siding'?.9:o.wt==='stone'?.6:.45;W(w,H,d,tm(o.wc,o.wt||'plaster'),g,0,.45+H/2,0,0,true,wsc);
  for(let f=1;f<fl;f++)BX(w+.16,.16,d+.16,tr,g,0,.45+f*fh,0,0,false);BX(w+.2,.14,d+.2,tr,g,0,top-.07,0,0,false);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>BX(.2,H,.2,tr,g,a*w/2,.45+H/2,b*d/2,0,false));
  const rh=o.rh||Math.min(d*.42,2.6),ov=.4,hd=d/2+ov,L_=Math.hypot(hd,rh),ang=Math.atan2(rh,hd);
  if(o.roof==='hip'){const cg=new THREE.ConeGeometry(1,1,4,1);cg.rotateY(PI/4);cg.scale((w+.8)/Math.SQRT2,rh,(d+.8)/Math.SQRT2);wuv(cg,1.2);const rm=new THREE.Mesh(cg,tm(o.rc,'shingle'));rm.position.y=top+rh/2;rm.castShadow=true;g.add(rm);rm.add(new THREE.LineSegments(new THREE.EdgesGeometry(cg),edgeM))}
  else if(o.roof==='flat'){W(w+.4,.25,d+.4,vm(o.rc),g,0,top+.12,0);W(w+.4,.4,.15,vm(tr),g,0,top+.3,d/2+.13,0,false)}
  else{[-1,1].forEach(s=>{const m=W(w+.7,.14,L_,tm(o.rc,'shingle'),g,0,top+rh/2,s*hd/2,0,true,1.3);m.rotation.x=s*ang});
    const sh=new THREE.Shape(),ey=rh*ov/hd;sh.moveTo(-d/2,0);sh.lineTo(d/2,0);sh.lineTo(d/2,ey);sh.lineTo(0,rh-.06);sh.lineTo(-d/2,ey);sh.closePath();const tg=wuv(new THREE.ShapeGeometry(sh),wsc);
    [-1,1].forEach(s=>{const m=new THREE.Mesh(tg,tm(o.gc??o.wc,o.gt||o.wt||'plaster'));m.position.set(s*w/2,top,0);m.rotation.y=s*PI/2;g.add(m)});
    BX(w+.8,.16,.24,new THREE.Color(o.rc).multiplyScalar(.7).getHex(),g,0,top+rh+.02,0,0,false);
  }
  if(o.chim){W(.62,1.9,.62,tm(0xc8644a,'brick'),g,w*.28,top+rh*.55,-d*.18,0,true,.9);BX(.78,.14,.78,0x5a5a6a,g,w*.28,top+rh*.55+.98,-d*.18,0,false)}
  const n=Math.max(1,Math.floor((w-.6)/1.65)),dx=o.doorX??0;
  for(let f=0;f<fl;f++){const y=.45+f*fh+fh*.55;for(let i=0;i<n;i++){const x=(i-(n-1)/2)*(w-.6)/n;if(f===0&&((Math.abs(x-dx)<1.1&&o.door!==false)||o.gfWin===false))continue;win(g,x,y,d/2+.06,0,{shut:o.shut,trim:tr,box:f===0&&o.box?i+1:0})}
    if(d>=4){[-1,1].forEach(s=>win(g,s*(w/2+.06),y,0,s*PI/2,{shut:o.shut,trim:tr}))}}
  if(o.door!==false){door(g,dx,d/2,{c:o.dc,trim:tr,rc:o.rc});houseNum(g,dx+.95,1.95,d/2+.04)}
  /* nuit 5 : gouttières, œil-de-bœuf sur les pignons, fumée de cheminée */
  if(o.roof!=='flat'&&o.roof!=='hip'){[-1,1].forEach(s=>{const gu=new THREE.Mesh(CYL(.06,.06,w+.7,8),tm(0x8a8f9a,null));gu.rotation.z=PI/2;gu.position.set(0,top-.02,s*(hd-.06));g.add(gu)});
    if(fl>=2&&rh>1.3)[-1,1].forEach(s=>{const ow=G(g,[s*(w/2+.03),top+rh*.38,0],[0,s*PI/2,0]);const ring=new THREE.Mesh(new THREE.TorusGeometry(.26,.06,6,16),tm(tr,null));ow.add(ring);const gl=new THREE.Mesh(new THREE.CircleGeometry(.24,16),glassM);gl.position.z=-.01;ow.add(gl)})}
  if(o.chim){(VILLAGE.chims||(VILLAGE.chims=[])).push({g,p:new V3(w*.28,top+rh*.55+1.1,-d*.18)})}
  return {top,rh}}
/* enamel house-number plaques: one shared texture (numbers 1-64), each plaque picks its cell through its UVs */
const HNUMT=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');for(let i=0;i<64;i++){const cx=(i%8)*64,cy=Math.floor(i/8)*64;x.fillStyle='#1f4fa8';x.fillRect(cx+2,cy+8,60,48);x.strokeStyle='#fff';x.lineWidth=3;x.strokeRect(cx+6,cy+12,52,40);
  x.fillStyle='#fff';x.font='800 30px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(String(i+1),cx+32,cy+33)}const t=new THREE.CanvasTexture(c);return t})();
const HNUMM=new THREE.MeshBasicMaterial({map:HNUMT});let HNUMI=0;
function houseNum(g,x,y,z){const i=(HNUMI++)%64,u0=(i%8)/8,v1=1-Math.floor(i/8)/8,v0=v1-1/8;const geo=new THREE.PlaneGeometry(.34,.26);const uv=geo.attributes.uv;
  uv.setXY(0,u0+.004,v1-.016);uv.setXY(1,u0+1/8-.004,v1-.016);uv.setXY(2,u0+.004,v0+.016);uv.setXY(3,u0+1/8-.004,v0+.016);const m=new THREE.Mesh(geo,HNUMM);m.position.set(x,y,z);g.add(m)}
/* ---------- building catalogue: front faces +z ---------- */
const BLD={
 cabane:{lw:11,ld:11,bd:4,b(g){house(g,{w:4.6,d:4,wc:0xc8935a,wt:'siding',rc:0x7a3a2a,shut:0x4a7a5a,box:1,rh:1.7,chim:1,dc:0x3a5a7a});BX(1.6,.8,.5,0x8a5a3a,g,-1.6,.4,2.5,0);for(let i=0;i<5;i++)W(.36,.2,.5,WOOD(0x9a6a3a),g,-1.6,.88+(i%2)*.02,2.5+(i-2)*.001,i*.3,false);
   return {col:[[0,0,2.5,2.2]],door:2}}},
 maison:{lw:12,ld:13,bd:5,b(g,c){house(g,{w:6.2,d:5,fl:2,wc:c||0xf2d7b6,rc:0x9a4e4e,shut:0x3a6a9a,box:2,chim:1});return {col:[[0,0,3.3,2.7]],door:2.5}}},
 chalet:{lw:14,ld:13,bd:5.5,b(g){house(g,{w:7,d:5.5,fl:2,wc:0xb8824a,wt:'siding',rc:0x5a3a2a,rh:3,shut:0xd23b4b,box:3,trim:0xf4efe6,dc:0x7a2a2a});
   const bal=G(g,[0,3.25,3.2]);BX(5,.14,1,0x8a5a3a,bal,0,0,0,0);for(let i=0;i<14;i++)BX(.07,.8,.07,0xf4efe6,bal,-2.4+i*.37,.45,.46,0,false);BX(5,.09,.09,0xf4efe6,bal,0,.86,.46,0,false);[-1,1].forEach(s=>BX(.16,3.2,.16,0x8a5a3a,g,s*2.3,1.6,3.6,0));
   return {col:[[0,0,3.7,2.95],[0,3.6,2.5,.2]],door:2.75}}},
 grande:{lw:16,ld:14,bd:6,b(g,c){house(g,{w:8.6,d:6,fl:2,wc:c||0xc8644a,wt:'brick',rc:0x3e4a6a,roof:'hip',rh:2.4,shut:0xffffff,box:4,chim:1,trim:0xf4efe6,dc:0x2a3a5a});
   const gr=G(g,[6.1,0,.3]);house(gr,{w:3.4,d:5.4,wc:c||0xc8644a,wt:'brick',rc:0x3e4a6a,door:false,rh:1.2,trim:0xf4efe6});BX(2.7,2.3,.08,0xe8e4dc,gr,0,1.6,2.74,0);for(let i=0;i<6;i++)BX(2.7,.03,.1,0xbab4aa,gr,0,.55+i*.4,2.78,0,false);
   return {col:[[0,0,4.5,3.2],[6.1,.3,1.9,2.9]],door:3}}},
 moulin:{lw:13,ld:13,bd:4.6,b(g){const hb=G(g,[1.2,0,0]);house(hb,{w:4.4,d:4.2,wc:0xf5e6c8,rc:0x8a5a3a,shut:0x6a8a3a,box:5,rh:1.6});
   const t=new THREE.Mesh(wuv(new THREE.CylinderGeometry(1.5,1.9,7,20),.6),tm(0xe8dcc8,'stone'));t.position.set(-2.4,3.5,-.2);t.castShadow=true;g.add(t);
   const cg=wuv(new THREE.ConeGeometry(2.05,2.5,20),1.3);const cm=new THREE.Mesh(cg,tm(0x9a4e4e,'shingle'));cm.position.set(-2.4,8.25,-.2);g.add(cm);
   for(let k=0;k<3;k++)win(g,-2.4+Math.sin(.3)*1.62,2.6+k*1.9,-.2+Math.cos(.3)*1.62,.3,{trim:0xffffff});
   const hub=G(g,[-2.4,6.1,1.75]);FM(CYL(.28,.28,.5,12),WOOD(0x5a3a2a),hub,null,[PI/2,0,0],.006);
   for(let i=0;i<4;i++){const a=G(hub,null,[0,0,i*PI/2]);W(.14,3.4,.08,WOOD(0x6b4a34),a,0,1.8,.1,0,false);for(let k=0;k<5;k++)W(.95,.04,.04,WOOD(0x6b4a34),a,.5,.9+k*.58,.14,0,false);W(.95,2.8,.02,FAB(0xfff6ea),a,.52,2.05,.16,0,false)}
   VILLAGE.anim.push(t=>{hub.rotation.z=t*.7});return {col:[[1.2,0,2.3,2.2],[-2.4,-.2,1.9,1.9]],door:2.1}}},
 tour:{lw:12,ld:12,bd:4.6,b(g){const t=new THREE.Mesh(wuv(new THREE.CylinderGeometry(2,2.35,9.5,24),.55),tm(0x9a96b6,'stone'));t.position.y=4.75;t.castShadow=true;g.add(t);
   const cm=new THREE.Mesh(wuv(new THREE.ConeGeometry(2.8,5,24),1.2),tm(0x5a2a8a,'shingle'));cm.position.y=12;g.add(cm);FM(SPH(.32,14,10),LIT(0xffe27a),g,[0,14.7,0],null,0);
   BX(5.2,.25,5.2,0x6a6a8a,g,0,9.5,0,PI/4,false);for(let r=0;r<3;r++)for(let k=0;k<4;k++){const a=k/4*TAU+r*.6+.4;const wv=new THREE.Mesh(new THREE.PlaneGeometry(.55,.85),LIT(r%2?0xc8a8ff:0xffe08a));wv.position.set(Math.sin(a)*2.17,2.6+r*2.5,Math.cos(a)*2.17);wv.rotation.y=a;g.add(wv)}
   door(g,0,2.32,{c:0x3a2a5a,w:1,h:2,awn:false});const cr=[];for(let i=0;i<5;i++){const c=new THREE.Mesh(new THREE.OctahedronGeometry(.3),T(0xb98aff,{defs:['CRYSTAL'],spec:1}));g.add(c);cr.push(c)}
   [-1,1].forEach(s=>{const b=new THREE.Mesh(new THREE.PlaneGeometry(.7,1.8),new THREE.MeshToonMaterial({color:0x7a3ab8,side:THREE.DoubleSide,gradientMap:grad}));b.position.set(s*1.2,7.5,Math.sqrt(4.2-1.44)+.05);b.rotation.y=s*.5;g.add(b)});
   VILLAGE.anim.push(t=>cr.forEach((c,i)=>{const a=t*.6+i*TAU/5;c.position.set(Math.cos(a)*3.3,6+Math.sin(t*1.3+i)*.6,Math.sin(a)*3.3);c.rotation.y=t*2}));return {col:[[0,0,2.3,2.3]],door:2.4}}},
 arbre:{lw:12,ld:12,bd:3,b(g){const tk=new THREE.Mesh(wuv(new THREE.CylinderGeometry(.8,1.25,6.2,14),.8),tm(0x8a6a4a,'bark'));tk.position.y=3.1;tk.castShadow=true;g.add(tk);
   for(let i=0;i<6;i++){const a=i/6*TAU;const r=new THREE.Mesh(new THREE.ConeGeometry(.35,1.6,6),tm(0x7a5a3a,'bark'));r.position.set(Math.cos(a)*1.15,.45,Math.sin(a)*1.15);r.rotation.set(Math.sin(a)*.7,0,-Math.cos(a)*.7);g.add(r)}
   W(5.4,.22,5.4,tm(0x9a6a3a,'planks'),g,0,4.7,0,0,true,.8);for(let i=0;i<20;i++){const a=i/20*TAU;BX(.07,.75,.07,0x6b4a34,g,Math.cos(a)*2.55,5.15,Math.sin(a)*2.55,0,false)}
   const cb=G(g,[0,4.81,-.2]);house(cb,{w:3.2,d:2.8,wc:0xc8935a,wt:'siding',rc:0x5a8a3a,rh:1.3,shut:0xd23b4b,box:6});
   for(let k=0;k<4;k++){const f=new THREE.Mesh(new THREE.IcosahedronGeometry(2.4-k*.25,1),vm(k%2?0x6fb36a:0x86c46c));f.position.set(Math.cos(k*1.7)*1.6,9.4+k*.7,Math.sin(k*1.7)*1.6-.4);f.castShadow=true;g.add(f)}
   const lad=G(g,[1.6,0,2.4],[0,-.5,0]);[-.3,.3].forEach(x=>W(.08,4.9,.08,WOOD(0x6b4a34),lad,x,2.45,0,0,false));for(let i=0;i<10;i++)W(.6,.06,.07,WOOD(0x6b4a34),lad,0,.35+i*.46,0,0,false);
   const sw=G(g,[-1.9,4.6,1.6]);[-.3,.3].forEach(x=>W(.03,2.4,.03,PLAIN(0xc8a36a),sw,x,-1.2,0,0,false));W(.8,.08,.3,WOOD(0xd23b4b),sw,0,-2.4,0,0,false);const rec={sw,seat:-2.4,on:false,ang:0};(VILLAGE.swings||(VILLAGE.swings=[])).push(rec);VILLAGE.anim.push(t=>{sw.rotation.x=rec.on?rec.ang:Math.sin(t*1.3)*.25});
   return {col:[[0,0,1.2,1.2]],door:3}}},
 ferme:{lw:17,ld:15,bd:6,b(g){const w=7,d=6,H=4;W(w+.3,.4,d+.3,tm(0xd2cabe,'stone'),g,0,.2,0,0,true,.7);W(w,H,d,tm(0xc8443a,'siding'),g,0,.4+H/2,0,0,true,.9);
   const sh=new THREE.Shape();sh.moveTo(-d/2-.3,0);sh.lineTo(-d/2+.6,1.4);sh.lineTo(0,2.4);sh.lineTo(d/2-.6,1.4);sh.lineTo(d/2+.3,0);sh.closePath();const rg=new THREE.ExtrudeGeometry(sh,{depth:w+.5,bevelEnabled:false});rg.translate(0,0,-(w+.5)/2);rg.rotateY(PI/2);wuv(rg,1.2);
   const rm=new THREE.Mesh(rg,tm(0x5a4a4a,'shingle'));rm.position.y=.4+H;rm.castShadow=true;g.add(rm);rm.add(new THREE.LineSegments(new THREE.EdgesGeometry(rg),edgeM));
   BX(2.6,3,.1,0x8a2a2a,g,0,1.9,d/2+.03);[[1,.8],[-1,.8]].forEach(([s])=>{const x=G(g,[0,1.9,d/2+.09],[0,0,s*.86]);BX(.12,3.9,.06,0xffffff,x,0,0,0,0,false)});BX(2.8,.14,.08,0xffffff,g,0,3.4,d/2+.09,0,false);BX(2.8,.14,.08,0xffffff,g,0,.42,d/2+.09,0,false);
   win(g,0,4.9,d/2+.06,0,{trim:0xffffff});[-1,1].forEach(s=>win(g,s*2.6,2.3,d/2+.06,0,{trim:0xffffff}));
   const si=new THREE.Mesh(wuv(new THREE.CylinderGeometry(1.25,1.25,7,18),.8),tm(0xd8dde6,'siding'));si.position.set(5.3,3.5,-.6);si.castShadow=true;g.add(si);
   const sd=new THREE.Mesh(new THREE.SphereGeometry(1.25,18,8,0,TAU,0,PI/2),vm(0x9a4e4e));sd.position.set(5.3,7,-.6);g.add(sd);
   for(let i=0;i<5;i++){const hb=FM(CYL(.5,.5,.95,14),tm(0xf0d070,'fabric'),g,[-4.6+(i%3)*1.05,.5+(i>2?.95:0),2.2-(i>2?.5:0)],[0,0,PI/2],.006)}
   return {col:[[0,0,3.7,3.2],[5.3,-.6,1.3,1.3],[-3.6,2.1,1.7,.6]],door:3.1}}},
 palace:{lw:34,ld:30,bd:11,b(g){const wc=0xfff3e0,gold=0xffd23a,st=tm(wc,'stone');
   W(14,6,9,st,g,0,3,0,0,true,.45);BX(14.4,.4,9.4,gold,g,0,6.1,0,0,false);W(10,3,6.5,st,g,0,7.8,-.6,0,true,.45);BX(10.3,.3,6.8,gold,g,0,9.4,-.6,0,false);
   FM(new THREE.SphereGeometry(2.8,28,14,0,TAU,0,PI/2),SHINY(gold),g,[0,9.5,-.6],null,.01);FM(new THREE.ConeGeometry(.3,1.5,12),SHINY(gold),g,[0,13,-.6],null,0);
   [-1,1].forEach(s=>{const t=new THREE.Mesh(wuv(new THREE.CylinderGeometry(1.9,2,10,22),.5),st);t.position.set(s*8.2,5,0);t.castShadow=true;g.add(t);
     const c=new THREE.Mesh(wuv(new THREE.ConeGeometry(2.4,4.5,22),1.2),tm(0x4a6ad8,'shingle'));c.position.set(s*8.2,12.25,0);g.add(c);FM(SPH(.35,12,10),SHINY(gold),g,[s*8.2,14.7,0],null,0);
     for(let k=0;k<3;k++)win(g,s*8.2+s*0,2.5+k*2.6,1.99,0,{trim:gold})});
   for(let i=0;i<6;i++)FM(CYL(.32,.38,5,16),PLAIN(0xffffff),g,[-4+i*1.6,2.9,5.1],null,.008);W(10,.7,1.8,st,g,0,5.6,5.1,0,true,.5);BX(10.2,.2,2,gold,g,0,6,5.1,0,false);
   const pd=new THREE.Shape();pd.moveTo(-5,0);pd.lineTo(5,0);pd.lineTo(0,1.6);pd.closePath();const pm=new THREE.Mesh(new THREE.ExtrudeGeometry(pd,{depth:1.8,bevelEnabled:false}),vm(wc));pm.position.set(0,6.1,4.2);g.add(pm);
   for(let i=0;i<5;i++)W(10-i*.5,.22,.7,st,g,0,.11+i*.22,7.6-i*.55,0,true,.5);W(10.6,1.1,1.25,st,g,0,.55,4.95,0,true,.5);
   for(let f=0;f<2;f++)for(let i=0;i<6;i++){const x=-5.6+i*2.24;if(f===0&&Math.abs(x)<2)continue;win(g,x,2+f*2.8,4.56,0,{trim:gold,shut:f?null:0x4a6ad8})}
   door(g,0,4.5,{c:0x8a2a3a,w:1.8,h:3.1,trim:gold,awn:false,lamp:false});
   const fl=G(g,[0,13.9,-.6]);BX(.06,2,.06,0x3a3a4a,fl,0,1,0,0,false);const f=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.75),new THREE.MeshBasicMaterial({color:0xe2384a,side:THREE.DoubleSide}));f.position.set(.65,1.6,0);fl.add(f);VILLAGE.anim.push(t=>{f.rotation.y=Math.sin(t*3)*.3});
   return {col:[[0,0,7.1,4.6],[-8.2,0,2,2],[8.2,0,2,2],...[0,1,2,3,4,5].map(i=>[-4+i*1.6,5.1,.38,.38])],door:6.8}}},
};
const SALE={cabane:400,maison:900,chalet:1600,moulin:1400,arbre:1200,grande:2000,ferme:1800,tour:3000,palace:6000};
const HNAME={cabane:'Cabane',maison:'Maison',chalet:'Chalet',moulin:'Moulin',arbre:'Cabane perchée',grande:'Grande maison',ferme:'Ferme',tour:'Tour du mage',palace:'Palais'};
/* ---------- public buildings & shops ---------- */
const SHOPDEF={graines:{n:'Graines & Potager',c:0x6aa84a,aw:'#5aa04a',wc:0xf4ecd8},mode:{n:'Boutique de mode',c:0xd23b8a,aw:'#e05aa0',wc:0xfbe8f0},deco:{n:'Maison & Déco',c:0x3a6ad8,aw:'#4a8ae0',wc:0xe8eef8},creperie:{n:'Crêperie',c:0xe2384a,aw:'#e2384a',wc:0xfff3e0}};
function awningTex(col){return ctex('aw'+col,128,(x,s)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#fffaf0':col;x.fillRect(i*s/8,0,s/8,s)}})}
function shopB(g,kind){const D=SHOPDEF[kind];house(g,{w:7,d:6,fl:2,wc:D.wc,rc:0x6a4a3a,door:false,gfWin:false,shut:D.c,trim:0xffffff,chim:1});
  BX(7.1,2.6,.12,0xffffff,g,0,1.75,3.04,0,false);[-1,1].forEach(s=>{const gl=new THREE.Mesh(new THREE.PlaneGeometry(2.2,1.7),glassM);gl.position.set(s*2.15,1.85,3.11);g.add(gl);BX(2.4,.12,.3,D.c,g,s*2.15,.95,3.15,0,false)});
  door(g,0,3.05,{c:D.c,awn:false,lamp:false});
  const aw=new THREE.Mesh(new THREE.BoxGeometry(7.4,.06,1.6),new THREE.MeshToonMaterial({map:awningTex(D.aw),gradientMap:grad}));aw.position.set(0,3.25,3.75);aw.rotation.x=.38;aw.castShadow=true;g.add(aw);
  for(let i=0;i<15;i++){const v=new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,.05,10,1,false,0,PI),PLAIN(i%2?0xfffaf0:new THREE.Color(D.aw).getHex()));v.rotation.set(PI/2,0,PI/2);v.position.set(-3.5+i*.5,2.93,4.47);g.add(v)}
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(4.6,.8),new THREE.MeshBasicMaterial({map:signTex(D.n,'#fffaf0','#'+new THREE.Color(D.c).getHexString(),768,134)}));sg.position.set(0,3.95,3.13);g.add(sg);BX(4.8,.95,.08,D.c,g,0,3.95,3.07,0,false);
  const disp=G(g,[0,0,2.7]);
  if(kind==='graines')[-1,1].forEach(s=>{for(let i=0;i<3;i++){W(.55,.35,.45,WOOD(0xa8733a),disp,s*2.15+(i-1)*.62,1.15,0,0,false);for(let k=0;k<4;k++)FM(SPH(.08,8,6),PLAIN([0xe2384a,0xff8a2a,0x7ac25a,0xffd84a][i+(s>0?1:0)]),disp,[s*2.15+(i-1)*.62+(k%2-.5)*.18,1.4,(k>1?.1:-.1)],null,0)}});
  if(kind==='mode')[-1,1].forEach(s=>{const m=G(disp,[s*2.15,1,0]);FM(CYL(.04,.04,.8,8),PLAIN(0x2a2733),m,[0,.4,0],null,0);FM(lathe([[0,0],[.35,.02],[.22,.5],[.16,.8],[.1,.95],[0,1]]),FAB(s>0?0xffb7c9:0x7fb8ff),m,[0,.8,0],null,.006);FM(SPH(.1,10,8),PLAIN(0xf4efe8),m,[0,1.9,0],null,0)});
  if(kind==='deco')[-1,1].forEach(s=>{const m=G(disp,[s*2.15,1,0]);FM(rbox(.9,.35,.5,.08),FAB(s>0?0x3a6ad8:0xffd84a),m,[0,.2,0],null,.006);FM(rbox(.9,.4,.15,.07),FAB(s>0?0x3a6ad8:0xffd84a),m,[0,.5,-.2],null,.006);FM(CYL(.15,.2,.3,12),PLAIN(0xffffff),m,[.55,.9,0],null,0)});
  if(kind==='creperie'){[-1,1].forEach(s=>{const m=G(disp,[s*2.15,1.1,0]);for(let i=0;i<3;i++){FM(CYL(.18,.18,.03,16),PLAIN(0xe8b870),m,[(i-1)*.5,.08,0],null,0);FM(SPH(.06,8,6),PLAIN(0xffb7c9),m,[(i-1)*.5,.14,0],null,0)}});
    [-1,1].forEach(s=>{const tb=G(g,[s*2.4,0,5.4]);FM(CYL(.5,.5,.05,18),PLAIN(0xffffff),tb,[0,.75,0],null,.006);FM(CYL(.05,.05,.75,8),PLAIN(0x2a2733),tb,[0,.37,0],null,0);FM(CYL(.04,.04,2.2,6),PLAIN(0xffffff),tb,[0,1.1,0],null,0);
      FM(new THREE.ConeGeometry(1.1,.55,8,1,true),new THREE.MeshToonMaterial({map:awningTex('#e2384a'),gradientMap:grad,side:THREE.DoubleSide}),tb,[0,2.3,0],null,0);[-1,1].forEach(k=>FM(rbox(.4,.45,.4,.05),WOOD(0xc8935a),tb,[k*.75,.22,0],null,.006))})}
  return {col:[[0,0,3.7,3.2],...(kind==='creperie'?[[-2.4,5.4,.6,.6],[2.4,5.4,.6,.6]]:[])],door:3.05}}
/* cheerful made-up flags (no country flags) */
const FUNFLAGS=[['#ffd84a','#ff6a9a','sun'],['#7fd8ff','#ffffff','cloud'],['#2fbf8a','#fff6ea','leaf'],['#9a5cff','#ffd84a','star'],['#ff8a3a','#fff6ea','heart'],['#ff6a9a','#fff6ea','cat'],['#3a8ae0','#ffd84a','moon'],['#fff6ea','#e2384a','rainbow']];
function funFlag(k){const key='flag'+k;if(TEX[key])return TEX[key];const c=document.createElement('canvas');c.width=228;c.height=150;const x=c.getContext('2d');const [bg,fg,m]=FUNFLAGS[k%FUNFLAGS.length];x.fillStyle=bg;x.fillRect(0,0,228,150);
  x.fillStyle=fg;x.strokeStyle=fg;x.lineWidth=8;x.lineCap='round';const cx=114,cy=75;
  if(m==='sun'){x.beginPath();x.arc(cx,cy,30,0,7);x.fill();for(let i=0;i<10;i++){const a=i/10*6.283;x.beginPath();x.moveTo(cx+Math.cos(a)*40,cy+Math.sin(a)*40);x.lineTo(cx+Math.cos(a)*55,cy+Math.sin(a)*55);x.stroke()}x.fillStyle=bg;x.beginPath();x.arc(cx-10,cy-6,4,0,7);x.arc(cx+10,cy-6,4,0,7);x.fill();x.strokeStyle=bg;x.lineWidth=4;x.beginPath();x.arc(cx,cy+2,13,.3,2.84);x.stroke()}
  else if(m==='cloud'){[[-26,8,22],[0,-6,30],[28,8,22]].forEach(([dx,dy,r])=>{x.beginPath();x.arc(cx+dx,cy+dy,r,0,7);x.fill()});x.fillRect(cx-48,cy+8,96,22)}
  else if(m==='leaf'){x.beginPath();x.ellipse(cx,cy,48,24,-.5,0,7);x.fill();x.strokeStyle=bg;x.lineWidth=4;x.beginPath();x.moveTo(cx-40,cy+22);x.lineTo(cx+38,cy-20);x.stroke()}
  else if(m==='star'||m==='heart'||m==='moon'||m==='cat'||m==='rainbow'){if(m==='star'){x.beginPath();for(let i=0;i<10;i++){const a=-1.571+i*.628,r=i%2?20:46;x.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}x.fill()}
    else if(m==='heart'){x.beginPath();x.moveTo(cx,cy+40);x.bezierCurveTo(cx-70,cy-10,cx-30,cy-55,cx,cy-20);x.bezierCurveTo(cx+30,cy-55,cx+70,cy-10,cx,cy+40);x.fill()}
    else if(m==='moon'){x.beginPath();x.arc(cx,cy,40,0,7);x.fill();x.fillStyle=bg;x.beginPath();x.arc(cx+18,cy-10,36,0,7);x.fill()}
    else if(m==='cat'){x.beginPath();x.arc(cx,cy+8,36,0,7);x.fill();x.beginPath();x.moveTo(cx-34,cy-4);x.lineTo(cx-28,cy-46);x.lineTo(cx-6,cy-24);x.moveTo(cx+34,cy-4);x.lineTo(cx+28,cy-46);x.lineTo(cx+6,cy-24);x.fill();x.fillStyle=bg;x.beginPath();x.arc(cx-13,cy+2,5,0,7);x.arc(cx+13,cy+2,5,0,7);x.fill()}
    else{['#e2384a','#ff8a3a','#ffd84a','#2fbf8a','#3a8ae0','#9a5cff'].forEach((col,i)=>{x.strokeStyle=col;x.lineWidth=9;x.beginPath();x.arc(cx,cy+40,62-i*9,3.3,6.12);x.stroke()})}}
  const t=new THREE.CanvasTexture(c);t.anisotropy=4;return TEX[key]=t}
function mairieB(g){const wc=0xf4f0ea,st=tm(wc,'stone');W(9,5,6,st,g,0,2.5,0,0,true,.5);BX(9.3,.3,6.3,0xd9a441,g,0,5.05,0,0,false);
  const cg=new THREE.ConeGeometry(1,1,4);cg.rotateY(PI/4);cg.scale(6.9,2,4.8);wuv(cg,1.2);const r=new THREE.Mesh(cg,tm(0x3e4a6a,'shingle'));r.position.y=6.2;g.add(r);
  W(2.2,2.2,2.2,st,g,0,6.6,0,0,true,.5);const ck=new THREE.Mesh(new THREE.CircleGeometry(.75,30),LIT(0xfffaf0));ck.position.set(0,6.7,1.12);g.add(ck);FM(TOR(.75,.06,TAU,30),SHINY(0xd9a441),g,[0,6.7,1.13],null,0);
  const h1=new THREE.Mesh(new THREE.BoxGeometry(.06,.55,.02).translate(0,.24,0),LIT(0x1a1424)),h2=new THREE.Mesh(new THREE.BoxGeometry(.06,.4,.02).translate(0,.17,0),LIT(0x1a1424));[h1,h2].forEach(h=>{h.position.set(0,6.7,1.16);g.add(h)});
  VILLAGE.anim.push(t=>{h1.rotation.z=-t*.05;h2.rotation.z=-t*.6});const cg2=new THREE.ConeGeometry(1.7,1.5,4);cg2.rotateY(PI/4);const r2=new THREE.Mesh(cg2,tm(0x3e4a6a,'shingle'));r2.position.y=8.45;g.add(r2);
  for(let i=0;i<4;i++)FM(CYL(.24,.28,4.3,14),PLAIN(0xffffff),g,[-2.4+i*1.6,2.4,3.8],null,.008);W(6.2,.5,1.6,st,g,0,4.65,3.8,0,true,.5);
  for(let i=0;i<4;i++){W(6-i*.4,.18,.5,st,g,0,.09+i*.18,5.1-i*.4,0,true,.5);STEPB.push({g,x:0,z:5.1-i*.4,w:6-i*.4,d:.5,top:.18*(i+1),m:null})};for(let f=0;f<2;f++)for(let i=0;i<5;i++){const x=-3.6+i*1.8;if(f===0&&Math.abs(x)<1)continue;win(g,x,1.6+f*2.3,3.06,0,{trim:0xd9a441,shut:0x3e4a6a})}
  door(g,0,3,{c:0x2a3a6a,w:1.3,h:2.4,awn:false});const fl=G(g,[3.6,5.2,2.3]);BX(.05,3,.05,0x3a3a4a,fl,0,1.5,0,0,false);{const p=new THREE.Mesh(new THREE.PlaneGeometry(1.14,.75),new THREE.MeshBasicMaterial({map:funFlag(0),side:THREE.DoubleSide}));p.position.set(.6,2.6,0);fl.add(p);VILLAGE.anim.push(t=>{p.rotation.y=Math.sin(t*2.2)*.18})}
  return {col:[[0,0,4.6,3.1],...[0,1,2,3].map(i=>[-2.4+i*1.6,3.8,.3,.3])],door:5}}
function ecoleB(g){house(g,{w:10,d:6,fl:2,wc:0xd87a5a,wt:'brick',rc:0x4a4a5a,shut:0x2a8a6a,trim:0xf4efe6,dc:0x2a6a5a,roof:'gable',rh:2});
  const bt=G(g,[0,7.3,0]);W(1.6,1.4,1.6,tm(0xd87a5a,'brick'),bt,0,0,0,0,true,.75);for(let i=0;i<4;i++)BX(.15,1,.15,0xf4efe6,bt,(i%2-.5)*1.3,1.2,((i>>1)-.5)*1.3,0,false);
  const cg=new THREE.ConeGeometry(1.3,1.4,4);cg.rotateY(PI/4);const rc=new THREE.Mesh(cg,vm(0x4a4a5a));rc.position.y=2.4;bt.add(rc);FM(SPH(.28,12,8),SHINY(0xd9a441),bt,[0,1.2,0],null,0);
  const ck=new THREE.Mesh(new THREE.CircleGeometry(.5,24),LIT(0xfffaf0));ck.position.set(0,0,.81);bt.add(ck);const hd=new THREE.Mesh(new THREE.BoxGeometry(.05,.38,.02).translate(0,.16,0),LIT(0x1a1424));hd.position.set(0,0,.83);bt.add(hd);VILLAGE.anim.push(t=>{hd.rotation.z=-t*.3});
  const pg=G(g,[-4.2,0,5.2],[0,PI/2,0]);/* portique tourné : on se balance le long de l'école, pas vers le mur */[-1,1].forEach(s=>W(.12,2.4,.12,PLAIN(0xd23b4b),pg,s*1,1.2,0,s*.0,false));W(2.2,.12,.12,PLAIN(0xd23b4b),pg,0,2.4,0,0,false);[-.4,.4].forEach(x=>{const sw=G(pg,[x,2.35,0]);W(.02,1.8,.02,PLAIN(0x9aa0b0),sw,0,-.9,0,0,false);W(.4,.06,.22,PLAIN(0x3a8ae0),sw,0,-1.8,0,0,false);const rec={sw,seat:-1.8,on:false,ang:0};(VILLAGE.swings||(VILLAGE.swings=[])).push(rec);VILLAGE.anim.push(t=>{sw.rotation.x=rec.on?rec.ang:Math.sin(t*2+x*4)*.4})});
  /* petit toboggan bien reconnaissable : échelle, plateforme avec garde-corps, glissière bleue jusqu'au sol */
  const sl=G(g,[4.2,0,5.4],[0,PI/2,0]);const yel=PLAIN(0xffd84a),blu=PLAIN(0x3a8ae0);[[-.45,-.45],[.45,-.45],[-.45,.45],[.45,.45]].forEach(([a,b])=>W(.1,1.75,.1,yel,sl,a,.875,b-1,0,false));W(1,.1,1,yel,sl,0,1.5,-1,0,true);
  [-.47,.47].forEach(x=>W(.06,.5,1,blu,sl,x,1.8,-1,0,false));W(1,.5,.06,blu,sl,0,1.8,-1.48,0,false);
  for(let i=0;i<4;i++)W(.8,.06,.08,yel,sl,0,.3+i*.37,-1.55,0,false);[-.42,.42].forEach(x=>W(.06,1.6,.06,yel,sl,x,.8,-1.55,0,false));
  const ramp=G(sl,[0,1.5,-.5],[.62,0,0]);W(.7,.05,2.6,blu,ramp,0,0,1.3,0,true);[-.37,.37].forEach(x=>W(.05,.16,2.6,blu,ramp,x,.08,1.3,0,false));W(.7,.05,.5,blu,sl,0,.05,1.95,0,true);
  return {col:[[0,0,5.2,3.2],[-4.2,5.2,.3,1.2],[4.2,5.4,1.2,.6]],door:3}}
function serreB(g){const gm=new THREE.MeshBasicMaterial({color:0xcfeef4,transparent:true,opacity:.3,depthWrite:false});const gl=new THREE.Mesh(new THREE.BoxGeometry(5,2.6,3.4),gm);gl.position.y=1.3;g.add(gl);
  const ln=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(5,2.6,3.4)),new THREE.LineBasicMaterial({color:0xffffff}));ln.position.y=1.3;g.add(ln);
  for(let i=1;i<5;i++)BX(.05,2.6,.05,0xffffff,g,-2.5+i,1.3,1.7,0,false);/* v202 (AV4) : vrai toit de serre à deux pentes (avant : un cylindre à 3 côtés étiré, de travers), cadre blanc et chevrons */{const sh=new THREE.Shape();sh.moveTo(-1.8,0);sh.lineTo(1.8,0);sh.lineTo(0,1.1);sh.lineTo(-1.8,0);
    const rg=new THREE.ExtrudeGeometry(sh,{depth:5.2,bevelEnabled:false});rg.rotateY(PI/2);rg.translate(-2.6,2.6,0);g.add(new THREE.Mesh(rg,gm));
    const pts=[],P=(x,y,z)=>pts.push(new V3(x,y,z));for(let i=0;i<=5;i++){const x=-2.5+i;P(x,2.6,-1.8);P(x,3.7,0);P(x,3.7,0);P(x,2.6,1.8)}P(-2.6,3.7,0);P(2.6,3.7,0);P(-2.6,2.6,-1.8);P(2.6,2.6,-1.8);P(-2.6,2.6,1.8);P(2.6,2.6,1.8);
    g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0xffffff})));BX(5.3,.08,.08,0xffffff,g,0,3.72,0,0,false)}
  for(let r=0;r<2;r++){W(4.4,.4,.8,WOOD(0x8a5a3a),g,0,.2,-.85+r*1.7,0,false);for(let i=0;i<8;i++)FM(SPH(.17,10,8),PLAIN([0x6fb36a,0xff8ac0,0xffd84a,0xe2384a][i%4]),g,[-1.9+i*.55,.55,-.85+r*1.7],null,0)}return {col:[[0,0,2.55,1.75]],door:1.7}}
/* ---------- ground, plaza, streets ---------- */
/* AI1 : le sol est fait d'immenses triangles ; sur téléphone (profondeur moins précise) l'herbe passait par moments devant le sable,
   la place, les terrains posés 1 à 2 cm au-dessus. En mode téléphone (GFX.low) on pousse le sol un tout petit peu en arrière. */
let GROUNDM=null;function groundOfs(){if(!GROUNDM)return;const o=!!GFX.low;if(GROUNDM.polygonOffset!==o){GROUNDM.polygonOffset=o;GROUNDM.polygonOffsetFactor=o?1:0;GROUNDM.polygonOffsetUnits=o?4:0;GROUNDM.needsUpdate=true}}
{const gs=new THREE.Shape();gs.moveTo(-260,-260);gs.lineTo(260,-260);gs.lineTo(260,260);gs.lineTo(-260,260);gs.closePath();const hole=new THREE.Path();hole.moveTo(-103,7);hole.lineTo(-77,7);hole.lineTo(-77,-7);hole.lineTo(-103,-7);hole.closePath();gs.holes.push(hole);{const lh=new THREE.Path();for(let i=0;i<120;i++){const [x,z]=LAKE.pt(i/120*TAU,1.08);i?lh.lineTo(x,-z):lh.moveTo(x,-z)}lh.closePath();gs.holes.push(lh)}
 /* BD17 (v218) : pas d'herbe sous la plage et la mer (le sable de plage.js couvre x 136 → large) : vue d'en haut, l'eau claire laissait voir l'herbe (« mer verte ») */{const sh=new THREE.Path();sh.moveTo(137.5,-197.5);sh.lineTo(259,-197.5);sh.lineTo(259,197.5);sh.lineTo(137.5,197.5);sh.closePath();gs.holes.push(sh)}
 const gg=new THREE.ShapeGeometry(gs);gg.rotateX(-PI/2);wuv(gg,.22);const gm=new THREE.Mesh(gg,tm(0x9fca80,'grass'));gm.receiveShadow=true;S.add(gm);GROUNDM=gm.material;groundOfs();
 const pg=new THREE.CircleGeometry(12.6,64);pg.rotateX(-PI/2);wuv(pg,.45);const pm=new THREE.Mesh(pg,tm(0xfff4e0,'cobble'));pm.position.y=.012;pm.receiveShadow=true;S.add(pm);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(12.6,.14,6,80),tm(0xd8d0c4,'stone'));ring.rotation.x=PI/2;ring.position.y=.03;S.add(ring);
 /* fountain */
 const st=tm(0xe4ddd2,'stone');const f1=new THREE.Mesh(wuv(new THREE.CylinderGeometry(1.5,1.6,.55,40),.8),st);f1.position.y=.27;f1.castShadow=true;S.add(f1);
 const wt=new THREE.Mesh(new THREE.CircleGeometry(1.35,40),new THREE.MeshBasicMaterial({color:0x7fd0f0}));wt.rotation.x=-PI/2;wt.position.y=.5;S.add(wt);
 FM(CYL(.16,.24,1.4,16),st,S,[0,1.1,0],null,.008);FM(CYL(.7,.24,.24,28),st,S,[0,1.8,0],null,.008);const w2=new THREE.Mesh(new THREE.CircleGeometry(.62,28),new THREE.MeshBasicMaterial({color:0x8fd8f4}));w2.rotation.x=-PI/2;w2.position.y=1.93;S.add(w2);
 FM(CYL(.08,.12,.5,12),st,S,[0,2.15,0],null,0);FM(SPH(.18,14,10),SHINY(0xd9a441),S,[0,2.5,0],null,.006);
 VILLAGE.anim.push((t)=>{if(Math.random()<.9){const a=Math.random()*TAU;PN.emit(Math.cos(a)*.1,2.45,Math.sin(a)*.1,Math.cos(a)*.7,1.2,Math.sin(a)*.7,{c:0xbfeaff,s:.06,life:.8,g:5})}if(Math.random()<.6){const a=Math.random()*TAU;PN.emit(Math.cos(a)*.62,1.9,Math.sin(a)*.62,Math.cos(a)*.5,.1,Math.sin(a)*.5,{c:0xbfeaff,s:.05,life:.6,g:6})}});
}
const ST={E:{u:[1,0]},W:{u:[-1,0]},N:{u:[0,1]},S:{u:[0,-1]}},SW_=2.6,STREET_END=64;
/* registres partagés : noms de lieux (camping.js ZONES) et destinations du plan (plan.js DEST) ajoutés par d'autres fichiers */const ZONEX=[],DESTX=[];
const occ=(x0,z0,x1,z1)=>VILLAGE.occ.push([Math.min(x0,x1),Math.min(z0,z1),Math.max(x0,x1),Math.max(z0,z1)]);
Object.keys(ST).forEach(k=>{const [ux,uz]=ST[k].u,L0=12.4,L1=STREET_END,len=L1-L0,cx=ux*(L0+len/2),cz=uz*(L0+len/2),ax=Math.abs(ux)>0;
  const sg=new THREE.PlaneGeometry(ax?len:SW_*2,ax?SW_*2:len);sg.rotateX(-PI/2);sg.translate(cx,0,cz);wuv(sg,.45);const sm=new THREE.Mesh(sg,tm(0xf2e6cc,'cobble'));sm.position.y=.014;sm.receiveShadow=true;S.add(sm);
  [-1,1].forEach(s=>{const wg=new THREE.PlaneGeometry(ax?len:1.1,ax?1.1:len);wg.rotateX(-PI/2);wg.translate(cx+(ax?0:s*(SW_+.55)),0,cz+(ax?s*(SW_+.55):0));wuv(wg,.6);const wm=new THREE.Mesh(wg,tm(0xe8e2d6,'stone'));wm.position.y=.06;wm.receiveShadow=true;S.add(wm);
    const cb=new THREE.Mesh(new THREE.BoxGeometry(ax?len:.14,.14,ax?.14:len),vm(0xd2cabe));cb.position.set(cx+(ax?0:s*SW_),.07,cz+(ax?s*SW_:0));S.add(cb)});
  occ(cx-(ax?len/2:SW_+1.2),cz-(ax?SW_+1.2:len/2),cx+(ax?len/2:SW_+1.2),cz+(ax?SW_+1.2:len/2));
  /* lamps */
  for(let d=16;d<L1;d+=11)[-1,1].forEach(s=>{if(k==='E'&&s===1&&d===27)return;const px=ux*d+(ax?0:s*(SW_+.75)),pz=uz*d+(ax?s*(SW_+.75):0);(VILLAGE.lampQ||(VILLAGE.lampQ=[])).push([px,pz,ux,uz])});/* v196 (AV5) : posés plus bas, une fois les terrains connus */
  /* bunting near the plaza */
  const bp=[ux*15,uz*15];const pts=[];for(let i=0;i<=12;i++){const t=i/12,o=-SW_-.6+t*(2*SW_+1.2);pts.push(new V3(bp[0]+(ax?0:o),4.2-Math.sin(t*PI)*.6,bp[1]+(ax?o:0)))}
  const cv=new THREE.CatmullRomCurve3(pts);S.add(new THREE.Mesh(new THREE.TubeGeometry(cv,24,.012,4),vm(0x3a3046)));
  for(let i=0;i<12;i++){const p=cv.getPointAt((i+.5)/12);const f=new THREE.Mesh(new THREE.ConeGeometry(.16,.34,3),PLAIN(FLC[i%6]));f.position.set(p.x,p.y-.2,p.z);f.rotation.set(PI,ax?PI/2:0,0);S.add(f)}
  [-1,1].forEach(s=>{const px=bp[0]+(ax?0:s*(SW_+.6)),pz=bp[1]+(ax?s*(SW_+.6):0);FM(CYL(.06,.08,4.3,8),PLAIN(0x6b4a34),S,[px,2.15,pz],null,0);colCirc(px,pz,.1)})});
function lampPost(x,z){inst('lpb',CYL(.16,.2,.3,10),PLAIN(0x2a2733),S,[x,.15,z]);inst('lpp',CYL(.05,.07,2.9,8),PLAIN(0x2a2733),S,[x,1.6,z]);inst('lpc',new THREE.ConeGeometry(.24,.22,6),PLAIN(0x2a2733),S,[x,3.42,z]);
  inst('lpg',CYL(.15,.11,.36,6),LIT(0xffe6a0),S,[x,3.13,z],null,null,false);inst('lpr',CYL(.18,.18,.04,6),PLAIN(0x2a2733),S,[x,2.94,z]);colCirc(x,z,.14)}
/* plaza furniture */
{const plA=[22.5,112.5,157.5,292.5,337.5,67.5];plA.forEach(a=>{const r=a*PI/180;lampPost(Math.cos(r)*11.3,Math.sin(r)*11.3)});
 [[1.35,8.4],[2.9,8.4],[5.55,8.4],[.2,8.4]].forEach(([a,r])=>{const g=G(S,[Math.cos(a)*r,0,Math.sin(a)*r],[0,-a-PI/2,0]);bench(g);colBox(g.position.x,g.position.z,.95,.35,g.rotation.y)});
 [[.4,9],[2.75,9],[5.95,8.8]].forEach(([a,r])=>{const x=Math.cos(a)*r,z=Math.sin(a)*r;planter(S,x,z);colCirc(x,z,.6)})}
function bench(g){(VILLAGE.benches||(VILLAGE.benches=[])).push(g);FM(rbox(1.8,.08,.5,.03),WOOD(0xa8733a),g,[0,.45,0],null,.006);FM(rbox(1.8,.42,.06,.02),WOOD(0xa8733a),g,[0,.72,-.24],[-.15,0,0],.006);[-1,1].forEach(s=>{FM(rbox(.08,.45,.5,.02),PLAIN(0x2a2733),g,[s*.78,.22,0],null,.004);FM(rbox(.08,.08,.45,.02),PLAIN(0x2a2733),g,[s*.78,.62,-.05],null,0)})}
function planter(par,x,z){const g=G(par,[x,0,z]);FM(CYL(.55,.45,.5,16),tm(0xd8d0c4,'stone'),g,[0,.25,0],null,.006);FM(CYL(.5,.5,.06,16),PLAIN(0x6a4a34),g,[0,.5,0],null,0);
  for(let i=0;i<9;i++){const a=i*2.4,r=Math.sqrt(i/9)*.38;FM(G_fl,PLAIN(FLC[i%6]),g,[Math.cos(a)*r,.66+(i%3)*.04,Math.sin(a)*r],null,0).scale.setScalar(1.4);FM(G_leaf,PLAIN(0x5aa45a),g,[Math.cos(a+.4)*r,.58,Math.sin(a+.4)*r],null,0)}}
/* ---------- lots ---------- */
const fenceM=PLAIN(0xfff6ea),G_post=rbox(.12,.95,.12,.03,1),G_rail=new THREE.BoxGeometry(1,.07,.05),G_hedge=rbox(1,1,1,.25,2),G_stone=new THREE.CylinderGeometry(.34,.38,.05,8);
function lotFrame(P,lw,ld,o){const lawn=new THREE.Mesh(wuv(new THREE.PlaneGeometry(lw,ld).rotateX(-PI/2),.3),tm(0xb6dc98,'grass'));lawn.position.y=.018;lawn.receiveShadow=true;P.add(lawn);
  const gate=1.3,hedge=o.hedge,W2=(lx,lz)=>P.localToWorld(new V3(lx,0,lz));
  const seg=(x0,z0,x1,z1)=>{const L_=Math.hypot(x1-x0,z1-z0);if(L_<.2)return;const cx=(x0+x1)/2,cz=(z0+z1)/2,ang=Math.atan2(z1-z0,x1-x0);
    if(hedge)inst('hedge',G_hedge,PLAIN(0x4f9a52),P,[cx,.5,cz],[0,-ang,0],[L_,1,.7]);
    else{const n=Math.max(1,Math.round(L_/1.4));for(let i=0;i<=n;i++){const t=i/n;inst('post',G_post,fenceM,P,[lerp(x0,x1,t),.47,lerp(z0,z1,t)])}[.35,.72].forEach(y=>inst('rail',G_rail,fenceM,P,[cx,y,cz],[0,-ang,0],[L_,1,1]))}
    /* AI2 : hauteur connue (haie 1 m, clôture 0,95 m) : en vol ou en sautant haut on passe au-dessus sans la mesurer (la mesure ratait parfois → 11 m) */
    const w=W2(cx,cz),vert=Math.abs(x1-x0)<.01;colBox(w.x,w.z,vert?.1:L_/2,vert?L_/2:.1,P.rotation.y);COL[COL.length-1].ht=hedge?1.02:.97};
  seg(-lw/2,ld/2,-gate,ld/2);seg(gate,ld/2,lw/2,ld/2);seg(-lw/2,-ld/2,lw/2,-ld/2);seg(-lw/2,-ld/2,-lw/2,ld/2);seg(lw/2,-ld/2,lw/2,ld/2);
  if(!hedge)[-1,1].forEach(s=>{inst('gp',rbox(.2,1.2,.2,.04,1),fenceM,P,[s*gate,.6,ld/2]);inst('gpc',SPH(.11,8,6),fenceM,P,[s*gate,1.24,ld/2])})}
function lotDeco(P,lw,ld,o){if(o.veg){const px=-lw/2+2.4,pz=ld/2-2.6;inst('vb',rbox(1,1,1,.06,1),WOOD(0x8a5a3a),P,[px,.12,pz],null,[3.4,.24,2.8]);inst('vs',new THREE.BoxGeometry(1,1,1),PLAIN(0x6a4a30),P,[px,.25,pz],null,[3.1,.04,2.5],false);
    for(let r=0;r<3;r++)for(let i=0;i<5;i++){const x=px-1.2+i*.6,z=pz-.8+r*.8;if(r===0)inst('cab',new THREE.SphereGeometry(.2,10,8),PLAIN(0x7ac25a),P,[x,.38,z],null,[1,.75,1]);
      else if(r===1){inst('ct',new THREE.ConeGeometry(.07,.28,5),PLAIN(0x4a9a3a),P,[x,.42,z]);inst('ctr',new THREE.ConeGeometry(.045,.12,5),PLAIN(0xff8a2a),P,[x,.3,z],[PI,0,0])}
      else{inst('stk',CYL(.015,.015,.9,4),PLAIN(0x8a6a4a),P,[x,.65,z]);inst('tom',SPH(.065,8,6),PLAIN(0xe2384a),P,[x+.05,.62,z]);inst('tom',SPH(.065,8,6),PLAIN(0xe2384a),P,[x-.05,.8,z]);inst('tl',SPH(.1,6,4),PLAIN(0x4a9a3a),P,[x,.9,z],null,[1,.6,1])}}}
  for(let i=0;i<9;i++){const x=lw/2-.9-i*.42;if(x<2)break;inst('fl'+FLC[i%6],G_fl,PLAIN(FLC[i%6]),P,[x,.26,ld/2-.55]);inst('lf',G_leaf,PLAIN(0x5aa45a),P,[x+.1,.16,ld/2-.5],null,[1,.6,1])}
  [[-lw/2+1.1,-ld/2+1.1],[lw/2-1.1,-ld/2+1.1]].forEach(([x,z])=>{inst('bush',new THREE.IcosahedronGeometry(.65,1),PLAIN(0x5aa45a),P,[x,.5,z]);inst('bush2',new THREE.IcosahedronGeometry(.4,1),PLAIN(0x6fb36a),P,[x+.4,.75,z+.2])});
  if(o.mail){inst('mbp',rbox(.1,1,.1,.02,1),WOOD(0x6b4a34),P,[1.9,.5,ld/2+.2]);inst('mb',rbox(.32,.28,.44,.08,2),PLAIN(o.mail),P,[1.9,1.1,ld/2+.2])}}
function placeLot(street,along,side,type,o={}){const [ux,uz]=ST[street].u,vx=-uz,vz=ux;const spec=o.spec||BLD[type];const off=SW_+1.2+spec.ld/2;
  const [ox,oz]=ST[street].o||[0,0];const cx=ox+ux*along+vx*side*off,cz=oz+uz*along+vz*side*off,ry=Math.atan2(-vx*side,-vz*side);return lotAt(cx,cz,ry,type,o)}
function lotAt(cx,cz,ry,type,o={}){const spec=o.spec||BLD[type];const lw=spec.lw,ld=spec.ld;
  const P=G(S,[cx,0,cz],[0,ry,0]);(VILLAGE.lots||(VILLAGE.lots=[])).push(P);P.updateMatrixWorld(true);const bz=-ld/2+spec.bd/2+1.3;const bg=G(P,[0,0,bz]);
  lotFrame(P,lw,ld,o);const info=(o.build||spec.b)(bg,o.c);P.updateMatrixWorld(true);const W2=(lx,lz)=>P.localToWorld(new V3(lx,0,lz));
  /* AI2 bis : hauteur du bâtiment connue d'avance (haut du toit, cheminée, enseigne) : en vol on passe au-dessus du toit sans la mesurer (la mesure ratait parfois → 11 m) */
  let topY;try{topY=new THREE.Box3().setFromObject(bg).max.y}catch(_){}if(!(topY>.3&&topY<40))topY=undefined;
  info.col.forEach(([x,z,hx,hz])=>{const w=W2(x,z+bz);colBox(w.x,w.z,hx,hz,ry);if(topY!==undefined)COL[COL.length-1].ht=topY});
  const dz=bz+info.door;for(let z=ld/2-.4;z>dz+.3;z-=.75)inst('stp',G_stone,tm(0xe0d8cc,'stone'),P,[((z*7)%2)*.06,.04,z],null,null,false);
  lotDeco(P,lw,ld,o);(VILLAGE.lotInfo||(VILLAGE.lotInfo=[])).push({cx,cz,ry,lw,ld,bz,bw:spec.bd});const c=Math.abs(Math.cos(ry)),s=Math.abs(Math.sin(ry)),ex=(lw*c+ld*s)/2,ez=(lw*s+ld*c)/2;occ(cx-ex,cz-ez,cx+ex,cz+ez);
  return {P,ry,door:W2(0,dz+1.1),doorRot:ry,W2,bz,lw,ld}}
function homeLot(street,along,side,type,o={}){return homeReg(placeLot(street,along,side,type,Object.assign({veg:true,mail:[0x3a8ae0,0xd23b4b,0x2fbf8a,0xffd84a][VILLAGE.houses.length%4]},o)),type)}
function homeReg(L_,type){
  const h={type,P:L_.P,ry:L_.ry,door:L_.door,doorRot:L_.doorRot,price:SALE[type],name:HNAME[type],id:VILLAGE.houses.length};
  if(L_.lw){const lx=L_.lw/2-2.6,lz=L_.ld/2-2.8;L_.P.updateMatrixWorld(true);const w=L_.P.localToWorld(new V3(lx,0,lz));VILLAGE.beds.push({x:w.x,z:w.z,ry:L_.ry,P:L_.P,lx,lz,home:type})}
  const sg=G(L_.P,[-2.4,0,L_.ld/2-.6]);BX(.08,1.2,.08,0x6b4a34,sg,0,.6,0,0,false);h.sign=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.42),new THREE.MeshBasicMaterial({map:signTex(`À vendre · ${h.price} pts`,'#fff6ea','#e2384a')}));h.sign.position.set(0,1.35,.05);sg.add(h.sign);
  VILLAGE.houses.push(h);return h}
function shopLot(street,along,side,kind){const spec={lw:12,ld:12,bd:6,b:g=>shopB(g,kind)};const L_=placeLot(street,along,side,null,{spec,hedge:true});VILLAGE.shops.push({kind,name:SHOPDEF[kind].n,door:L_.door,doorRot:L_.doorRot})}
/* East: market street */
shopLot('E',20,1,'graines');shopLot('E',53.5,1,'creperie');shopLot('E',20,-1,'mode');shopLot('E',33,-1,'deco');
placeLot('E',48,-1,null,{spec:{lw:15,ld:13,bd:7.6,b:mairieB},hedge:true});
/* shared garden */
{const L_=placeLot('E',38.5,1,null,{spec:{lw:16,ld:16,bd:3.4,b:g=>{serreB(g);return {col:[[0,0,2.55,1.75]],door:1.7}}}});
  const P=L_.P;for(let i=0;i<20;i++){const x=-6.2+(i%5)*3.1,z=-1.5+Math.floor(i/5)*2.4;const w=P.localToWorld(new V3(x,0,z));VILLAGE.beds.push({x:w.x,z:w.z,ry:L_.ry,P,lx:x,lz:z})}
  const sh=G(P,[6.2,0,-5.6]);BX(2.2,2,1.8,0x8a5a3a,sh,0,1,0);const rr=W(2.6,.1,2.3,tm(0x6a8a3a,'shingle'),sh,0,2.1,0,0,true,1.5);rr.rotation.z=.12;
  const br=G(P,[-6.8,0,-6]);FM(CYL(.45,.4,.9,16),WOOD(0x8a5a3a),br,[0,.45,0],null,.006);FM(CYL(.42,.42,.02,16),LIT(0x7fd0f0),br,[0,.88,0],null,0);
  [[6.2,-5.6,1.1,.9],[-6.8,-6,.45,.45]].forEach(([x,z,hx,hz])=>{const w=P.localToWorld(new V3(x,0,z));colBox(w.x,w.z,hx,hz,L_.ry)})}
/* West */
placeLot('W',22,1,null,{spec:{lw:15,ld:13,bd:6,b:ecoleB},hedge:true});homeLot('W',36.4,1,'maison',{c:0xcfe0c9});homeLot('W',54.2,1,'grande',{c:0xb87a5a});
homeLot('W',20,-1,'cabane');homeLot('W',33,-1,'chalet');homeLot('W',47.5,-1,'moulin');homeLot('W',60,-1,'cabane',{hedge:true});
/* North */
homeLot('N',21,1,'maison',{c:0xefc7d4});homeLot('N',36.5,1,'ferme');homeLot('N',52,1,'arbre',{hedge:true});
homeLot('N',25,-1,'grande',{c:0xd8a070});homeLot('N',40,-1,'maison',{c:0xc9d6ea});homeLot('N',53,-1,'tour',{hedge:true});
/* South */
homeLot('S',22,1,'maison',{c:0xf5e6a8});homeLot('S',36,1,'chalet');homeLot('S',50,1,'cabane');
homeLot('S',23,-1,'cabane',{hedge:true});homeLot('S',35,-1,'maison',{c:0xe9b8a8});homeLot('S',50,-1,'grande',{c:0xc8644a});
/* palace at the end of the south street */
{const P=G(S,[0,0,-84]);P.updateMatrixWorld(true);const info=BLD.palace.b(P);info.col.forEach(([x,z,hx,hz])=>colBox(x,z-84,hx,hz));
  const gp=new THREE.PlaneGeometry(26,18);gp.rotateX(-PI/2);gp.translate(0,0,-70);wuv(gp,.45);const gm=new THREE.Mesh(gp,tm(0xf2e6cc,'cobble'));gm.position.y=.013;S.add(gm);
  for(let i=0;i<6;i++)[-1,1].forEach(s=>{inst('hedge',G_hedge,PLAIN(0x4f9a52),S,[s*(4+i*1.6),.5,-66],null,[1.4,1,.7]);});[-1,1].forEach(s=>{planter(S,s*3,-64);colCirc(s*3,-64,.6);COL[COL.length-1].ht=1.3;inst('topi',SPH(.7,14,10),PLAIN(0x4f9a52),S,[s*12,1.2,-72]);inst('topt',CYL(.12,.15,.8,8),WOOD(0x7a5a44),S,[s*12,.4,-72]);colCirc(s*12,-72,.6);COL[COL.length-1].ht=2.1});
  [-1,1].forEach(s=>{colBox(s*8.5,-66,5.3,.4);COL[COL.length-1].ht=1.2/* v195 (AV11) : hauteur des haies connue : on les survole */});const h={type:'palace',P,ry:0,door:new V3(0,0,-78.2),doorRot:0,price:SALE.palace,name:HNAME.palace,id:VILLAGE.houses.length};
  const sg=G(S,[3,0,-74.5]);BX(.08,1.2,.08,0x6b4a34,sg,0,.6,0,0,false);h.sign=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.42),new THREE.MeshBasicMaterial({map:signTex(`À vendre · ${h.price} pts`,'#fff6ea','#e2384a')}));h.sign.position.set(0,1.35,.05);sg.add(h.sign);VILLAGE.houses.push(h);
  occ(-18,-98,18,-62)}
/* v196 (AV5) : lampadaires des 4 rues posés après les terrains : jamais devant l'entrée d'un terrain (maison, mairie, potager, école…) ; sinon décalés le long du trottoir */
{const gates=(VILLAGE.lotInfo||[]).map(o=>[o.cx+Math.sin(o.ry)*o.ld/2,o.cz+Math.cos(o.ry)*o.ld/2]);const far=(x,z)=>gates.every(([gx,gz])=>Math.hypot(gx-x,gz-z)>=3.2);
  (VILLAGE.lampQ||[]).forEach(([x,z,ux,uz])=>{for(const k of [0,3,-3,4.5,-4.5,6,-6]){const X=x+ux*k,Z=z+uz*k;if(Math.hypot(X,Z)<14||Math.abs(ux?X:Z)>STREET_END)continue;if(far(X,Z)){lampPost(X,Z);return}}});VILLAGE.lampQ=null}
/* walkable palace steps: outdoor ground height (game.js uses it for the player) */
function doorStepH(x,z){let h=0;const v=new V3();for(const D of DOORSTEPS){if(!D.m){D.g.updateMatrixWorld(true);D.p=D.g.getWorldPosition(new V3());D.m=D.g.matrixWorld.clone().invert()}if(Math.abs(D.p.x-x)>2.5||Math.abs(D.p.z-z)>2.5)continue;v.set(x,0,z).applyMatrix4(D.m);
  if(Math.abs(v.x)<(D.w+.9)/2&&v.z>.05&&v.z<.95)h=Math.max(h,.42);if(Math.abs(v.x)<(D.w+.7)/2&&v.z>.1&&v.z<.8)h=Math.max(h,.53)}
  for(const D of STEPB){if(!D.m){D.g.updateMatrixWorld(true);D.p=D.g.localToWorld(new V3(D.x,0,D.z));D.m=D.g.matrixWorld.clone().invert()}if(Math.abs(D.p.x-x)>D.w||Math.abs(D.p.z-z)>D.w)continue;v.set(x,0,z).applyMatrix4(D.m);if(Math.abs(v.x-D.x)<D.w/2&&Math.abs(v.z-D.z)<D.d/2+.2)h=Math.max(h,D.top)}return h}
function outH(x,z){let g=doorStepH(x,z);for(const f of VILLAGE.ground){const h=f(x,z);if(h>g)g=h}return Math.max(g,palH(x,z))}
function palH(x,z){const lz=z+84;if(Math.abs(x)>5.3||lz<4.3||lz>7.96)return 0;let h=0;for(let i=0;i<5;i++){const zc=7.6-i*.55;if(Math.abs(lz-zc)<=.36&&Math.abs(x)<=(10-i*.5)/2)h=Math.max(h,.22*(i+1))}
  if(lz<5.6&&Math.abs(x)<5.3)h=Math.max(h,1.1);if(h>0&&lz>5.5)onStair=1;return h}
/* plaza colliders */
colCirc(0,0,1.65);
TG.forEach(bd=>{const st=bd.parent.parent;colCirc(st.position.x,st.position.z,.22)});
{const c=BG.localToWorld(new V3(0,0,0));colBox(c.x,c.z,2.45,1.55,BG.rotation.y)}
/* world edge: forest ring + hills, trees in free space */
const BOUND=200;/* ville agrandie au-delà des rails */occ(62,-24,124,71);occ(26.2,3,30.6,30);occ(FAIRC.x-21,FAIRC.z-21,FAIRC.x+21,FAIRC.z+21);occ(-118,-24,-64,26);occ(-20,60,20,100);
{const trunkG=new THREE.CylinderGeometry(.16,.26,1.9,8);wuv(trunkG,1);const folG=new THREE.IcosahedronGeometry(1.25,1),pineG=new THREE.ConeGeometry(1.15,2.3,9),blossG=new THREE.IcosahedronGeometry(1.1,1);let seed=11;const rr=()=>(seed=seed*16807%2147483647)/2147483647;
  const free=(x,z,m=1.6)=>{if(Math.hypot(x,z)<15)return false;for(const [a,b,c,d] of VILLAGE.occ)if(x>a-m&&x<c+m&&z>b-m&&z<d+m)return false;return true};
  window.treeAt=(x,z,sc,kind)=>{inst('trunk',trunkG,tm(0x8a6a4a,'bark'),S,[x,.95*sc,z],null,[sc,sc,sc]);
    if(kind===0){for(let k=0;k<3;k++)inst('pine',pineG,PLAIN(k%2?0x3f8a5a:0x4a9a62),S,[x,(2+k*.85)*sc,z],null,[sc*(1-k*.22),sc,sc*(1-k*.22)])}
    else if(kind===1){inst('fol',folG,PLAIN(0x6fb36a),S,[x,2.4*sc,z],null,[sc,sc,sc]);inst('fol2',folG,PLAIN(0x86c46c),S,[x+.6*sc,2.9*sc,z+.3*sc],null,[sc*.7,sc*.7,sc*.7]);inst('fol3',folG,PLAIN(0x5aa45a),S,[x-.5*sc,2.7*sc,z-.4*sc],null,[sc*.65,sc*.65,sc*.65])}
    else{inst('bl',blossG,PLAIN(0xffb7d0),S,[x,2.4*sc,z],null,[sc,sc,sc]);inst('bl2',blossG,PLAIN(0xffd0e0),S,[x+.5*sc,2.9*sc,z],null,[sc*.7,sc*.7,sc*.7])}colCirc(x,z,.3*sc)};
  VILLAGE.free=free;
  window.plantForest=()=>{let n=0;for(let k=0;k<9000&&n<560;k++){const x=(rr()*2-1)*BOUND,z=(rr()*2-1)*BOUND;if(!free(x,z))continue;n++;treeAt(x,z,.8+rr()*.55,rr()<.35?0:rr()<.85?1:2)}
  for(let i=0;i<28;i++){const a=i/28*TAU+rr()*.15,r_=34+rr()*26,d=r_+BOUND+8+rr()*40;/* collines toujours au-delà du circuit du train */const h=new THREE.Mesh(new THREE.SphereGeometry(r_,16,10),tm([0x9cc47e,0x8cbc72,0xa8cf88][i%3],'grass'));h.scale.y=.35+rr()*.2;
    /* AF (AE6) : les collines sont en cercle mais le terrain est carré : dans les coins (bout nord de la plage, arrivée de la course) elles débordaient sur le terrain de jeu.
       On les recule le long du même rayon jusqu'à ce qu'elles soient hors du carré (mêmes tirages rr(), rien d'autre ne change). */
    let d2=d;for(let it=0;it<6;it++){const hx=Math.cos(a)*d2,hz=Math.sin(a)*d2,gap=Math.hypot(Math.max(0,Math.abs(hx)-BOUND-6),Math.max(0,Math.abs(hz)-BOUND-6));if(gap>=r_)break;d2+=r_-gap+1}
    h.position.set(Math.cos(a)*d2,-4,Math.sin(a)*d2);if(h.position.x>175)continue;/* O11 : pas de collines dans la mer (on y navigue) */S.add(h);VILLAGE.hills.push({x:h.position.x,z:h.position.z,r:r_})}}}
/* merge all meshes of a small static group that share one material (used for clouds) */
function mergeStaticLite(g){const byM=new Map();g.children.slice().forEach(m=>{if(!m.isMesh)return;(byM.get(m.material)||byM.set(m.material,[]).get(m.material)).push(m)});
  byM.forEach((ms,mat)=>{if(ms.length<2)return;const P_=[],N_=[];ms.forEach(m=>{m.updateMatrix();const q=(m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone());q.applyMatrix4(m.matrix);const p=q.attributes.position,n=q.attributes.normal;
    for(let i=0;i<p.count;i++){P_.push(p.getX(i),p.getY(i),p.getZ(i));N_.push(n.getX(i),n.getY(i),n.getZ(i))}g.remove(m)});
    const G2=new THREE.BufferGeometry();G2.setAttribute('position',new THREE.Float32BufferAttribute(P_,3));G2.setAttribute('normal',new THREE.Float32BufferAttribute(N_,3));g.add(new THREE.Mesh(G2,mat))})}
/* ---------- sky & wildlife: drifting clouds, bird flocks, butterflies ---------- */
{const cm=T(0xffffff,{tint:0xc4cdf0,bias:.35});const cg=new THREE.IcosahedronGeometry(1,2);let sd=7;const r_=()=>(sd=sd*16807%2147483647)/2147483647;const clouds=[];
 for(let i=0;i<16;i++){const g=G(S);const n=5+Math.floor(r_()*4);for(let k=0;k<n;k++){const m=new THREE.Mesh(cg,cm);const s=4+r_()*5*(1-Math.abs(k-n/2)/n);m.scale.set(s*1.3,s*.8,s);m.position.set((k-n/2)*4.2+r_()*2,r_()*2.5,r_()*4-2);g.add(m)}
   const fm=new THREE.Mesh(cg,cm);fm.scale.set(n*2.6,2.4,6);fm.position.y=-1.2;g.add(fm);g.userData={x0:r_()*440-220,z:r_()*400-200,y:48+r_()*30,v:.6+r_()*1.1};clouds.push(g)}
 clouds.forEach(g=>{g.position.set(g.userData.x0,g.userData.y,g.userData.z);mergeStaticLite(g)});
 VILLAGE.anim.push(t=>clouds.forEach(g=>{const u=g.userData;g.position.x=((u.x0+t*u.v+220)%440+440)%440-220}));
 /* birds */
 const bm=PLAIN(0xfffdf6),wm=new THREE.MeshToonMaterial({color:0xd8dcec,gradientMap:grad,side:THREE.DoubleSide}),tipM=PLAIN(0x3a3046);
 const wingG=shapeGeo([[0,0],[.5,.12],[.9,.05],[.55,-.12],[0,-.15]]);wingG.rotateX(-PI/2);
 const flocks=[];[[30,-40,60,26,.07],[-50,30,45,22,-.09],[10,70,70,30,.05]].forEach(([cx,cz,R0,h,w],f)=>{const birds=[];for(let k=0;k<6;k++){const b=G(S);const bd=new THREE.Mesh(new THREE.CapsuleGeometry(.12,.45,4,8),bm);bd.rotation.x=PI/2;b.add(bd);
     const hd=new THREE.Mesh(SPH(.11,8,6),bm);hd.position.z=.38;b.add(hd);const bk=new THREE.Mesh(new THREE.ConeGeometry(.04,.14,6),PLAIN(0xffb02e));bk.rotation.x=PI/2;bk.position.z=.52;b.add(bk);
     const wings=[-1,1].map(s=>{const p=G(b,[s*.08,.03,0]);const m=new THREE.Mesh(wingG,wm);m.scale.x=s;p.add(m);const tp=new THREE.Mesh(SPH(.05,6,4),tipM);tp.position.set(s*.85,0,.03);tp.scale.set(2,.3,1);p.add(tp);return p});
     b.scale.setScalar(1.6);birds.push({g:b,wings,ox:(k%2?1:-1)*Math.ceil(k/2)*1.8,oz:-Math.ceil(k/2)*1.6,ph:k*.7})}flocks.push({cx,cz,R0,h,w,birds,ph:f*2})});
 VILLAGE.anim.push(t=>flocks.forEach(F=>{const a=t*F.w+F.ph,cx=F.cx+Math.cos(a)*F.R0,cz=F.cz+Math.sin(a)*F.R0,dir=Math.atan2(-Math.sin(a)*Math.sign(F.w),Math.cos(a)*Math.sign(F.w));
   F.birds.forEach(B=>{const ca=Math.cos(dir),sa=Math.sin(dir);B.g.position.set(cx+B.ox*ca+B.oz*sa,F.h+Math.sin(t*.8+B.ph)*.6,cz-B.ox*sa+B.oz*ca);B.g.rotation.y=dir;B.g.rotation.z=-Math.sign(F.w)*.25;
     const fl=Math.sin(t*9+B.ph);B.wings.forEach((w,i)=>w.rotation.z=(i?-1:1)*fl*.55)})}));
 /* butterflies around flowers (plaza, gardens, fair) */
 const BC=[0xff8ac0,0xffd23a,0x7fd8ff,0xb98aff,0xff8a3a,0xffffff];const flies=[];
 [[6,-6],[-7,5],[30,10],[36,14],[44,9],[-24,8],[-20,-10],[12,24],[24,-12],[0,-60],[-6,-66],[6,-66]].forEach(([x,z],i)=>{const g=G(S,[x,1,z]);const c=BC[i%6];const wg=new THREE.CircleGeometry(.12,10);
   const wmat=new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide});const ws=[-1,1].map(s=>{const p=G(g);const m=new THREE.Mesh(wg,wmat);m.position.x=s*.11;m.rotation.x=-PI/2;m.scale.set(1,1.3,1);p.add(m);const m2=new THREE.Mesh(wg,wmat);m2.position.set(s*.09,0,-.12);m2.rotation.x=-PI/2;m2.scale.setScalar(.7);p.add(m2);return p});
   const bd=new THREE.Mesh(new THREE.CapsuleGeometry(.02,.14,3,6),PLAIN(0x3a3046));bd.rotation.x=PI/2;g.add(bd);flies.push({g,ws,x,z,ph:i*1.3})});
 VILLAGE.anim.push(t=>flies.forEach(F=>{const a=t*.5+F.ph;F.g.position.set(F.x+Math.sin(a)*1.6+Math.sin(a*2.3)*.5,1.1+Math.sin(a*1.7)*.45,F.z+Math.cos(a*.8)*1.4);F.g.rotation.y=a*.8+PI/2;const fl=Math.sin(t*16+F.ph)*.9;F.ws.forEach((w,i)=>w.rotation.z=(i?-1:1)*fl)}))}
