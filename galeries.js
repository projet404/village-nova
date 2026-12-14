'use strict';
/* ===== Quartier des Galeries (nuit 5, refonte de la ville, étape 1) : au sud des rails.
   - le GRAND centre commercial « Les Galeries » où l'on entre : Mode, Jouets, Déco, Épicerie, Café, fontaine
   - la rue des Galeries : 8 nouvelles boutiques (librairie, pâtisserie, jouets, fleuriste, glacier, papeterie, chausseur, salon de thé)
   - la rue des Tilleuls : 12 nouvelles maisons à acheter (types gal0..gal11, chacune la sienne) ===== */
const GAL={mall:{x:0,z:-166,w:44,d:24},streetZ:-139,tilZ:-182,shops:[],h:null};
/* reserve the space before the forest is planted */
occ(-100,-136,100,-142.5);occ(-30,-154,30,-133);occ(-23,-179,23,-153);occ(-100,-185,100,-179);occ(29,-179,35,-142);occ(-35,-179,-29,-142);
{const g=G(S),M_=GAL.mall,Z=GAL.streetZ,TZ=GAL.tilZ;
 /* AC5 : y = hauteur ; les rues transversales un peu plus haut que les grandes rues, sinon elles scintillent là où elles se croisent (même hauteur) */
 const strip=(x0,z0,x1,z1,w,mat,y=.017)=>{const L_=Math.hypot(x1-x0,z1-z0),m=new THREE.Mesh(new THREE.PlaneGeometry(w,L_).rotateX(-PI/2),mat);wuv(m.geometry,.45);m.position.set((x0+x1)/2,y,(z0+z1)/2);m.rotation.y=Math.atan2(x1-x0,z1-z0);m.receiveShadow=true;g.add(m)};
 const cob=tm(0xf2e6cc,'cobble'),pav=tm(0xe8e2d8,'tiles');
 /* streets */strip(-100,Z,100,Z,6,cob);strip(-100,TZ,100,TZ,6,cob);strip(32,Z-3,32,TZ+3,5,cob,.027);strip(-32,Z-3,-32,TZ+3,5,cob,.027);
 /* level crossing + paths to the market and to the station */
 strip(0,-120,0,Z+3,4,cob,.027);pathLink([[12.5,-107.2],[9.5,-111.5],[6,-116],[2,-119],[0,-121]],3,cobM);/* v73 : rejoint le marché (finissait dans l'herbe) */
 for(let k=-3;k<=3;k++){const pl_=new THREE.Mesh(new THREE.BoxGeometry(4,.06,.5),WOOD(0x8a6a4a));pl_.position.set(0,.05,-128.6+k*.6);g.add(pl_)}
 [-1,1].forEach(s=>{const b=G(g,[s*3,0,s>0?-124:-133.5]);FM(CYL(.08,.1,1.2,8),PLAIN(0xfff6ea),b,[0,.6,0],null,.003);const arm=G(b,[0,1.1,0],[0,0,s>0?0:0]);FM(rbox(2.4,.12,.08,.03,1),tmap(stripeT('#e2384a','#ffffff',8),[1,1]),arm,[s>0?-1.2:1.2,0,0],null,.003);
   arm.rotation.z=s>0?1.35:-1.35;FM(SPH(.1,8,6),LIT(0xff3a3a),b,[0,1.32,0],null,0);colCirc(s*3,s>0?-124:-133.5,.12)});
 /* L : chemin gare → Galeries refait : part du parvis de la gare, longe le pré, traverse les rails tout droit sur un passage en planches, arrive sur la rue ; terrain réservé (pas d'arbres dessus) */
 {const cv=pathStrip([[-67.5,-66],[-68.5,-82],[-68.5,-98],[-64,-111],[-55,-119.5],[-49.5,-123.5],[-48,-129],[-48,-136.5]],2.6,gravelM);for(let i=0;i<=120;i++){const p=cv.getPointAt(i/120);occ(p.x-2.2,p.z-2.2,p.x+2.2,p.z+2.2)}
  for(let k=-3;k<=3;k++){const pl_=new THREE.Mesh(new THREE.BoxGeometry(3,.06,.5),WOOD(0x8a6a4a));pl_.position.set(-48,.05,-127.6+k*.6);g.add(pl_)}}
 /* plaza in front of the mall */{const pg=new THREE.PlaneGeometry(56,12);pg.rotateX(-PI/2);wuv(pg,.4);const pm=new THREE.Mesh(pg,pav);pm.position.set(0,.019,-148);pm.receiveShadow=true;g.add(pm);
   /* fountain */const f=G(g,[0,0,-147]);FM(CYL(2.4,2.6,.6,32),tm(0xd8d0c4,'stone'),f,[0,.3,0],null,.005);const wa=new THREE.Mesh(CYL(2.15,2.15,.06,32),new THREE.MeshToonMaterial({color:0x7fd0f0,gradientMap:grad,emissive:0x1a4a6a}));wa.position.y=.55;f.add(wa);
   FM(CYL(.25,.35,1.8,14),tm(0xd8d0c4,'stone'),f,[0,1.2,0],null,.004);FM(CYL(.9,.45,.32,20),tm(0xd8d0c4,'stone'),f,[0,2.1,0],null,.004);FM(SPH(.2,12,10),SHINY(0xffc83a),f,[0,2.45,0],null,0);colCirc(0,-147,2.65);
   VILLAGE.anim.push(t=>{if(Math.hypot(pl.position.x,pl.position.z+147)>40||Math.random()>.6)return;const a=Math.random()*TAU;PA.emit(Math.cos(a)*.3,2.35,-147+Math.sin(a)*.3,Math.cos(a)*1.1,2.2,Math.sin(a)*1.1,{c:0xcfeeff,s:.07,life:.9,g:5})});
   [[-9,-147],[9,-147]].forEach(([x,z])=>{const b=G(g,[x,0,z],[0,x<0?PI/2:-PI/2,0]);bench(b);colBox(x,z,.35,.95)});
   [-24,-16,16,24].forEach(x=>{const p=G(g,[x,0,-151.5]);FM(CYL(.8,.7,.6,14),tm(0xd8d0c4,'stone'),p,[0,.3,0],null,.004);for(let i=0;i<7;i++)FM(SPH(.18,8,6),PLAIN([0xff7ab0,0xffd23a,0xffffff,0xe2384a][i%4]),p,[Math.cos(i)*.45,.68,Math.sin(i)*.45],null,0);colCirc(x,-151.5,.85)})}
 /* lamps & street trees */for(let x=-92;x<=92;x+=16){if(Math.abs(x)<8)continue;lampPost(x,Z-3.6)}
 /* AO3 : rue des Tilleuls, lampadaires entre les maisons (avant, un lampadaire était juste devant le portail des n°1 et n°6) */[-93,-75,-57,-36,-20,-4,20,36,57,75,93].forEach(x=>lampPost(x,TZ+3.6));
 for(const x of [-26,-12,12,26])treeAt(x,-140.6,.75,1);
 /* welcome arch */{const a=G(g,[0,0,-135]);[-2.6,2.6].forEach(x=>{FM(CYL(.16,.18,4,12),PLAIN(0x2a2733),a,[x,2,0],null,.004);colCirc(x,-135,.18)});FM(rbox(5.6,.14,.14,.04,1),PLAIN(0x2a2733),a,[0,4,0],null,.004);
   [-1,1].forEach(k=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(5,.6),fsignMat('Quartier des Galeries',{w:1024,h:130,bg:'#3a2a4a'}));m.position.set(0,3.6,k*.04);if(k<0)m.rotation.y=PI;a.add(m)})}}

/* ---------- the mall building ---------- */
{const M_=GAL.mall,g=G(S,[M_.x,0,M_.z]);const hw=M_.w/2,hd=M_.d/2;
 W(M_.w+.6,.4,M_.d+.6,tm(0xd2cabe,'stone'),g,0,.2,0,0,true,.6);W(M_.w,8,M_.d,tm(0xf4f0e8,'plaster'),g,0,4.4,0,0,true,.4);
 W(M_.w+.5,.7,M_.d+.5,PLAIN(0xffffff),g,0,8.6,0,0,true);W(M_.w-.6,.12,M_.d-.6,PLAIN(0x9aa0b0),g,0,8.4,0,0,false);
 for(const [x,z,w,d] of [[-12,-4,4,3],[10,2,5,3.5],[0,-7,3,2]])W(w,1.2,d,PLAIN(0xc8ccd8),g,x,9,z,0,true);
 /* glass front */const gm=new THREE.MeshToonMaterial({map:TEX.glass,gradientMap:grad,emissive:0x203040});
 {const gl=new THREE.Mesh(new THREE.PlaneGeometry(34,5.6),gm);gl.position.set(0,3.6,hd+.03);g.add(gl);for(let i=0;i<=12;i++)W(.16,5.8,.18,PLAIN(0xffffff),g,-17+i*34/12,3.6,hd+.08,0,false);W(34.4,.2,.22,PLAIN(0xffffff),g,0,.85,hd+.08,0,false);W(34.4,.2,.22,PLAIN(0xffffff),g,0,6.4,hd+.08,0,false)}
 /* sliding doors + canopy */{W(4.4,3.2,.12,PLAIN(0x2a2733),g,0,2,hd+.12,0,false);[-1,1].forEach(s=>{const d=new THREE.Mesh(new THREE.PlaneGeometry(2,2.9),gm);d.position.set(s*1.05,1.85,hd+.2);g.add(d)});
   W(11,.3,4.2,PLAIN(0xffffff),g,0,4.2,hd+2.1,0,true);[-4.8,4.8].forEach(x=>{W(.3,4,.3,PLAIN(0xffffff),g,x,2.1,hd+3.9,0,false);colCirc(M_.x+x,M_.z+hd+3.9,.25)});
   const sm=new THREE.Mesh(new THREE.PlaneGeometry(9,.7),fsignMat('Mode · Jouets · Déco · Épicerie · Café',{w:1400,h:110,bg:'#3a2a4a'}));sm.position.set(0,4.62,hd+4.23);g.add(sm)}
 /* big sign */{const sm=new THREE.Mesh(new THREE.PlaneGeometry(16,2),fsignMat('LES GALERIES',{w:1400,h:175,bg:'#e2384a'}));sm.position.set(0,7.3,hd+.1);g.add(sm)}
 /* vertical banners */[-21.8,21.8].forEach((x,i)=>[-6,6].forEach((z,k)=>{const b=new THREE.Mesh(new THREE.PlaneGeometry(1.6,5),PLAIN([0x3a8ae0,0xffd23a,0x2fbf8a,0xff7ab0][i*2+k]));b.position.set(x+(x>0?.06:-.06),5,z);b.rotation.y=x>0?PI/2:-PI/2;g.add(b)}));
 /* flags */[-14,-7,7,14].forEach((x,k)=>{const p=G(g,[x,0,hd+5.6]);FM(CYL(.05,.06,6,8),SHINY(0xd8dde6),p,[0,3,0],null,.003);const f=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.9),new THREE.MeshBasicMaterial({map:funFlag(k),side:THREE.DoubleSide}));f.position.set(.72,5.4,0);p.add(f);colCirc(M_.x+x,M_.z+hd+5.6,.1)});
 colBox(M_.x,M_.z,hw+.3,hd+.3);GAL.door=new V3(M_.x,0,M_.z+hd+1.4)}

/* ---------- rue des Galeries : 8 shops ---------- */
Object.assign(SHOPDEF,{librairie:{n:'Librairie Le Marque-page',c:0x2f6a9a,aw:'#3a8ae0',wc:0xeef2f8},patisserie:{n:'Pâtisserie Chou-Fleur',c:0xd2508a,aw:'#ff7ab0',wc:0xfff0f6},jouets:{n:'Le Coffre à jouets',c:0xe2384a,aw:'#ffd23a',wc:0xfff6d8},
 fleuriste:{n:'Fleurs des Galeries',c:0x2f9a5a,aw:'#5ac05a',wc:0xf0f8ea},glacier:{n:'Glacier Banquise',c:0x3aa8c8,aw:'#7fd8ff',wc:0xeef8fc},papeterie:{n:'Papeterie Plume',c:0x8a5ad8,aw:'#9a5cff',wc:0xf6f0fe},
 chausseur:{n:'Chaussures & Chapeaux',c:0x8a5a3a,aw:'#c8843a',wc:0xfaf0e4},salonthe:{n:'Salon de thé Tilleul',c:0x5a8a4a,aw:'#8ac06a',wc:0xf6f8ee}});
[['librairie',-88],['patisserie',-74],['jouets',-60],['fleuriste',-46],['glacier',46],['papeterie',60],['chausseur',74],['salonthe',88]].forEach(([k,x])=>{
  const L_=lotAt(x,GAL.streetZ-3-6.3,0,null,{spec:{lw:12.6,ld:12.6,bd:6,b:g=>shopB(g,k)},hedge:true});GAL.shops.push({kind:k,name:SHOPDEF[k].n,door:L_.door})});
/* papeterie quiz bank */
const QPAP=[['Il a ___ ses devoirs.','fini',['finit','finis']],['Elles se sont ___ (laver).','lavées',['lavé','lavés']],['Nous ___ (envoyer) une lettre — présent','envoyons',['envoions','envoyions']],['Le pluriel de « un cheval » ?','des chevaux',['des chevals','des chevaus']],
 ['« Rapidement » est un…','adverbe',['adjectif','nom']],['Quelle est la bonne orthographe ?','évidemment',['évidement','évidamment']],['Ils ___ (venir) hier — passé composé','sont venus',['ont venu','sont venu']],['Je ___ (savoir) — futur','saurai',['saverai','saurais']],
 ['Un antonyme de « généreux » ?','avare',['gentil','riche']],['La lettre que j’ai ___ (écrire)','écrite',['écrit','écrites']],['« Malgré » est une…','préposition',['conjonction','adverbe']],['Quel mot est un COD ? « Léa mange une pomme. »','une pomme',['Léa','mange']]];
CTXP.push(()=>{if(AREA!=='out'||FRIDE.on)return [];const x=pl.position.x,z=pl.position.z;if(z>-128)return [];const out=[];
  if(GAL.door&&Math.hypot(x-GAL.door.x,z-GAL.door.z)<3.2)out.push({label:'Entrer · Centre commercial Les Galeries',prio:9,fn:enterMall});
  for(const s of GAL.shops){if(Math.hypot(x-s.door.x,z-s.door.z)>2.6)continue;const k=s.kind;let fn;
    if(k==='librairie')fn=()=>{if(typeof readBook==='function')readBook();else toast('La librairie est fermée.')};
    else if(k==='patisserie')fn=()=>snackMenu(s.name,['crepe','gaufre','churros','choco']);
    else if(k==='jouets')fn=()=>openSheet2('Jeux');
    else if(k==='fleuriste')fn=()=>{if(typeof openShop==='function')openShop('graines')};
    else if(k==='glacier')fn=()=>snackMenu(s.name,['glace','soda','jus']);
    else if(k==='salonthe')fn=()=>snackMenu(s.name,['the','cafe','choco','gaufre']);
    else if(k==='chausseur')fn=()=>openSheet('chaus');/* AY1 : les chaussures */
    else if(k==='papeterie')fn=()=>{const q=QPAP[Math.floor(Math.random()*QPAP.length)];askQ(q,'Papeterie Plume · la dictée éclair · +6 pts',()=>{addPts(6);popText('+6',s.door.clone().setY(2));toast('Bravo ! « '+q[1]+' »')})};
    out.push({label:'Entrer · '+s.name,prio:6,fn})}return out});

/* ---------- rue des Tilleuls : 12 houses, each its own type (gal0..gal11) ---------- */
{const SPEC=['maison','chalet','colombage','grande','maison','villa','chalet','maison','grande','colombage','maison','villa'],COLS=[0xf2d7b6,0xb8824a,0xf2e2c4,0xc8644a,0xd8e8f4,0xfbfaf6,0xc89a6a,0xf8d0d8,0x9ab8d8,0xf0e8c0,0xd0e8c8,0xfff0e0],
   PRICE={maison:950,chalet:1650,colombage:1350,grande:2100,villa:2700};let i=0;
 for(const side of [1,-1])for(const x of [-84,-66,-48,48,66,84]){const k=SPEC[i],type='gal'+i,spec=BLD[k];if(!spec||!PLANS[k]){i++;continue}
   SALE[type]=PRICE[k];HNAME[type]=({maison:'Maison',chalet:'Chalet',colombage:'Maison à colombages',grande:'Grande maison',villa:'Villa'}[k])+' des Tilleuls n°'+(i+1);
   PLANS[type]=JSON.parse(JSON.stringify(PLANS[k]));PLANS[type].wc=[COLS[i],...(PLANS[k].wc||[]).slice(1)];
   const off=3+1.2+spec.ld/2,cz=GAL.tilZ+side*off,ry=side>0?PI:0;
   homeReg(lotAt(x,cz,ry,type,{spec,c:COLS[i],veg:true,mail:[0x3a8ae0,0xd23b4b,0x2fbf8a,0xffd84a][i%4]}),type);i++}}

/* ---------- interior of the mall ---------- */
PLANS.shop_mall={w:40,d:24,fl:1,H:4.6,fc:0xe0d8cc,wc:[0xfaf6ee],parts:[],noWin:[0,1,2]};
function mallHouse(){return GAL.h||(GAL.h={id:70,type:'shop_mall',name:'Les Galeries',door:GAL.door,doorRot:0,price:0,shop:'mall'})}
function enterMall(){const h=mallHouse();const fresh=!h.room;enterHouse(h);const R=h.room;if(fresh)furnishMall(R);mallFrames(R);$('houseBar').hidden=true;$('sub').textContent='Centre commercial Les Galeries';
  toast('Bienvenue aux Galeries ! Mode, jouets, déco, épicerie et café : approche-toi d’une boutique.')}
function furnishMall(R){const L0=R.L[0],B=R.base,col=(x,z,hx,hz)=>colBox(B.x+x,B.z+z,hx,hz,0,R.area,0),sp=SPOTS.mall=[];
  /* polished floor + atrium rug */{const f=new THREE.Mesh(wuv(new THREE.PlaneGeometry(39.6,23.6).rotateX(-PI/2),.5),tm(0xf6f2ea,'tiles'));f.position.y=.006;f.receiveShadow=true;L0.add(f);
    const r=new THREE.Mesh(new THREE.CircleGeometry(5.2,40).rotateX(-PI/2),tm(0xe8d8c0,'stone'));r.position.set(0,.01,1);L0.add(r)}
  /* fountain */{const f=G(L0,[0,0,1]);FM(CYL(2.2,2.3,.55,32),tm(0xd8d0c4,'stone'),f,[0,.27,0],null,.005);const wa=new THREE.Mesh(CYL(2,2,.05,32),new THREE.MeshToonMaterial({color:0x7fd0f0,gradientMap:grad,emissive:0x1a4a6a}));wa.position.y=.5;f.add(wa);
    FM(CYL(.22,.3,1.6,14),tm(0xd8d0c4,'stone'),f,[0,1.1,0],null,.004);FM(CYL(.8,.4,.28,20),tm(0xd8d0c4,'stone'),f,[0,1.9,0],null,.004);col(0,1,2.35,2.35);
    R.fx=R.fx||[];R.fx.push(()=>{if(Math.random()>.7)return;const a=Math.random()*TAU,v=R.g.localToWorld(new V3(Math.cos(a)*.25,2.1,1+Math.sin(a)*.25));PA.emit(v.x,v.y,v.z,Math.cos(a)*1,2,Math.sin(a)*1,{c:0xcfeeff,s:.06,life:.8,g:5})});
    sp.push({x:0,z:3.8,r:1.6,label:'Lancer une pièce dans la fontaine (1 pt)',fn:()=>{if(SV.pts<1&&!CHEATON()){toast('Il faut 1 point');return}addPts(-1);const v=R.g.localToWorld(new V3(0,1,1));PA.burst(v.x,v.y,v.z,30,2,{c:()=>hueC(Math.random()),s:.08,life:1,h:1});
      if(Math.random()<.2){addPts(8);toast('Un vœu exaucé : +8 pts !')}else toast('Tu fais un vœu…')}})}
  /* benches around the fountain (with a seat) */[[0,-3.6,0],[-4.6,1,PI/2],[4.6,1,-PI/2]].forEach(([x,z,r])=>{const b=G(L0,[x,0,z],[0,r,0]);bench(b);const c=Math.abs(r)>.1;col(x,z,c?.35:.95,c?.95:.35);
    sp.push({x:x+Math.sin(r)*.9,z:z+Math.cos(r)*.9,r:1,label:'S’asseoir sur le banc',fn:()=>seatBegin('fseat',()=>R.g.localToWorld(new V3(x,.47,z)),()=>r,{x:B.x+x+Math.sin(r)*.9,y:0,z:B.z+z+Math.cos(r)*.9},null,{cp:.3,cd:3.6})})});
  /* big plants */[[-8,-4],[8,-4],[-8,6],[8,6],[-3,9.5],[3,9.5]].forEach(([x,z])=>{const g=G(L0,[x,0,z]);FM(CYL(.5,.4,.8,14),PLAIN(0xfff6ea),g,[0,.4,0],null,.004);FM(CYL(.08,.12,1.6,8),tm(0x8a6a4a,'bark'),g,[0,1.4,0],null,.003);
    FM(new THREE.IcosahedronGeometry(.9,1),PLAIN(0x5aa45a),g,[0,2.5,0],null,.005);FM(new THREE.IcosahedronGeometry(.6,1),PLAIN(0x7ac06a),g,[.4,2.9,.2],null,.004);col(x,z,.5,.5)});
  /* L9 : poubelles du centre commercial (on peut y jeter gobelets et canettes, +3 pts) */if(typeof SNK!=='undefined'){SNK.bins=SNK.bins.filter(b=>!b.mall);L0.updateWorldMatrix(true,false);
    [[-6.9,-4],[6.9,-4],[-6.9,6],[6.9,6],[-1.6,-3.6]].forEach(([x,z])=>{const g=binLook(G(L0,[x,0,z]));col(x,z,.3,.3);SNK.bins.push({g,p:L0.localToWorld(new V3(x,0,z)),mall:1})})}
  /* storefronts: partitions + fascia boards + coloured floors */
  const part=(x,z,w,d)=>{FM(rbox(w,3.4,d,.04,1),PLAIN(0xffffff),L0,[x,1.7,z],null,.004);col(x,z,w/2,d/2)};
  const fascia=(x,z,w,ry,txt,bg)=>{const g=G(L0,[x,3.85,z],[0,ry,0]);FM(rbox(w,.8,.2,.04,1),PLAIN(0xffffff),g,null,null,.004);const m=new THREE.Mesh(new THREE.PlaneGeometry(w-.3,.62),fsignMat(txt,{w:1200,h:Math.round(1200*.62/(w-.3)),bg}));m.position.z=.11;g.add(m)};
  const floor=(x,z,w,d,c)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d).rotateX(-PI/2),FAB(c));m.position.set(x,.011,z);L0.add(m)};
  part(-6.5,-9.7,.3,4.6);part(6.5,-9.7,.3,4.6);
  part(-17.7,-5.5,4.6,.3);part(-17.7,7.5,4.6,.3);part(17.7,-5.5,4.6,.3);part(17.7,7.5,4.6,.3);
  fascia(-13.3,-7.4,12.8,0,'Mode & Accessoires','#e05aa0');fascia(0,-7.4,12.6,0,'Le Coffre à jouets','#e2384a');fascia(13.3,-7.4,12.8,0,'Déco & Maison','#3a6ad8');
  fascia(-15.4,1,12.6,PI/2,'Épicerie fine','#2f9a5a');fascia(15.4,1,12.6,-PI/2,'Café des Galeries','#8a5a3a');
  floor(-13.3,-9.7,12.8,4.6,0xffe6f0);floor(0,-9.7,12.6,4.6,0xfff2c8);floor(13.3,-9.7,12.8,4.6,0xe6eeff);floor(-17.7,1,4.6,12.6,0xe6f6e0);floor(17.7,1,4.6,12.6,0xf6ece0);
  /* mode: round pedestals for the mannequins (dressed at each visit, see mallFrames) */[-17.6,-15.2,-12.8,-10.4].forEach(x=>{FM(CYL(.42,.48,.22,20),PLAIN(0xfff6ea),L0,[x,.11,-8.6],null,.004);col(x,-8.6,.45,.45)});
  /* toys: giant teddy, rocking horse, balloons */{const t=G(L0,[-4.6,0,-10.6]);const fur=PLAIN(0xc8904a);FM(SPH(.7,16,12),fur,t,[0,.7,0],null,.006);FM(SPH(.5,16,12),fur,t,[0,1.65,0],null,.006);[-1,1].forEach(s=>{FM(SPH(.18,10,8),fur,t,[s*.38,2.05,0],null,.004);FM(SPH(.22,10,8),fur,t,[s*.62,.9,.25],null,.004);FM(SPH(.25,10,8),fur,t,[s*.4,.25,.45],null,.004);FM(SPH(.05,8,6),PLAIN(0x1f1a2b),t,[s*.17,1.75,.45],null,0)});
    FM(SPH(.18,10,8),PLAIN(0xf0d8b0),t,[0,1.55,.42],null,.003);FM(SPH(.05,8,6),PLAIN(0x1f1a2b),t,[0,1.6,.6],null,0);FM(new THREE.TorusGeometry(.2,.05,6,16),PLAIN(0xe2384a),t,[0,1.25,.3],[PI/2.5,0,0],0);col(-4.6,-10.6,.8,.8)}
  for(let i=0;i<9;i++){const b=G(L0,[3+(i%3)*.5,2.6+Math.floor(i/3)*.35,-10.8+(i%2)*.3]);FM(SPH(.22,12,10),SHINY([0xe2384a,0xffd23a,0x3a8ae0,0x2fbf8a,0xff7ab0][i%5]),b,null,null,.003);FM(CYL(.005,.005,1.2,4),PLAIN(0xffffff),b,[0,-.8,0],null,0)}
  /* déco: real furniture on display */{const pick=re=>FURN.findIndex(f=>re.test(f[0]));[[/^Canapé/,10.5,-9.6],[/^Lampe/,13,-9.8],[/plante|Monstera/i,16.5,-9.4]].forEach(([re,x,z])=>{const i=pick(re);if(i<0)return;const g=G(L0,[x,0,z]);try{FURN[i][3](g)}catch(e){}col(x,z,.8,.6)})}
  /* épicerie: shelves, fruit crates, checkout */{for(const z of [-3.5,-1,1.5]){const g=G(L0,[-19.6,0,z+1.2]);FM(rbox(.5,2,2.2,.03,1),WOOD(0xd8b48a),g,[0,1,0],null,.004);for(let r=0;r<4;r++)for(let i=0;i<4;i++)FM(rbox(.3,.3,.4,.04,1),FAB([0xd23b4b,0xffd84a,0x3a8ae0,0x2fbf8a,0xff8a2a][Math.abs(i+r+Math.round(z))%5]),g,[.1,.35+r*.48,-.75+i*.5],null,.002);col(-19.6,z+1.2,.3,1.1)}
    for(let k=0;k<3;k++){const c=G(L0,[-16.6,0,-3+k*1.6]);FM(rbox(.9,.5,1.2,.04,1),WOOD(0xc8935a),c,[0,.6,0],[.0,0,-.25],.004);for(let i=0;i<8;i++)FM(SPH(.12,8,6),PLAIN([0xe2384a,0x9ad83a,0xffb02e][k]),c,[(i%2-.5)*.4,.92,-.4+(i>>1)*.25],null,0);col(-16.6,-3+k*1.6,.5,.65)}
    const ck=G(L0,[-16.4,0,5.4]);FM(rbox(1.8,1,.7,.05,1),PLAIN(0x2f9a5a),ck,[0,.5,0],null,.005);FM(rbox(.4,.3,.3,.04,1),PLAIN(0x3a3448),ck,[.5,1.15,0],null,.003);col(-16.4,5.4,.95,.4);
    sp.push({x:-15.4,z:1.6,r:2.2,label:'Épicerie : acheter / vendre',fn:()=>{const st=MKT.stalls.find(s=>s.kind==='mall');if(st)openStall(Object.assign({},st,{title:'Épicerie des Galeries'}))}})}
  /* café: counter + tables */{const ct=G(L0,[19.4,0,1],[0,-PI/2,0]);FM(rbox(4,1.05,.7,.05,1),WOOD(0x8a5a3a),ct,[0,.52,0],null,.005);FM(rbox(4.1,.06,.8,.02,1),PLAIN(0xfff6ea),ct,[0,1.07,0],null,0);FM(rbox(.5,.6,.45,.05,1),SHINY(0xc0c8d8),ct,[-1,1.4,0],null,.003);
    for(let i=0;i<4;i++)FM(CYL(.18,.18,.3,12),PLAIN([0xffd8a0,0xffb7c9,0xc8f0c0,0xfff6ea][i]),ct,[.4+i*.4,1.25,0],null,.002);col(19.4,1,.4,2.05);
    [[16.6,-3.2],[16.6,1.4],[16.6,5.8]].forEach(([x,z],k)=>{const t=G(L0,[x,0,z]);FM(CYL(.5,.5,.05,18),PLAIN(0xffffff),t,[0,.75,0],null,.004);FM(CYL(.05,.05,.75,8),PLAIN(0x2a2733),t,[0,.37,0],null,0);col(x,z,.5,.5);
      [-1,1].forEach(s=>{FM(rbox(.42,.45,.42,.06,1),FAB([0xe2384a,0x3a8ae0,0x2fbf8a][k]),t,[s*.85,.22,0],null,.004);col(x+s*.85,z,.22,.22)});
      sp.push({x:x,z:z+.9,r:.9,label:'S’asseoir au café',fn:()=>seatBegin('fseat',()=>R.g.localToWorld(new V3(x-.85,.47,z)),()=>PI/2,{x:B.x+x,y:0,z:B.z+z+.9},null,{cp:.3,cd:3.4})})});
    sp.push({x:17.9,z:1,r:1.3,label:'Café des Galeries (menu)',fn:()=>snackMenu('Café des Galeries',['cafe','the','choco','glace','crepe','gaufre'])})}
  /* info desk + photo booth near the entrance */{const d=G(L0,[-9,0,9.6]);FM(rbox(2.4,1.05,.9,.08,1),PLAIN(0x3a8ae0),d,[0,.52,0],null,.005);const m=new THREE.Mesh(new THREE.PlaneGeometry(2,.5),fsignMat('Accueil',{w:600,h:150,bg:'#3a8ae0'}));m.position.set(0,1.5,.46);d.add(m);col(-9,9.6,1.2,.45);
    sp.push({x:-9,z:8.5,r:1.2,label:'Plan du centre',fn:()=>toast('Au fond : Mode & Accessoires, Coffre à jouets, Déco & Maison. À gauche : Épicerie. À droite : Café.')})
    const pb=G(L0,[9.5,0,9.8]);FM(rbox(1.6,2.3,1.4,.06,1),PLAIN(0xffd23a),pb,[0,1.15,0],null,.005);const m2=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.4),fsignMat('PHOTO',{w:500,h:150,bg:'#e2384a'}));m2.position.set(0,2.05,.71);pb.add(m2);col(9.5,9.8,.8,.7);
    sp.push({x:9.5,z:8.6,r:1.1,label:'Photomaton (2 pts)',fn:()=>{if(SV.pts<2&&!CHEATON()){toast('Il faut 2 points');return}addPts(-2);const f=$('flash');if(f){f.style.transition='none';f.style.opacity=.9;setTimeout(()=>{f.style.transition='opacity .6s';f.style.opacity=0},60)}act={id:'pose',t:0,dur:1.6,fired:1};toast('Clic ! Quelle jolie photo !')}})}
  /* S8 : un comptoir (caisse) dans chaque boutique pour ouvrir le menu complet (l'épicerie et le café ont déjà le leur) */
  [[-8.3,-9.3,'Mode & Accessoires','#e05aa0',()=>openSheet('tenues')],[1.8,-9.3,'Le Coffre à jouets','#e2384a',()=>openSheet2('Jeux')],[8.1,-9.3,'Déco & Maison','#3a6ad8',()=>openSheet2()]].forEach(([x,z,n,bg,fn])=>{
    const c=G(L0,[x,0,z]);FM(rbox(1.7,1.02,.7,.06,1),WOOD(0xc8935a),c,[0,.51,0],null,.005);FM(rbox(1.8,.06,.8,.02,1),PLAIN(0xfff6ea),c,[0,1.05,0],null,0);
    FM(rbox(.42,.26,.34,.04,1),PLAIN(0x3a3448),c,[.45,1.21,-.05],null,.003);FM(rbox(.34,.16,.04,.02,1),PLAIN(0x9fe8c8),c,[.45,1.42,-.2],[-.3,0,0],0);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.36),fsignMat('Caisse',{w:600,h:144,bg}));m.position.set(0,.7,.36);c.add(m);col(x,z,.9,.4);
    sp.push({x,z:z+1.15,r:1.3,label:'Comptoir · tout le magasin '+n,fn});
    /* J14 : ampoules à la caisse de Déco & Maison */if(n==='Déco & Maison')sp.push({x:x+1.4,z:z+1.15,r:1,label:'Acheter une ampoule 💡 · 15 pts',fn:()=>{if(typeof lumBuy==='function')lumBuy()}})});
  /* menus at the store fronts */sp.push({x:-13.3,z:-6.2,r:2.4,label:'Mode : toutes les tenues',fn:()=>openSheet('tenues')},{x:-9,z:-6.2,r:1.6,label:'Accessoires',fn:()=>openSheet('acc')},{x:-9,z:-6.2,r:1.6,label:'👟 Chaussures',fn:()=>openSheet('chaus')},
    {x:0,z:-6.2,r:2.6,label:'Le Coffre à jouets (catalogue)',fn:()=>openSheet2('Jeux')},{x:13.3,z:-6.2,r:2.6,label:'Déco & Maison (catalogue)',fn:()=>openSheet2()})}
/* frames (depend on the current character): outfits, toys, deco */
function mallFrames(R){if(typeof SFR!=='undefined')SFR.list=[];if(R.frames)freeObj(R.frames);R.frames=G(R.L[0]);try{mallMannequins(R)}catch(e){console.warn('mannequins',e)}if(typeof frameItems!=='function')return;
  const row=(x0,x1,z,ys)=>{const out=[];for(const y of ys)for(let x=x0;x<=x1+.01;x+=.95)out.push({x,y,z,ry:0});return out};
  const O=OUT.map((o,i)=>i).filter(i=>forChar(OUT[i]));frameItems(R,O.map(i=>'o:'+i),row(-19.2,-7.7,-11.8,[1.3,2.15,3]),k=>({k:'o',i:O[k],tab:'tenues',n:OUT[O[k]].n,fx:OUT[O[k]].f}));
  const A=ACC.map((a,i)=>i).filter(i=>!ACC[i].hide&&forChar(ACC[i])).slice(0,10);frameItems(R,A.map(i=>'a:'+i),[...Array(10)].map((_,k)=>({x:-6.32,y:1.2+(k%2)*.85,z:-11.5+Math.floor(k/2)*.85,ry:PI/2})),k=>({k:'a',i:A[k],tab:'acc',n:ACC[A[k]].n}));
  const T_=FURN.map((f,i)=>i).filter(i=>FURN[i][1]==='Jeux');frameItems(R,T_.map(i=>'F:'+i),row(-5.6,5.6,-11.8,[1.3,2.15,3]),k=>({k:'F',i:T_[k],n:FURN[T_[k]][0],cat:'Jeux'}));
  const D_=FURN.map((f,i)=>i).filter(i=>/Salon|Déco|Lumières|Plantes/.test(FURN[i][1]));frameItems(R,D_.slice(0,39).map(i=>'F:'+i),row(7.7,19.2,-11.8,[1.3,2.15,3]),k=>({k:'F',i:D_[k],n:FURN[D_[k]][0],cat:FURN[D_[k]][1]}))}
/* drawn on the town plan */
function galPlan(x,X,Y,k,road){const Z=GAL.streetZ,TZ=GAL.tilZ,M_=GAL.mall;road(-100,Z,100,Z,6,'#f2e6cc');road(-100,TZ,100,TZ,6,'#f2e6cc');road(32,Z,32,TZ,5,'#f2e6cc');road(-32,Z,-32,TZ,5,'#f2e6cc');road(0,-120,0,Z,4,'#f2e6cc');
  x.fillStyle='#e8e2d8';x.fillRect(X(28),Y(-142),56*k,12*k);x.fillStyle='#d8dcef';x.fillRect(X(M_.x+M_.w/2),Y(M_.z+M_.d/2),M_.w*k,M_.d*k);x.strokeStyle='#e2384a';x.lineWidth=1.5*k;x.strokeRect(X(M_.x+M_.w/2),Y(M_.z+M_.d/2),M_.w*k,M_.d*k);
  if(typeof BEACH!=='undefined'){x.fillStyle='#f6e2b4';x.beginPath();x.moveTo(X(BEACH.x0),Y(BEACH.z0));for(let z=BEACH.z0;z<=BEACH.z1;z+=4)x.lineTo(X(BEACH.shore(z)),Y(z));x.lineTo(X(BEACH.x0),Y(BEACH.z1));x.fill();
    x.fillStyle='#7fc8ee';x.beginPath();x.moveTo(X(BEACH.shore(BEACH.z0)),Y(BEACH.z0));for(let z=BEACH.z0;z<=BEACH.z1;z+=4)x.lineTo(X(BEACH.shore(z)),Y(z));x.lineTo(X(210),Y(BEACH.z1));x.lineTo(X(210),Y(BEACH.z0));x.fill();
    const P=BEACH.pier;x.fillStyle='#b5814f';x.fillRect(X(P.x1),Y(P.z+P.w/2),(P.x1-P.x0)*k,P.w*k);road(118,-30,138,-30,3,'#f2e6cc')}
  x.fillStyle='#e2384a';x.font=`800 ${Math.round(9*k)}px system-ui,sans-serif`;x.textAlign='center';x.fillText('Les Galeries',X(M_.x),Y(M_.z)+3*k)}
/* real 3D mannequins: copies of the current character wearing shop outfits, faceless like shop dummies */
function mannequin(oi){if(typeof snapNpc!=='function')return null;const L_=SV.lo;const c=snapNpc({ch:SV.ch,o:oi,h:L_.h,hc:L_.hc,acc:[],e:'#000',sc:1});
  c.traverse(o=>{if(!o.isMesh||!o.material)return;const u=o.material.uniforms;const t=u&&u.uFace&&u.uFace.value;if(t&&t.image){const x=t.image.getContext('2d');x.clearRect(0,0,t.image.width,t.image.height);t.needsUpdate=true}});return c}
function mallMannequins(R){if(R.manq)R.manq.forEach(m=>freeObj(m));R.manq=[];const sp=SPOTS.mall;for(let i=sp.length-1;i>=0;i--)if(sp[i].manq)sp.splice(i,1);
  const O=OUT.map((o,i)=>i).filter(i=>forChar(OUT[i])&&i!==SV.lo.o);const pick=[...O.filter(i=>OUT[i].c===CH.id),...O.filter(i=>OUT[i].f&&OUT[i].c!==CH.id),...O].filter((v,k,a)=>a.indexOf(v)===k).slice(0,4);
  pick.forEach((oi,k)=>{const x=[-17.6,-15.2,-12.8,-10.4][k],m=mannequin(oi);if(!m)return;m.position.set(x,.22,-8.6);m.rotation.y=.25*(k-1.5)*-1;R.L[0].add(m);R.manq.push(m);
    const tag=priceTag(R.L[0],OUT[oi].n,x,.32,-8.08,0,OUT[oi].f?'#ffe6f0':'#fffaf0');R.manq.push(tag);
    sp.push({x,z:-7.6,r:.85,manq:1,label:'Essayer · '+OUT[oi].n,fn:()=>{shopPick('o',oi,'tenues');toast('Essayage : '+OUT[oi].n)}})})}
