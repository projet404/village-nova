'use strict';
/* ===== Grand champ de foire (nuit 5) : la fête foraine et l'Allée des jeux réunies dans une seule grande fête,
   une seule clôture, un sol commun, une allée centrale, autos tamponneuses, course de chevaux de bois, nouveaux kiosques ===== */
const BIGF={poly:[[30.0,25.8],[35.3,20.5],[50,20.5],[61.8,32.3],[61.8,72],[63,73.2],[63,103.5],[20.8,103.5],[20.8,95.5],[20.8,88.5],[20.8,35.3],[25.8,30.0]],gaps:[[11,0],[8,9]],cars:[],race:null};
occ(20,18,64,64);
{const g=G(S);
 /* common sandy ground under everything */
 {const sh=new THREE.Shape();BIGF.poly.forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z));const sg=new THREE.ShapeGeometry(sh);sg.rotateX(-PI/2);wuv(sg,.32);const m=new THREE.Mesh(sg,tm(0xf0d6a8,'sand'));m.position.y=.012;m.receiveShadow=true;g.add(m)}
 /* the single fence (same style as the old round one), gaps for the main arch (SW) and the north-west gate */
 const P=BIGF.poly,gap=new Set(BIGF.gaps.map(([a,b])=>a+','+b));let ci=0;
 for(let i=0;i<P.length;i++){const j=(i+1)%P.length;if(gap.has(i+','+j))continue;const [x0,z0]=P[i],[x1,z1]=P[j],L_=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L_/1.85)),ang=Math.atan2(z1-z0,x1-x0);
   for(let k=0;k<=n;k++){const x=lerp(x0,x1,k/n),z=lerp(z0,z1,k/n);inst('ffp',rbox(.14,1,.14,.03,1),PLAIN(0xfff6ea),S,[x,.5,z]);inst('ffc'+(ci%2),SPH(.1,10,8),PLAIN(ci%2?0xe2384a:0x3a8ae0),S,[x,1.06,z]);ci++
     if(k<n){const cx=lerp(x0,x1,(k+.5)/n),cz=lerp(z0,z1,(k+.5)/n),l=L_/n;[.38,.74].forEach(y=>inst('ffr',new THREE.BoxGeometry(1,.08,.06),PLAIN(0xfff6ea),S,[cx,y,cz],[0,-ang,0],[l,1,1]));inst('ffb'+(ci%3),new THREE.BoxGeometry(1,.26,.03),PLAIN([0xe2384a,0xffd23a,0x3a8ae0][ci%3]),S,[cx,.56,cz],[0,-ang,0],[l*.8,1,1],false)}}
   colBox((x0+x1)/2,(z0+z1)/2,L_/2,.12,-ang)}
 /* north-west gate: two striped posts + sign, facing the path from the climbing park */
 {const a=G(g,[20.8,0,92],[0,PI/2,0]);[-3.5,3.5].forEach(x=>{FM(CYL(.2,.22,4.6,12),tmap(stripeT('#3a8ae0','#fff6ea',8),[1,3]),a,[x,2.3,0],null,.004);FM(SPH(.3,12,10),SHINY(0xffc83a),a,[x,4.75,0],null,0);colCirc(20.8,92+x,.24)});
   const sm=new THREE.Mesh(new THREE.PlaneGeometry(6.6,1),fsignMat('FÊTE FORAINE · ENTRÉE NORD',{w:1200,h:180,bg:'#3a8ae0'}));sm.position.set(0,4.1,0);a.add(sm);const sb=sm.clone();sb.rotation.y=PI;sb.position.z=-.02;a.add(sb)}
 /* central midway: from the back of the round fair to the games alley */
 {const pg=new THREE.PlaneGeometry(4,24);pg.rotateX(-PI/2);wuv(pg,.45);const pm=new THREE.Mesh(pg,tm(0xfff0d8,'cobble'));pm.position.set(41.5,.02,74);pm.receiveShadow=true;g.add(pm);
   [-1,1].forEach(s=>{const cb=new THREE.Mesh(new THREE.BoxGeometry(.14,.12,24),tm(0xd8d0c4,'stone'));cb.position.set(41.5+s*2.07,.06,74);g.add(cb)});
   [[38.6,66],[44.4,70],[38.6,78],[44.4,82]].forEach(([x,z])=>lampPost(x,z));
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

/* ---------- autos tamponneuses ---------- */
{const C0={x:29.5,z:73,w:13,d:9};BIGF.rink=C0;const g=G(S,[C0.x,0,C0.z]);
 const fl=new THREE.Mesh(new THREE.BoxGeometry(C0.w,.16,C0.d),tm(0x5a6a8a,'tiles'));fl.position.y=.08;fl.receiveShadow=true;g.add(fl);
 /* rubber barrier */[[0,C0.d/2,C0.w,.3],[0,-C0.d/2,C0.w,.3],[C0.w/2,0,.3,C0.d],[-C0.w/2,0,.3,C0.d]].forEach(([x,z,a,b],i)=>{const m=FM(rbox(a,.45,b,.08,1),PLAIN(i%2?0xffd23a:0xe2384a),g,[x,.38,z],null,.004)});
 /* roof on posts, with a grid of bulbs */[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sz])=>FM(CYL(.12,.14,4.2,10),tmap(stripeT('#ffd23a','#3a3046',8),[1,3]),g,[sx*(C0.w/2-.1),2.1,sz*(C0.d/2-.1)],null,.004));
 {const rf=new THREE.Mesh(new THREE.BoxGeometry(C0.w+.8,.3,C0.d+.8),new THREE.MeshToonMaterial({map:awningTex('#3a8ae0'),gradientMap:grad}));rf.position.y=4.3;g.add(rf);FM(new THREE.BoxGeometry(C0.w+.9,.5,C0.d+.9),PLAIN(0xfff6ea),g,[0,4.05,0],null,.004);
  const grid=new THREE.Mesh(new THREE.PlaneGeometry(C0.w,C0.d),new THREE.MeshBasicMaterial({color:0x2a2a40,side:THREE.DoubleSide}));grid.rotation.x=PI/2;grid.position.y=3.78;g.add(grid);
  const pts=[];for(let i=0;i<10;i++){pts.push([-C0.w/2+.4+i*(C0.w-.8)/9,3.75,C0.d/2+.25]);pts.push([-C0.w/2+.4+i*(C0.w-.8)/9,3.75,-C0.d/2-.25])}ibulbs(g,pts);
  [-1,1].forEach(s=>{const sg=new THREE.Mesh(new THREE.PlaneGeometry(6,.9),fsignMat('AUTOS TAMPONNEUSES',{w:1100,h:170,bg:'#e2384a'}));sg.position.set(0,4.05,s*(C0.d/2+.47));if(s<0)sg.rotation.y=PI;g.add(sg)})}
 colBox(C0.x,C0.z,C0.w/2+.15,C0.d/2+.15);
 const cols=[0xe2384a,0x3a8ae0,0x2fbf8a,0xffd23a,0x9a5cff,0xff7ab0];
 for(let i=0;i<6;i++){const c=G(g,[rnd(-4,4),.16,rnd(-2.5,2.5)]);const col=cols[i];
   FM(rbox(1.3,.32,.9,.14,2),SHINY(col),c,[0,.28,0],null,.006);FM(new THREE.TorusGeometry(.6,.09,8,24),PLAIN(0x2a2733),c,[0,.18,0],[PI/2,0,0],.004);c.children[c.children.length-1].scale.set(1.18,.82,1);
   FM(rbox(.42,.5,.7,.1,2),SHINY(col),c,[-.42,.55,0],null,.005);FM(rbox(.6,.08,.62,.04,1),PLAIN(0x2a2733),c,[.05,.46,0],null,.003);FM(CYL(.03,.03,.3,6),PLAIN(0x2a2733),c,[.38,.55,0],[0,0,.5],0);FM(new THREE.TorusGeometry(.1,.02,6,16),PLAIN(0x2a2733),c,[.44,.68,0],[0,PI/2,.5],0);
   FM(CYL(.025,.025,3.1,6),SHINY(0xc0c8d8),c,[-.55,2.1,0],null,0);const sp=new THREE.Mesh(SPH(.08,8,6),LIT(0xfff2a0));sp.position.set(-.55,3.62,0);c.add(sp);
   GR.dyn.add(c);BIGF.cars.push({g:c,vx:rnd(-1.6,1.6),vz:rnd(-1.6,1.6),spark:sp})}
 const run=dt=>{const on=!!BIGF.ride;const hw=C0.w/2-.85,hd=C0.d/2-.65;BIGF.cars.forEach((c,i)=>{const p=c.g.position;const sp=on?2.6:.9;const v=Math.hypot(c.vx,c.vz)||1;c.vx*=sp/v;c.vz*=sp/v;
     if(on&&i===0){c.vx+=(Math.random()-.5)*dt*6;c.vz+=(Math.random()-.5)*dt*6}
     p.x+=c.vx*dt;p.z+=c.vz*dt;let hit=false;if(p.x>hw){p.x=hw;c.vx=-Math.abs(c.vx);hit=true}if(p.x<-hw){p.x=-hw;c.vx=Math.abs(c.vx);hit=true}if(p.z>hd){p.z=hd;c.vz=-Math.abs(c.vz);hit=true}if(p.z<-hd){p.z=-hd;c.vz=Math.abs(c.vz);hit=true}
     for(let j=i+1;j<BIGF.cars.length;j++){const o=BIGF.cars[j],q=o.g.position,dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz);if(d<1.25&&d>1e-3){const nx=dx/d,nz=dz/d,push=(1.25-d)/2;p.x-=nx*push;p.z-=nz*push;q.x+=nx*push;q.z+=nz*push;
       const t1=c.vx,t2=c.vz;c.vx=o.vx;c.vz=o.vz;o.vx=t1;o.vz=t2;hit=true;if(on&&(i===0)&&typeof SFX!=='undefined'&&SFX.play)try{SFX.play('land')}catch(_){}
       const w=g.localToWorld(p.clone().add(q).multiplyScalar(.5));PA.burst(w.x,.7,w.z,8,1.5,{c:0xffd23a,s:.05,life:.35,h:1})}}
     const ty=Math.atan2(-c.vz,c.vx);let d=ty-c.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));c.g.rotation.y+=d*Math.min(1,dt*(hit?12:4));c.spark.visible=Math.random()<(on?.7:.25)})};
 VILLAGE.anim.push(t=>{const dt=clamp(t-(BIGF.t||t),0,.05);BIGF.t=t;run(dt);if(BIGF.ride&&t-BIGF.ride.t0>BIGF.ride.dur){BIGF.ride=null;if(FRIDE.on==='siege'&&SEAT.kind==='fseat'&&BIGF.seated){BIGF.seated=false;seatEnd();toast('Fin du tour ! Reviens quand tu veux.')}}})}
CTXP.push(()=>{if(AREA!=='out'||FRIDE.on)return [];const R_=BIGF.rink,x=pl.position.x,z=pl.position.z;if(Math.abs(x-R_.x)>R_.w/2+2.2||Math.abs(z-R_.z)>R_.d/2+2.2)return [];
  return [{label:'Autos tamponneuses (10 pts)',prio:7,fn:()=>{if(!CHEATON()&&SV.pts<10){toast('Il faut 10 points');return}addPts(-10);const c=BIGF.cars[0];BIGF.ride={t0:performance.now()/1000,dur:30};BIGF.seated=true;
    seatBegin('fseat',()=>{c.g.updateMatrixWorld(true);return c.g.localToWorld(new V3(.05,.42,0))},()=>{const q=new THREE.Quaternion();c.g.getWorldQuaternion(q);const d=new V3(1,0,0).applyQuaternion(q);return Math.atan2(d.x,d.z)},{x:R_.x,y:0,z:R_.z+R_.d/2+1.4},'Descendre',{cd:6,cp:.22});
    toast('Attache ta ceinture… c’est parti pour 30 secondes !')}}]});
addEventListener('load',()=>{const _se=seatEnd;seatEnd=function(){BIGF.ride=null;BIGF.seated=false;_se()}});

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
CTXP.push(()=>{if(AREA!=='out'||FRIDE.on)return [];const B=BIGF.race;if(!B||Math.hypot(pl.position.x-B.spot.x,pl.position.z-B.spot.z)>3)return [];
  if(B.on)return $('qPop').hidden?[{label:'Reprendre la course',prio:8,fn:()=>{B.round--;raceAsk()}}]:[];
  return [{label:'Course de chevaux de bois',prio:8,fn:()=>{pl.position.set(B.spot.x,0,B.spot.z);yaw=PI/2;cy=yaw+PI+.45;cp=.28;cd=5;B.on=true;B.round=0;B.qi=B.qi||Math.floor(Math.random()*QCOURSE.length);B.pos=[0,0,0,0];toast('Réponds juste pour faire avancer ton cheval rouge !');setTimeout(raceAsk,600)}}]});
addEventListener('load',()=>{const x=$('qpX');if(x)x.addEventListener('click',()=>{if(BIGF.race&&BIGF.race.on){BIGF.race.on=false;BIGF.race.pos=[0,0,0,0];toast('Course abandonnée')}})});

function inBigFair(x,z){const P=BIGF.poly;let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,zi]=P[i],[xj,zj]=P[j];if(((zi>z)!==(zj>z))&&(x<(xj-xi)*(z-zi)/(zj-zi)+xi))c=!c}return c}
