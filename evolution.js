'use strict';
/* ===== AG (10 déc.) : évolutions des compagnons =====
   AG3 : chaque compagnon a SA forme (SV.pst[numéro] = 0 bébé, 1 adulte, 2 forme spéciale) ; faire évoluer l'un ne change plus les autres.
         Les formes 2 et 3 s'achètent pour chaque compagnon (SV.own.f : numéro×3+forme) ; une fois achetée, on la remet quand on veut sans repayer.
   AG4 : on peut faire évoluer pendant la fusion (la fusion se refait toute seule avec la nouvelle forme).
   AG1 : la fusion change de style selon la forme du compagnon (bébé : petites oreilles/queue et joues roses ;
         forme spéciale : grandes oreilles/queue, couronne avec une pierre de la couleur de l'élément, étincelles). */
SV.pst=SV.pst||{};SV.own.f=SV.own.f||[];
/* reprise des anciennes sauvegardes : la forme qu'avait le compagnon sorti est gardée (et considérée comme achetée) */
if(!SV.evoMig){SV.evoMig=1;const p=SV.lo.p,ps=SV.lo.ps|0;if(p>=0&&ps>0&&SV.pst[p]==null){SV.pst[p]=ps;for(let k=1;k<=ps;k++)if(!SV.own.f.includes(p*3+k))SV.own.f.push(p*3+k)}save()}
const EVO={prev:0};
const petSt=i=>Math.min(2,Math.max(0,SV.pst[i]|0));
const pfPrice=(i,st)=>st<=0?0:st===1?Math.max(100,Math.round((PETP[i]||0)*.5/10)*10):Math.max(200,Math.round((PETP[i]||0)/10)*10);
const pfOwn=(i,st)=>st<=0||owns('f',i*3+st);
/* le compagnon est toujours construit avec SA forme (sauf pendant un essai dans la boutique) */
{const _b=buildPet;buildPet=function(i,stage,pos){if(!EVO.prev)stage=petSt(i);const P=_b(i,stage,pos);if(!EVO.prev&&SV.lo&&SV.lo.p===i)SV.lo.ps=P.st;return P}}
function setPetSt(i,st){SV.pst[i]=st;if(SV.lo.p!==i)SV.lo.p=i;SV.lo.ps=st;const pos=pet?pet.root.position.clone():null;
  if(!pet||pet.idx!==i||pet.st!==st){buildPet(i,st,pos);const v=pet.root.position.clone().add(new V3(0,.4,0));
    PA.burst(v.x,v.y,v.z,60,2.2,{c:()=>hueC(Math.random()),s:.08,life:1.1,h:1,dr:1.8});PN.burst(v.x,v.y,v.z,12,1.5,{c:0xff8ac0,s:.1,life:1.2,h:2,g:-.5})}
  save();fusRefresh(i)}
/* « Faire évoluer » : passe à la forme suivante ; si elle n'est pas encore achetée, on l'essaie dans la boutique (bouton Acheter) */
function evoNext(){if(!pet){toast('Il te faut un compagnon (adopte-en un au Village des compagnons)');return}const i=pet.idx,nx=(petSt(i)+1)%3;
  if(pfOwn(i,nx)){setPetSt(i,nx);toast(nx===0?FORMS[i][0]+' est revenu à sa première forme':'Ton compagnon a évolué : '+FORMS[i][nx]+' !');return}
  shopPick('f',i*3+nx,'pet');toast(FORMS[i][nx]+' · '+pfPrice(i,nx)+' pts : touche Acheter (une seule fois pour ce compagnon)')}
evolvePet=evoNext;
/* boutique : nouveau genre d'article « f » = une forme d'un compagnon (numéro×3+forme) */
{const _p=priceOf,_n=nameOf,_w=wear;
 priceOf=function(k,i){return k==='f'?(CHEAT()?0:pfPrice(Math.floor(i/3),i%3)):_p(k,i)};
 nameOf=function(k,i){return k==='f'?petNick(Math.floor(i/3))+' : forme '+FORMS[Math.floor(i/3)][i%3]:_n(k,i)};
 wear=function(k,i,commit){if(k!=='f')return _w(k,i,commit);const pi=Math.floor(i/3),st=i%3;
   if(commit){setPetSt(pi,st);return}EVO.prev=1;try{buildPet(pi,st,pet?pet.root.position.clone():null)}finally{EVO.prev=0}}}

/* ---- fusion : refaite toute seule si son compagnon change de forme (AG4) ---- */
function fusRefresh(i){if(typeof FUS==='undefined'||!FUS.on||FUS.idx!==i)return;const tq=toast;toast=()=>{};
  try{fuseEnd();FUS.free=1;FUS.pickI=i;fuseStart()}finally{FUS.free=0;FUS.pickI=null;toast=tq}
  toast('Ta fusion prend la forme '+FORMS[i][petSt(i)]+' !')}
/* ---- AG1 : style de la fusion selon la forme ---- */
const FUSGEM={feu:0xff5a2a,foudre:0xffe94a,eau:0x3aa0ff,plante:0x5ad06a,glace:0xbfeaff,cosmos:0xb48cff,nuage:0xf4f8ff,eclipse:0x6a4ab8,roche:0xb08a5a,lave:0xff7a1a,vent:0x9af0d8,aurore:0x7affc8,prisme:0xff9af0};
function fusGem(name){const z=typeof ZPETS!=='undefined'&&ZPETS.find(z=>z.n===name);return z&&FUSGEM[z.el]||0xff4a8a}
function fusStage(parts,st,name,wings){const add=[];if(st===1)return add;const k=st===0?.72:1.2;
  parts.forEach(g=>{if(g&&g.isObject3D&&!g.userData.fusX)g.scale.multiplyScalar(k)});if(wings)wings.scale.multiplyScalar(st===0?.75:1.25);
  if(st===0){/* bébé : joues roses */const m=T(0xff8fb0,{bias:.3});[-1,1].forEach(s=>{const c=G(AN.face,[s*.058,-.045,.084]);c.userData.fusX=1;M(SPH(.019,10,8),m,c,null,null,0).scale.set(1,.6,.3);add.push(c)})}
  else{/* forme spéciale : couronne dorée avec une pierre couleur de l'élément */const gold=SHINY(0xffc83a),c=G(AN.head,[0,.012,-.01]);c.userData.fusX=1;
    M(CYL(.072,.078,.035,16,1,true),gold,c,null,null,.002);for(let j=0;j<6;j++){const a=j/6*TAU;M(new THREE.ConeGeometry(.016,.045,6),gold,c,[Math.sin(a)*.074,.038,Math.cos(a)*.074],null,0)}
    M(SPH(.017,10,8),PLAIN(fusGem(name)),c,[0,0,.078],null,0);add.push(c)}
  return add}
{const _fs=fuseStart;fuseStart=function(){const was=FUS.on;_fs();if(!was&&FUS.on){FUS.st=petSt(FUS.idx);try{FUS.parts=(FUS.parts||[]).concat(fusStage(FUS.parts||[],FUS.st,FUS.name,FUS.wings))}catch(e){console.warn('fusion forme',e)}
  if(FUS.st===0){hairCol=new THREE.Color(hairCol).lerp(new THREE.Color(0xffffff),.3).getHex();applyHair(hairIdx)}}}}
/* étincelles autour de Nova en fusion « forme spéciale » */
VILLAGE.anim.push(t=>{if(!FUS.on||FUS.st!==2||Math.random()>.3)return;const p=pl.position,a=Math.random()*TAU,c=fusGem(FUS.name);
  PA.emit(p.x+Math.cos(a)*.45,p.y+rnd(.2,1.6),p.z+Math.sin(a)*.45,0,rnd(.3,.7),0,{c:Math.random()<.5?c:0xfff2a0,s:.05,life:.8,gr:-.2})});
