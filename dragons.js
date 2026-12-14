'use strict';
/* ===== AV (14 déc.) : compagnons spéciaux de l'adulte responsable (« le big boss ») =====
   Modèles 3D importés (Sketchfab, licence CC BY 4.0 : auteurs dans models/CREDITS.md), allégés pour le téléphone
   (images réduites en WebP, moins de triangles, animations compactées) : models/dg_*.glb.
   Seulement pour le compte « adulte responsable » (NET.admin) : onglet Compagnon de la garde-robe, section « 👑 Compagnons spéciaux ».
   Pas d'évolution. Ils suivent Nova (marche, course, vol), crachent du feu (devant / vers le ciel), rugissent, changent de couleur,
   on monte dessus (jeune et adultes, pas le bébé). Les autres joueurs les voient : champ en ligne RNET.ext.dg (feu, cri, monture).
   Bouton rond 🐉 (#dgDot, à côté des actions) = menu du compagnon. Préfixe des noms : DG / dg. */
const DGS=[
 {k:'bebe',n:'Bébé dragon',e:'🐲',age:0,f:'dg_bebe',H:.95,fly:1,fire:1,ride:0,v:'bebe',cl:{idle:'Take 001',joy:'joie',sad:'triste'},
  hip:/Hip_J_([LR])_RK/,knee:/Knee_J_([LR])_RK/,wing:/^Wing_01_J_([LR])/,mouth:/Jaw_J/,mot:['dg_bebe_m2.webp','dg_bebe_m3.webp'],motN:['Vert','Rose','Bleu']},
 {k:'jeune',n:'Jeune dragon',e:'🐉',age:1,f:'dg_jeune',H:1.5,fly:1,fire:1,ride:1,v:'jeune',cl:{idle:'Take 001'},eyes:/^eye[LR]/,seat:{y:.62,z:.38},hop:1},
 {k:'adulte',n:'Grand dragon',e:'🐉',age:2,f:'dg_adulte',S:2.6,fly:1,fire:1,ride:1,v:'adulte',cl:{idle:'idle',run:'running',fly:'flying'},mouth:/fireBreath/,seatB:/^spine_03/,rmc:1,flm:1.5},
 {k:'fee',n:'Dragon des fées',e:'🧚',age:2,f:'dg_fee',H:2.2,fly:1,fire:1,ride:1,v:'fee',float:1,flap:1,seat:{y:.42,z:.5},
  rig:{cx:0,xin:.003,xout:.02,yf:0,lift:.004,legs:[{z0:.004,z1:.05,zp:.028,yh:.032,fb:1},{z0:-.05,z1:-.006,zp:-.028,yh:.032,fb:0}]}},
 {k:'etoile',n:'Dragon des étoiles',e:'✨',age:2,f:'dg_etoile',H:2.6,fly:1,fire:1,ride:1,v:'adulte',float:1,seat:{y:.5,z:.42},sx:-.07,
  rig:{cx:-.07,xin:.15,xout:1.3,yf:-1.24,lift:.15,legs:[{z0:-.8,z1:.35,zp:-.25,yh:0,fb:1},{z0:-2.4,z1:-1.15,zp:-1.75,yh:-.1,fb:0}],wing:{xi:1.05,xo:1.8,yl:.25,yb:.35,zm:-.7,px:.9,py:1,xc:-2.45}}},
 {k:'phenix',n:'Phénix géant',e:'🔥',age:2,f:'dg_phenix',L:4.6,rot:-PI/2,fly:1,fire:0,ride:1,v:'phenix',cl:{idle:'Take 001'},float:1,seatB:/^B_Spine/,rmc:2},
 {k:'trex',n:'T-rex',e:'🦖',age:2,f:'dg_trex',H:2.4,fly:0,fire:0,ride:1,v:'trex',cl:{bite:'Animation'},hip:/^bn_(Left|Right)UpLeg\d/,knee:/^bn_(Left|Right)Leg\d/,foot:/^bn_(Left|Right)Foot\d/,mouth:/^bn_Jaw/,seatB:/^bn_Spine2/,bind:1,olm:.014,jaw:[0,0,.652,.758]},
];
const DGAGE=['bébé','jeune','adulte'];
const DG={me:null,gl:{},gw:{},petHid:null,net:new Map(),fireN:0,voiceN:0,emoN:0,emoK:0,menuOpen:false};
const DGR={on:false};
SV.dg=SV.dg||{k:null,c:{},m:{}};SV.dg.c=SV.dg.c||{};SV.dg.m=SV.dg.m||{};
function dgAdm(){return typeof NET!=='undefined'&&!!NET&&!!NET.admin}
function dgDef(k){return DGS.find(d=>d.k===k)||null}

/* ---------- chargement : un fichier .glb par modèle, préparé une seule fois ---------- */
function dgStyle(root,s,def){const box=sceneBox(root),sz=box.getSize(new V3()),W=Math.min(Math.max(sz.x,sz.y,sz.z)*.009,((def&&def.olm)||.028)/(s||1))/* v189 : contour 2,8 cm au plus (T-rex : 1,4 cm) */;const add=[];
  root.traverse(n=>{if(!n.isMesh||n.userData.ol)return;
    const conv=m=>{const al=!!(m.transparent||m.alphaTest>0);let nm;
      if(m.isMeshBasicMaterial){nm=m.clone();if(nm.map){nm.map.encoding=THREE.LinearEncoding;nm.map.needsUpdate=true}}
      else nm=toonOf(m,{}).clone();
      nm.name=m.name||'';if(al){nm.alphaTest=Math.max(.35,m.alphaTest||0);nm.transparent=false;nm.side=THREE.DoubleSide}nm.userData.al=al;return nm};
    n.material=Array.isArray(n.material)?n.material.map(conv):conv(n.material);n.castShadow=true;n.receiveShadow=false;n.frustumCulled=false;
    if([].concat(n.material).some(m=>m.userData.al||m.isMeshBasicMaterial))return;/* pas de contour autour des plumes et voiles transparentes */
    if(!n.geometry.boundingBox)n.geometry.computeBoundingBox();const gs=n.geometry.boundingBox.getSize(new V3()),ws=meshBox(n,new THREE.Box3()).getSize(new V3());
    const w=W*Math.max(gs.x,gs.y,gs.z)/Math.max(ws.x,ws.y,ws.z,1e-6);let sh;
    if(n.isSkinnedMesh){sh=new THREE.SkinnedMesh(n.geometry,olFor(w));sh.bind(n.skeleton,n.bindMatrix);sh.bindMode=n.bindMode}else sh=new THREE.Mesh(n.geometry,olFor(w));
    sh.userData.ol=1;sh.userData.ow=w;sh.frustumCulled=false;add.push([n,sh])});
  add.forEach(([n,sh])=>{if(n.isSkinnedMesh){n.parent.add(sh);sh.position.copy(n.position);sh.quaternion.copy(n.quaternion);sh.scale.copy(n.scale)}else n.add(sh)})}
function dgLoad(def){if(!DG.gw[def.k])DG.gw[def.k]=new Promise(res=>glbLoader.load('models/'+def.f+'.glb',g=>{try{
    /* certaines animations ne commencent qu'au bout de quelques secondes dans le fichier (bébé : joie, triste) : on les recale à 0 */
    g.animations.forEach(c=>{let t0=Infinity;c.tracks.forEach(tr=>{if(tr.times.length>1)t0=Math.min(t0,tr.times[0])});
      if(t0>.05&&t0<Infinity){c.tracks.forEach(tr=>tr.shift(-t0));c.resetDuration()}});
    /* taille mesurée dans la pose de départ de l'animation de repos */
    const ic=def.bind?null:def.cl&&(g.animations.find(a=>a.name===def.cl.idle)||g.animations[0]);/* T-rex : pose de repos du modèle (le début de la morsure est tordu) */let mx=null;
    if(ic){mx=new THREE.AnimationMixer(g.scene);mx.clipAction(ic).play();mx.update(0)}
    g.scene.updateMatrixWorld(true);g.box=sceneBox(g.scene);{const z=g.box.getSize(new V3());dgStyle(g.scene,def.S||(def.L?def.L/Math.max(z.x,z.z):def.H/z.y),def)}
    if(mx){mx.stopAllAction();mx.uncacheRoot(g.scene)}
    DG.gl[def.k]=g;res(g)}catch(e){console.warn('compagnon spécial',def.k,e);DG.gl[def.k]=null;res(null)}},undefined,e=>{console.warn('modèle introuvable',def.f,e);DG.gl[def.k]=null;res(null)}));
  return DG.gw[def.k]}
const DGTX={};function dgTex(f){if(!DGTX[f]){const t=new THREE.TextureLoader().load('models/'+f);t.flipY=false;t.encoding=THREE.LinearEncoding;DGTX[f]=t}return DGTX[f]}

/* ---------- un compagnon dans la scène ---------- */
const _dgQ=new THREE.Quaternion(),_dgQ2=new THREE.Quaternion(),_dgM=new THREE.Matrix4(),_dgV=new V3(),_dgA=new V3();
function dgInst(def,g){const root=G(null),piv=G(root);piv.rotation.y=def.rot||0;const c=glbClone(g.scene);
  const I={def,root,piv,c,mixer:null,acts:{},cur:null,spd:0,y:0,yaw:0,ph:0,lp:null,fire:0,fmode:0,emo:0,emoK:'',tint:null,mot:0,mats:[],legs:[],wings:[],mouth:null,eyes:[],flapU:{value:0},air:false,hidden:false};
  c.traverse(n=>{if(n.isMesh&&!n.userData.ol){const cl=m=>{const q=m.clone();q.userData.al=m.userData.al;I.mats.push({m:q,c0:q.color?q.color.clone():null,e0:q.emissive?q.emissive.clone():null,map0:q.map||null});return q};
      n.material=Array.isArray(n.material)?n.material.map(cl):cl(n.material)}});
  const sz=g.box.getSize(new V3()),ctr=g.box.getCenter(new V3());
  const s=def.S||(def.L?def.L/Math.max(sz.x,sz.z):def.H/sz.y);c.scale.setScalar(s);c.position.set(-ctr.x*s,-g.box.min.y*s,-ctr.z*s);piv.add(c);
  I.s=s;I.Hs=sz.y*s;I.Ls=(def.rot?sz.x:sz.z)*s;I.Ws=(def.rot?sz.z:sz.x)*s;
  if(g.animations.length){I.mixer=new THREE.AnimationMixer(c);g.animations.forEach(a=>{I.acts[a.name]=I.mixer.clipAction(a)})}
  /* os utiles : pattes (marche), ailes (battements), bouche (feu), siège (monture) */
  const side=m=>/^(L|Left)$/.test(m)?1:-1;let seatBone=null;
  c.traverse(n=>{if(!n.isBone)return;const nm=n.name;let m;
    if(def.hip&&(m=nm.match(def.hip))&&!/Twist/.test(nm)&&!I.legs.find(l=>l.sd===side(m[1])))I.legs.push({h:n,sd:side(m[1]),k:null});
    if(def.wing&&(m=nm.match(def.wing))&&!I.wings.find(w=>w.sd===side(m[1])))I.wings.push({b:n,sd:side(m[1])});
    if(def.mouth&&!I.mouth&&def.mouth.test(nm))I.mouth=n;if(def.eyes&&def.eyes.test(nm))I.eyes.push(n);if(def.seatB&&!seatBone&&def.seatB.test(nm))seatBone=n});
  if(def.foot)c.traverse(n=>{let m;if(n.isBone&&(m=n.name.match(def.foot))){const l=I.legs.find(l=>l.sd===side(m[1]));if(l&&!l.f)l.f=n}});/* v193 : chevilles (pieds à plat) */
  if(def.knee)c.traverse(n=>{let m;if(n.isBone&&(m=n.name.match(def.knee))&&!/Twist/.test(n.name)){const l=I.legs.find(l=>l.sd===side(m[1]));if(l&&!l.k)l.k=n}});
  if(def.flap)I.mats.forEach(o=>{if(!/Wing/i.test(o.m.name))return;const HX=.5,HY=6;o.m.onBeforeCompile=sh=>{sh.uniforms.uFlap=I.flapU;sh.vertexShader='uniform float uFlap;\n'+sh.vertexShader.replace('#include <begin_vertex>',
    `#include <begin_vertex>\nfloat sx_=transformed.x<0.?-1.:1.;float w_=smoothstep(${HX.toFixed(2)},${(HX+1).toFixed(2)},abs(transformed.x));float a_=uFlap*sx_*w_;vec2 pv_=vec2(sx_*${HX.toFixed(2)},${HY.toFixed(1)});vec2 p_=transformed.xy-pv_;transformed.xy=pv_+vec2(cos(a_)*p_.x-sin(a_)*p_.y,sin(a_)*p_.x+cos(a_)*p_.y);`)};o.m.customProgramCacheKey=()=>'dgflap'});
  dgPlay(I,'idle',0);if(I.mixer)I.mixer.update(0);root.updateMatrixWorld(true);
  if(def.bind){I.rest=[];c.traverse(n=>{if(n.isBone)I.rest.push({b:n,q:n===I.mouth&&def.jaw?new THREE.Quaternion(...def.jaw).normalize()/* v190 : bouche fermée (le modèle a la gueule ouverte au repos) */:n.quaternion.clone(),p:n.position.clone()})})}
  /* v189 : siège = os du dos AVEC son décalage sur le côté (avant : on était assis à côté) et posé sur le dos (avant : à hauteur de l'os, trop bas) */
  if(seatBone){seatBone.getWorldPosition(_dgV);I.seat=_dgV.clone();I.tb=seatBone;I.tb0=_dgV.clone();const top=dgBackAt(c,_dgV,Math.max(.12,I.Ls*.035));if(top>I.seat.y)I.seat.y=top}
  else{const st=def.seat||{y:.5,z:.5};I.seat=new V3(def.sx!=null?(def.sx-ctr.x)*s:0,st.y*I.Hs,(st.z-.5)*I.Ls)}
  if(def.rig)dgRig(I,c);
  return I}
/* hauteur du dos au-dessus d'un os : moitié des points du modèle situés au-dessus de l'os, juste à sa verticale (les piquants ne comptent pas) */
function dgBackAt(c,b,r){const v=new V3(),ys=[];c.traverse(n=>{if(!n.isMesh||n.userData.ol)return;const p=n.geometry.attributes.position,st=Math.max(1,Math.floor(p.count/6000));
    for(let i=0;i<p.count;i+=st){v.fromBufferAttribute(p,i);if(n.isSkinnedMesh)n.boneTransform(i,v);v.applyMatrix4(n.matrixWorld);if(Math.abs(v.x-b.x)<r&&Math.abs(v.z-b.z)<r&&v.y>b.y)ys.push(v.y)}});
  if(!ys.length)return -1e9;ys.sort((a,q)=>a-q);return ys[ys.length>>1]}
/* modèles sans squelette (fée, étoiles) : pattes et ailes bougées dans le shader (zones mesurées dans le modèle d'origine : def.rig) */
function dgRig(I,c){const R=I.def.rig,U=I.rigU={uWalk:{value:0},uAmp:{value:0},uLift:{value:0},uWing:{value:0}},f=v=>(+v).toFixed(4);
  let gl='vec3 p_=(uR*vec4(transformed,1.)).xyz;float dx_=p_.x-('+f(R.cx)+');float sd_=dx_<0.?-1.:1.;float ax_=abs(dx_);\n';
  R.legs.forEach(L=>{gl+=`if(p_.z>${f(L.z0)}&&p_.z<${f(L.z1)}&&ax_>${f(R.xin)}&&ax_<${f(R.xout)}&&p_.y<${f(L.yh)}){float w_=1.-smoothstep(${f(R.yf)},${f(L.yh)},p_.y);float ph_=uWalk+(sd_>0.?0.:3.1416)+${f(L.fb?PI:0)};float a_=uAmp*sin(ph_)*w_;vec2 q_=vec2(p_.y-(${f(L.yh)}),p_.z-(${f(L.zp)}));p_.y=${f(L.yh)}+cos(a_)*q_.x-sin(a_)*q_.y;p_.z=${f(L.zp)}+sin(a_)*q_.x+cos(a_)*q_.y;p_.y+=max(0.,cos(ph_))*uLift*w_;}\n`});
  if(R.wing){const W=R.wing;gl+=`if(ax_>${f(W.xi)}&&p_.y>${f(W.yl)}&&p_.x>${f(W.xc)}&&p_.z<${f(W.zm)}){float w_=smoothstep(${f(W.xi)},${f(W.xo)},ax_)*smoothstep(${f(W.yl)},${f(W.yl+W.yb)},p_.y)*(1.-smoothstep(${f(W.zm-.5)},${f(W.zm)},p_.z));float a_=uWing*sd_*w_;vec2 pv_=vec2(${f(R.cx)}+sd_*${f(W.px)},${f(W.py)});vec2 q_=p_.xy-pv_;p_.xy=pv_+vec2(cos(a_)*q_.x-sin(a_)*q_.y,sin(a_)*q_.x+cos(a_)*q_.y);}\n`}
  gl+='transformed=(uRi*vec4(p_,1.)).xyz;';const head='uniform float uWalk,uAmp,uLift,uWing;uniform mat4 uR,uRi;\n';
  c.updateMatrixWorld(true);const ci=new THREE.Matrix4().copy(c.matrixWorld).invert();
  const patch=(m,Mr,ow)=>{const Mi=Mr.clone().invert(),o=ow!=null;m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);sh.uniforms.uR={value:Mr};sh.uniforms.uRi={value:Mi};if(o)sh.uniforms.uOW={value:ow};
      sh.vertexShader=head+(o?'uniform float uOW;\n':'')+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+gl+(o?'\ntransformed+=normalize(normal)*uOW;':''))};m.customProgramCacheKey=()=>'dgrig'+I.def.k+(o?'o':'')};
  c.traverse(n=>{if(!n.isMesh||n.userData.ol)return;if(I.def.flap&&[].concat(n.material).some(m=>/Wing/i.test(m.name)))return;const Mr=ci.clone().multiply(n.matrixWorld);
    [].concat(n.material).forEach(m=>patch(m,Mr,null));n.children.forEach(o=>{if(o.userData.ol&&o.userData.ow!=null){const m=olGlb.clone();o.material=m;patch(m,Mr,o.userData.ow)}})})}
/* vraies flammes : un jet de flammes lumineuses (images qui grossissent, jaune → orange → rouge) */
const DGFT={};function dgFlameTex(){if(DGFT.t)return DGFT.t;const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.7)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return DGFT.t=new THREE.CanvasTexture(cv)}
const _dgF=new V3(),_dgMi=new THREE.Matrix4();
function dgFlames(I,on,m,dir,fs,t){let F=I.fl;if(!F){if(!on)return;const n=typeof GFX!=='undefined'&&GFX.low?10:18,tx=dgFlameTex();F=I.fl={g:G(I.root),sp:[],n};
    for(let i=0;i<n;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));sp.frustumCulled=false;F.g.add(sp);F.sp.push(sp)}}
  F.g.visible=!!on;if(!on)return;const len=clamp(I.Hs*1.5,2.2,4.8)*(I.def.flm||1),k=clamp(I.fire/.35,0,1);_dgMi.copy(I.root.matrixWorld).invert();
  F.sp.forEach((sp,i)=>{const u=(t*1.7+i/F.n)%1,d=u*len,wb=Math.sin(t*23+i*7.1)*.14*u*fs;
    _dgF.set(m.x+dir.x*d-dir.z*wb,m.y+dir.y*d+u*u*.7*fs+Math.cos(t*19+i*3.3)*.1*u*fs,m.z+dir.z*d+dir.x*wb).applyMatrix4(_dgMi);sp.position.copy(_dgF);
    const z=(.22+u*1.45)*fs*(.85+.3*Math.sin(t*31+i));sp.scale.set(z,z,1);const c=sp.material.color;
    if(u<.15)c.setRGB(1,.96,.8);else if(u<.42)c.setRGB(1,.64,.16);else if(u<.72)c.setRGB(1,.32,.06);else c.setRGB(.45,.14,.05);
    sp.material.opacity=Math.min(1,u*7)*(1-u)*(1-u)*1.7*k})}
function dgPlay(I,k,fade){const cl=I.def.cl;if(!cl||!I.mixer)return;const nm=cl[k]||cl.idle;const a=I.acts[nm];if(!a||I.cur===a)return;
  if(k==='joy'||k==='sad'||k==='bite')a.setLoop(THREE.LoopOnce,1),a.clampWhenFinished=true;a.reset().fadeIn(fade).play();if(I.cur)I.cur.fadeOut(fade);I.cur=a}
/* tourner un os autour d'un axe du monde (après l'animation) : marche des pattes, battements d'ailes */
function dgTurn(b,ax,ang){if(!b.parent)return;_dgM.extractRotation(b.parent.matrixWorld);_dgQ.setFromRotationMatrix(_dgM).invert();_dgA.copy(ax).applyQuaternion(_dgQ).normalize();
  _dgQ2.setFromAxisAngle(_dgA,ang);b.quaternion.premultiply(_dgQ2)}
function dgTint(I,hex){hex=null;/* v196 (AX2) : plus de changement de couleur (ça effaçait les textures) : toujours les couleurs d'origine */I.tint=null;const t=I.tint==null?null:new THREE.Color(I.tint);
  I.mats.forEach(o=>{if(o.c0){o.m.color.copy(o.c0);if(t)o.m.color.multiply(t)}if(o.e0&&o.m.emissive){o.m.emissive.copy(o.e0);if(t)o.m.emissive.multiply(t)}})}
function dgMotif(I,k){const def=I.def;if(!def.mot)return;I.mot=k|0;const tx=I.mot>0?dgTex(def.mot[I.mot-1]):null;
  I.mats.forEach(o=>{if(!o.map0||!/Dragon_Shader/.test(o.m.name))return;const t=tx||o.map0;o.m.map=t;if(o.m.emissiveMap)o.m.emissiveMap=t;o.m.needsUpdate=true})}
function dgMouth(I,out){if(I.mouth)return I.mouth.getWorldPosition(out);
  if(I.eyes.length){out.set(0,0,0);I.eyes.forEach(e=>{e.getWorldPosition(_dgV);out.add(_dgV)});out.multiplyScalar(1/I.eyes.length);
    out.x+=Math.sin(I.yaw)*I.Ls*.1;out.z+=Math.cos(I.yaw)*I.Ls*.1;out.y-=I.Hs*.12;return out}
  _dgV.set(0,I.Hs*.8,I.Ls*.48);return I.root.localToWorld(out.copy(_dgV))}

/* ---------- déplacement + animation d'un compagnon (le mien ou celui d'un copain) ---------- */
/* c = {pos, yaw, ride, dt, t} : pos = position du joueur suivi (ou qui le monte) */
function dgStep(I,c){const def=I.def,root=I.root,dt=c.dt,t=c.t,P=c.pos;
  const gH=(x,z)=>typeof outH==='function'?outH(x,z):0;
  const lp=I.lp||(I.lp=P.clone());const ms=Math.hypot(P.x-lp.x,P.z-lp.z)/Math.max(dt,1e-3);lp.copy(P);const pspd=ms>60?0:ms;
  const gN=gH(P.x,P.z),aloft=P.y>gN+1.2;
  const hov=def.float&&(!def.rig||I.air)?(.35+Math.sin(t*1.6)*.1):0;/* fée, étoiles : pattes au sol quand ils marchent */
  if(c.ride){const co=Math.cos(c.yaw),si=Math.sin(c.yaw),sx=I.seat.x,sz=I.seat.z;root.position.set(P.x-(sx*co+sz*si),P.y+hov,P.z-(sz*co-sx*si));
    I.yaw=c.yaw;I.spd=lerp(I.spd,pspd,Math.min(1,dt*6));I.air=aloft}
  else{const f=new V3(Math.sin(c.yaw),0,Math.cos(c.yaw)),r=new V3(-Math.cos(c.yaw),0,Math.sin(c.yaw));
    const fl0=I.air&&def.fly,tgt=P.clone().addScaledVector(f,-(fl0&&I.Ls>4?1+I.Ls*.8/* v192 : ses ailes avancent en battant : plus en arrière */:.5+I.Ls*(fl0?.5:.42))).addScaledVector(r,-(fl0?1+Math.max(I.Ws*.55,I.Ls*.5)/* v190 : en vol, les ailes ouvertes ne touchent plus Nova */:I.Ls>4?.9+Math.max(I.Ws*.55,I.Ls*.45)/* grand dragon à l'arrêt : ailes aussi */:.6+I.Ws*.35));
    /* v192 : morsure visée : le T-rex va jusqu'à l'endroit touché, s'y tourne puis mord */let bLook=null;
    if(I.biteT){const bx=I.biteT.x-root.position.x,bz=I.biteT.z-root.position.z,bd=Math.hypot(bx,bz)||1,rch=I.Ls*.45;bLook=Math.atan2(bx,bz);
      if(!I.biteOn){tgt.set(I.biteT.x-bx/bd*rch,P.y,I.biteT.z-bz/bd*rch);I.biteW=(I.biteW||0)+dt;if(bd<rch+.7||I.biteW>7){I.biteOn=1;dgEmote('bite');dgVoice(def.v,.8);DG.voiceN++}}
      else{tgt.copy(root.position);if(I.emo<=0){I.biteT=null;I.biteOn=0}}}
    const to=new V3(tgt.x-root.position.x,0,tgt.z-root.position.z),d=to.length();
    const want=d>.35?clamp((d-.25)*2.2,0,Math.max(6,pspd*1.3)):0;I.spd=lerp(I.spd,want,Math.min(1,dt*5));
    if(d>.01){to.normalize();root.position.x+=to.x*I.spd*dt;root.position.z+=to.z*I.spd*dt}
    if(d>28){root.position.x=tgt.x;root.position.z=tgt.z}
    const look=bLook!=null&&(I.biteOn||I.spd<=.3)?bLook:I.spd>.3?Math.atan2(to.x,to.z):c.yaw;let dy=look-I.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));I.yaw+=dy*Math.min(1,dt*(I.Ls>4?2.5:5));
    const gy=gH(root.position.x,root.position.z);let wy=gy;if(def.fly&&aloft)wy=Math.max(gy,P.y-.3);
    if(Math.abs(wy-I.y)>14)I.y=wy;else I.y+=(wy-I.y)*Math.min(1,dt*3);root.position.y=I.y+hov;I.air=I.y>gy+.8}
  root.rotation.y=I.yaw;
  /* animation */
  const mv=clamp(I.spd/3,0,1),flying=I.air&&def.fly;
  if(I.emo>0){I.emo-=dt;if(I.emo<=0)I.emoK=''}
  if(def.bind){/* T-rex : pose de repos remise à chaque image (pas de pose tordue), morsure jouée seulement quand on la demande */const a=I.acts[def.cl.bite];if(I.rest)I.rest.forEach(r=>{r.b.quaternion.copy(r.q);r.b.position.copy(r.p)});
    if(a){if(I.emoK==='bite'){if(I.biteGo){I.biteGo=0;I.bit=1;a.reset();a.setLoop(THREE.LoopOnce,1);a.clampWhenFinished=false;a.fadeIn(.25).play()}}else if(I.bit){I.bit=0;a.stop()}}}
  else if(I.emoK)dgPlay(I,I.emoK,.25);
  else dgPlay(I,flying?'fly':(I.spd>.4&&def.cl&&def.cl.run)?'run':'idle',.3);
  if(I.cur&&def.cl&&I.cur===I.acts[def.cl.run]&&!flying)I.cur.timeScale=clamp(I.spd/5,.55,1.6);else if(I.cur&&I.cur.timeScale!==1)I.cur.timeScale=1;
  if(I.mixer)I.mixer.update(dt);
  I.ph+=dt*(def.bind?I.spd*PI/(I.Hs*.52)/* T-rex : pas à la longueur de ses pattes */:I.spd*5.5/Math.max(.6,I.Hs*.6));
  const piv=I.piv;piv.position.set(0,0,0);piv.rotation.x=0;piv.rotation.z=0;
  /* v190 : saut du T-rex monté (Saut) : pattes repliées, corps qui bascule, poussière à l'atterrissage */
  const jmp=c.ride&&!def.fly&&P.y>gN+.08;if(jmp)piv.rotation.x=clamp(-vy*.05,-.15,.15);if(I.wasJ&&!jmp&&c.ride)PA.burst(root.position.x,gN+.1,root.position.z,12,1.4,{c:0xcbb79a,s:.09,life:.6});I.wasJ=jmp;
  /* v189 : le grand dragon ne s'éloigne plus (son animation de vol le montait de plusieurs mètres) : on garde le dos au même endroit */
  if(def.rmc&&I.tb){root.updateMatrixWorld(true);I.tb.getWorldPosition(_dgA);root.worldToLocal(_dgA);piv.position.set(I.tb0.x-_dgA.x,def.rmc>1||flying?I.tb0.y-_dgA.y:0,I.tb0.z-_dgA.z)}
  if(def.hop&&!flying&&mv>.1)piv.position.y=Math.abs(Math.sin(I.ph))*.18*I.Hs*mv;
  if(def.bind&&mv>.05){piv.position.y-=Math.abs(Math.sin(I.ph))*.025*I.Hs*mv;piv.rotation.z=Math.sin(I.ph)*.035*mv}
  if(flying&&!I.mixer)piv.rotation.x=-.12*mv;
  if(def.float&&!I.mixer&&(!def.rig||flying)){piv.rotation.z=Math.sin(t*1.1)*.04;piv.position.y=Math.sin(t*2.2)*.03*I.Hs}
  if(I.rigU){const U=I.rigU;if(flying){U.uWalk.value=t*3;U.uAmp.value=.25;U.uLift.value=0}else{U.uWalk.value=I.ph;U.uAmp.value=.5*mv;U.uLift.value=def.rig.lift*mv;piv.position.y+=Math.abs(Math.sin(I.ph))*.025*I.Hs*mv}
    if(def.rig.wing)U.uWing.value=flying?Math.sin(t*(I.spd>1?8:6))*.55+.12:Math.sin(t*1.8)*.05}
  if(!I.mixer||I.legs.length||I.wings.length){root.updateMatrixWorld(true);
    const rx=_dgV.set(Math.cos(I.yaw),0,-Math.sin(I.yaw)).clone(),fw=new V3(Math.sin(I.yaw),0,Math.cos(I.yaw));
    if(jmp)I.legs.forEach(l=>{dgTurn(l.h,rx,-.55);if(l.k)dgTurn(l.k,rx,.7);if(l.f)dgTurn(l.f,rx,-.15)});
    else if(!flying)I.legs.forEach(l=>{const q=I.ph+(l.sd>0?0:PI),a=.55*mv*Math.sin(q),b=l.k?-.6*mv*Math.max(0,Math.sin(q+1.3)):0;dgTurn(l.h,rx,a);if(l.k)dgTurn(l.k,rx,b);if(l.f)dgTurn(l.f,rx,-(a+b))/* v193 : la cheville compense : pied à plat sur le sol */});
    else I.legs.forEach(l=>dgTurn(l.h,rx,-.5));
    const fl=flying?(I.spd>1?9:6):(I.emoK==='joy'?7:0);if(fl)I.wings.forEach(w=>dgTurn(w.b,fw,w.sd*Math.sin(t*fl)*.55))}
  if(def.flap)I.flapU.value=Math.sin(t*(flying?9:2.6))*(flying?.55:.18);
  /* feu */
  if(I.fire>0){I.fire-=dt;root.updateMatrixWorld(true);const m=dgMouth(I,new V3()),fs=clamp(I.Hs/2,.45,1.6),low=typeof GFX!=='undefined'&&GFX.low;
    const f=new V3(Math.sin(I.yaw),0,Math.cos(I.yaw)),dir=I.fmode?new V3(f.x*.35,.94,f.z*.35):new V3(f.x,-.06,f.z);dir.normalize();
    dgFlames(I,true,m,dir,fs,t);const n=low?2:4;for(let i=0;i<n;i++){const v=(6+Math.random()*5)*fs,j=.18;
      PA.emit(m.x+f.x*.1*fs,m.y,m.z+f.z*.1*fs,(dir.x+rnd(-j,j))*v,(dir.y+rnd(-j,j))*v,(dir.z+rnd(-j,j))*v,{c:[0xffe27a,0xffb02e,0xff6a1a,0xff3a1a][i%4],s:.07*fs,life:.55+Math.random()*.3,g:-1.2,dr:1.4,gr:3.2})}
    if(!low&&Math.random()<.5)PN.emit(m.x+dir.x*2.5*fs,m.y+dir.y*2.5*fs+.3,m.z+dir.z*2.5*fs,rnd(-.3,.3),.8,rnd(-.3,.3),{c:0x5a5260,s:.22*fs,life:1.2,g:-.4,gr:2})}
  else if(I.fl&&I.fl.g.visible)dgFlames(I,false)
  if(def.k==='phenix'&&Math.random()<(flying?.6:.25)){const v=root.position;PA.emit(v.x+rnd(-.6,.6),v.y+I.Hs*rnd(.2,.6),v.z+rnd(-.6,.6),rnd(-.3,.3),rnd(-.6,-.1),rnd(-.3,.3),{c:Math.random()<.5?0xff7a1a:0xffd23a,s:.09,life:.8,h:1})}}

/* ---------- sons : rugissement fabriqué (pas de vrai enregistrement de dragon libre trouvé) ---------- */
function dgVoice(kind,vol){if(typeof SFX==='undefined'||SFX.muted||SFX.fxOff)return;const ctx=SFX.ctx;if(!ctx||!(vol>0.02))return;const T=ctx.currentTime+.02;
  const V={bebe:{f:330,d:.9,n:1700,up:1.5},jeune:{f:190,d:1.3,n:1100,up:1.3},adulte:{f:78,d:2.1,n:560,up:1.25},fee:{f:520,d:1.1,n:2600,up:1.6},trex:{f:52,d:2.4,n:420,up:1.2},phenix:{f:1250,d:1.3,n:3200,up:1.4,bird:1}}[kind]||{f:120,d:1.6,n:700,up:1.25};
  const out=ctx.createGain();out.gain.value=Math.min(1,vol)*(V.bird?.35:.55);out.connect(ctx.destination);
  const env=ctx.createGain();env.gain.setValueAtTime(0,T);env.gain.linearRampToValueAtTime(1,T+.12);env.gain.setValueAtTime(1,T+V.d*.55);env.gain.exponentialRampToValueAtTime(.001,T+V.d);
  const ws=ctx.createWaveShaper(),cv=new Float32Array(512);for(let i=0;i<512;i++){const x=i/255.5-1;cv[i]=Math.tanh(x*(V.bird?1.5:4))}ws.curve=cv;
  const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=V.bird?5000:Math.max(900,V.f*14);ws.connect(lp);lp.connect(env);env.connect(out);
  const o1=ctx.createOscillator(),o2=ctx.createOscillator();o1.type=V.bird?'triangle':'sawtooth';o2.type=V.bird?'sine':'square';
  [[o1,1],[o2,V.bird?1.5:.5]].forEach(([o,k])=>{const f=V.f*k;o.frequency.setValueAtTime(f*.8,T);o.frequency.linearRampToValueAtTime(f*V.up,T+V.d*.35);o.frequency.exponentialRampToValueAtTime(f*.6,T+V.d)});
  /* grondement : le volume tremble vite (comme une gorge) */
  const am=ctx.createGain();am.gain.value=.6;const lfo=ctx.createOscillator(),lg=ctx.createGain();lfo.frequency.value=V.bird?9:26+Math.random()*8;lg.gain.value=.4;lfo.connect(lg);lg.connect(am.gain);
  o1.connect(am);o2.connect(am);am.connect(ws);
  const nz=ctx.createBufferSource(),nb=ctx.createBuffer(1,ctx.sampleRate*Math.ceil(V.d+.2),ctx.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;nz.buffer=nb;
  const bp=ctx.createBiquadFilter();bp.type='bandpass';bp.frequency.setValueAtTime(V.n*.8,T);bp.frequency.linearRampToValueAtTime(V.n*1.3,T+V.d*.4);bp.Q.value=1.1;const ng=ctx.createGain();ng.gain.value=V.bird?.25:.8;nz.connect(bp);bp.connect(ng);ng.connect(env);
  [o1,o2,lfo,nz].forEach(o=>{o.start(T);o.stop(T+V.d+.1)})}
function dgWhoosh(vol){if(typeof SFX==='undefined'||SFX.muted||SFX.fxOff)return;const ctx=SFX.ctx;if(!ctx||!(vol>0.02))return;const T=ctx.currentTime+.01,d=2.2;
  const nz=ctx.createBufferSource(),nb=ctx.createBuffer(1,ctx.sampleRate*2.4,ctx.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;nz.buffer=nb;
  const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;const g=ctx.createGain();g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(.5*Math.min(1,vol),T+.15);g.gain.setValueAtTime(.5*Math.min(1,vol),T+d*.7);g.gain.exponentialRampToValueAtTime(.001,T+d);
  nz.connect(lp);lp.connect(g);g.connect(ctx.destination);nz.start(T);nz.stop(T+d+.05)}
function dgVolAt(p){return clamp(1-Math.hypot(p.x-pl.position.x,p.z-pl.position.z)/70,0,1)}

/* ---------- mon compagnon spécial ---------- */
function dgSummon(k,quiet){const def=dgDef(k);if(!def||!dgAdm())return;if(DG.me&&DG.me.def.k===k)return;dgDismiss(true);DG.want=k;SV.dg.k=k;save();
  if(!quiet)toast(def.e+' '+def.n+' arrive…');
  dgLoad(def).then(g=>{if(DG.want!==k)return;if(!g){toast('Le modèle n’a pas pu être chargé (vérifie Internet).');return}
    const I=dgInst(def,g);const f=new V3(Math.sin(yaw),0,Math.cos(yaw));I.root.position.set(pl.position.x-f.x*(1+I.Ls*.4),0,pl.position.z-f.z*(1+I.Ls*.4));I.yaw=yaw;
    if(typeof outH==='function')I.y=outH(I.root.position.x,I.root.position.z);
    dgTint(I,SV.dg.c[k]);dgMotif(I,SV.dg.m[k]|0);S.add(I.root);DG.me=I;
    const v=I.root.position;PA.burst(v.x,v.y+I.Hs*.5,v.z,40,2,{c:()=>hueC(Math.random()),s:.09,life:1,h:1});dgBtnSync()})}
function dgDismiss(silent){DG.want=null;if(DGR.on)dgDismount(true);const I=DG.me;if(I){DG.me=null;freeObj(I.root)/* v195 (AV23) */}
  if(!silent){SV.dg.k=null;save()}
  if(DG.petHid&&typeof pet!=='undefined'&&pet===DG.petHid&&!pet.root.parent)S.add(pet.root);DG.petHid=null;dgBtnSync()}
function dgMount(){const I=DG.me;if(!I||!I.def.ride)return;if(AREA!=='out'||inRoom||RIDE.on||SWIM.on||FRIDE.on){toast('Impossible de monter ici.');return}
  if(typeof ANTR!=='undefined'&&ANTR.a)antRideStop();DGR.on=true;act=null;toast('En selle sur '+I.def.n.toLowerCase()+' ! '+(I.def.fly?'Saute deux fois pour t’envoler.':'Dirige-le avec le joystick.'))}
function dgDismount(silent){if(!DGR.on)return;DGR.on=false;if(typeof FLY!=='undefined'&&pl.position.y<groundNow+2.5){FLY.h=null;vy=Math.min(vy,0)}/* v192 : on ne reste plus suspendue en l'air avec « ⬇️ Descendre » affiché */if(!silent)toast('Tu descends.');const I=DG.me;
  if(I&&pl.position.y<groundNow+1.2){const r=new V3(-Math.cos(yaw),0,Math.sin(yaw));pl.position.addScaledVector(r,-(.6+I.Ws*.35));if(typeof collide==='function')collide(pl.position,.28,'out')}}
function dgFire(mode){const I=DG.me;if(!I||!I.def.fire)return;I.fire=2.4;I.fmode=mode?1:0;DG.fireN++;DG.fireM=I.fmode;dgWhoosh(.9)}
function dgCry(){const I=DG.me;if(!I)return;DG.voiceN++;dgVoice(I.def.v,1);if(I.def.k==='trex')dgEmote('bite');else if(I.def.k==='bebe')dgEmote('joy')}
function dgEmote(k){const I=DG.me;if(!I)return;I.emoK=k;I.emo=k==='bite'?4.2:(I.def.cl&&I.def.cl[k]&&I.acts[I.def.cl[k]]?Math.min(6,I.acts[I.def.cl[k]].getClip().duration):2);
  if(k==='bite')I.biteGo=1;DG.emoN++;DG.emoK=['joy','sad','bite'].indexOf(k)}

/* voler avec un compagnon spécial qui vole (comme un compagnon volant) */
{const _fg=flyGear;flyGear=function(){if(DGR.on&&DG.me&&!DG.me.def.fly)return null;/* v190 : sur le T-rex on saute, on ne s'envole pas */const g=_fg();if(g)return g;return DG.me&&DG.me.def.fly&&!DG.me.hidden?'compagnon':null}}
/* posture de Nova à cheval sur le dragon (appelée par game.js comme pour la fourmi) */
{const _fp=flyPose;flyPose=function(dt,w,r){if(!DGR.on||!DG.me)return _fp(dt,w,r);const I=DG.me,s=pl.scale.x||1,big=I.Ws>2.2;
  /* v190 : Nova suit les mouvements du dos (os du siège, ou balancement du corps) */let dy=I.piv.position.y,dz=0;if(I.tb){I.root.updateMatrixWorld(true);I.tb.getWorldPosition(_dgA);I.root.worldToLocal(_dgA);dy=_dgA.y-I.tb0.y;dz=clamp(_dgA.z-I.tb0.z,-.3,.3)}
  I.sdy=lerp(I.sdy||0,dy,Math.min(1,dt*18));I.sdz=lerp(I.sdz||0,dz,Math.min(1,dt*18));
  const seatY=I.root.position.y-pl.position.y+I.seat.y+I.sdy;body.rotation.set(0,0,I.piv.rotation.z);body.position.y=(seatY+.06)/s-.15;body.position.z=I.sdz/s;pel.position.y=.95;sp.rotation.set(-.08,0,0);hg.rotation.x=-.05;
  legs.forEach((l,i)=>{l.h.rotation.set(-1.3,0,(i?1:-1)*(big?.6:.42));l.k.rotation.x=1.25;l.a.rotation.x=.3});
  arms.forEach(a=>{a.sh.rotation.set(-.95,0,-a.s*.18);a.e.rotation.set(-.55,0,0)});return true}}
/* sauter sur un compagnon qui ne vole pas = descendre */
{const _dj=doJump;doJump=function(){if(DGR.on&&DG.me&&!DG.me.def.fly){/* v190 : le T-rex saute avec Nova sur le dos */if(!FAIRLOCK&&pl.position.y<groundNow+.12&&vy<=.5){vy=5*Math.sqrt(JUMPMUL);jumped=true;dgVoice('trex',.35)}return}return _dj.apply(this,arguments)}}
CTXP.push(()=>DGR.on&&DG.me&&pl.position.y<groundNow+.5?[{label:DG.me.def.e+' Descendre ('+DG.me.def.n+')',prio:8,fn:()=>dgDismount()}]:[]);/* v190 : seulement posé au sol (en vol : « ⬇️ Descendre » fait atterrir) */

VILLAGE.anim.push(t=>{const I=DG.me;const dt=clamp(t-(DG.t||t),0,.05);DG.t=t;
  /* le compagnon habituel se cache tant qu'un compagnon spécial est sorti ; en choisir un autre dans la garde-robe range le spécial */
  if(I&&typeof pet!=='undefined'&&pet&&pet.root){if(pet.root.parent&&DG.petHid===pet)S.remove(pet.root);else if(pet.root.parent&&DG.petHid!==pet){if(DG.petHid==null){DG.petHid=pet;S.remove(pet.root)}else{dgDismiss();return}}}
  if(!I)return;
  if(!dgAdm()){dgDismiss(true);return}
  const out=AREA==='out'&&!inRoom;if(!out){if(DGR.on)dgDismount(true);if(I.root.visible){I.root.visible=false;I.hidden=true}return}
  if(!I.root.visible){I.root.visible=true;I.hidden=false;I.lp=null;const f=new V3(Math.sin(yaw),0,Math.cos(yaw));I.root.position.set(pl.position.x-f.x*(1+I.Ls*.4),0,pl.position.z-f.z*(1+I.Ls*.4))}
  if(DGR.on&&(RIDE.on||SWIM.on||FRIDE.on||FAIRLOCK))dgDismount(true);
  /* un compagnon qui ne vole pas (T-rex) ne s'envole pas avec Nova (jetpack, ailes…) */if(DGR.on&&!I.def.fly&&pl.position.y>groundNow+3.5)dgDismount();
  /* monté : un peu plus rapide que Nova à pied */
  if(DGR.on&&pl.position.y<groundNow+.5){const k=I.Ls>4?.7:.45;pl.position.x+=vel.x*dt*k;pl.position.z+=vel.z*dt*k;if(typeof collide==='function')collide(pl.position,.28,'out')}
  /* v189 : monté, la tête et la queue ne rentrent plus dans les bâtiments (avant : seule Nova s'arrêtait) */
  /* v193 : vraie place de la tête (os de la bouche, mesurée à chaque image) + plusieurs points du cou ; on ne peut plus tourner la tête dans un mur */
  /* v194 : aussi en vol : chaque point est testé à la place de Nova (même règle de hauteur qu'elle : on passe au-dessus de ce qui est plus bas que le dragon) */
  const probe=(x,z,r)=>{const sx=pl.position.x,sz=pl.position.z;pl.position.x=x;pl.position.z=z;collide(pl.position,r,'out');const d=[pl.position.x-x,pl.position.z-z];pl.position.x=sx;pl.position.z=sz;return d};
  if(DGR.on&&typeof collide==='function'){
    const hm=dgMouth(I,new V3()),fx0=Math.sin(I.yaw),fz0=Math.cos(I.yaw),hd=Math.max(I.Ls*.45-I.seat.z,(hm.x-pl.position.x)*fx0+(hm.z-pl.position.z)*fz0+.25),tl=-(I.Ls*.3+I.seat.z),hr=clamp(I.Ws*.12,.4,.8);
    const pts=[[hd,hr],[hd*.75,hr],[hd*.5,hr],[hd*.25,.4],[tl,.4]].filter(([d])=>Math.abs(d)>=.3);
    const pen=a=>{let n=0;const fx=Math.sin(a),fz=Math.cos(a);for(const [d,r] of pts){if(d<0)continue;const q=probe(pl.position.x+fx*d,pl.position.z+fz*d,r);n+=Math.hypot(q[0],q[1])}return n};
    if(I.yOk!=null&&Math.abs(Math.atan2(Math.sin(yaw-I.yOk),Math.cos(yaw-I.yOk)))>1e-4&&pen(yaw)>pen(I.yOk)+.02)yaw=I.yOk;
    const fx=Math.sin(yaw),fz=Math.cos(yaw);
    for(let k=0;k<2;k++)pts.forEach(([d,r])=>{const q=probe(pl.position.x+fx*d,pl.position.z+fz*d,r);pl.position.x+=q[0];pl.position.z+=q[1]});
    I.yOk=yaw}else I.yOk=null
  dgStep(I,{pos:pl.position,yaw,ride:DGR.on,dt,t})});

/* v192 : le rayon qui cherche les toits (vol.js) ne doit jamais trouver un compagnon spécial (le sien ou celui d'un copain) :
   sinon Nova se pose sur le dos du dragon, qui remonte avec elle… et on monte sans fin */
function dgOwns(m){for(let q=m;q;q=q.parent){if(DG.me&&q===DG.me.root)return true;for(const N of DG.net.values())if(N.I&&q===N.I.root)return true}return false}
if(typeof MESHOK==='function'){const _ok=MESHOK;window.MESHOK=m=>_ok(m)&&!dgOwns(m)}
/* v192 : « Mordre » : toucher l'endroit (sol, objet, copain…) où le T-rex doit mordre ; sans toucher pendant 6 s, il mord devant lui */
function dgBiteAim(){const I=DG.me;if(!I||I.def.k!=='trex')return;const cv=R.domElement;let d0=null;DG.aim=1;toast('🦷 Touche l’endroit où le T-rex doit mordre');
  const end=()=>{DG.aim=0;cv.removeEventListener('pointerdown',dn,true);cv.removeEventListener('pointerup',up,true);clearTimeout(tm)};
  const dn=e=>{d0={x:e.clientX,y:e.clientY,t:performance.now()}};
  const up=e=>{if(!d0||Math.hypot(e.clientX-d0.x,e.clientY-d0.y)>12||performance.now()-d0.t>600){d0=null;return}e.stopPropagation();end();
    const r=cv.getBoundingClientRect(),rc=new THREE.Raycaster();rc.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),C);
    const hit=new V3();if(!rc.ray.intersectPlane(new THREE.Plane(new V3(0,1,0),-groundNow),hit)){dgBiteAt(null);return}dgBiteAt(hit)};
  const tm=setTimeout(()=>{if(DG.aim){end();dgBiteAt(null)}},6000);
  cv.addEventListener('pointerdown',dn,true);cv.addEventListener('pointerup',up,true)}
function dgBiteAt(p){const I=DG.me;if(!I)return;
  if(p){const o=DGR.on?pl.position:I.root.position,dx=p.x-o.x,dz=p.z-o.z,dd=Math.hypot(dx,dz);if(dd>30){p.x=o.x+dx/dd*30;p.z=o.z+dz/dd*30}}
  if(!p||DGR.on){if(p&&DGR.on)yaw=Math.atan2(p.x-pl.position.x,p.z-pl.position.z);I.biteT=null;dgEmote('bite');dgVoice(I.def.v,1);DG.voiceN++;return}
  I.biteT={x:p.x,z:p.z};I.biteOn=0;I.biteW=0;PA.burst(p.x,groundNow+.1,p.z,10,1,{c:0xff5a3a,s:.08,life:.6})}

/* ---------- en ligne : les autres joueurs voient le compagnon, le feu, entendent le cri ---------- */
function dgExt(){const I=DG.me;if(!I||I.hidden)return null;const r=v=>+v.toFixed(2),p=I.root.position;return [I.def.k,I.tint==null?-1:I.tint,I.mot|0,DGR.on?1:0,DG.fireN%100,DG.fireM|0,DG.voiceN%100,DG.emoN%100,DG.emoK|0,r(p.x-pl.position.x),r(p.y-pl.position.y),r(p.z-pl.position.z),r(I.yaw)]}/* v190 : place exacte du compagnon (par rapport au joueur) : les autres le voient au même endroit */
VILLAGE.anim.push(t=>{if(typeof RNET==='undefined'||!RNET||!RNET.others)return;if(RNET.ext&&!RNET.ext.dg)RNET.ext.dg=dgExt;
  const dt=clamp(t-(DG.tn||t),0,.05);DG.tn=t;const seen=new Set();
  RNET.others.forEach(o=>{const d=o.d||{},a=d.dg;if(!Array.isArray(a)||d.i||!o.g)return;const def=dgDef(a[0]);if(!def)return;seen.add(o);
    let N=DG.net.get(o);if(N&&N.k!==def.k){if(N.I)freeObj(N.I.root);DG.net.delete(o);N=null}
    if(!N){N={k:def.k,I:null,sig:null};DG.net.set(o,N);dgLoad(def).then(g=>{if(!g||DG.net.get(o)!==N)return;N.I=dgInst(def,g);N.I.root.position.copy(o.g.position);S.add(N.I.root)})}
    const I=N.I;if(!I)return;const g=o.g,vis=g.visible!==false&&Math.hypot(g.position.x-pl.position.x,g.position.z-pl.position.z)<90;I.root.visible=vis;
    if(I.tint!==(a[1]<0?null:a[1]))dgTint(I,a[1]);if((I.mot|0)!==(a[2]|0))dgMotif(I,a[2]);
    /* feu / cri / émotion : seulement quand le compteur change (pas à la première réception) */
    const sig=a.slice(4).join(',');if(N.sig!=null&&N.sig!==sig){const old=N.sig.split(',');
      if(+old[0]!==+a[4]&&def.fire){I.fire=2.4;I.fmode=a[5]|0;dgWhoosh(dgVolAt(g.position)*.8)}
      if(+old[2]!==+a[6])dgVoice(def.v,dgVolAt(g.position));
      if(+old[3]!==+a[7]){const k=['joy','sad','bite'][a[8]|0];if(k){I.emoK=k;I.emo=k==='bite'?4.2:3;if(k==='bite')I.biteGo=1;}}}
    N.sig=sig;
    if(vis){dgStep(I,{pos:g.position,yaw:g.rotation.y,ride:!!a[3],dt,t});
      if(!a[3]&&a.length>12){const k=1-Math.exp(-dt*8),X=g.position.x+a[9],Y=g.position.y+a[10],Z=g.position.z+a[11],R=I.root;
        if(Math.hypot(R.position.x-X,R.position.y-Y,R.position.z-Z)>20)R.position.set(X,Y,Z);else{R.position.x+=(X-R.position.x)*k;R.position.y+=(Y-R.position.y)*k;R.position.z+=(Z-R.position.z)*k}
        I.y=R.position.y;let dy=a[12]-I.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));I.yaw+=dy*k;R.rotation.y=I.yaw}}});
  DG.net.forEach((N,o)=>{if(!seen.has(o)||!RNET.others.has(o.k)){if(N.I)freeObj(N.I.root);DG.net.delete(o)}})});

/* ---------- garde-robe : section « Compagnons spéciaux » (seulement l'adulte responsable) ---------- */
{const st=document.createElement('style');st.textContent=`.dgGrid .card .ph{display:flex;align-items:center;justify-content:center;font-size:44px}.dgGrid .card small{font-weight:700;color:#6a6480;font-size:12px}
#dgDot{width:46px;height:46px;min-height:46px;padding:0;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px rgba(31,26,43,.35),0 3px 0 rgba(31,26,43,.25);cursor:pointer;background:#ffe9c2;font-size:24px;line-height:1;justify-self:end}
#dgDot[hidden]{display:none}`;document.head.appendChild(st)}
{const _rb=renderBody;renderBody=function(){_rb.apply(this,arguments);if(tab!=='pet'||!dgAdm())return;const box=$('tabBody');if(!box)return;const cur=DG.me?DG.me.def.k:DG.want;
  let h='<h3>👑 Compagnons spéciaux <small style="font-weight:700;color:#6a6480">(seulement pour toi)</small></h3><div class="grid dgGrid">'+DGS.map(d=>`<button class="card" data-dgk="${d.k}" aria-pressed="${cur===d.k}"><span class="ph">${d.e}</span><span class="nm">${esc(d.n)}</span><small>${DGAGE[d.age]}${d.fly?' · vole':''}${d.ride?' · monture':''}${d.fire?' · feu':''}</small>${cur===d.k?'<span class="tag on">Sorti</span>':''}</button>`).join('')+'</div>';
  if(cur)h+='<div class="petbar"><button class="alt" data-dgoff="1">Ranger le compagnon spécial</button><button data-dgmenu="1">🐉 Ses pouvoirs</button></div>';
  box.insertAdjacentHTML('afterbegin',h)}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-dgk],[data-dgoff],[data-dgmenu]');if(!b)return;e.stopPropagation();e.preventDefault();
  if(b.dataset.dgk)dgSummon(b.dataset.dgk);else if(b.dataset.dgoff){dgDismiss();toast('Compagnon spécial rangé.')}else dgMenu();
  try{renderBody()}catch(_){}},true);

/* ---------- bouton rond 🐉 et menu des pouvoirs ---------- */
function dgBtnSync(){const d=$('dgDot');if(d)d.hidden=!DG.me}
{const dot=document.createElement('button');dot.id='dgDot';dot.hidden=true;dot.textContent='🐉';dot.title='Pouvoirs du compagnon spécial';dot.setAttribute('aria-label','Pouvoirs du compagnon spécial');
  const stk=document.querySelector('#acts .stack');if(stk)stk.prepend(dot);dot.addEventListener('click',e=>{e.stopPropagation();dgMenu()})}
function dgMenu(){const I=DG.me;if(!I){toast('Aucun compagnon spécial sorti.');return}const d=I.def;
  let h=`<p>${d.e} <b>${esc(d.n)}</b> · ${DGAGE[d.age]}</p><div class="row" style="display:flex;flex-wrap:wrap;gap:8px">`;
  if(d.fire)h+='<button class="go" data-a="ff">🔥 Feu devant</button><button class="go" data-a="fu">🔥 Feu vers le ciel</button>';
  h+=`<button class="go" data-a="cry">${d.k==='phenix'?'🎶 Chanter':d.k==='bebe'?'😄 Petit cri':'🗣️ Rugir'}</button>`;
  if(d.k==='bebe')h+='<button data-a="joy">😊 Joie</button><button data-a="sad">😢 Triste</button>';
  if(d.k==='trex')h+='<button data-a="bite">🦷 Mordre</button>';
  if(d.ride)h+=DGR.on?'<button data-a="off">⬇️ Descendre</button>':'<button data-a="on">🐉 Monter dessus</button>';
  /* v196 (AX2) : bouton Couleur retiré */
  if(d.mot)h+=d.motN.map((n,i)=>`<button data-a="mot" data-v="${i}" aria-pressed="${(I.mot|0)===i}">Motif ${n}</button>`).join('');
  h+='<button class="red" data-a="away">Ranger</button></div><p style="font-size:12px;color:#6a6480;margin-top:10px">Modèle 3D : '+esc(DGCRED[d.k]||'')+' (CC BY 4.0, Sketchfab).</p>';
  m2Open('Compagnon spécial',h,(ds)=>{const a=ds.a;
    if(a==='ff'||a==='fu'){dgFire(a==='fu');m2Close()}else if(a==='cry'){dgCry();m2Close()}else if(a==='bite'){m2Close();dgBiteAim()}else if(a==='joy'||a==='sad'){dgEmote(a);if(a==='bite')dgVoice(d.v,1),DG.voiceN++;m2Close()}
    else if(a==='on'){dgMount();m2Close()}else if(a==='off'){dgDismount();m2Close()}
    else if(a==='col'){m2Close();const k=d.k,i0=I.tint;cpOpen({title:'Couleur de '+d.n.toLowerCase(),hex:I.tint==null?0xffffff:I.tint,reset:'Couleur d’origine',
      onChange:hex=>{if(DG.me===I)dgTint(I,hex)},onEnd:hex=>{/* « Couleur d'origine » du panneau = hex null */if(DG.me===I)dgTint(I,hex);if(hex==null)delete SV.dg.c[k];else SV.dg.c[k]=hex;save()},onCancel:()=>{if(DG.me===I)dgTint(I,i0)}})}
    else if(a==='col0'){dgTint(I,null);delete SV.dg.c[d.k];save();dgMenu()}
    else if(a==='mot'){dgMotif(I,+ds.v);SV.dg.m[d.k]=+ds.v;save();dgMenu()}
    else if(a==='away'){dgDismiss();m2Close();toast('Compagnon spécial rangé.')}})}
const DGCRED={bebe:'« Dragon Idle / Celebration / Sad Reaction » par kand8998',jeune:'« Cute Dragon » par shakiller',adulte:'« Dragon » par Sachinanc2',fee:'« Fairy Dragon » par SimuLANtion',etoile:'« Starry Skies’ Dragon » par Lorenzo Penco',phenix:'« phoenix bird » par NORBERTO-3D',trex:'« Animated T-Rex Dinosaur Biting Attack Loop » par LasquetiSpice'};

/* au chargement : on retrouve son compagnon spécial (une fois le compte et le décor prêts) */
VILLAGE.anim.push(()=>{if(DG.rest)return;if(typeof planGo!=='function')return;DG.rest=1;if(SV.dg.k&&dgAdm()&&!DG.me)dgSummon(SV.dg.k,true)});
