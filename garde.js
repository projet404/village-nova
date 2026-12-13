'use strict';
/* ===== AN (v176) garde-robe : couleur de peau, couleur libre (curseurs), chaussures =====
   Chargé juste avant shop.js. Réglages gardés dans le look du personnage (SV.lo) :
   SV.lo.sk = couleur de peau (null = celle du personnage), SV.lo.sh = numéro dans SHOES (-1 = chaussures de la tenue),
   SV.lo.oc = couleur principale de la tenue (déjà là, maintenant n'importe quelle couleur).
   Achats : SV.own.s (numéros des chaussures). Envoyés aux autres joueurs dans le look (reseau.js : sk, sh). */
const SKINC=[[0xffe6d8,'porcelaine'],[0xf9d4bc,'clair'],[0xf0c09a,'pêche'],[0xe0a878,'doré'],[0xc98d5e,'miel'],[0xa86e44,'caramel'],[0x8a5534,'cannelle'],[0x6a3e26,'brun'],[0x4a2a1a,'ébène'],
  [0xcfc4ff,'lavande'],[0xbff0d0,'menthe'],[0xa8d8ff,'bleu ciel']];
const SKIN={cur:null};
function skinTint(hex){const c=new THREE.Color(hex),h={};c.getHSL(h);return new THREE.Color().setHSL((h.h+.97)%1,Math.min(1,h.s*.85+.12),h.l*.86)}
/* hex = null : peau d'origine du personnage (CH.skin) */
function skinSet(hex){SKIN.cur=hex==null?null:+hex;const a=hex==null?CH.skin[0]:+hex,b=hex==null?CH.skin[1]:skinTint(+hex);
  [skinM,headMesh.material].forEach(m=>{m.uniforms.uCol.value.set(a);m.uniforms.uTint.value.set(b)})}

/* ---- chaussures (on ajoute toujours à la FIN, jamais renuméroter : SV.lo.sh / SV.own.s) ---- */
const SHO={cur:-1,objs:[]};
const shA=(geo,c,par,p,r,w=.002,o)=>{const m=M(geo,c==='skin'?skinM:Mt(c,o),par,p,r,w);SHO.objs.push(m);return m};
const SHOES=[
 {n:'Baskets blanches',p:80,c:0xf6f6f8,s:0xd04848,b:(a)=>{for(let k=0;k<3;k++)shA(new THREE.BoxGeometry(.05,.006,.009),0xd04848,a,[0,.017-k*.004,.012+k*.024],[-.3,0,0],0);
   shA(new THREE.TorusGeometry(.043,.008,6,18),0xd04848,a,[0,.018,-.008],[PI/2,0,0],0)}},
 {n:'Bottes de pluie',p:120,c:0xffd23a,s:0x3a3a3a,b:(a,s,l)=>{shA(new THREE.CylinderGeometry(.06,.05,.22,16),0xffd23a,l.k,[0,-.3,.002],null,.003);
   shA(new THREE.TorusGeometry(.06,.008,6,18),0xf2b820,l.k,[0,-.19,.002],[PI/2,0,0],0)}},
 {n:'Ballerines roses',p:90,c:0xffb7c9,s:0xe07a9a,b:(a)=>{[-1,1].forEach(q=>shA(new THREE.ConeGeometry(.012,.026,4),0xe0407a,a,[q*.013,.022,.095],[0,0,q*PI/2],0));
   shA(SPH(.007,8,6),0xe0407a,a,[0,.023,.096],null,0)}},
 {n:'Escarpins rouges',p:150,c:0xd8283c,s:0x2a1418,b:(a)=>{shA(new THREE.BoxGeometry(.018,.04,.018),0x2a1418,a,[0,-.05,-.034],null,.002);
   shA(new THREE.TorusGeometry(.04,.005,6,18),0xd9a441,a,[0,.012,-.004],[PI/2,0,0],0)}},
 {n:'Bottes d’équitation',p:200,c:0x2a2030,s:0x120e16,b:(a,s,l)=>{shA(new THREE.CylinderGeometry(.062,.05,.34,16),0x2a2030,l.k,[0,-.24,.002],null,.003);
   shA(new THREE.TorusGeometry(.062,.006,6,18),0xd9a441,l.k,[0,-.075,.002],[PI/2,0,0],0)}},
 {n:'Sandales d’été',p:70,c:'skin',s:0xb07a4a,b:(a)=>{[.02,.08].forEach(z=>shA(new THREE.TorusGeometry(.043,.007,6,18),0xb07a4a,a,[0,-.022,z],null,0));
   shA(new THREE.TorusGeometry(.041,.006,6,18),0xb07a4a,a,[0,.005,-.004],[PI/2,0,0],0);shA(SPH(.012,8,6),0xffd86a,a,[0,.02,.08],null,0)}},
 {n:'Bottines de cow-girl',p:180,c:0x8a5232,s:0x3a2416,b:(a,s,l)=>{shA(new THREE.CylinderGeometry(.056,.048,.14,16),0x8a5232,l.k,[0,-.35,.002],null,.003);
   shA(new THREE.IcosahedronGeometry(.016,0),0xffd23a,l.k,[s*.054,-.34,.002],null,0);shA(new THREE.BoxGeometry(.016,.03,.018),0x3a2416,a,[0,-.05,-.034],null,.002)}},
 {n:'Chaussons lapin',p:160,fx:1,c:0xfafafa,s:0xe8e0ea,b:(a)=>{[-1,1].forEach(q=>{const e=shA(SPH(1,10,8),0xfafafa,a,[q*.018,.05,.06],[-.5,0,q*.25],.002);e.scale.set(.012,.04,.008);
     const i=shA(SPH(1,8,6),0xffb7c9,a,[q*.018,.05,.067],[-.5,0,q*.25],0);i.scale.set(.006,.03,.004);shA(SPH(.006,8,6),0x1a1424,a,[q*.016,.022,.112],null,0)});
   shA(SPH(.008,8,6),0xff7aa8,a,[0,.008,.128],null,0)}},
 {n:'Baskets lumineuses',p:250,fx:1,c:0x2a2a40,s:0x7fd8ff,so:{defs:['GLOW']},b:(a)=>{[-1,1].forEach(q=>shA(new THREE.BoxGeometry(.004,.01,.1),0xff6ab0,a,[q*.041,-.025,.04],null,0,{defs:['GLOW']}));
   shA(new THREE.TorusGeometry(.043,.007,6,18),0x7fd8ff,a,[0,.018,-.008],[PI/2,0,0],0,{defs:['GLOW']})}},
 {n:'Bottes de fée',p:220,fx:1,c:0x8fd8a8,s:0x4a8a5a,b:(a,s,l)=>{shA(new THREE.ConeGeometry(.026,.08,10),0x8fd8a8,a,[0,-.012,.15],[PI/2-.5,0,0],.002);
   shA(SPH(.008,8,6),0xffd86a,a,[0,.026,.18],null,0);shA(new THREE.CylinderGeometry(.054,.048,.16,14),0x8fd8a8,l.k,[0,-.33,.002],null,.003);
   for(let k=0;k<6;k++){const an=k/6*TAU;shA(new THREE.ConeGeometry(.018,.05,4),0x4a8a5a,l.k,[Math.sin(an)*.056,-.23,Math.cos(an)*.056],[Math.cos(an)*.5,0,-Math.sin(an)*.5],0)}}},
 {n:'Après-ski à fourrure',p:170,c:0xc8a0e8,s:0x5a4a6a,b:(a,s,l)=>{shA(new THREE.CylinderGeometry(.06,.052,.18,16),0xc8a0e8,l.k,[0,-.32,.002],null,.003);
   for(let k=0;k<12;k++){const an=k/12*TAU;shA(new THREE.IcosahedronGeometry(.02,0),0xfaf6ff,l.k,[Math.sin(an)*.062,-.23,Math.cos(an)*.062],null,0)}}},
 {n:'Baskets de sport',p:100,c:0x3a6ad8,s:0xf4f4f4,b:(a)=>{[-1,1].forEach(q=>shA(new THREE.BoxGeometry(.004,.012,.07),0xf4f4f4,a,[q*.041,-.012,.045],[.25,0,0],0));
   for(let k=0;k<3;k++)shA(new THREE.BoxGeometry(.05,.006,.009),0xf4f4f4,a,[0,.017-k*.004,.012+k*.024],[-.3,0,0],0)}},
 {n:'Souliers de cristal',p:300,fx:1,c:0xcfeeff,o:{spec:.9,defs:['GLITTER']},s:0x9fd8ff,b:(a)=>{shA(new THREE.BoxGeometry(.016,.04,.016),0x9fd8ff,a,[0,-.05,-.034],null,.002,{spec:1,defs:['CRYSTAL']});
   shA(new THREE.OctahedronGeometry(.012,0),0xffffff,a,[0,.024,.09],null,0,{defs:['GLOW']})}},
];
function shoeMats(){const S_=SHOES[SHO.cur];if(!S_)return;const fm=S_.c==='skin'?skinM:Mt(S_.c,S_.o),sm=Mt(S_.s,S_.so);RG.foot.forEach(x=>x.material=fm);RG.sole.forEach(x=>x.material=sm)}
/* i = numéro dans SHOES, -1 = chaussures de la tenue */
function shoeSet(i){i=(i==null||!SHOES[i])?-1:+i;if(i===SHO.cur&&(i<0||SHO.objs.length)){if(i>=0)shoeMats();else shoeOutfit();return}
  freeObj(SHO.objs);SHO.objs=[];SHO.cur=i;if(i<0){shoeOutfit();return}shoeMats();legs.forEach(l=>{try{SHOES[i].b(l.a,l.s,l)}catch(e){console.warn('chaussures',e)}})}
function shoeOutfit(){const O=OUT[outfitIdx];if(!O)return;['foot','sole'].forEach(k=>{const m=regMat(O.r[k],outfitMain);RG[k].forEach(x=>x.material=m)})}
/* les tenues repeignent les pieds : on remet les chaussures choisies */
{const _ao=applyOutfit;applyOutfit=function(i,main){_ao(i,main);if(SHO.cur>=0)shoeMats()}}
/* applique peau + chaussures d'un look (SV.lo, look d'un copain, habitant) */
function lookX(L){skinSet(L&&L.sk!=null?L.sk:null);shoeSet(L&&L.sh!=null?L.sh:-1)}

/* ---- curseurs de couleur (teinte, intensité, clarté) ---- */
function hslUI(attr,hex){const h={};new THREE.Color(hex==null?0xffffff:hex).getHSL(h);const prev='#'+new THREE.Color(hex==null?0xffffff:hex).getHexString();
  const r=(p,lab,v,max,bg)=>`<label class="hslR"><span>${lab}</span><input type="range" min="0" max="${max}" value="${Math.round(v)}" data-hsl="${attr}" data-p="${p}" style="background:${bg}" aria-label="${lab}"></label>`;
  return `<div class="hslBox" data-box="${attr}"><span class="hslPrev" style="background:${prev}"></span><div class="hslRs">`+r('h','Teinte',h.h*360,360,'linear-gradient(90deg,#f33,#ff3,#3f3,#3ff,#33f,#f3f,#f33)')
    +r('s','Intensité',h.s*100,100,'linear-gradient(90deg,#9a9a9a,#e8338a)')+r('l','Clarté',h.l*100,100,'linear-gradient(90deg,#111,#888,#fff)')+'</div></div>'}
function hslRead(box){const v=p=>+(box.querySelector(`input[data-p="${p}"]`)||{}).value||0;return new THREE.Color().setHSL(v('h')/360,v('s')/100,v('l')/100).getHex()}
{const st=document.createElement('style');st.textContent='.hslBox{display:flex;gap:10px;align-items:center;margin:10px 0 4px}.hslPrev{flex:0 0 44px;height:44px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px var(--line,#ccc)}.hslRs{flex:1;display:flex;flex-direction:column;gap:6px}.hslR{display:flex;align-items:center;gap:8px;font-weight:700;font-size:13px}.hslR span{flex:0 0 66px}.hslR input{flex:1;-webkit-appearance:none;appearance:none;height:14px;border-radius:8px;outline:none;min-width:0}.hslR input::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;background:#fff;border:3px solid #33306a}.hslR input::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:#fff;border:3px solid #33306a}.shoeBar{display:flex;gap:8px;margin:10px 0}';document.head.appendChild(st)}
