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
