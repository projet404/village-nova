'use strict';
/* ===== fusion avec le compagnon (payante) : le personnage prend les aptitudes de son animal jusqu’à « Défusionner » ===== */
const FUS={on:false,until:0,ab:null,wings:null};const FUSP=120;
const FUSAB={'Chat':{j:1.9,t:'saute très haut'},'Chien':{s:1.6,t:'court vite'},'Renard':{s:1.8,t:'file comme le vent'},'Lapin':{j:2.3,t:'bondit comme un lapin'},'Panda':{s:1.25,j:1.4,t:'devient costaud et agile'},
 'Hibou':{fly:1,t:'vole en silence',c:0xc8a070},'Dragon':{fly:1,fire:1,t:'vole et crache des étincelles',c:0xff6a2a},'Licorne':{fly:1,rainbow:1,s:1.3,t:'vole sur un arc-en-ciel',c:0xff9ad8},'Phénix':{fly:1,fire:1,t:'vole dans les flammes',c:0xff8a2a},
 'Kitsune céleste':{s:1.6,j:1.6,t:'devient rapide et magique'},'Shiba':{s:1.7,t:'court vite'},'Husky':{s:1.9,t:'court comme un traîneau'},'Carlin':{j:1.5,s:1.2,t:'rebondit partout'},'Grenouille':{j:2.5,t:'fait des bonds géants'},'Faon':{s:1.7,j:1.5,t:'court et saute avec grâce'},'Dragonnet volant':{fly:1,fire:1,t:'vole et crache des étincelles',c:0xff6a2a}};
EFFN.fusion='Fusion';
{const mv=$('moves');const b=document.createElement('button');b.dataset.f='1';b.textContent='Fusion (compagnon)';mv.appendChild(b);
 b.addEventListener('click',e=>{e.stopPropagation();mv.hidden=true;$('movesBtn').setAttribute('aria-expanded','false');fuseStart()})}
function fuseStart(){const pi_=FUS.pickI!=null&&PETS[FUS.pickI]?FUS.pickI:pet?pet.idx:-1;if(pi_<0){toast('Il te faut un compagnon pour fusionner (adopte-en un au Village des compagnons)');return}if(FUS.on){toast('Déjà en fusion !');return}if(FRIDE.on||RIDE.on||FGM.st){toast('Termine d’abord ce que tu fais');return}
  const name=PETS[pi_].n,ab=FUSAB[name]||{s:1.4,j:1.4,t:'devient plus fort'};if(!CHEAT()&&!FUS.free){if(SV.pts<FUSP){toast('La fusion coûte '+FUSP+' pts');return}addPts(-FUSP)}
  FUS.on=true;FUS.ab=ab;FUS.name=name;FUS.idx=pi_;SV.fus=pi_;FUS.until=1e10;EFF.fusion=FUS.until;const v=(pet?pet.root.position:pl.position).clone();
  for(let i=0;i<40;i++){const a=Math.random()*TAU;PA.emit(v.x,v.y+.4,v.z,Math.cos(a)*2,rnd(1,3),Math.sin(a)*2,{c:hueC(Math.random()),s:.1,life:1,h:1,dr:1.5})}
  /* X5 : le compagnon reste visible et continue de nous suivre pendant la fusion */act={id:'salut',t:0,dur:1.2,fired:1};
  if(ab.fly){const g=G(sp,[0,.32,-.14]);FUS.wings=g;const m=new THREE.MeshBasicMaterial({color:ab.c||0xffffff,transparent:true,opacity:.75,side:THREE.DoubleSide});
    [-1,1].forEach(s=>{const sh=new THREE.Shape();sh.moveTo(0,0);sh.quadraticCurveTo(s*.5,.35,s*.75,.1);sh.quadraticCurveTo(s*.55,-.05,s*.6,-.3);sh.quadraticCurveTo(s*.3,-.15,0,0);const w=new THREE.Mesh(new THREE.ShapeGeometry(sh),m);w.userData.s=s;g.add(w)})}
  toast(`Fusion avec ${name} ! Nova ${ab.t}.${ab.fly?' Touche « Saut » en l’air pour battre des ailes.':''} Pour redevenir toi-même : « Défusionner ».`)}
function fuseEnd(){FUS.on=false;EFF.fusion=0;SV.fus=-1;if(FUS.wings){FUS.wings.parent.remove(FUS.wings);FUS.wings=null}if(pet){pet.root.visible=true;pet.root.position.set(pl.position.x+.8,0,pl.position.z)}toast('Fin de la fusion : ton compagnon reprend sa forme.')}
{const _e=effTick;effTick=function(t){_e(t);if(!FUS.on)return;const ab=FUS.ab;SPEEDMUL*=ab.s||1;JUMPMUL*=ab.j||1;if(performance.now()/1000>FUS.until)fuseEnd()}}
{const _j=doJump;doJump=function(){if(FUS.on&&FUS.ab.fly&&!FAIRLOCK&&!RIDE.on&&!SWIM.on&&pl.position.y>groundNow+.05){vy=Math.max(vy,4.2);FUS.flap=1;return}_j()}}
VILLAGE.anim.push(t=>{if(!FUS.on)return;const ab=FUS.ab,v=pl.position;const air=v.y>groundNow+.05;
  /* U4 : le vol (hauteur stable) est géré par vol.js */
  if(FUS.wings){FUS.flap=Math.max(0,(FUS.flap||0)-.05);const f=air?Math.sin(t*(FUS.flap>0?22:9))*.6:Math.sin(t*2)*.15;FUS.wings.children.forEach(w=>{w.rotation.y=w.userData.s*(.3+f)})}
  if(Math.random()<.5)PA.emit(v.x+rnd(-.4,.4),v.y+rnd(.2,1.7),v.z+rnd(-.4,.4),0,.3,0,{c:ab.rainbow?hueC(t*.5+Math.random()*.2):ab.c||hueC(Math.random()),s:.06,life:.8,h:1});
  if(ab.fire&&air&&Math.random()<.6)PA.emit(v.x,v.y+.6,v.z,rnd(-.3,.3),-.5,rnd(-.3,.3),{c:Math.random()<.5?0xff5a1a:0xffd23a,s:.09,life:.5,gr:-.5})});
/* ===== vraie transformation manga mi-humain mi-animal : oreilles, queue(s), cornes, plumes… aux couleurs du compagnon ; et « Défusionner » ===== */
const FUSLOOK={'Chat':['cat','cat'],'Chien':['dog','curl'],'Renard':['fox','fox'],'Lapin':['bunny','pom'],'Panda':['round','stub'],'Hibou':['tuft','feather'],'Dragon':['horns','dragon'],'Licorne':['horn','mane'],'Phénix':['crest','flame'],
 'Kitsune céleste':['fox','fox3'],'Shiba':['dog','curl'],'Husky':['fox','fox'],'Carlin':['dog','curl'],'Grenouille':['frog',''],'Faon':['deer','pom'],'Dragonnet volant':['horns','dragon'],
 'Mouton':['sheep','pom'],'Vache':['cow','tuft'],'Poney':['horse','mane'],'Canard':['crest','feather'],'Cygne':['crest','feather']};
const FUSCOL={'Shiba':[0xe8a35c,0xfff6ea],'Husky':[0x8a96b0,0xffffff],'Carlin':[0xd8b890,0x3a2a2a],'Grenouille':[0x6ac04a,0xe8f8b0],'Faon':[0xc8864a,0xfff6ea],'Dragonnet volant':[0xe2502a,0xffd23a],
 'Mouton':[0xfffaf2,0x2a2733],'Vache':[0xfffaf2,0x2a2733],'Poney':[0xd8a070,0xfff6ea],'Canard':[0x2f8a5a,0xffffff],'Cygne':[0xfffdf6,0xff8a2a],'Lapin':[0xfbf7f4,0xffb7c9]};
function fuseLook(name){const lk=FUSLOOK[name]||['cat','cat'],D=PETS.find(p=>p.n===name)||{},cc=FUSCOL[name]||[D.fur||0xc8a070,D.belly||0xffffff];const furM=T(cc[0],{tint:0x8a7ab8,bias:.15}),inM=T(cc[1],{tint:0xd8a8b8,bias:.2});
  const parts=[],add=o=>{parts.push(o);return o};const H=AN.head,HP=AN.hips;
  const ear=(s,len,w,tiltZ,tiltX,inner,m=furM,y=-.035,z=-.01)=>{const e=add(G(H,[s*.072,y,z],[tiltX,0,s*tiltZ]));const c=M(new THREE.ConeGeometry(w,len,10),m,e,[0,len/2,0],null,.003);c.scale.z=.45;if(inner){const i=M(new THREE.ConeGeometry(w*.6,len*.75,8),inM,e,[0,len*.42,.012],null,0);i.scale.z=.3}return e};
  const e0=lk[0];
  if(e0==='cat')[-1,1].forEach(s=>ear(s,.09,.045,-.35,-.1,1));
  else if(e0==='fox')[-1,1].forEach(s=>ear(s,.13,.05,-.32,-.12,1));
  else if(e0==='dog')[-1,1].forEach(s=>{const e=ear(s,.11,.045,-1.9,0,0);e.position.y=-.05});
  else if(e0==='bunny')[-1,1].forEach(s=>{const e=ear(s,.2,.04,-.18,-.15,1);e.position.x=s*.045});
  else if(e0==='round'){[-1,1].forEach(s=>{const e=add(G(H,[s*.07,-.03,-.02]));M(SPH(.04,12,10),T(0x2a2733),e,null,null,.003).scale.z=.5})}
  else if(e0==='deer'){[-1,1].forEach(s=>{const e=ear(s,.08,.035,-1.1,0,1);const a=add(G(H,[s*.035,-.005,-.02],[0,0,s*-.3]));M(CYL(.008,.012,.12,6),T(0xe8d8b8),a,[0,.06,0],null,.002);M(CYL(.006,.009,.06,6),T(0xe8d8b8),a,[s*.025,.09,0],[0,0,s*-.7],.002)})}
  else if(e0==='horns'){[-1,1].forEach(s=>{const a=add(G(H,[s*.05,-.01,-.03],[-.5,0,s*-.35]));M(new THREE.ConeGeometry(.018,.11,8),T(0xfff2d0),a,[0,.055,0],null,.002)})}
  else if(e0==='horn'){const a=add(G(H,[0,-.03,.07],[.35,0,0]));M(new THREE.ConeGeometry(.018,.14,10),T(0xffd8f0,{c2:0xc8b8ff}),a,[0,.07,0],null,.002);[-1,1].forEach(s=>ear(s,.07,.03,-.5,0,1))}
  else if(e0==='tuft'||e0==='crest'){for(let k=0;k<3;k++){const a=add(G(H,[(k-1)*.025,-.005,-.02+k*.01],[-.3,0,(k-1)*.35]));M(new THREE.ConeGeometry(.015,.09,6),furM,a,[0,.045,0],null,.002)}}
  else if(e0==='sheep'){[-1,1].forEach(s=>{const e=ear(s,.07,.03,-1.6,0,1);const c=add(G(H,[s*.085,-.06,-.01],[0,0,s*.3]));M(new THREE.TorusGeometry(.03,.012,8,14,PI*1.5),T(0xe8d8b8),c,null,[0,PI/2,0],.002)})}
  else if(e0==='cow'){[-1,1].forEach(s=>{ear(s,.06,.03,-1.5,0,1);const a=add(G(H,[s*.06,-.01,-.02],[0,0,s*-.9]));M(new THREE.ConeGeometry(.012,.06,8),T(0xfff2d0),a,[0,.03,0],null,.002)})}
  else if(e0==='horse')[-1,1].forEach(s=>ear(s,.08,.03,-.25,-.1,1));
  else if(e0==='frog'){[-1,1].forEach(s=>{const e=add(G(H,[s*.05,.005,.04]));M(SPH(.028,12,10),furM,e,null,null,.002);M(SPH(.012,8,6),T(0x1a1424),e,[0,.01,.02],null,0)})}
  /* tails */
  const tail=(pts,r0,m)=>{const g=add(G(HP,[0,-.02,-.11]));M(lock(pts,r0,1,new V3(0,5,0),18,9,.6),m,g,null,null,.003);g.userData.tail=1;return g};
  const t0=lk[1];
  if(t0==='cat')tail([[0,0,0],[0,.05,-.18],[0,.25,-.3],[0,.4,-.22]],.025,furM);
  else if(t0==='fox'||t0==='fox3'){const n=t0==='fox3'?3:1;for(let k=0;k<n;k++){const a=(k-(n-1)/2)*.45;const g=tail([[0,0,0],[Math.sin(a)*.15,.08,-.2],[Math.sin(a)*.3,.3,-.32],[Math.sin(a)*.32,.48,-.2]],.09,furM);M(SPH(.05,12,10),inM,g,[Math.sin(a)*.32,.46,-.22],null,.003)}}
  else if(t0==='curl'){const g=tail([[0,0,0],[0,.1,-.12],[0,.2,-.08],[0,.18,.0]],.04,furM)}
  else if(t0==='pom'){const g=add(G(HP,[0,-.02,-.13]));M(SPH(.05,12,10),t0==='pom'?inM:furM,g,null,null,.003)}
  else if(t0==='stub'){const g=add(G(HP,[0,-.02,-.12]));M(SPH(.035,12,10),T(0x2a2733),g,null,null,.003)}
  else if(t0==='dragon'){const g=tail([[0,0,0],[0,-.1,-.25],[0,-.2,-.5],[0,-.15,-.7]],.06,furM);M(new THREE.ConeGeometry(.04,.08,4),inM,g,[0,-.15,-.72],[-PI/2,0,0],.002)}
  else if(t0==='mane'){for(let k=0;k<5;k++)tail([[0,0,0],[(k-2)*.02,-.08,-.12],[(k-2)*.04,-.35,-.16],[(k-2)*.05,-.55,-.1]],.03,inM)}
  else if(t0==='feather'||t0==='flame'){for(let k=0;k<5;k++){const g=add(G(HP,[(k-2)*.03,-.02,-.11],[-.9,0,(k-2)*.3]));M(new THREE.ConeGeometry(.025,.22,6),k%2?inM:furM,g,[0,.11,0],null,.002).scale.z=.3}}
  else if(t0==='tuft'){const g=tail([[0,0,0],[0,-.15,-.12],[0,-.35,-.14]],.012,furM);M(SPH(.035,10,8),T(0x2a2733),g,[0,-.37,-.14],null,0)}
  return parts}
{const _fs=fuseStart;fuseStart=function(){if(FUS.on){fuseEnd();return}_fs();if(FUS.on){try{FUS.parts=fuseLook(FUS.name)}catch(e){FUS.parts=[]}const p=pl.position;PA.burst(p.x,p.y+1.2,p.z,60,2.4,{c:()=>hueC(Math.random()),s:.09,life:1.1,h:1});updFuseBtn()}}}
{const _fe=fuseEnd;fuseEnd=function(){(FUS.parts||[]).forEach(o=>o.parent&&o.parent.remove(o));FUS.parts=[];_fe();updFuseBtn()}}
function updFuseBtn(){const b=document.querySelector('#moves [data-f]');if(b)b.textContent=FUS.on?'Défusionner':'Fusion (compagnon)'}
VILLAGE.anim.push(t=>{if(!FUS.on||!FUS.parts)return;FUS.parts.forEach((g,i)=>{if(g.userData.tail){g.rotation.y=Math.sin(t*3+i)*.25*(1+Math.min(1,spd*.3));g.rotation.x=Math.sin(t*2.2+i)*.08}})});
/* J28 : les papillons font voler */Object.assign(FUSAB,{'Morpho bleu':{fly:1,t:'vole avec des ailes bleues',c:0x2f7bff},'Monarque':{fly:1,t:'vole avec des ailes orange',c:0xff8a1a},'Papillon arc-en-ciel':{fly:1,j:1.5,t:'vole avec des ailes arc-en-ciel',c:0xff5aa8}});

/* Bouton « Faire évoluer le compagnon » dans le menu Actions (utilisable partout) */
{const mv=$('moves');const b=document.createElement('button');b.dataset.evo2='1';b.textContent='Faire évoluer le compagnon';mv.appendChild(b);
 b.addEventListener('click',e=>{e.stopPropagation();mv.hidden=true;$('movesBtn').setAttribute('aria-expanded','false');
  if(!pet){toast('Il te faut un compagnon (adopte-en un au Village des compagnons)');return}
  /* AG4 : plus besoin de défusionner ; AG3 : forme à acheter pour chaque compagnon (evolution.js) */evolvePet()})}

/* ===== J26 : fusion « vrai style animal » : en plus des oreilles et de la queue, mains en pattes (fourrure + coussinets),
   pieds en pattes avec orteils, manchettes et collerette de fourrure, truffe, moustaches et touffes de joues,
   cheveux et yeux aux couleurs de l'animal. Tout revient comme avant à la fin (tenue, coiffure, yeux du joueur). ===== */
const FUSFEATH=/Hibou|Phénix|Canard|Cygne|Morpho|Monarque|Papillon|Dragon|Manchot|Flamant|Paon/;
function fuseBody(name){const D=PETS.find(p=>p.n===name)||{},cc=FUSCOL[name]||[D.fur||0xc8a070,D.belly||0xffffff],feath=FUSFEATH.test(name);
  const furM=T(cc[0],{tint:0x8a7ab8,bias:.15}),inM=T(cc[1],{tint:0xd8a8b8,bias:.2}),padM=T(feath?0x3a2a2a:0xff9ab0,{bias:.2}),dk=T(0x2a2026);const parts=[],add=o=>{parts.push(o);return o};
  /* pattes : la peau des mains et les chaussures prennent la fourrure */
  RG.hand.forEach(m=>m.material=furM);RG.foot.forEach(m=>m.material=furM);RG.sole.forEach(m=>m.material=feath?dk:inM);
  const fluff=(par,p,r,n,rr,m)=>{const g=add(G(par,p));for(let k=0;k<n;k++){const a=k/n*TAU;M(feath?new THREE.ConeGeometry(rr*.8,rr*2.4,6):SPH(rr,8,6),m,g,[Math.cos(a)*r,0,Math.sin(a)*r],feath?[Math.sin(a)*1.2,0,-Math.cos(a)*1.2]:null,0)}return g};
  arms.forEach(A=>{fluff(A.hd,[0,.012,0],.034,8,.016,inM);/* coussinets dans la paume */const pd=add(G(A.hd,[0,-.03,.02]));M(SPH(.013,8,6),padM,pd,[0,0,0],null,0).scale.set(1.2,1,.5);
    [-1,0,1].forEach(k=>M(SPH(.006,6,4),padM,pd,[k*.011,-.022,.002],null,0))});
  legs.forEach(L=>{fluff(L.a,[0,.03,0],.046,9,.02,inM);/* orteils */const t=add(G(L.a,[0,-.035,.115]));[-1,0,1].forEach(k=>M(SPH(.018,8,6),furM,t,[k*.024,0,0],null,.002));
    if(feath)[-1,0,1].forEach(k=>M(new THREE.ConeGeometry(.006,.03,5),dk,t,[k*.024,-.006,.02],[PI/2,0,0],0))});
  /* collerette au cou */fluff(AN.neck,[0,-.015,0],.07,14,.026,inM);
  /* visage : truffe (ou bec), moustaches, touffes de joues */
  const F=add(G(AN.face,[0,-.03,.096]));
  if(feath){M(new THREE.ConeGeometry(.012,.03,6),T(0xffb020),F,[0,0,.012],[PI/2,0,0],.002)}
  else{const n=M(SPH(.011,10,8),T(D.nose?new THREE.Color(D.nose).getHex():0x3a2430),F,[0,.002,.004],null,.002);n.scale.set(1.3,.8,.8);
    if(!/Panda|Grenouille|Mouton|Vache/.test(name))[-1,1].forEach(s=>[-1,0,1].forEach(k=>{const w=M(CYL(.0012,.0012,.08,3),dk,F,[s*.045,-.004+k*.006,-.012],[0,0,PI/2+s*k*.18],0);w.rotation.y=s*.25}))}
  [-1,1].forEach(s=>{const ck=add(G(AN.face,[s*.088,-.045,.02],[0,0,s*-.9]));for(let k=0;k<3;k++)M(new THREE.ConeGeometry(.011,.035,6),furM,ck,[0,k*.012,-k*.006],[0,0,s*(k-1)*.3],.002)});
  /* cheveux et yeux couleur de l'animal */
  FUS.keep={eye,hc:hairCol};hairCol=cc[0];applyHair(hairIdx);if(D.eye){eye=D.eye;lastFace='';face('happy')}
  return parts}
{const _fs=fuseStart;fuseStart=function(){const was=FUS.on;_fs();if(!was&&FUS.on){try{FUS.parts=(FUS.parts||[]).concat(fuseBody(FUS.name))}catch(e){console.warn('fusion',e)}}}}
{const _fe=fuseEnd;fuseEnd=function(){const k=FUS.keep;_fe();FUS.keep=null;applyOutfit(SV.lo.o,SV.lo.oc);if(k){hairCol=SV.lo.hc;applyHair(SV.lo.h);eye=k.eye;lastFace='';face('normal')}}}
/* retour dans le jeu : si on était en fusion en quittant, on la retrouve (gratuitement) */
VILLAGE.anim.push(t=>{if(FUS.on||!(EFF.fusion>1e9)||typeof RET==='undefined'||!RET.done)return;const sv_=SV.fus>=0&&PETS[SV.fus]?SV.fus:null;if((!pet&&sv_==null)||FRIDE.on||RIDE.on||FGM.st){if(!pet&&sv_==null&&t>(FUS.wt=FUS.wt||t+20))EFF.fusion=0;return}
  FUS.free=1;FUS.pickI=sv_;try{fuseStart()}finally{FUS.free=0;FUS.pickI=null}if(!FUS.on)EFF.fusion=0});

/* ===== U3 (9 déc.) : une fusion qui ressemble VRAIMENT au compagnon (avant, les animaux du zoo et les papillons
   donnaient toujours des oreilles et une queue de chat marron). Chaque compagnon a ses oreilles/cornes/antennes,
   sa queue, ses couleurs, et ceux qui volent ont leurs propres ailes : papillon (motifs), plumes, dragon, licorne. ===== */
Object.assign(FUSLOOK,{'Girafe':['giraffe','tuft'],'Zèbre':['horse','mane'],'Éléphant':['elephant','tuft'],'Lion':['lion','tuft'],'Singe':['monkey','monkey'],
 'Panda géant':['round','stub'],'Ours brun':['bear','stub'],'Hippopotame':['hippo','stub'],'Kangourou':['kangaroo','kangaroo'],'Manchot':['none','feather'],
 'Flamant rose':['crest','feather'],'Tortue géante':['none','shell'],'Paon':['crown','peacock'],'Morpho bleu':['antenna','none'],'Monarque':['antenna','none'],'Papillon arc-en-ciel':['antenna','none'],
 'Chat':['cat','cat']});
Object.assign(FUSCOL,{'Girafe':[0xf2c060,0x8a5a2a],'Zèbre':[0xffffff,0x2a2733],'Éléphant':[0xa8a8b8,0xf0c8d0],'Lion':[0xe8b060,0xa8582a],'Singe':[0x8a5a3a,0xf2d2b0],
 'Panda géant':[0xfbfaf8,0x2a2733],'Ours brun':[0x8a5a3a,0xc8946a],'Hippopotame':[0x9a8aa8,0xf2b8c8],'Kangourou':[0xc8864a,0xf2d8b0],'Manchot':[0x2a2733,0xffffff],
 'Flamant rose':[0xff8ab0,0xffd0e0],'Tortue géante':[0x6a9a4a,0x8a6a3a],'Paon':[0x2a6ad8,0x2ab89a],'Morpho bleu':[0x2f7bff,0x0a1a4a],'Monarque':[0xff8a1a,0x2a2026],
 'Papillon arc-en-ciel':[0xff5aa8,0xffffff],'Licorne':[0xfbf8ff,0xff9ad8],'Dragon':[0x3fae86,0xf2e2a0],'Hibou':[0xa77c56,0xf2e2c8],'Phénix':[0xe8452a,0xffb02e],'Renard':[0xf2772a,0xfffaf2],'Chien':[0xe8a35c,0xfff6ea],'Chat':[0xb3b7c9,0xfff6fa],'Kitsune céleste':[0xf6f8ff,0x9ad8ff]});
Object.assign(FUSAB,{'Girafe':{s:1.6,t:'court sur ses longues jambes'},'Zèbre':{s:1.8,t:'galope comme un zèbre'},'Éléphant':{s:1.2,j:1.2,t:'devient fort comme un éléphant'},'Lion':{s:1.9,t:'court comme le roi des animaux'},
 'Singe':{j:2.1,t:'grimpe et bondit partout'},'Panda géant':{s:1.25,j:1.4,t:'devient costaud et agile'},'Ours brun':{s:1.4,j:1.3,t:'devient fort comme un ours'},'Hippopotame':{s:1.3,t:'fonce comme un hippopotame'},
 'Kangourou':{j:2.5,t:'fait des bonds de kangourou'},'Manchot':{s:1.5,t:'glisse comme un manchot'},'Flamant rose':{fly:1,t:'vole avec des ailes roses',c:0xff8ab0},'Tortue géante':{j:1.3,t:'porte une carapace solide'},'Paon':{j:1.8,t:'fait la roue et saute haut'}});
{const _fl=fuseLook;fuseLook=function(name){const parts=_fl(name),add=o=>{parts.push(o);return o};const lk=FUSLOOK[name]||['cat','cat'],D=PETS.find(p=>p.n===name)||{},cc=FUSCOL[name]||[D.fur||0xc8a070,D.belly||0xffffff];
  const furM=T(cc[0],{tint:0x8a7ab8,bias:.15}),inM=T(cc[1],{tint:0xd8a8b8,bias:.2}),dk=T(0x2a2026),H=AN.head,HP=AN.hips;
  const earR=(s,r,sx,sy,m=furM,y=-.03,z=-.01)=>{const e=add(G(H,[s*.085,y,z]));const c=M(SPH(r,12,10),m,e,null,null,.003);c.scale.set(sx,sy,.4);return e};
  const e0=lk[0],t0=lk[1];
  if(e0==='giraffe'){[-1,1].forEach(s=>{const a=add(G(H,[s*.035,-.01,-.02],[-.15,0,s*-.15]));M(CYL(.01,.012,.09,8),furM,a,[0,.045,0],null,.002);M(SPH(.02,10,8),T(0x6a3a1a),a,[0,.095,0],null,.002);
    const e=add(G(H,[s*.08,-.04,-.01],[0,0,s*-1.2]));const c=M(new THREE.ConeGeometry(.025,.07,8),furM,e,[0,.035,0],null,.002);c.scale.z=.4})}
  else if(e0==='elephant'){[-1,1].forEach(s=>{const e=add(G(H,[s*.095,-.06,-.02],[0,s*.5,0]));const c=M(SPH(.075,14,10),furM,e,null,null,.003);c.scale.set(.25,1,1);const i=M(SPH(.055,12,8),inM,e,[s*.008,0,.01],null,0);i.scale.set(.2,.9,.9)});
    const tr=add(G(AN.face,[0,-.02,.095]));M(lock([[0,0,0],[0,-.04,.03],[0,-.09,.04],[0,-.12,.06]],.022,1,new V3(0,0,5),12,8,.5),furM,tr,null,null,.002)}
  else if(e0==='lion'){const mn=add(G(H,[0,-.07,-.02]));for(let k=0;k<16;k++){const a=k/16*TAU;M(SPH(.045,8,6),inM,mn,[Math.cos(a)*.105,Math.sin(a)*.105,-.02],null,0)}earR(-1,.03,1,1);earR(1,.03,1,1)}
  else if(e0==='monkey'){[-1,1].forEach(s=>{const e=earR(s,.035,1,1,furM,-.07,0);e.position.x=s*.105;M(SPH(.024,10,8),inM,e,[s*.006,0,.004],null,0).scale.set(.5,1,1)})}
  else if(e0==='bear'||e0==='hippo'){const r=e0==='hippo'?.022:.035;[-1,1].forEach(s=>{const e=earR(s,r,1,1);M(SPH(r*.6,8,6),inM,e,[0,0,.01],null,0).scale.set(1,1,.4)})}
  else if(e0==='kangaroo'){[-1,1].forEach(s=>{const e=add(G(H,[s*.06,-.03,-.01],[-.1,0,s*-.3]));const c=M(new THREE.ConeGeometry(.035,.16,10),furM,e,[0,.08,0],null,.003);c.scale.z=.4;const i=M(new THREE.ConeGeometry(.022,.12,8),inM,e,[0,.07,.012],null,0);i.scale.z=.3})}
  else if(e0==='crown'){for(let k=0;k<5;k++){const a=add(G(H,[(k-2)*.016,-.01,-.02],[-.25,0,(k-2)*.22]));M(CYL(.003,.003,.09,4),furM,a,[0,.045,0],null,0);M(SPH(.014,8,6),inM,a,[0,.095,0],null,.002)}}
  else if(e0==='antenna'){[-1,1].forEach(s=>{const a=add(G(H,[s*.03,-.01,.03],[-.45,0,s*-.35]));M(lock([[0,0,0],[0,.06,0],[s*.01,.12,.02],[s*.03,.15,.05]],.006,1,new V3(0,0,5),10,5,.9),dk,a,null,null,0);M(SPH(.016,10,8),T(cc[0]),a,[s*.03,.15,.05],null,.002)})}
  /* queues */
  const tail=(pts,r0,m)=>{const g=add(G(HP,[0,-.02,-.11]));M(lock(pts,r0,1,new V3(0,5,0),18,9,.6),m,g,null,null,.003);g.userData.tail=1;return g};
  if(t0==='monkey')tail([[0,0,0],[0,-.05,-.2],[0,.1,-.4],[0,.32,-.42],[0,.4,-.3],[0,.33,-.24]],.022,furM);
  else if(t0==='kangaroo')tail([[0,0,0],[0,-.15,-.15],[0,-.4,-.32],[0,-.6,-.4]],.075,furM);
  else if(t0==='shell'){const sh=add(G(AN.back,[0,-.02,-.05]));const d=M(SPH(.2,18,12,0,TAU,0,PI/2),furM,sh,null,[-PI/2,0,0],.004);d.scale.set(1,1,.55);
    for(let k=0;k<7;k++){const a=k/7*TAU;M(SPH(.05,8,6),inM,sh,[Math.cos(a)*.11,Math.sin(a)*.11,-.07],null,0).scale.set(1,1,.35)}M(SPH(.06,10,8),inM,sh,[0,0,-.1],null,0).scale.set(1,1,.35)}
  else if(t0==='peacock'){const g=add(G(HP,[0,.05,-.13]));g.userData.tail=1;for(let k=0;k<11;k++){const a=(k-5)/5*1.25,f=G(g,[0,0,0],[0,0,-a]);M(CYL(.004,.004,.55,4),T(0x2ab89a),f,[0,.28,0],null,0);
      const e=M(SPH(.06,10,8),T(0x2ab89a),f,[0,.53,0],null,0);e.scale.set(1,1.3,.3);M(SPH(.03,8,6),T(0x2a6ad8),f,[0,.53,.012],null,0).scale.set(1,1.2,.3);M(SPH(.014,8,6),T(0xffd23a),f,[0,.53,.022],null,0).scale.set(1,1,.3)}
    g.rotation.x=-.25}
  return parts}}
/* ailes : une forme différente selon le compagnon */
function fusWingStyle(name){if(/Morpho|Monarque|Papillon/.test(name))return 'pap';if(/Dragon/.test(name))return 'dragon';if(name==='Licorne')return 'licorne';return 'plumes'}
function fusWings(name,cc){const g=G(sp,[0,.3,-.15]),st=fusWingStyle(name);
  [-1,1].forEach(s=>{const w=G(g);w.userData.s=s;/* Y4 : battement sur les copies des joueurs en ligne */w.userData.npcAnim=(w_,dt,t,st)=>{const f=st.air?Math.sin(t*9)*.6:Math.sin(t*2)*.15;w_.rotation.y=w_.userData.s*(.3+f)};
    const shp=(pts,sc=1)=>{const sh=new THREE.Shape();sh.moveTo(0,0);let i=0;for(;i+3<pts.length;i+=4)sh.quadraticCurveTo(s*pts[i]*sc,pts[i+1]*sc,s*pts[i+2]*sc,pts[i+3]*sc);if(i+1<pts.length)sh.quadraticCurveTo(s*pts[i]*sc,pts[i+1]*sc,0,0);return new THREE.ShapeGeometry(sh,14)};
    /* couches d'une aile : toutes dans le même plan, l'ordre est donné par polygonOffset (visible des deux côtés) */const PO=(z)=>{const k=Math.round(z*1000)+5;return {polygonOffset:true,polygonOffsetFactor:-k,polygonOffsetUnits:-k*4}};
    const mesh=(geo,c,z,op=1)=>{const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial(Object.assign({color:c,side:THREE.DoubleSide,transparent:op<1,opacity:op},PO(z))));w.add(m);return m};
    if(st==='pap'){const UP=[.2,.55,.6,.6,.95,.62,.95,.3,.9,.05,.4,.02,0,0],LO=[.35,-.05,.65,-.25,.7,-.55,.5,-.62,.25,-.45,.1,-.2,0,0];
      const edge=name==='Papillon arc-en-ciel'?0x6a3ab8:0x14101a;mesh(shp(UP),edge,-.004);mesh(shp(LO),edge,-.004);
      if(name==='Papillon arc-en-ciel'){[0xff5a5a,0xffa64a,0xffe14a,0x7ae582,0x5ab8ff,0xb48cff].forEach((c,i)=>{const k=.92-i*.13;mesh(shp(UP,k),c,.001*i);mesh(shp(LO,k),c,.001*i)})}
      else if(name==='Morpho bleu'){mesh(shp(UP,.86),0x2f7bff,0);mesh(shp(LO,.84),0x2f7bff,0);mesh(shp(UP,.55),0x7ac8ff,.001);mesh(shp(LO,.5),0x7ac8ff,.001)}
      else{mesh(shp(UP,.86),0xff8a1a,0);mesh(shp(LO,.84),0xff9a2a,0);for(let k=1;k<4;k++){const v=new THREE.Mesh(new THREE.PlaneGeometry(.012,.5),new THREE.MeshBasicMaterial(Object.assign({color:0x14101a,side:THREE.DoubleSide},PO(.008))));v.position.set(s*(.15+k*.17),.18+k*.05,0);v.rotation.z=s*(.9-k*.2);w.add(v)}}
      for(let k=0;k<6;k++){const d=new THREE.Mesh(new THREE.CircleGeometry(.022,8),new THREE.MeshBasicMaterial(Object.assign({color:0xffffff,side:THREE.DoubleSide},PO(.01))));d.position.set(s*(.6+k*.06),.55-k*.08+(k%2)*.04,0);w.add(d)}
      w.scale.setScalar(.9)}
    else if(st==='dragon'){mesh(shp([.25,.5,.75,.55,.7,.2,.6,.1,.55,-.15,.4,-.05,.35,-.3,.2,-.12,0,-.1]),cc[1],0,.95);
      [[.75,.55],[.6,.1],[.4,-.05]].forEach(([x,y])=>{const L=Math.hypot(x,y),b=new THREE.Mesh(CYL(.012,.008,L,5),PLAIN(cc[0]));b.position.set(s*x/2,y/2,.004);b.rotation.z=-Math.atan2(s*x,y);w.add(b)})}
    else{/* plumes : rangées de plumes allongées, du corps vers la pointe */const c1=name==='Licorne'?0xffffff:cc[0],c2=name==='Licorne'?0xfff0fb:cc[1];
      mesh(shp([.3,.3,.6,.35,.75,.3,.6,.05,.3,-.05,0,0]),c2,0);
      for(let i=0;i<8;i++){const t=i/7,f=new THREE.Shape(),L=.38+.28*Math.sin(t*PI*.9);f.moveTo(0,0);f.quadraticCurveTo(.07,L*.5,0,L);f.quadraticCurveTo(-.07,L*.5,0,0);
        const col=name==='Licorne'?new THREE.Color(RAINB[i%6]).lerp(new THREE.Color(0xffffff),.5).getHex():name==='Phénix'?[0xffe04a,0xffb02e,0xff7a1a,0xe8452a][i%4]:(i%2?c1:new THREE.Color(c1).lerp(new THREE.Color(c2),.35).getHex());
        const fm=new THREE.Mesh(new THREE.ShapeGeometry(f,8),new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide}));fm.position.set(s*(.75-t*.6),.3-t*.32,.002+.001*i);fm.rotation.z=s*(-2.1+t*.9);w.add(fm)}}
    g.add(w)});return g}
{const _fs=fuseStart;fuseStart=function(){const was=FUS.on;_fs();if(!was&&FUS.on&&FUS.ab&&FUS.ab.fly){try{if(FUS.wings)FUS.wings.parent.remove(FUS.wings);const D=PETS.find(p=>p.n===FUS.name)||{};
  FUS.wings=fusWings(FUS.name,FUSCOL[FUS.name]||[D.fur||0xffffff,D.belly||0xffffff])}catch(e){console.warn('ailes',e)}}}}
/* Bug du 9 déc. : les habitants (et les copies des autres joueurs) sont fabriqués en copiant le modèle de Nova ;
   si on était en fusion (ex. papillon), ils copiaient aussi les ailes, antennes, pattes… Pendant la copie, on cache
   la fusion, puis on la remet (les mains/pieds en pattes et la couleur des cheveux aussi). */
{const _sn=snapNpc;snapNpc=function(cfg){const rf=cfg&&cfg.fus&&PETS.some(p=>p.n===cfg.fus)?cfg.fus:null;if(!FUS.on&&!rf)return _sn(cfg);
  /* X4 : un joueur en ligne en fusion : on fabrique sa fusion sur le modèle de Nova juste avant la copie, puis on l'enlève */
  const tmp=[],kk=FUS.keep;if(rf)cfg=Object.assign({},cfg,{pre:()=>{try{tmp.push(...fuseLook(rf),...fuseBody(rf));let wg=null;if(FUSAB[rf]&&FUSAB[rf].fly){const D=PETS.find(p=>p.n===rf)||{};wg=fusWings(rf,FUSCOL[rf]||[D.fur||0xffffff,D.belly||0xffffff]);tmp.push(wg)}/* AG1 : style selon la forme du compagnon du copain */if(typeof fusStage==='function')tmp.push(...fusStage(tmp.filter(o=>o!==wg),cfg.fst??1,rf,wg));tmp.forEach((o,i)=>{if(o.userData&&o.userData.tail)o.userData.npcAnim=(g,dt,t,st)=>{g.rotation.y=Math.sin(t*3+i)*.25*(1+Math.min(1,st.spd*.3));g.rotation.x=Math.sin(t*2.2+i)*.08}})}catch(e){console.warn('fusion copain',e)}}});const hid=[];(FUS.parts||[]).concat(FUS.wings?[FUS.wings]:[]).forEach(o=>{if(o&&o.parent){hid.push([o,o.parent]);o.parent.remove(o)}});
  const keep={};['hand','foot','sole'].forEach(k=>keep[k]=RG[k].map(m=>m.material));const hc=hairCol,hi=hairIdx;
  try{return _sn(cfg)}finally{tmp.forEach(o=>o.parent&&o.parent.remove(o));FUS.keep=kk;hid.forEach(([o,p])=>p.add(o));['hand','foot','sole'].forEach(k=>RG[k].forEach((m,i)=>m.material=keep[k][i]));hairCol=hc;applyHair(hi);lastFace='';face('normal')}}}

/* ===== v141 : fusionner avec un compagnon et se promener avec un autre =====
   « Fusion (compagnon) » : si on a plusieurs compagnons, on choisit avec lequel fusionner (il peut être différent de
   celui qui nous suit). Le compagnon de la fusion est retenu dans SV.fus (numéro dans PETS, -1 = aucun) pour la reprise.
   Pendant la fusion, on peut sortir un autre compagnon du sac : la fusion ne change pas. */
SV.fus=SV.fus??-1;
function fuseOwned(){const o=((SV.own&&SV.own.p)||[]).filter((v,i,a)=>a.indexOf(v)===i&&PETS[v]);if(pet&&!o.includes(pet.idx))o.unshift(pet.idx);return o}
{const _fs=fuseStart;fuseStart=function(){if(FUS.on||FUS.free||FUS.pickI!=null)return _fs();const own=fuseOwned();
  if(own.length<2)return _fs();
  $('snkT').textContent='Fusionner avec quel compagnon ?';
  $('snkL').innerHTML=own.map(i=>{const D=PETS[i],ab=FUSAB[D.n]||{t:'devient plus fort'},out=pet&&pet.idx===i;
    return `<button data-fus="${i}"><b class="nm">🐾 ${esc(petNick(i))}${out?' (te suit)':''}</b><span>${esc(ab.t)} · ${CHEAT()?'Gratuit':FUSP+' pts'}</span></button>`}).join('');
  $('snkMenu').hidden=false}}
$('snkL').addEventListener('click',e=>{const b=e.target.closest('button[data-fus]');if(!b)return;e.stopImmediatePropagation();e.preventDefault();$('snkMenu').hidden=true;
  FUS.pickI=+b.dataset.fus;try{fuseStart()}finally{FUS.pickI=null}
  if(FUS.on&&pet&&pet.idx!==FUS.idx)toast('Fusion avec '+petNick(FUS.idx)+' ! '+petNick(pet.idx)+' continue de te suivre. Pour redevenir toi-même : « Défusionner ».')},true);
