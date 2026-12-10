'use strict';
/* ===== tous les animaux du jeu comme compagnons : mouton, vache, lapin, canard, cygne, poney — 3 formes chacun (bébé, adulte, forme spéciale) ===== */
const FPETS=[
 {n:'Mouton',mk:()=>sheepMesh(),h:.62,p:400,forms:['Agneau','Mouton','Bélier doré'],gait:'trot',tint2:0xffe7a0},
 {n:'Vache',mk:()=>cowMesh(),h:.72,p:500,forms:['Veau','Vache','Vache des alpages'],gait:'walk',bell:1},
 {n:'Lapin',mk:()=>bunnyMesh(0xfffaf2),h:.42,p:300,forms:['Lapereau','Lapin','Lapin des neiges'],gait:'hop'},
 {n:'Canard',mk:st=>duckMesh(st===0?'b':'m'),h:.42,p:250,forms:['Caneton','Canard','Canard royal'],gait:'waddle'},
 {n:'Cygne',mk:()=>swanMesh(),h:.62,p:700,forms:['Cygneau','Cygne','Cygne enchanté'],gait:'waddle',fx:1},
 {n:'Poney',mk:()=>{const h=buildHorse(0xd8a070,0xfff6ea,'Poney',0xfff6ea);if(h.root.parent)h.root.parent.remove(h.root);h.root.userData.horse=h;return h.root},h:.95,p:900,forms:['Poulain','Poney','Cheval de parade'],gait:'horse'}];
const FPET0=PETS.length;
FPETS.forEach(f=>{PETS.push({n:f.n,k:'farm',size:1,p:f.p,fx:f.fx||0});FORMS.push(f.forms);ADULT.push({});BABY.push({})});
{const _b=buildPetModel;buildPetModel=function(i,st){const fp=FPETS[i-FPET0];if(!fp)return _b(i,st);
  const root=G(null),sk=G(root),body=G(sk);const sc=[.6,.8,1][st];sk.scale.setScalar(sc);
  const P={D:Object.assign({},PETS[i]),idx:i,form:FORMS[i][st],st,root,sk,legs:[],wings:[],ears:[],phase:0,spd:0,yaw:0,trick:0,y:0,vy:0,sway:new THREE.Vector2(),swv:new THREE.Vector2(),fx:[],farm:fp,drawFace(){},glb:{anim:{}},acts:{}};
  const fill=()=>{let m;try{m=fp.mk(st)}catch(e){return false}
    /* normalise to the wanted height, feet on the ground */
    m.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(m),sz=bb.getSize(new V3());const s=fp.h/Math.max(.01,sz.y);m.scale.multiplyScalar(s);m.position.set(-(bb.min.x+sz.x/2)*s,-bb.min.y*s,-(bb.min.z+sz.z/2)*s);body.add(m);P.model=m;
    if(m.userData.horse){P.horse=m.userData.horse;P.horse.root.position.set(0,0,0)}
    if(st===2)farmDeco(P,fp,sz.y*s,sz.z*s);return true};
  if(!fill())addEventListener('load',()=>fill(),{once:true});
  if(fp.fx)P.fx.push((dt,t,P_)=>{if(Math.random()<.12*(st+1)){const v=P_.root.position;PA.emit(v.x+rnd(-.2,.2),v.y+.5,v.z+rnd(-.2,.2),0,rnd(.2,.4),0,{c:[0xbfeaff,0xfff2a0,0xffc8f0][Math.floor(Math.random()*3)],s:.06,life:.8,gr:-.3})}});
  /* procedural gaits */
  P.anim=(dt,t,P_,happy)=>{const s=P_.spd;P_.phase+=dt*(s<.05?0:3+s*2.6);const ph=P_.phase;body.position.y=0;body.rotation.set(0,0,0);
    if(P_.horse){const h=P_.horse;h.spd=s*1.6;h.y=0;h.vy=0;try{horseAnim(h,dt,t)}catch(e){}h.root.rotation.y=0;h.root.position.set(0,0,0);if(happy&&s<.25)body.position.y=Math.abs(Math.sin(t*8))*.12;return}
    const mv=s>.08;if(fp.gait==='hop'){body.position.y=mv?Math.abs(Math.sin(ph*.8))*.18:0;body.rotation.x=mv?-Math.cos(ph*.8)*.15:0}
    else if(fp.gait==='waddle'){body.rotation.z=mv?Math.sin(ph)*.12:Math.sin(t*1.2)*.03;body.position.y=mv?Math.abs(Math.sin(ph))*.03:0}
    else{body.position.y=mv?Math.abs(Math.sin(ph))*(fp.gait==='trot'?.06:.035):Math.sin(t*1.5)*.004;body.rotation.x=mv?Math.sin(ph*2)*.03:0;body.rotation.z=mv?Math.sin(ph)*.03:0}
    if(happy&&s<.25){body.position.y=Math.abs(Math.sin(t*7))*.16;body.rotation.y=Math.sin(t*5)*.25}
    if(P_.model&&P_.model.userData.head)P_.model.userData.head.rotation.x=mv?0:.35+Math.sin(t*2)*.1};
  return P}}
/* point le plus haut du modèle (dans le repère du corps) */
function farmTop(P){P.root.updateMatrixWorld(true);const v=new V3(),best=new V3(0,-1e9,0);P.model.traverse(o=>{const a=o.isMesh&&o.geometry&&o.geometry.attributes.position;if(!a)return;for(let k=0;k<a.count;k++){v.fromBufferAttribute(a,k).applyMatrix4(o.matrixWorld);if(v.y>best.y)best.copy(v)}});return P.model.parent.worldToLocal(best)}
/* special-form decoration: golden crown + sparkle for the adult "forme spéciale" */
function farmDeco(P,fp,h,len){/* J9 : pour le cheval de parade, la couronne est posée sur le haut du crâne, entre les oreilles, et suit la tête *//* AG2 : canard et cygne : la couronne est posée sur le point le plus haut de la tête (avant : en l'air devant), et suit le dandinement */
  let g;if(P.horse&&P.horse.hd)g=G(P.horse.hd,[0,.135,-.035],[-.95,0,0]);else if(/Canard|Cygne/.test(fp.n)&&P.model.parent){const b=P.model.parent,top=farmTop(P);g=G(b,[top.x,top.y-.035,top.z]);g.scale.setScalar(.62)}else g=G(P.sk,[0,h+.04,len*.28]);if(P.horse)g.scale.setScalar(.78);const gold=SHINY(0xffc83a);
  if(fp.n==='Vache'){FM(TOR(.12,.025,TAU,18),PLAIN(0xd23b4b),P.sk,[0,h*.62,len*.42],[PI/2.3,0,0],0);FM(CYL(.06,.075,.1,10),gold,P.sk,[0,h*.5,len*.5],null,.002);return}
  if(fp.n==='Mouton'){P.model.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&o.material.color.getHex()===0xfffaf2){o.material=o.material.clone();o.material.color.setHex(fp.tint2)}})}
  FM(CYL(.09,.11,.08,10,1,true),gold,g,[0,.04,0],null,.002);for(let k=0;k<5;k++){const a=k/5*TAU;FM(new THREE.ConeGeometry(.025,.07,6),gold,g,[Math.cos(a)*.1,.1,Math.sin(a)*.1],null,0)}
  FM(SPH(.025,8,6),PLAIN(0xe2384a),g,[0,.06,.11],null,0)}
