'use strict';
/* ===== Quartier des Bâtisseurs (à l'ouest, de l'autre côté des rails) : 10 terrains vierges ;
   on achète un terrain puis on construit sa maison (taille, étages, pièces, murs, toit, porte, volets, extérieur) ===== */
const LOTS={list:[],street:-165,price:500};SV.lots=SV.lots||{};
/* AK : prix terrain + maison = prix des maisons toutes faites (petite 1 étage = Cabane 400, moyenne 2 étages = Maison 900, grande 2 étages ≈ Grande maison 2000,
   très grande 2 étages ≈ Tour du mage 3000, manoir 2 étages ≈ Palais 6000) ; étages en plus = +50 % / +100 % du prix de la taille */
const LOTOPT={size:[['Petite',8,6,250],['Moyenne',10,7,500],['Grande',12,8,1100],['Très grande',14,10,1700],['Manoir',18,12,3700]],fl:[['1 étage',1,0],['2 étages',2,.5],['3 étages',3,1]],rooms:[['1 pièce',1,0],['2 pièces',2,60],['3 pièces',3,120],['4 pièces',4,200]],
 wc:[0xfff3e0,0xf4c8c0,0xcfe0c9,0xc8d8f0,0xf6e6a0,0xe8e0f8],wt:[['Plâtre','plaster',0],['Brique','brick',100],['Bois','siding',60]],roof:[['Pignon','gable',0],['4 pans','hip',40],['Toit plat','flat',0]],
 rc:[0x7a3a2a,0x3a4a6a,0x4a7a4a,0x5a5a6a,0xb8642a],dc:[0x6b4a34,0xd23b4b,0x3a6ad8,0x2f9a5a,0xffd23a],shut:[null,0x2f7a5a,0x3a5a9a,0xd23b4b,0xffffff],
 fence:[['Haie','haie',0],/* v208 (AV25) : plus de 2e clôture blanche (le terrain en a déjà une) */['Aucune','aucune',0]],tree:60,swing:80,bench:30,
 /* v208 (AV25/AV13) */col:120,ver:250,pool:400,/* v210 (BB5) : tailles de véranda (1 = moyenne, l'ancienne) [nom,largeur,profondeur,prix] */verS:{2:['Petite',2.6,3.5,180],1:['Moyenne',3.4,5,250],3:['Grande',4.6,7,350]}};
LOTOPT.wt.push(['Pierre','stone',150],['Planches','planks',60]);
/* lot classes: P = petit (15×14), M = moyen (22×20), G = grand (28×24) */
const LOTCL={P:{n:'Petit terrain',maxS:2,maxF:2,maxR:2,price:150},M:{n:'Terrain moyen',maxS:3,maxF:2,maxR:3,price:300},G:{n:'Grand terrain',maxS:4,maxF:2,maxR:3,price:500},/* v207 (AV15) */T:{n:'Très grand terrain',maxS:4,maxF:2,maxR:3,price:900}};
const lotCl=L=>LOTCL[L.sz||'P'];
const LOTDEF={size:1,fl:0,rooms:1,wc:0,wt:0,roof:0,rc:0,dc:1,shut:1,fence:0,tree:1,swing:0,bench:1};
const lotFlCost=c=>Math.round(LOTOPT.size[c.size][3]*LOTOPT.fl[c.fl][2]);
function lotCost(c){const O=LOTOPT;const ex=(c.tree?O.tree:0)+(c.swing?O.swing:0)+(c.bench?O.bench:0)+(c.pool?O.pool:0);if(c.sty&&LSTY[c.sty])return LSTY[c.sty][2]+ex;return (c.col?O.col:0)+(c.ver?(O.verS[c.ver]||O.verS[1])[3]:0)+(c.pool?O.pool:0)+O.size[c.size][3]+lotFlCost(c)+O.rooms[c.rooms][2]+O.wt[c.wt][2]+O.roof[c.roof][2]+O.fence[c.fence][2]+(c.tree?O.tree:0)+(c.swing?O.swing:0)+(c.bench?O.bench:0)}
/* v207 (AV15) : très grands terrains aux deux bouts de l'allée */occ(-199,121,-121,199);occ(-199,-199,-104,-131);occ(-196,-64,-133,64);occ(-133,32,-96,40);occ(-196,64,-133,122);occ(-196,-132,-133,-64);
const LSTRIP=[];
/* ---------- the district: street, lamps, connection to the town across the rails ---------- */
{const g=G(S),cob=tm(0xf2e6cc,'cobble');
 const strip=(x0,z0,x1,z1,w)=>{const L_=Math.hypot(x1-x0,z1-z0),m=new THREE.Mesh(new THREE.PlaneGeometry(w,L_).rotateX(-PI/2),cob);wuv(m.geometry,.45);m.position.set((x0+x1)/2,.017,(z0+z1)/2);m.rotation.y=Math.atan2(x1-x0,z1-z0);m.receiveShadow=true;g.add(m)};
 strip(LOTS.street,-197,LOTS.street,197,6);/* v207 (AV15) : l'allée va jusqu'aux très grands terrains *//* v208 (AV2) : chemin d'accès bien centré entre les terrains (z 36) et virages arrondis (disques aux coudes) */LSTRIP.push([-165,36,-96,36,4],[-96,36,-70,18,4],[-70,18,-64,4,4]);strip(LOTS.street+3,36,-96,36,4);/* v210 (BB4) : commence au bord de l'allée (plus de chemins superposés sous l'arche) */strip(-96,36,-70,18,4);strip(-70,18,-64,4,4);[[-96,36],[-70,18],[-64,4]].forEach(([x,z])=>{const m=new THREE.Mesh(new THREE.CircleGeometry(2,24).rotateX(-PI/2),cob);wuv(m.geometry,.45);m.position.set(x,.024,z);g.add(m)});
 const lamp=(x,z)=>{const l=G(g,[x,0,z]);FM(CYL(.06,.09,3.2,8),PLAIN(0x2a2733),l,[0,1.6,0],null,.004);FM(rbox(.34,.4,.34,.05,1),PLAIN(0x2a2733),l,[0,3.35,0],null,.004);const gl=new THREE.Mesh(new THREE.BoxGeometry(.24,.3,.24),LIT(0xffe6a0));gl.position.y=3.35;l.add(gl);colCirc(x,z,.1)};
 for(let z=-126;z<=116;z+=18){lamp(LOTS.street+3.4,z+9);lamp(LOTS.street-3.4,z)}
 /* v207 (AV15) : lampadaires entre les très grands terrains (jamais devant une entrée) */[160,-165].forEach(z=>{lamp(LOTS.street+3.4,z);lamp(LOTS.street-3.4,z)});
 /* signposts at the start of the new sections */[[66,'Terrains moyens ↑'],[-66,'Grands terrains ↓'],[120,'Très grands terrains ↑'],[-130,'Très grands terrains ↓']].forEach(([z,t])=>{const sg=G(g,[LOTS.street+3.6,0,z],[0,-PI/2,0]);FM(CYL(.06,.07,2.2,8),WOOD(0x6b4a34),sg,[0,1.1,0],null,.003);[-1,1].forEach(k=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(2.2,.42),new THREE.MeshBasicMaterial({map:signTex(t,'#c8843a','#fff6ea',512,96)}));m.position.set(0,2,k*.03);if(k<0)m.rotation.y=PI;sg.add(m)});colCirc(LOTS.street+3.6,z,.1)})
 /* welcome arch */{const a=G(g,[LOTS.street+2,0,36],[0,PI/2,0]);[-2.4,2.4].forEach(x=>{W(.25,3.6,.25,WOOD(0x6b4a34),a,x,1.8,0,0,true);});W(5.2,.6,.2,WOOD(0x8a5a3a),a,0,3.6,0,0,true);
   [-1,1].forEach(k=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(4.8,.5),new THREE.MeshBasicMaterial({map:signTex('Quartier des Bâtisseurs','#c8843a','#fff6ea',768,80)}));m.position.set(0,3.6,k*.11);m.rotation.y=k>0?0:PI;a.add(m)});colCirc(LOTS.street+2,36-2.4,.15);colCirc(LOTS.street+2,36+2.4,.15)}}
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
  else if(c.fence===99){const post=(x,z)=>W(.1,.85,.1,PLAIN(0xffffff),D,x,.42,z,0,false);for(let x=-hw;x<=hw+.01;x+=.7){post(x,-hd);if(Math.abs(x)>1.2)post(x,hd)}for(let z=-hd;z<=hd+.01;z+=.7){post(-hw,z);post(hw,z)}
    [[0,-hd,L.lw-.6,.06,0],[-hw,0,.06,L.ld-.6,0],[hw,0,.06,L.ld-.6,0]].forEach(([x,z,a,b])=>[.35,.7].forEach(y=>W(a,.06,b,PLAIN(0xffffff),D,x,y,z,0,false)));[-1,1].forEach(s=>[.35,.7].forEach(y=>W(hw-1.2,.06,.06,PLAIN(0xffffff),D,s*(hw/2+.6),y,hd,0,false)))}
  if(c.fence===0)[[0,-hd,L.lw/2,.25],[-hw,0,.25,L.ld/2],[hw,0,.25,L.ld/2]].forEach(([x,z,a,b])=>{const v=L.W2(x,z);colBox(v.x,v.z,a,b,L.ry);L.cols.push(COL[COL.length-1])});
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
/* ===== v208 : AV24 tous les types de maisons du jeu, AV12 palais (petit, moyen, grand), AV22 cabanes perchées à 2 et 3 étages,
   AV25 colonnes et véranda, AV13 piscine du jardin (on y nage et plonge : maison2.js). c.sty = numéro dans LSTY (0 = sur mesure ; on ajoute à la FIN). ===== */
const LSTY=[['Sur mesure',null,0],['Cabane','cabane',400],['Maison','maison',900],['Maison à colombages','colombage',1300],['Moulin','moulin',1400],['Chalet','chalet',1600],
  ['Cabane perchée','arbre',1200],['Grande cabane perchée (2 étages)','arbre2',1900],['Cabane perchée géante (3 étages)','arbre3',2700],['Ferme','ferme',1800],['Grande maison','grande',2000],
  ['Villa','villa',2600],['Tour du mage','tour',3000],['Petit palais','palais1',3500],['Palais moyen','palais2',6000],['Grand palais','palais3',9000]];
const lotStyOk=(L,k)=>{const t=LSTY[k]&&LSTY[k][1],b=t&&BLD[t];if(!t)return false;if(!b)return true;/* chargé plus tard (gare.js) */return b.lw<=L.lw+.6&&b.ld<=L.ld+.6};
/* palais : corps en pierre claire, colonnes, fronton ; moyen : 2 tours ; grand : 4 tours et un dôme doré */
function palB(n){const w=[12,16,20][n],d=[8,10,12][n],fl=n===2?3:2;return {lw:w+8,ld:d+8,bd:d,b(g){const gold=SHINY(0xd9a441),wh=tm(0xfbf6ea,'plaster'),stn=tm(0xe8e0d0,'stone');
  const r=house(g,{w,d,fl,wc:0xf6eedc,wt:'stone',rc:0x3a4a8a,roof:'hip',rh:2.2,shut:null,trim:0xffffff,dc:0x7a2a3a,box:0});
  const H=.45+fl*2.8,pz=d/2+1.6;W(w*.5,.3,3.4,stn,g,0,.15,d/2+1.5,0,true,.7);for(let i=0;i<6;i++){const x=[-3,-2,-1,1,2,3][i]*w*.5/6;FM(CYL(.22,.26,H-.3,14),wh,g,[x,(H-.3)/2+.3,pz+.4],null,.004);FM(rbox(.6,.18,.6,.04,1),wh,g,[x,H-.05,pz+.4],null,0)}
  W(w*.5+.6,.35,3.6,wh,g,0,H+.15,d/2+1.4,0,true,.6);{const sh=new THREE.Shape();sh.moveTo(-w*.25-.3,0);sh.lineTo(w*.25+.3,0);sh.lineTo(0,1.4);sh.closePath();const m=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:3.4,bevelEnabled:false}),wh);m.position.set(0,H+.32,d/2-.3);g.add(m);FM(SPH(.35,12,10),gold,g,[0,H+1.2,pz+1.9],null,0)}
  const col=[[0,0,w/2+.2,d/2+.2]];for(let i=0;i<6;i++)col.push([[-3,-2,-1,1,2,3][i]*w*.5/6,pz+.4,.25,.25]);
  const tower=(x,z,rt,ht)=>{const t=new THREE.Mesh(wuv(new THREE.CylinderGeometry(rt,rt*1.1,ht,18),.5),stn);t.position.set(x,ht/2,z);t.castShadow=true;g.add(t);const c=new THREE.Mesh(wuv(new THREE.ConeGeometry(rt*1.35,rt*2.4,18),1),tm(0x3a4a8a,'shingle'));c.position.set(x,ht+rt*1.2,z);g.add(c);FM(SPH(.18,10,8),gold,g,[x,ht+rt*2.45,z],null,0);
    for(let k=0;k<3;k++)win(g,x+Math.sin(.6)*(rt+.02),2.4+k*2.6,z+Math.cos(.6)*(rt+.02),.6,{trim:0xffffff});col.push([x,z,rt,rt])};
  if(n>=1)[-1,1].forEach(s=>tower(s*(w/2+.6),d/2-.6,1.5,H+2.5));if(n>=2){[-1,1].forEach(s=>tower(s*(w/2+.6),-d/2+.6,1.5,H+2.5));const dm=new THREE.Mesh(new THREE.SphereGeometry(2.6,24,14,0,TAU,0,PI/2),gold);dm.position.set(0,r.top+r.rh-.4,0);g.add(dm);FM(CYL(.08,.08,1.6,8),gold,g,[0,r.top+r.rh+2.9,0],null,0)}
  return {col,door:d/2}}}}
BLD.palais1=palB(0);BLD.palais2=palB(1);BLD.palais3=palB(2);
/* cabanes perchées à plusieurs étages */
function treeB(fl){return {lw:14,ld:14,bd:5,b(g){const tk=new THREE.Mesh(wuv(new THREE.CylinderGeometry(1,1.5,6.2+fl*2.4,14),.8),tm(0x8a6a4a,'bark'));tk.position.y=(6.2+fl*2.4)/2;tk.castShadow=true;g.add(tk);
  for(let i=0;i<6;i++){const a=i/6*TAU;const r=new THREE.Mesh(new THREE.ConeGeometry(.4,1.8,6),tm(0x7a5a3a,'bark'));r.position.set(Math.cos(a)*1.4,.5,Math.sin(a)*1.4);r.rotation.set(Math.sin(a)*.7,0,-Math.cos(a)*.7);g.add(r)}
  W(7,.24,6.4,tm(0x9a6a3a,'planks'),g,0,4.7,0,0,true,.8);for(let i=0;i<26;i++){const a=i/26*TAU;BX(.07,.75,.07,0x6b4a34,g,Math.cos(a)*3.3,5.15,Math.sin(a)*3,0,false)}
  const cb=G(g,[0,4.82,-.3]);const r=house(cb,{w:4.6,d:3.6,fl,wc:0xc8935a,wt:'siding',rc:0x5a8a3a,rh:1.4,shut:0xd23b4b,box:0});
  for(let k=0;k<5;k++){const f=new THREE.Mesh(new THREE.IcosahedronGeometry(3-k*.3,1),vm(k%2?0x6fb36a:0x86c46c));f.position.set(Math.cos(k*1.7)*2,4.9+r.top+r.rh+k*.7,Math.sin(k*1.7)*2-.4);f.castShadow=true;g.add(f)}
  const lad=G(g,[2.4,0,3.4],[0,-.5,0]);[-.3,.3].forEach(x=>W(.08,4.9,.08,WOOD(0x6b4a34),lad,x,2.45,0,0,false));for(let i=0;i<10;i++)W(.6,.06,.07,WOOD(0x6b4a34),lad,0,.35+i*.46,0,0,false);
  return {col:[[0,0,1.5,1.5]],door:3.4}}}}
BLD.arbre2=treeB(2);BLD.arbre3=treeB(3);
PLANS.arbre2={w:8,d:7,fl:2,fc:0xa8733a,wc:[0xe8f0d0,0xf4e6c8],st:{x:-3.25,zb:2.6,zt:-1.6,w:1.2},parts:[]};
PLANS.arbre3={w:8,d:7,fl:3,fc:0xa8733a,wc:[0xe8f0d0,0xf4e6c8,0xfff0e0],sts:[{x:-3.25,zb:2.6,zt:-1.6,w:1.2},{x:3.25,zb:2.6,zt:-1.6,w:1.2}],parts:[]};
PLANS.palais1={w:14,d:10,fl:2,H:3.4,fc:0xe8dccb,wc:[0xfff6e0,0xf8eef8],st:{x:0,zb:3.4,zt:-1.2,w:2},parts:[[0,'z',-3.6,-5,5,[2.5]],[0,'z',3.6,-5,5,[2.5]],[1,'z',-3.6,-5,5,[0]],[1,'z',3.6,-5,5,[0]]]};
PLANS.palais2={w:18,d:12,fl:2,H:3.6,fc:0xe8dccb,wc:[0xfff6e0,0xf8eef8],st:{x:0,zb:4,zt:-.8,w:2.4},parts:[[0,'z',-4.5,-6,6,[3,-3]],[0,'z',4.5,-6,6,[3,-3]],[1,'z',-4.5,-6,6,[0]],[1,'z',4.5,-6,6,[0]]]};
PLANS.palais3={w:22,d:14,fl:3,H:3.6,fc:0xe8dccb,wc:[0xfff6e0,0xf8eef8,0xf0f4ff],sts:[{x:-2,zb:5,zt:.2,w:2.2},{x:2,zb:5,zt:.2,w:2.2}],parts:[[0,'z',-6,-7,7,[3,-3]],[0,'z',6,-7,7,[3,-3]],[1,'z',-6,-7,7,[0]],[1,'z',6,-7,7,[0]],[2,'z',-6,-7,7,[0]],[2,'z',6,-7,7,[0]]]};
/* largeur et profondeur du bâtiment (pour placer piscine, véranda, banc) */
function lotHD(L,c){if(c.sty&&LSTY[c.sty]){const b=BLD[LSTY[c.sty][1]];if(!b)return null;const w=Math.min(L.lw-1,b.lw-5),d=b.bd;return {w,d,bz:-L.ld/2+d/2+1.3}}const [,w,d]=LOTOPT.size[c.size];return {w,d,bz:-L.ld/2+d/2+1.6}}
/* piscine : côté droit de la maison si la place suffit, sinon devant à droite (rectangle local [x0,x1,z0,z1]) */
function lotPoolRect(L,c){const H=lotHD(L,c);if(!H)return null;const hw=L.lw/2-.6,sx0=H.w/2+.8;if(hw-sx0>=2.6)return [sx0,Math.min(hw,sx0+4),H.bz-Math.min(H.d,7)/2,H.bz+Math.min(H.d,7)/2];
  const z0=H.bz+H.d/2+(c.col&&!c.sty?3.4:1),z1=L.ld/2-1.2;if(z1-z0>=3&&hw-1.6>=3.6)return [1.6,Math.min(hw-2.4,1.6+4),z0,Math.min(z1,z0+6)];return null}
const lotVerW=(L,c)=>{if(c.sty)return 0;const H=lotHD(L,c),sp=(L.lw/2-.6)-H.w/2;return sp>=2.4?Math.min((LOTOPT.verS[c.ver]||LOTOPT.verS[1])[1],sp-.4):0};
/* une taille de véranda proposée seulement si elle tient vraiment (la petite : dès qu'il y a la place) */
const lotVerOk=(L,c,v)=>{if(c.sty)return false;const H=lotHD(L,c),sp=(L.lw/2-.6)-H.w/2;return sp>=2.4&&(v===2||sp-.4>=LOTOPT.verS[v][1]-.3)};
/* liste des piscines des jardins (pour nager : maison2.js) */const GPOOLS=[];
/* BJ7 (v222) : piscines des jardins 3 fois plus profondes, creusées dans le sol. L'herbe (GROUNDM) n'est pas dessinée là où l'ouverture de la piscine est vue
   (« masque » invisible dessiné en premier qui marque l'écran, l'herbe teste cette marque). POOLDEP = profondeur du fond sous le sol. */
const POOLDEP=-6.75/* BK2 (v223) : encore 5 fois plus profond (eau 7,25 m) */;let POOLMASK=null;
/* BK2 (v223) : plaques plates posées au sol (herbe des jardins, allées) sous l'ouverture d'une piscine = « faux fond » qui cachait les jambes : on les perce aussi (copie du matériau avec le test du masque) */
const POOLSTC=new Map();
function poolGroundFix(mk){try{mk.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(mk);b.min.y=-.3;b.max.y=.4;const wb=new THREE.Box3();
  S.traverse(o=>{if(!o.isMesh||o===mk||!o.material||Array.isArray(o.material)||o.material===POOLMASK||(o.material.userData&&o.material.userData.pst))return;const g=o.geometry;if(!g||!g.attributes||!g.attributes.position)return;if(!g.boundingBox)g.computeBoundingBox();
    wb.copy(g.boundingBox).applyMatrix4(o.matrixWorld);if(wb.max.y-wb.min.y>.12||!wb.intersectsBox(b))return;const m=o.material;let c=POOLSTC.get(m);
    if(!c){c=m.clone();c.onBeforeCompile=m.onBeforeCompile;if(m.customProgramCacheKey)c.customProgramCacheKey=m.customProgramCacheKey;c.userData=Object.assign({},m.userData,{pst:1});c.stencilWrite=true;c.stencilWriteMask=0;c.stencilRef=1;c.stencilFunc=THREE.NotEqualStencilFunc;c.stencilFail=c.stencilZFail=c.stencilZPass=THREE.KeepStencilOp;POOLSTC.set(m,c)}o.material=c})}catch(e){console.warn('poolGroundFix',e)}}
function poolDig(g,cx,cz,w,d,top){if(!POOLMASK){POOLMASK=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false,side:THREE.DoubleSide,stencilWrite:true,stencilRef:1,stencilFunc:THREE.AlwaysStencilFunc,stencilZPass:THREE.ReplaceStencilOp})}
  if(typeof GROUNDM!=='undefined'&&GROUNDM&&!GROUNDM.userData.pst){const m=GROUNDM;m.userData.pst=1;m.stencilWrite=true;m.stencilWriteMask=0;m.stencilRef=1;m.stencilFunc=THREE.NotEqualStencilFunc;m.stencilFail=m.stencilZFail=m.stencilZPass=THREE.KeepStencilOp}
  const tl=tm(0xffffff,'pooltile'),D=POOLDEP,h=.02-D;/* murs sous le sol seulement (au-dessus : la margelle) */{const m=new THREE.Mesh(new THREE.BoxGeometry(w,.06,d),tl);m.position.set(cx,D-.03,cz);g.add(m)}
  [[cx,cz-d/2,w,.06],[cx,cz+d/2,w,.06],[cx-w/2,cz,.06,d],[cx+w/2,cz,.06,d]].forEach(([x,z,a,b])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(a,h,b),tl);m.position.set(x,D+h/2,z);g.add(m)});
  const mk=new THREE.Mesh(new THREE.PlaneGeometry(w,d),POOLMASK);mk.rotation.x=-PI/2;mk.position.set(cx,top,cz);mk.renderOrder=-9;mk.frustumCulled=true;g.add(mk);setTimeout(()=>{if(mk.parent)poolGroundFix(mk)},0)}
/* ===== v210 (BB5) : véranda où l'on entre : porte vitrée coulissante dehors (fermée à clé avec la maison), porte vers la maison dedans ; 3 tailles ===== */
const VERS=[];
{const _lc=lotClear;lotClear=function(L){for(let k=VERS.length-1;k>=0;k--)if(VERS[k].lot===L.i)VERS.splice(k,1);return _lc.apply(this,arguments)}}
function lotVeranda(L,c,H,D,vw,box){const dz=Math.min(H.d-.8,(LOTOPT.verS[c.ver]||LOTOPT.verS[1])[2]),x=-H.w/2-vw/2,z0=H.bz-dz/2,z1=H.bz+dz/2,xl=-H.w/2-vw,xr=-H.w/2,dw=1.2;
  const gm=new THREE.MeshBasicMaterial({color:0xcfeef4,transparent:true,opacity:.3,depthWrite:false,side:THREE.DoubleSide}),wh=PLAIN(0xffffff);
  const pane=(w,cx,cz,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,2.5),gm);m.position.set(cx,1.31,cz);m.rotation.y=ry;D.add(m)};
  /* sol, toit, poteaux */W(vw+.2,.06,dz+.2,tm(0xd2cabe,'stone'),D,x,.03,H.bz,0,true,.7);W(vw+.3,.12,dz+.3,wh,D,x,2.62,H.bz,0,false);
  [[xl,z0],[xl,z1],[xr,z0],[xr,z1],[x-dw/2,z1],[x+dw/2,z1]].forEach(([a,b])=>BX(.1,2.5,.1,0xffffff,D,a,1.31,b,0,false));
  /* vitres : côté, fond, devant de chaque côté de la porte */pane(dz,xl,H.bz,PI/2);pane(vw,x,z0,0);const sw=(vw-dw)/2;pane(sw,xl+sw/2,z1,0);pane(sw,xr-sw/2,z1,0);
  for(let i=1;i<4;i++)BX(.05,2.5,.05,0xffffff,D,xl+.01,1.31,z0+i*dz/4,0,false);
  box(xl,H.bz,.07,dz/2);box(x,z0,vw/2,.07);box(xl+sw/2,z1,sw/2,.07);box(xr-sw/2,z1,sw/2,.07);
  /* porte coulissante (vitre + cadre blanc) */const dg=G(D,[x,0,z1+.06]);{const m=new THREE.Mesh(new THREE.PlaneGeometry(dw-.08,2.3),gm);m.position.y=1.2;dg.add(m);
    [[-dw/2+.03,1.2,.06,2.36],[dw/2-.03,1.2,.06,2.36],[0,.04,dw,.06],[0,2.36,dw,.06]].forEach(([a,b,w_,h_])=>BX(w_,h_,.06,0xffffff,dg,a,b,0,0,false));BX(.04,.3,.06,0x8a8a92,dg,-dw/2+.15,1.1,.04,0,false)}
  box(x,z1+.06,dw/2,.07);const dcol=COL[COL.length-1];
  /* porte vers la maison (sur le mur de la maison, dans la véranda) */const ig=G(D,[xr-.04,0,H.bz],[0,-PI/2,0]);W(.95,2.15,.06,WOOD(0x8a5a3a),ig,0,1.1,0,0,false);BX(.06,.06,.08,0xd8b84a,ig,.32,1.05,.05,0,false);
  /* pot de fleurs dans un coin */FM(rbox(.7,.45,.7,.05,1),PLAIN(0x6fb36a),D,[xl+.6,.29,z0+.6],null,0);box(xl+.6,z0+.6,.38,.38);
  VERS.push({lot:L.i,L,dg,dx0:x,dw,dcol,op:0,c:L.W2(x,H.bz),door:L.W2(x,z1+.06),inD:L.W2(xr-.5,H.bz),out:L.W2(x,z1+1.4),hx:vw/2-.3,hz:dz/2-.3,lx:x,lz:H.bz})}
function verLocked(V){const L=V.L;if(!L.foreign&&SV.lots&&SV.lots[L.i])return false;if(typeof NET!=='undefined'&&NET.admin)return false;const o=typeof hOther==='function'?hOther(L.type):null;return !!(o&&o.lk)}
function verHouse(V){return VILLAGE.houses.find(q=>q.lot===V.lot)}
/* Nova dans une véranda ? (coordonnées du terrain) */function verIn(V,p){const q=V.L.P.worldToLocal(new V3(p.x,0,p.z));return Math.abs(q.x-V.lx)<V.hx+.3&&Math.abs(q.z-V.lz)<V.hz+.3}
{let warn=0;VILLAGE.anim.push(()=>{if(!VERS.length)return;const p=pl.position,now=performance.now();VERS.forEach(V=>{const d=Math.hypot(p.x-V.door.x,p.z-V.door.z),lk=verLocked(V);
  let want=AREA==='out'&&!inRoom&&d<2.4&&!lk?1:0;/* la porte s'ouvre aussi devant un copain (on le voit entrer) */if(!want&&typeof RNET!=='undefined'&&RNET.others)try{for(const o of RNET.others.values()){const d_=o.d;if(d_&&!d_.i&&d_.x!=null&&Math.hypot(d_.x-V.door.x,d_.z-V.door.z)<2.4){want=1;break}}}catch(e){}
  V.op+=(want-V.op)*.12;if(Math.abs(want-V.op)<.01)V.op=want;V.dg.position.x=V.dx0-V.op*(V.dw-.1);V.dcol.area=V.op>.7?'_ouvert':'out';
  if(lk&&d<1.6&&AREA==='out'&&!inRoom&&now>warn){warn=now+4000;const o=hOther(V.L.type);toast('🔒 La véranda de '+((o&&o.n)||'ce joueur')+' est fermée à clé')}})})}
CTXP.push(()=>{/* BD15 (v215) : on passe la porte en marchant (jardeco.js) */return [];if(AREA!=='out'||inRoom||RIDE.on||FRIDE.on||!VERS.length)return [];for(const V of VERS){if(Math.hypot(pl.position.x-V.inD.x,pl.position.z-V.inD.z)<1.5&&verIn(V,pl.position)){const h=verHouse(V);if(h)return [{label:'🚪 Entrer dans la maison',prio:6,fn:()=>enterHouse(h)}]}}return []});
CTXP.push(()=>{/* BD15 (v215) */return [];if(!inRoom||inRoom.h.lot==null||FRIDE.on||(typeof curLv==='function'&&curLv()!==0))return [];const V=VERS.find(v=>v.lot===inRoom.h.lot);if(!V)return [];
  return [{label:'🪟 Aller dans la véranda',prio:2,fn:()=>{exitHouse();pl.position.set(V.inD.x,0,V.inD.z);const q=V.L.P.localToWorld(new V3(V.lx-1,0,V.lz));yaw=Math.atan2(q.x-V.inD.x,q.z-V.inD.z);cy=yaw+PI;camT.copy(pl.position);camT.y=1.15;$('sub').textContent='La véranda'}}]});

function lotExtras(L,c){const H=lotHD(L,c);if(!H)return;const D=L.deco||(L.deco=G(L.P)),box=(lx,lz,hx,hz)=>{const v=L.W2(lx,lz);colBox(v.x,v.z,hx,hz,L.ry);L.cols.push(COL[COL.length-1])};
  for(let k=GPOOLS.length-1;k>=0;k--)if(GPOOLS[k].lot===L.i)GPOOLS.splice(k,1);
  if(!c.sty&&c.col){/* colonnes et petit fronton devant la porte */const z=H.bz+H.d/2+1.5,Hh=.45+2.8,wh=PLAIN(0xffffff);[-1.4,1.4].forEach(x=>{FM(CYL(.17,.2,Hh,12),wh,D,[x,Hh/2,z],null,.004);const v=L.W2(x,z);colCirc(v.x,v.z,.22);L.cols.push(COL[COL.length-1])});
    W(3.6,.24,2,wh,D,0,Hh+.1,z-.5,0,true,.6);const sh=new THREE.Shape();sh.moveTo(-1.8,0);sh.lineTo(1.8,0);sh.lineTo(0,.8);sh.closePath();const m=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.2,bevelEnabled:false}),wh);m.position.set(0,Hh+.22,z+.3);D.add(m)}
  for(let k=VERS.length-1;k>=0;k--)if(VERS[k].lot===L.i)VERS.splice(k,1);
  const vw=c.ver?lotVerW(L,c):0;if(vw)lotVeranda(L,c,H,D,vw,box);
  if(c.pool){const R_=lotPoolRect(L,c);if(R_){const [x0,x1,z0,z1]=R_,cx=(x0+x1)/2,cz=(z0+z1)/2,pw=x1-x0,pd=z1-z0,wh=PLAIN(0xffffff),tl=tm(0xffffff,'pooltile');
    /* margelle surélevée (60 cm), eau, échelle, plongeoir */[[cx,z0,pw+.4,.3],[cx,z1,pw+.4,.3],[x0,cz,.3,pd],[x1,cz,.3,pd]].forEach(([x,z,a,b])=>W(a,.62,b,wh,D,x,.31,z,0,true,.6));
    poolDig(D,cx,cz,pw-.3,pd-.3,.5)/* BJ7 (v222) : fond creusé (avant : carrelage à 3 cm) */;
    const wm=new THREE.MeshBasicMaterial({color:0x4ab8ea,transparent:true,opacity:.75,depthWrite:false}),wp=new THREE.Mesh(new THREE.PlaneGeometry(pw-.3,pd-.3),wm);wp.rotation.x=-PI/2;wp.position.set(cx,.52,cz);wp.renderOrder=3;D.add(wp);
    [-.25,.25].forEach(dx=>{const v=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new V3(x0+.6+dx,.1,z1-.25),new V3(x0+.6+dx,.9,z1-.25),new V3(x0+.6+dx,1,z1+.05),new V3(x0+.6+dx,.05,z1+.35)]),12,.03,6),SHINY(0xd8dde6));D.add(v)});
    const bd=G(D,[cx,0,z0-.2]);W(.6,.08,1.4,PLAIN(0x3a8ae0),bd,0,.75,.55,0,false);W(.3,.75,.3,wh,bd,0,.37,-.05,0,false);
    const a=L.W2(x0,z0),b=L.W2(x1,z1);GPOOLS.push({lot:L.i,x0:Math.min(a.x,b.x)+.2,x1:Math.max(a.x,b.x)-.2,z0:Math.min(a.z,b.z)+.2,z1:Math.max(a.z,b.z)-.2,y:.5,fl:POOLDEP,board:L.W2(cx,z0-.2),c:L.W2(cx,cz)})}}}
/* construction d'un style (type de maison du jeu) */
function lotBuildSty(L,c){lotClear(L);const t=LSTY[c.sty][1],spec=BLD[t];const bz=-L.ld/2+spec.bd/2+1.3,g=G(L.P,[0,0,bz]);L.house=g;const n0=VILLAGE.anim.length,s0=(VILLAGE.swings||[]).length,c0=(VILLAGE.chims||[]).length;
  const info=spec.b(g,null);L.extra={an:VILLAGE.anim.slice(n0),sw:(VILLAGE.swings||[]).slice(s0),ch:(VILLAGE.chims||[]).slice(c0)};L.P.updateMatrixWorld(true);
  info.col.forEach(([x,z,hx,hz])=>{const v=L.W2(x,z+bz);colBox(v.x,v.z,hx,hz,L.ry);L.cols.push(COL[COL.length-1])});
  const dz=bz+info.door;for(let z=L.ld/2-.4;z>dz+.3;z-=.8){const s=new THREE.Mesh(new THREE.CylinderGeometry(.32,.34,.06,10),tm(0xe0d8cc,'stone'));s.position.set(((z*7)%2)*.06,.04,z);L.P.add(s);(L.dec||(L.dec=[])).push(s)}
  const D=G(L.P);L.deco=D;const hw=L.lw/2-.3,hd=L.ld/2-.3;
  if(c.fence===0){[[0,-hd,L.lw-.6,.5],[-hw,0,.5,L.ld-.6],[hw,0,.5,L.ld-.6]].forEach(([x,z,a,b])=>W(a,.9,b,PLAIN(0x5aa45a),D,x,.45,z,0,false));[-1,1].forEach(s=>W(hw-1.2,.9,.5,PLAIN(0x5aa45a),D,s*(hw/2+.6),.45,hd,0,false));
    [[0,-hd,L.lw/2,.25],[-hw,0,.25,L.ld/2],[hw,0,.25,L.ld/2]].forEach(([x,z,a,b])=>{const v=L.W2(x,z);colBox(v.x,v.z,a,b,L.ry);L.cols.push(COL[COL.length-1])})}
  if(c.tree){const t_=G(D,[-L.lw/2+2.2,0,L.ld/2-2.2]);FM(CYL(.16,.24,1.6,8),tm(0x8a6a4a,'bark'),t_,[0,.8,0],null,.004);FM(new THREE.IcosahedronGeometry(1.2,1),PLAIN(0x6fb36a),t_,[0,2.3,0],null,.006);const v=L.W2(-L.lw/2+2.2,L.ld/2-2.2);colCirc(v.x,v.z,.3);L.cols.push(COL[COL.length-1])}
  if(c.bench){const b=G(D,[L.lw/2-1.4,0,L.ld/2-2.2],[0,-PI/2,0]);if(typeof bench==='function')bench(b);const v=L.W2(L.lw/2-1.4,L.ld/2-2.2);colBox(v.x,v.z,.35,.95,L.ry);L.cols.push(COL[COL.length-1])}
  PLANS[L.type]=JSON.parse(JSON.stringify(PLANS[t]||PLANS.maison));
  let h=VILLAGE.houses.find(q=>q.type===L.type);const door=L.W2(0,dz+1.1);
  if(!h){h={type:L.type,P:L.P,ry:L.ry,door,doorRot:L.ry,price:0,name:'',id:VILLAGE.houses.length,sign:L.sign,lot:L.i};VILLAGE.houses.push(h)}
  else{h.door=door;if(h.room){const area=h.room.area;h.room.g.parent&&h.room.g.parent.remove(h.room.g);for(let k=COL.length-1;k>=0;k--)if(COL[k].area===area)COL.splice(k,1);h.room=null}}
  h.name=(L.foreign?'Maison de '+L.foreign:'Ma maison')+' (terrain '+(L.i+1)+')';if(!L.foreign&&!SV.own.H.includes(L.type))SV.own.H.push(L.type)}
{const _b=lotBuild_;lotBuild_=function(L,c){if(c.sty&&LSTY[c.sty]){const t=LSTY[c.sty][1];if(!BLD[t]){/* style défini dans un fichier chargé plus tard : on attend */lotClear(L);const f=()=>{if(!BLD[t])return;const i=VILLAGE.anim.indexOf(f);if(i>=0)VILLAGE.anim.splice(i,1);try{lotBuild(L,c)}catch(e){console.warn('terrain',e)}};VILLAGE.anim.push(f);return}
  lotBuildSty(L,c)}else _b.apply(this,arguments);try{lotExtras(L,c)}catch(e){console.warn('extras',e)}}}
{const _c=lotClear;lotClear=function(L){const X=L.extra;if(X){X.an.forEach(f=>{const i=VILLAGE.anim.indexOf(f);if(i>=0)VILLAGE.anim.splice(i,1)});X.sw.forEach(r=>{const i=VILLAGE.swings.indexOf(r);if(i>=0)VILLAGE.swings.splice(i,1)});X.ch.forEach(r=>{const i=VILLAGE.chims.indexOf(r);if(i>=0)VILLAGE.chims.splice(i,1)});L.extra=null}
  for(let k=GPOOLS.length-1;k>=0;k--)if(GPOOLS[k].lot===L.i)GPOOLS.splice(k,1);return _c.apply(this,arguments)}}
/* rebuild the saved houses */
LOTS.list.forEach(L=>{const s=SV.lots[L.i];if(s&&s.cfg)try{lotBuild(L,s.cfg)}catch(e){console.warn('lot',e)}lotSign(L)});
/* ---------- the builder panel ---------- */
{const d=document.createElement('div');d.id='lotUI';d.hidden=true;d.innerHTML='<div class="lin"><header><h3 id="lotT">Construire ma maison</h3><button class="x" id="lotX">Annuler</button></header><div id="lotB"></div><footer><span id="lotC"></span><button id="lotOk">Construire</button></footer></div>';$('stage').appendChild(d);
 const st=document.createElement('style');st.textContent='#lotUI{position:absolute;left:0;right:0;bottom:0;z-index:58;padding:0 max(8px,env(safe-area-inset-left,0px)) env(safe-area-inset-bottom,0px)}#lotUI[hidden]{display:none!important}#lotUI .lin{background:#fff;border-radius:22px 22px 0 0;box-shadow:0 -8px 30px rgba(31,26,43,.25);max-width:720px;margin:0 auto;padding:12px 14px;max-height:52vh;display:flex;flex-direction:column}'
  +'#lotUI header,#lotUI footer{display:flex;align-items:center;justify-content:space-between;gap:8px}#lotUI h3{margin:0;font-size:18px}#lotB{overflow:auto;flex:1;margin:8px 0}#lotB .row{margin:0 0 10px}#lotB .row b{display:block;font-size:13px;color:#6a6480;margin:0 0 5px}#lotB .ch{display:flex;flex-wrap:wrap;gap:6px}'
  +'#lotB button{font:inherit;font-weight:700;font-size:14px;border:2px solid #e4e0ee;background:#fff;border-radius:12px;min-height:38px;padding:0 11px;cursor:pointer;color:#1f1a2b}#lotB button[aria-pressed="true"]{border-color:#3346c8;background:#eef0ff}#lotB button.sw{width:38px;padding:0}#lotB button.sw i{display:block;width:22px;height:22px;border-radius:50%;margin:auto;border:1px solid rgba(0,0,0,.15)}'
  +'#lotOk{font:inherit;font-weight:800;border:0;border-radius:14px;min-height:46px;padding:0 18px;background:#3346c8;color:#fff;cursor:pointer}#lotOk:disabled{opacity:.45}#lotC{font-weight:800}';document.head.appendChild(st)}
const LUI={L:null,c:null,old:null};
function lotFix(L,c){const k=lotCl(L);c.size=Math.min(c.size,k.maxS);c.fl=Math.min(c.fl,k.maxF);/* v208 (AV25) : 3 étages sur toutes les tailles */c.rooms=Math.min(c.rooms,k.maxR);if(c.fence>1)c.fence=1;
  /* v208 (AV24) : un style qui ne tient pas sur ce terrain → sur mesure */if(c.sty&&!lotStyOk(L,c.sty))c.sty=0;if(c.pool&&!lotPoolRect(L,c))c.pool=0;if(c.ver&&!lotVerW(L,c))c.ver=0;return c}
function lotOpen(L){const s=SV.lots[L.i]||{};LUI.L=L;LUI.old=s.cfg?Object.assign({},s.cfg):null;LUI.c=lotFix(L,Object.assign({},LOTDEF,s.cfg||{nw:1,rooms:0,tree:0,swing:0,bench:0}/* BJ1 (v222) : nouveau terrain sans les anciens arbre/banc */));$('lotT').textContent=(s.cfg?'Modifier':'Construire')+' ma maison · terrain '+(L.i+1);lotRender();lotBuild(L,LUI.c);$('lotUI').hidden=false;
  const v=L.W2(0,L.ld/2+3);pl.position.set(v.x,0,v.z);yaw=L.ry+PI;cy=L.ry;cd=Math.max(cd,13);cp=.42}
function lotRender(){const c=LUI.c,O=LOTOPT,hex=n=>'#'+new THREE.Color(n).getHexString();
  const row=(t,key,arr,lab=a=>a[0])=>`<div class="row"><b>${t}</b><div class="ch">${arr.map((a,i)=>`<button data-k="${key}" data-v="${i}" aria-pressed="${c[key]===i}">${esc(lab(a))}</button>`).join('')}</div></div>`;
  const sw=(t,key,arr)=>`<div class="row"><b>${t}</b><div class="ch">${arr.map((a,i)=>`<button class="sw" data-k="${key}" data-v="${i}" aria-pressed="${c[key]===i}" aria-label="couleur ${i+1}"><i style="background:${a==null?'repeating-linear-gradient(45deg,#fff 0 4px,#ddd 4px 8px)':hex(a)}"></i></button>`).join('')}</div></div>`;
  const tg=(t,key,p)=>`<button data-t="${key}" aria-pressed="${!!c[key]}">${t} · ${p} pts</button>`;
  const K=lotCl(LUI.L),cut=(arr,n)=>arr.slice(0,n+1);
  /* BD8 (v215) : arbre fruitier, balançoire et banc = objets du jardin (catalogue → Jardin, posés avec « Modifier l’extérieur ») ; ici, seulement pour enlever les anciens */
  const lotExt=()=>{const L_=[['Arbre fruitier','tree'],['Balançoire','swing'],['Banc','bench']].filter(([n,k])=>c[k]);return `<div class="row"><b>Extérieur</b><div class="ch">${L_.map(([n,k])=>tg(n+' (touche pour l’enlever)',k,O[k])).join('')}<span style="font-size:12px;color:#6a6480">Arbre fruitier, balançoire, banc : catalogue des objets → Jardin, à poser avec « 🌳 Modifier l’extérieur » → « ＋ Objet »</span></div></div>`};
  /* v208 (AV24/AV12/AV22) : style = un type de maison du jeu (seulement ceux qui tiennent sur ce terrain) */
  const sty=`<div class="row"><b>Style de maison</b><div class="ch">${LSTY.map((a,i)=>i&&!lotStyOk(LUI.L,i)?'':`<button data-k="sty" data-v="${i}" aria-pressed="${(c.sty|0)===i}">${esc(a[0])}${i?' · '+a[2]+' pts':''}</button>`).join('')}</div></div>`;
  const ext2=`<div class="row"><b>En plus</b><div class="ch">${c.sty?'':tg('🏛️ Colonnes à l’entrée','col',O.col)}${c.sty?'':[2,1,3].filter(v=>c.ver===v/* BC3 (v212) : la véranda se construit maintenant dans « Modifier l’extérieur » ; ici, seulement pour enlever l’ancienne */).map(v=>`<button data-k="ver" data-v="${c.ver===v?0:v}" aria-pressed="${c.ver===v}">🪟 Véranda ${O.verS[v][0].toLowerCase()} · ${O.verS[v][3]} pts</button>`).join('')}${c.pool?tg('🏊 Piscine (touche pour l’enlever)','pool',O.pool):'<span style="font-size:12px;color:#6a6480">Piscines : catalogue des objets → Jardin (3 tailles), à poser dans le jardin</span>'}<span style="font-size:12px;color:#6a6480;display:block">Véranda : dans ton jardin, action « 🌳 Modifier l’extérieur » → 🧱 Travaux (tu traces les murs vitrés et les portes).</span></div></div>`;
  if(c.sty){$('lotB').innerHTML=`<p style="font-size:12.5px;color:#6a6480;margin:0 0 8px">${K.n} : choisis un style tout fait, ou « Sur mesure » pour tout choisir.</p>`+sty+ext2+row('Haie autour du jardin','fence',O.fence,a=>a[0])
    +lotExt()+`<p style="font-size:12.5px;color:#6a6480;margin:0">L’intérieur est celui de ce type de maison : tu peux le changer avec « Décorer et travaux ».</p>`}
  else $('lotB').innerHTML=`<p style="font-size:12.5px;color:#6a6480;margin:0 0 8px">${K.n} : maisons jusqu’à « ${O.size[K.maxS][0]} », 3 étages possibles.</p>`+sty+row('Taille','size',cut(O.size,K.maxS),a=>a[0]+' ('+a[1]+'×'+a[2]+' m) · '+a[3]+' pts')+row('Étages','fl',cut(O.fl,K.maxF),a=>a[0]+(a[2]?' · +'+Math.round(O.size[c.size][3]*a[2]):''))+(c.nw?'':row('Pièces en bas','rooms',cut(O.rooms,K.maxR),a=>a[0]))+row('Murs','wt',O.wt,a=>a[0]+(a[2]?' · +'+a[2]:''))+sw('Couleur des murs','wc',O.wc)
    +row('Toit','roof',O.roof,a=>a[0])+sw('Couleur du toit','rc',O.rc)+sw('Porte','dc',O.dc)+sw('Volets','shut',O.shut)+row('Haie autour du jardin','fence',O.fence,a=>a[0])+ext2
    +lotExt()+`<p style="font-size:12.5px;color:#6a6480;margin:0">L’intérieur est une grande pièce sans murs : fais tes pièces avec « Travaux de la maison ». Le potager du terrain s’active dès que ta maison est construite.</p>`;
  const tot=lotCost(c),old=LUI.old?lotCost(LUI.old):0,pay=Math.max(0,tot-old);$('lotC').textContent=LUI.old?(pay?`À payer : ${pay} pts`:'Modification gratuite'):`Total : ${tot} pts`;$('lotOk').textContent=LUI.old?'Valider':'Construire';$('lotOk').disabled=!CHEATON()&&SV.pts<pay}
$('lotB').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k){LUI.c[b.dataset.k]=+b.dataset.v;}else if(b.dataset.t)LUI.c[b.dataset.t]=LUI.c[b.dataset.t]?0:1;lotFix(LUI.L,LUI.c);lotRender();lotBuild(LUI.L,LUI.c)});
$('lotX').addEventListener('click',()=>{const L=LUI.L;if(!L)return;if(LUI.old)lotBuild(L,LUI.old);else{lotClear(L);const i=SV.own.H.indexOf(L.type);if(i>=0)SV.own.H.splice(i,1);const k=VILLAGE.houses.findIndex(q=>q.type===L.type);/* keep the entry (ids are positions) but hide the door */if(k>=0)VILLAGE.houses[k].door=new V3(1e5,0,1e5)}$('lotUI').hidden=true;LUI.L=null});
$('lotOk').addEventListener('click',()=>{const L=LUI.L;if(!L)return;const tot=lotCost(LUI.c),pay=Math.max(0,tot-(LUI.old?lotCost(LUI.old):0));if(!CHEATON()&&SV.pts<pay){toast('Pas assez de points');return}if(pay)addPts(-pay);
  /* v208 (AV24) : changement de style = nouvel intérieur (l'ancien plan ne correspond plus) */if(LUI.old&&(LUI.old.sty|0)!==(LUI.c.sty|0)&&SV.houses[L.type])delete SV.houses[L.type].plan;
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
