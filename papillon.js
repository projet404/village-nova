'use strict';
/* tige (antennes) : copie locale de rod() de fair.js, chargé plus tard (un papillon peut être construit avant) */
function papRod(par,a,b,r,mat,ol=.004){const A_=new V3(...a),B_=new V3(...b),L_=A_.distanceTo(B_);const m=FM(CYL(r,r,L_,10),mat,par,null,null,ol);m.position.copy(A_).add(B_).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new V3(0,1,0),B_.clone().sub(A_).normalize());return m}
/* ===== J28 / L6 : les papillons compagnons (ajoutés à la FIN de PETS, après les animaux du zoo)
   3 espèces, 3 formes chacune : chenille (forme 1) → papillon qui vole (forme 2) → papillon magique (forme 3, ailes qui brillent + paillettes).
   Ils vivent dans le « Jardin des papillons » du Village des compagnons (zoo.js), où on les adopte. ===== */
const PAPS=[
 {n:'Morpho bleu',p:450,w1:'#2f7bff',w2:'#5ad8ff',edge:'#14204a',dots:'#ffffff',cat:0x6ac85a,cat2:0x2f8a4a,magic:0x9ae8ff,forms:['Chenille bleue','Morpho bleu','Morpho céleste']},
 {n:'Monarque',p:450,w1:'#ff8a1a',w2:'#ffc04a',edge:'#2a1a1a',dots:'#ffffff',cat:0xf4f0e0,cat2:0x2a2a2a,magic:0xffd23a,forms:['Chenille rayée','Monarque','Monarque doré']},
 {n:'Papillon arc-en-ciel',p:700,w1:'#ff5aa8',w2:'#9a5cff',edge:'#3a1a5a',dots:'#fff6a0',cat:0xff9ad0,cat2:0x9a5cff,magic:0xffffff,rainbow:1,forms:['Chenille arc-en-ciel','Papillon arc-en-ciel','Papillon prisme']}];
/* aile peinte (canvas) : dégradé, bordure foncée, points blancs ; forme haute ou basse */
function papWingTex(D,low,magic){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
  const g=x.createRadialGradient(20,128,10,60,128,240);
  if(D.rainbow){['#ff5a7a','#ffb02e','#ffe04a','#5ad86a','#3a9aff','#9a5cff'].forEach((col,i)=>g.addColorStop(i/5,col))}else{g.addColorStop(0,D.w2);g.addColorStop(.75,D.w1);g.addColorStop(1,D.w1)}
  x.fillStyle=g;x.fillRect(0,0,256,256);
  /* nervures */x.strokeStyle=D.edge;x.globalAlpha=.55;x.lineWidth=5;for(let i=0;i<5;i++){x.beginPath();x.moveTo(8,128);x.quadraticCurveTo(110,128+(i-2)*30,250,128+(i-2)*62);x.stroke()}x.globalAlpha=1;
  /* bord foncé + points */x.lineWidth=34;x.strokeStyle=D.edge;x.strokeRect(0,0,256,256);x.fillStyle=D.dots;for(let i=0;i<9;i++){const a=i/8;x.beginPath();x.arc(236-Math.abs(a-.5)*30,14+a*228,7,0,7);x.fill()}
  if(!low){x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.arc(150,110,22,0,7);x.fill();x.fillStyle=D.edge;x.beginPath();x.arc(150,110,11,0,7);x.fill()}
  if(magic){x.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<40;i++){const px=20+Math.random()*220,py=20+Math.random()*220,r=1+Math.random()*3;x.beginPath();x.arc(px,py,r,0,7);x.fill()}}
  const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
function papWingGeo(low){/* contour d'aile, base au point (0,0), vers +x */const s=new THREE.Shape();
  if(!low){s.moveTo(0,0);s.bezierCurveTo(.12,.32,.5,.5,.62,.36);s.bezierCurveTo(.7,.2,.55,.02,.4,-.05);s.bezierCurveTo(.25,-.1,.08,-.06,0,0)}
  else{s.moveTo(0,0);s.bezierCurveTo(.2,-.04,.45,-.12,.46,-.3);s.bezierCurveTo(.46,-.44,.3,-.48,.18,-.38);s.bezierCurveTo(.08,-.28,.02,-.12,0,0)}
  const g=new THREE.ShapeGeometry(s,16);const p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/.7,.5+p.getY(i)/1.1);
  g.rotateX(-PI/2);/* l'aile est à plat, le « haut » de la forme vers l'avant (+z) */g.scale(.62,1,-.62);return g}
const PAP0=PETS.length;
PAPS.forEach(f=>{PETS.push({n:f.n,k:'pap',size:1,p:f.p,fx:0});FORMS.push(f.forms);ADULT.push({});BABY.push({})});
const papOf=n=>PAP0+PAPS.findIndex(f=>f.n===n);
function papEyes(par,y,z,dx,r){[-1,1].forEach(s=>{const e=G(par,[s*dx,y,z]);FM(SPH(r,14,10),PLAIN(0x1a1424),e,null,null,0);const h=new THREE.Mesh(SPH(r*.38,8,6),LIT(0xffffff));h.position.set(-s*r*.25,r*.35,r*.75);e.add(h);
  const h2=new THREE.Mesh(SPH(r*.18,6,5),LIT(0xffffff));h2.position.set(s*r*.3,-r*.3,r*.8);e.add(h2)})}
{const _b=buildPetModel;buildPetModel=function(i,st){const D=PAPS[i-PAP0];if(!D)return _b(i,st);
  const root=G(null),sk=G(root),body=G(sk);sk.scale.setScalar([1,1,1.25][st]);
  const P={D:Object.assign({},PETS[i]),idx:i,form:FORMS[i][st],st,root,sk,legs:[],wings:[],ears:[],phase:0,spd:0,yaw:0,trick:0,y:0,vy:0,sway:new THREE.Vector2(),swv:new THREE.Vector2(),fx:[],drawFace(){},glb:{anim:{}},acts:{},fly:st>0};
  P.model=body;
  if(st===0){/* ---- chenille : 6 anneaux qui ondulent, grosse tête, antennes ---- */
    const segs=[];for(let k=0;k<6;k++){const r=.075-k*.004,sg=G(body,[0,r,-k*.105]);const m=FM(SPH(r,16,12),PLAIN(k%2?D.cat2:D.cat),sg,null,null,.004);m.scale.set(1,.95,1.1);
      if(k>0)[-1,1].forEach(s=>FM(SPH(.018,6,5),PLAIN(D.cat2),sg,[s*r*.7,-r*.75,0],null,0));segs.push(sg)}
    const hd=G(body,[0,.1,.09]);FM(SPH(.095,18,14),PLAIN(D.cat),hd,null,null,.005);papEyes(hd,.02,.075,.042,.026);
    [-1,1].forEach(s=>{FM(SPH(.016,6,5),PLAIN(0xff8aa8),hd,[s*.06,-.02,.07],null,0);papRod(hd,[s*.03,.08,.02],[s*.06,.17,.06],.006,PLAIN(0x2a2733),0);FM(SPH(.018,8,6),PLAIN(D.cat2),hd,[s*.06,.17,.06],null,0)});
    P.anim=(dt,t,P_,happy)=>{const sp=P_.spd;P_.phase+=dt*(2+sp*9);segs.forEach((s,k)=>{s.position.y=(.075-k*.004)+Math.max(0,Math.sin(P_.phase-k*.9))*.05*(sp>.1?1:.25);s.position.x=Math.sin(P_.phase*.5-k*.6)*.012});
      hd.position.y=.1+Math.max(0,Math.sin(P_.phase+.9))*.03*(sp>.1?1:.3);hd.rotation.z=happy?Math.sin(t*8)*.25:0;body.position.y=happy&&sp<.25?Math.abs(Math.sin(t*7))*.08:0};
    return P}
  /* ---- papillon : corps (thorax + abdomen), tête aux grands yeux, antennes, 4 ailes peintes qui battent ---- */
  const magic=st===2;const ws=magic?1.3:1;sk.scale.setScalar(magic?1.45:1.2);
  const bodyC=magic?D.magic:0x2a2238;
  const th=FM(new THREE.CapsuleGeometry(.045,.07,6,12),PLAIN(bodyC),body,[0,0,.0],[PI/2,0,0],.004);
  const ab=FM(new THREE.CapsuleGeometry(.035,.16,6,12),PLAIN(bodyC),body,[0,-.005,-.14],[PI/2+.08,0,0],.004);
  const hd=G(body,[0,.015,.09]);FM(SPH(.06,16,12),PLAIN(bodyC),hd,null,null,.004);papEyes(hd,.01,.045,.03,.022);FM(SPH(.012,6,5),PLAIN(0xff8aa8),hd,[0,-.025,.055],null,0);
  const ant=[];[-1,1].forEach(s=>{const a=G(hd,[s*.02,.045,.02]);papRod(a,[0,0,0],[s*.05,.14,.07],.005,PLAIN(0x1a1424),0);FM(SPH(.016,8,6),magic?LIT(D.magic):PLAIN(0x1a1424),a,[s*.05,.14,.07],null,0);ant.push(a)});
  const mk=(low)=>{const m=new THREE.MeshToonMaterial({map:papWingTex(D,low,magic),gradientMap:grad,side:THREE.DoubleSide,transparent:true});if(magic){m.emissive=new THREE.Color(D.magic);m.emissiveIntensity=.25}return m};
  const mU=mk(false),mL=mk(true),gU=papWingGeo(false),gL=papWingGeo(true);
  [-1,1].forEach(s=>{const w=G(body,[s*.03,.03,.0]);/* pivot le long du corps */
    const u=new THREE.Mesh(gU,mU);u.scale.set(s*ws,1,ws);u.position.z=.02;w.add(u);const l=new THREE.Mesh(gL,mL);l.scale.set(s*ws,1,ws);l.position.z=-.02;w.add(l);
    P.wings.push({g:w,s})});
  const wl=[];if(magic){/* petites étoiles qui tournent autour */for(let k=0;k<3;k++){const st_=new THREE.Mesh(new THREE.OctahedronGeometry(.03,0),LIT(D.rainbow?0xffffff:D.magic));body.add(st_);wl.push(st_)}}
  const wp_=new V3();
  P.anim=(dt,t,P_,happy)=>{const sp=P_.spd;const f=(sp>.3?17:happy?14:8);P_.phase+=dt*f;const a=Math.sin(P_.phase);
    P_.wings.forEach(w=>{w.g.rotation.z=w.s*(.15+a*.95)});
    body.rotation.x=-.15-clamp(sp/4,0,1)*.25;body.position.y=Math.sin(P_.phase*.5)*.03+(happy&&sp<.25?Math.abs(Math.sin(t*5))*.12:0);body.rotation.z=Math.sin(t*1.3)*.12;
    ant.forEach((g,k)=>g.rotation.x=Math.sin(t*3+k)*.15);
    if(magic){if(D.rainbow){const c=new THREE.Color().setHSL((t*.15)%1,.8,.6);mU.emissive.copy(c);mL.emissive.copy(c)}else{mU.emissiveIntensity=mL.emissiveIntensity=.2+Math.sin(t*3)*.12}
      wl.forEach((s,k)=>{const b=t*2+k*TAU/3;s.position.set(Math.cos(b)*.35,.05+Math.sin(t*3+k)*.08,Math.sin(b)*.35);s.rotation.y=t*4});
      if(root.parent&&Math.random()<.35){body.getWorldPosition(wp_);PA.emit(wp_.x+rnd(-.25,.25),wp_.y+rnd(-.1,.1),wp_.z+rnd(-.25,.25),0,-.1,0,{c:D.rainbow?hueC(Math.random()):D.magic,s:.035,life:.9,h:1})}}};
  return P}}
