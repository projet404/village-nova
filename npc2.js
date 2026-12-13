'use strict';
/* ===== habitants dans le style de Nova : chaque habitant est une copie du vrai personnage (perso, tenue, coiffure, accessoires),
   fusionnée par articulation pour rester légère, affichée de près (au loin : l'ancienne silhouette simplifiée) ===== */
const NPCSTY={
 'Mamie Jeanne':{ch:'maelle',o:8,h:4,hc:0xeeeef4,acc:['Lunettes rondes','Collier de perles'],e:'#7a8aa8',sc:.95,old:1},
 'Madame Martin':{ch:'lina',o:9,h:1,hc:0x6a3a22,acc:['Béret'],e:'#5a3a2a',sc:1},
 'Monsieur Bernard':{ch:'hugo',o:26,h:14,hc:0x9a9aa8,acc:['Lunettes rondes','Haut-de-forme'],e:'#4a6a8a',sc:1.04},
 'Lucie':{ch:'maelle',o:3,h:3,hc:0xc8542e,acc:['Fleur'],e:'#3a7bff',sc:.78},
 'Paul le facteur':{ch:'malik',o:23,h:18,hc:0x17120f,acc:['Casquette','Sac à dos'],e:'#8a5a2a',sc:1.03},
 'Henri le jardinier':{ch:'leo',o:33,h:10,hc:0xd8d0c8,acc:['Chapeau de paille'],e:'#5a9a6a',sc:1.02},
 'Inès':{ch:'lina',o:30,h:15,hc:0x1a1418,acc:['Nœud géant'],e:'#2fbf8a',sc:.97},
 'Sam':{ch:'leo',o:21,h:12,hc:0xf3d27a,acc:['Casque audio'],e:'#3a9bd8',sc:.8}};
const NPC2={on:true,near:34};
function pathOf(o){const p=[];while(o&&o!==pl){const par=o.parent;if(!par)return null;p.unshift(par.children.indexOf(o));o=par}return p}
function atPath(root,p){let o=root;for(const i of p){o=o.children[i];if(!o)return null}return o}
/* merge the static meshes hanging under each animated joint (one mesh per joint and material) */
function mergeUnder(root,joints,skip){root.updateMatrixWorld(true);const owner=new Map();
  const walk=(o,own)=>{if(skip&&skip.has(o))return;/* Y4 : pièces animées laissées telles quelles */const me=joints.has(o)?o:own;if(o.isMesh)owner.set(o,me);o.children.forEach(c=>walk(c,me))};walk(root,root);
  const groups=new Map();const inv=new THREE.Matrix4(),mx=new THREE.Matrix4(),nm=new THREE.Matrix3();
  owner.forEach((own,m)=>{if(m.material&&m.material.defines&&m.material.defines.FACE)return;/* face: kept as is (projected in its own space) */let vis=true;for(let q=m;q&&q!==root;q=q.parent)if(!q.visible){vis=false;break}if(m.parent)m.parent.remove(m);if(!vis||m.isInstancedMesh||m.isSkinnedMesh)return;
    const g=m.geometry;if(!g||!g.attributes.position)return;const k=own.uuid+'|'+m.material.uuid;(groups.get(k)||groups.set(k,{own,mat:m.material,list:[]}).get(k)).list.push(m)});
  groups.forEach(({own,mat,list})=>{inv.copy(own.matrixWorld).invert();const P=[],N=[],U=[];
    list.forEach(m=>{mx.multiplyMatrices(inv,m.matrixWorld);nm.getNormalMatrix(mx);const q=m.geometry.index?m.geometry.toNonIndexed():m.geometry;const p=q.attributes.position,n=q.attributes.normal,uv=q.attributes.uv,v=new V3();
      for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(mx);P.push(v.x,v.y,v.z);if(n){v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();N.push(v.x,v.y,v.z)}else N.push(0,1,0);if(uv)U.push(uv.getX(i),uv.getY(i));else U.push(0,0)}});
    const G2=new THREE.BufferGeometry();G2.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G2.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));G2.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));
    const mm=new THREE.Mesh(G2,mat);mm.castShadow=true;own.add(mm)})}
function snapNpc(cfg){const saveCh=SV.ch,L_=SV.lo;const keepFace=lastFace,keepEye=eye;
  try{applyChar(charIdx(cfg.ch));applyOutfit(cfg.o,cfg.oc!=null?cfg.oc:null);lookX(cfg);/* AN : peau + chaussures *//* oc : couleur de tenue (joueurs en ligne) */hairCol=cfg.hc;applyHair(cfg.h);SLOTS.forEach(unequip);(cfg.acc||[]).forEach(n=>{const i=ACC.findIndex(a=>a.n===n);if(i>=0)equip(i)});
    eye=cfg.e||eye;lastFace='';resetPose();face('normal');if(cfg.pre)cfg.pre();/* X4 : fusion d'un joueur en ligne (fusion.js) */
    const pos=pl.position.clone(),rot=pl.rotation.y;pl.position.set(0,0,0);pl.rotation.y=0;pl.updateMatrixWorld(true);
    const J=cfg.full?NPJ():{pel,sp,hg,lh0:legs[0].h,lk0:legs[0].k,lh1:legs[1].h,lk1:legs[1].k,as0:arms[0].sh,ae0:arms[0].e,as1:arms[1].sh,ae1:arms[1].e},P_={};for(const k in J)P_[k]=pathOf(J[k]);
    /* Y4 (joueurs en ligne, cfg.full) : accessoires, tenue, cheveux et fusion qui bougent (ailes, paillettes…) gardés animés sur la copie */
    let FX=null;if(cfg.full){FX={sOF:OF.fx.length>0,sHR:HR.fx.length>0};
      FX.accP=SLOTS.map(s_=>EQ[s_]).filter(e=>e&&ACC[e.i]&&ACC[e.i].f).map(e=>({f:ACC[e.i].f,p:pathOf(e.g)})).filter(a=>a.p);
      FX.animP=[];pl.traverse(o=>{if(o.userData&&typeof o.userData.npcAnim==='function'){const p_=pathOf(o);if(p_)FX.animP.push({f:o.userData.npcAnim,p:p_})}});
      const top=L=>L.filter(o=>{if(!o||!o.parent)return false;for(let q=o.parent;q&&q!==pl;q=q.parent)if(L.includes(q))return false;return true});
      FX.st=[...(FX.sOF?top(OF.objs):[]),...(FX.sHR?top(HR.objs):[])].map(o=>({o,p:pathOf(o),pp:o.parent===pl?[]:pathOf(o.parent)})).filter(q=>q.p&&q.pp)}
    const c=pl.clone(true);pl.position.copy(pos);pl.rotation.y=rot;
    /* own copies of the materials (the player's skin, hair and face keep changing) */
    const SH=new Set([U.uAmb,U.uL,U.uTime]);const mats=new Map(),fcan=document.createElement('canvas'),fq=GFX.low?512:1024;/* mode téléphone : visage des copies en 512 (4 fois moins de mémoire) ; ordinateur : 1024 */fcan.width=fcan.height=fq;fcan.getContext('2d').drawImage(fcv,0,0,fq,fq);const ft=new THREE.CanvasTexture(fcan);ft.anisotropy=4;
    c.traverse(o=>{if(!o.isMesh)return;const m0=o.material;if(Array.isArray(m0))return;let m=mats.get(m0);if(!m){m=m0.clone();if(m.uniforms)for(const u in m.uniforms){if(SH.has(m0.uniforms[u]))m.uniforms[u]=m0.uniforms[u];/* light, ambiance, wind stay shared */const v=m0.uniforms[u]&&m0.uniforms[u].value;if(v===ftex)m.uniforms[u].value=ft}if(m.map===ftex)m.map=ft;mats.set(m0,m)}o.material=m});
    const B={};for(const k in P_)B[k]=P_[k]?atPath(c,P_[k]):null;
    let skip=null,keepJ=[];if(FX){FX.acc=FX.accP.map(a=>({f:a.f,g:atPath(c,a.p)})).filter(a=>a.g);FX.anim=FX.animP.map(a=>({f:a.f,g:atPath(c,a.p)})).filter(a=>a.g);
      FX.st.forEach(q=>{q.cn=atPath(c,q.p);q.par=atPath(c,q.pp)});FX.st.forEach(q=>{if(q.cn&&q.cn.parent)q.cn.parent.remove(q.cn)});skip=new Set(FX.acc.map(a=>a.g));keepJ=FX.anim.map(a=>a.g)}
    mergeUnder(c,new Set(Object.values(B).filter(Boolean).concat(keepJ)),skip);c.scale.setScalar(cfg.sc||1);c.userData.B=B;
    if(FX){FX.st.forEach(q=>{if(q.par)q.par.add(q.o)});const fx=[];let trails=[];
      /* les pièces d'origine passent sur la copie : on les retire de Nova sans les effacer */
      if(FX.sOF){fx.push(...OF.fx);trails=OF.trails;OF={objs:[],fx:[],trails:[]}}if(FX.sHR){fx.push(...HR.fx);HR={objs:[],fx:[]}}
      c.userData.fx={fx,acc:FX.acc,anim:FX.anim,trails}}
    return c}
  finally{applyChar(charIdx(saveCh));applyOutfit(L_.o,L_.oc);lookX(L_);hairCol=L_.hc;applyHair(L_.h);SLOTS.forEach(unequip);Object.keys(L_.a).forEach(s=>equip(L_.a[s]));eye=keepEye;lastFace='';face('normal');resetPose()}}
/* Y4 : os de Nova (mêmes noms que userData.B des copies complètes) et posture envoyée aux autres joueurs */
function NPJ(){return {pel,sp,hg,body,lh0:legs[0].h,lk0:legs[0].k,la0:legs[0].a,lh1:legs[1].h,lk1:legs[1].k,la1:legs[1].a,as0:arms[0].sh,ae0:arms[0].e,hd0:arms[0].hd,as1:arms[1].sh,ae1:arms[1].e,hd1:arms[1].hd}}
const NPJK=[['pel','p'],['pel','r'],['sp','r'],['hg','r'],['body','p'],['body','r'],['lh0','r'],['lk0','x'],['la0','x'],['lh1','r'],['lk1','x'],['la1','x'],['as0','r'],['ae0','r'],['hd0','r'],['as1','r'],['ae1','r'],['hd1','r']];
function poseEnc(){const J=NPJ(),v=[];NPJK.forEach(([k,m])=>{const o=J[k];if(m==='p')v.push(o.position.y);else if(m==='x')v.push(o.rotation.x);else v.push(o.rotation.x,o.rotation.y,o.rotation.z)});return v.map(x=>+x.toFixed(2)).join(',')}
/* applique une posture reçue (tableau) aux os d'une copie, en douceur (k : 0..1) */
function poseDec(B,a,k){let i=0;NPJK.forEach(([n,m])=>{const o=B[n];if(m==='p'){if(o)o.position.y+=((a[i]||0)-o.position.y)*k;i++}else if(m==='x'){if(o)o.rotation.x+=((a[i]||0)-o.rotation.x)*k;i++}
  else{if(o){const r=o.rotation;r.x+=((a[i]||0)-r.x)*k;r.y+=((a[i+1]||0)-r.y)*k;r.z+=((a[i+2]||0)-r.z)*k}i+=3}})}
/* posture de repos d'une copie complète */
function poseRest(B){['pel','sp','hg','body','lh0','lk0','la0','lh1','lk1','la1','hd0','hd1'].forEach(k=>{if(B[k])B[k].rotation.set(0,0,0)});if(B.pel)B.pel.position.y=.95;if(B.body)B.body.position.y=.8;
  if(B.as0)B.as0.rotation.set(0,0,arms[0].s*-.13);if(B.as1)B.as1.rotation.set(0,0,arms[1].s*-.13);if(B.ae0)B.ae0.rotation.set(-.15,0,0);if(B.ae1)B.ae1.rotation.set(-.15,0,0)}
/* fait bouger les pièces animées d'une copie (ailes, paillettes, traînées…) : les fonctions de la tenue et des cheveux visent les os de Nova,
   donc on pose Nova un instant à la place de la copie, dans sa posture, puis on la remet */
const _fxS=[];
function npcFx(c,dt,t,st){const X=c.userData.fx;if(!X)return;
  X.acc.forEach(a=>{try{a.f(a.g,dt,t,st)}catch(e){}});X.anim.forEach(a=>{try{a.f(a.g,dt,t,st)}catch(e){}});if(!X.fx.length)return;
  const J=NPJ(),B=c.userData.B,keys=Object.keys(J);const P0=pl.position.clone(),Q0=pl.rotation.clone()/* AB2 (v162) : on garde l'ANGLE (rotation) et non le quaternion : remettre le quaternion recalculait l'angle autrement (x=π, z=π, y=π-y quand on regarde vers le sud), puis game.js remettait seulement y → Nova retournée / à l'envers 1 image sur 2 dès qu'un copain était à moins de 45 m */,S0=pl.scale.clone();
  keys.forEach((k,i)=>{const o=J[k];_fxS[i]=[o.position.clone(),o.rotation.clone()]});
  try{c.updateMatrixWorld(true);c.matrixWorld.decompose(pl.position,pl.quaternion,pl.scale);keys.forEach(k=>{const b=B[k];if(b){J[k].position.copy(b.position);J[k].quaternion.copy(b.quaternion)}});
    X.fx.forEach(f=>{try{f(dt,t,st)}catch(e){}})}
  finally{pl.position.copy(P0);pl.rotation.copy(Q0);pl.scale.copy(S0);keys.forEach((k,i)=>{J[k].position.copy(_fxS[i][0]);J[k].rotation.copy(_fxS[i][1])});pl.updateMatrixWorld(true)}}
function npcFree(c){if(!c)return;const X=c.userData.fx;if(X)(X.trails||[]).forEach(tr=>{try{tr.dispose()}catch(e){}});freeObj(c)}
/* build them one by one after the page has loaded (keeps the start fast) */
addEventListener('load',()=>{let i=0;const next=()=>{if(i>=NPCS.length)return;const o=NPCS[i++],cfg=NPCSTY[o.n];if(cfg){try{const c=snapNpc(cfg);o.g.add(c);o.nova=c;c.visible=false}catch(e){console.warn('npc2',o.n,e)}}setTimeout(next,120)};setTimeout(next,600)});
/* animate: walk cycle, waving when happy, LOD by distance */
VILLAGE.anim.push(t=>{const P=pl.position;NPCS.forEach(o=>{const c=o.nova;if(!c)return;const p=o.g.position,d=Math.hypot(p.x-P.x,p.z-P.z),near=AREA==='out'&&!inRoom&&d<NPC2.near;
  c.visible=near;o.body.visible=!near&&d<120;if(!near)return;const B=c.userData.B;const lp=o._lp||(o._lp=p.clone());const mv=Math.hypot(p.x-lp.x,p.z-lp.z);lp.copy(p);const moving=mv>.002;
  o._ph=(o._ph||0)+(moving?mv*5.2:0);const s=moving?Math.sin(o._ph):0,joy=o.joy>performance.now()/1000,cfg=NPCSTY[o.n];
  if(B.lh0){B.lh0.rotation.set(-s*.55,0,0);B.lh1.rotation.set(s*.55,0,0);B.lk0.rotation.x=Math.max(0,s)*.7;B.lk1.rotation.x=Math.max(0,-s)*.7}
  if(B.as0){if(joy){B.as0.rotation.set(-2.6+Math.sin(t*10)*.25,0,-.2);B.as1.rotation.set(-2.6-Math.sin(t*10)*.25,0,.2);B.ae0.rotation.x=-.3;B.ae1.rotation.x=-.3}
    else if(TALK&&TALK.o===o){B.as0.rotation.set(-.5+Math.sin(t*3)*.15,0,-.15);B.ae0.rotation.x=-1.1;B.as1.rotation.set(.1,0,.12);B.ae1.rotation.x=-.2}
    else{B.as0.rotation.set(s*.45,0,-.12);B.as1.rotation.set(-s*.45,0,.12);B.ae0.rotation.x=-.25;B.ae1.rotation.x=-.25}}
  if(B.pel)B.pel.position.y=.95+(moving?Math.abs(Math.cos(o._ph))*.025:Math.sin(t*1.6+o.ph)*.004)+(joy?Math.abs(Math.sin(t*9))*.1:0);
  if(B.hg)B.hg.rotation.x=cfg&&cfg.old?.12:Math.sin(t*.7+o.ph)*.04;if(B.sp)B.sp.rotation.x=cfg&&cfg.old?.1:0;
  if(o.caneG)o.caneG.visible=false})});
