'use strict';
/* ===== nuit 5 : finitions — vrais reflets dans les miroirs du coiffeur (réflexion plane rendue à la volée) ===== */
const MIRR={rt:null,cam:new THREE.PerspectiveCamera(),tm:new THREE.Matrix4(),list:[],mat:null,R:null};
function mirrorSetup(R){if(R.mirrors)return;const L=[];R.g.traverse(o=>{if(o.isMesh&&o.geometry&&o.geometry.type==='PlaneGeometry'&&o.material&&o.material.color&&o.material.color.getHex()===0xb8d4ea)L.push(o)});
  if(!L.length){R.mirrors=[];return}
  if(!MIRR.rt){MIRR.rt=new THREE.WebGLRenderTarget(512,512);MIRR.mat=new THREE.ShaderMaterial({uniforms:{tD:{value:MIRR.rt.texture},tM:{value:MIRR.tm}},
    vertexShader:'uniform mat4 tM;varying vec4 vU;void main(){vU=tM*modelMatrix*vec4(position,1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform sampler2D tD;varying vec4 vU;void main(){vec4 c=texture2DProj(tD,vU);gl_FragColor=vec4(mix(c.rgb,vec3(.78,.88,.96),.12)+.03,1.);}'})}
  L.forEach(m=>{m.material=MIRR.mat});R.mirrors=L}
const _mp=new V3(),_mn=new V3(),_mv=new V3(),_mt=new V3(),_mr=new THREE.Matrix4(),_mpl=new THREE.Plane(),_mq=new THREE.Vector4(),_mc=new THREE.Vector4();
/* the renderer is called R in core.js and the room is R too: keep the renderer reachable */
const RENDERER=R;
function mirrorTick(){const room=inRoom&&inRoom.room;if(!room||!room.mirrors||!room.mirrors.length)return;const r=RENDERER,m=room.mirrors;
  const mm=m[Math.floor(m.length/2)];mm.updateMatrixWorld();_mp.setFromMatrixPosition(mm.matrixWorld);_mr.extractRotation(mm.matrixWorld);_mn.set(0,0,1).applyMatrix4(_mr);_mv.subVectors(_mp,C.position);if(_mv.dot(_mn)>0)return;
  _mv.reflect(_mn).negate().add(_mp);_mr.extractRotation(C.matrixWorld);_mt.set(0,0,-1).applyMatrix4(_mr).add(C.position);_mt.subVectors(_mp,_mt).reflect(_mn).negate().add(_mp);
  const vc=MIRR.cam;vc.position.copy(_mv);vc.up.set(0,1,0).applyMatrix4(_mr).reflect(_mn);vc.lookAt(_mt);vc.far=C.far;vc.updateMatrixWorld();vc.projectionMatrix.copy(C.projectionMatrix);vc.projectionMatrixInverse.copy(C.projectionMatrixInverse);
  MIRR.tm.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
  _mpl.setFromNormalAndCoplanarPoint(_mn,_mp).applyMatrix4(vc.matrixWorldInverse);_mc.set(_mpl.normal.x,_mpl.normal.y,_mpl.normal.z,_mpl.constant);const e=vc.projectionMatrix.elements;
  _mq.set((Math.sign(_mc.x)+e[8])/e[0],(Math.sign(_mc.y)+e[9])/e[5],-1,(1+e[10])/e[14]);_mc.multiplyScalar(2/_mc.dot(_mq));e[2]=_mc.x;e[6]=_mc.y;e[10]=_mc.z+1;e[14]=_mc.w;
  m.forEach(q=>q.visible=false);const sh=r.shadowMap.autoUpdate,prev=r.getRenderTarget();
  try{r.shadowMap.autoUpdate=false;r.setRenderTarget(MIRR.rt);r.clear();r.render(S,vc)}catch(e){}finally{r.setRenderTarget(prev);r.shadowMap.autoUpdate=sh;m.forEach(q=>q.visible=true)}}
{const _es=enterShop;enterShop=function(s){_es(s);if(s.kind==='coiffeur'&&inRoom)try{mirrorSetup(inRoom.room)}catch(e){console.warn(e)}}}
{let mt=0;VILLAGE.anim.push(t=>{if(!inRoom||!inRoom.room.mirrors||t-mt<1/30)return;mt=t;mirrorTick()})}
/* ===== performances : fusion des maillages statiques des quartiers créés après la fusion générale (camping des Pins) ===== */
function lateMerge(root){const snap=new Map(),movers=new Set();root.traverse(o=>{o.updateMatrix();snap.set(o,o.matrix.clone())});
  [1.3,4.7,9.1].forEach(t=>VILLAGE.anim.forEach(f=>{try{f(t)}catch(e){}}));root.traverse(o=>{o.updateMatrix();if(!o.matrix.equals(snap.get(o)))movers.add(o)});return mergeStatic(root,movers)}
addEventListener('load',()=>{try{if(typeof GC!=='undefined'&&GC.bal&&GC.bal[0]){let r=GC.bal[0].g;while(r.parent&&r.parent!==S)r=r.parent;if(r.parent===S)lateMerge(r)}}catch(e){console.warn('lateMerge',e)}});
/* edge lines (contours noirs des boîtes) of the old village: one draw call per 80 m cell instead of one per box */
function mergeEdges(){const n0=(typeof PK!=='undefined'&&PK.n0)||S.children.length;const ex=new Set();if(typeof LOTS!=='undefined')LOTS.list.forEach(L=>ex.add(L.P));if(VILLAGE.beds&&VILLAGE.beds[0]&&VILLAGE.beds[0].P)ex.add(VILLAGE.beds[0].P);
  const dyn=new Set([...(GR.dyn||[]),...(GR.dynLac||[])]);const roots=S.children.slice(0,n0).filter(o=>!o.isLineSegments&&!o.isInstancedMesh&&!o.isPoints&&!ex.has(o)&&!dyn.has(o)&&o!==pl&&o!==sky&&!(typeof pet!=='undefined'&&pet&&o===pet.root));
  const snap=new Map(),movers=new Set();roots.forEach(r=>r.traverse(o=>{o.updateMatrixWorld();snap.set(o,o.matrixWorld.clone())}));[2.2,6.9].forEach(t=>VILLAGE.anim.forEach(f=>{try{f(t)}catch(e){}}));
  roots.forEach(r=>r.traverse(o=>{o.updateMatrixWorld();if(!o.matrixWorld.equals(snap.get(o)))movers.add(o)}));
  const cells=new Map();let n=0;roots.forEach(r=>r.traverse(o=>{if(!o.isLineSegments||o.material!==edgeM||o.layers.mask!==1)return;let p=o;while(p){if(movers.has(p)||!p.visible||ex.has(p))return;p=p.parent}
    const g=o.geometry,P=g.attributes.position,ix=g.index;const c=new V3().setFromMatrixPosition(o.matrixWorld),k=Math.floor(c.x/80)+','+Math.floor(c.z/80);let L=cells.get(k);if(!L)cells.set(k,L=[]);
    const v=new V3();const push=i=>{v.fromBufferAttribute(P,i).applyMatrix4(o.matrixWorld);L.push(v.x,v.y,v.z)};if(ix)for(let i=0;i<ix.count;i++)push(ix.getX(i));else for(let i=0;i<P.count;i++)push(i);o.layers.set(31);n++}));
  cells.forEach(L=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(L,3));g.computeBoundingSphere();S.add(new THREE.LineSegments(g,edgeM))});return n}
addEventListener('load',()=>{setTimeout(()=>{try{mergeEdges()}catch(e){console.warn('mergeEdges',e)}},50)});
/* loose top-level boxes (accrobranche, decor added after the general merge): gather them by 80 m cell and merge them */
function mergeLoose(){const dyn=new Set([...(GR.dyn||[]),...(GR.dynLac||[])]);if(typeof PROPS!=='undefined')PROPS.forEach(q=>q.g&&dyn.add(q.g));
  const cand=S.children.filter(o=>o.isMesh&&!o.isInstancedMesh&&!dyn.has(o)&&o.visible&&o.layers.mask===1&&o!==sky&&o.children.every(c=>(c.isLineSegments&&c.material===edgeM)||c.userData.ol)&&matKey(o));
  const snap=new Map();cand.forEach(o=>{o.updateMatrixWorld();snap.set(o,o.matrixWorld.clone())});[3.3,8.1].forEach(t=>VILLAGE.anim.forEach(f=>{try{f(t)}catch(e){}}));
  const keep=cand.filter(o=>{o.updateMatrixWorld();return o.matrixWorld.equals(snap.get(o))});const cells=new Map();
  keep.forEach(o=>{const k=Math.floor(o.position.x/80)+','+Math.floor(o.position.z/80);let c=cells.get(k);if(!c){c=G(S);cells.set(k,c)}c.attach(o)});let n=0;cells.forEach(c=>{const r=mergeStatic(c,new Set());n+=r[1]});return [keep.length,n]}
addEventListener('load',()=>{setTimeout(()=>{try{mergeLoose()}catch(e){console.warn('mergeLoose',e)}},80)});
/* big instanced meshes (trees, fences, lamps…) were always drawn whole: split them into 60 m chunks that the camera can skip */
function chunkInstances(){const list=S.children.filter(o=>o.isInstancedMesh&&o.count>48&&!o.userData.chunk);let made=0;const m=new THREE.Matrix4(),p=new V3(),q=new THREE.Quaternion(),sc=new V3();
  list.forEach(im=>{if(!im.geometry.boundingSphere)im.geometry.computeBoundingSphere();const gr=im.geometry.boundingSphere.radius+im.geometry.boundingSphere.center.length();const cells=new Map();
    for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);m.decompose(p,q,sc);const k=Math.floor(p.x/60)+','+Math.floor(p.z/60);let c=cells.get(k);if(!c)cells.set(k,c=[]);c.push({m:m.clone(),p:p.clone(),s:Math.max(sc.x,sc.y,sc.z)})}
    if(cells.size<2)return;cells.forEach(L=>{const g=im.geometry.clone();const ctr=L.reduce((a,b)=>a.add(b.p),new V3()).multiplyScalar(1/L.length);let r=0;L.forEach(e=>{r=Math.max(r,e.p.distanceTo(ctr)+gr*e.s)});g.boundingSphere=new THREE.Sphere(ctr,r);
      const n=new THREE.InstancedMesh(g,im.material,L.length);L.forEach((e,i)=>n.setMatrixAt(i,e.m));n.castShadow=im.castShadow;n.receiveShadow=im.receiveShadow;n.frustumCulled=true;n.userData.chunk=1;S.add(n);made++});
    S.remove(im)});return made}
addEventListener('load',()=>{setTimeout(()=>{try{chunkInstances()}catch(e){console.warn('chunkInstances',e)}},120)});
/* chimney smoke near the camera */
{let ct=0;const v=new V3();VILLAGE.anim.push(t=>{if(t-ct<.12||!VILLAGE.chims||AREA!=='out')return;ct=t;for(let i=VILLAGE.chims.length-1;i>=0;i--){const c=VILLAGE.chims[i];/* v195 (AV20) : maison vendue ou refaite = plus dans la scène : plus de fumée */if(!chimOn(c)){VILLAGE.chims.splice(i,1);continue}if(!c.w){c.g.updateMatrixWorld(true);c.w=c.g.localToWorld(c.p.clone())}if(Math.abs(c.w.x-C.position.x)>70||Math.abs(c.w.z-C.position.z)>70)continue;
  if(Math.random()<.5)PN.emit(c.w.x+rnd(-.1,.1),c.w.y,c.w.z+rnd(-.1,.1),rnd(-.05,.15),rnd(.4,.7),rnd(-.05,.05),{c:0xe8e6f0,s:.35,life:3.2,gr:2.2,sw:.2})}})}
/* v195 (AV20, AV3) : une cheminée fume tant que sa maison est dans la scène ; se poser sur une cheminée qui fume = « Tu t'es brûlé les fesses ! » et -5 points */
function chimOn(c){let o=c.g;while(o.parent)o=o.parent;return o===S}
{let bt=-9,ck=0;VILLAGE.anim.push(t=>{if(t-ck<.1||!VILLAGE.chims||AREA!=='out'||RIDE.on)return;ck=t;const P=pl.position;if(t-bt<4)return;/* v196 (AV3) : posée sur un toit, groundNow = le toit : ne plus exiger d'être loin au-dessus du « sol » */
  for(const c of VILLAGE.chims){if(!c.w||Math.abs(c.w.x-P.x)>1.1||Math.abs(c.w.z-P.z)>1.1)continue;const dy=P.y-c.w.y;if(dy<-2.4||dy>.9)continue;if(!(P.y>groundNow-.3&&vy<=.5)&&dy<-.4)continue;/* v196 (AV3) : posée sur le toit à côté de la cheminée, ou dans la fumée */
    bt=t;addPts(-5);vy=Math.max(vy||0,6);if(typeof FLY!=='undefined'&&FLY.h!=null)FLY.h=P.y+3;jumped=true;try{BRU.play('sizzle');BRU.play('boing')}catch(e){}PA.burst(P.x,P.y+.3,P.z,24,1.4,{c:()=>Math.random()<.5?0xff7a2a:0x6a6470});
    const msg='<p style="font-size:40px;text-align:center;margin:4px 0">🔥🍑</p><p style="text-align:center"><b>Aïe ! Tu t’es brûlé les fesses !</b><br>Une cheminée qui fume, c’est chaud. <b>−5 points</b>.</p>';
    if(typeof m2Open==='function')m2Open('Tu t’es brûlé les fesses !',msg);else toast('🔥 Aïe ! Tu t’es brûlé les fesses ! −5 points');break}})}
/* ===== performances (téléphones) : les grands maillages fusionnés couvraient tout le village (rayon ~200 m) et étaient
   donc toujours dessinés en entier, même hors de vue : on les recoupe en carrés de 50 m que la caméra peut ignorer ===== */
function chunkBig(CELL,MINR){CELL=CELL||50;MINR=MINR||45;const list=[];
  S.traverse(o=>{if(!(o.isMesh||o.isLineSegments)||o.isInstancedMesh||o.isSkinnedMesh||o.layers.mask!==1||o.morphTargetInfluences||o===sky)return;const g=o.geometry;if(!g||!g.attributes.position||g.type!=='BufferGeometry'||g.index)return;/* seulement les maillages fusionnés (mergeStatic / mergeEdges) */
    if(!g.boundingSphere)g.computeBoundingSphere();o.updateMatrixWorld();if(g.boundingSphere.radius*o.matrixWorld.getMaxScaleOnAxis()>MINR&&g.attributes.position.count>300)list.push(o)});
  let made=0;const v=new V3();
  list.forEach(o=>{let g=o.geometry;if(g.index)g=g.toNonIndexed();const P=g.attributes.position,per=o.isLineSegments?2:3,n=Math.floor(P.count/per),cells=new Map();
    for(let t=0;t<n;t++){v.set(0,0,0);for(let j=0;j<per;j++){v.x+=P.getX(t*per+j);v.y+=P.getY(t*per+j);v.z+=P.getZ(t*per+j)}v.multiplyScalar(1/per).applyMatrix4(o.matrixWorld);
      const k=Math.floor(v.x/CELL)+','+Math.floor(v.z/CELL);let c=cells.get(k);if(!c)cells.set(k,c=[]);c.push(t)}
    if(cells.size<2)return;const names=Object.keys(g.attributes);
    cells.forEach(T=>{const G2=new THREE.BufferGeometry();
      names.forEach(nm=>{const a=g.attributes[nm];if(a.isInterleavedBufferAttribute)return;const s=a.itemSize,arr=new a.array.constructor(T.length*per*s);let w=0;
        T.forEach(t=>{for(let j=0;j<per;j++){const i=(t*per+j)*s;for(let q=0;q<s;q++)arr[w++]=a.array[i+q]}});G2.setAttribute(nm,new THREE.BufferAttribute(arr,s,a.normalized))});
      G2.computeBoundingSphere();const m=o.isLineSegments?new THREE.LineSegments(G2,o.material):new THREE.Mesh(G2,o.material);
      m.position.copy(o.position);m.quaternion.copy(o.quaternion);m.scale.copy(o.scale);m.castShadow=o.castShadow;m.receiveShadow=o.receiveShadow;m.renderOrder=o.renderOrder;m.userData.chunk=1;o.parent.add(m);made++});
    if(g!==o.geometry)g.dispose();o.layers.set(31)});
  return [list.length,made]}
addEventListener('load',()=>{setTimeout(()=>{try{chunkBig()}catch(e){console.warn('chunkBig',e)}},250)});
/* résolution adaptative, brume, petits objets lointains cachés, bouton Graphismes : voir gfx.js */
