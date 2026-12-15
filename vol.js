'use strict';
/* ===== J18 : voler avec des ailes, un jetpack ou un compagnon volant =====
   Porter « Petites ailes » ou « Jetpack fusée » (accessoire du dos), ou avoir un compagnon qui vole
   (oiseau, ailes évoluées, alicorne…) donne le même pouvoir que l'effet « fait voler » : saute, puis
   saute encore en l'air pour monter ; on redescend doucement. Le jetpack crache des flammes, les ailes des plumes. */
const VOLG={ail:ACC.findIndex(a=>a.n==='Petites ailes'),jet:ACC.findIndex(a=>a.n==='Jetpack fusée'),last:null};
function flyGear(){const d=EQ.dos;if(d&&d.i===VOLG.jet)return 'jet';if(d&&d.i===VOLG.ail)return 'ailes';
  if(typeof pet!=='undefined'&&pet&&pet.fly&&pet.root&&pet.root.visible)return 'compagnon';return null}
{const _eo=effOn;effOn=function(k){return _eo(k)||(k==='vol'&&!!flyGear())}}
VILLAGE.anim.push(t=>{const g=flyGear();
  if(g!==VOLG.last){if(g&&VOLG.last===null&&t>3)toast({jet:'🚀 Jetpack : saute, puis saute encore en l’air pour décoller !',ailes:'🪽 Avec tes ailes, saute puis saute encore en l’air pour voler !',compagnon:'🐦 Ton compagnon t’aide à voler : saute, puis saute encore en l’air !'}[g]);VOLG.last=g}
  if(!g||RIDE.on||SWIM.on||FAIRLOCK||typeof groundNow==='undefined'||pl.position.y<groundNow+.25)return;
  const v=pl.position,s=pl.scale.x||1,bx=v.x-Math.sin(yaw)*.18*s,bz=v.z-Math.cos(yaw)*.18*s;
  if(g==='jet'){if(vy>0||Math.random()<.4){[-1,1].forEach(k=>{const ox=Math.cos(yaw)*.055*k*s,oz=-Math.sin(yaw)*.055*k*s;PA.emit(bx+ox,v.y+.72*s,bz+oz,rnd(-.2,.2),-2.2-Math.random(),rnd(-.2,.2),{c:Math.random()<.5?0xffb020:0xff5a2a,s:.07*s,life:.35,h:0})})}}
  else if(Math.random()<.12)PA.emit(bx+rnd(-.3,.3)*s,v.y+1*s,bz+rnd(-.3,.3)*s,rnd(-.3,.3),-.4,rnd(-.3,.3),{c:0xffffff,s:.05*s,life:1,h:0})});
/* ===== U1, U2, U4, T2 : vrai vol (9 déc.) =====
   U4 : quelle que soit la manière de voler (effet « fait voler », ailes, jetpack, compagnon volant, fusion avec un
   compagnon qui vole, licorne ailée) : sauter = on reste en l'air à une hauteur stable ; chaque saut en l'air fait
   monter plus haut ; bouton « ⬇️ Descendre » (ou touche C / Ctrl) pour redescendre jusqu'au sol.
   U1 : on peut se poser sur les toits (rayon vers le bas sous le joueur, roofH, utilisé par game.js).
   U2 : en avançant en vol, pose de super-héros (penché à 45° en marchant, 85° en courant, un bras tendu devant).
   T2 : la caméra suit complètement la hauteur en vol (game.js). */
const FLY={h:null,down:false,tilt:0,roof:false,rc:new THREE.Raycaster(),rx:1e9,rz:1e9,ry:1e9,rh:-Infinity,t:0};
{const _fg=flyGear;flyGear=function(){const g=_fg();if(g)return g;if(typeof FUS!=='undefined'&&FUS.on&&FUS.ab&&FUS.ab.fly)return 'fusion';return null}}
function flyMax(){return inRoom?groundNow+1.6:Math.max(groundNow+3,Math.min(groundNow+45,FLYTOP))}
const FLYTOP=50;/* v190 (AV1b) : plafond du ciel, 50 m au-dessus de la mer (anneaux du ciel jusqu'à 46 m, licorne 48 m) */
function flyCan(){return effOn('vol')&&!FAIRLOCK&&!RIDE.on&&!SWIM.on&&!(act&&!act.loop&&act.lock)&&!(typeof ACCRO!=='undefined'&&ACCRO.on)}
{const _dj=doJump;doJump=function(){
  /* licorne ailée : même principe (RIDE.hh = hauteur visée) */
  if(RIDE.on&&RIDE.h&&RIDE.h.ailee&&!FAIRLOCK){if(RIDE.y>.15){RIDE.hh=Math.min(Math.max(RIDE.hh==null?RIDE.y:RIDE.hh,RIDE.y)+3,LICMAX);const p=RIDE.h.root.position;PA.burst(p.x,p.y+1.2,p.z,14,1.4,{c:()=>hueC(Math.random()),s:.07,life:.7,h:1});try{SFX.play('whoosh')}catch(_){}return}
    _dj();if(RIDE.vy>1)RIDE.hh=3.5;return}
  if(!flyCan())return _dj();
  if(typeof FUS!=='undefined'&&FUS.on)FUS.flap=1;
  if(pl.position.y<=groundNow+.12){_dj();if(vy>1)FLY.h=Math.min(groundNow+2.6,flyMax());return}
  FLY.h=Math.min(Math.max(FLY.h==null?pl.position.y:FLY.h,pl.position.y)+2.5,flyMax());jumped=true;try{SFX.play('whoosh')}catch(_){}
  const v=pl.position;PA.burst(v.x,v.y+.8,v.z,8,1,{c:0xffffff,s:.06,life:.6})}}
/* bouton « Descendre » (maintenir) */
const FLYB=document.createElement('button');FLYB.className='rb ctx';FLYB.id='flyDown';FLYB.textContent='⬇️ Descendre';FLYB.hidden=true;$('acts').querySelector('.stack').prepend(FLYB);
{const on=e=>{e.preventDefault();e.stopPropagation();FLY.down=true;FLY.tap=performance.now()},off=e=>{if(e){e.stopPropagation()}FLY.down=false};
 FLYB.addEventListener('pointerdown',on);['pointerup','pointercancel','pointerleave'].forEach(k=>FLYB.addEventListener(k,off));FLYB.addEventListener('click',e=>e.stopPropagation())}
VILLAGE.anim.push(t=>{const dt=clamp(t-(FLY.t||t),0,.05);FLY.t=t;
  const down=FLY.down||!!(keys.KeyC||keys.ControlLeft||keys.ControlRight);
  /* licorne ailée */
  if(RIDE.on&&RIDE.h&&RIDE.h.ailee){FLY.h=null;if(RIDE.hh!=null){if(down)RIDE.hh-=7*dt;if(RIDE.hh<=.35){RIDE.hh=null}}FLYB.hidden=RIDE.hh==null;return}
  if(RIDE.on||!flyCan()){FLY.h=null;/* v218 : sous l'eau de la mer, le même bouton « Descendre » (fondmarin.js) */const uw=typeof uwOn==='function'&&uwOn();if(FLYB.hidden===uw)FLYB.hidden=!uw;return}
  if(FLY.h!=null){if(down)FLY.h-=6*dt;FLY.h=Math.min(FLY.h,flyMax());
    if(FLY.h<=groundNow+.25){FLY.h=null}
    else{const d=clamp((FLY.h-pl.position.y)*2.4,-6,6);vy=d+12*dt}}
  else if(down&&pl.position.y>groundNow+.3)vy=Math.min(vy,-5);
  FLYB.hidden=FLY.h==null&&!(pl.position.y>groundNow+.5)});
/* licorne : planer à hauteur stable (après le rideTick de licorne.js) */
{const _rt=rideTick;rideTick=function(dt,t,ix,iy,mag,running){_rt.apply(this,arguments);const h=RIDE.h;if(!h||!h.ailee)return;
  if(RIDE.hh!=null&&RIDE.y>.05){const d=clamp((RIDE.hh-RIDE.y)*2.4,-6,6);RIDE.vy=d+(Math.abs(d)<2.2?8:12)*dt}}}
{const _dm=dismount;dismount=function(){RIDE.hh=null;return _dm.apply(this,arguments)}}
/* U1 : toits. Rayon vers le bas sous le joueur (sur ce qui est dessiné) : si on trouve une surface nettement plus haute
   que le sol, juste sous les pieds, c'est un toit (ou le haut d'un mur, d'un arbre…) : on peut s'y poser et y marcher.
   Ne sert qu'en vol, ou quand on est déjà posé sur un toit (on peut alors y marcher, et on tombe en passant le bord). */
function roofH(x,z,y){if(AREA!=='out'||inRoom||RIDE.on||SWIM.on||typeof MESHIDX!=='function'){FLY.roof=false;return -Infinity}
  if(!(effOn('vol')||FLY.roof)){FLY.roof=false;return -Infinity}
  /* on ne refait le rayon que si on a bougé un peu */
  if(Math.abs(x-FLY.rx)+Math.abs(z-FLY.rz)<.12&&Math.abs(y-FLY.ry)<.12)return FLY.rh;
  FLY.rx=x;FLY.rz=z;FLY.ry=y;const base=outH(x,z),top=y+.6;let h=-Infinity;
  if(top>base+.5){const ms=[];for(const e of MESHIDX()){const b=e.b;if(x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z&&b.min.y<top&&b.max.y>base+.4)ms.push(e.m)}
    if(ms.length){FLY.rc.set(new V3(x,top,z),new V3(0,-1,0));FLY.rc.far=top-base;const hs=FLY.rc.intersectObjects(ms,false);
      for(const q of hs){if(!MESHOK(q.object))continue;const o=q.object;if(o.material&&(o.material.transparent&&o.material.opacity<.5))continue;if(q.point.y>base+.4)h=q.point.y;break}}}
  FLY.roof=h>-Infinity;FLY.rh=h;return h}
/* W4 : on peut aussi se poser sur le toit du train (gare.js), même quand il roule */
{const _rh=roofH;roofH=function(x,z,y){const h=_rh(x,z,y);const t=typeof trRoofAt==='function'?trRoofAt(x,z,y):-Infinity;if(t>h){FLY.roof=true;return t}return h}}
/* sur un toit, les obstacles du bâtiment ne repoussent plus (on est au-dessus) */
{const _ch=COLHOP;COLHOP=(o,p)=>{if(_ch&&_ch(o,p))return true;return p===pl.position&&FLY.roof&&o.area==='out'&&p.y>FLY.rh-.1&&p.y>.6}}
/* U2 : pose de super-héros (appelée par pose() dans game.js quand on est en l'air) */
function flyPose(dt,w,r){if(!(effOn('vol')&&!carried&&!aiming&&pl.position.y>groundNow+.35&&(FLY.h!=null||vy<1.5))){FLY.tilt=Math.max(0,FLY.tilt-dt*3);return false}
  const want=w>.05?(.785+(1.484-.785)*r)*Math.min(1,w*1.4):0;FLY.tilt+=(want-FLY.tilt)*Math.min(1,dt*4);
  const k=clamp(FLY.tilt/.785,0,1),tt=performance.now()/1000;
  body.rotation.x=FLY.tilt;body.position.y=.8;pel.position.y=.95;sp.rotation.set(0,0,0);hg.rotation.x=-FLY.tilt*.75;
  /* jambes : tendues ensemble quand on file ; W5 : sur place, pieds joints et immobiles, pointes des pieds un peu vers le bas */
  legs.forEach((l,i)=>{l.h.rotation.x=lerp(.04,.06*(i?1:-1),k);l.k.rotation.x=lerp(.06,.12,k);l.h.rotation.z=lerp(-l.s*.035,0,k);l.a.rotation.x=lerp(.45,.3,k)});
  /* bras : sur place, écartés ; en avançant, le bras droit tendu devant (au-dessus de la tête dans le sens du vol), le gauche le long du corps */
  ARM_R.sh.rotation.set(lerp(-.1,-2.95,k),0,lerp(-.55,-.1,k));ARM_R.e.rotation.set(lerp(-.3,0,k),0,0);
  ARM_L.sh.rotation.set(lerp(-.1,.15,k),0,lerp(.55,.12,k));ARM_L.e.rotation.set(lerp(-.3,-.05,k),0,0);
  return true}
/* ===== T7 : monter sur une fourmi géante (quand on est tout petit), comme sur un cheval =====
   « Monter sur la fourmi » près d'une fourmi ; on la dirige avec le joystick (elle va plus vite que toi) ;
   « Descendre de la fourmi » ou Saut pour descendre. Si on reprend sa taille, on descend tout seul. */
const ANTR={a:null};
function antRideStop(msg){const a=ANTR.a;if(!a)return;ANTR.a=null;a.wait=1;a.tsp=0;pl.position.y=outH(pl.position.x,pl.position.z)+.4;vy=0;if(msg)toast(msg)}
CTXP.push(()=>{if(ANTR.a)return [{label:'🐜 Descendre de la fourmi',prio:8,fn:()=>antRideStop('Tu descends de la fourmi.')}];
  if(!(typeof ANTS!=='undefined'&&effOn('mini')&&AREA==='out'&&!inRoom&&!RIDE.on&&pl.scale.x<.5))return [];
  const P=pl.position;const a=ANTS.list.find(a=>a.g.visible&&Math.hypot(a.g.position.x-P.x,a.g.position.z-P.z)<1);
  return a?[{label:'🐜 Monter sur la fourmi',prio:8,fn:()=>{ANTR.a=a;act=null;toast('En selle sur la fourmi géante ! Dirige-la avec le joystick.')}}]:[]});
{const _dj=doJump;doJump=function(){if(ANTR.a){antRideStop('Hop ! Tu sautes de la fourmi.');vy=2.5;jumped=true;return}return _dj.apply(this,arguments)}}
VILLAGE.anim.push(t=>{const a=ANTR.a;if(!a)return;
  if(!effOn('mini')||AREA!=='out'||inRoom||RIDE.on||SWIM.on||FAIRLOCK||pl.scale.x>.5){antRideStop('Tu descends de la fourmi.');return}
  const dt=clamp(t-(ANTR.t||t),0,.05);ANTR.t=t;const P=pl.position;
  /* la fourmi va 1,8 fois plus vite que toi à pied */P.x+=vel.x*dt*.8;P.z+=vel.z*dt*.8;collide(P,.28,'out');
  const fx=Math.sin(yaw),fz=Math.cos(yaw);a.g.position.set(P.x-fx*.06,outH(P.x,P.z),P.z-fz*.06);a.h=yaw;a.g.rotation.y=yaw;a.sp=Math.hypot(vel.x,vel.z)*.5;a.tsp=a.sp;a.wait=9;
  /* assis sur le dos (haut du thorax ≈ 0,30) : le bassin, jambes écartées, est à ≈ 0,8 × la taille au-dessus des pieds */P.y=a.g.position.y+.30-.8*pl.scale.x;vy=0});
{const _fp=flyPose;flyPose=function(dt,w,r){if(!ANTR.a)return _fp(dt,w,r);
  body.rotation.x=0;body.position.y=.8;sp.rotation.set(-.05,0,0);hg.rotation.x=0;
  legs.forEach((l,i)=>{l.h.rotation.set(-1.25,0,(i?1:-1)*.45);l.k.rotation.x=1.5});
  arms.forEach(a=>{a.sh.rotation.set(-1.05,0,-a.s*.25);a.e.rotation.set(-.35,0,0)});return true}}
/* licorne ailée : en vol, la tête et le corps restent calmes (avant, la tête suivait chaque petite correction de hauteur) */
{const _ha=horseAnim;horseAnim=function(h,dt,t){_ha(h,dt,t);if(!h.ailee||!(h.y>.3))return;const vy=RIDE.h===h?RIDE.vy:0;
  h._fp=lerp(h._fp||0,clamp(vy/6,-.5,.5),Math.min(1,dt*2));const sw=Math.sin(t*1.6)*.03;
  h.b.position.y=1.15;h.b.rotation.x=-h._fp*.25;h.nk.rotation.x=.5+h._fp*.15+sw;if(h.hd)h.hd.rotation.y=0;
  h.legs.forEach(l=>{if(l.sz>0){l.hip.rotation.x=-1.05;l.kn.rotation.x=1.7}else{l.hip.rotation.x=.55;l.kn.rotation.x=-.5}})}}
/* ===== v131 : se poser en haut des toboggans de la piscine (plate-forme de la tour) et redescendre en glissant ===== */
{const _rh=roofH;roofH=function(x,z,y){const h=_rh(x,z,y);if(typeof SLIDES==='undefined'||AREA!=='out'||inRoom||RIDE.on||!(effOn('vol')||FLY.roof))return h;
  for(const r of SLIDES){if(Math.abs(x-r.x)<.8&&Math.abs(z-r.z)<.8&&y>r.H-.3){FLY.roof=true;FLY.rh=r.H+.07;return r.H+.07}}return h}}
CTXP.push(()=>{if(typeof SLIDES==='undefined'||AREA!=='out'||inRoom||FRIDE.on||RIDE.on||FGM.st)return [];const P=pl.position;
  for(const r of SLIDES)if(Math.abs(P.x-r.x)<.8&&Math.abs(P.z-r.z)<.8&&Math.abs(P.y-(r.H+.07))<.4)return [{label:'🛝 Glisser · '+r.name,prio:9,fn:()=>{SLD.fromTop=performance.now();FLY.h=null;slideBegin(r)}}];return []});
/* départ depuis le haut : on saute la montée à l'échelle (avant l'animation du toboggan de pool2.js) */
FAIR.anim.unshift(()=>{if(FRIDE.on==='slide'&&SLD.fromTop&&SLD.ph==='climb'){if(performance.now()-SLD.fromTop<60000)SLD.t=99;SLD.fromTop=0}});
/* AT1 : terrasse du toit (maison2.js, chargé avant vol.js) : le toit porte Nova */
if(typeof TERR!=='undefined'){const _rh=roofH;roofH=function(x,z,y){if(TERR.on&&TERR.q){const l=TERR.q.g.worldToLocal(new V3(x,0,z));if(Math.abs(l.x)<TERR.q.w/2+.05&&Math.abs(l.z)<TERR.q.d/2+.05&&y>TERR.q.y-1){FLY.roof=true;FLY.rh=TERR.q.y;return TERR.q.y}}return _rh(x,z,y)}}
/* v217 : téléportation (plan) pendant le vol : on arrive au sol et on y reste (avant : FLY.h gardait l'ancienne hauteur, on remontait) */
if(typeof planGo==='function'){const _pg=planGo;planGo=function(){const y0=pl.position.y;_pg.apply(this,arguments);if(pl.position.y<y0||pl.position.y<.5){FLY.h=null;FLY.down=false;FLY.roof=false;FLY.rh=-Infinity;vy=0}}}
