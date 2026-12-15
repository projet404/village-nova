'use strict';
/* ===== swimming pool: swimming + "Phrases en bouées" (rebuild the sentence, 5e) ===== */
const PL0={x0:-103,x1:-77,z0:-7,z1:7,y:-.08,floor:-5.1/* BJ7 (v222) : 3 fois plus profonde (avant -1,7) */};
const SWIM={on:false,game:false};const POOLL=[];
{const g=G(S);const st=tm(0xf4efe6,'stone');
  const deck=(x0,x1,z0,z1)=>{const m=new THREE.Mesh(tbox(x1-x0,.12,z1-z0,.8),tm(0xf8f2ea,'tiles'));m.position.set((x0+x1)/2,-.04,(z0+z1)/2);m.receiveShadow=true;g.add(m)};
  deck(-112,-68,8.2,17);deck(-112,-68,-17,-8.2);deck(-112,-104.2,-8.2,8.2);deck(-75.8,-68,-8.2,8.2);
  [[(PL0.x0+PL0.x1)/2,PL0.z1+.6,PL0.x1-PL0.x0+2.4,1.2],[(PL0.x0+PL0.x1)/2,PL0.z0-.6,PL0.x1-PL0.x0+2.4,1.2],[PL0.x0-.6,0,1.2,PL0.z1-PL0.z0],[PL0.x1+.6,0,1.2,PL0.z1-PL0.z0]].forEach(([x,z,w,d])=>{const m=new THREE.Mesh(rbox(w,.16,d,.06,2),PLAIN(0xffffff));m.position.set(x,.08,z);m.receiveShadow=true;g.add(m)});
  const tl=tm(0xffffff,'pooltile'),D=PL0.floor;const inner=(w,h,d,x,y,z)=>{const m=new THREE.Mesh(tbox(w,h,d,1.4),tl);m.position.set(x,y,z);g.add(m)};
  inner(PL0.x1-PL0.x0,.2,PL0.z1-PL0.z0,(PL0.x0+PL0.x1)/2,D-.1,0);inner(PL0.x1-PL0.x0,-D,.2,(PL0.x0+PL0.x1)/2,D/2,PL0.z0-.1);inner(PL0.x1-PL0.x0,-D,.2,(PL0.x0+PL0.x1)/2,D/2,PL0.z1+.1);inner(.2,-D,PL0.z1-PL0.z0,PL0.x0-.1,D/2,0);inner(.2,-D,PL0.z1-PL0.z0,PL0.x1+.1,D/2,0);
  for(let i=1;i<6;i++){const ln=new THREE.Mesh(new THREE.PlaneGeometry(PL0.x1-PL0.x0-2,.2),PLAIN(0x2a6ad8));ln.rotation.x=-PI/2;ln.position.set((PL0.x0+PL0.x1)/2,D+.01,PL0.z0+i*(PL0.z1-PL0.z0)/6);g.add(ln)}
  /* water */
  const wm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uTime:U.uTime},vertexShader:`varying vec2 vP;void main(){vP=(modelMatrix*vec4(position,1.)).xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform float uTime;varying vec2 vP;void main(){vec2 q=vP*1.3;float w=sin(q.x+uTime*1.3)*cos(q.y*1.1-uTime)+sin(q.x*2.3-q.y*1.7+uTime*2.)*.5;float c=smoothstep(.85,1.25,w);
      vec3 col=mix(vec3(.25,.7,.92),vec3(.55,.88,1.),.5+.25*w);col=mix(col,vec3(1.),c*.7);gl_FragColor=vec4(col,.72);}`});
  const wp_=new THREE.Mesh(new THREE.PlaneGeometry(PL0.x1-PL0.x0,PL0.z1-PL0.z0,1,1),wm);wp_.rotation.x=-PI/2;wp_.position.set((PL0.x0+PL0.x1)/2,PL0.y,0);wp_.renderOrder=3;g.add(wp_);
  /* lane ropes */
  [-2.3,2.3].forEach(z=>{for(let i=0;i<40;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),PLAIN(i%4<2?0xd23b4b:0xffffff));b.position.set(PL0.x0+.5+i*(PL0.x1-PL0.x0-1)/39,PL0.y+.02,z);b.scale.set(1.5,.8,.8);g.add(b)}});
  /* ladders */
  [[-80,PL0.z1],[-100,PL0.z0]].forEach(([x,z])=>{const s=Math.sign(z);[-.3,.3].forEach(dx=>{const cv=new THREE.CatmullRomCurve3([new V3(x+dx,-1.2,z-s*.15),new V3(x+dx,.5,z-s*.15),new V3(x+dx,.9,z+s*.15),new V3(x+dx,.1,z+s*.45)]);g.add(new THREE.Mesh(new THREE.TubeGeometry(cv,16,.035,6),SHINY(0xd8dde6)))})});
  /* loungers, umbrellas, palms */
  for(let i=0;i<6;i++){const x=-101+i*4.4,z=11.5;const l=G(g,[x,0,z]);POOLL.push(l);FM(rbox(.7,.12,1.8,.04,1),PLAIN(0xffffff),l,[0,.35,0],null,.006);const bk=FM(rbox(.7,.1,.8,.04,1),PLAIN(0xffffff),l,[0,.6,-.75],[.8,0,0],.006)/* BD12 (v215) : dossier relevé vers l'arrière (il était à l'envers) */;FM(rbox(.66,.06,1.6,.03,1),FAB([0x3a8ae0,0xff8ac0,0xffd84a][i%3]),l,[0,.44,.05],null,0);
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>FM(CYL(.03,.03,.32,6),SHINY(0xd8dde6),l,[a*.3,.16,b*.8],null,0));colBox(x,z,.4,.95);
    if(i%2===0){const u=G(g,[x+2.2,0,z+.4]);FM(CYL(.04,.04,2.4,8),PLAIN(0xffffff),u,[0,1.2,0],null,0);FM(new THREE.ConeGeometry(1.5,.6,10,1,true),new THREE.MeshToonMaterial({map:awningTex(['#3a8ae0','#ff6ab0','#ffd84a'][i/2]),gradientMap:grad,side:THREE.DoubleSide}),u,[0,2.5,0],null,0);colCirc(x+2.2,z+.4,.1)}}
  [[-108,13],[-72,13],[-108,-13]].forEach(([x,z])=>{const p=G(g,[x,0,z]);const cv=new THREE.CatmullRomCurve3([new V3(0,0,0),new V3(.3,1.5,0),new V3(.2,3,0),new V3(.6,4.2,0)]);FM(new THREE.TubeGeometry(cv,12,.16,8),tm(0xb89a6a,'bark'),p,null,null,.006);
    for(let k=0;k<7;k++){const a=k/7*TAU;const lf=FM(SPH(1,10,6),PLAIN(k%2?0x4a9a4a:0x5aac52),p,[.6+Math.cos(a)*.9,4.1,Math.sin(a)*.9],[0,-a,-.5],.004);lf.scale.set(1.2,.05,.28);lf.rotation.order='YZX'}colCirc(x,z,.3)});
  /* pool house */
  {const P=G(g,[-90,0,14.5],[0,PI,0]);house(P,{w:9,d:4,wc:0xbfe4f0,rc:0x2a6ad8,roof:'flat',trim:0xffffff,shut:0xffffff,door:true,dc:0x2a6ad8});const sg=new THREE.Mesh(new THREE.PlaneGeometry(3.2,.7),new THREE.MeshBasicMaterial({map:signTex('Piscine','#2a6ad8','#ffffff',512,112)}));sg.position.set(0,3.1,2.08);P.add(sg);colBox(-90,14.5,4.6,2.1)}
  /* lifeguard chair */
  {const c=G(g,[-90,0,-9.5]);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>FM(CYL(.05,.05,2,6),PLAIN(0xffffff),c,[a*.4,1,b*.3],null,0));FM(rbox(1,.1,.8,.03,1),PLAIN(0xd23b4b),c,[0,2,0],null,.005);FM(rbox(1,.7,.08,.03,1),PLAIN(0xd23b4b),c,[0,2.35,-.38],null,.005);colBox(-90,-9.5,.5,.4)}
  /* pool fence + gate opening facing the street */
  [[-112,-17,-112,17],[-112,17,-68,17],[-112,-17,-68,-17],[-68,-17,-68,-2.5],[-68,2.5,-68,17]].forEach(([x0,z0,x1,z1])=>{const L_=Math.hypot(x1-x0,z1-z0),n=Math.round(L_/1.6);for(let i=0;i<=n;i++)inst('pfp',rbox(.08,1.1,.08,.02,1),PLAIN(0xffffff),S,[lerp(x0,x1,i/n),.55,lerp(z0,z1,i/n)]);
    [.45,.95].forEach(y=>{const m=new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x1-x0)+.05||.05,.05,Math.abs(z1-z0)+.05||.05),PLAIN(0xffffff));m.position.set((x0+x1)/2,y,(z0+z1)/2);S.add(m)});colBox((x0+x1)/2,(z0+z1)/2,Math.abs(x1-x0)/2+.05,Math.abs(z1-z0)/2+.05);COL[COL.length-1].ht=1.12/* AI2 : hauteur connue */});
  {const p=new THREE.PlaneGeometry(4,2.4);p.rotateX(-PI/2);p.translate(-66,0,0);wuv(p,.45);const m=new THREE.Mesh(p,tm(0xf2e6cc,'cobble'));m.position.y=.013;S.add(m)}
  const sp_=G(S,[-70,0,4]);BX(.08,1.4,.08,0x6b4a34,sp_,0,.7,0,0,false);const sm_=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.5),new THREE.MeshBasicMaterial({map:signTex('Piscine ›','#2a6ad8','#fff')}));sm_.position.set(0,1.5,.05);sm_.rotation.y=-PI/2;sp_.add(sm_)}
const inPool=(x,z,m=.1)=>x>PL0.x0+m&&x<PL0.x1-m&&z>PL0.z0+m&&z<PL0.z1-m;
let swimLvl=-1.05;
function swimGround(moving,dt){if(SWIM.under&&performance.now()/1000>SWIM.under){SWIM.under=0;toast('Inspire ! Tu remontes respirer.')}
  swimLvl=lerp(swimLvl,SWIM.under?-2.0:moving?-.86:-1.06,Math.min(1,dt*(SWIM.under?2.2:3)));
  if(SWIM.under&&Math.random()<.12)PN.emit(pl.position.x+rnd(-.2,.2),pl.position.y+1.1,pl.position.z+rnd(-.2,.2),rnd(-.1,.1),.9,rnd(-.1,.1),{c:0xe8f8ff,s:.05,life:1.1,g:-1.5});return swimLvl}
/* nager sous l'eau (8 secondes d'apnée) */
CTXP.push(()=>{if(!SWIM.on||FRIDE.on)return [];return [SWIM.under?{label:'Remonter',prio:7,fn:()=>{SWIM.under=0}}:{label:'Nager sous l’eau',prio:7,fn:()=>{SWIM.under=performance.now()/1000+8;try{SFX.play('splash')}catch(_){}toast('Sous l’eau ! Tu peux retenir ta respiration 8 secondes.')}}]});
function swimPose(t,moving){const ph=t*5;if(moving){body.rotation.x=1.3;hg.rotation.x=-1.05;ARM_R.sh.rotation.set(ph%TAU,0,-.25);ARM_L.sh.rotation.set((ph+PI)%TAU,0,.25);arms.forEach(a=>a.e.rotation.x=-.25);
    legs.forEach((l,i)=>{l.h.rotation.x=.25*Math.sin(ph*2+i*PI);l.k.rotation.x=.15});if(!SWIM.under&&Math.random()<.3){const f=new V3(Math.sin(yaw),0,Math.cos(yaw));PN.emit(pl.position.x-f.x*.6,PL0.y+.05,pl.position.z-f.z*.6,rnd(-.2,.2),.4,rnd(-.2,.2),{c:0xffffff,s:.08,life:.5,g:3})}}
  else{ARM_R.sh.rotation.set(-.2,0,-.9-.3*Math.sin(t*3));ARM_L.sh.rotation.set(-.2,0,.9+.3*Math.sin(t*3));arms.forEach(a=>a.e.rotation.x=-.4);legs.forEach((l,i)=>{l.h.rotation.x=.3*Math.sin(t*3+i*PI);l.k.rotation.x=.5})}return 'happy'}
/* ---------- the game ---------- */
const QP=[[['Les élèves','ont rendu','leurs devoirs','au professeur.'],['ont rendus','leur devoirs']],[['Hier soir,','nous sommes allés','au cinéma','avec nos cousins.'],['nous sommes allé','au cinémas']],
 [['Les fleurs','que tu as cueillies','sont','magnifiques.'],['que tu as cueilli','magnifique.']],[['Quand il était petit,','mon frère','jouait','au football.'],['Quand il étais petit,','jouais']],
 [['Ce matin,','elle','s’est levée','très tôt.'],['c’est levée','s’est levé']],[['Si tu travailles,','tu réussiras','ton contrôle','de français.'],['Si tu travaille,','tu réussirait']],
 [['Il faut','que vous','soyez','à l’heure.'],['êtes','soyiez']],[['Les chevaliers','partirent','à l’aube','pour combattre le dragon.'],['partirents','pour combatre le dragon.']],
 [['Nous avons','beaucoup ri','pendant','le spectacle.'],['beaucoups ri','beaucoup ris']],[['Ces livres','sont','les miens','depuis Noël.'],['Ses livres','les mien']],
 [['Leurs parents','leur ont offert','un petit chiot','pour Noël.'],['Leur parents','leurs ont offert']],[['La neige','tombait','doucement','sur les toits.'],['tombaient','doucemment']],
 [['Les oiseaux','se sont envolés','vers le sud','en automne.'],['ce sont envolés','se sont envolé']],[['J’aimerais','que tu viennes','à ma fête','samedi.'],['que tu vienne','à ma fète']],
 [['Les enfants','ont joué','dans la cour','toute la matinée.'],['ont jouer','tout la matinée.']],[['Lorsque le roi','arriva,','tout le monde','se leva.'],['arrivat,','se levat.']],
 [['Mes amies','sont arrivées','en retard','à la gare.'],['sont arrivé','en retards']],[['Ulysse','affronta','le cyclope','avec ruse.'],['affrontat','le cyclop']],
 [['Demain,','nous irons','à la piscine','avec ma tante.'],['nous irions','à la piscines']],[['Les lettres','que j’ai écrites','sont parties','ce matin.'],['que j’ai écrit','sont parti']]];
const PG={q:null,got:0,hearts:3,qi:0,list:[],earned:0,streak:0,buoys:[],wait:0};
function buoyTex(txt){const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.fillStyle='#fffdf6';x.strokeStyle='#2a6ad8';x.lineWidth=10;x.beginPath();if(x.roundRect)x.roundRect(6,6,500,116,40);else x.rect(6,6,500,116);x.fill();x.stroke();
  let fs=60;x.font=`800 ${fs}px "M PLUS Rounded 1c", system-ui, sans-serif`;while(x.measureText(txt).width>460&&fs>24){fs-=3;x.font=`800 ${fs}px "M PLUS Rounded 1c", system-ui, sans-serif`}x.fillStyle='#1f1a2b';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,256,68);return new THREE.CanvasTexture(c)}
function clearBuoys(){PG.buoys.forEach(b=>freeObj(b.g));PG.buoys=[]}
function poolQuestion(){clearBuoys();if(PG.hearts<=0||PG.qi>=PG.list.length){poolEnd();return}PG.q=PG.list[PG.qi++];PG.got=0;
  const words=[...PG.q[0].map((w,i)=>({w,ord:i})),...PG.q[1].map(w=>({w,ord:-1}))].sort(()=>Math.random()-.5);const pos=[];
  words.forEach((o,k)=>{let x,z,tries=0;do{x=rnd(PL0.x0+2,PL0.x1-2);z=rnd(PL0.z0+1.6,PL0.z1-1.6);tries++}while(tries<200&&(pos.some(p=>Math.hypot(p[0]-x,p[1]-z)<4.2)||Math.hypot(pl.position.x-x,pl.position.z-z)<3));pos.push([x,z]);
    const g=G(S,[x,PL0.y,z]);const col=[0xff4a6a,0xffd84a,0x3a8ae0,0x2fbf8a,0xff8ac0,0x9a5cff][k%6];FM(new THREE.TorusGeometry(.42,.16,12,24),PLAIN(col),g,null,[PI/2,0,0],.008);for(let j=0;j<4;j++)FM(new THREE.TorusGeometry(.42,.165,12,6,.5),PLAIN(0xffffff),g,null,[PI/2,0,j*PI/2],0);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:buoyTex(o.w),depthTest:false}));sp.scale.set(2.2,.55,1);sp.position.y=1.1;sp.renderOrder=11;g.add(sp);PG.buoys.push(Object.assign(o,{g,sp,x,z,alive:true,ph:Math.random()*9,vx:0,vz:0}))});poolHud()}
function poolHud(){const q=PG.q;$('ghT').textContent='Remets la phrase dans l’ordre';$('ghP').innerHTML=q?q[0].map((w,i)=>i<PG.got?`<b>${esc(w)}</b>`:'<i>…</i>').join(' '):'';
  $('ghS').innerHTML='<i class="h"></i>'.repeat(PG.hearts)+'<i class="h off"></i>'.repeat(3-PG.hearts)+`<span>Phrase ${PG.qi}/${PG.list.length}</span><span style="color:#ffd84a">+${PG.earned} pts</span>`;$('ghO').innerHTML='<span class="hint">Nage jusqu’aux bouées dans le bon ordre. Attention aux mots mal écrits !</span>'}
function poolStart(){if(!SWIM.on&&!inPool(pl.position.x,pl.position.z)){pl.position.set(-85,0,0)}SWIM.game=true;PG.list=QP.slice().sort(()=>Math.random()-.5).slice(0,8);PG.qi=0;PG.hearts=3;PG.earned=0;PG.streak=0;closeSheet();$('gameHud').hidden=false;$('gameHud').dataset.k='pool';poolQuestion();toast('Entre dans l’eau et nage vers les bouées')}
function poolEnd(){SWIM.game=false;clearBuoys();$('gameHud').hidden=true;gameEnd(PG.hearts>0?'Bravo, nageuse !':'Plus de vies !',`${PG.qi-(PG.hearts>0?0:1)} phrase(s) · +${PG.earned} pts`,poolStart)}
function poolTick(dt,t){if(!SWIM.game)return;if(PG.wait>0){PG.wait-=dt;if(PG.wait<=0)poolQuestion();return}
  PG.buoys.forEach(b=>{if(!b.alive){b.g.position.y-=dt*1.5;return}b.x+=b.vx*dt;b.z+=b.vz*dt;b.vx*=.96;b.vz*=.96;b.x=clamp(b.x,PL0.x0+1,PL0.x1-1);b.z=clamp(b.z,PL0.z0+1,PL0.z1-1);b.g.position.set(b.x,PL0.y+Math.sin(t*2+b.ph)*.05,b.z);b.g.rotation.y=t*.3+b.ph;if(b.sp)b.sp.visible=Math.hypot(C.position.x-b.x,C.position.z-b.z)>3.8;
    if(SWIM.on&&Math.hypot(pl.position.x-b.x,pl.position.z-b.z)<1.05){if(b.ord===PG.got){b.alive=false;PG.got++;PN.burst(b.x,PL0.y+.3,b.z,20,1.6,{c:0xbfeaff,s:.08,life:.7,g:4});
        if(PG.got>=PG.q[0].length){PG.streak++;const pts=35+Math.min(4,PG.streak-1)*10;PG.earned+=pts;addPts(pts);popText('+'+pts,pl.position.clone().add(new V3(0,1.5,0)));PA.burst(pl.position.x,.8,pl.position.z,40,2,{c:()=>hueC(Math.random()),s:.08,life:1,h:1});toast('Phrase complète !');PG.wait=1.4}poolHud()}
      else if(b.ord<0){b.alive=false;PG.hearts--;PG.streak=0;PN.burst(b.x,PL0.y+.3,b.z,16,1.4,{c:0xff4a6a,s:.08,life:.6,g:4});toast(`« ${b.w} » est mal écrit !`);poolHud();if(PG.hearts<=0)PG.wait=1.2}
      else{const dx=b.x-pl.position.x,dz=b.z-pl.position.z,d=Math.hypot(dx,dz)||1;b.vx=dx/d*3;b.vz=dz/d*3;if(!b.warned||t-b.warned>1.5){b.warned=t;toast('Pas encore ! Cherche le mot suivant')}}}})}
CTXP.push(()=>{if(AREA!=='out'||aiming||ACCRO.on||RIDE.on)return [];const d=Math.hypot(pl.position.x+90,pl.position.z-10);if(d<3.5&&!SWIM.game)return [{label:'Jeu de la piscine',fn:poolStart,prio:6}];
  if(SWIM.game)return [{label:'Arrêter le jeu',fn:()=>{SWIM.game=false;clearBuoys();$('gameHud').hidden=true},prio:1}];return []});

/* ---------- deck heights: feet on the tiles, step on the coping ---------- */
VILLAGE.ground.push((x,z)=>{if(x<-112||x>-68||z<-17||z>17)return 0;const ox=x>PL0.x0-1.2&&x<PL0.x1+1.2&&z>PL0.z0-1.2&&z<PL0.z1+1.2;if(ox&&!inPool(x,z,0))return .16;return ox?0:.02});
