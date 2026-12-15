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
 ['Jean','av8',1,1,'🗡️'],['Matikanetannhäuser','av9',.95,1,'🐎'],['Megumin','av10',.88,1,'💥'],['Aqua','av11',.98,1,'💧'],['Zooey','av12',.95,0,'🦊'],['Yor','av13',1.03,1,'🌹'],['Anya','av14',.62,1,'🥜']];
/* Anya : la « coque » noire du contour d'origine recouvrait tout (elle était toute noire) : on l'enlève */
/* figurines qui sautillent (pas de vraies jambes : Grogu, Zooey) */const AVFIG=new Set(['av1','av12']);
AVS.forEach(a=>{CP3F[a[1]]=Object.assign({ry:0},a[1]==='av14'?{hide:/outline/i}:{},!a[3]&&!AVFIG.has(a[1])?{nool:1}:{})});
if(SV.av==null||!AVS[SV.av])SV.av=-1;
const AV={me:null,hid:false,tk:0,H:0};
/* hauteur de Nova (sans le chapeau, les ailes, les objets portés) : sommet de la tête */
function avNovaH(){if(AV.H)return AV.H;try{const s=pl.scale.y||1;pl.updateMatrixWorld(true);const v=headMesh.getWorldPosition(new V3());const h=(v.y-pl.position.y)/s+.105;
  if(pl.position.y<=groundNow+.05&&!(typeof FRIDE!=='undefined'&&FRIDE.on)&&!(typeof RIDE!=='undefined'&&RIDE.on))AV.H=clamp(h,1.1,1.9);return clamp(h,1.1,1.9)}catch(e){return 1.45}}
/* ---- « squelette par le shader » pour les modèles sans os animables ---- */
const AVRIG=`vec3 avR(vec3 p0,vec3 v,float d){float dx=p0.x-uCx,sd=dx<0.?-1.:1.,ax=abs(dx);
 if(p0.y>uHip+.12*uHh&&ax>uSw){float w=smoothstep(uSw,uSw+.04*uHh,ax);float a=-sd*uTh*w;vec2 pv=vec2(uCx+sd*uSw,uShy)*d;vec2 q=v.xy-pv;v.xy=pv+vec2(cos(a)*q.x-sin(a)*q.y,sin(a)*q.x+cos(a)*q.y);
  float b=sd*uArm*sin(uPh)*w;vec2 pv2=vec2(uShy,uCz)*d;vec2 r=vec2(v.y,v.z)-pv2;v.y=pv2.x+cos(b)*r.x-sin(b)*r.y;v.z=pv2.y+sin(b)*r.x+cos(b)*r.y;}
 if(p0.y<uHip&&ax>.004*uHh){float w=clamp((uHip-p0.y)/(.1*uHh),0.,1.)*smoothstep(.004*uHh,.03*uHh,ax);float a=(sd*uAmp*sin(uPh)+uTuck)*w;vec2 pv=vec2(uHip,uCz)*d;vec2 q=vec2(v.y,v.z)-pv;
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
function avRigSetup(A,c,gl){const U=A.U={uPh:{value:0},uAmp:{value:0},uArm:{value:0},uTuck:{value:0}};c.updateMatrixWorld(true);const ci=new THREE.Matrix4().copy(c.matrixWorld).invert();
  const H=gl.size.y,y0=gl.min.y,cx=gl.min.x+gl.size.x/2,cz=gl.min.z+gl.size.z/2,hip=y0+.47*H,shy=y0+.8*H,sw=.11*H;
  /* bras : direction moyenne du bout des bras (pour les baisser le long du corps) */let tx=0;const mats=[],each=f=>mats.forEach(([n,M])=>{const p=n.geometry.attributes.position,v=new V3(),st=Math.max(1,Math.floor(p.count/600));for(let i=0;i<p.count;i+=st)f(v.fromBufferAttribute(p,i).applyMatrix4(M))});
  c.traverse(n=>{if(!n.isMesh||n.userData.ol)return;const M=avFit(n,ci);if(M)mats.push([n,M])});
  each(v=>{const ax=Math.abs(v.x-cx);if(v.y>hip+.12*H&&ax>tx)tx=ax});let sy=0,sx=0,sn=0;each(v=>{const ax=Math.abs(v.x-cx);if(v.y>hip+.12*H&&ax>tx*.75){sy+=v.y;sx+=ax;sn++}});
  const my=sn?sy/sn:shy,mx=sn?sx/sn:0,th=mx>sw+.1*H?clamp(1.32-Math.atan2(shy-my,mx-sw),0,1.45):0;
  const f=x=>(+x).toFixed(5),head=`uniform float uPh,uAmp,uArm,uTuck;uniform mat4 uR,uRi;\n#define uCx ${f(cx)}\n#define uCz ${f(cz)}\n#define uHip ${f(hip)}\n#define uHh ${f(H)}\n#define uShy ${f(shy)}\n#define uSw ${f(sw)}\n#define uTh ${f(th)}\n`+AVRIG;
  mats.forEach(([n,M])=>{const Mi=M.clone().invert();n.material=[].concat(n.material).map(m0=>{const m=m0.clone();m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);sh.uniforms.uR={value:M};sh.uniforms.uRi={value:Mi};
      sh.vertexShader=head+sh.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nvec3 avP0=(uR*vec4(position,1.)).xyz;objectNormal=normalize(mat3(uRi)*avR(avP0,mat3(uR)*objectNormal,0.));')
        .replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed=(uRi*vec4(avR(avP0,(uR*vec4(transformed,1.)).xyz,1.),1.)).xyz;')};m.customProgramCacheKey=()=>'avrig'+A.i;return m});
    if(n.material.length===1)n.material=n.material[0]})}
function avBuild(i){const D=AVS[i],A={i,root:G(S),sk:null,model:null,lg:[],arms:[],ph:Math.random()*6,ok:false,amp:0,tuck:0,lean:0};A.sk=G(A.root);A.root.visible=false;
  glbPut(A.sk,D[1],1,{done:(c,gl)=>{A.model=c;A.ok=true;
    if(!D[3]){if(!AVFIG.has(D[1]))try{avRigSetup(A,c,gl)}catch(e){console.warn('avatar rig',e)}return}
    try{A.root.updateMatrixWorld(true);const rq=A.root.getWorldQuaternion(new THREE.Quaternion()),side=new V3(1,0,0).applyQuaternion(rq),down=new V3(0,-1,0),cen=A.root.getWorldPosition(new V3());
      const bone=n=>{let b=null;c.traverse(o=>{if(!b&&o.isBone&&o.name.indexOf(n)===0)b=o});return b};
      /* bras baissés le long du corps (les modèles sont souvent en T) */
      ['AVarmL','AVarmR'].forEach(n=>{const b=bone(n);if(!b)return;const ch=b.children.find(o=>o.isBone);if(!ch)return;const p0=b.getWorldPosition(new V3()),p1=ch.getWorldPosition(new V3()),dir=p1.clone().sub(p0).normalize();
        const sg=Math.sign(p0.clone().sub(cen).dot(side))||1,tg=down.clone().addScaledVector(side,sg*.25).normalize();const dq=new THREE.Quaternion().setFromUnitVectors(dir,tg);
        const pw=b.parent.getWorldQuaternion(new THREE.Quaternion()),bw=b.getWorldQuaternion(new THREE.Quaternion());b.quaternion.copy(pw.clone().invert().multiply(dq).multiply(bw));b.updateMatrixWorld(true);A.arms.push({b,sg})});
      A.root.updateMatrixWorld(true);
      const ax=b=>side.clone().applyQuaternion(b.getWorldQuaternion(new THREE.Quaternion()).invert()).normalize();
      ['AVthighL','AVthighR'].forEach((n,k)=>{const b=bone(n);if(!b)return;const kn=b.children.find(o=>o.isBone);A.lg.push({b,ax:ax(b),q0:b.quaternion.clone(),o:k?PI:0,kn,kax:kn?ax(kn):null,kq0:kn?kn.quaternion.clone():null})});
      A.arms.forEach((a,k)=>{a.ax=ax(a.b);a.q0=a.b.quaternion.clone();a.o=a.sg>0?PI:0})}catch(e){console.warn('avatar',e)}}});
  return A}
function avFree(A){if(A&&A.root&&A.root.parent)A.root.parent.remove(A.root)}
const AVQ=new THREE.Quaternion();
/* pose de l'avatar : à la place de g (Nova ou la copie d'un copain), sp = vitesse, air = en l'air */
function avPose(A,g,dt,t,sp,air,vis){const r=A.root;r.visible=!!vis&&A.ok;if(!r.visible)return;const s=(g.scale.y||1)*avNovaH()*AVS[A.i][2];
  r.position.copy(g.position);r.rotation.set(0,g.rotation.y,0);r.scale.setScalar(s);const k=A.sk,mv=!air&&sp>.3,run=mv&&sp>5.2,e=1-Math.exp(-dt*10);
  A.ph+=dt*(mv?Math.min(sp,9)*2.4/Math.max(.5,s*.6):0);
  A.amp+=((mv?Math.min(run?.75:.5,.2+sp*.055):0)-A.amp)*e;A.tuck+=((air?1:0)-A.tuck)*e;A.lean+=((run?.14:mv?.04:0)-A.lean)*e;
  k.rotation.x=A.lean;k.scale.set(1,1+(mv||air?0:Math.sin(t*2)*.008),1);
  if(A.U){const U=A.U;U.uPh.value=A.ph;U.uAmp.value=A.amp*.6;U.uArm.value=A.amp*.6;U.uTuck.value=A.tuck*.55;k.position.y=mv?Math.abs(Math.sin(A.ph))*(run?.035:.018):0;k.rotation.z=0;return}
  if(A.lg.length){const a=A.amp;A.lg.forEach(L=>{const sw=Math.sin(A.ph+L.o)*a;AVQ.setFromAxisAngle(L.ax,sw-A.tuck*.55);L.b.quaternion.copy(L.q0).multiply(AVQ);
      if(L.kn){AVQ.setFromAxisAngle(L.kax,Math.max(0,Math.sin(A.ph+L.o+1.3))*a*1.4+A.tuck*1.1);L.kn.quaternion.copy(L.kq0).multiply(AVQ)}});
    A.arms.forEach(R_=>{AVQ.setFromAxisAngle(R_.ax,mv?Math.sin(A.ph+R_.o)*a*.8:Math.sin(t*1.6)*.03);R_.b.quaternion.copy(R_.q0).multiply(AVQ)});
    k.position.y=mv?Math.abs(Math.sin(A.ph))*(run?.035:.018):0;k.rotation.z=0}
  else{/* figurine (Grogu, Zooey) : petits sauts et dandinement, autour de ses pieds */k.position.y=mv?Math.abs(Math.sin(A.ph))*(run?.12:.07):air?.04:0;k.rotation.z=mv?Math.sin(A.ph)*.08:0}}
/* cacher / remontrer les pièces d'un modèle de Nova (ou d'une copie) */
function avHide(g,on){g.traverse(o=>{if(!(o.isMesh||o.isLineSegments||o.isPoints||o.isSprite||o.isLine))return;if(on){if(o.userData.avV==null)o.userData.avV=o.visible;o.visible=false}else if(o.userData.avV!=null){o.visible=o.userData.avV;delete o.userData.avV}})}
/* Nova réapparaît pendant ces activités */
function avPause(){return !!((typeof RIDE!=='undefined'&&RIDE.on)||(typeof SWIM!=='undefined'&&SWIM.on)||(typeof FRIDE!=='undefined'&&FRIDE.on)||(typeof FUS!=='undefined'&&FUS.on)||(typeof DGR!=='undefined'&&DGR.on))}
function avSet(i){if(AV.me){avFree(AV.me);AV.me=null}SV.av=AVS[i]?i:-1;save();if(SV.av>=0)AV.me=avBuild(SV.av);else if(AV.hid){avHide(pl,false);AV.hid=false}
  if(typeof RNET!=='undefined')RNET.dirty=1}
if(SV.av>=0)setTimeout(()=>{if(SV.av>=0&&!AV.me)AV.me=avBuild(SV.av)},1500);
/* les copies de Nova (habitants, copains) se font avec Nova visible */
{const _sn=snapNpc;snapNpc=function(){const h=AV.hid;if(h)avHide(pl,false);try{return _sn.apply(this,arguments)}finally{if(h)avHide(pl,true)}}}
{let lt=0;VILLAGE.anim.push(t=>{const dt=clamp(t-(lt||t),0,.05);lt=t;
  if(AV.me){const on=!avPause()&&pl.visible;if(on&&(!AV.hid||(AV.tk=(AV.tk+1)%20)===0)){avHide(pl,true);AV.hid=true}else if(!on&&AV.hid){avHide(pl,false);AV.hid=false}
    avPose(AV.me,pl,dt,t,spd,pl.position.y>groundNow+.15,on)}
  /* en ligne */
  if(typeof RNET==='undefined'||!RNET.others)return;if(!RNET.ext.av)RNET.ext.av=()=>SV.av>=0&&!avPause()?SV.av:null;
  if(!AV.del){AV.del=1;const _d=RNET.others.delete.bind(RNET.others);RNET.others.delete=function(k){const o=RNET.others.get(k);if(o&&o.avA){avFree(o.avA);o.avA=null}return _d(k)}}
  RNET.others.forEach(o=>{const d=o.d||{},g=o.g,a=d.av!=null&&AVS[d.av]?+d.av:-1;
    if(a<0||!g){if(o.avA){avFree(o.avA);o.avA=null;if(o.avG){avHide(o.avG,false);o.avG=null}}return}
    if(!o.avA||o.avA.i!==a){avFree(o.avA);o.avA=avBuild(a)}
    if(o.avG!==g||(o.avT=((o.avT|0)+1)%30)===0){if(o.avG&&o.avG!==g)avHide(o.avG,false);avHide(g,true);o.avG=g}
    avPose(o.avA,g,dt,t,o.vs||0,false,g.visible)})})}
/* ---- onglet « Personnage » : les personnages spéciaux sous Nova, Lina, Maëlle… ---- */
{const _rb=renderBody;renderBody=function(){_rb.apply(this,arguments);try{if(tab!=='perso')return;const B=$('tabBody'),g=B&&B.querySelector('.grid');if(!g)return;
  if(SV.av>=0)B.querySelectorAll('[data-char]').forEach(b=>{b.setAttribute('aria-pressed','false');const tg=b.querySelector('.tag.on');if(tg)tg.remove()});
  const d=document.createElement('div');d.innerHTML='<h3>Personnages spéciaux</h3><div class="grid">'+AVS.map((a,i)=>{const on=SV.av===i;return `<button class="card tall" data-avt="${i}" aria-pressed="${on}"><span class="ph" style="display:flex;align-items:center;justify-content:center;font-size:44px">${a[4]}</span><span class="nm">${esc(a[0])}</span>${on?'<span class="tag on">Choisi</span>':'<span class="tag">Gratuit</span>'}</button>`}).join('')
    +'</div><p class="note">Tu joues avec l’apparence de ce personnage (tes copains te voient comme lui). À cheval, à la nage ou en fusion, ton personnage habituel revient le temps de l’activité. Touche Nova (ou un autre) pour revenir.</p>';
  g.after(...d.childNodes)}catch(e){console.warn('avatars',e)}}}
$('sheet').addEventListener('click',e=>{const b=e.target.closest('button[data-avt]');if(!b)return;e.stopImmediatePropagation();const i=+b.dataset.avt;if(SV.av!==i){avSet(i);toast('🎭 Tu es maintenant '+AVS[i][0]+' ! (chargement…)')}renderBody()},true);
{const _sc=switchChar;switchChar=function(i){const was=SV.av>=0;if(was)avSet(-1);const r=_sc.apply(this,arguments);if(was){toast('🙂 Te revoilà en '+CH.n+' !');renderBody()}return r}}
