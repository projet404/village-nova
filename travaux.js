'use strict';
/* ===== Travaux : modifier l'intérieur de ses maisons (murs, portes, escaliers, couleurs et textures des murs et des sols) =====
   Le plan modifié est gardé dans SV.houses[type].plan = {fp,w,d,round,parts,sts,wc,wt,fc,ft,inC} (copie du plan d'origine PLANS[type], puis changée).
   parts = [[étage, axe, c, a0, a1, [portes]]] comme dans PLANS (axe 'x' = mur le long de x, placé à z=c).
   sts[k] = escalier de l'étage k à k+1 ({x,zb,zt,w}) ou null (enlevé). Anciens plans : st (un seul escalier) → converti en sts.
   AK : le bouton « Travaux de la maison » est dans la fenêtre de la maison (maison2.js), plus dans Actions. */
const TRAV={cols:[0xffffff,0xfff3e0,0xf4e6c8,0xfbe8f0,0xffd6e0,0xe8eeff,0xd8ecff,0xe8f6ea,0xd4f0d8,0xfff6c0,0xeadcff,0xf0e0d0]};
/* empreinte du plan d'origine : si la maison d'origine change (terrain du Quartier des Bâtisseurs refait), l'ancien plan modifié n'est plus utilisé */
const travFp=B=>JSON.stringify([B.w,B.d,B.fl||1,B.parts||[],B.st||null,B.sts||null]);
function travPlan(h){const s=typeof hData==='function'?hData(h.type):SV.houses[h.type],p=s&&s.plan,B=PLANS[h.type];if(!(p&&B&&p.fp===travFp(B)))return null;
  if(!Array.isArray(p.sts)){const b=B.sts||(B.st?[B.st]:[]);p.sts=[];for(let k=0;k<(B.fl||1)-1;k++){const s0=k===0&&p.st?p.st:b[k];p.sts.push(s0?Object.assign({},s0):null)}delete p.st}
  if(B.round)p.round=1;return p}
/* la maison se construit avec le plan modifié s'il existe */
{const _br=buildRoom;buildRoom=function(h){if(h.room)return h.room;const B=PLANS[h.type],p=travPlan(h);if(!p)return _br(h);
  const P=Object.assign({},B,{parts:p.parts,sts:p.sts,st:p.sts[0]||null});if(p.wc)P.wc=p.wc;if(p.wt)P.wts=p.wt;if(p.fc)P.fcs=p.fc;if(p.ft)P.fts=p.ft;if(p.inC)P.inC=1;if(p.wz)P.wzs=p.wz;if(p.fz)P.fzs=p.fz;if(p.sx)P.sx=p.sx;/* BD2 *//* AS1 : un mur / une pièce à part */
  PLANS[h.type]=P;try{return _br(h)}finally{PLANS[h.type]=B}}}
function travStart(h){const B=PLANS[h.type];const s=SV.houses[h.type]||(SV.houses[h.type]={items:[]});
  if(!travPlan(h)){const b=B.sts||(B.st?[B.st]:[]),sts=[];for(let k=0;k<(B.fl||1)-1;k++)sts.push(b[k]?Object.assign({},b[k]):null);
    s.plan={fp:travFp(B),w:B.w,d:B.d,round:B.round?1:0,parts:JSON.parse(JSON.stringify(B.parts||[])),sts,wc:(B.wc||[0xffffff]).slice()}}return travPlan(h)}
function travRebuild(h){const R=h.room;if(!R)return;const lp=pl.position.clone();if(typeof cancelPlace==='function')cancelPlace();
  for(let k=COL.length-1;k>=0;k--)if(COL[k].area===R.area)COL.splice(k,1);if(typeof freeObj==='function')freeObj(R.g);else if(R.g.parent)R.g.parent.remove(R.g);h.room=null;const R2=buildRoom(h);inRoom.room=R2;AREA=R2.area;pl.position.copy(lp);save()}
/* outils de géométrie */
const travR=v=>Math.round(v*20)/20;
function travSegD(px,pz,w){/* distance du point au mur w=[lv,axe,c,a0,a1] */const [,ax,c,a0,a1]=w;return ax==='x'?Math.hypot(px-clamp(px,a0,a1),pz-c):Math.hypot(px-c,pz-clamp(pz,a0,a1))}
function travNear(p,lv,px,pz,max){let best=-1,bd=max;p.parts.forEach((w,i)=>{if(w[0]!==lv)return;const d=travSegD(px,pz,w);if(d<bd){bd=d;best=i}});return best}
function travStairs(h,p){if(p&&Array.isArray(p.sts))return p.sts;const B=PLANS[h.type];return p&&p.st?[p.st]:(B.sts||(B.st?[B.st]:[]))}
function travHitsStairs(h,p,lv,ax,c,a0,a1){const R=h.room;if((R.fl||1)<2)return false;return travStairs(h,p).map((s,k)=>[s,k]).concat(((p&&p.sx)||[]).map(s=>[s,s.lv])).some(([s,k])=>{if(!s||(lv!==k&&lv!==k+1))return false;const x0=s.x-s.w/2-.25,x1=s.x+s.w/2+.25,z0=s.zt-.3,z1=s.zb+.25;
  return ax==='x'?c>z0&&c<z1&&a1>x0&&a0<x1:c>x0&&c<x1&&a1>z0&&a0<z1})}
function travBlocksFront(h,lv,ax,c,a0,a1){if(lv!==0)return false;const d=PLANS[h.type].d;return travSegD(0,d/2,[0,ax,c,a0,a1])<1.3}
/* demi-longueur utile d'un mur à la distance c du centre (tour ronde : corde du cercle) */
function travChord(p,c,half){if(!p.round)return half;const r=p.w/2;return Math.max(0,Math.sqrt(Math.max(0,r*r-c*c))-.05)}
/* un escalier (de l'étage lv à lv+1) peut-il aller là ? '' = oui */
function travStairOk(h,p,lv,s){const w=p.w,d=p.d,fl=(h.room&&h.room.fl)||PLANS[h.type].fl||1;if(lv>=fl-1)return 'Pas d’étage au-dessus';const x0=s.x-s.w/2,x1=s.x+s.w/2;
  if(p.round){const r=w/2-.15;if([[x0,s.zt],[x1,s.zt],[x0,s.zb],[x1,s.zb]].some(([a,b])=>Math.hypot(a,b)>r))return 'Pas assez de place ici'}
  else if(x0<-w/2+.05||x1>w/2-.05||s.zt<-d/2+.06||s.zb>d/2-.06)return 'Pas assez de place ici';/* v199 (AK3) : l'escalier peut toucher le mur */
  if(lv===0&&Math.abs(s.x)<s.w/2+1&&s.zb>d/2-1.6)return 'Ça bloquerait la porte d’entrée';
  const X0=x0-.1,X1=x1+.1,Z0=s.zt-.1,Z1=s.zb+.1;
  if(p.parts.some(q=>(q[0]===lv||q[0]===lv+1)&&(q[1]==='x'?q[2]>Z0&&q[2]<Z1&&q[4]>X0&&q[3]<X1:q[2]>X0&&q[2]<X1&&q[4]>Z0&&q[3]<Z1)))return 'Un mur gêne : enlève-le d’abord';
  const cOK=typeof DECO!=='undefined'&&DECO.chainOK,ov=o=>!!o&&o!==TSEL.self&&!(cOK&&(o.up||o.ch))&&o.x-o.w/2-.3<x1&&o.x+o.w/2+.3>x0&&o.zt-.3<s.zb&&o.zb+.3>s.zt,on=l=>[p.sts[l]].concat((p.sx||[]).filter(q=>q.lv===l)).some(ov);
  /* BD3 (v215) : on dit QUEL escalier gêne */if(on(lv+1))return 'L’escalier de l’étage supérieur gêne';if(on(lv-1))return 'L’escalier de l’étage inférieur gêne';if(on(lv))return 'Trop près d’un autre escalier';return ''}
/* BD14 (v215) : prix des escaliers (le droit reste gratuit) ; le prix payé est gardé dans l'escalier (champ $) et rendu quand on l'enlève */
const STPRIX={droit:0,meunier:150,large:200,coli:250,demi:300,angle:300,coli2:350,maj:500,coli3:500,royal:800,royal2:600,maj2:350,toit:150};
function stPrix(k){return STPRIX[k]||0}
/* BD4 (v215) : taille d'un escalier avec son palier du haut (escaliers d'une seule volée : 90 cm) */
function travStairDim(h,p,k,r,old,pl){const D=STK[k]||STK.droit;let B=D[1],A=D[2]||travStairLen(h,p);if(pl==null)pl=D[2]?0:.9;
  if(k==='droit'&&old&&!old.k){B=(old.r|0)%2?old.zb-old.zt:old.w;A=((old.r|0)%2?old.w:old.zb-old.zt)-(old.pl||0)}return {A,B,pl,ex:r%2?A+pl:B,ez:r%2?B:A+pl}}
function travStairLen(h,p){const B=PLANS[h.type],b=(B.sts||[B.st]).find(Boolean);return b?b.zb-b.zt:Math.min(4.4,p.d-2.4)}
/* escalier qui part de l'étage lv, centré sur (px,pz) */
/* AS9 : sorte (TSEL.k, voir STK de housing.js) et sens de montée (TSEL.r) choisis dans Travaux → Escalier */
const TSEL={k:null,r:null,i:null,self:null};/* BD2 (v215) : i = numéro dans plan.sx (escaliers en plus ; -2 = nouveau), null = escalier principal de l'étage */
function travStairAt(h,p,lv,px,pz){const xi=TSEL.i,old=xi==null?p.sts[lv]:(xi>=0&&p.sx?p.sx[xi]:null),k=TSEL.k||(old&&old.k)||'droit',r=TSEL.r!=null?TSEL.r:((old&&old.r)|0);
  const cost=old&&(old.k||'droit')===k?null:stPrix(k),back=cost==null?0:((old&&old.$)||0);if(cost&&!CHEATON()&&SV.pts+back<cost)return 'Pas assez de points : cet escalier coûte '+cost+' points';
  const tryAt=pl0=>{const Dm=travStairDim(h,p,k,r,old,pl0),ex=Dm.ex,ez=Dm.ez,x=travR(px);let zb=travR(pz+ez/2);
    if(lv===0&&Math.abs(x)<ex/2+1&&zb>p.d/2-1.6)zb=travR(p.d/2-1.6);if(!p.round)zb=Math.min(zb,travR(p.d/2-.09));
    const ns={x,zb,zt:travR(zb-ez),w:ex};if(k!=='droit')ns.k=k;if(r)ns.r=r;if(Dm.pl)ns.pl=Dm.pl;TSEL.self=old;let rr;try{rr=travStairOk(h,p,lv,ns)}finally{TSEL.self=null}return [rr,ns]};
  let [rr,ns]=tryAt();if(rr&&ns.pl){const q=tryAt(0);if(!q[0]){rr='';ns=q[1]}}if(rr)return rr;
  if(cost==null){if(old&&old.$)ns.$=old.$}else{if(cost)ns.$=cost;if(back-cost)addPts(back-cost)}
  if(xi==null)p.sts[lv]=ns;else{ns.lv=lv;if(xi>=0)p.sx[xi]=ns;else(p.sx||(p.sx=[])).push(ns)}return ''}
/* actions */
function travWall(h,ax){const R=h.room,p=travStart(h),lv=curLv(),w=R.w,d=R.d,px=pl.position.x-R.base.x,pz=pl.position.z-R.base.z;
  const c=travR(ax==='x'?pz:px),along=ax==='x'?px:pz,cHalf=ax==='x'?d/2:w/2,half=travChord(p,c,ax==='x'?w/2:d/2);
  if(Math.abs(c)>cHalf-.7)return 'Trop près du mur extérieur';
  /* le nouveau mur va d'un mur perpendiculaire à l'autre */
  let a0=-half,a1=half;p.parts.forEach(q=>{if(q[0]!==lv||q[1]===ax)return;if(c<q[3]-.05||c>q[4]+.05)return;if(q[2]<along&&q[2]>a0)a0=q[2];if(q[2]>along&&q[2]<a1)a1=q[2]});
  if(a1-a0<1.6)return 'Pas assez de place ici';
  if(p.parts.some(q=>q[0]===lv&&q[1]===ax&&Math.abs(q[2]-c)<.8&&q[4]>a0+.1&&q[3]<a1-.1))return 'Trop près d’un autre mur';
  if(travHitsStairs(h,p,lv,ax,c,a0,a1))return 'Il y a l’escalier ici';
  if(travBlocksFront(h,lv,ax,c,a0,a1))return 'Ça bloquerait la porte d’entrée';
  /* AK : pas de porte intégrée : on l'ajoute soi-même (« Ajouter une porte ») */p.parts.push([lv,ax,c,travR(a0),travR(a1),[]]);travRebuild(h);return ''}
function travDelWall(h){const R=h.room,p=travStart(h),lv=curLv(),px=pl.position.x-R.base.x,pz=pl.position.z-R.base.z;const i=travNear(p,lv,px,pz,1.8);
  if(i<0)return 'Approche-toi d’un mur intérieur';p.parts.splice(i,1);travRebuild(h);return ''}
function travDoor(h){const R=h.room,p=travStart(h),lv=curLv(),px=pl.position.x-R.base.x,pz=pl.position.z-R.base.z;const i=travNear(p,lv,px,pz,1.8);
  if(i<0)return 'Approche-toi d’un mur intérieur';const q=p.parts[i];if(q[4]-q[3]<1.5)return 'Ce mur est trop petit';const dc=travR(clamp(q[1]==='x'?px:pz,q[3]+.7,q[4]-.7));q[5]=q[5]||[];
  if(q[5].some(x=>Math.abs(x-dc)<1.3))return 'Il y a déjà une porte ici';q[5].push(dc);travRebuild(h);return ''}
function travDelDoor(h){const R=h.room,p=travStart(h),lv=curLv(),px=pl.position.x-R.base.x,pz=pl.position.z-R.base.z;let best=null,bd=1.8;
  p.parts.forEach(q=>{if(q[0]!==lv)return;(q[5]||[]).forEach((dc,j)=>{const x=q[1]==='x'?dc:q[2],z=q[1]==='x'?q[2]:dc,dd=Math.hypot(px-x,pz-z);if(dd<bd){bd=dd;best=[q,j]}})});
  if(!best)return 'Approche-toi d’une porte';best[0][5].splice(best[1],1);travRebuild(h);return ''}
function travStair(h){const R=h.room,p=travStart(h),lv=curLv(),fl=R.fl||1;if(fl<2)return 'Cette maison n’a qu’un étage';if(lv>=fl-1)return 'Descends d’un étage : l’escalier part de l’étage où tu es';
  const r=travStairAt(h,p,lv,pl.position.x-R.base.x,pl.position.z-R.base.z);if(r)return r;travRebuild(h);return ''}
function travDelStair(h){const p=travStart(h),lv=curLv();if(!p.sts[lv])return 'Aucun escalier ne monte depuis cet étage';if(p.sts[lv].$)addPts(p.sts[lv].$);p.sts[lv]=null;travRebuild(h);return ''}
function travColor(h){const p=travStart(h),lv=curLv();const cur=p.wc[lv]!=null?p.wc[lv]:p.wc[0];let i=TRAV.cols.indexOf(cur);i=(i+1)%TRAV.cols.length;p.wc[lv]=TRAV.cols[i];
  for(let k=0;k<lv;k++)if(p.wc[k]==null)p.wc[k]=p.wc[0];travRebuild(h);return ''}
function travReset(h){const s=SV.houses[h.type];if(s)delete s.plan;travRebuild(h);return ''}
/* menu Travaux */
const TRM=document.createElement('div');TRM.className='moves';TRM.id='travMenu';TRM.hidden=true;stage.appendChild(TRM);
function travMenu(){if(!inRoom||inRoom.h.shop||!ownsHouse(inRoom.h.type)){TRM.hidden=true;return}const h=inRoom.h,R=h.room,fl=R.fl||1,lv=curLv(),p=travPlan(h),sts=travStairs(h,p),has=!!sts[lv];
  TRM.innerHTML=`<button data-t="wx">🧱 Mur ici (gauche ↔ droite)</button><button data-t="wz">🧱 Mur ici (avant ↔ arrière)</button><button data-t="dw">Enlever ce mur</button><button data-t="dd">🚪 Ajouter une porte</button><button data-t="xd">Enlever cette porte</button>`+
   (fl>1&&lv<fl-1?`<button data-t="st">🪜 ${has?'Déplacer l’escalier ici':'Mettre un escalier ici'}</button>`+(has?'<button data-t="xs">Enlever l’escalier qui monte d’ici</button>':''):'')+`<button data-t="co">🎨 Murs et sols</button><button data-t="rz">Remettre comme avant</button><button data-t="x">Fermer</button>`;TRM.hidden=false;if(typeof placeMenu==='function')try{placeMenu(TRM)}catch(e){}}
TRM.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();const t=b.dataset.t;if(t==='x'){TRM.hidden=true;return}if(!inRoom)return;const h=inRoom.h;
  if(t==='co'){TRM.hidden=true;if(typeof m2Deco==='function')m2Deco(h,'open');return}
  const f={wx:()=>travWall(h,'x'),wz:()=>travWall(h,'z'),dw:()=>travDelWall(h),dd:()=>travDoor(h),xd:()=>travDelDoor(h),st:()=>travStair(h),xs:()=>travDelStair(h),rz:()=>travReset(h)}[t];if(!f)return;const r=f();
  if(r){toast(r);return}toast({wx:'Mur construit ! Ajoute une porte si tu veux passer.',wz:'Mur construit ! Ajoute une porte si tu veux passer.',dw:'Mur enlevé',dd:'Porte ajoutée',xd:'Porte enlevée',st:'Escalier installé !',xs:'Escalier enlevé',rz:'La maison est comme au début'}[t]);
  const v=pl.position;PA.burst(v.x,v.y+1.2,v.z,24,1.4,{c:()=>hueC(Math.random()),s:.07,life:.7,h:1});travMenu()});
R.domElement.addEventListener('pointerdown',()=>{TRM.hidden=true});
VILLAGE.anim.push(()=>{const on=!!(inRoom&&!inRoom.h.shop&&ownsHouse(inRoom.h.type));if(!on&&!TRM.hidden)TRM.hidden=true});
/* BD14 (v215) : escalier de la terrasse payant : plan.toit = [x,z,prix payé] */
function toitPay(){const c=stPrix('toit');if(c&&!CHEATON()&&SV.pts<c){toast('Pas assez de points : cet escalier coûte '+c+' points');return null}if(c){addPts(-c);setTimeout(()=>toast('☀️ Escalier acheté : '+c+' points'),900)}return c}
function toitBack(p){if(p.toit&&p.toit[2])addPts(p.toit[2])}
