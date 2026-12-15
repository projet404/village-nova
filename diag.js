'use strict';
/* ===== Diagnostic (AB2, 10 déc.) : chargé après reseau.js, seulement connecté.
   Chaque appareil garde en mémoire les 20 dernières secondes : une ligne par image (temps de l'image, ma position, la caméra, chaque copie de copain
   telle qu'elle est affichée), les paquets reçus des copains et mes propres envois. Bouton « 🐞 Envoyer un diagnostic » (menu Actions) :
   TOUS les appareils connectés envoient en même temps leurs 20 dernières secondes + 3 petites captures d'écran dans Firebase diag/<uid>/<heure>,
   que Claude lit ensuite. Rien n'est envoyé sans appui sur le bouton ; les envois de plus de 3 jours sont effacés par l'appareil qui les a faits. */
const DIAG={F:[],P:[],S:[],E:[],keep:20000,shots:[],want:0,last:0};
if(typeof NET!=='undefined'&&NET.on&&NET.db)(function(){
const db=NET.db,ME=NET.uid,ref=p=>db.ref(p),q=id=>document.getElementById(id);
const r2=v=>Math.round(v*100)/100,now=()=>Date.now()+(DIAG.off||0)/* heure du serveur : les deux appareils ont la même horloge */;
ref('.info/serverTimeOffset').on('value',s=>{DIAG.off=+s.val()||0});
const kid=k=>{if(k===ME)return 'moi';DIAG.ids=DIAG.ids||{};if(!(k in DIAG.ids))DIAG.ids[k]='c'+Object.keys(DIAG.ids).length;return DIAG.ids[k]};
const cut=(A,t)=>{while(A.length&&A[0][0]<t-DIAG.keep)A.shift()};
/* paquets reçus (copains) et mes envois (l'écouteur sur ma propre place répond tout de suite à mes écritures) */
const pk=(s,mine)=>{const d=s.val();if(!d)return;const t=now();(mine?DIAG.S:DIAG.P).push([t,kid(s.key),d.ms||0,r2(d.x||0),r2(d.y||0),r2(d.z||0),r2(d.r||0),+d.vx||0,+d.vz||0,d.a||'',d.m||'',d.P?1:0,d.i||0]);cut(mine?DIAG.S:DIAG.P,t)};
const JR=ref('monde/joueurs');JR.on('child_changed',s=>pk(s,s.key===ME));JR.on('child_added',s=>pk(s,s.key===ME));
addEventListener('error',e=>{DIAG.E.push([now(),String(e.message||e).slice(0,160)]);if(DIAG.E.length>30)DIAG.E.shift()});
/* BC9 (v212) : journal des connexions/déconnexions (gardé même si la page est rechargée), envoyé avec le diagnostic (champ EV) */
const EVK='nova-evt',evAdd=m=>{try{const L=JSON.parse(localStorage.getItem(EVK)||'[]');L.push([new Date().toLocaleString('fr-FR'),m]);while(L.length>60)L.shift();localStorage.setItem(EVK,JSON.stringify(L))}catch(e){}};
evAdd('page ouverte v'+(typeof NOVA_V!=='undefined'?NOVA_V:'?'));
ref('.info/connected').on('value',s=>evAdd(s.val()?'Firebase connecté':'Firebase DÉCONNECTÉ'));
addEventListener('online',()=>evAdd('réseau revenu'));addEventListener('offline',()=>evAdd('réseau perdu'));
document.addEventListener('visibilitychange',()=>evAdd(document.hidden?'page cachée':'page visible'));
addEventListener('unhandledrejection',e=>{const m=String(e.reason&&(e.reason.code||e.reason.message)||e.reason).slice(0,160);DIAG.E.push([now(),m]);evAdd('erreur '+m)});
try{firebase.auth().onAuthStateChanged(u=>evAdd(u?'compte connecté':'compte DÉCONNECTÉ'))}catch(e){}
/* une ligne par image, après tout le reste (collisions comprises) */
let lp=performance.now();
VILLAGE.anim.push(()=>{const pn=performance.now(),dt=pn-lp;lp=pn;if(!RNET.others.size&&!DIAG.want)return;const t=now(),P=pl.position;
  const L=[t,Math.round(dt),r2(P.x),r2(P.y),r2(P.z),r2(pl.rotation.y),r2(yaw),r2(spd),r2(C.position.x),r2(C.position.y),r2(C.position.z),act&&act.id||'',RIDE.on?1:0];
  RNET.others.forEach(o=>{const g=o.g,B=o.buf,la=B&&B.length?B[B.length-1].st:0,c=o.nova;
    L.push('|'+kid(o.k),r2(g.position.x),r2(g.position.y),r2(g.position.z),r2(g.rotation.y),g.visible?1:0,c?(c.visible?1:0):-1,c?r2(c.rotation.y):0,c?r2(c.scale.y):0,
      B?B.length:0,o.pt!=null?r2(la-o.pt):-1,r2(o.offs&&o.offs.length?o.D-Math.min(...o.offs):0),r2(o.ws||0),r2(o.ph%6.283),o.pa?1:0)});
  DIAG.F.push(L);cut(DIAG.F,t)});
/* petites captures d'écran : prises juste après le dessin de l'image (sinon l'image est vide) */
{const rd=R.render.bind(R),cv=document.createElement('canvas');R.render=(s,c)=>{rd(s,c);if(DIAG.want&&R.getRenderTarget()===null&&performance.now()>=DIAG.want){
  try{const el=R.domElement,w=Math.min(480,el.width),h=Math.round(w*el.height/el.width);cv.width=w;cv.height=h;cv.getContext('2d').drawImage(el,0,0,w,h);DIAG.shots.push([now(),cv.toDataURL('image/jpeg',.6)])}catch(e){}
  DIAG.want=DIAG.shots.length<3?performance.now()+450:0;if(!DIAG.want)send()}}}
const csv=A=>A.map(l=>l.join(',')).join('\n');
function send(){const t=Math.round(now());const d={t,v:typeof NOVA_V!=='undefined'?NOVA_V:0,ua:navigator.userAgent.slice(0,160),low:GFX.low?1:0,scr:innerWidth+'x'+innerHeight,
    off:DIAG.off||0,req:DIAG.req||'',F:csv(DIAG.F),P:csv(DIAG.P),S:csv(DIAG.S),E:csv(DIAG.E),EV:(()=>{try{return localStorage.getItem(EVK)||''}catch(e){return ''}})(),shots:DIAG.shots.map(s=>s[1]),
    hd:'F: t,dt,x,y,z,rotNova,yaw,spd,camx,camy,camz,act,cheval | copie: id,x,y,z,rot,vis,novaVis,novaRot,novaEch,buf,avance,D,attente,phase,pose ; P/S: t,id,ms,x,y,z,r,vx,vz,a,m,P,i'};
  DIAG.shots=[];ref('diag/'+ME+'/'+t).set(d).then(()=>{if(DIAG.mine)toast('🐞 Diagnostic envoyé, merci ! Tu peux le dire à Claude.');DIAG.mine=0}).catch(e=>{toast('🐞 Envoi impossible : '+(e&&e.code||e))})}
function start(){if(DIAG.want)return;DIAG.shots=[];DIAG.want=performance.now()}
/* demande partagée : quand un appareil appuie, TOUS les appareils connectés envoient leurs 20 dernières secondes */
const t0=Date.now();ref('diag/_req').on('value',s=>{const v=s.val();if(!v||!v.t||v.t<t0-5000+(DIAG.off||0)||v.t===DIAG.lastReq)return;DIAG.lastReq=v.t;DIAG.req=v.t+'';start()});
function ask(){DIAG.mine=1;toast('🐞 Enregistrement envoyé dans 1 seconde (aussi par les autres appareils connectés)…');ref('diag/_req').set({t:Math.round(now()),by:ME}).catch(()=>{DIAG.req='seul';start()})}
{const b=document.createElement('button');b.dataset.m='diag';b.textContent='🐞 Envoyer un diagnostic';b.hidden=!NET.admin;q('moves').appendChild(b);
 /* AQ2 : bouton réservé à l'adulte responsable (les autres appareils envoient quand même quand elle le demande) */
 VILLAGE.anim.push(()=>{const h=!NET.admin;if(b.hidden!==h)b.hidden=h});
 b.addEventListener('click',e=>{e.stopPropagation();q('moves').hidden=true;q('movesBtn').setAttribute('aria-expanded','false');ask()})}
/* ménage : mes envois de plus de 3 jours */
/* v195 (AV23) : rapports de la boîte noire (boitenoire.js) : la page s'était fermée toute seule ou le jeu s'est relancé faute de mémoire */
setTimeout(()=>{let L=null;try{L=JSON.parse(localStorage.getItem('nova-plantages')||'null')}catch(e){}if(!L||!L.length)return;
  const d={crash:1,p:NET.p||'',v:typeof NOVA_V!=='undefined'?NOVA_V:0,L:JSON.stringify(L).slice(0,60000)};
  ref('diag/'+ME+'/'+Date.now()).set(d).then(()=>{try{localStorage.removeItem('nova-plantages')}catch(e){}}).catch(()=>{})},12000);
setTimeout(()=>{ref('diag/'+ME).get().then(s=>{const v=s.val()||{};Object.keys(v).forEach(k=>{if(+k<Date.now()-3*864e5)ref('diag/'+ME+'/'+k).remove().catch(()=>{})})}).catch(()=>{})},8000);
})();
