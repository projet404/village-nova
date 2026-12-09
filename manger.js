'use strict';
/* ===== Q1 : tout ce qu'on achète à manger ou à boire (crêperie, kiosques, stands de la fête, Galeries, plage, distributeurs)
   va dans le sac (SV.bag, sous le nom du produit). Dans le sac, « Manger » / « Boire » met le produit en main et joue l'animation.
   Si le sac est plein, le produit est mis directement en main (comme avant). ===== */
FOODS[8][2]='saut';FOODS[9][2]='vol';/* Gaufre et Barbe à papa : même effet qu'aux stands (même nom dans le sac) */
const FOODICO={'Glace':'🍦','Churros':'🥨','Barbe à papa':'🍭','Café':'☕','Thé':'🍵','Chocolat chaud':'🍫','Canette de limonade':'🥤','Canette de jus de pomme':'🧃',
  'Crêpe au sucre':'🥞','Gaufre':'🧇','Pomme d’amour':'🍎','Croissant':'🥐','Glace trois boules':'🍨','Bubble tea':'🧋','Part de pizza':'🍕','Onigiri':'🍙','Macarons':'🍬','Smoothie fraise':'🍓'};
function snackByName(n){return Object.keys(SNACKS).find(k=>SNACKS[k].n===n)}
function BAGFOOD(n){const k=snackByName(n);if(k){const s=SNACKS[k];return {sell:Math.max(2,Math.round(s.p*.5)),give:Math.round(s.p*.8),fx:s.fx,ico:FOODICO[n]||'🍬',drink:s.verb==='Boire'?1:0,snack:k}}
  const i=FOODS.findIndex(f=>f[0]===n);if(i>=0){const f=FOODS[i];return {sell:Math.max(2,Math.round(f[1]*.5)),give:Math.round(f[1]*.8),fx:f[2],ico:FOODICO[n]||'🍽️',drink:/tea|Smoothie/.test(n)?1:0,food:i}}return null}
/* ancien stock de la crêperie (SV.food) : rangé dans le sac */
function foodToBag(){let moved=0;Object.keys(SV.food||{}).forEach(i=>{const n=SV.food[i]|0,f=FOODS[i];if(n>0&&f){SV.bag[f[0]]=(SV.bag[f[0]]||0)+n;moved+=n}if(n)SV.food[i]=0});if(moved){save();bagBadge()}}
foodToBag();setInterval(foodToBag,5000);
/* acheter à un kiosque / stand → dans le sac (avant l'ancien geste « en main ») */
$('snkMenu').addEventListener('click',e=>{const b=e.target.closest('#snkL button');if(!b||!b.dataset.k)return;const k=b.dataset.k,S_=SNACKS[k];if(!S_)return;
  if(SV.bagCap-bagCount()<1){if(CHEAT()||SV.pts>=S_.p)setTimeout(()=>toast(`Ton sac est plein (${SV.bagCap} places) : ${S_.n.toLowerCase()} directement en main !`),1600);return}/* l'ancien code le met en main */
  e.stopPropagation();if(!CHEAT()){if(SV.pts<S_.p){toast('Pas assez de points');return}addPts(-S_.p)}$('snkMenu').hidden=true;bagAdd(S_.n);
  try{SFX.play('coin')}catch(_){}toast(`${S_.n} est dans ton sac ! Ouvre le sac et touche « ${S_.verb} » quand tu veux.`)},true);
/* dans le sac : Manger / Boire avec l'animation */
$('bagBox').addEventListener('click',e=>{const b=e.target.closest('#bagL button');if(!b||b.dataset.a!=='eat')return;const n=b.dataset.k,v=BAGFOOD(n);if(!v)return;e.stopPropagation();
  if(AREA==='out'&&(RIDE.on||SWIM.on)){toast('Descends d’abord (de cheval ou de l’eau) pour '+(v.drink?'boire':'manger')+'.');return}
  $('bagBox').hidden=true;
  if(v.food!=null){eat(v.food);return}/* crêperie : plat en main + animation (farm.js) */
  if(!bagTake(n))return;const H=SNK.held;if(H&&!H.empty&&H.left===SNACKS[H.k].bites)bagAdd(SNACKS[H.k].n);/* ce qu'on tenait sans y toucher retourne au sac */
  holdSnack(v.snack);setTimeout(()=>{if(SNK.held&&SNK.held.k===v.snack)$('snkUse').click()},250)},true);
