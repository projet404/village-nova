'use strict';
/* ===== avatars.js (après jardeco.js) : v211, BA6 — jouer avec l'apparence d'un personnage (modèles Sketchfab du dossier de l'utilisatrice, crédits models/CREDITS.md) =====
   Actions → « 🎭 Avatar » : Nova (soi-même) ou un des 14 personnages, gratuit pour tout le monde. SV.av = numéro dans AVS (-1 = Nova).
   Le modèle (models/avN.glb, allégés : textures WebP 512, sans morphs, os des jambes/bras/tête renommés AVthighL/AVthighR/AVarmL/AVarmR/AVhead)
   suit Nova (position, direction, taille) ; Nova reste là pour tout le reste du jeu mais ses pièces sont cachées.
   Avec squelette : bras baissés + jambes et bras qui balancent en marchant. Sans squelette : la figurine sautille.
   À cheval, à la nage, en barque/voilier/assis, en fusion : Nova réapparaît le temps de l'activité.
   En ligne : champ av de la présence (RNET.ext.av) → la copie du copain prend le même avatar. Les modèles .glb sont partagés : retirer, jamais freeObj. */
const AVS=[/* [nom, fichier, taille par rapport à Nova, squelette animable] — on ajoute à la FIN */
 ['Grogu','av1',.42,0],['Basell','av2',1,1],['Faruzan','av3',.9,0],['Tartaglia','av4',1.08,0],['Itto','av5',1.15,0],['Qiqi','av6',.72,0],['Ningguang','av7',1.02,0],
 ['Jean','av8',1,1],['Matikanetannhäuser','av9',.95,1],['Megumin','av10',.88,1],['Aqua','av11',.98,1],['Zooey','av12',.95,0],['Yor','av13',1.03,1],['Anya','av14',.62,1]];
AVS.forEach(a=>{CP3F[a[1]]={ry:0}});
if(SV.av==null||!AVS[SV.av])SV.av=-1;
const AV={me:null,hid:false,tk:0,H:0};
function avNovaH(){if(AV.H)return AV.H;try{const s=pl.scale.y||1,b=new THREE.Box3().setFromObject(pl);AV.H=clamp((b.max.y-b.min.y)/s,1.3,2)}catch(e){AV.H=1.6}return AV.H}
function avBuild(i){const D=AVS[i],A={i,root:G(S),sk:null,model:null,lg:[],arms:[],ph:Math.random()*6,ok:false};A.sk=G(A.root);A.root.visible=false;
  glbPut(A.sk,D[1],1,{done:(c)=>{A.model=c;c.userData.y0=c.position.y;A.ok=true;
    if(!D[3])return;try{A.root.updateMatrixWorld(true);const rq=A.root.getWorldQuaternion(new THREE.Quaternion()),side=new V3(1,0,0).applyQuaternion(rq),down=new V3(0,-1,0),cen=A.root.getWorldPosition(new V3());
      const bone=n=>{let b=null;c.traverse(o=>{if(!b&&o.isBone&&o.name.indexOf(n)===0)b=o});return b};
      /* bras baissés le long du corps (les modèles sont souvent en T) */
      ['AVarmL','AVarmR'].forEach(n=>{const b=bone(n);if(!b)return;const ch=b.children.find(o=>o.isBone);if(!ch)return;const p0=b.getWorldPosition(new V3()),p1=ch.getWorldPosition(new V3()),dir=p1.clone().sub(p0).normalize();
        const sg=Math.sign(p0.clone().sub(cen).dot(side))||1,tg=down.clone().addScaledVector(side,sg*.25).normalize();const dq=new THREE.Quaternion().setFromUnitVectors(dir,tg);
        const pw=b.parent.getWorldQuaternion(new THREE.Quaternion()),bw=b.getWorldQuaternion(new THREE.Quaternion());b.quaternion.copy(pw.clone().invert().multiply(dq).multiply(bw));b.updateMatrixWorld(true);A.arms.push({b,sg})});
      A.root.updateMatrixWorld(true);
      const ax=b=>side.clone().applyQuaternion(b.getWorldQuaternion(new THREE.Quaternion()).invert()).normalize();
      ['AVthighL','AVthighR'].forEach((n,k)=>{const b=bone(n);if(b)A.lg.push({b,ax:ax(b),q0:b.quaternion.clone(),o:k?PI:0})});
      A.arms.forEach((a,k)=>{a.ax=ax(a.b);a.q0=a.b.quaternion.clone();a.o=a.sg>0?PI:0})}catch(e){console.warn('avatar',e)}}});
  return A}
function avFree(A){if(A&&A.root&&A.root.parent)A.root.parent.remove(A.root)}
const AVQ=new THREE.Quaternion();
/* pose de l'avatar : à la place de g (Nova ou la copie d'un copain), sp = vitesse, air = en l'air */
function avPose(A,g,dt,t,sp,air,vis){const r=A.root;r.visible=!!vis&&A.ok;if(!r.visible)return;const s=(g.scale.y||1)*avNovaH()*AVS[A.i][2];
  r.position.copy(g.position);r.rotation.set(0,g.rotation.y,0);r.scale.setScalar(s);const c=A.model,mv=!air&&sp>.3;
  A.ph+=dt*(mv?Math.min(sp,8)*2.6/Math.max(.5,s*.6):0);
  if(A.lg.length){const a=mv?Math.min(.55,.25+sp*.06):air?.15:0;A.lg.forEach(L=>{AVQ.setFromAxisAngle(L.ax,Math.sin(A.ph+L.o)*a+(air?(L.o?-.2:.3):0));L.b.quaternion.copy(L.q0).multiply(AVQ)});
    A.arms.forEach(R_=>{AVQ.setFromAxisAngle(R_.ax,mv?Math.sin(A.ph+R_.o)*a*.7:Math.sin(t*1.6)*.03);R_.b.quaternion.copy(R_.q0).multiply(AVQ)});
    c.position.y=c.userData.y0+(mv?Math.abs(Math.sin(A.ph))*.02:0);c.scale.y=1+(mv?0:Math.sin(t*2)*.006)}
  else{/* figurine : petits sauts et dandinement */c.position.y=c.userData.y0+(mv?Math.abs(Math.sin(A.ph))*.07:0);c.rotation.z=mv?Math.sin(A.ph)*.07:0;c.scale.y=1+(mv?0:Math.sin(t*2)*.008)}}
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
/* menu : Actions → 🎭 Avatar */
function avMenu(){const b=(i,n)=>`<button data-av="${i}" style="${SV.av===i?'background:#9a5cff;color:#fff;':''}margin:3px">${esc(n)}</button>`;
  m2Open('🎭 Choisis ton avatar','<p style="margin:0 0 8px">Joue avec l’apparence d’un personnage (gratuit). Tes copains te voient comme lui. À cheval, à la nage ou en fusion, Nova revient le temps de l’activité.</p><div style="display:flex;flex-wrap:wrap">'
    +b(-1,'🙂 Nova (moi)')+AVS.map((a,i)=>b(i,a[0])).join('')+'</div>',ds=>{if(ds.av==null)return;m2Close();avSet(+ds.av);toast(+ds.av>=0?'🎭 Tu es maintenant '+AVS[+ds.av][0]+' ! (chargement…)':'🙂 Te revoilà en Nova !')})}
{const mv=$('moves');if(mv){const b=document.createElement('button');b.dataset.m='avatar';b.textContent='🎭 Avatar';mv.appendChild(b)}
 const _sa=startAct;startAct=function(id){if(id==='avatar'){avMenu();return}return _sa.apply(this,arguments)}}
