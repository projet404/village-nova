'use strict';
/* ===== le sac contient tout : récoltes, meubles, compagnons ; malles de rangement dans sa maison ===== */
const MALLE=FURN.length;FURN.push(['Malle de rangement','Chambre',90,g=>{const w=WOOD(0x8a5a3a);fb(g,1.1,.55,.6,w,0,.3,0,.04);FM(new THREE.CylinderGeometry(.3,.3,1.1,20,1,false,0,PI),WOOD(0x6b4a34),g,[0,.58,0],[0,0,PI/2],.006);
  [-.42,.42].forEach(x=>fb(g,.06,.62,.64,SHINY(0xd9a441),x,.35,0,.01,.003));fb(g,.14,.16,.05,SHINY(0xd9a441),0,.5,.31,.02,.002)}]);
SV.chest=SV.chest||{};const CHESTCAP=40;
/* ---------- tabs in the bag ---------- */
let BAGTAB='rec';
{const t=document.createElement('div');t.id='bagTabs';t.innerHTML='<button data-bt="rec">Récoltes</button><button data-bt="meu">Meubles</button><button data-bt="ani">Compagnons</button>';$('bagL').before(t);
 const st=document.createElement('style');st.textContent='#bagTabs{display:flex;gap:6px;margin:0 0 8px}#bagTabs button{font:inherit;font-weight:800;border:0;border-radius:12px;min-height:38px;padding:0 12px;background:#f3f1f8;color:#1f1a2b;cursor:pointer}#bagTabs button[aria-selected="true"]{background:#3346c8;color:#fff}'
  +'#chestBox .cols{display:grid;grid-template-columns:1fr 1fr;gap:10px}#chestBox .cols>div{min-width:0}#chestBox h4{margin:0 0 6px;font-size:14px}#chestBox .li{display:grid;gap:6px}#chestBox .li button{font:inherit;font-weight:700;font-size:13.5px;text-align:left;border:2px solid #e4e0ee;background:#fff;border-radius:12px;min-height:40px;padding:4px 10px;cursor:pointer;color:#1f1a2b}#chestBox p.e{font-size:13px;color:#6a6480}';
 document.head.appendChild(st);
 t.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;BAGTAB=b.dataset.bt;renderBag()})}
{const _rb=renderBag;renderBag=function(){_rb();[...$('bagTabs').children].forEach(b=>b.setAttribute('aria-selected',b.dataset.bt===BAGTAB));if(BAGTAB==='rec')return;
  const L=$('bagL');if(BAGTAB==='meu'){const ids=Object.keys(SV.inv).filter(k=>SV.inv[k]>0);const can=(inRoom&&ownsHouse(inRoom.h.type))||!!(typeof jdWhere==='function'&&jdWhere())/* BC5 (v212) : aussi dehors (jardin, terrasse) */;
    L.innerHTML=ids.length?ids.map(k=>`<div class="it"><i>🪑</i><div><b>${esc(FURN[k][0])} × ${SV.inv[k]}</b><span>${can?'Tu peux le placer ici':'À placer dans ta maison'}</span></div><button data-place="${k}"${can?'':' disabled'}>Placer</button></div>`).join(''):'<p class="bagHint">Aucun meuble dans ton sac. Achète-en chez Maison & Déco.</p>'}
  else{const own=(SV.own.p||[]).filter((v,i,a)=>a.indexOf(v)===i);L.innerHTML=own.length?own.map(i=>{const out=pet&&pet.idx===i;return `<div class="it"><i>🐾</i><div><b>${esc(petNick(i))}</b><span>${out?'Il te suit':'Rangé dans ton sac'}</span></div>${out?`<button data-petin="1">Ranger dans le sac</button>`:`<button class="give" data-petout="${i}">Sortir</button>`}</div>`}).join(''):'<p class="bagHint">Pas encore de compagnon : va à l’animalerie !</p>'}}}
$('bagL').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.place){e.stopImmediatePropagation();$('bagBox').hidden=true;startPlace(+b.dataset.place)}
  else if(b.dataset.petin){e.stopImmediatePropagation();if(pet){const o=pet;pet=null;petFree(o)}SV.lo.p=-1;save();renderBag();toast('Ton compagnon se repose dans ton sac.')}
  else if(b.dataset.petout){e.stopImmediatePropagation();const i=+b.dataset.petout;SV.lo.p=i;SV.lo.ps=SV.lo.ps??1;buildPet(i,SV.lo.ps,new V3(pl.position.x+.8,0,pl.position.z+.6));save();renderBag();toast(petNick(i)+' sort du sac !')}},true);
/* ---------- chests ---------- */
{const d=document.createElement('div');d.className='plan';d.id='chestBox';d.hidden=true;d.innerHTML='<div><header><h2>Malle de rangement</h2><button class="x" id="chestX">Fermer</button></header><p class="bagHint" id="chestHint"></p><div class="cols"><div><h4 id="chestH1">Mon sac</h4><div class="li" id="chestA"></div></div><div><h4 id="chestH2">Dans la malle</h4><div class="li" id="chestB"></div></div></div></div>';$('stage').appendChild(d);
 $('chestX').addEventListener('click',()=>d.hidden=true)}
const chestOf=t=>SV.chest[t]||(SV.chest[t]={bag:{},inv:{}});
const chestCount=c=>Object.values(c.bag).reduce((a,b)=>a+b,0)+Object.values(c.inv).reduce((a,b)=>a+b,0);
function renderChest(){const t=inRoom.h.type,c=chestOf(t),n=inRoom.room.items.filter(i=>i.id===MALLE).length,cap=CHESTCAP*Math.max(1,n);
  $('chestHint').textContent=`Touche un objet pour le déplacer. Sac : ${bagCount()}/${SV.bagCap} · Malle(s) : ${chestCount(c)}/${cap}`;
  const li=(src,isBag)=>{const a=[];Object.keys(src.bag).forEach(k=>{if(src.bag[k]>0)a.push(`<button data-w="${isBag?'b':'c'}" data-t="bag" data-k="${esc(k)}">${BAGV(k).ico} ${esc(k)} × ${src.bag[k]}</button>`)});
    Object.keys(src.inv).forEach(k=>{if(src.inv[k]>0)a.push(`<button data-w="${isBag?'b':'c'}" data-t="inv" data-k="${k}">🪑 ${esc(FURN[k][0])} × ${src.inv[k]}</button>`)});return a.join('')||'<p class="e">Vide</p>'};
  $('chestA').innerHTML=li({bag:SV.bag,inv:SV.inv},true);$('chestB').innerHTML=li(c,false)}
$('chestBox').addEventListener('click',e=>{const b=e.target.closest('button[data-w]');if(!b||!inRoom)return;const c=chestOf(inRoom.h.type),k=b.dataset.k,ty=b.dataset.t,n=inRoom.room.items.filter(i=>i.id===MALLE).length;
  const from=b.dataset.w==='b'?(ty==='bag'?SV.bag:SV.inv):(c[ty]),to=b.dataset.w==='b'?c[ty]:(ty==='bag'?SV.bag:SV.inv);
  if(b.dataset.w==='b'&&chestCount(c)>=CHESTCAP*Math.max(1,n)){toast('La malle est pleine : ajoute une autre malle dans ta maison.');return}
  if(b.dataset.w==='c'&&ty==='bag'&&bagCount()>=SV.bagCap){toast('Ton sac est plein !');return}/* v196 (AU14) : un meuble repris de la malle ne prend pas de place */
  if(!(from[k]>0))return;from[k]--;if(!from[k])delete from[k];to[k]=(to[k]||0)+1;save();bagBadge();renderChest()});
CTXP.push(()=>{if(!inRoom||!ownsHouse(inRoom.h.type)||place)return [];const v=new V3();for(const it of inRoom.room.items){if(it.id!==MALLE)continue;it.g.getWorldPosition(v);if(Math.hypot(v.x-pl.position.x,v.z-pl.position.z)<1.6)return [{label:'Ouvrir la malle',prio:9,fn:()=>{$('chestBox').hidden=false;renderChest()}}]}return []});
