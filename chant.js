/* v230 : chanter au micro = sa chanson (music/chant1.mp3, 3 min 38, CHANTDUR dans game.js).
   - Celui qui chante l'entend depuis le début ; elle s'arrête quand on bouge, saute ou re-clique (l'action « sing » de game.js s'arrête),
     et la musique du jeu revient (audio.js demande CHANT.on()).
   - Les joueurs autour l'entendent aussi : champ en ligne RNET.ext.ch = heure du début (ms) ; chez eux la chanson est jouée
     au même endroit de la chanson, plus fort quand on est près (jusqu'à CHR mètres), seulement au même endroit (dehors / même maison).
   - Un seul lecteur pour soi et un seul pour le copain le plus proche (mémoire du téléphone). */
const CHANT=(()=>{const F='music/chant1.mp3',CHR=26;let me=null,ot=null,otS=0,vol=0,bad=false;
 const mk=()=>{try{const a=new Audio(F);a.preload='auto';a.addEventListener('error',()=>{bad=true});return a}catch(e){bad=true;return null}};
 const stop=a=>{if(a&&!a.paused)a.pause()};
 const sync=(a,st)=>{let want=(Date.now()-st)/1000;if(want<0&&want>-5)want=0;if(want<0||want>CHANTDUR-.3){stop(a);return}
   if(a.paused||Math.abs(a.currentTime-want)>1.5){try{a.currentTime=want}catch(e){}if(a.paused){const p=a.play();if(p&&p.catch)p.catch(()=>{})}}};
 const myI=()=>AREA!=='out'?AREA:(inRoom?1:0);
 const wp_=new V3();
 function tick(){if(bad){vol=0;return}const mute=typeof SFX!=='undefined'&&SFX.muted;
   const mine=act&&act.id==='sing'?act:null;
   if(mine&&!mute){if(!me)me=mk();if(me){me.volume=.9;sync(me,mine.st||Date.now())}}else stop(me);
   /* copains qui chantent près de moi (pas quand je chante moi-même) */
   let best=null,bd=CHR;
   if(!mine&&!mute&&typeof RNET!=='undefined'&&RNET.others){pl.getWorldPosition(wp_);const I=myI();
     RNET.others.forEach(o=>{const d=o.d||{};if(!d.ch||!o.g||!o.g.visible||(d.i||0)!==I)return;const dd=Math.hypot(o.g.position.x-wp_.x,o.g.position.z-wp_.z);if(dd<bd){bd=dd;best=o}})}
   /* v231 : l'heure du début vient de l'horloge du copain : on la remet à l'heure de MON appareil (écart des horloges = heure de réception − heure d'envoi d.ms) */
   const bst=best?(()=>{const d=best.d,rw=best.rt?Date.now()-(performance.now()-best.rt*1000):Date.now();return +d.ch+(d.ms?rw-d.ms:0)})():0;
   if(best){if(!ot)ot=mk();if(ot){const v=.85*Math.pow(1-bd/CHR,1.4);ot.volume=Math.max(0,Math.min(1,v));if(otS!==best.d.ch){otS=best.d.ch;stop(ot)}sync(ot,bst);vol=ot.paused?0:v}}
   else{stop(ot);otS=0;vol=0}}
 setInterval(tick,250);
 /* en ligne : heure du début de la chanson (les copains la rejouent au même endroit) */
 const ext=()=>{if(typeof RNET==='undefined'||!RNET.ext)return setTimeout(ext,1000);RNET.ext.ch=()=>act&&act.id==='sing'?(act.st||null):null};ext();
 /* on() : la musique du jeu se tait (moi qui chante, ou un copain qu'on entend bien) */
 return {on(){return (act&&act.id==='sing'&&!bad)||vol>.2}};
})();
