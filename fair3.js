'use strict';
/* ===== Grand champ de foire (nuit 5) : la fête foraine et l'Allée des jeux réunies dans une seule grande fête,
   une seule clôture, un sol commun, une allée centrale, autos tamponneuses, course de chevaux de bois, nouveaux kiosques ===== */
const BIGF={poly:[[30.0,25.8],[35.3,20.5],[50,20.5],[61.8,32.3],[61.8,59.5],[61.8,64.5],[61.8,72],[63,73.2],[63,103.5],[44.5,103.5],[38.5,103.5],[20.8,103.5],[20.8,95.5],[20.8,88.5],[20.8,35.3],[25.8,30.0]],gaps:[[15,0],[12,13],[9,10],[4,5]]/* AD10 : [4,5] = entrée est, côté écuries (points ajoutés : les autres numéros ont avancé de 2) */,cars:[],race:null};
occ(20,18,64,64);
{const g=G(S);
 /* common sandy ground under everything */
 {const sh=new THREE.Shape();BIGF.poly.forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z));const sg=new THREE.ShapeGeometry(sh);sg.rotateX(-PI/2);wuv(sg,.32);const m=new THREE.Mesh(sg,tm(0xf0d6a8,'sand'));m.position.y=.012;m.receiveShadow=true;g.add(m)}
 /* the single fence (same style as the old round one), gaps for the main arch (SW) and the north-west gate */
 const P=BIGF.poly,gap=new Set(BIGF.gaps.map(([a,b])=>a+','+b));let ci=0;
 for(let i=0;i<P.length;i++){const j=(i+1)%P.length;if(gap.has(i+','+j))continue;const [x0,z0]=P[i],[x1,z1]=P[j],L_=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L_/1.85)),ang=Math.atan2(z1-z0,x1-x0);
   for(let k=0;k<=n;k++){const x=lerp(x0,x1,k/n),z=lerp(z0,z1,k/n);inst('ffp',rbox(.14,1,.14,.03,1),PLAIN(0xfff6ea),S,[x,.5,z]);inst('ffc'+(ci%2),SPH(.1,10,8),PLAIN(ci%2?0xe2384a:0x3a8ae0),S,[x,1.06,z]);ci++
     if(k<n){const cx=lerp(x0,x1,(k+.5)/n),cz=lerp(z0,z1,(k+.5)/n),l=L_/n;[.38,.74].forEach(y=>inst('ffr',new THREE.BoxGeometry(1,.08,.06),PLAIN(0xfff6ea),S,[cx,y,cz],[0,-ang,0],[l,1,1]));inst('ffb'+(ci%3),new THREE.BoxGeometry(1,.26,.03),PLAIN([0xe2384a,0xffd23a,0x3a8ae0][ci%3]),S,[cx,.56,cz],[0,-ang,0],[l*.8,1,1],false)}}
   colBox((x0+x1)/2,(z0+z1)/2,L_/2,.12,-ang);COL[COL.length-1].ht=1.18/* AI2 : hauteur connue (poteaux + boules) */}
 /* north-west gate: two striped posts + sign, facing the path from the climbing park */
 {const a=G(g,[20.8,0,92],[0,PI/2,0]);[-3.5,3.5].forEach(x=>{FM(CYL(.2,.22,4.6,12),tmap(stripeT('#3a8ae0','#fff6ea',8),[1,3]),a,[x,2.3,0],null,.004);FM(SPH(.3,12,10),SHINY(0xffc83a),a,[x,4.75,0],null,0);colCirc(20.8,92+x,.24)});
   const sm=new THREE.Mesh(new THREE.PlaneGeometry(6.6,1),fsignMat('FÊTE FORAINE · ENTRÉE NORD',{w:1200,h:180,bg:'#3a8ae0'}));sm.position.set(0,4.1,0);a.add(sm);const sb=sm.clone();sb.rotation.y=PI;sb.position.z=-.02;a.add(sb)}
 /* central midway: from the back of the round fair to the games alley */
 {/* S2 : l'allée va maintenant jusqu'au sol de l'Allée des jeux (z 87,5) ; le stand d'anneaux qui la bouchait est déplacé (fair2.js) */
   const pg=new THREE.PlaneGeometry(4,25.6);pg.rotateX(-PI/2);wuv(pg,.45);const pm=new THREE.Mesh(pg,tm(0xfff0d8,'cobble'));pm.position.set(41.5,.02,74.8);pm.receiveShadow=true;g.add(pm);
   [-1,1].forEach(s=>{const cb=new THREE.Mesh(new THREE.BoxGeometry(.14,.12,25.6),tm(0xd8d0c4,'stone'));cb.position.set(41.5+s*2.07,.06,74.8);g.add(cb)});
   [[38.6,66],[44.4,70],[38.6,78],[44.4,82]].forEach(([x,z])=>lampPost(x,z));
   /* S11 : les pavés continuent de l'Allée des jeux jusqu'à la porte nord (autos tamponneuses) : avant, ils s'arrêtaient au milieu de la fête */
   {const L2=103.4-87.6,pg2=new THREE.PlaneGeometry(4,L2);pg2.rotateX(-PI/2);wuv(pg2,.45);const pm2=new THREE.Mesh(pg2,tm(0xfff0d8,'cobble'));pm2.position.set(41.5,.02,87.6+L2/2);pm2.receiveShadow=true;g.add(pm2);
    [-1,1].forEach(s=>{const cb=new THREE.Mesh(new THREE.BoxGeometry(.14,.12,L2),tm(0xd8d0c4,'stone'));cb.position.set(41.5+s*2.07,.06,87.6+L2/2);g.add(cb)})}
   /* bunting across the midway */for(let k=0;k<4;k++){const z=64+k*6.5;catenary(g,[38.9,3.4,z],[44.1,3.4,z],.5,10,(p,i)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(.2,.36,3),PLAIN(FLAGC[(i+k)%FLAGC.length]));m.position.copy(p);m.position.y-=.22;m.rotation.x=PI;g.add(m)});
     [38.9,44.1].forEach(x=>{FM(CYL(.06,.08,3.5,8),PLAIN(0xfff6ea),g,[x,1.75,z],null,.003);colCirc(x,z,.09)})}
   [[38.8,72.5,PI/2],[44.2,76.5,-PI/2]].forEach(([x,z,r])=>{const b=G(g,[x,0,z],[0,r,0]);bench(b);colBox(x,z,.35,.95)})}
}
/* ---------- new snacks: crêpes, gaufres, pommes d'amour ---------- */
addEventListener('load',()=>{Object.assign(SNACKS,{crepe:{n:'Crêpe au sucre',p:12,bites:3,verb:'Manger',fx:'vitesse',empty:'papier'},gaufre:{n:'Gaufre',p:14,bites:3,verb:'Manger',fx:'saut',empty:'papier'},
  pomme:{n:'Pomme d’amour',p:10,bites:4,verb:'Manger',fx:'etoiles',empty:'baton'}});
{const _sm=snackMesh;snackMesh=function(k,empty){if(k==='papier'||((k==='crepe'||k==='gaufre')&&empty)){const g=G(null);FM(new THREE.ConeGeometry(.05,.1,10,1,true),new THREE.MeshToonMaterial({color:0xfff6ea,gradientMap:grad,side:THREE.DoubleSide}),g,[0,0,0],[PI,0,0],.002);return g}
  if(k==='crepe'){const g=G(null);FM(new THREE.ConeGeometry(.05,.1,10,1,true),new THREE.MeshToonMaterial({color:0xfff6ea,gradientMap:grad,side:THREE.DoubleSide}),g,[0,0,0],[PI,0,0],.002);FM(new THREE.ConeGeometry(.045,.14,10),PLAIN(0xf0c070),g,[0,.06,0],[PI,0,0],.002);return g}
  if(k==='gaufre'){const g=G(null);FM(rbox(.11,.02,.08,.008,1),tm(0xe8b060,'tiles'),g,[0,.05,0],[PI/2.4,0,0],.002);FM(rbox(.11,.004,.08,.002,1),PLAIN(0xffffff),g,[0,.062,.004],[PI/2.4,0,0],0);return g}
  if(k==='pomme'){const g=G(null);FM(CYL(.006,.006,.22,5),WOOD(0xd8b070),g,[0,.02,0],null,0);FM(SPH(.05,12,10),SHINY(0xd8203a),g,[0,.15,0],null,.002);return g}
  return _sm(k,empty)}}});
/* ---------- kiosks along the midway ---------- */
BIGF.kiosks=[];
{const ks=[[36.2,64.6,PI/2,'Crêpes & gaufres','#ff8a3a',['crepe','gaufre']],[46.8,64.6,-PI/2,'Pommes d’amour','#e2384a',['pomme','barbe']]];
 ks.forEach(([x,z,r,t,col,list])=>{const g=G(S,[x,0,z],[0,r,0]);W(2.4,.16,2,tm(0xd8d0c4,'stone'),g,0,.08,0,0,true,.7);W(2.1,1.05,1.6,tmap(stripeT(col,'#fff6ea',8),[1,1]),g,0,.68,-.1,0,true);
   W(2.3,.1,.7,WOOD(0xc8935a),g,0,1.25,.62,0,false);[-1,1].forEach(s=>W(.1,2.4,.1,WOOD(0x8a5a3a),g,s*1.05,1.3,.9,0,false));W(2.1,2.3,.1,tmap(stripeT(col,'#fff6ea',8),[1,1]),g,0,1.3,-.9,0,true);
   const rf=new THREE.Mesh(new THREE.BoxGeometry(2.8,.14,2.4),new THREE.MeshToonMaterial({map:awningTex(col),gradientMap:grad}));rf.position.set(0,2.55,0);rf.rotation.x=.08;g.add(rf);
   const sg=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.5),fsignMat(t,{w:900,h:180,bg:col}));sg.position.set(0,2.95,.95);g.add(sg);
   if(list[0]==='crepe'){FM(CYL(.32,.32,.05,20),SHINY(0x3a3046),g,[-.45,1.33,.45],null,.002);FM(CYL(.28,.28,.012,20),PLAIN(0xf0c070),g,[-.45,1.36,.45],null,0);for(let i=0;i<4;i++)FM(rbox(.2,.03,.14,.01,1),tm(0xe8b060,'tiles'),g,[.35+i*.05,1.33+i*.03,.45],null,.001)}
   else for(let i=0;i<7;i++){FM(CYL(.006,.006,.22,5),WOOD(0xd8b070),g,[-.6+i*.2,1.42,.45],null,0);FM(SPH(.06,10,8),SHINY(i%3?0xd8203a:0xff9ad8),g,[-.6+i*.2,1.56,.45],null,.002)}
   g.updateMatrixWorld(true);colBox(x,z,1.05,1.25,r);const f=g.localToWorld(new V3(0,0,1.9));BIGF.kiosks.push({p:f,t,list})})}
CTXP.push(()=>{if(AREA!=='out'||FRIDE.on)return [];const x=pl.position.x,z=pl.position.z,out=[];BIGF.kiosks.forEach(k=>{if(Math.hypot(k.p.x-x,k.p.z-z)<2.6)out.push({label:'Acheter · '+k.t,prio:5,fn:()=>snackMenu(k.t,k.list)})});return out});

/* ---------- autos tamponneuses (L3) : grande piste (33 × 18 m, 5 fois l'ancienne) au nord de la fête, sortie par la porte nord.
   On conduit vraiment (joystick / flèches) ; chocs et rebonds (vitesses échangées le long du choc, rebond sur les bords), vibration du téléphone à chaque choc.
   Jeu de français : 4 autos portent un mot ; tamponne celle de la bonne réponse ! ---------- */
const RK={x:41.5,z:115.5,w:33,d:18};BIGF.rink=Object.assign(RK,{ent:{x:41.5,z:104.6}});BIGF.drv={on:false,cars:[],me:null,hitT:0,shake:0};
occ(20,104,64,125.5);
function bumperCar(g,col){const c=G(g);
  FM(rbox(1.3,.32,.9,.14,2),SHINY(col),c,[0,.28,0],null,.006);const b=FM(new THREE.TorusGeometry(.6,.09,8,24),PLAIN(0x2a2733),c,[0,.18,0],[PI/2,0,0],.004);b.scale.set(1.18,.82,1);
  FM(rbox(.42,.5,.7,.1,2),SHINY(col),c,[-.42,.55,0],null,.005);FM(rbox(.6,.08,.62,.04,1),PLAIN(0x2a2733),c,[.05,.46,0],null,.003);FM(CYL(.03,.03,.3,6),PLAIN(0x2a2733),c,[.38,.55,0],[0,0,.5],0);FM(new THREE.TorusGeometry(.1,.02,6,16),PLAIN(0x2a2733),c,[.44,.68,0],[0,PI/2,.5],0);
  FM(CYL(.025,.025,3.1,6),SHINY(0xc0c8d8),c,[-.55,2.1,0],null,0);const sp=new THREE.Mesh(SPH(.08,8,6),LIT(0xfff2a0));sp.position.set(-.55,3.62,0);c.add(sp);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.62),new THREE.MeshBasicMaterial({transparent:true,side:THREE.DoubleSide}));fl.position.set(-.55,3.15,0);fl.visible=false;c.add(fl);return {c,sp,fl}}
{const g=G(S,[RK.x,0,RK.z]);BIGF.rinkG=g;const D=BIGF.drv;
 const fl=new THREE.Mesh(new THREE.BoxGeometry(RK.w,.16,RK.d),tm(0x5a6a8a,'tiles'));fl.position.y=.08;fl.receiveShadow=true;g.add(fl);
 /* barrière en caoutchouc */[[0,RK.d/2,RK.w,.3],[0,-RK.d/2,RK.w,.3],[RK.w/2,0,.3,RK.d],[-RK.w/2,0,.3,RK.d]].forEach(([x,z,a,b],i)=>FM(rbox(a,.45,b,.08,1),PLAIN(i%2?0xffd23a:0xe2384a),g,[x,.38,z],null,.004));
 /* grand toit sur poteaux, guirlandes */for(let i=0;i<=4;i++)[-1,1].forEach(sz=>FM(CYL(.14,.16,4.6,10),tmap(stripeT('#ffd23a','#3a3046',8),[1,3]),g,[-RK.w/2+.1+i*(RK.w-.2)/4,2.3,sz*(RK.d/2-.1)],null,.004));
 {const rf=new THREE.Mesh(new THREE.BoxGeometry(RK.w+1,.3,RK.d+1),new THREE.MeshToonMaterial({map:awningTex('#3a8ae0'),gradientMap:grad}));rf.position.y=4.7;g.add(rf);FM(new THREE.BoxGeometry(RK.w+1.1,.5,RK.d+1.1),PLAIN(0xfff6ea),g,[0,4.45,0],null,.004);
  const grid=new THREE.Mesh(new THREE.PlaneGeometry(RK.w,RK.d),new THREE.MeshBasicMaterial({color:0x2a2a40,side:THREE.DoubleSide}));grid.rotation.x=PI/2;grid.position.y=4.18;g.add(grid);
  const pts=[];for(let i=0;i<24;i++){pts.push([-RK.w/2+.4+i*(RK.w-.8)/23,4.15,RK.d/2+.3]);pts.push([-RK.w/2+.4+i*(RK.w-.8)/23,4.15,-RK.d/2-.3])}ibulbs(g,pts);
  [-1,1].forEach(s=>{const sg=new THREE.Mesh(new THREE.PlaneGeometry(9,1.2),fsignMat('AUTOS TAMPONNEUSES',{w:1100,h:150,bg:'#e2384a'}));sg.position.set(0,4.45,s*(RK.d/2+.57));if(s<0)sg.rotation.y=PI;g.add(sg)})}
 colBox(RK.x,RK.z,RK.w/2+.15,RK.d/2+.15);
 /* porte nord de la fête, face à la piste */{const a=G(S,[41.5,0,103.5]);[-3,3].forEach(x=>{FM(CYL(.2,.22,4.6,12),tmap(stripeT('#e2384a','#fff6ea',8),[1,3]),a,[x,2.3,0],null,.004);FM(SPH(.3,12,10),SHINY(0xffc83a),a,[x,4.75,0],null,0);colCirc(41.5+x,103.5,.24)});
   const sm=new THREE.Mesh(new THREE.PlaneGeometry(5.6,.9),fsignMat('AUTOS TAMPONNEUSES →',{w:1100,h:170,bg:'#e2384a'}));sm.position.set(0,4.1,0);a.add(sm);const sb=sm.clone();sb.rotation.y=PI;sb.position.z=-.02;a.add(sb);
   /* S11 : pavés jusqu'au bord de la piste */const pg=new THREE.PlaneGeometry(5,3);pg.rotateX(-PI/2);wuv(pg,.45);const pm=new THREE.Mesh(pg,tm(0xfff0d8,'cobble'));pm.position.set(0,.03,1.5);a.add(pm)}
 const cols=[0xe2384a,0x3a8ae0,0x2fbf8a,0xffd23a,0x9a5cff,0xff7ab0,0xff8a2a,0x5ad8ff,0x8ad85a,0xffffff,0x3a3046];
 for(let i=0;i<11;i++){const {c,sp,fl}=bumperCar(g,cols[i]);c.position.set(rnd(-13,13),.16,rnd(-6,6));c.rotation.y=rnd(0,TAU);GR.dyn.add(c);
   BIGF.cars.push({g:c,spark:sp,flag:fl,vx:0,vz:0,h:c.rotation.y,ai:true,tg:null,word:null,spd:rnd(1.8,2.8)})}
 VILLAGE.ground.push((x,z)=>D.on&&Math.abs(x-RK.x)<RK.w/2&&Math.abs(z-RK.z)<RK.d/2?.58:0);
 const R_=.72,hw=RK.w/2-.85,hd=RK.d/2-.75,E_=.85;
 const hitFx=(p,imp,mine)=>{const w=g.localToWorld(p.clone());PA.burst(w.x,.7,w.z,Math.round(6+imp*6),1.5+imp,{c:0xffd23a,s:.05,life:.35,h:1});
   if(mine&&performance.now()-D.hitT>90){D.hitT=performance.now();D.shake=Math.min(.35,.08+imp*.06);try{if(navigator.vibrate)navigator.vibrate(Math.round(Math.min(220,30+imp*45)))}catch(_){}try{SFX.play(imp>2?'land':'pop')}catch(_){}}};
 const run=dt=>{const on=D.on,cars=BIGF.cars;
   for(const c of cars){const p=c.g.position;let thr=0,steer=0;
     /* O3 : auto d'un copain en ligne (reseau2.js) : elle suit sa position, et peut nous tamponner */
     if(c.net&&c.nt){const n=c.nt,ox=p.x,oz=p.z,k=Math.min(1,dt*9);p.x+=(n.x-p.x)*k;p.z+=(n.z-p.z)*k;c.vx=(p.x-ox)/dt;c.vz=(p.z-oz)/dt;let dh=n.h-c.h;dh=Math.atan2(Math.sin(dh),Math.cos(dh));c.h+=dh*k;continue}
     if(!c.ai){thr=clamp(jy+((keys.ArrowUp||keys.KeyW)?1:0)-((keys.ArrowDown||keys.KeyS)?1:0),-1,1);steer=clamp(jx+((keys.ArrowRight||keys.KeyD)?1:0)-((keys.ArrowLeft||keys.KeyA)?1:0),-1,1)}
     else{if(!c.tg||Math.hypot(c.tg.x-p.x,c.tg.z-p.z)<1.5||Math.random()<dt*.15){const me=D.me;c.tg=on&&me&&!c.word&&Math.random()<.35?{x:me.g.position.x,z:me.g.position.z}:{x:rnd(-hw,hw),z:rnd(-hd,hd)}}
       const want=Math.atan2(-(c.tg.z-p.z),c.tg.x-p.x);let dh=want-c.h;dh=Math.atan2(Math.sin(dh),Math.cos(dh));steer=-clamp(dh*2,-1,1);const fs=c.vx*Math.cos(c.h)-c.vz*Math.sin(c.h);thr=fs<(on?(c.word?1.9:c.spd):1.2)?.7:0}
     const fx=Math.cos(c.h),fz=-Math.sin(c.h);let fwd=c.vx*fx+c.vz*fz,lat=-c.vx*fz+c.vz*fx;
     fwd+=thr*(c.ai?4:7)*dt;fwd*=Math.exp(-.9*dt);lat*=Math.exp(-3.5*dt);const mx=c.ai?3.2:5.6;fwd=clamp(fwd,-mx*.6,mx);
     c.h-=steer*(c.ai?1.8:2.6)*dt*(Math.abs(fwd)>.3?Math.sign(fwd):1);c.vx=fwd*fx-lat*fz;c.vz=fwd*fz+lat*fx;
     p.x+=c.vx*dt;p.z+=c.vz*dt;
     /* bords : rebond */let imp=0;if(p.x>hw){p.x=hw;if(c.vx>0){imp=c.vx;c.vx=-c.vx*E_}}if(p.x<-hw){p.x=-hw;if(c.vx<0){imp=-c.vx;c.vx=-c.vx*E_}}if(p.z>hd){p.z=hd;if(c.vz>0){imp=c.vz;c.vz=-c.vz*E_}}if(p.z<-hd){p.z=-hd;if(c.vz<0){imp=-c.vz;c.vz=-c.vz*E_}}
     if(imp>.6){c.h+=rnd(-.25,.25)*imp*.3;hitFx(p.clone().setY(.5),imp,!c.ai)}}
   /* chocs entre autos : on échange les vitesses le long de la ligne du choc (masses égales) */
   for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++){const a=cars[i],b=cars[j],p=a.g.position,q=b.g.position,dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz);if(d>=2*R_||d<1e-4)continue;
     const nx=dx/d,nz=dz/d,push=(2*R_-d)/2;p.x-=nx*push;p.z-=nz*push;q.x+=nx*push;q.z+=nz*push;const vA=a.vx*nx+a.vz*nz,vB=b.vx*nx+b.vz*nz,vr=vB-vA;if(vr>=0)continue;const J=-(1+E_)*vr/2;
     a.vx-=J*nx;a.vz-=J*nz;b.vx+=J*nx;b.vz+=J*nz;a.h+=rnd(-.3,.3)*J*.25;b.h+=rnd(-.3,.3)*J*.25;const mine=!a.ai||!b.ai;if(J>.3)hitFx(p.clone().add(q).multiplyScalar(.5).setY(.5),J,mine);
     const myv=!a.ai?vA:(!b.ai?-vB:0);/* c'est moi qui tamponne (j'allais vers l'autre) */
     if(on&&mine&&J>.5&&myv>.8&&FGM.st===DRVST&&FGM.phase==='play'){const o=a.ai?a:b;if(o.word){const ok=o.word===DRVST.q[1];const w=g.localToWorld(o.g.position.clone().setY(2.6));fairAnswer(ok,w,DRVST.q[1])}}}
   for(const c of cars){c.g.rotation.y=c.h;c.spark.visible=Math.random()<(on?.7:.25)}};
 VILLAGE.anim.push(t=>{const dt=clamp(t-(BIGF.t||t),0,.05);BIGF.t=t;if(!dt)return;if(!D.on&&Math.abs(pl.position.x-RK.x)>70)return;run(dt)})}
FARMPOSE.fdrive=(p,t)=>{FARMPOSE.fseat(p,t);arms.forEach(a=>{a.sh.rotation.set(-1.05,0,a.s*-.12);a.e.rotation.set(-.45,0,0)});return 'happy'};
const DRVQ=(typeof QB!=='undefined'?QB:[]).concat(typeof QARC!=='undefined'?QARC:[]);
const DRVST={name:'Autos tamponneuses (conduire)',g:BIGF.rinkG,spot:[-4.2,0,-RK.d/2-1.4],lab:'📚 Autos tamponneuses + jeu de français',yaw:()=>{const c=BIGF.drv.me;return c?Math.atan2(Math.cos(c.h),-Math.sin(c.h)):PI},joy:true,unit:'Question',bank:DRVQ.map((q,i)=>i),n:8,win:'As du volant et des mots !',
  cam:[[0,4,-14],[0,0,0]],camP:[[0,5,-15],[0,0,0]],fovL:55,fovP:70,hint:'Conduis avec le joystick (ou les flèches) et tamponne l’auto qui porte la bonne réponse !',
  start(){const D=BIGF.drv,me=BIGF.cars[0];D.on=true;D.me=me;me.ai=false;me.g.position.set(0,.16,-RK.d/2+1.5);me.vx=me.vz=0;me.h=-PI/2;standPose('fdrive');$('joy').hidden=false},
  stop(){const D=BIGF.drv;D.on=false;if(D.me)D.me.ai=true;D.me=null;this.spot=[-4.2,0,-RK.d/2-1.4];BIGF.cars.forEach(c=>{c.word=null;c.flag.visible=false});pl.position.y=0;
    const e=RK.ent;setTimeout(()=>{if(!FGM.st){pl.position.set(e.x,0,e.z+.8);yaw=PI}},0)},
  ask(qi){const q=DRVQ[qi];this.q=q;const opts=fshuffle([q[1],...q[2]]).slice(0,4);const ai=fshuffle(BIGF.cars.filter(c=>c.ai&&!c.net));BIGF.cars.forEach(c=>{c.word=null;c.flag.visible=false});
    opts.forEach((w,i)=>{const c=ai[i];c.word=w;if(c.flag.material.map)c.flag.material.map.dispose();c.flag.material.map=tagTex(w,OPTC[i%5]);c.flag.material.needsUpdate=true;c.flag.visible=true});
    fairQ(q[0].replace('___','……'),'Autos tamponneuses · tamponne la bonne réponse');fairOpts(opts,false)},
  tick(dt,t){const D=BIGF.drv,c=D.me;if(!c)return;const p=c.g.position;this.spot=[p.x,0,p.z];pl.position.y=.42;
    BIGF.cars.forEach(k=>{if(k.word)k.flag.lookAt(C.position)});
    const fx=Math.cos(c.h),fz=-Math.sin(c.h),sh=D.shake;D.shake=Math.max(0,D.shake-dt*1.2);const sx=sh?rnd(-sh,sh):0,sy=sh?rnd(-sh,sh):0;
    this.cam[0]=[p.x-fx*5.5+sx,3.2+sy,p.z-fz*5.5];this.cam[1]=[p.x+fx*3,.9,p.z+fz*3];this.camP[0]=[p.x-fx*6.5+sx,4+sy,p.z-fz*6.5];this.camP[1]=this.cam[1]}};
STANDS.push(DRVST);
/* O3 : mode libre, sans jeu de français : on conduit et on tamponne les copains en ligne (leurs autos apparaissent sur la piste) */
const DRVL=Object.assign({},DRVST,{name:'Autos tamponneuses (libre)',spot:[4.2,0,-RK.d/2-1.4],lab:'🚗 Autos tamponneuses libres (sans questions)',unit:'Tour',bank:[0],n:1,win:'Belle balade !',
  hint:'Mode libre : conduis et tamponne qui tu veux (les copains en ligne aussi) ! « Quitter » pour sortir.',
  stop(){DRVST.stop.call(this);this.spot=[4.2,0,-RK.d/2-1.4]},
  ask(){BIGF.cars.forEach(c=>{c.word=null;c.flag.visible=false});fairQ('Conduis librement !','Autos tamponneuses · mode libre (sans questions)');fairOpts([],false);FGM.phase='libre'}});
STANDS.push(DRVL);
/* T1 : deux panneaux bien distincts devant la piste, chacun au-dessus de son départ (rond de couleur au sol) */
[[DRVST,'#2f6ae0','📚 Jeu de français','Autos tamponneuses',-1],[DRVL,'#2f9a5a','🚗 Conduite libre','Autos tamponneuses',1]].forEach(([st,col,t1,t2,sd])=>{const [x0,,z]=st.spot,x=x0+sd*1.7,g=G(BIGF.rinkG,[x,0,z+.3]);
  [-.85,.85].forEach(px=>FM(CYL(.06,.07,2.4,8),PLAIN(0xfff6ea),g,[px,1.2,0],null,.004));
  const cv=document.createElement('canvas');cv.width=640;cv.height=300;const c=cv.getContext('2d');c.fillStyle=col;c.beginPath();c.roundRect?c.roundRect(6,6,628,288,40):c.rect(6,6,628,288);c.fill();
  c.lineWidth=10;c.strokeStyle='#fff';c.stroke();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font='bold 64px sans-serif';c.fillText(t1,320,110);c.font='bold 44px sans-serif';c.fillText(t2,320,200);
  const tx=new THREE.CanvasTexture(cv);const m=new THREE.MeshBasicMaterial({map:tx});
  const a=new THREE.Mesh(new THREE.PlaneGeometry(2,.94),m);a.position.set(0,2.05,-.02);g.add(a);const b=a.clone();b.rotation.y=PI;b.position.z=.02;g.add(b);
  const d=new THREE.Mesh(new THREE.CircleGeometry(.7,24).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.55}));d.position.set(x0,.03,z);BIGF.rinkG.add(d);
  colCirc(RK.x+x-.85,RK.z+z+.3,.1);colCirc(RK.x+x+.85,RK.z+z+.3,.1)});
/* ancien emplacement de la petite piste, dans la fête : bancs, fleurs et un panneau vers la nouvelle piste */
{const g=G(S,[29.5,0,73]);[[-3,0,PI/2],[3,0,-PI/2]].forEach(([x,z,r])=>{const b=G(g,[x,0,z],[0,r,0]);bench(b);colBox(29.5+x,73+z,.35,.95)});
 [[0,-2.5],[0,2.5]].forEach(([x,z])=>{FM(CYL(.9,1,.5,16),tm(0xd8d0c4,'stone'),g,[x,.25,z],null,.004);for(let k=0;k<8;k++)FM(SPH(.18,8,6),PLAIN([0xff6a9a,0xffd23a,0xfff6ea,0x9a5cff][k%4]),g,[x+Math.cos(k)*.55,.6,z+Math.sin(k)*.55],null,0);colCirc(29.5+x,73+z,1)});
 const p=G(g,[0,0,0]);FM(CYL(.07,.08,2.6,8),WOOD(0x6b4a34),p,[0,1.3,0],null,.003);colCirc(29.5,73,.12);
 const sm=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.6),fsignMat('Autos tamponneuses : porte nord ↑',{w:900,h:200,bg:'#e2384a'}));sm.position.set(0,2.2,0);sm.rotation.y=PI/2;p.add(sm);const sb=sm.clone();sb.rotation.y=-PI/2;p.add(sb)}

/* ---------- course de chevaux de bois (questions de français) ---------- */
const QCOURSE=[['Le cheval ___ (galoper) dans le pré — présent','galope',['galopes','galopent']],['Les chevaux ___ (sauter) la haie — passé composé','ont sauté',['on sauté','ont sauter']],
 ['Le féminin de « cheval » ?','jument',['chevale','chevalette']],['Un cheval qui a la couleur de la neige est…','blanc',['blanche','blancs']],['« Un poulain », c’est…','un jeune cheval',['une vieille jument','un âne']],
 ['Les juments sont ___ (arrivé)','arrivées',['arrivés','arrivé']],['Synonyme de « vite » ?','rapidement',['lentement','doucement']],['Antonyme de « gagner » ?','perdre',['réussir','vaincre']],
 ['Nous ___ (courir) — futur','courrons',['courons','courrerons']],['Il ___ (falloir) que tu viennes — présent','faut',['faux','faud']],['« Hennir » : quel animal ?','le cheval',['le chien','la vache']],
 ['Le pluriel de « un cheval » ?','des chevaux',['des chevals','des chevaus']],['Quelle classe : « rapidement » ?','adverbe',['adjectif','verbe']],['Accord : des crinières ___ (doré)','dorées',['dorés','doré']]];
{const g=G(S,[55.5,0,75],[0,-PI/2,0]);const B={g,horses:[],pos:[0,0,0,0],on:false,round:0,me:0};BIGF.race=B;const x0=-3.6,x1=3.6;
 W(9.4,1,1,WOOD(0xa8733a),g,0,.5,1.1,0,true);W(9.6,.08,1.2,WOOD(0x8a5a3a),g,0,1.04,1.1,0,false);
 for(let k=0;k<4;k++){const y=1.1+k*.22,z=.45-k*.42;W(8.4,.08,.36,PLAIN([0xffe0e0,0xe0ecff,0xfff6c8,0xe0f8e8][k]),g,0,y,z,0,false);W(.06,.5,.36,PLAIN(0xffffff),g,x1+.3,y+.25,z,0,false);
   for(let i=0;i<6;i++)W(.05,.05,.38,PLAIN(0xe2384a),g,x1+.3,y+.05+i*.08,z,0,false)}
 W(9.4,3.2,.15,tmap(stripeT('#2fbf8a','#fff6ea',12),[1,1]),g,0,1.6,-1.4,0,true);[-4.6,4.6].forEach(x=>W(.14,3.4,.14,WOOD(0x6b4a34),g,x,1.7,1.5,0,false));
 {const rf=new THREE.Mesh(new THREE.BoxGeometry(9.8,.16,3.4),new THREE.MeshToonMaterial({map:awningTex('#2fbf8a'),gradientMap:grad}));rf.position.set(0,3.35,0);rf.rotation.x=.1;g.add(rf);
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(5.4,.75),fsignMat('COURSE DE CHEVAUX',{w:1100,h:170,bg:'#2fbf8a'}));sg.position.set(0,2.85,1.62);g.add(sg);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(.9,.5),new THREE.MeshBasicMaterial({map:fTex('damier',64,64,(x,w,h)=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?'#1f1a2b':'#fff';x.fillRect(i*16,j*16,16,16)}}),side:THREE.DoubleSide}));fl.position.set(x1+.3,2.4,-.5);g.add(fl)}
 const hc=[[0xe2384a,0xfff6ea],[0x3a8ae0,0xfff6ea],[0xffd23a,0x6b4a34],[0x2fbf8a,0xfff6ea]];
 for(let k=0;k<4;k++){const hg=G(g,[x0,1.14+k*.22,.45-k*.42]);let h;try{h=carouselHorse(hc[k][0],hc[k][1])}catch(e){h=G(null);FM(rbox(.5,.25,.15,.06,1),PLAIN(hc[k][0]),h,[0,.3,0],null,.003)}
   h.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(h),sz=bb.getSize(new V3());const s=.42/Math.max(.01,sz.y);h.scale.multiplyScalar(s);h.position.y=-bb.min.y*s;
   /* face +x (towards the finish) */const lx=Math.max(sz.x,sz.z)===sz.z;if(lx)h.rotation.y=PI/2;hg.add(h);GR.dyn.add(hg);B.horses.push({g:hg,k,ph:Math.random()*9})}
 g.updateMatrixWorld(true);colBox(55.5,75,1.6,4.9);B.spot=g.localToWorld(new V3(0,0,2.5));
 VILLAGE.anim.push(t=>{const dt=clamp(t-(B.t||t),0,.05);B.t=t;B.horses.forEach(h=>{const tx=lerp(x0,x1,clamp(B.pos[h.k],0,1));const p=h.g.position;const mv=Math.abs(tx-p.x)>.01;p.x+=(tx-p.x)*Math.min(1,dt*2.5);
   const c=h.g.children[0];if(c)c.position.y=(c.userData.y0??(c.userData.y0=c.position.y))+(mv?Math.abs(Math.sin(t*12+h.ph))*.06:0)})})}
function raceAsk(){const B=BIGF.race;if(!B.on)return;B.round++;const q=QCOURSE[(B.qi++)%QCOURSE.length];
  askQ(q,'Course de chevaux · +3 pts · question '+B.round,()=>{B.pos[0]+=rnd(.2,.28);addPts(3);popText('+3',B.spot.clone().setY(1.8));raceStep(true)},()=>{B.pos[0]+=.04;raceStep(false)})}
function raceStep(good){const B=BIGF.race;for(let k=1;k<4;k++)B.pos[k]+=rnd(.06,.19);if(good)popText('Hue !',B.spot.clone().setY(2));
  const best=Math.max(...B.pos);if(best>=1){const w=B.pos.indexOf(best);B.on=false;setTimeout(()=>{if(w===0){addPts(40);popText('+40',B.spot.clone().setY(2.2));PA.burst(B.spot.x,2.4,B.spot.z,80,3,{c:()=>hueC(Math.random()),s:.12,life:1.4,h:2});
      toast('Ton cheval rouge gagne la course ! +40 pts');if(typeof SFX!=='undefined'&&SFX.play)try{SFX.play('win')}catch(_){}}else{addPts(5);toast('Le cheval '+['rouge','bleu','jaune','vert'][w]+' gagne… +5 pts pour ta participation. Rejoue !')}
      setTimeout(()=>{B.pos=[0,0,0,0]},2500)},900);return}
  setTimeout(raceAsk,1100)}
CTXP.push(()=>{if(AREA!=='out'||FRIDE.on)return [];const B=BIGF.race;if(!B||B.real/* AC6 : vrai jeu dans allee.js */||Math.hypot(pl.position.x-B.spot.x,pl.position.z-B.spot.z)>3)return [];
  if(B.on)return $('qPop').hidden?[{label:'Reprendre la course',prio:8,fn:()=>{B.round--;raceAsk()}}]:[];
  return [{label:'Course de chevaux de bois',prio:8,fn:()=>{pl.position.set(B.spot.x,0,B.spot.z);yaw=PI/2;cy=yaw+PI+.45;cp=.28;cd=5;B.on=true;B.round=0;B.qi=B.qi||Math.floor(Math.random()*QCOURSE.length);B.pos=[0,0,0,0];toast('Réponds juste pour faire avancer ton cheval rouge !');setTimeout(raceAsk,600)}}]});
addEventListener('load',()=>{const x=$('qpX');if(x)x.addEventListener('click',()=>{if(BIGF.race&&BIGF.race.on){BIGF.race.on=false;BIGF.race.pos=[0,0,0,0];toast('Course abandonnée')}})});

function inBigFair(x,z){const P=BIGF.poly;let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,zi]=P[i],[xj,zj]=P[j];if(((zi>z)!==(zj>z))&&(x<(xj-xi)*(z-zi)/(zj-zi)+xi))c=!c}return c}
