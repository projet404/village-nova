'use strict';
/* ===== assets: CC0 low-poly models (Quaternius, Kenney — see TODO.md « Crédits ») loaded with GLTFLoader,
   restyled for the game (toon shading, ink outline, warmer palette) + 6 new animated companions ===== */
const GLB={},GLBW={};
const glbLoader=new THREE.GLTFLoader();
/* models are stored as base64 text (.glb files are not served by the host): fetch, decode, parse */
function glbLoadB64(url,ok,_p,err){fetch(url).then(r=>{if(!r.ok)throw new Error(r.status);return r.text()}).then(t=>{const b=atob(t.trim()),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);glbLoader.parse(u.buffer,'',ok,err)}).catch(err)}
/* skinned-safe clone (from three.js SkeletonUtils, MIT) */
function glbClone(src){const sL=new Map(),cL=new Map(),c=src.clone();const par=(a,b,f)=>{f(a,b);for(let i=0;i<a.children.length;i++)par(a.children[i],b.children[i],f)};
  par(src,c,(a,b)=>{sL.set(b,a);cL.set(a,b)});c.traverse(n=>{if(!n.isSkinnedMesh)return;const s=sL.get(n);n.skeleton=s.skeleton.clone();n.bindMatrix.copy(s.bindMatrix);n.skeleton.bones=s.skeleton.bones.map(b=>cL.get(b));n.bind(n.skeleton,n.bindMatrix)});return c}
/* ink outline that also follows skinning */
const olGlb=new THREE.MeshBasicMaterial({color:0x1f1a2b,side:THREE.BackSide});
olGlb.onBeforeCompile=sh=>{sh.uniforms.uOW={value:.012};olGlb.userData.sh=sh;sh.vertexShader='uniform float uOW;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed+=normalize(normal)*uOW;')};
const olMats={};function olFor(w){const k=w.toFixed(4);if(olMats[k])return olMats[k];const m=olGlb.clone();m.onBeforeCompile=sh=>{sh.uniforms.uOW={value:w};sh.vertexShader='uniform float uOW;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed+=normalize(normal)*uOW;')};m.customProgramCacheKey=()=>'ol'+k;return olMats[k]=m}
const tmCache={};
function toonOf(m,o={}){const c=m.color?m.color.clone().convertLinearToSRGB():new THREE.Color(1,1,1);const hsl={};c.getHSL(hsl);c.setHSL(hsl.h,Math.min(1,hsl.s*(o.sat||1.12)),Math.min(.92,hsl.l*(o.lit||1.05)+.04));
  if(o.tint)c.lerp(new THREE.Color(o.tint),o.tintK||.35);const map=m.map||null;if(map){map.encoding=THREE.LinearEncoding;map.needsUpdate=true}
  const k=c.getHexString()+(map?map.uuid:'')+(o.glow?'g':'');if(tmCache[k])return tmCache[k];
  return tmCache[k]=new THREE.MeshToonMaterial({color:c,map,gradientMap:grad,emissive:c.clone().multiplyScalar(o.glow?.6:.16),emissiveMap:map})}
/* restyle a loaded scene: toon materials, outline shells, shadows */
/* real (skinned) bounds of a scene: vertices through the bones */
function meshBox(n,box){const p=n.geometry.attributes.position,v=new V3(),st=Math.max(1,Math.floor(p.count/600));for(let i=0;i<p.count;i+=st){v.fromBufferAttribute(p,i);if(n.isSkinnedMesh)n.boneTransform(i,v);v.applyMatrix4(n.matrixWorld);box.expandByPoint(v)}return box}
function sceneBox(root){root.updateMatrixWorld(true);const b=new THREE.Box3();root.traverse(n=>{if(n.isMesh&&!n.userData.ol)meshBox(n,b)});return b}
function stylize(root,o={}){const box=sceneBox(root),sz=box.getSize(new V3()),W=Math.max(sz.x,sz.y,sz.z)*(o.ol||.011);const add=[];
  root.traverse(n=>{if(!n.isMesh||n.userData.ol)return;if(!n.geometry.boundingBox)n.geometry.computeBoundingBox();const gs=n.geometry.boundingBox.getSize(new V3()),ws=meshBox(n,new THREE.Box3()).getSize(new V3());
    const w=W*Math.max(gs.x,gs.y,gs.z)/Math.max(ws.x,ws.y,ws.z,1e-6);n.material=Array.isArray(n.material)?n.material.map(m=>toonOf(m,o)):toonOf(n.material,o);n.castShadow=true;n.receiveShadow=!!o.recv;n.frustumCulled=!n.isSkinnedMesh;
    let sh;if(n.isSkinnedMesh){sh=new THREE.SkinnedMesh(n.geometry,olFor(w));sh.bind(n.skeleton,n.bindMatrix);sh.bindMode=n.bindMode}else sh=new THREE.Mesh(n.geometry,olFor(w));
    sh.userData.ol=1;sh.frustumCulled=!n.isSkinnedMesh;add.push([n,sh])});
  add.forEach(([n,sh])=>{if(n.isSkinnedMesh){n.parent.add(sh);sh.position.copy(n.position);sh.quaternion.copy(n.quaternion);sh.scale.copy(n.scale)}else n.add(sh)});return root}
function loadGlb(name,o={}){if(!GLBW[name])GLBW[name]=new Promise(res=>glbLoadB64('models/'+name+'.txt',g=>{stylize(g.scene,o);g.scene.updateMatrixWorld(true);
  const bb=sceneBox(g.scene);g.size=bb.getSize(new V3());g.min=bb.min.clone();GLB[name]=g;res(g)},undefined,e=>{console.warn('modèle introuvable',name);GLB[name]=null;res(null)}));return GLBW[name]}
/* a model instance normalised to a height h, feet on y=0, centred; fills g now or as soon as it is loaded */
function glbPut(g,name,h,o={}){const go=gl=>{if(!gl)return;const c=glbClone(gl.scene);const s=h/(o.byW?Math.max(gl.size.x,gl.size.z):gl.size.y);c.scale.setScalar(s);c.position.set(-(gl.min.x+gl.size.x/2)*s,-gl.min.y*s,-(gl.min.z+gl.size.z/2)*s);
    if(o.ry)c.rotation.y=o.ry;g.add(c);if(o.done)o.done(c,gl)};if(GLB[name]!==undefined)go(GLB[name]);else loadGlb(name,o.st).then(go);return g}

/* ---------- new companions ---------- */
const GPETS=[
 {n:'Shiba',glb:'shiba',h:.5,dy:-.02,dz:.0,p:450,forms:['Chiot shiba','Shiba','Shiba samouraï'],anim:{idle:'Idle',walk:'Walk',run:'Gallop',jump:'Gallop_Jump',happy:'Gallop_Jump',sit:'Eating'},deco:'bandana',dc:0xd23b4b,rot:0},
 {n:'Husky',glb:'husky',h:.56,dy:-.02,p:500,forms:['Bébé husky','Husky','Husky des neiges'],anim:{idle:'Idle',walk:'Walk',run:'Gallop',jump:'Gallop_Jump',happy:'Gallop_Jump',sit:'Eating'},deco:'scarf',dc:0x3a7bff,rot:0},
 {n:'Carlin',glb:'pug',h:.36,dy:.035,ds:1.3,p:350,forms:['Mini carlin','Carlin','Carlin royal'],anim:{idle:'Idle',walk:'Jump',run:'Jump',jump:'Jump',happy:'Jump',sit:'Idle'},deco:'crown',dc:0xffd23a,rot:0,hopWalk:1},
 {n:'Grenouille',glb:'frog',h:.3,dy:.03,ds:1.9,p:300,forms:['Têtard sauteur','Grenouille','Grenouille princière'],anim:{idle:'Idle',walk:'Jump',run:'Jump',jump:'Jump',happy:'Jump',sit:'Idle'},deco:'crown',dc:0xffd23a,rot:0,hopWalk:1},
 {n:'Faon',glb:'deer',h:.8,dy:-.09,dz:.02,ds:1.1,p:650,forms:['Faon','Biche','Cerf des bois'],anim:{idle:'Idle',walk:'Walk',run:'Gallop',jump:'Gallop',happy:'Gallop',sit:'Eating'},deco:'flowers',dc:0xff9ac8,rot:0},
 {n:'Dragonnet volant',glb:'dragon_whelp',h:.55,p:1100,forms:['Œuf de feu','Dragonnet','Dragon rubis'],anim:{idle:'Flying_Idle',walk:'Flying_Idle',run:'Fast_Flying',jump:'Yes',happy:'Yes',sit:'Flying_Idle'},deco:'glow',dc:0xffb02e,fly:1,rot:0,fx:1},
];
const GPET0=PETS.length;
GPETS.forEach(g=>{PETS.push({n:g.n,k:'glb',glb:g.glb,size:1,p:g.p,fx:g.fx||0});FORMS.push(g.forms);ADULT.push({});BABY.push({})});
const _bpm=buildPetModel;
buildPetModel=function(i,st){const gp=GPETS[i-GPET0];if(!gp)return _bpm(i,st);
  const root=G(null),sk=G(root);const sc=[.58,.8,1][st];sk.scale.setScalar(sc);
  const P={D:Object.assign({},PETS[i]),idx:i,form:FORMS[i][st],st,root,sk,legs:[],wings:[],ears:[],phase:0,spd:0,yaw:0,trick:0,y:0,vy:0,sway:new THREE.Vector2(),swv:new THREE.Vector2(),fx:[],glb:gp,drawFace(){},cur:null,acts:{}};
  P.fly=!!gp.fly;
  glbPut(sk,gp.glb,gp.h,{ry:gp.rot,done:(c,gl)=>{P.model=c;P.mixer=new THREE.AnimationMixer(c);gl.animations.forEach(a=>{P.acts[a.name]=P.mixer.clipAction(a)});glbPlay(P,'idle',0);P.mixer.update(.4);
    if(st===2)petDeco(P,c,gp);if(st===0&&gp.glb==='dragon_whelp'){/* baby dragon: rounder and paler */c.traverse(n=>{if(n.isMesh&&!n.userData.ol&&n.material.color)n.material=n.material.clone(),n.material.color.lerp(new THREE.Color(0xffd8a0),.35)})}}});
  P.anim=(dt,t,P_,happy,ctx)=>{if(!P_.mixer)return;const s=P_.spd;let k=s>2.4?'run':s>.25?'walk':'idle';if(P_.vy>.5&&!P_.fly)k='jump';if(happy&&s<.25)k='happy';
    if(((ctx&&ctx.act==='assise')||P_.sitT>0)&&s<.2)k='sit';glbPlay(P_,k,.25);const a=P_.cur;if(a){a.timeScale=k==='walk'?clamp(s/(gp.hopWalk?1.2:1.4),.5,1.8):k==='run'?clamp(s/4,.7,1.6):1}P_.mixer.update(dt)};
  if(gp.fx)P.fx.push((dt,t,P_)=>{if(Math.random()<.35*(st+1)/3){const v=P_.root.position;PA.emit(v.x+rnd(-.15,.15),v.y+.25,v.z+rnd(-.15,.15),rnd(-.1,.1),rnd(.2,.5),rnd(-.1,.1),{c:Math.random()<.5?0xff5a1a:0xffd23a,s:.06,life:.5,gr:-.6})}});
  return P};
function glbPlay(P,k,fade){const nm=P.glb.anim[k];const a=P.acts[nm]||P.acts[P.glb.anim.idle];if(!a||P.cur===a)return;if(k==='happy'||k==='jump'){a.setLoop(THREE.LoopRepeat)}a.reset().fadeIn(fade).play();if(P.cur)P.cur.fadeOut(fade);P.cur=a}
/* adult accessory, sized against the model's head bone */
function petDeco(P,c,gp){let head=null,neck=null;c.traverse(n=>{if(n.isBone){const nm=n.name.toLowerCase();if(!head&&/head/.test(nm)&&!/end|top/.test(nm))head=n;if(!neck&&/neck/.test(nm))neck=n}});
  const bone=gp.deco==='bandana'||gp.deco==='scarf'?(neck||head):head;if(!bone)return;P.root.updateMatrixWorld(true);
  const bq=bone.getWorldQuaternion(new THREE.Quaternion()).invert(),bs=bone.getWorldScale(new V3()).x,ss=P.sk.scale.x,g=G(bone);
  g.quaternion.copy(bq).multiply(P.root.getWorldQuaternion(new THREE.Quaternion()));const u=gp.h*1.6*(gp.ds||1);g.scale.setScalar(ss*u/bs);
  const off=new V3(0,gp.dy||0,gp.dz||0).multiplyScalar(ss).applyQuaternion(bq).multiplyScalar(1/bs);g.position.copy(off);
  const m=Mt(gp.dc,{spec:gp.deco==='crown'?1:0});
  if(gp.deco==='crown'){const cr=G(g,[0,0,0]);M(CYL(.06,.065,.045,14,true),Mt(gp.dc,{ds:true,spec:1}),cr,null,null,.002);for(let i=0;i<6;i++){const a=i/6*TAU;M(new THREE.ConeGeometry(.013,.04,4),m,cr,[Math.sin(a)*.062,.04,Math.cos(a)*.062],null,0);M(SPH(.009,8,6),Mt(i%2?0xd23b4b:0x3a7bff,{spec:1}),cr,[Math.sin(a)*.065,0,Math.cos(a)*.065],null,0)}}
  else if(gp.deco==='bandana'||gp.deco==='scarf'){const t=M(new THREE.TorusGeometry(.085,.022,8,24),m,g,[0,0,0],[PI/2,0,0],.003);if(gp.deco==='bandana')M(new THREE.ConeGeometry(.05,.09,3),m,g,[0,-.06,.07],[PI,0,0],.002);else M(new THREE.BoxGeometry(.04,.12,.015),m,g,[.04,-.07,.06],[0,0,.2],.002)}
  else if(gp.deco==='flowers'){for(let i=0;i<7;i++){const a=(i/6-.5)*2.4;M(SPH(.022,10,8),Mt([0xff9ac8,0xffffff,0xffd84a][i%3]),g,[Math.sin(a)*.07,.11+Math.cos(a)*.03,Math.cos(a)*.03-.02],null,.0015)}}
  else if(gp.deco==='glow'){P.fx.push((dt,t,P_)=>{const v=new V3();bone.getWorldPosition(v);if(Math.random()<.5)PA.emit(v.x+rnd(-.08,.08),v.y+.05,v.z+rnd(-.08,.08),0,rnd(.3,.6),0,{c:0xffd23a,s:.05,life:.4,h:1})})}}
/* hook into updatePet: imported companions use their own skeletal animation */
const petReady=i=>{const gp=GPETS[i-GPET0];return !gp||GLB[gp.glb]!==undefined};
/* preload companions in the background */
setTimeout(()=>GPETS.forEach(g=>loadGlb(g.glb)),400);
