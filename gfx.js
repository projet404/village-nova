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
      if(!g.boundingSphere)g.computeBoundingSphere();const bs=g.boundingSphere;if(!bs||!isFinite(bs.radius))return;
      const sc=o.isInstancedMesh?1:o.matrixWorld.getMaxScaleOnAxis(),r=bs.radius*sc,ol=!!(o.userData.ol||olM.has(o.material));
      if(!ol&&r>=4)return;L.push({o,r,ol,c:bs.center})})});
  FARC.list=L;FARC.i=0}
function farShowAll(){FARC.hid.forEach(o=>{if(o.layers.mask===4)o.layers.set(0)});FARC.hid.clear()}
function farStep(){const L=FARC.list;if(!L.length)return;const n=Math.ceil(L.length/8),k=GFX.q==='rapide'?1:1.3,v=FARC.v,cp=C.position;
  for(let j=0;j<n;j++){if(FARC.i>=L.length)FARC.i=0;const e=L[FARC.i++],o=e.o;
    if(e.o.isInstancedMesh)v.copy(e.c);else v.copy(e.c).applyMatrix4(o.matrixWorld);
    const d=v.distanceTo(cp)-e.r,th=(e.ol?32:45+e.r*20)*k,m=o.layers.mask;
    if(m===1&&d>th){o.layers.set(2);FARC.hid.add(o)}else if(m===4&&d<th*.92&&FARC.hid.has(o)){o.layers.set(0);FARC.hid.delete(o)}}}
/* vignettes de la garde-robe et miroirs du coiffeur : ils voient tout */
addEventListener('load',()=>{setTimeout(()=>{try{if(typeof THC!=='undefined')THC.layers.enable(2);if(typeof MIRR!=='undefined')MIRR.cam.layers.enable(2)}catch(e){}},0)});

/* ---- chaque image : couleur de la brume, objets lointains, résolution adaptative ---- */
{let lt=0,acc=0,n=0,scanT=0,buildT=0;
 VILLAGE.anim.push(t=>{if(S.fog)S.fog.color.copy(SKYU.uA.value);
   if(t-scanT>3||t<scanT){scanT=t;try{fogScan()}catch(e){}}
   if(GFX.low){if(t-buildT>4||t<buildT){buildT=t;try{farBuild()}catch(e){}}try{farStep()}catch(e){}}
   const dt=t-lt;lt=t;if(!GFX.low||dt<=0||dt>.5)return;acc+=dt;n++;if(acc<2.5)return;const avg=acc/n;acc=0;n=0;
   let p=GFX.pr;if(avg>1/28&&p>GFX.prMin)p=Math.max(GFX.prMin,p-.1);else if(avg<1/52&&p<GFX.prMax)p=Math.min(GFX.prMax,p+.1);else return;
   GFX.pr=Math.round(p*100)/100;gfxRes()})}
function gfxRes(){R.setPixelRatio(GFX.pr);[PA,PN].forEach(q=>{if(q&&q.m&&q.m.uniforms.uPR)q.m.uniforms.uPR.value=GFX.pr});if(typeof size==='function')size()}

/* ---- bouton « Graphismes » dans le menu Actions ---- */
{const NM={auto:'Auto',rapide:'Rapide',equilibre:'Équilibré',beau:'Beau'},L=['auto','rapide','equilibre','beau'];const b=document.createElement('button');b.dataset.m='graphismes';
 const lab=()=>b.textContent='Graphismes : '+NM[GFX.mode]+(GFX.mode==='auto'?' ('+NM[GFX.q].toLowerCase()+')':'');lab();$('moves').appendChild(b);
 const _sa=startAct;startAct=function(id){if(id!=='graphismes')return _sa(id);
   const aa0=GFX.aa,soft0=GFX.soft,sh0=GFX.sh;gfxSet(L[(L.indexOf(GFX.mode)+1)%L.length]);try{localStorage.setItem('nova-gfx',GFX.mode)}catch(e){}lab();
   C.far=GFX.far;C.updateProjectionMatrix();sky.scale.setScalar(GFX.sky);fogApply();gfxRes();if(!GFX.low)farShowAll();
   const later=aa0!==GFX.aa||soft0!==GFX.soft||sh0!==GFX.sh;
   toast('Graphismes : '+NM[GFX.mode]+' — '+({rapide:'le plus fluide',equilibre:'joli et fluide (conseillé sur téléphone)',beau:'le plus joli (pour ordinateur)'})[GFX.q]+'.'+(later?' Les bords lisses et les ombres changeront au prochain lancement du jeu.':''))}}
