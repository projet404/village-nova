'use strict';
/* ===== Nord-ouest : chemin du camping, camping des Écureuils (tentes, feu de camp, hamac), verger avec ruches ===== */
/* L12 : un seul camping. Le camping des Écureuils a déménagé dans le Grand camping des Pins (à l'ouest de sa boucle) ; l'ancienne clairière (-46,66) reste une petite clairière avec un panneau */
const CAMP={x:-108,z:160,fire:null,trees:[],pick:{}};
/* path from the north street (below the tree-top course) */
pathStrip([[-3.9,62],[-18,62.4],[-30,63],[-37.5,64.5]],2.8,gravelM);pathStrip([[-31.5,61.2],[-32.6,56],[-33.7,50],[-33.85,45.2]],1.7,gravelM);occ(-35,44,-30,62);
occ(-40,59.5,-3.9,65.5);occ(-36,46,-27,63);
lampPost(-12,60.3);lampPost(-24,65);lampPost(-33,57);
{const g=G(S,[-6.5,0,59.4]);FM(CYL(.09,.11,2.6,10),WOOD(0x6b4a34),g,[0,1.3,0],null,.006);colCirc(-6.5,59.4,.16);const dirTo=(x,z)=>Math.atan2(x,z)-PI/2;
 arrowPlank(g,'Clairière',2.2,dirTo(-1,0),'#d8743a');arrowPlank(g,'Verger',1.8,dirTo(-1,-.4),'#5aa04a')}
/* ---------- camping clearing ---------- */
{const C_=CAMP,g=G(S);const gr=new THREE.Mesh(new THREE.CircleGeometry(10,48).rotateX(-PI/2),tm(0xe6d6b0,'sand'));wuv(gr.geometry,.3);gr.position.set(C_.x,.015,C_.z);gr.receiveShadow=true;g.add(gr);
 const sign=G(g,[C_.x+8.6,0,C_.z-3.2],[0,-PI/2+.4,0]);[-1,1].forEach(s=>FM(CYL(.08,.1,2.2,8),WOOD(0x6b4a34),sign,[s*1.1,1.1,0],null,.004));const sm=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.7),fsignMat('Coin des Écureuils',{bg:'#5a3a24',fg:'#ffe6a0',br:'#d8a050',w:1024,h:300}));sm.position.set(0,1.85,.08);sign.add(sm);const sb=sm.clone();sb.rotation.y=PI;sb.position.z=-.08;sign.add(sb);
 sign.updateMatrixWorld(true);[-1,1].forEach(s=>{const v=sign.localToWorld(new V3(s*1.1,0,0));colCirc(v.x,v.z,.12)});
 /* tents */
 const tent=(x,z,ry,c1,c2)=>{const t=G(g,[x,0,z],[0,ry,0]);const sh=new THREE.Shape();sh.moveTo(-1.3,0);sh.lineTo(1.3,0);sh.lineTo(0,1.9);sh.closePath();const eg=new THREE.ExtrudeGeometry(sh,{depth:2.8,bevelEnabled:false});eg.translate(0,0,-1.4);
   wuv(eg,.45);const m=FM(eg,new THREE.MeshToonMaterial({map:stripeT(c1,c2,6),gradientMap:grad}),t,null,null,.008);const fl=new THREE.Shape();fl.moveTo(-.55,0);fl.lineTo(.55,0);fl.lineTo(0,1.15);fl.closePath();
   const dr=new THREE.Mesh(new THREE.ShapeGeometry(fl),new THREE.MeshBasicMaterial({color:0x2a1a24}));dr.position.set(0,.01,1.41);t.add(dr);const fp=FM(new THREE.ShapeGeometry(fl),PLAIN(new THREE.Color(c1).getHex()),t,[.55,.02,1.42],[0,-.9,0],0);
   [-1,1].forEach(s=>{FM(CYL(.03,.03,2.1,5),WOOD(0x8a5a3a),t,[0,1,s*1.45],null,0);const a=new V3(0,1.9,s*1.4),b=new V3(0,.05,s*2.3);rod(t,a.toArray(),b.toArray(),.01,PLAIN(0xf4efe6),0)});t.updateMatrixWorld(true);
   const w=t.localToWorld(new V3());colBox(w.x,w.z,1.35,1.45,ry);(CAMP.tents||(CAMP.tents=[])).push({t,m});return t};
 tent(C_.x-5.5,C_.z+4,.5,'#e8743a','#ffd8a8');tent(C_.x+1,C_.z+6.5,-.2,'#3a8ae0','#d8ecff');tent(C_.x-6.5,C_.z-3.5,1.9,'#4aa05a','#e0f4d8');
 /* campfire */
 const f=G(g,[C_.x,0,C_.z]);for(let i=0;i<10;i++){const a=i/10*TAU;inst('crk',new THREE.IcosahedronGeometry(.22,0),tm(0xbab4ae,'stone'),f,[Math.cos(a)*.7,.12,Math.sin(a)*.7],[i,i*2,0],[1,.75,1])}
 for(let i=0;i<4;i++)FM(CYL(.08,.1,1,8),WOOD(0x6b4a34),f,[0,.18,0],[PI/2-.3,i*PI/4,0],.004);FM(CYL(.5,.55,.06,14),PLAIN(0x3a2a24),f,[0,.04,0],null,0);colCirc(C_.x,C_.z,.85);
 const fm=[];[[0,.42,.24,.75,0xff7a2a],[.14,.36,.16,.55,0xffc83a],[-.13,.34,.15,.5,0xffb02e],[.02,.4,.09,.62,0xfff2a0]].forEach(([x,y,r,h,c],i)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,8),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.92}));m.position.set(x,y,0);f.add(m);fm.push(m)});CAMP.fire=fm;GR.dyn.add(f);
 /* log seats */
 [[-2.4,0,PI/2],[0,2.4,0],[0,-2.4,0]].forEach(([x,z,r])=>{FM(CYL(.28,.3,2,12),tm(0x8a6a4a,'bark'),g,[C_.x+x,.28,C_.z+z],[0,r,PI/2],.006);colBox(C_.x+x,C_.z+z,r?.32:1,r?1:.32)});
 /* picnic table, cooler, lantern */
 const pt=G(g,[C_.x+4.5,0,C_.z-1.5],[0,.3,0]);FM(rbox(2,.08,.9,.03,1),WOOD(0xa8733a),pt,[0,.78,0],null,.004);[-1,1].forEach(s=>{FM(rbox(2,.07,.3,.02,1),WOOD(0xa8733a),pt,[0,.45,s*.72],null,.004);FM(rbox(.08,.85,1.7,.02,1),WOOD(0x8a5a3a),pt,[s*.8,.4,0],null,.003)});
 FM(rbox(.5,.35,.35,.05,1),PLAIN(0x3a8ae0),pt,[-.6,.98,0],null,.003);FM(rbox(.52,.08,.37,.03,1),PLAIN(0xffffff),pt,[-.6,1.17,0],null,0);const ln=G(pt,[.5,.82,0]);FM(CYL(.08,.1,.05,10),PLAIN(0x2a2733),ln,[0,.02,0],null,0);FM(CYL(.07,.07,.2,10),LIT(0xffe6a0),ln,[0,.14,0],null,0);FM(CYL(.04,.09,.06,10),PLAIN(0x2a2733),ln,[0,.27,0],null,0);
 pt.updateMatrixWorld(true);colBox(C_.x+4.5,C_.z-1.5,1.05,.95,.3);
 /* hammock between two trees */
 const hx=C_.x+5,hz=C_.z+5.5;treeAt(hx-1.9,hz,.85,1);treeAt(hx+1.9,hz,.85,1);const hm=G(g,[hx,0,hz]);const hp=[];for(let i=0;i<=12;i++){const u=i/12;hp.push(new V3(-1.6+u*3.2,1.25-Math.sin(PI*u)*.55,0))}
 const hg_=new THREE.PlaneGeometry(3.2,.8,20,4);hg_.rotateX(-PI/2);{const P_=hg_.attributes.position;for(let i=0;i<P_.count;i++){const u=(P_.getX(i)+1.6)/3.2,zz=P_.getZ(i)/.4;P_.setY(i,1.25-Math.sin(PI*u)*.55+zz*zz*.14*Math.sin(PI*u))}hg_.computeVertexNormals();wuv(hg_,.6)}FM(hg_,new THREE.MeshToonMaterial({map:stripeT('#ff6a9a','#ffd84a',8),gradientMap:grad,side:THREE.DoubleSide}),hm,null,null,.004);
 [-1,1].forEach(s=>{rod(hm,[s*1.6,1.25,-.38],[s*1.78,1.6,0],.015,PLAIN(0xc8a36a),0);rod(hm,[s*1.6,1.25,.38],[s*1.78,1.6,0],.015,PLAIN(0xc8a36a),0)});CAMP.ham={g:hm,x:hx,z:hz};
 /* firewood pile + axe stump */
 const wp_=G(g,[C_.x-2,0,C_.z+8]);for(let r=0;r<3;r++){const n=4-r;for(let i=0;i<n;i++)FM(CYL(.13,.13,1.1,8),tm(0x9a7a5a,'bark'),wp_,[(i-(n-1)/2)*.27,.13+r*.23,0],[PI/2,0,0],.003)}colBox(C_.x-2,C_.z+8,.7,.45);
 CAMP.g=g;occ(C_.x-11,C_.z-10,C_.x+11,C_.z+11)}
/* fire animation, sparks, smoke */
VILLAGE.anim.push(t=>{const fm=CAMP.fire;if(!fm)return;const near=Math.abs(pl.position.x-CAMP.x)<60&&Math.abs(pl.position.z-CAMP.z)<60;if(!near)return;
  fm.forEach((m,i)=>{m.scale.set(1+Math.sin(t*9+i*2)*.12,1+Math.sin(t*7.3+i)*.22,1+Math.cos(t*8+i)*.12);m.rotation.y=t*(i%2?1.5:-1.2)});
  if(Math.random()<.45)PA.emit(CAMP.x+rnd(-.2,.2),.8,CAMP.z+rnd(-.2,.2),rnd(-.25,.25),1.4+rnd(0,1),rnd(-.25,.25),{c:Math.random()<.5?0xffb03a:0xffe27a,s:.05,life:1,h:1,sw:.6});
  if(Math.random()<.3)PN.emit(CAMP.x+rnd(-.1,.1),1.3,CAMP.z+rnd(-.1,.1),rnd(-.1,.1),.7,rnd(-.1,.1),{c:0xc8c4d0,s:.25,life:2.4,gr:2.2,dr:.5})});
/* ---------- orchard with beehives ---------- */
{const O={x:-46,z:36},g=G(S),fruitG=SPH(.11,6,5);const lawn=new THREE.Mesh(new THREE.PlaneGeometry(26,20).rotateX(-PI/2),tm(0xbfe39c,'grass'));wuv(lawn.geometry,.3);lawn.position.set(O.x,.017,O.z);lawn.receiveShadow=true;g.add(lawn);
 const fp=PLAIN(0xfff6ea);const seg=(x0,z0,x1,z1)=>{const L_=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L_/1.5));for(let i=0;i<=n;i++)inst('ovp',rbox(.1,.8,.1,.02,1),WOOD(0x9a7a5a),g,[lerp(x0,x1,i/n),.4,lerp(z0,z1,i/n)]);
   inst('ovr',new THREE.BoxGeometry(1,.07,.05),WOOD(0xb5946a),g,[(x0+x1)/2,.6,(z0+z1)/2],[0,-Math.atan2(z1-z0,x1-x0),0],[L_,1,1]);colBox((x0+x1)/2,(z0+z1)/2,Math.abs(x1-x0)/2+.05,Math.abs(z1-z0)/2+.05)};
 const x0=O.x-13,x1=O.x+13,z0=O.z-10,z1=O.z+10;seg(x0,z0,x1,z0);seg(x0,z0,x0,z1);seg(x0,z1,O.x+11.3,z1);seg(x1,z0,x1,z1-0);
 const sg=G(g,[O.x+12.3,0,z1+.6]);const sgm=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.5),new THREE.MeshBasicMaterial({map:signTex('Verger','#5aa04a','#fff6ea')}));sgm.position.set(0,1.45,0);sgm.rotation.y=.3;sg.add(sgm);BX(.08,1.3,.08,0x6b4a34,sg,0,.65,0,0,false);
 for(let r=0;r<3;r++)for(let i=0;i<5;i++){const x=O.x-9+i*4.5+(r%2)*1.2,z=O.z-6+r*5.5,kind=(i+r)%3;const t=G(g,[x,0,z]);
   FM(wuv(new THREE.CylinderGeometry(.18,.26,1.7,8),.8),tm(0x8a6a4a,'bark'),t,[0,.85,0],[0,0,.06*(i%2?1:-1)],.004);
   [[0,2.3,0,1.25],[.6,2.05,.3,.8],[-.55,2.1,-.3,.85],[.1,2.75,-.2,.8]].forEach(([a,b,c,rr],k)=>inst('ofol'+(k%2),new THREE.IcosahedronGeometry(1,1),PLAIN(k%2?0x6fb36a:0x5aa45a),t,[a,b,c],null,[rr,rr*.9,rr]));
   const fc=[0xe2384a,0xffc83a,0xff8a2a][kind];for(let k=0;k<9;k++){const a=k*2.3+i,h=1.75+(k%3)*.4,rr=1.05+(k%2)*.15;inst('fruit'+kind,fruitG,PLAIN(fc),t,[Math.cos(a)*rr,h,Math.sin(a)*rr])}
   colCirc(x,z,.3);CAMP.trees.push({x,z,kind})}
 /* crates, ladder, wheelbarrow */
 [[O.x+10,O.z+7.5],[O.x+11,O.z+6.4],[O.x-11,O.z-8]].forEach(([x,z],i)=>{const c=G(g,[x,0,z],[0,i*.4,0]);FM(rbox(.7,.42,.5,.03,1),WOOD(0xc8935a),c,[0,.21,0],null,.004);for(let k=0;k<6;k++)FM(SPH(.1,8,6),PLAIN([0xe2384a,0xffc83a,0xff8a2a][i]),c,[(k%3-1)*.2,.45,(Math.floor(k/3)-.5)*.2],null,0);colBox(x,z,.4,.3)});
 const ld=G(g,[O.x-9+.9,0,O.z-6+.3],[0,.4,-.25]);[-.22,.22].forEach(x=>W(.06,2.4,.06,WOOD(0x8a5a3a),ld,x,1.2,0,0,false));for(let i=0;i<6;i++)W(.44,.04,.05,WOOD(0x8a5a3a),ld,0,.3+i*.36,0,0,false);
 /* beehives */
 [[O.x-11,O.z+7],[O.x-9.4,O.z+7.6]].forEach(([x,z],i)=>{const h=G(g,[x,0,z],[0,-.3,0]);FM(rbox(.6,.15,.5,.03,1),WOOD(0x8a5a3a),h,[0,.25,0],null,.003);for(let k=0;k<3;k++)FM(rbox(.55,.24,.45,.03,1),PLAIN(k%2?0xfff0c8:0xffd84a),h,[0,.45+k*.25,0],null,.003);
   FM(rbox(.66,.08,.56,.03,1),PLAIN(0xb5814f),h,[0,.85,0],null,.003);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>FM(CYL(.03,.03,.25,5),WOOD(0x6b4a34),h,[a*.24,.1,b*.18],null,0));colBox(x,z,.35,.3)});
 CAMP.hives=[[O.x-11,O.z+7],[O.x-9.4,O.z+7.6]];CAMP.O=O;occ(x0-1,z0-1,x1+1,z1+1)}
VILLAGE.anim.push(t=>{if(Math.abs(pl.position.x-CAMP.O.x)>40||Math.abs(pl.position.z-CAMP.O.z)>40)return;CAMP.hives.forEach(([x,z])=>{if(Math.random()<.25){const a=Math.random()*TAU;PN.emit(x+Math.cos(a)*.5,.9+Math.random()*.6,z+Math.sin(a)*.5,Math.cos(a+1.5)*.8,rnd(-.2,.3),Math.sin(a+1.5)*.8,{c:0xffd23a,s:.05,life:1.6,sw:2})}})});
/* L12 : l'ancienne clairière (panneau « le camping a déménagé ») et l'allée qui relie le coin des Écureuils à la boucle du Grand camping des Pins */
{const ox=-46,oz=66,g=G(S);const gr=new THREE.Mesh(new THREE.CircleGeometry(7,40).rotateX(-PI/2),tm(0xe6d6b0,'sand'));wuv(gr.geometry,.3);gr.position.set(ox,.015,oz);gr.receiveShadow=true;g.add(gr);
 [[-2.4,0,PI/2],[2.4,0,PI/2],[0,2.6,0]].forEach(([x,z,r])=>{FM(CYL(.28,.3,2,12),tm(0x8a6a4a,'bark'),g,[ox+x,.28,oz+z],[0,r,PI/2],.006);colBox(ox+x,oz+z,r?.32:1,r?1:.32)});
 const sg=G(g,[ox+5,0,oz-1.5],[0,-PI/2+.4,0]);[-1,1].forEach(k=>FM(CYL(.08,.1,2.4,8),WOOD(0x6b4a34),sg,[k*1.3,1.2,0],null,.004));
 const sm=new THREE.Mesh(new THREE.PlaneGeometry(2.8,1.1),new THREE.MeshBasicMaterial({map:(()=>{const c=document.createElement('canvas');c.width=700;c.height=280;const x=c.getContext('2d');x.fillStyle='#5a3a24';x.fillRect(0,0,700,280);x.strokeStyle='#ffe6a0';x.lineWidth=10;x.strokeRect(8,8,684,264);x.fillStyle='#ffe6a0';x.textAlign='center';x.textBaseline='middle';[['800 54px','Le camping a déménagé !',62],['800 44px','→ Grand camping des Pins',140],['700 36px','(train : Halte des Pins)',214]].forEach(([f,t,y])=>{x.font=f+' "M PLUS Rounded 1c", system-ui, sans-serif';x.fillText(t,350,y)});const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t})(),side:THREE.DoubleSide}));sm.position.y=1.85;sg.add(sm);
 sg.updateMatrixWorld(true);[-1,1].forEach(k=>{const v=sg.localToWorld(new V3(k*1.3,0,0));colCirc(v.x,v.z,.12)});occ(ox-8,oz-8,ox+8,oz+8);
 pathStrip([[-82,164],[-90,163],[-97.5,161.5]],2.4,gravelM);occ(-98,160,-81,166)}
/* ---------- interactions ---------- */
FARMPOSE.fhammock=(p,t)=>{FARMPOSE.flie(p,t);body.rotation.x=-1.25;body.position.set(0,.18,-.1);legs.forEach((l,i)=>{l.h.rotation.set(-.55,0,(i?1:-1)*.08);l.k.rotation.x=.55});arms.forEach(a=>{a.sh.rotation.set(-.2,0,a.s*-.35);a.e.rotation.set(-.6,0,0)});hg.rotation.set(-.25,0,0);return 'blink'};
FARMPOSE.fmarsh=(p,t)=>{FARMPOSE.fseat(p,t);ARM_R.sh.rotation.set(-1.35+Math.sin(t*1.5)*.03,0,.05);ARM_R.e.rotation.set(-.1,0,0);ARM_R.hd.rotation.set(0,Math.sin(t*2)*.4,0);ARM_L.sh.rotation.set(-.35,0,0);ARM_L.e.rotation.set(-.7,0,0);sp.rotation.x=.12;hg.rotation.x=.12;return (CAMP.roast%6)>4.5?'happy':'focus'};
FAIR.anim.push((dt,t)=>{if(!(FRIDE.on==='siege'&&SEAT.kind==='fmarsh'))return;CAMP.roast+=dt;const v=new V3();stick.children[1]&&stick.children[1].getWorldPosition(v);if(Math.random()<.2)PA.emit(v.x,v.y+.05,v.z,0,.3,0,{c:0xffb02e,s:.05,life:.4});
  if(CAMP.roast>=6){CAMP.roast=0;const now=performance.now()/1000;const pts=CAMP.mt&&now-CAMP.mt<30?0:4;CAMP.mt=now;if(pts){addPts(pts);popText('+'+pts,pl.position.clone().add(new V3(0,1.6,0)))}toast('Miam, une guimauve dorée et fondante ! On en grille une autre ?')}});
const stick=G(null);VILLAGE.anim.push(()=>{if(stick.parent&&!(FRIDE.on==='siege'&&SEAT.kind==='fmarsh'))stick.parent.remove(stick)});{FM(CYL(.012,.012,1.9,5),WOOD(0x8a5a3a),stick,[0,0,.95],[PI/2,0,0],0);FM(new THREE.CapsuleGeometry(.045,.07,3,6),PLAIN(0xfff6ea),stick,[0,0,1.9],[PI/2,0,0],.002)}
CTXP.push(()=>{if(AREA!=='out'||aiming||RIDE.on||FRIDE.on||FGM.st)return [];const x=pl.position.x,z=pl.position.z,out=[],now=performance.now()/1000;
  const df=Math.hypot(x-CAMP.x,z-CAMP.z);if(df<3.4&&df>.9)out.push({label:'Griller des guimauves',fn:()=>{const L=[[-2.4,0],[0,2.4],[0,-2.4]].map(([lx,lz])=>[CAMP.x+lx,CAMP.z+lz]).sort((p,q)=>Math.hypot(p[0]-x,p[1]-z)-Math.hypot(q[0]-x,q[1]-z))[0];
    const a=Math.atan2(CAMP.x-L[0],CAMP.z-L[1]);const fx=Math.sin(a),fz=Math.cos(a);CAMP.roast=0;
    seatBegin('fmarsh',()=>new V3(L[0]-fx*.05,.5,L[1]-fz*.05),()=>a,{x:L[0]-fx*.9,y:0,z:L[1]-fz*.9},'Se lever',{cy:a+PI+.7,cp:.28,cd:3.4});
    ARM_R.hd.add(stick);stick.position.set(0,-.05,.02);stick.rotation.set(1.3,0,0);toast('Tends la guimauve au-dessus du feu… attends qu’elle dore !')},prio:5});
  if(Math.hypot(x-CAMP.ham.x,z-CAMP.ham.z)<2.2)out.push({label:'S’allonger dans le hamac',fn:()=>{const g=CAMP.ham.g;seatBegin('fhammock',()=>g.localToWorld(new V3(.15,.66,0)),()=>-PI/2,{x:CAMP.ham.x,y:0,z:CAMP.ham.z-1.4},null,{cy:0,cp:.3,cd:4.6})},prio:4});
  for(const T_ of CAMP.trees){if(Math.hypot(x-T_.x,z-T_.z)<1.7){const k=T_.x+','+T_.z,ready=!CAMP.pick[k]||now-CAMP.pick[k]>45;const nm=['pommes','poires','abricots'][T_.kind];
      out.push({label:ready?'Cueillir des '+nm:'Plus de '+nm+' pour l’instant',fn:()=>{if(!ready){toast('Reviens plus tard, les fruits repoussent !');return}CAMP.pick[k]=now;act={id:'recolter',t:0,dur:1.1,fired:1};addPts(1);if(typeof bagAdd==='function')bagAdd(nm,2);popText('+1',pl.position.clone().add(new V3(0,1.8,0)));
        PA.burst(T_.x,2,T_.z,16,1.2,{c:[0xe2384a,0xffc83a,0xff8a2a][T_.kind],s:.09,life:.8,g:4});toast('2 '+nm+' dans ton sac ! Mange-les, vends-les ou offre-les à un habitant.')},prio:5});break}}
  return out});
/* ---------- zone names in the corner ---------- */
const ZONES=()=>{const x=pl.position.x,z=pl.position.z;if(Math.hypot(x,z)<14)return 'Place de la vieille ville';if(Math.hypot(x-FAIRC.x,z-FAIRC.z)<22||(typeof inBigFair==='function'&&inBigFair(x,z)))return 'Fête foraine';
  if(x<-133&&x>-200&&z>-134&&z<124)return 'Quartier des Bâtisseurs';if(typeof ZOO!=='undefined'&&x>ZOO.x0-2&&x<ZOO.x1+2&&z>ZOO.z0-.5){const S_=ZOO.shop;if(x>S_.x0&&x<S_.x1&&z<S_.z1)return 'Boutique du Village des compagnons';const e=ZOO.enc.find(e=>x>e.x0-.5&&x<e.x1+.5&&z>e.z0-.5&&z<e.z1+.5);return e&&e.walk!=null?e.name:'Village des compagnons'}if(typeof BEACH!=='undefined'&&x>133&&z>BEACH.z0-6&&z<BEACH.z1+6)return Math.abs(z-BEACH.pier.z)<8&&x>BEACH.shore(z)-6?'Port du Grand Lac':'Plage du Grand Lac';if(typeof GC!=='undefined'&&Math.hypot(x-GC.x,z-GC.z)<34)return 'Grand camping des Pins';if(typeof MKT!=='undefined'&&x>6&&x<46&&z<-88&&z>-128)return 'Marché';if(typeof GAL!=='undefined'&&z<-133){if(Math.abs(x)<30&&z<-140&&z>-155)return 'Place des Galeries';if(Math.abs(z-GAL.tilZ)<12)return 'Rue des Tilleuls';return 'Quartier des Galeries'}
  if(x>40&&x<114&&z<-26&&z>-114)return LAKE.k(x,z)<1.4?'Lac du parc':'Parc du Lac';if(x>52&&x<64&&z<-3&&z>-40)return 'Allée du kiosque';if(Math.abs(z+62)<4&&x>12&&x<45)return 'Avenue du Lac';if(Math.abs(z+62)<4&&x<-12&&x>-67)return 'Rue des Artisans';
  if(x<-66&&x>-114&&z<-40&&z>-112)return x>-80&&Math.abs(z+64)<14?'Gare':'Pré aux moutons';if(x<-64&&Math.abs(z)<26)return 'Piscine';if(x>64&&z>-24&&z<34)return 'Écuries';
  if(Math.abs(x)<20&&z>60&&z<100)return 'Accrobranche';if(Math.hypot(x-CAMP.x,z-CAMP.z)<12)return 'Grand camping des Pins · coin des Écureuils';if(Math.hypot(x-CAMP.O.x,z-CAMP.O.z)<14)return 'Verger';
  if(Math.abs(x)<20&&z<-60)return 'Palais';if(x<-38&&x>-56&&z<-14&&z>-48)return 'Passage des Boutiques';if(Math.abs(z)<15&&Math.abs(x)<66)return x>0?'Rue du Marché':'Rue de l’Ouest';if(Math.abs(x)<15&&Math.abs(z)<64)return z>0?'Rue du Nord':'Rue du Sud';return 'Bois du village'};
{let zt=0;VILLAGE.anim.push(t=>{if(t-zt<.5||AREA!=='out')return;zt=t;const n=ZONES(),e=$('sub');if(e.textContent!==n)e.textContent=n})}
/* ---------- merge the new districts, then plant the forest in what is left ---------- */
mergeCells(PK.n0,new Set([...GR.dyn,...GR.dynLac,PK.oakSw,...(typeof AJ!=='undefined'&&AJ.ride?[AJ.ride.top]:[]),...(typeof BEACH!=='undefined'?BEACH.boats.map(q=>q.hull.parent):[]),...(typeof ZOO!=='undefined'?ZOO.dyn.concat(ZOO.keep||[]):[])]));/* J4 : les chaises volantes tournent : ne pas les figer */
/* ---------- arbres fruitiers un peu partout en ville (avant la forêt, pour garder leur place) ---------- */
{const fG=new THREE.SphereGeometry(.09,8,6);let seed=97,n=0;const rn=()=>(seed=seed*16807%2147483647)/2147483647;const near=(x,z)=>{const a=Math.abs(x),b=Math.abs(z);return Math.min(a,b)};
 for(let k=0;k<4000&&n<18;k++){const x=(rn()*2-1)*70,z=(rn()*2-1)*70,d=near(x,z);if(Math.hypot(x,z)<16||d<4.6||d>11)continue;if(!VILLAGE.free(x,z,.9))continue;if(CAMP.trees.some(t=>Math.hypot(t.x-x,t.z-z)<7))continue;
   const kind=n%3,g=G(S,[x,0,z]);FM(wuv(new THREE.CylinderGeometry(.16,.24,1.6,8),.8),tm(0x8a6a4a,'bark'),g,[0,.8,0],null,.004);
   [[0,2.2,0,1.15],[.55,1.95,.3,.75],[-.5,2,-.3,.8],[.1,2.6,-.2,.75]].forEach(([a,b,c,rr],j)=>inst('ofol'+(j%2),new THREE.IcosahedronGeometry(1,1),PLAIN(j%2?0x6fb36a:0x5aa45a),g,[a,b,c],null,[rr,rr*.9,rr]));
   const fc=[0xe2384a,0xffc83a,0xff8a2a][kind];for(let j=0;j<8;j++){const a=j*2.3+k,h=1.65+(j%3)*.38,rr=.98+(j%2)*.14;inst('fruit'+kind,fG,PLAIN(fc),g,[Math.cos(a)*rr,h,Math.sin(a)*rr])}
   colCirc(x,z,.28);occ(x-1.4,z-1.4,x+1.4,z+1.4);CAMP.trees.push({x,z,kind,town:1});n++}}
plantForest();
/* ---------- panneaux de direction aux bouts des rues ---------- */
addEventListener('load',()=>{const post=(x,z,L_)=>{const g=G(S,[x,0,z]);FM(CYL(.09,.11,3.4,10),WOOD(0x6b4a34),g,[0,1.7,0],null,.006);FM(SPH(.14,12,8),SHINY(0xffc83a),g,[0,3.45,0],null,.004);colCirc(x,z,.18);
   L_.forEach(([t,tx,tz,c],i)=>arrowPlank(g,t,3.0-i*.42,Math.atan2(tx-x,tz-z)-PI/2,c))};
 post(57,-3.5,[['Écuries',88,50,'#8a5a3a'],['Carrière CSO',64,16,'#c8935a'],['Halte des Écuries',125,-18,'#2f5a4a'],['Fête foraine',FAIRC.x,FAIRC.z,'#e2384a']]);
 post(-57,3.5,[['Piscine',-85,0,'#3a8ae0'],['Gare',-67,-62,'#c8643a'],['Pré aux moutons',-82,-76,'#7a9a3a'],['Boutiques',PASS.x,-24,'#9a5cff'],['Camping des Pins',-34,140,'#d8743a']]);
 post(-3.5,57,[['Accrobranche',ACCRO.start.x,ACCRO.start.z,'#2f9a5a'],['Camping des Pins',-34,140,'#d8743a'],['Verger',CAMP.O.x,CAMP.O.z,'#5aa04a'],['Halte du Nord',-30,121,'#2f5a4a']]);
 post(3.5,-57,[['Palais',0,-74,'#9a5cff'],['Parc du Lac',42.5,-62,'#2f7a6a'],['Halte du Lac',60,-121,'#2f5a4a'],['Rue des Artisans',-30,-62,'#c8843a'],['Gare',-67,-62,'#c8643a']]);
 post(-40,-58.6,[['Gare',-67,-62,'#c8643a'],['Pré aux moutons',-82,-76,'#7a9a3a'],['Palais',0,-74,'#9a5cff']]);});
