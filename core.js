'use strict';
/* ===== core: renderer, toon shaders, particles, trails, world ===== */
const stage=document.getElementById('stage'),PI=Math.PI,TAU=PI*2,V3=THREE.Vector3;
/* heure commune à tous les joueurs (ms) : heure du serveur Firebase une fois connecté (SRVOFF, reseau.js) ; sert au jour/nuit et au train */
let SRVOFF=0;const NOWS=()=>Date.now()+SRVOFF;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a);
/* graphismes (localStorage nova-gfx) : auto (= équilibré sur téléphone, beau sur ordinateur) / rapide / equilibre / beau.
   GFX.low = mode téléphone (rapide ou équilibré) ; brume au loin (GFX.fog) pour cacher la limite de vue ; résolution entre prMin et prMax, adaptée par nuit5.js */
const GFX={mode:'auto'};
try{const m=localStorage.getItem('nova-gfx');if(['rapide','equilibre','beau'].includes(m))GFX.mode=m}catch(e){}
GFX.phone=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||(matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<900);
GFX.PRESET={rapide:{aa:false,prMax:1,prMin:.6,far:200,sky:.62,fog:[85,190],sh:512,soft:false},
  equilibre:{aa:true,prMax:1.35,prMin:.8,far:300,sky:.92,fog:[120,285],sh:1024,soft:false},
  beau:{aa:true,prMax:2,prMin:2,far:700,sky:1,fog:null,sh:1024,soft:true}};
function gfxSet(mode){GFX.mode=mode;GFX.q=mode==='auto'?(GFX.phone?'equilibre':'beau'):mode;Object.assign(GFX,GFX.PRESET[GFX.q]);GFX.low=GFX.q!=='beau';
  GFX.prMax=Math.min(devicePixelRatio,GFX.prMax);GFX.prMin=Math.min(GFX.prMin,GFX.prMax);GFX.pr=GFX.prMax}
gfxSet(GFX.mode);
const R=new THREE.WebGLRenderer({antialias:GFX.aa,powerPreference:'high-performance'});
R.setPixelRatio(GFX.pr);R.shadowMap.enabled=true;R.shadowMap.type=GFX.soft?THREE.PCFSoftShadowMap:THREE.PCFShadowMap;
stage.prepend(R.domElement);
/* E : mode téléphone seulement : les grandes pancartes et étiquettes de texte (images en largeur, ≥ 480 px) sont envoyées à la carte graphique
   en plus petit (×0,5 à ×0,75), mais restent dessinées en grand dans le jeu (le code continue de lire/écrire la vraie image).
   Images carrées (visages, sols, motifs) jamais touchées. Ordinateur (mode Beau) : aucun changement. Choix fait une fois par image. */
{let IN=0;const _rd=R.render.bind(R);R.render=(s,c)=>{IN++;try{_rd(s,c)}finally{IN--}};
 const D=Object.getOwnPropertyDescriptor(THREE.Texture.prototype,'image');
 Object.defineProperty(THREE.CanvasTexture.prototype,'image',{configurable:true,
   get(){const src=D.get.call(this);if(!IN||!src||!src.getContext)return src;
     if(this._lowS==null){const w=src.width,h=src.height,mx=Math.max(w,h);this._lowS=(GFX.low&&w!==h&&mx>=480)?clamp(384/mx,.5,1):1}
     if(this._lowS>=1)return src;
     if(!this._low){this._low=document.createElement('canvas');this._low.width=Math.max(1,Math.round(src.width*this._lowS));this._low.height=Math.max(1,Math.round(src.height*this._lowS))}
     if(this._lowV!==this.version){this._lowV=this.version;const x=this._low.getContext('2d');x.clearRect(0,0,this._low.width,this._low.height);x.imageSmoothingQuality='high';x.drawImage(src,0,0,this._low.width,this._low.height)}
     return this._low},
   set(v){D.set.call(this,v)}})}
const S=new THREE.Scene();
const C=new THREE.PerspectiveCamera(42,1,.05,GFX.far);
const SKYU={uA:{value:new THREE.Color(1,.86,.78)},uB:{value:new THREE.Color(.55,.72,.95)},uStars:{value:0},uTime:{value:0}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(300,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:SKYU,
 vertexShader:`varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform vec3 uA,uB;uniform float uStars,uTime;varying vec3 d;float hs(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
void main(){float h=d.y;vec3 c=mix(uA,uB,smoothstep(-.02,.4,h));if(uStars>0.){vec3 q=floor(d*160.);float s=step(.996,hs(q))*smoothstep(.02,.25,h);c+=s*uStars*(.6+.4*sin(uTime*2.+hs(q+1.)*30.));}gl_FragColor=vec4(c,1.);}`}));
S.add(sky);sky.scale.setScalar(GFX.sky);/* le ciel doit rester plus près que la limite de vue */
/* brume : couleur de l'horizon (SKYU.uA, suit les ambiances), début et fin en mètres ; pour les matériaux toon (U.uFog) et ceux de three.js (S.fog) */
const FOGU={c:SKYU.uA,r:{value:new THREE.Vector2(1e5,2e5)}};
function fogApply(){const f=GFX.fog;FOGU.r.value.set(f?f[0]:1e5,f?f[1]:2e5);S.fog=f?new THREE.Fog(SKYU.uA.value.getHex(),f[0],f[1]):null}
fogApply();
const HEMI=new THREE.HemisphereLight(0xffffff,0x9d8fc4,.5);S.add(HEMI);
const sun=new THREE.DirectionalLight(0xfff0dc,.62);sun.castShadow=true;sun.shadow.mapSize.set(GFX.sh,GFX.sh);
{const sc=sun.shadow.camera;sc.left=sc.bottom=-5;sc.right=sc.top=5;sc.near=1;sc.far=30;}
sun.shadow.bias=-.0006;S.add(sun,sun.target);
const SUN=new V3(3,6,2).normalize(),CL=new V3(2,2.4,3.2).normalize();

/* ---- toon shader with optional effects ---- */
const U={uAmb:{value:new THREE.Color(1,1,1)},uL:{value:new V3()},uSway:{value:new THREE.Vector2()},uSway2:{value:new THREE.Vector2()},uSway3:{value:new THREE.Vector2()},uTime:{value:0}};
const VHEAD=`uniform vec2 uSway;uniform vec2 uSway2;uniform vec2 uSway3;uniform float uTime;
#if defined(TAIL)||defined(TAIL2)||defined(TAIL3)||defined(USE_T)||defined(WAVE)||defined(FLAME)
attribute float aT;
#endif
`;
const DISP=`vec3 p=position;float tt=0.;
#if defined(TAIL)||defined(TAIL2)||defined(TAIL3)||defined(USE_T)||defined(WAVE)||defined(FLAME)
tt=aT;
#endif
#ifdef TAIL
{float k=tt*tt;p.x+=uSway.x*k;p.z+=uSway.y*k;p.y-=abs(uSway.y)*k*.35;}
#endif
#ifdef TAIL2
{float k=tt*tt;p.x+=uSway2.x*k;p.z+=uSway2.y*k;p.y-=abs(uSway2.y)*k*.35;}
#endif
#ifdef TAIL3
{float k=tt*tt;p.x+=uSway3.x*k;p.z+=uSway3.y*k;p.y+=uSway3.y*k*.4;}
#endif
#ifdef WAVE
p+=vec3(sin(uTime*2.+tt*6.+position.y*20.),cos(uTime*1.7+tt*5.+position.x*20.),sin(uTime*2.3+tt*7.+position.z*20.))*.03*tt*tt;
#endif
#ifdef FLAME
p+=normal*sin(uTime*9.+tt*12.+position.x*60.)*.008*tt;p.y+=tt*tt*.014*sin(uTime*6.+position.z*40.);
#endif
`;
const VS=VHEAD+`varying vec3 vN;varying vec3 vV;varying vec3 vP;varying vec3 vON;varying float vT;varying vec3 vW;
void main(){`+DISP+`vP=position;vON=normal;vT=tt;vec4 wp=modelMatrix*vec4(p,1.);vW=wp.xyz;vec4 mv=viewMatrix*wp;vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`;
const FS=`uniform vec3 uCol,uCol2,uTint,uL,uAmb,uFogC;uniform vec2 uFog;uniform float uSpec,uBias,uTime;
varying vec3 vN;varying vec3 vV;varying vec3 vP;varying vec3 vON;varying float vT;varying vec3 vW;
#ifdef FACE
uniform sampler2D uFace;
#endif
float hsh(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
vec3 hue(float h){return clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);}
void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(vV);
vec3 b=uCol;
#ifdef GRAD
b=mix(uCol,uCol2,smoothstep(.05,.95,vT));
#endif
#ifdef RAINBOW
b=mix(hue(fract(vT*.9+uTime*.12)),vec3(1.),.12);
#endif
#ifdef PLAID
{vec2 q=vec2(vP.x+vP.z,vP.y)*22.;float a=step(.62,fract(q.x)),bb=step(.62,fract(q.y));b=mix(b,uCol2,.42*(a+bb)-.12*a*bb);float th=step(.93,fract(q.x*2.))+step(.93,fract(q.y*2.));b=mix(b,vec3(.95),.3*clamp(th,0.,1.));}
#endif
#ifdef DOTS
{vec2 q=vec2(vP.x+vP.z,vP.y)*38.;q.x+=step(1.,mod(floor(q.y),2.))*.5;b=mix(b,uCol2,smoothstep(.26,.2,length(fract(q)-.5)));}
#endif
#ifdef STRIPE
b=mix(b,uCol2,step(.5,fract(vP.y*36.)));
#endif
#ifdef VSTRIPE
b=mix(b,uCol2,step(.62,fract(atan(vP.x,vP.z)*2.6)));
#endif
#ifdef FLORAL
{vec2 q=vec2(vP.x+vP.z,vP.y)*13.;q.x+=step(1.,mod(floor(q.y),2.))*.5;vec2 cc=fract(q)-.5;float an=atan(cc.y,cc.x),r=length(cc);b=mix(b,uCol2,smoothstep(.02,0.,r-.17-.08*cos(an*5.))*.9);b=mix(b,vec3(1.,.82,.3),smoothstep(.06,.035,r));}
#endif
#ifdef SCALES
{vec2 q=vec2(vP.x+vP.z,vP.y*1.6)*60.;q.x+=step(1.,mod(floor(q.y),2.))*.5;vec2 cc=fract(q)-vec2(.5,.25);b=mix(b*.8,b*1.08,smoothstep(.5,.4,length(cc)));}
#endif
#ifdef RAINBOWY
b=mix(hue(fract(vW.y*1.4-uTime*.25)),vec3(1.),.2);
#endif
float d=dot(N,uL)+uBias;float s=smoothstep(0.,.05,d);vec3 c=mix(b*uTint,b,s);
float f=1.-max(dot(N,V),0.);float rim=smoothstep(.6,.68,f)*smoothstep(-.1,.3,d);c=mix(c,min(c*1.25+.07,vec3(1.)),rim*.7);
if(uSpec>0.){float bd=smoothstep(.5,.56,N.y)*(1.-smoothstep(.7,.76,N.y))*smoothstep(.25,.6,dot(N,V));c=mix(c,min(b*1.45+.22,vec3(1.)),bd*uSpec*.85);}
#ifdef GLITTER
c+=step(.982,hsh(floor(vP*240.)+floor(uTime*5.)))*vec3(1.,.97,.9)*.85;
#endif
#ifdef GALAXY
{vec3 q=floor(vP*110.);float st=step(.955,hsh(q));float tw=.5+.5*sin(uTime*3.+hsh(q+.7)*40.);
vec3 neb=mix(uCol,uCol2,.5+.5*sin(vW.y*5.+vW.x*3.+uTime*.4));c=neb*(.6+.4*s)+st*tw*vec3(1.,.95,.85)+rim*uCol2*.6;}
#endif
#ifdef NEON
{float ln=smoothstep(.86,.9,fract(vP.y*45.))+smoothstep(.94,.97,fract((vP.x+vP.z)*30.));c=mix(c,uCol2*(1.25+.35*sin(uTime*5.)),clamp(ln,0.,1.));}
#endif
#ifdef CRYSTAL
c=mix(c,vec3(1.),pow(f,1.6)*.55)+step(.975,hsh(floor(vP*160.)+floor(uTime*2.)))*.7;
#endif
#ifdef GLOW
c=b*(1.12+.18*sin(uTime*5.+vW.y*14.));
#endif
#ifdef FACE
{vec2 uv=vec2(vP.x/.24+.5,(vP.y+.12)/.24);vec4 fc=texture2D(uFace,uv);float m=smoothstep(.12,.35,normalize(vON).z);c=mix(c,fc.rgb,fc.a*m);}
#endif
gl_FragColor=vec4(mix(c*uAmb,uFogC,smoothstep(uFog.x,uFog.y,1./gl_FragCoord.w)),1.);}`;
const matCache={};
/* libérer la mémoire graphique d'un objet qu'on retire pour de bon (sinon elle reste prise jusqu'au rechargement : écran noir sur téléphone).
   On garde ce qui est partagé : caches de matériaux/textures et tout ce que porte Nova (pl). Libérer par erreur un objet encore utilisé
   ne casse rien : three.js le renvoie simplement à la carte graphique à sa prochaine apparition. */
function freeObj(root){if(!root)return;const roots=(Array.isArray(root)?root:[root]).filter(Boolean);if(!roots.length)return;try{roots.forEach(r=>{if(r.parent)r.parent.remove(r)});
  const kM=new Set(),kT=new Set(),kG=new Set(),addV=o=>{if(o)Object.values(o).forEach(v=>{if(v&&v.isTexture)kT.add(v);else if(v&&v.isMaterial)kM.add(v)})};
  addV(matCache);addV(olCache);addV(typeof TMC!=='undefined'?TMC:null);addV(typeof TEX!=='undefined'?TEX:null);addV(typeof FTX!=='undefined'?FTX:null);addV(typeof TTX!=='undefined'?TTX:null);
  const texOf=m=>{const L=[];for(const k in m){const v=m[k];if(v&&v.isTexture)L.push(v)}if(m.uniforms)for(const k in m.uniforms){const v=m.uniforms[k]&&m.uniforms[k].value;if(v&&v.isTexture)L.push(v)}return L};
  const keepIn=o=>o&&o.traverse(q=>{if(q.geometry)kG.add(q.geometry);const ms=q.material?(Array.isArray(q.material)?q.material:[q.material]):[];ms.forEach(m=>{kM.add(m);texOf(m).forEach(t=>kT.add(t))})});
  if(typeof pl!=='undefined')keepIn(pl);if(typeof pet!=='undefined'&&pet&&pet.root)keepIn(pet.root);
  const dM=new Set(),dT=new Set(),dG=new Set();
  roots.forEach(r=>r.traverse(o=>{if(o.geometry&&!kG.has(o.geometry))dG.add(o.geometry);const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];
    ms.forEach(m=>{if(!m||kM.has(m))return;dM.add(m);texOf(m).forEach(t=>{if(!kT.has(t))dT.add(t)})})}));
  dG.forEach(g=>g.dispose());dT.forEach(t=>t.dispose());dM.forEach(m=>m.dispose())}catch(e){console.warn('freeObj',e)}}
function T(hex,o={}){
  const defs={};(o.defs||[]).forEach(d=>defs[d]=1);if(o.tail)defs.TAIL=1;if(o.face)defs.FACE=1;
  const m=new THREE.ShaderMaterial({uniforms:{uCol:{value:new THREE.Color(hex)},uCol2:{value:new THREE.Color(o.c2!=null?o.c2:hex)},uTint:{value:new THREE.Color(o.tint||0x9a8fc8)},
    uL:U.uL,uAmb:U.uAmb,uSpec:{value:o.spec||0},uBias:{value:o.bias||0},uSway:U.uSway,uSway2:U.uSway2,uSway3:U.uSway3,uTime:U.uTime,uFace:{value:o.face||null},uFogC:FOGU.c,uFog:FOGU.r},
    vertexShader:VS,fragmentShader:FS,side:o.ds?THREE.DoubleSide:THREE.FrontSide,defines:defs});
  m.userData.fog=1;m.userData.disp=['TAIL','TAIL2','TAIL3','USE_T','WAVE','FLAME'].filter(k=>defs[k]);return m}
function TC(hex,o={}){const k=hex+JSON.stringify(o);return matCache[k]||(matCache[k]=T(hex,o))}
function setC(m,hex){m.uniforms.uCol.value.set(hex)}
const olCache={};
function OLm(w,disp){disp=disp||[];const k=w+'|'+disp.join();if(!olCache[k]){const defs={};disp.forEach(d=>defs[d]=1);
  olCache[k]=new THREE.ShaderMaterial({uniforms:{uFogC:FOGU.c,uFog:FOGU.r,uW:{value:w},uSway:U.uSway,uSway2:U.uSway2,uSway3:U.uSway3,uTime:U.uTime},side:THREE.BackSide,defines:defs,
  vertexShader:VHEAD+`uniform float uW;void main(){`+DISP+`p+=normal*uW;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
  fragmentShader:`uniform vec3 uFogC;uniform vec2 uFog;void main(){gl_FragColor=vec4(mix(vec3(.12,.1,.17),uFogC,smoothstep(uFog.x,uFog.y,1./gl_FragCoord.w)),1.);}`});olCache[k].userData.fog=1}return olCache[k]}
function M(geo,mat,par,p,r,w=.0035){const m=new THREE.Mesh(geo,mat);m.castShadow=true;if(p)m.position.set(...p);if(r)m.rotation.set(...r);if(par)par.add(m);
  if(w){const o=new THREE.Mesh(geo,OLm(w,mat.userData&&mat.userData.disp));o.userData.ol=1;m.add(o)}return m}
const G=(par,p,r)=>{const g=new THREE.Group();if(p)g.position.set(...p);if(r)g.rotation.set(...r);if(par)par.add(g);return g};
const lathe=(pts,a=0,b=TAU,seg=32)=>new THREE.LatheGeometry(pts.map(([x,y])=>new THREE.Vector2(x,y)),seg,a,b);
function limb(len,rs){const n=rs.length,pts=[[0,-len]];for(let i=n-1;i>=0;i--)pts.push([rs[i],-len*i/(n-1)]);pts.push([0,0]);return lathe(pts)}
const SPH=(r,a=16,b=12)=>new THREE.SphereGeometry(r,a,b);
const ball=(r,par,mat,p,w=0)=>M(SPH(r),mat,par,p,null,w);
/* tapered lock along a curve, flattened against a centre; carries aT 0..1 along its length */
function lock(pts,r0,flat,c,seg=20,rad=7,pw=.7){
  const cv=new THREE.CatmullRomCurve3(pts.map(p=>p.isVector3?p:new V3(...p)));
  const pos=[],at=[],idx=[];
  for(let i=0;i<=seg;i++){const t=i/seg,P=cv.getPointAt(t),Tn=cv.getTangentAt(t);
    const rd=P.clone().sub(c).normalize();let W=new V3().crossVectors(Tn,rd);if(W.lengthSq()<1e-6)W.set(1,0,0);W.normalize();
    const Th=new V3().crossVectors(W,Tn).normalize();const r=r0*Math.pow(1-t,pw)+.0006;
    for(let j=0;j<=rad;j++){const a=j/rad*TAU;const o=W.clone().multiplyScalar(Math.cos(a)*r).add(Th.clone().multiplyScalar(Math.sin(a)*r*flat));
      pos.push(P.x+o.x,P.y+o.y,P.z+o.z);at.push(t)}}
  for(let i=0;i<seg;i++)for(let j=0;j<rad;j++){const a=i*(rad+1)+j,b=a+rad+1;idx.push(a,b,a+1,b,b+1,a+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('aT',new THREE.Float32BufferAttribute(at,1));
  g.setIndex(idx);g.computeVertexNormals();return g}
/* give any geometry an aT attribute from a function of the vertex */
function withT(g,fn){const p=g.attributes.position,a=new Float32Array(p.count),v=new V3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);a[i]=fn(v)}g.setAttribute('aT',new THREE.BufferAttribute(a,1));return g}
function shapeGeo(pts,curve){const sh=new THREE.Shape();sh.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const q=pts[i];if(q.length===4)sh.quadraticCurveTo(q[0],q[1],q[2],q[3]);else sh.lineTo(q[0],q[1])}return new THREE.ShapeGeometry(sh,curve||12)}
function facet(g){g=g.toNonIndexed();g.computeVertexNormals();return g}
const wp=(o,v)=>(v||new V3()).setFromMatrixPosition(o.matrixWorld);

/* ---- particles ---- */
class PS{
  constructor(n,add){this.n=n;this.p=[];const g=new THREE.BufferGeometry();
    this.pos=new Float32Array(n*3);this.col=new Float32Array(n*3);this.sz=new Float32Array(n);this.al=new Float32Array(n);this.sh=new Float32Array(n);
    g.setAttribute('position',new THREE.BufferAttribute(this.pos,3));g.setAttribute('aC',new THREE.BufferAttribute(this.col,3));
    g.setAttribute('aS',new THREE.BufferAttribute(this.sz,1));g.setAttribute('aA',new THREE.BufferAttribute(this.al,1));g.setAttribute('aH',new THREE.BufferAttribute(this.sh,1));
    this.g=g;this.m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending,uniforms:{uPR:{value:R.getPixelRatio()}},
      vertexShader:`attribute vec3 aC;attribute float aS,aA,aH;varying vec3 vC;varying float vA,vH;uniform float uPR;
void main(){vC=aC;vA=aA;vH=aH;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=aS*uPR*430./max(-mv.z,.05);gl_Position=projectionMatrix*mv;}`,
      fragmentShader:`varying vec3 vC;varying float vA,vH;void main(){vec2 q=vec2(gl_PointCoord.x*2.-1.,1.-gl_PointCoord.y*2.);float a=0.;vec3 c=vC;
if(vH<.5){a=smoothstep(1.,0.,length(q));a*=a;}
else if(vH<1.5){float x=abs(q.x),y=abs(q.y);a=max(smoothstep(.16,0.,x)*(1.-y),smoothstep(.16,0.,y)*(1.-x));a=clamp(a+smoothstep(.45,0.,length(q)),0.,1.);}
else if(vH<2.5){vec2 h=q*1.3;h.y+=.15;float k=pow(h.x*h.x+h.y*h.y-1.,3.)-h.x*h.x*h.y*h.y*h.y;a=smoothstep(.03,-.03,k);c=mix(c,vec3(1.),smoothstep(.5,.0,length(q-vec2(-.35,.3)))*.6);}
else if(vH<3.5){a=smoothstep(1.,.8,length(q*vec2(1.,1.8)));c*=.85+.3*q.y;}
else if(vH<4.5){float l=length(q);a=smoothstep(1.,.88,l)*(.25+.75*smoothstep(.55,.95,l));c=mix(c,vec3(1.),smoothstep(.4,0.,length(q-vec2(-.35,.35))));a=max(a,smoothstep(.28,.0,length(q-vec2(-.35,.35))));}
else {float x=abs(q.x),y=abs(q.y);a=max(max(smoothstep(.1,0.,x),smoothstep(.1,0.,y)),smoothstep(.1,0.,abs(x-y)))*(1.-smoothstep(.8,1.,length(q)));}
if(a<.01)discard;gl_FragColor=vec4(c,a*vA);}`});
    this.pts=new THREE.Points(g,this.m);this.pts.frustumCulled=false;this.pts.renderOrder=5;S.add(this.pts)}
  emit(x,y,z,vx,vy,vz,o={}){if(this.p.length>=this.n)this.p.shift();
    this.p.push({x,y,z,vx,vy,vz,l:0,mx:o.life||1,c:new THREE.Color(o.c!=null?o.c:0xffffff),s:o.s||.06,g:o.g||0,dr:o.dr||0,h:o.h||0,gr:o.gr||0,sw:o.sw||0,ph:Math.random()*9})}
  burst(x,y,z,n,sp,o){for(let i=0;i<n;i++){const a=Math.random()*TAU,b=Math.acos(rnd(-1,1)),v=sp*rnd(.4,1);
    this.emit(x,y,z,Math.sin(b)*Math.cos(a)*v,Math.cos(b)*v+(o.up||0),Math.sin(b)*Math.sin(a)*v,typeof o.c==='function'?Object.assign({},o,{c:o.c(i)}):o)}}
  update(dt,t){const P=this.p;let j=0;
    for(let i=0;i<P.length;i++){const q=P[i];q.l+=dt;if(q.l>=q.mx)continue;
      q.vy-=q.g*dt;const k=Math.max(0,1-q.dr*dt);q.vx*=k;q.vy*=k;q.vz*=k;
      q.x+=q.vx*dt+(q.sw?Math.sin(t*2+q.ph)*q.sw*dt:0);q.y+=q.vy*dt;q.z+=q.vz*dt+(q.sw?Math.cos(t*1.7+q.ph)*q.sw*dt:0);
      const u=q.l/q.mx;this.pos[j*3]=q.x;this.pos[j*3+1]=q.y;this.pos[j*3+2]=q.z;
      this.col[j*3]=q.c.r;this.col[j*3+1]=q.c.g;this.col[j*3+2]=q.c.b;this.sz[j]=q.s*(1+q.gr*u);this.al[j]=Math.min(1,u*8)*(1-u*u);this.sh[j]=q.h;P[j++]=q}
    P.length=j;this.g.setDrawRange(0,j);for(const k of ['position','aC','aS','aA','aH'])this.g.attributes[k].needsUpdate=true}
}
const PA=new PS(1600,true),PN=new PS(900,false);
const hueC=h=>new THREE.Color().setHSL(((h%1)+1)%1,.85,.6);

/* ---- ribbon trail ---- */
class Trail{
  constructor(n,w,mode){this.n=n;this.w=w;this.mode=mode;this.q=[];
    const g=new THREE.BufferGeometry();this.pos=new Float32Array(n*2*3);this.col=new Float32Array(n*2*4);
    g.setAttribute('position',new THREE.BufferAttribute(this.pos,3));g.setAttribute('color',new THREE.BufferAttribute(this.col,4));
    const idx=[];for(let i=0;i<n-1;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}g.setIndex(idx);
    this.g=g;this.mesh=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,side:THREE.DoubleSide,depthWrite:false,blending:mode==='fire'?THREE.AdditiveBlending:THREE.NormalBlending}));
    this.mesh.frustumCulled=false;S.add(this.mesh)}
  update(p,t,on){const q=this.q;if(on&&(!q.length||q[0].distanceToSquared(p)>.0016))q.unshift(p.clone());else if(q.length&&!on)q.pop();else if(q.length>2&&Math.random()<.3)q.pop();
    if(q.length>this.n)q.length=this.n;const n=this.n,c=new THREE.Color();
    for(let i=0;i<n;i++){const P=q[Math.min(i,q.length-1)]||p,u=i/(n-1),w=this.w*(1-u*.7);
      this.pos.set([P.x,P.y-w,P.z,P.x,P.y+w,P.z],i*6);
      if(this.mode==='rainbow')c.setHSL((u*1.2+t*.2)%1,.9,.62);else if(this.mode==='fire')c.setHSL(.02+.1*(1-u),1,.55);else if(this.mode==='ice')c.setHSL(.55,.7,.75+.2*u);else c.setHSL((.75+u*.2)%1,.7,.65);
      const a=(1-u)*(q.length>1?.8:0)*(i<q.length?1:0);this.col.set([c.r,c.g,c.b,a,c.r,c.g,c.b,a*.6],i*8)}
    this.g.attributes.position.needsUpdate=true;this.g.attributes.color.needsUpdate=true}
  dispose(){S.remove(this.mesh);this.g.dispose()}
}

/* ---- world: old town square ---- */
const gd=new Uint8Array([140,135,160,255,195,192,205,255,235,235,235,255]);
const grad=new THREE.DataTexture(gd,3,1);grad.minFilter=grad.magFilter=THREE.NearestFilter;grad.needsUpdate=true;
const tE=(c,o={})=>new THREE.MeshToonMaterial(Object.assign({color:c,gradientMap:grad},o));
const edgeM=new THREE.LineBasicMaterial({color:0x3a3048,transparent:true,opacity:.55});
function E(geo,mat,par,p,r){const m=new THREE.Mesh(geo,mat);m.castShadow=true;m.receiveShadow=true;if(p)m.position.set(...p);if(r)m.rotation.set(...r);par.add(m);m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo,30),edgeM));return m}
const SHOOT=[];
/* ---- fairground frame (fête foraine, NE of the plaza): local +z points to the entrance ---- */
const FAIRC=new V3(41.5,0,41.5),FAIRRY=-3*PI/4;
const fairW=(x,z,y=0)=>new V3(FAIRC.x+x*Math.cos(FAIRRY)+z*Math.sin(FAIRRY),y,FAIRC.z-x*Math.sin(FAIRRY)+z*Math.cos(FAIRRY));
