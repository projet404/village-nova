'use strict';
/* ===== J17 : vêtements, coiffures et accessoires rangés dans le sac =====
   Nouvel onglet « Vêtements » du sac : tout ce que le personnage possède (tenues, coiffures, accessoires),
   avec « Mettre » / « Enlever ». Les vêtements sont pliés : ils ne prennent pas de place dans le sac.
   (Ils s'échangent aussi entre joueurs : voir reseau.js, types 'o', 'h', 'a', 'p'.) */
const VETT={o:'👗 Tenues',h:'💇 Coiffures',a:'🎀 Accessoires',s:'👟 Chaussures'};
/* AU4 (v198) : objets achetés en double pour les donner : SV.dup['k:i'] = nombre en plus */
SV.dup=SV.dup||{};
const dupN=(k,i)=>SV.dup[k+':'+i]|0;
function dupBuy(k,i){const p=priceOf(k,i);if(!(p>0))return;if(SV.pts<p&&!CHEATON()){toast('Il te faut '+p+' pts pour en acheter un autre.');return}
  addPts(-p);SV.dup[k+':'+i]=dupN(k,i)+1;save();renderBag();toast('Tu as maintenant '+(dupN(k,i)+1)+' × '+nameOf(k,i)+' : tu peux en donner '+dupN(k,i)+' (En ligne → échanger).')}
function vetOwned(k){const L=k==='o'?OUT:k==='h'?HAIRS:k==='s'?SHOES:ACC;const r=[];L.forEach((x,i)=>{if(k!=='s'&&!forChar(x))return;if(k==='o'&&x.c)return;if(priceOf(k,i)===0||owns(k,i))r.push(i)});return r}
/* ce qu'on peut donner : seulement ce qu'on a acheté (pas les vêtements gratuits) */
function vetGivable(k,i){return k==='p'?(SV.own.p||[]).includes(i):priceOf(k,i)>0&&(SV.own[k]||[]).includes(i)}
{const t=$('bagTabs');const b=document.createElement('button');b.dataset.bt='vet';b.textContent='Vêtements';t.appendChild(b);t.style.flexWrap='wrap'}
{const _rb=renderBag;renderBag=function(){_rb();if(BAGTAB!=='vet')return;[...$('bagTabs').children].forEach(b=>b.setAttribute('aria-selected',b.dataset.bt===BAGTAB));
  const worn=(k,i)=>k==='o'?i===outfitIdx:k==='h'?i===hairIdx:k==='s'?SV.lo.sh===i:!!(EQ[ACC[i].s]&&EQ[ACC[i].s].i===i);
  let h='<p class="bagHint">Tes vêtements sont pliés dans ton sac : ils ne prennent pas de place. Touche « Mettre » pour te changer n’importe où.</p>';
  h+='<p class="bagHint">« ＋1 » = en acheter un autre pour le donner à un copain.</p>';
  ['o','h','a','s'].forEach(k=>{const L=vetOwned(k);h+=`<h4 style="margin:10px 0 4px">${VETT[k]} (${L.length})</h4>`;
    h+=L.map(i=>{const w=worn(k,i),nm=nameOf(k,i),sub=k==='a'?SLOTN[ACC[i].s]:'';const dn=dupN(k,i),pr=priceOf(k,i);return `<div class="it"><i>${k==='o'?'👗':k==='h'?'💇':k==='s'?'👟':'🎀'}</i><div><b>${esc(nm)}${dn?' ×'+(dn+1):''}</b><span>${w?'Tu le portes':sub||'Dans ton sac'}</span></div>`+
      (k==='a'&&w?`<button data-vet="a" data-i="${i}">Enlever</button>`:k==='s'&&w?`<button data-vet="s" data-i="-1">Enlever</button>`:w?'':`<button class="give" data-vet="${k}" data-i="${i}">Mettre</button>`)+
      (pr>0?`<button data-dup="${k}" data-i="${i}" title="En acheter un autre pour le donner">＋1 · ${pr} pts</button>`:'')+'</div>'}).join('')});
  $('bagL').innerHTML=h}}
$('bagL').addEventListener('click',e=>{const d=e.target.closest('button[data-dup]');if(d){e.stopImmediatePropagation();dupBuy(d.dataset.dup,+d.dataset.i);return}
  const b=e.target.closest('button[data-vet]');if(!b)return;e.stopImmediatePropagation();const k=b.dataset.vet,i=+b.dataset.i;
  if(k==='s'){if(i<0){shoeSet(-1);SV.lo.sh=-1}else wear('s',i,true);save();renderBag();toast(i<0?'Chaussures rangées dans ton sac.':'Tu mets : '+nameOf('s',i));return}
  if(typeof pending!=='undefined'&&pending)applyLO();wear(k,i,true);save();renderBag();toast(k==='a'&&!(EQ[ACC[i].s]&&EQ[ACC[i].s].i===i)?ACC[i].n+' rangé dans ton sac.':'Tu mets : '+nameOf(k,i))},true);
/* J29 : donner / recevoir un vêtement, une coiffure, un accessoire ou un compagnon (appelé par reseau.js) */
function vetTake(k,i){/* on le donne : on ne l'a plus ; si on le portait, on remet la tenue / coiffure de base */
  /* AU4 : s'il y en a en double, on donne le double et on garde le sien */if(dupN(k,i)>0){SV.dup[k+':'+i]--;if(!SV.dup[k+':'+i])delete SV.dup[k+':'+i];return true}
  const L=SV.own[k]||[];const j=L.indexOf(i);if(j<0)return false;L.splice(j,1);
  if(k==='s'&&SV.lo.sh===i){shoeSet(-1);SV.lo.sh=-1}else if(k==='o'&&SV.lo.o===i){wear('o',0,true)}else if(k==='h'&&SV.lo.h===i){wear('h',0,true)}else if(k==='a'&&EQ[ACC[i].s]&&EQ[ACC[i].s].i===i){wear('a',i,true)}
  else if(k==='p'){if(pet&&pet.idx===i){const o=pet;pet=null;petFree(o)}if(SV.lo.p===i)SV.lo.p=-1;delete SV.pnm[i]}return true}
function vetGive(k,i){/* on le reçoit ; si on l'avait déjà, on reçoit la moitié de son prix en points */
  const L=SV.own[k]||(SV.own[k]=[]);if(L.includes(i)||(k!=='p'&&priceOf(k,i)===0)){const p=Math.max(10,Math.round((priceOf(k,i)||40)/2));addPts(p);return p}L.push(i);return 0}
