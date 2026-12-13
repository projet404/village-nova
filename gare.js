'use strict';
/* ===== Rue des Artisans (ouest du palais), gare et petit train, pré aux animaux, cerfs, nouvelles maisons ===== */
const GR={n0:0,dyn:new Set(),animals:[]};
/* half-timbered texture */
ctex('colomb',256,(x,s)=>{x.fillStyle='#fff';x.fillRect(0,0,s,s);for(let i=0;i<500;i++){const v=230+srnd()*25;x.fillStyle=shade(v);x.fillRect(srnd()*s,srnd()*s,2,2)}
  const b='#6a4632';x.fillStyle=b;const t=18;x.fillRect(0,0,s,t);x.fillRect(0,s/2-t/2,s,t);x.fillRect(0,0,t,s);x.fillRect(s/2-t/2,0,t,s);
  x.lineWidth=t*.9;x.strokeStyle=b;x.beginPath();x.moveTo(t,s/2);x.lineTo(s/2,t);x.moveTo(s/2,s/2);x.lineTo(s-t/2,s);x.moveTo(s/2,s);x.lineTo(s,s/2);x.stroke();
  x.fillStyle='rgba(255,255,255,.18)';x.fillRect(0,2,s,3);x.fillRect(0,s/2-t/2+2,s,3)});
/* ---------- new building types ---------- */
BLD.colombage={lw:12,ld:13,bd:5,b(g,c){const w=6,d=5;W(w+.36,.45,d+.36,tm(0xd2cabe,'stone'),g,0,.225,0,0,true,.7);W(w,2.8,d,tm(c||0xf2e2c4,'plaster'),g,0,.45+1.4,0,0,true,.45);
   W(w+.5,2.6,d+.5,tm(c||0xf2e2c4,'colomb'),g,0,.45+2.8+1.3+.05,0,0,true,.38);BX(w+.6,.18,d+.6,0x6a4632,g,0,.45+2.8,0,0,false);
   for(let i=0;i<5;i++)BX(.16,.16,.5,0x6a4632,g,-w/2+.3+i*(w-.6)/4,.45+2.7,d/2+.2,0,false);
   const top=.45+2.8+2.6+.05,rh=2.6,hd=(d+.5)/2+.45,L_=Math.hypot(hd,rh),ang=Math.atan2(rh,hd);[-1,1].forEach(s=>{const m=W(w+1.1,.14,L_,tm(0x9a4e4e,'shingle'),g,0,top+rh/2,s*hd/2,0,true,1.3);m.rotation.x=s*ang});
   const sh=new THREE.Shape();sh.moveTo(-(d+.5)/2,0);sh.lineTo((d+.5)/2,0);sh.lineTo(0,rh-.05);sh.closePath();const tg=wuv(new THREE.ShapeGeometry(sh),.38);[-1,1].forEach(s=>{const m=new THREE.Mesh(tg,tm(c||0xf2e2c4,'colomb'));m.position.set(s*(w+.5)/2,top,0);m.rotation.y=s*PI/2;g.add(m)});
   BX(w+1.2,.16,.24,0x6a2e2e,g,0,top+rh+.02,0,0,false);W(.62,1.6,.62,tm(0xc8644a,'brick'),g,w*.3,top+rh*.6,-d*.15,0,true,.9);
   [-1.6,1.6].forEach(x=>win(g,x,.45+1.55,d/2+.06,0,{shut:0x2f7a6a,trim:0xffffff,box:3}));[-1.8,0,1.8].forEach(x=>win(g,x,.45+2.8+1.35,(d+.5)/2+.06,0,{trim:0xf4efe6,box:x===0?0:2}));
   [-1,1].forEach(s=>win(g,s*(w/2+.06),.45+1.55,0,s*PI/2,{shut:0x2f7a6a,trim:0xffffff}));
   door(g,0,d/2,{c:0x2f5a4a,rc:0x9a4e4e});return {col:[[0,0,3.3,2.8]],door:2.5}}};
BLD.villa={lw:16,ld:14,bd:7,b(g){const wh=tm(0xfbfaf6,'plaster'),wood=tm(0xb5814f,'siding');W(11.4,.4,7.4,tm(0xd8d0c4,'stone'),g,0,.2,0,0,true,.6);
   W(7,3,7,wh,g,-2,1.9,0,0,true,.45);W(4.4,3,5,wood,g,3.7,1.9,-1,0,true,.9);W(6,2.8,5.6,wh,g,-1,4.8,-.4,0,true,.45);
   W(7.6,.25,7.6,PLAIN(0x4a4a5a),g,-2,3.52,0,0,true);W(5,.25,5.6,PLAIN(0x4a4a5a),g,3.7,3.52,-1,0,true);W(6.6,.25,6.2,PLAIN(0x4a4a5a),g,-1,6.32,-.4,0,true);
   const gl=new THREE.Mesh(new THREE.PlaneGeometry(4.2,2.3),glassM);gl.position.set(-2.6,1.75,3.51);g.add(gl);BX(4.4,.1,.12,0x2a2733,g,-2.6,2.92,3.52,0,false);for(let i=0;i<4;i++)BX(.08,2.4,.1,0x2a2733,g,-4.7+i*1.4,1.75,3.53,0,false);
   const gl2=new THREE.Mesh(new THREE.PlaneGeometry(4.6,1.6),glassM);gl2.position.set(-1,4.8,2.41);g.add(gl2);BX(4.8,.1,.1,0x2a2733,g,-1,5.62,2.42,0,false);
   const gl3=new THREE.Mesh(new THREE.PlaneGeometry(2.8,1.4),glassM);gl3.position.set(3.7,2,1.51);g.add(gl3);
   /* terrace + pergola + small pool */
   W(6,.2,3,tm(0xc8935a,'planks'),g,2.6,.5,3.2,0,true,.8);for(let i=0;i<4;i++)FM(rbox(.12,2.5,.12,.03,1),WOOD(0x8a5a3a),g,[.1+i*1.65,1.75,4.5],null,.004);for(let i=0;i<8;i++)FM(rbox(.08,.12,3,.02,1),WOOD(0x8a5a3a),g,[-.1+i*.75,3,3.2],null,.003);
   FM(rbox(5.2,.1,.12,.02,1),WOOD(0x8a5a3a),g,[2.6,2.95,4.5],null,.003);for(let i=0;i<10;i++)inst('vine',G_leaf,PLAIN(0x5aa45a),g,[.1+i*.55,2.9,4.5+(i%2)*.1],null,[2,1.2,2]);
   const pw=new THREE.Mesh(new THREE.PlaneGeometry(3.6,1.6),new THREE.MeshBasicMaterial({color:0x7fd0f0}));pw.rotation.x=-PI/2;pw.position.set(-3.4,.42,5.2);g.add(pw);W(4,.3,2,PLAIN(0xffffff),g,-3.4,.27,5.2,0,true);
   door(g,1.2,3.5,{c:0x2a2733,awn:false,trim:0xfbfaf6});return {col:[[-.7,0,5.6,3.6],[-3.4,5.2,2,1]],door:3.5}}};
SALE.colombage=1300;SALE.villa=2600;HNAME.colombage='Maison à colombages';HNAME.villa='Villa du lac';
PLANS.colombage={w:9,d:8,fl:2,fc:0x8a5a3a,wc:[0xfff3e0,0xf4e6c8],st:{x:-3.75,zb:3.1,zt:-1.5,w:1.3},parts:[[0,'z',1.4,-4,4,[1.6]],[1,'x',0,-3,4.5,[0]],[1,'z',1.2,-4,0,[-2]]]};
PLANS.villa={w:12,d:10,fl:2,fc:0xd8c8b0,wc:[0xffffff,0xeef4f8],st:{x:-5.3,zb:4,zt:-.7,w:1.3},parts:[[0,'x',-1,-4.6,1.5,[-2.5]],[0,'z',1.5,-5,5,[2.5,-3]],[0,'x',-1,1.5,6,[3.8]],[1,'x',0,-4.6,6,[-2,3]],[1,'z',1.8,-5,0,[-2.5]],[1,'z',1.8,0,5,[2.5]]]};
GR.n0=S.children.length;
/* ---------- rue des Artisans ---------- */
streetX(-13,-66,-62);
SHOPDEF.boulangerie={n:'Boulangerie',c:0xc8843a,aw:'#d8943a',wc:0xfff0d8};SHOPDEF.fleuriste={n:'Fleuriste',c:0x2f9a5a,aw:'#3aaa6a',wc:0xf0f8e8};SHOPDEF.poste={n:'La Poste',c:0x2a5ad8,aw:'#ffd23a',wc:0xfffbe8};
SHOPT.boulangerie='Boulangerie';SHOPT.cafe='Café du Lac';
function artShop(kind,deco){return {lw:12,ld:12,bd:6,b:g=>{const r=shopB(g,kind);const disp=G(g,[0,0,2.7]);deco(g,disp);return r}}}
const boulDeco=(g,disp)=>{[-1,1].forEach(s=>{const m=G(disp,[s*2.15,1.05,0]);FM(rbox(1.6,.1,.5,.03,1),WOOD(0x8a5a3a),m,[0,0,0],null,.003);
  for(let i=0;i<5;i++){const b=FM(new THREE.CapsuleGeometry(.05,.5,3,8),PLAIN(0xd8a050),m,[-.6+i*.3,.12,(i%2)*.1-.05],[0,0,PI/2+.15*(i%2-.5)],.002)}
  for(let i=0;i<3;i++){const c=FM(SPH(.09,10,8),PLAIN(0xe0a858),m,[-.4+i*.4,.3,.1],null,.002);c.scale.set(1.4,.7,1)}});
  const bk=G(g,[2.6,0,4.3]);FM(CYL(.3,.22,.5,12),WOOD(0xc8935a),bk,[0,.25,0],null,.004);for(let i=0;i<5;i++)FM(new THREE.CapsuleGeometry(.04,.6,3,6),PLAIN(0xd8a050),bk,[(i-2)*.08,.7,(i%2)*.06],[(i%2-.5)*.3,0,(i-2)*.1],.002)};
const fleurDeco=(g,disp)=>{for(let i=0;i<7;i++){const x=-3+i,b=G(g,[x,0,4.3]);FM(CYL(.22,.17,.4,12),PLAIN([0x8aa8c0,0xd8d0c4,0xc8935a][i%3]),b,[0,.2,0],null,.003);
    for(let k=0;k<6;k++){const a=k/6*TAU;inst('fl'+FLC[(i+k)%6],G_fl,PLAIN(FLC[(i+k)%6]),b,[Math.cos(a)*.12,.62+(k%2)*.08,Math.sin(a)*.12],null,[1.8,1.8,1.8]);inst('lf',G_leaf,PLAIN(0x5aa45a),b,[Math.cos(a)*.15,.45,Math.sin(a)*.15],null,[1.2,1.5,1.2])}}
  [-1,1].forEach(s=>{const m=G(disp,[s*2.15,1.05,0]);for(let i=0;i<3;i++){FM(CYL(.14,.1,.25,10),PLAIN(0xfff6ea),m,[-.5+i*.5,.12,0],null,.002);FM(SPH(.17,10,8),PLAIN(FLC[(i+(s>0?2:0))%6]),m,[-.5+i*.5,.38,0],null,.002)}})};
const posteDeco=(g,disp)=>{const mb=G(g,[2.8,0,4.2]);FM(rbox(.5,.9,.4,.08,2),PLAIN(0xffd23a),mb,[0,1.1,0],null,.005);FM(CYL(.04,.04,.7,6),PLAIN(0x2a2733),mb,[0,.35,0],null,0);FM(rbox(.3,.04,.06,.01,1),PLAIN(0x2a2733),mb,[0,1.3,.21],null,0);
  [-1,1].forEach(s=>{const m=G(disp,[s*2.15,1.05,0]);for(let i=0;i<4;i++)FM(rbox(.3,.22,.25,.02,1),PLAIN([0xc8935a,0xe8d8b8][i%2]),m,[-.45+i*.3,.12+(i%2)*.05,0],[0,(i%3-1)*.2,0],.002);FM(rbox(.5,.32,.02,.01,1),PLAIN(0xfffdf6),m,[0,.35,-.12],[.2,0,0],.002)})};
/* cinema */
function cinemaB(g){house(g,{w:8,d:6,fl:2,wc:0xb83a4a,wt:'brick',rc:0x3a2a3a,roof:'flat',door:false,gfWin:false,shut:null,trim:0xffd23a});
  BX(8.4,1.6,.4,0x2a1a2a,g,0,4.9,3.2,0,true);const mq=new THREE.Mesh(new THREE.PlaneGeometry(6.6,1.1),new THREE.MeshBasicMaterial({map:fairSign('LE LUMIÈRE',{bg:'#2a1a2a',fg:'#ffd23a',br:'#ffd23a',sub:'Cinéma',w:1024,h:200})}));mq.position.set(0,4.9,3.42);g.add(mq);
  const pts=[];for(let i=0;i<=20;i++)pts.push([-4+i*.4,5.75,3.42],[-4+i*.4,4.05,3.42]);ibulbs(g,pts);
  const cv=W(8.2,.18,1.8,PLAIN(0x2a1a2a),g,0,3.2,3.9,0,true);for(let i=0;i<14;i++)fbulb(g,-3.9+i*.6,3.08,4.78);
  const post=(x,t1,t2,c1,c2)=>{const tx=fTex('pst'+t1,256,384,(x_,w,h)=>{const gr=x_.createLinearGradient(0,0,0,h);gr.addColorStop(0,c1);gr.addColorStop(1,c2);x_.fillStyle=gr;x_.fillRect(0,0,w,h);x_.fillStyle='rgba(255,255,255,.85)';x_.beginPath();x_.arc(w/2,h*.42,60,0,7);x_.fill();
      x_.fillStyle='#fff';x_.textAlign='center';fitFont(x_,t1,w-30,40,20);x_.fillText(t1,w/2,h-70);x_.font=`500 22px ${FFONT}`;x_.fillText(t2,w/2,h-32);x_.strokeStyle='#ffd23a';x_.lineWidth=8;x_.strokeRect(4,4,w-8,h-8)},{wrap:false});
    const m=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.65),new THREE.MeshBasicMaterial({map:tx}));m.position.set(x,1.8,3.1);g.add(m)};
  post(-3.1,'Le Petit Prince','Séance 14 h','#3a5ad8','#1a2a6a');post(3.1,'Les Misérables','Séance 17 h','#b83a4a','#3a1a2a');
  door(g,-1.1,3.05,{c:0x2a1a2a,awn:false,lamp:false,trim:0xffd23a});door(g,1.1,3.05,{c:0x2a1a2a,awn:false,lamp:false,trim:0xffd23a});
  const bo=G(g,[0,0,4.6]);FM(rbox(1.2,1.1,.8,.06,2),PLAIN(0xffd23a),bo,[0,.55,0],null,.004);FM(rbox(1.3,.12,.9,.04,1),PLAIN(0xb83a4a),bo,[0,1.16,0],null,.003);const pc=G(bo,[0,1.22,0]);for(let i=0;i<9;i++)FM(SPH(.07,6,4),PLAIN(0xfff6d0),pc,[(i%3-1)*.12,.05+Math.floor(i/3)*.04,(Math.floor(i/3)-1)*.1],null,0);
  return {col:[[0,0,4.2,3.2],[0,4.6,.65,.45]],door:3.05}}
placeLot('A',24,-1,null,{spec:artShop('boulangerie',boulDeco),hedge:true});
const COLH=homeReg(placeLot('A',37.5,-1,'colombage',{veg:true,mail:0xe2384a}),'colombage');
placeLot('A',51,-1,null,{spec:artShop('fleuriste',fleurDeco),hedge:true});
placeLot('A',25,1,null,{spec:artShop('poste',posteDeco),hedge:true});
placeLot('A',38.5,1,null,{spec:{lw:12,ld:13,bd:5,b:g=>BLD.colombage.b(g,0xf4d8d0)},hedge:true});
placeLot('A',52.5,1,null,{spec:{lw:14,ld:13,bd:6.6,b:cinemaB},hedge:true});
/* street decor: flower planters between the lamps, plane trees */
[[-21,-58.9],[-35,-58.9],[-49,-58.9],[-30.5,-65.1],[-45,-65.1],[-58.5,-65.1]].forEach(([x,z])=>{planter(S,x,z);colCirc(x,z,.6)});
/* ---------- station square and building ---------- */
const TR={cx:-94.6,cz:-77,rx:16,rz:33,len:0,s:0,v:0,wait:0,stopS:0,cars:[],ride:false,exitNext:false};
{const pg=new THREE.PlaneGeometry(9,12);pg.rotateX(-PI/2);pg.translate(-70.5,0,-62);wuv(pg,.45);const pm=new THREE.Mesh(pg,cobM);pm.position.y=.015;pm.receiveShadow=true;S.add(pm);
 const g=G(S,[-71.8,0,-64],[0,PI/2,0]);g.updateMatrixWorld(true);house(g,{w:12,d:5,fl:2,wc:0xd8a078,wt:'brick',rc:0x3e4a6a,roof:'hip',rh:2.2,shut:0x2f7a6a,trim:0xf4efe6,door:false,gfWin:false});
 door(g,0,2.5,{c:0x2f5a4a,w:1.6,h:2.4,trim:0xf4efe6,awn:false});[-4.4,-2.4,2.4,4.4].forEach(x=>{win(g,x,1.99,2.56,0,{shut:0x2f7a6a,trim:0xf4efe6,box:1});win(g,x,1.99,-2.56,PI,{trim:0xf4efe6})});
 const tw=G(g,[0,0,0]);W(2,2.4,2,tm(0xd8a078,'brick'),tw,0,7.9,0,0,true,.75);BX(2.3,.2,2.3,0xf4efe6,tw,0,9.15,0,0,false);const cg=new THREE.ConeGeometry(1.7,1.6,4);cg.rotateY(PI/4);const cr=new THREE.Mesh(cg,tm(0x3e4a6a,'shingle'));cr.position.y=10;tw.add(cr);FM(SPH(.16,10,8),SHINY(0xffd23a),tw,[0,10.9,0],null,0);
 [[0,1.01,0],[PI/2,0,1.01],[-PI/2,0,-1.01],[PI,-1.01,0]].forEach(([r])=>{const f=G(tw,[0,8,0],[0,r,0]);const ck=new THREE.Mesh(new THREE.CircleGeometry(.62,28),LIT(0xfffaf0));ck.position.z=1.02;f.add(ck);FM(TOR(.62,.05,TAU,28),SHINY(0xd9a441),f,[0,0,1.03],null,0);
   const h1=new THREE.Mesh(new THREE.BoxGeometry(.05,.42,.02).translate(0,.18,0),LIT(0x1a1424)),h2=new THREE.Mesh(new THREE.BoxGeometry(.05,.3,.02).translate(0,.13,0),LIT(0x1a1424));[h1,h2].forEach(h=>{h.position.z=1.05;f.add(h)});GR.dyn.add(h1);GR.dyn.add(h2);VILLAGE.anim.push(t=>{h1.rotation.z=-t*.6;h2.rotation.z=-t*.05})});
 const sg=new THREE.Mesh(new THREE.PlaneGeometry(3.6,.8),new THREE.MeshBasicMaterial({map:signTex('GARE','#2f5a4a','#ffd23a',512,114)}));sg.position.set(0,3.32,2.62);g.add(sg);BX(3.8,.95,.08,0x2f5a4a,g,0,3.32,2.56,0,false);
 const back=sg.clone();back.position.set(0,2.9,-2.62);back.rotation.y=PI;g.add(back);BX(3.8,.95,.08,0x2f5a4a,g,0,2.9,-2.56,0,false);
 colBox(-71.8,-64,2.7,6.2);occ(-76,-72,-66,-52);
 /* platform */
 const pf=W(2.6,.36,26,tm(0xe8e2d6,'stone'),S,-76.2,.18,-66,0,true,.6);BX(.2,.04,26,0xffd23a,S,-77.4,.37,-66,0,false);
 const cn=G(S,[-76,0,-66]);for(let i=0;i<5;i++){const z=-8+i*4;FM(CYL(.08,.1,3,10),PLAIN(0x2f5a4a),cn,[0,1.85,z],null,.004);FM(new THREE.TorusGeometry(.4,.04,6,12,PI/2),PLAIN(0x2f5a4a),cn,[-.4,3.3,z],[0,0,0],0);colCirc(-76,-66+z,.12)}
 /* L5 : l'auvent ne dépasse plus au-dessus des rails */const rf=W(3.2,.12,18,tm(0x2f7a6a,'shingle'),cn,.75,3.4,0,0,true,1.5);rf.rotation.z=-.12;FM(rbox(3.2,.25,18,.04,1),PLAIN(0xfff6ea),cn,[.75,3.22,0],[0,0,-.12],0);
 for(let i=0;i<18;i++){const v=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.04,10,1,false,0,PI),PLAIN(0xfff6ea));v.rotation.set(0,PI/2,PI/2);v.position.set(-.83,3.25,-8.75+i*1.03);cn.add(v)}
 [-6,2,6].forEach(z=>{const b=G(cn,[.8,.36,z],[0,-PI/2,0]);bench(b);colBox(-75.2,-66+z,.35,.95)});
 const cart=G(cn,[.6,.36,-2]);FM(rbox(.9,.08,.6,.02,1),PLAIN(0x8a5a3a),cart,[0,.4,0],null,.003);FM(rbox(.5,.35,.4,.05,1),PLAIN(0xb83a4a),cart,[-.1,.62,0],null,.003);FM(rbox(.4,.3,.3,.05,1),PLAIN(0x3a8ae0),cart,[.2,.95,0],[0,.3,0],.003);[-1,1].forEach(s=>FM(CYL(.12,.12,.05,10),PLAIN(0x2a2733),cart,[s*.3,.12,.3],[PI/2,0,0],0));
 const ps=G(S,[-76.5,0,-52.5]);FM(CYL(.05,.05,2.2,6),PLAIN(0x2a2733),ps,[0,1.1,0],null,0);const pn=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.45),new THREE.MeshBasicMaterial({map:signTex('Quai 1','#2f5a4a','#fff')}));pn.position.set(0,2.1,0);pn.rotation.y=PI/2;ps.add(pn);colCirc(-76.5,-52.5,.1);
 lampPost(-68,-56.5);lampPost(-68,-67.5)}
VILLAGE.ground.push((x,z)=>x<-74.9&&x>-77.5&&z>-79&&z<-53?.36:0);
/* ---------- the grand circuit: one loop around the whole town, 4 stations ---------- */
{const CP=[[-78.6,-92],/* L : ligne bien droite le long du quai */[-78.6,-79],[-78.6,-66],[-78.6,-53],[-78.6,-40],[-86,-30],[-118,-28],[-127,-12],[-127,60],[-124,112],[-110,126],[-40,128],[40,128],[110,126],[125,112],[128,40],[128,-60],[125,-112],[110,-127],[40,-128],[-40,-128],[-68,-124],[-78,-112]];
 TR.cv=new THREE.CatmullRomCurve3(CP.map(([x,z])=>new V3(x,0,z)),true,'centripetal');TR.len=TR.cv.getLength();
 const near=(px,pz)=>{let best=0,bd=1e9;for(let i=0;i<1200;i++){const p=TR.cv.getPointAt(i/1200),d=Math.hypot(p.x-px,p.z-pz);if(d<bd){bd=d;best=i/1200}}return best*TR.len};
 /* stations: name, stop point on the line, platform side, path to town */
 TR.st=[{n:'Gare du Village',x:-78.6,z:-66,plat:[-76.2,-66,0]},{n:'Halte du Nord',x:-30,z:127.6,plat:[-30,125.2,PI/2]},{n:'Halte des Écuries',x:127.9,z:-18,plat:[125.5,-18,0]},{n:'Halte du Lac',x:60,z:-128,plat:[60,-125.6,PI/2]},{n:'Halte des Bâtisseurs',x:-127,z:48,plat:[-130,48,0],out:1},{n:'Halte des Pins',x:-60,z:127,plat:[-60,130,0],out:1},{n:'Halte des Galeries',x:-16,z:-131,plat:[-16,-131,0],out:1}];
 TR.st.forEach(st=>{st.s=near(st.x,st.z);if(st.n==='Gare du Village')return;
   /* platform beside the line (never on the rails): 3.1 m from the track, on the town side, long side along the track */
   const u=st.s/TR.len,p=TR.cv.getPointAt(u),t=TR.cv.getTangentAt(u);let ry=Math.atan2(t.x,t.z);const ax=new V3(Math.cos(ry),0,-Math.sin(ry));if((ax.x*(-p.x)+ax.z*(-p.z)<0)!==!!st.out){ry+=PI;ax.negate()}
   st.plat=[p.x+ax.x*3.1,p.z+ax.z*3.1,ry]});TR.st.sort((a,b)=>a.s-b.s);TR.stopS=TR.st[0].s;
 const M_=900,pos=[],idx=[];for(let i=0;i<=M_;i++){const u=i/M_,p=TR.cv.getPointAt(u%1),t=TR.cv.getTangentAt(u%1),nx=-t.z,nz=t.x;pos.push(p.x+nx*1.3,.03,p.z+nz*1.3,p.x-nx*1.3,.03,p.z-nz*1.3);if(i<M_){const k=i*2;idx.push(k,k+2,k+1,k+1,k+2,k+3)}}
 const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));bg.setIndex(idx);bg.computeVertexNormals();wuv(bg,.6);const bm=new THREE.Mesh(bg,tm(0xb8b0a8,'sand'));bm.receiveShadow=true;S.add(bm);
 const slG=new THREE.BoxGeometry(2.1,.1,.26);const nS=Math.round(TR.len/.75);for(let i=0;i<nS;i++){const u=i/nS,p=TR.cv.getPointAt(u),t=TR.cv.getTangentAt(u);inst('sleeper',slG,WOOD(0x7a5a44),S,[p.x,.08,p.z],[0,Math.atan2(t.x,t.z),0],null,false)}
 [-1,1].forEach(s=>{const rp=[];for(let i=0;i<M_;i++){const u=i/M_,p=TR.cv.getPointAt(u),t=TR.cv.getTangentAt(u);rp.push(new V3(p.x-t.z*s*.72,.17,p.z+t.x*s*.72))}const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rp,true),M_,.045,5,true),SHINY(0xb8bcc8));S.add(m)});
 for(let i=0;i<240;i++){const p=TR.cv.getPointAt(i/240);occ(p.x-3,p.z-3,p.x+3,p.z+3)}
 /* small stations (the village one already exists) */
 TR.st.forEach(st=>{if(st.n==='Gare du Village')return;const [px,pz,ry]=st.plat;const g=G(S,[px,0,pz],[0,ry,0]);
   W(2.6,.36,16,tm(0xe8e2d6,'stone'),g,0,.18,0,0,true,.6);BX(.2,.04,16,0xffd23a,g,-1.2,.37,0,0,false);
   const sh=G(g,[.4,0,0]);[-3,3].forEach(z=>FM(CYL(.08,.1,3,10),PLAIN(0x2f5a4a),sh,[0,1.85,z],null,.004));const rf=W(2.6,.12,8,tm(0xb83a4a,'shingle'),sh,-.1,3.4,0,0,true,1.5);rf.rotation.z=-.12;
   const b=G(sh,[.6,.36,0],[0,-PI/2,0]);bench(b);
   {const sm=new THREE.MeshBasicMaterial({map:signTex(st.n,'#2f5a4a','#ffd23a',640,116)});[-1,1].forEach(k=>{const sg=new THREE.Mesh(new THREE.PlaneGeometry(3.4,.62),sm);sg.position.set(-.1-k*.035,2.85,0);sg.rotation.y=-k*PI/2;sh.add(sg)});BX(.05,.66,3.44,0x2f5a4a,sh,-.1,2.85,0,0,false)}
   const wp_=new V3(),q=g.getWorldQuaternion?null:null;g.updateMatrixWorld(true);
   /* colliders: platform edge on the rail side is open, back side closed */
   const c1=g.localToWorld(new V3(1.4,0,0));colBox(c1.x,c1.z,.15,8,ry);
   for(const z of [-3,3]){const c=g.localToWorld(new V3(.4,0,z));colCirc(c.x,c.z,.14)}
   VILLAGE.ground.push((x,z)=>{const l=g.worldToLocal(new V3(x,0,z));return Math.abs(l.x)<1.3&&Math.abs(l.z)<8?.36:0})});
 /* paths from the town to each halt */
 pathStrip([[-30,62.6],[-30,96],[-30,123.6]],2.4,gravelM);occ(-33,64,-27,124);
 /* Q3 : chemin de la Halte des Écuries bien droit, qui arrive au bout du quai (l'arrière de l'abri est fermé) */pathStrip([[59.4,-19.2],[66,-19.2],[90,-19.2],[112,-19.2],[118.4,-20.3],[122.4,-23],[124.7,-26.2],[125.1,-29.4]],2.4,gravelM);occ(58,-23,124,-15);occ(116,-30,127,-18);
 /* allée vers les écuries (devant la grande carrière) ; Q2 : elle part du chemin du lac et passe devant l'entrée du parcours CSO */pathStrip([[58.2,-9.5],[60.8,-6.4],[63.3,-3],[64.2,4],[64.2,14],[64.2,34],[64.4,46],[65.6,51.5],[71,58],[75.5,62]],2.2,gravelM);pathStrip([[63.4,AR.z],[66.9,AR.z]],4.4,gravelM);/* entrée du parcours CSO */
 {const [lx,lz]=LAKE.pt(-PI*.62,1.33);pathStrip([[lx,lz],[61.5,-112],[60,-123.6]],2.4,gravelM);occ(54,-124,66,lz)}
}
/* ---------- the little train ---------- */
function trainCar(kind,col){const g=G(null),body=G(g),wheels=[];const blk=PLAIN(0x2a2733),gold=SHINY(0xffd23a),c=PLAIN(col);
  const wheel=(x,z,r=.32)=>{const w=FM(CYL(r,r,.12,16),PLAIN(0xb83a4a),g,[x,r+.04,z],[0,0,PI/2],.003);FM(CYL(r*.35,r*.35,.14,8),gold,w,[0,0,0],null,0);wheels.push(w)};
  FM(rbox(1.5,.25,kind==='loco'?4:3.4,.05,1),blk,body,[0,.62,0],null,.004);
  if(kind==='loco'){FM(CYL(.55,.55,2.2,20),c,body,[0,1.3,.75],[PI/2,0,0],.006);FM(CYL(.58,.58,.12,20),gold,body,[0,1.3,1.85],[PI/2,0,0],.003);FM(CYL(.58,.58,.08,20),gold,body,[0,1.3,.2],[PI/2,0,0],0);
    FM(CYL(.18,.3,.8,14),blk,body,[0,2.1,1.35],null,.004);FM(CYL(.34,.2,.25,14),blk,body,[0,2.55,1.35],null,.004);FM(SPH(.24,14,10),gold,body,[0,1.95,.55],null,.003);
    FM(rbox(1.5,1.6,1.4,.08,2),c,body,[0,1.55,-.95],null,.006);FM(rbox(1.75,.14,1.7,.05,1),blk,body,[0,2.42,-.95],null,.004);[-1,1].forEach(s=>{const w_=new THREE.Mesh(new THREE.PlaneGeometry(.6,.55),glassM);w_.position.set(s*.76,1.85,-.95);w_.rotation.y=s*PI/2;body.add(w_)});
    const cc=new THREE.Shape();cc.moveTo(-.7,0);cc.lineTo(.7,0);cc.lineTo(0,.55);cc.closePath();FM(new THREE.ExtrudeGeometry(cc,{depth:.4,bevelEnabled:false}),PLAIN(0xb83a4a),body,[0,.5,1.95],[PI/2,0,0],.003);
    FM(SPH(.13,10,8),LIT(0xfff2a0),body,[0,1.3,1.92],null,0);[-1,1].forEach(s=>{wheel(s*.8,1.2,.42);wheel(s*.8,0,.42);wheel(s*.8,-1.2,.32)})}
  else{FM(rbox(1.5,.12,3.2,.04,1),c,body,[0,.8,0],null,.004);[-1,1].forEach(s=>{FM(rbox(.1,.5,3.2,.04,1),c,body,[s*.7,1.1,0],null,.004);FM(rbox(1.5,.5,.1,.04,1),c,body,[0,1.1,s*1.55],null,.004);
      FM(rbox(.16,.06,3.26,.03,1),gold,body,[s*.7,1.37,0],null,.002);FM(rbox(1.56,.06,.16,.03,1),gold,body,[0,1.37,s*1.55],null,.002)});
    for(let i=0;i<2;i++){FM(rbox(1.2,.1,.5,.04,1),FAB(0xb83a4a),body,[0,.98,-.75+i*1.5],null,.003);FM(rbox(1.2,.1,.5,.02,1),WOOD(0xb5814f),body,[0,.91,-.75+i*1.5],null,0);FM(rbox(1.2,.5,.09,.04,1),FAB(0xb83a4a),body,[0,1.25,-1.0+i*1.5],null,.003)}
    for(let i=0;i<4;i++)[-1,1].forEach(s=>FM(CYL(.04,.04,1.24,6),gold,body,[s*.7,1.97,-1.5+i],null,0));const rf=FM(rbox(1.75,.1,3.5,.05,1),PLAIN(0xfff6ea),body,[0,2.58,0],null,.004);
    const awt=new THREE.Mesh(new THREE.BoxGeometry(1.76,.2,3.52),new THREE.MeshToonMaterial({map:awningTex('#'+new THREE.Color(col).getHexString()),gradientMap:grad}));awt.position.y=2.45;body.add(awt);
    [-1,1].forEach(s=>{wheel(s*.8,1,.3);wheel(s*.8,-1,.3)})}
  FM(rbox(.3,.2,.3,.04,1),blk,body,[0,.6,kind==='loco'?2.1:1.8],null,0);g.userData={wheels,body};mergeStatic(body,new Set());return g}
{['loco','car','car','car'].forEach((k,i)=>{const c=trainCar(k,[0x2f7a6a,0xe2384a,0xffd23a,0x3a8ae0][i]);S.add(c);GR.dyn.add(c);TR.cars.push({g:c,off:i*3.8})})}
/* « tchou tchou » à l'arrivée et au départ, si on est assez près */
function trToot(){const p=TR.cars[0].g.position;if(TR.ride||Math.hypot(p.x-pl.position.x,p.z-pl.position.z)<45)try{SFX.play('toot')}catch(_){}}
const trainPos=(s,o)=>{const u=(((s-o)%TR.len)+TR.len)%TR.len/TR.len;return u};
TR.s=TR.st[0].s-30;TR.next=0;TR.at=-1;
const trAhead=(s)=>((s-TR.s)%TR.len+TR.len)%TR.len;
/* le train suit un horaire calé sur l'heure commune (NOWS) : il est au même endroit chez tous les joueurs.
   Trajet entre deux gares : accélère (AC), roule à VM, freine ; arrêt de 9 s à chaque gare. */
const TRH={};function trSched(){if(TRH.C)return TRH;const VM=8,AC=1.5,n=TR.st.length;TRH.seg=[];let C=0;
  for(let k=0;k<n;k++){let D=((TR.st[(k+1)%n].s-TR.st[k].s)%TR.len+TR.len)%TR.len;if(D<.01)D=TR.len;let vm=VM,ta=VM/AC,tm=(D-VM*VM/AC)/VM;if(tm<0){vm=Math.sqrt(AC*D);ta=vm/AC;tm=0}
    const T=2*ta+tm;TRH.seg.push({D,vm,ta,tm,T,AC});C+=9+T}TRH.C=C;return TRH}
function trState(){const H=trSched(),n=TR.st.length;let g=((NOWS()/1000)%H.C+H.C)%H.C;
  for(let k=0;k<n;k++){const sg=H.seg[k],nx=(k+1)%n;if(g<9)return {s:TR.st[k].s,v:0,wait:9-g,at:k,next:nx};g-=9;
    if(g<sg.T){let x,v;if(g<sg.ta){x=.5*sg.AC*g*g;v=sg.AC*g}else if(g<sg.ta+sg.tm){x=.5*sg.AC*sg.ta*sg.ta+sg.vm*(g-sg.ta);v=sg.vm}else{const r=sg.T-g;x=sg.D-.5*sg.AC*r*r;v=sg.AC*r}
      return {s:TR.st[k].s+Math.max(0,x),v,wait:0,at:-1,next:nx}}g-=sg.T}
  return {s:TR.st[0].s,v:0,wait:9,at:0,next:1%n}}
VILLAGE.anim.push(t=>{const dt=clamp(t-(TR.t0||t),0,.05);TR.t0=t;
  const S0=trState(),pAt=TR.at,first=!TR.init;TR.init=1;TR.s=S0.s;TR.v=S0.v;TR.wait=S0.wait;TR.at=S0.at;TR.next=S0.next;
  if(!first&&pAt<0&&TR.at>=0){/* arrivée en gare */const st=TR.st[TR.at];trToot();
    if(TR.ride&&TR.exitNext)setTimeout(()=>{if(FRIDE.on==='train')rideEnd()},400);else if(TR.ride)toast('Arrêt : '+st.n+' ! « Descendre » ou reste à bord.')}
  else if(!first&&pAt>=0&&TR.at<0){/* départ */trToot();if(TR.ride)toast('Tchou tchou ! Prochain arrêt : '+TR.st[TR.next].n)}
  const _rf=trOnRoof(t);/* W4 : posé(e) sur le toit d'un wagon : le train nous emporte */
  TR.cars.forEach((c,i)=>{const u=trainPos(TR.s,c.off),u2=trainPos(TR.s,c.off-.8),u0=trainPos(TR.s,c.off+.8);const p=TR.cv.getPointAt(u),pa=TR.cv.getPointAt(u2),pb=TR.cv.getPointAt(u0);
    c.g.position.set(p.x,0,p.z);c.g.rotation.y=Math.atan2(pa.x-pb.x,pa.z-pb.z);c.g.userData.wheels.forEach(w=>w.rotation.x-=TR.v*dt/.35);c.g.userData.body.position.y=TR.v>.2?Math.abs(Math.sin(t*14+i))*.012:0});
  const lg=TR.cars[0].g;if(Math.random()<(TR.v>.2?.5:.12)){const v=lg.localToWorld(new V3(0,2.8,1.35));PN.emit(v.x,v.y,v.z,rnd(-.2,.2),1.2+rnd(0,.5),rnd(-.2,.2),{c:0xf4f2fa,s:.32,life:2.2,gr:2.2,dr:.6})}
  if(_rf){const g=_rf.c.g;g.updateMatrixWorld(true);const w=g.localToWorld(_rf.l);pl.position.x=w.x;pl.position.z=w.z;let dr=g.rotation.y-_rf.ry;dr=Math.atan2(Math.sin(dr),Math.cos(dr));yaw+=dr;cy+=dr}});
/* W4 : toits du train (hauteur du toit sous (x,z) ; seulement si on arrive par au-dessus) */
function trRoofTop(i,l){if(i>0)return Math.abs(l.x)<.86&&Math.abs(l.z)<1.74?2.63:null;
  if(Math.abs(l.x)<.86&&l.z>-1.78&&l.z<-.12)return 2.49;if(Math.abs(l.x)<.5&&l.z>-.12&&l.z<1.85)return 1.85;return null}
function trRoofAt(x,z,y){if(AREA!=='out'||inRoom||RIDE.on||FRIDE.on||TR.ride||SWIM.on)return -Infinity;let h=-Infinity;const P=new V3(x,y,z);
  TR.cars.forEach((c,i)=>{const g=c.g;if(Math.abs(g.position.x-x)>3||Math.abs(g.position.z-z)>3)return;g.updateMatrixWorld(true);const l=g.worldToLocal(P.clone());const top=trRoofTop(i,l);if(top!=null&&y>top-.45&&top>h)h=top});return h}
function trOnRoof(t){if(AREA!=='out'||inRoom||RIDE.on||FRIDE.on||TR.ride||SWIM.on)return null;const P=pl.position;if(P.y<1.6||P.y>3)return null;
  for(let i=0;i<TR.cars.length;i++){const c=TR.cars[i],g=c.g;if(Math.abs(g.position.x-P.x)>3||Math.abs(g.position.z-P.z)>3)continue;g.updateMatrixWorld(true);const l=g.worldToLocal(P.clone());const top=trRoofTop(i,l);
    if(top!=null&&Math.abs(P.y-top)<.1){TR.roofT=t;return {c,l,ry:g.rotation.y}}}return null}
/* the station whose platform the player stands on */
function trStationAt(x,z){for(let i=0;i<TR.st.length;i++){const st=TR.st[i],[px,pz,ry]=st.plat;const dx=x-px,dz=z-pz,lx=Math.abs(dx*Math.cos(ry)-dz*Math.sin(ry)),lz=Math.abs(dx*Math.sin(ry)+dz*Math.cos(ry));if(lx<2.2&&lz<(st.n==='Gare du Village'?14:8.5))return i}return -1}
function trETA(i){let tsum=TR.wait>0?TR.wait:0,s=TR.s,k=TR.wait>0?TR.next:TR.next;for(let n=0;n<TR.st.length;n++){const st=TR.st[k];const d=((st.s-s)%TR.len+TR.len)%TR.len;tsum+=d/6.5;if(k===i)return tsum;tsum+=9;s=st.s;k=(k+1)%TR.st.length}return tsum}
/* ride the train */
FARMPOSE.ftrain=(p,t)=>{body.position.y=.01;legs.forEach((l,i)=>{l.h.rotation.set(-1.45,0,(i?1:-1)*.12);l.k.rotation.x=1.3});ARM_R.sh.rotation.set(-.4,0,-.3);ARM_L.sh.rotation.set(TR.v>.5?-2.6+Math.sin(t*6)*.3:-.4,0,TR.v>.5?-.2:.3);arms.forEach(a=>a.e.rotation.x=-.4);return TR.v>.5?'happy':'normal'};
function trainBegin(){if(FRIDE.on||FGM.st)return;closeSheet();if(typeof closeSheet2==='function')closeSheet2();if(aiming)setAim(false);if(carried)throwProp(new V3(0,0,0),.1);
  FRIDE.on='train';TR.ride=true;TR.exitNext=false;FAIRLOCK=true;ctxKey='';uiKey='';useHold=null;act={id:'ftrain',t:0,dur:1e9,lock:true};
  $('acts').hidden=true;$('fairActs').hidden=false;$('fMain').hidden=true;$('fAlt').hidden=true;$('fQuit').textContent='Descendre';$('joy').hidden=true;if(pet)pet.root.visible=false;cd=5.2;cp=.1;toast('En voiture ! Le train fait le tour de la ville et s’arrête à 4 gares.')}
function trainEnd(){if(TR.wait<=0){TR.exitNext=true;toast('Tu descendras au prochain arrêt en gare');return}
  FRIDE.on=null;TR.ride=false;FAIRLOCK=false;act=null;$('acts').hidden=false;$('fairActs').hidden=true;$('fMain').hidden=false;$('fQuit').textContent='Quitter';$('joy').hidden=false;cd=3.3;
  const st=TR.st[TR.at>=0?TR.at:0],[px,pz,ry]=st.plat;const off=new V3(Math.cos(ry)*.4,0,-Math.sin(ry)*.4);pl.position.set(px+off.x,.4,pz+off.z);vy=0;yaw=ry+PI/2;cy=yaw+PI;if(pet){pet.root.visible=true;pet.root.position.set(px+off.x*3,.4,pz+off.z*3)}ctxKey='';uiKey='';toast('Bienvenue à : '+st.n)}
{const _re=rideEnd;rideEnd=function(){if(FRIDE.on==='train'){trainEnd();return}_re()}}
FAIR.anim.push((dt,t)=>{if(FRIDE.on!=='train')return;const c=TR.cars[TR.cars.length-1].g;c.updateMatrixWorld(true);const v=c.localToWorld(new V3(0,1.04,-.72));pl.position.copy(v);const d=new V3();c.getWorldDirection(d);yaw=Math.atan2(d.x,d.z);vy=0;
  if(!drag)cy+=Math.atan2(Math.sin(yaw+PI*.62-cy),Math.cos(yaw+PI*.62-cy))*dt*.6;if(!act||act.id!=='ftrain')act={id:'ftrain',t:0,dur:1e9,lock:true}});
/* ---------- the meadow inside the loop: pen, barn, hay, scarecrow ---------- */
/* L7 : pré 3 fois plus grand (avant : x -104→-85, z -98→-58), étable plus grande, saute-mouton dedans */const PEN={x0:-128,x1:-85,z0:-112,z1:-52};occ(PEN.x0-1,PEN.z0-1,PEN.x1+1,PEN.z1+1);const ETB={cd:0};const PENG={open:false,a:0};
{const g=G(S);const fp=PLAIN(0xfff6ea);const seg=(x0,z0,x1,z1)=>{const L_=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L_/1.6));for(let i=0;i<=n;i++)inst('pnp',rbox(.12,1,.12,.03,1),WOOD(0x8a6a4a),g,[lerp(x0,x1,i/n),.5,lerp(z0,z1,i/n)]);
   [.38,.78].forEach(y=>inst('pnr',new THREE.BoxGeometry(1,.08,.06),WOOD(0x9a7a5a),g,[(x0+x1)/2,y,(z0+z1)/2],[0,-Math.atan2(z1-z0,x1-x0),0],[L_,1,1]));colBox((x0+x1)/2,(z0+z1)/2,Math.abs(x1-x0)/2+.06,Math.abs(z1-z0)/2+.06);COL[COL.length-1].ht=1.02};
 const P=PEN,gz=-76;seg(P.x0,P.z0,P.x1,P.z0);seg(P.x0,P.z1,P.x1,P.z1);seg(P.x0,P.z0,P.x0,P.z1);seg(P.x1,P.z0,P.x1,gz-1.2);seg(P.x1,gz+1.2,P.x1,P.z1);
 [-1,1].forEach(s=>{inst('pgp',rbox(.2,1.3,.2,.04,1),WOOD(0x6b4a34),g,[P.x1,.65,gz+s*1.2])});const gt=G(g,[P.x1,0,gz+1.2],[0,0,0]);PENG.gt=gt;GR.dyn.add(gt);{const d=W(.05,.07,2.5,WOOD(0x8a6a4a),gt,.02,.6,-1.15,0,false);d.rotation.x=.42;W(.07,1,.09,WOOD(0x9a7a5a),gt,0,.5,-.05,0,false);}PENG.gz=gz;colBox(P.x1,gz,.1,1.2);PENG.col=COL[COL.length-1];PENG.col.ht=1.32;for(let i=0;i<3;i++)W(.06,.08,2.3,WOOD(0x9a7a5a),gt,0,.3+i*.3,-1.15,0,false);W(.06,.9,.08,WOOD(0x9a7a5a),gt,0,.5,-2.2,0,false);
 /* barn */
 const b=G(S,[-112,0,-60],[0,PI/2,0]);b.updateMatrixWorld(true);const w=10,d=7,H=3.8,dw=2.4,pw=(w-dw)/2,px_=dw/2+pw/2;const wm_=tm(0xc8443a,'siding');/* étable ouverte : on peut entrer */W(w,H,.2,wm_,b,0,H/2,-d/2+.1,0,true,.9);[-1,1].forEach(k=>W(.2,H,d,wm_,b,k*(w/2-.1),H/2,0,0,true,.9));[-1,1].forEach(k=>W(pw,H,.2,wm_,b,k*px_,H/2,d/2-.1,0,true,.9));W(dw,H-2.6,.2,wm_,b,0,2.6+(H-2.6)/2,d/2-.1,0,true,.9);
 /* stalles : cloisons basses, paille, bottes de foin à l'intérieur */[.9,-2.8].forEach(x=>{W(.12,1.1,3.2,WOOD(0x8a6a4a),b,x,.55,-d/2+1.7,0,true,.9)});[[3,-2.6],[3.9,-2.6],[3.45,-2.6,1]].forEach(([x,z,u])=>FM(CYL(.45,.45,.85,14),tm(0xf0d070,'fabric'),b,[x,u?1.25:.45,z],[0,0,PI/2],.006));

 {const fl=new THREE.Mesh(new THREE.PlaneGeometry(w-.4,d-.4).rotateX(-PI/2),tm(0xe8c870,'fabric'));fl.position.y=.03;b.add(fl);ETB.b=b}
 const sh=new THREE.Shape();sh.moveTo(-d/2-.3,0);sh.lineTo(-d/2+.5,1.1);sh.lineTo(0,1.9);sh.lineTo(d/2-.5,1.1);sh.lineTo(d/2+.3,0);sh.closePath();const rg=new THREE.ExtrudeGeometry(sh,{depth:w+.4,bevelEnabled:false});rg.translate(0,0,-(w+.4)/2);rg.rotateY(PI/2);wuv(rg,1.2);
 const rm=new THREE.Mesh(rg,tm(0x5a4a4a,'shingle'));rm.position.y=H;rm.castShadow=true;/* O6 : toit à part (pas fusionné), caché quand on est dans l'étable */{const rg0=G(S,[-112,0,-60],[0,PI/2,0]);rg0.add(rm);GR.dyn.add(rg0);CAMBOX.push({x0:-115.5,x1:-108.5,z0:-65,z1:-55});VILLAGE.anim.push(()=>{const q=pl.position;rg0.visible=!(q.x>-115.5&&q.x<-108.5&&q.z>-65&&q.z<-55&&q.y<H-.3)/* AD7 : en vol au-dessus, le toit reste */})}rm.add(new THREE.LineSegments(new THREE.EdgesGeometry(rg),edgeM));
 BX(dw+.2,.12,.07,0xffffff,b,0,2.6,d/2+.09,0,false);win(b,0,H+.7,d/2+.06,0,{trim:0xffffff});[-1,1].forEach(k=>win(b,k*(w/2+.06),2,0,k*PI/2,{trim:0xffffff}));
 {const sg=new THREE.Mesh(new THREE.PlaneGeometry(2.2,.5),new THREE.MeshBasicMaterial({map:signTex('Étable','#fff6ea','#8a2a2a',400,100)}));sg.position.set(0,H-.5,d/2+.1);b.add(sg)}
 /* colliders: back, sides, the two front pieces either side of the doorway */[[0,-d/2+.1,w/2,.12],[-(w/2-.1),0,.12,d/2],[w/2-.1,0,.12,d/2],[-px_,d/2-.1,pw/2,.12],[px_,d/2-.1,pw/2,.12],[.9,-d/2+1.7,.08,1.6],[-2.8,-d/2+1.7,.08,1.6],[3.45,-2.6,.95,.5]].forEach(([lx,lz,hx,hz])=>{const v=b.localToWorld(new V3(lx,0,lz));colBox(v.x,v.z,hx,hz,PI/2)});
 for(let i=0;i<5;i++){const x=-106.5+(i%3)*1.1,z=-68,y=.5+(i>2?.95:0);FM(CYL(.5,.5,.95,14),tm(0xf0d070,'fabric'),S,[x,y,z-(i>2?.4:0)],[0,0,PI/2],.006)}colBox(-105.4,-68.1,1.7,.6);
 /* quelques arbres pour l'ombre */[[-124,-60],[-120,-80],[-96,-106],[-126,-96]].forEach(([x,z])=>treeAt(x,z,1,0));
 /* scarecrow + trough */
 const sc=G(S,[-90,0,-90]);FM(CYL(.04,.04,1.8,6),WOOD(0x8a5a3a),sc,[0,.9,0],null,0);FM(rbox(1.2,.06,.06,.02,1),WOOD(0x8a5a3a),sc,[0,1.4,0],null,0);FM(SPH(.2,10,8),FAB(0xf0d070),sc,[0,1.9,0],null,.004);FM(new THREE.ConeGeometry(.38,.32,10),FAB(0xc8935a),sc,[0,2.12,0],null,.004);FM(rbox(.6,.6,.25,.08),FAB(0x3a8ae0),sc,[0,1.35,0],null,.004);colCirc(-90,-90,.2);
 const tr=G(S,[-92,0,-74]);FM(rbox(2,.4,.6,.06,1),WOOD(0x8a5a3a),tr,[0,.3,0],null,.004);FM(rbox(1.8,.04,.45,.02,1),LIT(0x7fd0f0),tr,[0,.48,0],null,0);colBox(-92,-74,1,.3)}
/* ---------- animals ---------- */
function sheepMesh(){const g=G(null),wool=PLAIN(0xfffaf2),blk=PLAIN(0x2a2733);const b=G(g);[[0,.62,0,.42],[0,.66,.3,.36],[0,.66,-.3,.36],[.18,.75,0,.3],[-.18,.75,0,.3],[0,.82,.1,.3]].forEach(([x,y,z,r])=>FM(new THREE.IcosahedronGeometry(r,1),wool,b,[x,y,z],null,.006));
  [[-.18,.22],[.18,.22],[-.18,-.22],[.18,-.22]].forEach(([x,z])=>FM(CYL(.05,.05,.45,6),blk,b,[x,.22,z],null,0));const h=G(g,[0,.72,.5]);const hd=FM(SPH(.16,10,8),blk,h,[0,0,.08],null,.004);hd.scale.set(.85,1,1.25);
  FM(new THREE.IcosahedronGeometry(.13,1),wool,h,[0,.1,0],null,0);[-1,1].forEach(s=>{const e=FM(SPH(.08,6,4),blk,h,[s*.15,.03,0],[0,0,s*.6],0);e.scale.set(1,.4,.6);const ey=new THREE.Mesh(SPH(.025,6,4),PLAIN(0xffffff));ey.position.set(s*.08,.05,.2);h.add(ey)});g.userData={head:h};return g}
function cowMesh(){const g=G(null),wh=new THREE.MeshToonMaterial({gradientMap:grad,map:fTex('cowspots',128,128,(x,w,h)=>{x.fillStyle='#fffaf2';x.fillRect(0,0,w,h);x.fillStyle='#2a2733';[[30,30,22],[90,70,26],[40,100,16],[100,15,14]].forEach(([a,b,r])=>{x.beginPath();x.ellipse(a,b,r,r*.7,a,0,7);x.fill()})})});
  const blk=PLAIN(0x2a2733),pink=PLAIN(0xffb7c9);FM(rbox(.8,.75,1.6,.25,3),wh,g,[0,1,0],null,.006);[[-.28,.45],[.28,.45],[-.28,-.55],[.28,-.55]].forEach(([x,z])=>{FM(CYL(.09,.08,.75,8),wh,g,[x,.4,z],null,.003);FM(CYL(.1,.1,.1,8),blk,g,[x,.05,z],null,0)});
  FM(SPH(.17,10,8),pink,g,[0,.6,-.35],null,.003);const t=FM(CYL(.025,.02,.7,5),blk,g,[0,.9,-.85],[.35,0,0],0);
  const h=G(g,[0,1.25,.85]);FM(rbox(.48,.5,.55,.18,2),wh,h,[0,0,.1],null,.004);FM(rbox(.46,.28,.25,.1,2),pink,h,[0,-.12,.38],null,.003);[-1,1].forEach(s=>{FM(new THREE.ConeGeometry(.05,.22,6),PLAIN(0xfff6d0),h,[s*.2,.32,.02],[0,0,-s*.5],0);const e=FM(SPH(.09,8,6),wh,h,[s*.3,.12,0],null,0);e.scale.set(1.4,.5,.8);
    const ey=new THREE.Mesh(SPH(.035,6,4),PLAIN(0x1a1424));ey.position.set(s*.16,.1,.32);h.add(ey)});g.userData={head:h};return g}
function bunnyMesh(c){const g=G(null),m=PLAIN(c);const b=FM(SPH(.17,12,10),m,g,[0,.18,0],null,.004);b.scale.set(.9,.85,1.2);FM(SPH(.07,8,6),PLAIN(0xffffff),g,[0,.24,-.2],null,0);
  const h=G(g,[0,.34,.16]);FM(SPH(.12,10,8),m,h,null,null,.003);[-1,1].forEach(s=>{const e=FM(new THREE.CapsuleGeometry(.035,.2,3,6),m,h,[s*.05,.2,-.02],[-.2,0,s*.15],.002);const ey=new THREE.Mesh(SPH(.02,6,4),PLAIN(0x1a1424));ey.position.set(s*.07,.03,.09);h.add(ey)});
  FM(SPH(.025,6,4),PLAIN(0xff8ab0),h,[0,-.01,.12],null,0);g.userData={head:h};return g}
function deerMesh(stag){const g=G(null),m=PLAIN(0xb07a4a),lt=PLAIN(0xf4e6d0),dk=PLAIN(0x4a3424);const b=FM(new THREE.CapsuleGeometry(.28,.8,4,10),m,g,[0,1.05,0],[PI/2,0,0],.005);
  FM(SPH(.18,8,6),lt,g,[0,1.12,-.55],null,0);[[-.16,.35],[.16,.35],[-.16,-.38],[.16,-.38]].forEach(([x,z])=>{FM(CYL(.05,.035,.95,6),m,g,[x,.5,z],null,.003);FM(CYL(.04,.04,.08,6),dk,g,[x,.04,z],null,0)});
  const nk=FM(CYL(.11,.16,.62,10),m,g,[0,1.45,.5],[.5,0,0],.003);FM(SPH(.17,10,8),m,g,[0,1.2,.42],null,.003).scale.set(.95,1,1.1);FM(SPH(.12,10,8),m,g,[0,1.72,.62],null,0);FM(SPH(.1,8,6),lt,g,[0,1.38,.62],null,0).scale.set(.8,1.4,.6);const h=G(g,[0,1.78,.64]);const hd=FM(new THREE.ConeGeometry(.15,.45,8),m,h,[0,0,.12],[PI/2,0,0],.003);FM(SPH(.04,6,4),dk,h,[0,-.01,.36],null,0);
  [-1,1].forEach(s=>{const e=FM(SPH(.08,6,4),m,h,[s*.15,.12,-.04],[0,0,s*.6],0);e.scale.set(1.5,.5,.8);const ey=new THREE.Mesh(SPH(.03,6,4),PLAIN(0x1a1424));ey.position.set(s*.09,.05,.12);h.add(ey);
    if(stag){const a=G(h,[s*.08,.16,-.02],[0,0,-s*.35]);FM(CYL(.02,.025,.5,5),PLAIN(0xe8d8b8),a,[0,.25,0],null,0);FM(CYL(.015,.02,.25,5),PLAIN(0xe8d8b8),a,[s*.08,.35,.06],[.3,0,-s*.6],0);FM(CYL(.015,.02,.22,5),PLAIN(0xe8d8b8),a,[-s*.02,.42,-.06],[-.4,0,s*.3],0)}});
  g.userData={head:h};return g}
function addAnimal(g,kind,cx,cz,r,o={}){const hd=g.userData.head;mergeStatic(g,new Set([hd]));mergeStatic(hd,new Set());S.add(g);GR.dyn.add(g);const A_={g,kind,cx,cz,r,tx:cx,tz:cz,st:'graze',tm:Math.random()*4,sp:o.sp||.5,hop:!!o.hop,box:o.box,ph:Math.random()*9};g.position.set(cx+(Math.random()-.5)*r,0,cz+(Math.random()-.5)*r);g.rotation.y=Math.random()*TAU;GR.animals.push(A_);return A_}
{const P=PEN,box=[P.x0+1.2,P.z0+1.2,P.x1-1.2,-67];for(let i=0;i<14;i++)addAnimal(sheepMesh(),'sheep',-112+(i%4)*7,-100+Math.floor(i/4)*8,12,{sp:.45,box});for(let i=0;i<5;i++)addAnimal(cowMesh(),'cow',-118+i*6,-74-(i%2)*6,10,{sp:.4,box});
 [[-70,-90],[-60,-80],[-84,-105],[-40,-90],[-110,-50]].forEach(([x,z],i)=>addAnimal(bunnyMesh([0xd8c8b0,0xfffaf2,0x9a7a5a][i%3]),'bunny',x,z,5,{sp:1.2,hop:true}));
 [[-45,48,1],[-70,72,0],[-92,42,0],[-60,95,1]].forEach(([x,z,s])=>addAnimal(deerMesh(!!s),'deer',x,z,7,{sp:.7}));
 [[-30,40],[-85,58],[-50,110]].forEach(([x,z],i)=>addAnimal(bunnyMesh([0xd8c8b0,0x9a7a5a,0xfffaf2][i]),'bunny',x,z,5,{sp:1.2,hop:true}))}
VILLAGE.anim.push(t=>{const dt=clamp(t-(GR.t1||t),0,.05);GR.t1=t;const px=pl.position.x,pz=pl.position.z;
  GR.animals.forEach(A_=>{const g=A_.g;if(Math.abs(g.position.x-px)>70||Math.abs(g.position.z-pz)>70)return;const near=Math.hypot(g.position.x-px,g.position.z-pz);
    if((A_.kind==='deer'||A_.kind==='bunny')&&near<4&&A_.st!=='flee'){A_.st='flee';A_.tm=2.2;const a=Math.atan2(g.position.x-px,g.position.z-pz);A_.tx=g.position.x+Math.sin(a)*8;A_.tz=g.position.z+Math.cos(a)*8}
    if(A_.st==='graze'){A_.tm-=dt;g.userData.head.rotation.x=lerp(g.userData.head.rotation.x,.75+Math.sin(t*3+A_.ph)*.12,dt*3);g.position.y=0;
      if(A_.tm<=0){A_.st='walk';const a=Math.random()*TAU,r=Math.random()*A_.r;A_.tx=A_.cx+Math.cos(a)*r;A_.tz=A_.cz+Math.sin(a)*r;if(A_.box){A_.tx=clamp(A_.tx,A_.box[0],A_.box[2]);A_.tz=clamp(A_.tz,A_.box[1],A_.box[3])}}}
    else{const dx=A_.tx-g.position.x,dz=A_.tz-g.position.z,d=Math.hypot(dx,dz),sp=A_.sp*(A_.st==='flee'?3.5:1);g.userData.head.rotation.x=lerp(g.userData.head.rotation.x,0,dt*4);
      if(A_.st==='flee'){A_.tm-=dt;if(A_.tm<=0)A_.st='walk'}
      if(d<.2){A_.st='graze';A_.tm=2+Math.random()*5}else{const ty=Math.atan2(dx,dz);let dd=ty-g.rotation.y;dd=Math.atan2(Math.sin(dd),Math.cos(dd));g.rotation.y+=dd*Math.min(1,dt*4);const k=Math.min(d,sp*dt);g.position.x+=Math.sin(g.rotation.y)*k;g.position.z+=Math.cos(g.rotation.y)*k;
        if(A_.box){g.position.x=clamp(g.position.x,A_.box[0],A_.box[2]);g.position.z=clamp(g.position.z,A_.box[1],A_.box[3])}
        A_.ph+=dt*sp*(A_.hop?4:6);g.position.y=A_.hop?Math.abs(Math.sin(A_.ph))*.25:Math.abs(Math.sin(A_.ph))*.03;g.rotation.z=A_.hop?0:Math.sin(A_.ph)*.04}}})});
/* ---------- animals are solid: the player (and the companion) walk around them ---------- */
const ANR={sheep:.62,cow:.85,deer:.6,bunny:.25};
VILLAGE.anim.push(()=>{if(AREA!=='out'||FRIDE.on||RIDE.on)return;const P=pl.position;const push=(p,r0)=>{for(const A_ of GR.animals){const g=A_.g.position,dx=p.x-g.x,dz=p.z-g.z;if(Math.abs(dx)>2||Math.abs(dz)>2)continue;/* AI2 ter : au-dessus de l'animal (vol, saut) on n'est plus poussé */if(p.y>g.y+(A_.kind==='cow'?1.75:1.25))continue;const r=ANR[A_.kind]+r0,d=Math.hypot(dx,dz);if(d<r&&d>1e-4){p.x=g.x+dx/d*r;p.z=g.z+dz/d*r}}};
  push(P,.28);if(pet&&pet.root.visible)push(pet.root.position,.2)});
/* ---------- meadow: pet the sheep, milk the cows, give hay ---------- */
const MEAD={cd:{},hay:0};
CTXP.push(()=>{if(AREA!=='out'||aiming||RIDE.on||FRIDE.on||FGM.st)return [];const x=pl.position.x,z=pl.position.z;if(x<PEN.x0-1||x>PEN.x1+1||z<PEN.z0-1||z>PEN.z1+1)return [];
  let best=null,bd=1.9;for(const A_ of GR.animals){if(A_.kind!=='sheep'&&A_.kind!=='cow')continue;const d=Math.hypot(A_.g.position.x-x,A_.g.position.z-z);if(d<bd){bd=d;best=A_}}const out=[];const now=performance.now()/1000;
  if(best){const A_=best,id=GR.animals.indexOf(A_);const face=()=>{yaw=Math.atan2(A_.g.position.x-x,A_.g.position.z-z);A_.st='graze';A_.tm=4};
    if(A_.kind==='sheep')out.push({label:'Caresser le mouton',prio:5,fn:()=>{face();act={id:'fpet',t:0,dur:2.2,lock:true};const v=A_.g.position;PN.burst(v.x,1.2,v.z,6,.8,{c:0xff6a9a,s:.12,life:1.2,h:2,g:-.5});if(typeof sfx==='function')try{sfx('pop')}catch(e){}
      if(!(MEAD.cd['p'+id]>now)){MEAD.cd['p'+id]=now+30;addPts(1);popText('+1',new V3(v.x,1.4,v.z))}toast('Bêêê ! Le mouton est tout content.')}});
    if(A_.kind==='cow')out.push({label:'Caresser la vache',prio:5,fn:()=>{face();act={id:'fpet',t:0,dur:2.2,lock:true};const v=A_.g.position;PN.burst(v.x,1.5,v.z,6,.8,{c:0xff6a9a,s:.12,life:1.2,h:2,g:-.5});if(!(MEAD.cd['c'+id]>now)){MEAD.cd['c'+id]=now+30;addPts(1);popText('+1',new V3(v.x,1.7,v.z))}toast('Meuh ! Pour la traire, va voir Marguerite dans l’étable.')}})}
  if(Math.hypot(x+105.4,z+68.1)<2.6)out.push({label:'Donner du foin',prio:4,fn:()=>{act={id:'lancer',t:0,dur:ONE.lancer,fired:1};MEAD.hay=now+15;GR.animals.forEach(A_=>{if(A_.kind==='sheep'||A_.kind==='cow'){A_.st='walk';A_.tx=-104.5+rnd(-2.5,2.5);A_.tz=-71+rnd(-1,1)}});
    if(!(MEAD.cd.hay>now)){MEAD.cd.hay=now+60;addPts(2)}toast('Miam ! Tout le troupeau accourt.')}});
  return out});
/* ---------- Saute-mouton : jump over a row of sheep, answering 5e questions ---------- */
const QSAUTE=[
 ['Quelle est la classe grammaticale de « rapidement » ?','adverbe',['adjectif','nom']],['Dans « Le chat dort », quel est le sujet ?','Le chat',['dort','Le']],
 ['« Ils chantèrent » est conjugué au…','passé simple',['imparfait','futur']],['Le féminin de « vif » est…','vive',['vife','viffe']],
 ['Quel mot est un adjectif ?','joyeux',['joie','joyeusement']],['« Nous finissions » est à l’…','imparfait',['présent','passé simple']],
 ['Le pluriel de « un cheval » est…','des chevaux',['des chevals','des chevaus']],['Le pluriel de « un bijou » est…','des bijoux',['des bijous','des bijoues']],
 ['Dans « Elle mange une pomme », « une pomme » est…','COD',['sujet','COI']],['Un synonyme de « effrayé » :','apeuré',['joyeux','fatigué']],
 ['Un antonyme de « généreux » :','avare',['gentil','riche']],['« Que tu viennes » est au…','subjonctif présent',['indicatif présent','conditionnel']],
 ['Quel mot est un verbe ?','courir',['course','coureur']],['« Je chanterais » est au…','conditionnel présent',['futur','imparfait']],
 ['Le participe passé de « prendre » est…','pris',['prit','prendu']],['« Les filles sont parti___ » : on écrit…','parties',['partis','partie']],
 ['Dans « Il parle à sa sœur », « à sa sœur » est…','COI',['COD','sujet']],['Quel mot est un déterminant ?','ces',['ses amis','avec']],
 ['« Il fit » est le verbe…','faire',['finir','fixer']],['La préposition dans « Il va à Paris » :','à',['va','Paris']],
 ['Quel mot est mal écrit ?','biensur',['bien sûr','toujours']],['« Doux comme un agneau » est une…','comparaison',['métaphore','personnification']],
 ['Le féminin de « un loup » :','une louve',['une loupe','une loute']],['« Nous allâmes » : verbe aller au…','passé simple',['passé composé','imparfait']]];
const SAUTE={g:G(S,[-121,0,-109]),i:0,jump:0,sheep:[],q:null,opts:null};
{const g=SAUTE.g;for(let i=0;i<5;i++){const sh=sheepMesh();sh.position.set(0,0,3+i*3.2);sh.rotation.y=PI;g.add(sh);SAUTE.sheep.push(sh)}
 const sg=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.6),new THREE.MeshBasicMaterial({map:signTex('Saute-mouton','#2f7a6a','#fff6ea',512,128),side:THREE.DoubleSide}));sg.position.set(1.4,1.6,-.6);sg.rotation.y=PI;g.add(sg);
 FM(CYL(.05,.05,1.6,6),WOOD(0x8a5a3a),g,[.3,.8,-.6],null,0);FM(CYL(.05,.05,1.6,6),WOOD(0x8a5a3a),g,[2.5,.8,-.6],null,0);
 g.updateMatrixWorld(true);SAUTE.sheep.forEach(sh=>{const v=sh.getWorldPosition(new V3());colCirc(v.x,v.z,.5);COL[COL.length-1].ht=1.2})}
FARMPOSE.fleap=(p,t)=>{const u=SAUTE.jump;const k=Math.sin(Math.min(1,u)*PI);arms.forEach(a=>{a.sh.rotation.set(-1.2-k*.6,0,a.s*(-.3-k*.5));a.e.rotation.set(-.2,0,0)});legs.forEach((l,i)=>{l.h.rotation.set(-.9*k,0,(i?1:-1)*(.2+k*.6));l.k.rotation.x=.4+k*.8});sp.rotation.x=.2*k;return u>0?'happy':'normal'};
const SAUTST={name:'Saute-mouton',g:SAUTE.g,spot:[0,0,0],yaw:()=>SAUTE.g.rotation.y,joy:false,unit:'Mouton',bank:QSAUTE.map((q,i)=>i),n:10,win:'Champion du saute-mouton !',
  cam:[[-4.4,2.7,0],[0,1,2.5]],camP:[[-5.2,3.3,0],[0,1,2.5]],fovL:46,fovP:62,hint:'Réponds juste pour sauter par-dessus le mouton !',
  start(){SAUTE.i=0;SAUTE.jump=0;this.spot=[0,0,1.4];this.cam[0][2]=0;this.cam[1][2]=2.5;this.camP[0][2]=0;this.camP[1][2]=2.5;standPose('fleap')},stop(){SAUTE.jump=0;this.spot=[0,0,0];SAUTE.sheep.forEach(s=>s.scale.y=1)},
  ask(qi){const q=QSAUTE[qi];SAUTE.q=q;SAUTE.opts=fshuffle([q[1],...q[2]]);fairQ(q[0],'Saute-mouton · mouton '+(SAUTE.i+1)+'/5');fairOpts(SAUTE.opts,true)},
  pick(i){if(FGM.phase!=='play'||SAUTE.jump>0)return;const q=SAUTE.q,ok=SAUTE.opts[i]===q[1];[...$('fOpts').children].forEach((b,k)=>b.classList.add(SAUTE.opts[k]===q[1]?'ok':'no'));
    const sh=SAUTE.sheep[SAUTE.i%5],v=sh.getWorldPosition(new V3());
    if(ok){SAUTE.jump=.001;SAUTE.from=1.4+SAUTE.i*3.2;fairAnswer(true,v.clone().add(new V3(0,1.5,0)),q[1])}
    else{act={id:'fpet',t:0,dur:1.2,lock:true};PN.burst(v.x,1.1,v.z,10,1,{c:0xffffff,s:.15,life:.8,g:2});fairAnswer(false,v.clone().add(new V3(0,1.2,0)),q[1]);setTimeout(()=>{if(FGM.st===SAUTST)standPose('fleap')},1300)}},
  tick(dt,t){if(SAUTE.jump>0){SAUTE.jump+=dt/.9;const u=Math.min(1,SAUTE.jump),z=SAUTE.from+u*3.2;this.spot[2]=z;pl.position.y=Math.sin(u*PI)*1.25;vy=0;const sh=SAUTE.sheep[SAUTE.i%5];sh.scale.y=1-.25*Math.sin(u*PI);
      if(u>=1){SAUTE.jump=0;SAUTE.i++;pl.position.y=0;PN.burst(pl.position.x,.1,pl.position.z,8,1,{c:0xd8e8b0,s:.1,life:.5,g:4});if(SAUTE.i>=5){SAUTE.i=0;this.spot[2]=1.4;toast('Tu as sauté tous les moutons : on recommence la rangée !')}}}
    const cz=lerp(this.cam[0][2],this.spot[2]+1.2,Math.min(1,dt*3));this.cam[0][2]=cz;this.cam[1][2]=cz+1.3;this.camP[0][2]=cz;this.camP[1][2]=cz+1.3}};
STANDS.push(SAUTST);
/* ---------- library : « Lire un livre » (le saviez-vous ?) ---------- */
const LIVRES=[
 ['Le saviez-vous ?','Le mot « bibliothèque » vient du grec « biblion » (livre) et « thêkê » (coffre) : c’est un coffre à livres !'],
 ['Molière','Jean-Baptiste Poquelin a pris le nom de Molière. Il a écrit Les Fourberies de Scapin (1671), où Scapin, valet rusé, invente mille tours.'],
 ['Le Moyen Âge','Les chevaliers de la Table ronde entourent le roi Arthur. Chrétien de Troyes raconte leurs aventures au XIIe siècle.'],
 ['Ulysse','Dans L’Odyssée d’Homère, Ulysse met dix ans à rentrer à Ithaque. Il trompe le cyclope Polyphème en disant s’appeler « Personne ».'],
 ['Le Roman de Renart','Renart le goupil est si célèbre que son nom a remplacé le mot « goupil » : on dit désormais « renard » !'],
 ['Les fabliaux','Un fabliau est un petit récit en vers du Moyen Âge, fait pour faire rire. Les rusés y gagnent souvent contre les puissants.'],
 ['Le passé simple','Au passé simple, les verbes en -er prennent -a à la 3e personne : il chanta, elle marcha. Mais : il fit, il prit, il vint !'],
 ['Les homophones','« a » (verbe avoir) peut être remplacé par « avait » ; « à » (préposition) ne peut pas : Léa a un vélo, elle va à l’école.'],
 ['La métaphore','La métaphore compare sans mot de comparaison : « Ses yeux sont des étoiles ». Avec « comme », c’est une comparaison.'],
 ['Le subjonctif','Après « il faut que », on met le subjonctif : il faut que tu viennes, que nous fassions, que vous soyez.'],
 ['Les préfixes','« in- », « im- », « il- », « ir- » expriment souvent le contraire : inutile, impossible, illisible, irréel.'],
 ['L’accord du participe','Avec « être », le participe passé s’accorde avec le sujet : elles sont parties. Avec « avoir », avec le COD placé avant : les fleurs que j’ai cueillies.'],
 ['La Fontaine','Jean de La Fontaine (XVIIe siècle) a écrit des fables avec des animaux, comme « Le Corbeau et le Renard », pour instruire en amusant.'],
 ['Victor Hugo','Victor Hugo a écrit Les Misérables (1862). Gavroche, le gamin de Paris, y est un personnage inoubliable.'],
 ['L’étymologie','« Dinosaure » vient du grec « deinos » (terrible) et « sauros » (lézard) : un terrible lézard !'],
 ['Les compléments','Le COD répond à « quoi ? » ou « qui ? » après le verbe : Léo lit un roman. Le COI se construit avec une préposition : je parle à ma sœur.'],
 ['Le Petit Prince','Antoine de Saint-Exupéry a publié Le Petit Prince en 1943. « On ne voit bien qu’avec le cœur. »'],
 ['Les chansons de geste','La Chanson de Roland raconte les exploits du chevalier Roland, neveu de Charlemagne, à Roncevaux.'],
 ['Le registre comique','On peut faire rire par les gestes, les mots, les situations ou le caractère : ce sont les quatre comiques de Molière.'],
 ['La voix passive','« Le chat mange la souris » (active) devient « La souris est mangée par le chat » (passive) : le COD devient sujet.'],
];
function readBook(){const q=LIVRES[Math.floor(Math.random()*LIVRES.length)];const first=!GR.readT||performance.now()-GR.readT>60000;GR.readT=performance.now();if(first){addPts(5);popText('+5',pl.position.clone().add(new V3(0,2,0)))}
  useHold=null;gameEnd('📖 '+q[0],q[1],readBook);$('geA').textContent='Un autre livre';const rs=()=>{$('geA').textContent='Rejouer';$('geQ').removeEventListener('click',rs)};$('geQ').addEventListener('click',rs)}
CTXP.push(()=>{if(AREA!=='out'||aiming||RIDE.on||FRIDE.on||FGM.st)return [];const x=pl.position.x,z=pl.position.z,out=[];
  if(Math.hypot(x-27,z+55.6)<3.2)out.push({label:'Lire un livre',fn:readBook,prio:6});
  if(Math.hypot(x+24,z+56.2)<2.6)out.push({label:'Entrer · Boulangerie',fn:()=>openShop('boulangerie'),prio:6});
  if(Math.hypot(x-26,z+67.8)<2.6)out.push({label:'Entrer · Café du Lac',fn:()=>openShop('cafe'),prio:6});
  if(Math.hypot(x+51,z+56.2)<2.6)out.push({label:'Entrer · Fleuriste',fn:()=>openShop('graines'),prio:6});
  if(Math.hypot(x+25,z+67.8)<2.6)out.push({label:'La Poste',fn:()=>toast('La Poste : les facteurs distribuent le courrier dans tout le village !'),prio:3});
  {const si=trStationAt(x,z);if(si>=0){if(TR.wait>0&&TR.at===si)out.push({label:'Monter dans le train',fn:trainBegin,prio:7});else out.push({label:'Prochain train…',fn:()=>toast(TR.st[si].n+' : prochain train dans '+Math.max(5,Math.round(trETA(si)/5)*5)+' s environ'),prio:2})}}
  return out});
/* ---------- villa du lac (south shore) ---------- */
const VILLAH=homeReg(lotAt(76,-104,0,'villa',{veg:false,mail:0x2f7a6a}),'villa');
{const [lx,lz]=LAKE.pt(-PI/2+.06,1.33);pathStrip([[lx,lz],[76,-94],[76,-96.6]],2.4,gravelM)}
/* ---------- bookkeeping: merge the static meshes of the new districts per 40 m cell ---------- */
function mergeCells(n0,dyn){const kids=S.children.slice(n0).filter(o=>!dyn.has(o)&&!o.isInstancedMesh&&!o.isPoints&&!(o.material&&o.material.isShaderMaterial&&!o.material.uniforms.uCol));const cells=new Map();
  kids.forEach(o=>{o.updateMatrixWorld(true);const p=new V3().setFromMatrixPosition(o.matrixWorld);if(o.isMesh&&o.geometry){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();p.copy(o.geometry.boundingSphere.center).applyMatrix4(o.matrixWorld)}
    const k=Math.floor(p.x/80)+','+Math.floor(p.z/80);let c=cells.get(k);if(!c){c=G(S);cells.set(k,c)}c.attach(o)});
  cells.forEach(c=>mergeStatic(c,dyn))}
GR.dynLac=new Set([...BOATS.map(b=>b.g),...PK.ducks.flatMap(D=>D.list.map(d=>d.g)),...PK.swans.map(s=>s.g),PK.fish.g,PK.water]);
/* ---------- en attendant le train : quiz de l'horloge, nouvelles du village ---------- */
{const NEWS=['Le boulanger a inventé le croissant à la fraise : une file d’attente jusqu’à la fontaine !','Mamie Jeanne a battu le record du tour du lac… en barque.','On a aperçu un cygne qui dansait au kiosque à musique.','Le facteur a perdu une lettre : si tu la trouves, rapporte-la-lui !','Grand concours de saut d’obstacles ce week-end aux écuries.','Les fraises du jardin partagé sont les plus sucrées de la région.'];
 const hh=m=>{m=((m%1440)+1440)%1440;const h=Math.floor(m/60),mn=m%60;return h+' h '+String(mn).padStart(2,'0')};
 CTXP.push(()=>{if(AREA!=='out'||FRIDE.on||typeof askQ!=='function')return [];const si=trStationAt(pl.position.x,pl.position.z);if(si<0||(TR.wait>0&&TR.at===si))return [];
   return [{label:'Quiz de l’horloge (en attendant)',prio:3,fn:()=>{const now=8*60+Math.floor(Math.random()*10)*6,dl=[7,12,15,18,25][Math.floor(Math.random()*5)],ok=hh(now+dl);
       const wr=[hh(now+dl+10),hh(now+dl-5),hh(now+dl+60)];askQ(['Il est '+hh(now)+'. Le train arrive dans '+dl+' minutes. À quelle heure arrive-t-il ?',ok,wr],'Horloge de la gare · +3 pts',()=>{addPts(3);popText('+3',pl.position.clone().add(new V3(0,1.8,0)));toast('Bravo, tu sais lire l’heure du train !')})}},
     {label:'Lire les nouvelles du village',prio:2,fn:()=>{act={id:'salut',t:0,dur:.8,fired:1};toast('📰 '+NEWS[Math.floor(Math.random()*NEWS.length)])}}]})}

/* ---------- barrière du pré : on l'ouvre et on la ferme ; si elle reste ouverte, des animaux s'échappent (points perdus) ---------- */
CTXP.push(()=>{if(AREA!=='out'||FRIDE.on)return [];const x=pl.position.x,z=pl.position.z,out=[];
  if(Math.hypot(x-PEN.x1,z-PENG.gz)<2.6)out.push({label:PENG.open?'Fermer la barrière du pré':'Ouvrir la barrière du pré',prio:8,fn:()=>{PENG.open=!PENG.open;const i=COL.indexOf(PENG.col);if(PENG.open){if(i>=0)COL.splice(i,1);toast('Barrière ouverte : pense à la refermer derrière toi, sinon les animaux s’échappent !')}else{if(i<0)COL.push(PENG.col);toast('Barrière fermée. Les animaux sont en sécurité.')}}});
  for(const A_ of GR.animals){if(!A_.esc)continue;const g=A_.g.position;if(Math.hypot(g.x-x,g.z-z)<2.2){out.push({label:'Ramener '+(A_.kind==='cow'?'la vache':'le mouton')+' au pré',prio:8,fn:()=>{A_.esc=false;A_.box=A_.home.box;A_.cx=A_.home.cx;A_.cz=A_.home.cz;A_.g.position.set(PEN.x1-2,0,PENG.gz+(Math.random()-.5)*2);A_.st='graze';A_.tm=2;addPts(3);popText('+3',A_.g.position.clone().add(new V3(0,1.4,0)));toast('Merci ! '+(PENG.open?'Ferme la barrière, sinon il va repartir…':'Il est de retour au pré.'))}});break}}
  return out});
VILLAGE.anim.push(t=>{const dt=clamp(t-(PENG.t||t),0,.05);PENG.t=t;PENG.a=lerp(PENG.a,PENG.open?-1.6:0,Math.min(1,dt*4));if(PENG.gt)PENG.gt.rotation.y=PENG.a;
  if(!PENG.open)return;for(const A_ of GR.animals){if(!A_.box||A_.esc||(A_.kind!=='sheep'&&A_.kind!=='cow'))continue;const g=A_.g.position;if(Math.hypot(g.x-PEN.x1,g.z-PENG.gz)>7||Math.random()>dt*.25)continue;
    A_.home={box:A_.box,cx:A_.cx,cz:A_.cz};A_.box=null;A_.esc=true;A_.cx=PEN.x1+7;A_.cz=PENG.gz+(Math.random()-.5)*10;A_.st='walk';A_.tx=PEN.x1+4;A_.tz=PENG.gz;
    addPts(-10);popText('−10',g.clone().add(new V3(0,1.4,0)));toast((A_.kind==='cow'?'Une vache':'Un mouton')+' s’est échappé du pré ! −10 pts. Ramène-le et ferme la barrière.')}});

/* ---------- l'étable : Marguerite la vache laitière, tabouret de traite, seau à acheter ---------- */
FARMPOSE.fmilk=(p,t)=>{pel.position.y=.42;legs.forEach((l,i)=>{l.h.rotation.set(-1.5,0,(i?1:-1)*.35);l.k.rotation.x=1.9});const a=Math.sin(t*9);
  arms.forEach((A,i)=>{A.sh.rotation.set(-1.05+(i?a:-a)*.18,0,A.s*-.1);A.e.rotation.set(-.35,0,0)});sp.rotation.x=.35;hg.rotation.x=.2;return 'happy'};
addEventListener('load',()=>{const b=ETB.b;if(!b)return;b.updateMatrixWorld(true);
  const cow=cowMesh();b.add(cow);cow.position.set(-.9,0,-1.7);cow.rotation.y=PI;ETB.cow=cow;
  {const v=b.localToWorld(new V3(-.9,0,-1.7));colBox(v.x,v.z,.85,.42,0)}
  const nm=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.32),new THREE.MeshBasicMaterial({map:signTex('Marguerite','#fff6ea','#8a2a2a',384,90)}));nm.position.set(-.9,2.1,-3.29);b.add(nm);
  /* manger: trough at the back */FM(rbox(2,.4,.5,.05,1),WOOD(0x8a5a3a),b,[-.9,.25,-3.0],null,.004);FM(new THREE.BoxGeometry(1.8,.08,.35),tm(0xf0d070,'fabric'),b,[-.9,.46,-3.0],null,0);
  const st=G(b,[-.15,0,-1.55]);FM(CYL(.2,.2,.06,14),WOOD(0xa8733a),st,[0,.4,0],null,.003);[0,1,2].forEach(k=>{const a=k/3*TAU;FM(CYL(.025,.03,.4,6),WOOD(0x8a5a3a),st,[Math.cos(a)*.13,.2,Math.sin(a)*.13],[Math.sin(a)*.15,0,-Math.cos(a)*.15],0)});ETB.stool=st;
  const hook=G(b,[2.2,0,-3.2]);FM(CYL(.02,.02,.2,6),SHINY(0x8a8a9a),hook,[0,1.5,0],[PI/2,0,0],0);const bk=G(hook,[0,1.15,.08]);FM(CYL(.17,.13,.32,16,1,true),SHINY(0xc8ccd8),bk,[0,0,0],null,.003);FM(TOR(.15,.012,PI,12),SHINY(0x8a8a9a),bk,[0,.16,0],[0,PI/2,0],0);ETB.hookB=bk;bk.visible=!SV.bucket;
  const pail=G(b,[-.4,0,-1.25]);FM(CYL(.17,.13,.32,16),SHINY(0xc8ccd8),pail,[0,.16,0],null,.003);const milk=FM(CYL(.155,.155,.02,16),PLAIN(0xffffff),pail,[0,.05,0],null,0);ETB.pail=pail;ETB.milk=milk;pail.visible=false});
CTXP.push(()=>{if(AREA!=='out'||FRIDE.on||!ETB.b)return [];const lx=ETB.b.worldToLocal(pl.position.clone());if(Math.abs(lx.x)>5.2||Math.abs(lx.z)>3.8)return [];const out=[],now=performance.now()/1000;
  if(!SV.bucket&&Math.hypot(lx.x-2.2,lx.z+3.2)<1.6)out.push({label:'Acheter un seau (40 pts)',prio:8,fn:()=>{if(SV.pts<40&&!CHEATON()){toast('Il faut 40 points pour le seau');return}addPts(-40);SV.bucket=1;save();ETB.hookB.visible=false;toast('Tu as un seau ! Assieds-toi sur le tabouret pour traire Marguerite.')}});
  if(Math.hypot(lx.x+.15,lx.z+1.55)<1.4)out.push({label:ETB.cd>now?'Marguerite se repose…':'Traire Marguerite',prio:8,fn:()=>{if(!SV.bucket){toast('Il te faut un seau : il est accroché au fond de l’étable (40 pts).');return}if(ETB.cd>now){toast('Marguerite se repose : reviens dans '+Math.ceil(ETB.cd-now)+' s');return}
    if(typeof SV.bagCap!=='undefined'&&bagCount()>=SV.bagCap){toast('Ton sac est plein : fais de la place pour le seau de lait !');return}
    const v=ETB.stool.getWorldPosition(new V3());pl.position.set(v.x,0,v.z);const c=ETB.cow.getWorldPosition(new V3());yaw=Math.atan2(c.x-v.x,c.z-v.z)+.3;ETB.pail.visible=true;ETB.milk.position.y=.05;
    act={id:'fmilk',t:0,dur:4.5,lock:true,done:()=>{ETB.pail.visible=false;ETB.cd=performance.now()/1000+120;bagAdd('Seau de lait');addPts(4);popText('+4',pl.position.clone().add(new V3(0,1.4,0)));toast('Un seau de lait tout frais dans ton sac ! Bois-le, donne-le ou vends-le à la fromagerie.')}};toast('Pschitt… pschitt… La traite commence !')}});
  return out});
VILLAGE.anim.push(t=>{if(act&&act.id==='fmilk'&&ETB.milk){ETB.milk.position.y=.05+Math.min(1,act.t/act.dur)*.22;if(Math.random()<.3){const v=ETB.pail.getWorldPosition(new V3());PN.emit(v.x+rnd(-.05,.05),.5,v.z+rnd(-.05,.05),0,-.5,0,{c:0xffffff,s:.03,life:.3,g:4})}}});
/* O7 : si le train nous passe au travers (il roule, on n'est pas dedans) → -5 points, et on est poussé sur le côté */
VILLAGE.anim.push(t=>{if(TR.ride||FRIDE.on||AREA!=='out'||TR.v<1||t<(TR.hitT||0)||t-(TR.roofT||-9)<1)return;const P=pl.position;if(P.y>4)return;
  for(const c of TR.cars){const g=c.g;if(Math.abs(g.position.x-P.x)>4||Math.abs(g.position.z-P.z)>4)continue;const l=g.worldToLocal(P.clone());
    if(Math.abs(l.x)<1.1&&Math.abs(l.z)<2.1){if(P.y>2)continue;/* W4 : au-dessus du wagon (on peut s'y poser) */TR.hitT=t+5;addPts(-5);toast('🚂 Aïe ! Le train t’est passé au travers : -5 points. Attention aux rails !');
      const sd=l.x>=0?1:-1,dx=Math.cos(g.rotation.y)*sd,dz=-Math.sin(g.rotation.y)*sd;P.x+=dx*2;P.z+=dz*2;try{SFX.play('toot')}catch(_){}
      if(navigator.vibrate)try{navigator.vibrate(200)}catch(_){}PA.burst(P.x,P.y+1,P.z,20,1.5,{c:0xffffff,s:.08,life:.6});break}}});
