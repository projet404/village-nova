'use strict';
/* ===== habitants (PNJ) : promenade, dialogue, politesse (bonjour / merci / au revoir), petites missions ; sac de récoltes (manger, vendre, donner) ===== */
/* ---------- the bag ---------- */
SV.bag=SV.bag||{};if(SV.inv2){for(const k in SV.inv2)SV.bag[k]=(SV.bag[k]||0)+SV.inv2[k];delete SV.inv2}
/* J2 : une icône dessinée par champignon (l'emoji 🍄 est une amanite : réservée à l'amanite) */
const CHAMPICO=n=>{const w=(b)=>`<svg viewBox="0 0 24 24" width="1.25em" height="1.25em" style="vertical-align:-.25em">${b}</svg>`;
  if(/Amanite/.test(n))return '🍄';
  if(/Trompette/.test(n))return w('<path d="M12 22c-1.2 0-1.6-1-1.4-2.4L11 13 4 4c2 1.2 5 1.8 8 1.8S18 5.2 20 4l-7 9 .4 6.6c.2 1.4-.2 2.4-1.4 2.4z" fill="#3a3440" stroke="#1d1a22" stroke-width=".8"/><ellipse cx="12" cy="4.6" rx="8" ry="1.6" fill="#2a2430"/>');
  const cap=/Bolet/.test(n)?'#d2783a':'#8a5a34',dk=/Bolet/.test(n)?'#a8521f':'#5e3a1f';
  return w(`<path d="M8.4 12h7.2l1 8.2c.1 1.2-.8 1.8-1.8 1.8H9.2c-1 0-1.9-.6-1.8-1.8z" fill="#f4ead8" stroke="#b8a888" stroke-width=".8"/><path d="M2.5 12.5C2.5 6.5 7 3 12 3s9.5 3.5 9.5 9.5c0 .8-.6 1-1.4 1H3.9c-.8 0-1.4-.2-1.4-1z" fill="${cap}" stroke="${dk}" stroke-width=".9"/><ellipse cx="9" cy="7" rx="2.6" ry="1.2" fill="#fff" opacity=".25"/>`)};
const BAGV=n=>{if(typeof POTV==='function'){const p=POTV(n);if(p)return p}/* AK : potions et ingrédients magiques (maison2.js) */if(typeof BAGFOOD==='function'){const f=BAGFOOD(n);if(f)return f}if(n==='Seau de lait')return {sell:12,give:20,fx:'geant',ico:'🥛',drink:1};if(n==='Fromage')return {sell:18,give:30,fx:'pet',ico:'🧀'};if(n==='Pot de miel')return {sell:10,give:22,fx:'vitesse',ico:'🍯'};if(n==='Confiture')return {sell:9,give:18,fx:'saut',ico:'🍓'};if(n==='Baies sauvages')return {sell:3,give:6,fx:'saut',ico:'🫐'};if(n==='Crottin')return {sell:1,give:1,ico:'💩',noeat:1};if(n==='Ampoule')return {sell:5,give:8,ico:'💡',noeat:1};if(n==='Bouquet de fleurs')return {sell:10,give:28,fx:'etoiles',ico:'💐',noeat:1};const c=CROPS.find(c=>c[0]===n);if(c)return {sell:Math.round(c[6]*.8),give:Math.round(c[6]*1.25),fx:{Radis:'pet',Laitue:'mini',Carotte:'vitesse',Fraise:'saut',Tomate:'etoiles',Maïs:'pet',Tournesol:'vol',Citrouille:'geant',Pastèque:'x2','Fleur arc-en-ciel':'vol'}[n]||'vitesse',ico:'🥕'};
  if(/Amanite/.test(n))return {sell:1,give:0,fx:'',ico:CHAMPICO(n),noeat:1};if(/Cèpe|Bolet|Trompette/.test(n))return {sell:6,give:10,fx:/Cèpe/.test(n)?'geant':/Bolet/.test(n)?'mini':'vol',ico:CHAMPICO(n)};if(/Poisson|truite/i.test(n))return /Grosse/.test(n)?{sell:14,give:24,fx:'etoiles',ico:'🐟'}:{sell:7,give:12,fx:'vitesse',ico:'🐟'};return {sell:4,give:8,fx:{pommes:'saut',poires:'vitesse',abricots:'etoiles'}[n]||'vitesse',ico:{pommes:'🍎',poires:'🍐',abricots:'🍑'}[n]||'🍎'}};
/* sac à places limitées : 5 au départ, puis 10, 15, 20 (achat) */
SV.bagCap=SV.bagCap||5;const BAGUP={5:[10,150],10:[15,400],15:[20,900]};
function bagAdd(n,k=1){const room=SV.bagCap-bagCount(),add=Math.max(0,Math.min(k,room));if(add>0){SV.bag[n]=(SV.bag[n]||0)+add;save();bagBadge()}
  if(add<k)setTimeout(()=>toast(`Ton sac est plein (${SV.bagCap} places) ! Vends, mange ou donne, ou achète un sac plus grand.`),700);return add}
function bagTake(n){if(!(SV.bag[n]>0))return false;SV.bag[n]--;if(!SV.bag[n])delete SV.bag[n];save();bagBadge();return true}
const bagCount=()=>{let n=Object.values(SV.bag).reduce((a,b)=>a+b,0)+Object.values(SV.inv||{}).reduce((a,b)=>a+Math.max(0,b||0),0);/* récoltes + meubles */
  /* AK : ce qui revient d'une maison vendue ne prend pas de place (SV.bagF / SV.invF) */const F=SV.bagF||{},I=SV.invF||{};for(const k in F)n-=Math.min(F[k],SV.bag[k]||0);for(const k in I)n-=Math.min(I[k],Math.max(0,(SV.inv||{})[k]||0));return n};
/* orchard and garden now fill the bag */
/* ---------- UI: bag button + dialog box ---------- */
{const b=document.createElement('button');b.className='pill';b.id='bagBtn';b.innerHTML='Sac<span class="tb" id="bagN" hidden></span>';$('taskBtn').after(b);
 const d=document.createElement('div');d.className='plan';d.id='bagBox';d.hidden=true;d.innerHTML='<div><header><h2>Mon sac</h2><button class="x" id="bagX">Fermer</button></header><div id="bagCap"></div><p class="bagHint" id="bagHint"></p><div id="bagL"></div></div>';$('stage').appendChild(d);
 const n=document.createElement('div');n.id='npcBox';n.hidden=true;n.innerHTML='<div class="nIn"><div class="nHead"><b id="npcName"></b><button class="x" id="npcX">✕</button></div><p id="npcSay"></p><div id="npcOpts"></div></div>';$('stage').appendChild(n);
 const st=document.createElement('style');st.textContent='#bagBtn{position:relative}#bagBtn .tb{position:absolute;top:-4px;right:-4px;min-width:20px;height:20px;border-radius:10px;background:#3346c8;color:#fff;font-size:12px;display:grid;place-items:center;padding:0 5px}#bagBtn .tb[hidden]{display:none}'
  +'#bagCap{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin:0 0 8px}#bagCap button{font:inherit;font-weight:800;border:0;border-radius:12px;min-height:40px;padding:0 12px;background:#ffd23a;color:#1f1a2b;cursor:pointer}#bagCap button:disabled{opacity:.45}#bagCap span{color:var(--soft);font-size:13px}.bagHint{color:var(--soft);font-size:13px;margin:0 0 8px}#bagL{display:grid;gap:8px}#bagL .it{display:flex;align-items:center;gap:8px;border:2px solid var(--line);border-radius:14px;padding:8px 10px;flex-wrap:wrap}#bagL .it i{font-style:normal;font-size:24px}#bagL .it div{flex:1;min-width:120px}#bagL .it b{display:block}#bagL .it span{font-size:12.5px;color:var(--soft)}'
  +'#bagL button,#npcOpts button{font:inherit;font-weight:800;border:0;border-radius:12px;min-height:40px;padding:0 12px;background:#f3f1f8;color:var(--ink);cursor:pointer}#bagL button.give,#npcOpts button.main{background:#3346c8;color:#fff}#bagL button:disabled{opacity:.4}'
  +'#npcBox{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 16px);width:min(520px,calc(100vw - 24px));z-index:40}#npcBox[hidden]{display:none!important}.nIn{background:#fff;border-radius:20px;padding:12px 14px;box-shadow:0 8px 30px rgba(31,26,43,.3);border-top:8px solid #ff8ac0}'
  +'.nHead{display:flex;justify-content:space-between;align-items:center}.nHead b{font-size:17px}#npcSay{margin:6px 0 10px;font-size:16px}#npcOpts{display:flex;flex-wrap:wrap;gap:8px}@media(max-width:600px){#bagBtn{padding:10px 12px}}';document.head.appendChild(st)}
function bagBadge(){const n=bagCount();$('bagN').hidden=!n;$('bagN').textContent=n+'/'+SV.bagCap}
let BAGNPC=null;
function renderBag(){const ks=Object.keys(SV.bag).filter(k=>SV.bag[k]>0);const near=nearNpc(2.6);BAGNPC=near;$('bagHint').textContent=near?`Tu es à côté de ${near.n} : tu peux lui donner quelque chose (ça rapporte plus que vendre !)`:'Vends au marché (au sud du palais), mange pour un bonus, ou approche-toi d’un habitant pour lui donner (ça rapporte plus).';
  {const up=BAGUP[SV.bagCap];$('bagCap').innerHTML=`<b>${bagCount()} / ${SV.bagCap} places</b>`+(up?`<button id="bagUp"${SV.pts>=up[1]?'':' disabled'}>Sac de ${up[0]} places · ${up[1]} pts</button>`:'<span>Le plus grand sac !</span>')}
  $('bagL').innerHTML=ks.length?ks.map(k=>{const v=BAGV(k);return `<div class="it"><i>${v.ico}</i><div><b>${esc(k)} × ${SV.bag[k]}</b><span>Au marché ${v.sell} pts · Donner ${v.give} pts</span>${v.noeat||typeof fxTag!=='function'?'':fxTag(v.fx)}</div>${v.noeat?'':`<button data-a="eat" data-k="${esc(k)}">${v.drink?'Boire':'Manger'}</button>`}${(()=>{const st=typeof nearStall==='function'?nearStall(3.2):null,ok=st&&mktAccepts(st,k);return ok?`<button data-a="sell" data-k="${esc(k)}">Vendre ${Math.max(1,Math.round(v.sell*mktMult(st,k)))} pts</button>`:`<button data-a="sell" data-k="${esc(k)}" disabled title="Au marché">Vendre (au marché)</button>`})()}<button class="give" data-a="give" data-k="${esc(k)}"${near?'':' disabled'}>Donner</button></div>`}).join('')
   :'<p class="bagHint">Ton sac est vide. Cueille des fruits au verger, des champignons en forêt, ou récolte ton potager !</p>'}
$('bagBtn').addEventListener('click',()=>{$('bagBox').hidden=false;renderBag()});
$('bagCap').addEventListener('click',e=>{if(!e.target.closest('#bagUp'))return;const up=BAGUP[SV.bagCap];if(!up||SV.pts<up[1])return;addPts(-up[1]);SV.bagCap=up[0];save();bagBadge();renderBag();toast('Nouveau sac : '+up[0]+' places !')});$('bagX').addEventListener('click',()=>$('bagBox').hidden=true);
$('bagL').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k,a=b.dataset.a,v=BAGV(k);if(!bagTake(k))return;
  if(a==='eat'){act={id:'eat',t:0,dur:ONE.eat,fired:1};const du=v.dur||20;EFF[v.fx]=Math.max(EFF[v.fx]||0,performance.now()/1000)+du;toast((v.drink?'Glou glou ! ':'Miam ! ')+(typeof fxTxt==='function'&&fxTxt(v.fx)?fxTxt(v.fx)+' pendant '+du+' s.':'Plein d’énergie pour '+du+' s.'));$('bagBox').hidden=true}
  else if(a==='sell'){const st=typeof nearStall==='function'?nearStall(3.2):null;if(!st||!mktAccepts(st,k)){bagAdd(k);toast('On ne vend qu’au marché (au sud du palais), à la fromagerie ou au centre commercial.');return}const pr=Math.max(1,Math.round(v.sell*mktMult(st,k)));addPts(pr);popText('+'+pr,pl.position.clone().add(new V3(0,1.8,0)));toast(k+' vendu ('+st.title+') : +'+pr+' pts')}
  else if(a==='give'){const N=BAGNPC;if(!N){bagAdd(k);return}addPts(v.give);popText('+'+v.give,N.g.position.clone().add(new V3(0,2,0)));N.joy=performance.now()/1000+3;EFF.vitesse=Math.max(EFF.vitesse||0,performance.now()/1000)+15;
    PN.burst(N.g.position.x,1.8,N.g.position.z,10,1,{c:0xff5a9a,s:.12,life:1.2,h:2,g:-.5});toast(`${N.n} : « Oh, merci beaucoup ! » (+${v.give} pts et un regain d’énergie)`);N.thanked=1;if(N.mission&&N.mission.kind==='courses'&&N.mission.st==='go'){N.mission.got=(N.mission.got||0)+1;if(N.mission.got>=2)missionDone(N)}}
  renderBag()});
/* ---------- villagers ---------- */
function faceTex(o){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#'+new THREE.Color(o.skin).getHexString();x.fillRect(0,0,256,256);
  x.fillStyle='#2a2033';[-1,1].forEach(s=>{x.beginPath();x.ellipse(128+s*20,122,7,o.old?3:10,0,0,7);x.fill();if(!o.old){x.fillStyle='#fff';x.beginPath();x.arc(128+s*20-2,117,2.6,0,7);x.fill();x.fillStyle='#2a2033'}});
  x.strokeStyle='#8a3a4a';x.lineWidth=3.5;x.lineCap='round';x.beginPath();x.arc(128,146,9,.25*PI,.75*PI);x.stroke();x.fillStyle='rgba(255,120,140,.35)';[-1,1].forEach(s=>{x.beginPath();x.ellipse(128+s*33,140,8,5,0,0,7);x.fill()});
  if(o.glasses){x.strokeStyle='#3a3448';x.lineWidth=3;[-1,1].forEach(s=>{x.beginPath();x.arc(128+s*20,122,13,0,7);x.stroke()});x.beginPath();x.moveTo(121,121);x.lineTo(135,121);x.stroke()}
  const t=new THREE.CanvasTexture(c);return t}
function npcMesh(o){const g=G(S),body=G(g);const skin=PLAIN(o.skin),cl=PLAIN(o.top),pa=PLAIN(o.bot),hair=PLAIN(o.hair);const s=o.small?.72:1;body.scale.setScalar(s);
  const legs=[-1,1].map(k=>{const h=G(body,[k*.1,.78,0]);FM(CYL(.065,.055,.72,8),pa,h,[0,-.36,0],null,.004);FM(rbox(.13,.08,.22,.03,1),PLAIN(0x3a2a2a),h,[0,-.74,.04],null,.003);return h});
  FM(lathe([[0,0],[.2,0],[.24,.25],[.2,.5],[.12,.6],[0,.62]]),cl,body,[0,.75,0],null,.006);if(o.skirt)FM(new THREE.ConeGeometry(.3,.45,14,1,true),cl,body,[0,.75,0],null,.004);
  const arms=[-1,1].map(k=>{const a=G(body,[k*.24,1.28,0]);FM(CYL(.05,.045,.5,8),cl,a,[0,-.25,0],null,.004);FM(SPH(.05,8,6),skin,a,[0,-.52,0],null,0);return a});
  const head=G(body,[0,1.55,0]);const hm=new THREE.Mesh(SPH(.25,20,16),new THREE.MeshToonMaterial({map:faceTex(o),gradientMap:grad}));hm.rotation.y=-PI/2;head.add(hm);hm.add(new THREE.Mesh(SPH(.25,20,16),OLm(.008)));FM(SPH(.03,8,6),skin,head,[0,-.02,.245],null,.002);
  const hc=FM(new THREE.SphereGeometry(.265,18,12,0,TAU,0,PI*.52),hair,head,[0,.03,-.03],[-.6,0,0],.005);
  if(o.bun)FM(SPH(.09,10,8),hair,head,[0,.18,-.16],null,.004);if(o.hat)FM(CYL(.2,.22,.16,14),PLAIN(o.hat),head,[0,.22,0],null,.004),FM(CYL(.32,.32,.02,16),PLAIN(o.hat),head,[0,.15,0],null,.003);
  if(o.cane){const c=G(arms[1]);FM(CYL(.015,.015,.8,6),WOOD(0x8a5a3a),c,[0,-.82,.08],null,0);o.caneG=c}
  return {g,body,legs,arms,head}}
const NPCS=[
 {n:'Mamie Jeanne',skin:0xf6d8c4,top:0x9a5cff,bot:0x5a4a6a,hair:0xe8e8f0,old:1,glasses:1,bun:1,skirt:1,cane:1,spd:.55,home:[6,6],wp:[[6,6],[9,-3],[3,-8]],mis:'marcher'},
 {n:'Madame Martin',skin:0xf0c8a8,top:0xe2384a,bot:0x3a3448,hair:0x7a4a32,skirt:1,spd:.9,home:[-20,-58],wp:[[-20,-58],[-34,-58],[-46,-58]],mis:'pain'},
 {n:'Monsieur Bernard',skin:0xe8b890,top:0x3a6ad8,bot:0x2a2733,hair:0x9a9aa8,hat:0x6b4a34,glasses:1,spd:.8,home:[18,4],wp:[[18,4],[34,4],[50,4]],mis:'courses'},
 {n:'Lucie',skin:0xf6d8c4,top:0xffd84a,bot:0x3a8ae0,hair:0xc8542e,small:1,bun:1,skirt:1,spd:1.2,home:[-4,-14],wp:[[-4,-14],[-4,-30],[4,-24]],mis:'balle'},
 {n:'Paul le facteur',skin:0xc89070,top:0x2a4ab8,bot:0x2a2733,hair:0x2a2733,hat:0x2a4ab8,spd:1,home:[-26,-64.5],wp:[[-26,-64.5],[-10,-64.5],[10,-64.5]],mis:'lettre'},
 {n:'Henri le jardinier',skin:0xe0b090,top:0x2f9a5a,bot:0x6b4a34,hair:0xd8d0c8,hat:0xe8c070,spd:.7,home:[30,7],wp:[[30,7],[30,0],[24,-4]],mis:'legumes'},
 {n:'Inès',skin:0x9a6a4a,top:0xff8ac0,bot:0xfff6ea,hair:0x1a1418,bun:1,spd:1,home:[-10,40],wp:[[-3.5,36],[-3.5,22],[-3.5,50]],mis:null},
 {n:'Sam',skin:0xf0c8a8,top:0x2fbf8a,bot:0x3a3448,hair:0xf3d27a,small:1,spd:1.3,home:[40,-62],wp:[[40,-62],[30,-62],[20,-62]],mis:null}];
const MISS={
 pain:{t:'Aller chercher le pain',ask:'Bonjour ! Mes jambes sont fatiguées… Pourrais-tu aller me chercher une baguette à la boulangerie, rue des Artisans ?',done:'Merci ! Elle sent si bon ! Tu es adorable.',pts:15},
 courses:{t:'Faire les courses',ask:'Je dois préparer une soupe… Peux-tu me donner 2 fruits ou légumes de ton sac ? (bouton Sac → Donner quand tu es près de moi)',done:'Parfait, ma soupe sera délicieuse. Merci infiniment !',pts:20},
 marcher:{t:'Aider à marcher',ask:'Bonjour mon petit. Je voudrais aller m’asseoir sur le banc près de la fontaine, mais je marche doucement… Tu veux bien m’accompagner ?',done:'Ah, merci. On est bien sur ce banc ! Tu es une perle.',pts:20},
 balle:{t:'Retrouver la balle',ask:'Ouin… J’ai perdu mon ballon ! Il doit être sur la place. Tu peux me l’apporter ?',done:'Mon ballon ! Merci, merci !',pts:10},
 lettre:{t:'Porter une lettre',ask:'Je suis débordé ! Peux-tu porter cette lettre à Henri le jardinier, au jardin partagé ?',done:'Une lettre pour moi ? Merci beaucoup !',pts:12},
 legumes:{t:'Arroser le jardin',ask:'Bonjour ! Tu veux m’aider ? Arrose (ou désherbe) une parcelle du jardin partagé qui en a besoin, ou cultive la tienne !',done:'Bravo, le jardin est magnifique grâce à toi.',pts:12}};
NPCS.forEach((o,i)=>{const M=npcMesh(o);Object.assign(o,M);o.i=i;o.g.position.set(o.home[0],0,o.home[1]);o.wi=0;o.wait=Math.random()*3;o.ph=0;o.greet=0;o.mission=o.mis?{kind:o.mis,st:'new'}:null});
function nearNpc(r){let best=null,bd=r;for(const o of NPCS){const d=Math.hypot(o.g.position.x-pl.position.x,o.g.position.z-pl.position.z);if(d<bd){bd=d;best=o}}return best}
/* walking + following */
VILLAGE.anim.push(t=>{const dt=clamp(t-(NPCS.t0||t),0,.05);NPCS.t0=t;const P=pl.position;
  NPCS.forEach(o=>{const p=o.g.position;if(Math.abs(p.x-P.x)>80||Math.abs(p.z-P.z)>80)return;let tx,tz,sp=o.spd;
    const talk=TALK.o===o;if(o.follow){tx=P.x-Math.sin(yaw)*1.1;tz=P.z-Math.cos(yaw)*1.1;sp=Math.min(o.spd*1.6,Math.max(.5,Math.hypot(tx-p.x,tz-p.z)))}
    else if(talk){tx=p.x;tz=p.z}else{const w=o.wp[o.wi];tx=w[0];tz=w[1];if(Math.hypot(tx-p.x,tz-p.z)<.3){o.wait-=dt;if(o.wait<=0){o.wi=(o.wi+1)%o.wp.length;o.wait=2+Math.random()*4}tx=p.x;tz=p.z}}
    const dx=tx-p.x,dz=tz-p.z,d=Math.hypot(dx,dz);let mv=0;if(d>.25&&!(o.follow&&d<.6)){const k=Math.min(d,sp*dt);p.x+=dx/d*k;p.z+=dz/d*k;mv=1;{const bx=p.x,bz=p.z;collide(p,.3,'out');if(Math.hypot(p.x-bx,p.z-bz)>k*.6){o.stuck=(o.stuck||0)+dt;if(o.stuck>1.5){o.stuck=0;o.wi=(o.wi+1)%o.wp.length}}else o.stuck=0}const ty=Math.atan2(dx,dz);let a=ty-o.g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));o.g.rotation.y+=a*Math.min(1,dt*6)}
    else if(talk||Math.hypot(P.x-p.x,P.z-p.z)<3){const ty=Math.atan2(P.x-p.x,P.z-p.z);let a=ty-o.g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));o.g.rotation.y+=a*Math.min(1,dt*4)}
    o.ph+=dt*sp*7*mv;const sw=Math.sin(o.ph)*.5*mv;o.legs[0].rotation.x=sw;o.legs[1].rotation.x=-sw;o.arms[0].rotation.x=-sw*.7;o.arms[1].rotation.x=o.cane?-.3:sw*.7;
    const joy=o.joy>performance.now()/1000;o.body.position.y=joy?Math.abs(Math.sin(t*9))*.12:mv?Math.abs(Math.sin(o.ph))*.03:0;if(joy){o.arms[0].rotation.z=-2.4;o.arms[1].rotation.z=2.4}else{o.arms[0].rotation.z=-.08;o.arms[1].rotation.z=.08}
    o.head.rotation.x=o.old?.15:0;
    /* solid: push the player out */
    const pdx=P.x-p.x,pdz=P.z-p.z,pd=Math.hypot(pdx,pdz);if(pd<.55&&pd>1e-4&&!FRIDE.on&&!RIDE.on){P.x=p.x+pdx/pd*.55;P.z=p.z+pdz/pd*.55}});
  missionTick()});
/* ---------- dialogue with politeness ---------- */
const TALK={o:null};const today=()=>new Date().toDateString();SV.greet=SV.greet&&SV.greet.d===today()?SV.greet:{d:today(),n:{}};
function talkOpen(o){TALK.o=o;TALK.greeted=false;TALK.thanked=false;$('npcName').textContent=o.n;$('npcBox').hidden=false;
  say(o,o.mission&&o.mission.st==='go'?'Alors, tu as pu m’aider ?':'…',[['Bonjour !','hello'],['Tu as besoin d’aide ?','help']])}
function say(o,txt,opts){$('npcSay').textContent=txt;$('npcOpts').innerHTML=opts.map(([l,k],i)=>`<button data-k="${k}"${i===0?' class="main"':''}>${esc(l)}</button>`).join('')}
function talkClose(){TALK.o=null;$('npcBox').hidden=true}
$('npcX').addEventListener('click',talkClose);
$('npcOpts').addEventListener('click',e=>{const b=e.target.closest('button');const o=TALK.o;if(!b||!o)return;const k=b.dataset.k,M=o.mission;const pol=(n,txt)=>{const key=o.n+'|'+txt;if(!SV.greet.n[key]){SV.greet.n[key]=1;save();addPts(n);popText('+'+n,o.g.position.clone().add(new V3(0,2.1,0)))}};
  const menu=()=>{const L=[];if(M&&M.st==='new')L.push(['Tu as besoin d’aide ?','help']);if(M&&M.st==='go')L.push(['Où en est-on ?','status']);if(M&&M.st==='ready')L.push(['Voilà, c’est fait !','finish']);L.push(['Au revoir !','bye']);return L};
  if(k==='hello'){TALK.greeted=true;pol(2,'bonjour');o.joy=performance.now()/1000+1.2;say(o,`Bonjour ${CH&&CH.n?CH.n:'Nova'} ! Quelle politesse, ça fait plaisir.`,menu())}
  else if(!TALK.greeted&&k!=='bye'){say(o,'Hum… On ne dit pas bonjour d’abord ?',[['Oh pardon ! Bonjour !','hello'],['Au revoir','bye']])}
  else if(k==='help'){if(!M){say(o,'C’est gentil, mais tout va bien pour moi aujourd’hui !',menu());return}if(M.st==='done'){say(o,'Tu m’as déjà beaucoup aidée aujourd’hui, merci !',menu());return}
    M.st='go';M.t0=performance.now()/1000;say(o,MISS[M.kind].ask,[['D’accord, j’y vais !','accept'],['Au revoir !','bye']]);missionStart(o)}
  else if(k==='accept'){say(o,'Merci, c’est très gentil !',M.kind==='marcher'?[]:menu());if(M.kind==='marcher'){o.follow=true;setTimeout(talkClose,1100);toast('Mamie Jeanne te suit : emmène-la doucement jusqu’au banc près de la fontaine')}}
  else if(k==='status'){say(o,MISS[M.kind].ask,menu())}
  else if(k==='finish'){missionDone(o);say(o,MISS[M.kind].done,[['De rien !','merci'],['Au revoir !','bye']])}
  else if(k==='merci'){pol(1,'derien');say(o,'Quel enfant bien élevé !',[['Au revoir !','bye']])}
  else if(k==='bye'){if(TALK.greeted)pol(1,'aurevoir');if(o.follow){o.follow=false;if(M&&M.st==='go'&&M.kind==='marcher'){M.st='new';setTimeout(()=>toast(o.n.split(' ').slice(0,2).join(' ')+' t’attend ici. Reparle-lui pour reprendre la promenade.'),1000)}}say(o,'Au revoir, à bientôt !',[]);setTimeout(talkClose,900)}});
CTXP.push(()=>{if(AREA!=='out'||aiming||RIDE.on||FRIDE.on||FGM.st||TALK.o)return [];const o=nearNpc(1.8);if(!o)return [];const M=o.mission;
  const extra=M&&M.st==='go'&&M.kind==='pain'&&M.has?' (pain)':M&&M.st==='go'&&M.kind==='lettre'&&M.has&&o.n.startsWith('Henri')?' (lettre)':'';
  return [{label:'Parler · '+o.n+extra,prio:6,fn:()=>{if(M&&M.st==='go'&&((M.kind==='pain'&&M.has)||(M.kind==='balle'&&carried&&carried.kind==='ball')))M.st='ready';
    const h=NPCS.find(q=>q.n.startsWith('Henri'));const pm=NPCS.find(q=>q.n.startsWith('Paul'));if(o===h&&pm.mission.st==='go'&&pm.mission.has){pm.mission.st='ready';missionDone(pm);h.joy=performance.now()/1000+2;toast('Henri : « Une lettre pour moi ? Merci beaucoup ! » · Mission de Paul réussie !');return}
    talkOpen(o)}}]});
/* ---------- missions ---------- */
function missionStart(o){}
function missionDone(o){const M=o.mission;if(!M||M.st==='done')return;M.st='done';o.follow=false;const pts=MISS[M.kind].pts;addPts(pts);popText('+'+pts,o.g.position.clone().add(new V3(0,2.2,0)));o.joy=performance.now()/1000+3;
  PA.burst(o.g.position.x,1.6,o.g.position.z,40,2,{c:()=>hueC(Math.random()),s:.08,life:1,h:1});toast(`Mission réussie : ${MISS[M.kind].t} (+${pts} pts)`);if(M.kind==='balle'&&carried&&carried.kind==='ball')throwProp(new V3(0,0,0),.1);
  setTimeout(()=>{M.st='new';M.has=false;M.got=0},10*60*1000)}
function missionTick(){NPCS.forEach(o=>{const M=o.mission;if(!M||M.st!=='go')return;const P=pl.position;
  if(M.kind==='marcher'&&o.follow){const b=VILLAGE.benches&&VILLAGE.benches[0];const v=b?b.getWorldPosition(new V3()):new V3(5,0,5);if(Math.hypot(o.g.position.x-v.x,o.g.position.z-v.z)<2.4){o.follow=false;M.st='ready';o.wp=[[v.x,v.z]];o.wi=0;toast('Vous êtes arrivées au banc ! Parle à Mamie Jeanne.')}}
  })}
/* bread at the bakery, letter pick-up */
CTXP.push(()=>{if(AREA!=='out'||FRIDE.on)return [];const out=[];const mm=NPCS.find(q=>q.n.startsWith('Madame Martin')).mission;
  if(mm.st==='go'&&!mm.has&&Math.hypot(pl.position.x+24,pl.position.z+56.2)<3)out.push({label:'Prendre la baguette de Mme Martin',prio:8,fn:()=>{mm.has=true;toast('Tu as la baguette ! Rapporte-la à Madame Martin.')}});
  const pm=NPCS.find(q=>q.n.startsWith('Paul')).mission;if(pm.st==='go'&&!pm.has){pm.has=true}
  return out});
/* garden help: watering / weeding any bed completes Henri's mission */
{const _fa=farmAct;farmAct=function(kind,bed,dur,tool,done){return _fa(kind,bed,dur,tool,()=>{done();if(kind==='arroser'||kind==='desherber'||kind==='semer'){const h=NPCS.find(q=>q.n.startsWith('Henri'));if(h.mission.st==='go')h.mission.st='ready'}})}}
/* tasks list */
TASKP.push(()=>NPCS.filter(o=>o.mission&&(o.mission.st==='go'||o.mission.st==='ready')).map(o=>({t:MISS[o.mission.kind].t,sub:o.mission.st==='ready'?'C’est fait : va parler à '+o.n+' !':'Pour '+o.n,state:o.mission.st==='ready'?'ready':'wait',go:[o.g.position.x,o.g.position.z-1.4],ico:'🤝'})));
/* orchard fruits and garden harvest go into the bag */
setTimeout(bagBadge,500);
