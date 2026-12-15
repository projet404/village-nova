'use strict';
/* ===== R4 : quand on quitte le jeu et qu'on revient, on réapparaît là où on était (et plus sur la place centrale).
   Nouveau champ SV.ou (sauvegardé dans l'appareil ET en ligne) : position, direction, maison où l'on était, cheval monté,
   effets en cours (géant, tout petit, vol…), produit tenu en main. Le sac (SV.bag) était déjà sauvegardé.
   On ne note la position que quand on est dans un état « normal » (pas en plein jeu de stand, en barque, en voilier, dans la piscine…) :
   sinon on garde le dernier endroit sûr. ===== */
/* v219 : accessoires ajoutés à ACC après shop.js (ex. bouteilles de plongée de mer.js) : remis maintenant que tout est chargé */
try{if(typeof SV!=='undefined'&&SV.lo&&SV.lo.a)Object.keys(SV.lo.a).forEach(k=>{const i=SV.lo.a[k];if(ACC[i]&&!(EQ[k]&&EQ[k].i===i))equip(i)})}catch(e){}
const RET={last:0,lx:1e9,lz:1e9,done:false};
function retNormal(){return !(typeof FRIDE!=='undefined'&&FRIDE.on)&&!(typeof FGM!=='undefined'&&FGM.st)&&!(typeof ACCRO!=='undefined'&&ACCRO.on)&&!(typeof BOOTH!=='undefined'&&BOOTH.on)&&!aiming&&!(typeof SWIM!=='undefined'&&SWIM.on)&&!(typeof CSO!=='undefined'&&CSO.on)}
function retSnap(){if(!RET.done)return false;const o={};
  if(retNormal()){const P=RIDE.on&&RIDE.h?RIDE.h.root.position:pl.position;
    if(inRoom&&inRoom.h&&inRoom.h.door){const h=inRoom.h;o.m=[+h.door.x.toFixed(2),+h.door.z.toFixed(2)];o.x=+(h.door.x+Math.sin(h.doorRot)*1.5).toFixed(2);o.z=+(h.door.z+Math.cos(h.doorRot)*1.5).toFixed(2);o.y=0;o.a=+h.doorRot.toFixed(2)}
    else{o.x=+P.x.toFixed(2);o.z=+P.z.toFixed(2);o.y=+Math.max(0,pl.position.y).toFixed(2);o.a=+yaw.toFixed(2);if(RIDE.on)o.y=0}
    if(RIDE.on&&RIDE.h)o.r=RIDE.h.id}
  else if(SV.ou){o.x=SV.ou.x;o.z=SV.ou.z;o.y=SV.ou.y;o.a=SV.ou.a;if(SV.ou.m)o.m=SV.ou.m;if(SV.ou.r)o.r=SV.ou.r}
  else return false;
  /* effets en cours (EFF = heure de fin ; -1 = jusqu'au bouton « Taille normale ») */
  const now=performance.now()/1000,e={};if(typeof EFF!=='undefined')for(const k in EFF){const v=EFF[k];if(v>now)e[k]=v>1e9?-1:Math.round(v-now)}if(Object.keys(e).length)o.e=e;
  if(typeof SNK!=='undefined'&&SNK.held&&SNK.held.k)o.h=[SNK.held.k,SNK.held.empty?1:0,SNK.held.left|0];
  const old=JSON.stringify(SV.ou||null),nw=JSON.stringify(o);if(old===nw)return false;SV.ou=o;return true}
function retSave(force){if(retSnap()||force)save()}
/* toutes les 10 s si on a bougé de plus de 4 m (pour ne pas envoyer la sauvegarde en ligne sans arrêt), et toujours en quittant */
VILLAGE.anim.push(t=>{if(!RET.done){retRestore();return}if(t-RET.last<10)return;RET.last=t;const P=pl.position;if(Math.hypot(P.x-RET.lx,P.z-RET.lz)<4&&!inRoom===!SV.ou?.m)return;RET.lx=P.x;RET.lz=P.z;retSave()});
addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')retSave()});addEventListener('pagehide',()=>retSave());
/* retour au lancement (première image du jeu, quand tout est construit) */
function retRestore(){RET.done=true;const o=SV.ou;if(!o||!isFinite(o.x)||!isFinite(o.z))return;
  try{const x=clamp(o.x,-BOUND+1,BOUND-1),z=clamp(o.z,-BOUND+1,BOUND-1);
    pl.position.set(x,(o.y||0)+.05,z);vy=0;yaw=o.a||0;cy=yaw+PI;camT.set(x,1.15+(o.y||0),z);if(typeof pet!=='undefined'&&pet)pet.root.position.set(x-Math.sin(yaw)*.8,0,z-Math.cos(yaw)*.8);
    RET.lx=x;RET.lz=z;
    if(o.e&&typeof EFF!=='undefined'){const now=performance.now()/1000;for(const k in o.e)EFF[k]=o.e[k]<0?1e10:now+o.e[k]}
    if(o.h&&typeof holdSnack==='function'&&typeof SNACKS!=='undefined'&&SNACKS[o.h[0]]){holdSnack(o.h[0],!!o.h[1]);if(SNK.held&&o.h[2])SNK.held.left=o.h[2]}
    if(o.m){const h=VILLAGE.houses.find(h=>h.door&&Math.hypot(h.door.x-o.m[0],h.door.z-o.m[1])<.6);if(h&&typeof enterHouse==='function'){enterHouse(h);return}}
    if(o.r&&typeof HORSES!=='undefined'){const h=HORSES.find(h=>h.id===o.r);if(h){h.root.position.set(x,0,z);h.yaw=yaw;mount(h);return}}
    toast('Te revoilà là où tu t’étais arrêtée !')}catch(e){console.warn('retour',e)}}
