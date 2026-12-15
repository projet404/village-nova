'use strict';
/* v209 (BA3) : compagnons 3D pour tout le monde (modèles Sketchfab CC BY, crédits dans models/CREDITS.md).
   Ajoutés à la FIN de PETS (après papillon.js, avant shop.js qui calcule les prix PETP) : ne jamais les renuméroter.
   Fichiers .glb servis directement (models/c3_*.glb), allégés (triangles, textures WebP 512, animations rééchantillonnées).
   cp3Load(nom) : chargement direct + style toon du jeu ; loadGlb est enveloppé pour que glbPut/thumbReady (trouvailles.js) marchent aussi avec ces fichiers.
   Marche des animaux à 4 pattes sans animation de marche : cuisses balancées par le code (cp3Walk), pose de repos remise à chaque image. */
const CP3F={};/* nom de fichier -> réglages de chargement {ry, anim (boîte mesurée sur la 1re image de l'animation)} */
function cp3Style(root){/* comme stylize (assets.js), mais feuilles/ailes à trous : alphaTest, deux faces, sans contour */
  const box=sceneBox(root),sz=box.getSize(new V3()),W=Math.max(sz.x,sz.y,sz.z)*.009;const add=[];
  root.traverse(n=>{if(!n.isMesh||n.userData.ol)return;if(!n.geometry.boundingBox)n.geometry.computeBoundingBox();
    const conv=m=>{const al=!!(m.transparent||m.alphaTest>0);const nm=toonOf(m,{}).clone();if(al){nm.alphaTest=Math.max(.35,m.alphaTest||0);nm.transparent=false;nm.side=THREE.DoubleSide}nm.userData.al=al;return nm};
    n.material=Array.isArray(n.material)?n.material.map(conv):conv(n.material);n.castShadow=true;n.receiveShadow=false;n.frustumCulled=false;
    const al=(Array.isArray(n.material)?n.material:[n.material]).some(m=>m.userData.al);if(al||root.userData.nool)return;
    const gs=n.geometry.boundingBox.getSize(new V3()),ws=meshBox(n,new THREE.Box3()).getSize(new V3()),w=W*Math.max(gs.x,gs.y,gs.z)/Math.max(ws.x,ws.y,ws.z,1e-6);
    let sh;if(n.isSkinnedMesh){sh=new THREE.SkinnedMesh(n.geometry,olFor(w));sh.bind(n.skeleton,n.bindMatrix);sh.bindMode=n.bindMode}else sh=new THREE.Mesh(n.geometry,olFor(w));
    sh.userData.ol=1;sh.frustumCulled=false;add.push([n,sh])});
  add.forEach(([n,sh])=>{if(n.isSkinnedMesh){n.parent.add(sh);sh.position.copy(n.position);sh.quaternion.copy(n.quaternion);sh.scale.copy(n.scale)}else n.add(sh)});return root}
function cp3Load(name){if(GLBW[name])return GLBW[name];const o=CP3F[name]||{};
  return GLBW[name]=new Promise(res=>glbLoader.load('models/'+name+'.glb',g=>{try{
    if(o.ry)g.scene.rotation.y=o.ry;
    if(o.bind){const dn=new Set();g.scene.traverse(n=>{if(n.isSkinnedMesh&&!dn.has(n.skeleton)){dn.add(n.skeleton);n.skeleton.pose()}})/* pose d'origine (debout) : le chat est enregistré assis */}
    g.animations.forEach(a=>{let t0=1e9;a.tracks.forEach(tr=>{if(tr.times.length)t0=Math.min(t0,tr.times[0])});if(t0>.01&&t0<1e8){a.tracks.forEach(tr=>tr.shift(-t0));a.resetDuration()}});
    if(o.anim&&g.animations[0]){const mx=new THREE.AnimationMixer(g.scene);mx.clipAction(g.animations[0]).play();mx.update(0);/* boîte dans la pose de vol (aigle : le modèle de repos est plus haut) */}
    if(o.lum)cp3Lum(g.scene);
    /* v212 : maillages à enlever (contour d'origine en coque noire : Anya) ; sans contour (avatars animés par le shader) */
    if(o.hide){const rm=[];g.scene.traverse(n=>{if(n.isMesh&&[].concat(n.material).some(m=>o.hide.test(m.name||'')))rm.push(n)});rm.forEach(n=>{if(n.parent)n.parent.remove(n)})}if(o.nool)g.scene.userData.nool=1;
    /* BA6 (v214) : modèles sans normales (matériaux « unlit » : Basell, Matikane, Anya) : l'éclairage toon les rendait presque noirs */g.scene.traverse(n=>{if(n.isMesh&&n.geometry&&!n.geometry.attributes.normal)try{n.geometry.computeVertexNormals()}catch(e){}});
    cp3Style(g.scene);g.scene.updateMatrixWorld(true);const bb=sceneBox(g.scene);g.size=bb.getSize(new V3());g.min=bb.min.clone();GLB[name]=g;res(g)}catch(e){console.warn('modèle',name,e);GLB[name]=null;res(null)}},
    undefined,e=>{console.warn('modèle introuvable',name);GLB[name]=null;res(null)}))}
/* v210 (BB1) : texture sans transparence (fond noir) : le noir devient transparent (papillon féerique : plus de carrés noirs) */
function cp3Lum(root){const done=new Set();root.traverse(n=>{if(!n.isMesh)return;(Array.isArray(n.material)?n.material:[n.material]).forEach(m=>{
  const tx=m.map;if(!tx||!tx.image||done.has(tx))return;done.add(tx);const im=tx.image,w=im.width,h=im.height,cv=document.createElement('canvas');cv.width=w;cv.height=h;
  const cx=cv.getContext('2d');cx.drawImage(im,0,0);const d=cx.getImageData(0,0,w,h),a=d.data;
  for(let i=0;i<a.length;i+=4){const mx=Math.max(a[i],a[i+1],a[i+2]);a[i+3]=Math.max(0,Math.min(255,(mx-10)*10))}
  cx.putImageData(d,0,0);tx.image=cv;tx.needsUpdate=true;m.transparent=true;m.alphaTest=.5;if(m.emissiveMap===tx)m.emissiveMap=null})})}
{const _lg=loadGlb;loadGlb=function(name,o){if(CP3F[name])return cp3Load(name);return _lg.apply(this,arguments)}}

/* ---- les compagnons ---- (h = hauteur adulte, ou largeur si byW ; legs = os des cuisses [avant g, avant d, arrière g, arrière d]) */
const CP3=[
 {n:'Chat siamois',f:'c3_chat',h:.42,ry:-PI/2,p:400,forms:['Chaton siamois','Chat siamois','Chat des étoiles'],legs:['j_l_humerous','j_r_humerous','j_l_femur','j_r_femur'],amp:.7,stride:3.4,idle:1},
 {n:'Tigre blanc',f:'c3_tigre',h:1.0,p:1400,forms:['Bébé tigre','Tigre blanc','Tigre des neiges'],legs:['l_femurRibbonFront_00','r_femurRibbonFront_00','l_femurRibbon_00','r_femurRibbon_00'],amp:.42,stride:2.2,idle:1},
 {n:'Pigeon guerrier',f:'c3_pigeon',h:.5,ry:PI/2,p:450,forms:['Pigeonneau','Pigeon guerrier','Pigeon champion'],hop:1},
 {n:'Aigle blanc',f:'c3_aigle',h:1.3,byW:1,ry:-PI/2,anim:1,p:1300,forms:['Aiglon','Aigle blanc','Aigle royal'],fly:1,fy:.35},
 {n:'Papillon bleu',f:'c3_papillon',h:.4,byW:1,p:350,forms:['Petit papillon bleu','Papillon bleu','Papillon saphir'],fly:1,fy:.5,flap:1},
 {n:'Papillon féerique',f:'c3_papfee',h:.5,byW:1,p:500,forms:['Petit papillon féerique','Papillon féerique','Papillon des fées'],fly:1,fy:.5,flap:1,glow:1},
];
CP3.forEach(c=>{CP3F[c.f]={ry:c.ry||0,anim:!!c.anim,bind:!!c.legs,lum:!!c.glow}});
const CP30=PETS.length;
CP3.forEach(c=>{PETS.push({n:c.n,k:'glb',glb:c.f,size:1,p:c.p,fx:c.glow?1:0});FORMS.push(c.forms);ADULT.push({});BABY.push({})});
{const _b=buildPetModel;buildPetModel=function(i,st){const cp=CP3[i-CP30];if(!cp)return _b(i,st);
  const root=G(null),sk=G(root);const sc=[.55,.78,1][st]*(st===2&&cp.n==='Tigre blanc'?1.08:1);sk.scale.setScalar(sc);
  const P={D:Object.assign({},PETS[i]),idx:i,form:FORMS[i][st],st,root,sk,legs:[],wings:[],ears:[],phase:0,spd:0,yaw:0,trick:0,y:0,vy:0,sway:new THREE.Vector2(),swv:new THREE.Vector2(),fx:[],
    glb:{anim:{}},cp3:cp,drawFace(){},cur:null,acts:{},ph3:0};
  P.fly=!!cp.fly;
  glbPut(sk,cp.f,cp.h,{byW:!!cp.byW,done:(c,gl)=>{P.model=c;c.userData.y0=c.position.y;c.userData.rz0=c.rotation.z;
    /* os : pose de repos (pour la marche) */
    if(cp.legs){P.rest=[];c.traverse(n=>{if(n.isBone)P.rest.push([n,n.quaternion.clone(),n.position.clone()])});
      root.updateMatrixWorld(true);const qc=c.getWorldQuaternion(new THREE.Quaternion()),side=new V3(1,0,0).applyQuaternion(qc);
      P.lg=cp.legs.map((nm,k)=>{let b=null;c.traverse(n=>{if(!b&&n.isBone&&n.name.indexOf(nm)===0)b=n});if(!b)return null;
        const ax=side.clone().applyQuaternion(b.getWorldQuaternion(new THREE.Quaternion()).invert()).normalize();return {b,ax,q0:b.quaternion.clone(),o:k===0||k===3?0:PI}}).filter(Boolean)}
    if(gl.animations.length){P.mixer=new THREE.AnimationMixer(c);P.idleA=P.mixer.clipAction(gl.animations[0]);P.idleA.play();P.cur=P.idleA;P.mixer.update(Math.random()*2)}
    if(st===0)c.traverse(n=>{if(n.isMesh&&!n.userData.ol&&n.material&&n.material.color&&!Array.isArray(n.material)){n.material=n.material.clone();n.material.color.lerp(new THREE.Color(0xffffff),.18)}});
    if(st===2)cp3Deco(P,c,cp)}});
  const q=new THREE.Quaternion();
  P.anim=(dt,t,P_,happy,ctx)=>{const c=P_.model;if(!c)return;const s=P_.spd,cp_=P_.cp3;
    if(cp_.legs&&P_.lg&&s>.25){/* marche / course : pose de repos + cuisses qui balancent */
      if(P_.cur){P_.cur.stop();P_.cur=null}P_.rest.forEach(([b,qq,pp])=>{b.quaternion.copy(qq);b.position.copy(pp)});
      P_.ph3+=dt*Math.min(s,7)*cp_.stride/(P_.sk.scale.x||1);const a=cp_.amp*Math.min(1,.45+s/4);
      P_.lg.forEach(L=>{q.setFromAxisAngle(L.ax,Math.sin(P_.ph3+L.o)*a);L.b.quaternion.copy(L.q0).multiply(q)});
      c.position.y=c.userData.y0+Math.abs(Math.sin(P_.ph3))*.025*cp_.h;return}
    if(cp_.hop){/* pigeon (sans squelette) : petits sauts et dandinement */
      if(s>.25){P_.ph3+=dt*Math.min(s,7)*5;c.position.y=c.userData.y0+Math.abs(Math.sin(P_.ph3))*.09*cp_.h;c.rotation.z=c.userData.rz0+Math.sin(P_.ph3)*.12}
      else{P_.ph3+=dt*2;c.position.y=c.userData.y0+(happy?Math.abs(Math.sin(t*9))*.12*cp_.h:0);c.rotation.z=c.userData.rz0+Math.sin(P_.ph3)*.03}return}
    if(cp_.legs){c.position.y=c.userData.y0;if(!P_.cur&&P_.idleA){P_.rest.forEach(([b,qq,pp])=>{b.quaternion.copy(qq);b.position.copy(pp)});P_.cur=P_.idleA;P_.cur.reset().play()}}
    if(cp_.flap){c.position.y=c.userData.y0+Math.sin(t*3+P_.idx)*.04}
    if(P_.mixer){if(P_.cur)P_.cur.timeScale=cp_.fly?clamp(.8+s/4,.8,cp_.flap?2.5:1.6):happy?1.5:1;P_.mixer.update(dt)}};
  if(cp.glow)P.fx.push((dt,t,P_)=>{if(Math.random()<.3*(st+1)/3){const v=P_.root.position;PA.emit(v.x+rnd(-.2,.2),v.y+.2,v.z+rnd(-.2,.2),0,rnd(.1,.3),0,{c:Math.random()<.5?0xff9ae8:0x9ae0ff,s:.05,life:.7,h:1})}});
  return P}}
/* forme spéciale : petite couronne dorée au-dessus de la tête (point le plus haut du modèle), étincelles */
function cp3Deco(P,c,cp){P.root.updateMatrixWorld(true);const v=new V3(),top=new V3(0,-1e9,0);
  c.traverse(o=>{const a=o.isMesh&&!o.userData.ol&&o.geometry&&o.geometry.attributes.position;if(!a)return;const st=Math.max(1,Math.floor(a.count/800));for(let k=0;k<a.count;k+=st){v.fromBufferAttribute(a,k);if(o.isSkinnedMesh)o.boneTransform(k,v);v.applyMatrix4(o.matrixWorld);if(v.y>top.y)top.copy(v)}});
  if(!cp.legs){P.fx.push((dt,t,P_)=>{if(Math.random()<.35){const p=P_.root.position;PA.emit(p.x+rnd(-.3,.3),p.y+rnd(0,.4),p.z+rnd(-.3,.3),0,rnd(.1,.3),0,{c:0xffd23a,s:.05,life:.6,h:1})}});return}
  let hd=null;c.traverse(n=>{if(!hd&&n.isBone&&/head/i.test(n.name)&&!/nub|end/i.test(n.name))hd=n});const par=hd||P.sk,g=G(par);/* posée sur l'os de la tête : elle suit le chat qui s'assoit */
  g.position.copy(par.worldToLocal(top.clone().add(new V3(0,.01,0))));g.quaternion.copy(par.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(P.root.getWorldQuaternion(new THREE.Quaternion())));
  g.scale.setScalar(cp.h*2.4*P.sk.scale.x/par.getWorldScale(new V3()).x);
  const gold=Mt(0xffc83a,{ds:true,spec:1});M(CYL(.06,.065,.045,14,true),gold,g,[0,.02,0],null,.002);
  for(let i=0;i<6;i++){const a=i/6*TAU;M(new THREE.ConeGeometry(.013,.04,4),gold,g,[Math.sin(a)*.062,.06,Math.cos(a)*.062],null,0);M(SPH(.009,8,6),Mt(i%2?0xd23b4b:0x3a7bff,{spec:1}),g,[Math.sin(a)*.065,.02,Math.cos(a)*.065],null,0)}}
