'use strict';
/* ===== accrobranche: French 5e quiz on a tree-top course ===== */
const QF=[
 ['Au passé simple, « ils chanter » donne :','ils chantèrent',['ils chantaient','ils chanteront']],
 ['Au passé simple, « nous finir » donne :','nous finîmes',['nous finissions','nous finirons']],
 ['Au passé simple, « elle prendre » donne :','elle prit',['elle prenait','elle prendra']],
 ['Au passé simple, « je être » donne :','je fus',['j’étais','je serai']],
 ['Au passé simple, « ils avoir » donne :','ils eurent',['ils avaient','ils auront']],
 ['Il faut que tu (venir) :','viennes',['viens','venais']],
 ['Il faut que nous (faire) nos devoirs :','fassions',['faisons','ferons']],
 ['Je voudrais que vous (être) à l’heure :','soyez',['êtes','serez']],
 ['« Pendant que je lisais, le téléphone sonna. » Le passé simple exprime :','une action ponctuelle',['une habitude','une description']],
 ['L’imparfait sert surtout à :','décrire le décor ou une habitude',['raconter une action soudaine','donner un ordre']],
 ['« Les lettres que j’ai écrites » : pourquoi « écrites » ?','COD placé avant avoir',['accord avec le sujet','c’est un adjectif']],
 ['« Elles sont parties » : le participe s’accorde avec…','le sujet',['le COD','rien du tout']],
 ['« Ils ont mangé des pommes » : « mangé » s’accorde ?','Non, le COD est après',['Oui, avec « ils »','Oui, avec « pommes »']],
 ['Dans « Je parle à ma sœur », « à ma sœur » est :','un COI',['un COD','un attribut du sujet']],
 ['Dans « Léo lit un roman », « un roman » est :','un COD',['un COI','un complément circonstanciel']],
 ['Dans « Le ciel devient gris », « gris » est :','attribut du sujet',['COD','épithète']],
 ['Dans « Hier, nous avons couru », « hier » est :','un complément circonstanciel de temps',['un COD','le sujet']],
 ['« Tes yeux sont des étoiles » est :','une métaphore',['une comparaison','une personnification']],
 ['« Il est rusé comme un renard » est :','une comparaison',['une métaphore','une hyperbole']],
 ['« Le vent chante dans les arbres » est :','une personnification',['une comparaison','une énumération']],
 ['« Je meurs de faim ! » est :','une hyperbole',['une métaphore','une litote']],
 ['Un synonyme de « courageux » :','vaillant',['peureux','fatigué']],
 ['Un antonyme de « généreux » :','avare',['gentil','riche']],
 ['Le préfixe de « impossible » signifie :','le contraire',['avant','de nouveau']],
 ['Le préfixe « re- » dans « refaire » signifie :','de nouveau',['le contraire','avant']],
 ['Le suffixe « -able » dans « lavable » signifie :','qui peut être',['petit','action de']],
 ['« La souris est mangée par le chat » est à la voix :','passive',['active','pronominale']],
 ['À la voix active, « Le gâteau est préparé par Léa » devient :','Léa prépare le gâteau',['Le gâteau prépare Léa','Léa est préparée']],
 ['« Ferme la porte ! » est une phrase :','injonctive',['interrogative','déclarative']],
 ['« Quel beau paysage ! » est une phrase :','exclamative',['injonctive','interrogative']],
 ['« Il ne vient jamais » est à la forme :','négative',['affirmative','passive']],
 ['Dans « Le livre que je lis est passionnant », « que je lis » est :','une subordonnée relative',['la principale','un COD']],
 ['« Je pense qu’il viendra » : « qu’il viendra » est :','une subordonnée complétive',['une relative','une principale']],
 ['« rapidement » est :','un adverbe',['un adjectif','un verbe']],
 ['« magnifique » est :','un adjectif',['un adverbe','un nom']],
 ['Dans « mes chiens », « mes » est :','un déterminant possessif',['un pronom','un adjectif qualificatif']],
 ['Un chevalier de la Table ronde :','Lancelot',['Ulysse','Gavroche']],
 ['Le Roman de Renart est :','un recueil de récits animaliers',['une tragédie','une épopée grecque']],
 ['Un fabliau est :','un court récit comique du Moyen Âge',['un long roman','un poème d’amour']],
 ['Molière a écrit :','Les Fourberies de Scapin',['Le Cid','Les Misérables']],
 ['Chrétien de Troyes a écrit :','Yvain ou le Chevalier au lion',['Le Petit Prince','Candide']],
 ['Dans un récit, le narrateur est :','celui qui raconte l’histoire',['l’auteur du livre','le héros toujours']],
 ['Le pluriel de « cheval » :','chevaux',['chevals','chevaus']],
 ['Le pluriel de « bijou » :','bijoux',['bijous','bijoues']],
 ['Le féminin de « acteur » :','actrice',['acteuse','acteure']],
];
const ACCRO={on:false,stage:0,hearts:3,earned:0,streak:0,q:null,opts:[],lanes:[],moving:null,wspd:0,y:0,done:false};
/* 3 courses: Petit chat (low, short, easy), Koala (medium), Singe (high, long, hard) */
const COURSES=[{n:'Petit chat',ac:[11,68],pl:[[0,0,1.7],[4.5,3,2.0],[5,8.5,2.3],[.5,10,2.0]]},
 {n:'Koala',ac:[-7,70],pl:[[0,0,3.0],[6.5,-4,3.6],[12.5,-1,4.2],[14,6.5,4.6],[8,10.5,4.0],[1.5,7.5,3.4]]},
 {n:'Singe',ac:[-13,87],pl:[[0,0,5],[6,-2.5,5.6],[12,0,6.3],[15.5,6,7],[12,11.5,7.4],[5.5,12.5,6.8],[0,9.5,6.2],[-3.5,4.5,5.5]]}];
let AC,PLAT;
const LCOL=['#e2384a','#3a8ae0','#2fbf8a'],LNAME=['A','B','C'],LTYPE=['pont','tyro','filet'];
const ropeM=vm(0xc8a36a),plankM=vm(0x9a6a3a);
function courseBuild(C_){
 const ctr=PLAT.reduce((s,p)=>s.add(new V3(p.x,0,p.z)),new V3()).multiplyScalar(1/PLAT.length);const tree=(p,h)=>{E(new THREE.CylinderGeometry(.45,.6,h,10),tm(0x8a6a4a,'bark'),S,[p.x,h/2,p.z]);colCirc(p.x,p.z,.55);const o=new V3(p.x-ctr.x,0,p.z-ctr.z).normalize().multiplyScalar(2.6);const q=new V3(p.x+o.x,0,p.z+o.z);colCirc(q.x,q.z,.6);E(new THREE.CylinderGeometry(.4,.65,h+5.5,10),tm(0x8a6a4a,'bark'),S,[q.x,(h+5.5)/2,q.z]);for(let k=0;k<3;k++)E(new THREE.IcosahedronGeometry(1.8-k*.3,1),vm(k%2?0x5aa45a:0x6fb36a),S,[q.x+o.x*.4+Math.cos(k*2.2)*.8,h+5.6+k*.5,q.z+o.z*.4+Math.sin(k*2.2)*.8]);colCirc(p.x,p.z,.65);colCirc(q.x,q.z,.7)};
 PLAT.forEach((p,i)=>{tree(p,p.y);const d=E(new THREE.CylinderGeometry(1.3,1.3,.18,16),plankM,S,[p.x,p.y-.09,p.z]);for(let k=0;k<12;k++){const a=k/12*TAU;if(i&&Math.abs(Math.sin(a))<.0)continue;E(new THREE.CylinderGeometry(.04,.04,.9,5),ropeM,S,[p.x+Math.cos(a)*1.25,p.y+.45,p.z+Math.sin(a)*1.25])}
   const t=new THREE.Mesh(new THREE.TorusGeometry(1.25,.03,6,40),ropeM);t.rotation.x=PI/2;t.position.set(p.x,p.y+.85,p.z);S.add(t);
   const n=new THREE.Mesh(new THREE.PlaneGeometry(.7,.35),new THREE.MeshBasicMaterial({map:signTex(String(i+1),'#3a2a4a','#ffd23a',256,128)}));n.position.set(p.x,p.y+1.25,p.z);S.add(n);C_['n'+i]=n});
 const s=PLAT[0];const lad=G(S,[s.x+.6,0,s.z-1.3],[0,0,0]);[-.28,.28].forEach(x=>E(new THREE.BoxGeometry(.07,s.y+.2,.07),ropeM,lad,[x,(s.y+.2)/2,0]));for(let i=0;i<Math.floor(s.y/.4);i++)E(new THREE.BoxGeometry(.56,.05,.06),plankM,lad,[0,.3+i*.4,0]);
 const sg=G(S,[s.x+3.6,0,s.z-3.4],[0,PI,0]);colCirc(s.x+3.6,s.z-3.4,.1);E(new THREE.BoxGeometry(.1,1.8,.1),plankM,sg,[0,.9,0]);const sm=new THREE.Mesh(new THREE.PlaneGeometry(2.2,.6),new THREE.MeshBasicMaterial({map:signTex('Accrobranche','#2f9a5a','#fff6ea')}));sm.position.set(0,1.9,.06);sg.add(sm);
 C_.start=new V3(s.x+2.2,0,s.z-3.2);{const p=new THREE.PlaneGeometry(3.4,8);p.rotateX(-PI/2);p.translate(s.x+1.4,0,s.z-6.5);wuv(p,.35);const m=new THREE.Mesh(p,tm(0xe8d4a8,'sand'));m.position.y=.014;S.add(m)}
}
/* lanes between platforms */
function laneCurve(i,l){const a=PLAT[i],b=PLAT[i+1]||new V3(AC.x-3,0,AC.z+12);const dir=b.clone().sub(a);dir.y=0;const L_=dir.length();dir.normalize();const per=new V3(-dir.z,0,dir.x);
  const off=(l-1)*2.3;const a2=a.clone().addScaledVector(dir,1.2).addScaledVector(per,off*.35),b2=b.clone().addScaledVector(dir,-1.2).addScaledVector(per,off*.35);
  const m=a2.clone().lerp(b2,.5).addScaledVector(per,off);m.y+=LTYPE[l]==='tyro'?-.9:LTYPE[l]==='filet'?.35:-.35;if(!PLAT[i+1]){a2.y=a.y;b2.y=.1}
  return new THREE.CatmullRomCurve3([a.clone().addScaledVector(dir,.6),a2,m,b2,PLAT[i+1]?b.clone().addScaledVector(dir,-.6):b2])}
function buildLane(i,l){const cv=laneCurve(i,l),g=G(S),type=LTYPE[l],N=40;
  if(type==='pont'){for(let k=1;k<N;k++){const t=k/N,p=cv.getPointAt(t),tg=cv.getTangentAt(t);const m=new THREE.Mesh(new THREE.BoxGeometry(.7,.05,.16),plankM);m.position.copy(p);m.lookAt(p.clone().add(tg));g.add(m)}
    [-1,1].forEach(s=>{const pts=[];for(let k=0;k<=N;k++){const t=k/N,p=cv.getPointAt(t),tg=cv.getTangentAt(t);const per=new V3(-tg.z,0,tg.x).normalize();pts.push(p.clone().addScaledVector(per,s*.4).add(new V3(0,.75,0)))}
      g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,.03,5),ropeM))})}
  else if(type==='tyro'){const pts=[];for(let k=0;k<=N;k++)pts.push(cv.getPointAt(k/N).add(new V3(0,2.05,0)));g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),60,.025,5),vm(0x5a5a6a)))}
  else{[-1,1].forEach(s=>{const pts=[];for(let k=0;k<=N;k++){const t=k/N,p=cv.getPointAt(t),tg=cv.getTangentAt(t);const per=new V3(-tg.z,0,tg.x).normalize();pts.push(p.clone().addScaledVector(per,s*.5))}
      g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,.035,5),ropeM))});
    const pos=[];for(let k=0;k<N;k++){const t0=k/N,t1=(k+1)/N,p0=cv.getPointAt(t0),p1=cv.getPointAt(t1),tg=cv.getTangentAt(t0),per=new V3(-tg.z,0,tg.x).normalize();
      pos.push(...p0.clone().addScaledVector(per,-.5).toArray(),...p1.clone().addScaledVector(per,.5).toArray(),...p0.clone().addScaledVector(per,.5).toArray(),...p1.clone().addScaledVector(per,-.5).toArray())}
    const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0xc8a36a})))}
  const st=cv.getPointAt(.06);const fl=G(g,[st.x,st.y,st.z]);E(new THREE.CylinderGeometry(.03,.03,1.6,5),plankM,fl,[0,.8,0]);
  const tag=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.5),new THREE.MeshBasicMaterial({map:signTex(LNAME[l],LCOL[l],'#fff',512,170),side:THREE.DoubleSide}));tag.position.set(0,1.75,0);fl.add(tag);
  S.add(g);return {g,cv,type,tag,fl}}

COURSES.forEach((C_,ci)=>{AC=new V3(C_.ac[0],0,C_.ac[1]);PLAT=C_.pl.map(([x,z,h])=>new V3(AC.x+x,h,AC.z+z));C_.plat=PLAT;C_.AC=AC;courseBuild(C_);
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(2.2,.5),new THREE.MeshBasicMaterial({map:signTex('Parcours '+C_.n,['#ff8ac0','#2f9a5a','#c8643a'][ci],'#fff',512,116)}));sg.position.set(C_.start.x+1.4,2.55,C_.start.z-.2);sg.rotation.y=PI;S.add(sg);
  C_.lanes=[];for(let i=0;i<PLAT.length;i++){C_.lanes[i]=[0,1,2].map(l=>buildLane(i,l))}C_.lanes.forEach((ls,i)=>ls.forEach(L_=>L_.g.visible=i===0))});
const accroUse=ci=>{const C_=COURSES[ci];ACCRO.ci=ci;AC=C_.AC;PLAT=C_.plat;ACCRO.lanes=C_.lanes;ACCRO.start=C_.start};accroUse(1);

/* game */
function accroLaneTag(l,txt){const L_=ACCRO.lanes[ACCRO.stage][l];L_.tag.material.map=signTex(`${LNAME[l]} · ${txt}`,LCOL[l],'#fff',1024,170);L_.tag.material.needsUpdate=true;L_.tag.scale.set(1.9,1,1);L_.tag.lookAt(C.position.x,L_.tag.getWorldPosition(new V3()).y,C.position.z)}
function accroStart(ci){if(ci==null)ci=ACCRO.ci;accroUse(ci);ACCRO.on=true;ACCRO.stage=0;ACCRO.hearts=3;ACCRO.earned=0;ACCRO.streak=0;ACCRO.pool=(ci===0?QLAD[0].concat(QSAUTE.slice(0,12)):ci===1?QF:QLAD[2].concat(QF.slice(-14),QLAC.slice(0,10))).slice().sort(()=>Math.random()-.5);closeSheet();if(typeof closeSheet2==='function')closeSheet2();
  $('acts').hidden=true;$('joy').hidden=true;$('wardBtn').hidden=true;$('objBtn').hidden=true;pl.position.copy(PLAT[0]);vy=0;act=null;cp=.35;cd=5.5;accroQuestion()}
function accroQuestion(){const i=ACCRO.stage;ACCRO.lanes.forEach((ls,k)=>ls.forEach(L_=>L_.g.visible=k===i));
  if(i>=PLAT.length){accroEnd(true);return}
  const q=ACCRO.pool[i%ACCRO.pool.length];ACCRO.q=q;const opts=[q[1],...q[2]].sort(()=>Math.random()-.5);ACCRO.opts=opts.map(t=>({t,good:t===q[1],dead:false}));
  if(i===PLAT.length-1){ACCRO.opts=[{t:'—',good:true,dead:true},{t:'Descente !',good:true,dead:false},{t:'—',good:true,dead:true}]}
  ACCRO.opts.forEach((o,l)=>{accroLaneTag(l,o.dead?'—':o.t);ACCRO.lanes[i][l].g.visible=!o.dead});
  const last=i===PLAT.length-1;$('aq').textContent=last?'Bravo, dernière plateforme ! Descends en tyrolienne.':q[0];
  $('aopts').innerHTML=ACCRO.opts.map((o,l)=>o.dead?'':`<button data-l="${l}" style="--c:${LCOL[l]}"><b>${LNAME[l]}</b>${esc(o.t)}</button>`).join('');
  $('accroHud').hidden=false;accroStat();const p=PLAT[i];yaw=Math.atan2((PLAT[i+1]||ACCRO.start).x-p.x,(PLAT[i+1]||ACCRO.start).z-p.z);cy=yaw+PI}
function accroStat(){$('ahearts').innerHTML='<i class="h"></i>'.repeat(ACCRO.hearts)+'<i class="h off"></i>'.repeat(3-ACCRO.hearts);$('astep').textContent=`Plateforme ${Math.min(ACCRO.stage+1,PLAT.length)}/${PLAT.length}`;$('apts').textContent=`+${ACCRO.earned} pts`}
function accroPick(l){if(ACCRO.moving)return;const o=ACCRO.opts[l];if(!o||o.dead)return;$('aopts').innerHTML='';
  ACCRO.moving={lane:ACCRO.lanes[ACCRO.stage][l],t:0,good:o.good,fall:false,l};ACCRO.wspd=ACCRO.moving.lane.type==='tyro'?0:1.7}
$('aopts').addEventListener('click',e=>{const b=e.target.closest('button');if(b)accroPick(+b.dataset.l)});
function accroEnd(win){ACCRO.on=false;ACCRO.moving=null;ACCRO.wspd=0;$('accroHud').hidden=true;$('acts').hidden=false;$('joy').hidden=false;$('wardBtn').hidden=false;$('objBtn').hidden=false;
  ACCRO.lanes.forEach((ls,k)=>ls.forEach(L_=>L_.g.visible=k===0));pl.position.set(ACCRO.start.x,0,ACCRO.start.z);vy=0;cp=.18;cd=3.3;
  $('aendT').textContent=win?'Parcours réussi !':'Plus de vies !';$('aendS').textContent=`+${ACCRO.earned} pts gagnés`;$('accroEnd').hidden=false;if(win){const v=pl.position;PA.burst(v.x,1.2,v.z,60,2.4,{c:()=>hueC(Math.random()),s:.09,life:1.2,h:1})}}
$('aAgain').addEventListener('click',()=>{$('accroEnd').hidden=true;accroStart(ACCRO.ci)});$('aQuit').addEventListener('click',()=>{$('accroEnd').hidden=true});
CTXP.push(()=>{if(ACCRO.on||aiming||RIDE.on||AREA!=='out')return [];const out=[];COURSES.forEach((C_,ci)=>{if(Math.hypot(pl.position.x-C_.start.x,pl.position.z-C_.start.z)<3.4)out.push({label:'Accrobranche · '+C_.n,fn:()=>accroStart(ci),prio:6})});return out});
function accroTick(dt,t){
  if(!ACCRO.on)return;
  const M_=ACCRO.moving;if(!M_){pl.position.copy(PLAT[Math.min(ACCRO.stage,PLAT.length-1)]);ACCRO.wspd=0;return}
  if(M_.fall){M_.vy-=12*dt;pl.position.y+=M_.vy*dt;if(pl.position.y<=0){pl.position.y=0;M_.land=(M_.land||0)+dt;if(M_.land>1.2){ACCRO.moving=null;ACCRO.opts[M_.l].dead=true;if(ACCRO.hearts<=0){accroEnd(false);return}accroQuestionRetry()}}return}
  const sp=M_.lane.type==='tyro'?.42:.26;M_.t=Math.min(1,M_.t+dt*sp);const p=M_.lane.cv.getPointAt(M_.t),tg=M_.lane.cv.getTangentAt(M_.t);pl.position.copy(p);yaw=Math.atan2(tg.x,tg.z);
  if(!M_.good&&M_.t>.45){M_.fall=true;M_.vy=1;ACCRO.hearts--;ACCRO.streak=0;accroStat();PN.burst(p.x,p.y,p.z,20,1.6,{c:0xc8a36a,s:.08,life:.8,g:4});toast(`Raté ! La bonne réponse était « ${ACCRO.q[1]} »`);M_.lane.g.visible=false;return}
  if(M_.t>=1){ACCRO.moving=null;ACCRO.wspd=0;if(ACCRO.stage<PLAT.length-1){ACCRO.streak++;const pts=([20,30,45][ACCRO.ci||0])+Math.min(4,ACCRO.streak-1)*10;ACCRO.earned+=pts;addPts(pts);popText('+'+pts,pl.position.clone().add(new V3(0,2,0)));
      PA.burst(p.x,p.y+1,p.z,30,1.8,{c:()=>hueC(Math.random()),s:.07,life:.9,h:1})}
    ACCRO.stage++;if(ACCRO.stage>=PLAT.length){accroEnd(true);return}accroQuestion()}}
function accroQuestionRetry(){const i=ACCRO.stage;pl.position.copy(PLAT[i]);ACCRO.opts.forEach((o,l)=>{ACCRO.lanes[i][l].g.visible=!o.dead});
  $('aopts').innerHTML=ACCRO.opts.map((o,l)=>o.dead?'':`<button data-l="${l}" style="--c:${LCOL[l]}"><b>${LNAME[l]}</b>${esc(o.t)}</button>`).join('');accroStat()}
function accroPose(ex){const M_=ACCRO.moving;if(M_&&M_.lane.type==='tyro'&&!M_.fall){ARM_R.sh.rotation.set(-2.9,0,.15);ARM_L.sh.rotation.set(-2.9,0,-.15);arms.forEach(a=>a.e.rotation.set(-.2,0,0));legs.forEach(l=>{l.h.rotation.x=-.5;l.k.rotation.x=.8});return 'happy'}
  if(M_&&M_.lane.type==='filet'&&!M_.fall){arms.forEach(a=>a.sh.rotation.x=-1.2+Math.sin(performance.now()/150+a.s)*.4)}
  if(M_&&M_.fall){ARM_R.sh.rotation.z=-2.4;ARM_L.sh.rotation.z=2.4;return 'o'}return ex}

buildInst();
/* merge the static meshes of every village lot (objects moved by VILLAGE.anim are detected and kept apart) */
{const gardenP=VILLAGE.beds[0]&&VILLAGE.beds[0].P,roots=(VILLAGE.lots||[]).filter(P=>P!==gardenP),snap=new Map(),movers=new Set();
 roots.forEach(P=>P.traverse(o=>{o.updateMatrix();snap.set(o,o.matrix.clone())}));[1.3,4.7].forEach(t=>VILLAGE.anim.forEach(f=>{try{f(t)}catch(e){}}));
 roots.forEach(P=>P.traverse(o=>{o.updateMatrix();if(!o.matrix.equals(snap.get(o)))movers.add(o)}));roots.forEach(P=>mergeStatic(P,movers))}
