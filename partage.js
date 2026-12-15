'use strict';
/* ===== partage.js (après reseau2.js, seulement connecté) : v197, ce que les copains voient en plus =====
   AU17 : les bulles de savon (baguette « Bulles », « Faire des bulles », bulles des prouts) apparaissent aussi chez les autres.
   AU19 : la barque du lac sous un copain qui rame (et elle n'est plus au ponton chez moi).
   AU18 : la fourmi géante sous un copain qui la monte (seulement les fourmis montées).
   Champs de présence : bu [numéro, x, y, z, dx, dz, taille, nombre] (dernier souffle de bulles),
   lb [numéro de la barque] (barque), an [1] (fourmi). */
if(NET.on&&typeof RNET!=='undefined'&&RNET.ref)(function(){
/* ---------- AU17 : bulles ---------- */
const BU={n:0,last:null};
function buSend(x,y,z,dx,dz,k,n){BU.n=(BU.n+1)%100;const r=v=>+(+v).toFixed(2);BU.last=[BU.n,r(x),r(y),r(z),r(dx),r(dz),r(k),n|0]}
if(typeof bulBlow==='function'){const _bb=bulBlow;bulBlow=function(from,n){try{const k=Math.max(.3,pl.scale.x||1);buSend(from.x,from.y,from.z,Math.sin(yaw)*1.1*k,Math.cos(yaw)*1.1*k,k,n||8)}catch(e){}return _bb.apply(this,arguments)}}
if(typeof bulPet==='function'){const _bp=bulPet;bulPet=function(){try{const s=pl.scale.x||1,k=Math.max(.3,s),bx=-Math.sin(yaw),bz=-Math.cos(yaw),p=pl.position;buSend(p.x+bx*.75*k,p.y+.7*s,p.z+bz*.75*k,bx*.9*k,bz*.9*k,k,4)}catch(e){}return _bp.apply(this,arguments)}}
/* les bulles d'un copain : même endroit, même direction (elles éclatent pareil, 5 points chacune) */
function buPlay(b){const [,x,y,z,dx,dz,k,n]=b;for(let i=0;i<Math.min(12,n||8);i++)setTimeout(()=>{try{bulAdd(x+rnd(-.1,.1)*k,y+rnd(-.06,.06)*k,z+rnd(-.1,.1)*k,dx,dz,k)}catch(e){}},i*90)}
RNET.ext.bu=()=>BU.last;
/* ---------- AU19 : barque ---------- */
RNET.ext.lb=()=>typeof FRIDE!=='undefined'&&FRIDE.on==='barque'&&typeof BOAT!=='undefined'&&BOAT.b?[Math.max(0,BOATS.indexOf(BOAT.b))]:null;
/* copie d'une barque, avec ses rames retrouvées (les rames de l'original sont dans userData : ne pas les bouger) */
function pathOf(o,root){const p=[];while(o&&o!==root){p.unshift(o.parent.children.indexOf(o));o=o.parent}return p}
function boatCopy(i){const src=(BOATS[i]||BOATS[0]).g,g=src.clone(true);g.userData={};
  g.userData.oars=(src.userData.oars||[]).map(o=>{let q=g;pathOf(o,src).forEach(j=>{q=q&&q.children[j]});return q}).filter(Boolean);
  g.visible=true;g.rotation.set(0,0,0);S.add(g);return g}
/* ---------- AU18 : fourmi ---------- */
RNET.ext.an=()=>typeof ANTR!=='undefined'&&ANTR.a?1:null;
/* ---------- AY2 (v198) : caca dans la rue vu par les copains ---------- */
const CC={n:0,last:null},_cput=typeof cacaPut==='function'?cacaPut:null;
if(_cput){cacaPut=function(x,z,y0){CC.n=(CC.n+1)%100;CC.last=[CC.n,+x.toFixed(2),+z.toFixed(2)];if(y0)CC.last.push(+y0.toFixed(2));/* BB7 : hauteur de chute */return _cput.apply(this,arguments)}}
RNET.ext.cc=()=>CC.last;
/* ---------- AU5 (v198) : lumière de la maison vue par les visiteurs ---------- */
RNET.ext.lu=()=>{try{const h=typeof lumHouse==='function'&&lumHouse();return h?[h.type,SV.lum[h.type]?1:0]:null}catch(e){return null}};
/* visiteur : si le propriétaire est dans la même pièce que moi, sa lumière décide de l'obscurité (lumShow a déjà réglé la mienne) */
if(typeof LUM!=='undefined'&&LUM.dark)VILLAGE.anim.push(()=>{if(!inRoom||!inRoom.h||(typeof lumHouse==='function'&&lumHouse())||!RNET.others)return;const ty=inRoom.h.type;
  let st=null;RNET.others.forEach(o=>{const d=o.d||{};if(Array.isArray(d.lu)&&d.lu[0]===ty&&d.i===AREA)st=d.lu[1]});if(st!==null)LUM.dark.style.opacity=st?0:1});
/* ---------- chez moi : ce que font les copains ---------- */
let lt=0;
VILLAGE.anim.push(t=>{const dt=clamp(t-(lt||t),0,.05);lt=t;if(!RNET.others)return;const used=new Set();
  RNET.others.forEach(o=>{const d=o.d||{},g=o.g;if(!g)return;
    /* bulles : seulement un souffle nouveau (pas celui d'avant notre arrivée), et si le copain est là où je suis */
    if(Array.isArray(d.bu)){const n=d.bu[0];if(o.buN==null)o.buN=n;else if(n!==o.buN){o.buN=n;if(g.visible&&Math.hypot(g.position.x-pl.position.x,g.position.z-pl.position.z)<60)buPlay(d.bu)}}
    /* caca : seulement un nouveau, si le copain est dehors et pas trop loin (bruit si tout près) */
    if(Array.isArray(d.cc)&&_cput){const n=d.cc[0];if(o.ccN==null)o.ccN=n;else if(n!==o.ccN){o.ccN=n;const dd=Math.hypot(d.cc[1]-pl.position.x,d.cc[2]-pl.position.z);
      if(!d.i&&AREA==='out'&&dd<80){try{_cput(d.cc[1],d.cc[2],d.cc[3]);if(dd<25&&typeof BRU!=='undefined')BRU.play('prout',.7)}catch(e){}}}}
    /* barque : sous le copain (il est assis en (0 ; 0,06 ; -0,55) dans la barque) */
    if(Array.isArray(d.lb)&&!d.i&&typeof BOATS!=='undefined'){const bi=d.lb[0]|0;used.add(bi);
      if(o.rb&&o.rbI!==bi){S.remove(o.rb);o.rb=null}if(!o.rb){o.rb=boatCopy(bi);o.rbI=bi}
      const b=o.rb,y=g.rotation.y;b.rotation.set(Math.sin(t*1.3)*.02,y,Math.sin(t*1.1)*.03);b.position.set(g.position.x+Math.sin(y)*.55,g.position.y-.06,g.position.z+Math.cos(y)*.55);b.visible=g.visible;
      const sp=o.vs||0;o.rph=(o.rph||0)+dt*sp*2.2;if(typeof oarAng==='function'){const oa=oarAng(o.rph,sp);b.userData.oars.forEach((q,k)=>{const s=k?1:-1;q.rotation.set(0,s*oa.th,s*oa.ps)})}}
    else if(o.rb){S.remove(o.rb);o.rb=null}
    /* fourmi : sous le copain (le bassin est à 0,30 - 0,8 × taille au-dessus du dos) */
    if(d.an&&!d.i&&typeof antModel==='function'){if(!o.ant){o.ant=antModel();o.ant.g.visible=true}
      const a=o.ant,s=+d.sc||1,y=g.rotation.y,sp=o.vs||0;a.g.position.set(g.position.x-Math.sin(y)*.06,g.position.y-(.30-.8*s),g.position.z-Math.cos(y)*.06);a.g.rotation.y=y;a.g.visible=g.visible;
      a.ph+=dt*(4+sp*7);a.legs.forEach(l=>{const sw=Math.sin(a.ph+l.ph*PI)*(sp>.1?.45:.04);l.L.rotation.y=sw;l.L.rotation.z=Math.max(0,Math.cos(a.ph+l.ph*PI))*(sp>.1?.18:0)*(l.L.position.x>0?1:-1)});
      a.an.forEach((n,i)=>{n.rotation.x=Math.sin(t*3+i)*.25})}
    else if(o.ant){freeObj(o.ant.g);o.ant=null}});
  /* une barque prise par un copain n'est plus au ponton chez moi, et je ne peux pas la prendre */
  if(typeof BOATS!=='undefined')BOATS.forEach((q,i)=>{const tk=used.has(i)&&!(typeof BOAT!=='undefined'&&BOAT.b===q);if(tk!==!!q.rtk){q.rtk=tk;q.g.visible=!tk;if(!(BOAT.b===q))q.busy=tk}})});
/* joueur parti : on retire sa barque et sa fourmi */
{const _del=RNET.others.delete.bind(RNET.others);RNET.others.delete=function(k){const o=RNET.others.get(k);if(o){if(o.rb){S.remove(o.rb);o.rb=null}if(o.ant){freeObj(o.ant.g);o.ant=null}}return _del(k)}}
})();
