'use strict';
/* ===== Plan du village (carte + déplacement rapide) et objets utilisables (bancs, chaises, lits, piano, bain…) ===== */
/* ---------- using things: sit, lie down, play ---------- */
const SEAT={kind:null,pt:null,yaw:0,stand:null,t0:0,top:0};
FARMPOSE.fseat=(p,t)=>{body.position.y=.01;legs.forEach((l,i)=>{l.h.rotation.set(-1.5,0,(i?1:-1)*.1);l.k.rotation.x=1.5+Math.sin(t*1.3+i*2)*.08});arms.forEach(a=>{a.sh.rotation.set(-.35,0,0);a.e.rotation.set(-.7,0,0);a.hd.rotation.set(.25,0,0)});sp.rotation.x=-.05;hg.rotation.z=.06*Math.sin(t*.6);return Math.sin(t*.5)>.7?'happy':'normal'};
FARMPOSE.flie=(p,t)=>{body.rotation.x=-PI/2;body.position.set(0,.12,-.05);legs.forEach((l,i)=>{l.h.rotation.set(-.05,0,(i?1:-1)*.06);l.k.rotation.x=.05});arms.forEach(a=>{a.sh.rotation.set(.1,0,a.s*-.25);a.e.rotation.set(-.2,0,0)});hg.rotation.set(-.15,0,.1*Math.sin(t*.3));
  if(Math.random()<.02){const v=new V3();wp(hg,v);PA.emit(v.x,v.y+.3,v.z,rnd(-.1,.1),.35,rnd(-.1,.1),{c:0xbfd8ff,s:.09,life:1.6,h:1})}return 'blink'};
FARMPOSE.fpiano=(p,t)=>{FARMPOSE.fseat(p,t);arms.forEach((a,i)=>{a.sh.rotation.set(-1.05+Math.sin(t*9+i*1.7)*.08,0,a.s*-.12);a.e.rotation.set(-.55+Math.sin(t*11+i)*.1,0,0);a.hd.rotation.x=.4});hg.rotation.set(.15,Math.sin(t*1.5)*.15,0);
  if(Math.random()<.12){const v=new V3();wp(hg,v);PA.emit(v.x+rnd(-.6,.6),v.y+.2,v.z+rnd(-.6,.6),0,.5,0,{c:hueC(Math.random()),s:.1,life:1.4,h:Math.random()<.5?1:2,sw:.4})}return 'happy'};
FARMPOSE.fbath=(p,t)=>{FARMPOSE.flie(p,t);body.rotation.x=-1.15;body.position.set(0,.05,0);legs.forEach(l=>{l.h.rotation.x=-.5;l.k.rotation.x=.9});arms.forEach(a=>{a.sh.rotation.set(-.3,0,a.s*-.9);a.e.rotation.x=-.3});
  if(Math.random()<.25){const v=pl.position;PN.emit(v.x+rnd(-.5,.5),v.y+.45,v.z+rnd(-.6,.6),rnd(-.1,.1),.4,rnd(-.1,.1),{c:0xffffff,s:.09,life:1.2,h:4})}return 'happy'};
FARMPOSE.fshower=(p,t)=>{arms.forEach((a,i)=>{a.sh.rotation.set(-2.6+Math.sin(t*6+i*PI)*.25,0,a.s*-.4);a.e.rotation.set(-1.4,0,0)});hg.rotation.x=-.25;
  for(let k=0;k<3;k++){const v=pl.position;PN.emit(v.x+rnd(-.35,.35),v.y+2.3,v.z+rnd(-.35,.35),0,-2,0,{c:0xbfeaff,s:.05,life:.6,g:6})}return 'happy'};
FARMPOSE.ftramp=(p,t)=>{const u=Math.abs(Math.sin(t*3.2));arms.forEach(a=>{a.sh.rotation.set(0,0,a.s*(-.4-2.2*u));a.e.rotation.x=-.2});legs.forEach((l,i)=>{l.h.rotation.x=-.3*u;l.k.rotation.x=.6*(1-u)});return u>.5?'happy':'o'};
FARMPOSE.ffloor=(p,t)=>{body.position.y=FLOORY;legs.forEach((l,i)=>{l.h.rotation.set(-1.5,0,(i?1:-1)*.12);l.k.rotation.x=.12+.05*Math.sin(t+i)});sp.rotation.x=-.04;arms.forEach(a=>{a.sh.rotation.set(-.35,0,0);a.e.rotation.set(-.7,0,0);a.hd.rotation.set(.25,0,0)});return Math.sin(t*.8)>.3?'happy':'normal'};
FARMPOSE.frock=(p,t)=>{FARMPOSE.fhorse(p,t);return 'happy'};
function seatBegin(kind,ptFn,yawFn,stand,label,cam){if(FRIDE.on||FGM.st||RIDE.on)return;closeSheet();if(typeof closeSheet2==='function')closeSheet2();if(aiming)setAim(false);if(carried)throwProp(new V3(0,0,0),.1);
  FRIDE.on='siege';SEAT.kind=kind;SEAT.ptFn=ptFn;SEAT.yawFn=yawFn;SEAT.stand=stand;SEAT.t0=performance.now()/1000;FAIRLOCK=true;ctxKey='';uiKey='';useHold=null;act={id:kind,t:0,dur:1e9,lock:true};
  $('acts').hidden=true;$('fairActs').hidden=false;$('fMain').hidden=true;$('fAlt').hidden=true;$('fQuit').textContent=label||'Se lever';if(pet&&kind==='flie'){}cd=Math.max(cd,3.6);if(cam){if(cam.cy!=null)cy=cam.cy;if(cam.cp!=null)cp=cam.cp;if(cam.cd!=null)cd=cam.cd}toast('Pousse le joystick ou « '+(label||'Se lever')+' » pour repartir')}
function seatEnd(){FRIDE.on=null;FAIRLOCK=false;act=null;$('acts').hidden=false;$('fairActs').hidden=true;$('fMain').hidden=false;$('fQuit').textContent='Quitter';$('joy').hidden=false;cd=3.3;
  const s=SEAT.stand;if(s){pl.position.set(s.x,s.y||pl.position.y,s.z)}vy=0;ctxKey='';uiKey='';SEAT.kind=null}
{const _re=rideEnd;rideEnd=function(){if(FRIDE.on==='siege'){seatEnd();return}_re()}}
FAIR.anim.push((dt,t)=>{if(FRIDE.on!=='siege')return;const e=t-SEAT.t0;const mv=Math.hypot(jx,jy)>.35||keys.KeyW||keys.KeyA||keys.KeyS||keys.KeyD||keys.ArrowUp||keys.ArrowDown||keys.ArrowLeft||keys.ArrowRight;
  if(mv&&e>.6){rideEnd();return}const p=SEAT.ptFn();if(SEAT.kind==='ftramp')p.y+=Math.abs(Math.sin(t*3.2))*1.3;if(SEAT.kind==='frock')p.y+=Math.sin(t*3)*.04;pl.position.copy(p);yaw=SEAT.yawFn();vy=0;
  if(SEAT.kind==='frock')body.rotation.x=Math.sin(t*3)*.12;if(!act||act.id!==SEAT.kind)act={id:SEAT.kind,t:0,dur:1e9,lock:true}});
const yawOf=g=>{const d=new V3(0,0,1).applyQuaternion(g.getWorldQuaternion(new THREE.Quaternion()));return Math.atan2(d.x,d.z)};
/* outdoor benches */
CTXP.push(()=>{if(AREA!=='out'||aiming||RIDE.on||FRIDE.on||FGM.st||!VILLAGE.benches)return [];const v=new V3();let best=null,bd=1.35;
  for(const g of VILLAGE.benches){g.localToWorld(v.set(0,0,.55));const d=Math.hypot(pl.position.x-v.x,pl.position.z-v.z);if(d<bd&&Math.abs(pl.position.y-v.y)<1){bd=d;best=g}}
  if(!best)return [];const g=best;return [{label:'S’asseoir sur le banc',fn:()=>{const sx=seatPick(g,3,1.6,.5,.06);if(sx==null){toast('Toutes les places sont prises !');return}const st=g.localToWorld(new V3(sx,0,.75));seatBegin('fseat',()=>g.localToWorld(new V3(sx,.5,.06)),()=>yawOf(g),{x:st.x,y:st.y,z:st.z})},prio:3}]});
/* furniture in the houses */
const FUSE=[[/^(Canapé|Fauteuil|Pouf|Chaise|Tabouret|Trône|Méridienne|Rocking|Banc|Banquette)/,'fseat','S’asseoir'],[/^(Lit|Hamac)/,'flie','S’allonger'],[/^Piano/,'fpiano','Jouer du piano'],[/^Baignoire/,'fbath','Prendre un bain'],[/^Douche/,'fshower','Prendre une douche'],
  [/^Trampoline/,'ftramp','Sauter'],[/^Cheval à bascule/,'frock','Se balancer'],[/^Télévision|^Console de jeu|^Meuble TV/,'fseat','Regarder la télé']];
/* AK : plusieurs places côte à côte (canapé, banc…) : on prend la place libre la plus proche (jamais sur un copain déjà assis) */
const seatTaken=v=>typeof RNET!=='undefined'&&[...RNET.others.values()].some(o=>o.g&&o.g.visible&&Math.hypot(o.g.position.x-v.x,o.g.position.z-v.z)<.42&&Math.abs(o.g.position.y-v.y)<1.2);
function seatPick(g,n,span,y,off){let best=null,bd=1e9;for(let i=0;i<n;i++){const lx=n>1?(i-(n-1)/2)*span/n:0,w=g.localToWorld(new V3(lx,y,off));if(seatTaken(w))continue;const d=Math.hypot(w.x-pl.position.x,w.z-pl.position.z);if(d<bd){bd=d;best=lx}}return best}
const FH={};function furnTop(id){if(FH[id]!=null)return FH[id];const g=G(null);FURN[id][3](g);g.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(g);const r={h:bb.max.y,d:bb.max.z-bb.min.z,w:bb.max.x-bb.min.x,z1:bb.max.z};
  /* AS11 : vraie hauteur de l'assise = dessus du coussin, mesuré avec un rayon qui descend au milieu du siège (avant : deviné d'après la hauteur du dossier → jambes dans le canapé) */
  {const rc=new THREE.Raycaster(),ms=[];g.traverse(o=>{if(o.isMesh&&!o.userData.ol)ms.push(o)});const ys=[];[0,-.25,.25].forEach(x=>[.04,.15].forEach(z=>{if(Math.abs(x)>r.w/2-.1)return;rc.set(new V3(x*Math.min(1,r.w),r.h+1,z),new V3(0,-1,0));const hit=rc.intersectObjects(ms,false).find(q=>q.point.y>.15&&q.point.y<r.h-.12);if(hit)ys.push(hit.point.y)}));
   if(ys.length){ys.sort((p,q)=>p-q);r.seat=ys[Math.floor(ys.length/2)]}}
  return FH[id]=r}
function seatH(fd){return fd.seat!=null&&fd.h>=.62?clamp(fd.seat,.3,.8):fd.h<.62?fd.h:clamp(fd.h*.47,.38,.55)}
CTXP.push(()=>{if(!inRoom||aiming||FRIDE.on||place)return [];const R=inRoom.room,lv=curLv();let best=null,bd=1.5,use=null;
  R.items.forEach(it=>{if(it.lv!==lv)return;const u=FUSE.find(f=>f[0].test(FURN[it.id][0]));if(!u)return;const d=itDist(it,pl.position.x,pl.position.z);if(d<bd){bd=d;best=it;use=u}});
  if(!best)return [];const it=best,kind=use[1],fd=furnTop(it.id);return [{label:use[2],fn:()=>{const base=lv*R.H;let y=fd.h,z=0,sx=0;
    if(kind==='fseat'){if(/^(Télévision|Console|Meuble TV)/.test(FURN[it.id][0])){const st=it.g.localToWorld(new V3(0,0,1.6));seatBegin('ffloor',()=>{const p=it.g.localToWorld(new V3(0,0,1.6));p.y=base+.02;return p},()=>yawOf(it.g)+PI,{x:st.x,y:base,z:st.z},'Arrêter');toast('La télé s’allume : c’est l’heure des dessins animés !');return}
      y=seatH(fd);z=.04;
      const n=fd.w>=1.1?clamp(Math.floor(fd.w/.6),2,4):1;sx=seatPick(it.g,n,fd.w-.2,y,z);if(sx==null){toast('Toutes les places sont prises !');return}}
    else if(kind==='flie')y=fd.h<.9?fd.h:.58;else if(kind==='fpiano'){/* BJ2 (v222) : assis sur le banc du piano (banc à z 1,05, assise 0,52) */y=.53;z=1.02}else if(kind==='fbath')y=.25;else if(kind==='fshower')y=.05;else if(kind==='ftramp')y=Math.min(fd.h,.6);else if(kind==='frock')y=Math.min(fd.h*.55,.6);
    const off=kind==='fpiano'?z:kind==='fseat'?z:0;const st=it.g.localToWorld(new V3(sx,0,Math.max((fd.z1!=null?fd.z1:fd.d/2)+.45,.8)));/* AS12 : on se relève devant le vrai bord avant (canapé d'angle) */
    seatBegin(kind,()=>it.g.localToWorld(new V3(sx,y,off)),()=>yawOf(it.g)+(kind==='fpiano'?PI:0),{x:st.x,y:base,z:st.z},kind==='flie'?'Se lever':kind==='fpiano'||kind==='fbath'||kind==='fshower'||kind==='ftramp'?'Arrêter':'Se lever')},prio:4}]});
/* ---------- Plan du village ---------- */
{const css=document.createElement('style');css.textContent=`.plan{position:absolute;inset:0;display:grid;place-items:center;background:rgba(31,26,43,.5);z-index:5}
.plan>div{background:#fff;border-radius:22px;padding:14px 14px 12px;width:min(560px,calc(100vw - 20px));max-height:calc(100svh - 20px);overflow:auto;box-shadow:0 12px 40px rgba(31,26,43,.3);border-top:10px solid #2f7a6a}
.plan header{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.plan h2{margin:0;font-size:22px}
.stage .plan canvas{position:static;inset:auto;height:auto;width:min(100%,calc(100svh - 280px));min-width:min(100%,260px);margin:0 auto;aspect-ratio:1;border-radius:14px;display:block;background:#cfe8b0;touch-action:none}
.plan .dest{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:6px;margin-top:10px}
.plan .dest button{font:inherit;font-weight:800;font-size:13px;border:0;border-radius:12px;min-height:42px;padding:4px 8px;cursor:pointer;background:#f3f1f8;color:var(--ink);display:flex;align-items:center;gap:6px;text-align:left}
.plan .dest button i{flex:none;width:12px;height:12px;border-radius:50%;background:var(--c)}.plan .dest button:hover{background:#e7e3f3}
.plan p{margin:8px 0 0;color:var(--soft);font-size:13px}
.plan .pwrap{position:relative}.plan .pzoom{position:absolute;right:8px;top:8px;display:flex;flex-direction:column;gap:6px}
.plan .pzoom button{width:44px;height:44px;border-radius:50%;border:0;background:#fff;box-shadow:0 2px 8px rgba(31,26,43,.3);font:900 24px system-ui,sans-serif;color:#2f7a6a;cursor:pointer;line-height:1}.plan .pzoom button:active{transform:scale(.92)}`;document.head.appendChild(css);
 const box=document.createElement('div');box.className='plan';box.id='planBox';box.hidden=true;box.innerHTML='<div><header><h2>Plan du village<small style="display:block;font:600 13px system-ui,sans-serif;opacity:.75;margin-top:2px">Clique sur la carte pour te téléporter (coût 5 points)</small></h2><button class="x" id="planX">Fermer</button></header><div class="pwrap"><canvas id="planCv" width="900" height="900" aria-label="Plan du village"></canvas><div class="pzoom"><button id="planZin" aria-label="Zoomer">+</button><button id="planZout" aria-label="Dézoomer">−</button><button id="planMe" aria-label="Où suis-je ?">◎</button></div></div><div class="dest" id="planDest"></div><p>Touche un lieu pour t’y téléporter · 5 pts · Zoome avec + et −, la molette ou deux doigts ; glisse pour te déplacer ; ◎ = où suis-je ?</p></div>';stage.appendChild(box);
 const b=document.createElement('button');b.dataset.m='plan';b.textContent='Plan du village';$('moves').prepend(b);
 $('planX').addEventListener('click',()=>box.hidden=true);box.addEventListener('click',e=>{if(e.target===box)box.hidden=true})}
const DEST=()=>{const L_=[['Place',0,5,'#e2384a'],['Fête foraine',fairW(0,23).x,fairW(0,23).z,'#ff7ab0'],['Jardin partagé',38.5,2.6,'#5aa04a'],['Écuries',73,62,'#8a5a3a'],['Carrière CSO',62,AR.z,'#c8935a'],['Piscine',-66,0,'#3a8ae0'],
  ['Accrobranche',ACCRO.start.x,ACCRO.start.z+1.5,'#2f9a5a'],['Palais',0,-74,'#9a5cff'],['Halte du Nord',-30,121.5,'#2f5a4a'],['Halte des Écuries',121.5,-18,'#2f5a4a'],['Halte du Lac',60,-121.5,'#2f5a4a'],['Parc du Lac',42.5,-62,'#2f7a6a'],['Ponton · barques',DOCK.x0+.8,DOCK.z,'#2a6ad8'],['Kiosque à musique',PK.kio.x,PK.kio.z+7.5,'#e2384a'],
  ['Île du lac',ISL.x,ISL.z+1.2,'#7ab8a8'],['Bibliothèque',27,-58.5,'#3e4a6a'],['Rue des Artisans',-30,-62,'#c8843a'],['Gare',-67,-62,'#c8643a'],['Pré aux moutons',-82,-76,'#a8c870'],['Passage des Boutiques · coiffeur',PASS.x,-24,'#9a5cff'],['Verger',CAMP.O.x,CAMP.O.z,'#5aa04a'],['Quartier des Bâtisseurs',-165,32,'#c8843a'],['Grand camping des Pins',-34,140,'#2f6a3a'],['Halte des Bâtisseurs',-132,48,'#2f5a4a'],['Halte des Pins',-60,132,'#2f5a4a'],['Fête foraine · stands de jeux',AJ.x0+2,AJ.z,'#e2384a'],['Marché',MKT.x,MKT.z,'#2f9a5a'],['Supérette du marché',MKT.mall.x,MKT.mall.z+6.5,'#3346c8'],['Camping · coin des Écureuils',CAMP.x+9,CAMP.z+2,'#d8743a']];
  if(typeof GAL!=='undefined')L_.push(['Halte des Galeries',-16,-135,'#2f5a4a'],['Centre commercial',0,GAL.mall.z+GAL.mall.d/2+3,'#e2384a'],['Rue des Galeries',-60,GAL.streetZ,'#c8843a'],['Rue des Tilleuls',40,GAL.tilZ,'#5a8a4a']);if(typeof ZOO!=='undefined')L_.push(['Village des compagnons (boutique)',66,135.5,'#2f6a3a']);if(typeof BEACH!=='undefined')L_.push(['Plage du Grand Lac',148,-20,'#3a9ad8'],['Port · ponton de pêche',BEACH.pier.x0+1,BEACH.pier.z,'#2f6a9a']);if(typeof BIGF!=='undefined')L_.push(['Autos tamponneuses',BIGF.rink.x,BIGF.rink.z+BIGF.rink.d/2+2,'#3a8ae0']);if(typeof ARC!=='undefined')L_.push(['Tir à l’arc',-36,66,'#2f7a4a']);if(typeof LOTS!=='undefined')L_.push(['Grands terrains (Bâtisseurs)',-165,-100,'#c8843a']);
  DESTX.forEach(f=>{const d=f();if(!d||!d.length)return;if(Array.isArray(d[0]))d.forEach(x=>L_.push(x));else L_.push(d)});/* L1 : bouton pour aller retrouver son cheval */if(typeof HORSES!=='undefined')planHorses().forEach(h=>{const p=h.root.position;L_.push([(h.uni?'🦄':'🐴')+' Retrouver '+h.name,p.x+1.8,p.z+1.8,'#8a5a3a'])});
  VILLAGE.houses.forEach(h=>{if(ownsHouse(h.type)&&!CHEAT()){const p=h.exitP||h.door;L_.push(['Chez '+CHN()+' · '+h.name,p.x,p.z,'#ffd23a'])}});return L_};
function planGo(x,z){if(FRIDE.on||FGM.st||RIDE.on||ACCRO.on||SWIM.game||CSO.on){toast('Termine d’abord ce que tu fais');return}if(!CHEATON()&&SV.pts<5){toast('Il faut 5 points pour te téléporter');return}addPts(-5);if(aiming)setAim(false);if(inRoom)exitHouse();
  x=clamp(x,-BOUND+1,BOUND-1);z=clamp(z,-BOUND+1,BOUND-1);pl.position.set(x,0,z);for(let i=0;i<4;i++)collide(pl.position,.28,'out');x=pl.position.x;z=pl.position.z;vy=0;camT.set(x,1.15,z);if(pet){pet.root.position.set(x+.8,0,z+.6)}$('planBox').hidden=true;PA.burst(x,1,z,40,2,{c:()=>hueC(Math.random()),s:.08,life:.9,h:1});toast('Te voilà arrivée ! (−5 pts)')}
/* J11 : vue du plan (zoom + déplacement) ; le fond est dessiné une fois, le marqueur « Tu es ici » est animé par-dessus */
const PV={z:1,cx:0,cz:0,base:null,raf:0};
function planClamp(){PV.z=clamp(PV.z,1,8);const h=205/PV.z;PV.cx=clamp(PV.cx,-205+h,205-h);PV.cz=clamp(PV.cz,-205+h,205-h)}
function drawPlan(){const cv=$('planCv'),N=cv.width;if(!PV.base){PV.base=document.createElement('canvas');PV.base.width=PV.base.height=N}planClamp();
  const c=PV.base,x=c.getContext('2d'),kk=N/410*PV.z;let k=kk;const X=v=>N/2+(PV.cx-v)*kk,Y=v=>N/2+(PV.cz-v)*kk;x.clearRect(0,0,N,N);
  x.fillStyle='#cfe8b0';x.fillRect(0,0,N,N);
  /* trees */
  const tr=INS.trunk;if(tr){const p=new V3();x.fillStyle='#9ccc80';tr.m.forEach(m=>{p.setFromMatrixPosition(m);x.beginPath();x.arc(X(p.x),Y(p.z),1.8*k,0,7);x.fill()})}
  const road=(x0,z0,x1,z1,w,col)=>{x.strokeStyle=col;x.lineWidth=w*k;x.lineCap='round';x.beginPath();x.moveTo(X(x0),Y(z0));x.lineTo(X(x1),Y(z1));x.stroke()};
  /* lots */
  (VILLAGE.lotInfo||[]).forEach(L=>{x.save();x.translate(X(L.cx),Y(L.cz));x.rotate(-L.ry);x.fillStyle='#b6dc98';x.fillRect(-L.lw/2*k,-L.ld/2*k,L.lw*k,L.ld*k);x.fillStyle='#d8b08a';x.fillRect(-L.lw*.3*k,(-L.bz-L.bw/2)*k,L.lw*.6*k,L.bw*k);x.restore()});
  /* streets */
  [[1,0],[-1,0],[0,1],[0,-1]].forEach(([ux,uz])=>road(ux*12,uz*12,ux*64,uz*64,7.4,'#f2e6cc'));road(-66,-62,44,-62,7.4,'#f2e6cc');road(28.4,4,28.4,22,3.6,'#f2e6cc');[[-30,65,-30,122],[66,-19,123.6,-18],[62,-106,62,-112],[62,-112,60,-123.6]].forEach(q=>road(q[0],q[1],q[2],q[3],2.4,'#f0e2c2'));
  x.fillStyle='#fff0d8';x.beginPath();x.arc(X(0),Y(0),12.6*k,0,7);x.fill();x.fillStyle='#7fd0f0';x.beginPath();x.arc(X(0),Y(0),1.6*k,0,7);x.fill();
  if(typeof galPlan==='function')galPlan(x,X,Y,k,road);if(typeof zooPlan==='function')zooPlan(x,X,Y,k,road);
  /* palace */
  x.fillStyle='#f2e6cc';x.fillRect(X(13),Y(-61),26*k,18*k);x.fillStyle='#fff3e0';x.fillRect(X(7),Y(-79.4),14*k,9*k);x.fillStyle='#ffd23a';x.beginPath();x.arc(X(0),Y(-84.6),2.8*k,0,7);x.fill();
  /* fair */
  if(typeof BIGF!=='undefined'){x.fillStyle='#f4dcb0';x.beginPath();BIGF.poly.forEach(([px,pz],i)=>i?x.lineTo(X(px),Y(pz)):x.moveTo(X(px),Y(pz)));x.closePath();x.fill();x.strokeStyle='#e2384a';x.lineWidth=2*k;x.stroke()}else{x.fillStyle='#f4dcb0';x.beginPath();x.arc(X(FAIRC.x),Y(FAIRC.z),19.5*k,0,7);x.fill();x.strokeStyle='#e2384a';x.lineWidth=2*k;x.stroke()}x.fillStyle='#e2384a';x.beginPath();x.arc(X(fairW(0,-11).x),Y(fairW(0,-11).z),3*k,0,7);x.fill();
  /* pool, stables */
  x.fillStyle='#f8f2ea';x.fillRect(X(-68),Y(17),44*k,34*k);x.fillStyle='#7fd0f0';x.fillRect(X(PL0.x1),Y(PL0.z1),(PL0.x1-PL0.x0)*k,(PL0.z1-PL0.z0)*k);
  x.fillStyle='#e8d4a8';x.fillRect(X(AR.x+AR.w/2),Y(AR.z+AR.d/2),AR.w*k,AR.d*k);x.fillStyle='#c8935a';x.fillRect(X(110),Y(68),34*k,12*k);
  /* park & lake */
  x.strokeStyle='#f0e2c2';x.lineWidth=2.4*k;x.beginPath();for(let i=0;i<=96;i++){const [a,b]=LAKE.pt(i/96*TAU,1.28);i?x.lineTo(X(a),Y(b)):x.moveTo(X(a),Y(b))}x.stroke();road(58,-4,60,-35,2.6,'#f0e2c2');
  x.fillStyle='#7fc8e8';x.beginPath();for(let i=0;i<=96;i++){const [a,b]=LAKE.pt(i/96*TAU,1);i?x.lineTo(X(a),Y(b)):x.moveTo(X(a),Y(b))}x.fill();x.fillStyle='#a8d488';x.beginPath();x.arc(X(ISL.x),Y(ISL.z),ISL.r*k,0,7);x.fill();
  road(BRG.x,BRG.z0,BRG.x,BRG.z1,1.6,'#b5814f');road(BRG2.x,BRG2.z0,BRG2.x,BRG2.z1,1.6,'#b5814f');road(DOCK.x0,DOCK.z,DOCK.x1,DOCK.z,1.8,'#b5814f');x.fillStyle='#e2384a';x.beginPath();x.arc(X(PK.kio.x),Y(PK.kio.z),4*k,0,7);x.fill();
  /* railway */
  x.strokeStyle='#8a7a6a';x.lineWidth=1.6*k;x.setLineDash([3*k,2*k]);x.beginPath();for(let i=0;i<=360;i++){const p=TR.cv.getPointAt((i%360)/360);i?x.lineTo(X(p.x),Y(p.z)):x.moveTo(X(p.x),Y(p.z))}x.stroke();x.setLineDash([]);TR.st.forEach(st=>{x.fillStyle='#2f5a4a';x.fillRect(X(st.plat[0])-2*k,Y(st.plat[1])-2*k,4*k,4*k)});{const c0=TR.cars[0].g.position;x.fillStyle='#e2384a';x.beginPath();x.arc(X(c0.x),Y(c0.z),2.2*k,0,7);x.fill()}
  x.strokeStyle='#9a7a5a';x.lineWidth=.8*k;x.strokeRect(X(PEN.x1),Y(PEN.z1),(PEN.x1-PEN.x0)*k,(PEN.z1-PEN.z0)*k);x.fillStyle='#d8a078';x.fillRect(X(-69.1),Y(-58),5.4*k,12*k);
  /* accro */
  x.fillStyle='#2f9a5a';PLAT.forEach(p=>{x.beginPath();x.arc(X(p.x),Y(p.z),1.4*k,0,7);x.fill()});
  /* Quartier des Bâtisseurs */if(typeof LOTS!=='undefined'){road(-165,-197,-165,197,6,'#f2e6cc');road(-165,36,-96,36,4,'#f2e6cc');road(-96,36,-70,18,4,'#f2e6cc');road(-70,18,-64,4,4,'#f2e6cc');LOTS.list.forEach(L=>{x.save();x.translate(X(L.cx),Y(L.cz));x.fillStyle=SV.lots[L.i]?(SV.lots[L.i].cfg?'#ffd23a':'#d8f0b0'):'#b6dc98';x.fillRect(-L.ld/2*k,-L.lw/2*k,L.ld*k,L.lw*k);x.restore()})}
  /* houses for sale / owned */
  VILLAGE.houses.forEach(h=>{const own=ownsHouse(h.type);x.fillStyle=own?'#ffd23a':'#ffffff';x.strokeStyle='#1f1a2b';x.lineWidth=.5*k;x.beginPath();x.arc(X(h.door.x),Y(h.door.z),1.3*k,0,7);x.fill();x.stroke()});
  /* destinations */
  const k0=N/410;k=k0*Math.min(PV.z,2.2);
  const disp=cv.getBoundingClientRect().width||600,small=disp<420,fs=Math.max(4.6*k,10.5*N/disp);x.font=`800 ${Math.round(fs)}px ${FFONT}`;x.textAlign='center';x.textBaseline='bottom';const MAJOR=/^(Place|Fête|Parc|Gare|Palais|Piscine|Écuries|Accro)/;
  DEST().forEach(([n,dx,dz,col])=>{if(typeof n!=='string'||n.startsWith('Chez')||n.startsWith('🐴'))return;if(small&&!MAJOR.test(n)){x.fillStyle=col;x.beginPath();x.arc(X(dx),Y(dz),2*k,0,7);x.fill();return}x.fillStyle=col;x.strokeStyle='#fff';x.lineWidth=.8*k;x.beginPath();x.arc(X(dx),Y(dz),2*k,0,7);x.fill();x.stroke();
    x.lineWidth=1.6*k;x.strokeStyle='rgba(255,255,255,.92)';x.lineWidth=fs*.35;x.strokeText(n,X(dx),Y(dz)-2.6*k);x.fillStyle='#1f1a2b';x.fillText(n,X(dx),Y(dz)-2.6*k)});
  /* Q5 : « Maison de … » sous les maisons qui appartiennent à quelqu'un (moi, et les joueurs en ligne) */
  {const f2=Math.round(fs*.9),f1=Math.round(f2*.78),R=[];x.textBaseline='middle';planOwners().forEach(([n,hx,hz])=>{x.font=`700 ${f1}px ${FFONT}`;const w1=x.measureText('Maison de').width;x.font=`900 ${f2}px ${FFONT}`;const w2=x.measureText(n).width,w=Math.max(w1,w2)+12,h=f1+f2+8,px=X(hx);
    /* sous le point, sinon au-dessus, sinon rien (zoomer pour tout voir) */let top=null;for(const ty of [Y(hz)+2.4*k,Y(hz)-2.4*k-h]){if(!R.some(r=>px-w/2<r[2]&&px+w/2>r[0]&&ty<r[3]&&ty+h>r[1])){top=ty;break}}if(top==null)return;R.push([px-w/2,top,px+w/2,top+h]);
    x.fillStyle='#ffd23a';x.strokeStyle='#1f1a2b';x.lineWidth=Math.max(1,.35*k);x.beginPath();x.roundRect?x.roundRect(px-w/2,top,w,h,Math.min(10,h/3)):x.rect(px-w/2,top,w,h);x.fill();x.stroke();
    x.fillStyle='#5a4a20';x.font=`700 ${f1}px ${FFONT}`;x.fillText('Maison de',px,top+4+f1/2);x.fillStyle='#1f1a2b';x.font=`900 ${f2}px ${FFONT}`;x.fillText(n,px,top+4+f1+f2/2)})}
  planFrame()}
function planOwners(){const me=(typeof NET!=='undefined'&&NET&&NET.nom)||CHN(),M_=new Map(),add=(key,n)=>{if(!M_.has(key))M_.set(key,[]);const a=M_.get(key);if(!a.includes(n))a.push(n)};
  ((SV.own&&SV.own.H)||[]).forEach(t=>add('h:'+t,me));Object.keys(SV.lots||{}).forEach(i=>{if(SV.lots[i]&&SV.lots[i].cfg)add('l:'+i,me)});
  if(typeof RNET!=='undefined'&&RNET.others)RNET.others.forEach(o=>{const H=o.d&&o.d.H;if(Array.isArray(H))H.forEach(key=>{if(typeof key==='string')add(key,String(o.d.n||'?').slice(0,16))})});
  const out=[];M_.forEach((ns,key)=>{const [t,v]=key.split(':');const who=ns.length>2?ns.slice(0,2).join(', ')+'…':ns.join(' et ');if(t==='h')VILLAGE.houses.forEach(h=>{/* AS13 : maison d'un terrain = déjà comptée par « l: » */if(h.type===v&&h.lot==null)out.push([who,h.door.x,h.door.z])});else if(t==='l'&&typeof LOTS!=='undefined'){const L=LOTS.list[+v];if(L)out.push([who,L.cx,L.cz])}});return out}
function planFrame(){const cv=$('planCv');if(!cv||!PV.base)return;const x=cv.getContext('2d'),N=cv.width,kk=N/410*PV.z,k=N/410*Math.min(PV.z,2.2);x.clearRect(0,0,N,N);x.drawImage(PV.base,0,0);
  /* Nova : gros marqueur avec halo qui pulse et « Tu es ici » */
  const _me=planPos(),px=N/2+(PV.cx-_me.x)*kk,pz=N/2+(PV.cz-_me.z)*kk,t=performance.now()/1000,u=(t*1.2)%1;
  x.strokeStyle=`rgba(255,58,106,${1-u})`;x.lineWidth=2.2*k;x.beginPath();x.arc(px,pz,(4+12*u)*k,0,7);x.stroke();
  x.fillStyle='rgba(255,58,106,.22)';x.beginPath();x.arc(px,pz,7*k,0,7);x.fill();
  x.save();x.translate(px,pz);x.rotate(-yaw);x.fillStyle='#ff3a6a';x.strokeStyle='#fff';x.lineWidth=1.4*k;x.beginPath();x.moveTo(0,-6.5*k);x.lineTo(4.6*k,4.6*k);x.lineTo(0,2.4*k);x.lineTo(-4.6*k,4.6*k);x.closePath();x.fill();x.stroke();x.restore();
  const fs=Math.round(Math.max(5*N/410*Math.min(PV.z,1.6),12*N/(cv.getBoundingClientRect().width||600)));x.font=`900 ${fs}px ${FFONT}`;x.textAlign='center';x.textBaseline='top';const ty=pz+7*k;
  const tw=x.measureText('Tu es ici').width;x.fillStyle='#ff3a6a';x.beginPath();x.roundRect?x.roundRect(px-tw/2-6,ty-2,tw+12,fs+6,fs/2):x.rect(px-tw/2-6,ty-2,tw+12,fs+6);x.fill();x.fillStyle='#fff';x.fillText('Tu es ici',px,ty+1);
  /* L1 : chevaux laissés quelque part (ou qui arrivent quand on les a sifflés) : grosse épingle qui rebondit + flèche au bord si hors du cadre */
  planHorses().forEach((h,i)=>{const p=h.root.position,hx=N/2+(PV.cx-p.x)*kk,hz=N/2+(PV.cz-p.z)*kk,b=Math.abs(Math.sin(t*3+i))*3*k;
    if(hx<0||hx>N||hz<0||hz>N){const ex=clamp(hx,24,N-24),ez=clamp(hz,24,N-24),a=Math.atan2(hz-ez,hx-ex);x.save();x.translate(ex,ez);x.rotate(a);x.fillStyle='#8a5a3a';x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.moveTo(16,0);x.lineTo(-10,-12);x.lineTo(-10,12);x.closePath();x.fill();x.stroke();x.restore();
      x.font=`900 ${fs}px ${FFONT}`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.strokeStyle='#5a3a1a';x.lineWidth=4;const lx=clamp(ex,60,N-60),lz=clamp(ez+(ez>N/2?-26:26),20,N-20);x.strokeText('🐴 '+h.name,lx,lz);x.fillText('🐴 '+h.name,lx,lz);return}
    x.fillStyle='rgba(138,90,58,.25)';x.beginPath();x.ellipse(hx,hz,5*k,2.2*k,0,0,7);x.fill();
    const top=hz-14*k-b;x.fillStyle='#8a5a3a';x.strokeStyle='#fff';x.lineWidth=1.4*k;x.beginPath();x.arc(hx,top,6.5*k,PI*.85,PI*2.15);x.lineTo(hx,hz-b);x.closePath();x.fill();x.stroke();
    x.font=`${Math.round(8*k)}px ${FFONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('🐴',hx,top);
    x.font=`900 ${fs}px ${FFONT}`;x.textBaseline='bottom';const lb=h.name+(h.call?' arrive…':' est ici'),lw=x.measureText(lb).width,ly=top-7.5*k;
    x.fillStyle='#8a5a3a';x.beginPath();x.roundRect?x.roundRect(hx-lw/2-6,ly-fs-4,lw+12,fs+6,fs/2):x.rect(hx-lw/2-6,ly-fs-4,lw+12,fs+6);x.fill();x.fillStyle='#fff';x.fillText(lb,hx,ly)});
  /* hors du cadre : flèche au bord qui montre où tu es */
  if(px<0||px>N||pz<0||pz>N){const ex=clamp(px,24,N-24),ez=clamp(pz,24,N-24),a=Math.atan2(pz-ez,px-ex);x.save();x.translate(ex,ez);x.rotate(a);x.fillStyle='#ff3a6a';x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.moveTo(16,0);x.lineTo(-10,-12);x.lineTo(-10,12);x.closePath();x.fill();x.stroke();x.restore()}}
function planHorses(){return typeof HORSES==='undefined'?[]:HORSES.filter(h=>(h.stay||h.call)&&!(RIDE.on&&RIDE.h===h))}
function planLoop(){if($('planBox').hidden){PV.raf=0;return}planFrame();PV.raf=requestAnimationFrame(planLoop)}
function planZoom(f,px,pz){/* garde le point (px,pz) du canvas sous le doigt */const cv=$('planCv'),N=cv.width;if(px==null){px=N/2;pz=N/2}const k0=N/410*PV.z,wx=PV.cx-(px-N/2)/k0,wz=PV.cz-(pz-N/2)/k0;PV.z*=f;planClamp();const k1=N/410*PV.z;PV.cx=wx+(px-N/2)/k1;PV.cz=wz+(pz-N/2)/k1;drawPlan()}
function planMe(){PV.z=Math.max(PV.z,3);const _me=planPos();PV.cx=_me.x;PV.cz=_me.z;drawPlan()}
/* AU7 : le plan s'ouvre aussi dans une maison (« Tu es ici » = la porte de la maison ; se téléporter fait sortir) */
function planPos(){const h=inRoom&&inRoom.h;if(h){const d=h.exitP||h.door;if(d&&d.x!=null)return d}return pl.position}
function openPlan(){const box=$('planBox');box.hidden=false;drawPlan();if(!PV.raf)PV.raf=requestAnimationFrame(planLoop);
  $('planDest').innerHTML=DEST().map(([n,x,z,c],i)=>`<button data-i="${i}" style="--c:${c}"><i></i>${esc(n)}</button>`).join('')}
$('planDest').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=DEST()[+b.dataset.i];if(d)planGo(d[1],d[2])});
{const cv=$('planCv'),P=new Map();let moved=0,pinch=0;const loc=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width*cv.width,(e.clientY-r.top)/r.height*cv.height,cv.width/r.width]};
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,loc(e));if(P.size===1)moved=0;if(P.size===2){const [a,b]=[...P.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1])}});
 cv.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const o=P.get(e.pointerId),n=loc(e);P.set(e.pointerId,n);
   if(P.size===2){const [a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch>0&&d>0){planZoom(d/pinch,(a[0]+b[0])/2,(a[1]+b[1])/2)}pinch=d;moved=99;return}
   const dx=n[0]-o[0],dz=n[1]-o[1];moved+=Math.hypot(dx,dz)/n[2];if(moved>8&&PV.z>1){const k=cv.width/410*PV.z;PV.cx+=dx/k;PV.cz+=dz/k;drawPlan()}});
 const up=e=>{P.delete(e.pointerId);if(P.size<2)pinch=0};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{e.preventDefault();const [px,pz]=loc(e);planZoom(e.deltaY<0?1.25:.8,px,pz)},{passive:false});
 cv.addEventListener('click',e=>{if(moved>8)return;const [px,pz]=loc(e),k=cv.width/410*PV.z,wx=PV.cx-(px-cv.width/2)/k,wz=PV.cz-(pz-cv.height/2)/k;let best=null,bd=9/Math.sqrt(PV.z);DEST().forEach(d=>{const q=Math.hypot(d[1]-wx,d[2]-wz);if(q<bd){bd=q;best=d}});if(best)planGo(best[1],best[2]);else planGo(wx,wz)});
 $('planZin').addEventListener('click',e=>{e.stopPropagation();planZoom(1.6)});$('planZout').addEventListener('click',e=>{e.stopPropagation();planZoom(1/1.6)});$('planMe').addEventListener('click',e=>{e.stopPropagation();planMe()})}
{const _sa=startAct;startAct=function(id){if(id==='plan'){openPlan();return}return _sa(id)}}
addEventListener('keydown',e=>{if(e.code==='KeyM'&&!e.repeat){const b=$('planBox');if(b.hidden)openPlan();else b.hidden=true}});
/* ---------- jouer avec le compagnon : balle, caresse, tour, câlin, friandise ---------- */
const PPL={mode:null,t:0,ball:null,bv:new V3(),stage:'',cool:{}};
{const m=document.createElement('div');m.className='moves';m.id='petMenu';m.hidden=true;m.innerHTML='<button data-p="balle">Lancer la balle</button><button data-p="caresse">Caresser</button><button data-p="tour">Faire un tour</button><button data-p="calin">Câlin</button><button data-p="friandise">Donner une friandise</button><button data-p="x">Fermer</button>';stage.appendChild(m);
 m.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;m.hidden=true;if(b.dataset.p!=='x')petPlay(b.dataset.p)});R.domElement.addEventListener('pointerdown',()=>{m.hidden=true})}
{const _sa=startAct;startAct=function(id){if(id==='trick'){if(!pet){toast('Choisis un compagnon dans la garde-robe');return}if(FRIDE.on||RIDE.on||aiming)return;$('petMenu').hidden=false;return}return _sa(id)}}
PPL.ballG=G(null);{FM(SPH(.09,14,10),PLAIN(0xe2384a),PPL.ballG,null,null,.004);const st=FM(new THREE.TorusGeometry(.09,.018,6,20),PLAIN(0xfff6ea),PPL.ballG,null,[PI/2,0,0],0)}
const petMouth=()=>{const v=new V3();if(pet.head)pet.head.updateWorldMatrix(true,false);pet.head?pet.head.localToWorld(v.set(0,-.02,.14)):v.copy(pet.root.position).add(new V3(0,.4,0));return v};
const front=(d=.9)=>new V3(pl.position.x+Math.sin(yaw)*d,0,pl.position.z+Math.cos(yaw)*d);
FARMPOSE.fpet=(p,t)=>{const k=sm(p/.15)*(1-sm((p-.85)/.15));pel.position.y=.95-.38*k;legs.forEach((l,i)=>{l.h.rotation.x=-1.3*k*(i?1:.6);l.k.rotation.x=2.1*k*(i?1:.8)});sp.rotation.x=.45*k;ARM_R.sh.rotation.set(-1.1*k,0,-.1);ARM_R.e.rotation.set(-.3+Math.sin(t*7)*.25*k,0,0);hg.rotation.x=.35*k;return 'happy'};
FARMPOSE.fclap=(p,t)=>{arms.forEach(a=>{a.sh.rotation.set(-1.25,0,a.s*(-.35+Math.abs(Math.sin(t*10))*.3));a.e.rotation.set(-.6,0,0)});return 'happy'};
function petPlay(kind){if(!pet)return;const now=performance.now()/1000;const reward=(n)=>{if(!PPL.cool[kind]||now-PPL.cool[kind]>20){PPL.cool[kind]=now;addPts(n);popText('+'+n,pl.position.clone().add(new V3(0,1.9,0)))}};PPL.reward=reward;
  const hearts=(v,n=8)=>PN.burst(v.x,v.y+.4,v.z,n,1,{c:0xff5a9a,s:.1,life:1.1,h:2,g:-.4});PPL.hearts=hearts;
  if(PPL.mode)petStop();if(kind!=='balle'){yaw=cy;pl.rotation.y=yaw}
  if(kind==='balle'){act={id:'fthrow',t:0,dur:.9,lock:true};PPL.mode='balle';PPL.stage='aim';PPL.t=0;toast('Va chercher !')}
  else if(kind==='caresse'){PPL.mode='caresse';PPL.t=0;pet.goal=front(.75);act={id:'fpet',t:0,dur:3,lock:true};toast('Câlins et caresses !')}
  else if(kind==='tour'){petTrick();act={id:'fclap',t:0,dur:1.4,lock:true};setTimeout(()=>{if(pet){hearts(pet.root.position);reward(1)}},900);toast('Bravo, quel beau tour !')}
  else if(kind==='calin'){PPL.mode='calin';PPL.t=0;pet.goal=front(.6);toast('Viens dans mes bras !')}
  else if(kind==='friandise'){PPL.mode='friandise';PPL.t=0;pet.goal=front(.75);act={id:'offer',t:0,dur:ONE.offer,fired:1};const tr=G(S);FM(new THREE.TorusGeometry(.05,.025,6,12),PLAIN(0xc8843a),tr,null,null,.002);PPL.treat=tr;toast('Une petite friandise…')}}
function petStop(){if(pet){pet.goal=null;pet.carry=null;pet.sitT=0}if(PPL.ball&&PPL.ball.parent)PPL.ball.parent.remove(PPL.ball);if(PPL.treat&&PPL.treat.parent)PPL.treat.parent.remove(PPL.treat);PPL.mode=null;if(useHold==='hug'&&PPL.hug){useHold=null;PPL.hug=false}}
VILLAGE.anim.push(t=>{const dt=clamp(t-(PPL.t0||t),0,.05);PPL.t0=t;if(pet&&pet.happyT>0)pet.happyT-=dt;if(pet&&pet.sitT>0)pet.sitT-=dt;if(!PPL.mode||!pet)return;PPL.t+=dt;const P=pet,pr=P.root.position;
  if(FRIDE.on||RIDE.on){petStop();return}
  if(PPL.mode==='balle'){
    if(PPL.stage==='aim'&&PPL.t>.42){PPL.stage='fly';const b=PPL.ballG;PPL.ball=b;S.add(b);const v=new V3();wp(ARM_R.hd,v);b.position.copy(v);PPL.bv.set(Math.sin(yaw)*6.5,3.6,Math.cos(yaw)*6.5)}
    else if(PPL.stage==='fly'||PPL.stage==='roll'){const b=PPL.ball;PPL.bv.y-=12*dt;b.position.addScaledVector(PPL.bv,dt);collide(b.position,.09,AREA);const gy=(inRoom?inRoom.room.L&&curLv()*inRoom.room.H:0)+(AREA==='out'?outH(b.position.x,b.position.z):0)+.09;
      if(b.position.y<gy){b.position.y=gy;if(PPL.bv.y<-1.2){PPL.bv.y*=-.45;PN.burst(b.position.x,gy,b.position.z,5,.6,{c:0xd8c8a0,s:.06,life:.4,g:4})}else{PPL.bv.y=0;PPL.stage='roll'}PPL.bv.x*=.75;PPL.bv.z*=.75}
      b.rotation.x+=PPL.bv.length()*dt*4;P.goal=b.position.clone();if(PPL.t>.7&&Math.hypot(pr.x-b.position.x,pr.z-b.position.z)<.45&&b.position.y<gy+.4){PPL.stage='back';P.happyT=3}}
    else if(PPL.stage==='back'){PPL.ball.position.copy(petMouth());P.goal=front(.8);if(Math.hypot(pr.x-P.goal.x,pr.z-P.goal.z)<.35){PPL.stage='drop';PPL.t2=0;S.remove(PPL.ball);PPL.hearts(pr);PPL.reward(2);toast('Il te rapporte la balle !');P.sitT=1.6}}
    else if(PPL.stage==='drop'){P.goal=null;PPL.t2+=dt;if(PPL.t2>1)petStop()}
    if(PPL.t>14)petStop()}
  else if(PPL.mode==='caresse'){P.goal=front(.75);if(Math.hypot(pr.x-P.goal.x,pr.z-P.goal.z)<.5){P.sitT=.3;P.happyT=.5;if(Math.random()<.1)PPL.hearts(pr,3)}if(PPL.t>3.1){PPL.reward(1);petStop()}}
  else if(PPL.mode==='calin'){if(!P.carry){P.goal=front(.6);if(Math.hypot(pr.x-P.goal.x,pr.z-P.goal.z)<.45||PPL.t>3){P.goal=null;P.vy=3.2;P.carry=()=>{const v=new V3();wp(sp,v);return v.add(new V3(Math.sin(yaw)*.25,-.05,Math.cos(yaw)*.25))};useHold='hug';PPL.hug=true;PPL.t=0;PPL.hearts(pr,12);PPL.reward(1)}}
    else{P.happyT=.5;if(Math.random()<.04)PPL.hearts(pr,2);const mv=Math.hypot(jx,jy)>.3||keys.KeyW||keys.KeyS||keys.KeyA||keys.KeyD;if(PPL.t>4.5||mv&&PPL.t>.8){const f=front(.7);P.carry=null;P.root.position.set(f.x,0,f.z);P.y=.4;P.vy=1;petStop()}}}
  else if(PPL.mode==='friandise'){const tr=PPL.treat;if(PPL.t<1.2){const v=new V3();wp(ARM_R.hd,v);tr.position.copy(v)}P.goal=front(.75);
    if(PPL.t>1.2&&Math.hypot(pr.x-P.goal.x,pr.z-P.goal.z)<.5){if(!PPL.ate){PPL.ate=1;P.sitT=2;tr.position.copy(petMouth())}tr.scale.multiplyScalar(1-dt*1.5);if(tr.scale.x<.15){PPL.ate=0;PPL.hearts(pr,10);P.happyT=2;PPL.reward(1);toast('Miam ! Ton compagnon adore ça.');petStop()}}
    if(PPL.t>8){PPL.ate=0;petStop()}}});
/* ---------- lamps: switch on / off ---------- */
const LAMPRE=/^(Lampadaire|Lampe|Bougies|Guirlande|Lanterne|Lustre)/;
function toggleLamp(it,silent){it.off=!it.off;it.g.traverse(o=>{if(!o.isMesh||o.userData.ol||!o.material||!o.material.isMeshBasicMaterial||o.material.map)return;
    if(!o.userData.lc){o.material=o.material.clone();o.userData.lc=o.material.color.clone();o.userData.bulb0=o.userData.bulb}
    if(it.off){o.userData.bulb=undefined;o.material.color.copy(o.userData.lc).lerp(new THREE.Color(0x3a3448),.75)}else{o.userData.bulb=o.userData.bulb0;o.material.color.copy(o.userData.lc)}});
  if(silent)return;if(inRoom&&inRoom.room.items.includes(it)&&VILLAGE.houses.some(q=>q.room===inRoom.room))persistRoom(inRoom.room);const v=it.g.localToWorld(new V3(0,1.2,0));if(!it.off)PA.burst(v.x,v.y,v.z,16,1,{c:0xfff2a0,s:.07,life:.6,h:1});toast(it.off?'Lumière éteinte':'Lumière allumée')}
CTXP.push(()=>{if(!inRoom||aiming||FRIDE.on||place)return [];const lv=curLv();let best=null,bd=1.6;inRoom.room.items.forEach(it=>{if(it.lv!==lv||!LAMPRE.test(FURN[it.id][0]))return;const w=it.g.localToWorld(new V3());const d=Math.hypot(w.x-pl.position.x,w.z-pl.position.z);if(d<bd){bd=d;best=it}});
  return best?[{label:best.off?'Allumer la lumière':'Éteindre la lumière',fn:()=>toggleLamp(best),prio:4}]:[]});
