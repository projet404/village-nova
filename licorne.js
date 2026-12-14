'use strict';
/* ===== J15 : la licorne ailée « Arc-en-ciel » (blanche, crinière arc-en-ciel, grandes ailes à plumes) =====
   Elle vit au « Pré de la licorne » (x 106→122, z 74→88, au nord-est des écuries). On l'achète comme un cheval
   (HPRICE), puis on peut VOLER : sauter, puis sauter encore en l'air pour monter ; on plane doucement.
   Jeu de français « Les anneaux du ciel » : 3 anneaux de couleur dans le ciel, traverser celui de la bonne réponse.
   Chargé AVANT camping.js (le pré est réservé avec occ() avant la forêt). C'est un cheval de HORSES ajouté à la fin. */
const LIC={x0:106,x1:122,z0:74,z1:88,gx:114,h:null};
occ(LIC.x0-2,LIC.z0-2.5,LIC.x1+2,LIC.z1+2);
ZONEX.push((x,z)=>x>LIC.x0-1&&x<LIC.x1+1&&z>LIC.z0-1&&z<LIC.z1+1?'Pré de la licorne':null);
DESTX.push(()=>['Pré de la licorne',LIC.gx,LIC.z0-2,'#c86ad8']);
const RAINB=[0xff6b8a,0xffa64a,0xffe14a,0x7ae582,0x5ab8ff,0xb48cff];
/* ---------- le pré : herbe fleurie, clôture blanche, arc-en-ciel au-dessus du portail, nuages ---------- */
{const g=G(S),wood=PLAIN(0xfffaf2),cx=(LIC.x0+LIC.x1)/2,cz=(LIC.z0+LIC.z1)/2,W_=LIC.x1-LIC.x0,D_=LIC.z1-LIC.z0;
 const gr=new THREE.Mesh(new THREE.PlaneGeometry(W_,D_).rotateX(-PI/2),PLAIN(0xa8e890));gr.position.set(cx,.012,cz);gr.receiveShadow=true;g.add(gr);
 /* fleurs */const fc=[0xff8ac8,0xffffff,0xffe14a,0xb48cff,0x8ad8ff];for(let i=0;i<60;i++){const x=rnd(LIC.x0+.6,LIC.x1-.6),z=rnd(LIC.z0+.6,LIC.z1-.6);if(Math.abs(x-LIC.gx)<2.5&&z<LIC.z0+3)continue;
   FM(SPH(.07,6,4),PLAIN(fc[i%5]),g,[x,.18,z],null,0);FM(CYL(.012,.012,.18,4),PLAIN(0x4a9a3a),g,[x,.09,z],null,0)}
 /* clôture : poteaux + 2 lisses ; portail ouvert au sud (x gx±2) */
 const side=(ax,az,bx,bz)=>{const L=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.round(L/2)),ry=Math.atan2(bx-ax,bz-az);
   for(let i=0;i<=n;i++){const t=i/n;FM(CYL(.07,.08,1.1,8),wood,g,[ax+(bx-ax)*t,.55,az+(bz-az)*t],null,.006);FM(SPH(.08,8,6),wood,g,[ax+(bx-ax)*t,1.12,az+(bz-az)*t],null,0)}
   [.45,.85].forEach(y=>FM(rbox(.06,.1,L,.02,1),wood,g,[(ax+bx)/2,y,(az+bz)/2],[0,ry,0],.005));colBox((ax+bx)/2,(az+bz)/2,Math.abs(bx-ax)/2+.12,Math.abs(bz-az)/2+.12)};
 side(LIC.x0,LIC.z1,LIC.x1,LIC.z1);side(LIC.x0,LIC.z0,LIC.x0,LIC.z1);side(LIC.x1,LIC.z0,LIC.x1,LIC.z1);side(LIC.x0,LIC.z0,LIC.gx-2,LIC.z0);side(LIC.gx+2,LIC.z0,LIC.x1,LIC.z0);
 /* arc-en-ciel au-dessus du portail */RAINB.forEach((c,i)=>{const a=new THREE.Mesh(new THREE.TorusGeometry(2.9-i*.16,.085,8,40,PI),LIT(c));a.position.set(LIC.gx,.9,LIC.z0);g.add(a)});
 [-1,1].forEach(s=>{const cl=G(g,[LIC.gx+s*2.75,.95,LIC.z0]);[[0,0,0,.42],[s*.35,.1,0,.32],[-s*.3,.05,.1,.3],[0,.3,0,.3]].forEach(([x,y,z,r])=>FM(SPH(r,12,8),PLAIN(0xffffff),cl,[x,y,z],null,.006))});
 /* panneau */const sg=G(g,[LIC.gx-3.4,0,LIC.z0-.9]);[-.55,.55].forEach(x=>FM(CYL(.05,.05,1.5,6),wood,sg,[x,.75,0],null,.005));
 const pm=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.5),new THREE.MeshBasicMaterial({map:signTex('Pré de la licorne','#fff0fb','#b04fa0',512,160)}));pm.position.set(0,1.3,-.03);pm.rotation.y=PI;sg.add(pm);
 const pb=pm.clone();pb.position.z=.03;pb.rotation.y=0;sg.add(pb);
 /* abreuvoir + petits nuages qui flottent au-dessus du pré */FM(rbox(1.6,.45,.6,.06,2),PLAIN(0xc8a0e8),g,[LIC.x1-2,.23,LIC.z1-1.5],null,.006);colBox(LIC.x1-2,LIC.z1-1.5,.85,.35);
 const W2=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.4).rotateX(-PI/2),PLAIN(0x7ac8ff));W2.position.set(LIC.x1-2,.44,LIC.z1-1.5);g.add(W2);
 const clouds=[];for(let i=0;i<4;i++){const c=G(g,[rnd(LIC.x0+2,LIC.x1-2),rnd(6,9),rnd(LIC.z0+2,LIC.z1-2)]);for(let k=0;k<5;k++)FM(SPH(rnd(.6,1.1),12,8),PLAIN(0xffffff),c,[rnd(-1.2,1.2),rnd(-.2,.3),rnd(-.6,.6)],null,0);c.userData.p=Math.random()*9;clouds.push(c)}
 VILLAGE.anim.push(t=>{if(Math.abs(pl.position.x-cx)>90||Math.abs(pl.position.z-cz)>90)return;clouds.forEach(c=>{c.position.y+=Math.sin(t*.5+c.userData.p)*.004;c.rotation.y=t*.03+c.userData.p})});
 /* chemin : du portail jusqu'à l'allée devant l'écurie */
 pathLink([[LIC.gx,LIC.z0+.5],[LIC.gx,LIC.z0-5],[BARN.x1+3.2,BARN.zc+1.5],[BARN.x1+.4,BARN.zc]],2.4,gravelM)}
/* ---------- la licorne : un cheval blanc, crinière arc-en-ciel, corne dorée, grandes ailes à plumes ---------- */
{const h=buildHorse(0xffffff,0xff00fe,'Arc-en-ciel',0xfff4fb);LIC.h=h;h.ailee=true;
 /* crinière et queue arc-en-ciel : chaque mèche prend une couleur */const mm=h.tl.children.find(o=>o.isMesh).material;let k=0;
 h.root.traverse(o=>{if(o.isMesh&&o.material===mm){o.material=T(RAINB[k%6],{tint:0xb8a8d8,ds:true,c2:0xffffff});k++}});
 h.home.set(LIC.gx,0,(LIC.z0+LIC.z1)/2+1);h.restYaw=PI;h.root.position.copy(h.home);h.yaw=h.restYaw;h.root.rotation.y=h.yaw;HORSES.push(h)}
function licWings(h){const parts=[],hm=T(0xffe08a,{c2:0xfff6c0,spec:1});
  const hn=G(h.hd,[0,.17,.1],[.55,0,0]);parts.push(hn);for(let k=0;k<7;k++)FM(new THREE.ConeGeometry(.05-k*.006,.1,10),hm,hn,[0,k*.06,0],[0,k*.9,0],.002);
  const wm=T(0xffffff,{ds:true,c2:0xfff0fb,tint:0xc8b8e8});
  [-1,1].forEach(s=>{const wg=G(h.b,[s*.26,.34,.18]);wg.rotation.x=-PI/2;wg.userData.s=s;parts.push(wg);
    const sh=new THREE.Shape();sh.moveTo(0,0);sh.quadraticCurveTo(s*.7,.55,s*1.55,.55);sh.quadraticCurveTo(s*1.75,.45,s*1.6,.3);sh.quadraticCurveTo(s*1.1,.05,s*.9,-.25);sh.quadraticCurveTo(s*.45,-.2,0,-.05);
    M(new THREE.ShapeGeometry(sh,12),wm,wg,null,null,.006);
    /* grandes plumes (rémiges) aux pointes arc-en-ciel pâle */
    for(let i=0;i<7;i++){const t=i/6,f=new THREE.Shape(),L=.55+.35*Math.sin(t*PI*.9);f.moveTo(0,0);f.quadraticCurveTo(.09,L*.5,0,L);f.quadraticCurveTo(-.09,L*.5,0,0);
      const fg=G(wg,[s*(1.5-t*1.2),.35-t*.35,.002*i]);fg.rotation.z=s*(-2.2+t*.9);M(new THREE.ShapeGeometry(f,8),T(new THREE.Color(RAINB[i%6]).lerp(new THREE.Color(0xffffff),.55).getHex(),{ds:true}),fg,null,null,.004)}});
  return parts}
/* la licorne ailée garde toujours sa corne et ses grandes ailes (même si on choisit « redevient un cheval ») */
{const _su=setUnicorn;setUnicorn=function(h,on){if(!h.ailee)return _su(h,on);if(h.uni)h.uni.forEach(o=>o.parent&&o.parent.remove(o));h.uni=licWings(h)}}
setUnicorn(LIC.h,true);
/* toujours des licornes au pré : 2 autres licornes ailées y vivent (on ne les monte pas) ; quand tu pars avec Arc-en-ciel, elles restent */
LIC.herd=[[0xfff0fb,0xffb0e0],[0xf4f0ff,0x9ad8ff]].map(([coat,sock],k)=>{const h=buildHorse(coat,0xff00fe,'Licorne '+(k+1),sock);const mm=h.tl.children.find(o=>o.isMesh).material;let q=k*3;
  h.root.traverse(o=>{if(o.isMesh&&o.material===mm){o.material=T(RAINB[q%6],{tint:0xb8a8d8,ds:true,c2:0xffffff});q++}});h.uni=licWings(h);if(h.sad)h.sad.visible=false;
  h.home.set(LIC.x0+3+k*9,0,LIC.z1-3.5);h.root.position.copy(h.home);h.yaw=k?-2:2.2;h.root.rotation.y=h.yaw;h.tg=null;h.wait=2+k*3;return h});
VILLAGE.anim.push(t=>{const dt=clamp(t-(LIC.ht||t),0,.05);LIC.ht=t;if(!dt||Math.abs(pl.position.x-114)>120||Math.abs(pl.position.z-81)>120)return;
  LIC.herd.forEach(h=>{const p=h.root.position;if(h.wait>0){h.wait-=dt;h.spd=lerp(h.spd||0,0,dt*3)}
    else{if(!h.tg)h.tg={x:rnd(LIC.x0+2,LIC.x1-2),z:rnd(LIC.z0+3,LIC.z1-2)};const dx=h.tg.x-p.x,dz=h.tg.z-p.z,d=Math.hypot(dx,dz);
      if(d<.4){h.tg=null;h.wait=rnd(3,9)}else{let w=Math.atan2(dx,dz)-h.yaw;w=Math.atan2(Math.sin(w),Math.cos(w));h.yaw+=clamp(w,-1.2*dt,1.2*dt);h.spd=lerp(h.spd||0,1.3,dt*2);p.x+=Math.sin(h.yaw)*h.spd*dt;p.z+=Math.cos(h.yaw)*h.spd*dt}}
    h.root.rotation.y=h.yaw;h.y=0;horseAnim(h,dt,t)})});
/* on ne monte la licorne qu'une fois qu'elle est à toi (sinon elle resterait bloquée près des écuries) */
{const _m=mount;mount=function(h){if(h&&h.ailee&&!ownHorse(h)){toast(h.name+' est une licorne ailée : achète-la d’abord pour voler avec elle !');return}return _m.apply(this,arguments)}}
/* ---------- voler : sauter en l'air = battre des ailes ; on plane ; au-dessus de 5 m, plus d'obstacles ---------- */
const LICMAX=48;
{const _dj=doJump;doJump=function(){if(RIDE.on&&RIDE.h&&RIDE.h.ailee&&RIDE.y>.15&&!FAIRLOCK){RIDE.vy=clamp(Math.max(RIDE.vy,0)+4.4,0,7.5);
    const p=RIDE.h.root.position;PA.burst(p.x,p.y+1.2,p.z,14,1.4,{c:()=>hueC(Math.random()),s:.07,life:.7,h:1});return}return _dj.apply(this,arguments)}}
{const _rt=rideTick,sv=new V3();rideTick=function(dt,t,ix,iy,mag,running){const h=RIDE.h;if(!h||!h.ailee)return _rt.apply(this,arguments);
  const p=h.root.position,ox=p.x,oz=p.z,wasHigh=RIDE.y>5;_rt.apply(this,arguments);
  if(RIDE.y>.3){/* on plane : la gravité est presque annulée, la chute est lente */RIDE.vy+=(Math.abs(RIDE.vy)<2.2?8:12)*dt*.86;if(RIDE.vy<-3.2)RIDE.vy=-3.2;if(RIDE.y>LICMAX&&RIDE.vy>0)RIDE.vy=0;
    /* plus rapide en vol, et plus d'obstacles en hauteur */const k=3.4;/* Z2 : 2× plus vite (1,7 → 3,4) */let nx=ox+Math.sin(h.yaw)*RIDE.spd*dt*k,nz=oz+Math.cos(h.yaw)*RIDE.spd*dt*k;
    if(wasHigh||RIDE.y>5){nx=clamp(nx,-BOUND,BOUND);nz=clamp(nz,-BOUND,BOUND);p.x=nx;p.z=nz}else{p.x+=Math.sin(h.yaw)*RIDE.spd*dt*(k-1);p.z+=Math.cos(h.yaw)*RIDE.spd*dt*(k-1);collide(p,.75,'out')}
    h.sad.updateWorldMatrix(true,false);sv.set(0,.16,0);h.sad.localToWorld(sv);pl.position.set(sv.x,sv.y-.95,sv.z);
    if(!LIC.told){LIC.told=1;toast('Tu voles ! Saute encore pour monter, lâche pour planer.')}}}}
CTXP.push(()=>{if(AREA!=='out'||!RIDE.on||!RIDE.h||!RIDE.h.ailee)return [];return SKY.on?[{label:'Arrêter les anneaux du ciel',prio:1,air:1,fn:skyStop}]:[{label:'Jeu des anneaux du ciel',prio:6,air:1,fn:skyStart}]});
/* ---------- jeu de français : « Les anneaux du ciel » (5e) ---------- */
const QSKY=[
 ['Pégase ___ (s’envoler, passé simple) vers l’Olympe.','s’envola',['s’envolait','s’envolat']],['Demain, nous ___ (voler, futur) au-dessus des nuages.','volerons',['volerions','volons']],
 ['Il faut que la licorne ___ (être, subjonctif) libre.','soit',['est','sera']],['Les étoiles que j’ai ___ (voir) brillaient.','vues',['vu','vus']],
 ['Les oiseaux se sont ___ (envoler).','envolés',['envolé','envoler']],['Autrefois, les héros ___ (croire, imparfait) aux licornes.','croyaient',['croyèrent','croiaient']],
 ['Classe grammaticale de « haut » dans « voler haut » :','adverbe',['adjectif','nom']],['Classe de « au-dessus de » :','préposition',['adverbe','conjonction']],
 ['Fonction de « les nuages » dans « Elle traverse les nuages » :','COD',['COI','sujet']],['« Le ciel pleure » est une :','personnification',['comparaison','hyperbole']],
 ['« Ses ailes sont des voiles » est une :','métaphore',['comparaison','antithèse']],['Qui dompte le cheval ailé Pégase ?','Bellérophon',['Ulysse','Thésée']],
 ['Synonyme de « s’envoler » :','décoller',['atterrir','plonger']],['Antonyme de « monter » :','descendre',['grimper','s’élever']],
 ['Pluriel de « un ciel » (au sens du paysage) :','des cieux',['des ciels','des cielx']],['Pluriel de « un oiseau » :','des oiseaux',['des oiseaus','des oiseaux.']],
 ['« Ses » ou « ces » : « La licorne déploie ___ ailes. »','ses',['ces','c’est']],['« A » ou « à » : « Elle vole ___ toute vitesse. »','à',['a','as']],
 ['Mot de la même famille que « air » :','aérien',['aimer','aire']],['Préfixe qui veut dire « au-dessus » dans « survoler » :','sur-',['-voler','vol-']],
 ['« Il faut que nous ___ (partir) avant la nuit. »','partions',['partons','partirions']],['Passé composé de « s’envoler », elles :','elles se sont envolées',['elles ont envolé','elles se sont envolé']],
 ['Une histoire avec des licornes et des fées est un récit…','merveilleux',['policier','historique']],['Accord : « Des licornes ___ » (blanc)','blanches',['blancs','blanche']],
 ['Homophone : « Le vent ___ fort. » (souffler, présent)','souffle',['souffles','soufflent']],['Infinitif de « nous volions » :','voler',['volir','volionner']]];
const SKY={on:false,q:null,qi:0,list:[],hearts:3,earned:0,streak:0,rings:[],wait:0,row:null};
function skyClear(){SKY.rings.forEach(r=>freeObj(r.g));SKY.rings=[];SKY.row=null}
/* 3 anneaux alignés devant la licorne, en hauteur ; k=0 à gauche vu du joueur, k=2 à droite (comme les bulles du haut) */
function skySpawn(opts){skyClear();const h=RIDE.h,p=h.root.position,y=h.yaw,fx=Math.sin(y),fz=Math.cos(y),rx=-Math.cos(y),rz=Math.sin(y);
  const H=clamp(RIDE.y+3,9,LICMAX-4),cx=clamp(p.x+fx*30,-BOUND+8,BOUND-8),cz=clamp(p.z+fz*30,-BOUND+8,BOUND-8);SKY.row={cx,cz,H};
  opts.forEach((w,k)=>{const s=k-1,x=cx+rx*s*9,z=cz+rz*s*9,col=OPTC[k],c=parseInt(col.slice(1),16),g=G(S,[x,H,z]);g.rotation.y=y;
    const ring=new THREE.Mesh(new THREE.TorusGeometry(3,.32,12,40),LIT(c));g.add(ring);const ring2=new THREE.Mesh(new THREE.TorusGeometry(3.38,.07,6,40),LIT(0xffffff));g.add(ring2);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tagTex(w,col),depthTest:false}));sp.scale.set(6,2.5,1);sp.position.y=4.8;sp.renderOrder=11;g.add(sp);
    SKY.rings.push({g,x,z,y:H,w,ok:w===SKY.q[1],ph:Math.random()*9})});skyHud()}
function skyNext(){skyClear();if(SKY.hearts<=0||SKY.qi>=SKY.list.length){skyEnd();return}const q=SKY.q=SKY.list[SKY.qi++];skySpawn(fshuffle([q[1],...q[2]]))}
function skyHud(){const q=SKY.q;$('ghT').textContent='Les anneaux du ciel · vole à travers la bonne réponse';$('ghP').innerHTML=q?`<b style="background:#9a5cff">${esc(q[0].replace('___','……'))}</b>`:'';
  $('ghS').innerHTML='<i class="h"></i>'.repeat(SKY.hearts)+'<i class="h off"></i>'.repeat(3-SKY.hearts)+`<span>Question ${SKY.qi}/${SKY.list.length}</span><span style="color:#ffd84a">+${SKY.earned} pts</span>`;
  $('ghO').innerHTML=SKY.rings.map((r,k)=>`<span class="opt" style="--c:${OPTC[k]}">${esc(r.w)}</span>`).join('')}
function skyStart(){if(!RIDE.on||!RIDE.h||!RIDE.h.ailee)return;SKY.on=true;SKY.qi=0;SKY.hearts=3;SKY.earned=0;SKY.streak=0;SKY.wait=0;SKY.list=fshuffle(QSKY).slice(0,8);
  $('gameHud').hidden=false;$('gameHud').dataset.k='ciel';skyNext();toast(RIDE.y<3?'Envole-toi (saute, puis saute encore) et traverse l’anneau de la bonne réponse !':'Traverse l’anneau de la bonne réponse !')}
function skyStop(){SKY.on=false;skyClear();$('gameHud').hidden=true}
function skyEnd(){const e=SKY.earned,h=SKY.hearts,n=SKY.qi;skyStop();gameEnd(h>0?'Bravo, cavalier du ciel !':'Plus de vies !',`${n} question(s) · +${e} pts`,()=>{if(RIDE.on&&RIDE.h&&RIDE.h.ailee)skyStart()})}
VILLAGE.anim.push(t=>{if(!SKY.on)return;if(!RIDE.on||!RIDE.h||!RIDE.h.ailee||AREA!=='out'){skyStop();return}const dt=clamp(t-(SKY.t||t),0,.05);SKY.t=t;
  SKY.rings.forEach(r=>{r.g.position.y=r.y+Math.sin(t*1.3+r.ph)*.25;r.g.children[0].rotation.z=t*.6});
  if(SKY.wait>0){SKY.wait-=dt;if(SKY.wait<=0)skyNext();return}
  const h=RIDE.h,hp=h.root.position,hy=hp.y+1.3;
  for(const r of SKY.rings){const d=Math.hypot(hp.x-r.x,hy-r.g.position.y,hp.z-r.z);if(d<3.1){
    if(r.ok){SKY.streak++;const pts=20+Math.min(4,SKY.streak-1)*5;SKY.earned+=pts;addPts(pts);popText('+'+pts,new V3(r.x,r.y+2,r.z));PA.burst(r.x,r.y,r.z,70,3,{c:()=>hueC(Math.random()),s:.12,life:1.2,h:1});toast('Bonne réponse !')}
    else{SKY.hearts--;SKY.streak=0;PA.burst(r.x,r.y,r.z,30,2,{c:0xdddddd,s:.14,life:.9,h:0});toast(`Raté : il fallait « ${SKY.q[1]} »`)}
    SKY.wait=1.3;skyClear();skyHud();return}}
  /* anneaux dépassés ou trop loin : ils reviennent devant (même question, même ordre) */
  const R=SKY.row;if(R){const ahead=(R.cx-hp.x)*Math.sin(h.yaw)+(R.cz-hp.z)*Math.cos(h.yaw),far=Math.hypot(R.cx-hp.x,R.cz-hp.z);
    if(far>75||(ahead<-12&&far>18)){skySpawn(SKY.rings.map(r=>r.w));toast('Les anneaux se sont replacés devant toi !')}}});
{const _d=dismount;dismount=function(){if(SKY.on)skyStop();return _d.apply(this,arguments)}}
/* ===== AO4 : licornes et chevaux bien séparés =====
   Un cheval devenu licorne (SV.unic) habite au Pré de la licorne (plus dans son box de l'écurie) ; redevenu cheval, il retourne à son box.
   Une licorne renvoyée (ou qui rentre seule) S'ENVOLE jusqu'au pré au lieu de marcher tout droit à travers la ville. */
const LICSPOT=[];[77,80.5,84].forEach(z=>[108,110.5,117.5,120].forEach(x=>LICSPOT.push([x,z])));LICSPOT.push([108,86.5],[111,86.5],[116.5,86.5]);
{const _su=setUnicorn;setUnicorn=function(h,on){_su(h,on);if(h.ailee)return;
  if(on){if(!h.home0){h.home0=h.home.clone();h.rest0=h.restYaw}
    if(h.licK==null){const used=new Set(HORSES.filter(q=>q!==h&&q.licK!=null).map(q=>q.licK));let k=0;while(used.has(k))k++;h.licK=k}
    const s=LICSPOT[h.licK%LICSPOT.length];h.home.set(s[0],0,s[1]);h.restYaw=PI}
  else if(h.home0){h.home.copy(h.home0);h.restYaw=h.rest0;h.licK=null}}}
/* au lancement : les licornes déjà évoluées sont directement au pré */
HORSES.forEach(h=>{if(!h.uni||h.ailee)return;const atHome=Math.hypot(h.root.position.x-h.home.x,h.root.position.z-h.home.z)<.5;setUnicorn(h,true);
  if(atHome){h.root.position.copy(h.home);h.yaw=h.restYaw;h.root.rotation.y=h.yaw}});
/* vol de retour : décolle, vole à ~14 m au-dessus de tout, redescend doucement sur sa place du pré */
function licFlyHome(h,dt,t){const p=h.root.position,dx=h.home.x-p.x,dz=h.home.z-p.z,d=Math.hypot(dx,dz);
  if(d>.05){let w=Math.atan2(dx,dz)-h.yaw;w=Math.atan2(Math.sin(w),Math.cos(w));h.yaw+=clamp(w,-2.5*dt,2.5*dt)}
  const want=p.y<1.5&&d>6?1.5:Math.min(9,d*1.1+.4);h.spd=lerp(h.spd||0,want,Math.min(1,dt*2));
  if(d>.01){const st=Math.min(d,h.spd*dt);p.x+=dx/d*st;p.z+=dz/d*st}
  const top=d>16?14:d*.85,vy=clamp((top-p.y)*1.6,-3,4);p.y=Math.max(0,p.y+vy*dt);h.vy=vy;h.y=p.y;
  if(d<.06&&p.y<.04){h.fh=0;p.y=0;h.y=0;h.vy=0;h.spd=0}
  h.root.rotation.y=h.yaw;horseAnim(h,dt,t);
  if(p.y>.6&&h.root.visible&&Math.random()<.45)PA.emit(p.x+rnd(-.5,.5),p.y+rnd(.6,1.4),p.z+rnd(-.5,.5),0,-.2,0,{c:hueC(Math.random()),s:.07,life:1,h:1})}
{const _st=stableTick;stableTick=function(dt,t){const fl=[];
  HORSES.forEach((h,i)=>{if(!h.uni||RIDE.h===h)return;if(h.call||h.stay||CSO.on){h.fh=0;return}
    const p=h.root.position;if(!h.fh&&(Math.hypot(h.home.x-p.x,h.home.z-p.z)>6||p.y>.05))h.fh=1;if(h.fh)fl.push([i,h])});
  for(let k=fl.length-1;k>=0;k--)HORSES.splice(fl[k][0],1);/* l'écurie ne s'en occupe pas pendant le vol */
  try{_st(dt,t)}finally{fl.forEach(([i,h])=>HORSES.splice(i,0,h))}
  fl.forEach(([,h])=>licFlyHome(h,dt,t))}}
/* ===== AO1 : le compagnon Licorne (PETS) prend le joli modèle des licornes du pré =====
   Poulain (petit, grosse tête, sans corne) → Licorne (corne dorée) → Alicorne (corne + grandes ailes à plumes, elle vole). */
const LICPI=PETS.findIndex(p=>p.n==='Licorne');
{const _b=buildPetModel;buildPetModel=function(i,st){if(i!==LICPI)return _b(i,st);
  const C=[[0xfff8fc,0xffd8ec],[0xfff0fb,0xffb0e0],[0xf6f0ff,0xc8b0ff]][st],h=buildHorse(C[0],0xff00fe,'Licorne',C[1]);S.remove(h.root);
  const mm=h.tl.children.find(o=>o.isMesh).material;let q=st*2;h.root.traverse(o=>{if(o.isMesh&&o.material===mm){o.material=T(RAINB[q%6],{tint:0xb8a8d8,ds:true,c2:0xffffff});q++}});
  /* ni selle ni bride : c'est un compagnon libre */h.sad.parent.remove(h.sad);const rm=[];h.hd.traverse(o=>{if(o.isMesh&&!o.userData.ol&&o.material&&o.material.color&&[0x5a3a2a,0xd8dde6].includes(o.material.color.getHex()))rm.push(o)});rm.forEach(o=>o.parent&&o.parent.remove(o));
  if(st===0){h.hd.scale.multiplyScalar(1.22);h.nk.scale.set(1,.88,1)}/* poulain : grosse tête, cou plus court */
  const m=h.root;m.position.set(0,0,0);m.updateMatrixWorld(true);const bb=new THREE.Box3();m.traverse(o=>{if(o.isMesh&&!o.userData.ol)bb.expandByObject(o)});
  const H=[.8,1.1,1.3][st],sz=bb.getSize(new V3()),s=H/Math.max(.01,sz.y);
  let wings=[];if(st>0){const parts=licWings(h);wings=parts.filter(o=>o.userData.s);if(st===1){wings.forEach(o=>o.parent.remove(o));wings=[]}}
  const root=G(null),sk=G(root),bd=G(sk);m.scale.setScalar(s);m.position.set(-(bb.min.x+sz.x/2)*s,-bb.min.y*s,-(bb.min.z+sz.z/2)*s);bd.add(m);
  const P={D:Object.assign({},PETS[i],st===2?ADULT[i]:st===0?BABY[i]:{}),idx:i,form:FORMS[i][st],st,root,sk,legs:[],wings:[],ears:[],phase:0,spd:0,yaw:0,trick:0,y:0,vy:0,
    sway:new THREE.Vector2(),swv:new THREE.Vector2(),fx:[],drawFace(){},glb:{anim:{}},acts:{},model:m,head:h.hd,horse:h};
  /* AS7 : l'alicorne marche quand on marche et vole quand on vole (copie d'un copain : elle vole si elle est en l'air) */
  /* AU1 : aloftNow → flyCan → flyGear relit pet.fly : sans garde, boucle sans fin (« Maximum call stack », jeu figé).
     Pendant cette relecture, l'alicorne répond « oui » (elle donne le pouvoir de voler). */
  let flyIn=0;Object.defineProperty(P,'fly',{get(){if(st!==2)return false;if(typeof pet!=='undefined'&&P===pet){if(flyIn)return true;flyIn=1;try{return typeof aloftNow==='function'&&aloftNow()}finally{flyIn=0}}return P.y>1.2},set(){}});
  P.anim=(dt,t,P_,happy)=>{h.spd=P_.spd/s*.85;h.y=P_.fly?1:0;h.vy=0;horseAnim(h,dt,t);
    bd.position.y=happy&&P_.spd<.25?Math.abs(Math.sin(t*7))*.12:0;bd.rotation.y=happy&&P_.spd<.25?Math.sin(t*5)*.2:0;
    wings.forEach(o=>o.rotation.y=o.userData.s*(.15+Math.sin(t*(P_.fly?(P_.spd>.3?12:7):2))*.3));
    if(st&&P_.root.parent&&Math.random()<(P_.spd>.5?.35:.06)){const v=P_.root.position;PA.emit(v.x+rnd(-.3,.3),v.y+rnd(.2,1)*H,v.z+rnd(-.3,.3),0,.25,0,{c:hueC(Math.random()),s:.05,life:.8,h:1})}};
  return P}}
/* le compagnon sauvegardé a été créé avant ce fichier (shop.js) : on le refait avec le nouveau modèle, une fois tout le décor chargé
   (pas tout de suite : camping.js fige tout ce qui est ajouté à la scène après lac.js) */
{let done=0;VILLAGE.anim.push(()=>{if(done||typeof planGo!=='function')return;done=1;if(pet&&pet.idx===LICPI&&!pet.horse)buildPet(LICPI,pet.st,pet.root.position.clone())})}
