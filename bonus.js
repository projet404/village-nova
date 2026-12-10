'use strict';
/* ===== J25 : chaque jour, UN jeu de français rapporte des points ×2 (le même pour tous les joueurs, il change chaque jour).
   Annonce au lancement (bandeau), rappel dans le menu Actions (« Bonus du jour »).
   Pour un NOUVEAU jeu de français : l'ajouter à BONUSJ avec une fonction « on » qui dit si on est en train d'y jouer. ===== */
const BONUSJ=[
 {n:'Tir à l’arc',ou:'à la clairière du tir à l’arc, au nord-ouest de la place',on:()=>FGM.st&&FGM.st.name==='Tir à l’arc'},
 {n:'Tir au but',ou:'à la fête foraine',on:()=>FGM.st&&FGM.st.name==='Tir au but'},
 {n:'Grappin',ou:'à la fête foraine',on:()=>FGM.st&&FGM.st.name==='Grappin'},
 {n:'Pêche aux canards',ou:'à la fête foraine',on:()=>FGM.st&&FGM.st.name==='Pêche aux canards'},
 {n:'Roue de la fortune',ou:'à la fête foraine',on:()=>FGM.st&&FGM.st.name==='Roue de la fortune'},
 {n:'Chamboule-tout',ou:'à la fête foraine',on:()=>FGM.st&&FGM.st.name==='Chamboule-tout'},
 {n:'Autos tamponneuses',ou:'à la fête foraine (porte nord)',on:()=>FGM.st&&/^Autos tamponneuses/.test(FGM.st.name)},
 {n:'Tir aux mots',ou:'au stand de tir de la fête foraine',on:()=>typeof BOOTH!=='undefined'&&BOOTH.on},
 {n:'Saute-mouton',ou:'au pré aux moutons, près de la gare',on:()=>FGM.st&&FGM.st.name==='Saute-mouton'},
 {n:'Accrobranche',ou:'à l’accrobranche',on:()=>typeof ACCRO!=='undefined'&&ACCRO.on},
 {n:'Parcours CSO',ou:'à la carrière des écuries (à cheval)',on:()=>typeof CSO!=='undefined'&&CSO.on},
 {n:'Bouées du lac',ou:'sur le lac, en barque',on:()=>typeof LJ!=='undefined'&&LJ.on},
 {n:'Jeu de la piscine',ou:'à la piscine',on:()=>typeof SWIM!=='undefined'&&SWIM.game},
 {n:'Jeu des roses',ou:'à la roseraie',on:()=>typeof ROSEG!=='undefined'&&ROSEG.on},
 {n:'Course d’orientation',ou:'au grand camping des Pins',on:()=>typeof GC!=='undefined'&&GC.on},
 {n:'Anneaux du ciel',ou:'en licorne ailée (Pré de la licorne, près des écuries)',on:()=>typeof SKY!=='undefined'&&SKY.on},
 {n:'Bouées de la mer',ou:'en mer, en voilier (port de la plage)',on:()=>typeof MJ!=='undefined'&&MJ.on},
 {n:'Anneaux des mots',ou:'dans le ciel, à l’Étoile des mots (il faut voler : ailes, jetpack, licorne…)',on:()=>typeof ETM!=='undefined'&&ETM.on},
 /* AC6 : les 4 stands de l'Allée des jeux et la course de chevaux de bois (allee.js) */
 {n:'Chamboule des verbes',ou:'à la fête foraine (Allée des jeux)',on:()=>FGM.st&&FGM.st.name==='Chamboule des verbes'},
 {n:'Lancer d’anneaux',ou:'à la fête foraine (Allée des jeux)',on:()=>FGM.st&&FGM.st.name==='Lancer d’anneaux'},
 {n:'Cible des synonymes',ou:'à la fête foraine (Allée des jeux)',on:()=>FGM.st&&FGM.st.name==='Cible des synonymes'},
 {n:'Roue des homophones',ou:'à la fête foraine (Allée des jeux)',on:()=>FGM.st&&FGM.st.name==='Roue des homophones'},
 {n:'Course de chevaux de bois',ou:'à la fête foraine (Allée des jeux)',on:()=>FGM.st&&FGM.st.name==='Course de chevaux de bois'},
 {n:'Course de la plage',ou:'sur la plage, à cheval (départ au sud des cabines)',on:()=>typeof BR!=='undefined'&&BR.on&&BR.mode==='solo'},
 {n:'Mini-golf',ou:'dans le bois au nord du tir à l’arc',on:()=>FGM.st&&FGM.st.name==='Mini-golf'},
 {n:'Questions surprises',ou:'toutes les petites questions en fenêtre (plongeoir, soigneur du zoo, échelles…)',on:()=>BONUS.qp>0}];
const BONUS={qp:0,told:0};
function bonusDay(){const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)}
function bonusPick(day){const h=k=>{k=Math.imul(k^(k>>>16),0x45d9f3b);k=Math.imul(k^(k>>>16),0x45d9f3b);return ((k^(k>>>16))>>>0)%BONUSJ.length};let p=-1;for(let d=day-10;d<=day;d++){let i=h(d);if(i===p)i=(i+1)%BONUSJ.length;p=i}return p}
function bonusGame(){return BONUSJ[bonusPick(bonusDay())]}
function bonusNow(){try{return !!bonusGame().on()}catch(e){return false}}
/* les points gagnés pendant le jeu du jour comptent double */
{const _a=addPts;addPts=function(n){if(n>0&&bonusNow()){_a(n*2);const t=performance.now();if(t-BONUS.told>6000){BONUS.told=t;setTimeout(()=>toast('🎁 Bonus du jour : points ×2 !'),900)}}else _a(n)}}
/* les questions en fenêtre (askQ) : on note qu'on est dedans pendant que la bonne réponse donne ses points */
if(typeof askQ==='function'){const _q=askQ;askQ=function(q,title,ok,ko){return _q(q,title,ok&&function(){BONUS.qp++;try{return ok.apply(this,arguments)}finally{BONUS.qp--}},ko)}}
/* annonce : bandeau au lancement (et à minuit si on joue encore) */
function bonusShow(){const g=bonusGame();let b=$('bonusBan');if(!b){b=document.createElement('div');b.id='bonusBan';
    b.style.cssText='position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:55;max-width:min(92vw,440px);background:linear-gradient(135deg,#ffd84a,#ff9a5a);color:#2a1a3a;border-radius:18px;padding:12px 16px;box-shadow:0 8px 24px rgba(0,0,0,.3);font:700 15px "M PLUS Rounded 1c",system-ui,sans-serif;text-align:center;cursor:pointer;transition:opacity .5s';
    b.addEventListener('click',()=>{b.style.opacity=0;setTimeout(()=>b.hidden=true,500)});document.body.appendChild(b)}
  b.innerHTML=`<div style="font-size:19px;font-weight:900">🎁 Bonus du jour : points ×2</div><div style="margin-top:4px">au jeu <b>${esc(g.n)}</b><br><small>${esc(g.ou)}</small></div><small style="opacity:.7">(touche pour fermer)</small>`;
  b.hidden=false;b.style.opacity=1;clearTimeout(b._t);b._t=setTimeout(()=>{b.style.opacity=0;setTimeout(()=>b.hidden=true,500)},9000)}
{let day=-1,t0=0;VILLAGE.anim.push(t=>{if(!t0)t0=t;if(t-t0<2.5)return;const d=bonusDay();if(d!==day){day=d;bonusShow()}})}
/* rappel : bouton dans le menu Actions */
{const mv=$('moves');const b=document.createElement('button');b.dataset.bonus='1';b.textContent='🎁 Bonus du jour';mv.appendChild(b);
 b.addEventListener('click',e=>{e.stopPropagation();mv.hidden=true;$('movesBtn').setAttribute('aria-expanded','false');bonusShow()})}
