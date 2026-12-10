'use strict';
/* ===== gfx : beaux graphismes sans ramer sur téléphone =====
   - brume au loin (couleur de l'horizon) sur tous les matériaux : cache la limite de vue (GFX.far)
   - résolution adaptative entre GFX.prMin et GFX.prMax (modes téléphone)
   - petits objets lointains et contours lointains cachés (couche 2 : la caméra du jeu ne la voit pas)
   - bouton « Graphismes » du menu Actions : Auto / Rapide / Équilibré / Beau (localStorage nova-gfx) */

/* ---- brume sur les autres matériaux maison (eau du lac, mer, piscine, particules…) ---- */
const GFXI={mats:new Set()};
function fogPatch(m){if(!m||!m.isShaderMaterial||m===sky.material)return;const u=m.uniforms;if(!u)return;
  if(m.userData.fog){if(u.uFogC&&u.uFogC!==FOGU.c){u.uFogC=FOGU.c;u.uFog=FOGU.r}return}/* copies (clone) : on repartage la brume */
  const fs=m.fragmentShader;if(!fs||fs.indexOf('gl_FragColor')<0||fs.indexOf('uFogC')>=0){m.userData.fog=1;return}
  const e=fs.lastIndexOf('}');if(e<0)return;const k='smoothstep(uFog.x,uFog.y,1./gl_FragCoord.w)';
  const add=m.blending===THREE.AdditiveBlending?`gl_FragColor.rgb*=1.-${k};`:`gl_FragColor.rgb=mix(gl_FragColor.rgb,uFogC,${k});`;
  m.fragmentShader='uniform vec3 uFogC;uniform vec2 uFog;\n'+fs.slice(0,e)+add+fs.slice(e);u.uFogC=FOGU.c;u.uFog=FOGU.r;m.userData.fog=1;m.needsUpdate=true}
function fogScan(){S.traverse(o=>{const m=o.material;if(!m)return;if(Array.isArray(m))m.forEach(fogPatch);else fogPatch(m)})}

/* ---- petits objets lointains : rangés dans la couche 2 (invisible pour la caméra du jeu), revenus quand on s'approche ---- */
const FARC={list:[],hid:new Set(),i:0,t:0,v:new V3()};
function farBuild(){const L=[],olM=new Set(Object.values(olCache));
  S.children.forEach(top=>{if(top===pl||top===sky||(typeof pet!=='undefined'&&pet&&top===pet.root))return;
    top.traverse(o=>{if(!(o.isMesh||o.isLineSegments)||o.isSprite||o.isPoints||o.isSkinnedMesh)return;if(o.isInstancedMesh&&!o.userData.chunk)return;
      if(o.layers.mask!==1&&!FARC.hid.has(o))return;const g=o.geometry;if(!g||!g.attributes||!g.attributes.position)return;
      if(o.isInstancedMesh){/* morceau d'objets répétés (fleurs, barrières, lampadaires…) : distance selon la taille d'un objet */
        if(o.userData.gs==null){const P=g.attributes.position;let m=0;for(let i=0;i<P.count;i++)m=Math.max(m,P.getX(i)**2+P.getY(i)**2+P.getZ(i)**2);
          const M_=new THREE.Matrix4();o.getMatrixAt(0,M_);o.userData.gs=Math.sqrt(m)*new V3().setFromMatrixScale(M_).length()/1.732}
        const gs=o.userData.gs,th=gs<.35?35:gs<.8?60:gs<1.6?100:0;if(!th||!g.boundingSphere)return;L.push({o,r:g.boundingSphere.radius,ol:false,c:g.boundingSphere.center,th});return}
      if(!g.boundingSphere)g.computeBoundingSphere();const bs=g.boundingSphere;if(!bs||!isFinite(bs.radius))return;
      const sc=o.isInstancedMesh?1:o.matrixWorld.getMaxScaleOnAxis(),r=bs.radius*sc,ol=!!(o.userData.ol||olM.has(o.material));
      if(!ol&&r>=4)return;L.push({o,r,ol,c:bs.center})})});
  FARC.list=L;FARC.i=0}
function farShowAll(){FARC.hid.forEach(o=>{if(o.layers.mask===4)o.layers.set(0)});FARC.hid.clear()}
function farStep(){const L=FARC.list;if(!L.length)return;const n=Math.ceil(L.length/8),k=GFX.q==='rapide'?.7:.85/* F : petits objets lointains cachés un peu plus tôt en mode téléphone (avant .8 / 1) */,v=FARC.v,cp=C.position;
  for(let j=0;j<n;j++){if(FARC.i>=L.length)FARC.i=0;const e=L[FARC.i++],o=e.o;
    if(e.o.isInstancedMesh)v.copy(e.c);else v.copy(e.c).applyMatrix4(o.matrixWorld);
    const d=v.distanceTo(cp)-e.r,th=(e.th||(e.ol?32:45+e.r*20))*k,m=o.layers.mask;
    if(m===1&&d>th){o.layers.set(2);FARC.hid.add(o)}else if(m===4&&d<th*.92&&FARC.hid.has(o)){o.layers.set(0);FARC.hid.delete(o)}}}
/* vignettes de la garde-robe et miroirs du coiffeur : ils voient tout */
addEventListener('load',()=>{setTimeout(()=>{try{if(typeof THC!=='undefined')THC.layers.enable(2);if(typeof MIRR!=='undefined')MIRR.cam.layers.enable(2)}catch(e){}},0)});

/* ---- chaque image : couleur de la brume, objets lointains, résolution adaptative ---- */
{let lt=0,acc=0,n=0,scanT=0,buildT=0,frames=0;
 VILLAGE.anim.push(t=>{if(frames<4&&++frames===4&&typeof novaReady==='function')novaReady();/* écran de chargement retiré après les premières images */if(S.fog)S.fog.color.copy(SKYU.uA.value);
   if(t-scanT>3||t<scanT){scanT=t;try{fogScan()}catch(e){}}
   if(GFX.low){if(t-buildT>4||t<buildT){buildT=t;try{farBuild()}catch(e){}}try{farStep()}catch(e){}}
   const dt=t-lt;lt=t;if(!GFX.low||dt<=0||dt>.5)return;acc+=dt;n++;if(acc<2.5)return;const avg=acc/n;acc=0;n=0;
   let p=GFX.pr;if(avg>1/28&&p>GFX.prMin)p=Math.max(GFX.prMin,p-.1);else if(avg<1/52&&p<GFX.prMax)p=Math.min(GFX.prMax,p+.1);else return;
   GFX.pr=Math.round(p*100)/100;gfxRes()})}
function gfxRes(){R.setPixelRatio(GFX.pr);[PA,PN].forEach(q=>{if(q&&q.m&&q.m.uniforms.uPR)q.m.uniforms.uPR.value=GFX.pr});if(typeof size==='function')size()}

/* ---- ombres « taches » en mode téléphone : les vraies ombres (sun.castShadow) refont un passage sur toute la scène à chaque image ----
   une seule forme instanciée (1 dessin) sous Nova, le compagnon et les habitants proches */
const BLOB={n:48,m:new THREE.Matrix4(),q:new THREE.Quaternion(),p:new V3(),s:new V3()};
{const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d'),g=x.createRadialGradient(32,32,4,32,32,31);g.addColorStop(0,'rgba(40,30,60,.42)');g.addColorStop(.6,'rgba(40,30,60,.22)');g.addColorStop(1,'rgba(40,30,60,0)');x.fillStyle=g;x.fillRect(0,0,64,64);
 const mat=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:true});
 BLOB.mesh=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-PI/2),mat,BLOB.n);BLOB.mesh.frustumCulled=false;BLOB.mesh.renderOrder=1;BLOB.mesh.count=0;S.add(BLOB.mesh)}
function blobPut(i,x,y,z,r){BLOB.p.set(x,y+.025,z);BLOB.s.set(r,1,r);BLOB.m.compose(BLOB.p,BLOB.q,BLOB.s);BLOB.mesh.setMatrixAt(i,BLOB.m)}
function shadowsApply(){sun.castShadow=!GFX.low;BLOB.mesh.visible=GFX.low}
shadowsApply();
VILLAGE.anim.push(()=>{if(!GFX.low)return;let i=0;const P=pl.position,sc=pl.scale.x||1;
  const gy=RIDE.on?(typeof outH==='function'?outH(P.x,P.z):0):groundNow;const up=Math.max(0,P.y-gy);
  if(pl.visible)blobPut(i++,P.x,gy,P.z,(RIDE.on?1.7:.85)*sc*Math.max(.45,1-up*.25));
  if(typeof pet!=='undefined'&&pet&&pet.root&&pet.root.visible){const q=pet.root.position;const py=pet.fly?gy:q.y;blobPut(i++,q.x,py,q.z,.6*(pet.root.scale.x||1))}
  if(AREA==='out'&&!inRoom&&typeof NPCS!=='undefined')for(const o of NPCS){if(i>=BLOB.n)break;const g=o.g;if(!g||!g.visible)continue;const q=g.position;if(Math.abs(q.x-P.x)>40||Math.abs(q.z-P.z)>40)continue;blobPut(i++,q.x,q.y,q.z,.8*(g.scale.x||1))}
  BLOB.mesh.count=i;BLOB.mesh.instanceMatrix.needsUpdate=true});

/* ---- bouton « Graphismes » dans le menu Actions ---- */
{const NM={auto:'Auto',rapide:'Rapide',equilibre:'Équilibré',beau:'Beau'},L=['auto','rapide','equilibre','beau'];const b=document.createElement('button');b.dataset.m='graphismes';
 const lab=()=>b.textContent='Graphismes : '+NM[GFX.mode]+(GFX.mode==='auto'?' ('+NM[GFX.q].toLowerCase()+')':'');lab();$('moves').appendChild(b);
 const _sa=startAct;startAct=function(id){if(id!=='graphismes')return _sa(id);
   const aa0=GFX.aa,soft0=GFX.soft,sh0=GFX.sh;gfxSet(L[(L.indexOf(GFX.mode)+1)%L.length]);try{localStorage.setItem('nova-gfx',GFX.mode)}catch(e){}lab();
   C.far=GFX.far;C.updateProjectionMatrix();sky.scale.setScalar(GFX.sky);fogApply();gfxRes();shadowsApply();if(!GFX.low)farShowAll();groundOfs();
   const later=aa0!==GFX.aa;
   toast('Graphismes : '+NM[GFX.mode]+' — '+({rapide:'le plus fluide',equilibre:'joli et fluide (conseillé sur téléphone)',beau:'le plus joli (pour ordinateur)'})[GFX.q]+'.'+(later?' Les bords lisses changeront au prochain lancement du jeu.':''))}}

/* ---- D : si le téléphone perd ses images (mémoire graphique pleine → tout devient noir) ----
   1) « contexte perdu » : message « Un instant… » ; three.js recharge tout seul les images quand le téléphone les rend ;
      s'il ne les rend pas en 6 s, on sauvegarde et on relance le jeu (comme une réactualisation, on revient au même endroit : retour.js).
   2) mode téléphone : toutes les 5 s, on demande à la carte graphique si elle manque de mémoire ; si oui, même relance.
   Jamais deux relances automatiques à moins d'une minute d'écart (pas de boucle). */
{const box=document.createElement('div');box.style.cssText='position:fixed;inset:0;z-index:99999;display:none;align-items:center;justify-content:center;background:rgba(30,22,48,.82);color:#fff;font:800 20px system-ui,sans-serif;text-align:center;padding:24px';
 box.textContent='Un instant… le jeu recharge ses images ✨';document.body.appendChild(box);let lostT=null;
 const relance=why=>{let last=0;try{last=+sessionStorage.getItem('nova-relance')||0}catch(e){}if(Date.now()-last<60e3){box.textContent='Le téléphone manque de mémoire : ferme les autres applis puis réactualise la page.';box.style.display='flex';return}
   try{sessionStorage.setItem('nova-relance',String(Date.now()))}catch(e){}console.warn('relance automatique :',why);box.textContent='Un instant… le jeu se relance ✨';box.style.display='flex';
   try{if(typeof retSave==='function')retSave()}catch(e){}try{save()}catch(e){}setTimeout(()=>location.reload(),400)};
 R.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();box.style.display='flex';clearTimeout(lostT);lostT=setTimeout(()=>relance('contexte perdu'),6000)},false);
 R.domElement.addEventListener('webglcontextrestored',()=>{clearTimeout(lostT);box.style.display='none';try{fogScan()}catch(e){}},false);
 setInterval(()=>{if(!GFX.low||document.hidden)return;try{const gl=R.getContext();if(gl&&!gl.isContextLost()&&gl.getError()===gl.OUT_OF_MEMORY)relance('mémoire graphique pleine')}catch(e){}},5000)}
