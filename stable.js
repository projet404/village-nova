'use strict';
/* ===== stables, horses, riding, show-jumping (CSO) with vocabulary questions ===== */
const RIDE={on:false,h:null,spd:0,vy:0,y:0,ph:0};
const HORSES=[];
function rodH(par,a,b,r){const A_=new V3(...a),B_=new V3(...b);const m=FM(CYL(r,r,A_.distanceTo(B_),5),PLAIN(0x5a3a2a),par,null,null,0);m.position.copy(A_).add(B_).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new V3(0,1,0),B_.clone().sub(A_).normalize());return m}
function buildHorse(coat,mane,name,sock){const root=G(S),b=G(root,[0,1.15,0]);const cm=T(coat,{tint:0xb8a8d8}),mm=T(mane,{tint:0xb8a8d8,ds:true}),dk=PLAIN(0x2a2230),hoof=PLAIN(0x3a2a2a),sk=PLAIN(sock??coat);
  const barrel=M(lathe([[0,-.82],[.2,-.78],[.31,-.55],[.34,-.2],[.33,.2],[.31,.5],[.22,.75],[0,.82]],0,TAU,28),cm,b,null,[PI/2,0,0],.008);barrel.scale.set(.92,1,1);
  M(SPH(.32,18,14),cm,b,[0,.02,-.62],null,.006).scale.set(.95,.95,.9);M(SPH(.3,18,14),cm,b,[0,.06,.58],null,.006).scale.set(.95,1,.9);
  /* neck + head (neck leans forward from the withers, head angled down, muzzle forward) */
  const nk=G(b,[0,.2,.6],[.55,0,0]);const ng=lathe([[0,-.05],[.21,-.02],[.2,.15],[.18,.35],[.155,.55],[.135,.72],[.12,.82],[0,.86]],0,TAU,24);M(ng,cm,nk,null,null,.007).scale.set(.78,1,1);
  M(SPH(.17,16,12),cm,nk,[0,.08,.03],null,.006).scale.set(.85,1,1.1);
  const hd=G(nk,[0,.8,.02],[.42,0,0]);hd.scale.setScalar(1.12);const skull=M(SPH(.15,22,16),cm,hd,[0,0,0],null,.006);skull.scale.set(.82,.92,1.02);
  const jaw=M(SPH(.12,16,12),cm,hd,[0,-.06,-.03],null,.005);jaw.scale.set(.78,.95,1.1);
  const muz=M(new THREE.CapsuleGeometry(.098,.24,8,16),cm,hd,[0,-.02,.2],[PI/2,0,0],.006);muz.scale.set(.86,1,.9);
  const tipC=new THREE.Color(coat).lerp(new THREE.Color(0x5a4048),.35).getHex();const tip=M(SPH(.105,18,14),PLAIN(tipC),hd,[0,-.035,.36],null,.005);tip.scale.set(.86,.8,.72);
  [-1,1].forEach(s=>{const ns=M(SPH(.022,8,6),dk,hd,[s*.042,-.01,.43],null,0);ns.scale.set(1,1.3,.6);
    const e=G(hd,[s*.108,.045,.055],[0,s*.35,0]);M(SPH(.043,16,12),PLAIN(0x1a1424),e,null,null,0).scale.set(.55,1,1);M(SPH(.013,8,6),LIT(0xffffff),e,[s*.012,.018,.025],null,0);M(SPH(.007,6,4),LIT(0xffffff),e,[s*.016,-.012,.03],null,0);
    for(let k=0;k<3;k++)M(new THREE.ConeGeometry(.004,.03,4),dk,e,[s*.01,.038,-.01+k*.012],[-.4,0,s*-.5],0);
    const ear=M(new THREE.ConeGeometry(.04,.15,8),cm,hd,[s*.06,.14,-.08],[-1.05,0,s*-.22],.004);ear.scale.set(1,1,.6);M(new THREE.ConeGeometry(.022,.1,6),PLAIN(name==='Nuage'?0xffb7c9:new THREE.Color(coat).lerp(new THREE.Color(0x3a2a2a),.4).getHex()),ear,[0,-.005,.012],null,0).scale.set(1,1,.5)});
  M(new THREE.TorusGeometry(.04,.004,4,10,PI*.8),dk,hd,[0,-.075,.39],[0,0,PI*1.1],0);
  for(let k=0;k<5;k++)M(lock([[(k-2)*.016,.15,-.06],[(k-2)*.03,.13,.04],[(k-2)*.04,.06,.13]],.026,.5,new V3(0,-.3,0),8,6),mm,hd,null,null,.004);
  for(let k=0;k<10;k++){const t=k/9;M(lock([[0,.04+t*.74,-.13+t*.02],[(k%2?.06:-.06),.02+t*.72,-.2],[(k%2?.1:-.1),-.1+t*.72,-.19]],.05,.45,new V3(0,.4,.3),8,6),mm,nk,null,null,.004)}
  /* bridle */
  FM(TOR(.105,.012,TAU,22),PLAIN(0x5a3a2a),hd,[0,-.03,.27],null,0).scale.set(.88,.85,1);FM(TOR(.14,.012,TAU,22),PLAIN(0x5a3a2a),hd,[0,.01,-.04],[-.35,0,0],0).scale.set(.95,1,1);
  [-1,1].forEach(s=>{FM(TOR(.025,.007,TAU,10),SHINY(0xd8dde6),hd,[s*.085,-.06,.32],[0,PI/2,0],0);rodH(hd,[s*.085,-.06,.32],[s*.13,-.2,.05],.006)});
  const sad=G(b,[0,.33,-.02]);FM(rbox(.62,.05,.7,.03,2),FAB(0xd23b4b),sad,[0,-.02,0],null,.005).scale.set(1,1,1);FM(rbox(.46,.1,.5,.06,2),PLAIN(0x6a3a22),sad,[0,.05,0],null,.006);FM(rbox(.36,.12,.1,.04,1),PLAIN(0x6a3a22),sad,[0,.1,.22],null,0);
  [-1,1].forEach(s=>{FM(CYL(.006,.006,.45,4),PLAIN(0x3a2a2a),sad,[s*.33,-.2,0],null,0);FM(TOR(.04,.01,TAU,10),SHINY(0xd8dde6),sad,[s*.33,-.44,0],null,0)});
  /* legs */
  const legs=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([sx,sz],i)=>{const hip=G(b,[sx*.18,-.12,sz*.55]);M(limb(.5,[.11,.09,.07,.055]),cm,hip,null,null,.006);const kn=G(hip,[0,-.5,0]);M(SPH(.055,8,6),sk,kn,null,null,0);
    M(limb(.42,[.05,.042,.04,.045]),sk,kn,null,null,.005);const hf=M(CYL(.05,.06,.07,10),hoof,kn,[0,-.45,.01],null,.004);return {hip,kn,sz,i}});
  /* tail */
  const tl=G(b,[0,.12,-.82],[.5,0,0]);for(let k=0;k<7;k++)M(lock([[0,0,0],[(k-3)*.015,-.1,-.08],[(k-3)*.03,-.35,-.12],[(k-3)*.035,-.62,-.06]],.045,.6,new V3(0,.2,.3),12,6),mm,tl,null,null,.004);
  return {root,b,nk,hd,legs,tl,sad,name,id:name,ph:0,spd:0,yaw:0,home:new V3(),vy:0,y:0}}
const STB=new V3(88,0,60);/* écuries reculées au nord : la carrière CSO a doublé */
/* ===== grande écurie (barn) : allée centrale, 20 box, foin, abreuvoirs ; on entre par les deux bouts ===== */
const BARN={x0:76,x1:110,z0:56,z1:68,zc:62,roof:[]};CAMBOX.push({x0:76,x1:110,z0:60.1,z1:63.9},{x0:76,x1:110,z0:56,z1:68});/* O12 : allée centrale d’abord (la caméra reste dans l’allée), puis toute l’écurie */
{const g=G(S),B=BARN,Lx=B.x1-B.x0,cx=(B.x0+B.x1)/2,H=4.2,wm=tm(0xb8723a,'siding'),wd=WOOD(0x8a5a3a),wd2=WOOD(0x6b4a34);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(Lx,B.z1-B.z0).rotateX(-PI/2),tm(0xe8c870,'fabric'));wuv(fl.geometry,.5);fl.position.set(cx,.025,B.zc);fl.receiveShadow=true;g.add(fl);
 const ai=new THREE.Mesh(new THREE.PlaneGeometry(Lx,4).rotateX(-PI/2),tm(0xd8d0c4,'cobble'));wuv(ai.geometry,.5);ai.position.set(cx,.03,B.zc);g.add(ai);
 /* long walls (with windows) and end walls with big doorways */
 [B.z0,B.z1].forEach(z=>{W(Lx,H,.25,wm,g,cx,H/2,z,0,true,.9);colBox(cx,z,Lx/2,.15);for(let i=0;i<10;i++)win(g,B.x0+1.7+i*3.4,2.9,z+(z<B.zc?-.14:.14),z<B.zc?PI:0,{trim:0xffffff})});
 [B.x0,B.x1].forEach(x=>{[[B.z0,B.zc-2.2],[B.zc+2.2,B.z1]].forEach(([a,b])=>{W(.25,H,b-a,wm,g,x,H/2,(a+b)/2,0,true,.9);colBox(x,(a+b)/2,.15,(b-a)/2)});W(.25,H-3,4.4,wm,g,x,3+(H-3)/2,B.zc,0,true,.9);
   BX(.3,.18,4.6,0xffffff,g,x+(x<cx?-.05:.05),3,B.zc,0,false);
   const sg=new THREE.Mesh(new THREE.PlaneGeometry(4.2,.8),new THREE.MeshBasicMaterial({map:signTex('Écuries du village','#6a3a22','#fff6ea',768,140)}));sg.position.set(x+(x<cx?-.16:.16),H+.1,B.zc);sg.rotation.y=x<cx?-PI/2:PI/2;g.add(sg)});
 /* gable roof (fades when you are inside) */{const rh=2.6,hd=(B.z1-B.z0)/2+.5,Lr=Math.hypot(hd,rh),ang=Math.atan2(rh,hd);[-1,1].forEach(s=>{const m=W(Lx+1,.16,Lr,tm(0x5a3a3a,'shingle'),g,cx,H+rh/2,B.zc+s*hd/2,0,true,1.3);m.rotation.x=s*ang;m.material=m.material.clone();m.material.transparent=true;B.roof.push(m)});
   const sh=new THREE.Shape();sh.moveTo(-(B.z1-B.z0)/2,0);sh.lineTo((B.z1-B.z0)/2,0);sh.lineTo(0,rh*.92);sh.closePath();[B.x0,B.x1].forEach(x=>{const m=new THREE.Mesh(wuv(new THREE.ShapeGeometry(sh),.9),wm.clone());m.material.transparent=true;m.position.set(x,H,B.zc);m.rotation.y=PI/2;g.add(m);B.roof.push(m)})}
 /* 20 boxes : partitions, half-doors, nameplates, mangers */
 for(let i=0;i<=10;i++){const x=B.x0+i*3.4;[[B.z0,B.zc-2],[B.zc+2,B.z1]].forEach(([a,b])=>{if(i>0&&i<10){W(.14,1.8,b-a,wd,g,x,.9,(a+b)/2,0,false);colBox(x,(a+b)/2,.08,(b-a)/2)}W(.16,2.3,.16,wd2,g,x,1.15,a<B.zc?b:a,0,false)})}
 for(let i=0;i<10;i++)[-1,1].forEach(s=>{const x=B.x0+1.7+i*3.4,zf=B.zc+s*2;W(3.2,.1,.1,wd2,g,x,1.25,zf,0,false);W(3.2,.1,.1,wd2,g,x,.65,zf,0,false);
   const zm=B.zc+s*5.4;FM(rbox(1.2,.35,.5,.05,1),wd2,g,[x,.9,zm],null,.004);FM(new THREE.BoxGeometry(1,.06,.35),tm(0xf0d070,'fabric'),g,[x,1.07,zm],null,0)});
 for(let i=0;i<4;i++)FM(CYL(.5,.5,.95,14),tm(0xf0d070,'fabric'),S,[B.x1+.85+(i%2)*1.05,.5+(i>1?.95:0),B.zc-3.4],[PI/2,0,0],.006);colBox(B.x1+1.35,B.zc-3.4,1.05,.5);/* J3 : foin et abreuvoir dehors, contre les murs du bout : l'allée reste libre pour les chevaux */
 FM(rbox(.6,.5,2,.06,1),wd2,S,[B.x0-.6,.25,B.zc+3.4],null,.006);FM(new THREE.BoxGeometry(.45,.02,1.8),LIT(0x7fd0f0),S,[B.x0-.6,.48,B.zc+3.4],null,0);colBox(B.x0-.6,B.zc+3.4,.32,1);
 BARN.plates=[];VILLAGE.anim.push(()=>{const ins=pl.position.x>B.x0&&pl.position.x<B.x1&&pl.position.z>B.z0&&pl.position.z<B.z1&&pl.position.y<3.6/* AD7 */;const o=ins?.18:1;B.roof.forEach(m=>{m.material.opacity+=(o-m.material.opacity)*.15;m.visible=m.material.opacity>.05})})}
const HDEF=[['Caramel',0xb8642a,0x5a2a1a,0xfff6ea],['Réglisse',0x2a2230,0x1a1418,0x2a2230],['Nuage',0xd8dde6,0xf4f6fa,0xffffff],['Miel',0xe8c070,0xfff6ea,0xfff6ea],['Cannelle',0xa0522d,0x4a2010,0xa0522d],
 ['Tempête',0x6a6a78,0x2a2a30,0xffffff],['Éclair',0xf4f0e8,0xd8c8a8,0xf4f0e8],['Praline',0xc8865a,0xfff0e0,0xfff6ea],['Galopin',0x7a4a2a,0x2a1a10,0x2a1a10],['Noisette',0x9a6a3a,0x5a3a1a,0xfff6ea],
 ['Flocon',0xffffff,0xe8e8f0,0xffffff],['Spirou',0xd2783a,0xffd8a0,0xd2783a],['Comète',0x3a3a48,0xd8dde6,0xffffff],['Biscotte',0xe0b070,0x8a5a2a,0xe0b070],['Moka',0x5a3a2a,0x2a1a10,0x5a3a2a],
 ['Perle',0xe8e0f0,0xc8b8e8,0xffffff],['Tornade',0x8a4a3a,0x1a1418,0x1a1418],['Vanille',0xf0e0c0,0xffffff,0xf0e0c0],['Pistache',0xb8a070,0x6a5a3a,0xfff6ea],['Étoile',0x2a2a3a,0xf4f0e8,0xffffff]];
HDEF.forEach(([n,c,m,s],i)=>{const h=buildHorse(c,m,n,s);const side=i%2?1:-1,k=Math.floor(i/2);h.home.set(BARN.x0+1.7+k*3.4,0,BARN.zc+side*3.1);h.restYaw=side>0?PI:0;h.root.position.copy(h.home);h.yaw=h.restYaw;h.root.rotation.y=h.yaw;HORSES.push(h);
  const pl_=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.32),new THREE.MeshBasicMaterial({map:signTex(n,'#fff6ea','#6a3a22',384,96)}));pl_.position.set(h.home.x,1.55,BARN.zc+side*1.96);pl_.rotation.y=side>0?PI:0;S.add(pl_)});
/* arena */
const AR={x:94,z:16,w:56,d:64};
{const g=G(S);const sp_=new THREE.PlaneGeometry(AR.w,AR.d);sp_.rotateX(-PI/2);sp_.translate(AR.x,0,AR.z);wuv(sp_,.35);const sm_=new THREE.Mesh(sp_,tm(0xf0dcb0,'sand'));sm_.position.y=.016;sm_.receiveShadow=true;g.add(sm_);
  const x0=AR.x-AR.w/2,x1=AR.x+AR.w/2,z0=AR.z-AR.d/2,z1=AR.z+AR.d/2;
  [[x0,z0,x1,z0],[x0,z1,x1,z1],[x1,z0,x1,z1],[x0,z0,x0,AR.z-2.2],[x0,AR.z+2.2,x0,z1]].forEach(([a,b,c,e])=>{const L_=Math.hypot(c-a,e-b),n=Math.round(L_/2.4);for(let i=0;i<=n;i++)inst('arp',rbox(.14,1.3,.14,.03,1),PLAIN(0xffffff),S,[lerp(a,c,i/n),.65,lerp(b,e,i/n)]);
    [.55,1.1].forEach(y=>{const m=new THREE.Mesh(new THREE.BoxGeometry(Math.abs(c-a)+.1||.1,.1,Math.abs(e-b)+.1||.1),PLAIN(0xffffff));m.position.set((a+c)/2,y,(b+e)/2);g.add(m)});colBox((a+c)/2,(b+e)/2,Math.abs(c-a)/2+.08,Math.abs(e-b)/2+.08)});
  /* Q2 : l'entrée (chemin en gravier, gare.js) ; le panneau est contre la barrière, plus au milieu du chemin */
  const sgp=G(S,[66,0,AR.z-3.6]);const sm2=new THREE.Mesh(new THREE.PlaneGeometry(2.2,.6),new THREE.MeshBasicMaterial({map:signTex('Parcours CSO','#2f9a5a','#fff')}));sm2.position.set(-.12,1.75,0);sm2.rotation.y=-PI/2;sgp.add(sm2);BX(.1,.66,2.24,0xffffff,sgp,-.06,1.75,0,0,false);[-1,1].forEach(s=>BX(.1,1.9,.1,0xffffff,sgp,-.06,.95,s*1.05,0,false))}
/* obstacles */
const SEC=[0xe2384a,0x3a8ae0,0xffc23a],SECN=['A','B','C'],SECC=['#e2384a','#3a8ae0','#e8a400'];
/* 6 different fences, well spaced: vertical, oxer, wall, water jump, flower boxes, striped « chandeliers » */
const OBS=[[76,-5,PI/2,'vertical'],[106,-5,PI/2,'oxer'],[117,16,0,'mur'],[106,37,-PI/2,'riviere'],[76,37,-PI/2,'fleurs'],[91,16,PI/2,'chandelier']].map(([x,z,ry,type],k)=>{const g=G(S,[x,0,z],[0,ry,0]);const sec=[];
  const stand=(sx,c)=>{if(type==='chandelier'){const st=G(g,[sx,0,0]);FM(CYL(.22,.26,.1,12),PLAIN(0xffffff),st,[0,.05,0],null,.004);for(let i=0;i<6;i++)FM(CYL(.07,.07,.25,12),PLAIN(i%2?0xffffff:c),st,[0,.22+i*.25,0],null,.003);FM(SPH(.11,12,10),SHINY(0xd9a441),st,[0,1.75,0],null,.003)}
    else{FM(rbox(.3,1.5,.5,.05,1),PLAIN(0xffffff),g,[sx,.75,0],null,.006);for(let i=0;i<3;i++)FM(rbox(.32,.15,.52,.03,1),PLAIN(c),g,[sx,.3+i*.45,0],null,0)}};
  [-3.4,3.4].forEach(s=>{stand(s,[0xd23b4b,0x3a6ad8,0x2fbf8a,0xffc23a,0xff6ab0,0x9a5cff][k]);colBox(x+Math.cos(ry)*s,z-Math.sin(ry)*s,.25,.25)});
  if(type==='mur'){const br=tm(0xc8643a,'brick');for(let i=0;i<3;i++){const m=FM(rbox(1.9,.62,.42,.03,1),br,g,[-2+i*2,.31,0],null,.004);FM(rbox(1.95,.08,.48,.02,1),PLAIN(0xf4ecd8),g,[-2+i*2,.66,0],null,0)}}
  if(type==='riviere'){const w=new THREE.Mesh(new THREE.BoxGeometry(6.4,.04,1.6),new THREE.MeshToonMaterial({color:0x4aa8e0,gradientMap:grad,emissive:0x0a3050}));w.position.set(0,.02,-1.1);g.add(w);FM(rbox(6.6,.1,.1,.03,1),PLAIN(0xffffff),g,[0,.05,-1.95],null,0);FM(rbox(6.6,.1,.1,.03,1),PLAIN(0xffffff),g,[0,.05,-.25],null,0)}
  if(type==='fleurs')for(let i=0;i<3;i++){const b=G(g,[-2+i*2,0,0]);FM(rbox(1.7,.3,.4,.04,1),WOOD(0x8a5a3a),b,[0,.15,0],null,.004);for(let j=0;j<9;j++){FM(SPH(.07,8,6),PLAIN([0xff6ab0,0xffd23a,0xffffff,0xe2384a][j%4]),b,[-.75+j*.19,.36+(j%2)*.05,(j%3-1)*.1],null,0);FM(SPH(.08,6,4),PLAIN(0x4a9a3a),b,[-.7+j*.19,.3,(j%2-.5)*.18],null,0)}}
  for(let i=0;i<3;i++){const cx=2-i*2,poles=G(g);/* J5 : A à gauche du cavalier (il arrive par -z local), comme dans le bandeau */[-.95,.95].forEach(o=>FM(CYL(.05,.05,1.25,8),PLAIN(0xffffff),g,[cx+o,.62,0],null,0));
    const ys=type==='mur'?[.95]:type==='riviere'?[.55]:type==='oxer'?[.6,1.0]:[.55,.95];
    const zs=type==='oxer'?[-.4,.4]:[0];zs.forEach(zz=>ys.forEach((y,yi)=>{const yy=type==='oxer'?(zz<0?y-.08:y):y;const p=FM(CYL(.045,.045,1.85,10),PLAIN(SEC[i]),poles,[cx,yy,zz],[0,0,PI/2],.004);for(let j=0;j<3;j++)FM(CYL(.047,.047,.2,10),PLAIN(0xffffff),poles,[cx-.6+j*.6,yy,zz],[0,0,PI/2],0)}));
    if(type==='oxer')[-.95,.95].forEach(o=>FM(CYL(.05,.05,1.25,8),PLAIN(0xffffff),g,[cx+o,.62,-.4],null,0)),[-.95,.95].forEach(o=>FM(CYL(.05,.05,1.25,8),PLAIN(0xffffff),g,[cx+o,.62,.4],null,0));
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:signTex(SECN[i],SECC[i],'#fff',256,96),depthTest:true}));sp.scale.set(1.9,.62,1);sp.position.set(cx,2.1,0);sp.renderOrder=11;g.add(sp);sec.push({poles,sp,cx,base:poles.position.clone()})}
  const flag=G(g,[0,0,0]);[-3.75,3.75].forEach((s,j)=>{FM(CYL(.02,.02,1.4,6),PLAIN(0x2a2733),flag,[s,2.1,0],null,0);const f=new THREE.Mesh(new THREE.PlaneGeometry(.5,.32),new THREE.MeshBasicMaterial({color:j?0xe2384a:0xffffff,side:THREE.DoubleSide}));f.position.set(s+.25,2.65,0);flag.add(f)});flag.visible=false;
  const num=new THREE.Mesh(new THREE.PlaneGeometry(.5,.5),new THREE.MeshBasicMaterial({map:signTex(String(k+1),'#ffffff','#2a2733',128,128),side:THREE.DoubleSide}));num.position.set(-3.4,1.75,.27);g.add(num);
  return {g,x,z,ry,sec,flag,prevL:0,type}});
const QC=[['Quel mot est bien écrit ?','accueillir',['acceuillir','acueillir']],['Quel mot est bien écrit ?','apercevoir',['appercevoir','apercevoire']],['Quel mot est bien écrit ?','souvent',['souvant','souven']],
 ['Quel mot est bien écrit ?','développer',['dévelloper','déveloper']],['Synonyme de « effrayé » :','apeuré',['joyeux','fatigué']],['Antonyme de « avare » :','généreux',['radin','pauvre']],
 ['Même famille que « terre » :','atterrir',['terrible','terminer']],['« Avoir un cœur de pierre » veut dire :','être insensible',['être malade','être très fort']],['Le latin « aqua » signifie :','eau',['air','arbre']],
 ['Dans « géographie », « géo » signifie :','terre',['eau','écriture']],['Dans « chronologie », « chrono » signifie :','temps',['couleur','ville']],['« Bagnole » est un mot de niveau :','familier',['courant','soutenu']],
 ['Mot soutenu pour « maison » :','demeure',['baraque','piaule']],['Pluriel de « travail » :','travaux',['travails','travaus']],['Pluriel de « genou » :','genoux',['genous','genouxs']],
 ['Féminin de « vendeur » :','vendeuse',['vendrice','vendeure']],['Quel mot est bien écrit ?','beaucoup',['beaucoups','baucoup']],['« Invincible » signifie :','qu’on ne peut vaincre',['très visible','qui vient de loin']],
 ['Mot dérivé de « lent » :','lentement',['lentille','lancement']],['Synonyme de « rapide » :','véloce',['lourd','calme']],['« Bienveillant » signifie :','qui veut du bien',['qui voit bien','qui vit bien']],
 ['Quelle écriture est correcte ?','quatre-vingts',['quatres-vingts','quatre-vingt-s']],['Quel accent est correct ?','la fenêtre',['la fenétre','la fenètre']],['Quel accent est correct ?','le théâtre',['le théatre','le thèâtre']],
 ['Le petit du loup s’appelle :','le louveteau',['le loupiot','le louvet']],['Dans « préhistoire », le préfixe est :','pré-',['-histoire','-oire']],['Sens propre ou figuré : « Il pleut des cordes » ?','figuré',['propre','aucun des deux']],
 ['Le contraire de « optimiste » :','pessimiste',['réaliste','égoïste']],['Quel mot est bien écrit ?','apparaître',['aparaître','apparraître']],['« Hippopotame » : « hippo » signifie :','cheval',['rivière','géant']]];
const CSO={on:false,i:0,hearts:3,earned:0,streak:0,q:null,map:null,list:[]};
function csoStart(){if(!RIDE.on){toast('Monte d’abord sur un cheval aux écuries');return}CSO.on=true;CSO.i=0;CSO.hearts=3;CSO.earned=0;CSO.streak=0;CSO.list=QC.slice().sort(()=>Math.random()-.5);OBS.forEach(o=>o.sec.forEach(s=>{s.poles.position.copy(s.base);s.poles.rotation.set(0,0,0)}));
  $('gameHud').hidden=false;$('gameHud').dataset.k='cso';csoNext();toast('Saute dans la section de la bonne réponse !')}
function csoNext(){OBS.forEach(o=>{o.flag.visible=false;o.sec.forEach(s=>{s.sp.material.map=signTex(SECN[o.sec.indexOf(s)],SECC[o.sec.indexOf(s)],'#fff',256,96)})});
  if(CSO.hearts<=0||CSO.i>=OBS.length){csoEnd();return}const o=OBS[CSO.i];o.flag.visible=true;const q=CSO.list[CSO.i];const opts=[q[1],...q[2]].sort(()=>Math.random()-.5);CSO.q=q;CSO.map=opts;
  CSO.readT=4.5;o.sec.forEach((s,i)=>{s.sp.material.map=signTex(`${SECN[i]} · ${opts[i]}`,SECC[i],'#fff',768,110);s.sp.scale.set(3.2,.46,1)});const rx=RIDE.h?RIDE.h.root.position:pl.position;o.prevL=((rx.x-o.x)*Math.sin(o.ry)+(rx.z-o.z)*Math.cos(o.ry));csoHud()}
function csoHud(){$('ghT').textContent=`Obstacle ${Math.min(CSO.i+1,OBS.length)}/${OBS.length} · ${CSO.q?CSO.q[0]:''}`;$('ghP').innerHTML='';$('ghS').innerHTML='<i class="h"></i>'.repeat(CSO.hearts)+'<i class="h off"></i>'.repeat(3-CSO.hearts)+`<span style="color:#ffd84a">+${CSO.earned} pts</span>`;
  $('ghO').innerHTML=CSO.map?CSO.map.map((t,i)=>`<span class="opt" style="--c:${SECC[i]}"><b>${SECN[i]}</b>${esc(t)}</span>`).join(''):''}
function csoEnd(){CSO.on=false;OBS.forEach(o=>{o.flag.visible=false;o.sec.forEach((s,i)=>{s.sp.material.map=signTex(SECN[i],SECC[i],'#fff',256,96);s.sp.scale.set(1.9,.62,1)})});$('gameHud').hidden=true;
  gameEnd(CSO.hearts<=0?'Trop de barres tombées !':CSO.i>=OBS.length?'Sans faute ou presque !':'Parcours interrompu',`${CSO.i} obstacle(s) · +${CSO.earned} pts`,csoStart)}
function csoTick(dt,t,hp){if(!CSO.on)return;const o=OBS[CSO.i];if(!o)return;const sx=Math.sin(o.ry),sz=Math.cos(o.ry),dx=hp.x-o.x,dz=hp.z-o.z,lz=dx*sx+dz*sz,lx=dx*sz-dz*sx;
  if(o.prevL<0&&lz>=0&&Math.abs(lx)<3.3){const sec=clamp(Math.floor((3-lx)/2),0,2),ans=CSO.map[sec],ok=ans===CSO.q[1];
    if(ok){CSO.streak++;const pts=40+Math.min(4,CSO.streak-1)*10;CSO.earned+=pts;addPts(pts);popText('+'+pts,new V3(hp.x,2.4,hp.z));PA.burst(hp.x,1.8,hp.z,40,2.2,{c:()=>hueC(Math.random()),s:.08,life:1,h:1});toast('Bonne réponse !')}
    else{CSO.hearts--;CSO.streak=0;const s=o.sec[sec];s.poles.rotation.x=.9;s.poles.position.y=-.4;toast(`Barre tombée ! La bonne réponse était « ${CSO.q[1]} »`)}
    CSO.i++;setTimeout(()=>{if(CSO.on)csoNext()},600);csoHud()}o.prevL=lz}
/* ---------- free jumping: approach any fence at a trot or faster and the horse takes off ---------- */
function freeJump(dt,hp){const h=RIDE.h;const fx=Math.sin(h.yaw),fz=Math.cos(h.yaw);
  OBS.forEach(o=>{const sx=Math.sin(o.ry),sz=Math.cos(o.ry),dx=hp.x-o.x,dz=hp.z-o.z,lz=dx*sx+dz*sz,lx=dx*sz-dz*sx;if(Math.abs(lx)>3.6||Math.abs(lz)>5){o.fl=lz;return}
    const dir=Math.sign(fx*sx+fz*sz)||1,ahead=-lz*dir,far=o.type==='riviere'?3.6:o.type==='oxer'?2.9:2.5;
    if(ahead<far&&ahead>far-1.3&&RIDE.spd>1.8&&RIDE.y<=.001&&Math.abs(fx*sx+fz*sz)>.5){RIDE.vy=o.type==='riviere'?4.4:5;RIDE.jump=1}
    if(o.fl!=null&&Math.sign(o.fl)!==Math.sign(lz)&&!CSO.on&&Math.abs(lx)<3.3){if(RIDE.y>.35){const now=performance.now()/1000;if(!(o.cd>now)){o.cd=now+4;addPts(2);popText('+2',new V3(hp.x,2.6,hp.z))}toast('Joli saut !')}
      else if(o.type!=='riviere'){const s_=o.sec[clamp(Math.floor((lx+3)/2),0,2)];s_.poles.rotation.x=.9;s_.poles.position.y=-.4;setTimeout(()=>{s_.poles.position.copy(s_.base);s_.poles.rotation.set(0,0,0)},3000);RIDE.spd*=.3;toast('Barre tombée ! Prends de l’élan (trot ou galop) pour sauter.')}}
    o.fl=lz})}
/* ---------- owning a horse, leaving it where you are ---------- */
SV.horses=SV.horses||[];const HPRICE=1500;const ownHorse=h=>CHEAT()||SV.horses.includes(h.id);
function dismountMenu(){const h=RIDE.h;$('snkT').textContent='Descendre de '+h.name;$('snkL').innerHTML=`<button data-d="stay">Descendre · ${h.name} reste ici<span>${ownHorse(h)?'':'club'}</span></button><button data-d="home">Descendre et renvoyer ${h.uni?'au Pré de la licorne':'à l’écurie'}<span></span></button>`;$('snkMenu').hidden=false}
addEventListener('load',()=>$('snkL').addEventListener('click',e=>{const b=e.target.closest('button[data-d]');if(!b||!RIDE.on)return;e.stopImmediatePropagation();const h=RIDE.h;$('snkMenu').hidden=true;dismount();h.stay=b.dataset.d==='stay';if(h.stay)toast(h.name+' t’attend ici.');else toast(h.uni?h.name+' s’envole vers le Pré de la licorne.':h.name+' rentre tranquillement à l’écurie.')},true));
/* ---------- riding ---------- */
function mount(h){if(aiming)setAim(false);act=null;useHold=null;RIDE.on=true;RIDE.h=h;RIDE.spd=0;RIDE.vy=0;RIDE.y=0;yaw=h.yaw;cy=yaw+PI;cd=Math.max(cd,4.8);cp=Math.max(cp,.34);toast(`En selle sur ${h.name} ! Pousse le joystick pour galoper`)}
function dismount(){const h=RIDE.h;RIDE.on=false;RIDE.h=null;if(CSO.on){CSO.on=false;$('gameHud').hidden=true;csoEnd()}const r=new V3(-Math.cos(h.yaw),0,Math.sin(h.yaw));pl.position.set(h.root.position.x+r.x*1.1,0,h.root.position.z+r.z*1.1);vy=0;cd=3.3}
/* gaits: walk (4 beats), trot (diagonal pairs), canter (3 beats + suspension), gallop (4 beats); jumps: take-off, bascule, landing */
const GAIT={walk:[PI*1.5,PI/2,PI,0],trot:[0,PI,PI,0],canter:[2.1,3.0,0,2.1],gallop:[2.2,2.9,0,.7]};
function horseAnim(h,dt,t){const s=h.spd,air=h.y>.01,mine=RIDE.h===h;h.ph+=dt*(s<.1?0:s<2.6?4.5+s:s<5.5?7+s*.6:7.6+s*.35);
  const kind=s<2.6?'walk':s<5.5?'trot':s<7.4?'canter':'gallop',gait=GAIT[kind],amp=s<.1?0:s<2.6?.35:s<5.5?.55:.75;
  h.land=Math.max(0,(h.land||0)-dt);if(h.wasAir&&!air)h.land=.35;h.wasAir=air;
  if(air){const vy=mine?RIDE.vy:h.vy||0,up=clamp(vy/4.5,-1,1);/* +1 take-off … 0 top … -1 landing */
    h.legs.forEach(l=>{if(l.sz>0){l.hip.rotation.x=up>.2?-1.25:up>-.4?-1.05:lerp(-.35,-1.05,clamp((up+1)/.6,0,1));l.kn.rotation.x=up>-.4?1.9:lerp(.15,1.9,clamp((up+1)/.6,0,1))}
      else{l.hip.rotation.x=up>.4?lerp(.35,.95,(up-.4)/.6):up>-.3?-.45:-.6;l.kn.rotation.x=up>.4?-.25:-1.25}});
    h.b.position.y=1.15;h.b.rotation.x=-up*.38;h.nk.rotation.x=.55+(up>0?-.1+(1-up)*.45:.4+up*.2)}
  else{const q0=h.ph;h.legs.forEach((l,i)=>{const q=q0+gait[i];const sw=Math.sin(q);
      if(kind==='canter'||kind==='gallop'){/* stance = leg sweeps back, swing = folded and reaching forward */
        l.hip.rotation.x=l.sz>0?-amp*(sw*.9+.15):amp*(sw*.85-.1);l.kn.rotation.x=l.sz>0?amp*1.9*Math.max(0,Math.cos(q+.6)):-amp*1.5*Math.max(0,Math.cos(q-.4))}
      else{l.hip.rotation.x=amp*sw;l.kn.rotation.x=(l.sz>0?1:-1)*amp*1.2*Math.max(0,Math.sin(q+1.2))}});
    const fast=kind==='canter'||kind==='gallop';
    h.b.position.y=1.15+(fast?.09*Math.max(0,Math.sin(h.ph+1.2))-.03:s>2.6?Math.abs(Math.sin(h.ph))*.05:0)-(h.land>0?Math.sin(h.land/.35*PI)*.1:0);
    h.b.rotation.x=fast?Math.sin(h.ph+.4)*.09:0;
    h.nk.rotation.x=.55+(fast?-Math.sin(h.ph+.4)*.16:s>.1?Math.sin(h.ph*2)*.06:Math.sin(t*.8)*.04)+(h.land>0?.2:0)}
  h.tl.rotation.x=.45+s*.09+Math.sin(t*2+h.ph)*.06+(air?.4:0);h.tl.rotation.z=Math.sin(t*1.3)*.15;if(s<.1)h.hd.rotation.y=Math.sin(t*.4+h.home.x)*.25}
function rideTick(dt,t,ix,iy,mag,running){const h=RIDE.h;let tgt=mag>.08?(running?8.5:mag>.5?4.6:2.2)*mag*SPEEDMUL:0;if(CSO.on&&CSO.readT>0){CSO.readT-=dt;tgt=Math.min(tgt,3.2)}RIDE.spd=lerp(RIDE.spd,tgt,Math.min(1,dt*(tgt>RIDE.spd?1.6:3)));
  if(mag>.08){const fx=-Math.sin(cy),fz=-Math.cos(cy),rx=Math.cos(cy),rz=-Math.sin(cy);const mx=fx*iy+rx*ix,mz=fz*iy+rz*ix,ty=Math.atan2(mx,mz);let d=ty-h.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));h.yaw+=clamp(d,-2.6*dt,2.6*dt);if(!drag)cy+=Math.atan2(Math.sin(h.yaw+PI-cy),Math.cos(h.yaw+PI-cy))*dt*1.2}
  const p=h.root.position;p.x+=Math.sin(h.yaw)*RIDE.spd*dt;p.z+=Math.cos(h.yaw)*RIDE.spd*dt;collide(p,.75,'out');const pr=Math.max(Math.abs(p.x),Math.abs(p.z));if(pr>BOUND){p.x=clamp(p.x,-BOUND,BOUND);p.z=clamp(p.z,-BOUND,BOUND)}
  RIDE.vy-=(RIDE.y>.01&&Math.abs(RIDE.vy)<2.2?8:12)*dt;RIDE.y=Math.max(0,RIDE.y+RIDE.vy*dt);if(RIDE.y===0){RIDE.vy=Math.max(0,RIDE.vy);RIDE.jump=0}p.y=RIDE.y;h.root.rotation.y=h.yaw;h.spd=RIDE.spd;h.y=RIDE.y;horseAnim(h,dt,t);
  h.sad.updateWorldMatrix(true,false);const sv=new V3(0,.16,0);h.sad.localToWorld(sv);pl.position.set(sv.x,sv.y-.95,sv.z);yaw=h.yaw;
  freeJump(dt,p);if(!ownHorse(h)&&(p.x<62||p.x>123||p.z<-18||p.z>70)){p.x=clamp(p.x,62,123);p.z=clamp(p.z,-18,70);if(!(RIDE.warn>t)){RIDE.warn=t+4;toast(h.name+' est un cheval du club : achète ton propre cheval pour te balader en ville !')}}
  csoTick(dt,t,p);if(RIDE.spd>5&&RIDE.y===0&&Math.random()<.5)PN.emit(p.x+rnd(-.3,.3),.05,p.z+rnd(-.3,.3),rnd(-.3,.3),.5,rnd(-.3,.3),{c:0xd8c8a0,s:.12,life:.6,gr:1})}
function ridePose(t){const h=RIDE.h,air=RIDE.y>.01;legs.forEach((l,i)=>{l.h.rotation.set(air?-1.45:-1.2,0,(i?1:-1)*.42);l.k.rotation.x=air?1.7:1.25});pel.rotation.x=0;sp.rotation.x=.12+(RIDE.spd>5?.25:0)+(air?.42:0);if(air)hg.rotation.x=-.3;
  arms.forEach(a=>{a.sh.rotation.set(air?-1.15:-.75,0,-a.s*.12);a.e.rotation.set(air?-.25:-.6,0,0)});body.position.y=.8+(air?.06:RIDE.spd>2.6?Math.abs(Math.sin(h.ph+(RIDE.spd>5.5?1.2:0)))*.05:0);return RIDE.spd>5||RIDE.y>.01?'happy':'normal'}
const _sv=new V3();function stableTick(dt,t){if(Math.abs(pl.position.x-AR.x)<40&&Math.abs(pl.position.z-AR.z)<40)OBS.forEach(o=>o.sec.forEach(q=>{q.sp.getWorldPosition(_sv);q.sp.visible=_sv.distanceTo(C.position)>4.2}));HORSES.forEach(h=>{if(RIDE.h===h)return;if(h.call){horseAnim(h,dt,t);return}if(h.stay){h.spd=lerp(h.spd,0,dt*3);h.root.position.y=0;horseAnim(h,dt,t);return}const p=h.root.position,d=Math.hypot(p.x-h.home.x,p.z-h.home.z);if(d>.3&&!CSO.on){const ty=Math.atan2(h.home.x-p.x,h.home.z-p.z);let dd=ty-h.yaw;dd=Math.atan2(Math.sin(dd),Math.cos(dd));h.yaw+=clamp(dd,-2*dt,2*dt);h.spd=lerp(h.spd,Math.min(1.8,d),dt*2);p.x+=Math.sin(h.yaw)*h.spd*dt;p.z+=Math.cos(h.yaw)*h.spd*dt}
  else{h.spd=lerp(h.spd,0,dt*3);let dd=(h.restYaw??PI)-h.yaw;dd=Math.atan2(Math.sin(dd),Math.cos(dd));h.yaw+=clamp(dd,-dt,dt)}p.y=0;h.root.rotation.y=h.yaw;horseAnim(h,dt,t)})}
CTXP.push(()=>{if(AREA!=='out'||aiming||ACCRO.on)return [];const out=[];
  if(RIDE.on){if(RIDE.spd<1.5)out.push({label:'Descendre',fn:dismountMenu,prio:4});const g=Math.hypot(pl.position.x-64,pl.position.z-AR.z)<6||(Math.abs(pl.position.x-AR.x)<AR.w/2&&Math.abs(pl.position.z-AR.z)<AR.d/2);if(g&&!CSO.on)out.push({label:'Parcours CSO',fn:csoStart,prio:8});if(CSO.on)out.push({label:'Arrêter le parcours',fn:()=>{CSO.on=false;$('gameHud').hidden=true;csoEnd()},prio:1});return out}
  const h=HORSES.find(q=>Math.hypot(pl.position.x-q.root.position.x,pl.position.z-q.root.position.z)<2);if(h){out.push({label:`Monter · ${h.name}`,fn:()=>{h.stay=false;mount(h)},prio:7});if(!ownHorse(h))out.push({label:`Acheter ${h.name} · ${HPRICE} pts`,prio:3,fn:()=>{if(SV.pts<HPRICE){toast('Il te faut '+HPRICE+' pts pour acheter '+h.name);return}addPts(-HPRICE);SV.horses.push(h.id);save();toast(h.name+' est à toi ! Tu peux te balader partout en ville avec.')}})}
  if(Math.hypot(pl.position.x-64,pl.position.z-AR.z)<4)out.push({label:'Parcours CSO',fn:()=>toast('Prends d’abord un cheval aux écuries (juste à côté)'),prio:2});return out});
/* ---------- chevaux solides, pas dans la piscine, pas à travers les habitants ; siffler son cheval ---------- */
{const last=new V3(),pushOut=(p,cx,cz,yw,hl,r)=>{/* capsule along the horse body */const fx=Math.sin(yw),fz=Math.cos(yw),dx=p.x-cx,dz=p.z-cz,a=clamp(dx*fx+dz*fz,-hl,hl),qx=cx+fx*a,qz=cz+fz*a,ex=p.x-qx,ez=p.z-qz,d=Math.hypot(ex,ez);if(d<r&&d>1e-5){p.x=qx+ex/d*r;p.z=qz+ez/d*r;return true}return false};
 VILLAGE.anim.push(t=>{
  if(RIDE.on&&RIDE.h){const p=RIDE.h.root.position;
    if(typeof inPool==='function'&&RIDE.y<1&&inPool(p.x,p.z)){p.x=last.x;p.z=last.z;RIDE.spd*=-.2;if(!(RIDE.pw>performance.now())){RIDE.pw=performance.now()+3000;toast('Les chevaux ne vont pas dans la piscine !')}}
    if(typeof NPCS!=='undefined')NPCS.forEach(o=>{const q=o.g.position,dx=p.x-q.x,dz=p.z-q.z,d=Math.hypot(dx,dz);if(d<1.15&&d>1e-5){p.x=q.x+dx/d*1.15;p.z=q.z+dz/d*1.15;RIDE.spd*=.6}});
    last.copy(p)}
  else if(AREA==='out')HORSES.forEach(h=>{const q=h.root.position;if(Math.abs(q.x-pl.position.x)>3||Math.abs(q.z-pl.position.z)>3)return;if(pl.position.y>1.3)return;pushOut(pl.position,q.x,q.z,h.yaw,.62,.62)});
  /* a whistled horse trots to you */
  /* J3 : le cheval sifflé sort de l'écurie par l'allée et les grandes portes, puis vient au trot / galop (animé dans stableTick) */
  const B=BARN,tg=new V3(),A0=AR.x-AR.w/2,A1=AR.x+AR.w/2,Z0=AR.z-AR.d/2,Z1=AR.z+AR.d/2;
  /* enclos avec leurs portes : o = point dehors, i = point dedans */
  const ENC=[{n:'barn',in:q=>q.x>B.x0-.3&&q.x<B.x1+.3&&q.z>B.z0&&q.z<B.z1,doors:[{o:[B.x0-3,B.zc],i:[B.x0+2.2,B.zc]},{o:[B.x1+3,B.zc],i:[B.x1-2.2,B.zc]}]},
    {n:'arena',in:q=>q.x>A0-.2&&q.x<A1+.2&&q.z>Z0-.2&&q.z<Z1+.2,doors:[{o:[A0-3,AR.z],i:[A0+3.5,AR.z]}]}];
  const encOf=q=>ENC.find(e=>e.in(q))||null,dd2=(a,b,c,d)=>Math.hypot(a-c,b-d);
  /* contourner les coins de l'écurie et de la carrière plutôt que de foncer dans le mur */
  const RECTS=[[B.x0-1.3,B.x1+1.3,B.z0-1.3,B.z1+1.3],[A0-1.3,A1+1.3,Z0-1.3,Z1+1.3]];
  const inR=(r,x,z)=>x>r[0]&&x<r[1]&&z>r[2]&&z<r[3];
  const hit=(r,ax,az,bx,bz)=>{const e=.06,x0=r[0]+e,x1=r[1]-e,z0=r[2]+e,z1=r[3]-e;let t0=0,t1=1;const dx=bx-ax,dz=bz-az;
    for(const [pp,qq] of [[-dx,ax-x0],[dx,x1-ax],[-dz,az-z0],[dz,z1-az]]){if(Math.abs(pp)<1e-9){if(qq<0)return false}else{const u=qq/pp;if(pp<0){if(u>t1)return false;if(u>t0)t0=u}else{if(u<t0)return false;if(u<t1)t1=u}}}return t0<t1};
  const corner=(ax,az,bx,bz)=>{for(const r of RECTS){if(inR(r,ax,az)||inR(r,bx,bz)||!hit(r,ax,az,bx,bz))continue;const C_=[[r[0],r[2]],[r[0],r[3]],[r[1],r[2]],[r[1],r[3]]];let best=null,bd=1e9;
      for(const c of C_){if(hit(r,ax,az,c[0],c[1]))continue;const L=dd2(ax,az,...c)+dd2(...c,bx,bz);if(L<bd){bd=L;best=c}}
      if(best)return [best[0]+(best[0]<(r[0]+r[1])/2?-.4:.4),best[1]+(best[1]<(r[2]+r[3])/2?-.4:.4)]}return null};
  const plan=(h,p)=>{const eh=encOf(p),ep=encOf(pl.position),W_=[];let cx=p.x,cz=p.z;
    const via=(e,out,tx,tz)=>{const dr=e.doors.slice().sort((a,b)=>(dd2(cx,cz,...(out?a.i:a.o))+dd2(...(out?a.o:a.i),tx,tz))-(dd2(cx,cz,...(out?b.i:b.o))+dd2(...(out?b.o:b.i),tx,tz)))[0];
      if(out){W_.push(dr.i,dr.o);[cx,cz]=dr.o}else{W_.push(dr.o,dr.i);[cx,cz]=dr.i}};
    if(eh&&eh===ep){if(eh.n==='barn'&&Math.abs(p.z-B.zc)>1.3&&Math.abs(pl.position.x-p.x)>1.6)W_.push([p.x,B.zc])}
    else{if(eh){if(eh.n==='barn'&&Math.abs(p.z-B.zc)>1.3)W_.push([p.x,B.zc]);const e2=ep?ep.doors[0].o:[pl.position.x,pl.position.z];via(eh,true,e2[0],e2[1])}if(ep)via(ep,false,pl.position.x,pl.position.z)}
    h.wp=W_;h.wk=(eh?eh.n:'-')+'/'+(ep?ep.n:'-')};
  const dt=clamp(t-(B.ct||t),0,.05);B.ct=t;
  HORSES.forEach(h=>{if(!h.call||RIDE.h===h)return;const p=h.root.position,d=Math.hypot(pl.position.x-p.x,pl.position.z-p.z);if(d<2.4||AREA!=='out'||(h.stuckTot>2.5&&d<6)){h.call=false;h.stay=true;h.spd=0;h.stuck=0;h.stuckTot=0;h.dodgeT=0;h.wp=null;return}
    /* AU8 : le cheval sifflé arrive en 5 s où qu'on soit : loin, il réapparaît à 7 m tout de suite (et encore si ce n'est pas fini au bout de 4,5 s) */if(h.callT&&(d>14||performance.now()-h.callT>4500)&&d>4){h.stuckTot=5.1;h.callT=d>14?h.callT:0}
    /* bloqué depuis trop longtemps (clôture, enclos…) : il réapparaît discrètement à quelques mètres derrière toi et finit au trot */
    if(h.stuckTot>5){const v=new V3(),ca=Math.atan2(C.position.x-pl.position.x,C.position.z-pl.position.z);let ok=false;
      for(let k=0;k<16&&!ok;k++){const a=ca+(k%2?1:-1)*Math.floor((k+1)/2)*.4,r=7;v.set(pl.position.x+Math.sin(a)*r,0,pl.position.z+Math.cos(a)*r);const w=v.clone();collide(w,.8,'out');if(w.distanceTo(v)<.02&&!encOf(v)&&!(typeof inPool==='function'&&inPool(v.x,v.z)))ok=true}
      if(ok){p.copy(v);h.yaw=Math.atan2(pl.position.x-v.x,pl.position.z-v.z);h.spd=2}h.stuckTot=0;h.wp=null;h.dodgeT=0}
    const eh=encOf(p),ep=encOf(pl.position),key=(eh?eh.n:'-')+'/'+(ep?ep.n:'-');if(!h.wp||h.wk!==key)plan(h,p);
    while(h.wp.length&&dd2(p.x,p.z,...h.wp[0])<1.1)h.wp.shift();
    if(h.wp.length)tg.set(h.wp[0][0],0,h.wp[0][1]);else tg.set(pl.position.x,0,pl.position.z);{const c=corner(p.x,p.z,tg.x,tg.z);if(c){h.wp.unshift(c);tg.set(c[0],0,c[1])}}
    /* aucun progrès vers le prochain point depuis 6 s (il longe une clôture…) : même secours */{const dT=dd2(p.x,p.z,tg.x,tg.z),tk=h.wp.length?h.wp[0].join(','):'joueur';if(h.tk!==tk){h.tk=tk;h.bestD=dT;h.noProg=0}if(dT<h.bestD-1){h.bestD=dT;h.noProg=0}else if((h.noProg=(h.noProg||0)+dt)>6){h.stuckTot=6;h.noProg=0;h.tk=null}}
    const slow=(eh&&eh.n==='barn')||(h.wp.length&&dd2(p.x,p.z,tg.x,tg.z)<4);
    let ty=Math.atan2(tg.x-p.x,tg.z-p.z);if(h.dodgeT>0){h.dodgeT-=dt;ty+=h.dodge*1.25}let dd=ty-h.yaw;dd=Math.atan2(Math.sin(dd),Math.cos(dd));const turn=slow?3.2:2.4;h.yaw+=clamp(dd,-turn*dt,turn*dt);
    const want=(slow?2.2:Math.min(7,Math.max(3,d*.8)))*(Math.abs(dd)>1.2?.35:1);h.spd=lerp(h.spd||0,want,Math.min(1,dt*2));
    const ox=p.x,oz=p.z;p.x+=Math.sin(h.yaw)*h.spd*dt;p.z+=Math.cos(h.yaw)*h.spd*dt;collide(p,.7,'out');
    /* coincé contre un obstacle : pas de côté vers le côté libre pendant un moment */const mv=Math.hypot(p.x-ox,p.z-oz);if(mv<h.spd*dt*.3&&h.spd>.5){h.stuck=(h.stuck||0)+dt;h.stuckTot=(h.stuckTot||0)+dt}else h.stuck=0;
    if(h.stuck>.35&&!(h.dodgeT>0)){const a0=Math.atan2(tg.x-p.x,tg.z-p.z);const fr=k=>{const a=a0+k*1.25;return !VILLAGE.free||VILLAGE.free(p.x+Math.sin(a)*1.8,p.z+Math.cos(a)*1.8,.6)};h.dodge=fr(1)&&!fr(-1)?1:fr(-1)&&!fr(1)?-1:-(h.dodge||-1);h.dodgeT=1.1;h.stuck=0}
    h.root.rotation.y=h.yaw;h.root.position.y=0})})}
{const b=document.createElement('button');b.dataset.m='siffler';b.textContent='Siffler mon cheval';$('moves').appendChild(b);
 const _sa=startAct;startAct=function(id){if(id!=='siffler'&&id!=='licorne')return _sa(id);const U_=id==='licorne'/* AO+ : licorne appelée à part */;if(RIDE.on){toast('Tu es déjà à cheval !');return}if(inRoom){toast('Sors d’abord de la maison');return}
   const hasH=HORSES.some(h=>!h.uni&&(SV.horses.includes(h.id)||h.stay)),kOk=h=>U_?!!h.uni:(!h.uni||!hasH),mine=HORSES.filter(h=>SV.horses.includes(h.id)&&kOk(h)),pick=(mine.length?mine:HORSES.filter(h=>h.stay&&kOk(h))).sort((a,b)=>a.root.position.distanceTo(pl.position)-b.root.position.distanceTo(pl.position))[0];
   if(!pick&&U_){toast('Tu n’as pas encore de licorne : adopte-en une aux écuries ou au Pré de la licorne !');return}if(!pick){toast('Achète ton propre cheval aux écuries (ou laisse un cheval du club quelque part) pour pouvoir le siffler !');return}
   if(!ownHorse(pick)&&Math.hypot(pick.root.position.x-AR.x,pick.root.position.z-AR.z)>60){toast(pick.name+' est un cheval du club : il ne quitte pas les écuries.');return}
   act={id:'salut',t:0,dur:1.2,fired:1};try{SFX.play('whistle')}catch(_){}pick.stay=false;pick.call=true;pick.callT=performance.now();pick.wp=null;pick.stuckTot=0;pick.dodgeT=0;pick.tk=null;pick.noProg=0;toast((U_?'🦄 ':'Fiouuu ! ')+pick.name+(U_?' arrive en volant !':' arrive au trot.'))}}
{const b=document.createElement('button');b.dataset.m='licorne';b.textContent='🦄 Appeler ma licorne';$('moves').appendChild(b)}
/* lancer un objet porté depuis le cheval */
{const _rp=ridePose;ridePose=function(t){const r=_rp(t);if(act&&act.id==='lancer'&&RIDE.h){const p=act.t/act.dur;ARM_R.sh.rotation.set(-1-1.8*Math.min(1,p/.4),0,-.2);ARM_R.e.rotation.set(-.5,0,0);
  if(p>=.42&&!act.fired){act.fired=1;if(carried)throwProp(new V3(Math.sin(RIDE.h.yaw),0,Math.cos(RIDE.h.yaw)),1.3)}}else if(carried){ARM_L.sh.rotation.set(-1.1,0,.2);ARM_L.e.rotation.set(-.4,0,0)}return r}}
/* ===== chevaux ↔ licornes : corne torsadée, petites ailes, paillettes ; une licorne saute plus haut ===== */
SV.unic=SV.unic||{};const UNIP=600;
function setUnicorn(h,on){if(h.uni){h.uni.forEach(o=>o.parent&&o.parent.remove(o));h.uni=null}if(!on)return;const parts=[];
  const hn=G(h.hd,[0,.17,.1],[.55,0,0]);parts.push(hn);const hm=T(0xffe6a0,{c2:0xffb8e8,spec:1});for(let k=0;k<6;k++)FM(new THREE.ConeGeometry(.045-k*.006,.09,10),hm,hn,[0,k*.055,0],[0,k*.9,0],.002);
  const wm=new THREE.MeshBasicMaterial({color:0xfff0fb,transparent:true,opacity:.85,side:THREE.DoubleSide});[-1,1].forEach(s=>{const sh=new THREE.Shape();sh.moveTo(0,0);sh.quadraticCurveTo(s*.35,.35,s*.75,.3);sh.quadraticCurveTo(s*.6,.1,s*.7,-.05);sh.quadraticCurveTo(s*.35,-.02,0,0);
    const w=new THREE.Mesh(new THREE.ShapeGeometry(sh),wm);const wg=G(h.b,[s*.28,.3,.1],[0,0,0]);wg.rotation.x=-PI/2;wg.add(w);wg.userData.s=s;parts.push(wg)});h.uni=parts}
HORSES.forEach(h=>{if(SV.unic[h.id])setUnicorn(h,true)});
VILLAGE.anim.push(t=>{HORSES.forEach(h=>{if(!h.uni)return;h.uni.forEach(o=>{if(o.userData.s)o.rotation.y=o.userData.s*(.15+Math.sin(t*((RIDE.h===h&&RIDE.y>.05)||h.y>.3?14:2))*.25)});
  const p=h.root.position;if(Math.random()<(RIDE.h===h&&Math.abs(RIDE.spd)>1?.6:.08))PA.emit(p.x+rnd(-.4,.4),p.y+rnd(.4,1.6),p.z+rnd(-.4,.4),0,.3,0,{c:hueC(Math.random()),s:.06,life:.9,h:1})})});
{const _dj=doJump;doJump=function(){_dj();if(RIDE.on&&RIDE.h&&RIDE.h.uni&&RIDE.vy>4)RIDE.vy*=1.35}}
CTXP.push(()=>{if(AREA!=='out'||RIDE.on||FRIDE.on)return [];const h=HORSES.find(q=>Math.hypot(pl.position.x-q.root.position.x,pl.position.z-q.root.position.z)<2.2);if(!h||!ownHorse(h)||h.ailee)return [];
  return [h.uni?{label:`${h.name} redevient un cheval`,prio:2,fn:()=>{SV.unic[h.id]=0;save();setUnicorn(h,false);toast(h.name+' est de nouveau un cheval.')}}
    :{label:`Faire évoluer ${h.name} en licorne (${UNIP} pts)`,prio:2,fn:()=>{if(!CHEATON()&&SV.pts<UNIP){toast('Il faut '+UNIP+' points');return}addPts(-UNIP);SV.unic[h.id]=1;save();setUnicorn(h,true);const p=h.root.position;PA.burst(p.x,1.6,p.z,80,2.5,{c:()=>hueC(Math.random()),s:.1,life:1.3,h:1});toast(h.name+' est devenu une licorne ! Elle saute plus haut et laisse des paillettes.')}}]});
/* performances : les chevaux très loin du joueur ne sont pas dessinés */
VILLAGE.anim.push(()=>{if(AREA!=='out')return;const px=pl.position.x,pz=pl.position.z;for(const h of HORSES){const p=h.root.position;h.root.visible=Math.abs(p.x-px)<75&&Math.abs(p.z-pz)<75}});

/* À cheval devant une porte : on descend automatiquement, le cheval attend dehors, puis on entre.
   Et sécurité : si on se retrouve dans un intérieur encore « en selle », on descend (sinon bloqué). */
{const _eh=enterHouse;enterHouse=function(h){if(RIDE.on&&RIDE.h){const hr=RIDE.h;if(CSO.on){CSO.on=false;$('gameHud').hidden=true;csoEnd()}RIDE.on=false;RIDE.h=null;hr.stay=true;hr.spd=0;$('snkMenu').hidden=true;cd=3.3;toast(hr.name+' t’attend dehors.')}return _eh(h)}}
VILLAGE.anim.push(()=>{if(RIDE.on&&RIDE.h&&(inRoom||AREA!=='out')){const hr=RIDE.h;RIDE.on=false;RIDE.h=null;hr.stay=true;hr.spd=0}});
/* J22 : donner un nom à son cheval (SV.hn[nom d'origine] ; h.id = nom d'origine, sert de clé aux sauvegardes) */
SV.hn=SV.hn||{};function horseNames(){HORSES.forEach(h=>h.name=SV.hn[h.id]||h.id)}horseNames();
function horseRename(h){askName('Nom de ton cheval','Choisis un nom pour '+h.name+' (16 lettres au plus).',h.name,h.id,v=>{if(!v||v===h.id)delete SV.hn[h.id];else SV.hn[h.id]=v;save();horseNames();toast(h.name===h.id?'Ton cheval reprend son nom : '+h.id:'Ton cheval s’appelle maintenant '+h.name+' !')})}
CTXP.push(()=>{if(AREA!=='out'||ACCRO.on)return [];if(RIDE.on&&RIDE.h)return ownHorse(RIDE.h)?[{label:'Donner un nom à '+RIDE.h.name,prio:1,fn:()=>horseRename(RIDE.h)}]:[];
  const h=HORSES.find(q=>Math.hypot(pl.position.x-q.root.position.x,pl.position.z-q.root.position.z)<2.2);if(!h||!ownHorse(h))return [];return [{label:'Donner un nom à '+h.name,prio:1.5,fn:()=>horseRename(h)}]});
