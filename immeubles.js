'use strict';
/* ===== J24 : 3 immeubles avec appartements (2 par palier, 3 paliers = 6 appartements par immeuble) =====
   Résidence des Lilas (30,-30) et Résidence des Tilleuls (-30,-30), derrière les maisons de la rue du Marché / rue de l'Ouest,
   Résidence des Glycines (-80,44), au nord de la piscine, au bord de la route du Quartier des Bâtisseurs. Chaque appartement est une « maison » de VILLAGE.houses
   (type 'appt0'…'appt17', plan PLANS.appt, prix bas) : on visite, on achète, on décore, travaux, lumières… comme une maison.
   On entre par la porte de l'immeuble : un menu « hall » permet de choisir l'appartement (bouton Visiter / Entrer).
   h.door = point « virtuel » à l'intérieur de l'immeuble (unique, pour retour.js) ; h.exitP = vrai trottoir devant l'entrée.
   Chargé AVANT camping.js (occ() avant la forêt) et avant accro.js (inst() avant buildInst()). */
const APPTP=250;
PLANS.appt={w:8,d:7,fl:1,fc:0xc8a070,wc:[0xfff6ec],parts:[[0,'z',1.4,-3.5,1.2,[-1.2]]]};
const IMM={list:[],FLOORS:['Rez-de-chaussée','1er étage','2e étage'],SIDES:['gauche','droite']};
function immBuild(nm,x,z,ry,col,trim,path){const W_=15,D_=10,FH=3.3,g=G(S,[x,0,z],[0,ry,0]);
  occ(x-12,z-12,x+12,z+12);
  /* corps : 3 étages, socle en pierre, corniche, toit plat avec acrotère */
  W(W_,FH*3,D_,tm(col,'plaster'),g,0,FH*1.5+.3,0,0,true,.45);W(W_+.3,.6,D_+.3,tm(0xb8b0a8,'stone'),g,0,.3,0,0,false,.6);
  [FH*1+.3,FH*2+.3].forEach(y=>W(W_+.2,.16,D_+.2,PLAIN(trim),g,0,y,0,0,false));W(W_+.5,.35,D_+.5,PLAIN(trim),g,0,FH*3+.45,0,0,true);
  W(W_+.2,.7,.25,PLAIN(trim),g,0,FH*3+.95,D_/2,0,false);W(W_+.2,.7,.25,PLAIN(trim),g,0,FH*3+.95,-D_/2,0,false);W(.25,.7,D_,PLAIN(trim),g,W_/2,FH*3+.95,0,0,false);W(.25,.7,D_,PLAIN(trim),g,-W_/2,FH*3+.95,0,0,false);
  /* fenêtres (devant et derrière), balcons aux étages, porte d'entrée avec auvent */
  for(let f=0;f<3;f++)[-5.6,-2.6,2.6,5.6].forEach(wx=>{const y=f*FH+.3+1.75;if(f===0&&Math.abs(wx)<3)return;win(g,wx,y,D_/2+.01,0,{trim,shut:f===0?0x2f7a5a:null,box:f>0?((wx>0?1:3)+f):null});win(g,wx,y,-D_/2-.01,PI,{trim})});
  for(let f=1;f<3;f++)[-4.1,4.1].forEach(bx=>{const y=f*FH+.3;W(3.8,.14,1.1,PLAIN(0xd8d0c8),g,bx,y+.07,D_/2+.55,0,false);
    for(let k=0;k<=8;k++)FM(CYL(.025,.025,.9,5),PLAIN(0x2a2733),g,[bx-1.85+k*3.7/8,y+.55,D_/2+1.05],null,0);W(3.8,.06,.06,PLAIN(0x2a2733),g,bx,y+1,D_/2+1.05,0,false)});
  door(g,0,D_/2+.01,{w:1.5,h:2.5,c:0x3a2a24,trim});W(3,.12,1.4,PLAIN(trim),g,0,3.15,D_/2+.7,0,false);[-1.3,1.3].forEach(s=>FM(CYL(.06,.06,2.85,8),PLAIN(trim),g,[s,1.72,D_/2+1.3],null,.004));
  const pl_=new THREE.Mesh(new THREE.PlaneGeometry(3.6,.7),new THREE.MeshBasicMaterial({map:signTex(nm,'#fffaf2','#3a2a24',640,124)}));pl_.position.set(0,3.6,D_/2+.02);g.add(pl_);
  /* petits jardins devant, bancs et lampadaires */
  [-1,1].forEach(s=>{const hg=new THREE.Mesh(new THREE.BoxGeometry(4.5,.7,1),PLAIN(0x4a9a4a));hg.position.set(s*4.6,.35,D_/2+2.2);g.add(hg)});
  g.updateMatrixWorld(true);const c=g.localToWorld(new V3());colBox(c.x,c.z,W_/2+.2,D_/2+.2,ry);[-4.6,4.6].forEach(s=>{const v=g.localToWorld(new V3(s,0,D_/2+2.2));colBox(v.x,v.z,2.3,.55,ry)});
  const entry=g.localToWorld(new V3(0,0,D_/2+1.6)),B={nm,g,ry,entry,apts:[]};
  pathLink(path,2.6,cobM);
  /* les 6 appartements : maisons « virtuelles » dont la porte est au milieu de l'immeuble */
  for(let f=0;f<3;f++)for(let s=0;s<2;s++){const n=IMM.list.length*6+f*2+s,type='appt'+n;PLANS[type]=PLANS.appt;const vd=g.localToWorld(new V3(-5+(f*2+s)*2,0,-1));
    const sg=new THREE.Mesh(new THREE.PlaneGeometry(1,.3),new THREE.MeshBasicMaterial());
    const h={type,P:g,ry,door:vd,doorRot:ry,exitP:entry,appt:B,fl:f,side:s,price:APPTP,name:`Appartement ${f+1}${s?'B':'A'} · ${nm}`,id:VILLAGE.houses.length,sign:sg};VILLAGE.houses.push(h);B.apts.push(h)}
  IMM.list.push(B);return B}
immBuild('Résidence des Lilas',30,-30,-PI/2,0xf4d8e0,0xffffff,[[30-7.6,-30],[4,-30]]);
immBuild('Résidence des Tilleuls',-30,-30,PI/2,0xd8e8f4,0xffffff,[[-30+7.6,-30],[-4,-30]]);
immBuild('Résidence des Glycines',-80,44,PI,0xf6e6c0,0xfffaf2,[[-80,44-7.6],[-80,24.6]]);
DESTX.push(()=>['Résidence des Lilas',30-7.8,-30,'#c86a8a'],()=>['Résidence des Tilleuls',-30+7.8,-30,'#5a8ac8'],()=>['Résidence des Glycines',-80,44-7.8,'#b8902a']);
ZONEX.push((x,z)=>{for(const B of IMM.list){const p=B.g.position;if(Math.abs(x-p.x)<11&&Math.abs(z-p.z)<11)return B.nm}return null});
/* ---------- le hall : choisir son appartement ---------- */
{const d=document.createElement('div');d.className='plan';d.id='immBox';d.hidden=true;
 d.innerHTML='<div><header><h2 id="immT">Immeuble</h2><button class="x" id="immX">Fermer</button></header><p class="bagHint" id="immH"></p><div id="immL" style="display:grid;gap:8px"></div></div>';
 document.getElementById('stage').appendChild(d);$('immX').addEventListener('click',()=>d.hidden=true);
 const st=document.createElement('style');st.textContent='#immL .ap{display:flex;align-items:center;gap:10px;border:2px solid #e4e0ee;border-radius:14px;padding:8px 10px;background:#fff}#immL .ap b{display:block}#immL .ap span{font-size:13px;color:#6a6480}#immL .ap button{margin-left:auto;font:inherit;font-weight:800;border:0;border-radius:12px;min-height:40px;padding:0 14px;background:#3346c8;color:#fff;cursor:pointer}#immL .ap.mine{border-color:#2f9a5a;background:#effaf0}';
 document.head.appendChild(st);
 $('immL').addEventListener('click',e=>{const b=e.target.closest('button[data-ap]');if(!b)return;const h=VILLAGE.houses.find(q=>q.type===b.dataset.ap);if(!h)return;d.hidden=true;enterHouse(h)})}
function immOpen(B){$('immT').textContent=B.nm;$('immH').textContent=`2 appartements par palier, ${APPTP} points l’appartement. Visite gratuite : achète-le de l’intérieur pour le décorer.`;
  $('immL').innerHTML=B.apts.map(h=>{const own=ownsHouse(h.type);return `<div class="ap${own?' mine':''}"><div><b>${own?'🏠':'🚪'} ${IMM.FLOORS[h.fl]} · ${IMM.SIDES[h.side]} (${h.fl+1}${h.side?'B':'A'})</b><span>${own?'Chez '+esc(CHN()):hOther(h.type)?'Chez '+esc(hOther(h.type).n):'À vendre · '+APPTP+' pts'}</span></div><button data-ap="${h.type}">${own?'Entrer':'Visiter'}</button></div>`}).join('');$('immBox').hidden=false}
CTXP.push(()=>{if(AREA!=='out'||inRoom||RIDE.on||FRIDE.on)return [];for(const B of IMM.list)if(Math.hypot(pl.position.x-B.entry.x,pl.position.z-B.entry.z)<2.4)return [{label:'Entrer · '+B.nm,prio:6,fn:()=>immOpen(B)}];return []});
/* en sortant d'un appartement, on se retrouve devant la porte de l'immeuble */
{const _x=exitHouse;exitHouse=function(){const h=inRoom&&inRoom.h;const r=_x.apply(this,arguments);if(h&&h.appt){const e=h.exitP,a=h.appt.ry;pl.position.set(e.x+Math.sin(a)*.6,0,e.z+Math.cos(a)*.6);yaw=a;cy=a+.5;camT.copy(pl.position);camT.y=1.15;
  if(pet)pet.root.position.set(pl.position.x+.8,0,pl.position.z);$('sub').textContent=h.appt.nm}return r}}
