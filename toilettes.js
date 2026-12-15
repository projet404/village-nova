/* ===== v220 : toilettes publiques + « J'attends » quand Nova a envie de faire caca =====
   2 cabanes de toilettes publiques (place du village et côté plage), placées au démarrage sur un endroit libre (même calcul sur tous les appareils),
   au plan (DESTX) et sur tous les panneaux (panneaux.js : les toilettes les plus proches du panneau).
   Envie de faire caca (bruits.js) : on a 10 minutes de jeu (SV.cacaW, secondes restantes) pour aller sur des toilettes ; la tâche apparaît dans le menu Tâches
   (avec « Y aller » vers les toilettes publiques les plus proches). Au bout des 10 minutes : caca automatique (-10 points, vu par les copains dehors). */
SV.cacaW=SV.cacaW||0;
const TOIL={list:[],W:600};
function toilFree(x,z){/* pas sur les rails du train (carré à ±128) ni dans l'eau */const ax=Math.abs(x),az=Math.abs(z);if((ax>121&&ax<135&&az<135)||(az>121&&az<135&&ax<135))return false;try{if(typeof BEACH!=='undefined'&&BEACH.shore&&x>135&&x>BEACH.shore(clamp(z,BEACH.z0,BEACH.z1))-2)return false;return typeof panFree==='function'?panFree(x,z):true}catch(e){return false}}
function toilSpot(x0,z0){for(let r=0;r<=18;r+=1.5)for(let k=0;k<(r?16:1);k++){const a=k/16*TAU,x=x0+Math.cos(a)*r,z=z0+Math.sin(a)*r;let ok=true;
    for(let i=-1;i<=1&&ok;i++)for(let j=-1;j<=1&&ok;j++)ok=toilFree(x+i*1.2,z+j*1.2);if(!ok)continue;
    const want=Math.atan2(-x,-z),dirs=[0,PI/2,PI,-PI/2].sort((a,b)=>Math.abs(Math.atan2(Math.sin(a-want),Math.cos(a-want)))-Math.abs(Math.atan2(Math.sin(b-want),Math.cos(b-want))));
    for(const ry of dirs){if(toilFree(x+Math.sin(ry)*2.4,z+Math.cos(ry)*2.4))return {x,z,ry}}}return null}
function toilBuild(n,c){const gy=typeof outH==='function'?outH(c.x,c.z):0,g=G(S,[c.x,gy,c.z],[0,c.ry,0]),wall=PLAIN(0x9fd0f0),trim=PLAIN(0xffffff),wood=WOOD(0x8a5a3a);
  W(1.9,.08,1.9,PLAIN(0xdcd6cc),g,0,.04,0,0,false);
  W(1.9,2.4,.1,wall,g,0,1.2,-.9);W(.1,2.4,1.9,wall,g,-.9,1.2,0);W(.1,2.4,1.9,wall,g,.9,1.2,0);
  W(.5,2.4,.1,wall,g,-.7,1.2,.9);W(.5,2.4,.1,wall,g,.7,1.2,.9);W(.9,.35,.1,wall,g,0,2.23,.9);
  W(2.2,.12,2.2,PLAIN(0x3a6a9a),g,0,2.46,0);W(.06,2.05,.12,trim,g,-.47,1.03,.92,0,false);W(.06,2.05,.12,trim,g,.47,1.03,.92,0,false);
  /* porte ouverte (charnière à gauche) */{const dg=G(g,[-.45,0,.95],[0,-1.75,0]);W(.88,2,.06,wood,dg,.44,1.02,0);W(.05,.05,.08,PLAIN(0xd8b84a),dg,.78,1,.05,0,false)}
  /* cuvette : le meuble « Toilettes » du jeu */const ti=FURN.findIndex(f=>f&&f[0]==='Toilettes'),tg=G(g,[0,.08,-.5]);if(ti>=0)try{FURN[ti][3](tg)}catch(e){}
  /* rouleau, lavabo, panneau */W(.12,.12,.12,PLAIN(0xffffff),g,.55,.75,-.82,0,false);W(.4,.1,.3,PLAIN(0xffffff),g,.6,.85,.4,0,false);
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.4),new THREE.MeshBasicMaterial({map:signTex('🚽 Toilettes','#ffffff','#3a6a9a')}));sg.position.set(0,2.65,.97);g.add(sg);
  g.updateMatrixWorld(true);[[0,-.9,.95,.08],[-.9,0,.08,.95],[.9,0,.08,.95],[-.7,.9,.25,.08],[.7,.9,.25,.08]].forEach(([lx,lz,hx,hz])=>{const v=g.localToWorld(new V3(lx,0,lz));colBox(v.x,v.z,hx,hz,c.ry)});
  const T={n,g,tg,x:c.x,z:c.z,ry:c.ry,front:g.localToWorld(new V3(0,0,1.5))};T.front.y=gy;TOIL.list.push(T);return T}
try{[['Place',[[14,14],[-14,14],[14,-14],[-14,-14],[24,-8]]],['Plage',[[143,-45],[143,40],[143,-100],[100,-100]]]].forEach(([n,cs])=>{for(const [x,z] of cs){const c=toilSpot(x,z);if(c){toilBuild(n,c);break}}})}catch(e){console.warn('toilettes',e)}
DESTX.push(()=>TOIL.list.map(t=>['🚽 Toilettes publiques · '+t.n,t.front.x,t.front.z,'#3a8ae0']));
if(typeof ZONEX!=='undefined')ZONEX.push((x,z)=>TOIL.list.some(t=>Math.hypot(x-t.x,z-t.z)<1.6)?'Toilettes publiques':null);
function toilNear(x,z){let b=null,bd=1e9;TOIL.list.forEach(t=>{const d=Math.hypot(x-t.x,z-t.z);if(d<bd){bd=d;b=t}});return b}
/* s'asseoir sur les toilettes publiques */
CTXP.push(()=>{if(inRoom||AREA!=='out'||FRIDE.on||RIDE.on||(typeof SWIM!=='undefined'&&SWIM.on))return [];const p=pl.position;
  for(const t of TOIL.list){if(Math.hypot(p.x-t.x,p.z-t.z)<2.3&&p.y<t.front.y+1){const tg=t.tg;return [{label:'🚽 Aller aux toilettes',prio:7,fn:()=>seatBegin('ftoilet',()=>tg.localToWorld(new V3(0,.42,.05)),()=>yawOf(tg),{x:t.front.x,y:t.front.y,z:t.front.z},'Se lever')}]}}return []});
/* une fois le caca fait (toilettes ou ailleurs), plus d'attente */
{const _cd=cacaDo;cacaDo=function(){const r=_cd.apply(this,arguments);if(SV.cacaT===0&&SV.cacaW>0){SV.cacaW=0;save()}return r}}
/* caca automatique quand les 10 minutes sont passées */
function cacaForce(){if(cacaOnToilet()){cacaDo();return}
  if(FRIDE.on==='siege')try{seatEnd()}catch(e){}
  if(AREA==='out'&&!inRoom&&!RIDE.on&&!FRIDE.on&&!(typeof SWIM!=='undefined'&&SWIM.on)){toast('💩 Trop tard, Nova n’a pas pu se retenir !');cacaDo();if(SV.cacaT===0)return}
  /* ailleurs (à cheval, dans l'eau, dans une maison…) : accident quand même */
  BRU.play('prout',1);setTimeout(()=>BRU.play('plop',1),600);const b=yaw+PI,x=pl.position.x+Math.sin(b)*.25,z=pl.position.z+Math.cos(b)*.25;
  if(!inRoom&&AREA==='out'&&!(typeof SWIM!=='undefined'&&SWIM.on))setTimeout(()=>cacaPut(x,z),700);
  addPts(-10);SV.cacaT=0;SV.cacaW=0;CACA.ask=false;save();toast('💩 Trop tard, accident ! -10 points… La prochaine fois, va vite aux toilettes 🚽')}
{let lt=0;VILLAGE.anim.push(()=>{const n=performance.now(),dt=Math.min(1,(n-(lt||n))/1000);lt=n;if(!(SV.cacaW>0)||document.hidden)return;
  const w0=SV.cacaW;if(cacaOnToilet()){if(SV.cacaW<15)SV.cacaW=15;return}/* sur les toilettes : on a le temps de toucher « Faire caca » */
  SV.cacaW=Math.max(0,SV.cacaW-dt);[300,120,60,30].forEach(s=>{if(w0>s&&SV.cacaW<=s)toast('💩 Plus que '+(s>=60?s/60+' minute'+(s>60?'s':''):s+' secondes')+' pour aller aux toilettes !')});
  if(SV.cacaW<=0)cacaForce()})}
/* dans le menu Tâches */
TASKP.push(()=>{if(!(SV.cacaW>0))return [];const s=Math.ceil(SV.cacaW),t=toilNear(pl.position.x,pl.position.z);
  return [{t:'Aller aux toilettes',sub:'Encore '+Math.floor(s/60)+' min '+String(s%60).padStart(2,'0')+' avant l’accident ! (toilettes de ta maison ou toilettes publiques)',state:'urgent',ico:'🚽',go:t?[t.front.x,t.front.z-1.6]:null}]});/* tasks.js ajoute 1,6 m vers le nord */
