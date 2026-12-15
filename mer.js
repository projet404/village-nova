'use strict';
/* ===== mer.js : nager dans la mer, naviguer avec les voiliers du port, sauter les obstacles à cheval ===== */

/* ---------- nager dans la mer ---------- */
/* au-delà de l'eau jusqu'aux genoux, on nage (game.js appelle inSea, comme inPool pour la piscine) */
const SEA={y:.18,on:false};
function inSea(x,z){return typeof BEACH!=='undefined'&&!RIDE.on&&!(typeof SAIL!=='undefined'&&SAIL.on)&&z>BEACH.z0-2&&z<BEACH.z1+2&&x>BEACH.shore(z)+4.6&&!onPier(x,z)}
function onPier(x,z){const P=BEACH.pier;return Math.abs(z-P.z)<P.w/2+.2&&x>P.x0&&x<P.x1}
{const _sg=swimGround;swimGround=function(moving,dt){const y=_sg(moving,dt);SEA.on=pl.position.x>130;return SEA.on?y+(SEA.y-PL0.y):y}}
/* éclaboussures et petites vagues autour de la nageuse */
VILLAGE.anim.push(t=>{if(!SWIM.on||!SEA.on||SWIM.under)return;if(Math.random()<.15)PN.emit(pl.position.x+rnd(-.5,.5),SEA.y+.03,pl.position.z+rnd(-.5,.5),0,.15,0,{c:0xffffff,s:.1,life:.8,gr:1})});

/* ---------- voiliers : monter à bord depuis le ponton ou en nageant ---------- */
const SAIL={on:false,b:null,spd:0,yaw:0,ph:0};
const SAILX=[];/* X1 : voiliers des copains en ligne (reseau2.js) */
BEACH.boats.forEach((q,i)=>{q.g=q.hull.parent;q.home=q.g.position.clone();q.sail=q.hull.children.find(o=>o.geometry&&o.geometry.type==='ShapeGeometry');q.yaw=-PI/2;/* avant du bateau = côté -x (le mât est devant la voile) */
  q.g.rotation.y=0;q.i=i});
const boatYaw=q=>q.g.rotation.y-PI/2;
/* O11 : on navigue sur toute la mer, jusqu'à une ligne de bouées rouges et blanches (limite de la carte) */
const SEAL={x1:262,z:244};SEAL.shore=z=>BEACH.shore(clamp(z,BEACH.z0,BEACH.z1))+(Math.abs(z)>BEACH.z1?Math.pow((Math.abs(z)-BEACH.z1)/60,2)*40:0);
SEAL.hill=(x,z,m)=>VILLAGE.hills.some(h=>Math.hypot(x-h.x,z-h.z)<h.r+m);
{const pts=[];for(let z=-SEAL.z;z<=SEAL.z+.1;z+=9)pts.push([SEAL.x1,z]);[-1,1].forEach(k=>{for(let x=SEAL.shore(k*SEAL.z)+8;x<SEAL.x1-4;x+=9)pts.push([x,k*SEAL.z])});
 const P_=pts.filter(([x,z])=>!SEAL.hill(x,z,1)),body=CYL(.45,.55,1.1,10).translate(0,.35,0),band=CYL(.47,.47,.28,10).translate(0,.45,0),top=new THREE.ConeGeometry(.3,.5,8).translate(0,1.1,0);
 const mk=(g,c)=>{const im=new THREE.InstancedMesh(g,new THREE.MeshLambertMaterial({color:c,emissive:c,emissiveIntensity:.25}),P_.length);im.frustumCulled=false;S.add(im);return im};
 const R=mk(body,0xe23a3a),Wb=mk(band,0xffffff),T_=mk(top,0xe23a3a),m4=new THREE.Matrix4();SEAL.n=P_.length;
 const put=t=>{P_.forEach(([x,z],i)=>{m4.makeRotationZ(Math.sin(t*1.3+i*.9)*.09);m4.setPosition(x,SEA.y-.25+Math.sin(t*1.1+i*1.7)*.08,z);[R,Wb,T_].forEach(im=>im.setMatrixAt(i,m4))});[R,Wb,T_].forEach(im=>im.instanceMatrix.needsUpdate=true)};
 put(0);let acc=0;VILLAGE.anim.push(t=>{if(pl.position.x<130||(acc+=1)%3)return;put(t)})}
function sailFree(x,z,me){if(Math.abs(z)>SEAL.z-2||x>SEAL.x1-2.5)return false;if(x<SEAL.shore(z)+7)return false;if(SEAL.hill(x,z,4))return false;const P=BEACH.pier;
  if(Math.abs(z-P.z)<P.w/2+2.2&&x<P.x1+2.5)return false;if(Math.hypot(x-(P.x1+2.5),z-P.z)<4.2)return false;
  for(const q of BEACH.boats)if(q!==me&&!q.taken&&Math.hypot(x-q.g.position.x,z-q.g.position.z)<4.2)return false;
  /* X1 : on ne traverse pas le voilier d'un copain (mais on peut toujours s'en éloigner) */const mp=me&&me.g&&me.g.position;
  for(const b of SAILX){const d1=Math.hypot(x-b.position.x,z-b.position.z);if(d1<4.2&&(!mp||d1<Math.hypot(mp.x-b.position.x,mp.z-b.position.z)))return false}return true}
function sailBegin(q){if(FRIDE.on||FGM.st||RIDE.on)return;closeSheet();if(aiming)setAim(false);if(carried)throwProp(new V3(0,0,0),.1);
  if(SWIM.on){SWIM.on=false;SWIM.under=0;swimLvl=-1.05}
  SAIL.on=true;SAIL.b=q;SAIL.spd=0;SAIL.yaw=boatYaw(q);FRIDE.on='voilier';FAIRLOCK=true;ctxKey='';uiKey='';useHold=null;act={id:'fsail',t:0,dur:1e9,lock:true};
  $('acts').hidden=true;$('fairActs').hidden=false;$('fMain').hidden=true;$('fAlt').hidden=false;$('fAlt').textContent='Plonger';$('fQuit').textContent='Retour au port';$('joy').hidden=false;
  if(pet)pet.root.visible=false;cd=8;cp=.3;cy=SAIL.yaw+PI;toast('Bon vent ! Pousse le joystick pour naviguer. « Plonger » pour sauter à l’eau, « Retour au port » pour rentrer.')}
function sailEnd(dive){const q=SAIL.b;SAIL.on=false;FRIDE.on=null;FAIRLOCK=false;act=null;$('acts').hidden=false;$('fairActs').hidden=true;$('fMain').hidden=false;$('fAlt').hidden=true;$('fQuit').textContent='Quitter';$('joy').hidden=false;cd=3.3;
  if(q&&q.sail)q.sail.rotation.y=0;SAIL.b=null;
  if(dive&&q){/* on saute à l'eau à côté du bateau, qui reste là */const y=boatYaw(q),sx=Math.cos(y),sz=-Math.sin(y);pl.position.set(q.g.position.x+sx*1.8,SEA.y-1,q.g.position.z+sz*1.8);vy=0;
    PN.burst(pl.position.x,SEA.y+.1,pl.position.z,26,2,{c:0xffffff,s:.09,life:.7,g:5});try{SFX.play('splash')}catch(_){}}
  else{if(q){q.g.position.copy(q.home);q.g.rotation.set(0,0,0)}const P=BEACH.pier;pl.position.set(P.x1-3,.51,P.z);yaw=-PI/2;cy=yaw+PI;vy=0}
  if(pet){pet.root.visible=true;pet.root.position.set(BEACH.pier.x0-1,0,BEACH.pier.z+1.5)}ctxKey='';uiKey=''}
{const _re=rideEnd;rideEnd=function(){if(FRIDE.on==='voilier'){sailEnd(false);return}_re()}}
$('fAlt').addEventListener('click',()=>{if(FRIDE.on==='voilier')sailEnd(true)});
FARMPOSE.fsail=(p,t)=>{body.position.y=.01;legs.forEach((l,i)=>{l.h.rotation.set(-1.45,0,(i?1:-1)*.14);l.k.rotation.x=.5});
  ARM_R.sh.rotation.set(-.35,0,-.55);ARM_R.e.rotation.x=-.9;/* main droite sur la barre */ARM_L.sh.rotation.set(-1.1+Math.sin(t*.8)*.08,0,.25);ARM_L.e.rotation.x=-.6;/* main gauche sur l'écoute */
  return SAIL.spd>3?'happy':'normal'};
FAIR.anim.push((dt,t)=>{if(FRIDE.on!=='voilier'||!SAIL.b)return;const q=SAIL.b,g=q.g;
  let ix=jx+((keys.KeyD||keys.ArrowRight)?1:0)-((keys.KeyA||keys.ArrowLeft)?1:0),iy=jy+((keys.KeyW||keys.ArrowUp)?1:0)-((keys.KeyS||keys.ArrowDown)?1:0);const mag=Math.min(1,Math.hypot(ix,iy));
  if(mag>.08){const fx=-Math.sin(cy),fz=-Math.cos(cy),rx=Math.cos(cy),rz=-Math.sin(cy);const ty=Math.atan2(fx*iy+rx*ix,fz*iy+rz*ix);let d=ty-SAIL.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));SAIL.yaw+=clamp(d,-.9*dt,.9*dt);
    if(!drag)cy+=Math.atan2(Math.sin(SAIL.yaw+PI-cy),Math.cos(SAIL.yaw+PI-cy))*dt*.7}
  SAIL.spd=lerp(SAIL.spd,mag>.08?6.5*mag:0,Math.min(1,dt*(mag>.08?.7:1.2)));
  const nx=g.position.x+Math.sin(SAIL.yaw)*SAIL.spd*dt,nz=g.position.z+Math.cos(SAIL.yaw)*SAIL.spd*dt;if(sailFree(nx,nz,q)){g.position.x=nx;g.position.z=nz}else{SAIL.spd*=.5;if((nx>SEAL.x1-4||Math.abs(nz)>SEAL.z-4)&&!(SEAL.tt>t)){SEAL.tt=t+6;toast('Les bouées marquent la limite de la mer : fais demi-tour !')}}
  g.rotation.y=SAIL.yaw+PI/2;if(q.sail)q.sail.rotation.y=lerp(q.sail.rotation.y,.35+.35*Math.min(1,SAIL.spd/4),Math.min(1,dt*2));
  q.hull.rotation.x=Math.sin(t*.7+q.ph*1.3)*.04+Math.min(.12,SAIL.spd*.02);/* le bateau gîte un peu */
  if(SAIL.spd>1&&Math.random()<.7){const bx=g.position.x-Math.sin(SAIL.yaw)*2.2,bz=g.position.z-Math.cos(SAIL.yaw)*2.2;PN.emit(bx+rnd(-.4,.4),SEA.y+.02,bz+rnd(-.4,.4),0,.1,0,{c:0xffffff,s:.14,life:1.2,gr:1.5})}
  g.updateMatrixWorld(true);const v=q.hull.localToWorld(new V3(1.45,.76,.32));pl.position.set(v.x,v.y,v.z);yaw=SAIL.yaw;vy=0;if(!act||act.id!=='fsail')act={id:'fsail',t:0,dur:1e9,lock:true}});
CTXP.push(()=>{if(AREA!=='out'||FRIDE.on||RIDE.on||FGM.st||typeof BEACH==='undefined')return [];const x=pl.position.x,z=pl.position.z;if(x<150)return [];
  const near=BEACH.boats.filter(q=>!q.taken&&Math.hypot(x-q.g.position.x,z-q.g.position.z)<(SWIM.on?3.6:9.5)).sort((a,b)=>Math.hypot(x-a.g.position.x,z-a.g.position.z)-Math.hypot(x-b.g.position.x,z-b.g.position.z))[0];
  if(!near||!(SWIM.on||onPier(x,z)))return [];return [{label:'Naviguer · voilier',prio:7,fn:()=>sailBegin(near)}]});

/* ---------- à cheval : sauter par-dessus les obstacles bas (bancs, clôtures, barrières, haies…) ---------- */
/* la hauteur de chaque obstacle est mesurée une seule fois par des rayons lancés du ciel ; pour aller vite, on ne teste que les objets
   rangés dans la même case d'une grille de 8 m (grille construite une fois, au premier tour à cheval) */
const JUMPH={ray:new THREE.Raycaster(),down:new V3(0,-1,0),grid:null,tmp:new THREE.Mesh(),hits:[]};JUMPH.ray.far=30;
function movingObj(o){while(o){if(o===pl||(pet&&o===pet.root)||HORSES.some(h=>h.root===o)||(o.userData&&o.userData.npc))return true;o=o.parent}return false}
function jumpGrid(){if(JUMPH.grid)return JUMPH.grid;const G_=new Map(),sp=new THREE.Sphere(),m4=new THREE.Matrix4(),CS=8;S.updateMatrixWorld(true);
  const add=(e,c,r)=>{for(let i=Math.floor((c.x-r)/CS);i<=Math.floor((c.x+r)/CS);i++)for(let j=Math.floor((c.z-r)/CS);j<=Math.floor((c.z+r)/CS);j++){const k=i*1000+j;let a=G_.get(k);if(!a)G_.set(k,a=[]);a.push(e)}};
  const walk=o=>{if(o.visible===false||movingObj(o))return;if(o.isMesh&&o.geometry&&o.geometry.attributes.position){const g=o.geometry,mt=o.material;
      if(!(mt&&mt.transparent&&mt.opacity<.5)&&!(mt&&mt.isShaderMaterial)){if(!g.boundingSphere)g.computeBoundingSphere();
        if(o.isInstancedMesh){/* la sphère de la géométrie est agrandie par le découpage en morceaux (nuit5) : on recalcule la vraie */const ls=g.userData.ls||(g.userData.ls=new THREE.Box3().setFromBufferAttribute(g.attributes.position).getBoundingSphere(new THREE.Sphere()));
          for(let i=0;i<o.count;i++){o.getMatrixAt(i,m4);const w=new THREE.Matrix4().multiplyMatrices(o.matrixWorld,m4);sp.copy(ls).applyMatrix4(w);if(sp.radius<25&&sp.center.y-sp.radius<4)add({m:o,w},sp.center,sp.radius)}}
        else{sp.copy(g.boundingSphere).applyMatrix4(o.matrixWorld);if(sp.radius<120&&sp.center.y-sp.radius<4)add({m:o},sp.center,sp.radius)}}}
    for(const c of o.children)walk(c)};
  walk(S);return JUMPH.grid=G_}
/* triangles d'un maillage fixe rangés par cases de 4 m (vu du ciel), construits la première fois qu'on en a besoin */
function triCells(e){if(e.tc)return e.tc;const g=e.m.geometry,P=g.attributes.position,I=g.index,n=I?I.count/3:P.count/3,W=new Float32Array(P.count*3),v=new V3();
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(e.m.matrixWorld);W[i*3]=v.x;W[i*3+1]=v.y;W[i*3+2]=v.z}
  const tc=new Map(),vi=k=>I?I.getX(k):k;for(let t=0;t<n;t++){const a=vi(t*3),b=vi(t*3+1),c=vi(t*3+2);const xs=[W[a*3],W[b*3],W[c*3]],zs=[W[a*3+2],W[b*3+2],W[c*3+2]];
    for(let i=Math.floor(Math.min(...xs)/4);i<=Math.floor(Math.max(...xs)/4);i++)for(let j=Math.floor(Math.min(...zs)/4);j<=Math.floor(Math.max(...zs)/4);j++){const k=i*10000+j;let l=tc.get(k);if(!l)tc.set(k,l=[]);l.push(a,b,c)}}
  e.W=W;return e.tc=tc}
function triH(e,x,z){const l=triCells(e).get(Math.floor(x/4)*10000+Math.floor(z/4));if(!l)return 0;const W=e.W;let h=0;
  for(let k=0;k<l.length;k+=3){const a=l[k]*3,b=l[k+1]*3,c=l[k+2]*3;const x1=W[a],z1=W[a+2],x2=W[b],z2=W[b+2],x3=W[c],z3=W[c+2];const d=(z2-z3)*(x1-x3)+(x3-x2)*(z1-z3);if(Math.abs(d)<1e-9)continue;
    const u=((z2-z3)*(x-x3)+(x3-x2)*(z-z3))/d,v=((z3-z1)*(x-x3)+(x1-x3)*(z-z3))/d,w=1-u-v;if(u<-1e-4||v<-1e-4||w<-1e-4)continue;const y=u*W[a+1]+v*W[b+1]+w*W[c+1];if(y<20&&y>h)h=y}return h}
function obstH(x,z){const a=jumpGrid().get(Math.floor(x/8)*1000+Math.floor(z/8));if(!a)return 0;const R_=JUMPH.ray;R_.set(new V3(x,25,z),JUMPH.down);R_.camera=C;let h=0;const T=JUMPH.tmp;
  for(const e of a){if(e.w){JUMPH.hits.length=0;T.geometry=e.m.geometry;T.material=e.m.material;T.matrixWorld.copy(e.w);T.raycast(R_,JUMPH.hits);for(const r of JUMPH.hits)if(r.point.y<20&&r.point.y>h)h=r.point.y}else h=Math.max(h,triH(e,x,z))}return h}
function colHeight(o){if(o.hgt!=null)return o.hgt;let h=0;const pts=o.t==='c'?[[0,0]]:[[0,0],[o.hx*.6,0],[-o.hx*.6,0],[0,o.hz*.6],[0,-o.hz*.6]];
  for(const [a,b] of pts){const x=o.t==='c'?o.x:o.x+a*o.c+b*o.s,z=o.t==='c'?o.z:o.z-a*o.s+b*o.c;h=Math.max(h,obstH(x,z))}
  return o.hgt=h}
{const _c=collide;collide=function(p,r,area){if(!(RIDE.on&&RIDE.h&&p===RIDE.h.root.position&&RIDE.y>.25))return _c(p,r,area);
  /* en l'air : les obstacles plus bas que les sabots (+ marge) ne gênent pas */const off=[];for(const o of COL){if(o.area!==area)continue;const R_=o.t==='c'?o.r:o.hx+o.hz;if(Math.abs(p.x-o.x)>R_+r+1||Math.abs(p.z-o.z)>R_+r+1)continue;
    if(o.hgt!=null&&o.hgt<RIDE.y+.55){off.push([o,o.area]);o.area='~saut'}}
  try{return _c(p,r,area)}finally{off.forEach(([o,a])=>o.area=a)}}}
VILLAGE.anim.push(()=>{if(!RIDE.on||!RIDE.h)return;const p=RIDE.h.root.position,t0=performance.now();
  for(const o of COL){if(o.area!=='out'||o.hgt!=null)continue;const R_=o.t==='c'?o.r:o.hx+o.hz;if(Math.abs(p.x-o.x)>R_+14||Math.abs(p.z-o.z)>R_+14)continue;colHeight(o);if(performance.now()-t0>4)break}});
/* premier conseil quand on monte à cheval en ville */
{let told=false;VILLAGE.anim.push(()=>{if(told||!RIDE.on||!RIDE.h||!ownHorse(RIDE.h))return;told=true;setTimeout(()=>toast('Astuce : galope puis touche « Saut » pour sauter les bancs, clôtures et barrières !'),2500)})}
/* ===== BD16/BD17 (v215) : eau de la mer plus claire sous l'eau (on voit sa Nova et les baleines au loin) et vue d'en haut (en vol) ;
   bouteilles de plongée (accessoire du dos, à la FIN de ACC) : on reste sous l'eau autant qu'on veut, et plus profond dans la mer. ===== */
ACC.push({n:'Bouteilles de plongée',s:'dos',p:180,b:g=>{[-1,1].forEach(s=>{const c=A(CYL(.042,.042,.26,16),0xf2c230,g,[s*.048,-.01,-.07],null,.003);A(SPH(.042,14,8),0xf2c230,c,[0,.13,0],null,.002);A(SPH(.042,14,8),0xf2c230,c,[0,-.13,0],null,.002);
    A(CYL(.012,.012,.05,8),0x4a4a52,c,[0,.18,0],null,0);A(TOR(.043,.006,TAU,20),0x2a2a30,c,[0,.06,0],[PI/2,0,0],0);A(TOR(.043,.006,TAU,20),0x2a2a30,c,[0,-.07,0],[PI/2,0,0],0)});
  A(new THREE.BoxGeometry(.16,.03,.02),0x2a2a30,g,[0,.07,-.04],null,.002);A(new THREE.BoxGeometry(.16,.03,.02),0x2a2a30,g,[0,-.08,-.04],null,.002);
  A(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new V3(.048,.18,-.07),new V3(.09,.26,-.02),new V3(.11,.2,.06)]),10,.008,6),0x2a2a30,g,null,null,0)}});
const BOUT={i:ACC.length-1,dy:0,said:0};if(typeof ACCP!=='undefined')ACCP[BOUT.i]=150;/* v217 : prix (avant : « undefined pts ») */
function boutOn(){return !!(EQ.dos&&EQ.dos.i===BOUT.i)}
{const _sg=swimGround;swimGround=function(moving,dt){const b=boutOn(),now=performance.now()/1000;if(SWIM.under&&b){SWIM.under=now+8;if(!BOUT.said){BOUT.said=1;toast('🤿 Avec tes bouteilles, tu restes sous l’eau autant que tu veux ! Saut = monter, ⬇️ Descendre = descendre.')}}if(!SWIM.under)BOUT.said=0;
  const y=_sg(moving,dt);/* v217 (BE1) : sous l'eau, on monte et on descend (UWV : -1 monter, +1 descendre ; boutons de fondmarin.js), jamais sous le sable *//* BJ7 (v222) : pareil dans les piscines (uwFloor, fondmarin.js) ; tout en bas, on marche sur le fond (SWIM.bot) */const f0=typeof uwFloor==='function'?uwFloor(pl.position.x,pl.position.z):SEA.on&&typeof seaFloor==='function'?seaFloor(pl.position.x,pl.position.z):null,fl=f0!=null?f0+.5:-9;
  SWIM.bot=0;if(SWIM.under&&f0!=null){BOUT.dy+=UWV.v*1.7*dt;/* v218 : Saut = monter d'un coup (UWV.up), comme en vol */if(UWV.up>0){const s_=Math.min(UWV.up,3.2*dt);BOUT.dy-=s_;UWV.up-=s_}if((UWV.v<0||UWV.up>0)&&BOUT.dy<-.95){SWIM.under=0;UWV.v=0;UWV.up=0}BOUT.dy=clamp(BOUT.dy,-1,Math.max(0,y-fl));if(y-BOUT.dy<=fl+.03&&!(UWV.up>0)&&!(UWV.v<0)){SWIM.bot=1;return f0}}else BOUT.dy=lerp(BOUT.dy,0,Math.min(1,dt*3));return y-BOUT.dy}}
const UWV={v:0,k:0,up:0};
VILLAGE.anim.push(()=>{const w=typeof BEACH!=='undefined'&&BEACH.water;if(!w||!w.material.uniforms||!w.material.uniforms.uCl)return;const u=w.material.uniforms.uCl,h=C.position.y-SEA.y;
  /* v217 (BD17) : en vol, dès le bas aussi claire qu'avant tout en haut, et presque invisible tout en haut (on voit les baleines) */const want=SWIM.on&&SEA.on&&SWIM.under||h<0?1:h>3?.6+.4*clamp((h-4)/40,0,1):SWIM.on&&SEA.on?.45:0;u.value+=(want-u.value)*.08});
