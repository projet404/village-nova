'use strict';
/* ===== AK : maisons, suite (13 déc.) =====
   - vendre sa maison (ou maison + terrain) : points rendus ; meubles, malles et jardin → sac, sans prendre de place (SV.bagF / SV.invF)
   - fenêtre de la maison : « Placer un objet », « Ma penderie », « Travaux de la maison » (plus dans Actions)
   - Travaux → « Murs et sols » : couleur + texture des murs et du sol de chaque étage (plan : wc, wt, fc, ft, inC)
   - portes intérieures qu'on ferme / ouvre (SV.houses[type].dz = portes fermées)
   - couleur des objets posés (it.c, furnColor de housing.js)
   - objets dans le jardin de ses maisons (SV.jard[type] = [{id,x,z,r,c}], partagé en ligne dans monde/maisons h_<type>.j)
   - plantes plus réalistes, chaudron magique : potions (POTS) avec des ingrédients du potager et des boutiques
   - « Rejoindre » un copain qui est dans une maison (joinRoom, appelé par reseau.js)
   - plus jamais « dehors » en restant dans la maison (Nova gardée à l'intérieur, et déplacée si un objet posé tombe sur elle) */
SV.bagF=SV.bagF||{};SV.invF=SV.invF||{};SV.jard=SV.jard||{};
/* les places gratuites ne dépassent jamais ce qu'on a vraiment */
setInterval(()=>{let ch=0;[[SV.bagF,SV.bag],[SV.invF,SV.inv]].forEach(([F,B])=>{for(const k in F){const n=Math.min(F[k]|0,Math.max(0,(B||{})[k]|0));if(n<=0){delete F[k];ch=1}else if(n!==F[k]){F[k]=n;ch=1}}});if(ch)save()},1500);
/* ---------- petite fenêtre générique ---------- */
{const d=document.createElement('div');d.className='plan';d.id='m2Box';d.hidden=true;d.innerHTML='<div><header><h2 id="m2T"></h2><button class="x" id="m2X">Fermer</button></header><div id="m2B"></div></div>';$('stage').appendChild(d);
 const st=document.createElement('style');st.textContent='#m2B .row{margin:0 0 12px}#m2B .row>b{display:block;font-size:13px;color:#6a6480;margin:0 0 6px}#m2B .ch{display:flex;flex-wrap:wrap;gap:6px}'
  +'#m2B button{font:inherit;font-weight:700;font-size:14px;border:2px solid #e4e0ee;background:#fff;border-radius:12px;min-height:40px;padding:0 11px;cursor:pointer;color:#1f1a2b}#m2B button[aria-pressed="true"]{border-color:#3346c8;background:#eef0ff}'
  +'#m2B button.sw{width:40px;padding:0}#m2B button.sw i{display:block;width:24px;height:24px;border-radius:50%;margin:auto;border:1px solid rgba(0,0,0,.18)}#m2B button.go{background:#3346c8;color:#fff;border-color:#3346c8}#m2B button.red{background:#e2384a;color:#fff;border-color:#e2384a}#m2B button:disabled{opacity:.45}'
  +'#m2B p{font-size:14px;margin:0 0 10px;color:#3a3450}#m2B .pot{display:grid;grid-template-columns:34px 1fr auto;gap:8px;align-items:center;border:2px solid #eee;border-radius:14px;padding:6px 8px;margin:0 0 6px}#m2B .pot i{font-style:normal;font-size:26px}#m2B .pot span{display:block;font-size:12.5px;color:#6a6480}#m2B .ok{color:#2f9a5a}#m2B .no{color:#e2384a}'
  +'#houseBar.hbMini{left:auto;right:max(20px,calc(env(safe-area-inset-right,0px) + 4px));top:calc(env(safe-area-inset-top,0px) + 156px);transform:none;padding:4px;border-radius:50%}#houseBar.hbMini button{width:48px;height:48px;min-height:48px;padding:0;border-radius:50%;font-size:24px;background:#fff}@media (max-height:540px){#houseBar.hbMini{right:max(72px,calc(env(safe-area-inset-right,0px) + 66px))}}/* v195 (AV19) : téléphone en paysage : à gauche des boutons zoom au lieu de dessus */#houseBar{flex-wrap:wrap;justify-content:center}#houseBar>span{flex:1 1 100%;text-align:center}@media(max-width:700px){#houseBar.hbMini{top:calc(env(safe-area-inset-top,0px) + 204px)}#houseBar{gap:6px;padding:6px 8px}#houseBar button{min-height:36px;padding:0 10px;font-size:13.5px}}';document.head.appendChild(st);
 $('m2X').addEventListener('click',()=>{d.hidden=true;M2.cb=null})}
const M2={cb:null};
function m2Open(t,html,cb){$('m2T').textContent=t;$('m2B').innerHTML=html;M2.cb=cb||null;$('m2Box').hidden=false}
function m2Close(){$('m2Box').hidden=true;M2.cb=null}
$('m2B').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!M2.cb)return;e.stopPropagation();M2.cb(b.dataset,b)});
const hexS=n=>'#'+new THREE.Color(n).getHexString();
const m2Sw=(k,v,on)=>`<button class="sw" data-k="${k}" data-v="${v}" aria-pressed="${!!on}" aria-label="couleur"><i style="background:${hexS(v)}"></i></button>`;

/* ---------- 1. vendre sa maison ---------- */
function m2Refund(h){if(h.lot!=null&&typeof LOTS!=='undefined'){const L=LOTS.list[h.lot],s=SV.lots[h.lot]||{};return (s.lp!=null?s.lp:L.price)+(s.cfg?(s.hp!=null?s.hp:lotCost(s.cfg)):0)}return h.price||0}
/* tout ce qui est rangé dans la maison va dans le sac, sans prendre de place */
function m2Stash(t){let n=0;const mv=(k,q,bag)=>{q=q|0;if(q<=0)return;const B=bag?SV.bag:SV.inv,F=bag?SV.bagF:SV.invF;B[k]=(B[k]||0)+q;F[k]=(F[k]||0)+q;n+=q};
  const s=SV.houses[t];if(s&&s.items)s.items.forEach(i=>{if(FURN[i.id])mv(i.id,1,false)});
  const c=SV.chest&&SV.chest[t];if(c){for(const k in c.bag)mv(k,c.bag[k],true);for(const k in c.inv)mv(k,c.inv[k],false);delete SV.chest[t]}
  (SV.jard[t]||[]).forEach(i=>{if(FURN[i.id])mv(i.id,1,false)});delete SV.jard[t];
  delete SV.houses[t];if(SV.lum)delete SV.lum[t];if(SV.lumG)delete SV.lumG[t];return n}
function m2Sell(h){if(!h||!SV.own.H.includes(h.type)){toast('Cette maison n’est pas à toi');return}const pts=m2Refund(h),lot=h.lot!=null;
  m2Open(lot?'Vendre maison et terrain':'Vendre '+h.name,`<p>Tu récupères <b>${pts} points</b>.</p><p>Tous tes meubles, objets, malles et le jardin vont dans ton sac (ils ne prennent pas de place).</p><p>Cette maison${lot?' et son terrain':''} ne sera plus à toi.</p><div class="ch"><button class="red" data-a="ok">Oui, vendre</button><button data-a="no">Non, garder</button></div>`,
    a=>{if(a.a==='no'){m2Close();return}if(a.a!=='ok')return;m2Close();m2DoSell(h,pts)})}
function m2DoSell(h,pts){const t=h.type;if(inRoom&&inRoom.h===h)exitHouse();if(typeof TRM!=='undefined')TRM.hidden=true;
  const n=m2Stash(t);const i=SV.own.H.indexOf(t);if(i>=0)SV.own.H.splice(i,1);jardBuild(t);
  if(h.lot!=null&&typeof LOTS!=='undefined'){const L=LOTS.list[h.lot];delete SV.lots[h.lot];try{lotClear(L)}catch(e){}h.door=new V3(1e5,0,1e5);lotSign(L)}
  if(h.room)hReset(h);addPts(pts);save();showPts();refreshSigns();if(typeof bagBadge==='function')bagBadge();
  toast(`Vendu ! +${pts} pts.`+(n?` ${n} objet${n>1?'s':''} rangé${n>1?'s':''} dans ton sac.`:''));const v=pl.position;PA.burst(v.x,v.y+1.4,v.z,50,2,{c:()=>hueC(Math.random()),s:.08,life:1,h:1})}
/* revendre un terrain sans maison */
CTXP.push(()=>{if(AREA!=='out'||FRIDE.on||typeof LOTS==='undefined'||(typeof LUI!=='undefined'&&LUI.L))return [];for(const L of LOTS.list){const s=SV.lots[L.i];if(!s||s.cfg)continue;if(Math.hypot(pl.position.x-L.signW.x,pl.position.z-L.signW.z)>2.6)continue;
  const pts=s.lp!=null?s.lp:L.price;return [{label:`Revendre le terrain (+${pts} pts)`,prio:2,fn:()=>m2Open('Revendre le terrain',`<p>Tu récupères <b>${pts} points</b> et le terrain n°${L.i+1} ne sera plus à toi.</p><div class="ch"><button class="red" data-a="ok">Oui, revendre</button><button data-a="no">Non</button></div>`,
    a=>{m2Close();if(a.a!=='ok')return;delete SV.lots[L.i];addPts(pts);save();showPts();lotSign(L);toast('Terrain revendu : +'+pts+' pts')})}]}return []});

/* ---------- 2. fenêtre de la maison : Placer un objet · Ma penderie · Travaux ---------- */
{const _uh=updateHouseBar;updateHouseBar=function(){_uh();const b=$('houseBar');if(!(inRoom&&!inRoom.h.shop&&ownsHouse(inRoom.h.type))||!$('hbObj'))return;
  const t=document.createElement('button');t.id='hbTrav';t.textContent='Travaux de la maison';t.style.background='#c8843a';b.appendChild(t);
  t.onclick=e=>{e.stopPropagation();if(!TRM.hidden){TRM.hidden=true;return}travMenu();toast('Place-toi où tu veux le mur, la porte ou l’escalier, puis choisis.')}}}
/* dans le menu Travaux : vendre */
/* AS5 : « Vendre » est maintenant dans la fenêtre de la maison (plus dans Travaux) ; la fenêtre est repliée en un bouton 🏠 */
const HBX={open:false};
{const _e=enterHouse;enterHouse=function(){HBX.open=false;return _e.apply(this,arguments)}}
/* v196 (AV19) : téléphone en paysage : le rond 🏠 se met juste à gauche du bouton Actions (mesuré), plus sur l'ampoule ni le zoom */
function m2HbPlace(){const b=$('houseBar');if(!b)return;const m=$('movesBtn');if(!b.classList.contains('hbMini')||innerHeight>540||!m||!m.offsetParent){b.style.left=b.style.top=b.style.right='';return}
  const r=m.getBoundingClientRect();b.style.right='auto';b.style.left=Math.max(4,r.left-62)+'px';b.style.top=Math.max(4,r.top+r.height/2-28)+'px'}
addEventListener('resize',()=>setTimeout(m2HbPlace,60));
{const _uh=updateHouseBar;updateHouseBar=function(){_uh();const b=$('houseBar');b.classList.remove('hbMini');b.style.left=b.style.top=b.style.right='';if(b.hidden||!(inRoom&&!inRoom.h.shop&&ownsHouse(inRoom.h.type))||!$('hbObj'))return;const h=inRoom.h;
  if(!HBX.open){b.innerHTML='';b.classList.add('hbMini');const o=document.createElement('button');o.textContent='🏠';o.title='Ma maison';o.setAttribute('aria-label','Ma maison : décorer et travaux, vendre');o.onclick=e=>{e.stopPropagation();HBX.open=true;updateHouseBar()};b.appendChild(o);m2HbPlace();return}
  if(SV.own.H.includes(h.type)){const s_=document.createElement('button');s_.id='hbSell';s_.textContent=(h.lot!=null?'💰 Vendre maison et terrain':'💰 Vendre la maison')+' (+'+m2Refund(h)+' pts)';s_.style.background='#2f9a5a';s_.onclick=e=>{e.stopPropagation();m2Sell(h)};b.appendChild(s_)}
  const x=document.createElement('button');x.textContent='✕ Fermer';x.style.background='#7a7690';x.onclick=e=>{e.stopPropagation();HBX.open=false;if(typeof TRM!=='undefined')TRM.hidden=true;updateHouseBar()};b.appendChild(x)}}
/* v195 (AV18) : « Vendre ma maison » aussi depuis « Modifier ma maison » (dehors, terrains du Quartier des Bâtisseurs) */
if(typeof lotRender==='function'){const _lr=lotRender;lotRender=function(){_lr.apply(this,arguments);const L=LUI.L,B=$('lotB');if(!L||!LUI.old||!B)return;const h=VILLAGE.houses.find(q=>q.type===L.type);if(!h||!SV.own.H.includes(h.type))return;
  const d=document.createElement('div');d.className='row';d.innerHTML='<b>Vendre</b>';const b=document.createElement('button');b.className='red';b.style.cssText='background:#d9534f;color:#fff';b.textContent='💰 Vendre maison et terrain (+'+m2Refund(h)+' pts)';
  b.onclick=e=>{e.stopPropagation();$('lotX').click();m2Sell(h)};d.appendChild(b);B.appendChild(d)}}
TRM.addEventListener('click',e=>{const b=e.target.closest('button[data-t="sell"]');if(!b)return;e.stopImmediatePropagation();TRM.hidden=true;if(inRoom)m2Sell(inRoom.h)},true);

/* AS9 : Travaux → Escalier : on choisit la sorte d'escalier, il monte dans le sens où Nova regarde, « ↻ Tourner » le fait pivoter */
const M2SK=[['droit','🪜','Droit'],['large','🪜','Large'],['maj','👑','Majestueux'],['meunier','🪜','Échelle de meunier (raide, petite place)'],['coli','🌀','Petit colimaçon'],['coli2','🌀','Colimaçon moyen'],['coli3','🌀','Grand colimaçon'],['royal','🏰','Grand escalier royal'],['royal2','🏰','Escalier royal (moitié moins large)'],['maj2','👑','Majestueux (moitié moins large)'],['demi','↩️','Demi-palier (en U)'],['angle','↪️','D’angle (en L)']];
function m2Stairs(h){if(!inRoom||inRoom.h!==h)return;const R=h.room,lv=curLv(),p=travStart(h),cur=p.sts&&p.sts[lv];
  const html=`<p>Choisis un escalier : il est construit <b>là où tu es</b> et <b>monte dans le sens où tu regardes</b>.</p><div class="ch">${M2SK.map(([k,i,n])=>`<button data-sk="${k}" aria-pressed="${!!cur&&(cur.k||'droit')===k}">${i} ${n}</button>`).join('')}</div>`
    +(cur?`<div class="ch" style="margin-top:10px"><button data-rot="1">↻ Tourner l’escalier</button><button data-ok="1">✔ C’est bon</button></div>`:'');
  m2Open('Escalier',html,a=>{if(a.ok){m2Close();return}const q=travStart(h),c=q.sts&&q.sts[curLv()];let r_='';
    if(a.sk){const f=[Math.sin(yaw),Math.cos(yaw)],D=[[0,-1],[1,0],[0,1],[-1,0]];let r=0,bd=-9;D.forEach((d,i)=>{const v=d[0]*f[0]+d[1]*f[1];if(v>bd){bd=v;r=i}});TSEL.k=a.sk;TSEL.r=r;r_=travStair(h)}
    else if(a.rot&&c){TSEL.k=c.k||'droit';TSEL.r=(((c.r|0)+1)&3);const L=curLv();r_=travStairAt(h,q,L,c.x,(c.zb+c.zt)/2);if(!r_)travRebuild(h)}else return;
    TSEL.k=null;TSEL.r=null;if(r_){toast(r_);return}toast('Escalier installé !');m2Stairs(h)})}
TRM.addEventListener('click',e=>{const b=e.target.closest('button[data-t="st"]');if(!b)return;e.stopImmediatePropagation();TRM.hidden=true;if(inRoom)m2Stairs(inRoom.h)},true);

/* ---------- 3. murs et sols : couleurs + textures ---------- */
const M2WT=[['Peinture','plaster'],['Rayures','stripes'],['Pois','dotsw'],['Briques','brick'],['Lambris','siding'],['Carrelage','tiles'],['Pierre','stone'],['Bois','wood']];
const M2FT=[['Parquet','planks'],['Bois','wood'],['Carrelage','tiles'],['Pierre','stone'],['Pavés','cobble'],['Moquette','fabric'],['Sable','sand']];
const M2WC=TRAV.cols.concat([0xf4c8c0,0xcfe0c9,0xc8d8f0,0xf6e6a0,0x9ad0c0,0xd8a0c0,0x8a7ab8,0x6a8ab8,0xc8935a,0x8a8a96,0x4a4a5a]);
const M2FC=[0xc8935a,0xa8733a,0x8a5a3a,0x6b4a34,0xe8d8c0,0xffffff,0xd8d8e0,0x9a9aa6,0x4a4a5a,0xf4c8c0,0xc8d8f0,0xcfe0c9,0xffd6e0,0xeadcff,0x5a4a7a,0x2f7a6a];
/* AS1 : on change UN mur (celui devant soi), tous les murs de l'étage, le sol d'UNE pièce, ou tout le sol de l'étage.
   Les textures sont montrées en petites images (dans la couleur choisie) ; tout changement se voit tout de suite et « ↩ » revient en arrière. */
const M2T={};function m2Thumb(tex,c){const k=tex+'|'+c;if(M2T[k])return M2T[k];const cv=document.createElement('canvas');cv.width=cv.height=56;const x=cv.getContext('2d'),t=TEX[tex];
  try{if(t&&t.image)x.drawImage(t.image,0,0,56,56);else{x.fillStyle='#fff';x.fillRect(0,0,56,56)}}catch(e){x.fillStyle='#fff';x.fillRect(0,0,56,56)}x.globalCompositeOperation='multiply';x.fillStyle=hexS(c);x.fillRect(0,0,56,56);return M2T[k]=cv.toDataURL()}
function m2WallAhead(R,lv){const lx=pl.position.x-R.base.x,lz=pl.position.z-R.base.z,dx=Math.sin(yaw),dz=Math.cos(yaw);let best=null,bt=1e9;
  R.walls.forEach(e=>{if(e.lv!==lv||!e.key)return;let t,u;if(e.axis==='x'){if(Math.abs(dz)<1e-3)return;t=(e.c-lz)/dz;u=lx+dx*t}else if(e.axis==='z'){if(Math.abs(dx)<1e-3)return;t=(e.c-lx)/dx;u=lz+dz*t}else return;
    if(t>0&&t<bt&&u>=e.a0-.6&&u<=e.a1+.6){bt=t;best=e}});return best}
function m2RoomRect(R,lv){const lx=pl.position.x-R.base.x,lz=pl.position.z-R.base.z;let x0=-R.w/2,x1=R.w/2,z0=-R.d/2,z1=R.d/2;
  (R.P.parts||[]).forEach(([l,axis,c,a0,a1])=>{if(l!==lv)return;if(axis==='x'){if(lx>=a0&&lx<=a1){if(c<=lz&&c>z0)z0=c;if(c>lz&&c<z1)z1=c}}else{if(lz>=a0&&lz<=a1){if(c<=lx&&c>x0)x0=c;if(c>lx&&c<x1)x1=c}}});
  const r=v=>Math.round(v*100)/100;return [r(x0+.09),r(x1-.09),r(z0+.09),r(z1-.09)]}
function m2Flash(R,key,lv){R.walls.forEach(e=>{if(key?e.key!==key:e.lv!==lv)return;const m=e.meshes[0];if(!m||!m.material||!m.material.emissive)return;m.material.emissive.setHex(0x5a4a10);setTimeout(()=>{try{m.material.emissive.setHex(0)}catch(_){}},700)})}
function m2Deco(h,tab){if(!inRoom||inRoom.h!==h)return;const p=travStart(h),lv=curLv(),R=h.room,fl=R.fl||1;
  if(tab==='open'){M2.key=null;M2.rect=null}else if(tab&&tab.length===2){M2.tgt=tab;M2.key=null;M2.rect=null}M2.tgt=M2.tgt||'w1';const tg=M2.tgt;
  if(tg==='w1'&&(!M2.key||M2.klv!==lv)){if(R.round){M2.tgt='wa';return m2Deco(h)}const e=m2WallAhead(R,lv);M2.key=e?e.key:null;M2.klv=lv;if(!e){M2.tgt='wa';toast('Mets-toi face au mur à changer');return m2Deco(h)}m2Flash(R,M2.key)}
  if(tg==='f1'&&(!M2.rect||M2.rlv!==lv)){if(R.round){M2.tgt='fa';return m2Deco(h)}M2.rect=m2RoomRect(R,lv);M2.rects=null;if(typeof roomRects==='function'){try{M2.rects=roomRects(R,lv,pl.position.x-R.base.x,pl.position.z-R.base.z);const lx=pl.position.x-R.base.x,lz=pl.position.z-R.base.z;M2.rect=M2.rects.find(r=>lx>=r[0]-.1&&lx<=r[1]+.1&&lz>=r[2]-.1&&lz<=r[3]+.1)||M2.rects[0]}catch(e){M2.rects=null}}M2.rlv=lv}
  const wcL=p.wc[lv]!=null?p.wc[lv]:p.wc[0],wtL=(p.wt&&p.wt[lv])||'plaster',fcL=p.fc&&p.fc[lv]!=null?p.fc[lv]:0xc8935a,ftL=(p.ft&&p.ft[lv])||'planks';
  const fzI=()=>(p.fz||[]).findIndex(q=>q[0]===lv&&M2.rect&&Math.abs(q[1]-M2.rect[0])<.3&&Math.abs(q[2]-M2.rect[1])<.3&&Math.abs(q[3]-M2.rect[2])<.3&&Math.abs(q[4]-M2.rect[3])<.3);
  let cc,ct;if(tg==='w1'){const z=p.wz&&p.wz[M2.key];cc=z?z[0]:wcL;ct=z?z[1]:wtL}else if(tg==='wa'){cc=wcL;ct=wtL}else if(tg==='f1'){const k=fzI();cc=k>=0?p.fz[k][5]:fcL;ct=k>=0?p.fz[k][6]:ftL}else{cc=fcL;ct=ftL}
  const wall=tg[0]==='w',lvN=['rez-de-chaussée','1er étage','2e étage','3e étage','4e étage'][lv]||'étage';
  const tb=(k,l)=>`<button data-tg="${k}" aria-pressed="${tg===k}">${l}</button>`;
  let html=`<div class="ch" style="margin:0 0 8px">${R.round?'':tb('w1','🧱 Ce mur')}${tb('wa','🧱 Tous les murs')}${R.round?'':tb('f1','🟫 Sol de cette pièce')}${tb('fa','🟫 Tout le sol')}</div>`
    +`<p>${tg==='w1'?'Le mur <b>devant toi</b> (il clignote). Tourne-toi vers un autre mur puis touche « 🧱 Ce mur » pour le changer.':tg==='f1'?'Le sol de la <b>pièce où tu es</b>. Va dans une autre pièce puis touche « 🟫 Sol de cette pièce ».':'Tout l’étage : <b>'+lvN+'</b>'+(fl>1?' (monte ou descends pour un autre étage).':'.')}</p>`;
  const L_=wall?M2WT:M2FT;html+=`<div class="row"><b>Texture</b><div class="ch m2tx">${L_.map(([n,k])=>`<button data-tx="${k}" aria-pressed="${ct===k}"><img src="${m2Thumb(k,cc)}" alt="">${n}</button>`).join('')}</div></div>`;
  html+=`<div class="row"><b>Couleur</b><div class="ch">${(wall?M2WC:M2FC).map(c=>m2Sw('c',c,c===cc)).join('')}<button data-cpw="1">🎨 Toutes les couleurs</button></div></div>`;
  if(M2.undo&&M2.undo.length)html+=`<div class="ch"><button data-un="1">↩ Annuler le dernier changement</button></div>`;
  const put=(c,t)=>{const q=travStart(h),arr=k=>q[k]||(q[k]=[]);M2.undo=M2.undo||[];M2.undo.push(JSON.stringify({wc:q.wc,wt:q.wt,fc:q.fc,ft:q.ft,inC:q.inC,wz:q.wz,fz:q.fz}));if(M2.undo.length>20)M2.undo.shift();
    if(tg==='w1'){(q.wz||(q.wz={}))[M2.key]=[c,t]}
    else if(tg==='wa'){q.wc[lv]=c;for(let k=0;k<lv;k++)if(q.wc[k]==null)q.wc[k]=q.wc[0];arr('wt')[lv]=t;q.inC=1;if(q.wz)Object.keys(q.wz).forEach(k=>{if(k.split('|')[0]==String(lv))delete q.wz[k]})}
    else if(tg==='f1'){if(typeof roomFzSet==='function'&&M2.rects)roomFzSet(q,lv,M2.rects,c,t);else{const k=fzI();const v=[lv,...M2.rect,c,t];if(k>=0)q.fz[k]=v;else arr('fz').push(v)}}
    else{arr('fc')[lv]=c;arr('ft')[lv]=t;if(q.fz)q.fz=q.fz.filter(z=>z[0]!==lv)}
    travRebuild(h);m2Deco(h)};
  const live=c=>{if(!wall)return;R.walls.forEach(e=>{if(tg==='w1'?e.key!==M2.key:e.lv!==lv)return;const m=e.meshes[0];if(m&&m.material&&m.material.color)m.material.color.setHex(c)})};
  m2Open('Murs et sols',html,a=>{if(a.tg){m2Deco(h,a.tg);return}if(a.un){const q=travStart(h),o=JSON.parse(M2.undo.pop());['wc','wt','fc','ft','inC','wz','fz'].forEach(k=>{if(o[k]==null)delete q[k];else q[k]=o[k]});travRebuild(h);m2Deco(h);return}
    if(a.tx){put(cc,a.tx);return}if(a.k==='c'){put(+a.v,ct);return}
    if(a.cpw){cpOpen({title:wall?'Couleur du mur':'Couleur du sol',hex:cc,onChange:live,onEnd:c=>{if(c!=null)put(c,ct)},onCancel:()=>live(cc)});return}})}
{const st=document.createElement('style');st.textContent='#m2B .m2tx button{display:inline-flex;flex-direction:column;align-items:center;gap:2px;font-size:12px;padding:4px 6px}#m2B .m2tx img{width:44px;height:44px;border-radius:8px;border:2px solid #fff;box-shadow:0 0 0 1px #c9c6d6}';document.head.appendChild(st)}

/* ---------- 4. portes qu'on ferme / ouvre ---------- */
const m2DoorKey=d=>[d.lv,d.axis,d.c,d.dc].join('|');
function m2DoorSet(R,d,open,now){d.open=open;const lv=d.lv;if(!open&&!d.col){const b=R.base;d.col=d.axis==='x'?{t:'b',x:b.x+d.dc,z:b.z+d.c,hx:d.dw/2,hz:.1,c:1,s:0,area:R.area,lv}:{t:'b',x:b.x+d.c,z:b.z+d.dc,hx:.1,hz:d.dw/2,c:1,s:0,area:R.area,lv};COL.push(d.col)}
  if(open&&d.col){const k=COL.indexOf(d.col);if(k>=0)COL.splice(k,1);d.col=null}if(now){d.a=open?-1.4:0;d.leaf.rotation.y=d.a}}
{const _b=buildRoom;buildRoom=function(h){const had=h.room,R=_b(h);if(!had&&R&&R.doors){const s=hData(h.type),dz=(s&&s.dz)||[];R.doors.forEach(d=>{if(dz.includes(m2DoorKey(d)))m2DoorSet(R,d,false,true)})}return R}}
function m2DoorNear(){if(!inRoom)return null;const R=inRoom.room,lv=curLv(),px=pl.position.x-R.base.x,pz=pl.position.z-R.base.z;let best=null,bd=1.4;
  (R.doors||[]).forEach(d=>{if(d.lv!==lv)return;const x=d.axis==='x'?d.dc:d.c,z=d.axis==='x'?d.c:d.dc,dd=Math.hypot(px-x,pz-z);if(dd<bd){bd=dd;best=d}});return best}
CTXP.push(()=>{if(!inRoom||FRIDE.on||place)return [];const d=m2DoorNear();if(!d)return [];return [{label:d.open?'🚪 Fermer la porte':'🚪 Ouvrir la porte',prio:5,fn:()=>{const R=inRoom.room;m2DoorSet(R,d,!d.open,false);
  if(ownsHouse(inRoom.h.type)){const s=SV.houses[inRoom.h.type]||(SV.houses[inRoom.h.type]={items:[]}),k=m2DoorKey(d);s.dz=(s.dz||[]).filter(q=>q!==k);if(!d.open)s.dz.push(k);save()}m2DoorSend(R);try{SFX.play('click')}catch(e){}}}]});
VILLAGE.anim.push((t)=>{if(!inRoom||!inRoom.room.doors)return;const dt=Math.min(.05,t-(M2.dt||t));M2.dt=t;inRoom.room.doors.forEach(d=>{const to=d.open?-1.4:0;if(Math.abs(d.a-to)>.001){d.a+=(to-d.a)*Math.min(1,dt*9+.02);d.leaf.rotation.y=d.a}})});

/* AS8 : portes vues pareil par tous les joueurs de la même maison. Sans nouvelle règle Firebase : rangé dans monde/tables/portes_<pièce>
   = {g:'portes', s: liste des portes fermées (texte JSON)} ; chacun écoute la maison où il est. */
const M2P={ref:null,f:null,R:null};
function m2DoorSend(R){if(typeof RNET==='undefined'||!RNET.ref||!RNET.conn||!R||!R.area)return;const L=(R.doors||[]).filter(d=>!d.open).map(m2DoorKey);
  RNET.ref('monde/tables/portes_'+R.area).set({g:'portes',s:JSON.stringify(L),t:RNET.TS}).catch(()=>{})}
VILLAGE.anim.push(()=>{const R=inRoom&&inRoom.room&&inRoom.room.doors&&inRoom.room.doors.length&&typeof RNET!=='undefined'&&RNET.ref&&RNET.conn?inRoom.room:null;if(M2P.R===R)return;
  if(M2P.ref){try{M2P.ref.off('value',M2P.f)}catch(e){}M2P.ref=null}M2P.R=R;if(!R)return;const ref=RNET.ref('monde/tables/portes_'+R.area);
  const f=s=>{const v=s.val();if(!v||v.g!=='portes'||M2P.R!==R)return;let L=[];try{L=JSON.parse(v.s)||[]}catch(e){}R.doors.forEach(d=>{const o=!L.includes(m2DoorKey(d));if(o!==d.open)m2DoorSet(R,d,o,false)})};
  ref.on('value',f,()=>{});M2P.ref=ref;M2P.f=f});

/* ---------- 5. couleur des objets posés ---------- */
const M2OC=[0xffffff,0xf4e6c8,0xc8935a,0x8a5a3a,0x3a3a4a,0xe2384a,0xff8ac0,0xffd6e0,0xff8a3a,0xffd23a,0x9ad04a,0x2f9a5a,0x9ad0c0,0x3a8ae0,0x3346c8,0x9a5cff,0xeadcff,0xb8b8c0];
function m2ColorPick(it,done){m2Open('Couleur : '+FURN[it.id][0],`<div class="row"><b>Choisis une couleur</b><div class="ch">${M2OC.map(c=>m2Sw('c',c,c===it.c)).join('')}</div></div><div class="ch"><button data-k="o">Couleurs d’origine</button></div>`,
  a=>{if(a.k==='c')furnColor(it,+a.v);else if(a.k==='o')furnColor(it,null);else return;done()})}
function m2NearItem(){if(!inRoom||!ownsHouse(inRoom.h.type))return null;const R=inRoom.room,lv=curLv();let best=null,bd=1.3;R.items.forEach(it=>{if(it.lv!==lv)return;const d=itDist(it,pl.position.x,pl.position.z);if(d<bd){bd=d;best=it}});return best}
/* AS2 : la couleur des objets se choisit avec la pastille 🎨 au-dessus des boutons (couleurs.js) */

/* ---------- 6. Nova toujours dans la maison ---------- */
function m2Blocked(x,z,area,lv,r=.3){for(const o of COL){if(o.area!==area||(o.lv!=null&&o.lv!==lv))continue;if(o.t==='c'){if(Math.hypot(x-o.x,z-o.z)<o.r+r)return true}
  else{const dx=x-o.x,dz=z-o.z,lx=dx*o.c-dz*o.s,lz=dx*o.s+dz*o.c;if(Math.abs(lx)<o.hx+r&&Math.abs(lz)<o.hz+r)return true}}return false}
function m2InRoom(R,x,z,m=.3){const lx=x-R.base.x,lz=z-R.base.z;return R.round?Math.hypot(lx,lz)<R.round-m:Math.abs(lx)<R.w/2-m&&Math.abs(lz)<R.d/2-m}
function m2Unstick(){if(!inRoom)return;const R=inRoom.room,lv=curLv(),p=pl.position;if(!m2Blocked(p.x,p.z,R.area,lv))return;
  for(let rad=.25;rad<5;rad+=.25)for(let k=0;k<16;k++){const a=k/16*TAU,x=p.x+Math.sin(a)*rad,z=p.z+Math.cos(a)*rad;if(m2InRoom(R,x,z,.35)&&!m2Blocked(x,z,R.area,lv)){p.x=x;p.z=z;camT.x=x;camT.z=z;return}}}
{const _cp=confirmPlace;confirmPlace=function(){_cp.apply(this,arguments);m2Unstick()}}
/* un clic sur « Poser » passe par l'écouteur d'origine (posé avant) : on vérifie juste après */
$('pOk').addEventListener('click',()=>setTimeout(m2Unstick,0));
VILLAGE.anim.push(()=>{if(!inRoom||inRoom.h.shop||FRIDE.on)return;const R=inRoom.room,p=pl.position,lx=p.x-R.base.x,lz=p.z-R.base.z;
  if(R.round){const m=R.round-.3,d=Math.hypot(lx,lz);if(d>m){p.x=R.base.x+lx*m/d;p.z=R.base.z+lz*m/d}}
  else{const mx=R.w/2-.3,mz=R.d/2-.3;if(Math.abs(lx)>mx)p.x=R.base.x+clamp(lx,-mx,mx);if(Math.abs(lz)>mz)p.z=R.base.z+clamp(lz,-mz,mz)}});

/* ---------- 7. le jardin de ses maisons ---------- */
const JARD={g:{},jpl:null};
/* la maison (à moi) dont le jardin est ici, ou null */
function jardAt(x,z){if(AREA!=='out'||inRoom)return null;for(const h of VILLAGE.houses){if(h.appt||h.shop||!SV.own.H.includes(h.type))continue;
  if(h.lot!=null&&typeof LOTS!=='undefined'){const L=LOTS.list[h.lot];if(!L||!SV.lots[h.lot]||!SV.lots[h.lot].cfg)continue;const q=L.P.worldToLocal(new V3(x,0,z));if(Math.abs(q.x)<L.lw/2-.7&&Math.abs(q.z)<L.ld/2-.7)return h}
  else if(h.door&&Math.hypot(x-h.door.x,z-h.door.z)<9)return h}return null}
function jardData(t){if(SV.own.H.includes(t))return SV.jard[t]||[];const o=typeof hOther==='function'?hOther(t):null;if(!o||!o.j)return [];try{return JSON.parse(o.j)||[]}catch(e){return []}}
function jardClear(t){const J=JARD.g[t];if(!J)return;J.items.forEach(i=>{(i.cols||(i.col?[i.col]:[])).forEach(o=>{const k=COL.indexOf(o);if(k>=0)COL.splice(k,1)});freeObj(i.g)});delete JARD.g[t]}
function jardBuild(t){jardClear(t);const L_=jardData(t);if(!L_.length)return;const J=JARD.g[t]={items:[]};
  L_.forEach(d=>{if(!FURN[d.id])return;const y=typeof outH==='function'?outH(d.x,d.z):0;const g=G(S,[d.x,y,d.z],[0,(d.r||0)*PI/2,0]);try{FURN[d.id][3](g)}catch(e){return}g.updateMatrixWorld(true);
    const bb=new THREE.Box3().setFromObject(g),it={id:d.id,x:d.x,z:d.z,r:d.r||0,g,col:null,t};/* v201 (AS12) : vraie forme */itColsSet(it,'out');it.cols.forEach(o=>{delete o.lv;o.ht=bb.max.y-y})
    if(d.c!=null)try{furnColor(it,d.c)}catch(e){}J.items.push(it)})}
function jardAll(){const ts=new Set(Object.keys(SV.jard));Object.keys(JARD.g).forEach(t=>ts.add(t));if(typeof HREM!=='undefined')Object.keys(HREM).forEach(t=>ts.add(t));ts.forEach(jardBuild)}
jardAll();
function jardSave(t){const J=JARD.g[t];SV.jard[t]=J?J.items.map(i=>Object.assign({id:i.id,x:i.x,z:i.z,r:i.r},i.c!=null?{c:i.c}:{})):[];if(!SV.jard[t].length)delete SV.jard[t];save()}
/* jardin d'un autre joueur reçu en ligne */
{const _hr=hRemote;hRemote=function(t,v){const oj=HREM[t]?HREM[t].j||'':'',ou=HREM[t]?HREM[t].u:null;_hr(t,v);if(v)HREM[t]=Object.assign(HREM[t]||{},v);if(((v?v.j||'':'')!==oj||(v?v.u:null)!==ou)&&!(SV.own.H.includes(t)&&(v?v.u:null)===ou))jardBuild(t)/* BF2 (v221) : mon propre jardin qui revient d'Internet = déjà construit, on ne le refait pas */}}
/* poser un objet dans le jardin */
function jardStart(id){const h=jardAt(pl.position.x,pl.position.z);if(!h){toast('Va dans le jardin d’une de tes maisons pour y poser des objets');return}
  closeSheet2();const g=G(S);FURN[id][3](g);g.traverse(o=>{if(o.material&&!o.isLineSegments){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.65}});JARD.jpl={id,g,r:0,ok:false,h};$('placeHud').hidden=false;$('acts').hidden=true}
function jardCancel(){const J=JARD.jpl;if(!J)return;freeObj(J.g);JARD.jpl=null;$('placeHud').hidden=true;$('acts').hidden=false}
function jardOk(){const J=JARD.jpl;if(!J)return;if(!J.ok){toast(J.why||'Pas ici');return}const t=J.h.type,x=J.g.position.x,z=J.g.position.z,id=J.id,r=J.r;jardCancel();
  if(!CHEAT())SV.inv[id]=Math.max(0,(SV.inv[id]||0)-1);const L_=SV.jard[t]||(SV.jard[t]=[]);L_.push({id,x,z,r});save();jardBuild(t);
  PA.burst(x,.6,z,24,1.4,{c:()=>hueC(Math.random()),s:.07,life:.7,h:1});toast(`${FURN[id][0]} posé dans le jardin !`)}
['pOk','pNo','pRot'].forEach(k=>$(k).addEventListener('click',e=>{const J=JARD.jpl;if(!J)return;e.stopImmediatePropagation();if(k==='pOk')jardOk();else if(k==='pNo')jardCancel();else J.r=((Math.round(J.r*3)+1)%12)/3},true));
VILLAGE.anim.push(()=>{const J=JARD.jpl;if(!J)return;if(inRoom||AREA!=='out'||RIDE.on){jardCancel();return}const f=new V3(Math.sin(yaw),0,Math.cos(yaw));const w=pl.position.clone().addScaledVector(f,1.9);
  const x=Math.round(w.x*4)/4,z=Math.round(w.z*4)/4,y=typeof outH==='function'?outH(x,z):0;J.g.position.set(x,y,z);J.g.rotation.y=J.r*PI/2;J.g.updateMatrixWorld(true);
  const bb=new THREE.Box3().setFromObject(J.g),hx=(bb.max.x-bb.min.x)/2,hz=(bb.max.z-bb.min.z)/2,cx=(bb.min.x+bb.max.x)/2,cz=(bb.min.z+bb.max.z)/2;
  const inG=[[-1,-1],[1,-1],[-1,1],[1,1]].every(([a,b])=>jardAt(cx+a*hx,cz+b*hz)===J.h),hit=m2Blocked(cx,cz,'out',undefined,0)||COL.some(o=>o.area==='out'&&o.t==='b'&&Math.abs(cx-o.x)<hx+o.hx-.05&&Math.abs(cz-o.z)<hz+o.hz-.05&&o.c===1);
  J.ok=inG&&!hit;J.why=!inG?'Reste dans ton jardin':'Il y a déjà quelque chose ici';const op=J.ok?.65:.3;J.g.traverse(o=>{if(o.material&&o.material.transparent)o.material.opacity=op})});
/* « Placer » du menu Objets : dans le jardin quand on y est */
{const _sp=startPlace;startPlace=function(id){if(!inRoom&&jardAt(pl.position.x,pl.position.z))return jardStart(id);return _sp(id)}}
{const _rb=renderBuy2;renderBuy2=function(){_rb();if(inRoom||!sel2||sel2.k!=='F'||!jardAt(pl.position.x,pl.position.z))return;const b=$('buyBar2').querySelector('[data-place]');if(b){b.disabled=!(CHEAT()||(SV.inv[sel2.i]||0)>0);b.textContent='Placer au jardin'}}}
function jardNear(r=1.4){let best=null,bd=r;Object.keys(JARD.g).forEach(t=>{if(!SV.own.H.includes(t))return;JARD.g[t].items.forEach(i=>{const d=Math.hypot(i.g.position.x-pl.position.x,i.g.position.z-pl.position.z);if(d<bd){bd=d;best=i}})});return best}
CTXP.push(()=>{if(inRoom||AREA!=='out'||FRIDE.on||RIDE.on||JARD.jpl)return [];const out=[],h=jardAt(pl.position.x,pl.position.z);
  /* v217 : plus de « Modifier l'extérieur » : petit bouton 🏠 dehors (jardeco.js) */if(h&&typeof jdAsk!=='function')out.push({label:'🪴 Placer un objet au jardin',prio:1,fn:()=>openSheet2(FCAT[0])});const it=jardNear();if(!it)return out;
  out.push({label:'Ranger l’objet du jardin',prio:3,fn:()=>{const J=JARD.g[it.t];J.items.splice(J.items.indexOf(it),1);(it.cols||(it.col?[it.col]:[])).forEach(o=>{const k=COL.indexOf(o);if(k>=0)COL.splice(k,1)});freeObj(it.g);if(!CHEAT())SV.inv[it.id]=(SV.inv[it.id]||0)+1;jardSave(it.t);toast(FURN[it.id][0]+' rangé dans ton sac')}});
  const u=typeof FUSE!=='undefined'&&FUSE.find(f=>f[0].test(FURN[it.id][0]));if(u&&u[1]==='fseat'&&!/^(Télévision|Console|Meuble TV)/.test(FURN[it.id][0])){const fd=furnTop(it.id),y=seatH(fd),g=it.g;
    out.push({label:'S’asseoir',prio:4,fn:()=>{const n=fd.w>=1.1?clamp(Math.floor(fd.w/.6),2,4):1,sx=seatPick(g,n,fd.w-.2,y,.04);if(sx==null){toast('Toutes les places sont prises !');return}const st=g.localToWorld(new V3(sx,0,Math.max((fd.z1!=null?fd.z1:fd.d/2)+.45,.8)));seatBegin('fseat',()=>g.localToWorld(new V3(sx,y,.04)),()=>yawOf(g),{x:st.x,y:st.y,z:st.z},'Se lever')}})}
  return out});

/* ---------- 8. plantes plus réalistes ---------- */
const M2L={};/* formes de feuilles (gardées) */
function m2Leaf(k,len,wid,split){if(M2L[k])return M2L[k];const s=new THREE.Shape();s.moveTo(0,0);s.bezierCurveTo(wid*1.1,len*.15,wid*.9,len*.75,0,len);s.bezierCurveTo(-wid*.9,len*.75,-wid*1.1,len*.15,0,0);
  if(split)for(let i=0;i<3;i++)[-1,1].forEach(sd=>{const y=len*(.3+i*.18),hp=new THREE.Path();hp.absellipse(sd*wid*.5,y,wid*.12,len*.035,0,TAU,false,sd*.5);s.holes.push(hp)});
  const g=new THREE.ShapeGeometry(s,6);return M2L[k]=g}
const m2LeafM=c=>tm(c,null,{side:THREE.DoubleSide});
/* rassemble les morceaux d'un groupe temporaire en un seul maillage par couleur (moins d'objets à dessiner sur téléphone) */
function m2Bake(g,tmp){tmp.updateMatrixWorld(true);const by={};tmp.traverse(o=>{if(!o.isMesh)return;const c=o.userData.c;(by[c]||(by[c]=[])).push([o.geometry.clone(),o.matrixWorld.clone()])});
  Object.keys(by).forEach(c=>{const m=new THREE.Mesh(mergeG(by[c]),m2LeafM(+c));m.castShadow=true;m.receiveShadow=true;g.add(m)})}
function m2L(par,c,geo,p,r,s){const m=new THREE.Mesh(geo);m.userData.c=c;m.position.set(...p);m.rotation.set(...(r||[0,0,0]));if(s)m.scale.set(...s);par.add(m);return m}
/* pot en terre cuite avec rebord et terreau */
function m2Pot(g,r,h,c=0xc8643a,y0=0){fc(g,r,r*.75,h,tm(c,null),0,y0+h/2,0,20);fc(g,r*1.08,r*1.04,h*.16,tm(new THREE.Color(c).multiplyScalar(.9).getHex(),null),0,y0+h*.92,0,20,.004);fc(g,r*.96,r*.96,.02,PLAIN(0x4a3426),0,y0+h*.97,0,18,0)}
/* tige courbe vers un point, puis une feuille au bout */
function m2Stem(tmp,c,from,to,r=.012){const mid=new V3((from[0]+to[0])/2,Math.max(from[1],to[1])+.05,(from[2]+to[2])/2);const cv=new THREE.QuadraticBezierCurve3(new V3(...from),mid,new V3(...to));const m=new THREE.Mesh(new THREE.TubeGeometry(cv,6,r,5));m.userData.c=c;tmp.add(m)}
const PLX={
 cactus(g,big){m2Pot(g,.15,.24);const tmp=new THREE.Group(),c=0x3f8f4a;const rib=(geo)=>{const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),a=Math.atan2(z,x),k=1+.13*Math.cos(a*8);p.setX(i,x*k);p.setZ(i,z*k)}geo.computeVertexNormals();return geo};
   m2L(tmp,c,rib(new THREE.CapsuleGeometry(.085,.36,8,24)),[0,.5,0]);m2L(tmp,c,rib(new THREE.CapsuleGeometry(.045,.13,6,16)),[.11,.55,0],[0,0,0]);m2L(tmp,c,rib(new THREE.CapsuleGeometry(.04,.1,6,16)),[-.1,.47,0]);
   m2L(tmp,c,new THREE.CylinderGeometry(.03,.03,.08,8),[.08,.48,0],[0,0,PI/2]);m2L(tmp,c,new THREE.CylinderGeometry(.028,.028,.07,8),[-.07,.42,0],[0,0,PI/2]);
   for(let i=0;i<26;i++){const a=i*2.4,y=.3+(i%9)*.05;m2L(tmp,0xfff6dc,new THREE.ConeGeometry(.006,.035,3),[Math.cos(a)*.095,y,Math.sin(a)*.095],[0,-a,-PI/2])}m2Bake(g,tmp);
   [0,1.2,2.4].forEach(a=>fs(g,.025,PLAIN(0xff6a9a),Math.cos(a)*.03,.74,Math.sin(a)*.03,0));fs(g,.018,PLAIN(0xffd23a),0,.76,0,0)},
 barrel(g){m2Pot(g,.17,.2,0xc8644a);const tmp=new THREE.Group();const geo=new THREE.SphereGeometry(.15,24,14);const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),k=1+.1*Math.cos(Math.atan2(z,x)*12);p.setX(i,x*k);p.setZ(i,z*k);p.setY(i,p.getY(i)*1.15)}geo.computeVertexNormals();
   m2L(tmp,0x4a9a4a,geo,[0,.33,0]);for(let i=0;i<30;i++){const a=i*2.4,b=.3+(i%6)*.2;m2L(tmp,0xfff6dc,new THREE.ConeGeometry(.005,.03,3),[Math.cos(a)*Math.sin(b*1.4)*.16,.33+Math.cos(b*1.4)*.16,Math.sin(a)*Math.sin(b*1.4)*.16],[Math.cos(a)*1.2,0,Math.sin(a)*1.2])}
   m2L(tmp,0x3f8f4a,new THREE.CapsuleGeometry(.05,.18,6,14),[.13,.44,.04],[0,0,-.25]);m2Bake(g,tmp);for(let i=0;i<5;i++)fs(g,.03,PLAIN(i%2?0xffd23a:0xff8a3a),Math.cos(i*1.26)*.05,.5,Math.sin(i*1.26)*.05,0)},
 monstera(g,v){m2Pot(g,.22,.38,v?0xfff6ea:0xe8e0d8);const tmp=new THREE.Group(),lf=m2Leaf('mon',.42,.3,true),n=v?8:10;
   for(let i=0;i<n;i++){const a=i/n*TAU+(i%2)*.3,r=.18+(i%3)*.08,y=.75+(i%4)*.13,tx=Math.cos(a)*r,tz=Math.sin(a)*r;m2Stem(tmp,0x3a7a3a,[0,.36,0],[tx,y,tz]);
     const holder=new THREE.Group();holder.position.set(tx,y,tz);holder.rotation.y=-a+PI/2;tmp.add(holder);m2L(holder,i%3?0x2f7f3f:0x3a944a,lf,[0,0,0],[-.9-(i%3)*.25,0,0])}m2Bake(g,tmp)},
 ficus(g){m2Pot(g,.24,.42,0xd8a05a);tube(g,[[0,.4,0],[.04,.8,0],[-.03,1.15,.02],[.02,1.4,0]],.035,tm(0x7a5a44,'bark'));const tmp=new THREE.Group(),lf=m2Leaf('fic',.15,.06);
   [[0,1.45,0,.32],[.2,1.2,.08,.24],[-.18,1.05,-.05,.22],[.05,.9,-.16,.2]].forEach(([x,y,z,r],j)=>{for(let i=0;i<34;i++){const u=Math.acos(1-2*((i+.5)/34)),a=i*2.39996;const px=x+Math.sin(u)*Math.cos(a)*r,py=y+Math.cos(u)*r*.8,pz=z+Math.sin(u)*Math.sin(a)*r;
     m2L(tmp,(i+j)%3?0x3a8a3a:0x56a84a,lf,[px,py,pz],[-.6+Math.cos(u)*.8,-a,Math.sin(a*3)*.5])}});m2Bake(g,tmp)},
 bonsai(g,v){fb(g,v?.45:.5,.1,.3,v?tm(0x3a3a4a,null):PLAIN(0x3a6ad8),0,.05,0,.02);fb(g,(v?.45:.5)-.04,.02,.26,PLAIN(0x4a3426),0,.1,0,.01,0);
   tube(g,[[0,.1,0],[.07,.2,0],[-.04,.33,.02],[.09,.46,0],[.02,.55,0]],.032,tm(0x6a4a34,'bark'));tube(g,[[-.03,.3,.02],[-.14,.38,.04],[-.2,.42,0]],.016,tm(0x6a4a34,'bark'));
   const tmp=new THREE.Group(),lf=m2Leaf('bon',.05,.02);[[.04,.58,0,.15],[-.19,.45,0,.1],[.16,.45,.03,.09]].forEach(([x,y,z,r])=>{for(let i=0;i<40;i++){const a=i*2.39996,rr=Math.sqrt((i+.5)/40)*r;m2L(tmp,i%3?0x3f8a3f:0x5aa04a,lf,[x+Math.cos(a)*rr,y+Math.sin(i*1.7)*.025,z+Math.sin(a)*rr*.7],[-PI/2+Math.sin(i)*.4,a,0])}});m2Bake(g,tmp)},
 sunflowers(g){m2Pot(g,.17,.28,0x3a8ae0);const tmp=new THREE.Group(),lf=m2Leaf('sfl',.16,.1),pe=m2Leaf('sfp',.08,.025);
   [[-.08,.95,0],[.05,1.05,.03],[.1,.85,-.05]].forEach(([x,y,z],j)=>{m2L(tmp,0x4a9a3a,new THREE.CylinderGeometry(.011,.014,y-.25,6),[x*.6,(y+.25)/2,z*.6]);
     [.45,.65].forEach((h,k)=>m2L(tmp,0x4a9a3a,lf,[x*.6,h+j*.05,z*.6],[-1.1,k*PI+j,0]));
     const f=new THREE.Group();f.position.set(x,y,z+.02);f.rotation.x=-.25;tmp.add(f);for(let i=0;i<16;i++){const a=i/16*TAU;m2L(f,i%2?0xffd23a:0xffc21a,pe,[Math.cos(a)*.045,Math.sin(a)*.045,0],[0,0,a-PI/2])}
     m2L(f,0x5a3a2a,new THREE.CylinderGeometry(.045,.045,.025,16),[0,0,.012],[PI/2,0,0])});m2Bake(g,tmp)},
 palm(g){m2Pot(g,.25,.4,0xe8dcc8);const tmp=new THREE.Group();for(let i=0;i<9;i++){const y=.4+i*.135,x=Math.sin(i*.35)*.06;m2L(tmp,i%2?0x9a7a4a:0x8a6a3a,new THREE.CylinderGeometry(.045,.055,.13,10),[x,y,0])}
   const lf=m2Leaf('plm',.2,.025);for(let f=0;f<8;f++){const a=f/8*TAU+.2,fr=new THREE.Group();fr.position.set(.07,1.6,0);fr.rotation.y=a;tmp.add(fr);const n=14;
     for(let i=0;i<n;i++){const u=i/n,px=.1+u*.75,py=Math.sin(u*PI*.8)*.22-u*u*.35;m2L(fr,0x3f7a3a,new THREE.BoxGeometry(.06,.012,.012),[px,py,0],[0,0,Math.cos(u*PI)*.6-.3]);[-1,1].forEach(sd=>m2L(fr,f%2?0x4a9a4a:0x3f8a3f,lf,[px,py,sd*.005],[sd*1.2,0,-PI/2+sd*.0+.3+u*.6],[1,1-u*.5,1]))}}
   m2Bake(g,tmp)},
 tulips(g){fb(g,.9,.25,.3,WOOD(0xc8935a),0,.13,0,.02);fb(g,.84,.02,.24,PLAIN(0x4a3426),0,.25,0,.01,0);const tmp=new THREE.Group(),lf=m2Leaf('tul',.22,.04),pt=new THREE.SphereGeometry(.03,10,8,0,TAU,0,PI*.62);
   for(let i=0;i<9;i++){const x=-.38+i*.095,z=Math.sin(i*2.1)*.05,h=.3+(i%3)*.05,c=[0xe2384a,0xffd23a,0xff8ac0,0x9a5cff,0xff8a3a][i%5];m2L(tmp,0x4a9a3a,new THREE.CylinderGeometry(.006,.008,h,5),[x,.25+h/2,z]);
     m2L(tmp,0x56a84a,lf,[x,.26,z],[-.25,i,.15]);for(let k=0;k<3;k++){const a=k/3*TAU;m2L(tmp,c,pt,[x+Math.cos(a)*.012,.25+h+.03,z+Math.sin(a)*.012],[PI+Math.cos(a)*.25,0,Math.sin(a)*.25],[1,1.6,.7])}}m2Bake(g,tmp)},
 fern(g){fc(g,.003,.003,.55,PLAIN(0x3a3046),0,1.93,0,4,0);[0,1,2].forEach(k=>{const a=k/3*TAU;const cv=new THREE.LineCurve3(new V3(0,1.75,0),new V3(Math.cos(a)*.16,1.6,Math.sin(a)*.16));FM(new THREE.TubeGeometry(cv,1,.004,4),PLAIN(0x8a6a4a),g,null,null,0)});
   m2Pot(g,.18,.18,0xd8b078,1.47);const tmp=new THREE.Group(),lf=m2Leaf('frn',.05,.014);
   for(let f=0;f<12;f++){const a=f/12*TAU,fr=new THREE.Group();fr.position.set(Math.cos(a)*.1,1.64,Math.sin(a)*.1);fr.rotation.y=-a;tmp.add(fr);const n=12;
     for(let i=0;i<n;i++){const u=i/n,px=u*.45,py=.06-u*u*.5;m2L(fr,0x3f7a3a,new THREE.BoxGeometry(.04,.008,.008),[px,py,0],[0,0,-u*1.6]);[-1,1].forEach(sd=>m2L(fr,f%2?0x5aa44a:0x4a9a4a,lf,[px,py,sd*.004],[sd*1.3,0,-PI/2-u*.9],[1,1.1-u*.6,1]))}}
   m2Bake(g,tmp)}};
{const P_=(i,n,fn)=>{if(FURN[i]&&FURN[i][0]===n)FURN[i][3]=fn};
 P_(51,'Cactus',g=>PLX.cactus(g));P_(52,'Monstera',g=>PLX.monstera(g,0));P_(53,'Grande plante',g=>PLX.ficus(g));P_(54,'Bonsaï',g=>PLX.bonsai(g,0));P_(55,'Pot de tournesols',g=>PLX.sunflowers(g));
 P_(127,'Monstera',g=>PLX.monstera(g,1));P_(128,'Cactus en pot',g=>PLX.barrel(g));P_(129,'Bonsaï',g=>PLX.bonsai(g,1));P_(130,'Palmier en pot',g=>PLX.palm(g));P_(131,'Jardinière de tulipes',g=>PLX.tulips(g));P_(132,'Fougère suspendue',g=>PLX.fern(g));
 /* vignettes de la boutique : refaites avec les nouvelles plantes */[51,52,53,54,55,127,128,129,130,131,132].forEach(i=>{try{if(typeof THUMB!=='undefined')delete THUMB['F:'+i]}catch(e){}})}

/* ---------- 9. chaudron magique : potions ---------- */
const MAGI={'Poudre d’étoile':['✨',15],'Plume de licorne':['🪶',20],'Larme de lune':['💧',12]};
const POTS=[['Potion de vol','vol',['Tournesol','Plume de licorne'],'🪽'],['Potion géante','geant',['Citrouille','Larme de lune'],'🧪'],['Potion minuscule','mini',['Laitue','Larme de lune'],'🧪'],
  ['Potion de vitesse','vitesse',['Carotte','Pot de miel'],'⚡'],['Potion de super saut','saut',['Fraise','Confiture'],'🦘'],['Potion scintillante','etoiles',['Tomate','Poudre d’étoile'],'✨'],
  ['Potion pétillante','pet',['Radis','Maïs'],'💨'],['Potion de chance','x2',['Pastèque','Poudre d’étoile'],'🍀'],['Potion du jardinier','pousse',['Fleur arc-en-ciel','Plume de licorne'],'🌱']];
function POTV(n){const p=POTS.find(q=>q[0]===n);if(p)return {sell:25,give:40,fx:p[1],ico:'🧪',drink:1,dur:45};const m=MAGI[n];if(m)return {sell:Math.round(m[1]*.5),give:Math.round(m[1]*.8),ico:m[0],noeat:1};return null}
/* ingrédients magiques en vente : stand de fleurs et supérette du marché */
{const _sg=stallGoods;stallGoods=function(st){const L=_sg(st);if(st.kind==='fleurs'||st.kind==='mall')Object.keys(MAGI).forEach(n=>L.push([n,st.kind==='mall'?MAGI[n][1]+5:MAGI[n][1]]));return L}}
const CHAUD=FURN.map((f,i)=>f[0]==='Chaudron magique'?i:-1).filter(i=>i>=0);
function m2Potions(where){const v=where.clone();const row=p=>{const ok=p[2].every(n=>(SV.bag[n]||0)>0);return `<div class="pot"><i>${p[3]}</i><div><b>${p[0]}</b>${typeof fxTag==='function'?fxTag(p[1]):''}<span>${p[2].map(n=>`<b class="${(SV.bag[n]||0)>0?'ok':'no'}">${(SV.bag[n]||0)>0?'✔':'✖'} ${esc(n)}</b>`).join(' + ')}</span></div><button class="go" data-p="${esc(p[0])}"${ok?'':' disabled'}>Préparer</button></div>`};
  m2Open('🧪 Chaudron magique',`<p>Mets 2 ingrédients de ton sac dans le chaudron : la potion va dans ton sac. Bois-la quand tu veux (effet 45 s) !</p>${POTS.map(row).join('')}<p style="font-size:12.5px;color:#6a6480">Les légumes et fleurs poussent dans ton potager (ou s’achètent au marché). Poudre d’étoile, plume de licorne et larme de lune : au stand de fleurs du marché ou à la supérette. Miel et confiture : stand du miel.</p>`,
    a=>{if(!a.p)return;const p=POTS.find(q=>q[0]===a.p);if(!p||!p[2].every(n=>(SV.bag[n]||0)>0))return;p[2].forEach(n=>bagTake(n));bagAdd(p[0]);
      for(let i=0;i<40;i++)setTimeout(()=>PA.emit(v.x+rnd(-.25,.25),v.y+.8,v.z+rnd(-.25,.25),rnd(-.3,.3),1.2+Math.random(),rnd(-.3,.3),{c:hueC(Math.random()),s:.08,life:1,h:2}),i*25);
      try{SFX.play('coin')}catch(e){}toast(p[3]+' '+p[0]+' prête ! Elle est dans ton sac.');m2Potions(v)})}
CTXP.push(()=>{if(FRIDE.on||place||JARD.jpl)return [];const P=pl.position;let w=null;
  if(inRoom&&ownsHouse(inRoom.h.type)){const R=inRoom.room,lv=curLv();for(const it of R.items){if(it.lv!==lv||!CHAUD.includes(it.id))continue;const v=it.g.getWorldPosition(new V3());if(Math.hypot(v.x-P.x,v.z-P.z)<1.6){w=v;break}}}
  else if(!inRoom){const it=jardNear(1.6);if(it&&CHAUD.includes(it.id))w=it.g.position.clone()}
  return w?[{label:'🧪 Préparer une potion',prio:6,fn:()=>m2Potions(w)}]:[]});

/* ---------- 10. rejoindre un copain qui est dans une maison ---------- */
function joinRoom(o){const m=/^room(\d+)$/.exec((o&&o.d&&o.d.i)||'');if(!m)return;const rid=+m[1],d=o.d;
  if(FRIDE.on||FGM.st||RIDE.on||ACCRO.on||SWIM.game||(typeof CSO!=='undefined'&&CSO.on)){toast('Termine d’abord ce que tu fais');return}if(!CHEATON()&&SV.pts<5){toast('Il faut 5 points pour te téléporter');return}
  let h=VILLAGE.houses.find(q=>hRid(q)===rid),go=null;/* v206 (AZ5) : maison fermée à clé */if(h&&!(typeof NET!=='undefined'&&NET.admin)){const ow=hOther(h.type);if(ow&&ow.lk){toast('🔒 La maison de '+(ow.n||d.n)+' est fermée à clé');return}}if(h)go=()=>enterHouse(h);
  else if(rid>=400){const id=rid-400,kind={60:'mode',61:'animalerie',62:'coiffeur'}[id],s=kind&&VILLAGE.shops&&VILLAGE.shops.find(q=>q.kind===kind);if(s&&typeof enterShop==='function')go=()=>enterShop(s);else if(id===70&&typeof enterMall==='function')go=()=>enterMall()}
  if(!go){toast('Impossible de rejoindre '+d.n+' ici');return}addPts(-5);if(aiming)setAim(false);if(inRoom)exitHouse();go();
  pl.position.set((d.x||0)+.7,d.y||0,(d.z||0)+.3);vy=0;camT.copy(pl.position);if(pet)pet.root.position.set(pl.position.x+.6,pl.position.y,pl.position.z);if(inRoom)m2Unstick();toast('Te voilà avec '+d.n+' !')}

/* ---------- AS10 : terrasse sur le toit plat (maisons construites au Quartier des Bâtisseurs avec « Toit plat ») ----------
   Travaux (au dernier étage) → « ☀️ Escalier vers la terrasse » : plan.toit = [x,z] ; une échelle de meunier monte au plafond.
   « ☀️ Monter sur la terrasse » : on ressort sur le vrai toit de la maison, entouré d'un garde-corps (on ne peut pas tomber) ;
   « ⬇ Redescendre dans la maison » : on revient au pied de l'échelle. */
function m2LotCfg(i){if(i==null)return null;const D=typeof LOTDEF!=='undefined'?LOTDEF:{};if(SV.lots&&SV.lots[i]&&SV.lots[i].cfg)return Object.assign({},D,SV.lots[i].cfg);const o=typeof LREM!=='undefined'&&LREM[i];if(o&&o.cfg){try{return Object.assign({},D,typeof o.cfg==='string'?JSON.parse(o.cfg):o.cfg)}catch(e){}}return null}
function m2Flat(h){const c=h&&m2LotCfg(h.lot);return !!(c&&c.roof===2&&!c.sty)}
function m2Roof(h){const L=typeof LOTS!=='undefined'&&LOTS.list[h.lot],c=m2LotCfg(h.lot);if(!L||!L.house||!c)return null;const O=LOTOPT,s=O.size[c.size]||O.size[0],fl=(O.fl[c.fl]||O.fl[0])[1];
  return {L,g:L.house,w:s[1],d:s[2],y:.45+fl*2.8+.245}}
const TERR={on:false,h:null,R:null};
/* garde-corps et trappe sur tous les toits plats des terrains */
function m2Rail(L,c){try{if(!c||c.roof!==2||c.sty||!L.house||L.house.userData.rail)return;L.house.userData.rail=1;c=Object.assign({},LOTDEF,c);const O=LOTOPT,s=O.size[c.size]||O.size[0],fl=(O.fl[c.fl]||O.fl[0])[1],w=s[1],d=s[2],y=.45+fl*2.8+.245,g=G(L.house),P_=PLAIN(0xffffff),W_=WOOD(0x6b4a34);
  [[-1,0],[1,0],[0,-1],[0,1]].forEach(([sx,sz])=>{const len=sx?d:w,x=sx*(w/2-.08),z=sz*(d/2-.08);for(let t=-len/2;t<=len/2+.01;t+=.5)FM(CYL(.03,.03,.9,6),P_,g,sx?[x,y+.45,t]:[t,y+.45,z],null,0);FM(rbox(sx?.08:w,.07,sx?d:.08,.02,1),W_,g,[x,y+.92,z],null,0)});
  FM(rbox(1,.18,1,.04,1),WOOD(0x8a5a3a),g,[-w/2+.9,y+.09,-d/2+.9],null,0);FM(rbox(.9,.03,.9,.02,1),W_,g,[-w/2+.9,y+.2,-d/2+.9],null,0)}catch(e){console.warn('terrasse',e)}}
{const _lb=lotBuild_;lotBuild_=function(L,c){_lb.apply(this,arguments);m2Rail(L,c)}}
if(typeof LOTS!=='undefined')LOTS.list.forEach(L=>{if(L.house)m2Rail(L,m2LotCfg(L.i))});
/* échelle du dernier étage */
{const _b=buildRoom;buildRoom=function(h){const had=h.room,R=_b(h);try{if(!had&&R&&m2Flat(h)){const s=hData(h.type),t=s&&s.plan&&s.plan.toit,lv=(R.fl||1)-1;if(t){const g=G(R.L[lv],[t[0],lv*R.H,t[1]]),M=WOOD(0x8a5a3a);/* BL2 suite (v226) : plan.toit[3] = quart de tour */g.rotation.y=(t[3]||0)*PI/2;
  [-.38,.38].forEach(x=>FM(new THREE.TubeGeometry(new THREE.LineCurve3(new V3(x,0,.55),new V3(x,R.H,-.35)),2,.04,6),WOOD(0x6b4a34),g,null,null,0));
  for(let i=1;i<12;i++){const k=i/12;FM(rbox(.76,.05,.22,.01,1),M,g,[0,k*R.H,.55-.9*k],null,0)}FM(rbox(1,.05,1,.02,1),WOOD(0x6b4a34),g,[0,R.H-.03,-.35],null,0);
  colBox(R.base.x+t[0],R.base.z+t[1],.45,.45,0,R.area,lv);R.toit=t}}}catch(e){console.warn('toit',e)}return R}}
{const _tm=travMenu;travMenu=function(){_tm();if(TRM.hidden||!inRoom)return;const h=inRoom.h,R=h.room;if(!m2Flat(h)||curLv()!==(R.fl||1)-1||!SV.own.H.includes(h.type))return;const p=travStart(h),x=TRM.querySelector('[data-t="x"]'),b=document.createElement('button');
  b.dataset.t='toit';b.textContent=p.toit?'☀️ Enlever l’escalier de la terrasse':'☀️ Escalier vers la terrasse du toit';TRM.insertBefore(b,x)}}
TRM.addEventListener('click',e=>{const b=e.target.closest('button[data-t="toit"]');if(!b)return;e.stopImmediatePropagation();TRM.hidden=true;if(!inRoom)return;const h=inRoom.h,R=h.room,p=travStart(h);
  if(p.toit){toitBack(p);delete p.toit;travRebuild(h);toast('Escalier de la terrasse enlevé');return}const x=travR(pl.position.x-R.base.x),z=travR(pl.position.z-R.base.z);
  if(Math.abs(x)>R.w/2-.7||Math.abs(z)>R.d/2-.7){toast('Mets-toi un peu plus loin des murs');return}const c=toitPay();if(c==null)return;p.toit=[x,z,c];travRebuild(h);toast('☀️ Escalier vers la terrasse installé ! Approche-toi pour monter.')},true);
/* BL2 suite (v226) : décalage (lx,lz) de l'escalier de la terrasse tourné de t[3] quarts de tour → [dx,dz] dans la pièce */
function toitOff(t,lx,lz){const a=((t&&t[3])||0)*PI/2,c=Math.round(Math.cos(a)),s=Math.round(Math.sin(a));return [lx*c+lz*s,-lx*s+lz*c]}
function m2TerrIn(){const h=inRoom.h,R=inRoom.room,q=m2Roof(h);if(!q){toast('Le toit n’est pas prêt');return}const t=R.toit;exitHouse();const v=q.g.localToWorld(new V3(-q.w/2+1.7,0,-q.d/2+.9));
  pl.position.set(v.x,q.y+.02,v.z);vy=0;camT.copy(pl.position);TERR.on=true;TERR.h=h;TERR.q=q;TERR.t=t;FLY.roof=true;FLY.rh=q.y;FLY.rx=1e9;$('sub').textContent='Terrasse du toit';toast('☀️ Bienvenue sur la terrasse !')}
function m2TerrOut(){const h=TERR.h,t=TERR.t;TERR.on=false;if(!h)return;enterHouse(h);if(!inRoom||inRoom.h!==h){TERR.on=true;return}const R=h.room,lv=(R.fl||1)-1,tt=R.toit||t;if(tt){const o=toitOff(tt,0,.95);pl.position.set(R.base.x+tt[0]+o[0],lv*R.H,R.base.z+tt[1]+o[1])}
  /* v204 (AU3) : arrivé en volant sur une terrasse sans escalier : on entre au dernier étage, au milieu */else pl.position.set(R.base.x,lv*R.H,R.base.z);vy=0;camT.copy(pl.position)}
/* v204 (AU3) : arriver en volant sur la terrasse d'un toit plat = on est sur la terrasse (balustrade solide, « Entrer dans la maison ») */
{let tk=0;VILLAGE.anim.push(()=>{if(TERR.on||inRoom||AREA!=='out'||(tk=(tk+1)%8))return;const p=pl.position;
  for(const h of VILLAGE.houses){if(h.lot==null||!m2Flat(h))continue;const q=m2Roof(h);if(!q)continue;if(Math.abs(p.y-q.y)>.7)continue;const l=q.g.worldToLocal(p.clone());
    if(Math.abs(l.x)>q.w/2-.3||Math.abs(l.z)>q.d/2-.3)continue;TERR.on=true;TERR.h=h;TERR.q=q;const s_=hData(h.type)||(SV.houses&&SV.houses[h.type]),pp=s_&&s_.plan;TERR.t=pp&&pp.toit;$('sub').textContent='Terrasse du toit';break}})}
/* sur la terrasse : le garde-corps garde Nova dessus (le toit qui la porte : enveloppe de roofH à la fin de vol.js, chargé après) */
VILLAGE.anim.push(()=>{if(!TERR.on)return;const q=TERR.q;if(inRoom||!q||pl.position.y<q.y-1.2){TERR.on=false;return}const l=q.g.worldToLocal(pl.position.clone()),mx=q.w/2-.35,mz=q.d/2-.35;
  if(Math.abs(l.x)>mx+3||Math.abs(l.z)>mz+3){TERR.on=false;return}
  /* v204 (AU3) : on ne passe plus par-dessus la balustrade en sautant ; seulement en volant vraiment (ailes, jetpack…) */if(typeof flyCan==='function'&&flyCan()&&pl.position.y>q.y+1.2)return;if(Math.abs(l.x)>mx+.6||Math.abs(l.z)>mz+.6)return;
  if(Math.abs(l.x)>mx||Math.abs(l.z)>mz){l.x=clamp(l.x,-mx,mx);l.z=clamp(l.z,-mz,mz);const w=q.g.localToWorld(l);pl.position.x=w.x;pl.position.z=w.z}});
CTXP.push(()=>{if(TERR.on&&!inRoom)return [{label:'⬇ Entrer dans la maison',prio:5,air:1,fn:m2TerrOut}];if(!inRoom||!inRoom.room.toit||FRIDE.on)return [];const R=inRoom.room,t=R.toit;
  if(curLv()!==(R.fl||1)-1||Math.hypot(pl.position.x-R.base.x-t[0],pl.position.z-R.base.z-t[1])>1.5)return [];return [{label:'☀️ Monter sur la terrasse',prio:5,fn:m2TerrIn}]});
/* ===== v206 (AZ5) : fermer sa maison à clé (porte d'entrée et terrasse du toit). SV.lock[type]=1, envoyé aux autres (champ lk de monde/maisons/h_<type>).
   En sortant de chez soi, une petite fenêtre demande si on ferme tout à clé. L'adulte responsable entre partout. ===== */
SV.lock=SV.lock||{};
{const _eh=enterHouse;enterHouse=function(h){if(h&&!h.shop&&typeof hOther==='function'){const o=hOther(h.type);if(o&&o.lk&&!(typeof NET!=='undefined'&&NET.admin)){
  toast('🔒 La maison de '+(o.n||'ce joueur')+' est fermée à clé');if(typeof TERR!=='undefined')TERR.on=false;return}}return _eh.apply(this,arguments)}}
function m2LockAsk(h){const t=h.type,on=!!SV.lock[t];
  m2Open('🔑 '+h.name,`<p style="margin:0 0 8px">${on?'Ta maison est <b>fermée à clé</b> : personne ne peut entrer (porte et terrasse).':'Ta maison est <b>ouverte</b> : les autres joueurs peuvent la visiter.'} Tu veux :</p>`
    +`<div style="display:flex;gap:6px"><button data-lk="1" style="flex:1;padding:12px;border:0;border-radius:12px;font:700 15px system-ui;background:${on?'#9a5cff':'#efeaf8'};color:${on?'#fff':'#2a2733'}">🔒 Tout fermer à clé</button>`
    +`<button data-lk="0" style="flex:1;padding:12px;border:0;border-radius:12px;font:700 15px system-ui;background:${on?'#efeaf8':'#2f9a5a'};color:${on?'#2a2733':'#fff'}">🔓 Laisser ouvert</button></div>`,
    d=>{if(d.lk==null)return;if(d.lk==='1')SV.lock[t]=1;else delete SV.lock[t];save();m2Close();toast(d.lk==='1'?'🔒 Maison fermée à clé':'🔓 Maison ouverte aux visiteurs')})}
{const _ex=exitHouse;exitHouse=function(){const h=inRoom&&inRoom.h,mine=h&&!h.shop&&SV.own.H.includes(h.type);const r=_ex.apply(this,arguments);
  if(mine)setTimeout(()=>{if(inRoom||AREA!=='out')return;
    /* BC8 (v212) : sortie par la terrasse ou la véranda : la question vient quand on les quitte */
    if(typeof TERR!=='undefined'&&TERR.on){M2LK={h,w:'terr'};return}
    if(typeof verInH==='function'&&verInH(h,pl.position)){M2LK={h,w:'ver'};return}
    m2LockAsk(h)},400);return r}}
let M2LK=null;
VILLAGE.anim.push(()=>{const k=M2LK;if(!k)return;if(inRoom||AREA!=='out'){if(inRoom&&inRoom.h!==k.h)M2LK=null;else if(inRoom)M2LK=null;return}
  if(k.w==='terr'?!(typeof TERR!=='undefined'&&TERR.on):!(typeof verInH==='function'&&verInH(k.h,pl.position))){M2LK=null;m2LockAsk(k.h)}});
/* ===== v208 (AV13) : piscine du jardin (lots.js GPOOLS) : on y nage (comme le lac : game.js appelle inLake) et on plonge du plongeoir ===== */
function gpAt(x,z){if(typeof GPOOLS==='undefined')return null;for(const q of GPOOLS)if(x>q.x0&&x<q.x1&&z>q.z0&&z<q.z1)return q;return null}
if(typeof inLake==='function'){const _il=inLake;inLake=function(x,z){if(!RIDE.on&&!FRIDE.on&&AREA==='out'&&!inRoom&&gpAt(x,z)&&pl.position.y<1.4)return true;return _il.apply(this,arguments)}}
if(typeof swimGround==='function'){const _sg=swimGround;swimGround=function(moving,dt){const y=_sg.apply(this,arguments),q=gpAt(pl.position.x,pl.position.z);return q?y+(q.y-PL0.y):y}}
CTXP.push(()=>{if(AREA!=='out'||inRoom||FRIDE.on||RIDE.on||SWIM.on||typeof GPOOLS==='undefined')return [];const p=pl.position;for(const q of GPOOLS){if(Math.hypot(p.x-q.board.x,p.z-q.board.z)<1.8)return [{label:'🤿 Plonger dans la piscine',prio:7,fn:()=>gpDive(q)}]}return []});
/* BD7 (v215) : vrai plongeon (comme à la piscine publique) : avancer sur la planche, rebondir, saut la tête la première, on entre dans l'eau */
function gpDive(q){if(FRIDE.on||RIDE.on||SWIM.on)return;const dx=q.c.x-q.board.x,dz=q.c.z-q.board.z,L=Math.hypot(dx,dz)||1,ux=dx/L,uz=dz/L,gy=q.c.y;
  DIVE.gp={q,ux,uz,bx:q.board.x,bz:q.board.z,by:gy+.84,D:Math.max(1.6,Math.min(3,L-.4))};FRIDE.on='dive';DIVE.ph='walk';DIVE.t=0;DIVE.rot=0;FAIRLOCK=true;ctxKey='';uiKey='';act={id:'fdive',t:0,dur:1e9,lock:true};
  $('acts').hidden=true;$('joy').hidden=true;if(pet)pet.root.visible=false;yaw=Math.atan2(ux,uz);cy=yaw+PI*.5;cd=6;cp=.15}
FAIR.anim.push(dt=>{const G_=DIVE.gp;if(FRIDE.on!=='dive'||!G_)return;DIVE.t+=dt;vy=0;yaw=Math.atan2(G_.ux,G_.uz);const at=(d,y)=>pl.position.set(G_.bx+G_.ux*d,y,G_.bz+G_.uz*d),tip=1.05;
  if(DIVE.ph==='walk'){at(lerp(-.1,tip,Math.min(1,DIVE.t/1.1)),G_.by);if(DIVE.t>=1.1){DIVE.ph='bounce';DIVE.t=0}}
  else if(DIVE.ph==='bounce'){at(tip,G_.by+Math.max(0,Math.sin(DIVE.t*9))*.3);if(DIVE.t>=2*PI/9*2){DIVE.ph='air';DIVE.t=0}}
  else if(DIVE.ph==='air'){const u=Math.min(1,DIVE.t/.9),y=G_.by+3.6*DIVE.t-6.5*DIVE.t*DIVE.t;at(tip+u*G_.D,y);DIVE.rot=lerp(0,PI*.92,sm(u));
    if(y<=G_.q.y-.1&&DIVE.t>.3){DIVE.ph='under';DIVE.t=0;G_.d=tip+G_.D;PN.burst(pl.position.x,G_.q.y+.1,pl.position.z,60,3,{c:0xffffff,s:.12,life:1,g:6});addPts(2);popText('+2',new V3(pl.position.x,G_.q.y+1.2,pl.position.z));toast('Splash ! Joli plongeon !')}}
  else if(DIVE.ph==='under'){G_.d+=dt*Math.max(.2,1.2-DIVE.t);at(Math.min(G_.d,tip+G_.D+.8),DIVE.t<.4?Math.max(G_.q.y-1.25,pl.position.y-dt*4.5):lerp(pl.position.y,G_.q.y-.55,Math.min(1,dt*2.5)));DIVE.rot=lerp(DIVE.rot,PI/2,dt*3);
    if(DIVE.t>1){FRIDE.on=null;FAIRLOCK=false;act=null;DIVE.rot=0;DIVE.gp=null;$('acts').hidden=false;$('joy').hidden=false;cd=3.3;cp=.25;ctxKey='';uiKey='';if(pet)pet.root.visible=true;if(typeof swimLvl!=='undefined')swimLvl=pl.position.y;vy=0}}});
