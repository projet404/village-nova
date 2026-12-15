'use strict';
/* ===== accessories, world props, shooting gallery ===== */
const A=(geo,c,par,p,r,w=.002,o)=>M(geo,Mt(c,o),par,p,r,w);
const CYL=(a,b,h,s=20,open=false,t0,tl)=>new THREE.CylinderGeometry(a,b,h,s,1,open,t0,tl);
const TOR=(r,t,a=TAU,s=24)=>new THREE.TorusGeometry(r,t,8,s,a);
const UP=o=>o;
const GOLD=0xd9a441,SILVER=0xd8dde6;
function starGeo(r1,r2,n=5,d=.01){const sh=new THREE.Shape();for(let i=0;i<=n*2;i++){const a=i/(n*2)*TAU+PI/2,r=i%2?r2:r1;i?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(Math.cos(a)*r,Math.sin(a)*r)}
  return new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelThickness:d*.4,bevelSize:d*.4,bevelSegments:1})}
function heartGeo(s,d=.008){const sh=new THREE.Shape();sh.moveTo(0,-s);sh.bezierCurveTo(s*1.3,-s*.1,s*.9,s*.95,0,s*.45);sh.bezierCurveTo(-s*.9,s*.95,-s*1.3,-s*.1,0,-s);
  return new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false})}
const auraEmit=(rate,fn)=>{let a=0;const v=new V3();return (o,dt,t)=>{a+=dt*rate;while(a>1){a--;wp(pel,v);fn(v,t)}}};
let heldUse=null;
const ACC=[
 /* ---- tête ---- */
 {n:'Chapeau de paille',s:'tete',b:g=>{g.rotation.x=-.12;A(CYL(.21,.21,.008,32),0xe8cf8a,g,[0,-.045,0]);A(CYL(.1,.116,.08),0xe8cf8a,g,[0,-.005,0]);A(TOR(.114,.011),0xd23b4b,g,[0,-.03,0],[PI/2,0,0],0)}},
 {n:'Béret',s:'tete',b:g=>{g.rotation.z=.3;A(SPH(.125,20,14),0xb83a4a,g,[.015,-.035,-.01]).scale.set(1,.32,1);A(CYL(.005,.008,.02,8),0xb83a4a,g,[.015,.005,-.01])}},
 {n:'Casquette',s:'tete',b:g=>{A(new THREE.SphereGeometry(.118,20,12,0,TAU,0,PI/2),0x3a6ad8,g,[0,-.07,0]);A(new THREE.BoxGeometry(.16,.007,.11),0x3a6ad8,g,[0,-.07,.13],[.12,0,0]);A(SPH(.012),0xffffff,g,[0,.05,0])}},
 {n:'Couronne',s:'tete',b:g=>{const m={spec:1,tint:0xb08a6a};A(CYL(.075,.08,.045,16,true),GOLD,g,[0,-.01,0],null,.002,Object.assign({ds:true},m));
   for(let i=0;i<8;i++){const a=i/8*TAU;A(new THREE.ConeGeometry(.014,.05,4),GOLD,g,[Math.sin(a)*.077,.035,Math.cos(a)*.077],null,0,m);A(SPH(.01),i%2?0xd23b4b:0x3a7bff,g,[Math.sin(a)*.081,-.01,Math.cos(a)*.081],null,0,{spec:1})}}},
 {n:'Tiare',s:'tete',b:g=>{A(TOR(.108,.005),SILVER,g,[0,-.07,.01],[PI/2-.55,0,0],0,{spec:1});A(new THREE.OctahedronGeometry(.022),0x7fd8ff,g,[0,-.025,.1],null,.002,{defs:['CRYSTAL']});
   [-1,1].forEach(s=>A(new THREE.ConeGeometry(.008,.04,4),SILVER,g,[s*.035,-.035,.095],[0,0,s*-.3],0,{spec:1}))}},
 {n:'Oreilles de chat',s:'tete',b:g=>[-1,1].forEach(s=>{const e=A(new THREE.ConeGeometry(.045,.09,4),0x2a2733,g,[s*.072,-.02,-.01],[0,PI/4,s*-.4],.002);A(new THREE.ConeGeometry(.026,.055,4),0xffa3c0,e,[0,-.005,.016],null,0)}),f:(g,dt,t)=>g.children.forEach((e,i)=>e.rotation.x=Math.sin(t*3+i)*.08*(Math.sin(t*.7)>.7?1:0))},
 {n:'Oreilles de lapin',s:'tete',b:g=>[-1,1].forEach(s=>{const e=A(new THREE.CapsuleGeometry(.028,.14,6,10),0xfbf8ff,g,[s*.045,.07,-.02],[-.1,0,s*-.18],.002);e.scale.z=.55;A(new THREE.CapsuleGeometry(.016,.11,4,8),0xffb3c8,e,[0,0,.014],null,0).scale.z=.4})},
 {n:'Cornes',s:'tete',b:g=>[-1,1].forEach(s=>M(lock([[s*.05,-.03,.03],[s*.08,.02,.01],[s*.11,.06,-.03],[s*.1,.11,-.08]],.022,.9,new V3(0,-.2,0),12,8,.9),Mt(0x5a2a3a,{spec:.6}),g,null,null,.002))},
 {n:'Auréole',s:'tete',b:g=>{A(TOR(.09,.012),0xffe27a,g,[0,.08,-.02],[PI/2-.2,0,0],0,{defs:['GLOW']})},f:(g,dt,t)=>{g.children[0].position.y=.08+Math.sin(t*2)*.01}},
 {n:'Casque audio',s:'tete',b:g=>{A(TOR(.127,.011,PI),0x2a2733,g,[0,-.13,0],null,.002);[-1,1].forEach(s=>{A(CYL(.04,.04,.035),0xff6ab0,g,[s*.118,-.145,0],[0,0,PI/2],.002);A(TOR(.03,.008),0x2a2733,g,[s*.137,-.145,0],[0,PI/2,0],0)})}},
 {n:'Nœud géant',s:'tete',b:g=>{const m=0xe0405a;[-1,1].forEach(s=>A(new THREE.ConeGeometry(.07,.13,4),m,g,[s*.07,-.02,-.08],[0,0,s*PI/2],.003,{tint:0xa08aa8}));A(SPH(.03),m,g,[0,-.02,-.08],null,.003)}},
 {n:'Chapeau de sorcière',s:'tete',b:g=>{g.rotation.z=-.08;A(CYL(.22,.22,.008,32),0x3a2a5a,g,[0,-.045,0]);const c=new THREE.ConeGeometry(.12,.32,20,8);const p=c.attributes.position;
   for(let i=0;i<p.count;i++){const y=p.getY(i)+.16;p.setZ(i,p.getZ(i)-y*y*.9)}c.computeVertexNormals();A(c,0x3a2a5a,g,[0,.12,0]);A(TOR(.112,.012),GOLD,g,[0,-.02,0],[PI/2,0,0],0)}},
 {n:'Fleur',s:'tete',b:g=>{const f=G(g,[.095,-.07,.045],[0,.9,.4]);for(let i=0;i<5;i++){const a=i/5*TAU;A(SPH(.022,10,8),0xff9ac8,f,[Math.cos(a)*.022,Math.sin(a)*.022,0],null,.0015).scale.set(1,1,.4)}A(SPH(.013),0xffd84a,f,[0,0,.005],null,0)}},
 {n:'Haut-de-forme',s:'tete',b:g=>{g.rotation.z=-.1;A(CYL(.16,.16,.008,28),0x1a1824,g,[0,-.045,0]);A(CYL(.09,.096,.19,24),0x1a1824,g,[0,.05,0]);A(CYL(.098,.098,.03,24),0xd23b4b,g,[0,-.02,0],null,0)}},
 {n:'Couronne de fleurs',s:'tete',b:g=>{for(let i=0;i<12;i++){const a=i/12*TAU;A(SPH(.02,10,8),[0xff9ac8,0xffffff,0xffd84a,0xb98aff][i%4],g,[Math.sin(a)*.1,-.05,Math.cos(a)*.095],null,.0015);A(SPH(.014,8,6),0x6fb36a,g,[Math.sin(a+.25)*.1,-.06,Math.cos(a+.25)*.095],null,0)}}},
 /* ---- visage ---- */
 {n:'Lunettes rondes',s:'visage',b:g=>{[-1,1].forEach(s=>{A(TOR(.032,.004),0x3a2a1a,g,[s*.042,0,.1],null,0);A(new THREE.BoxGeometry(.004,.004,.09),0x3a2a1a,g,[s*.088,.005,.06],[0,s*.15,0],0)});A(TOR(.012,.003,PI),0x3a2a1a,g,[0,.002,.104],null,0)}},
 {n:'Lunettes de soleil',s:'visage',b:g=>{[-1,1].forEach(s=>{A(CYL(.034,.03,.006,20),0x1a1424,g,[s*.042,0,.1],[PI/2,0,0],.002,{spec:1});A(new THREE.BoxGeometry(.004,.004,.09),0x1a1424,g,[s*.088,.008,.06],[0,s*.15,0],0)});A(new THREE.BoxGeometry(.16,.008,.008),0x1a1424,g,[0,.026,.102],null,0)}},
 {n:'Monocle',s:'visage',b:g=>{A(TOR(.03,.004),GOLD,g,[.042,0,.102],null,0,{spec:1});M(lock([[.06,-.02,.1],[.075,-.07,.095],[.07,-.12,.09]],.002,1,new V3(0,0,0),8,4,0),Mt(GOLD),g,null,null,0)}},
 {n:'Masque',s:'visage',b:g=>{const sh=new THREE.Shape();sh.moveTo(-.1,.0);sh.quadraticCurveTo(-.1,.04,-.06,.036);sh.quadraticCurveTo(0,.03,.06,.036);sh.quadraticCurveTo(.1,.04,.1,0);sh.quadraticCurveTo(.06,-.04,.01,-.012);sh.lineTo(-.01,-.012);sh.quadraticCurveTo(-.06,-.04,-.1,0);
   [-1,1].forEach(s=>{const h=new THREE.Path();h.absellipse(s*.042,.002,.02,.012,0,TAU);sh.holes.push(h)});const ge=new THREE.ShapeGeometry(sh,10);const p=ge.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,-(p.getX(i)**2)*2.2);ge.computeVertexNormals();
   A(ge,0x6a2a8a,g,[0,0,.103],null,.002,{ds:true})}},
 {n:'Visière holo',s:'visage',b:g=>{const m=new THREE.Mesh(CYL(.118,.118,.045,24,true,-1.1,2.2),new THREE.MeshBasicMaterial({color:0x3ff0ff,transparent:true,opacity:.45,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));m.position.set(0,.003,-.01);g.add(m);
   A(new THREE.BoxGeometry(.012,.05,.02),0x23273a,g,[.112,.003,.0],null,0);A(new THREE.BoxGeometry(.012,.05,.02),0x23273a,g,[-.112,.003,.0],null,0)},f:(g,dt,t)=>{g.children[0].material.opacity=.35+.12*Math.sin(t*6)}},
 {n:'Cache-œil',s:'visage',b:g=>{A(SPH(.03,14,10),0x1a1424,g,[.042,0,.098],null,.002).scale.set(1,.85,.3);A(TOR(.112,.004),0x1a1424,g,[0,.01,.0],[PI/2,0,-.25],0)}},
 {n:'Lunettes cœur',s:'visage',b:g=>{[-1,1].forEach(s=>{A(heartGeo(.03,.006),0xff5a9a,g,[s*.042,-.005,.1],null,.002,{spec:1});A(new THREE.BoxGeometry(.004,.004,.09),0xff5a9a,g,[s*.088,.008,.06],[0,s*.15,0],0)})}},
 /* ---- cou ---- */
 {n:'Collier de perles',s:'cou',b:g=>{for(let i=0;i<18;i++){const a=i/18*TAU;A(SPH(.008,8,6),0xfbf6ee,g,[Math.sin(a)*.052,-.015-.012*Math.max(0,Math.cos(a)),Math.cos(a)*.046],null,0,{spec:1})}}},
 {n:'Pendentif cristal',s:'cou',b:g=>{A(TOR(.05,.002),SILVER,g,[0,-.03,.02],[PI/2-.5,0,0],0);A(new THREE.OctahedronGeometry(.018),0xb98aff,g,[0,-.08,.075],null,.002,{defs:['CRYSTAL'],spec:1}).scale.y=1.5}},
 {n:'Nœud papillon',s:'cou',b:g=>{[-1,1].forEach(s=>A(new THREE.ConeGeometry(.026,.05,4),0x1a1824,g,[s*.025,-.012,.06],[0,0,s*PI/2],.002));A(SPH(.012),0x1a1824,g,[0,-.012,.064],null,.002)}},
 {n:'Collier à clochette',s:'cou',b:g=>{A(TOR(.05,.008),0xd23b4b,g,[0,-.01,0],[PI/2,0,0],0).scale.y=.85;A(SPH(.018,12,10),GOLD,g,[0,-.03,.052],null,.002,{spec:1})}},
 {n:'Médaille d’or',s:'cou',b:g=>{[-1,1].forEach(s=>A(new THREE.BoxGeometry(.018,.12,.004),0x3a6ad8,g,[s*.022,-.05,.07],[-.2,0,s*.28],0));const md=A(CYL(.026,.026,.006,20),GOLD,g,[0,-.11,.088],[PI/2-.2,0,0],.002,{spec:1});A(starGeo(.014,.006,5,.002),0xfff2b0,md,[0,.004,0],[-PI/2,0,0],0)}},
 /* ---- dos ---- */
 {n:'Sac à dos',s:'dos',b:g=>{A(new THREE.BoxGeometry(.19,.22,.08),0xf2a65a,g,[0,-.02,-.05],null,.003);A(new THREE.BoxGeometry(.13,.09,.03),0xe0884a,g,[0,-.07,-.1],null,.002);A(new THREE.BoxGeometry(.19,.06,.085),0xe0884a,g,[0,.08,-.05],[.15,0,0],.002);
   [-1,1].forEach(s=>A(new THREE.BoxGeometry(.025,.18,.01),0x8a5a3a,g,[s*.07,.05,.04],[.4,0,0],0))}},
 {n:'Carquois',s:'dos',b:g=>{const q=G(g,[0,.02,-.04],[0,0,.55]);A(CYL(.045,.038,.34,14),0x8a5a3a,q,null,null,.003);for(let i=0;i<4;i++){const x=(i-1.5)*.018;A(CYL(.003,.003,.16,5),0xd8c8a0,q,[x,.22,0],null,0);A(new THREE.ConeGeometry(.012,.03,3),0xffffff,q,[x,.29,0],null,0)}}},
 {n:'Épée dans le dos',s:'dos',b:g=>{const q=G(g,[0,.02,-.04],[0,0,.7]);A(new THREE.BoxGeometry(.035,.6,.008),SILVER,q,[0,-.05,0],null,.002,{spec:1});A(new THREE.BoxGeometry(.14,.025,.025),GOLD,q,[0,.25,0],null,.002);A(CYL(.014,.014,.12,8),0x4a2a5a,q,[0,.32,0],null,.002);A(SPH(.02),GOLD,q,[0,.39,0],null,.002)}},
 {n:'Guitare',s:'dos',b:g=>{const q=G(g,[0,-.02,-.06],[0,0,-.55]);A(SPH(.1,18,12),0xd23b4b,q,[0,-.1,0],null,.003).scale.z=.35;A(SPH(.08,18,12),0xd23b4b,q,[0,.03,0],null,.003).scale.z=.35;A(CYL(.025,.025,.01,16),0x1a1424,q,[0,-.04,.03],[PI/2,0,0],0);
   A(new THREE.BoxGeometry(.035,.34,.02),0x5a3a2a,q,[0,.26,0],null,.002);A(new THREE.BoxGeometry(.05,.07,.02),0x1a1424,q,[0,.45,0],null,.002)}},
 {n:'Petites ailes',s:'dos',b:g=>{[-1,1].forEach(s=>{const p=G(g,[s*.03,.05,-.03]);p.userData.s=s;for(let k=0;k<4;k++){const a=1.1-k*.45,d=new V3(s*Math.cos(a),Math.sin(a),-.3).normalize();const f=A(SPH(1,10,8),0xffffff,p,null,null,.002);f.scale.set(.025,.07+k*.005,.01);f.quaternion.setFromUnitVectors(new V3(0,1,0),d);f.position.copy(d.multiplyScalar(.08))}})},
   f:(g,dt,t)=>g.children.forEach(p=>p.rotation.y=p.userData.s*(.3+.35*Math.sin(t*7)))},
 {n:'Jetpack fusée',s:'dos',b:g=>{[-1,1].forEach(s=>{const c=A(CYL(.04,.04,.24,14),0xd23b4b,g,[s*.055,0,-.06],null,.003);A(new THREE.ConeGeometry(.04,.07,14),0xf4f2f0,c,[0,.155,0],null,.002);A(new THREE.BoxGeometry(.008,.06,.05),0xf4f2f0,c,[s*.045,-.1,0],null,0);G(c,[0,-.14,0]).name='nz'})},
   f:(g,dt,t,st)=>{const v=new V3();if(!(st.air||st.spd>2))return;g.children.forEach(c=>{const n=c.getObjectByName('nz');if(!n)return;wp(n,v);for(let i=0;i<2;i++)PA.emit(v.x,v.y,v.z,rnd(-.15,.15),-rnd(1.2,2),rnd(-.15,.15),{c:Math.random()<.5?0xffb02e:0xff5a1a,s:.07,life:.3})})}},
 {n:'Sac chat',s:'dos',b:g=>{A(SPH(.1,18,14),0x2a2733,g,[0,-.02,-.07],null,.003).scale.set(1,.95,.6);[-1,1].forEach(s=>{A(new THREE.ConeGeometry(.03,.06,4),0x2a2733,g,[s*.055,.075,-.07],[0,PI/4,s*-.3],.002);A(SPH(.012),0xffd84a,g,[s*.035,0,-.135],null,0)});A(SPH(.006),0xffa3c0,g,[0,-.02,-.136],null,0)}},
 /* ---- main ---- */
 {n:'Pistolet à plomb',s:'main',u:'aim',b:g=>{const m=0x3a4a6a;A(new THREE.BoxGeometry(.03,.05,.13),m,g,[0,.01,.04],null,.002);A(new THREE.BoxGeometry(.026,.09,.035),0x2a2733,g,[0,-.035,-.005],[.25,0,0],.002);
   A(CYL(.009,.009,.09,10),m,g,[0,.02,.14],[PI/2,0,0],.002);A(CYL(.011,.011,.015,10),0xff8a2a,g,[0,.02,.18],[PI/2,0,0],0);A(new THREE.BoxGeometry(.006,.012,.012),0x1a1424,g,[0,.04,.1],null,0);A(TOR(.014,.003,PI),0x2a2733,g,[0,-.015,.03],[0,PI/2,PI],0);
   G(g,[0,.02,.2]).name='muzzle'}},
 {n:'Épée',s:'main',u:'swing',b:g=>{A(new THREE.BoxGeometry(.028,.55,.006),SILVER,g,[0,.33,0],null,.002,{spec:1});A(new THREE.ConeGeometry(.02,.05,4),SILVER,g,[0,.63,0],[0,PI/4,0],.002,{spec:1});A(new THREE.BoxGeometry(.13,.02,.022),GOLD,g,[0,.05,0],null,.002);A(CYL(.012,.012,.1,8),0x4a2a5a,g,[0,-.01,0],null,.002);A(SPH(.018),GOLD,g,[0,-.07,0],null,.002)}},
 {n:'Épée laser',s:'main',u:'swing',b:g=>{A(CYL(.016,.016,.14,12),0x9aa0b0,g,[0,0,0],null,.002,{spec:1});A(CYL(.02,.02,.02,12),0x2a2733,g,[0,.06,0],null,0);A(CYL(.012,.012,.62,10),0x5affff,g,[0,.38,0],null,0,{defs:['GLOW']})},
   f:(g,dt,t)=>{const v=new V3();if(Math.random()<.3){wp(g,v);PA.emit(v.x,v.y,v.z,0,.1,0,{c:0x5affff,s:.05,life:.3})}}},
 {n:'Baguette magique',s:'main',u:'cast',b:g=>{A(CYL(.006,.009,.3,8),0x3a2a1a,g,[0,.15,0],null,.002);A(starGeo(.04,.018,5,.008),0xffe27a,g,[0,.33,-.004],null,.002,{defs:['GLOW']});G(g,[0,.33,0]).name='tip'},
   f:(g,dt,t)=>{const v=new V3(),tp=g.getObjectByName('tip');if(Math.random()<.4){wp(tp,v);PA.emit(v.x,v.y,v.z,rnd(-.1,.1),rnd(-.1,.2),rnd(-.1,.1),{c:hueC(Math.random()),s:.05,life:.6,h:1})}},
   x:g=>{const v=new V3();wp(g.getObjectByName('tip'),v);PA.burst(v.x,v.y,v.z,40,2,{c:()=>hueC(Math.random()),s:.07,life:1,h:1,dr:2})}},
 {n:'Parapluie',s:'main',u:'umbrella',b:g=>{const o=UP(G(g));A(CYL(.007,.007,.75,8),0x3a2a1a,o,[0,.3,0],null,.002);A(TOR(.03,.007,PI),0x3a2a1a,o,[-.03,-.07,0],[0,0,PI],0);
   const cn=G(o,[0,.68,0]);cn.name='can';const cg=lathe([[0,.12],[.12,.09],[.28,.04],[.4,-.03],[.42,-.05]],0,TAU,12);
   A(cg,0x5a8ae0,cn,null,null,.003,{ds:true});A(SPH(.012),0x3a2a1a,cn,[0,.13,0],null,0);cn.scale.set(.15,1.5,.15)},
   f:(g,dt,t,st)=>{const c=g.getObjectByName('can'),k=st.useHold==='umbrella'?1:0;const s=lerp(c.scale.x,k?1:.15,dt*6);c.scale.set(s,lerp(c.scale.y,k?1:1.5,dt*6),s)}},
 {n:'Sucette géante',s:'main',u:'eat',b:g=>{const o=UP(G(g));A(CYL(.006,.006,.3,8),0xffffff,o,[0,.15,0],null,.002);const d=A(CYL(.09,.09,.025,28),0xff6ab0,o,[0,.38,0],[PI/2,0,0],.003);
   for(let i=1;i<4;i++)A(TOR(i*.022,.007),0xffffff,d,[0,.014,0],[PI/2,0,0],0)}},
 {n:'Éventail',s:'main',u:'fan',b:g=>{const sh=new THREE.Shape();sh.moveTo(0,0);sh.absarc(0,0,.2,PI*.15,PI*.85,false);sh.lineTo(0,0);const ge=new THREE.ShapeGeometry(sh,16);
   A(ge,0xd23b4b,g,[0,0,0],[0,PI/2,0],.002,{ds:true});for(let i=0;i<7;i++){const a=PI*.15+i/6*PI*.7;A(new THREE.BoxGeometry(.004,.2,.004),0x3a2a1a,g,[0,Math.sin(a)*.1,Math.cos(a)*-.1*0],[a-PI/2,0,0],0).position.set(0,Math.sin(a)*.1,-Math.cos(a)*.1)}}},
 {n:'Livre',s:'main',u:'read',b:g=>{A(new THREE.BoxGeometry(.14,.19,.03),0x3a5a9a,g,[0,.06,.04],[0,0,0],.002);A(new THREE.BoxGeometry(.13,.18,.024),0xfbf6ee,g,[.004,.06,.04],null,0);A(new THREE.BoxGeometry(.02,.04,.032),GOLD,g,[-.05,.1,.04],null,0)}},
 {n:'Tasse de café',s:'main',u:'drink',b:g=>{A(CYL(.035,.03,.07,16),0xffffff,g,[0,.03,.03],null,.002);A(CYL(.032,.032,.004,16),0x5a3a2a,g,[0,.064,.03],null,0);A(TOR(.018,.006,PI),0xffffff,g,[.035,.03,.03],[0,0,-PI/2],0)},
   f:(g,dt,t)=>{const v=new V3();if(Math.random()<.2){wp(g,v);PN.emit(v.x,v.y+.1,v.z,rnd(-.03,.03),.15,rnd(-.03,.03),{c:0xf4f2f8,s:.07,life:1.2,gr:2,sw:.05})}}},
 {n:'Ballon',s:'main',u:'let',b:g=>{const o=UP(G(g));o.name='bo';A(CYL(.002,.002,.7,4),0xffffff,o,[0,.35,0],null,0);const b=A(SPH(.11,18,14),0xff4a6a,o,[0,.8,0],null,.003,{spec:1});b.scale.y=1.15;A(new THREE.ConeGeometry(.015,.03,8),0xff4a6a,b,[0,-.105,0],[PI,0,0],0)},
   f:(g,dt,t)=>{const o=g.getObjectByName('bo');if(o)o.rotation.z=Math.sin(t*1.5)*.15}},
 {n:'Lanterne',s:'main',u:'raise',b:g=>{A(TOR(.025,.004),0x2a2733,g,[0,0,0],[0,PI/2,0],0);const L=G(g,[0,-.1,0]);A(CYL(.042,.042,.012,6),0x2a2733,L,[0,.05,0],null,0);A(CYL(.035,.035,.09,6),0xffd06a,L,[0,0,0],null,.002,{defs:['GLOW']});A(CYL(.04,.03,.015,6),0x2a2733,L,[0,-.05,0],null,0)},
   f:(g,dt,t)=>{const v=new V3();if(Math.random()<.25){wp(g,v);PA.emit(v.x+rnd(-.3,.3),v.y+rnd(-.3,.3),v.z+rnd(-.3,.3),0,.1,0,{c:0xfff07a,s:.05,life:1.2,sw:.2})}}},
 {n:'Bouquet',s:'main',u:'offer',b:g=>{const o=UP(G(g));A(new THREE.ConeGeometry(.06,.18,12,1,true),0xfbf6ee,o,[0,.06,0],[PI,0,0],.002,{ds:true});
   for(let i=0;i<7;i++){const a=i/7*TAU,r=i?.035:0;A(SPH(.028,10,8),[0xff6a9a,0xffd84a,0xffffff,0xb98aff][i%4],o,[Math.cos(a)*r,.17+(i?0:.02),Math.sin(a)*r],null,.0015)}},
   x:g=>{const v=new V3();wp(g,v);for(let i=0;i<12;i++)PN.emit(v.x,v.y+.2,v.z,rnd(-.4,.4),rnd(.3,.8),rnd(-.4,.4),{c:0xff8ac0,s:.08,life:1.5,h:3,g:.6,sw:.3})}},
 {n:'Appareil photo',s:'main',u:'photo',b:g=>{A(new THREE.BoxGeometry(.12,.075,.05),0x2a2733,g,[0,.03,.02],null,.002);A(CYL(.025,.028,.04,16),0x3a3a4a,g,[0,.03,.06],[PI/2,0,0],.002);A(CYL(.018,.018,.004,16),0x7fb8ff,g,[0,.03,.081],[PI/2,0,0],0,{spec:1});A(new THREE.BoxGeometry(.025,.012,.02),0xf4f2f0,g,[.035,.072,.02],null,0)},
   x:g=>{const v=new V3();wp(g,v);PA.burst(v.x,v.y,v.z,1,0,{c:0xffffff,s:1.2,life:.18});flash()}},
 {n:'Cornet de glace',s:'main',u:'eat',b:g=>{const o=UP(G(g));A(new THREE.ConeGeometry(.035,.12,12),0xd8a05a,o,[0,.05,0],[PI,0,0],.002);A(SPH(.038),0xffb7c9,o,[0,.13,0],null,.002);A(SPH(.034),0xfff1d6,o,[0,.18,0],null,.002);A(SPH(.008),0xd23b4b,o,[0,.215,0],null,0)}},
 {n:'Sceptre étoile',s:'main',u:'cast',b:g=>{const o=UP(G(g));A(CYL(.01,.012,.7,10),GOLD,o,[0,.2,0],null,.002,{spec:1});A(starGeo(.07,.03,5,.012),0xffe27a,o,[0,.6,-.006],null,.002,{defs:['GLOW']});A(SPH(.02),0x7fd8ff,o,[0,.6,.01],null,0,{defs:['GLOW']});G(o,[0,.6,0]).name='tip'},
   f:(g,dt,t)=>{const v=new V3();if(Math.random()<.4){wp(g.getObjectByName('tip'),v);const a=t*4;PA.emit(v.x+Math.cos(a)*.1,v.y,v.z+Math.sin(a)*.1,0,.05,0,{c:0xfff2a0,s:.05,life:.6,h:1})}},
   x:g=>{const v=new V3();wp(g.getObjectByName('tip'),v);PA.burst(v.x,v.y,v.z,50,2.5,{c:()=>Math.random()<.5?0xffe27a:0x7fd8ff,s:.08,life:1.2,h:1,dr:1.5})}},
 {n:'Boule de cristal',s:'main',u:'raise',b:g=>{A(CYL(.04,.05,.03,6),GOLD,g,[0,.02,.04],null,.002);A(SPH(.06,20,16),0xb98aff,g,[0,.09,.04],null,.002,{defs:['CRYSTAL'],spec:1})},
   f:(g,dt,t,st)=>{const v=new V3();if(st.useHold==='raise'&&Math.random()<.6){wp(g,v);PA.emit(v.x+rnd(-.08,.08),v.y+.1,v.z+rnd(-.08,.08),0,.4,0,{c:0xd0a8ff,s:.06,life:.8,h:1})}}},
 {n:'Nounours',s:'main',u:'hug',b:g=>{const c=0xb07a4a,t=G(g,[0,.02,.06]);A(SPH(.06),c,t,[0,0,0],null,.002);A(SPH(.045),c,t,[0,.085,0],null,.002);[-1,1].forEach(s=>{A(SPH(.018),c,t,[s*.035,.12,0],null,.0015);A(SPH(.02),c,t,[s*.055,.01,.01],null,.0015);A(SPH(.022),c,t,[s*.03,-.055,.02],null,.0015);A(SPH(.006),0x1a1424,t,[s*.016,.095,.04],null,0)});A(SPH(.016),0xe8c8a0,t,[0,.075,.04],null,0)}},
 {n:'Micro',s:'main',u:'sing',b:g=>{const o=UP(G(g));A(CYL(.012,.016,.16,10),0x2a2733,o,[0,.06,0],null,.002);A(SPH(.03,14,10),0xb8bcc8,o,[0,.16,0],null,.002,{spec:1});G(o,[0,.17,0]).name='tip'},
   x:g=>{const v=new V3();wp(g.getObjectByName('tip'),v);for(let i=0;i<8;i++)PA.emit(v.x,v.y+.05,v.z,rnd(-.3,.3),rnd(.3,.6),rnd(-.3,.3),{c:hueC(Math.random()),s:.08,life:1.4,h:1,sw:.3})}},
 {n:'Bulles',s:'main',u:'blow',b:g=>{const o=UP(G(g));A(CYL(.004,.004,.18,6),0xff6ab0,o,[0,.09,0],null,0);A(TOR(.03,.004),0xff6ab0,o,[0,.21,0],[0,0,0],0);G(o,[0,.21,0]).name='tip'},
   x:g=>{const v=new V3();wp(g.getObjectByName('tip'),v);for(let i=0;i<14;i++)PN.emit(v.x,v.y,v.z,rnd(-.4,.4),rnd(.1,.5),rnd(.1,.9),{c:hueC(Math.random()),s:rnd(.06,.14),life:2.5,h:4,sw:.15,dr:.8})}},
 /* ---- aura ---- */
 {n:'Étoiles filantes',s:'aura',b:()=>{},f:(()=>{return (g,dt,t)=>{const v=new V3();wp(pel,v);for(let i=0;i<2;i++){const a=t*2.5+i*PI;PA.emit(v.x+Math.cos(a)*.5,v.y+.2+Math.sin(t*1.3+i)*.3,v.z+Math.sin(a)*.5,0,0,0,{c:i?0xfff2a0:0x9fd8ff,s:.07,life:.5,h:1})}}})()},
 {n:'Cœurs flottants',s:'aura',b:()=>{},f:auraEmit(4,v=>PN.emit(v.x+rnd(-.4,.4),v.y+rnd(-.2,.5),v.z+rnd(-.4,.4),0,rnd(.3,.5),0,{c:Math.random()<.5?0xff5a9a:0xff9ac8,s:rnd(.07,.11),life:1.8,h:2,sw:.25}))},
 {n:'Pétales de sakura',s:'aura',b:()=>{},f:auraEmit(7,v=>PN.emit(v.x+rnd(-1.2,1.2),v.y+rnd(.8,1.5),v.z+rnd(-1.2,1.2),rnd(-.1,.1),-rnd(.2,.35),0,{c:Math.random()<.6?0xffb7d0:0xffe0ec,s:rnd(.06,.09),life:3,h:3,sw:.5}))},
 {n:'Lucioles',s:'aura',b:()=>{},f:auraEmit(4,v=>PA.emit(v.x+rnd(-.9,.9),v.y+rnd(-.6,.8),v.z+rnd(-.9,.9),rnd(-.1,.1),rnd(-.05,.1),rnd(-.1,.1),{c:0xd8ff6a,s:.06,life:2.5,sw:.4}))},
 {n:'Bulles de savon',s:'aura',b:()=>{},f:auraEmit(3,v=>PN.emit(v.x+rnd(-.5,.5),v.y-rnd(.3,.8),v.z+rnd(-.5,.5),0,rnd(.2,.4),0,{c:hueC(Math.random()),s:rnd(.08,.15),life:3,h:4,sw:.2}))},
 {n:'Nuage de pluie',s:'aura',b:g=>{const c=G(g,[0,2.15,0]);c.name='cl';[[0,0,0,.16],[.14,-.02,0,.12],[-.14,-.02,.02,.12],[.05,.06,-.04,.12],[-.06,.05,.05,.1]].forEach(([x,y,z,r])=>A(SPH(r,14,10),0xdfe3ee,c,[x,y,z],null,.003,{bias:.3}))},
   f:(g,dt,t)=>{const c=g.getObjectByName('cl');c.position.y=2.15+Math.sin(t*1.4)*.03;const v=new V3();wp(c,v);for(let i=0;i<2;i++)PN.emit(v.x+rnd(-.2,.2),v.y-.1,v.z+rnd(-.12,.12),0,-3,0,{c:0x7fb8ff,s:.035,life:.6})}},
 {n:'Flocons',s:'aura',b:()=>{},f:auraEmit(6,v=>PN.emit(v.x+rnd(-1.3,1.3),v.y+rnd(.9,1.6),v.z+rnd(-1.3,1.3),0,-rnd(.2,.4),0,{c:0xffffff,s:rnd(.06,.1),life:3.5,h:5,sw:.3}))},
 {n:'Notes de musique',s:'aura',b:()=>{},f:auraEmit(3,v=>PA.emit(v.x+rnd(-.4,.4),v.y+rnd(0,.6),v.z+rnd(-.4,.4),0,.35,0,{c:hueC(Math.random()),s:.08,life:1.6,h:1,sw:.3}))},
 {n:'Anneaux d’énergie',s:'aura',b:g=>{for(let i=0;i<3;i++){const r=new THREE.Mesh(TOR(.45+i*.05,.006,TAU,48),new THREE.MeshBasicMaterial({color:[0x7fd8ff,0xb98aff,0xffe27a][i],transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false}));r.userData.i=i;g.add(r)}},
   f:(g,dt,t)=>g.children.forEach(r=>{const i=r.userData.i;r.position.y=.9+Math.sin(t*1.5+i*2)*.5;r.rotation.x=PI/2+Math.sin(t+i)*.2})},
];
/* ---- equip ---- */
const SLOTS=['tete','visage','cou','dos','main','aura'];
const SLOTN={tete:'Tête',visage:'Visage',cou:'Cou',dos:'Dos',main:'Main',aura:'Aura'};
const SLOTA={tete:()=>AN.head,visage:()=>AN.face,cou:()=>AN.neck,dos:()=>AN.back,main:()=>AN.handR,aura:()=>AN.root};
const EQ={};
function equip(i){const a=ACC[i];if(!a)return false;/* v219 : accessoire ajouté par un fichier chargé plus tard (bouteilles de plongée) : remis par retour.js */const s=a.s;if(EQ[s]&&EQ[s].i===i){unequip(s);return false}unequip(s);
  const g=G(SLOTA[s]());a.b(g);EQ[s]={i,g};return true}
function unequip(s){if(!EQ[s])return;EQ[s].g.parent&&EQ[s].g.parent.remove(EQ[s].g);delete EQ[s];if(s==='main'){heldUse=null}}
const heldItem=()=>EQ.main?ACC[EQ.main.i]:null;

/* ---- camera flash for the photo item ---- */
const flashEl=document.getElementById('flash');
function flash(){flashEl.style.transition='none';flashEl.style.opacity=.9;requestAnimationFrame(()=>{flashEl.style.transition='opacity .5s';flashEl.style.opacity=0})}

/* ---- world props you can pick up and throw ---- */
const PROPS=[];
function addProp(kind,x,z){const g=G(S,[x,0,z]);let r=.15,b=.3,mass=1;
  if(kind==='ball'){r=.17;b=.75;mass=.4;const s=A(SPH(.17,24,16),0xffffff,g,[0,0,0],null,.004,{});for(let i=0;i<6;i++){const seg=new THREE.Mesh(new THREE.SphereGeometry(.172,12,12,i/6*TAU,TAU/12),Mt([0xff5a5a,0x3a8ae0,0xffd84a][i%3]));s.add(seg)}}
  else if(kind==='crate'){r=.18;b=.15;mass=2;A(new THREE.BoxGeometry(.34,.34,.34),0xc8935a,g,null,null,.004);[-1,1].forEach(s=>A(new THREE.BoxGeometry(.36,.05,.05),0x8a5a3a,g,[0,s*.12,.16],null,0));A(new THREE.BoxGeometry(.05,.3,.05),0x8a5a3a,g,[0,0,.16],[0,0,.78],0)}
  else if(kind==='melon'){r=.16;b=.2;mass=1.5;const s=A(SPH(.16,24,16),0x3a8a3a,g,null,null,.004);s.scale.set(1.15,1,1);for(let i=0;i<8;i++)s.add(new THREE.Mesh(new THREE.SphereGeometry(.161,8,16,i/8*TAU,.12),Mt(0x6ac06a)))}
  else if(kind==='pumpkin'){r=.16;b=.2;mass=1.5;for(let i=0;i<6;i++){const a=i/6*TAU;A(SPH(.1,14,12),0xff8a2a,g,[Math.cos(a)*.07,0,Math.sin(a)*.07],null,.003).scale.set(.8,1.1,.8)}A(CYL(.015,.02,.06,8),0x4a6a2a,g,[0,.12,0],null,.002)}
  g.position.y=r;const p={g,kind,r,b,mass,vel:new V3(),held:false,spin:new V3()};g.children.forEach(m=>m.userData.prop=p);PROPS.push(p);SHOOT.push(...g.children.filter(m=>m.isMesh));return p}
addProp('ball',3,-6.5);addProp('crate',-6.5,4.2);addProp('melon',6.2,-3.2);addProp('pumpkin',-4,7);addProp('ball',-7.5,-2.5);addProp('crate',-1.5,-8.8);
let carried=null;
function nearestProp(pos,maxd=1.1){let best=null,bd=maxd;PROPS.forEach(p=>{if(p.held)return;const d=Math.hypot(p.g.position.x-pos.x,p.g.position.z-pos.z);if(d<bd){bd=d;best=p}});return best}
function pickUp(p){carried=p;p.held=true;AN.carry.add(p.g);p.g.position.set(0,0,0);p.g.rotation.set(0,0,0);p.vel.set(0,0,0)}
function throwProp(dirv,power=1){const p=carried;if(!p)return;carried=null;const v=new V3();p.g.getWorldPosition(v);S.add(p.g);p.g.position.copy(v);p.held=false;
  p.vel.copy(dirv).multiplyScalar(5.5*power/Math.sqrt(p.mass)).add(new V3(0,3.2*power/Math.sqrt(p.mass),0));p.spin.set(rnd(-6,6),rnd(-3,3),rnd(-6,6))}
function updateProps(dt){PROPS.forEach(p=>{if(p.held)return;const g=p.g;if(p.vel.lengthSq()<1e-5&&g.position.y<=p.r+.001)return;
  p.vel.y-=12*dt;g.position.addScaledVector(p.vel,dt);g.rotation.x+=p.spin.x*dt;g.rotation.z+=p.spin.z*dt;
  if(g.position.y<p.r){g.position.y=p.r;if(Math.abs(p.vel.y)>.6){p.vel.y=-p.vel.y*p.b;PA.burst(g.position.x,.05,g.position.z,4,.6,{c:0xfff6e0,s:.05,life:.3})}else p.vel.y=0;p.vel.x*=.8;p.vel.z*=.8;p.spin.multiplyScalar(.7);if(p.vel.lengthSq()<.004){p.vel.set(0,0,0);p.spin.set(0,0,0)}}
  const d=Math.hypot(g.position.x,g.position.z);if(d>140){const k=140/d;g.position.x*=k;g.position.z*=k;p.vel.x*=-.5;p.vel.z*=-.5}
  if(d<1.5+p.r&&g.position.y<.45+p.r){const k=(1.5+p.r)/d;g.position.x*=k;g.position.z*=k;const n=new V3(g.position.x,0,g.position.z).normalize();const vn=p.vel.dot(n);if(vn<0)p.vel.addScaledVector(n,-vn*(1+p.b))}})}

/* ---- shooting gallery ---- */
const TG=[],BAL=[],CANS=[],BALC=fairW(-12.5,-7);
{const tc=document.createElement('canvas');tc.width=tc.height=256;const x=tc.getContext('2d');
 [['#ffffff',124],['#d23b4b',100],['#ffffff',76],['#d23b4b',52],['#ffd84a',28]].forEach(([c,r])=>{x.fillStyle=c;x.beginPath();x.arc(128,128,r,0,7);x.fill()});
 x.strokeStyle='#1f1a2b';x.lineWidth=4;x.beginPath();x.arc(128,128,124,0,7);x.stroke();
 const tt=new THREE.CanvasTexture(tc);
 for(let i=0;i<5;i++){const w0=fairW(-16.3,-4.4-i*1.2),x0=w0.x,z0=w0.z;const st=G(S,[x0,0,z0]);st.rotation.y=FAIRRY+PI/2+(i-2)*.06;
   E(new THREE.CylinderGeometry(.04,.05,1.1,8),tE(0x6b4a3a),st,[0,.55,0]);const pv=G(st,[0,1.1,0]);
   const bd=new THREE.Mesh(new THREE.CylinderGeometry(.32,.32,.04,32),[tE(0xffffff),new THREE.MeshBasicMaterial({map:tt}),tE(0xffffff)]);bd.rotation.x=PI/2;bd.position.y=.32;bd.castShadow=true;pv.add(bd);
   bd.userData.target={pv,down:0,t:0};SHOOT.push(bd);TG.push(bd)}}
for(let i=0;i<4;i++){const b=G(S);const m=A(SPH(.16,18,14),[0xff4a6a,0x3a8ae0,0xffd84a,0x6ac06a][i],b,null,null,.004,{spec:1});m.scale.y=1.15;A(CYL(.002,.002,.6,4),0xffffff,b,[0,-.48,0],null,0);
  b.userData={a:i/4*TAU,h:2.2+i*.25,dead:0};m.userData.balloon=b;SHOOT.push(m);BAL.push(b)}
const CANP=[[-.24,0],[0,0],[.24,0],[-.12,1],[.12,1],[0,2]];for(let i=0;i<6;i++){const cw=fairW(-15.6,-11.4+CANP[i][0]),c=G(S,[cw.x,.98+CANP[i][1]*.115,cw.z]);const m=A(CYL(.04,.04,.11,14),[0xd23b4b,0x3a6ad8][i%2],c,null,null,.002,{spec:.6});
  A(CYL(.041,.041,.012,14),0xd8dde6,c,[0,.05,0],null,0);c.userData={home:c.position.clone(),vel:new V3(),spin:new V3(),dead:0};m.userData.can=c;SHOOT.push(m);CANS.push(c)}
const GAME={score:0,ammo:20,max:20,reload:0,hits:0};
const ray=new THREE.Raycaster();const BBS=[];
const bbGeo=SPH(.012,8,6),bbMat=new THREE.MeshBasicMaterial({color:0xffe066});
function fire(from,dirv,spd=45){if(GAME.reload>0||GAME.ammo<=0)return false;GAME.ammo--;
  ray.set(C.position,dirv);ray.far=60;const hits=ray.intersectObjects(SHOOT,false).filter(h=>{const u=h.object.userData;return !(u.prop&&u.prop.held)&&!(u.balloon&&u.balloon.userData.dead>0)&&!(u.can&&u.can.userData.dead>0)&&!(u.word&&!u.word.alive)});
  const h=hits[0];const to=h?h.point.clone():C.position.clone().addScaledVector(dirv,40);
  const m=new THREE.Mesh(bbGeo,bbMat);m.position.copy(from);S.add(m);const dist=from.distanceTo(to);BBS.push({m,from:from.clone(),to,t:0,dur:Math.max(.03,dist/spd),h,dir:dirv.clone()});
  PA.burst(from.x,from.y,from.z,6,.8,{c:0xfff0a0,s:.05,life:.15});if(GAME.ammo===0)GAME.reload=1.3;return true}
function impact(b){const h=b.h;const p=b.to;PA.burst(p.x,p.y,p.z,10,1.4,{c:0xffe066,s:.04,life:.3,g:4});if(!h)return null;const u=h.object.userData;
  if(u.word)return typeof boothHit==='function'?boothHit(u.word,p):null;
  if(u.target){const tg=u.target;if(tg.down>0)return null;const loc=h.object.worldToLocal(p.clone());const r=Math.hypot(loc.x,loc.z)/.32;const pts=r<.23?50:r<.42?25:r<.61?10:r<.8?5:2;
    tg.down=1;tg.t=0;GAME.score+=pts;GAME.hits++;addPts(Math.max(1,Math.round(pts/5)));PA.burst(p.x,p.y,p.z,pts>=25?30:14,2,{c:()=>hueC(Math.random()),s:.07,life:.8,h:1,g:2});return '+'+pts}
  if(u.balloon){const b2=u.balloon;b2.userData.dead=4;b2.visible=false;GAME.score+=15;GAME.hits++;addPts(3);PN.burst(p.x,p.y,p.z,18,2.2,{c:h.object.material.uniforms.uCol.value.getHex(),s:.07,life:.6,g:3,h:3});return '+15'}
  if(u.can){const c=u.can;c.userData.vel.copy(b.dir).multiplyScalar(3).add(new V3(0,2.5,0));c.userData.spin.set(rnd(-10,10),0,rnd(-10,10));c.userData.dead=5;GAME.score+=10;GAME.hits++;addPts(2);return '+10'}
  if(u.prop){u.prop.vel.addScaledVector(b.dir,2.5/u.prop.mass).add(new V3(0,1.2,0));u.prop.spin.set(rnd(-4,4),0,rnd(-4,4));return null}
  return null}
function updateGallery(dt,t){
  TG.forEach(bd=>{const tg=bd.userData.target;if(tg.down){tg.t+=dt;tg.pv.rotation.x=-Math.min(1,tg.t*6)*PI/2;if(tg.t>2.5){tg.down=0}}else tg.pv.rotation.x=lerp(tg.pv.rotation.x,0,dt*5)});
  BAL.forEach(b=>{const u=b.userData;if(u.dead>0){u.dead-=dt;if(u.dead<=0){b.visible=true}}const a=u.a+t*.15;b.position.set(BALC.x+Math.cos(a)*2.2,u.h+.6+Math.sin(t*1.2+u.a)*.15,BALC.z+Math.sin(a)*2.2);b.rotation.z=Math.sin(t+u.a)*.1});
  CANS.forEach(c=>{const u=c.userData;if(u.dead>0){u.dead-=dt;u.vel.y-=12*dt;c.position.addScaledVector(u.vel,dt);c.rotation.x+=u.spin.x*dt;c.rotation.z+=u.spin.z*dt;if(c.position.y<.06){c.position.y=.06;u.vel.multiplyScalar(.4);u.vel.y=Math.abs(u.vel.y)*.3}
    if(u.dead<=0){c.position.copy(u.home);c.rotation.set(0,0,0);u.vel.set(0,0,0);PA.burst(c.position.x,c.position.y,c.position.z,8,.8,{c:0xffffff,s:.05,life:.4,h:1})}}});
  for(let i=BBS.length-1;i>=0;i--){const b=BBS[i];b.t+=dt;const u=Math.min(1,b.t/b.dur);b.m.position.lerpVectors(b.from,b.to,u);
    if(Math.random()<.6)PA.emit(b.m.position.x,b.m.position.y,b.m.position.z,0,0,0,{c:0xfff0a0,s:.025,life:.15});
    if(u>=1){S.remove(b.m);const txt=impact(b);if(txt)popText(txt,b.to);BBS.splice(i,1)}}
  if(GAME.reload>0){GAME.reload-=dt;if(GAME.reload<=0){GAME.reload=0;GAME.ammo=GAME.max}}}
const popEl=document.getElementById('pops');
function popText(txt,p){const v=p.clone().project(C);if(v.z>1)return;const d=document.createElement('div');d.className='pop';d.textContent=txt;
  d.style.left=((v.x*.5+.5)*100)+'%';d.style.top=((-v.y*.5+.5)*100)+'%';popEl.appendChild(d);setTimeout(()=>d.remove(),900)}
