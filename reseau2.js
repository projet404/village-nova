'use strict';
/* ===== reseau2.js (après reseau.js, seulement connecté) : ce que les copains voient en plus =====
   - le cheval (ou la licorne ailée) sous un joueur à cheval, avec les pas ; le joueur est assis
   - l'auto tamponneuse d'un copain sur la piste (O3, fair3.js : c.net / c.nt) ; son voilier en mer (O10)
   - les copains sur le plan (points bleus + bouton pour les rejoindre)
   - la course de voiliers en ligne (monde/course) : on peut rejoindre la course d'un copain, classement commun
   - le courrier (courrier/<uid>) : lettres faites de phrases toutes faites (plus sûr pour les enfants)
   Champs de présence ajoutés : hr (cheval), bc (auto [x,z,cap] dans la piste), sb (voilier [x,z,cap]). */
if(NET.on&&typeof RNET!=='undefined'&&RNET.ref)(function(){
const ref=RNET.ref,ME=RNET.ME,TS=RNET.TS,modal=RNET.modal;
/* ---------- 1. ce que j'envoie ---------- */
RNET.ext.hr=()=>RIDE.on&&RIDE.h?RIDE.h.id:null;
RNET.ext.bc=()=>{const D=typeof BIGF!=='undefined'&&BIGF.drv;if(!D||!D.on||!D.me)return null;const p=D.me.g.position;return [+p.x.toFixed(2),+p.z.toFixed(2),+D.me.h.toFixed(2),BIGF.cars.indexOf(D.me)]};
/* AU21/AU22 (v198) : chacun sa propre auto (numéro envoyé = même auto, donc même couleur, chez tous) */
function bcUsed(){const u=new Set();RNET.others.forEach(o=>{const b=o.d&&o.d.bc;if(Array.isArray(b)&&!o.d.i&&b[3]!=null)u.add(b[3]|0)});return u}
function bcSwitch(){const D=BIGF.drv,cars=BIGF.cars,u=bcUsed();if(!D.me)return;const i0=cars.indexOf(D.me);if(!u.has(i0))return;
  const j=cars.findIndex((c,i)=>!u.has(i)&&!c.net);if(j<0)return;const o=D.me,n=cars[j];n.g.position.copy(o.g.position);n.h=o.h;n.vx=o.vx;n.vz=o.vz;n.word=null;n.flag.visible=false;
  o.ai=true;o.g.position.x+=rnd(-3,3);D.me=n;n.ai=false}
if(typeof DRVST!=='undefined')[DRVST,typeof DRVL!=='undefined'?DRVL:null].forEach(st=>{if(!st)return;const _s=st.start;st.start=function(){const r=_s.apply(this,arguments);try{bcSwitch()}catch(e){}return r}});
RNET.ext.sb=()=>FRIDE.on==='voilier'&&SAIL.b?[+SAIL.b.g.position.x.toFixed(1),+SAIL.b.g.position.z.toFixed(1),+SAIL.yaw.toFixed(2),SAIL.b.i|0]:null;
/* Y4 : compagnon sorti [numéro, forme] */RNET.ext.pt=()=>typeof pet!=='undefined'&&pet&&pet.root&&pet.root.parent&&pet.root.visible!==false&&pet.idx!=null?[pet.idx|0,pet.st|0]:null;
/* X4 : taille (effets géant / mini) */RNET.ext.sc=()=>Math.abs(pl.scale.y-1)>.04?+pl.scale.y.toFixed(2):null;
/* ---------- 2. chevaux, autos, voiliers des autres ---------- */
function horseOf(id){let h;if(id==='Arc-en-ciel'&&typeof licWings==='function'){h=buildHorse(0xffffff,0xff00fe,id,0xfff4fb);const mm=h.tl.children.find(o=>o.isMesh).material;let k=0;
    h.root.traverse(o=>{if(o.isMesh&&o.material===mm){o.material=T(RAINB[k%6],{tint:0xb8a8d8,ds:true,c2:0xffffff});k++}});h.ailee=true;h.uni=licWings(h)}
  else{const d=HDEF.find(x=>x[0]===id)||HDEF[0];h=buildHorse(d[1],d[2],d[0],d[3])}h.root.parent&&h.root.parent.remove(h.root);return h}
function boatOf(i){const src=(BEACH.boats[i]||BEACH.boats[0]).g,g=src.clone(true);g.visible=true;g.position.set(0,src.position.y,0);g.rotation.set(0,0,0);S.add(g);return g}
let lt=0;
VILLAGE.anim.push(t=>{const dt=clamp(t-(lt||t),0,.05);lt=t;
  RNET.others.forEach(o=>{const d=o.d||{},g=o.g;
    /* cheval */if(d.hr&&!d.i){if(!o.horse||o.horse.id!==d.hr){if(o.horse)freeObj(o.horse.root)/* AE9 */;o.horse=horseOf(d.hr);o.horse.root.position.set(0,-.69,0);g.add(o.horse.root)}
      const p=g.position,lp=o._hp||(o._hp=p.clone());const v=Math.hypot(p.x-lp.x,p.z-lp.z)/Math.max(dt,1e-3);lp.copy(p);const h=o.horse;h.spd=lerp(h.spd||0,v,Math.min(1,dt*4));h.y=0;
      if(g.visible&&Math.hypot(p.x-pl.position.x,p.z-pl.position.z)<70)horseAnim(h,dt,t)}
    else if(o.horse){freeObj(o.horse.root);o.horse=null}
    /* X4 : taille du copain (géant / mini) */const c=o.nova;{const s=+d.sc||1;if(c&&Math.abs(c.scale.y-s)>.001)c.scale.setScalar(s);if(o.tag)o.tag.position.y=1.98*Math.max(1,s)}
    /* X2 : assis dans son voilier (jambes allongées, mains sur la barre et l'écoute, comme chez soi) */if(c&&c.visible&&!d.hr&&!d.bc&&(d.sb||d.a==='fsail')){const B=c.userData.B;
      if(B.lh0){B.lh0.rotation.set(-1.45,0,-.14);B.lh1.rotation.set(-1.45,0,.14);B.lk0.rotation.x=.5;B.lk1.rotation.x=.5}/* Y3 : assis DANS le voilier (le corps descend comme chez soi) */if(B.body)B.body.position.y=.01;
      if(B.as0){B.as0.rotation.set(-1.1+Math.sin(t*.8)*.08,0,-.25);B.as1.rotation.set(-.35,0,.55);B.ae0.rotation.x=-.6;B.ae1.rotation.x=-.9}if(B.pel)B.pel.position.y=.96}
    /* assis (cheval ou auto tamponneuse) */if(c&&c.visible&&(d.hr||d.bc)){const B=c.userData.B;if(B.lh0){B.lh0.rotation.set(-1.35,0,-.35);B.lh1.rotation.set(-1.35,0,.35);B.lk0.rotation.x=1.3;B.lk1.rotation.x=1.3}
      if(B.as0){B.as0.rotation.set(-.8,0,-.1);B.as1.rotation.set(-.8,0,.1);B.ae0.rotation.x=-.5;B.ae1.rotation.x=-.5}}
    /* auto tamponneuse */if(typeof BIGF!=='undefined'){const cars=BIGF.cars;let car=cars.find(k=>k.net===o);
      if(d.bc&&!d.i){const wi=d.bc[3],me=BIGF.drv.me;
        /* même numéro que moi : celui dont le nom de compte est le plus grand change d'auto (une seule fois de chaque côté) */if(me&&wi===cars.indexOf(me)&&NET.uid>o.k){try{bcSwitch()}catch(e){}}
        const w=wi!=null?cars[wi]:null;if(w&&w!==BIGF.drv.me&&car!==w&&(!w.net||w.net===o)){if(car){car.net=null;car.nt=null}car=w;car.net=o}
        if(!car){car=cars.find(k=>k.ai&&!k.net&&!k.word&&k!==BIGF.drv.me);if(car)car.net=o}if(car){const [x,z,hh]=d.bc;car.nt={x,z,h:hh}}}
      else if(car){car.net=null;car.nt=null}}
    /* voilier (X1 : même voilier que le copain, et celui du port est caché chez moi) */if(d.sb&&!d.i&&typeof BEACH!=='undefined'){const bi=d.sb[3]|0;if(o.boat&&o.boatI!==bi){freeObj(o.boat);o.boat=null}if(!o.boat){o.boat=boatOf(bi);o.boatI=bi;o.boat.position.x=d.sb[0];o.boat.position.z=d.sb[1]}const b=o.boat,[x,z,y]=d.sb;b.position.x+=(x-b.position.x)*Math.min(1,dt*6);b.position.z+=(z-b.position.z)*Math.min(1,dt*6);
      let dr=(y+PI/2)-b.rotation.y;dr=Math.atan2(Math.sin(dr),Math.cos(dr));b.rotation.y+=dr*Math.min(1,dt*6);b.visible=g.visible||Math.hypot(x-pl.position.x,z-pl.position.z)<160}
    else if(o.boat){freeObj(o.boat);o.boat=null}
    /* Y4 : le compagnon du copain le suit */{const pk=d.pt&&!d.i&&Array.isArray(d.pt)?d.pt.join(':'):null;
      if(o.petK!==pk){if(o.pet){freeObj(o.pet.root);o.pet=null}o.petK=pk;if(pk){try{o.pet=buildPetModel(d.pt[0]|0,d.pt[1]|0);S.add(o.pet.root);o.pet.root.position.set(g.position.x+.8,0,g.position.z-.6)}catch(e){console.warn('compagnon copain',e);o.pet=null}}}
      if(o.pet){const P=o.pet,vis=g.visible&&Math.hypot(g.position.x-pl.position.x,g.position.z-pl.position.z)<70;P.root.visible=vis;
        if(vis){const keep=pet,sw=U.uSway3.value.clone();pet=P;try{updatePet(dt,t,{pos:g.position,yaw:g.rotation.y,spd:o.vs||0,act:d.a||null,jumped:false})}catch(e){}finally{pet=keep;U.uSway3.value.copy(sw)}if(!P.fly)collide(P.root.position,.2,'out')}}}});
  /* X1 : un voilier pris par un copain n'est plus au port chez moi (sinon deux voiliers l'un dans l'autre) ; les voiliers des copains sont des obstacles */
  if(typeof BEACH!=='undefined'&&typeof SAILX!=='undefined'){SAILX.length=0;const used=new Set();RNET.others.forEach(o=>{if(o.boat){used.add(o.boatI);SAILX.push(o.boat)}});
    BEACH.boats.forEach(q=>{const tk=used.has(q.i)&&q!==SAIL.b;if(tk!==!!q.taken){q.taken=tk;q.g.visible=!tk;if(tk){q.g.position.copy(q.home);q.g.rotation.set(0,0,0)}}})}
  /* nettoyage : joueur parti */if(typeof BIGF!=='undefined')BIGF.cars.forEach(k=>{if(k.net&&![...RNET.others.values()].includes(k.net)){k.net=null;k.nt=null}})});
{const _del=RNET.others.delete.bind(RNET.others);RNET.others.delete=function(k){const o=RNET.others.get(k);if(o&&o.boat){freeObj(o.boat);o.boat=null}if(o&&o.pet){freeObj(o.pet.root);o.pet=null}return _del(k)}}
/* ---------- 3. les copains sur le plan ---------- */
/* AU10 : chaque copain dessiné sur le plan comme « Tu es ici » : flèche + étiquette avec son nom, une couleur par joueur (toujours la même) */
const CPCOL=['#3346c8','#2f9a5a','#e27a1a','#9a5cff','#0aa3b8','#c8357a','#7a5a2a','#d4a20a'];
function cpColOf(n){let h=0;for(const ch of String(n))h=(h*31+ch.charCodeAt(0))>>>0;return CPCOL[h%CPCOL.length]}
{const _pf=planFrame;planFrame=function(){_pf.apply(this,arguments);const cv=$('planCv');if(!cv||!PV.base||!RNET.others)return;const x=cv.getContext('2d'),N=cv.width,kk=N/410*PV.z,k=N/410*Math.min(PV.z,2.2);
  const fs=Math.round(Math.max(4.5*N/410*Math.min(PV.z,1.6),11*N/(cv.getBoundingClientRect().width||600)));
  RNET.others.forEach(o=>{const d=o.d||{};if(d.x==null)return;const nm=String(d.n||'?').slice(0,16),col=cpColOf(nm),px=N/2+(PV.cx-(+d.x))*kk,pz=N/2+(PV.cz-(+d.z))*kk;
    if(px<-20||px>N+20||pz<-20||pz>N+20)return;const r=(o.g&&o.g.rotation.y)||+d.r||0;
    x.fillStyle=col+'33';x.beginPath();x.arc(px,pz,6*k,0,7);x.fill();
    x.save();x.translate(px,pz);x.rotate(-r);x.fillStyle=col;x.strokeStyle='#fff';x.lineWidth=1.3*k;x.beginPath();x.moveTo(0,-5.5*k);x.lineTo(3.9*k,3.9*k);x.lineTo(0,2*k);x.lineTo(-3.9*k,3.9*k);x.closePath();x.fill();x.stroke();x.restore();
    x.font=`900 ${fs}px ${FFONT}`;x.textAlign='center';x.textBaseline='top';const lb=nm+(d.i?' 🏠':''),tw=x.measureText(lb).width,ty=pz+6*k;
    x.fillStyle=col;x.beginPath();x.roundRect?x.roundRect(px-tw/2-5,ty-2,tw+10,fs+5,fs/2):x.rect(px-tw/2-5,ty-2,tw+10,fs+5);x.fill();x.fillStyle='#fff';x.fillText(lb,px,ty+1)})}}
DESTX.push(()=>{const a=[];RNET.others.forEach(o=>{const d=o.d||{};if(d.x==null)return;a.push(['👫 '+(d.n||'?'),+d.x+1.2,+d.z+1.2,'#3346c8'])});return a});
/* ---------- 4. course de voiliers en ligne ---------- */
const CR=ref('monde/course');let crsSeen=0,crsAsk=null;
window.crsAnnounce=()=>{const id=Date.now();COURSE.online={id,by:ME};COURSE.others=[];CR.set({id,by:ME,n:NET.nom,t:TS,res:null,players:{[ME]:{n:NET.nom,r:false}}}).catch(()=>{});try{ref('monde/course/players/'+ME).onDisconnect().remove()}catch(_){}};
/* T4 : salle d'attente : chaque joueur de la course est dans monde/course/players/<uid> {n, r (prêt)} ; la course part quand tous sont prêts */
const crsJoinNet=()=>{const P=ref('monde/course/players/'+ME);P.set({n:NET.nom,r:false}).catch(()=>{});try{P.onDisconnect().remove()}catch(_){}};
window.crsReadyNet=()=>{ref('monde/course/players/'+ME+'/r').set(true).catch(()=>{})};
window.crsLeaveNet=()=>{if(COURSE.online&&COURSE.ph==='lobby')ref('monde/course/players/'+ME).remove().catch(()=>{})};
window.crsSendResult=tm=>{if(!COURSE.online)return;ref('monde/course/res/'+ME).set({n:NET.nom,t:+tm.toFixed(2),id:COURSE.online.id}).catch(()=>{})};
/* attente : dès qu'au moins 2 joueurs sont là et tous prêts, on attend encore CRSWAIT s pour laisser d'autres joueurs rejoindre ;
   si un nouveau joueur arrive (pas encore prêt), l'attente s'arrête jusqu'à ce qu'il soit prêt aussi. L'invitation reste valable
   5 minutes tant que la course n'est pas partie (st:'go'), même pour ceux qui montent en voilier plus tard. */
let crsLast=null;const crsAsked=new Set();
window.crsStartedNet=()=>{if(COURSE.online)ref('monde/course/st').set('go').catch(()=>{})};
const crsOpen=v=>v&&v.id&&v.by!==ME&&v.st!=='go'&&Date.now()-v.id<300000&&!(COURSE.on&&COURSE.online&&COURSE.online.id===v.id);
function crsInvite(v){if(!crsOpen(v)||crsAsked.has(v.id)||COURSE.on||FRIDE.on!=='voilier')return;crsAsked.add(v.id);if(crsAsk)crsAsk.remove();
  crsAsk=modal(`<h2>🏁 Course de voiliers</h2><p><b>${esc(String(v.n||'Un copain'))}</b> lance une course ! Tu la rejoins ?</p><div class="row"><button id="crY">Oui, j’y vais !</button><button class="alt" id="crN">Non merci</button></div>`);
  crsAsk.querySelector('#crY').onclick=()=>{crsAsk.remove();crsAsk=null;const w=crsLast;if(FRIDE.on==='voilier'&&!COURSE.on&&crsOpen(w)&&w.id===v.id){crsStart({id:v.id,by:v.by});COURSE.online={id:v.id,by:v.by};crsJoinNet()}else toast('Trop tard : la course est déjà partie !')};
  crsAsk.querySelector('#crN').onclick=()=>{crsAsk.remove();crsAsk=null}}
CR.on('value',s=>{const v=s.val();crsLast=v;if(!v||!v.id)return;
  if(COURSE.on&&COURSE.online&&COURSE.online.id===v.id){const R=v.res||{};COURSE.others=Object.keys(R).filter(k=>k!==ME&&R[k].id===v.id).map(k=>({n:String(R[k].n||'?').slice(0,16),t:+R[k].t||0}));
    if(COURSE.ph==='lobby'){const P=v.players||{},L=Object.keys(P).sort();COURSE.pinfo=P;const was=(COURSE.plist||[]).join();COURSE.plist=L;if(L.join()!==was)crsLayout();
      const ok=L.length>=2&&L.includes(ME)&&L.every(k=>P[k]&&P[k].r);if(!ok)COURSE.waitT=0;else if(!COURSE.waitT)COURSE.waitT=performance.now()/1000+CRSWAIT;
      if(v.st==='go'&&ok)crsGo()}}
  if(v.by===ME||v.id===crsSeen)return;crsSeen=v.id;if(!crsOpen(v))return;
  if(FRIDE.on==='voilier'&&!COURSE.on)crsInvite(v);
  else if(FRIDE.on!=='voilier')RNET.netPop('🏁 '+(v.n||'Un copain')+' lance une course de voiliers au port ! Monte dans un voilier pour la rejoindre.')});
/* on monte en voilier plus tard : l'invitation arrive à ce moment-là */
{let was=null;VILLAGE.anim.push(()=>{const now=FRIDE.on;if(now==='voilier'&&was!=='voilier')setTimeout(()=>crsInvite(crsLast),600);was=now})}
/* ---------- 5. courrier ---------- */
const LETP=['Coucou ! 👋','Tu me manques !','Merci pour ton cadeau 🎁','Tu viens jouer avec moi ?','On se retrouve à la fête foraine 🎡','On se retrouve aux écuries 🐴','On fait une course de voiliers ? ⛵',
  'Bravo pour tes points ! 👏','Viens voir ma maison 🏠','Joyeux anniversaire ! 🎂','Bonne journée ! ☀️','Bonne nuit ! 🌙','Tu es mon meilleur copain / ma meilleure copine 💖','À demain ! 😊','J’ai adopté un nouveau compagnon 🐾','Mon cheval s’appelle…','Tu veux échanger des objets ?','Bisous ! 😘'];
const LET={box:[],unread:0,sent:SV.letSent&&SV.letSent.d===new Date().toDateString()?SV.letSent:{d:new Date().toDateString(),n:0}};
const LR=ref('courrier/'+ME);
LR.on('value',s=>{const v=s.val()||{},old=LET.box.length;LET.box=Object.keys(v).map(k=>Object.assign({k},v[k])).sort((a,b)=>(b.t||0)-(a.t||0));LET.unread=LET.box.filter(l=>!l.lu).length;letBtn();
  if(LET.box.length>old&&LET.box[0]&&!LET.box[0].lu&&old>=0&&LET.ready)RNET.netPop('📬 Tu as reçu une lettre de '+(LET.box[0].n||'?')+' !');LET.ready=1},()=>{LET.off=1});
function letBtn(){const b=document.querySelector('#moves [data-let]');if(b)b.textContent='📬 Courrier'+(LET.unread?' ('+LET.unread+')':'')}
{const mv=$('moves');const b=document.createElement('button');b.dataset.let='1';mv.appendChild(b);letBtn();b.addEventListener('click',e=>{e.stopPropagation();mv.hidden=true;$('movesBtn').setAttribute('aria-expanded','false');letInbox()})}
function letInbox(){const box=modal('');const draw=()=>{box.firstChild.innerHTML=`<h2>📬 Mon courrier</h2>${LET.off?'<p>Le courrier n’est pas encore activé : l’adulte responsable doit mettre à jour les règles Firebase.</p>':''}
   <div style="text-align:left;display:grid;gap:8px;max-height:46vh;overflow:auto">${LET.box.length?LET.box.map(l=>`<div style="background:${l.lu?'#f7f6fb':'#fff4c8'};border-radius:12px;padding:8px 10px"><b>De ${esc(String(l.n||'?'))}</b><div>${esc(String(l.m||''))}</div>${l.bug&&NET.admin?bugView(l):''}
     <div class="row" style="justify-content:flex-start;margin-top:4px"><button class="alt" data-rep="${esc(String(l.de||''))}" data-n="${esc(String(l.n||''))}">Répondre</button><button class="alt" data-del="${l.k}">Jeter</button>${Array.isArray(l.l)&&l.l.length===3?`<button data-lgo="${l.k}">📍 Y aller</button>`:''}</div></div>`).join(''):'<p>Ta boîte aux lettres est vide.</p>'}</div>
   <div class="row"><button data-new="1">✉️ Écrire une lettre</button><button class="alt" data-x="1">Fermer</button></div>`};draw();
  LET.box.forEach(l=>{if(!l.lu)ref('courrier/'+ME+'/'+l.k+'/lu').set(true).catch(()=>{})});
  box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.x){box.remove();return}if(b.dataset.new){box.remove();letWrite();return}
    if(b.dataset.del){ref('courrier/'+ME+'/'+b.dataset.del).remove().then(()=>setTimeout(draw,200)).catch(()=>{});return}if(b.dataset.lgo){const l=LET.box.find(q=>q.k===b.dataset.lgo);if(l&&Array.isArray(l.l)&&typeof planGo==='function'){box.remove();planGo(+l.l[1],+l.l[2])}return}if(b.dataset.bugo){const l=LET.box.find(q=>q.k===b.dataset.bugo);if(l){box.remove();bugGo(l)}return}if(b.dataset.rep){box.remove();letWrite(b.dataset.rep,b.dataset.n)}})}
function letWrite(toUid,toN){const box=modal('<h2>✉️ Écrire une lettre</h2><p>Chargement des joueurs…</p>');let to=toUid?{uid:toUid,nom:toN}:null;const pick=new Set();let place=null,showPl=false;/* AU16 : « Rejoins-moi à … » (tous les lieux du plan) */
  /* BJ8 (v222) : texte libre seulement entre l'adulte responsable et les joueurs (l'adulte écrit à tous ; les autres seulement à l'adulte) */let ADM=new Set(),txt='';const free=()=>!!NET.admin||!!(to&&ADM.has(to.uid));
  const draw=P=>{box.firstChild.innerHTML=`<h2>✉️ Écrire une lettre</h2><p style="text-align:left;margin-bottom:4px"><b>À :</b></p>
   <div style="display:flex;flex-wrap:wrap;gap:6px;max-height:20vh;overflow:auto">${P.map(p=>`<button class="${to&&to.uid===p.uid?'':'alt'}" data-to="${esc(p.uid)}" data-n="${esc(p.nom)}">${esc(p.nom)}${ADM.has(p.uid)?' 👑':''}</button>`).join('')||'<span>Personne d’autre pour l’instant.</span>'}</div>
   <p style="text-align:left;margin:10px 0 4px"><b>📍 Rendez-vous</b> :</p><div style="display:flex;flex-wrap:wrap;gap:6px"><button class="${place?'':'alt'}" data-pls="1">${place?'Rejoins-moi à '+esc(place[0])+' ✏️':'📍 Rejoins-moi à… (choisir un lieu)'}</button>${place?'<button class="alt" data-pl0="1">Sans lieu</button>':''}</div>
   ${showPl?`<div style="display:flex;flex-wrap:wrap;gap:6px;max-height:24vh;overflow:auto;margin-top:6px">${(typeof chatPlaces==='function'?chatPlaces():[]).map((d,i)=>`<button class="alt" data-pli="${i}">${esc(d[0])}</button>`).join('')}</div>`:''}
   <p style="text-align:left;margin:10px 0 4px"><b>Ta lettre</b> (choisis jusqu’à 3 phrases) :</p><div style="display:flex;flex-wrap:wrap;gap:6px;max-height:28vh;overflow:auto">${LETP.map((m,i)=>`<button class="${pick.has(i)?'':'alt'}" data-p="${i}">${esc(m)}</button>`).join('')}</div>
   ${free()?`<p style="text-align:left;margin:10px 0 4px"><b>✏️ Ton texte</b> ${NET.admin?'(toi seule peux écrire librement à tout le monde)':'(seulement pour l’adulte responsable 👑)'} :</p><textarea id="letTx" maxlength="350" rows="3" style="width:100%;box-sizing:border-box;font:inherit;border:2px solid #e4e0ee;border-radius:12px;padding:8px">${esc(txt)}</textarea>`:(ADM.size&&!NET.admin?'<p style="font-size:12.5px;text-align:left;margin:6px 0 0">✏️ Pour écrire ton propre texte, choisis l’adulte responsable 👑.</p>':'')}
   <div class="row"><button data-send="1"${to&&(pick.size||place||(free()&&txt.trim()))?'':' disabled'}>Envoyer</button><button class="alt" data-x="1">Annuler</button></div>`};
  {const tw=()=>{const tx=box.querySelector('#letTx');if(!tx||tx._ok)return;tx._ok=1;['keydown','keyup','keypress'].forEach(k=>tx.addEventListener(k,e=>e.stopPropagation()));tx.addEventListener('input',()=>{txt=tx.value;const sb=box.querySelector('[data-send]');if(sb)sb.disabled=!(to&&(pick.size||place||txt.trim()))})};
   new MutationObserver(tw).observe(box,{childList:true,subtree:true})}
  ref('admins').get().then(s=>{const v=s.val()||{};ADM=new Set(Object.keys(v).filter(k=>v[k]===true&&k!==ME));if(box._P)draw(box._P)}).catch(()=>{});
  ref('pseudos').get().then(s=>{const v=s.val()||{};const P=Object.keys(v).map(k=>({uid:v[k]&&v[k].uid,nom:String(v[k]&&v[k].nom||k).slice(0,16)})).filter(p=>p.uid&&p.uid!==ME).sort((a,b)=>a.nom.localeCompare(b.nom));
    if(to&&!P.some(p=>p.uid===to.uid))P.unshift(to);box._P=P;draw(P)}).catch(()=>{box._P=to?[to]:[];draw(box._P)});
  box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.x){box.remove();return}
    if(b.dataset.to){to={uid:b.dataset.to,nom:b.dataset.n};draw(box._P);return}
    if(b.dataset.pls){showPl=!showPl;draw(box._P);return}if(b.dataset.pl0){place=null;draw(box._P);return}
    if(b.dataset.pli!=null){const d=chatPlaces()[+b.dataset.pli];if(d)place=[String(d[0]).slice(0,40),Math.round(d[1]),Math.round(d[2])];showPl=false;draw(box._P);return}
    if(b.dataset.p!=null){const i=+b.dataset.p;if(pick.has(i))pick.delete(i);else if(pick.size<3)pick.add(i);else toast('3 phrases au plus');draw(box._P);return}
    if(b.dataset.send){const ft=free()?String(txt||'').replace(/\s+/g,' ').trim().slice(0,350):'';if(!to||!(pick.size||place||ft))return;if(LET.sent.n>=15){toast('Tu as déjà envoyé 15 lettres aujourd’hui : reviens demain !');return}
      const m=((place?'Rejoins-moi à '+place[0]+' ! ':'')+[...pick].sort((a,b)=>a-b).map(i=>LETP[i]).join(' ')+(ft?' '+ft:'')).trim().slice(0,400);
      ref('courrier/'+to.uid).push(Object.assign({de:ME,n:NET.nom,m,t:TS},place?{l:place}:{})).then(()=>{LET.sent.n++;SV.letSent=LET.sent;save();box.remove();toast('📮 Lettre envoyée à '+to.nom+' !');
        const day=new Date().toDateString();SV.letPts=SV.letPts&&SV.letPts.d===day?SV.letPts:{d:day,n:0};if(SV.letPts.n<3){SV.letPts.n++;addPts(5);toast('📮 Lettre envoyée à '+to.nom+' ! +5 pts')}})
       .catch(()=>toast('Envoi impossible : le courrier n’est pas encore activé (règles Firebase à mettre à jour par l’adulte).'))}})}
/* ---------- 5 bis. AL : bouton « 🐞 Signaler un bug » (tous les joueurs sauf l'adulte responsable) ----------
   Envoie une lettre à chaque adulte responsable (admins/<uid>) : m = « 🐞 Bug » + texte libre du joueur (le SEUL endroit où l'on écrit librement),
   bug = détails en texte JSON (lieu exact, pièce/étage, ce qu'il faisait, cheval, vol, effets, appareil…). Dans le courrier de l'adulte : détails + « Y aller ». */
function bugInfo(){const P=pl.position,r=v=>Math.round(v*100)/100,EF=typeof EFF!=='undefined'?Object.keys(EFF).filter(k=>typeof effOn==='function'&&effOn(k)):[];const ih=typeof inRoom!=='undefined'&&inRoom?inRoom.h:null;
  const d={v:typeof NOVA_V!=='undefined'?NOVA_V:0,t:new Date().toLocaleString('fr-FR'),lieu:($('sub')&&$('sub').textContent)||'',x:r(P.x),y:r(P.y),z:r(P.z),dir:r(yaw),i:AREA!=='out'?AREA:'',
    maison:ih?ih.name+(ih.type?' ('+ih.type+')':''):'',etage:ih&&typeof curLv==='function'?curLv():'',
    act:act&&act.id||'',siege:FRIDE.on||'',siegeK:FRIDE.on==='siege'&&typeof SEAT!=='undefined'?SEAT.kind:'',cheval:RIDE.on?(RIDE.h&&(RIDE.h.name||RIDE.h.id)||'oui'):'',
    vol:typeof aloftNow==='function'&&aloftNow()?1:0,nage:typeof SWIM!=='undefined'&&SWIM.on?1:0,effets:EF.join(' '),porte:typeof carried!=='undefined'&&carried?(carried.name||'objet'):'',
    place:typeof place!=='undefined'&&place?'pose un objet':'',compagnon:typeof pet!=='undefined'&&pet?'oui':'',fusion:typeof FUS!=='undefined'&&FUS.on?1:0,
    pts:SV.pts,copains:RNET.others?RNET.others.size:0,tel:GFX&&GFX.low?1:0,ecran:innerWidth+'×'+innerHeight,appareil:navigator.userAgent.slice(0,140),
    fenetres:[...document.querySelectorAll('.plan:not([hidden]),.sheet:not([hidden]),.netM')].map(e=>e.id||e.className).slice(0,6).join(' '),
    perso:typeof avBugInfo==='function'?avBugInfo():''/* BK4 (v223) */,erreurs:typeof DIAG!=='undefined'&&DIAG.E?DIAG.E.slice(-5).map(e=>e[1]).join(' | '):''};
  for(const k in d)if(d[k]===''||d[k]===0&&!['x','y','z','dir','pts','copains','etage'].includes(k))delete d[k];return d}
const BUGN={'v':'Version','t':'Heure','lieu':'Lieu','x':'x','y':'y (hauteur)','z':'z','dir':'Direction','i':'Pièce','maison':'Maison','etage':'Étage','act':'Action en cours','siege':'Activité','siegeK':'Assise','cheval':'À cheval','vol':'En vol','nage':'Dans l’eau','effets':'Effets','porte':'Porte en main','place':'Placement','compagnon':'Compagnon','fusion':'Fusion','pts':'Points','copains':'Copains en ligne','tel':'Mode téléphone','ecran':'Écran','appareil':'Appareil','fenetres':'Fenêtres ouvertes','perso':'Personnage spécial','erreurs':'Erreurs'};
function bugAsk(){const day=new Date().toDateString();SV.bugN=SV.bugN&&SV.bugN.d===day?SV.bugN:{d:day,n:0};if(SV.bugN.n>=10){toast('Tu as déjà signalé 10 bugs aujourd’hui : merci, reviens demain !');return}
  const info=bugInfo();const box=modal(`<h2>🐞 Signaler un bug</h2><p>L’adulte responsable recevra un courrier avec l’endroit exact où tu es et ce que tu fais.</p>
   <p style="text-align:left;margin:0 0 4px"><b>Qu’est-ce qui ne va pas ?</b> (pas obligatoire)</p><textarea id="bugTx" maxlength="350" rows="4" style="width:100%;box-sizing:border-box;font:inherit;border:2px solid #e4e0ee;border-radius:12px;padding:8px" placeholder="Ex. : je suis bloquée dans le mur de la cuisine"></textarea>
   <p style="font-size:12.5px;text-align:left;margin:6px 0 0">Lieu : <b>${esc(info.lieu||'?')}</b>${info.maison?' · '+esc(info.maison):''}</p><div class="row"><button data-send="1">Envoyer</button><button class="alt" data-x="1">Annuler</button></div>`);
  const tx=box.querySelector('#bugTx');tx.addEventListener('keydown',e=>e.stopPropagation());tx.addEventListener('keyup',e=>e.stopPropagation());setTimeout(()=>tx.focus(),50);
  box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.x){box.remove();return}if(!b.dataset.send)return;b.disabled=true;
    const txt=String(tx.value||'').replace(/\s+/g,' ').trim().slice(0,350),m=('🐞 Bug'+(txt?' : '+txt:'')).slice(0,390),bug=JSON.stringify(info);
    ref('admins').get().then(s=>{const A=Object.keys(s.val()||{}).filter(k=>s.val()[k]===true&&k!==ME);if(!A.length){toast('Aucun adulte responsable pour l’instant : bug non envoyé.');b.disabled=false;return}
      return Promise.all(A.map(u=>ref('courrier/'+u).push({de:ME,n:NET.nom,m,bug,t:TS}))).then(()=>{SV.bugN.n++;save();box.remove();toast('🐞 Merci ! Le bug est envoyé à l’adulte responsable.')})})
    .catch(()=>{b.disabled=false;toast('Envoi impossible pour l’instant : réessaie plus tard.')})})}
{const mv=$('moves');const b=document.createElement('button');b.dataset.bug='1';b.textContent='🐞 Signaler un bug';b.hidden=!!NET.admin;mv.appendChild(b);
 b.addEventListener('click',e=>{e.stopPropagation();mv.hidden=true;$('movesBtn').setAttribute('aria-expanded','false');bugAsk()});
 VILLAGE.anim.push(()=>{const h=!!NET.admin;if(b.hidden!==h)b.hidden=h})}
/* dans le courrier de l'adulte : détails du bug + « Y aller » */
function bugView(l){let d=null;try{d=JSON.parse(l.bug)}catch(e){}if(!d)return '';return `<div style="font-size:12.5px;margin-top:4px;background:#fff;border-radius:10px;padding:6px 8px">${Object.keys(d).map(k=>`<div><b>${esc(BUGN[k]||k)}</b> : ${esc(String(d[k]))}</div>`).join('')}</div><div class="row" style="justify-content:flex-start;margin-top:4px"><button class="alt" data-bugo="${l.k}">📍 Y aller</button></div>`}
function bugGo(l){let d=null;try{d=JSON.parse(l.bug)}catch(e){}if(!d)return;if(d.i&&/^room\d+$/.test(d.i)&&typeof joinRoom==='function'){joinRoom({d:{i:d.i,x:d.x-.7,y:d.y,z:d.z-.3,n:l.n||'?'}});return}
  if(!d.i&&typeof planGo==='function'){planGo(d.x,d.z);setTimeout(()=>{if(AREA==='out'&&!inRoom){pl.position.y=Math.max(pl.position.y,d.y||0)}},50);return}toast('Ce lieu ne peut pas être rejoint directement : '+(d.lieu||'?'))}
/* ---------- 6. course d'anneaux dans le ciel en ligne (monde/ciel, etoiles.js) : même principe que la course de voiliers ---------- */
if(typeof ECR!=='undefined'){const EC=ref('monde/ciel');let ecSeen=0,ecAsk=null,ecLast=null;const ecAsked=new Set();
window.ecrAnnounce=()=>{const id=Date.now();ECR.online={id,by:ME};ECR.others=[];EC.set({id,by:ME,n:NET.nom,t:TS,res:null,players:{[ME]:{n:NET.nom,r:false}}}).catch(()=>{});try{ref('monde/ciel/players/'+ME).onDisconnect().remove()}catch(_){}};
const ecJoin=()=>{const P=ref('monde/ciel/players/'+ME);P.set({n:NET.nom,r:false}).catch(()=>{});try{P.onDisconnect().remove()}catch(_){}};
window.ecrReadyNet=()=>{ref('monde/ciel/players/'+ME+'/r').set(true).catch(()=>{})};
window.ecrLeaveNet=()=>{if(!ECR.online)return;if(ECR.ph==='lobby')ref('monde/ciel/players/'+ME).remove().catch(()=>{});
  /* AE3 : quitter pendant la course = abandon visible par les autres */else if(!ECR.myT)ref('monde/ciel/res/'+ME).set({n:NET.nom,ab:1,id:ECR.online.id}).catch(()=>{})};
window.ecrSendResult=tm=>{if(!ECR.online)return;ref('monde/ciel/res/'+ME).set({n:NET.nom,t:+tm.toFixed(2),id:ECR.online.id}).catch(()=>{})};
window.ecrStartedNet=()=>{if(ECR.online)ref('monde/ciel/st').set('go').catch(()=>{})};
const ecOpen=v=>v&&v.id&&v.by!==ME&&v.st!=='go'&&Date.now()-v.id<300000&&!(ECR.on&&ECR.online&&ECR.online.id===v.id);
function ecInvite(v){if(!ecOpen(v)||ecAsked.has(v.id)||ECR.on||!flyAny())return;ecAsked.add(v.id);if(ecAsk)ecAsk.remove();
  ecAsk=modal(`<h2>🏁 Course d’anneaux dans le ciel</h2><p><b>${esc(String(v.n||'Un copain'))}</b> lance une course d’anneaux ! Tu la rejoins ?</p><div class="row"><button id="ecY">Oui, je m’envole !</button><button class="alt" id="ecN">Non merci</button></div>`);
  ecAsk.querySelector('#ecY').onclick=()=>{ecAsk.remove();ecAsk=null;const w=ecLast;if(flyAny()&&!ECR.on&&ecOpen(w)&&w.id===v.id){if(typeof ETM!=='undefined'&&ETM.on)etmStop();ecrStart({id:v.id,by:v.by});ECR.online={id:v.id,by:v.by};ecJoin()}else toast('Trop tard : la course est déjà partie !')};
  ecAsk.querySelector('#ecN').onclick=()=>{ecAsk.remove();ecAsk=null}}
EC.on('value',s=>{const v=s.val();ecLast=v;if(!v||!v.id)return;
  if(ECR.on&&ECR.online&&ECR.online.id===v.id){const R=v.res||{};ECR.others=Object.keys(R).filter(k=>k!==ME&&R[k].id===v.id).map(k=>({n:String(R[k].n||'?').slice(0,16),t:+R[k].t||0,ab:!!R[k].ab}));
    /* AE3 : un copain a quitté pendant la course ; si tous les autres ont quitté, la course s'arrête (plus de bouton « Quitter » qui reste) */
    if(ECR.ph!=='lobby'&&!ECR.myT){const ab=Object.keys(R).filter(k=>k!==ME&&R[k].id===v.id&&R[k].ab);ECR.abSeen=ECR.abSeen||new Set();
      ab.forEach(k=>{if(!ECR.abSeen.has(k)){ECR.abSeen.add(k);RNET.netPop('🚪 '+String(R[k].n||'Un copain').slice(0,16)+' a quitté la course d’anneaux.')}});
      const rivals=(ECR.plist||[]).filter(k=>k!==ME);if(rivals.length&&rivals.every(k=>R[k]&&R[k].id===v.id&&R[k].ab)){ecrStop();toast('Tous les autres joueurs ont quitté : la course d’anneaux s’arrête.')}}
    if(ECR.ph==='lobby'){const P=v.players||{},L=Object.keys(P).sort();ECR.pinfo=P;const was=(ECR.plist||[]).join();ECR.plist=L;if(L.join()!==was)ecrLayout();
      const ok=L.length>=2&&L.includes(ME)&&L.every(k=>P[k]&&P[k].r);if(!ok)ECR.waitT=0;else if(!ECR.waitT)ECR.waitT=performance.now()/1000+CRSWAIT;
      if(v.st==='go'&&ok)ecrGo()}}
  if(v.by===ME||v.id===ecSeen)return;ecSeen=v.id;if(!ecOpen(v))return;
  if(flyAny()&&!ECR.on)ecInvite(v);
  else if(!flyAny())RNET.netPop('🏁 '+(v.n||'Un copain')+' lance une course d’anneaux dans le ciel ! Envole-toi (ailes, jetpack, licorne…) pour la rejoindre.')});
/* on s'envole plus tard : l'invitation arrive à ce moment-là */
{let was=false;VILLAGE.anim.push(()=>{const now=flyAny();if(now&&!was)setTimeout(()=>ecInvite(ecLast),600);was=now})}}
})();
