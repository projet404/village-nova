'use strict';
/* ===== AD8 : mini-golf dans le bois au nord du tir à l'arc (x -67 → -45, z 80 → 98), 3 pistes.
   Une question par piste (6 en tout, 3 vies) : au bout de la piste, 3 trous = 3 réponses (drapeaux aux couleurs des bulles, même ordre de gauche à droite).
   On vise (joystick, flèches ou glisser le doigt), « ⛳ Taper » quand la jauge est bonne. Bonne réponse : 20 pts et plus (×2 en un coup, ×1,5 en 2-3 coups).
   Questions : QGOLF (pour l'instant un mélange des listes de l'Allée des jeux) → à remplacer par les leçons de l'utilisatrice quand elle les enverra.
   Système des stands (fairBegin, fair.js) ; tout ce qui bouge est créé pendant la partie (rien dans les fusions de camping.js). ===== */
const QGOLF=[...QCAN,...QRING,...QARC,...QHOM];
occ(-70,77,-42,102);
const GOLF={holes:[],ball:null,arrow:null,cups:[],bar:null,h:null,a:0,pw:0,gt:0,v:null,shots:0,moving:false,done:false};
{const W_=2.1,L_=14,turf=new THREE.MeshToonMaterial({color:0x4fbf5a,gradientMap:grad}),rail=WOOD(0xa8733a);
 [-64,-56,-48].forEach((cx,k)=>{const g=G(S,[cx,0,82]);const fl=new THREE.Mesh(new THREE.PlaneGeometry(W_*2,L_).rotateX(-PI/2),turf);fl.position.set(0,.03,L_/2);fl.receiveShadow=true;g.add(fl);
   W(.16,.22,L_+.32,rail,g,-W_-.08,.11,L_/2,0,true);W(.16,.22,L_+.32,rail,g,W_+.08,.11,L_/2,0,true);W(W_*2+.32,.22,.16,rail,g,0,.11,-.08,0,true);W(W_*2+.32,.22,.16,rail,g,0,.11,L_+.08,0,true);
   colBox(cx-W_-.08,82+L_/2,.08,L_/2+.16);colBox(cx+W_+.08,82+L_/2,.08,L_/2+.16);colBox(cx,82+L_+.08,W_+.16,.08);/* AI2 : bordures basses (22 cm) : hauteur connue */COL.slice(-3).forEach(o=>o.ht=.25);
   const tee=new THREE.Mesh(new THREE.CircleGeometry(.3,20).rotateX(-PI/2),PLAIN(0xf6f0e0));tee.position.set(0,.035,1);g.add(tee);
   const H={g,k,cx,obs:[],circ:[],spin:k===2};
   if(k===0){W(1.4,.3,.5,rail,g,0,.15,7,0,true);H.obs.push([-.7,6.75,.7,7.25])}
   if(k===1){[[-1,5],[1,8.5],[-.3,11]].forEach(([x,z])=>{FM(CYL(.3,.3,.4,14),PLAIN(0xe2384a),g,[x,.2,z],null,.004);H.circ.push([x,z,.3])})}
   if(k===2){FM(CYL(.18,.22,1.1,10),WOOD(0x6b4a34),g,[0,.55,7],null,.004);H.circ.push([0,7,.2])}
   const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.5),fsignMat('Piste '+(k+1),{w:600,h:180,bg:'#2f9a5a'}));sg.position.set(0,.9,-.6);sg.rotation.y=PI;g.add(sg);FM(CYL(.04,.04,.9,6),WOOD(0x6b4a34),g,[0,.45,-.6],null,0);
   GOLF.holes.push(H)});
 /* chemin depuis le tir à l'arc + panneau */
 pathLink([[-46,73.5],[-49,76.5],[-53,78.6],[-56,79.4]],3,gravelM);
 {const p=G(S,[-59.5,0,79.6]);FM(CYL(.06,.07,2.2,8),WOOD(0x6b4a34),p,[0,1.1,0],null,.003);colCirc(-59.5,79.6,.1);const sm=new THREE.Mesh(new THREE.PlaneGeometry(2,.8),fsignMat('⛳ Mini-golf',{w:700,h:280,bg:'#2f9a5a'}));sm.position.set(0,2.1,0);sm.rotation.y=PI;p.add(sm);const sb=sm.clone();sb.rotation.y=0;sb.position.z=.01;p.add(sb)}}
DESTX.push(()=>['⛳ Mini-golf',-56,78.5,'#2f9a5a']);
ZONEX.push((x,z)=>x>-70&&x<-42&&z>77&&z<102?'Mini-golf':null);
const GCX=[1.2,0,-1.2]/* trou i : x local (i=0 = le plus à gauche vu du départ) */,GCZ=13;
function golfDir(){return [Math.sin(GOLF.a),Math.cos(GOLF.a)]}
function golfSpot(){const b=GOLF.ball.position,[dx,dz]=golfDir();GST.spot=[b.x-dx*.35+dz*.5,0,b.z-dz*.35-dx*.5]}/* AE4 : Nova un peu plus sur le côté */
function golfClear(){GOLF.cups.forEach(c=>freeObj(c));GOLF.cups=[];if(GOLF.bar){freeObj(GOLF.bar);GOLF.bar=null}}
const GST={name:'Mini-golf',lab:'Mini-golf',g:null,spot:[0,0,0],yaw:()=>GOLF.a,freeYaw:true,joy:true,main:'⛳ Taper',gauge:true,unit:'Piste',bank:QGOLF,n:6,win:'Champion(ne) du mini-golf !',
  cam:[[0,6.2,-4.2],[0,0,8.2]],camP:[[0,9.5,-6.5],[0,0,8]],fovL:46,fovP:62,
  hint:'Vise le trou de la bonne réponse (joystick, flèches ou glisse le doigt), puis « Taper » : la jauge règle la force.',
  start(){const p=G(null);FM(SPH(.07,14,10),T(0xffffff,{spec:.6}),p,[0,0,0],null,.003);GOLF.ball=p;
    const ar=G(null);FM(rbox(.05,.02,1.1,.01,1),PLAIN(0xffd84a),ar,[0,0,.65],null,0);FM(new THREE.ConeGeometry(.11,.26,10).rotateX(PI/2),PLAIN(0xffd84a),ar,[0,0,1.3],null,0);GOLF.arrow=ar;
    /* AE4 : la flèche se dessine par-dessus tout (Nova ne la cache plus) */ar.traverse(m=>{if(m.material){m.material=m.material.clone();m.material.depthTest=false;m.material.transparent=true;m.material.opacity=.95;m.renderOrder=20}});
    GOLF.zoom=1;golfZB.hidden=false;standPose('fhold')},
  stop(){golfZB.hidden=true;golfClear();if(GOLF.ball){freeObj(GOLF.ball);GOLF.ball=null}if(GOLF.arrow){freeObj(GOLF.arrow);GOLF.arrow=null}GOLF.moving=false},
  ask(q){golfClear();const H=GOLF.holes[(FGM.qi-1)%3];GOLF.h=H;GST.g=H.g;H.g.add(GOLF.ball);H.g.add(GOLF.arrow);
    const opts=fshuffle([q[1],...q[2]]);GOLF.opts=opts;
    opts.forEach((w,i)=>{const c=G(H.g,[GCX[i],0,GCZ]);const hole=new THREE.Mesh(new THREE.CircleGeometry(.16,20).rotateX(-PI/2),PLAIN(0x1f1a2b));hole.position.y=.04;c.add(hole);
      FM(CYL(.012,.012,1.1,5),PLAIN(0xffffff),c,[0,.55,0],null,0);const f=new THREE.Mesh(new THREE.PlaneGeometry(.35,.22),new THREE.MeshBasicMaterial({color:OPTC[i],side:THREE.DoubleSide}));f.position.set(.18,.98,0);c.add(f);
      const t=new THREE.Mesh(new THREE.PlaneGeometry(1.15,.5),new THREE.MeshBasicMaterial({map:tagTex(w,OPTC[i]),transparent:true}));t.position.set(0,1.45,.1);t.rotation.y=PI;c.add(t);GOLF.cups.push(c)});
    if(H.spin){const b=G(H.g,[0,.25,7]);FM(rbox(2.6,.18,.14,.04,1),PLAIN(0xe2384a),b,[0,0,0],null,.003);GOLF.bar=b}
    GOLF.ball.position.set(0,.07,1);GOLF.a=0;GOLF.v=null;GOLF.moving=false;GOLF.shots=0;GOLF.done=false;golfSpot();
    fairQ(q[0],'Mini-golf · piste '+(H.k+1));fairOpts(opts,false)},
  drag(dx){if(!GOLF.moving)GOLF.a-=dx*.008},
  mainFn(){if(FGM.phase!=='play'||GOLF.moving||GOLF.done)return;const [dx,dz]=golfDir(),s=1.6+GOLF.pw*8.4;GOLF.v=[dx*s,dz*s];GOLF.moving=true;GOLF.shots++;act={id:'salut',t:0,dur:.5};try{SFX.play('click')}catch(e){}fairHud()},
  tick(dt,t){const B=GOLF.ball;if(!B)return;const H=GOLF.h;
    /* AE4 : caméra avec zoom (boutons ＋ －, molette) : en zoomant, elle se rapproche de la balle */
    if(FAIRCAM&&!FAIRCAM.golf&&H){const fv=FAIRCAM.fov,f=(dt)=>{const k=C.aspect<.8,cm=k?GST.camP:GST.cam,z=GOLF.zoom||1,g=(GOLF.h||H).g,L0=new V3(...cm[1]),P0=new V3(...cm[0]),bp=GOLF.ball?GOLF.ball.position:L0;
        const u=clamp(z,0,1),L=new V3(lerp(bp.x,L0.x,u),0,lerp(bp.z,L0.z,u)),P=L.clone().add(P0.sub(new V3(...cm[1])).multiplyScalar(z));
        C.position.lerp(g.localToWorld(P),Math.min(1,dt*5));camT.lerp(g.localToWorld(L),Math.min(1,dt*5));C.lookAt(camT)};f.golf=1;f.fov=fv;FAIRCAM=f}
    if(GOLF.bar)GOLF.bar.rotation.y=t*1.4;
    if(FGM.phase==='play'&&!GOLF.moving&&!GOLF.done){GOLF.a-=(jx+((keys.ArrowRight||keys.KeyD)?1:0)-((keys.ArrowLeft||keys.KeyA)?1:0))*dt*1.6}
    GOLF.gt+=dt;GOLF.pw=(1-Math.cos(GOLF.gt*2.4))/2;$('fGI').style.height=(GOLF.pw*100)+'%';$('fGB').style.bottom=(GOLF.pw*100)+'%';
    GOLF.arrow.visible=FGM.phase==='play'&&!GOLF.moving&&!GOLF.done;GOLF.arrow.position.set(B.position.x,.08,B.position.z);GOLF.arrow.rotation.y=GOLF.a;
    if(GOLF.moving){const v=GOLF.v;let steps=Math.ceil(dt/.008);const h=dt/steps;
      for(let s=0;s<steps&&GOLF.moving;s++){const p=B.position;p.x+=v[0]*h;p.z+=v[1]*h;
        if(p.x<-2.03){p.x=-2.03;v[0]=Math.abs(v[0])*.75}if(p.x>2.03){p.x=2.03;v[0]=-Math.abs(v[0])*.75}if(p.z<.07){p.z=.07;v[1]=Math.abs(v[1])*.75}if(p.z>13.93){p.z=13.93;v[1]=-Math.abs(v[1])*.75}
        H.obs.forEach(([x0,z0,x1,z1])=>{if(p.x>x0-.07&&p.x<x1+.07&&p.z>z0-.07&&p.z<z1+.07){const dl=p.x-(x0-.07),dr=(x1+.07)-p.x,dn=p.z-(z0-.07),df=(z1+.07)-p.z,m=Math.min(dl,dr,dn,df);
          if(m===dl){p.x=x0-.07;v[0]=-Math.abs(v[0])*.75}else if(m===dr){p.x=x1+.07;v[0]=Math.abs(v[0])*.75}else if(m===dn){p.z=z0-.07;v[1]=-Math.abs(v[1])*.75}else{p.z=z1+.07;v[1]=Math.abs(v[1])*.75}}});
        H.circ.forEach(([x,z,r])=>{const dx=p.x-x,dz=p.z-z,d=Math.hypot(dx,dz),R=r+.07;if(d<R&&d>1e-4){const nx=dx/d,nz=dz/d;p.x=x+nx*R;p.z=z+nz*R;const vn=v[0]*nx+v[1]*nz;if(vn<0){v[0]-=1.75*vn*nx;v[1]-=1.75*vn*nz}}});
        if(GOLF.bar){const a=GOLF.bar.rotation.y,ux=Math.cos(a),uz=-Math.sin(a),rx=p.x,rz=p.z-7,along=clamp(rx*ux+rz*uz,-1.3,1.3),cx=ux*along,cz=uz*along,dx=rx-cx,dz=rz-cz,d=Math.hypot(dx,dz);
          if(d<.16&&d>1e-4){const nx=dx/d,nz=dz/d;p.x=cx+nx*.16;p.z=7+cz+nz*.16;const vn=v[0]*nx+v[1]*nz;if(vn<0){v[0]-=1.8*vn*nx;v[1]-=1.8*vn*nz}v[0]+=nx*.8;v[1]+=nz*.8}}
        for(let i=0;i<3;i++){const d=Math.hypot(p.x-GCX[i],p.z-GCZ),sp=Math.hypot(v[0],v[1]);if(d<.17&&sp<5){golfIn(i);return}if(d<.2&&sp>=5){v[0]+=(p.x-GCX[i])*2;v[1]*=.9}}
        const sp=Math.hypot(v[0],v[1]),k=Math.max(0,sp-(.5+sp*.75)*h)/Math.max(sp,1e-6);v[0]*=k;v[1]*=k;if(sp<.07){GOLF.moving=false;golfStopped()}}
      B.rotation.x+=Math.hypot(v[0],v[1])*dt*8}
    if(!GOLF.moving&&!GOLF.done)golfSpot();if(!(act&&act.id==='salut'))standPose('fhold')}};
function golfIn(i){GOLF.moving=false;GOLF.done=true;const B=GOLF.ball;B.position.set(GCX[i],.0,GCZ);const ok=GOLF.opts[i]===FGM.q[1],s=GOLF.shots;
  FGM.mult=ok?(s<=1?2:s<=3?1.5:1):1;const w=GOLF.h.g.localToWorld(new V3(GCX[i],.8,GCZ));fairAnswer(ok,w,FGM.q[1]);
  if(ok&&s<=1)fairFeedback('Trou en un ! Bravo ! ×2',true);[...$('fOpts').children].forEach((b,k)=>b.classList.add(GOLF.opts[k]===FGM.q[1]?'ok':'no'));try{SFX.play(ok?'coin':'error')}catch(e){}}
function golfStopped(){if(GOLF.shots>=6&&!GOLF.done){GOLF.done=true;fairAnswer(false,GOLF.h.g.localToWorld(new V3(0,.8,GCZ)),FGM.q[1]);fairFeedback('6 coups : trop tard ! Il fallait « '+FGM.q[1]+' »',false)}else if(!GOLF.done)fairHud()}
CTXP.push(()=>{if(AREA!=='out'||FGM.st||RIDE.on||aiming)return [];const x=pl.position.x,z=pl.position.z;if(x<-69||x>-43||z<77.5||z>84)return [];
  return [{label:'⛳ Jouer au mini-golf',prio:7,fn:()=>{GST.g=GOLF.holes[0].g;GST.spot=[0,0,.4];fairBegin(GST)}}]});

/* AE4 : boutons de zoom du mini-golf (+ molette de la souris) */
const golfZB=document.createElement('div');golfZB.hidden=true;golfZB.style.cssText='position:fixed;right:max(16px,env(safe-area-inset-right,0px));top:50%;transform:translateY(-50%);z-index:30;display:flex;flex-direction:column;gap:8px';
golfZB.innerHTML='<button data-z="-1" aria-label="Zoomer">＋</button><button data-z="1" aria-label="Dézoomer">－</button>';golfZB.querySelectorAll('button').forEach(b=>b.style.cssText='width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.88);box-shadow:0 2px 0 rgba(31,26,43,.25);font:800 22px/1 system-ui,sans-serif;color:#1f1a2b;cursor:pointer');document.body.appendChild(golfZB);
golfZB.addEventListener('pointerdown',e=>e.stopPropagation());
golfZB.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;GOLF.zoom=clamp((GOLF.zoom||1)*(+b.dataset.z>0?1.25:.8),.3,1.6)});
cv.addEventListener('wheel',e=>{if(FGM.st!==GST)return;e.preventDefault();GOLF.zoom=clamp((GOLF.zoom||1)*(e.deltaY>0?1.1:.91),.3,1.6)},{passive:false});
