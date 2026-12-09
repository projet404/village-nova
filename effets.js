'use strict';
/* ===== L8 : tout ce qu'on mange ou boit a un effet, toujours écrit sous le produit (menus des kiosques, étals du marché, épicerie, crêperie, sac).
   Nouveaux effets : vol (on plane et on peut re-sauter en l'air), pet (prouts !), géant, tout petit. Les anciens : vitesse, saut, x2, pousse, etoiles (farm.js). ===== */
Object.assign(EFFN,{vol:'Vol',pet:'Prouts',geant:'Géant',mini:'Tout petit'});
const FXTXT={vitesse:'⚡ court plus vite',saut:'🦘 saute plus haut',x2:'✖️2 points doublés',pousse:'🌱 potager 2× plus rapide',etoiles:'✨ paillettes',vol:'🪽 fait voler',pet:'💨 fait péter',geant:'🦒 rend géant',mini:'🐭 rend tout petit'};
function fxTxt(k){return FXTXT[k]||''}
function fxTag(k){return k&&FXTXT[k]?`<small class="fx">Effet : ${FXTXT[k]}</small>`:''}
{const st=document.createElement('style');st.textContent='#snkMenu .l button b.nm{display:flex;flex-direction:column;align-items:flex-start;text-align:left;font-weight:800}small.fx{display:block;font-size:12px;font-weight:700;color:#8a4ad8;margin-top:2px;line-height:1.2}.card small.fx{text-align:center;font-size:11px}';document.head.appendChild(st)}
/* ---------- son de prout (synthèse, rien à télécharger) ---------- */
function prout(){const c=SFX.ctx;if(!c||SFX.muted)return;try{const t=c.currentTime+.01,d=.3+Math.random()*.45;const o=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter(),lfo=c.createOscillator(),lg=c.createGain();
  o.type='sawtooth';o.frequency.setValueAtTime(75+Math.random()*45,t);o.frequency.linearRampToValueAtTime(48+Math.random()*25,t+d);lfo.frequency.value=16+Math.random()*16;lg.gain.value=22;lfo.connect(lg);lg.connect(o.frequency);
  f.type='lowpass';f.frequency.value=520;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.32,t+.03);g.gain.setValueAtTime(.26,t+d*.7);g.gain.linearRampToValueAtTime(0,t+d);
  o.connect(f);f.connect(g);g.connect(c.destination);o.start(t);lfo.start(t);o.stop(t+d+.05);lfo.stop(t+d+.05)}catch(_){}}
/* ---------- voler : on retombe tout doucement, et on peut re-sauter en l'air (battre des ailes) ---------- */
{const _j=doJump;doJump=function(){if(effOn('vol')&&!FAIRLOCK&&!RIDE.on&&!SWIM.on&&!(act&&!act.loop&&act.lock)&&pl.position.y>groundNow+.12){if(pl.position.y<groundNow+28)vy=Math.max(vy,3.8);jumped=true;try{SFX.play('whoosh')}catch(_){}
    const v=pl.position;PA.burst(v.x,v.y+.8,v.z,8,1,{c:0xffffff,s:.06,life:.6});return}return _j()}}
const FXS={t:0,nextPet:0,g0:0,m0:0,told:{}};
VILLAGE.anim.push(t=>{const dt=clamp(t-(FXS.t||t),0,.05);FXS.t=t;if(!dt)return;
  /* géant / tout petit : ça dure jusqu'au bouton « Taille normale » (plus de décompte) */
  ['geant','mini'].forEach(k=>{if(effOn(k)&&EFF[k]<1e9)EFF[k]=1e10});{const on=effOn('geant')||effOn('mini');if(SZB.hidden===on)SZB.hidden=!on}
  /* géant et tout petit ne vont pas ensemble : le dernier mangé gagne */
  const g=EFF.geant||0,m=EFF.mini||0;if(g>FXS.g0&&m>0)EFF.mini=0;else if(m>FXS.m0&&g>0)EFF.geant=0;FXS.g0=EFF.geant||0;FXS.m0=EFF.mini||0;
  ['vol','pet','geant','mini'].forEach(k=>{if(effOn(k)&&!FXS.told[k]){FXS.told[k]=1;toast({vol:'Tu peux voler ! Saute, puis saute encore en l’air pour monter.',pet:'Oh oh… ton ventre gargouille… 💨',geant:'Tu deviens GÉANT ! Bouton « Taille normale » pour revenir.',mini:'Tu rapetisses… tout petit ! Bouton « Taille normale » pour revenir.'}[k])}if(!effOn(k))FXS.told[k]=0});
  /* vol : on plane */
  if(effOn('vol')&&!RIDE.on&&!SWIM.on&&!FAIRLOCK&&pl.position.y>groundNow+.2){vy+=12*dt*.8;if(vy<-1.6)vy=-1.6;if(Math.random()<.25){const v=pl.position;PA.emit(v.x+rnd(-.4,.4),v.y+1,v.z+rnd(-.4,.4),0,-.3,0,{c:0xffffff,s:.05,life:.7,h:1})}}
  /* prouts : un petit nuage vert derrière, un son, et un petit saut */
  if(effOn('pet')&&AREA&&t>FXS.nextPet){FXS.nextPet=t+rnd(1.6,4);const v=pl.position,bx=v.x-Math.sin(yaw)*.35,bz=v.z-Math.cos(yaw)*.35,s=pl.scale.x;
    PN.burst(bx,v.y+.75*s,bz,14,.8,{c:0x9ad85a,s:.14*s,life:1.2,g:-.3});prout();if(!RIDE.on&&!SWIM.on&&!FAIRLOCK&&pl.position.y<=groundNow+.12&&!(act&&act.lock)){vy=Math.max(vy,2.2);jumped=true}}
  if(effOn('pet')===false)FXS.nextPet=Math.min(FXS.nextPet,t+1.2);
  /* géant / tout petit */
  const want=RIDE.on||FRIDE.on?1:effOn('geant')?(inRoom?1.2:8):effOn('mini')?.5:1,cur=pl.scale.x;if(Math.abs(want-cur)>.002){pl.scale.setScalar(lerp(cur,want,Math.min(1,dt*3)));if(Math.abs(want-cur)>.3&&Math.random()<.3){const v=pl.position;PA.emit(v.x+rnd(-.4,.4),v.y+rnd(0,1.5),v.z+rnd(-.4,.4),0,.4,0,{c:hueC(Math.random()),s:.06,life:.6,h:1})}}});

/* bouton « Taille normale » */
const SZB=document.createElement('button');SZB.className='rb ctx';SZB.id='sizeBtn';SZB.textContent='Taille normale';SZB.hidden=true;
$('acts').querySelector('.stack').prepend(SZB);
SZB.addEventListener('click',e=>{e.stopPropagation();EFF.geant=0;EFF.mini=0;FXS.g0=0;FXS.m0=0;SZB.hidden=true;toast('Tu reprends ta taille normale.');const v=pl.position;PA.burst(v.x,v.y+1,v.z,30,1.5,{c:()=>hueC(Math.random()),s:.07,life:.8,h:1})});
/* P3 : avec « saute plus haut » ou « fait voler », on passe par-dessus les obstacles bas (barrières, bancs, haies…).
   La hauteur de chaque obstacle est mesurée une seule fois, la première fois qu'on saute dessus (rayons vers le bas sur ce qui est dessiné).
   Obstacle invisible (rien sous le rayon) = jamais franchissable (bords du lac, limites…). */
{const RC=new THREE.Raycaster(),DN=new V3(0,-1,0),O_=new V3();
 const ok=m=>{if(!m.isMesh)return false;for(let q=m;q;q=q.parent){if(!q.visible||q===pl||(typeof pet!=='undefined'&&pet&&q===pet.root))return false;if(q===S)return true}return false};
 /* index des maillages visibles avec leur boîte (refait toutes les 20 s) : le rayon ne teste que ceux qui sont sous lui */
 let IX=null,IXt=-1e9;const M4=new THREE.Matrix4(),BB=new THREE.Box3(),C3=new V3();
 function meshIdx(){const now=performance.now();if(IX&&now-IXt<20000)return IX;IX=[];IXt=now;S.traverseVisible(m=>{if(!m.isMesh||!m.geometry)return;const g=m.geometry;
   if(m.isInstancedMesh){if(!g.boundingSphere)g.computeBoundingSphere();const b=new THREE.Box3();const r=g.boundingSphere.radius;
     for(let i=0;i<m.count;i++){m.getMatrixAt(i,M4);M4.premultiply(m.matrixWorld);C3.copy(g.boundingSphere.center).applyMatrix4(M4);const rr=r*M4.getMaxScaleOnAxis();b.expandByPoint(BB.min.set(C3.x-rr,C3.y-rr,C3.z-rr)).expandByPoint(BB.max.set(C3.x+rr,C3.y+rr,C3.z+rr))}
     if(!b.isEmpty())IX.push({m,b})}
   else{if(!g.boundingBox)g.computeBoundingBox();IX.push({m,b:g.boundingBox.clone().applyMatrix4(m.matrixWorld)})}});return IX}
 function colTop(o){const pts=[];if(o.t==='c'){pts.push([o.x,o.z]);for(let i=0;i<4;i++){const a=i*PI/2;pts.push([o.x+Math.cos(a)*o.r*.5,o.z+Math.sin(a)*o.r*.5])}}
  else for(const [a,b] of [[0,0],[.6,0],[-.6,0],[0,.6],[0,-.6]]){const lx=a*o.hx,lz=b*o.hz;pts.push([o.x+lx*o.c+lz*o.s,o.z-lx*o.s+lz*o.c])}
  const ix=meshIdx();let top=-1e9;RC.far=90;for(const [x,z] of pts){RC.set(O_.set(x,70,z),DN);const ms=[];for(const e of ix){const b=e.b;if(x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z)ms.push(e.m)}const hs=RC.intersectObjects(ms,false);for(const h of hs){if(!ok(h.object))continue;top=Math.max(top,h.point.y);break}}
  return top<.25?Infinity:top}
 COLHOP=(o,p)=>{if(p!==pl.position||AREA!=='out'||o.area!=='out'||!(effOn('saut')||effOn('vol')))return false;if(p.y<.3)return false;
  if(o.ht===undefined){try{o.ht=colTop(o)}catch(_){o.ht=Infinity}}return p.y>o.ht+.03}}
