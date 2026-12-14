'use strict';
/* ===== Quartier des Bâtisseurs (à l'ouest, de l'autre côté des rails) : 10 terrains vierges ;
   on achète un terrain puis on construit sa maison (taille, étages, pièces, murs, toit, porte, volets, extérieur) ===== */
const LOTS={list:[],street:-165,price:500};SV.lots=SV.lots||{};
/* AK : prix terrain + maison = prix des maisons toutes faites (petite 1 étage = Cabane 400, moyenne 2 étages = Maison 900, grande 2 étages ≈ Grande maison 2000,
   très grande 2 étages ≈ Tour du mage 3000, manoir 2 étages ≈ Palais 6000) ; étages en plus = +50 % / +100 % du prix de la taille */
const LOTOPT={size:[['Petite',8,6,250],['Moyenne',10,7,500],['Grande',12,8,1100],['Très grande',14,10,1700],['Manoir',18,12,3700]],fl:[['1 étage',1,0],['2 étages',2,.5],['3 étages',3,1]],rooms:[['1 pièce',1,0],['2 pièces',2,60],['3 pièces',3,120],['4 pièces',4,200]],
 wc:[0xfff3e0,0xf4c8c0,0xcfe0c9,0xc8d8f0,0xf6e6a0,0xe8e0f8],wt:[['Plâtre','plaster',0],['Brique','brick',100],['Bois','siding',60]],roof:[['Pignon','gable',0],['4 pans','hip',40],['Toit plat','flat',0]],
 rc:[0x7a3a2a,0x3a4a6a,0x4a7a4a,0x5a5a6a,0xb8642a],dc:[0x6b4a34,0xd23b4b,0x3a6ad8,0x2f9a5a,0xffd23a],shut:[null,0x2f7a5a,0x3a5a9a,0xd23b4b,0xffffff],
 fence:[['Haie','haie',0],['Clôture blanche','blanche',40]],tree:60,swing:80,bench:30};
/* lot classes: P = petit (15×14), M = moyen (22×20), G = grand (28×24) */
const LOTCL={P:{n:'Petit terrain',maxS:2,maxF:1,maxR:2,price:150},M:{n:'Terrain moyen',maxS:3,maxF:2,maxR:3,price:300},G:{n:'Grand terrain',maxS:4,maxF:2,maxR:3,price:500},/* v207 (AV15) */T:{n:'Très grand terrain',maxS:4,maxF:2,maxR:3,price:900}};
const lotCl=L=>LOTCL[L.sz||'P'];
const LOTDEF={size:1,fl:0,rooms:1,wc:0,wt:0,roof:0,rc:0,dc:1,shut:1,fence:0,tree:1,swing:0,bench:1};
const lotFlCost=c=>Math.round(LOTOPT.size[c.size][3]*LOTOPT.fl[c.fl][2]);
function lotCost(c){const O=LOTOPT;return O.size[c.size][3]+lotFlCost(c)+O.rooms[c.rooms][2]+O.wt[c.wt][2]+O.roof[c.roof][2]+O.fence[c.fence][2]+(c.tree?O.tree:0)+(c.swing?O.swing:0)+(c.bench?O.bench:0)}
/* v207 (AV15) : très grands terrains aux deux bouts de l'allée */occ(-199,121,-121,199);occ(-199,-199,-104,-131);occ(-196,-64,-133,64);occ(-133,28,-96,36);occ(-196,64,-133,122);occ(-196,-132,-133,-64);
/* ---------- the district: street, lamps, connection to the town across the rails ---------- */
{const g=G(S),cob=tm(0xf2e6cc,'cobble');
 const strip=(x0,z0,x1,z1,w)=>{const L_=Math.hypot(x1-x0,z1-z0),m=new THREE.Mesh(new THREE.PlaneGeometry(w,L_).rotateX(-PI/2),cob);wuv(m.geometry,.45);m.position.set((x0+x1)/2,.017,(z0+z1)/2);m.rotation.y=Math.atan2(x1-x0,z1-z0);m.receiveShadow=true;g.add(m)};
 strip(LOTS.street,-197,LOTS.street,197,6);/* v207 (AV15) : l'allée va jusqu'aux très grands terrains */strip(-165,32,-96,32,4);strip(-96,32,-70,18,4);strip(-70,18,-64,4,4);
 const lamp=(x,z)=>{const l=G(g,[x,0,z]);FM(CYL(.06,.09,3.2,8),PLAIN(0x2a2733),l,[0,1.6,0],null,.004);FM(rbox(.34,.4,.34,.05,1),PLAIN(0x2a2733),l,[0,3.35,0],null,.004);const gl=new THREE.Mesh(new THREE.BoxGeometry(.24,.3,.24),LIT(0xffe6a0));gl.position.y=3.35;l.add(gl);colCirc(x,z,.1)};
 for(let z=-126;z<=116;z+=18){lamp(LOTS.street+3.4,z+9);lamp(LOTS.street-3.4,z)}
 /* v207 (AV15) : lampadaires entre les très grands terrains (jamais devant une entrée) */[160,-165].forEach(z=>{lamp(LOTS.street+3.4,z);lamp(LOTS.street-3.4,z)});
 /* signposts at the start of the new sections */[[66,'Terrains moyens ↑'],[-66,'Grands terrains ↓'],[120,'Très grands terrains ↑'],[-130,'Très grands terrains ↓']].forEach(([z,t])=>{const sg=G(g,[LOTS.street+3.6,0,z],[0,-PI/2,0]);FM(CYL(.06,.07,2.2,8),WOOD(0x6b4a34),sg,[0,1.1,0],null,.003);[-1,1].forEach(k=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(2.2,.42),new THREE.MeshBasicMaterial({map:signTex(t,'#c8843a','#fff6ea',512,96)}));m.position.set(0,2,k*.03);if(k<0)m.rotation.y=PI;sg.add(m)});colCirc(LOTS.street+3.6,z,.1)})
 /* welcome arch */{const a=G(g,[LOTS.street+2,0,32],[0,PI/2,0]);[-2.4,2.4].forEach(x=>{W(.25,3.6,.25,WOOD(0x6b4a34),a,x,1.8,0,0,true);});W(5.2,.6,.2,WOOD(0x8a5a3a),a,0,3.6,0,0,true);
   [-1,1].forEach(k=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(4.8,.5),new THREE.MeshBasicMaterial({map:signTex('Quartier des Bâtisseurs','#c8843a','#fff6ea',768,80)}));m.position.set(0,3.6,k*.11);m.rotation.y=k>0?0:PI;a.add(m)});colCirc(LOTS.street+2,32-2.4,.15);colCirc(LOTS.street+2,32+2.4,.15)}}
/* ---------- the 10 lots ---------- */
function mkLot(z,side,sz,dm){const i=LOTS.list.length,dims=dm||{P:[15,14],M:[22,20],G:[28,24]}[sz],lw=dims[0],ld=dims[1],cx=LOTS.street+side*(6+ld/2),ry=side>0?-PI/2:PI/2;
  const P=G(S,[cx,0,z],[0,ry,0]);P.updateMatrixWorld(true);lotFrame(P,lw,ld,{});const L={i,P,cx,cz:z,ry,lw,ld,type:'lot'+i,house:null,deco:null,cols:[]};
  const sg=G(P,[-lw/2+1.2,0,ld/2-.6]);BX(.08,1.3,.08,0x6b4a34,sg,0,.65,0,0,false);L.sign=new THREE.Mesh(new THREE.PlaneGeometry(1.8,.5),new THREE.MeshBasicMaterial({map:signTex('Terrain à bâtir n°'+(i+1),'#fff6ea','#c8843a')}));L.sign.position.set(0,1.45,.05);sg.add(L.sign);
  L.sz=sz;L.price=LOTCL[sz].price;L.W2=(lx,lz)=>P.localToWorld(new V3(lx,0,lz));const sw=L.W2(-lw/2+1.2,ld/2-.6);L.signW=sw;colCirc(sw.x,sw.z,.1);
  /* vegetable bed (works once the house is built) */VILLAGE.beds.push({x:0,z:0,ry,P,lx:lw/2-2.6,lz:ld/2-2.8,home:'lot'+i});
  LOTS.list.push(L)}
/* the 10 original small lots (indices 0-9, saved games rely on them), then 4 medium lots (north) and 4 large lots (south) */
[-48,-24,0,24,48].forEach(z=>[1,-1].forEach(side=>mkLot(z,side,'P')));
[82,106].forEach(z=>[1,-1].forEach(side=>mkLot(z,side,'M')));
[-84,-114].forEach(z=>[1,-1].forEach(side=>mkLot(z,side,'G')));
/* v207 (AV15) : 8 très grands terrains (n° 19 à 26), 2 de chaque côté à chaque bout de l'allée. Côté est : deux fois un grand terrain ;
   côté ouest : le bord du monde (x -200) limite la profondeur à 28 m. */
[141,179].forEach(z=>{mkLot(z,1,'T',[36,36]);mkLot(z,-1,'T',[36,28])});
[-149,-182].forEach(z=>{mkLot(z,1,'T',[31,43]);mkLot(z,-1,'T',[31,28])});
/* v207 (AV15) : nom du lieu en haut à gauche sur les très grands terrains */if(typeof ZONEX!=='undefined')ZONEX.push((x,z)=>x>-200&&((x<-121&&z>=121)||(x<-104&&z<=-131))?'Quartier des Bâtisseurs':null);
/* terrains partagés entre joueurs (reseau.js remplit LREM depuis Firebase monde/maisons/t<numéro> = {u,n,cfg}) :
   le terrain d'un autre joueur montre sa maison chez tout le monde et ne peut pas être acheté */
const LREM={};
const lotOther=i=>{const o=LREM[i];return o&&o.u&&o.u!==(typeof NET!=='undefined'&&NET.uid)&&!SV.lots[i]?o:null};
function lotSign(L){const ot=lotOther(L.i);if(ot){L.sign.material.map=signTex(ot.cfg?'Chez '+ot.n:'Terrain de '+ot.n,'#eef4ff','#3346c8');L.sign.material.needsUpdate=true;return}const s=SV.lots[L.i];L.sign.material.map=signTex(s&&s.cfg?'Chez '+CHN():s?'Mon terrain : construis !':`${lotCl(L).n} n°${L.i+1} · ${L.price} pts`,s?'#e8ffe8':'#fff6ea',s?'#2f9a5a':'#c8843a');L.sign.material.needsUpdate=true}
/* ---------- build / rebuild the house of a lot ---------- */
function lotBuild(L,c){const keep=INS_DONE;INS_DONE=true;/* real meshes, so a house can be rebuilt */try{lotBuild_(L,c)}finally{INS_DONE=keep}}
function lotBuild_(L,c){lotClear(L);const O=LOTOPT,[,w,d]=O.size[c.size],fl=O.fl[c.fl][1];const bz=-L.ld/2+d/2+1.6;const g=G(L.P,[0,0,bz]);L.house=g;
  house(g,{w,d,fl,wc:O.wc[c.wc],wt:O.wt[c.wt][1],rc:O.rc[c.rc],roof:O.roof[c.roof][1],shut:O.shut[c.shut],dc:O.dc[c.dc],trim:0xffffff,box:c.size>0?2:0,chim:c.roof===0});
  L.P.updateMatrixWorld(true);const cw=L.W2(0,bz);colBox(cw.x,cw.z,w/2+.15,d/2+.15,L.ry);L.cols.push(COL[COL.length-1]);
  /* garden path */for(let z=bz+d/2+.6;z<L.ld/2-.3;z+=.8){const s=new THREE.Mesh(new THREE.CylinderGeometry(.32,.34,.06,10),tm(0xe0d8cc,'stone'));s.position.set(((z*7)%2)*.06,.04,z);L.P.add(s);(L.dec||(L.dec=[])).push(s)}
  /* exterior */const D=G(L.P);L.deco=D;const hw=L.lw/2-.3,hd=L.ld/2-.3;
  if(c.fence===0){[[0,-hd,L.lw-.6,.5],[-hw,0,.5,L.ld-.6],[hw,0,.5,L.ld-.6]].forEach(([x,z,a,b])=>W(a,.9,b,PLAIN(0x5aa45a),D,x,.45,z,0,false));[-1,1].forEach(s=>W(hw-1.2,.9,.5,PLAIN(0x5aa45a),D,s*(hw/2+.6),.45,hd,0,false))}
  else{const post=(x,z)=>W(.1,.85,.1,PLAIN(0xffffff),D,x,.42,z,0,false);for(let x=-hw;x<=hw+.01;x+=.7){post(x,-hd);if(Math.abs(x)>1.2)post(x,hd)}for(let z=-hd;z<=hd+.01;z+=.7){post(-hw,z);post(hw,z)}
    [[0,-hd,L.lw-.6,.06,0],[-hw,0,.06,L.ld-.6,0],[hw,0,.06,L.ld-.6,0]].forEach(([x,z,a,b])=>[.35,.7].forEach(y=>W(a,.06,b,PLAIN(0xffffff),D,x,y,z,0,false)));[-1,1].forEach(s=>[.35,.7].forEach(y=>W(hw-1.2,.06,.06,PLAIN(0xffffff),D,s*(hw/2+.6),y,hd,0,false)))}
  [[0,-hd,L.lw/2,.25],[-hw,0,.25,L.ld/2],[hw,0,.25,L.ld/2]].forEach(([x,z,a,b])=>{const v=L.W2(x,z);colBox(v.x,v.z,a,b,L.ry);L.cols.push(COL[COL.length-1])});
  if(c.tree){const t=G(D,[-L.lw/2+2.6,0,L.ld/2-3]);FM(CYL(.16,.24,1.6,8),tm(0x8a6a4a,'bark'),t,[0,.8,0],null,.004);FM(new THREE.IcosahedronGeometry(1.2,1),PLAIN(0x6fb36a),t,[0,2.3,0],null,.006);for(let k=0;k<7;k++)FM(SPH(.09,8,6),PLAIN(0xe2384a),t,[Math.cos(k*2.3)*1.05,1.9+(k%3)*.35,Math.sin(k*2.3)*1.05],null,0);
    const v=L.W2(-L.lw/2+2.6,L.ld/2-3);colCirc(v.x,v.z,.3);L.cols.push(COL[COL.length-1]);if(typeof CAMP!=='undefined')CAMP.trees.push({x:v.x,z:v.z,kind:0,lot:L.i})}
  if(c.bench){const b=G(D,[L.lw/2-1.6,0,bz+d/2+1.4],[0,-PI/2,0]);if(typeof bench==='function')bench(b);const v=L.W2(L.lw/2-1.6,bz+d/2+1.4);colBox(v.x,v.z,.35,.95,L.ry);L.cols.push(COL[COL.length-1])}
  if(c.swing){const s=G(D,[-L.lw/2+2.4,0,bz-.2],[0,PI/2,0]);[-1,1].forEach(k=>W(.12,2.4,.12,PLAIN(0xd23b4b),s,k*1,1.2,0,0,false));W(2.2,.12,.12,PLAIN(0xd23b4b),s,0,2.4,0,0,false);
    const sw=G(s,[0,2.35,0]);[-.25,.25].forEach(x=>W(.02,1.8,.02,PLAIN(0x9aa0b0),sw,x,-.9,0,0,false));W(.5,.06,.24,PLAIN(0x3a8ae0),sw,0,-1.8,0,0,false);const rec={sw,seat:-1.8,on:false,ang:0,amp:.7};(VILLAGE.swings||(VILLAGE.swings=[])).push(rec);L.swing=rec;VILLAGE.anim.push(t=>{if(L.swing===rec)sw.rotation.x=rec.on?rec.ang:Math.sin(t*1.7+L.i)*.3})}
  /* interior plan for the housing system */const sl=Math.min(4.4,d-2.2),st=fl>1?{x:-w/2+.75,zb:d/2-.9,zt:d/2-.9-sl,w:1.3}:null,st2=fl>2?{x:w/2-.75,zb:d/2-.9,zt:d/2-.9-sl,w:1.3}:null;const parts=[];
  /* AK : maison neuve (c.nw) = sans murs intérieurs : on les fait soi-même avec « Travaux de la maison » ; les anciennes gardent leurs pièces */
  if(!c.nw){if(c.rooms>=1){parts.push([0,'z',w*.14,-d/2,d/2,[d/2-1.4]])}if(c.rooms>=2){parts.push([0,'x',-.4,w*.14,w/2,[w*.33]])}if(c.rooms>=3){parts.push([0,'x',-.4,-w/2+1.7,w*.14,[-w*.2]])}
  if(fl>1)parts.push([1,'x',-.6,-w/2+1.7,fl>2?w/2-1.7:w/2,[w*.18]]);if(fl>2)parts.push([2,'z',0,-d/2,d/2-(sl+1.2),[-d/4]])}
  PLANS[L.type]={w,d,fl,fc:0xc8935a,wc:[O.wc[c.wc],0xfff3e0,0xe8f0ff],st,sts:st2?[st,st2]:null,parts};
  let h=VILLAGE.houses.find(q=>q.type===L.type);const door=L.W2(0,bz+d/2+1.1);
  if(!h){h={type:L.type,P:L.P,ry:L.ry,door,doorRot:L.ry,price:0,name:'Ma maison (terrain '+(L.i+1)+')',id:VILLAGE.houses.length,sign:L.sign,lot:L.i};VILLAGE.houses.push(h)}
  else{h.door=door;if(h.room){const area=h.room.area;h.room.g.parent&&h.room.g.parent.remove(h.room.g);for(let k=COL.length-1;k>=0;k--)if(COL[k].area===area)COL.splice(k,1);h.room=null}}
  h.name=L.foreign?'Maison de '+L.foreign+' (terrain '+(L.i+1)+')':'Ma maison (terrain '+(L.i+1)+')';
  if(!L.foreign&&!SV.own.H.includes(L.type))SV.own.H.push(L.type)}
function lotClear(L){/* v195 (AV23) : freeObj libère la mémoire (avant : chaque essai dans « Modifier ma maison » gardait l'ancienne maison en mémoire) */if(L.house){freeObj(L.house);L.house=null}if(L.deco){freeObj(L.deco);L.deco=null}if((L.dec||[]).length)freeObj(L.dec);L.dec=[];L.cols.forEach(c=>{const k=COL.indexOf(c);if(k>=0)COL.splice(k,1)});L.cols=[];
  if(L.swing){const k=VILLAGE.swings.indexOf(L.swing);if(k>=0)VILLAGE.swings.splice(k,1);L.swing=null}if(typeof CAMP!=='undefined')CAMP.trees=CAMP.trees.filter(t=>t.lot!==L.i)}
/* rebuild the saved houses */
LOTS.list.forEach(L=>{const s=SV.lots[L.i];if(s&&s.cfg)try{lotBuild(L,s.cfg)}catch(e){console.warn('lot',e)}lotSign(L)});
/* ---------- the builder panel ---------- */
{const d=document.createElement('div');d.id='lotUI';d.hidden=true;d.innerHTML='<div class="lin"><header><h3 id="lotT">Construire ma maison</h3><button class="x" id="lotX">Annuler</button></header><div id="lotB"></div><footer><span id="lotC"></span><button id="lotOk">Construire</button></footer></div>';$('stage').appendChild(d);
 const st=document.createElement('style');st.textContent='#lotUI{position:absolute;left:0;right:0;bottom:0;z-index:58;padding:0 max(8px,env(safe-area-inset-left,0px)) env(safe-area-inset-bottom,0px)}#lotUI[hidden]{display:none!important}#lotUI .lin{background:#fff;border-radius:22px 22px 0 0;box-shadow:0 -8px 30px rgba(31,26,43,.25);max-width:720px;margin:0 auto;padding:12px 14px;max-height:52vh;display:flex;flex-direction:column}'
  +'#lotUI header,#lotUI footer{display:flex;align-items:center;justify-content:space-between;gap:8px}#lotUI h3{margin:0;font-size:18px}#lotB{overflow:auto;flex:1;margin:8px 0}#lotB .row{margin:0 0 10px}#lotB .row b{display:block;font-size:13px;color:#6a6480;margin:0 0 5px}#lotB .ch{display:flex;flex-wrap:wrap;gap:6px}'
  +'#lotB button{font:inherit;font-weight:700;font-size:14px;border:2px solid #e4e0ee;background:#fff;border-radius:12px;min-height:38px;padding:0 11px;cursor:pointer;color:#1f1a2b}#lotB button[aria-pressed="true"]{border-color:#3346c8;background:#eef0ff}#lotB button.sw{width:38px;padding:0}#lotB button.sw i{display:block;width:22px;height:22px;border-radius:50%;margin:auto;border:1px solid rgba(0,0,0,.15)}'
  +'#lotOk{font:inherit;font-weight:800;border:0;border-radius:14px;min-height:46px;padding:0 18px;background:#3346c8;color:#fff;cursor:pointer}#lotOk:disabled{opacity:.45}#lotC{font-weight:800}';document.head.appendChild(st)}
const LUI={L:null,c:null,old:null};
function lotFix(L,c){const k=lotCl(L);c.size=Math.min(c.size,k.maxS);c.fl=Math.min(c.fl,k.maxF);if(c.fl>1&&c.size<2)c.fl=1;c.rooms=Math.min(c.rooms,k.maxR);return c}
function lotOpen(L){const s=SV.lots[L.i]||{};LUI.L=L;LUI.old=s.cfg?Object.assign({},s.cfg):null;LUI.c=lotFix(L,Object.assign({},LOTDEF,s.cfg||{nw:1,rooms:0}));$('lotT').textContent=(s.cfg?'Modifier':'Construire')+' ma maison · terrain '+(L.i+1);lotRender();lotBuild(L,LUI.c);$('lotUI').hidden=false;
  const v=L.W2(0,L.ld/2+3);pl.position.set(v.x,0,v.z);yaw=L.ry+PI;cy=L.ry;cd=Math.max(cd,13);cp=.42}
function lotRender(){const c=LUI.c,O=LOTOPT,hex=n=>'#'+new THREE.Color(n).getHexString();
  const row=(t,key,arr,lab=a=>a[0])=>`<div class="row"><b>${t}</b><div class="ch">${arr.map((a,i)=>`<button data-k="${key}" data-v="${i}" aria-pressed="${c[key]===i}">${esc(lab(a))}</button>`).join('')}</div></div>`;
  const sw=(t,key,arr)=>`<div class="row"><b>${t}</b><div class="ch">${arr.map((a,i)=>`<button class="sw" data-k="${key}" data-v="${i}" aria-pressed="${c[key]===i}" aria-label="couleur ${i+1}"><i style="background:${a==null?'repeating-linear-gradient(45deg,#fff 0 4px,#ddd 4px 8px)':hex(a)}"></i></button>`).join('')}</div></div>`;
  const tg=(t,key,p)=>`<button data-t="${key}" aria-pressed="${!!c[key]}">${t} · ${p} pts</button>`;
  const K=lotCl(LUI.L),cut=(arr,n)=>arr.slice(0,n+1);
  $('lotB').innerHTML=`<p style="font-size:12.5px;color:#6a6480;margin:0 0 8px">${K.n} : maisons jusqu’à « ${O.size[K.maxS][0]} »${K.maxF>1?', 3 étages possibles à partir de la taille « Grande »':''}.</p>`+row('Taille','size',cut(O.size,K.maxS),a=>a[0]+' ('+a[1]+'×'+a[2]+' m) · '+a[3]+' pts')+row('Étages','fl',cut(O.fl,K.maxF),a=>a[0]+(a[2]?' · +'+Math.round(O.size[c.size][3]*a[2]):''))+(c.nw?'':row('Pièces en bas','rooms',cut(O.rooms,K.maxR),a=>a[0]))+row('Murs','wt',O.wt,a=>a[0]+(a[2]?' · +'+a[2]:''))+sw('Couleur des murs','wc',O.wc)
    +row('Toit','roof',O.roof,a=>a[0])+sw('Couleur du toit','rc',O.rc)+sw('Porte','dc',O.dc)+sw('Volets','shut',O.shut)+row('Clôture','fence',O.fence,a=>a[0])
    +`<div class="row"><b>Extérieur</b><div class="ch">${tg('Arbre fruitier','tree',O.tree)}${tg('Balançoire','swing',O.swing)}${tg('Banc','bench',O.bench)}</div></div><p style="font-size:12.5px;color:#6a6480;margin:0">L’intérieur est une grande pièce sans murs : fais tes pièces avec « Travaux de la maison ». Le potager du terrain s’active dès que ta maison est construite.</p>`;
  const tot=lotCost(c),old=LUI.old?lotCost(LUI.old):0,pay=Math.max(0,tot-old);$('lotC').textContent=LUI.old?(pay?`À payer : ${pay} pts`:'Modification gratuite'):`Total : ${tot} pts`;$('lotOk').textContent=LUI.old?'Valider':'Construire';$('lotOk').disabled=!CHEATON()&&SV.pts<pay}
$('lotB').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k){LUI.c[b.dataset.k]=+b.dataset.v;if(b.dataset.k==='fl'&&LUI.c.fl>1&&LUI.c.size<2){LUI.c.size=2;toast('3 étages : taille « Grande » minimum')}if(b.dataset.k==='size'&&LUI.c.size<2&&LUI.c.fl>1)LUI.c.fl=1}else if(b.dataset.t)LUI.c[b.dataset.t]=LUI.c[b.dataset.t]?0:1;lotFix(LUI.L,LUI.c);lotRender();lotBuild(LUI.L,LUI.c)});
$('lotX').addEventListener('click',()=>{const L=LUI.L;if(!L)return;if(LUI.old)lotBuild(L,LUI.old);else{lotClear(L);const i=SV.own.H.indexOf(L.type);if(i>=0)SV.own.H.splice(i,1);const k=VILLAGE.houses.findIndex(q=>q.type===L.type);/* keep the entry (ids are positions) but hide the door */if(k>=0)VILLAGE.houses[k].door=new V3(1e5,0,1e5)}$('lotUI').hidden=true;LUI.L=null});
$('lotOk').addEventListener('click',()=>{const L=LUI.L;if(!L)return;const tot=lotCost(LUI.c),pay=Math.max(0,tot-(LUI.old?lotCost(LUI.old):0));if(!CHEATON()&&SV.pts<pay){toast('Pas assez de points');return}if(pay)addPts(-pay);
  {const s0=SV.lots[L.i]||{};/* AK : ce qui a été payé (rendu à la revente) */if(s0.hp==null)s0.hp=LUI.old?lotCost(LUI.old):0;s0.hp+=pay;s0.cfg=Object.assign({},LUI.c);SV.lots[L.i]=s0}save();lotSign(L);if(typeof refreshSigns==='function')refreshSigns();$('lotUI').hidden=true;LUI.L=null;const v=L.W2(0,0);PA.burst(v.x,3,v.z,90,4,{c:()=>hueC(Math.random()),s:.12,life:1.4,h:2});
  toast('Ta maison est construite ! Entre par la porte pour la décorer.')});
CTXP.push(()=>{if(AREA!=='out'||FRIDE.on||LUI.L)return [];const x=pl.position.x,z=pl.position.z;for(const L of LOTS.list){const lx=L.P.worldToLocal(new V3(x,0,z));if(Math.abs(lx.x)>L.lw/2+1.2||Math.abs(lx.z)>L.ld/2+1.6)continue;const s=SV.lots[L.i];
    if(!s){if(lotOther(L.i))return [];if(Math.hypot(x-L.signW.x,z-L.signW.z)<2.6)return [{label:`Acheter le ${lotCl(L).n.toLowerCase()} n°${L.i+1} (${L.price} pts)`,prio:8,fn:()=>{if(!CHEATON()&&SV.pts<L.price){toast('Il faut '+L.price+' points pour ce terrain');return}if(!propOk())return;addPts(-L.price);SV.lots[L.i]={lp:L.price};save();lotSign(L);toast('Le terrain est à toi ! Touche « Construire ma maison ».')}}];return []}
    return [{label:s.cfg?'Modifier ma maison':'Construire ma maison',prio:s.cfg?3:8,fn:()=>lotOpen(L)}]}return []});
/* un terrain partagé a changé (reseau.js) : on construit (ou retire) la maison de l'autre joueur ; pas pendant qu'on est dedans */
/* v196 (AV8) : 2 maisons ou terrains au plus par joueur (maison du village, appartement ou terrain : un terrain avec sa maison compte pour 1). Ceux qu'on avait déjà sont gardés. */
const PROPMAX=2;function propCount(){const lt=new Set(LOTS.list.map(L=>L.type));return (SV.own.H||[]).filter(t=>!lt.has(t)).length+Object.keys(SV.lots||{}).filter(i=>SV.lots[i]).length}
function propOk(){if(propCount()<PROPMAX)return true;toast('Tu as déjà '+PROPMAX+' maisons ou terrains (c’est le maximum) : vends-en un pour en acheter un autre.');return false}
{const _bh=buyHouse;buyHouse=function(h){if(h&&!ownsHouse(h.type)&&!hOther(h.type)&&!propOk())return;return _bh.apply(this,arguments)}}
function lotRemote(i,v){if(v)LREM[i]=v;else delete LREM[i];const L=LOTS.list[i];if(!L||SV.lots[i]||LUI.L===L)return;const ot=lotOther(i),cs=ot&&ot.cfg||null,nm=ot?ot.n:null;
  if(inRoom&&inRoom.h&&inRoom.h.type===L.type){clearTimeout(L.remT);L.remT=setTimeout(()=>lotRemote(i,LREM[i]),3000);return}
  if(cs!==(L.remCfg||null)||nm!==(L.foreign||null)){L.remCfg=cs;
    if(cs){let c=null;try{c=JSON.parse(cs)}catch(e){}if(c){L.foreign=nm;try{lotBuild(L,lotFix(L,Object.assign({},LOTDEF,c)))}catch(e){console.warn('terrain',e)}}}
    else if(L.foreign!=null){lotClear(L);L.foreign=null;const h=VILLAGE.houses.find(q=>q.type===L.type);if(h){if(h.room&&typeof hReset==='function')hReset(h);h.door=new V3(1e5,0,1e5)}}
    if(!cs)L.foreign=null}
  lotSign(L)}
