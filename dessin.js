'use strict';
/* ===== J23 : dessiner soi-même le plan de sa maison (murs, pièces, portes, escalier) =====
   Dans une maison (ou un appartement) à soi : Actions → Travaux de la maison → « ✏️ Dessiner le plan ».
   Vue de dessus : outil Mur (glisser du doigt d'un point à un autre), Porte (toucher un mur), Gomme (toucher un mur ou une porte),
   Escalier (toucher l'endroit, maisons à 2 étages), Couleur, Tout effacer. « Valider » reconstruit la maison.
   Même format que travaux.js (SV.houses[type].plan) : les maisons préconstruites restent proposées telles quelles. */
const DSN={h:null,p:null,lv:0,tool:'mur',drag:null,k:1};
{const d=document.createElement('div');d.className='plan';d.id='dsnBox';d.hidden=true;
 d.innerHTML=`<div style="max-width:560px"><header><h2>Dessiner le plan</h2><button class="x" id="dsnX">Fermer et garder</button></header>
  <div class="dsnT" id="dsnTools"><button data-tool="mur">🧱 Mur</button><button data-tool="porte">🚪 Porte</button><button data-tool="gomme">🧽 Gomme</button><button data-tool="esc">🪜 Escalier</button><button data-do="col">🎨 Couleur</button></div>
  <div class="dsnT" id="dsnLv"></div><p class="bagHint" id="dsnH"></p><canvas id="dsnC" width="520" height="440" style="width:100%;touch-action:none;border-radius:12px;background:#eef3ea;display:block"></canvas>
  <div class="dsnT" style="margin-top:8px"><button data-do="clr" class="alt">Tout effacer (cet étage)</button><button data-do="no" class="alt">Annuler</button><button data-do="ok" class="go">✔ Valider</button></div></div>`;
 $('stage').appendChild(d);const st=document.createElement('style');
 st.textContent='.dsnT{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.dsnT button{font:inherit;font-weight:800;border:0;border-radius:12px;min-height:40px;padding:0 12px;background:#f3f1f8;color:#1f1a2b;cursor:pointer}.dsnT button[aria-pressed="true"]{background:#3346c8;color:#fff}.dsnT button.go{background:#2f9a5a;color:#fff;margin-left:auto}';
 document.head.appendChild(st);/* AK : « Fermer » garde les changements (avant : ils étaient perdus) ; « Annuler » les oublie */$('dsnX').addEventListener('click',()=>dsnClose(true))}
const DSNHELP={mur:'Glisse le doigt d’un point à un autre pour tracer un mur (droit). Ajoute ensuite les portes avec l’outil Porte.',
  porte:'Touche un mur intérieur pour y ajouter une porte.',gomme:'Touche une porte, un mur intérieur ou un escalier pour l’enlever.',esc:'Touche l’endroit où mettre l’escalier qui monte depuis cet étage.'};
function dsnOpen(){if(!inRoom||!ownsHouse(inRoom.h.type)){toast('Entre dans une maison à toi');return}const h=inRoom.h;travStart(h);DSN.h=h;DSN.p=JSON.parse(JSON.stringify(SV.houses[h.type].plan));DSN.lv=curLv();
  if(typeof TRM!=='undefined')TRM.hidden=true;$('dsnBox').hidden=false;dsnUI();dsnDraw()}
function dsnClose(ok){const h=DSN.h;$('dsnBox').hidden=true;if(ok&&h&&inRoom&&inRoom.h===h){SV.houses[h.type].plan=DSN.p;travRebuild(h);const v=pl.position;PA.burst(v.x,v.y+1.2,v.z,40,1.6,{c:()=>hueC(Math.random()),s:.08,life:.8,h:1});toast('Ta maison est construite selon ton plan !')}DSN.h=null;DSN.drag=null}
function dsnUI(){const R=DSN.h.room,fl=R.fl||1;$('dsnLv').innerHTML=fl>1?['Rez-de-chaussée','1er étage','2e étage','3e étage','4e étage'].slice(0,fl).map((n,i)=>`<button data-lv="${i}" aria-pressed="${i===DSN.lv}">${n}</button>`).join(''):'';
  [...$('dsnTools').children].forEach(b=>{if(b.dataset.tool){b.setAttribute('aria-pressed',b.dataset.tool===DSN.tool);if(b.dataset.tool==='esc')b.hidden=!(fl>1)}});$('dsnH').textContent=DSNHELP[DSN.tool]}
/* coordonnées : x vers la droite, z vers le bas (l'entrée est en bas, au milieu) */
function dsnXY(){const cv=$('dsnC'),p=DSN.p,k=Math.min((cv.width-40)/p.w,(cv.height-56)/p.d);DSN.k=k;return {cv,k,X:x=>cv.width/2+x*k,Y:z=>cv.height/2-8+z*k}}
function dsnDraw(){const {cv,k,X,Y}=dsnXY(),x=cv.getContext('2d'),p=DSN.p,w=p.w,d=p.d,lv=DSN.lv;x.clearRect(0,0,cv.width,cv.height);
  const wc=p.wc&&(p.wc[lv]!=null?p.wc[lv]:p.wc[0]);x.fillStyle='#'+new THREE.Color(wc!=null?wc:0xfff3e0).getHexString();if(p.round){x.beginPath();x.arc(X(0),Y(0),w/2*k,0,TAU);x.fill()}else x.fillRect(X(-w/2),Y(-d/2),w*k,d*k);
  x.fillStyle='rgba(60,50,80,.25)';for(let a=-Math.floor(w/2);a<=w/2;a++)for(let b=-Math.floor(d/2);b<=d/2;b++){x.beginPath();x.arc(X(a),Y(b),1.6,0,7);x.fill()}
  /* escalier */const sts=travStairs(DSN.h,p);sts.forEach((s,i)=>{if(!s||(lv!==i&&lv!==i+1))return;x.fillStyle=lv===i?'rgba(200,140,60,.55)':'rgba(200,140,60,.25)';x.fillRect(X(s.x-s.w/2),Y(s.zt),s.w*k,(s.zb-s.zt)*k);
    x.strokeStyle='#8a5a2a';x.lineWidth=1;for(let z=s.zt;z<s.zb;z+=.35){x.beginPath();x.moveTo(X(s.x-s.w/2),Y(z));x.lineTo(X(s.x+s.w/2),Y(z));x.stroke()}
    x.fillStyle='#5a3a1a';x.font='bold 13px system-ui';x.textAlign='center';x.fillText(lv===i?'Escalier ↑':'Arrivée',X(s.x),Y((s.zt+s.zb)/2))});
  /* murs extérieurs + entrée */x.strokeStyle='#3a2a24';x.lineWidth=7;if(p.round){x.beginPath();x.arc(X(0),Y(0),w/2*k,0,TAU);x.stroke()}else x.strokeRect(X(-w/2),Y(-d/2),w*k,d*k);
  if(lv===0){x.fillStyle='#eef3ea';x.fillRect(X(-.6),Y(d/2)-5,1.2*k,10);x.fillStyle='#2f9a5a';x.font='bold 13px system-ui';x.textAlign='center';x.fillText('Entrée',X(0),Y(d/2)+20)}
  /* murs intérieurs et portes */
  const seg=(ax,c,a0,a1)=>{x.beginPath();if(ax==='x'){x.moveTo(X(a0),Y(c));x.lineTo(X(a1),Y(c))}else{x.moveTo(X(c),Y(a0));x.lineTo(X(c),Y(a1))}x.stroke()};
  p.parts.forEach(q=>{if(q[0]!==lv)return;const [,ax,c,a0,a1,dr]=q;x.strokeStyle='#4a3a5a';x.lineWidth=6;x.lineCap='round';seg(ax,c,a0,a1);
    (dr||[]).forEach(dc=>{x.strokeStyle='#ffffff';x.lineWidth=8;x.lineCap='butt';seg(ax,c,dc-.45,dc+.45);x.strokeStyle='#d8843a';x.lineWidth=2;x.beginPath();
      if(ax==='x')x.arc(X(dc-.45),Y(c),.9*k,0,-PI/2,true);else x.arc(X(c),Y(dc-.45),.9*k,0,PI/2);x.stroke()})});
  if(DSN.drag&&DSN.drag.b){const s=DSN.drag,ax=Math.abs(s.b[0]-s.a[0])>=Math.abs(s.b[1]-s.a[1])?'x':'z';x.strokeStyle='rgba(51,70,200,.8)';x.lineWidth=6;x.setLineDash([8,6]);
    if(ax==='x')seg('x',s.a[1],Math.min(s.a[0],s.b[0]),Math.max(s.a[0],s.b[0]));else seg('z',s.a[0],Math.min(s.a[1],s.b[1]),Math.max(s.a[1],s.b[1]));x.setLineDash([])}
  /* toi */const R=DSN.h.room;if(curLv()===lv){const px=pl.position.x-R.base.x,pz=pl.position.z-R.base.z;x.fillStyle='#e2384a';x.beginPath();x.arc(X(px),Y(pz),6,0,7);x.fill();x.fillStyle='#a01830';x.font='bold 12px system-ui';x.fillText('toi',X(px),Y(pz)-9)}}
function dsnPt(e){const {cv,k}=dsnXY(),r=cv.getBoundingClientRect(),sx=(e.clientX-r.left)*cv.width/r.width,sy=(e.clientY-r.top)*cv.height/r.height;const p=DSN.p;
  return [(sx-cv.width/2)/k,(sy-(cv.height/2-8))/k].map((v,i)=>clamp(v,-(i?p.d:p.w)/2,(i?p.d:p.w)/2))}
const dsnSnap=v=>Math.round(v*2)/2;
function dsnAddWall(a,b){const p=DSN.p,h=DSN.h,lv=DSN.lv,w=p.w,d=p.d;const ax=Math.abs(b[0]-a[0])>=Math.abs(b[1]-a[1])?'x':'z';
  const c=dsnSnap(ax==='x'?a[1]:a[0]),half=ax==='x'?w/2:d/2,cHalf=ax==='x'?d/2:w/2;let a0=dsnSnap(Math.min(ax==='x'?a[0]:a[1],ax==='x'?b[0]:b[1])),a1=dsnSnap(Math.max(ax==='x'?a[0]:a[1],ax==='x'?b[0]:b[1]));
  {const hc=travChord(p,c,half);a0=clamp(a0,-hc,hc);a1=clamp(a1,-hc,hc);if(p.round){if(a0<-hc+.6)a0=-hc;if(a1>hc-.6)a1=hc}}a0=clamp(a0,-half,half);a1=clamp(a1,-half,half);if(Math.abs(Math.abs(a0)-half)<.6)a0=-half;if(Math.abs(Math.abs(a1)-half)<.6)a1=half;/* collé au mur extérieur si on arrive tout près */
  if(Math.abs(c)>cHalf-.5)return 'Trop près du mur extérieur';if(a1-a0<1)return 'Mur trop court : glisse plus loin';
  if(p.parts.some(q=>q[0]===lv&&q[1]===ax&&Math.abs(q[2]-c)<.6&&q[4]>a0+.1&&q[3]<a1-.1))return 'Il y a déjà un mur ici';
  if(travHitsStairs(h,p,lv,ax,c,a0,a1))return 'Il y a l’escalier ici';if(travBlocksFront(h,lv,ax,c,a0,a1))return 'Ça bloquerait la porte d’entrée';
  /* AK : pas de porte intégrée */p.parts.push([lv,ax,c,a0,a1,[]]);return ''}
function dsnNear(px,pz,max){let best=-1,bd=max;DSN.p.parts.forEach((q,i)=>{if(q[0]!==DSN.lv)return;const dd=travSegD(px,pz,q);if(dd<bd){bd=dd;best=i}});return best}
function dsnTap(px,pz){const p=DSN.p,lv=DSN.lv;
  if(DSN.tool==='porte'){const i=dsnNear(px,pz,.6);if(i<0)return 'Touche un mur intérieur';const q=p.parts[i];if(q[4]-q[3]<1.4)return 'Ce mur est trop petit';const dc=dsnSnap(clamp(q[1]==='x'?px:pz,q[3]+.7,q[4]-.7));q[5]=q[5]||[];
    if(q[5].some(v=>Math.abs(v-dc)<1.2))return 'Il y a déjà une porte ici';q[5].push(dc);return ''}
  if(DSN.tool==='gomme'){let best=null,bd=.6;p.parts.forEach(q=>{if(q[0]!==lv)return;(q[5]||[]).forEach((dc,j)=>{const x=q[1]==='x'?dc:q[2],z=q[1]==='x'?q[2]:dc,dd=Math.hypot(px-x,pz-z);if(dd<bd){bd=dd;best=[q,j]}})});
    if(best){best[0][5].splice(best[1],1);return ''}const i=dsnNear(px,pz,.5);if(i>=0){p.parts.splice(i,1);return ''}
    /* AK : gommer l'escalier qui monte depuis cet étage */const s=p.sts&&p.sts[lv];if(s&&px>s.x-s.w/2-.2&&px<s.x+s.w/2+.2&&pz>s.zt-.2&&pz<s.zb+.2){if(s.$)addPts(s.$);p.sts[lv]=null;return ''}return 'Touche un mur, une porte ou un escalier'}
  if(DSN.tool==='esc'){/* AK : escalier de n'importe quel étage (sauf le dernier), déplacé ou remis */const fl=(DSN.h.room&&DSN.h.room.fl)||1;if(lv>=fl-1)return 'Pas d’étage au-dessus : choisis un étage plus bas';if(!Array.isArray(p.sts))p.sts=travStairs(DSN.h,p).slice();
    const r=travStairAt(DSN.h,p,lv,dsnSnap(px),dsnSnap(pz));return r}
  return ''}
{const cv=$('dsnC');cv.addEventListener('pointerdown',e=>{if(!DSN.h)return;cv.setPointerCapture(e.pointerId);const a=dsnPt(e);if(DSN.tool==='mur'){DSN.drag={a,b:null};return}const r=dsnTap(a[0],a[1]);if(r)toast(r);dsnDraw()});
 cv.addEventListener('pointermove',e=>{if(!DSN.drag)return;DSN.drag.b=dsnPt(e);dsnDraw()});
 const up=e=>{if(!DSN.drag)return;const s=DSN.drag;DSN.drag=null;if(s.b){const r=dsnAddWall(s.a,s.b);if(r)toast(r)}else toast('Glisse le doigt pour tracer le mur');dsnDraw()};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',()=>{DSN.drag=null;dsnDraw()})}
$('dsnBox').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!DSN.h)return;
  if(b.dataset.tool){DSN.tool=b.dataset.tool;dsnUI();return}if(b.dataset.lv!=null){DSN.lv=+b.dataset.lv;dsnUI();dsnDraw();return}
  const k=b.dataset.do;if(k==='col'){const p=DSN.p,lv=DSN.lv,cur=p.wc[lv]!=null?p.wc[lv]:p.wc[0];let i=TRAV.cols.indexOf(cur);p.wc[lv]=TRAV.cols[(i+1)%TRAV.cols.length];for(let j=0;j<lv;j++)if(p.wc[j]==null)p.wc[j]=p.wc[0];dsnDraw()}
  else if(k==='clr'){DSN.p.parts=DSN.p.parts.filter(q=>q[0]!==DSN.lv);dsnDraw();toast('Étage vidé : dessine tes pièces !')}else if(k==='no')dsnClose(false);else if(k==='ok')dsnClose(true)});
/* bouton dans le menu Travaux */
{const _tm=travMenu;travMenu=function(){_tm();if(TRM.hidden)return;const b=document.createElement('button');b.dataset.t='draw';b.textContent='✏️ Dessiner le plan';TRM.prepend(b)}}
TRM.addEventListener('click',e=>{const b=e.target.closest('button[data-t="draw"]');if(!b)return;e.stopImmediatePropagation();dsnOpen()},true);
