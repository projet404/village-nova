'use strict';
/* ===== game: input, wardrobe UI, actions, poses, aiming, loop ===== */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let SPEEDMUL=1,JUMPMUL=1;/* Y1 : FACELOCK() → angle à garder (ex. volley : face au filet) ou null ; MVLOC = direction du pas vue par Nova (f avant/arrière, s côté) */let FACELOCK=null;const MVLOC={f:1,s:0,on:false},LMV={x:0,z:0};const CTXP=[];
const toastEl=$('toast');let toastT=0;
function toast(s){toastEl.textContent=s;toastEl.style.opacity=1;clearTimeout(toastT);toastT=setTimeout(()=>toastEl.style.opacity=0,2000)}

/* ---- state ---- */
let cy=0,cp=.18,cd=3.3,drag=null,onStair=0;let FAIRCAM=null,FAIRLOCK=false;
let AREA='out';let yaw=0,spd=0,phase=0,vy=0,act=null,useHold=null,aiming=false,aimP=.05,kick=0,jumped=false,nextBlink=2,balloonBack=0,cyT=0,aimPT=.05,baseFov=42,hitT=0;
const ONE={dab:1.6,roulade:.85,roue:1.0,salto:.95,lancer:.5,swing:.55,cast:.8,eat:1.3,drink:1.3,fan:1.2,offer:1.2,photo:1.0,sing:1.4,blow:1.0,let:.8};
let FLOORY=.08;const LOOP=new Set(['salut','pose','danse','assise','moonwalk','scuba','sing'/* v230 : on chante toute la chanson */]),ACRO=new Set(['roulade','roue','salto']);
const HOLD=new Set(['umbrella','read','raise','hug']);
const CHANTDUR=218;/* v230 : durée de la chanson music/chant1.mp3 (3 min 38) */
const USEL={aim:'Viser',swing:'Frapper',cast:'Lancer un sort',umbrella:'Ouvrir',read:'Lire',raise:'Lever',hug:'Câliner',eat:'Croquer',drink:'Boire',fan:'Éventer',offer:'Offrir',photo:'Photo',sing:'Chanter',blow:'Souffler',let:'Lâcher'};
const ARM_R=arms[0],ARM_L=arms[1];
const GUN=ACC.findIndex(a=>a.u==='aim');

/* ---- actions ---- */
function startAct(id){
  if(id==='code'){openCode();return}
  if(id==='trick'){if(!pet){toast('Choisis un compagnon dans la garde-robe');return}petTrick();return}
  if(id==='tir'){if(!(EQ.main&&EQ.main.i===GUN))equip(GUN);setAim(true);return}
  if(aiming)return;
  if(LOOP.has(id)){act=act&&act.id===id?null:{id,t:0,loop:1,st:Date.now()};return}
  if(act&&!act.loop)return;
  if(pl.position.y>.001&&ACRO.has(id))return;
  if(id==='salto'){vy=5.6;jumped=true}
  act={id,t:0,dur:ONE[id],fired:0};
}
function doJump(){if(FAIRLOCK)return;if(RIDE.on){if(RIDE.y<=.08&&(RIDE.vy||0)<=.5)RIDE.vy=5.2*Math.min(JUMPMUL,1.55);return}if(SWIM.on||(act&&!act.loop&&act.lock))return;if(act&&!act.loop)act=null;if(pl.position.y<=groundNow+.12&&vy<=.5){vy=4.3*Math.sqrt(JUMPMUL);jumped=true;if(act&&act.loop)act=null}}
let groundNow=0;
/* X6 : en vol (ailes, jetpack, fusion, licorne ailée) haut au-dessus du sol */
function aloftNow(){if(AREA!=='out')return false;if(RIDE.on)return !!(RIDE.h&&RIDE.h.ailee&&RIDE.y>1.2);return !FRIDE.on&&typeof flyCan==='function'&&flyCan()&&pl.position.y>groundNow+1.2}
function useItem(){const it=heldItem();if(!it){toast('Équipe un objet dans la main : Garde-robe, Accessoires');return}
  if(carried){toast('Pose d’abord ce que tu portes');return}
  const u=it.u;if(u==='aim'){setAim(true);return}
  if(HOLD.has(u)){useHold=useHold===u?null:u;return}
  if(u==='sing'){/* v230 : chanter = toute la chanson (3 min 38), re-cliquer arrête, bouger ou sauter aussi */startAct('sing');return}
  if(act&&!act.loop)return;act={id:u,t:0,dur:ONE[u],fired:0}}
function takeOrThrow(){if(aiming)return;if(carried){if(!act||act.loop)act={id:'lancer',t:0,dur:ONE.lancer,fired:0};return}
  const p=nearestProp(pl.position);if(p){pickUp(p);useHold=null;if(act&&act.loop)act=null}else toast('Approche-toi d’un ballon, d’une caisse ou d’un fruit')}
function setAim(on,booth){const wasBooth=BOOTH.on;aiming=on;BOOTH.on=!!(on&&booth);$('wardBtn').hidden=on;closeSheet();$('cross').hidden=!on;$('score').hidden=!on||BOOTH.on;$('aimActs').hidden=!on;$('acts').hidden=on;$('moves').hidden=true;$('movesBtn').setAttribute('aria-expanded','false');
  $('boothHud').hidden=!BOOTH.on;$('reloadBtn').hidden=BOOTH.on;$('exitAim').textContent=BOOTH.on?'Quitter le stand':'Ranger';$('joy').hidden=BOOTH.on;
  if(on){act=null;useHold=null;if(carried)throwProp(new V3(Math.sin(yaw),0,Math.cos(yaw)),.3);aimP=aimPT=.05;
    if(BOOTH.on){const p=boothFront();pl.position.set(p.x,0,p.z);cy=cyT=BOOTH.face;aimP=aimPT=.12;if(EQ.main)EQ.main.g.visible=false;sp.add(RIFLE);boothStart();toast('Tire sur le ballon qui complète la phrase !')}
    else{cy=cyT=yaw+PI;toast('Glisse pour viser, touche l’écran ou Tirer pour tirer')}}
  else{if(!wasBooth&&EQ.main&&EQ.main.i===GUN){unequip('main');if(typeof SV!=='undefined'){delete SV.lo.a.main;save()}}
    if(wasBooth){sp.remove(RIFLE);if(EQ.main)EQ.main.g.visible=true;clearBalloons();BOOTH.phase='idle';$('bend').hidden=true;drawBoard('Approche-toi et touche « Jouer » ___','','#ffd23a')}laserLine.visible=false;laserDot.visible=false}
  updateScore()}
const laserDot=new THREE.Mesh(SPH(.014,10,8),new THREE.MeshBasicMaterial({color:0xff2a4a,depthTest:false,transparent:true}));laserDot.renderOrder=9;laserDot.visible=false;S.add(laserDot);
const laserGeo=new THREE.BufferGeometry();laserGeo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3));
const laserLine=new THREE.Line(laserGeo,new THREE.LineBasicMaterial({color:0xff3a5a,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));laserLine.frustumCulled=false;laserLine.visible=false;laserLine.name='laser';S.add(laserLine);
function aimTargets(){const L_=[];if(BOOTH.on)BOOTH.balloons.forEach(b=>{if(b.alive)L_.push(b.meshes[0])});
  else{TG.forEach(t=>{if(!t.userData.target.down)L_.push(t)});BAL.forEach(b=>{if(!b.userData.dead||b.userData.dead<=0)L_.push(b.children[0])});CANS.forEach(c=>{if(!(c.userData.dead>0))L_.push(c.children[0])})}return L_}
function assist(d){let best=null,ba=BOOTH.on?.05:.035;const v=new V3();aimTargets().forEach(m=>{m.getWorldPosition(v);const to=v.clone().sub(C.position).normalize();const a=to.angleTo(d);if(a<ba){ba=a;best=to}});return best||d}
function shoot(){if(!aiming)return;if(BOOTH.on&&BOOTH.phase!=='play')return;const g=BOOTH.on?RIFLE:EQ.main&&EQ.main.g,mz=g&&g.getObjectByName('muzzle'),from=new V3();if(mz)wp(mz,from);else from.copy(C.position);
  if(BOOTH.on){GAME.ammo=GAME.max;GAME.reload=0}
  let d=new V3();C.getWorldDirection(d);d=assist(d);if(fire(from,d,BOOTH.on?70:55)){kick=1;cross.classList.remove('shot');void cross.offsetWidth;cross.classList.add('shot')}else if(GAME.reload>0)toast('Rechargement…');updateScore()}
const cross=$('cross');
function reload(){if(GAME.ammo<GAME.max&&GAME.reload<=0){GAME.reload=1.3;toast('Rechargement…')}}
let scoreTxt='';function updateScore(){const s=`Score ${GAME.score} · Billes ${GAME.reload>0?'recharge…':GAME.ammo+'/'+GAME.max}`;if(s!==scoreTxt){scoreTxt=s;$('score').textContent=s}}
function releaseBalloon(){const g=EQ.main&&EQ.main.g,bo=g&&g.getObjectByName('bo');if(!bo||!bo.visible)return;const v=new V3();wp(bo.children[1],v);bo.visible=false;balloonBack=2.6;
  const f=G(S,[v.x,v.y,v.z]);const b=A(SPH(.11,18,14),0xff4a6a,f,null,null,.003,{spec:1});b.scale.y=1.15;A(CYL(.002,.002,.7,4),0xffffff,f,[0,-.45,0],null,0);
  let life=0;const upd=(dt,t)=>{life+=dt;f.position.y+=dt*1.2;f.position.x+=Math.sin(t*1.3)*dt*.3;if(life>4){S.remove(f);floaters.splice(floaters.indexOf(upd),1)}};floaters.push(upd)}
const floaters=[];

/* ---- input ---- */
const keys={};
addEventListener('keydown',e=>{keys[e.code]=true;
  if(e.code==='Space'){e.preventDefault();aiming?shoot():doJump()}
  else if(e.code==='KeyE')aiming?shoot():useItem();else if(e.code==='KeyF')takeOrThrow();else if(e.code==='KeyC')startAct('roulade');else if(e.code==='KeyX')startAct('salto');
  else if(e.code==='KeyR'&&aiming)reload();else if(e.code==='Escape'){closeShop();if(typeof place!=='undefined'&&place)cancelPlace();else if(aiming)setAim(false);else{closeSheet();if(typeof closeSheet2==='function')closeSheet2()}}else if(e.code==='KeyG'&&!aiming&&nearBooth())setAim(true,true)});
addEventListener('keyup',e=>{keys[e.code]=false;capsUp(e)});
/* AC4 : Verr. Maj allumé = marcher, éteint = courir (au clavier, au sol comme en vol) ; maintenir Maj marche toujours aussi */
let CAPS=false;function capsUp(e){try{if(e&&e.getModifierState)CAPS=!!e.getModifierState('CapsLock')}catch(_){}}
addEventListener('keydown',capsUp);addEventListener('pointerdown',capsUp);
const joy=$('joy'),knob=$('knob');let jx=0,jy=0,jid=null;
function jm(e){const r=joy.getBoundingClientRect();let dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);const L_=Math.hypot(dx,dy),mx=48;if(L_>mx){dx*=mx/L_;dy*=mx/L_}
  jx=dx/mx;jy=-dy/mx;knob.style.transform=`translate(${dx}px,${dy}px)`}
joy.addEventListener('pointerdown',e=>{jid=e.pointerId;try{joy.setPointerCapture(jid)}catch(_){};jm(e)});
joy.addEventListener('pointermove',e=>{if(e.pointerId===jid)jm(e)});
const jend=()=>{jid=null;jx=jy=0;knob.style.transform=''};joy.addEventListener('pointerup',jend);joy.addEventListener('pointercancel',jend);
const cv=R.domElement;
const PTRS=new Map();let pinch=null;const ZMIN=1.4,ZMAX=14;
const pdist=()=>{const p=[...PTRS.values()];return Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)};
cv.addEventListener('pointerdown',e=>{if(e.isPrimary||e.pointerType==='mouse'){PTRS.clear();pinch=null}PTRS.set(e.pointerId,{x:e.clientX,y:e.clientY});try{cv.setPointerCapture(e.pointerId)}catch(_){};$('moves').hidden=true;
  if(PTRS.size===2&&!aiming){pinch={d:pdist(),cd};drag=null;return}if(PTRS.size===1)drag={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,id:e.pointerId}});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&e.buttons===0&&PTRS.has(e.pointerId)){pup(e);return}if(PTRS.has(e.pointerId))PTRS.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pinch&&PTRS.size===2){cd=clamp(pinch.cd*pinch.d/Math.max(20,pdist()),ZMIN,ZMAX);return}
  if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(aiming){const k=.0032*(C.fov/42);cyT-=dx*k;aimPT=aimPT-dy*k;clampAim()}else{cy-=dx*.008;cp=clamp(cp+dy*.005,-.05,1.1)}drag.x=e.clientX;drag.y=e.clientY});
const pup=e=>{PTRS.delete(e.pointerId);if(pinch){if(PTRS.size<2)pinch=null;drag=null;return}if(e.type==='pointerup'&&drag&&aiming&&Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)<8)shoot();drag=null};
addEventListener('pointerup',e=>{if(PTRS.has(e.pointerId))pup(e)});addEventListener('pointercancel',e=>{if(PTRS.has(e.pointerId))pup(e)});addEventListener('blur',()=>{PTRS.clear();pinch=null;drag=null});
cv.addEventListener('wheel',e=>{cd=clamp(cd*Math.exp(e.deltaY*.0022),ZMIN,ZMAX);e.preventDefault()},{passive:false});
/* zoom buttons */
{const z=document.createElement('div');z.className='zoomB';z.innerHTML='<button aria-label="Zoomer">＋</button><button aria-label="Dézoomer">－</button>';$('stage').appendChild(z);
 const st=document.createElement('style');st.textContent='.zoomB{position:absolute;right:max(16px,env(safe-area-inset-right,0px));top:50%;transform:translateY(-50%);display:grid;gap:8px}.zoomB button{width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.88);box-shadow:0 2px 0 rgba(31,26,43,.25);font:800 22px/1 system-ui,sans-serif;color:#1f1a2b;cursor:pointer}.stage:has(#fairHud:not([hidden])) .zoomB,.stage:has(#gameHud:not([hidden])) .zoomB{display:none}';document.head.appendChild(st);
 const [zi,zo]=z.children;let rep=null;const go=k=>{cd=clamp(cd*k,ZMIN,ZMAX)};
 [[zi,.8],[zo,1.25]].forEach(([b,k])=>{b.addEventListener('pointerdown',e=>{e.stopPropagation();go(k);clearInterval(rep);rep=setInterval(()=>go(Math.pow(k,.35)),90)});['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>clearInterval(rep)))})}
/* pointerdown (pas click) : sur téléphone, un « click » n'arrive pas quand un autre doigt tient le joystick */{const jb=$('jumpBtn');jb.style.touchAction='none';jb.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();doJump()});jb.addEventListener('click',e=>{if(e.detail===0)doJump()})}
$('useBtn').addEventListener('click',useItem);
$('takeBtn').addEventListener('click',takeOrThrow);
function clampAim(){if(BOOTH.on){cyT=clamp(cyT,BOOTH.face-.6,BOOTH.face+.6);aimPT=clamp(aimPT,-.3,.5)}else aimPT=clamp(aimPT,-.45,.75)}
const nearBooth=()=>{const p=boothFront();return Math.hypot(pl.position.x-p.x,pl.position.z-p.z)<2.4};
CTXP.push(()=>!aiming&&!RIDE.on&&AREA==='out'&&nearBooth()?[{label:'Jouer au stand',fn:()=>setAim(true,true),prio:6}]:[]);$('bAgain').addEventListener('click',boothStart);$('bQuit').addEventListener('click',()=>setAim(false));
$('fireBtn').addEventListener('click',shoot);$('reloadBtn').addEventListener('click',reload);$('exitAim').addEventListener('click',()=>setAim(false));
$('movesBtn').addEventListener('click',()=>{const m=$('moves');m.hidden=!m.hidden;$('movesBtn').setAttribute('aria-expanded',!m.hidden)});
{const b=document.createElement('button');b.dataset.m='tir';b.textContent='Mode tir';$('moves').appendChild(b)}
{const b=document.createElement('button');b.dataset.m='code';b.textContent='Code secret';$('moves').appendChild(b)}
/* T9 : quand un menu (.moves) est ouvert, body.menuOpen cache les boutons contextuels qui le recouvraient */
new MutationObserver(()=>{const m=document.querySelector('.moves:not([hidden])'),o=!!m;if(document.body.classList.contains('menuOpen')!==o)document.body.classList.toggle('menuOpen',o);
  /* le menu se place juste au-dessus des boutons qui restent (Interagir, Actions) s'il les chevauche */
  /* AQ1 : on ne replace le menu qu'à son ouverture (ou si son contenu change) ; avant, chaque bouton montré/caché ailleurs le replaçait et le faisait remonter pendant qu'on le faisait défiler */
  if(m&&(m!==placeMenu.m||m.childElementCount!==placeMenu.n))placeMenu(m);placeMenu.m=m;placeMenu.n=m?m.childElementCount:0}).observe(document.body,{attributes:true,subtree:true,attributeFilter:['hidden']});
/* Y6 : le menu ne dépasse jamais en haut de l'écran (téléphone en paysage, plein écran) : sinon il devient moins haut et on le fait défiler */
function placeMenu(m){const S_=m.style,sc=m.scrollTop;S_.bottom='';S_.maxHeight='';S_.right='';S_.width='';S_.gridTemplateColumns='';const st=$('acts').querySelector('.stack').getBoundingClientRect();let r=m.getBoundingClientRect();
  const top=8+(parseFloat(getComputedStyle(document.body).getPropertyValue('--sat'))||0);
  if(r.bottom>st.top-6&&r.right>st.left&&r.left<st.right){/* place au-dessus des boutons s'il y en a assez, sinon (paysage) à gauche des boutons */
    if(st.top-8-top>=Math.min(m.scrollHeight,innerHeight*.55))S_.bottom=(innerHeight-st.top+8)+'px';
    else{const w=Math.max(150,st.left-16);S_.right=(innerWidth-st.left+8)+'px';S_.width=Math.min(w,m.scrollWidth)+'px';S_.gridTemplateColumns='repeat(auto-fill,minmax(128px,1fr))'}}
  /* AQ1 : le bas du menu reste dans la partie vraiment visible de l'écran (barres du navigateur du téléphone en paysage) */
  const pb=(m.offsetParent||document.body).getBoundingClientRect().bottom,vv=window.visualViewport,vb=Math.min(pb,innerHeight,vv?vv.offsetTop+vv.height:1e9)-6;
  r=m.getBoundingClientRect();if(r.bottom>vb){S_.bottom=(pb-vb)+'px';r=m.getBoundingClientRect()}
  if(r.top<top){S_.maxHeight=Math.max(120,Math.min(r.bottom,vb)-top)+'px';if(m.getBoundingClientRect().top<top-1)S_.bottom=Math.max(pb-vb,pb-top-m.getBoundingClientRect().height)+'px'}
  m.scrollTop=sc}
addEventListener('resize',()=>{const m=document.querySelector('.moves:not([hidden])');if(m)placeMenu(m)});if(window.visualViewport)visualViewport.addEventListener('resize',()=>{const m=document.querySelector('.moves:not([hidden])');if(m)placeMenu(m)});
$('moves').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;startAct(b.dataset.m);$('moves').hidden=true;$('movesBtn').setAttribute('aria-expanded','false')});

function size(){const w=stage.clientWidth,h=stage.clientHeight;R.setSize(w,h,false);C.aspect=w/h;baseFov=w/h<.8?52:42;C.fov=baseFov;C.updateProjectionMatrix()}
new ResizeObserver(size).observe(stage);size();

/* ---- pose ---- */
const sm=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
/* macarena keyframes: [shoulder x, -, shoulder z, elbow x, hand twist] alternating right, left */
const MAC=[[-1.52,0,-.05,-.08,0],[-1.52,0,.05,-.08,0],[-1.52,0,-.05,-.08,PI],[-1.52,0,.05,-.08,PI],[-1.38,1.4,.1,-2.05,0],[-1.38,-1.4,-.1,-2.05,0],
  [-2.75,0,-.38,-2.25,0],[-2.75,0,.38,-2.25,0],[-.5,0,.5,-1.25,0],[-.5,0,-.5,-1.25,0],[.55,0,-.22,-1.1,0],[.55,0,.22,-1.1,0]];
function resetPose(){body.position.set(0,.8,0);body.rotation.set(0,0,0);pel.position.y=.95;pel.rotation.set(0,0,0);sp.rotation.set(0,0,0);sp.scale.set(BODYW,1,1);hg.rotation.set(0,0,0);
  legs.forEach(l=>{l.h.rotation.set(0,0,0);l.k.rotation.set(0,0,0);l.a.rotation.set(0,0,0)});
  ARM_R.sh.rotation.set(0,0,-.13);ARM_L.sh.rotation.set(0,0,.13);arms.forEach(a=>{a.e.rotation.set(-.15,0,0);a.hd.rotation.set(0,0,0)})}
const tipV=new V3();
/* danse enregistrée (MAC), aussi rejouée sur les copies des joueurs en ligne (Y4) : R = os à animer */
function danseApply(R,tb){const ARM_R=R.AR,ARM_L=R.AL,pel=R.pel,sp=R.sp,hg=R.hg,legs=R.legs,body=R.body;const b=Math.floor(tb)%16,cyc=Math.floor(tb/16),u=tb%1;
      const apply=(arm,mv,k)=>{const R0=[0,0,arm.s*-.13,-.15,0],P0=mv.prev||R0,P1=mv.cur;arm.sh.rotation.set(lerp(P0[0],P1[0],k),lerp(P0[1],P1[1],k),lerp(P0[2],P1[2],k));arm.e.rotation.set(lerp(P0[3],P1[3],k),0,0);arm.hd.rotation.y=lerp(P0[4],P1[4],k)};
      [ARM_R,ARM_L].forEach((arm,ai)=>{const own=MAC.map((m,i)=>i).filter(i=>i%2===ai);let m=-1;own.forEach(i=>{if(i<=b)m=i});let prevPose,cur,k=1;
        if(b>=12){cur=MAC[own[own.length-1]];prevPose=MAC[own[own.length-2]];k=1}
        else if(m<0){cur=cyc?MAC[own[own.length-1]]:null;prevPose=null}
        else{cur=MAC[m];const pi=own.indexOf(m);prevPose=pi>0?MAC[own[pi-1]]:(cyc?MAC[own[own.length-1]]:null);k=m===b?sm(u/.42):1}
        if(cur)apply(arm,{prev:prevPose,cur},k)});
      const beat=Math.sin(PI*tb);pel.position.y=.95-.025*Math.abs(beat);legs.forEach((l,i)=>{l.k.rotation.x=.12+.1*Math.max(0,i?beat:-beat)});
      if(b>=12&&b<15){const w_=tb*PI;pel.rotation.z=.16*Math.sin(w_);pel.rotation.x=.08*Math.cos(w_);sp.rotation.z=-.14*Math.sin(w_);hg.rotation.z=.08*Math.sin(w_)}else{pel.rotation.z=.05*Math.sin(PI*tb);hg.rotation.z=.04*Math.sin(PI*tb)}
      let turn=cyc*PI/2;if(b===15){turn+=sm(u)*PI/2;body.position.y=.8+.22*Math.sin(PI*u);legs.forEach(l=>{l.h.rotation.x=-.5*Math.sin(PI*u);l.k.rotation.x=1*Math.sin(PI*u)})}
      body.rotation.y=-turn;return b}
const DANSEB=9.3/16; /* AS4 : saut + quart de tour toutes les 9,30 s (16 temps) */
const DR0={AR:ARM_R,AL:ARM_L,pel,sp,hg,legs,body};
function pose(t,dt,air){
  resetPose();let ex='normal';if(RIDE.on)return ridePose(t);if(SWIM.on&&!SWIM.bot/* BJ7 (v222) : on marche sur le fond */)return swimPose(t,spd>.3);
  const w=clamp(spd/1.7,0,1),r=clamp((spd-1.7)/2.5,0,1);
  phase+=dt*(5.5+3.5*r+5*clamp((spd-4.2)/4.2,0,1))*(w>.01?1:0)*(MVLOC.on&&MVLOC.f<-.3?-1:1);
  sp.scale.y=1+.01*Math.sin(t*1.8)*(1-w);hg.rotation.z=.04*Math.sin(t*.8)*(1-w);
  const one=act&&!act.loop?act:null,p=one?act.t/act.dur:0;
  if(w>.01&&!(one&&ACRO.has(one.id))){const Am=(.42+.43*r)*w,K=(.6+.8*r)*w;
    legs.forEach((l,i)=>{const q=phase+i*PI;l.h.rotation.x=-Am*Math.sin(q);l.k.rotation.x=.08*w+K*Math.max(0,Math.cos(q))});
    if(onStair)legs.forEach((l,i)=>{const q=phase+i*PI,up=Math.max(0,Math.sin(q+.4));l.h.rotation.x-=.75*up*w;l.k.rotation.x+=1.25*up*w;l.a.rotation.x=-.25*up*w});
    arms.forEach((a,i)=>{const q=phase+i*PI;a.sh.rotation.x=Am*.8*Math.sin(q);a.e.rotation.x=-.15-(.15+1.15*r)*w});
    ARM_R.sh.rotation.z=-.13-.2*r;ARM_L.sh.rotation.z=.13+.2*r;
    pel.position.y=.95+(.02+.04*r)*w*Math.abs(Math.cos(phase))-.04*r;pel.rotation.y=.08*w*Math.sin(phase);sp.rotation.y=-.12*w*Math.sin(phase);
    sp.rotation.x=.22*r;hg.rotation.x=-.13*r;
    /* Y1 : pas chassés de côté (volley) */if(MVLOC.on){const sd=clamp(Math.abs(MVLOC.s)*1.3-.3,0,1);if(sd>0)legs.forEach((l,i)=>{const q=phase+i*PI;l.h.rotation.x*=1-sd*.75;l.h.rotation.z=(i?1:-1)*sd*.32*Math.max(0,Math.sin(q));l.k.rotation.x*=1-sd*.4});if(MVLOC.f<-.3){sp.rotation.x=-.06;hg.rotation.x=.05}}
  }else if(act&&act.loop){const id=act.id;
    if(id==='salut'){ARM_L.sh.rotation.z=2.1;ARM_L.sh.rotation.x=-.2;ARM_L.e.rotation.set(0,0,.5+.45*Math.sin(t*9));hg.rotation.z=-.12;pel.rotation.z=-.04;ex='happy'}
    else if(id==='pose'){ARM_R.sh.rotation.set(-1.25,0,-.35);ARM_R.e.rotation.set(-1.9,0,0);ARM_L.sh.rotation.set(.15,0,.85);ARM_L.e.rotation.set(0,0,-1.9);
      pel.rotation.z=.07;sp.rotation.z=-.1;hg.rotation.set(-.05,.15,.15);legs[0].k.rotation.x=.2;legs[0].h.rotation.set(-.12,0,.05);ex='wink'}
    else if(id==='danse'){const b=danseApply(DR0,act.t/DANSEB);ex=b%4===3?'wink':'happy'}
    /* AU12 : moonwalk (on glisse en arrière, une jambe après l'autre) */
    else if(id==='moonwalk'){const T=.9,tt=act.t,i=Math.floor(tt/T)%2,u=(tt%T)/T;
      legs.forEach((l,j)=>{if(j===i){l.h.rotation.x=lerp(-.3,.35,u);l.k.rotation.x=.05;l.a.rotation.x=0}else{l.h.rotation.x=-.12;l.k.rotation.x=.75;l.a.rotation.x=.55}});
      pel.position.y=.93;sp.rotation.x=.1;hg.rotation.x=-.08;hg.rotation.y=.12*Math.sin(tt*1.2);
      arms.forEach((a,j)=>{a.sh.rotation.set(.25*Math.sin(PI*tt/T+j*PI),0,a.s*-.18);a.e.rotation.set(-1.15,0,0)});
      if(AREA==='out'||inRoom){pl.position.x-=Math.sin(yaw)*.75*dt;pl.position.z-=Math.cos(yaw)*.75*dt;collide(pl.position,.28,AREA)}ex=Math.sin(tt*.7)>.7?'wink':'happy'}
    /* AU12 : danse scuba : une main pince le nez, l'autre en l'air, on « plonge » en pliant les genoux puis on remonte */
    else if(id==='scuba'){const tt=act.t,k=(1-Math.cos(TAU*tt/3))/2,w=Math.sin(tt*7);
      body.position.y=.8-.17*k;/* v190 : descente = vraie hauteur perdue par les jambes pliées (avant .34 : pieds dans le sol) */legs.forEach(l=>{l.h.rotation.x=-.85*k;l.k.rotation.x=1.55*k;l.a.rotation.x=-.4*k});
      ARM_R.sh.rotation.set(-1.35,0,-.2);ARM_R.e.rotation.set(-2.25,0,0);ARM_L.sh.rotation.set(-.15,0,2.55+.25*w);ARM_L.e.rotation.set(0,0,.3*w);
      pel.rotation.z=.12*w;sp.rotation.z=-.08*w;hg.rotation.set(.12,0,.06*w);ex=k>.6?'blink':'happy'}
    /* v230 : on chante (micro devant la bouche tout le long, l'autre bras bouge en rythme, on se balance) */
    else if(id==='sing'){const tt=act.t,h_=heldItem();if(!h_||h_.u!=='sing'||Date.now()-(act.st||0)>CHANTDUR*1000){act=null}else{const w=Math.sin(tt*PI*1.6),w2=Math.sin(tt*.55);
      ARM_R.sh.rotation.set(-.6,0,.3);ARM_R.e.rotation.set(-2.1,0,0);hg.rotation.set(-.2+.05*Math.abs(w),.12*w2,.05*w);
      ARM_L.sh.rotation.set(-.5-.45*Math.max(0,w2),0,.5+.55*(.5+.5*Math.sin(tt*1.1)));ARM_L.e.rotation.set(-.4-.3*Math.max(0,w2),0,0);
      pel.rotation.z=.05*w;sp.rotation.z=-.04*w;legs[1].k.rotation.x=.14+.12*Math.max(0,w);ex=Math.sin(tt*.4)>.85?'blink':'happy';
      if((act.nt=(act.nt||0)-dt)<=0){act.nt=1.6;try{h_.x(EQ.main.g)}catch(e){}}}}
    else if(id==='assise'){body.position.y=FLOORY;legs.forEach((l,i)=>{l.h.rotation.set(-1.5,0,(i?1:-1)*.12);l.k.rotation.x=.12+.05*Math.sin(t+i)});
      sp.rotation.x=-.04;arms.forEach(a=>{a.sh.rotation.set(-.35,0,0);a.e.rotation.set(-.7,0,0);a.hd.rotation.set(.25,0,0)});hg.rotation.z=.08*Math.sin(t*.7);if(Math.sin(t*.5)>.6)ex='happy'}
  }else{pel.rotation.z=.03;sp.rotation.z=-.03;legs[1].k.rotation.x=.14;legs[1].h.rotation.x=-.06;pel.position.y=.947}
  /* carrying a prop */
  if(carried&&!(one&&ACRO.has(one.id))&&!(one&&one.id==='lancer')){arms.forEach(a=>{a.sh.rotation.set(-1.18,0,a.s*.17);a.e.rotation.set(-.32,0,0);a.hd.rotation.set(0,0,-a.s*.5)})}
  /* held item rest */
  const it=heldItem();
  if(it&&!carried&&!one&&!useHold&&!aiming&&!(act&&act.loop&&act.id!=='assise')){ARM_R.sh.rotation.x*=.4;ARM_R.e.rotation.x=-.9}
  if(useHold&&!one){
    if(useHold==='umbrella'){ARM_R.sh.rotation.set(-.35,0,.2);ARM_R.e.rotation.set(-1.25,0,0)}
    else if(useHold==='read'){arms.forEach(a=>{a.sh.rotation.set(-.85,0,-a.s*.3);a.e.rotation.set(-1.1,0,0)});hg.rotation.x=.28}
    else if(useHold==='raise'){ARM_R.sh.rotation.set(-2.2,0,.1);ARM_R.e.rotation.set(-.4,0,0);hg.rotation.x=-.25;ex='o'}
    else if(useHold==='hug'){arms.forEach(a=>{a.sh.rotation.set(-.8,0,-a.s*.55);a.e.rotation.set(-1.9,0,0)});hg.rotation.z=.15;ex='happy'}}
  /* one-shot actions */
  if(one&&FARMPOSE[one.id])ex=FARMPOSE[one.id](p,t,one);
  if(one){const id=one.id;const k=sm(p/.15)*(1-sm((p-.85)/.15));
    if(id==='roulade'){legs.forEach(l=>{l.h.rotation.x=-2.0*k;l.k.rotation.x=2.3*k});sp.rotation.x=.7*k;hg.rotation.x=.4*k;arms.forEach(a=>{a.sh.rotation.set(-1.2*k,0,-a.s*.1);a.e.rotation.set(-1.2*k,0,0)});
      body.rotation.x=sm(p)*TAU;body.position.y=lerp(.8,.4,k);ex='blink'}
    else if(id==='roue'){body.rotation.z=-sm(p)*TAU;body.position.y=.8+.3*Math.sin(PI*p);ARM_L.sh.rotation.z=2.9*k+.13;ARM_R.sh.rotation.z=-2.9*k-.13;arms.forEach(a=>a.e.rotation.x=0);
      legs[0].h.rotation.z=-.55*k;legs[1].h.rotation.z=.55*k;ex='happy'}
    else if(id==='salto'){const q=Math.sin(PI*clamp(p,0,1));body.rotation.x=-sm(p)*TAU;legs.forEach(l=>{l.h.rotation.x=-1.7*q;l.k.rotation.x=2.1*q});sp.rotation.x=.4*q;arms.forEach(a=>{a.sh.rotation.set(-1.1*q,0,-a.s*.2);a.e.rotation.x=-1.1*q});ex='happy'}
    else if(id==='lancer'){const u=p<.4?p/.4:1-(p-.4)/.6;arms.forEach(a=>{a.sh.rotation.set(p<.4?lerp(-1,-2.8,u):lerp(-1.1,-2.8,u),0,-a.s*.2);a.e.rotation.set(-.7*u,0,0)});sp.rotation.x=p<.4?-.2*u:.25*(1-u);
      if(p>=.42&&!one.fired){one.fired=1;throwProp(new V3(Math.sin(yaw),0,Math.cos(yaw)),1)}}
    else if(id==='swing'){const a=p<.35?sm(p/.35):1-sm((p-.35)/.65);ARM_R.sh.rotation.set(p<.35?lerp(-.3,-2.6,a):lerp(-.4,-2.6,a),0,p<.35?-.3*a:lerp(.5,-.3,a));ARM_R.e.rotation.set(-.3,0,0);sp.rotation.y=p<.35?.35*a:lerp(-.45,.35,a);
      const g=EQ.main&&EQ.main.g;if(g&&p>.3&&p<.7){g.getWorldPosition(tipV);const d=new V3(0,.45,0).applyQuaternion(g.getWorldQuaternion(new THREE.Quaternion()));tipV.add(d);PA.emit(tipV.x,tipV.y,tipV.z,0,0,0,{c:0xdff6ff,s:.09,life:.25,h:1})}}
    else if(id==='cast'){const a=sm(p/.35)*(1-sm((p-.75)/.25));ARM_R.sh.rotation.set(-2.1*a-.1,0,.1);ARM_R.e.rotation.set(-.3,0,0);ex='happy';if(p>.45&&!one.fired){one.fired=1;it&&it.x&&it.x(EQ.main.g)}}
    else if(id==='eat'||id==='drink'||id==='blow'){const a=sm(p/.25)*(1-sm((p-.8)/.2));ARM_R.sh.rotation.set(-.55*a,0,.28*a-.13*(1-a));ARM_R.e.rotation.set(-.15-2.25*a,0,0);hg.rotation.x=id==='drink'?-.2*a:0;
      ex=p<.6?'o':'happy';if(id==='blow'&&p>.5&&!one.fired){one.fired=1;it&&it.x&&it.x(EQ.main.g)}}
    else if(id==='fan'){ARM_R.sh.rotation.set(-.6,0,.25);ARM_R.e.rotation.set(-1.5,0,.45*Math.sin(t*16));hg.rotation.z=.1;ex='happy'}
    else if(id==='offer'){const a=sm(p/.3)*(1-sm((p-.8)/.2));arms.forEach(q=>{q.sh.rotation.set(-1.3*a,0,-q.s*.15);q.e.rotation.set(-.2,0,0)});sp.rotation.x=.25*a;ex='happy';if(p>.3&&!one.fired){one.fired=1;it&&it.x&&it.x(EQ.main.g)}}
    else if(id==='photo'){const a=sm(p/.25)*(1-sm((p-.8)/.2));arms.forEach(q=>{q.sh.rotation.set(-1.25*a,0,-q.s*.4*a);q.e.rotation.set(-1.5*a,0,0)});ex=p<.5?'focus':'happy';if(p>.5&&!one.fired){one.fired=1;it&&it.x&&it.x(EQ.main.g)}}
    else if(id==='sing'){ARM_R.sh.rotation.set(-.6,0,.3);ARM_R.e.rotation.set(-2.1,0,0);ARM_L.sh.rotation.z=.5+.7*sm(p/.3);hg.rotation.x=-.2;ex='happy';
      if(p>.2&&one.fired<1){one.fired=1;it.x(EQ.main.g)}if(p>.65&&one.fired<2){one.fired=2;it.x(EQ.main.g)}}
    else if(id==='dab'){const a=sm(p/.16)*(1-sm((p-.82)/.18));
      ARM_L.sh.rotation.set(-1.4*a,-.3*a,1.05*a+.13*(1-a));ARM_L.e.rotation.set(-2.25*a-.15*(1-a),0,0);
      ARM_R.sh.rotation.set(-.3*a,0,-2.3*a-.13*(1-a));ARM_R.e.rotation.set(-.15*(1-a),0,0);
      hg.rotation.set(.6*a,.75*a,-.2*a);sp.rotation.set(.15*a,.15*a,-.12*a);pel.rotation.z=.04*a;legs[0].k.rotation.x=.2*a;legs[0].h.rotation.z=-.12*a;
      ex=p>.15&&p<.82?'blink':'happy';if(p>.18&&!one.fired){one.fired=1;const v=new V3();wp(ARM_R.hd,v);PA.burst(v.x,v.y,v.z,26,1.6,{c:()=>hueC(Math.random()),s:.07,life:.8,h:1,dr:2});popText('DAB !',v)}}
    else if(id==='let'){const a=sm(p/.3);ARM_R.sh.rotation.set(-2.3*a,0,.1);ARM_R.e.rotation.set(-.2,0,0);hg.rotation.x=-.3*a;ex='happy';if(p>.35&&!one.fired){one.fired=1;releaseBalloon()}}
  }
  if((air||typeof ANTR!=='undefined'&&ANTR.a||typeof DGR!=='undefined'&&DGR.on/* AV : à cheval sur un compagnon spécial (dragons.js) */)&&!(one&&one.id==='salto')&&typeof flyPose==='function'&&flyPose(dt,w,r)){ex='happy'}
  else if(air&&!(one&&one.id==='salto')){const u=clamp(.5+vy/8.6,0,1);legs[0].h.rotation.x=-.9*u;legs[0].k.rotation.x=1.4*u;legs[1].h.rotation.x=-.2*u;legs[1].k.rotation.x=.8*u;
    if(!carried&&!aiming){ARM_R.sh.rotation.z=-.13-2.2*u;ARM_L.sh.rotation.z=.13+2.2*u}ex='happy'}
  if(aiming&&BOOTH.on){RIFLE.position.set(-.085,.27,.13);RIFLE.rotation.set(-aimP-kick*.06,.04,0);ARM_R.sh.rotation.set(-.75-aimP*.7,0,.5);ARM_R.e.rotation.set(-1.45,0,0);ARM_L.sh.rotation.set(-(PI/2+aimP)+.3,0,-.6);ARM_L.e.rotation.set(-.35,0,0);hg.rotation.set(-aimP*.5+.12,-.2,-.12);ex='focus'}
  else if(aiming){ARM_R.sh.rotation.set(-(PI/2+aimP)-kick*.18,0,.14);ARM_R.e.rotation.set(0,0,0);ARM_L.sh.rotation.set(-(PI/2+aimP)+.2,0,-.55);ARM_L.e.rotation.set(-.7,0,0);
    hg.rotation.x=-aimP*.5;sp.rotation.y=.12;ex='focus'}
  if(ACCRO.on)ex=accroPose(ex);
  return ex}

/* ---- start ---- */
applyOutfit(0);applyHair(0);face('normal');buildPet(0,0);
let last=performance.now()/1000,uiKey='',ctxKey='',ctxFns=[];
['ctxA','ctxB'].forEach((id,i)=>$(id).addEventListener('click',()=>{const f=ctxFns[i];ctxKey='\u0001';/* v196 (AX1) : forcer la mise à jour, même si plus aucune action (le bouton restait affiché) */if(f)f()}));
function gameEnd(title,sub,again){$('geT').textContent=title;$('geS').textContent=sub;$('gameEnd').hidden=false;$('geA').onclick=()=>{$('gameEnd').hidden=true;again()};$('geQ').onclick=()=>{$('gameEnd').hidden=true}}
/* O6/O12 : bâtiments où la caméra reste dedans quand on y est (écurie, étable) : {x0,x1,z0,z1} */const CAMBOX=[];
function camBoxClamp(){if(inRoom)return;const q=pl.position;for(const b of CAMBOX){if(q.x<b.x0||q.x>b.x1||q.z<b.z0||q.z>b.z1||q.y>(b.h||3.4))continue;/* AD7 : en vol au-dessus, caméra libre */const m=.4,dx=C.position.x-camT.x,dz=C.position.z-camT.z;let t=1;
  if(dx>1e-4)t=Math.min(t,(b.x1-m-camT.x)/dx);else if(dx<-1e-4)t=Math.min(t,(b.x0+m-camT.x)/dx);if(dz>1e-4)t=Math.min(t,(b.z1-m-camT.z)/dz);else if(dz<-1e-4)t=Math.min(t,(b.z0+m-camT.z)/dz);
  t=Math.max(.15,t);if(t<1){const dy=C.position.y-camT.y;C.position.set(camT.x+dx*t,camT.y+dy*Math.max(t,.6),camT.z+dz*t)}return}}
const sw2=new THREE.Vector2(),swv=new THREE.Vector2(),vel=new V3(),camT=new V3(),stx={spd:0,air:false,useHold:null,boost:1};
function loop(now){try{loopIn(now)}catch(e){if(window.__rep)__rep((e&&e.message)+' — '+((e&&e.stack)||'').split('\n')[1]);try{R.render(S,C)}catch(_){}requestAnimationFrame(loop)}}
function loopIn(now){
  const t=now/1000,dt=Math.min(.05,t-last);last=t;U.uTime.value=t;jumped=jumped||false;
  /* input + movement */
  let ix=jx+((keys.KeyD||keys.ArrowRight)?1:0)-((keys.KeyA||keys.ArrowLeft)?1:0);
  let iy=jy+((keys.KeyW||keys.ArrowUp)?1:0)-((keys.KeyS||keys.ArrowDown)?1:0);
  const mag=Math.min(1,Math.hypot(ix,iy)),one=act&&!act.loop?act:null,acro=one&&ACRO.has(one.id);
  /* v142 : au clavier (flèches, ZQSD/WASD), on court par défaut (comme le joystick poussé à fond) ; Maj enfoncée = marcher */
  const kbMove=Math.hypot(jx,jy)<.05&&Math.hypot(ix,iy)>.08,shift_=keys.ShiftLeft||keys.ShiftRight;
  const running=!aiming&&(kbMove?!(shift_||CAPS):(shift_||Math.hypot(jx,jy)>.8));
  if(RIDE.on){rideTick(dt,t,ix,iy,mag,running);spd=0;vel.set(0,0,0)}
  const sitting=act&&act.id==='assise';
  const target=RIDE.on||FAIRLOCK?0:ACCRO.on?ACCRO.wspd:mag>.08&&!acro&&!(one&&(one.id==='lancer'||one.lock))?(aiming?1.4:SWIM.on?(running?2.8:1.8):running?8.4*SPEEDMUL:1.7*SPEEDMUL)*mag*(aloftNow()?2:1):0;/* Y5 : course 2× plus rapide (4,2 → 8,4) ; Z2 : en vol, 2× plus vite */
  spd+=(target-spd)*Math.min(1,dt*8);
  const prevYaw=yaw;const flk=FACELOCK&&!RIDE.on&&!SWIM.on&&!aiming&&!ACCRO.on?FACELOCK():null;MVLOC.on=flk!=null;
  const fx_=-Math.sin(cy),fz=-Math.cos(cy),rx=Math.cos(cy),rz=-Math.sin(cy);
  let mvx=0,mvz=0;
  if(mag>.08&&!acro&&!ACCRO.on&&!RIDE.on&&!FAIRLOCK&&!(one&&one.lock)){mvx=fx_*iy+rx*ix;mvz=fz*iy+rz*ix;const L_=Math.hypot(mvx,mvz)||1;mvx/=L_;mvz/=L_;
    if(act&&act.loop)act=null;if(useHold==='read'||useHold==='hug')useHold=null;
    LMV.x=mvx;LMV.z=mvz;if(!aiming&&flk==null){const ty=Math.atan2(mvx,mvz);let d=ty-yaw;d=Math.atan2(Math.sin(d),Math.cos(d));yaw+=d*Math.min(1,dt*10);if(!drag)cy+=Math.atan2(Math.sin(yaw+PI-cy),Math.cos(yaw+PI-cy))*dt*.9}}
  if(flk!=null){let d=flk-yaw;d=Math.atan2(Math.sin(d),Math.cos(d));yaw+=d*Math.min(1,dt*10);if(!drag)cy+=Math.atan2(Math.sin(yaw+PI-cy),Math.cos(yaw+PI-cy))*Math.min(1,dt*3);
    /* pas en avant / en arrière / de côté sans tourner ; à reculons un peu moins vite */const f_=LMV.x*Math.sin(yaw)+LMV.z*Math.cos(yaw),s_=LMV.x*Math.cos(yaw)-LMV.z*Math.sin(yaw);MVLOC.f=f_;MVLOC.s=s_;const bk=f_<-.3?.6:1;vel.set(LMV.x*spd*bk,0,LMV.z*spd*bk)}
  else if(aiming){const sk_=1-Math.exp(-dt*20);cy+=(cyT-cy)*sk_;aimP+=(aimPT-aimP)*sk_;yaw=cy+PI;vel.set(mvx*spd,0,mvz*spd);if(BOOTH.on){vel.set(0,0,0);const p=boothFront();pl.position.set(p.x,0,p.z)}}else vel.set(Math.sin(yaw)*spd,0,Math.cos(yaw)*spd);
  if(one){one.t+=dt;const p=one.t/one.dur;
    if(one.id==='roulade')vel.set(Math.sin(yaw),0,Math.cos(yaw)).multiplyScalar(3.4*Math.sin(PI*clamp(p,0,1)));
    else if(one.id==='roue')vel.set(Math.cos(yaw),0,-Math.sin(yaw)).multiplyScalar(2.4*Math.sin(PI*clamp(p,0,1)));
    if(one.t>=one.dur){if(one.done)one.done();act=null}}
  else if(act)act.t+=dt;
  /* AH2 bis (v165) : un pas de plus de 15 cm d'un coup (course à 8,4 m/s sur un téléphone à moins de 30 images/s) faisait passer
     le centre de Nova de l'autre côté d'un mur fin, d'une clôture ou d'une haie : on découpe le pas et on vérifie les obstacles à chaque morceau */
  const _mv=!ACCRO.on&&!RIDE.on,_cl=!BOOTH.on&&!ACCRO.on&&!RIDE.on,_ns=_mv&&_cl?Math.min(8,Math.ceil(Math.hypot(vel.x,vel.z)*dt/.15)||1):1;
  for(let _k=0;_k<_ns;_k++){
  if(_mv)pl.position.addScaledVector(vel,dt/_ns);
  if(AREA==='out'&&!RIDE.on){/* BC6 (v212) : en vol ou à la nage, au-dessus de la mer, on va jusqu'aux bouées (SEAL, mer.js) */const _sea=typeof SEAL!=='undefined'&&pl.position.x>150&&(SWIM.on||pl.position.y>groundNow+1),_bx=_sea?SEAL.x1-2:BOUND,_bz=_sea?SEAL.z-2:BOUND;pl.position.x=clamp(pl.position.x,-BOUND,_bx);pl.position.z=clamp(pl.position.z,-_bz,_bz)}if(_cl)collide(pl.position,.28,AREA)}
  onStair=0;let gy=0;if(FRIDE.on==='dive')gy=-9;/* J6 : pendant le plongeon, pas de sol : on entre dans l'eau */else if(inRoom)gy=heightAt(inRoom.room,pl.position.x,pl.position.z,pl.position.y);else if(AREA==='out'&&!RIDE.on&&!ACCRO.on&&FRIDE.on!=='dive'&&!(pl.position.y>1.2&&!SWIM.on)/* en vol au-dessus de l'eau : on ne nage pas */&&(inPool(pl.position.x,pl.position.z)||(typeof inSea==='function'&&inSea(pl.position.x,pl.position.z))||(typeof inLake==='function'&&inLake(pl.position.x,pl.position.z)))){if(!SWIM.on){SWIM.on=true;PN.burst(pl.position.x,PL0.y+.2,pl.position.z,30,2.2,{c:0xffffff,s:.09,life:.7,g:5});act=null;if(carried)throwProp(new V3(0,0,0),.1)}gy=swimGround(spd>.3,dt)}else if(SWIM.on){SWIM.on=false;SWIM.under=0;swimLvl=-1.05}
  if(AREA==='out'&&!inRoom&&!RIDE.on&&!ACCRO.on&&!SWIM.on&&FRIDE.on!=='dive'&&typeof outH==='function'){gy=Math.max(gy,outH(pl.position.x,pl.position.z));/* U1 : toits en vol (vol.js) */if(typeof roofH==='function')gy=Math.max(gy,roofH(pl.position.x,pl.position.z,pl.position.y))}
  /* W2 : au bord du lac, on marche sur le fond qui descend */if(AREA==='out'&&!inRoom&&!RIDE.on&&!SWIM.on&&!FRIDE.on&&gy<.05&&typeof lakeBed==='function'){const b=lakeBed(pl.position.x,pl.position.z);if(b!==null)gy=b}
  groundNow=gy;
  if(!ACCRO.on&&!RIDE.on){vy-=12*dt;let ny=pl.position.y+vy*dt;if(ny<=gy||(vy<=0&&ny-gy<.35&&!SWIM.on)||SWIM.on){ny=SWIM.on?lerp(pl.position.y,gy,Math.min(1,dt*6)):gy;vy=Math.max(vy,0)}pl.position.y=ny}
  const air=!ACCRO.on&&!RIDE.on&&!SWIM.on&&!FAIRLOCK&&pl.position.y>gy+.001;pl.rotation.y=yaw;const angV=(yaw-prevYaw)/Math.max(dt,1e-3);
  kick=Math.max(0,kick-dt*6);
  let ex=pose(t,dt,air);
  /* hair spring */
  const tx=clamp(-angV*.035,-.25,.25)+.012*Math.sin(t*1.3),tz=-Math.min(1.3,Math.hypot(vel.x,vel.z)/4.2)*.22-clamp(vy*.03,-.12,.12)+.01*Math.sin(t*1.7)+(act&&ACRO.has(act.id)?-.15:0);
  swv.x+=((tx-sw2.x)*55-swv.x*7)*dt;swv.y+=((tz-sw2.y)*55-swv.y*7)*dt;sw2.addScaledVector(swv,dt);U.uSway.value.copy(sw2);U.uSway2.value.set(-sw2.x*.8,sw2.y);
  if(t>nextBlink){if(ex==='normal')ex='blink';if(t>nextBlink+.13)nextBlink=t+2.2+Math.random()*2.5}
  face(ex);
  /* effects */
  stx.spd=RIDE.on?RIDE.spd:Math.hypot(vel.x,vel.z);stx.air=air;stx.useHold=useHold;
  OF.fx.forEach(f=>f(dt,t,stx));HR.fx.forEach(f=>f(dt,t,stx));SLOTS.forEach(s=>{const e=EQ[s];if(e&&ACC[e.i].f)ACC[e.i].f(e.g,dt,t,stx)});
  if(balloonBack>0){balloonBack-=dt;if(balloonBack<=0){const g=EQ.main&&EQ.main.g,bo=g&&g.getObjectByName('bo');if(bo)bo.visible=true}}
  floaters.slice().forEach(f=>f(dt,t));
  updateProps(dt);updateGallery(dt,t);boothUpdate(dt,t);
  updatePet(dt,t,{pos:pl.position,yaw,spd:stx.spd,act:act?act.id:(aiming?'assise':null),jumped});if(pet&&!pet.fly)collide(pet.root.position,.2,AREA);VILLAGE.anim.forEach(f=>f(t));if(typeof housingTick==='function')housingTick(dt,t);accroTick(dt,t);farmTick(dt,t);if(typeof fairTick==='function')fairTick(dt,t);poolTick(dt,t);stableTick(dt,t);effTick(t);jumped=false;
  PA.update(dt,t);PN.update(dt,t);
  /* camera */
  if(FAIRCAM)FAIRCAM(dt,t);
  else if(aiming){const head=new V3(pl.position.x,pl.position.y+1.48,pl.position.z),rv=new V3(-Math.cos(yaw),0,Math.sin(yaw)),f=new V3(Math.sin(yaw)*Math.cos(aimP),Math.sin(aimP),Math.cos(yaw)*Math.cos(aimP));
    if(BOOTH.on)C.position.copy(head).addScaledVector(rv,C.aspect<.8?.6:.32).addScaledVector(f,C.aspect<.8?-3.3:-2.3).add(new V3(0,C.aspect<.8?.45:.3,0));else C.position.copy(head).addScaledVector(rv,C.aspect<.8?.42:.62).addScaledVector(f,C.aspect<.8?-1.9:-1.7).add(new V3(0,.16+kick*.01,0));C.lookAt(C.position.clone().add(f));updateScore()}
  else{const _g0=Math.max(0,groundNow),ty=(ACCRO.on||inRoom||RIDE.on||effOn('vol')||camUnder()?pl.position.y:_g0+(pl.position.y-_g0)*.6)/* T2 : en vol, la caméra suit toute la hauteur ; sur un toit, elle suit le toit */+(sitting?.7:RIDE.on?1.5:1.15)*(pl.scale.x>1.02||pl.scale.x<.98?pl.scale.x:1);/* v142 : la caméra suit exactement le joueur à l'horizontale (avant, elle le rattrapait avec un retard qui changeait selon
       la fluidité de l'image : à grande vitesse — course, vol — le personnage semblait « sauter » d'avant en arrière) ;
       la hauteur reste adoucie */camT.x=pl.position.x;camT.z=pl.position.z;camT.y+=(ty-camT.y)*(1-Math.exp(-Math.max(0,dt)*(act&&ACRO.has(act.id)?6:14)));
    {const cdk=cd*(pl.scale.x>1.02?pl.scale.x:pl.scale.x<.98?Math.max(.32,pl.scale.x*1.5):1);/* Q4 : tout petit, caméra plus proche */C.position.set(camT.x+Math.sin(cy)*Math.cos(cp)*cdk,camT.y+Math.sin(cp)*cdk,camT.z+Math.cos(cy)*Math.cos(cp)*cdk);camBoxClamp()}{const my=camMinY();if(C.position.y<my)C.position.y=my}C.lookAt(camT)}
  {const tf=FAIRCAM&&FAIRCAM.fov?FAIRCAM.fov():aiming?(BOOTH.on?(C.aspect<.8?60:40):34):baseFov;if(Math.abs(C.fov-tf)>.05){C.fov+=(tf-C.fov)*Math.min(1,dt*8);C.updateProjectionMatrix()}}
  C.updateMatrixWorld();sky.position.copy(C.position);
  U.uL.value.copy(CL).applyAxisAngle(new V3(0,1,0),cy*.6).transformDirection(C.matrixWorldInverse);
  sun.position.copy(pl.position).addScaledVector(SUN,12);sun.target.position.copy(pl.position);
  if(aiming){C.updateMatrixWorld();const d=new V3();C.getWorldDirection(d);ray.set(C.position,d);ray.far=60;
    const h=ray.intersectObjects(SHOOT,false).find(h=>{const u=h.object.userData;return !(u.prop&&u.prop.held)&&!(u.word&&!u.word.alive)&&!(u.balloon&&u.balloon.userData.dead>0)});
    const near_=assist(d)!==d;cross.classList.toggle('hot',!!(h&&(h.object.userData.target||h.object.userData.balloon||h.object.userData.can||h.object.userData.word))||near_);
    const g=BOOTH.on?RIFLE:EQ.main&&EQ.main.g,mz=g&&g.getObjectByName('muzzle');
    if(h&&mz){laserDot.position.copy(h.point);laserDot.visible=true;const a=new V3();wp(mz,a);laserGeo.attributes.position.array.set([a.x,a.y,a.z,h.point.x,h.point.y,h.point.z]);laserGeo.attributes.position.needsUpdate=true;laserLine.visible=true}else{laserDot.visible=false;laserLine.visible=false}}
  {let L_=[];CTXP.forEach(f=>{try{L_.push(...f())}catch(e){}});/* X6 : en vol, on ne propose plus ce qui est au sol (seulement les actions marquées air:1) */if(aloftNow())L_=L_.filter(c=>c.air);L_.sort((a,b)=>b.prio-a.prio);const k=L_.slice(0,2).map(c=>c.label).join('|');ctxFns=L_.slice(0,2).map(c=>c.fn);
    if(k!==ctxKey){ctxKey=k;['ctxA','ctxB'].forEach((id,i)=>{const b=$(id);b.hidden=!L_[i]||aiming||!!FAIRCAM;if(L_[i])b.textContent=L_[i].label})}}
  /* context buttons */
  if(!aiming&&!FAIRCAM){const it=heldItem();const near=!carried&&!aloftNow()&&nearestProp(pl.position);
    const uLab=it?(HOLD.has(it.u)&&useHold===it.u?'Arrêter':USEL[it.u]):'';const tLab=carried?'Lancer':near?'Prendre':'';const k=uLab+'|'+tLab;
    if(k!==uiKey){uiKey=k;const ub=$('useBtn'),tb=$('takeBtn');ub.hidden=!uLab;ub.textContent=uLab;tb.hidden=!tLab;tb.textContent=tLab}}
  R.render(S,C);requestAnimationFrame(loop)}
camT.set(pl.position.x,1.15,pl.position.z);
/* NOVA_LATE : jeu chargé après la connexion (compte.js) : on attend que tous les fichiers soient là (évènement « load » relancé) */
if(document.readyState==='complete'&&!window.NOVA_LATE)requestAnimationFrame(loop);else addEventListener('load',()=>requestAnimationFrame(loop),{once:true});
/* AU12 : le bouton « Danse » ouvre le choix de la danse (Macarena = la danse d'origine) ; re-cliquer pendant une danse l'arrête */
const DANSES=[['danse','💃 Macarena'],['moonwalk','🕺 Moonwalk'],['scuba','🤿 Danse scuba']];
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-m="danse"]');if(!b)return;e.stopPropagation();e.preventDefault();$('moves').hidden=true;$('movesBtn').setAttribute('aria-expanded','false');
  if(act&&act.loop&&DANSES.some(d=>d[0]===act.id)){act=null;return}if(typeof m2Open!=='function'){startAct('danse');return}
  m2Open('Quelle danse ?','<div style="display:flex;flex-wrap:wrap;gap:8px">'+DANSES.map(([k,n])=>`<button class="go" data-d="${k}">${n}</button>`).join('')+'</div>',ds=>{if(!ds.d)return;m2Close();act=null;startAct(ds.d)})},true);
/* v217 (BE1) : sous l'eau dans la mer, la caméra suit Nova sous la surface (fondmarin.js remplace ces deux fonctions) */
function camUnder(){return false}
function camMinY(){return .2}
