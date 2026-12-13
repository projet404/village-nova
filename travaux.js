'use strict';
/* ===== Travaux : modifier l'intérieur de ses maisons (murs, portes, escalier, couleur des murs) =====
   Le plan modifié est gardé dans SV.houses[type].plan = {w,d,parts,st,wc} (copie du plan d'origine PLANS[type], puis changée).
   parts = [[étage, axe, c, a0, a1, [portes]]] comme dans PLANS (axe 'x' = mur le long de x, placé à z=c). */
const TRAV={cols:[0xffffff,0xfff3e0,0xf4e6c8,0xfbe8f0,0xffd6e0,0xe8eeff,0xd8ecff,0xe8f6ea,0xd4f0d8,0xfff6c0,0xeadcff,0xf0e0d0]};
/* empreinte du plan d'origine : si la maison d'origine change (terrain du Quartier des Bâtisseurs refait), l'ancien plan modifié n'est plus utilisé */
const travFp=B=>JSON.stringify([B.w,B.d,B.fl||1,B.parts||[],B.st||null,B.sts||null]);
function travPlan(h){const s=typeof hData==='function'?hData(h.type):SV.houses[h.type],p=s&&s.plan,B=PLANS[h.type];return p&&B&&p.fp===travFp(B)?p:null}
/* la maison se construit avec le plan modifié s'il existe */
{const _br=buildRoom;buildRoom=function(h){if(h.room)return h.room;const B=PLANS[h.type],p=travPlan(h);if(!p)return _br(h);
  const P=Object.assign({},B,{parts:p.parts});if(p.st){P.st=p.st;P.sts=null}if(p.wc)P.wc=p.wc;PLANS[h.type]=P;try{return _br(h)}finally{PLANS[h.type]=B}}}
/* ranger un objet réécrit SV.houses[type] : on garde le plan */
{const _pr=persistRoom;persistRoom=function(R){const h=VILLAGE.houses.find(q=>q.room===R),p=h&&SV.houses[h.type]&&SV.houses[h.type].plan;_pr(R);if(h&&p){SV.houses[h.type].plan=p;save()}}}
function travStart(h){const B=PLANS[h.type];const s=SV.houses[h.type]||(SV.houses[h.type]={items:[]});
  if(!travPlan(h))s.plan={fp:travFp(B),w:B.w,d:B.d,parts:JSON.parse(JSON.stringify(B.parts||[])),st:B.sts&&B.sts.length>1?null:(B.st?Object.assign({},B.st):null),wc:(B.wc||[0xffffff]).slice()};return s.plan}
function travRebuild(h){const R=h.room;if(!R)return;const lp=pl.position.clone();if(typeof cancelPlace==='function')cancelPlace();
  R.g.parent&&R.g.parent.remove(R.g);for(let k=COL.length-1;k>=0;k--)if(COL[k].area===R.area)COL.splice(k,1);h.room=null;const R2=buildRoom(h);inRoom.room=R2;AREA=R2.area;pl.position.copy(lp);save()}
/* outils de géométrie */
const travR=v=>Math.round(v*20)/20;
function travSegD(px,pz,w){/* distance du point au mur w=[lv,axe,c,a0,a1] */const [,ax,c,a0,a1]=w;return ax==='x'?Math.hypot(px-clamp(px,a0,a1),pz-c):Math.hypot(px-c,pz-clamp(pz,a0,a1))}
function travNear(p,lv,px,pz,max){let best=-1,bd=max;p.parts.forEach((w,i)=>{if(w[0]!==lv)return;const d=travSegD(px,pz,w);if(d<bd){bd=d;best=i}});return best}
function travStairs(h,p){const B=PLANS[h.type];return p.st?[p.st]:(B.sts||(B.st?[B.st]:[]))}
function travHitsStairs(h,p,lv,ax,c,a0,a1){const R=h.room;if((R.fl||1)<2)return false;return travStairs(h,p).some((s,k)=>{if(lv!==k&&lv!==k+1)return false;const x0=s.x-s.w/2-.25,x1=s.x+s.w/2+.25,z0=s.zt-.3,z1=s.zb+.25;
  return ax==='x'?c>z0&&c<z1&&a1>x0&&a0<x1:c>x0&&c<x1&&a1>z0&&a0<z1})}
function travBlocksFront(h,lv,ax,c,a0,a1){if(lv!==0)return false;const d=PLANS[h.type].d;return travSegD(0,d/2,[0,ax,c,a0,a1])<1.3}
/* actions */
function travWall(h,ax){const R=h.room,p=travStart(h),lv=curLv(),w=R.w,d=R.d,px=pl.position.x-R.base.x,pz=pl.position.z-R.base.z;
  const c=travR(ax==='x'?pz:px),along=ax==='x'?px:pz,half=ax==='x'?w/2:d/2,cHalf=ax==='x'?d/2:w/2;
  if(Math.abs(c)>cHalf-.7)return 'Trop près du mur extérieur';
  /* le nouveau mur va d'un mur perpendiculaire à l'autre */
  let a0=-half,a1=half;p.parts.forEach(q=>{if(q[0]!==lv||q[1]===ax)return;if(c<q[3]-.05||c>q[4]+.05)return;if(q[2]<along&&q[2]>a0)a0=q[2];if(q[2]>along&&q[2]<a1)a1=q[2]});
  if(a1-a0<1.6)return 'Pas assez de place ici';
  if(p.parts.some(q=>q[0]===lv&&q[1]===ax&&Math.abs(q[2]-c)<.8&&q[4]>a0+.1&&q[3]<a1-.1))return 'Trop près d’un autre mur';
  if(travHitsStairs(h,p,lv,ax,c,a0,a1))return 'Il y a l’escalier ici';
  if(travBlocksFront(h,lv,ax,c,a0,a1))return 'Ça bloquerait la porte d’entrée';
  const door=travR(clamp(along,a0+.7,a1-.7));p.parts.push([lv,ax,c,travR(a0),travR(a1),[door]]);travRebuild(h);return ''}
function travDelWall(h){const R=h.room,p=travStart(h),lv=curLv(),px=pl.position.x-R.base.x,pz=pl.position.z-R.base.z;const i=travNear(p,lv,px,pz,1.8);
  if(i<0)return 'Approche-toi d’un mur intérieur';p.parts.splice(i,1);travRebuild(h);return ''}
function travDoor(h){const R=h.room,p=travStart(h),lv=curLv(),px=pl.position.x-R.base.x,pz=pl.position.z-R.base.z;const i=travNear(p,lv,px,pz,1.8);
  if(i<0)return 'Approche-toi d’un mur intérieur';const q=p.parts[i];if(q[4]-q[3]<1.5)return 'Ce mur est trop petit';const dc=travR(clamp(q[1]==='x'?px:pz,q[3]+.7,q[4]-.7));q[5]=q[5]||[];
  if(q[5].some(x=>Math.abs(x-dc)<1.3))return 'Il y a déjà une porte ici';q[5].push(dc);travRebuild(h);return ''}
function travDelDoor(h){const R=h.room,p=travStart(h),lv=curLv(),px=pl.position.x-R.base.x,pz=pl.position.z-R.base.z;let best=null,bd=1.8;
  p.parts.forEach(q=>{if(q[0]!==lv)return;(q[5]||[]).forEach((dc,j)=>{const x=q[1]==='x'?dc:q[2],z=q[1]==='x'?q[2]:dc,dd=Math.hypot(px-x,pz-z);if(dd<bd){bd=dd;best=[q,j]}})});
  if(!best)return 'Approche-toi d’une porte';best[0][5].splice(best[1],1);travRebuild(h);return ''}
function travStair(h){const R=h.room,p=travStart(h);if((R.fl||1)<2)return 'Cette maison n’a qu’un étage';if(!p.st)return 'L’escalier de cette maison ne se déplace pas';if(curLv()!==0)return 'Descends au rez-de-chaussée';
  const w=R.w,d=R.d,s=p.st,L=s.zb-s.zt,px=pl.position.x-R.base.x,pz=pl.position.z-R.base.z;
  const x=travR(clamp(px,-w/2+s.w/2+.1,w/2-s.w/2-.1));let zb=travR(clamp(pz+L/2,-d/2+L+.9,d/2-.15));if(Math.abs(x)<s.w/2+1&&zb>d/2-1.6)zb=travR(d/2-1.6);if(zb-L<-d/2+.8)return 'Pas assez de place ici';
  const ns={x,zb,zt:travR(zb-L),w:s.w};const x0=x-s.w/2-.2,x1=x+s.w/2+.2,z0=ns.zt-.3,z1=zb+.2;
  if(p.parts.some(q=>(q[0]===0||q[0]===1)&&(q[1]==='x'?q[2]>z0&&q[2]<z1&&q[4]>x0&&q[3]<x1:q[2]>x0&&q[2]<x1&&q[4]>z0&&q[3]<z1)))return 'Un mur gêne : enlève-le d’abord';
  p.st=ns;travRebuild(h);return ''}
function travColor(h){const p=travStart(h),lv=curLv();const cur=p.wc[lv]!=null?p.wc[lv]:p.wc[0];let i=TRAV.cols.indexOf(cur);i=(i+1)%TRAV.cols.length;p.wc[lv]=TRAV.cols[i];
  for(let k=0;k<lv;k++)if(p.wc[k]==null)p.wc[k]=p.wc[0];travRebuild(h);return ''}
function travReset(h){const s=SV.houses[h.type];if(s)delete s.plan;travRebuild(h);return ''}
/* menu Travaux */
const TRM=document.createElement('div');TRM.className='moves';TRM.id='travMenu';TRM.hidden=true;stage.appendChild(TRM);
function travMenu(){if(!inRoom||inRoom.h.shop||!ownsHouse(inRoom.h.type)){TRM.hidden=true;return}const h=inRoom.h,R=h.room,two=(R.fl||1)>1,p=travPlan(h);
  TRM.innerHTML=`<button data-t="wx">Mur ici (gauche ↔ droite)</button><button data-t="wz">Mur ici (avant ↔ arrière)</button><button data-t="dw">Enlever ce mur</button><button data-t="dd">Ajouter une porte</button><button data-t="xd">Enlever cette porte</button>`+
   (two&&(!p||p.st)&&!(PLANS[h.type].sts&&PLANS[h.type].sts.length>1)?'<button data-t="st">Déplacer l’escalier ici</button>':'')+`<button data-t="co">Couleur des murs</button><button data-t="rz">Remettre comme avant</button><button data-t="x">Fermer</button>`;TRM.hidden=false}
TRM.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();const t=b.dataset.t;if(t==='x'){TRM.hidden=true;return}if(!inRoom)return;const h=inRoom.h;
  const r={wx:()=>travWall(h,'x'),wz:()=>travWall(h,'z'),dw:()=>travDelWall(h),dd:()=>travDoor(h),xd:()=>travDelDoor(h),st:()=>travStair(h),co:()=>travColor(h),rz:()=>travReset(h)}[t]();
  if(r){toast(r);return}toast({wx:'Mur construit (avec une porte) !',wz:'Mur construit (avec une porte) !',dw:'Mur enlevé',dd:'Porte ajoutée',xd:'Porte enlevée',st:'Escalier déplacé !',co:'Nouvelle couleur',rz:'La maison est comme au début'}[t]);
  const v=pl.position;PA.burst(v.x,v.y+1.2,v.z,24,1.4,{c:()=>hueC(Math.random()),s:.07,life:.7,h:1});travMenu()});
R.domElement.addEventListener('pointerdown',()=>{TRM.hidden=true});
/* bouton dans le menu Actions, visible seulement dans une maison à soi */
{const mv=$('moves');const b=document.createElement('button');b.dataset.trav='1';b.textContent='Travaux de la maison';b.hidden=true;mv.prepend(b);
 b.addEventListener('click',e=>{e.stopPropagation();mv.hidden=true;$('movesBtn').setAttribute('aria-expanded','false');travMenu();toast('Place-toi où tu veux le mur, la porte ou l’escalier, puis choisis.')});
 VILLAGE.anim.push(()=>{const on=!!(inRoom&&!inRoom.h.shop&&ownsHouse(inRoom.h.type));if(b.hidden===on)b.hidden=!on;if(!on&&!TRM.hidden)TRM.hidden=true})}
