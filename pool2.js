'use strict';
/* ===== piscine (suite) : toboggans à questions, plongeoir, transats ; fenêtre de question askQ() ===== */
/* ---------- quick question popup (ladders, accrobranche, …) ---------- */
{const d=document.createElement('div');d.id='qPop';d.hidden=true;d.innerHTML='<div class="qpIn"><small id="qpT"></small><h3 id="qpQ"></h3><div id="qpO"></div><button class="x" id="qpX">Annuler</button></div>';document.getElementById('stage').appendChild(d);
 const st=document.createElement('style');st.textContent=`#qPop{position:absolute;inset:0;display:grid;place-items:center;background:rgba(31,26,43,.35);z-index:60;padding:16px}#qPop[hidden]{display:none!important}
 .qpIn{background:#fff;border-radius:22px;padding:18px 18px 14px;max-width:440px;width:100%;box-shadow:0 10px 0 rgba(31,26,43,.2);text-align:center}.qpIn small{display:block;color:var(--soft);font-weight:800;font-size:13px;margin-bottom:4px}
 .qpIn h3{margin:0 0 14px;font-size:19px;line-height:1.3}#qpO{display:grid;gap:8px;margin-bottom:12px}#qpO button{font:inherit;font-weight:800;font-size:16px;border:0;border-radius:14px;min-height:48px;padding:8px 14px;color:#fff;cursor:pointer;background:var(--c)}
 #qpO button.ok{outline:4px solid #7dff9a}#qpO button.no{opacity:.45}`;document.head.appendChild(st)}
const QPOP={cb:null};
function askQ(q,title,ok,ko){const opts=fshuffle([q[1],...q[2]]);$('qpT').textContent=title;$('qpQ').textContent=q[0].replace('___','……');QPOP.cb={q,opts,ok,ko,done:false};
  $('qpO').innerHTML=opts.map((w,i)=>`<button data-i="${i}" style="--c:${OPTC[i%5]}">${esc(w)}</button>`).join('');$('qPop').hidden=false}
$('qpO').addEventListener('click',e=>{const b=e.target.closest('button');const c=QPOP.cb;if(!b||!c||c.done)return;c.done=true;const w=c.opts[+b.dataset.i],good=w===c.q[1];
  [...$('qpO').children].forEach((x,k)=>x.classList.add(c.opts[k]===c.q[1]?'ok':'no'));setTimeout(()=>{$('qPop').hidden=true;if(good){if(c.ok)c.ok()}else{toast('Raté : il fallait « '+c.q[1]+' »');if(c.ko)c.ko()}},good?500:1500)});
$('qpX').addEventListener('click',()=>{$('qPop').hidden=true;QPOP.cb=null});
/* questions for the ladders: easy (petit), medium (moyen), hard (immense) */
const QLAD=[[
 ['Le pluriel de « un journal » :','des journaux',['des journals','des journauxs']],['« Il ___ beau aujourd’hui. »','fait',['fais','fai']],['Quel mot est un nom ?','la mer',['marin','nager']],['Le contraire de « grand » :','petit',['long','gros']],
 ['« Nous ___ contents. »','sommes',['somme','sont']],['Le féminin de « chanteur » :','chanteuse',['chanteure','chantrice']],['« Tu ___ à la plage. »','vas',['va','vat']],['Quel mot est un verbe ?','nager',['nageur','natation']]],[
 ['« Hier, il ___ (finir) ses devoirs. » au passé simple','finit',['finissa','fini']],['Le participe passé de « peindre » :','peint',['peindu','peins']],['« Elles se sont ___ (laver) les mains. »','lavé',['lavées','laver']],
 ['« Que nous ___ (avoir) » au subjonctif :','ayons',['ayions','avons']],['Une métaphore compare…','sans outil de comparaison',['avec « comme »','deux verbes']],['« Si j’avais le temps, je ___ (venir). »','viendrais',['viendrai','venais']],
 ['Dans « Le vent souffle fort », « fort » est…','un adverbe',['un adjectif','un nom']],['Le préfixe de « impossible » :','im-',['-ible','pos-']]],[
 ['« Les heures que j’ai ___ (passer) ici » :','passées',['passé','passés']],['« Il fallait qu’ils ___ (prendre) le train. »','prennent',['prenent','prendent']],['Quelle figure : « Le soleil sourit » ?','personnification',['comparaison','hyperbole']],
 ['Passé simple de « croire », 3e pers. du pluriel :','ils crurent',['ils croirent','ils croyèrent']],['Le complément dans « Elle pense à son frère » :','COI',['COD','CC de lieu']],['Qui a écrit Le Bourgeois gentilhomme ?','Molière',['Racine','Corneille']],
 ['Dans l’Odyssée, Ulysse rentre à…','Ithaque',['Troie','Athènes']],['« Je ___ (s’asseoir) » au futur :','m’assiérai',['m’asseoirai','m’assoirerai']],['L’imparfait de « nous crions » :','nous criions',['nous crions','nous criyons']]]];
/* ---------- 3 slides: small, medium, huge ---------- */
const SLIDES=[];
FARMPOSE.fslide=(p,t)=>{body.position.y=.01;legs.forEach((l,i)=>{l.h.rotation.set(-1.35,0,(i?1:-1)*.15);l.k.rotation.x=.25});arms.forEach(a=>{a.sh.rotation.set(-2.9,0,a.s*-.5);a.e.rotation.set(-.1,0,0)});sp.rotation.x=-.25;return 'happy'};
FARMPOSE.fclimb=(p,t)=>{const k=Math.sin(t*8);arms.forEach((a,i)=>{a.sh.rotation.set(-2.6+(i?k:-k)*.35,0,a.s*-.2);a.e.rotation.set(-.4,0,0)});legs.forEach((l,i)=>{l.h.rotation.x=-.6+(i?-k:k)*.45;l.k.rotation.x=.9});return 'normal'};
function buildSlide(x,z,H,pts,col,name,lv){const g=G(S,[x,0,z]);const steel=SHINY(0xd8dde6);
  /* tower: 4 posts, platform, ladder on the south side, railings */
  [[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]].forEach(([a,b])=>FM(CYL(.07,.07,H+1,8),PLAIN(col),g,[a,(H+1)/2,b],null,.004));
  FM(rbox(1.5,.14,1.5,.04,1),WOOD(0xd8b080),g,[0,H,0],null,.004);[-1,1].forEach(s=>FM(rbox(.06,.06,1.4,.02,1),PLAIN(col),g,[s*.66,H+.8,0],null,0));FM(rbox(1.4,.06,.06,.02,1),PLAIN(col),g,[0,H+.8,-.66],null,0);
  const n=Math.ceil(H/.35);[-.32,.32].forEach(dx=>FM(CYL(.04,.04,H+1,6),steel,g,[dx,(H+1)/2,-.78],null,0));for(let i=1;i<=n;i++)FM(rbox(.62,.05,.07,.02,1),steel,g,[0,i*H/n,-.78],null,0);
  if(H>5){for(let k=1;k*3<H;k++){FM(rbox(1.5,.06,.06,.02,1),PLAIN(col),g,[0,k*3,.66],null,0);FM(rbox(1.5,.06,.06,.02,1),PLAIN(col),g,[0,k*3,-.66],null,0)}}
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.38),new THREE.MeshBasicMaterial({map:signTex(name,'#2a6ad8','#fff',512,128),side:THREE.DoubleSide}));sg.position.set(0,H+1.25,0);sg.rotation.y=PI;g.add(sg);
  const cv=new THREE.CatmullRomCurve3(pts.map(p=>new V3(p[0],p[1],p[2])));
  /* J7 : glissière en U construite avec un repère qui garde toujours le « haut » vers le ciel (plus de torsion ni de trous dans les virages) */
  const RS=.5,NS=Math.max(24,Math.round(cv.getLength()*8)),NA=14,A0=1.95,vtx=[],idx=[],up=new V3(0,1,0);
  for(let i=0;i<=NS;i++){const u=i/NS,p=cv.getPointAt(u),t=cv.getTangentAt(u);const nUp=up.clone().addScaledVector(t,-t.y).normalize(),sd=new V3().crossVectors(t,nUp).normalize();
    for(let j=0;j<=NA;j++){const a=-A0+2*A0*j/NA;vtx.push(p.x+RS*(sd.x*Math.sin(a)-nUp.x*Math.cos(a)),p.y+RS*(sd.y*Math.sin(a)-nUp.y*Math.cos(a)),p.z+RS*(sd.z*Math.sin(a)-nUp.z*Math.cos(a)))}}
  for(let i=0;i<NS;i++)for(let j=0;j<NA;j++){const a=i*(NA+1)+j,b=a+NA+1;idx.push(a,b,a+1,a+1,b,b+1)}
  const tg=new THREE.BufferGeometry();tg.setAttribute('position',new THREE.Float32BufferAttribute(vtx,3));tg.setIndex(idx);tg.computeVertexNormals();
  FM(tg,new THREE.MeshToonMaterial({color:col,gradientMap:grad,side:THREE.DoubleSide}),g,null,null,0);
  /* rebords arrondis le long des deux bords */
  [-A0,A0].forEach(a=>{const L=[];for(let i=0;i<=NS;i+=2){const u=Math.min(1,i/NS),p=cv.getPointAt(u),t=cv.getTangentAt(u);const nUp=up.clone().addScaledVector(t,-t.y).normalize(),sd=new V3().crossVectors(t,nUp).normalize();L.push(p.clone().addScaledVector(sd,RS*Math.sin(a)).addScaledVector(nUp,-RS*Math.cos(a)))}
    FM(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L),L.length*2,.045,6,false),PLAIN(0xffffff),g,null,null,0)});
  /* poteaux : seulement là où rien de la glissière ne passe en dessous (sinon on les voyait traverser) */
  const smp=[];for(let i=0;i<=200;i++)smp.push(cv.getPointAt(i/200));const sup=[];
  for(let i=1;i<=Math.floor(cv.getLength()/1.4);i++){const u=i*1.4/cv.getLength();if(u>.97)break;const p=cv.getPointAt(u);if(p.y<1.1||Math.hypot(p.x,p.z)<1.2)continue;
    if(smp.some(q=>q.y<p.y-.4&&Math.hypot(q.x-p.x,q.z-p.z)<RS+.25))continue;if(sup.some(q=>Math.hypot(q.x-p.x,q.z-p.z)<.9))continue;sup.push(p);
    const top=p.y-RS+.02;FM(CYL(.07,.07,top,8),steel,g,[p.x,top/2,p.z],null,.003);FM(CYL(.16,.18,.06,10),steel,g,[p.x,.03,p.z],null,0)}
  colBox(x,z-.1,.8,.95);const rec={g,x,z,H,cv,name,lv,len:cv.getLength()};SLIDES.push(rec);return rec}
buildSlide(-98,-11.2,2.2,[[0,2.3,.6],[0,2.0,1.6],[0,1.1,3.0],[0,.12,4.7]],0xffd84a,'Petit toboggan',0);
buildSlide(-85,-12.6,4.2,[[0,4.3,.6],[1.6,3.9,1.5],[1.4,3.0,3.2],[-.6,2.2,3.4],[-1.4,1.3,2.2],[-.4,.6,4.2],[0,.12,6.6]],0xff6a9a,'Toboggan moyen',1);
buildSlide(-71.5,-13.4,9,[[0,9.1,.6],[2.2,8.6,1.6],[2.6,7.6,-.6],[.6,6.8,-2.3],[-1.8,6,-1.2],[-2,5,1.2],[0,4.2,2.4],[2.2,3.4,1],[2.2,2.4,-1.2],[0,1.8,-1.6],[-2.6,1.4,.4],[-5.5,.9,4],[-7.5,.12,8.2]],0x3a8ae0,'Toboggan géant',2);
const SLD={on:null,u:0,ph:'',t:0,used:{}};
function slideBegin(r){if(FRIDE.on||FGM.st||RIDE.on)return;const bank=QLAD[r.lv];let q;for(let k=0;k<12;k++){q=bank[Math.floor(Math.random()*bank.length)];if(!SLD.used[q[0]])break}SLD.used[q[0]]=1;if(Object.keys(SLD.used).length>14)SLD.used={};
  askQ(q,r.name+' · bonne réponse = '+[2,4,8][r.lv]+' pts à l’arrivée',()=>{FRIDE.on='slide';SLD.on=r;SLD.ph='climb';SLD.t=0;FAIRLOCK=true;ctxKey='';uiKey='';act={id:'fclimb',t:0,dur:1e9,lock:true};$('acts').hidden=true;$('joy').hidden=true;if(pet)pet.root.visible=false;cd=Math.max(5.5,r.H*1.5+3);cp=.5;toast('Bonne réponse ! Grimpe au '+r.name.toLowerCase()+' !')})}
FAIR.anim.push((dt,t)=>{if(FRIDE.on!=='slide')return;const r=SLD.on;SLD.t+=dt;r.g.updateMatrixWorld(true);vy=0;
  if(SLD.ph==='climb'){const k=Math.min(1,SLD.t/(.6+r.H*.28));const v=r.g.localToWorld(new V3(0,k*r.H+.02,-1.02+Math.min(1,k*1.2)*.4));pl.position.copy(v);yaw=0;if(k>=1){SLD.ph='top';SLD.t=0;act={id:'fslide',t:0,dur:1e9,lock:true}}}
  else if(SLD.ph==='top'){const v=r.g.localToWorld(new V3(0,r.H+.07,Math.min(.6,SLD.t*1.2)));pl.position.copy(v);yaw=0;if(SLD.t>.8){SLD.ph='slide';SLD.u=0;SLD.v=1.2}}
  else if(SLD.ph==='slide'){const tg=r.cv.getTangentAt(Math.min(.999,SLD.u));SLD.v=Math.min(r.lv===2?11:8,SLD.v+(-tg.y*14+.6)*dt);SLD.u+=SLD.v*dt/r.len;const u=Math.min(1,SLD.u);const p=r.cv.getPointAt(u);const v=r.g.localToWorld(p.clone().add(new V3(0,-.3,0)));pl.position.copy(v);
    yaw=Math.atan2(tg.x,tg.z);if(Math.random()<.5)PN.emit(v.x,v.y+.1,v.z,rnd(-.3,.3),.3,rnd(-.3,.3),{c:0xbfeaff,s:.06,life:.4,g:3});
    if(u>=1){SLD.ph='splash';SLD.t=0;const w=r.g.localToWorld(p.clone());PN.burst(w.x,PL0.y+.2,w.z,50,3,{c:0xffffff,s:.11,life:.9,g:6});PA.burst(w.x,PL0.y+.3,w.z,14,1.4,{c:0xbfeaff,s:.1,life:.6,h:4});SLD.fwd=new V3(Math.sin(yaw),0,Math.cos(yaw))}}
  else if(SLD.ph==='splash'){pl.position.addScaledVector(SLD.fwd,dt*Math.max(0,2.5-SLD.t*4));pl.position.y=lerp(pl.position.y,-1,Math.min(1,dt*6));if(SLD.t>.45)slideEnd()}});
function slideEnd(){const r=SLD.on;FRIDE.on=null;FAIRLOCK=false;act=null;SLD.on=null;$('acts').hidden=false;$('joy').hidden=false;cd=3.3;cp=.25;ctxKey='';uiKey='';if(pet)pet.root.visible=true;
  pl.position.x=clamp(pl.position.x,PL0.x0+.6,PL0.x1-.6);pl.position.z=clamp(pl.position.z,PL0.z0+.6,PL0.z1-.6);const pts=[2,4,8][r.lv];addPts(pts);popText('+'+pts,pl.position.clone().add(new V3(0,1.2,0)));toast(['Wiii !','Youhouuu !','WAOUH ! Quelle descente !'][r.lv])}
{const _re=rideEnd;rideEnd=function(){if(FRIDE.on==='slide'||FRIDE.on==='dive')return;_re()}}
/* ---------- diving board: climb, bounce, dive head first (+5 pts) ---------- */
const DIVE={g:G(S,[-106.2,0,0]),on:false,ph:'',t:0};
{const g=DIVE.g,steel=SHINY(0xd8dde6);FM(rbox(1.4,1.6,1.6,.08,2),tm(0xf4efe6,'tiles'),g,[0,.8,0],null,.006);FM(rbox(1.4,.1,1.6,.04,1),PLAIN(0x3a8ae0),g,[0,1.65,0],null,.004);
  for(let i=0;i<5;i++)FM(rbox(.2,.34*(i+1),.9,.03,1),tm(0xf4efe6,'tiles'),g,[-1.5+i*.17,.17*(i+1),0],null,.004);
  const bd=FM(rbox(3.6,.12,.62,.04,1),PLAIN(0xffffff),g,[2.3,1.78,0],null,.006);DIVE.board=bd;FM(rbox(3.4,.04,.5,.02,1),PLAIN(0x3a8ae0),bd,[0,.07,0],null,0);
  [-1,1].forEach(s=>{const cv=new THREE.CatmullRomCurve3([new V3(-.6,1.7,s*.78),new V3(-.4,2.7,s*.78),new V3(.6,2.7,s*.78),new V3(.7,1.7,s*.78)]);g.add(new THREE.Mesh(new THREE.TubeGeometry(cv,12,.035,6),steel))});
  colBox(-106.2,0,.75,.85)}
VILLAGE.ground.push((x,z)=>{const lx=x+106.2;if(Math.abs(z)<.8&&lx>-.7&&lx<.7)return 1.7;if(Math.abs(z)<.5&&lx>=-1.55&&lx<=-.7)return clamp((lx+1.55)/.85*1.7,0,1.7);return 0});
FARMPOSE.fdive=(p,t)=>{const ph=DIVE.ph,k=DIVE.t;if(ph==='walk'){legs.forEach((l,i)=>{l.h.rotation.x=Math.sin(k*9+i*PI)*.5;l.k.rotation.x=Math.max(0,-Math.sin(k*9+i*PI))*.7});return 'normal'}
  if(ph==='bounce'){const c=Math.max(0,Math.sin(k*9));legs.forEach(l=>{l.h.rotation.x=-.5*c;l.k.rotation.x=1*c});arms.forEach(a=>{a.sh.rotation.set(-1.2+.9*c,0,a.s*-.2)});return 'happy'}
  arms.forEach(a=>{a.sh.rotation.set(-3.05,0,a.s*-.12);a.e.rotation.set(0,0,0)});legs.forEach((l,i)=>{l.h.rotation.set(ph==='air'&&k<.25?-1.2:0,0,0);l.k.rotation.x=ph==='air'&&k<.25?1.6:0});body.rotation.x=DIVE.rot||0;return 'o'};
function diveBegin(){if(FRIDE.on||FGM.st||RIDE.on||SWIM.on)return;FRIDE.on='dive';DIVE.ph='walk';DIVE.t=0;DIVE.rot=0;FAIRLOCK=true;ctxKey='';uiKey='';act={id:'fdive',t:0,dur:1e9,lock:true};$('acts').hidden=true;$('joy').hidden=true;if(pet)pet.root.visible=false;cy=PI/2+PI*.5;cd=6;cp=.15}
FAIR.anim.push((dt,t)=>{if(FRIDE.on!=='dive'||DIVE.gp)return;/* DIVE.gp : piscine d'un jardin (maison2.js gpDive) */DIVE.t+=dt;vy=0;const g=DIVE.g;const tip=-106.2+4.0;yaw=PI/2;
  if(DIVE.ph==='walk'){const x=lerp(-106.2+.2,tip-.15,Math.min(1,DIVE.t/1.4));pl.position.set(x,1.85,0);if(DIVE.t>=1.4){DIVE.ph='bounce';DIVE.t=0}}
  else if(DIVE.ph==='bounce'){const c=Math.max(0,Math.sin(DIVE.t*9));pl.position.set(tip-.15,1.85+c*.35,0);DIVE.board.rotation.z=-c*.06;if(DIVE.t>=2*PI/9*2){DIVE.ph='air';DIVE.t=0;DIVE.board.rotation.z=0}}
  else if(DIVE.ph==='air'){const T_=1.05,u=Math.min(1,DIVE.t/T_);const x=tip-.15+u*3.4,y=1.85+4.2*DIVE.t-6.5*DIVE.t*DIVE.t;pl.position.set(x,y,0);DIVE.rot=lerp(0,PI*.92,sm(u));
    if(y<=PL0.y+.2){DIVE.ph='under';DIVE.t=0;PN.burst(x+.3,PL0.y+.2,0,60,3.2,{c:0xffffff,s:.12,life:1,g:6});PA.burst(x,PL0.y+.3,0,18,1.6,{c:0xbfeaff,s:.1,life:.6,h:4});addPts(8);popText('+8',new V3(x,1.6,0));toast('Splash ! Superbe plongeon : +8 pts')}}
  else if(DIVE.ph==='under'){/* J6 : on s'enfonce dans l'eau, on glisse un peu puis on remonte doucement */pl.position.x+=dt*Math.max(.3,1.8-DIVE.t*1.4);pl.position.y=DIVE.t<.45?Math.max(-1.55,pl.position.y-dt*5.5):lerp(pl.position.y,-1.05,Math.min(1,dt*2.5));DIVE.rot=lerp(DIVE.rot,PI/2,dt*3);if(Math.random()<.4)PN.emit(pl.position.x+rnd(-.2,.2),pl.position.y+.4,rnd(-.2,.2),0,1,0,{c:0xe8f8ff,s:.05,life:.8,g:-1.5});if(DIVE.t>1.1)diveEnd()}});
/* L10 : pour avoir le droit de plonger, il faut répondre à une question de français */
function diveAsk(){const bank=QLAD[1].concat(QLAD[2]);const q=bank[Math.floor(Math.random()*bank.length)];
  askQ(q,'Plongeoir · bonne réponse = plongeon + 8 pts',()=>{toast('Bonne réponse ! À toi de plonger !');diveBegin()},()=>toast('Pas de plongeon cette fois… Réessaie !'))}
function diveEnd(){FRIDE.on=null;FAIRLOCK=false;act=null;DIVE.rot=0;$('acts').hidden=false;$('joy').hidden=false;cd=3.3;cp=.25;ctxKey='';uiKey='';if(pet)pet.root.visible=true;pl.position.x=Math.max(pl.position.x,PL0.x0+.8);swimLvl=pl.position.y;vy=0}
/* ---------- contexts: slides, diving board, loungers ---------- */
CTXP.push(()=>{if(AREA!=='out'||aiming||RIDE.on||FRIDE.on||FGM.st||SWIM.on)return [];const x=pl.position.x,z=pl.position.z,out=[];
  for(const r of SLIDES)if(Math.hypot(x-r.x,z-(r.z-1.2))<1.6)out.push({label:'Monter · '+r.name,fn:()=>slideBegin(r),prio:7});
  if(Math.hypot(x+107.2,z)<2.2||(Math.abs(x+106.2)<.8&&Math.abs(z)<1&&pl.position.y>1.2))out.push({label:'Plonger ! (question)',fn:diveAsk,prio:7});
  for(const l of POOLL){const v=l.position;if(Math.hypot(x-v.x,z-v.z)<1.5){out.push({label:'S’allonger sur le transat',prio:6,fn:()=>/* BJ6 (v222) : allongé comme sur le transat de la maison (dos contre le dossier relevé) */seatBegin(FARMPOSE.flounge?'flounge':'flie',()=>l.localToWorld(new V3(0,.55,-.27)),()=>yawOf(l),{x:v.x+.8,y:0,z:v.z},null,{cy:-PI*.25,cp:.55,cd:4.2})});break}}
  return out});
