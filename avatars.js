'use strict';
/* ===== avatars.js (après jardeco.js) : v211, BA6 — jouer avec l'apparence d'un personnage (modèles Sketchfab du dossier de l'utilisatrice, crédits models/CREDITS.md) =====
   v212 (BA6 corrigé) : les personnages sont dans l'onglet « Personnage » (avec Nova, Lina, Maëlle…), plus dans Actions.
   SV.av = numéro dans AVS (-1 = personnage normal). Le modèle (models/avN.glb) suit Nova (position, direction, taille) ; Nova reste là pour tout le reste du jeu, ses pièces sont cachées.
   Tailles : hauteur de Nova mesurée par sa tête (avNovaH) × AVS[i][2]. Les petits mouvements (respirer, sautiller, se pencher) se font sur le groupe A.sk,
   jamais sur le modèle lui-même (v211 : c.scale.y=1 écrasait/étirait les modèles : Basell invisible, Faruzan géant).
   Animation : avec os renommés (AVthighL/R, AVarmL/R) : cuisses, genoux (os enfant), bras ; sans : « squelette par le shader » (avRig) : jambes sous les hanches,
   bras baissés le long du corps puis balancés. Marche, course (plus ample, penchée), saut (jambes repliées). Grogu : figurine qui sautille.
   À cheval, à la nage, en barque/voilier/assis, en fusion : Nova réapparaît le temps de l'activité.
   En ligne : champ av de la présence (RNET.ext.av) → la copie du copain prend le même avatar. Les modèles .glb sont partagés : retirer, jamais freeObj. */
const AVS=[/* [nom, fichier, taille par rapport à Nova, squelette animable, emoji] — on ajoute à la FIN */
 ['Grogu','av1',.42,0,'👽'],['Basell','av2',1,1,'⚔️'],['Faruzan','av3',.82,0,'🌀'],['Tartaglia','av4',1.08,0,'🏹'],['Itto','av5',1.15,0,'👹'],['Qiqi','av6',.72,0,'🧟'],['Ningguang','av7',1.02,0,'💎'],
 ['Jean','av8',1,1,'🗡️'],['Matikane','av9',.95,1,'🐎'],['Megumin','av10',.88,1,'💥'],['Aqua','av11',.98,1,'💧'],['Zooey','av12',.95,0,'🦊'],['Yor','av13',1.03,1,'🌹'],['Anya','av14',.62,1,'🥜']];
/* Anya : la « coque » noire du contour d'origine recouvrait tout (elle était toute noire) : on l'enlève */
/* figurines qui sautillent (pas de vraies jambes : Grogu) */const AVFIG=new Set(['av1']);
/* v218 (BA6) : Zooey (bras tendus en T) : squelette par le shader calculé sur le corps seul (tête et yeux à part : ex), épaules à la hauteur des bras (tp) */
const AVRIGO={av12:{ex:/Head|Eyes/i,tp:1}};
/* v214 (BA6) : aucun avatar n'a le contour noir du jeu (trop épais sur Jean, Megumin, Aqua, Yor, Zooey) ; Jean (modèle MMD) regarde vers -z : demi-tour ;
   Zooey : plaque transparente (material_0) qui faisait un carré derrière elle */
const AVHIDE={av14:/outline/i,av12:/^material_0$/};
AVS.forEach(a=>{CP3F[a[1]]=Object.assign({ry:a[1]==='av8'?PI:0,nool:1},AVHIDE[a[1]]?{hide:AVHIDE[a[1]]}:{})});
/* jambes qui se déforment vraiment (Jean, MMD : les os « 足D » portent la peau, pas « 足 ») : [gauche, droite] */
const AVLEG={av8:['e5b7a6e8b6b3D','e58fb3e8b6b3D']};
if(SV.av==null||!AVS[SV.av])SV.av=-1;
/* BC5 (v218) : personnages spéciaux payants (500 points chacun, une fois) ; SV.avOwn = numéros achetés ; celui qu'on joue déjà est à soi */
const AVPRIX=500;SV.avOwn=SV.avOwn||[];if(SV.av>=0&&!SV.avOwn.includes(SV.av))SV.avOwn.push(SV.av);
const avOwns=i=>SV.avOwn.includes(i);
const AV={me:null,hid:false,tk:0,H:0};
/* hauteur de Nova (sans le chapeau, les ailes, les objets portés) : sommet de la tête */
function avNovaH(){if(AV.H)return AV.H;try{const s=pl.scale.y||1;pl.updateMatrixWorld(true);const v=headMesh.getWorldPosition(new V3());const h=(v.y-pl.position.y)/s+.105;
  if(pl.position.y<=groundNow+.05&&!(typeof FRIDE!=='undefined'&&FRIDE.on)&&!(typeof RIDE!=='undefined'&&RIDE.on))AV.H=clamp(h,1.1,1.9);return clamp(h,1.1,1.9)}catch(e){return 1.45}}
/* ---- « squelette par le shader » pour les modèles sans os animables ---- */
const AVRIG=`vec3 avR(vec3 p0,vec3 v,float d){float dx=p0.x-uCx,sd=dx<0.?-1.:1.,ax=abs(dx);
 if(p0.y>uHip+.12*uHh&&ax>uSw){float w=smoothstep(uSw,uSw+.04*uHh,ax);float a=-sd*uTh*w;vec2 pv=vec2(uCx+sd*uSw,uShy)*d;vec2 q=v.xy-pv;v.xy=pv+vec2(cos(a)*q.x-sin(a)*q.y,sin(a)*q.x+cos(a)*q.y);
  float b=(sd*uArm*sin(uPh)+(sd<0.?uRaR:uRaL))*w;vec2 pv2=vec2(uShy,uCz)*d;vec2 r=vec2(v.y,v.z)-pv2;v.y=pv2.x+cos(b)*r.x-sin(b)*r.y;v.z=pv2.y+sin(b)*r.x+cos(b)*r.y;}
 if(p0.y<uHip&&ax>.2*uLw){float w=clamp((uHip-p0.y)/(.1*uHh),0.,1.)*smoothstep(.2*uLw,uLw,ax);float a=(sd*uAmp*sin(uPh)+uTuck)*w;vec2 pv=vec2(uHip,uCz)*d;vec2 q=vec2(v.y,v.z)-pv;
  v.y=pv.x+cos(a)*q.x-sin(a)*q.y;v.z=pv.y+sin(a)*q.x+cos(a)*q.y;}
 return v;}
`;
/* transformation (géométrie → repère du modèle) d'un maillage, os compris (pose de repos) : moindres carrés sur quelques sommets */
function avFit(n,ci){const p=n.geometry.attributes.position,N=Math.min(80,p.count),st=Math.max(1,Math.floor(p.count/N)),A=new Array(16).fill(0),B=[[0,0,0,0],[0,0,0,0],[0,0,0,0]],v=new V3(),w=new V3();
  for(let i=0;i<p.count;i+=st){v.fromBufferAttribute(p,i);w.copy(v);if(n.isSkinnedMesh)n.boneTransform(i,w);w.applyMatrix4(n.matrixWorld).applyMatrix4(ci);const a=[v.x,v.y,v.z,1],b=[w.x,w.y,w.z];
    for(let r=0;r<4;r++){for(let c=0;c<4;c++)A[r*4+c]+=a[r]*a[c];for(let k=0;k<3;k++)B[k][r]+=a[r]*b[k]}}
  const M=new THREE.Matrix4().set(...A);if(Math.abs(M.determinant())<1e-12){if(!n.isSkinnedMesh)return ci.clone().multiply(n.matrixWorld);return null}M.invert();const e=M.elements/* colonne par colonne ; M symétrique */,X=[];
  for(let k=0;k<3;k++){X.push([0,1,2,3].map(r=>e[r]*B[k][0]+e[4+r]*B[k][1]+e[8+r]*B[k][2]+e[12+r]*B[k][3]))}
  return new THREE.Matrix4().set(...X[0],...X[1],...X[2],0,0,0,1)}
function avRigSetup(A,c,gl){const U=A.U={uPh:{value:0},uAmp:{value:0},uArm:{value:0},uTuck:{value:0},uRaL:{value:0},uRaR:{value:0}};c.updateMatrixWorld(true);const ci=new THREE.Matrix4().copy(c.matrixWorld).invert();
  const O=AVRIGO[AVS[A.i][1]]||{},exN=n=>{if(!O.ex)return false;for(let q=n;q&&q!==c;q=q.parent)if(O.ex.test(q.name||''))return true;return false};
  let H=gl.size.y,y0=gl.min.y,cx=gl.min.x+gl.size.x/2,cz=gl.min.z+gl.size.z/2;
  /* bras : direction moyenne du bout des bras (pour les baisser le long du corps) */let tx=0;const mats=[],each=f=>mats.forEach(([n,M])=>{const p=n.geometry.attributes.position,v=new V3(),st=Math.max(1,Math.floor(p.count/600));for(let i=0;i<p.count;i+=st)f(v.fromBufferAttribute(p,i).applyMatrix4(M))});
  c.traverse(n=>{if(!n.isMesh||n.userData.ol||exN(n))return;const M=avFit(n,ci);if(M)mats.push([n,M])});
  if(O.ex){const bb=new THREE.Box3();each(v=>bb.expandByPoint(v));if(!bb.isEmpty()){H=bb.max.y-bb.min.y;y0=bb.min.y;cx=(bb.min.x+bb.max.x)/2;cz=(bb.min.z+bb.max.z)/2}}
  const hip=y0+.47*H,sw=.11*H;let shy=y0+.8*H;
  each(v=>{const ax=Math.abs(v.x-cx);if(v.y>hip+.12*H&&ax>tx)tx=ax});let sy=0,sx=0,sn=0;each(v=>{const ax=Math.abs(v.x-cx);if(v.y>hip+.12*H&&ax>tx*.75){sy+=v.y;sx+=ax;sn++}});
  if(O.tp&&sn)shy=sy/sn+.02*H;/* bras en T : l'épaule est à la hauteur des bras */
  /* v217 (BA6) : bras vraiment le long du corps (avant : 1,32, ils restaient un peu écartés) */const my=sn?sy/sn:shy,mx=sn?sx/sn:0,th=mx>sw+.1*H?clamp(1.5-Math.atan2(shy-my,mx-sw),0,1.55):0;
  /* v214 (BA6) : jambes qui bougeaient ensemble / petits pas : le milieu se prend entre les deux pieds (pas au centre de la boîte, faussé par les cheveux,
     armes…), l'entrejambe est cherché (premier endroit sans rien au milieu en partant des pieds), la séparation suit l'écart entre les jambes */
  const fine=f=>mats.forEach(([n,M])=>{const p=n.geometry.attributes.position,v=new V3(),st=Math.max(1,Math.floor(p.count/5000));for(let i=0;i<p.count;i+=st){v.fromBufferAttribute(p,i).applyMatrix4(M);f(v)}});
  let fx0=1e9,fx1=-1e9;fine(v=>{if(v.y<y0+.06*H){fx0=Math.min(fx0,v.x);fx1=Math.max(fx1,v.x)}});const lx=fx1>fx0?(fx0+fx1)/2:cx;
  let gi=1e9;fine(v=>{if(v.y<y0+.12*H)gi=Math.min(gi,Math.abs(v.x-lx))});
  const NB=30,occ=new Array(NB).fill(0);fine(v=>{const k=Math.floor((v.y-y0)/(.6*H)*NB);if(k>=0&&k<NB&&Math.abs(v.x-lx)<.012*H)occ[k]=1});
  let k0=0;while(k0<NB&&!occ[k0])k0++;const crotch=y0+k0/NB*.6*H;const hip2=k0>=8&&k0<NB?clamp(crotch+.03*H,y0+.3*H,y0+.56*H):hip;
  const lw=clamp(gi<1e8?gi:.01*H,.006*H,.03*H);A.rig={cx:lx,cz,hip:hip2,shy,sw,H,th,y0};
  const f=x=>(+x).toFixed(5),head=`uniform float uPh,uAmp,uArm,uTuck,uRaL,uRaR;uniform mat4 uR,uRi;\n#define uCx ${f(lx)}\n#define uCz ${f(cz)}\n#define uHip ${f(hip2)}\n#define uHh ${f(H)}\n#define uShy ${f(shy)}\n#define uSw ${f(sw)}\n#define uTh ${f(th)}\n#define uLw ${f(lw)}\n`+AVRIG;
  mats.forEach(([n,M])=>{const Mi=M.clone().invert();n.material=[].concat(n.material).map(m0=>{const m=m0.clone();m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);sh.uniforms.uR={value:M};sh.uniforms.uRi={value:Mi};
      sh.vertexShader=head+sh.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nvec3 avP0=(uR*vec4(position,1.)).xyz;objectNormal=normalize(mat3(uRi)*avR(avP0,mat3(uR)*objectNormal,0.));')
        .replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed=(uRi*vec4(avR(avP0,(uR*vec4(transformed,1.)).xyz,1.),1.)).xyz;')};m.customProgramCacheKey=()=>'avrig'+A.i;return m});
    if(n.material.length===1)n.material=n.material[0]})}
/* v218 (BA6) : point du milieu du dos (repère de A.sk, personnage vers +z) : on y met ce qu'on porte dans le dos (ailes, bouteilles, sac…) */
function avBackPt(A){try{const sk=A.sk;sk.updateMatrixWorld(true);const si=new THREE.Matrix4().copy(sk.matrixWorld).invert(),w=new V3(),P=[];
  A.model.traverse(n=>{if(!n.isMesh||n.userData.ol||!n.geometry||!n.geometry.attributes.position)return;const p=n.geometry.attributes.position,st=Math.max(1,Math.floor(p.count/2500));
    for(let i=0;i<p.count;i+=st){w.fromBufferAttribute(p,i);if(n.isSkinnedMesh)n.boneTransform(i,w);w.applyMatrix4(n.matrixWorld).applyMatrix4(si);P.push(w.x,w.y,w.z)}});
  let y0=1e9,y1=-1e9,x0=1e9,x1=-1e9;for(let i=0;i<P.length;i+=3){y0=Math.min(y0,P[i+1]);y1=Math.max(y1,P[i+1])}const H=y1-y0,ya=y0+.58*H,yb=y0+.74*H;
  for(let i=0;i<P.length;i+=3)if(P[i+1]<y0+.08*H){x0=Math.min(x0,P[i]);x1=Math.max(x1,P[i])}const cx=x1>x0?(x0+x1)/2:0;
  let zb=1e9;for(let i=0;i<P.length;i+=3)if(P[i+1]>ya&&P[i+1]<yb&&Math.abs(P[i]-cx)<.07*H)zb=Math.min(zb,P[i+2]);
  A.bk=new V3(cx,y0+.66*H,zb<1e8?zb+.01*H:-.05)}catch(e){A.bk=new V3(0,.66,-.05)}}
function avBuild(i){const D=AVS[i],A={i,root:G(S),sk:null,model:null,lg:[],arms:[],ph:Math.random()*6,ok:false,amp:0,tuck:0,lean:0};A.sk=G(A.root);A.root.visible=false;
  glbPut(A.sk,D[1],1,{done:(c,gl)=>{A.model=c;A.ok=true;A.gl=gl;avBackPt(A);
    if(!D[3]){if(!AVFIG.has(D[1]))try{avRigSetup(A,c,gl)}catch(e){console.warn('avatar rig',e)}return}
    try{A.root.updateMatrixWorld(true);const rq=A.root.getWorldQuaternion(new THREE.Quaternion()),side=new V3(1,0,0).applyQuaternion(rq),down=new V3(0,-1,0),cen=A.root.getWorldPosition(new V3());
      const bone=n=>{let b=null;c.traverse(o=>{if(!b&&o.isBone&&o.name.indexOf(n)===0)b=o});return b},boneIn=n=>{let b=null;c.traverse(o=>{if(!b&&o.isBone&&o.name.indexOf(n)>=0)b=o});return b};
      /* bras baissés le long du corps (les modèles sont souvent en T) */
      ['AVarmL','AVarmR'].forEach(n=>{const b=bone(n);if(!b)return;const ch=b.children.find(o=>o.isBone);if(!ch)return;const p0=b.getWorldPosition(new V3()),p1=ch.getWorldPosition(new V3()),dir=p1.clone().sub(p0).normalize();
        const sg=Math.sign(p0.clone().sub(cen).dot(side))||1,tg=down.clone().addScaledVector(side,sg*.12).normalize();const dq=new THREE.Quaternion().setFromUnitVectors(dir,tg);
        const pw=b.parent.getWorldQuaternion(new THREE.Quaternion()),bw=b.getWorldQuaternion(new THREE.Quaternion());b.quaternion.copy(pw.clone().invert().multiply(dq).multiply(bw));b.updateMatrixWorld(true);A.arms.push({b,sg})});
      A.root.updateMatrixWorld(true);
      const ax=b=>side.clone().applyQuaternion(b.getWorldQuaternion(new THREE.Quaternion()).invert()).normalize();
      const LG=AVLEG[D[1]];['AVthighL','AVthighR'].forEach((n,k)=>{const b=LG?boneIn(LG[k])||bone(n):bone(n);if(!b)return;const kn=b.children.find(o=>o.isBone);A.lg.push({b,ax:ax(b),q0:b.quaternion.clone(),o:k?PI:0,kn,kax:kn?ax(kn):null,kq0:kn?kn.quaternion.clone():null})});
      A.arms.forEach((a,k)=>{a.ax=ax(a.b);a.q0=a.b.quaternion.clone();a.o=a.sg>0?PI:0});
      /* v214 : mains = os le plus loin de l'épaule (bout du bras), pour y mettre les objets tenus */
      A.root.updateMatrixWorld(true);A.hb=['AVarmL','AVarmR'].map(n=>{const b=bone(n);if(!b)return null;const p0=b.getWorldPosition(new V3());let best=null,bd=0;b.traverse(o=>{if(!o.isBone||o===b)return;const d=o.getWorldPosition(new V3()).distanceTo(p0);if(d>bd){bd=d;best=o}});return best})}catch(e){console.warn('avatar',e)}}});
  return A}
function avFree(A){if(A&&A.root&&A.root.parent)A.root.parent.remove(A.root)}
const AVQ=new THREE.Quaternion();
/* pose de l'avatar : à la place de g (Nova ou la copie d'un copain), sp = vitesse, air = en l'air */
function avPose(A,g,dt,t,sp,air,vis,X){const r=A.root;r.visible=!!vis&&A.ok;if(!r.visible)return;const s=(g.scale.y||1)*avNovaH()*AVS[A.i][2];
  r.position.copy(g.position);r.rotation.set(0,g.rotation.y,0);r.scale.setScalar(s);const k=A.sk,mv=!air&&sp>.3,run=mv&&sp>5.2,e=1-Math.exp(-dt*10);
  /* v217 (BA6) : chez Nova, en vol (même pose : sur place droite, penchée en avançant) et pendant une action ou un objet utilisé, les bras suivent ceux de Nova */
  /* v218 (BA6) : X = même chose pour la copie d'un copain (vol, penché, bras de sa posture reçue) */
  let fly,na,aR,aL,lean0;if(X){fly=!!X.fly;na=!!X.na;aR=na?X.aR:0;aL=na?X.aL:0;lean0=X.lean||0}
  else{const me=g===pl;fly=me&&typeof aloftNow==='function'&&aloftNow()&&!RIDE.on;na=me&&typeof ARM_R!=='undefined'&&(fly||!!act||!!useHold);aR=na?ARM_R.sh.rotation.x:0;aL=na?ARM_L.sh.rotation.x:0;lean0=typeof FLY!=='undefined'?FLY.tilt:0}
  A.ph+=dt*(mv?Math.min(sp,9)*1.9/Math.max(.6,s*.7):0);/* v214 : pas plus longs et moins pressés (Faruzan) */
  A.amp+=((mv?Math.min(run?.75:.5,.2+sp*.055):0)-A.amp)*e;A.tuck+=((air&&!fly?1:0)-A.tuck)*e;A.lean+=((fly?lean0:run?.14:mv?.04:0)-A.lean)*e;
  k.rotation.x=A.lean;k.scale.set(1,1+(mv||air?0:Math.sin(t*2)*.008),1);const fyo=fly?.5-.5*Math.cos(A.lean):0,fzo=fly?-.5*Math.sin(A.lean):0;/* en vol : penché autour du milieu du corps */k.position.z=fzo;
  if(A.U){const U=A.U;U.uPh.value=A.ph;U.uAmp.value=A.amp*.9;U.uArm.value=A.amp*.6;U.uTuck.value=A.tuck*.55;U.uRaL.value+=(aL-U.uRaL.value)*e;U.uRaR.value+=(aR-U.uRaR.value)*e;k.position.y=fyo+(mv?Math.abs(Math.sin(A.ph))*(run?.035:.018):0);k.rotation.z=0;return}
  if(A.lg.length){const a=A.amp;A.lg.forEach(L=>{const sw=Math.sin(A.ph+L.o)*a;AVQ.setFromAxisAngle(L.ax,sw-A.tuck*.55);L.b.quaternion.copy(L.q0).multiply(AVQ);
      if(L.kn){AVQ.setFromAxisAngle(L.kax,Math.max(0,Math.sin(A.ph+L.o+1.3))*a*1.4+A.tuck*1.1);L.kn.quaternion.copy(L.kq0).multiply(AVQ)}});
    A.arms.forEach(R_=>{R_.na=(R_.na||0)+(((R_.sg<0?aR:aL))-(R_.na||0))*e;AVQ.setFromAxisAngle(R_.ax,(mv?Math.sin(A.ph+R_.o)*a*.8:Math.sin(t*1.6)*.03)+R_.na);R_.b.quaternion.copy(R_.q0).multiply(AVQ)});
    k.position.y=fyo+(mv?Math.abs(Math.sin(A.ph))*(run?.035:.018):0);k.rotation.z=0}
  else{/* figurine (Grogu, Zooey) : petits sauts et dandinement, autour de ses pieds */k.position.y=mv?Math.abs(Math.sin(A.ph))*(run?.12:.07):air?.04:0;k.rotation.z=mv?Math.sin(A.ph)*.08:0}}
/* cacher / remontrer les pièces d'un modèle de Nova (ou d'une copie) */
/* v214 (BA6) : chez Nova, ce qu'on tient en main (AN.handR/handL : baguette, outils, nourriture…) reste visible, déplacé dans la main du personnage (avHands) */
function avHide(g,on){const sk=g===pl&&typeof AN!=='undefined'?[AN.handR,AN.handL,AN.back]:[];/* v218 : le dos aussi (ailes, bouteilles…) */const tr=(o,f)=>{if(sk.includes(o))return;f(o);o.children.forEach(c=>tr(c,f))};tr(g,o=>{if(!(o.isMesh||o.isLineSegments||o.isPoints||o.isSprite||o.isLine))return;if(on){if(o.userData.avV==null)o.userData.avV=o.visible;o.visible=false}else if(o.userData.avV!=null){o.visible=o.userData.avV;delete o.userData.avV}})}
/* ---- v214 (BA6) : objets tenus dans les mains du personnage ----
   Les ancres des mains de Nova (AN.handR = droite, côté -x ; AN.handL) sont déplacées sur les mains du personnage (Nova est cachée), puis remises en place. */
const AVHV=new V3(),AVHW=new V3();
function avHandAt(A,k,out){/* k : 0 = gauche, 1 = droite ; position monde ou null */
  if(A.hb&&A.hb[k])return A.hb[k].getWorldPosition(out);const c=A.model;if(!c)return null;c.updateWorldMatrix(true,false);const sd=k?-1:1;
  if(A.rig){const R_=A.rig,L=Math.max(.1*R_.H,R_.shy-R_.hip),bb=A.U?sd*A.U.uArm.value*Math.sin(A.U.uPh.value)+(sd<0?A.U.uRaR.value:A.U.uRaL.value):0;/* même balancement que le shader (avR), bras qui suivent ceux de Nova compris (v218) */
    out.set(R_.cx+sd*(R_.sw+.05*R_.H),R_.shy-Math.cos(bb)*L,R_.cz-Math.sin(bb)*L);return c.localToWorld(out)}
  const gl=A.gl;if(!gl)return null;out.set(gl.min.x+gl.size.x*(k?.2:.8),gl.min.y+gl.size.y*.42,gl.min.z+gl.size.z*.75);return c.localToWorld(out)}
/* déplacer une ancre (main, dos) au point W (monde), taille × sc ; avBk = la remettre à sa place */
function avMv(h,W,sc){const u=h.userData;if(!u.avP){u.avP=h.position.clone();u.avS=h.scale.clone()}h.parent.updateWorldMatrix(true,false);h.position.copy(h.parent.worldToLocal(AVHV.copy(W)));h.scale.copy(u.avS).multiplyScalar(sc)}
function avBk(h){const u=h.userData;if(u.avP){h.position.copy(u.avP);h.scale.copy(u.avS);u.avP=null}}
function avBackAt(A,out){if(!A||!A.ok||!A.bk)return null;A.sk.updateWorldMatrix(true,false);return A.sk.localToWorld(out.copy(A.bk))}
function avHands(A,on){if(typeof AN==='undefined')return;[AN.handL,AN.handR,AN.back].forEach((h,k)=>{if(!h)return;
  if(!on||!A||!(k<2?avHandAt(A,k,AVHW):avBackAt(A,AVHW))){avBk(h);return}avMv(h,AVHW,clamp(AVS[A.i][2],.55,1.15))})}
/* ---- v218 (BA6) : copies des copains (en ligne) : ce qu'ils tiennent en main et ce qu'ils portent dans le dos se voit aussi sur leur personnage ---- */
/* après avHide(g,true) : objets tenus (sous les mains de la copie) remis visibles, sans la peau de la main ni les contours */
function avCopyShow(c){const B=c&&c.userData.B;if(!B)return;[['hd0','ae0'],['hd1','ae1']].forEach(([h,e])=>{const H_=B[h],E=B[e];if(!H_)return;const skin=new Set();if(E)E.children.forEach(o=>{if(o.isMesh)skin.add(o.material)});
  H_.traverse(o=>{if(!(o.isMesh||o.isPoints||o.isSprite))return;const m=o.material;if(skin.has(m)||(m&&m.side===THREE.BackSide)||o.userData.ol)return;if(o.userData.avV!=null){o.visible=o.userData.avV;delete o.userData.avV}})})}
/* mains de la copie (hd0 = droite, hd1 = gauche) déplacées dans les mains du personnage */
function avCopyHands(A,c,on){const B=c&&c.userData.B;if(!B)return;[[B.hd1,0],[B.hd0,1]].forEach(([h,k])=>{if(!h)return;if(!on||!A||!A.ok||!avHandAt(A,k,AVHW)){avBk(h);return}avMv(h,AVHW,clamp(AVS[A.i][2],.55,1.15))})}
/* objet du dos du copain (dans sa liste d'accessoires) refait sur son personnage, animé comme chez lui (ailes…) */
function avCopyBack(o,A,dt,t,st){let i=-1;if(A&&A.ok&&A.bk){const L_=o.d&&o.d.L;for(const n of ((L_&&L_.acc)||[])){const k=ACC.findIndex(a=>a.n===n&&a.s==='dos');if(k>=0){i=k;break}}}
  if(o.avBi!==i||(o.avBg&&o.avBg.parent!==(A&&A.sk))){if(o.avBg){freeObj(o.avBg);o.avBg=null}o.avBi=i;if(i>=0){const g=G(A.sk);try{ACC[i].b(g)}catch(e){}o.avBg=g}}
  const g=o.avBg;if(!g)return;g.position.copy(A.bk);g.scale.setScalar(1/avNovaH());const f=ACC[o.avBi]&&ACC[o.avBi].f;if(f)try{f(g,dt,t,st)}catch(e){}}
/* ---- v214 (BA6) : photo de chaque personnage dans l'onglet Personnage (prise une fois au studio, gardée sur l'appareil) ---- */
/* v217 : photos refaites (cadrage avec la vraie taille du modèle) */const AVPK='nova-avph2',AVPH=(()=>{try{return JSON.parse(localStorage.getItem(AVPK)||'{}')}catch(e){return {}}})(),AVPQ=[];let avPB=false;
/* BJ5 (v222) : photos toutes prêtes dans photos/<fichier>.jpg (faites une fois sur ordinateur) : le téléphone ne charge plus les 14 modèles pour les photographier.
   Un personnage ajouté plus tard sans photo prête (pas dans AVPHS) est encore photographié sur l'appareil. */
const AVPHS=new Set(['av1','av2','av3','av4','av5','av6','av7','av8','av9','av10','av11','av12','av13','av14']);
function avPhUrl(i){const f=AVS[i]&&AVS[i][1];return f&&AVPHS.has(f)?'photos/'+f+'.jpg':AVPH[i]||null}
function avPhoto(i){if(avPhUrl(i)||AVPQ.includes(i))return;AVPQ.push(i);avPhNext()}
function avUsed(i){if(AV.me&&AV.me.i===i)return true;try{if(typeof RNET!=='undefined'&&RNET.others)for(const o of RNET.others.values())if(o.avA&&o.avA.i===i)return true}catch(e){}return false}
function avDrop(f){const g=GLB[f];if(!g)return;try{g.scene.traverse(n=>{if(!n.isMesh)return;if(n.geometry)n.geometry.dispose();[].concat(n.material).forEach(m=>{if(m&&m.map)m.map.dispose()})})}catch(e){}delete GLB[f];delete GLBW[f]}
function avPhNext(){if(avPB||!AVPQ.length)return;const i=AVPQ.shift(),f=AVS[i][1],was=GLB[f]!==undefined;avPB=true;
  Promise.resolve(cp3Load(f)).then(gl=>{try{if(gl&&!AVPH[i]){const g=G(S,[STUDIO.x,0,STUDIO.z]),c=glbClone(gl.scene),s=1.6/gl.size.y;c.scale.setScalar(s);c.position.set(-(gl.min.x+gl.size.x/2)*s,-gl.min.y*s,-(gl.min.z+gl.size.z/2)*s);g.add(c);g.rotation.y=-.25;
      const pv=pl.visible;pl.visible=false;g.updateMatrixWorld(true);/* v217 (BA6) : vraie taille (os compris) : avant, la boîte des modèles à squelette était fausse (tête coupée, ou seulement les pieds) */const bb=typeof sceneBox==='function'?sceneBox(g):new THREE.Box3().setFromObject(g),ce=bb.getCenter(new V3()),sz=bb.getSize(new V3());THC.fov=30;const dist=Math.max(sz.y,sz.x*1.25)*1.9+.3;
      THC.position.set(ce.x,ce.y+dist*.12,ce.z+dist);THC.lookAt(ce);const url=shot(160,200);pl.visible=pv;S.remove(g);
      if(url){AVPH[i]=url;try{localStorage.setItem(AVPK,JSON.stringify(AVPH))}catch(e){}document.querySelectorAll(`[data-avt="${i}"] .ph`).forEach(ph=>{ph.innerHTML=`<img alt="" class="ok" src="${url}">`})}}}catch(e){console.warn('photo avatar',e)}
    if(!was&&!avUsed(i))avDrop(f);/* téléphone : on ne garde pas les 14 modèles en mémoire */avPB=false;setTimeout(avPhNext,60)})}
/* Nova réapparaît pendant ces activités */
function avPause(){return !!((typeof RIDE!=='undefined'&&RIDE.on)||(typeof SWIM!=='undefined'&&SWIM.on)||(typeof FRIDE!=='undefined'&&FRIDE.on)||(typeof FUS!=='undefined'&&FUS.on)||(typeof DGR!=='undefined'&&DGR.on))}
function avSet(i){if(AV.me){avFree(AV.me);AV.me=null}SV.av=AVS[i]?i:-1;save();if(SV.av>=0)AV.me=avBuild(SV.av);else if(AV.hid){avHide(pl,false);AV.hid=false}
  if(typeof RNET!=='undefined')RNET.dirty=1}
if(SV.av>=0)setTimeout(()=>{if(SV.av>=0&&!AV.me)AV.me=avBuild(SV.av)},1500);
/* les copies de Nova (habitants, copains) se font avec Nova visible */
{const _sn=snapNpc;snapNpc=function(){const h=AV.hid;if(h){avHide(pl,false);avHands(null,false)/* v214 : mains remises sur Nova pendant la copie */}try{return _sn.apply(this,arguments)}finally{if(h)avHide(pl,true)}}}
{let lt=0;VILLAGE.anim.push(t=>{const dt=clamp(t-(lt||t),0,.05);lt=t;
  if(AV.me){const on=!avPause()&&pl.visible;if(on&&(!AV.hid||(AV.tk=(AV.tk+1)%20)===0)){avHide(pl,true);AV.hid=true}else if(!on&&AV.hid){avHide(pl,false);AV.hid=false}
    avPose(AV.me,pl,dt,t,spd,pl.position.y>groundNow+.15,on);avHands(AV.me,on&&AV.me.ok)}else avHands(null,false);
  /* en ligne */
  if(typeof RNET==='undefined'||!RNET.others)return;if(!RNET.ext.av)RNET.ext.av=()=>SV.av>=0&&!avPause()?SV.av:null;
  if(!AV.del){AV.del=1;const _d=RNET.others.delete.bind(RNET.others);RNET.others.delete=function(k){const o=RNET.others.get(k);if(o&&o.avA){avFree(o.avA);o.avA=null}if(o&&o.avBg){freeObj(o.avBg);o.avBg=null}return _d(k)}}
  RNET.others.forEach(o=>{const d=o.d||{},g=o.g,a=d.av!=null&&AVS[d.av]?+d.av:-1;
    if(a<0||!g){if(o.avA){avFree(o.avA);o.avA=null;avCopyHands(null,o.nova,false);if(o.avBg){freeObj(o.avBg);o.avBg=null}o.avBi=-2;if(o.avG){avHide(o.avG,false);o.avG=null}}return}
    if(!o.avA||o.avA.i!==a){avFree(o.avA);o.avA=avBuild(a)}
    const c=o.nova;if(o.avG!==g||o.avC!==c||(o.avT=((o.avT|0)+1)%30)===0){if(o.avG&&o.avG!==g)avHide(o.avG,false);avHide(g,true);avCopyShow(c);o.avG=g;o.avC=c}
    /* v218 (BA6) : en l'air (vol) = pas de marche ; penché et bras comme sa posture reçue (actions, objet utilisé, vol) */
    const B=c&&c.userData.B,gy=typeof outH==='function'?outH(g.position.x,g.position.z):0,air=!d.i&&!d.sb&&!d.hr&&!d.bc&&g.position.y>gy+.3;
    avPose(o.avA,g,dt,t,o.vs||0,air,g.visible,{fly:air&&!!o.pa,lean:B&&B.body?B.body.rotation.x:0,na:!!(o.pk&&B&&B.as0),aR:B&&B.as0?B.as0.rotation.x:0,aL:B&&B.as1?B.as1.rotation.x:0});
    avCopyHands(o.avA,c,g.visible&&!!c&&c.visible);avCopyBack(o,o.avA,dt,t,{spd:o.vs||0,air,useHold:d.uh||null,boost:1})})})}
/* ---- onglet « Personnage » : les personnages spéciaux sous Nova, Lina, Maëlle… ---- */
{const _rb=renderBody;renderBody=function(){_rb.apply(this,arguments);try{if(tab!=='perso')return;const B=$('tabBody'),g=B&&B.querySelector('.grid');if(!g)return;
  if(SV.av>=0)B.querySelectorAll('[data-char]').forEach(b=>{b.setAttribute('aria-pressed','false');const tg=b.querySelector('.tag.on');if(tg)tg.remove()});
  const d=document.createElement('div');d.innerHTML='<h3>Personnages spéciaux</h3><div class="grid">'+AVS.map((a,i)=>{const on=SV.av===i;return `<button class="card tall" data-avt="${i}" aria-pressed="${on}">${avPhUrl(i)?`<span class="ph"><img alt="" class="ok" src="${avPhUrl(i)}"></span>`:(avPhoto(i),`<span class="ph" style="display:flex;align-items:center;justify-content:center;font-size:44px">${a[4]}</span>`)}<span class="nm">${esc(a[0])}</span>${on?'<span class="tag on">Choisi</span>':avOwns(i)?'<span class="tag">À toi</span>':AV.pend===i?`<span class="tag on" style="background:#2f9a5a">Acheter · ${AVPRIX} pts</span>`:`<span class="tag">${AVPRIX} pts</span>`}</button>`}).join('')
    +'</div><p class="note">Chaque personnage spécial coûte '+AVPRIX+' points (une seule fois) : touche-le, puis touche « Acheter ». Tu joues avec l’apparence de ce personnage (tes copains te voient comme lui). À cheval, à la nage ou en fusion, ton personnage habituel revient le temps de l’activité. Touche Nova (ou un autre) pour revenir.</p>';
  g.after(...d.childNodes)}catch(e){console.warn('avatars',e)}}}
/* BK4 (v223) : « 🐞 Signaler un bug » envoie l'état du personnage spécial (le téléphone ne le montre pas, cause introuvable sur ordinateur) */
AV.log=[];{const _w=console.warn;console.warn=function(){try{const m=[...arguments].map(x=>String(x&&x.message||x)).join(' ');if(/mod[eè]le|avatar|glb/i.test(m)){AV.log.push(m.slice(0,120));if(AV.log.length>5)AV.log.shift()}}catch(e){}return _w.apply(console,arguments)}}
function avBugInfo(){try{if(!(SV.av>=0))return '';const A=AV.me,f=AVS[SV.av]&&AVS[SV.av][1];let n=0,v=0;if(A&&A.sk)A.sk.traverse(o=>{if(o.isMesh){n++;if(o.visible)v++}});
  const p=A&&A.root?A.root.getWorldPosition(new V3()):null;return (AVS[SV.av]||['?'])[0]+' · '+(!A?'pas construit':(A.ok?'chargé':'pas chargé'))+' · fichier '+(GLB[f]===null?'ÉCHEC':GLB[f]?'ok':'en cours')+' · montré '+(A&&A.root.visible?1:0)+' · Nova cachée '+(AV.hid?1:0)+' · pause '+(avPause()?1:0)+' · morceaux '+v+'/'+n+(p?' · à '+Math.round(p.distanceTo(pl.position)*100)/100+' m':'')+(A&&A.root?' · taille '+Math.round(A.root.scale.y*100)/100:'')+(AV.log.length?' · '+AV.log.join(' / '):'')}catch(e){return 'erreur '+e}}
/* BK3 (v223) : les photos de l'onglet ouvert passent avant celles préparées au démarrage (sur téléphone, ~30 photos de tenues passaient avant les personnages) */
{const _rb=renderBody;renderBody=function(){const r=_rb.apply(this,arguments);try{if(typeof TQ!=='undefined'){const ks=[];document.querySelectorAll('#tabBody img[data-k]').forEach(im=>{const k=im.dataset.k;if(THUMB[k]==null&&!ks.includes(k))ks.push(k)});
  for(let j=ks.length-1;j>=0;j--){const q=TQ.indexOf(ks[j]);if(q>0){TQ.splice(q,1);TQ.unshift(ks[j])}}}}catch(e){}return r}}
/* photo des personnages/tenues pendant qu'on joue un personnage spécial : Nova (cachée) est remise visible le temps de la photo */
if(typeof makeThumb==='function'){const _mt=makeThumb;makeThumb=function(){const h=AV.hid;if(h){avHide(pl,false);avHands(null,false)}try{return _mt.apply(this,arguments)}finally{if(h)avHide(pl,true)}}}
$('sheet').addEventListener('click',e=>{const b=e.target.closest('button[data-avt]');if(!b)return;e.stopImmediatePropagation();const i=+b.dataset.avt;
  if(!avOwns(i)){/* BC5 : premier toucher = prix affiché, deuxième = achat */if(AV.pend!==i){AV.pend=i;renderBody();return}
    if(SV.pts<AVPRIX){toast(`Il te manque ${AVPRIX-SV.pts} pts pour ${AVS[i][0]} : gagne-en aux jeux !`);return}
    SV.pts-=AVPRIX;SV.avOwn.push(i);AV.pend=null;showPts();save();toast('🎉 '+AVS[i][0]+' est à toi !')}
  AV.pend=null;if(SV.av!==i){avSet(i);toast('🎭 Tu es maintenant '+AVS[i][0]+' ! (chargement…)')}renderBody()},true);
{const _sc=switchChar;switchChar=function(i){const was=SV.av>=0;if(was)avSet(-1);const r=_sc.apply(this,arguments);if(was){toast('🙂 Te revoilà en '+CH.n+' !');renderBody()}return r}}
/* BJ4 (v224) : une ancienne fusion reprise à chaque chargement mettait le personnage spécial en pause (invisible pour soi et les copains).
 Choisir un personnage spécial termine la fusion ; au chargement, une fusion n'est pas reprise si on joue un personnage spécial. */
{const _as=avSet;avSet=function(i){if(AVS[i]&&typeof FUS!=='undefined'&&FUS.on){const tq=toast;toast=()=>{};try{fuseEnd()}finally{toast=tq}}return _as.apply(this,arguments)}}
if(typeof fuseStart==='function'){const _fs=fuseStart;fuseStart=function(){if(!FUS.on&&SV.av>=0&&typeof EFF!=='undefined'&&EFF.fusion>1e9){EFF.fusion=0;SV.fus=-1;return}return _fs.apply(this,arguments)}}
