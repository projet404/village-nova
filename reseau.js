'use strict';
/* ===== Jeu en ligne (chargé en dernier, seulement si connecté avec un compte : NET.on, voir compte.js) =====
   sauvegarde dans le nuage (saves/<pseudo>, copie de secours par jour de la semaine saves_bak/<pseudo>/<0-6>),
   joueurs visibles sur la carte (monde/joueurs/<uid>, copies de Nova faites par snapNpc de npc2.js), phrases toutes faites (monde/bulles),
   échanges et cadeaux d'objets du sac, de meubles et de points (monde/echanges/<uidA_uidB>), menu « En ligne », outils de l'adulte responsable. */
const RNET={ext:{},others:new Map(),dirty:0,conn:false,ses:Math.random().toString(36).slice(2,10),trade:null,lastSend:0,sent:{},look:'',
  PHR:['Salut ! 👋','Ça va ?','On joue ensemble ?','Suis-moi !','Viens voir !','Attends-moi !','On fait la course ? 🏁','Allons à la fête foraine 🎡','Allons à l’écurie 🐴','On va nager ? 🏊','Tu veux échanger ?','Merci ! 😊','Bravo ! 👏','Trop bien ! 🤩','Oui 👍','Non 👎','Je reviens 🔜','À plus tard ! 👋','😂','❤️','🌟','😮']};
if(NET.on)(function(){
const db=NET.db,ME=NET.uid,TS=firebase.database.ServerValue.TIMESTAMP,ref=p=>db.ref(p);
const q=id=>document.getElementById(id);
/* ---------- 1. sauvegarde dans le nuage ---------- */
const _save=save;save=function(){SV._t=Date.now();RNET.dirty=1;_save()};
function upload(){if(NET.readonly||!RNET.dirty)return;RNET.dirty=0;const d=JSON.stringify(SV);
  ref('saves/'+NET.p).set({d,t:SV._t||Date.now(),v:NET.v,s:RNET.ses}).catch(e=>{RNET.dirty=1;console.warn('sauvegarde en ligne',e);if(String(e&&e.code||e).toUpperCase().includes('PERMISSION')){NET.readonly=true;toast('Sauvegarde en ligne refusée : reconnecte-toi (compte réinitialisé ?)')}})}
setInterval(upload,6000);
addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')upload()});addEventListener('pagehide',upload);
/* première sauvegarde de la séance : on marque la séance (s) et on garde une copie de secours du jour si elle date d'avant aujourd'hui */
setTimeout(()=>{if(NET.readonly)return;SV._t=SV._t||Date.now();RNET.dirty=1;upload();const day=new Date().getDay(),bk=ref('saves_bak/'+NET.p+'/'+day);
  bk.child('t').get().then(s=>{const old=s.val()||0;if(Date.now()-old>12*3600e3)bk.set({d:JSON.stringify(SV),t:Date.now(),v:NET.v,pts:SV.pts|0})}).catch(()=>{});
  /* même compte ouvert sur un autre appareil : on met cette fenêtre en pause pour ne pas écraser la partie */
  ref('saves/'+NET.p+'/s').on('value',s=>{const v=s.val();if(v&&v!==RNET.ses&&!NET.readonly){NET.readonly=true;modal(`<h2>Partie ouverte ailleurs</h2><p>Ton compte vient d’être ouvert sur un autre appareil (ou ta partie a été restaurée par l’adulte responsable). Cette fenêtre ne sauvegarde plus.</p><div class="row"><button id="nmR">Recharger</button></div>`).querySelector('#nmR').onclick=()=>location.reload()}})},1500);
if(NET.readonly)setTimeout(()=>toast('Une nouvelle version du jeu existe : recharge la page pour sauvegarder.'),4000);

/* ---------- 2. styles + menu ---------- */
const st=document.createElement('style');st.textContent=`
.netM{position:fixed;inset:0;z-index:70;display:grid;place-items:center;background:rgba(31,26,43,.45);padding:12px}
.netM>div{background:#fff;border-radius:22px;padding:20px 20px 16px;width:min(420px,100%);max-height:calc(100dvh - 24px);overflow:auto;text-align:center;box-shadow:0 12px 40px rgba(31,26,43,.3);border-top:10px solid #3346c8}
.netM h2{margin:0 0 6px;font-size:23px}.netM p{margin:0 0 12px;color:var(--soft)}.netM .row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px}
.netM button,#netPan button{font:inherit;font-weight:800;font-size:15px;border:0;border-radius:12px;min-height:44px;padding:0 14px;cursor:pointer;background:#3346c8;color:#fff}
.netM button.alt,#netPan button.alt{background:#f3f1f8;color:var(--ink)}.netM input,#netPan input{font:inherit;font-size:17px;padding:8px 10px;border:2px solid #e6e2ef;border-radius:10px;width:100%;margin:4px 0}
#netPan{position:fixed;z-index:60;right:max(10px,env(safe-area-inset-right,0px));top:calc(env(safe-area-inset-top,0px) + 70px);width:min(360px,calc(100vw - 20px));max-height:calc(100dvh - 90px);overflow:auto;background:#fff;border-radius:20px;box-shadow:0 12px 40px rgba(31,26,43,.3);padding:12px}
#netPan header{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}#netPan header button{flex:1;padding:0 8px;background:#f3f1f8;color:var(--ink)}#netPan header button.on{background:#3346c8;color:#fff}
#netPan .pl{display:flex;align-items:center;gap:8px;padding:8px;border-radius:12px;background:#f7f6fb;margin-bottom:6px;text-align:left}#netPan .pl b{flex:1}#netPan .pl span{font-size:13px;color:var(--soft)}
#netPan .pl button{min-height:38px;font-size:14px;padding:0 10px}#netPan .phr{display:grid;grid-template-columns:1fr 1fr;gap:6px}#netPan .phr button{background:#eef1ff;color:var(--ink);font-weight:500;font-size:14px;min-height:40px}
#netPan .x{float:right;background:none;color:var(--soft);min-height:30px}#netPan h3{margin:12px 0 6px;font-size:16px;text-align:left}#netPan .sm{font-size:13px;color:var(--soft);text-align:left;margin:4px 0}
.tradeG{display:grid;grid-template-columns:1fr 1fr;gap:10px;text-align:left}.tradeG>div{background:#f7f6fb;border-radius:12px;padding:8px;min-height:90px}.tradeG h4{margin:0 0 6px;font-size:14px}
.tradeG .chip{display:flex;align-items:center;gap:4px;font-size:14px;margin:3px 0}.tradeG .chip button{min-height:28px;padding:0 8px;font-size:13px;margin-left:auto}
.tradeI{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px;max-height:30vh;overflow:auto}.tradeI button{background:#eef1ff!important;color:var(--ink)!important;font-weight:500!important;font-size:13px!important;text-align:left}`;
document.head.appendChild(st);
const stopEv=el=>['pointerdown','pointerup','touchstart','touchend','keydown','keyup','wheel'].forEach(ev=>el.addEventListener(ev,e=>e.stopPropagation()));
function modal(html,cls){const d=document.createElement('div');d.className='netM';if(cls)d.classList.add(cls);d.innerHTML=`<div>${html}</div>`;stopEv(d);document.body.appendChild(d);return d}
const btn=document.createElement('button');btn.className='pill';btn.id='netBtn';btn.textContent='👋 En ligne';btn.setAttribute('aria-expanded','false');
const tr=document.querySelector('.tr');if(tr)tr.insertBefore(btn,q('objBtn')||tr.firstChild);
const pan=document.createElement('div');pan.id='netPan';pan.hidden=true;document.body.appendChild(pan);let tab='j';
btn.onclick=()=>{pan.hidden=!pan.hidden;btn.setAttribute('aria-expanded',!pan.hidden);if(!pan.hidden)renderPan()};
stopEv(pan);let panT=0;const panSoon=()=>{if(tab!=='j'||pan.hidden||panT)return;panT=setTimeout(()=>{panT=0;renderPan()},800)};
function online(){return [...RNET.others.values()].filter(o=>o.d&&o.d.n)}
function btnCount(){const n=online().length;btn.textContent=n?`👋 En ligne · ${n}`:'👋 En ligne'}
function dist(o){return Math.hypot(o.d.x-pl.position.x,o.d.z-pl.position.z)}
function renderPan(){if(pan.hidden)return;const T=[['j','Joueurs'],['d','Discuter'],['c','Mon compte']];
  let h=`<header>${T.map(([k,l])=>`<button data-t="${k}" class="${tab===k||(k==='d'&&tab==='l')?'on':''}">${l}</button>`).join('')}<button class="alt" data-t="x" aria-label="Fermer">✕</button></header>`;
  if(tab==='j'){const L_=online().sort((a,b)=>dist(a)-dist(b));
    h+=L_.length?L_.map(o=>`<div class="pl"><b>${esc(o.d.n)}</b><span>${o.d.i?'dans une maison':Math.round(dist(o))+' m'}</span>${o.d.i?(typeof joinRoom==='function'&&/^room\d+$/.test(o.d.i)?`<button class="alt" data-goh="${o.k}">Rejoindre</button>`:''):`<button class="alt" data-go="${o.k}">Rejoindre</button>`}<button data-tr="${o.k}">Échanger</button></div>`).join('')
      :`<p class="sm">Personne d’autre n’est connecté pour l’instant. Quand tes copains joueront, tu les verras ici et sur la carte !</p>`;
    h+=`<p class="sm">« Rejoindre » te téléporte à côté (5 points). Approche-toi d’un joueur pour lui faire un cadeau ou un échange.</p>`;
    if(NET.admin)h+=`<h3>👑 Adulte responsable</h3><button class="alt" data-adm="1" style="width:100%">Gérer les comptes (mots de passe oubliés, sauvegardes)</button><button class="alt" data-cnx="1" style="width:100%;margin-top:6px">📅 Journal des connexions</button>`}
  else if(tab==='d'||tab==='l'){/* AC3 : messages à un ou plusieurs copains choisis (plus de bulle au-dessus de la tête), lieu de rendez-vous « Allons à… » */
    const L_=online().sort((a,b)=>dist(a)-dist(b));[...chatTo].forEach(k=>{if(!RNET.others.has(k))chatTo.delete(k)});
    if(!L_.length)h+=`<p class="sm">Personne d’autre n’est connecté pour l’instant : tu pourras discuter quand tes copains joueront.</p>`;
    else if(tab==='l'){const P_=chatPlaces();h+=`<h3>📍 Allons à… (choisis le lieu)</h3><div class="lieux">${P_.map((d,i)=>`<button data-pl="${i}">${esc(d[0])}</button>`).join('')}</div><button class="alt" data-t="d" style="width:100%;margin-top:8px">↩️ Retour</button>`}
    else{h+=`<h3>1. À qui ?</h3><div class="to">${L_.map(o=>{const on=chatTo.has(o.k);return `<button data-to="${o.k}" class="${on?'on':''}" aria-pressed="${on}">${on?'✅ ':''}${esc(o.d.n)}</button>`}).join('')}${L_.length>1?`<button class="alt" data-to="*">Tout le monde</button>`:''}</div>
      <h3>2. Ton message</h3><button data-lieu="1" style="width:100%;margin-bottom:6px">📍 Allons à… (choisir un lieu)</button><div class="phr">${RNET.PHR.map((p,i)=>`<button data-ph="${i}">${esc(p)}</button>`).join('')}</div>
      <p class="sm">Le message s’ouvre seulement chez les copains choisis.</p>`}}
  else{h+=`<p class="sm">Connecté(e) en tant que <b>${esc(NET.nom)}</b> (pseudo : ${esc(NET.p)}).</p><p class="sm">Ta partie est sauvegardée en ligne toute seule : tu la retrouves sur n’importe quel téléphone ou ordinateur.</p>
      <h3>Changer de mot de passe</h3><input type="password" id="npO" placeholder="Mot de passe actuel" autocomplete="current-password"><input type="password" id="npN" placeholder="Nouveau mot de passe (6 caractères ou plus)" autocomplete="new-password">
      <button id="npGo" style="width:100%;margin-top:4px">Changer</button><p class="sm" id="npMsg"></p><h3>Version du jeu</h3><p class="sm">Version ${NET.v||(typeof NOVA_V!=='undefined'?NOVA_V:'?')}</p><h3>Quitter</h3><button class="alt" id="nOut" style="width:100%">Se déconnecter (changer de joueur)</button>`;
    if(!NET.admin)h+=`<p class="sm" id="admHint"></p>`}
  pan.innerHTML=h;
  if(tab==='c'){q('npGo').onclick=changePw;q('nOut').onclick=logout;
    if(!NET.admin)ref('admins').get().then(s=>{if(!s.exists()&&q('admHint')){q('admHint').innerHTML=`Personne n’est encore « adulte responsable ». Si tu es le parent qui a installé Nova : <button class="alt" id="beAdm">Devenir l’adulte responsable</button>`;q('beAdm').onclick=()=>ref('admins/'+ME).set(true).then(()=>{NET.admin=true;toast('Tu es l’adulte responsable 👑');tab='j';renderPan()}).catch(e=>toast('Refusé : '+e.code))}}).catch(()=>{})}}
pan.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.t){if(b.dataset.t==='x'){pan.hidden=true;btn.setAttribute('aria-expanded','false')}else{tab=b.dataset.t;renderPan()}return}
  if(b.dataset.go){const o=RNET.others.get(b.dataset.go);if(o&&typeof planGo==='function'){pan.hidden=true;planGo(o.d.x+1.6,o.d.z+.8)}return}
  if(b.dataset.goh){const o=RNET.others.get(b.dataset.goh);if(o){pan.hidden=true;joinRoom(o)}return}
  if(b.dataset.tr){tradeAsk(b.dataset.tr);return}
  if(b.dataset.to){if(b.dataset.to==='*'){const all=online().map(o=>o.k);if(all.every(k=>chatTo.has(k)))chatTo.clear();else all.forEach(k=>chatTo.add(k))}else if(chatTo.has(b.dataset.to))chatTo.delete(b.dataset.to);else chatTo.add(b.dataset.to);renderPan();return}
  if(b.dataset.lieu){if(!chatTo.size){toast('Choisis d’abord à qui écrire (1. À qui ?)');return}tab='l';renderPan();return}
  if(b.dataset.pl){const d=chatPlaces()[+b.dataset.pl];if(d&&sendMsg('📍 Rendez-vous : '+d[0].replace(/\s*\(.*\)\s*$/,'')+' !',[d[0],+(+d[1]).toFixed(1),+(+d[2]).toFixed(1)])){tab='d';pan.hidden=true;btn.setAttribute('aria-expanded','false')}return}
  if(b.dataset.ph){if(sendMsg(RNET.PHR[+b.dataset.ph])){pan.hidden=true;btn.setAttribute('aria-expanded','false')}return}
  if(b.dataset.adm){adminPanel();return}
  if(b.dataset.cnx){cnxPanel();return}});
function changePw(){const o=q('npO').value,n=q('npN').value,m=q('npMsg');if(n.length<6){m.textContent='Le nouveau mot de passe doit avoir au moins 6 caractères.';return}
  const u=NET.auth.currentUser,cred=firebase.auth.EmailAuthProvider.credential(u.email,o);
  u.reauthenticateWithCredential(cred).then(()=>u.updatePassword(n)).then(()=>{m.textContent='C’est fait ! Note bien ton nouveau mot de passe.';q('npO').value=q('npN').value=''})
   .catch(e=>m.textContent=netErrText(e))}
function logout(){RNET.dirty=1;upload();ref('monde/joueurs/'+ME).remove().finally(()=>NET.auth.signOut().then(()=>location.reload()))}

/* ---------- 3. ma présence ---------- */
const meRef=ref('monde/joueurs/'+ME);
/* heure commune : heure du serveur Firebase (jour/nuit et train identiques chez tous les joueurs) */
ref('.info/serverTimeOffset').on('value',s=>{SRVOFF=+s.val()||0});
if(typeof AMB!=='undefined'){AMB.lock=true;if(AMB.lab)AMB.lab()}
ref('.info/connected').on('value',s=>{RNET.conn=!!s.val();if(RNET.conn){meRef.onDisconnect().remove();RNET.look='';RNET.hk='';RNET.lastSend=0}});
/* AP : journal des connexions, lisible seulement par l'adulte responsable : connexions/<uid>/<id> = {p pseudo, n nom, a arrivée, f départ (ou dernier signe de vie, chaque minute)}.
   Page cachée (téléphone en veille, autre onglet) = départ ; retour = nouvelle ligne (fusionnées à l'affichage si moins de 3 min d'écart). */
const CNX={k:null,c:false};
function cnxOpen(){if(CNX.k||!CNX.c||document.hidden)return;const r=ref('connexions/'+ME).push();CNX.k=r;
  r.set({p:NET.p||'',n:String(NET.nom||NET.p||'?').slice(0,16),a:TS,f:TS}).catch(()=>{});r.onDisconnect().update({f:TS}).catch(()=>{})}
function cnxClose(){const r=CNX.k;if(!r)return;CNX.k=null;r.update({f:TS}).catch(()=>{});r.onDisconnect().cancel().catch(()=>{})}
ref('.info/connected').on('value',s=>{CNX.c=!!s.val();if(CNX.c){CNX.k=null;cnxOpen()}else CNX.k=null});
document.addEventListener('visibilitychange',()=>{if(document.hidden)cnxClose();else cnxOpen()});
setInterval(()=>{if(CNX.k&&CNX.c)CNX.k.update({f:TS}).catch(()=>{})},60000);
/* ménage : chacun efface ses propres connexions de plus de 60 jours */
setTimeout(()=>ref('connexions/'+ME).get().then(s=>{const lim=Date.now()-60*864e5,u={};s.forEach(c=>{const v=c.val()||{};if(!((v.f||v.a||0)>lim))u[c.key]=null});if(Object.keys(u).length)ref('connexions/'+ME).update(u).catch(()=>{})}).catch(()=>{}),20000);
function myHouses(){return ((SV.own&&SV.own.H)||[]).map(t=>'h:'+t).concat(Object.keys(SV.lots||{}).filter(i=>SV.lots[i]&&SV.lots[i].cfg).map(i=>'l:'+i))}
function myLook(){const L_=SV.lo||{};return {ch:SV.ch,o:L_.o|0,oc:L_.oc==null?null:L_.oc,h:L_.h|0,hc:L_.hc==null?0xe4e6f0:L_.hc,e:L_.e||'#f0a030',sk:L_.sk==null?null:L_.sk,sh:L_.sh==null?-1:L_.sh/* AN : peau, chaussures */,acc:Object.values(L_.a||{}).map(i=>ACC[i]&&ACC[i].n).filter(Boolean),f:typeof FUS!=='undefined'&&FUS.on?FUS.name:null,fs:typeof FUS!=='undefined'&&FUS.on?FUS.st|0:null/* AG1 : forme du compagnon de la fusion */,fo:typeof FUS!=='undefined'&&FUS.on&&SV.fusOff&&SV.fusOff[FUS.name]&&SV.fusOff[FUS.name].length?SV.fusOff[FUS.name]:null/* v205 (AU15) : parties enlevées */}}
const wv=new V3(),wq=new THREE.Quaternion(),we=new THREE.Euler();
function inside(){return AREA!=='out'||!!inRoom}
setInterval(()=>{if(!RNET.conn)return;const now=performance.now();pl.getWorldPosition(wv);pl.getWorldQuaternion(wq);we.setFromQuaternion(wq,'YXZ');
  /* AC1 : on envoie aussi sa vitesse (m/s) : chez les autres, la copie est « prévue » entre deux envois au lieu de rattraper par à-coups */
  const el_=RNET._lt?Math.max(.05,(now-RNET._lt)/1000):0;let vx_=0,vz_=0;if(el_&&RNET._lp&&el_<1.5){vx_=(wv.x-RNET._lp.x)/el_;vz_=(wv.z-RNET._lp.z)/el_;if(Math.hypot(vx_,vz_)>40)vx_=vz_=0}RNET._lp=wv.clone();RNET._lt=now;
  const d={x:+wv.x.toFixed(2),y:+wv.y.toFixed(2),z:+wv.z.toFixed(2),r:+we.y.toFixed(2),vx:+vx_.toFixed(1),vz:+vz_.toFixed(1),a:act&&act.id||'',i:inside()?(AREA!=='out'?AREA:1):0/* pièce où l'on est : les joueurs dans la même maison se voient */,m:RIDE.on?'r':(typeof SWIM!=='undefined'&&SWIM.on?'s':'')},o=RNET.sent;
  /* champs ajoutés par d'autres fichiers (reseau2.js : cheval, auto tamponneuse, voilier…) */for(const k in RNET.ext){let v=null;try{v=RNET.ext[k]()}catch(e){}if(v!=null)d[k]=v}
  /* Y4 : posture exacte (sauf marche simple, refaite chez les autres) ; la danse est rejouée chez eux à partir de son temps */
  try{if(act&&act.id==='danse')d.at=+act.t.toFixed(1);else{const dgr=typeof DGR!=='undefined'&&DGR.on/* v190 : assise sur un compagnon spécial : posture envoyée, pas de marche */,air=pl.position.y>groundNow+.05,walk=spd>.4&&!air&&!dgr;
    const simple=!dgr&&!act&&!useHold&&!carried&&!aiming&&!air&&!SWIM.on&&!RIDE.on&&!FRIDE.on&&!(typeof heldItem==='function'&&heldItem())&&!(typeof ANTR!=='undefined'&&ANTR.a);
    if(!simple){d.P=poseEnc();if(walk)d.W=1}}if(useHold)d.uh=String(useHold)}catch(e){}
  const xs=JSON.stringify(Object.keys(RNET.ext).map(k=>d[k]));d._x=xs;
  const moved=d.P!==o.P||d.uh!==o.uh||d._x!==o._x||Math.hypot(d.x-(o.x||0),d.z-(o.z||0),d.y-(o.y||0))>.04||Math.abs(d.r-(o.r||0))>.05||Math.hypot(d.vx-(o.vx||0),d.vz-(o.vz||0))>.5||d.a!==o.a||d.i!==o.i||d.m!==o.m;
  if(!moved&&now-RNET.lastSend<5000)return;RNET.lastSend=now;RNET.sent=d;
  const lk=JSON.stringify(myLook()),up=Object.assign({n:NET.nom,t:TS,ms:Date.now()/* AG (AB2/AD4) : heure d'envoi, pour rejouer les positions au bon rythme chez les autres */},d);delete up._x;for(const k in RNET.ext)if(up[k]==null)up[k]=null;['P','W','at','uh'].forEach(k=>{if(up[k]==null)up[k]=null});if(lk!==RNET.look){RNET.look=lk;up.L=JSON.parse(lk)}
  /* Q5 : mes maisons (pour « Maison de … » sur le plan des autres) */{const hk=JSON.stringify(myHouses());if(hk!==RNET.hk){RNET.hk=hk;up.H=JSON.parse(hk)}}
  meRef.update(up).catch(()=>{})},220);

/* ---------- 3 bis. maisons et terrains partagés (monde/maisons) ----------
   h_<type> = {u,n,it,pl} (meubles et plan d'une maison achetée, en texte JSON) ; t<numéro> = {u,n,cfg} (terrain du Quartier des Bâtisseurs).
   Le premier qui achète une maison la « possède » chez tout le monde ; les autres la visitent avec ses meubles (housing.js HREM, lots.js LREM). */
{const MR=ref('monde/maisons');let ready=false;const sent={};
 const got=(k,v)=>{try{if(k.startsWith('h_'))hRemote(k.slice(2),v);else if(k[0]==='t')lotRemote(+k.slice(1),v)}catch(e){console.warn('maison partagée',e)}};
 MR.once('value').then(()=>{ready=true}).catch(()=>{});
 MR.on('child_added',s=>got(s.key,s.val()));MR.on('child_changed',s=>got(s.key,s.val()));MR.on('child_removed',s=>got(s.key,null));
 setInterval(()=>{if(!ready||!RNET.conn||NET.readonly)return;const want={};
   (SV.own.H||[]).forEach(t=>{if(!/^[A-Za-z0-9_-]+$/.test(t))return;const s=SV.houses[t]||{};want['h_'+t]={it:JSON.stringify((s.items||[]).map(i=>Object.assign({id:i.id,x:i.x,z:i.z,r:i.r,lv:i.lv|0},i.off?{off:1}:{},i.sz?{sz:i.sz}:{},i.c!=null?{c:i.c}:{}))),pl:s.plan?JSON.stringify(s.plan):'',/* AK : jardin */j:SV.jard&&SV.jard[t]&&SV.jard[t].length?JSON.stringify(SV.jard[t]):'',/* v206 (AZ5) : maison fermée à clé */lk:SV.lock&&SV.lock[t]?1:''}});
   Object.keys(SV.lots||{}).forEach(i=>{const s=SV.lots[i];if(s)want['t'+i]={cfg:s.cfg?JSON.stringify(s.cfg):''}});
   const cur=k=>k.startsWith('h_')?HREM[k.slice(2)]:LREM[+k.slice(1)];
   for(const k in want){const c=cur(k);if(c&&c.u&&c.u!==ME)continue;/* déjà à quelqu'un d'autre : chez les autres, c'est la sienne qu'on voit */
     const w=Object.assign({u:ME,n:NET.nom},want[k]),ks=Object.keys(w),ws=JSON.stringify(ks.map(q=>w[q]));
     if(c&&JSON.stringify(ks.map(q=>c[q]??''))===ws){sent[k]=ws;continue}if(sent[k]===ws)continue;sent[k]=ws;
     ref('monde/maisons/'+k).set(Object.assign({t:TS},w)).catch(e=>console.warn('maison partagée',k,e))}
   /* maisons et terrains qui ne sont plus à moi */
   Object.keys(HREM).forEach(t=>{const k='h_'+t;if(HREM[t]&&HREM[t].u===ME&&!want[k]&&sent[k]!=='x'){sent[k]='x';ref('monde/maisons/'+k).remove().catch(()=>{})}});
   Object.keys(LREM).forEach(i=>{const k='t'+i;if(LREM[i]&&LREM[i].u===ME&&!want[k]&&sent[k]!=='x'){sent[k]='x';ref('monde/maisons/'+k).remove().catch(()=>{})}})},3000)}

/* ---------- 4. les autres joueurs ---------- */
function label(text,bg,fg,sc){const c=document.createElement('canvas'),x=c.getContext('2d'),f='800 40px "M PLUS Rounded 1c",system-ui,sans-serif';x.font=f;
  const w=Math.min(1000,Math.ceil(x.measureText(text).width)+44);c.width=w;c.height=64;x.font=f;x.fillStyle=bg;x.beginPath();x.roundRect?x.roundRect(2,2,w-4,60,28):x.rect(2,2,w-4,60);x.fill();
  x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.fillText(text,w/2,34);const t=new THREE.CanvasTexture(c);
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false}));s.scale.set(w/64*(sc||.2),sc||.2,1);s.renderOrder=5;return s}
function dropSprite(s){if(!s)return;s.parent&&s.parent.remove(s);s.material.map.dispose();s.material.dispose()}
/* O14 : petit message en haut quand un joueur se connecte / se déconnecte (disparaît tout seul) */
const NPOP=document.createElement('div');NPOP.id='netPop';document.body.appendChild(NPOP);
{const st=document.createElement('style');st.textContent='#netPop{position:fixed;top:calc(64px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);z-index:9999;display:flex;flex-direction:column;align-items:center;gap:6px;pointer-events:none}#netPop div{background:rgba(255,255,255,.95);color:#33306a;font:800 15px "M PLUS Rounded 1c",system-ui,sans-serif;padding:7px 16px;border-radius:20px;box-shadow:0 3px 12px rgba(0,0,0,.2);transition:opacity .4s,transform .4s;opacity:0;transform:translateY(-12px)}#netPop div.on{opacity:1;transform:none}';document.head.appendChild(st)}
function netPop(txt){const d=document.createElement('div');d.textContent=txt;NPOP.appendChild(d);while(NPOP.children.length>3)NPOP.firstChild.remove();requestAnimationFrame(()=>d.classList.add('on'));setTimeout(()=>{d.classList.remove('on');setTimeout(()=>d.remove(),450)},3200)}
const BQ=[];let building=false;
function buildNext(){if(building||!BQ.length)return;const sh=q('sheet');if(sh&&!sh.hidden){setTimeout(buildNext,1500);return}
  building=true;const o=BQ.shift();setTimeout(()=>{try{if(RNET.others.get(o.k)===o&&o.d&&o.d.L){const L_=o.d.L,cfg={ch:L_.ch,o:OUT[L_.o]?L_.o:0,oc:L_.oc,h:HAIRS[L_.h]?L_.h:0,hc:L_.hc,acc:L_.acc||[],e:L_.e,sk:L_.sk==null?null:+L_.sk,sh:L_.sh==null?-1:+L_.sh,sc:1,fus:L_.f||null,fst:L_.fs??1,fo:Array.isArray(L_.fo)?L_.fo:null};
      cfg.full=1;/* Y4 : copie complète (posture exacte, pièces animées) */const c=snapNpc(cfg);if(o.nova){npcFree(o.nova)}o.nova=c;o.g.add(c);o.lookK=JSON.stringify(L_)}}catch(e){console.warn('joueur',e)}building=false;buildNext()},120)}
function upd(k,d){if(k===ME||!d)return;const wasKnown=RNET.others.has(k);if(d.t&&Date.now()-d.t>120e3&&!RNET.others.has(k))return;let o=RNET.others.get(k);
  if(!o){o={k,d:{},g:G(S,[d.x||0,d.y||0,d.z||0]),ph:Math.random()*6,tgt:new V3(d.x||0,d.y||0,d.z||0),r:d.r||0};RNET.others.set(k,o);o.d=d;
    o.tag=label(d.n||'?','rgba(51,70,200,.88)','#fff');o.tag.position.y=1.98;o.g.add(o.tag);netPop('🟢 '+(d.n||'Un joueur')+' est connecté(e)')}
  else{if(d.L==null&&o.d.L)d.L=o.d.L;if(d.H==null&&o.d.H)d.H=o.d.H;if(d.n!==o.d.n){dropSprite(o.tag);o.tag=label(d.n||'?','rgba(51,70,200,.88)','#fff');o.tag.position.y=1.98;o.g.add(o.tag)}o.d=d}
  /* Y4 */if(d.P!==(o.pP||null)){o.pP=d.P||null;o.pa=d.P?String(d.P).split(',').map(Number):null}
  if(d.a==='danse'){const t0=performance.now()/1000-(+d.at||0);if(o.dt0==null||o.dA!=='danse'||Math.abs(t0-o.dt0)>.4)o.dt0=t0}o.dA=d.a;
  o.tgt.set(d.x||0,d.y||0,d.z||0);o.r=d.r||0;/* AC1 */o.vx=+d.vx||0;o.vz=+d.vz||0;o.rt=performance.now()/1000;
  /* AG (AB2/AD4) : on garde les positions reçues avec leur heure d'envoi (ms), pour les rejouer avec un petit décalage régulier (voir plus bas) */
  {const ln=o.rt,st=d.ms?d.ms/1000:ln,B=o.buf||(o.buf=[]),O=o.offs||(o.offs=[]),la=B[B.length-1];
   if(la&&(st<la.st-1||st-la.st>60)){B.length=0;O.length=0}/* téléporté (plan) : plus de 40 m/s → il apparaît directement à l'arrivée */else if(la&&Math.hypot((d.x||0)-la.x,(d.z||0)-la.z,(d.y||0)-la.y)>Math.max(6,40*Math.min(1.5,st-la.st)))B.length=0;const lb=B[B.length-1];
   if(!lb||st>lb.st+1e-3){if(lb&&st-lb.st>.6&&Math.hypot(lb.vx,lb.vz)<.5)B.push({st:st-.22,x:lb.x,y:lb.y,z:lb.z,r:lb.r,vx:0,vz:0});/* il était immobile (rien envoyé) : il repart d'où il était, sans glisser pendant des secondes. AH : seulement s'il était vraiment arrêté (sinon des paquets perdus en pleine course le faisaient rattraper à 28 m/s) */
     B.push({st,x:d.x||0,y:d.y||0,z:d.z||0,r:d.r||0,vx:+d.vx||0,vz:+d.vz||0});if(B.length>20)B.shift();O.push(ln-st);if(O.length>24)O.shift()}}if(d.L&&JSON.stringify(d.L)!==o.lookK&&!BQ.includes(o)){BQ.push(o);buildNext()}btnCount();if(!wasKnown)renderPan();else panSoon()}
function del(k){const o=RNET.others.get(k);if(!o)return;RNET.others.delete(k);S.remove(o.g);if(o.nova){npcFree(o.nova);o.nova=null}dropSprite(o.tag);dropSprite(o.bub);freeObj(o.g);netPop('🔴 '+(o.d.n||'Un joueur')+' s’est déconnecté(e)');btnCount();if(tab==='j')renderPan();
  if(RNET.trade&&RNET.trade.other===k)tradeEnd('Le joueur s’est déconnecté.')}
const JR=ref('monde/joueurs');JR.on('child_added',s=>upd(s.key,s.val()));JR.on('child_changed',s=>upd(s.key,s.val()));JR.on('child_removed',s=>del(s.key));
let lastT=0;const _pt=new V3();
VILLAGE.anim.push(t=>{const dtR=Math.min(1,Math.max(0,t-lastT)),dt=Math.min(.1,dtR);lastT=t;const meIn=inside();
  RNET.others.forEach(o=>{const d=o.d,g=o.g;
    /* AG (AB2/AD4, vraie cause trouvée le 10 déc.) : avant, on « devinait » la position (dernière reçue + vitesse × temps). Les positions arrivent
       toutes les 0,22 s mais irrégulièrement (réseau) : la copie ralentissait à 2 m/s puis rattrapait à 18 m/s, 4 fois par seconde = copain « perturbé »,
       et Nova, arrêtée contre cette copie qui saute, sautait aussi (image qui saute). Maintenant on rejoue les positions reçues avec un petit décalage
       (≈0,3 s, ajusté selon le réseau) en glissant régulièrement de l'une à la suivante : vitesse régulière, plus d'à-coups. */
    const Bf=o.buf,O=o.offs;let pt=_pt.copy(o.tgt),ivx=0,ivz=0,ir=o.r;
    if(Bf&&Bf.length&&O&&O.length){let off=Infinity,J=0;for(const v of O)if(v<off)off=v;
      /* AH1 (décalage de 2 s) : avant, J = le PLUS GROS retard des 24 derniers paquets, gardé ~20 s : un seul paquet en retard (fréquent depuis le
         téléphone, mesuré jusqu'à 7 s) bloquait l'attente au maximum (1,2 s) + le trajet = ~2 s. Maintenant : retard « habituel » (3 paquets sur 4
         arrivent plus tôt), oublié en ~3 s, attente 0,8 s au plus ; un paquet très en retard = la copie attend un instant puis rattrape. */
      {const js=O.map(v=>v-off).sort((x,y)=>x-y);J=js[Math.min(js.length-1,Math.floor(js.length*.75))]}
      let Gp=0;for(let k=Math.max(1,Bf.length-8);k<Bf.length;k++){const gp=Bf[k].st-Bf[k-1].st;if(gp<.4)Gp=Math.max(Gp,gp)}if(!Gp)Gp=.22;/* écart entre deux envois */
      /* AH (AB2, 4e retour) : avec un vrai réseau, certains paquets arrivent avec 0,5 à 1 s de retard. Avant, la copie allait alors plus loin que le
         dernier paquet (« on continue un peu ») puis était ramenée EN ARRIÈRE à l'arrivée du suivant (mesuré : -116 m/s pendant une image) = image
         qui saute et copain qui recule. Maintenant : une « horloge de lecture » o.pt qui n'avance jamais au-delà du dernier paquet reçu ni ne
         recule ; elle ralentit ou accélère doucement (×0,7 à ×1,4) pour garder le bon retard, et ce retard se souvient des gros retards du réseau. */
      o.Jm=Math.max(J,(o.Jm||0)*Math.exp(-dtR/3));const Dl=Math.min(.8,Gp+o.Jm+.04),tgtT=performance.now()/1000-off-Dl;o.D=off+Dl;
      const last=Bf[Bf.length-1].st;if(o.pt==null||Math.abs(tgtT-o.pt)>2.5)o.pt=Math.min(tgtT,last);
      else{const err=tgtT-o.pt;o.pt=Math.min(last,Math.max(o.pt,o.pt+dtR*Math.max(.7,Math.min(1.6,1+err*1.5))))}/* AH1 : temps VRAI (dtR) : sur un téléphone lent (4 à 10 images/s), dt plafonné à 0,1 s faisait prendre du retard au copain */
      /* temps d'arrêt (il ne bougeait pas) : on le saute tout de suite, rien ne change à l'écran */
      for(let k=0;k<Bf.length-1&&o.pt<tgtT;k++){const a=Bf[k],b=Bf[k+1];if(a.st<=o.pt&&o.pt<b.st&&Math.hypot(b.x-a.x,b.z-a.z,b.y-a.y)<.01)o.pt=Math.min(b.st,tgtT)}
      const rt=o.pt;o.ws=rt>=last?(o.ws||0)+dt:0;/* depuis combien de temps on attend le paquet suivant */
      while(Bf.length>2&&Bf[1].st<rt-1)Bf.shift();let i=-1;for(let k=0;k<Bf.length;k++)if(Bf[k].st<=rt)i=k;
      if(i<0){const b=Bf[0];pt.set(b.x,b.y,b.z);ir=b.r}
      else if(i===Bf.length-1){const b=Bf[i];/* on attend le paquet suivant, sans aller plus loin (sinon il faudrait reculer ensuite) */pt.set(b.x,b.y,b.z);ir=b.r;
        const a=Bf[i-1],sp=a?b.st-a.st:0;if(a&&sp>1e-3&&sp<.6&&o.ws<.15){ivx=(b.x-a.x)/sp;ivz=(b.z-a.z)/sp}/* jambes : encore un instant en mouvement (pas d'arrêt net pour un tout petit retard) */}
      else{const a=Bf[i],b=Bf[i+1],sp=b.st-a.st,u=(rt-a.st)/sp;pt.set(a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u,a.z+(b.z-a.z)*u);ivx=(b.x-a.x)/sp;ivz=(b.z-a.z)/sp;
        let da=b.r-a.r;da=Math.atan2(Math.sin(da),Math.cos(da));ir=a.r+da*u}}
    else{ivx=o.vx||0;ivz=o.vz||0}
    /* sens de la marche d'après la direction et la vitesse rejouées ; à reculons seulement s'il recule vraiment (volley) */
    const spR0=Math.hypot(ivx,ivz),fR=spR0>.3?(ivx*Math.sin(ir)+ivz*Math.cos(ir))/spR0:1,realBack=fR<-.5,back=false;
    g.position.copy(pt);
    let dr=ir-g.rotation.y;dr=Math.atan2(Math.sin(dr),Math.cos(dr));g.rotation.y+=dr*(1-Math.exp(-dt*14));
    const dd=Math.hypot(g.position.x-pl.position.x,g.position.z-pl.position.z);g.visible=(meIn?AREA!=='out'&&d.i===AREA:!d.i)&&dd<160;/* v226 : dans une maison, un copain à un étage caché (au-dessus de nous) n'est plus vu à travers le plancher */if(g.visible&&meIn&&typeof inRoom!=='undefined'&&inRoom&&inRoom.room.area===AREA){const R=inRoom.room,k=Math.max(0,Math.floor(g.position.y/R.H+.5));if(k>=1&&R.L&&R.L[k]&&!R.L[k].visible)g.visible=false}if(!g.visible)return;
    if(o.tag)o.tag.visible=dd<90;if(o.bub){o.bub.visible=dd<40;if(t>o.bubEnd){dropSprite(o.bub);o.bub=null}}
    const c=o.nova;if(!c)return;c.visible=dd<70;if(!c.visible)return;const B=c.userData.B;const spR=spR0,mv=spR>.3?Math.min(1,Math.max(.3,spR/4)):0;o.ph+=mv*dt*11*(realBack?-1:1);
    const s=mv?Math.sin(o.ph):0,wave=d.a==='salut';o.vs=lerp(o.vs||0,Math.min(9,spR),Math.min(1,dt*5));
    const walkLegs=()=>{if(B.lh0){B.lh0.rotation.set(-s*.55,0,0);B.lh1.rotation.set(s*.55,0,0);B.lk0.rotation.x=Math.max(0,s)*.7;B.lk1.rotation.x=Math.max(0,-s)*.7}if(B.pel)B.pel.position.y=.95+(mv?Math.abs(Math.cos(o.ph))*.025:0)};
    /* Y4 : la vraie danse enregistrée, rejouée au même moment */
    if(d.a==='danse'&&B.body){poseRest(B);danseApply({AR:{sh:B.as0,e:B.ae0,hd:B.hd0,s:arms[0].s},AL:{sh:B.as1,e:B.ae1,hd:B.hd1,s:arms[1].s},pel:B.pel,sp:B.sp,hg:B.hg,legs:[{h:B.lh0,k:B.lk0},{h:B.lh1,k:B.lk1}],body:B.body},Math.max(0,t-(o.dt0||t))/DANSEB);o.pk=1}
    /* Y4 : posture exacte envoyée par le joueur (assis, en vol, actions, objets en main…) */
    else if(o.pa&&B.body){poseDec(B,o.pa,o.pk?1-Math.exp(-dt*14):1);o.pk=1;if(d.W)walkLegs()}
    else{if(o.pk){poseRest(B);o.pk=0}walkLegs();if(B.as0){B.as0.rotation.set(s*.45,0,-.12);B.as1.rotation.set(-s*.45,0,.12);B.ae0.rotation.x=-.25;B.ae1.rotation.x=-.25}}
    if(wave&&B.as0){B.as0.rotation.set(-.2,0,-.15);B.as1.rotation.set(-.2,0,2.1+Math.sin(t*9)*.35);B.ae0.rotation.x=-.25;B.ae1.rotation.x=-.5}
    /* Y4 : ailes, paillettes, traînées… de la copie */if(dd<45&&c.userData.fx){const gy=typeof outH==='function'?outH(g.position.x,g.position.z):0;npcFx(c,dt,t,{spd:o.vs,air:!d.sb&&!d.hr&&!d.bc&&g.position.y>gy+.3,useHold:d.uh||null,boost:1})}});
  /* X3 : on ne passe pas au travers des autres joueurs.
     AE1 : on ne POUSSE plus personne : seul celui qui avance vers l'autre est arrêté (la partie de son pas qui rentre dans l'autre est annulée).
     Avant, chacun poussait l'autre sur son propre écran → ping-pong entre les deux appareils = image qui saute, puis copies qui reculent. */
  {const P=pl.position,pp=RNET._pp||(RNET._pp=P.clone());
   if(!meIn&&!RIDE.on&&!FRIDE.on&&!(typeof ACCRO!=='undefined'&&ACCRO.on)&&P.distanceTo(pp)<3){const mx=P.x-pp.x,mz=P.z-pp.z;RNET.others.forEach(o=>{const d=o.d;if(!o.g.visible||d.i||d.sb||d.bc)return;
    const s=Math.max(1,+d.sc||1),r=(d.hr?1.25:.62)*Math.max(s,pl.scale.y||1);const gp=o.g.position;/* AF : contre la copie qu'on VOIT (adoucie), pas contre la dernière position reçue qui saute tous les 0,22 s */if(Math.abs(P.y-gp.y)>1.7*s)return;let dx=P.x-gp.x,dz=P.z-gp.z,dd=Math.hypot(dx,dz);if(dd>=r)return;
    if(dd<1e-3){const a=(ME<o.k?0:PI)+.6;dx=Math.cos(a);dz=Math.sin(a)}else{dx/=dd;dz/=dd}
    const inw=mx*dx+mz*dz;if(inw<0){P.x-=dx*inw;P.z-=dz*inw}
    /* arrivés pile au même endroit (fin de course, téléportation) : on s'écarte doucement, sans à-coup */
    if(dd<r*.5){const k=Math.min(r*.5-dd,dt*1.2);P.x+=dx*k;P.z+=dz*k}})}
   pp.copy(P)}
  if(RNET.myBub){pl.getWorldPosition(wv);RNET.myBub.position.set(wv.x,wv.y+2.0*pl.scale.y,wv.z);if(t>RNET.myBubEnd){dropSprite(RNET.myBub);RNET.myBub=null}}});
/* T8 : bouton « Interagir » au-dessus de « Actions » : « Échanger avec … » (les joueurs connectés, du plus proche au plus loin) et « Discuter » (phrases toutes faites) */
{const ib=document.createElement('button');ib.className='rb';ib.id='interBtn';ib.textContent='👫 Interagir';ib.setAttribute('aria-expanded','false');const mb=q('movesBtn');mb.parentNode.insertBefore(ib,mb);
 const im=document.createElement('div');im.className='moves';im.id='interM';im.hidden=true;document.body.appendChild(im);stopEv(im);
 const close=()=>{im.hidden=true;ib.setAttribute('aria-expanded','false')};
 const fill=()=>{const L_=online().filter(o=>!o.d.i).sort((a,b)=>dist(a)-dist(b)).slice(0,8);
   im.innerHTML=L_.map(o=>`<button data-tr="${o.k}">🔁 Échanger avec ${esc(o.d.n)} <small style="opacity:.6">${Math.round(dist(o))} m</small></button>`).join('')+`<button data-di="1">💬 Discuter</button>`+(L_.length?'':`<p class="sm" style="grid-column:1/-1;margin:2px 4px;font-size:13px">Personne n’est connecté dehors pour l’instant.</p>`)};
 ib.addEventListener('click',e=>{e.stopPropagation();if(!im.hidden){close();return}q('moves').hidden=true;q('movesBtn').setAttribute('aria-expanded','false');fill();im.hidden=false;ib.setAttribute('aria-expanded','true')});
 q('movesBtn').addEventListener('click',close);
 im.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;close();if(b.dataset.tr)tradeAsk(b.dataset.tr);else if(b.dataset.di){tab='d';pan.hidden=false;btn.setAttribute('aria-expanded','true');renderPan()}})}
/* proche d'un joueur : bouton d'action « Échanger » */
CTXP.push(()=>{if(inside()||RNET.trade)return [];let best=null,bd=3.2;RNET.others.forEach(o=>{if(o.d.i||!o.g.visible)return;const dd=dist(o);if(dd<bd){bd=dd;best=o}});
  return best?[{label:'Échanger avec '+best.d.n,fn:()=>tradeAsk(best.k),prio:3}]:[]});

/* ---------- 5. phrases (bulles) ---------- */
function bubble(text,isMe,o){const s=label(text,'#fff','#1f1a2b',.22);s.material.depthTest=false;s.renderOrder=9;
  if(isMe){dropSprite(RNET.myBub);RNET.myBub=s;S.add(s);RNET.myBubEnd=lastT+6}else{dropSprite(o.bub);o.bub=s;s.position.y=2.26;o.g.add(s);o.bubEnd=lastT+6}}
function sayPhrase(m){bubble(m,true);ref('monde/bulles/'+ME).set({m,t:TS}).catch(()=>{})}
/* AC3 : message privé à des copains choisis : même place monde/bulles/<moi> (règles Firebase inchangées), avec « to » (destinataires) et « l » (lieu [nom, x, z]) */
const chatTo=new Set(),msgSeen=new Set();
function chatPlaces(){let L_=[];try{L_=typeof DEST==='function'?DEST():[]}catch(e){}return L_.filter(d=>d&&d[0]&&!/^(👫|🐴 Retrouver)/.test(d[0]))}
function sendMsg(m,lieu){const to={};chatTo.forEach(k=>{if(RNET.others.has(k))to[k]=true});const ks=Object.keys(to);if(!ks.length){toast('Choisis d’abord à qui écrire (1. À qui ?)');return false}
  const v={m:String(m).slice(0,60),t:TS,to,id:Math.random().toString(36).slice(2,10),n:String(NET.nom||'').slice(0,16)};if(lieu)v.l=lieu;
  const noms=ks.map(k=>RNET.others.get(k).d.n).join(', ');ref('monde/bulles/'+ME).set(v).then(()=>toast('💬 Envoyé à '+noms)).catch(()=>toast('Message pas envoyé : vérifie ta connexion'));return true}
{const st=document.createElement('style');st.textContent='#netPan .to{display:flex;flex-wrap:wrap;gap:6px}#netPan .to button{flex:0 1 auto}#netPan .to button.on{background:#2f9a5a}#netPan .lieux{display:grid;grid-template-columns:1fr 1fr;gap:6px;max-height:46vh;overflow:auto}#netPan .lieux button{background:#eef1ff;color:var(--ink);font-weight:500;font-size:14px;min-height:40px;text-align:left}'+
  '#msgPop{position:fixed;top:calc(70px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);z-index:9998;display:flex;flex-direction:column;gap:8px;width:min(92vw,400px)}#msgPop .m{background:#fff;color:#1f1a2b;border-radius:16px;padding:12px 14px;box-shadow:0 8px 24px rgba(0,0,0,.3);font:16px/1.4 "M PLUS Rounded 1c",system-ui,sans-serif;border-left:6px solid #3346c8}#msgPop .m p{margin:2px 0 8px}#msgPop .r{display:flex;gap:6px;flex-wrap:wrap}#msgPop button{font:inherit;font-weight:800;font-size:14px;border:0;border-radius:12px;min-height:40px;padding:0 12px;cursor:pointer;background:#3346c8;color:#fff}#msgPop button.alt{background:#f3f1f8;color:#1f1a2b}';document.head.appendChild(st)}
const MPOP=document.createElement('div');MPOP.id='msgPop';document.body.appendChild(MPOP);stopEv(MPOP);
function showMsg(k,v){const o=RNET.others.get(k),nom=(o&&o.d.n)||v.n||'Un copain';const d=document.createElement('div');d.className='m';
  const l=Array.isArray(v.l)&&v.l.length>=3&&isFinite(+v.l[1])&&isFinite(+v.l[2])?v.l:null;
  d.innerHTML=`<b>💬 ${esc(nom)}</b><p>${esc(String(v.m).slice(0,60))}</p><div class="r">${l?'<button data-g="1">📍 Y aller (5 pts)</button>':''}<button data-re="1">↩️ Répondre</button><button class="alt" data-ok="1">OK</button></div>`;
  d.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;d.remove();
    if(b.dataset.g&&typeof planGo==='function')planGo(+l[1],+l[2]);
    if(b.dataset.re){chatTo.clear();if(RNET.others.has(k))chatTo.add(k);tab='d';pan.hidden=false;btn.setAttribute('aria-expanded','true');renderPan()}});
  MPOP.appendChild(d);while(MPOP.children.length>3)MPOP.firstChild.remove();try{if(typeof SFX!=='undefined'&&SFX.play)SFX.play('magic')}catch(e){}if(navigator.vibrate)try{navigator.vibrate(60)}catch(e){}
  setTimeout(()=>{if(d.parentNode)d.remove()},60000)}
const BR=ref('monde/bulles');const onBub=s=>{const v=s.val(),o=RNET.others.get(s.key);if(!v||!v.m||s.key===ME)return;
  if(v.to){if(!v.to[ME]||msgSeen.has(v.id))return;if(v.t&&Math.abs(Date.now()-v.t)>120000)return;msgSeen.add(v.id);showMsg(s.key,v);return}
  if(!o)return;if(v.t&&Date.now()-v.t>15000)return;bubble(String(v.m).slice(0,60),false,o)};
BR.on('child_added',onBub);BR.on('child_changed',onBub);

/* ---------- 6. échanges et cadeaux ---------- */
const tid=k=>[ME,k].sort().join('_');
function inventory(){const a=[];Object.keys(SV.bag||{}).forEach(k=>{if(SV.bag[k]>0){let ic='🎁';try{ic=BAGV(k).ico}catch(e){}a.push(['b',k,SV.bag[k],ic+' '+k])}});
  Object.keys(SV.inv||{}).forEach(i=>{if(SV.inv[i]>0&&FURN[i])a.push(['f',+i,SV.inv[i],'🪑 '+FURN[i][0]])});
  /* J29 : vêtements, coiffures, accessoires achetés et compagnons (sacvet.js) */
  if(typeof vetGivable==='function')['o','h','a','p','s'].forEach(k=>(SV.own[k]||[]).filter((v,i,A)=>A.indexOf(v)===i).forEach(i=>{if(vetGivable(k,i)){const dn=typeof dupN==='function'?dupN(k,i):0;a.push([k,i,1,itName(k,i)+(dn?' (×'+(dn+1)+')':'')])}}));return a}
function itName(ty,k){if('ohaps'.includes(ty)&&ty.length===1){const L={o:OUT,h:HAIRS,a:ACC,p:PETS,s:SHOES}[ty];return ({o:'👗 ',h:'💇 ',a:'🎀 ',p:'🐾 ',s:'👟 '})[ty]+(L[k]?L[k].n:'?')}if(ty==='f')return '🪑 '+(FURN[k]?FURN[k][0]:'Meuble');let ic='🎁';try{ic=BAGV(k).ico}catch(e){}return ic+' '+k}
function tradeAsk(k){const o=RNET.others.get(k);if(!o)return;pan.hidden=true;if(RNET.trade){toast('Termine d’abord ton échange en cours');return}
  if(o.d.i||dist(o)>6){toast('Approche-toi de '+o.d.n+' pour échanger');return}
  ref('monde/echanges/'+tid(k)).set({a:ME,b:k,na:NET.nom,nb:o.d.n,st:'ask',t:TS}).then(()=>toast('Demande envoyée à '+o.d.n+'…')).catch(e=>toast('Échange impossible : '+e.code))}
let askBox=null;
function tradeEnd(msg){if(RNET.trade&&RNET.trade.box)RNET.trade.box.remove();RNET.trade=null;if(askBox){askBox.remove();askBox=null}if(msg)toast(msg)}
const ER=ref('monde/echanges');
const onTrade=s=>{const T=s.val(),id=s.key;if(!T||(T.a!==ME&&T.b!==ME))return;const side=T.a===ME?'a':'b',oth=side==='a'?'b':'a',other=T[oth],on=T['n'+oth]||'?';
  if(T.t&&Date.now()-T.t>15*60e3&&T.st!=='open'){s.ref.remove();return}
  if(T.st==='non'){if(RNET.trade&&RNET.trade.id===id||askBox)tradeEnd();if(T.by!==ME){toast(on+' a dit non ou a annulé l’échange.');s.ref.remove()}return}
  if(T.st==='ask'){if(side==='b'&&!askBox&&!RNET.trade){askBox=modal(`<h2>Échange</h2><p><b>${esc(on)}</b> veut faire un échange avec toi.</p><div class="row"><button id="taY">D’accord</button><button class="alt" id="taN">Non merci</button></div>`);
      askBox.querySelector('#taY').onclick=()=>{askBox.remove();askBox=null;s.ref.update({st:'open'})};askBox.querySelector('#taN').onclick=()=>{askBox.remove();askBox=null;s.ref.update({st:'non',by:ME})}}return}
  if(T.st==='open'){if(T['d'+side])return;if(!RNET.trade)RNET.trade={id,other,side,box:modal('','tradeM'),add:false};RNET.trade.T=T;tradeDraw();
    if(T.ka&&T.kb&&!RNET.trade.applying){RNET.trade.applying=1;s.ref.child('d'+side).transaction(v=>v?undefined:1,(e,ok)=>{if(e||!ok){if(RNET.trade)RNET.trade.applying=0;return}tradeApply(T,side);
      s.ref.child('d'+oth).get().then(x=>{if(x.val())s.ref.remove()});tradeEnd()})}}};
ER.on('child_added',onTrade);ER.on('child_changed',onTrade);
ER.on('child_removed',s=>{if(RNET.trade&&RNET.trade.id===s.key&&!RNET.trade.done)tradeEnd();if(askBox&&s.key.includes(ME)){askBox.remove();askBox=null}});
function tradeDraw(){const R_=RNET.trade;if(!R_)return;const T=R_.T,me=T['o'+R_.side]||{},th=T['o'+(R_.side==='a'?'b':'a')]||{},on=T['n'+(R_.side==='a'?'b':'a')],mk=T['k'+R_.side],tk=T['k'+(R_.side==='a'?'b':'a')];
  const list=(O,mine)=>(O.it||[]).map((x,i)=>`<div class="chip">${esc(itName(x[0],x[1]))} × ${x[2]}${mine?`<button class="alt" data-rm="${i}">−</button>`:''}</div>`).join('')+(O.pts?`<div class="chip">⭐ ${O.pts} points${mine?'<button class="alt" data-p="-10">−</button>':''}</div>`:'')||'<div class="chip" style="color:var(--soft)">rien pour l’instant</div>';
  const inv=inventory().filter(x=>{const u=(me.it||[]).find(y=>y[0]===x[0]&&y[1]===x[1]);return !u||u[2]<x[2]});
  R_.box.firstChild.innerHTML=`<h2>Échange avec ${esc(on)}</h2><p>Chacun choisit ce qu’il donne, puis les deux valident. Donner rapporte aussi 10 points de générosité (3 fois par jour) !</p>
   <div class="tradeG"><div><h4>Tu donnes</h4>${list(me,true)}</div><div><h4>${esc(on)} donne</h4>${list(th,false)}</div></div>
   <div class="row"><button class="alt" data-add="1">${R_.add?'Fermer mon sac':'+ Ajouter un objet'}</button>${typeof CHEATON==='function'&&CHEATON()?'':'<button class="alt" data-p="10">+ 10 points</button>'}</div>
   ${R_.add?`<div class="tradeI">${inv.length?inv.map(x=>`<button data-ad="${x[0]}|${esc(String(x[1]))}">${esc(x[3])} (${x[2]})</button>`).join(''):'<p class="sm">Ton sac est vide.</p>'}</div>`:''}
   <p style="margin:10px 0 0">${mk?'✅ Tu as validé.':''} ${tk?`✅ ${esc(on)} a validé.`:`⏳ ${esc(on)} n’a pas encore validé.`}</p>
   <div class="row"><button data-ok="1"${mk?' class="alt"':''}>${mk?'Je change d’avis':'Valider'}</button><button class="alt" data-no="1">Annuler</button></div>`}
document.addEventListener('click',e=>{const R_=RNET.trade;if(!R_||!R_.box.contains(e.target))return;const b=e.target.closest('button');if(!b)return;
  const r=ref('monde/echanges/'+R_.id),T=R_.T,me=JSON.parse(JSON.stringify(T['o'+R_.side]||{})),it=me.it||(me.it=[]);
  const push=()=>r.update({['o'+R_.side]:me,ka:0,kb:0});
  if(b.dataset.no){r.update({st:'non',by:ME});tradeEnd();return}
  if(b.dataset.ok){r.update({['k'+R_.side]:T['k'+R_.side]?0:1});return}
  if(b.dataset.add){R_.add=!R_.add;tradeDraw();return}
  if(b.dataset.rm!=null){const x=it[+b.dataset.rm];if(x){x[2]--;if(x[2]<=0)it.splice(+b.dataset.rm,1)}push();return}
  if(b.dataset.p){const n=Math.max(0,Math.min(SV.pts|0,(me.pts||0)+(+b.dataset.p)));if(n===(me.pts||0)){toast('Pas assez de points');return}me.pts=n;push();return}
  if(b.dataset.ad){const [ty,k0]=b.dataset.ad.split('|'),k=ty==='b'?k0:+k0;const u=it.find(y=>y[0]===ty&&y[1]===k);if(u){if(ty!=='b'&&ty!=='f'){toast('Tu ne l’as qu’une fois !');return}u[2]++}else it.push([ty,k,1]);push()}});
function tradeApply(T,side){const oth=side==='a'?'b':'a',me=T['o'+side]||{},th=T['o'+oth]||{};let gave=0,got=0;
  let vmsg='';
  (me.it||[]).forEach(([ty,k,n])=>{if('ohaps'.includes(ty)&&ty.length===1){if(typeof vetTake==='function'&&vetTake(ty,k|0))gave++;return}const src=ty==='f'?SV.inv:SV.bag,h=src[k]||0,g=Math.min(h,n|0);if(g>0){src[k]=h-g;if(!src[k]&&ty==='b')delete src[k];gave+=g}});
  (th.it||[]).forEach(([ty,k,n])=>{n=n|0;if(n<=0)return;if('ohaps'.includes(ty)&&ty.length===1){const L={o:OUT,h:HAIRS,a:ACC,p:PETS,s:SHOES}[ty];if(typeof vetGive==='function'&&L[k|0]){const p=vetGive(ty,k|0);got++;if(p)vmsg+=` (${L[k|0].n} : tu l’avais déjà, +${p} pts)`}return}if(ty==='f'){if(FURN[k]){SV.inv[k]=(SV.inv[k]||0)+n;got+=n}}else{let ok=true;try{ok=!!BAGV(k)}catch(e){ok=false}if(ok){SV.bag[k]=(SV.bag[k]||0)+n;got+=n}}});
  const dp=(th.pts|0)-Math.min(me.pts|0,SV.pts|0);if(dp)addPts(dp);
  /* J29 : donner rapporte des points (3 cadeaux récompensés par jour) */
  let bonus=0;if(gave>0){const day=new Date().toDateString();const g=SV.netGift&&SV.netGift.d===day?SV.netGift:(SV.netGift={d:day,n:0});if(g.n<3){g.n++;bonus=10;addPts(bonus)}}
  save();if(typeof bagBadge==='function')bagBadge();
  toast(`Échange réussi ! ${got?'Tu as reçu '+got+' objet(s)'+vmsg+'. ':''}${bonus?'+'+bonus+' points pour ta générosité 🎁':''}`)}

/* ---------- 7. adulte responsable ---------- */
function adminPanel(){pan.hidden=true;const box=modal('<h2>Gérer les comptes</h2><p>Chargement…</p>');const close=()=>box.remove();
  ref('pseudos').get().then(s=>{const P=s.val()||{};const ks=Object.keys(P).sort();
    box.firstChild.innerHTML=`<h2>Gérer les comptes</h2><p style="text-align:left;font-size:14px"><b>Mot de passe oublié :</b> « Réinitialiser », puis l’enfant va dans « Créer mon compte » avec le même pseudo et un nouveau mot de passe. Sa partie est gardée.<br><b>Sauvegardes :</b> une copie par jour de la semaine, pour revenir en arrière si besoin.</p>
     ${ks.map(k=>`<div style="display:flex;gap:6px;align-items:center;margin:6px 0;text-align:left"><b style="flex:1">${esc(P[k].nom||k)}${P[k].reset?' <small style="color:#c0203a">(réinitialisé)</small>':''}</b><button class="alt" data-rs="${k}">Réinitialiser</button><button class="alt" data-bk="${k}">Sauvegardes</button></div>`).join('')}
     <div class="row"><button data-cl="1">Fermer</button></div>`;
    box.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.cl)close();
      if(b.dataset.rs){const k=b.dataset.rs;if(k===NET.p){toast('Pas ton propre compte !');return}if(!confirm(`Réinitialiser le compte de ${P[k].nom||k} ? (sa partie est gardée)`))return;
        ref('pseudos/'+k).set({reset:true,n:(P[k].n||0)+1,nom:P[k].nom||k,t:TS}).then(()=>{toast('Compte réinitialisé : '+(P[k].nom||k)+' peut recréer son mot de passe');close()}).catch(e=>toast('Erreur : '+e.code))}
      if(b.dataset.bk){const k=b.dataset.bk;ref('saves_bak/'+k).get().then(x=>{const B=x.val()||{};const L_=Object.keys(B).map(d=>[d,B[d]]).sort((a,b)=>b[1].t-a[1].t);
        box.firstChild.innerHTML=`<h2>Sauvegardes de ${esc(P[k].nom||k)}</h2><p>Remettre la partie telle qu’elle était ce jour-là (le joueur doit recharger le jeu).</p>${L_.length?L_.map(([d,v])=>`<div style="display:flex;gap:6px;align-items:center;margin:6px 0"><span style="flex:1;text-align:left">${new Date(v.t).toLocaleString('fr-FR',{weekday:'long',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})} · ${v.pts|0} pts</span><button class="alt" data-rest="${d}">Remettre</button></div>`).join(''):'<p>Aucune sauvegarde pour l’instant.</p>'}<div class="row"><button data-cl="1">Fermer</button></div>`;
        box.onclick=e2=>{const b2=e2.target.closest('button');if(!b2)return;if(b2.dataset.cl)close();if(b2.dataset.rest){const v=B[b2.dataset.rest];if(!confirm('Remettre cette sauvegarde ? La partie actuelle sera remplacée.'))return;
          ref('saves/'+k).set({d:v.d,t:Date.now(),v:v.v||NET.v,s:'admin'}).then(()=>{toast('Sauvegarde remise en place');close()}).catch(e=>toast('Erreur : '+e.code))}}})}}}).catch(e=>{box.firstChild.innerHTML=`<h2>Erreur</h2><p>${esc(e.code||e)}</p><div class="row"><button>Fermer</button></div>`;box.onclick=close})}
/* AP : journal des connexions (adulte responsable seulement) */
function cnxDur(ms){const m=Math.round(ms/60000);if(m<1)return 'moins d’1 min';const h=Math.floor(m/60);return h?h+' h'+(m%60?' '+String(m%60).padStart(2,'0'):''):m+' min'}
function cnxPanel(){pan.hidden=true;const box=modal('<h2>📅 Journal des connexions</h2><p>Chargement…</p>');const close=()=>box.remove();let moi=false;
  ref('connexions').get().then(s=>{const A=s.val()||{},now=Date.now(),L_=[];
    for(const u in A){const S=Object.values(A[u]||{}).filter(v=>v&&v.a).sort((x,y)=>x.a-y.a);let c=null;
      for(const v of S){const f=Math.max(v.a,v.f||v.a);if(c&&v.a-c.f<180000){c.f=Math.max(c.f,f);c.n=v.n||c.n}else{c={u,n:v.n||v.p||'?',a:v.a,f};L_.push(c)}}}
    L_.forEach(c=>c.on=now-c.f<150000);L_.sort((x,y)=>y.a-x.a);
    const draw=()=>{const L=moi?L_:L_.filter(c=>c.u!==ME),wk=now-7*864e5,mo=now-30*864e5,R={};
      for(const c of L){const r=R[c.n]||(R[c.n]={n:c.n,t7:0,t30:0,j:new Set(),last:0,on:false});const d=(c.on?now:c.f)-c.a;
        if(c.a>wk)r.t7+=d;if(c.a>mo){r.t30+=d;r.j.add(new Date(c.a).toDateString())}r.last=Math.max(r.last,c.a);r.on=r.on||c.on}
      const RR=Object.values(R).sort((x,y)=>y.t30-x.t30),fd=t=>new Date(t).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}),fh=t=>new Date(t).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
      let h=`<h2>📅 Journal des connexions</h2><p class="sm" style="text-align:left">Visible seulement par toi. Gardé 60 jours.</p>
       <label style="display:block;text-align:left;margin:4px 0"><input type="checkbox" id="cnxMoi"${moi?' checked':''}> Afficher aussi mes connexions</label>`;
      if(!L.length)h+='<p>Aucune connexion enregistrée pour l’instant.</p>';
      else{h+=`<h3 style="text-align:left">Résumé</h3><table style="width:100%;border-collapse:collapse;font-size:14px;text-align:left"><tr><th>Joueur</th><th>7 jours</th><th>30 jours</th><th>Jours joués (30 j)</th></tr>${RR.map(r=>`<tr style="border-top:1px solid #ddd"><td><b>${esc(r.n)}</b>${r.on?' 🟢':''}</td><td>${r.t7?cnxDur(r.t7):'—'}</td><td>${r.t30?cnxDur(r.t30):'—'}</td><td>${r.j.size}</td></tr>`).join('')}</table>
         <h3 style="text-align:left">Détail</h3><div style="text-align:left;font-size:14px">`;let day='';
        for(const c of L){const d=fd(c.a);if(d!==day){day=d;h+=`<div style="margin:10px 0 2px;font-weight:800;text-transform:capitalize">${esc(d)}</div>`}
          h+=`<div style="margin:2px 0 2px 8px">${esc(c.n)} — ${fh(c.a)} → ${c.on?'<b>en jeu maintenant 🟢</b>':fh(c.f)} <span style="color:#666">(${cnxDur((c.on?now:c.f)-c.a)})</span></div>`}
        h+='</div>'}
      box.firstChild.innerHTML=h+'<div class="row"><button data-cl="1">Fermer</button></div>';box.firstChild.style.maxHeight='80vh';box.firstChild.style.overflowY='auto';
      const cb=box.querySelector('#cnxMoi');if(cb)cb.onchange=()=>{moi=cb.checked;draw()}};
    draw();box.onclick=e=>{const b=e.target.closest('button');if(b&&b.dataset.cl)close()}})
   .catch(e=>{box.firstChild.innerHTML=`<h2>Erreur</h2><p>${esc(e.code||e)}</p><p class="sm">Les règles Firebase ont-elles été recollées ?</p><div class="row"><button>Fermer</button></div>`;box.onclick=close})}
RNET.upload=upload;RNET.chatPlaces=chatPlaces;window.chatPlaces=chatPlaces;RNET.sayPhrase=sayPhrase;RNET.tradeAsk=tradeAsk;RNET.ref=ref;RNET.ME=ME;RNET.TS=TS;RNET.modal=modal;RNET.label=label;RNET.netPop=netPop;RNET.dropSprite=dropSprite;
})();
