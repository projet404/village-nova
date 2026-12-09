'use strict';
/* ===== L4 : vrai tir à l'arc. Pas de tir dans l'ancienne clairière du camping, au bout du chemin qui part de la rue du Nord (ligne de tir x=-38, z=66, on tire vers l'ouest).
   Les réponses sont écrites au-dessus de cibles en paille à 20 m ; on vise (glisser le doigt, joystick ou flèches), on tire, la flèche vole
   avec une vraie trajectoire en cloche. Bonne cible = points (système des stands : fairAnswer), au centre = bonus ×1,5. Flèche perdue = on retire. ===== */
const ARC={g:null,targets:[],arrows:[],ax:0,ay:0,shot:null,q:null,opts:[],sway:0,cool:0};
const ARCQ=(typeof QARC!=='undefined'?QARC:[]).concat(typeof QB!=='undefined'?QB:[]);
{const g=G(S,[-38,0,66],[0,-PI/2,0]);ARC.g=g;g.updateMatrixWorld(true);
 /* sol du pas de tir, ligne de tir, cordes de sécurité */
 const sand=new THREE.Mesh(new THREE.PlaneGeometry(14,27).rotateX(-PI/2),tm(0xe8d8a8,'sand'));sand.position.set(0,.02,10.5);sand.receiveShadow=true;g.add(sand);
 FM(new THREE.BoxGeometry(12,.03,.18),PLAIN(0xffffff),g,[0,.04,.9],null,0);
 const post=(x,z)=>{FM(CYL(.06,.07,1.1,8),WOOD(0x8a5a3a),g,[x,.55,z],null,.003);const w=g.localToWorld(new V3(x,0,z));colCirc(w.x,w.z,.1)};
 for(let z=-2;z<=24;z+=2){post(-7,z);post(7,z)}[-1,1].forEach(s=>{FM(new THREE.BoxGeometry(.04,.04,26),PLAIN(0xe2384a),g,[s*7,1,11],null,0);const w=g.localToWorld(new V3(s*7,0,11));colBox(w.x,w.z,13,.08,0)});
 /* butte de paille derrière les cibles */
 for(let i=-5;i<=5;i++)FM(CYL(.55,.55,1.2,12),tm(0xf0d070,'fabric'),g,[i*1.2,.55,23.2],[0,0,PI/2],.005);{const w=g.localToWorld(new V3(0,0,23.2));colBox(w.x,w.z,.6,6.6,0)}
 /* 4 cibles (on en montre 2 à 4 selon la question) */
 for(let k=0;k<4;k++){const t=G(g,[0,0,20],[0,PI,0]);const st=G(t);
   [-1,1].forEach(s=>FM(CYL(.05,.06,1.6,6),WOOD(0x6b4a34),st,[s*.55,.8,.25],[-.2,0,0],.003));
   FM(CYL(.85,.85,.35,24),tm(0xf0d070,'fabric'),st,[0,1.5,0],[PI/2,0,0],.005);
   [[.8,0xffffff],[.64,0x1a1424],[.48,0x3a8ae0],[.32,0xe2384a],[.16,0xffd23a]].forEach(([r,c],j)=>{const m=new THREE.Mesh(new THREE.CircleGeometry(r,32),PLAIN(c));m.position.set(0,1.5,.18+j*.003);st.add(m)});
   const lab=new THREE.Mesh(new THREE.PlaneGeometry(1.9,.8),new THREE.MeshBasicMaterial({transparent:true}));lab.position.set(0,2.85,.1);st.add(lab);
   FM(CYL(.04,.04,.5,6),WOOD(0x6b4a34),st,[0,2.4,.05],null,0);
   ARC.targets.push({t,lab,x:0,w:null});t.visible=false}
 /* panneau, râtelier à arcs, banc */
 const sg=G(g,[-3.5,0,-1.2]);[-1,1].forEach(s=>FM(CYL(.07,.08,2.4,8),WOOD(0x6b4a34),sg,[s*1.4,1.2,0],null,.003));
 const sm=new THREE.Mesh(new THREE.PlaneGeometry(3,.8),fsignMat('TIR À L’ARC',{bg:'#2f7a4a',fg:'#fff6ea'}));sm.position.set(0,2.1,.06);sm.rotation.y=PI;sg.add(sm);
 const sm2=sm.clone();sm2.rotation.y=0;sm2.position.z=-.06;sg.add(sm2);
 const rk=G(g,[3.5,0,-1]);FM(rbox(2,.08,.3,.02,1),WOOD(0xa8733a),rk,[0,1.1,0],null,.003);[-.8,.8].forEach(x=>FM(CYL(.05,.05,1.1,6),WOOD(0x8a5a3a),rk,[x,.55,0],null,0));
 for(let i=0;i<4;i++){const b=FM(TOR(.45,.02,PI*.8,16),WOOD(0x7a4a2a),rk,[-.6+i*.4,.6,.1],[0,PI/2,PI/2+PI*.1],0)}
 const bw=rk.localToWorld(new V3());colBox(bw.x,bw.z,.25,1.05,0);
 /* le réticule (où la flèche va arriver, avec un petit tremblement) */
 const ret=G(g);FM(TOR(.22,.03,TAU,24),LIT(0xff3a5a),ret,null,null,0);FM(SPH(.045,8,6),LIT(0xff3a5a),ret,null,null,0);ret.visible=false;ARC.ret=ret;
 occ(-64,58,-34,74)}
/* l'arc tenu dans la main gauche */
const ARCBOW=G(null);{FM(TOR(.42,.022,PI*.7,24),WOOD(0x7a4a2a),ARCBOW,[.42,0,0],[0,0,PI-PI*.35],.003);ARCBOW.userData.str=FM(CYL(.005,.005,.74,4),PLAIN(0xfff6ea),ARCBOW,[.23,0,0],null,0)}
function arcArrowMesh(){const a=G(null);FM(CYL(.012,.012,.75,6),WOOD(0xc8a06a),a,[0,0,-.3],[PI/2,0,0],0);FM(new THREE.ConeGeometry(.025,.08,6),SHINY(0x9a9aa8),a,[0,0,.1],[PI/2,0,0],0);
  [0,1,2].forEach(k=>{const f=new THREE.Mesh(new THREE.PlaneGeometry(.06,.14),new THREE.MeshBasicMaterial({color:[0xe2384a,0xffffff,0xe2384a][k],side:THREE.DoubleSide}));f.position.set(0,0,-.62);f.rotation.set(PI/2,k*TAU/3,0);a.add(f)});return a}
FARMPOSE.fbow=(p,t)=>{const k=ARC.draw||0;ARM_L.sh.rotation.set(-(PI/2)-ARC.ay*.02,0,-.12);ARM_L.e.rotation.set(0,0,0);ARM_R.sh.rotation.set(-(PI/2)+.15,0,.35+k*.5);ARM_R.e.rotation.set(-.4-k*1.4,0,0);sp.rotation.y=-.25;return 'focus'};
/* simulation de la flèche (en coordonnées du pas de tir) */
const ARCV=24,ARCGR=9.8,ARC0=new V3(.15,1.45,.6);
function arcDir(ax,ay){/* ax, ay : point visé sur le plan des cibles (z = 19.82) → direction de tir qui y arrive */const T=new V3(ax,ay,19.82),d=T.clone().sub(ARC0),L=Math.hypot(d.x,d.z),tf=L/ARCV;return new V3(d.x/tf,(d.y+.5*ARCGR*tf*tf)/tf,d.z/tf)}
const ARCST={name:'Tir à l’arc',g:ARC.g,spot:[0,0,0],yaw:()=>-PI/2,joy:true,main:'Tirer !',unit:'Flèche',bank:ARCQ.map((q,i)=>i),n:8,win:'Robin des mots !',
  cam:[[-.9,2.1,-2.6],[0,1.4,12]],camP:[[-.9,2.4,-3.2],[0,1.3,12]],fovL:40,fovP:60,hint:'Vise la cible de la bonne réponse (glisse le doigt ou le joystick), puis touche « Tirer ! ».',
  start(){ARC.ret.visible=true;ARC.ax=0;ARC.ay=1.5;standPose('fbow');const h=ARM_L.hd||ARM_L.e;h.add(ARCBOW);ARCBOW.position.set(0,-.04,0);ARCBOW.rotation.set(PI/2,0,0)},
  stop(){ARC.ret.visible=false;ARC.targets.forEach(T=>T.t.visible=false);ARC.arrows.forEach(a=>a.parent&&a.parent.remove(a));ARC.arrows=[];if(ARC.shot)ARC.g.remove(ARC.shot.m);ARC.shot=null;if(ARCBOW.parent)ARCBOW.parent.remove(ARCBOW)},
  ask(qi){const q=ARCQ[qi];ARC.q=q;const opts=fshuffle([q[1],...q[2]]).slice(0,4);ARC.opts=opts;ARC.arrows.forEach(a=>a.parent&&a.parent.remove(a));ARC.arrows=[];
    const n=opts.length,sp=n>3?2.9:3.4;ARC.targets.forEach((T,i)=>{T.t.visible=i<n;if(i>=n)return;T.x=-(i-(n-1)/2)*sp;/* R3 : le +x du pas de tir est à GAUCHE du tireur → on inverse pour que la 1re bulle soit la cible de gauche */T.t.position.x=T.x;T.w=opts[i];if(T.lab.material.map)T.lab.material.map.dispose();T.lab.material.map=tagTex(opts[i],OPTC[i%5]);T.lab.material.needsUpdate=true});
    fairQ(q[0].replace('___','……'),'Tir à l’arc · vise la bonne réponse');fairOpts(opts,false)},
  reset(){if(ARC.shot){ARC.g.remove(ARC.shot.m);ARC.shot=null}},
  drag(dx,dy){ARC.ax=clamp(ARC.ax-dx*.012,-6,6);ARC.ay=clamp(ARC.ay-dy*.012,.2,4)},
  mainFn(){if(FGM.phase!=='play'||ARC.shot||ARC.cool>0)return;const ax=ARC.ax+ARC.wx,ay=ARC.ay+ARC.wy;const m=arcArrowMesh();ARC.g.add(m);m.position.copy(ARC0);
    ARC.shot={m,v:arcDir(ax,ay),t:0};ARC.draw=0;try{SFX.play('whoosh')}catch(_){}},
  tick(dt,t){const D=ARC;D.cool=Math.max(0,D.cool-dt);
    if(FGM.phase==='play'&&!D.shot){D.ax=clamp(D.ax-(jx+((keys.ArrowRight||keys.KeyD)?1:0)-((keys.ArrowLeft||keys.KeyA)?1:0))*dt*2.6,-6,6);D.ay=clamp(D.ay+(jy+((keys.ArrowUp||keys.KeyW)?1:0)-((keys.ArrowDown||keys.KeyS)?1:0))*dt*1.8,.2,4);D.draw=Math.min(1,(D.draw||0)+dt*2)}
    /* petit tremblement du bras */D.wx=Math.sin(t*1.3)*.16+Math.sin(t*3.1)*.06;D.wy=Math.cos(t*1.7)*.12;
    D.ret.position.set(D.ax+D.wx,D.ay+D.wy,19.6);D.ret.visible=FGM.phase==='play'&&!D.shot;
    if(ARCBOW.userData.str)ARCBOW.userData.str.position.x=.23-(D.draw||0)*.08;
    const S_=D.shot;if(!S_)return;
    const p=S_.m.position,ox=p.x,oy=p.y,oz=p.z;S_.v.y-=ARCGR*dt;p.addScaledVector(S_.v,dt);S_.m.lookAt(ARC.g.localToWorld(p.clone().add(S_.v)));S_.t+=dt;
    if(oz<19.82&&p.z>=19.82){/* plan des cibles */const u=(19.82-oz)/(p.z-oz),hx=ox+(p.x-ox)*u,hy=oy+(p.y-oy)*u;
      const T=D.targets.find(T=>T.t.visible&&Math.hypot(hx-T.x,hy-1.5)<.82);
      if(T){p.set(hx,hy,19.75);const stuck=S_.m;D.arrows.push(stuck);D.shot=null;const ok=T.w===D.q[1],cen=Math.hypot(hx-T.x,hy-1.5)<.2;if(ok&&cen)FGM.mult=1.5;
        const w=ARC.g.localToWorld(new V3(hx,hy+.6,19.6));fairAnswer(ok,w,D.q[1]);if(ok&&cen)toast('En plein dans le mille ! Bonus ×1,5');try{SFX.play(ok?'pop':'land')}catch(_){}return}}
    if(p.y<.05||p.z>23){/* flèche perdue (dans la paille ou dans l'herbe) : on retire sans perdre de vie */p.y=Math.max(p.y,.05);D.arrows.push(S_.m);D.shot=null;D.cool=.6;fairFeedback('Raté ! Aucune cible touchée : retire.',false);if(D.arrows.length>6){const a=D.arrows.shift();a.parent&&a.parent.remove(a)}}}};
STANDS.push(ARCST);
