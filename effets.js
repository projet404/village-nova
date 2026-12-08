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
  /* géant et tout petit ne vont pas ensemble : le dernier mangé gagne */
  const g=EFF.geant||0,m=EFF.mini||0;if(g>FXS.g0&&m>0)EFF.mini=0;else if(m>FXS.m0&&g>0)EFF.geant=0;FXS.g0=EFF.geant||0;FXS.m0=EFF.mini||0;
  ['vol','pet','geant','mini'].forEach(k=>{if(effOn(k)&&!FXS.told[k]){FXS.told[k]=1;toast({vol:'Tu peux voler ! Saute, puis saute encore en l’air pour monter.',pet:'Oh oh… ton ventre gargouille… 💨',geant:'Tu deviens GÉANT !',mini:'Tu rapetisses… tout petit !'}[k])}if(!effOn(k))FXS.told[k]=0});
  /* vol : on plane */
  if(effOn('vol')&&!RIDE.on&&!SWIM.on&&!FAIRLOCK&&pl.position.y>groundNow+.2){vy+=12*dt*.8;if(vy<-1.6)vy=-1.6;if(Math.random()<.25){const v=pl.position;PA.emit(v.x+rnd(-.4,.4),v.y+1,v.z+rnd(-.4,.4),0,-.3,0,{c:0xffffff,s:.05,life:.7,h:1})}}
  /* prouts : un petit nuage vert derrière, un son, et un petit saut */
  if(effOn('pet')&&AREA&&t>FXS.nextPet){FXS.nextPet=t+rnd(1.6,4);const v=pl.position,bx=v.x-Math.sin(yaw)*.35,bz=v.z-Math.cos(yaw)*.35,s=pl.scale.x;
    PN.burst(bx,v.y+.75*s,bz,14,.8,{c:0x9ad85a,s:.14*s,life:1.2,g:-.3});prout();if(!RIDE.on&&!SWIM.on&&!FAIRLOCK&&pl.position.y<=groundNow+.12&&!(act&&act.lock)){vy=Math.max(vy,2.2);jumped=true}}
  if(effOn('pet')===false)FXS.nextPet=Math.min(FXS.nextPet,t+1.2);
  /* géant / tout petit */
  const want=RIDE.on||FRIDE.on?1:effOn('geant')?(inRoom?1.2:1.6):effOn('mini')?.5:1,cur=pl.scale.x;if(Math.abs(want-cur)>.002){pl.scale.setScalar(lerp(cur,want,Math.min(1,dt*3)));if(Math.abs(want-cur)>.3&&Math.random()<.3){const v=pl.position;PA.emit(v.x+rnd(-.4,.4),v.y+rnd(0,1.5),v.z+rnd(-.4,.4),0,.4,0,{c:hueC(Math.random()),s:.06,life:.6,h:1})}}});
