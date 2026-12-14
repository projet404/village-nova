'use strict';
/* ===== J17 : vêtements, coiffures et accessoires rangés dans le sac =====
   Nouvel onglet « Vêtements » du sac : tout ce que le personnage possède (tenues, coiffures, accessoires),
   avec « Mettre » / « Enlever ». Les vêtements sont pliés : ils ne prennent pas de place dans le sac.
   (Ils s'échangent aussi entre joueurs : voir reseau.js, types 'o', 'h', 'a', 'p'.) */
const VETT={o:'👗 Tenues',h:'💇 Coiffures',a:'🎀 Accessoires'};
function vetOwned(k){const L=k==='o'?OUT:k==='h'?HAIRS:ACC;const r=[];L.forEach((x,i)=>{if(!forChar(x))return;if(k==='o'&&x.c)return;if(priceOf(k,i)===0||owns(k,i))r.push(i)});return r}
/* ce qu'on peut donner : seulement ce qu'on a acheté (pas les vêtements gratuits) */
function vetGivable(k,i){return k==='p'?(SV.own.p||[]).includes(i):priceOf(k,i)>0&&(SV.own[k]||[]).includes(i)}
{const t=$('bagTabs');const b=document.createElement('button');b.dataset.bt='vet';b.textContent='Vêtements';t.appendChild(b);t.style.flexWrap='wrap'}
{const _rb=renderBag;renderBag=function(){_rb();if(BAGTAB!=='vet')return;[...$('bagTabs').children].forEach(b=>b.setAttribute('aria-selected',b.dataset.bt===BAGTAB));
  const worn=(k,i)=>k==='o'?i===outfitIdx:k==='h'?i===hairIdx:!!(EQ[ACC[i].s]&&EQ[ACC[i].s].i===i);
  let h='<p class="bagHint">Tes vêtements sont pliés dans ton sac : ils ne prennent pas de place. Touche « Mettre » pour te changer n’importe où.</p>';
  ['o','h','a'].forEach(k=>{const L=vetOwned(k);h+=`<h4 style="margin:10px 0 4px">${VETT[k]} (${L.length})</h4>`;
    h+=L.map(i=>{const w=worn(k,i),nm=nameOf(k,i),sub=k==='a'?SLOTN[ACC[i].s]:'';return `<div class="it"><i>${k==='o'?'👗':k==='h'?'💇':'🎀'}</i><div><b>${esc(nm)}</b><span>${w?'Tu le portes':sub||'Dans ton sac'}</span></div>`+
      (k==='a'&&w?`<button data-vet="a" data-i="${i}">Enlever</button>`:w?'':`<button class="give" data-vet="${k}" data-i="${i}">Mettre</button>`)+'</div>'}).join('')});
  $('bagL').innerHTML=h}}
$('bagL').addEventListener('click',e=>{const b=e.target.closest('button[data-vet]');if(!b)return;e.stopImmediatePropagation();const k=b.dataset.vet,i=+b.dataset.i;
  if(typeof pending!=='undefined'&&pending)applyLO();wear(k,i,true);save();renderBag();toast(k==='a'&&!(EQ[ACC[i].s]&&EQ[ACC[i].s].i===i)?ACC[i].n+' rangé dans ton sac.':'Tu mets : '+nameOf(k,i))},true);
/* J29 : donner / recevoir un vêtement, une coiffure, un accessoire ou un compagnon (appelé par reseau.js) */
function vetTake(k,i){/* on le donne : on ne l'a plus ; si on le portait, on remet la tenue / coiffure de base */
  const L=SV.own[k]||[];const j=L.indexOf(i);if(j<0)return false;L.splice(j,1);
  if(k==='o'&&SV.lo.o===i){wear('o',0,true)}else if(k==='h'&&SV.lo.h===i){wear('h',0,true)}else if(k==='a'&&EQ[ACC[i].s]&&EQ[ACC[i].s].i===i){wear('a',i,true)}
  else if(k==='p'){if(pet&&pet.idx===i){const o=pet;pet=null;petFree(o)}if(SV.lo.p===i)SV.lo.p=-1;delete SV.pnm[i]}return true}
function vetGive(k,i){/* on le reçoit ; si on l'avait déjà, on reçoit la moitié de son prix en points */
  const L=SV.own[k]||(SV.own[k]=[]);if(L.includes(i)||(k!=='p'&&priceOf(k,i)===0)){const p=Math.max(10,Math.round((priceOf(k,i)||40)/2));addPts(p);return p}L.push(i);return 0}
