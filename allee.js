'use strict';
/* ===== AC6 : vrais jeux d'adresse pour les 4 stands de l'Allée des jeux (fair2.js) et la course de chevaux de bois (fair3.js)
   Avant : une question dans une fenêtre. Maintenant : on est au stand (système des stands STANDS / fairBegin de fair.js),
   les 3 réponses sont dans le décor (même ordre et mêmes couleurs que les bulles en haut, OPTC),
   un viseur passe d'une réponse à l'autre et on lance au bon moment (bouton « Lancer », Espace, ou toucher l'écran).
   Roue des homophones : la roue tourne, « Stop ! » au bon moment. Points : fairAnswer (comme les autres stands) ;
   course de chevaux : +3 par bonne réponse, +40 si le cheval rouge gagne. Tout est fabriqué au début de la partie et retiré à la fin (freeObj). ===== */
AJ.real=1;if(BIGF.race)BIGF.race.real=1;/* fair2.js / fair3.js : les anciennes fenêtres de questions ne sont plus proposées */
function ajAim(){const g=G(null),m=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.95,depthTest:false});
  const r=new THREE.Mesh(new THREE.RingGeometry(.12,.17,28),m);r.renderOrder=9;g.add(r);const d=new THREE.Mesh(new THREE.CircleGeometry(.035,14),m);d.renderOrder=9;g.add(d);
  const r2=new THREE.Mesh(new THREE.RingGeometry(.17,.19,28),new THREE.MeshBasicMaterial({color:0x1f1a2b,transparent:true,opacity:.7,depthTest:false}));r2.renderOrder=9;g.add(r2);return g}
function ajTag(word,i,w){const m=new THREE.Mesh(new THREE.PlaneGeometry(w||.72,(w||.72)*.42),new THREE.MeshBasicMaterial({map:tagTex(word,OPTC[i%5]),transparent:true}));return m}
function ajNum(i){const n=new THREE.Mesh(new THREE.CircleGeometry(.09,20),new THREE.MeshBasicMaterial({map:discTex(String(i+1),OPTC[i]),transparent:true}));return n}
const ajCol=i=>parseInt(OPTC[i%5].slice(1),16);
/* jeu « viseur » commun : o = {name, lab, g, bank, X (positions des cibles), ay/az (hauteur/profondeur du point visé), target(i,mot), proj(), hit(M,i,ok), answer (facultatif)} */
function ajGame(o){const g=o.g,X=o.X||[-1.1,0,1.1],zone=o.zone||.4,M={tg:[],aim:null,pr:null,thr:null,ph:Math.random()};
  const st={name:o.name,lab:o.lab,g,spot:o.spot||[0,0,1.75],yaw:faceYaw(g),joy:!!o.manual,main:'🎯 Lancer',unit:o.unit||'Lancer',bank:o.bank,n:o.n||7,win:o.win||'Bravo !',
    cam:o.cam||[[0,2.75,4.3],[0,1.3,-.6]],camP:o.camP||[[0,3,5.6],[0,1.3,-.6]],fovL:44,fovP:60,
    hint:o.manual?'Vise toi-même : joystick, flèches ← →, ou glisse le doigt. Puis « Lancer » (ou Espace, ou touche l’écran) !':'Le viseur passe d’une réponse à l’autre : « Lancer » (ou Espace, ou touche l’écran) quand il est sur la bonne réponse !',
    start(){standPose('fhold');M.aim=ajAim();g.add(M.aim);M.pr=o.proj();M.pr.visible=false;g.add(M.pr);M.thr=null;if(o.start)o.start(M)},
    stop(){M.tg.forEach(t=>freeObj(t));M.tg=[];if(M.aim){freeObj(M.aim);M.aim=null}if(M.pr){freeObj(M.pr);M.pr=null}M.thr=null;if(o.stop)o.stop(M)},
    ask(q){M.tg.forEach(t=>freeObj(t));M.tg=[];const opts=fshuffle([q[1],...q[2]]);M.opts=opts;
      opts.forEach((w,i)=>{const t=o.target(i,w);t.position.x=X[i];g.add(t);M.tg.push(t)});fairQ(q[0],o.lab);fairOpts(opts,false);M.thr=null;M.pr.visible=false;if(o.manual)M.ax=0;if(o.reset)o.reset(M)},
    /* AE2 : visée libre (chamboule-tout), comme au tir au pistolet */
    drag(dx){if(o.manual&&!M.thr&&FGM.phase==='play')M.ax=clamp((M.ax||0)+dx*.006,-(X[2]+.45),X[2]+.45)},
    mainFn(){if(FGM.phase!=='play'||M.thr||!M.aim)return;M.thr={x:M.ax,t:0};act={id:'fthrow',t:0,dur:.75,lock:true};try{if(typeof SFX!=='undefined'&&SFX.play)SFX.play('click')}catch(e){}},
    tap(){st.mainFn()},
    tick(dt,t){if(M.aim){const lim=X[2]+.45;if(o.manual){if(!M.thr&&FGM.phase==='play')M.ax=clamp((M.ax||0)+(jx+((keys.ArrowRight||keys.KeyD)?1:0)-((keys.ArrowLeft||keys.KeyA)?1:0))*dt*1.6,-lim,lim)}
        /* AE2 : viseur deux fois plus lent */else{if(!M.thr&&FGM.phase==='play')M.ph+=dt*(.15+.03*Math.min(4,FGM.streak));const tri=1-4*Math.abs((M.ph%1)-.5);M.ax=tri*lim}
        M.aim.position.set(M.thr?M.thr.x:M.ax,o.ay,o.az+.08);if(o.aimRot)M.aim.rotation.x=o.aimRot;M.aim.visible=FGM.phase==='play'}
      const T_=M.thr;if(T_){T_.t+=dt;
        if(T_.t>.38&&T_.fly==null){T_.fly=0;const a=new V3();AN.handR.getWorldPosition(a);T_.from=g.worldToLocal(a);T_.to=new V3(T_.x,o.ay,o.az);M.pr.visible=true;M.pr.position.copy(T_.from)}
        if(T_.fly!=null&&!T_.hit){T_.fly+=dt/(o.dur||.45);const u=Math.min(1,T_.fly);M.pr.position.lerpVectors(T_.from,T_.to,u);M.pr.position.y+=Math.sin(PI*u)*(o.arc??.35);if(o.fly)o.fly(M.pr,dt,u);
          if(u>=1){T_.hit=true;const i=X.findIndex(x=>Math.abs(x-T_.x)<zone),w=g.localToWorld(T_.to.clone());
            if(i<0){T_.miss=0;fairFeedback('À côté ! Vise une réponse et réessaie',false);PN.burst(w.x,w.y,w.z,12,1.2,{c:0xc8c0b0,s:.07,life:.6,g:3})}
            else{const ok=M.opts[i]===FGM.q[1];if(o.hit)o.hit(M,i,ok,T_);
              if(o.answer)o.answer(ok,w);else fairAnswer(ok,w.clone().add(new V3(0,.6,0)),FGM.q[1]);
              [...$('fOpts').children].forEach((b,k)=>b.classList.add(M.opts[k]===FGM.q[1]?'ok':'no'));if(!ok){const gd=M.tg[M.opts.indexOf(FGM.q[1])];if(gd)gd.scale.multiplyScalar(1.2)}}}}
        if(T_.miss!=null){T_.miss+=dt;if(o.missFly)o.missFly(M.pr,dt);if(T_.miss>.7){M.pr.visible=false;M.thr=null}}}
      if(o.tick)o.tick(M,dt,t);if(!(act&&act.id==='fthrow'))standPose('fhold')}};
  STANDS.push(st);return st}
const ajSt=k=>AJ.stands.find(s=>s.kind===k);

/* --- Chamboule des verbes (conjugaison) : 3 petites piles de boîtes, la balle fait tomber celle qu'on vise --- */
{const S_=ajSt('cans');if(S_){const canG=CYL(.07,.07,.17,14);
  ajGame({name:'Chamboule des verbes',lab:'Chamboule des verbes',g:S_.g,bank:QCAN,n:7,win:'Quel lancer !',unit:'Lancer',manual:1,ay:1.3,az:-.1,
    target(i,w){const t=G(null,[0,1.08,-.1]);const mt=T(ajCol(i),{spec:.6});[[-.075,0],[.075,0],[0,1]].forEach(([x,r])=>{const c=FM(canG,mt,t,[x,.085+r*.17,0],null,.003);c.userData={home:c.position.clone(),vel:new V3(),spin:new V3()}});
      const tg=ajTag(w,i);tg.position.set(0,.62,0);t.add(tg);const n=ajNum(i);n.position.set(-.33,.62,.01);t.add(n);return t},
    proj(){const p=G(null);FM(SPH(.08,12,9),T(0xfff6ea,{spec:.5}),p,[0,0,0],null,.003);return p},
    hit(M,i){M.tg[i].children.forEach(c=>{if(c.userData.vel){c.userData.vel.set(rnd(-1.2,1.2),rnd(1.2,2.4),rnd(-2.4,-.6));c.userData.spin.set(rnd(-9,9),0,rnd(-9,9));c.userData.fall=1}});M.pr.visible=false},
    tick(M,dt){M.tg.forEach(t=>t.children.forEach(c=>{const u=c.userData;if(!u.fall)return;u.vel.y-=9*dt;c.position.addScaledVector(u.vel,dt);c.rotation.x+=u.spin.x*dt;c.rotation.z+=u.spin.z*dt;
      if(c.position.y<-.5){c.position.y=-.5;u.vel.set(0,0,0);u.spin.set(0,0,0)}}))}})}}

/* --- Lancer d'anneaux (pluriels) : 3 bouteilles, l'anneau tombe autour de celle qu'on vise (et rebondit si c'est la mauvaise) --- */
{const S_=ajSt('rings');if(S_){
  ajGame({name:'Lancer d’anneaux',lab:'Lancer d’anneaux',g:S_.g,bank:QRING,n:7,win:'Roi des anneaux !',unit:'Anneau',ay:1.55,az:-.1,arc:.45,dur:.55,
    target(i,w){const t=G(null,[0,1.08,-.1]);const gl=new THREE.MeshToonMaterial({color:ajCol(i),gradientMap:grad,transparent:true,opacity:.88});
      FM(CYL(.09,.1,.3,14),gl,t,[0,.15,0],null,.003);FM(CYL(.035,.07,.12,12),gl,t,[0,.36,0],null,.002);FM(CYL(.03,.03,.14,10),gl,t,[0,.48,0],null,.002);
      const tg=ajTag(w,i);tg.position.set(0,.85,-.05);t.add(tg);const n=ajNum(i);n.position.set(-.33,.85,-.04);t.add(n);return t},
    proj(){const r=new THREE.Mesh(new THREE.TorusGeometry(.12,.022,8,22).rotateX(PI/2),SHINY(0xffd23a));return r},
    fly(p,dt){p.rotation.y+=dt*10},
    hit(M,i,ok){M.drop={i,ok,t:0}},
    missFly(p,dt){p.position.y=Math.max(1.1,p.position.y-dt*2)},
    tick(M,dt){const D=M.drop;if(!D||!M.pr)return;D.t+=dt;const x=M.tg[D.i].position.x;
      if(D.ok){M.pr.position.set(x,Math.max(1.12,1.55-D.t*1.4),-.1);M.pr.rotation.y+=dt*4}
      else{M.pr.position.set(x+D.t*1.2,1.6+D.t*1.5-D.t*D.t*6,-.1+D.t*.5);M.pr.rotation.z+=dt*8;if(D.t>.9){M.pr.visible=false;M.drop=null}}},
    reset(M){M.drop=null;if(M.pr)M.pr.rotation.set(0,0,0)}})}}

/* --- Cible des synonymes : 3 cibles au fond du stand, la fléchette se plante dans celle qu'on vise --- */
{const S_=ajSt('arc');if(S_){
  ajGame({name:'Cible des synonymes',lab:'Cible des synonymes',g:S_.g,bank:QARC,n:7,win:'En plein dans le mille !',unit:'Fléchette',ay:1.82,az:-1.36,arc:.12,dur:.4,
    cam:[[0,2.6,4.4],[0,1.6,-1]],camP:[[0,2.8,5.6],[0,1.55,-1]],
    target(i,w){const t=G(null,[0,1.82,-1.4]);[[.4,0xffffff],[.31,ajCol(i)],[.21,0xffffff],[.11,ajCol(i)]].forEach(([r,c],k)=>{const m=new THREE.Mesh(new THREE.CircleGeometry(r,26),PLAIN(c));m.position.z=.012+k*.004;t.add(m)});
      const tg=ajTag(w,i,.7);tg.position.set(0,-.56,.03);t.add(tg);const n=ajNum(i);n.position.set(-.3,-.56,.04);t.add(n);return t},
    proj(){const d=G(null);FM(CYL(.012,.012,.26,6).rotateX(PI/2),PLAIN(0x6b4a34),d,[0,0,.05],null,0);FM(new THREE.ConeGeometry(.025,.07,8).rotateX(-PI/2),SHINY(0xc0c8d8),d,[0,0,-.11],null,0);
      FM(new THREE.ConeGeometry(.05,.08,3).rotateX(PI/2),PLAIN(0xe2384a),d,[0,0,.17],null,0);return d},
    hit(M,i){M.wob={i,t:0}},
    tick(M,dt){const W_=M.wob;if(!W_)return;W_.t+=dt;const t=M.tg[W_.i];if(t)t.rotation.z=Math.sin(W_.t*30)*.08*Math.max(0,1-W_.t*2)},
    reset(M){M.wob=null}})}}

/* --- Roue des homophones : la roue tourne, « Stop ! » au bon moment : la flèche noire à droite montre la réponse choisie --- */
{const S_=ajSt('wheel');if(S_){const g=S_.g,M={w:null,ptr:null,spd:0,stop:null};const N=6,SEC=TAU/N;
  const st={name:'Roue des homophones',lab:'Roue des homophones',g,spot:[0,0,1.75],yaw:faceYaw(g),joy:false,main:'✋ Stop !',unit:'Tour',bank:QHOM,n:7,win:'Champion des homophones !',
    cam:[[0,2.7,4.4],[0,1.75,-1]],camP:[[0,2.9,5.6],[0,1.7,-1]],fovL:44,fovP:60,hint:'La roue tourne : « Stop ! » (ou Espace, ou touche l’écran) pour que la flèche noire (à droite de la roue) s’arrête sur la bonne réponse !',
    start(){standPose('fhold');M.ptr=G(g,[.98,1.78,-1.2]);const tri=new THREE.Mesh(new THREE.ConeGeometry(.12,.26,3).rotateZ(PI/2),PLAIN(0x1f1a2b));M.ptr.add(tri);M.stop=null},
    stop(){if(M.w){freeObj(M.w);M.w=null}if(M.ptr){freeObj(M.ptr);M.ptr=null}M.stop=null},
    ask(q){if(M.w)freeObj(M.w);const opts=fshuffle([q[1],...q[2]]);M.opts=opts;const w=G(g,[0,1.78,-1.3]);M.w=w;
      for(let k=0;k<N;k++){const i=k%3,a0=k*SEC;const m=new THREE.Mesh(new THREE.CircleGeometry(.8,14,a0,SEC),PLAIN(ajCol(i)));w.add(m);
        const tg=ajTag(opts[i],i,.46);const am=a0+SEC/2;tg.position.set(Math.cos(am)*.5,Math.sin(am)*.5,.01);tg.rotation.z=am;w.add(tg)}
      FM(CYL(.09,.09,.06,16).rotateX(PI/2),SHINY(0xffd23a),w,[0,0,.03],null,0);w.rotation.z=Math.random()*TAU;M.stop=null;M.spd=.8+.12*Math.min(4,FGM.streak);/* AE2 : roue plus lente */
      fairQ(q[0],'Roue des homophones');fairOpts(opts,false)},
    mainFn(){if(FGM.phase!=='play'||M.stop||!M.w)return;/* AE2 : la roue s'arrête sur la case qui est devant la flèche AU MOMENT du clic (avant elle continuait et donnait la réponse d'après) */
      const r0=M.w.rotation.z;let a=(-r0)%TAU;if(a<0)a+=TAU;const k=Math.floor(a/SEC)%N,dc=a-(k*SEC+SEC/2);M.stop={a0:r0,t:0,len:dc};act={id:'salut',t:0,dur:.8};AJ.spin=0;try{if(typeof SFX!=='undefined'&&SFX.play)SFX.play('click')}catch(e){}},
    tap(){st.mainFn()},
    tick(dt){if(!M.w)return;const S2=M.stop;
      if(!S2){if(FGM.phase==='play')M.w.rotation.z+=dt*M.spd}
      else if(S2.t<.6){S2.t+=dt*2;const u=Math.min(1,S2.t/.6);M.w.rotation.z=S2.a0+S2.len*(1-(1-u)*(1-u));
        if(u>=1){S2.t=9;let a=(-M.w.rotation.z)%TAU;if(a<0)a+=TAU;const k=Math.floor(a/SEC)%N,i=k%3,ok=M.opts[i]===FGM.q[1];const w=g.localToWorld(new V3(.9,2.1,-1.2));
          fairAnswer(ok,w,FGM.q[1]);[...$('fOpts').children].forEach((b,j)=>b.classList.add(M.opts[j]===FGM.q[1]?'ok':'no'))}}
      if(M.ptr)M.ptr.position.x=.98+(M.stop?0:Math.sin(performance.now()/120)*.02);if(!(act&&act.id==='salut'))standPose('fhold')},
    reset(){M.stop=null}};
  STANDS.push(st)}}

/* --- Course de chevaux de bois : on fait rouler la balle dans le trou de la bonne réponse ; ton cheval rouge avance --- */
{const B=BIGF.race;if(B){let ST=null;
  const fin=()=>{const best=Math.max(...B.pos);if(best<1)return false;const w=B.pos.indexOf(best);B.on=false;FGM.hold=true;
    setTimeout(()=>{FGM.hold=false;if(FGM.st!==ST)return;const won=w===0;if(won){addPts(40);PA.burst(B.spot.x,2.4,B.spot.z,80,3,{c:()=>hueC(Math.random()),s:.12,life:1.4,h:2});try{if(typeof SFX!=='undefined'&&SFX.play)SFX.play('fanfare')}catch(e){}}else addPts(5);
      const gd=FGM.good,n=FGM.qi;fairQuit();gameEnd(won?'Ton cheval rouge gagne ! +40 pts':'Le cheval '+['rouge','bleu','jaune','vert'][w]+' gagne… +5 pts',`${gd} bonne${gd>1?'s':''} réponse${gd>1?'s':''} sur ${n}`,()=>fairBegin(ST));setTimeout(()=>{if(!B.on)B.pos=[0,0,0,0]},2500)},1300);return true};
  ST=ajGame({name:'Course de chevaux de bois',lab:'Course de chevaux',g:B.g,bank:QCOURSE,n:QCOURSE.length,unit:'Question',spot:[-2.5,0,2.3],X:[-1.2,0,1.2],zone:.42,ay:1.11,az:1.2,arc:.12,dur:.5,aimRot:-PI/2,
    cam:[[0,4.6,9.6],[0,1.3,0]],camP:[[0,5.6,14],[0,1.3,0]],
    start(){B.on=true;B.pos=[0,0,0,0];toast('Fais rouler la balle dans le trou de la bonne réponse : ton cheval rouge avance !')},
    stop(){B.on=false;setTimeout(()=>{if(!B.on)B.pos=[0,0,0,0]},2500)},
    target(i,w){const t=G(null,[0,1.085,1.2]);const h=new THREE.Mesh(new THREE.CircleGeometry(.2,22).rotateX(-PI/2),PLAIN(0x1f1a2b));h.position.y=.006;t.add(h);
      const r=new THREE.Mesh(new THREE.RingGeometry(.2,.27,24).rotateX(-PI/2),PLAIN(ajCol(i)));r.position.y=.005;t.add(r);
      const tg=ajTag(w,i,1);tg.rotation.x=-1.05;tg.position.set(0,.08,.5);t.add(tg);const n=ajNum(i);n.rotation.x=-1.05;n.position.set(-.6,.09,.5);t.add(n);return t},
    proj(){const p=G(null);FM(SPH(.07,12,9),T(0xfff6ea,{spec:.5}),p,[0,0,0],null,.003);return p},
    fly(p,dt){p.rotation.x+=dt*16},
    hit(M){M.pr.visible=false},
    answer(ok,w){if(ok){FGM.streak++;FGM.good++;B.pos[0]+=rnd(.2,.28);addPts(3);FGM.earned+=3;popText('+3',w.clone().setY(1.8));fairFeedback(FGM.streak>1?`Hue ! Série de ${FGM.streak}`:'Hue ! Ton cheval avance',true)}
      else{FGM.streak=0;B.pos[0]+=.04;fairFeedback(`Raté : il fallait « ${FGM.q[1]} »`,false)}
      for(let k=1;k<4;k++)B.pos[k]+=rnd(.06,.19);FGM.phase='wait';FGM.wait=ok?1.4:2.2;fairHud();fin()}})
  /* le bouton apparaît aussi devant le milieu du comptoir (Nova joue un peu à gauche pour ne pas cacher les trous) */
  CTXP.push(()=>{if(AREA!=='out'||FGM.st||RIDE.on||aiming)return [];const p=ST.g.localToWorld(new V3(...ST.spot));if(Math.hypot(pl.position.x-p.x,pl.position.z-p.z)<2.3)return [];
    return Math.hypot(pl.position.x-B.spot.x,pl.position.z-B.spot.z)<3?[{label:'Jouer · Course de chevaux',prio:7,fn:()=>fairBegin(ST)}]:[]})}}
/* bonus du jour : ces 5 jeux sont dans BONUSJ (bonus.js) */

/* ===== AD10 : entrée est de la fête foraine, côté écuries (x 61,8, z 62), reliée à l'allée x=66 qui longe l'écurie ===== */
{const a=G(S,[61.8,0,62],[0,PI/2,0]);[-2.6,2.6].forEach(x=>{FM(CYL(.2,.22,4.6,12),tmap(stripeT('#2f9a5a','#fff6ea',8),[1,3]),a,[x,2.3,0],null,.004);FM(SPH(.3,12,10),SHINY(0xffc83a),a,[x,4.75,0],null,0);colCirc(61.8,62-x,.24)});
  const sm=new THREE.Mesh(new THREE.PlaneGeometry(5,.9),fsignMat('FÊTE FORAINE · ENTRÉE DES ÉCURIES',{w:1200,h:200,bg:'#2f9a5a'}));sm.position.set(0,4.1,0);a.add(sm);const sb=sm.clone();sb.rotation.y=PI;sb.position.z=-.02;a.add(sb);
  pathLink([[61.6,62],[63.3,62],[65,62]],3,gravelM)/* AE5 : le chemin s’arrête à la porte (il débordait dans la fête) */}
