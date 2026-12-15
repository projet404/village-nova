'use strict';
/* ===== fondmarin.js (v216) : le fond de la mer prend vie.
   - Récif des coquillages (RECIF, au large de la plage, x 185→205, z -80→10) : rochers, coraux (branches, cerveau, éventails), anémones, algues qui ondulent,
     étoiles de mer, coquillages, oursins.
   - Algues et rochers semés tout le long de la mer (fusionnés : quelques dessins seulement).
   - Poissons : poissons-clowns, chirurgiens bleus, poissons jaunes, poissons-anges, poissons-globes, banc de sardines, + tortue de mer, raie, méduses, crabes.
     Animés seulement quand on est assez près (téléphone).
   - Coffre au trésor caché dans le récif : chaque joueur peut l'ouvrir UNE fois (SV.tres.mer = date) → +1000 points.
   seaFloor(x,z) = hauteur du sable sous la mer (même profil que plage.js). ===== */
function seaFloor(x,z){const dx=x-BEACH.shore(clamp(z,BEACH.z0,BEACH.z1)),XS=[[0,.014],[4.6,.014],[11,-1.4],[24,-2.6],[40,-5.5],[70,-9],[150,-11]];/* même profil que plage.js */if(dx<=0)return .014;
  for(let i=1;i<XS.length;i++){if(dx<=XS[i][0]){const [a,ya]=XS[i-1],[b,yb]=XS[i];return ya+(yb-ya)*(dx-a)/(b-a)}}return -11}
const RECIF={x:195,z:-35,rx:11,rz:46,chest:[200.5,-67],fish:[],kelp:[],crabs:[],jelly:[],near:false};
RECIF.inside=(x,z)=>Math.pow((x-RECIF.x)/(RECIF.rx+4),2)+Math.pow((z-RECIF.z)/(RECIF.rz+4),2)<1;
try{
const R=RECIF,rs=(()=>{let s=1234567;return ()=>(s=(s*16807)%2147483647)/2147483647})(),rr=(a,b)=>a+(b-a)*rs();
const root=G(S,[0,0,0]);R.root=root;const deco=G(root,[0,0,0]);
const MC={roc:PLAIN(0x7d7a86),roc2:PLAIN(0x9a8f84),cor1:PLAIN(0xff7a8a),cor2:PLAIN(0xff9a3a),cor3:PLAIN(0xb56ae0),cor4:PLAIN(0xffd34a),cerv:PLAIN(0xe6a2c0),
  algue:PLAIN(0x3aa860),algue2:PLAIN(0x6cc24a),anem:PLAIN(0xff6fae),anem2:PLAIN(0x9be7ff),etoile:PLAIN(0xff8a3a),etoile2:PLAIN(0xe8505a),coq:PLAIN(0xfff0e0),coq2:PLAIN(0xf8c8b0),ours:PLAIN(0x3a2a5a),sable:PLAIN(0xe8d2a2)};
const fy=(x,z)=>seaFloor(x,z);
/* ---- briques du décor ---- */
const rock=(par,x,z,s,m)=>{const g=new THREE.DodecahedronGeometry(1,0);const o=FM(g,m||MC.roc,par,[x,fy(x,z)+s*.25,z],[rr(0,3),rr(0,3),rr(0,3)],0);o.scale.set(s*rr(.9,1.4),s*rr(.5,.8),s*rr(.9,1.3));return o};
const branch=(par,x,z,m,s)=>{const y=fy(x,z),g=G(par,[x,y,z],[0,rr(0,TAU),0]);const arm=(p,l,r,d)=>{const c=FM(CYL(r*.7,r,l,6),m,p,[0,l/2,0],null,0);if(d>0)for(let k=0;k<2;k++){const q=G(p,[0,l*rr(.6,.95),0],[rr(-.7,.7),rr(0,TAU),rr(-.7,.7)]);arm(q,l*.7,r*.75,d-1)}else FM(SPH(r*1.25,6,5),m,p,[0,l,0],null,0)};
  arm(g,.45*s,.07*s,2);return g};
const brain=(par,x,z,s)=>{const o=FM(SPH(.5,12,8),MC.cerv,par,[x,fy(x,z)+.1*s,z],null,0);o.scale.set(s,s*.6,s);for(let k=0;k<3;k++){const t=FM(TOR(.32*s*(1-k*.25),.035*s,TAU,18),MC.cor1,par,[x,fy(x,z)+.1*s+.22*s*(1-k*.3),z],[PI/2,0,0],0)}};
const fan=(par,x,z,s,m)=>{const g=G(par,[x,fy(x,z),z],[0,rr(0,TAU),0]);FM(CYL(.03,.04,.3*s,5),m,g,[0,.15*s,0],null,0);const f=FM(new THREE.CircleGeometry(.55*s,14,0,PI),m,g,[0,.28*s,0],null,0);f.material=m;
  const d=new THREE.Mesh(f.geometry,m);d.rotation.y=PI;d.position.copy(f.position);g.add(d);return g};
const anem=(par,x,z,s,m)=>{const y=fy(x,z),g=G(par,[x,y,z]);FM(CYL(.12*s,.16*s,.18*s,8),MC.cor2,g,[0,.09*s,0],null,0);for(let k=0;k<9;k++){const a=k/9*TAU;FM(new THREE.ConeGeometry(.025*s,.3*s,4),m,g,[Math.cos(a)*.08*s,.3*s,Math.sin(a)*.08*s],[Math.sin(a)*.4,0,-Math.cos(a)*.4],0)}return g};
const starG=(()=>{const sh=new THREE.Shape();for(let i=0;i<10;i++){const a=i/10*TAU,r=i%2?.05:.14;i?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(Math.cos(a)*r,Math.sin(a)*r)}const g=new THREE.ExtrudeGeometry(sh,{depth:.03,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:1});g.rotateX(-PI/2);return g})();
const star=(par,x,z,m)=>FM(starG,m,par,[x,fy(x,z)+.02,z],[0,rr(0,TAU),0],0);
const shell=(par,x,z,m)=>{const o=FM(new THREE.ConeGeometry(.09,.06,10,1,true),m,par,[x,fy(x,z)+.03,z],[0,rr(0,TAU),0],0);const b=FM(SPH(.09,10,4,0,TAU,0,PI/2),m,par,[x,fy(x,z),z],null,0);b.scale.y=.4;return o};
const urchin=(par,x,z)=>{const g=G(par,[x,fy(x,z)+.08,z]);FM(SPH(.09,8,6),MC.ours,g,null,null,0);for(let k=0;k<14;k++){const v=new V3(rs()-.5,rs()*.8,rs()-.5).normalize();const c=FM(CYL(.004,.01,.22,3),MC.ours,g,v.clone().multiplyScalar(.1).toArray(),null,0);c.quaternion.setFromUnitVectors(new V3(0,1,0),v)}};
const kelpG=(h,k)=>{/* algue : ruban ondulé */const g=new THREE.PlaneGeometry(.18,h,1,8),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i)+h/2;p.setY(i,y);p.setX(i,p.getX(i)*(1-y/h*.5)+Math.sin(y*2.2+k)*.08)}g.computeVertexNormals();/* deux faces (vue de devant et de derrière) */const ix=Array.from(g.index.array),n=ix.length;for(let i=0;i<n;i+=3)ix.push(ix[i],ix[i+2],ix[i+1]);g.setIndex(ix);return g};
/* ---- le récif ---- */
const ell=(f)=>{const a=rr(0,TAU),r=Math.sqrt(rs())*f;return [R.x+Math.cos(a)*R.rx*r,R.z+Math.sin(a)*R.rz*r]};
const NR=GFX.low?60:110;
for(let i=0;i<NR;i++){const [x,z]=ell(1),k=rs();
  if(k<.2)rock(deco,x,z,rr(.4,1.3),rs()<.5?MC.roc:MC.roc2);else if(k<.4)branch(deco,x,z,[MC.cor1,MC.cor2,MC.cor3,MC.cor4][i%4],rr(.8,1.6));else if(k<.5)brain(deco,x,z,rr(.6,1.2));
  else if(k<.6)fan(deco,x,z,rr(.8,1.5),[MC.cor3,MC.cor1,MC.cor4][i%3]);else if(k<.72)anem(deco,x,z,rr(.8,1.4),rs()<.5?MC.anem:MC.anem2);else if(k<.82)star(deco,x,z,rs()<.5?MC.etoile:MC.etoile2);
  else if(k<.92)shell(deco,x,z,rs()<.5?MC.coq:MC.coq2);else urchin(deco,x,z)}
/* tas de rochers autour du coffre (il est un peu caché) */
{const [cx,cz]=R.chest;[[1.4,.6,1.2],[-1.3,.9,1],[.2,-1.5,.9],[-.8,-1.1,.7],[1.2,-1,.6]].forEach(([dx,dz,s])=>rock(deco,cx+dx,cz+dz,s,MC.roc2));branch(deco,cx-1.8,cz+.2,MC.cor3,1.3);fan(deco,cx+1.9,cz-.3,1.2,MC.cor1)}
/* algues qui ondulent (non fusionnées) */
for(let i=0;i<(GFX.low?18:36);i++){const [x,z]=ell(1.05),y=fy(x,z),g=G(root,[x,y,z],[0,rr(0,TAU),0]),h=rr(1,2.2),n=3+Math.floor(rs()*3);
  for(let k=0;k<n;k++){const m=new THREE.Mesh(kelpG(h*rr(.7,1),k),rs()<.5?MC.algue:MC.algue2);m.position.set(rr(-.15,.15),0,rr(-.15,.15));m.rotation.y=rr(0,TAU);g.add(m)}R.kelp.push({g,ph:rs()*TAU})}
/* algues et rochers semés le long de toute la mer */
{const far=G(S,[0,0,0]);for(let i=0;i<(GFX.low?160:320);i++){const z=rr(BEACH.z0+4,BEACH.z1-4),x=BEACH.shore(z)+rr(22,95);if(RECIF.inside(x,z))continue;const k=rs();
    if(k<.35)rock(far,x,z,rr(.3,1.1),rs()<.5?MC.roc:MC.roc2);else if(k<.75){const y=fy(x,z);for(let j=0;j<3;j++){const m=new THREE.Mesh(kelpG(rr(.6,1.5),j),rs()<.5?MC.algue:MC.algue2);m.position.set(x+rr(-.2,.2),y,z+rr(-.2,.2));m.rotation.y=rr(0,TAU);far.add(m)}}
    else if(k<.87)star(far,x,z,rs()<.5?MC.etoile:MC.etoile2);else shell(far,x,z,rs()<.5?MC.coq:MC.coq2)}
  try{mergeStatic(far,new Set())}catch(e){console.warn('fond marin',e)}R.far=far}
try{mergeStatic(deco,new Set())}catch(e){console.warn('récif',e)}
/* ---- les poissons ---- */
const FK={
  clown:{L:.22,w:.07,h:.1,c:0xff7a1a,t:0xff7a1a,band:0xffffff},
  bleu:{L:.3,w:.06,h:.16,c:0x2a5cd8,t:0xf2d23a},
  jaune:{L:.24,w:.05,h:.18,c:0xf8d81e,t:0xf8d81e},
  ange:{L:.3,w:.04,h:.26,c:0xf4e6a0,t:0x2a2a30,band:0x2a2a30},
  globe:{L:.3,w:.2,h:.2,c:0xd8c070,t:0xd8c070,spikes:1},
  sardine:{L:.16,w:.035,h:.05,c:0xcfd8e6,t:0xaab6c8}};
const FMAT={};const fm=c=>FMAT[c]||(FMAT[c]=PLAIN(c));
function fishBuild(k){const D=FK[k],g=G(root,[0,0,0]),b=G(g,[0,0,0]);const body=FM(SPH(1,12,9),fm(D.c),b,null,null,0);body.scale.set(D.w,D.h,D.L/2);
  if(D.band)[-.25,.15].forEach(z=>{const r=FM(CYL(1,1,.035,12),fm(D.band),b,[0,0,z*D.L],[PI/2,0,0],0);r.scale.set(D.w*1.04,1,D.h*1.04)});
  if(D.spikes)for(let i=0;i<10;i++){const v=new V3(rs()-.5,rs()-.5,rs()-.5).normalize();const c=FM(new THREE.ConeGeometry(.012,.06,3),fm(0x8a7040),b,v.clone().multiplyScalar(D.w).toArray(),null,0);c.quaternion.setFromUnitVectors(new V3(0,1,0),v)}
  const tail=G(b,[0,0,-D.L/2]);{const t=FM(new THREE.ConeGeometry(D.h*.8,D.L*.4,3),fm(D.t),tail,[0,0,-D.L*.15],[-PI/2,0,0],0);t.scale.x=.25}
  FM(new THREE.ConeGeometry(D.h*.45,D.L*.35,3),fm(D.t),b,[0,D.h*.9,-D.L*.05],[-.4,0,0],0).scale.x=.2;
  [-1,1].forEach(s=>{FM(SPH(D.h*.17,6,5),fm(0xffffff),b,[s*D.w*.75,D.h*.2,D.L*.33],null,0);FM(SPH(D.h*.09,6,5),fm(0x111111),b,[s*D.w*.92,D.h*.2,D.L*.36],null,0)});
  return {g,tail,k}}
/* bancs : chacun tourne autour d'un point du récif, à sa hauteur */
const SCH=[['clown',5,[-4,-50],2.2],['clown',4,[3,-12],1.8],['bleu',6,[0,-30],3.5],['jaune',6,[-3,-70],2.8],['ange',4,[4,-45],3],['globe',2,[-2,5],2.5],['bleu',4,[2,-62],2.6],['jaune',5,[-5,-20],3.2]];
SCH.forEach(([k,n,[dx,dz],r],si)=>{if(GFX.low&&si>5)return;const cx=R.x+dx,cz=R.z+dz,fl=fy(cx,cz);for(let i=0;i<n;i++){const F=fishBuild(k);Object.assign(F,{cx,cz,r:r*rr(.7,1.2),y:clamp(fl+rr(.6,1.8),fl+.4,-.5),w:rr(.35,.6)*(si%2?-1:1),ph:i/n*TAU+rr(-.3,.3),wb:rs()*TAU});R.fish.push(F)}});
/* banc de sardines : un seul dessin répété (InstancedMesh, matériau simple) */
{const N=GFX.low?30:60,ge=new THREE.SphereGeometry(1,6,4);ge.scale(.035,.05,.09);const tg=new THREE.ConeGeometry(.05,.07,3);tg.rotateX(-PI/2);tg.translate(0,0,-.11);tg.scale(.3,1,1);
  const mg=new THREE.BufferGeometry();{const a=ge.toNonIndexed(),b=tg.toNonIndexed(),P=new Float32Array(a.attributes.position.count*3+b.attributes.position.count*3);P.set(a.attributes.position.array,0);P.set(b.attributes.position.array,a.attributes.position.array.length);mg.setAttribute('position',new THREE.BufferAttribute(P,3));mg.computeVertexNormals()}
  const im=new THREE.InstancedMesh(mg,new THREE.MeshLambertMaterial({color:0xc8d4e4,emissive:0x2a3440}),N);im.frustumCulled=false;root.add(im);R.sard={im,N,cx:R.x+1,cz:R.z-40,o:[...Array(N)].map(()=>[rr(-1.2,1.2),rr(-.5,.5),rr(-1.2,1.2),rs()*TAU])}}
/* tortue de mer */
{const g=G(root,[0,0,0]),sh=FM(SPH(.5,14,8),PLAIN(0x6a7a3a),g,[0,0,0],null,.004);sh.scale.set(.8,.32,1);FM(SPH(.48,14,6,0,TAU,PI/2,PI/2),PLAIN(0xd8c890),g,[0,-.02,0],null,0).scale.set(.78,.2,.98);
  FM(SPH(.15,10,8),PLAIN(0x9ab06a),g,[0,.02,.58],null,.003);[-1,1].forEach(s=>FM(SPH(.03,6,5),PLAIN(0x111111),g,[s*.08,.07,.68],null,0));
  const fl=[[-1,.25],[1,.25],[-1,-.35],[1,-.35]].map(([s,z])=>{const p=G(g,[s*.35,0,z]);const f=FM(SPH(.2,8,6),PLAIN(0x9ab06a),p,[s*.2,0,0],null,0);f.scale.set(1,.2,z>0?.6:.4);return p});R.turtle={g,fl}}
/* raie */
{const g=G(root,[0,0,0]),ge=new THREE.SphereGeometry(1,16,6);ge.scale(1.1,.12,.8);const b=FM(ge,PLAIN(0x4a5a7a),g,null,null,.004);const t=FM(CYL(.015,.03,1.3,5),PLAIN(0x3a4a6a),g,[0,0,-1.3],[PI/2,0,0],0);
  [-1,1].forEach(s=>FM(SPH(.05,6,5),PLAIN(0x111111),g,[s*.25,.1,.55],null,0));R.ray={g,b}}
/* méduses */
for(let i=0;i<(GFX.low?3:6);i++){const [x,z]=ell(1.1),g=G(root,[x,0,z]),mt=new THREE.MeshLambertMaterial({color:i%2?0xf2a8ff:0xa8e8ff,transparent:true,opacity:.6,emissive:i%2?0x5a2a6a:0x2a5a6a});
  const c=new THREE.Mesh(new THREE.SphereGeometry(.28,14,8,0,TAU,0,PI/2),mt);g.add(c);const tl=[];for(let k=0;k<6;k++){const a=k/6*TAU,t=new THREE.Mesh(new THREE.CylinderGeometry(.008,.004,.6,3),mt);t.position.set(Math.cos(a)*.16,-.3,Math.sin(a)*.16);g.add(t);tl.push(t)}
  R.jelly.push({g,x,z,y0:clamp(fy(x,z)+rr(1,2),-2.4,-.6),ph:rs()*TAU,tl})}
/* crabes qui marchent de côté */
for(let i=0;i<(GFX.low?3:5);i++){const [x,z]=ell(.9),g=G(root,[x,fy(x,z),z]),m=PLAIN(0xe8503a);const b=FM(SPH(.12,10,6),m,g,[0,.07,0],null,.003);b.scale.set(1,.5,.75);
  [-1,1].forEach(s=>{FM(SPH(.045,6,5),m,g,[s*.15,.09,.09],null,0);FM(CYL(.008,.008,.07,4),m,g,[s*.04,.12,.06],null,0);FM(SPH(.018,6,5),PLAIN(0x111111),g,[s*.04,.16,.06],null,0)});
  const legs=[];[-1,1].forEach(s=>{for(let k=0;k<3;k++){const p=G(g,[s*.1,.06,(k-1)*.05]);FM(CYL(.008,.008,.12,3),m,p,[s*.06,-.02,0],[0,0,s*1.1],0);legs.push(p)}});R.crabs.push({g,x,z,ph:rs()*TAU,legs,d:rr(.6,1.4)})}
/* ---- le coffre au trésor ---- */
{const [cx,cz]=R.chest,y=fy(cx,cz),g=G(root,[cx,y-.05,cz],[0,.5,0]),wd=WOOD(0x7a4a2a),au=SHINY(0xe8b830);
  FM(rbox(.9,.5,.6,.03,1),wd,g,[0,.25,0],null,.006);[-.32,.32].forEach(x=>FM(new THREE.BoxGeometry(.06,.52,.62),au,g,[x,.25,0],null,0));
  const coins=G(g,[0,.5,0]);for(let k=0;k<14;k++)FM(CYL(.05,.05,.015,10),au,coins,[rr(-.32,.32),rr(-.02,.06),rr(-.2,.2)],[rr(-.4,.4),0,rr(-.4,.4)],0);FM(SPH(.07,10,8),SHINY(0xe0405a),coins,[.1,.07,0],null,0);FM(SPH(.06,10,8),SHINY(0x40a0e0),coins,[-.15,.07,.05],null,0);
  const lid=G(g,[0,.5,-.3]);{const q=FM(new THREE.CylinderGeometry(.3,.3,.9,14,1,false,0,PI),wd,lid,[0,0,.3],[0,0,PI/2],.006);q.scale.set(1,1,1);[-.32,.32].forEach(x=>FM(new THREE.CylinderGeometry(.31,.31,.06,14,1,false,0,PI),au,lid,[x,0,.3],[0,0,PI/2],0));
    FM(new THREE.BoxGeometry(.12,.14,.04),au,lid,[0,-.02,.62],null,0)}
  colBox(cx,cz,.5,.38,.5);R.ch={g,lid,coins,y,open:0}}
RECIF.ok=1}catch(e){console.warn('fond marin',e)}
/* le couvercle est ouvert chez ceux qui ont déjà pris le trésor */
function tresDone(){return !!(SV.tres&&SV.tres.mer)}
function tresOpen(){const R=RECIF;if(tresDone()){toast('🧰 Tu as déjà pris ce trésor !');return}(SV.tres||(SV.tres={})).mer=Date.now();addPts(1000);save();
  try{SFX.play('fanfare')}catch(e){}try{SFX.play('coin')}catch(e){}toast('💰 Trésor trouvé ! +1000 points');
  const p=R.ch.g.position;for(let i=0;i<40;i++)PA.emit(p.x+rnd(-.3,.3),p.y+.6,p.z+rnd(-.3,.3),rnd(-1,1),rnd(1.5,3.5),rnd(-1,1),{c:Math.random()<.6?0xffd84a:0xffffff,s:.12,life:1.6,g:1.2})}
CTXP.push(()=>{const R=RECIF;if(!R.ch||!SWIM.on||!SEA.on||AREA!=='out')return [];const p=R.ch.g.position;if(Math.hypot(pl.position.x-p.x,pl.position.z-p.z)>2.4)return [];/* BJ3 (v222) : seulement en bas, près du coffre (pas depuis la surface) */if(!uwOn()||pl.position.y>p.y+2.6)return [];
  return [tresDone()?{label:'🧰 Coffre au trésor (déjà ouvert)',prio:8,fn:()=>toast('🧰 Tu as déjà pris ce trésor ! Il y en aura peut-être d’autres…')}:{label:'🧰 Ouvrir le coffre au trésor',prio:9,fn:tresOpen}]});
ZONEX.push((x,z)=>RECIF.inside(x,z)?'Le récif des coquillages':null);
/* ---- animation ---- */
{let last=performance.now();const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new V3(),one=new V3(1,1,1);
VILLAGE.anim.push(t=>{if(!RECIF.ok)return;try{fondTick(t)}catch(e){RECIF.ok=0;console.warn('fond marin',e)}});
function fondTick(t){const R=RECIF,now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now;const p=pl.position;
  const d=Math.hypot((p.x-R.x)/2,p.z-R.z),vis=AREA==='out'&&!inRoom&&d<(GFX.low?110:160);R.root.visible=vis;if(R.far)R.far.visible=AREA==='out'&&!inRoom&&p.x>120;
  /* coffre : couvercle ouvert si déjà pris, petites bulles pour aider à le trouver */
  if(R.ch){const o=tresDone()?1:0;R.ch.open+=(o-R.ch.open)*Math.min(1,dt*2);R.ch.lid.rotation.x=-R.ch.open*1.9;R.ch.coins.visible=!o||R.ch.open<.98;
    if(vis&&!o&&Math.random()<dt*1.2){const c=R.ch.g.position;PN.emit(c.x+rnd(-.2,.2),c.y+.6,c.z+rnd(-.2,.2),0,.8,0,{c:0xfff4b0,s:.06,life:2.2,g:-.4})}}
  if(!vis||d>(GFX.low?60:90))return;
  R.fish.forEach(F=>{const a=F.ph+t*F.w/F.r*1.4,x=F.cx+Math.cos(a)*F.r,z=F.cz+Math.sin(a)*F.r*1.3,y=F.y+Math.sin(t*1.3+F.wb)*.15;F.g.position.set(x,y,z);
    F.g.rotation.y=Math.atan2(-Math.sin(a)*F.w,Math.cos(a)*F.w*1.3);F.tail.rotation.y=Math.sin(t*(F.k==='globe'?6:11)+F.wb)*.45;if(F.k==='globe'){const s=1+.25*Math.max(0,Math.sin(t*.4+F.wb));F.g.scale.setScalar(s)}});
  {const S_=R.sard,c=t*.25,cx=S_.cx+Math.cos(c)*5,cz=S_.cz+Math.sin(c*1.3)*9,hd=Math.atan2(-Math.sin(c)*5,Math.cos(c*1.3)*1.3*9),fl=seaFloor(cx,cz);
    S_.o.forEach(([ox,oy,oz,ph],i)=>{v.set(cx+ox+Math.sin(t*2+ph)*.12,clamp(fl+1.3,fl+.5,-.8)+oy+Math.sin(t*1.7+ph)*.08,cz+oz);e.set(0,hd+Math.sin(t*9+ph)*.15,0);q.setFromEuler(e);m4.compose(v,q,one);S_.im.setMatrixAt(i,m4)});S_.im.instanceMatrix.needsUpdate=true}
  {const T=R.turtle,a=t*.06,x=R.x+Math.cos(a)*9,z=R.z+Math.sin(a)*36,fl=seaFloor(x,z);T.g.position.set(x,clamp(fl+1.6,fl+.6,-.9)+Math.sin(t*.5)*.3,z);T.g.rotation.set(Math.sin(t*.5)*.08,Math.atan2(-Math.sin(a)*9,Math.cos(a)*36),0);
    T.fl.forEach((f,i)=>{f.rotation.z=(i%2?-1:1)*Math.sin(t*1.8+(i<2?0:1))*.5;f.rotation.y=(i%2?1:-1)*Math.sin(t*1.8)*.3})}
  {const Y=R.ray,a=-t*.09+1,x=R.x+Math.cos(a)*6,z=R.z-30+Math.sin(a)*14,fl=seaFloor(x,z);Y.g.position.set(x,fl+.5+Math.sin(t*.7)*.15,z);Y.g.rotation.set(0,Math.atan2(Math.sin(a)*6,-Math.cos(a)*14),Math.sin(t*2)*.12);Y.b.scale.y=1+Math.sin(t*3)*.25}
  R.jelly.forEach(J=>{const b=Math.sin(t*1.4+J.ph);J.g.position.set(J.x+Math.sin(t*.1+J.ph)*2,J.y0+b*.4,J.z+Math.cos(t*.12+J.ph)*2);J.g.children[0].scale.set(1+b*.12,1-b*.15,1+b*.12);J.tl.forEach((l,k)=>l.rotation.z=Math.sin(t*2+k)*.25)});
  R.crabs.forEach(C=>{const s=Math.sin(t*.5+C.ph)*C.d,x=C.x+s,z=C.z;C.g.position.set(x,seaFloor(x,z),z);C.legs.forEach((l,k)=>l.rotation.x=Math.sin(t*12+k)*.4)});
  R.kelp.forEach(K=>{K.g.rotation.x=Math.sin(t*.9+K.ph)*.12;K.g.rotation.z=Math.cos(t*.7+K.ph)*.12})}}
/* ===== v217 (BE1) : sous l'eau dans la mer : la caméra passe sous la surface, eau bleutée, boutons ⬆ Monter / ⬇ Descendre (et touches Page haut / Page bas) ===== */
function uwOn(){return typeof SWIM!=='undefined'&&SWIM.on&&!!SWIM.under&&AREA==='out'&&!inRoom&&(SEA.on||uwFloor(pl.position.x,pl.position.z)!=null)}
/* BJ7 (v222) : fond (hauteur) sous l'eau : mer, piscine publique, piscines des jardins ; null ailleurs (lac) */
function uwFloor(x,z){if(typeof SEA!=='undefined'&&SEA.on)return seaFloor(x,z);if(typeof inPool==='function'&&inPool(x,z,0))return PL0.floor;const q=typeof gpAt==='function'?gpAt(x,z):null;if(q)return q.fl!=null?q.fl:q.y-1.45;return null}
function uwWater(x,z){if(typeof SEA!=='undefined'&&SEA.on)return SEA.y;if(typeof inPool==='function'&&inPool(x,z,0))return PL0.y;const q=typeof gpAt==='function'?gpAt(x,z):null;return q?q.y+.02:null}
camUnder=function(){return uwOn()};
/* v218 (demande du 15 déc.) : sous l'eau, comme en vol : chaque Saut fait monter, « ⬇️ Descendre » (maintenir) fait descendre ; tout près de la surface, Saut = remonter */
{const _dj=doJump;doJump=function(){if(uwOn()){UWV.up=(UWV.up||0)+1.4;try{SFX.play('splash')}catch(_){}return}return _dj.apply(this,arguments)}}
camMinY=function(){if(!uwOn())return .2;const f=uwFloor(C.position.x,C.position.z);if(f!=null)return f+.35;/* BL1 refait (v227) : caméra hors de la piscine (herbe transparente) : seulement au-dessus du fond de la piscine */const b=typeof POOLSEE!=='undefined'&&POOLSEE.b;return b?(b.fl!=null?b.fl:b.floor!=null?b.floor:-1)+.35:.2};
{const st=document.createElement('style');st.textContent=`#uwFx{position:absolute;inset:0;pointer-events:none;z-index:2;background:radial-gradient(ellipse at 50% 30%,rgba(60,170,220,.10),rgba(10,70,130,.38));transition:opacity .4s;opacity:0}
#uwBt{position:absolute;right:12px;top:42%;display:flex;flex-direction:column;gap:10px;z-index:30}#uwBt[hidden]{display:none}
#uwBt button{width:64px;height:64px;border-radius:50%;border:0;font:800 15px system-ui;background:rgba(30,130,200,.85);color:#fff;box-shadow:0 3px 10px rgba(0,0,0,.25);touch-action:none;user-select:none;-webkit-user-select:none}`;document.head.appendChild(st);
  const fx=document.createElement('div');fx.id='uwFx';stage.appendChild(fx);const bt=document.createElement('div');bt.id='uwBt';bt.hidden=true;/* v218 : plus de boutons à part : Saut = monter, « ⬇️ Descendre » (bouton du vol) = descendre */stage.appendChild(bt);
  const set=v=>{UWV.k=v};bt.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();e.stopPropagation();set(+b.dataset.uw);try{b.setPointerCapture(e.pointerId)}catch(_){}});
  ['pointerup','pointercancel','lostpointercapture'].forEach(k=>bt.addEventListener(k,()=>set(0)));
  addEventListener('keydown',e=>{if(!uwOn())return;if(e.code==='PageUp'){set(-1);e.preventDefault()}else if(e.code==='PageDown'){set(1);e.preventDefault()}});addEventListener('keyup',e=>{if(e.code==='PageUp'||e.code==='PageDown')set(0)});
  VILLAGE.anim.push(()=>{const on=uwOn();if(!on){UWV.v=UWV.k=UWV.up=0}else{const dn=(typeof FLY!=='undefined'&&FLY.down)||keys.KeyC||keys.ControlLeft||keys.ControlRight;UWV.v=UWV.k||(dn?1:0)}const und=AREA==='out'&&!inRoom&&(C.position.y<SEA.y&&C.position.x>150||on&&C.position.y<(uwWater(pl.position.x,pl.position.z)||0));fx.style.opacity=und?1:0})}
/* le phare et le ponton ne flottent plus au-dessus de la mer plus profonde */
try{const P=BEACH.pier,x=P.x1+2.5;FM(CYL(2.3,3.2,12,14),tm(0x8a857e,'stone'),S,[x,seaFloor(x,P.z)+5.8,P.z],null,0);for(let x2=P.x0+1;x2<P.x1;x2+=3)[-1,1].forEach(k=>{const f=seaFloor(x2,P.z);if(f<-.9)FM(CYL(.13,.13,-.85-f,8),WOOD(0x6b4a34),S,[x2,(f-.85)/2,P.z+k*(P.w/2-.1)],null,0)})}catch(e){console.warn('phare',e)}
/* BJ7 suite (v224) : en nageant dans une piscine (jardins, piscine publique), la caméra reste au-dessus de l'eau de la piscine :
 avant, elle reculait au-dessus de l'herbe et le bord de la piscine cachait Nova. */
function poolCamBox(){if(typeof SWIM==='undefined'||!SWIM.on||AREA!=='out'||inRoom||(typeof SEA!=='undefined'&&SEA.on))return null;const p=pl.position;const q=typeof gpAt==='function'?gpAt(p.x,p.z):null;if(q)return q;if(typeof inPool==='function'&&inPool(p.x,p.z,0))return PL0;return null}
{const _cb=camBoxClamp;camBoxClamp=function(){const r=_cb.apply(this,arguments);try{const b=poolCamBox();if(!b)return r;const m=.25,dx=C.position.x-camT.x,dz=C.position.z-camT.z;let t=1;
  if(dx>1e-4)t=Math.min(t,(b.x1-m-camT.x)/dx);else if(dx<-1e-4)t=Math.min(t,(b.x0+m-camT.x)/dx);if(dz>1e-4)t=Math.min(t,(b.z1-m-camT.z)/dz);else if(dz<-1e-4)t=Math.min(t,(b.z0+m-camT.z)/dz);
  t=clamp(t,.12,1);const wy=b.y!=null?b.y:.5,ybot=(b.fl!=null?b.fl:b.floor!=null?b.floor:-1)+.35;
  /* BL1 refait (v227) : sous l'eau, caméra à sa distance normale (plus de zoom trop près) ; l'herbe et le tour de la piscine deviennent transparents (poolSee) ; seulement jamais sous le fond */
  if(uwOn()){if(C.position.y<ybot)C.position.y=ybot;return r}
  if(t>=1)return r;
  {/* à la surface : un peu plus près, et vue d'en haut, par-dessus le bord, la haie et le plongeoir */const tt=Math.max(t,.55),k=clamp((1-t)*3,0,1);C.position.set(camT.x+dx*tt,Math.max(C.position.y,C.position.y+(wy+3.2-C.position.y)*k),camT.z+dz*tt)}}catch(e){}return r}}

/* BL1 suite (v226) : en nageant sous l'eau dans une piscine (jardins, publique), toucher le bord ne fait plus sortir : Nova reste dans la piscine.
   (à la surface, on sort toujours en nageant vers le bord) */
VILLAGE.block.push((p,r)=>{if(p!==pl.position)return;if(typeof SWIM==='undefined'||!SWIM.on||AREA!=='out'||inRoom||RIDE.on||FRIDE.on||(typeof SEA!=='undefined'&&SEA.on)){SWIM.pq=null;return}
  const q=(typeof gpAt==='function'&&gpAt(p.x,p.z))||(typeof inPool==='function'&&inPool(p.x,p.z,0)?PL0:null),wy=(SWIM.pq&&SWIM.pq.y!=null)?SWIM.pq.y:.5;
  if(q&&!(SWIM.pq&&(SWIM.under||SWIM.bot||p.y<wy-1.25)))SWIM.pq=q;const b=SWIM.pq;if(!b||!(SWIM.under||SWIM.bot||p.y<wy-1.25))return;
  /* BL1 refait (v227) : en nageant, Nova est à l'horizontale (tête devant, ~0,9 m ; pieds derrière, ~0,5 m) : toute la longueur du corps reste dans l'eau, plus à moitié dans les murs */
  const f=SWIM.bot?0:1,fx=Math.sin(yaw)*f,fz=Math.cos(yaw)*f,e=.22,lim=(v,a,b,o1,o2)=>{const mn=Math.min(o1,o2,0),mx=Math.max(o1,o2,0),lo=a+e-mn,hi=b-e-mx;return lo>hi?(a+b)/2:clamp(v,lo,hi)};
  p.x=lim(p.x,b.x0,b.x1,fx*.9,-fx*.5);p.z=lim(p.z,b.z0,b.z1,fz*.9,-fz*.5)});

/* BL1 refait (v227) : en nageant sous l'eau dans une piscine, l'herbe, les allées et le tour de la piscine (margelle, murs, échelle, plongeoir) deviennent transparents,
   pour voir Nova de loin. Copie transparente de chaque matériau (cache), remise d'origine en remontant. Le fond de la piscine reste visible. */
const POOLSEE={b:null,list:[],mc:new Map()};
function poolSeeMat(m){let c=POOLSEE.mc.get(m);if(!c){c=m.clone();c.onBeforeCompile=m.onBeforeCompile;if(m.customProgramCacheKey)c.customProgramCacheKey=m.customProgramCacheKey;c.userData=Object.assign({},m.userData,{pseeT:1});c.transparent=true;c.opacity=.18;c.depthWrite=false;POOLSEE.mc.set(m,c)}return c}
function poolSeeOff(){POOLSEE.list.forEach(([o,m])=>{if(o.material&&o.material.userData&&o.material.userData.pseeT)o.material=m});POOLSEE.list=[];POOLSEE.b=null}
function poolSeeOn(b){poolSeeOff();POOLSEE.b=b;const fl=b.fl!=null?b.fl:b.floor!=null?b.floor:-1,wy=b.y!=null?b.y:.5,M=.9,box=new THREE.Box3(new V3(b.x0-M,fl+.25,b.z0-M),new V3(b.x1+M,wy+2.2,b.z1+M)),wb=new THREE.Box3();
  S.traverse(o=>{if(!o.isMesh||!o.visible||!o.material||Array.isArray(o.material))return;const m=o.material;if(m===POOLMASK||m.colorWrite===false||(m.transparent&&m.opacity<.9)||m.userData&&m.userData.pseeT)return;
    let p=o;while(p){if(p===pl)return;p=p.parent}const g=o.geometry;if(!g||!g.attributes||!g.attributes.position)return;if(!g.boundingBox)g.computeBoundingBox();
    const ground=(typeof GROUNDM!=='undefined'&&m===GROUNDM)||(m.userData&&m.userData.pst);wb.copy(g.boundingBox).applyMatrix4(o.matrixWorld);
    if(!ground&&(!wb.intersectsBox(box)||wb.max.y>wy+3.5||wb.max.y<fl+.25))return;if(ground&&wb.max.y-wb.min.y>.5&&!wb.intersectsBox(box))return;
    POOLSEE.list.push([o,m]);o.material=poolSeeMat(m)})}
VILLAGE.anim.push(()=>{try{const b=uwOn()&&!(typeof SEA!=='undefined'&&SEA.on)?poolCamBox():null;if(b!==POOLSEE.b){if(b)poolSeeOn(b);else poolSeeOff()}}catch(e){}});
