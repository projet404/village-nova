'use strict';
/* ===== Boîte noire (AV23, v195) : chargée après gfx.js, sur tous les appareils.
   Toutes les 10 s, note dans l'appareil (localStorage « nova-bn ») : version, mémoire (programme et carte graphique), nombre d'objets, lieu, images/s,
   avec l'historique des 5 dernières minutes. Quand on quitte normalement (fermer, réactualiser, passer à une autre appli), la note est marquée « ok ».
   Si au lancement suivant la note n'est pas « ok », la page s'est fermée toute seule (plantage) : le rapport est gardé (« nova-plantages », 5 au plus)
   et diag.js l'envoie dans Firebase diag/<uid>/<heure> (champ crash:1), lisible avec python dev/diag.py.
   Ordinateur : si la mémoire du programme dépasse 88 % de ce que le navigateur permet, on sauvegarde et on relance le jeu (on revient au même endroit,
   retour.js) au lieu de laisser la page se fermer. Jamais deux relances à moins de 2 minutes d'écart. */
const BN={k:'nova-bn',kc:'nova-plantages',t0:Date.now(),h:[],fps:0,fr:0,ft:performance.now()};
(function(){
const ls={get:k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
/* plantage de la partie précédente ? (dernière note de moins de 12 h, page visible, pas marquée ok) */
const prev=ls.get(BN.k);
if(prev&&!prev.ok&&prev.last&&Date.now()-prev.last<12*3600e3){const L=ls.get(BN.kc)||[];prev.vu=Date.now();L.push(prev);while(L.length>5)L.shift();ls.set(BN.kc,L);BN.crashed=prev}
let rec=null;
const objCount=()=>{let n=0;try{S.traverse(()=>{n++})}catch(e){}return n};
let nObj=0,nObjT=0;
const beat=()=>{try{
  const m=performance.memory,I=R.info,P=pl.position,now=Date.now();
  if(now-nObjT>30e3){nObj=objCount();nObjT=now}
  let zone='';try{zone=typeof inRoom!=='undefined'&&inRoom?'maison '+(inRoom.h.name||''):(typeof ZONES==='function'?ZONES():'')}catch(e){}
  const heap=m?Math.round(m.usedJSHeapSize/1048576):-1,lim=m?Math.round(m.jsHeapSizeLimit/1048576):-1;
  BN.h.push([Math.round((now-BN.t0)/1000),heap,I.memory.geometries,I.memory.textures,I.programs?I.programs.length:0,nObj,BN.fps,zone]);while(BN.h.length>30)BN.h.shift();
  rec={v:typeof NOVA_V!=='undefined'?NOVA_V:0,t0:BN.t0,last:now,ok:document.hidden?1:0,low:GFX.low?1:0,heap,lim,geo:I.memory.geometries,tex:I.memory.textures,
    calls:I.render.calls,tri:I.render.triangles,obj:nObj,fps:BN.fps,zone,x:Math.round(P.x),z:Math.round(P.z),
    copains:typeof RNET!=='undefined'&&RNET.others?RNET.others.size:0,ua:navigator.userAgent.slice(0,140),h:BN.h};
  ls.set(BN.k,rec);
  /* ordinateur : relance propre avant que la mémoire déborde */
  if(!GFX.low&&m&&lim>0&&heap>lim*.88)safeRestart('mémoire '+heap+'/'+lim+' Mo');
}catch(e){}};
function safeRestart(why){let last=0;try{last=+sessionStorage.getItem('nova-bn-rel')||0}catch(e){}if(Date.now()-last<120e3)return;
  try{sessionStorage.setItem('nova-bn-rel',String(Date.now()))}catch(e){}console.warn('relance (boîte noire) :',why);
  const L=ls.get(BN.kc)||[];L.push(Object.assign({},rec||{},{relance:why,vu:Date.now()}));while(L.length>5)L.shift();ls.set(BN.kc,L);
  if(typeof toast==='function')toast('Un instant… le jeu se relance pour libérer de la mémoire ✨');
  try{if(typeof retSave==='function')retSave()}catch(e){}try{save()}catch(e){}if(rec){rec.ok=1;ls.set(BN.k,rec)}setTimeout(()=>location.reload(),600)}
BN.restart=safeRestart;
/* images par seconde (moyenne sur 10 s) */
VILLAGE.anim.push(()=>{BN.fr++;const n=performance.now();if(n-BN.ft>=10000){BN.fps=Math.round(BN.fr*1000/(n-BN.ft));BN.fr=0;BN.ft=n}});
setTimeout(beat,1000);setInterval(beat,10000);
const okNow=()=>{if(rec){rec.ok=1;rec.last=Date.now();ls.set(BN.k,rec)}};
/* v213 : journal « nova-evt » (le même que diag.js) même hors ligne */
const ev=m=>{try{const L=JSON.parse(localStorage.getItem('nova-evt')||'[]');L.push([new Date().toLocaleString('fr-FR'),m]);while(L.length>60)L.shift();localStorage.setItem('nova-evt',JSON.stringify(L))}catch(e){}};
addEventListener('pagehide',()=>{okNow();ev('page quittée')});addEventListener('beforeunload',okNow);
/* v213 : sur ordinateur, « page cachée » n'est plus une fermeture normale (seule la vraie fermeture compte) ;
   sur téléphone on garde l'ancien comportement (le téléphone ferme souvent les pages cachées sans prévenir) */
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(GFX.low)okNow();else if(rec){rec.cache=Date.now();ls.set(BN.k,rec)}}else if(rec){rec.ok=0;rec.cache=0;ls.set(BN.k,rec)}});
/* v213 (15 déc.) : le retour arrière (Alt+←, bouton « précédent » de la souris, glisser à deux doigts sur le pavé tactile)
   ramenait à la page d'accueil de Chrome : on le bloque et on prévient. */
try{history.pushState({nova:1},'',location.href);
  addEventListener('popstate',()=>{history.pushState({nova:1},'',location.href);ev('retour arrière bloqué');
    if(typeof toast==='function')toast('Pour quitter le jeu, ferme l’onglet 🙂')})}catch(e){}
})();
