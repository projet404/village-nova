'use strict';
/* ===== Passage des Boutiques: walk-in shops — Boutique de mode (existing building, now with an interior),
   new Animalerie and new Salon de coiffure. Everything is bought on the spot (wardrobe preview + buy bar). ===== */
SHOPDEF.animalerie={n:'Animalerie',c:0x2f9a6a,aw:'#2fbf8a',wc:0xe8f6ea};
SHOPDEF.coiffeur={n:'Salon de coiffure',c:0x8a4ad8,aw:'#9a5cff',wc:0xf4eefe};
/* ---- the passage: from the rue de l'Ouest (gap between two gardens) to a small square ---- */
const PASS={x:-44.2};
pathStrip([[PASS.x,-3.6],[PASS.x,-20],[PASS.x,-45]],2.4,cobM);occ(PASS.x-1.3,-45,PASS.x+1.3,-3.6);
lampPost(PASS.x+1.6,-18);lampPost(PASS.x+1.6,-33);
{const g=G(S,[PASS.x,0,-4.6]);[-1,1].forEach(s=>{FM(CYL(.09,.11,3.1,10),PLAIN(0x2a2733),g,[s*1.45,1.55,0],null,.004);colCirc(PASS.x+s*1.45,-4.6,.14)});
 FM(rbox(3.2,.12,.14,.04,1),PLAIN(0x2a2733),g,[0,3.05,0],null,.004);const m=new THREE.Mesh(new THREE.PlaneGeometry(2.8,.55),fsignMat('Passage des Boutiques',{bg:'#3a2a4a',fg:'#ffe6a0',br:'#ffd23a',w:1024,h:200}));m.position.set(0,2.65,.08);g.add(m);
 const b=m.clone();b.rotation.y=PI;b.position.z=-.08;g.add(b);for(let i=0;i<7;i++){const k=FM(SPH(.05,8,6),LIT([0xff8ac8,0xffd23a,0x7fd8ff][i%3]),g,[-1.4+i*.47,3.14,0],null,0)}}
const SHOPL={};
SHOPL.animalerie=lotAt(-51.4,-26.6,PI/2,null,{spec:{lw:12,ld:12,bd:6,b:g=>shopB(g,'animalerie')},hedge:true});
SHOPL.coiffeur=lotAt(-51.4,-39.4,PI/2,null,{spec:{lw:12,ld:12,bd:6,b:g=>shopB(g,'coiffeur')},hedge:true});
['animalerie','coiffeur'].forEach(k=>{const L_=SHOPL[k];VILLAGE.shops.push({kind:k,name:SHOPDEF[k].n,door:L_.door,doorRot:L_.doorRot})});
/* shop-front details */
{const P=SHOPL.coiffeur.P,bz=SHOPL.coiffeur.bz;const pole=G(P,[2.9,0,bz+3.35]);FM(CYL(.06,.06,.12,10),SHINY(0xd9a441),pole,[0,2.45,0],null,0);FM(CYL(.06,.06,.12,10),SHINY(0xd9a441),pole,[0,1.45,0],null,0);
 const st=document.createElement('canvas');st.width=64;st.height=256;const x=st.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,64,256);for(let i=-4;i<12;i++){x.fillStyle=i%2?'#e2384a':'#3a6ad8';x.beginPath();x.moveTo(0,i*32);x.lineTo(64,i*32-40);x.lineTo(64,i*32-20);x.lineTo(0,i*32+20);x.fill()}
 const tx=new THREE.CanvasTexture(st);tx.wrapT=THREE.RepeatWrapping;const cyl=new THREE.Mesh(CYL(.05,.05,.9,16),new THREE.MeshBasicMaterial({map:tx}));cyl.position.y=1.95;pole.add(cyl);FM(SPH(.07,10,8),SHINY(0xd9a441),pole,[0,2.55,0],null,0);
 VILLAGE.anim.push(t=>{tx.offset.y=(t*.4)%1})}
{const P=SHOPL.animalerie.P,bz=SHOPL.animalerie.bz;const dh=G(P,[-3.2,0,bz+4.6],[0,.4,0]);FM(rbox(.8,.6,.8,.04,1),WOOD(0xc8935a),dh,[0,.3,0],null,.004);
 [-1,1].forEach(s=>{const r=FM(new THREE.BoxGeometry(.6,.06,.95),PLAIN(0xd23b4b),dh,[s*.22,.78,0],[0,0,s*-.7],.003)});FM(new THREE.CircleGeometry(.18,16),PLAIN(0x2a1a24),dh,[0,.28,.41],null,0);
 const bw=G(P,[-2.4,0,bz+4.9]);FM(CYL(.14,.11,.08,14),SHINY(0x3a8ae0),bw,[0,.04,0],null,.003)}

/* ---- interiors (reuse the house rooms: walls that fade, collisions, « Sortir ») ---- */
PLANS.shop_mode={w:11,d:9,fl:1,fc:0xd8b89a,wc:[0xfbe8f0],parts:[],noWin:[0,2]};
PLANS.shop_animalerie={w:11,d:9,fl:1,fc:0xc8a878,wc:[0xe8f6ea],parts:[]};
PLANS.shop_coiffeur={w:10,d:8,fl:1,fc:0x5a4a6a,wc:[0xf4eefe],parts:[],noWin:[0,1]};
const SHOPH={};
function shopHouse(s){const id={mode:60,animalerie:61,coiffeur:62}[s.kind];return SHOPH[s.kind]||(SHOPH[s.kind]={id,type:'shop_'+s.kind,name:s.name,door:s.door,doorRot:s.doorRot,price:0,shop:s.kind})}
const inShop=()=>inRoom&&inRoom.h.shop;
/* thumbnails (rendered by the wardrobe) shown in frames */
const TTX={};function thumbTex(key){if(TTX[key])return TTX[key];const t=new THREE.Texture();t.anisotropy=4;TTX[key]=t;want(key);
  const fill=()=>{if(THUMB[key]){const im=new Image();im.onload=()=>{t.image=im;t.needsUpdate=true};im.src=THUMB[key]}else setTimeout(fill,400)};fill();return t}
function frame(par,key,w,h,x,y,z,ry,col){const g=G(par,[x,y,z],[0,ry,0]);FM(rbox(w+.12,h+.12,.06,.02,1),PLAIN(col||0xd9a441),g,null,null,.004);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:0xfff6ee,map:thumbTex(key)}));m.position.z=.035;g.add(m);return g}
function priceTag(par,txt,x,y,z,ry,bg){const m=new THREE.Mesh(new THREE.PlaneGeometry(.62,.2),new THREE.MeshBasicMaterial({map:signTex(txt,bg||'#fffaf0','#2a1a3a',512,160),transparent:true}));m.position.set(x,y,z);m.rotation.y=ry||0;par.add(m);return m}
function shopPick(k,i,tabName){openSheet(tabName);const key=k==='e'?EYEC[i][0]:i,own=priceOf(k,i)===0||owns(k,key);if(own){cancelPreview();wear(k,i,true)}else{if(pending)applyLO();pending={k,i};wear(k,i,false)}renderBody()}
/* interactive spots inside the current shop: {x,z,label,fn,r} in room-local coordinates */
const SPOTS={};
function furnishShop(kind,R){const L0=R.L[0],B=R.base,col=(x,z,hx,hz)=>colBox(B.x+x,B.z+z,hx,hz,0,R.area,0),sp=SPOTS[kind]=[];
  const counter=(x,z,ry)=>{const g=G(L0,[x,0,z],[0,ry,0]);FM(rbox(2,1,.7,.05,1),WOOD(0xa8733a),g,[0,.5,0],null,.005);FM(rbox(2.1,.06,.8,.02,1),PLAIN(0xfff6ea),g,[0,1.02,0],null,.003);FM(rbox(.4,.25,.3,.04,1),PLAIN(0x3a3448),g,[.6,1.18,0],null,.003);col(x,z,1.05,.4);return g};
  const plant=(x,z)=>{const g=G(L0,[x,0,z]);FM(CYL(.22,.17,.4,12),PLAIN(0xe8e0d4),g,[0,.2,0],null,.004);for(let i=0;i<6;i++){const l=FM(SPH(1,8,6),PLAIN(i%2?0x4a9a4a:0x6ac06a),g,[Math.cos(i)*.15,.55+i*.05,Math.sin(i)*.15],[i,0,.6],.003);l.scale.set(.08,.25,.03)}col(x,z,.22,.22)};
  const rug=(x,z,w,d,c)=>FM(rbox(w,.02,d,.01,1),FAB(c),L0,[x,.012,z],null,0);
  if(kind==='mode'){counter(3.5,3.05,PI);plant(-4.8,-3.7);plant(-4.9,3.7);rug(0,.6,4.4,3,0xffb7c9);
    /* fitting room */{const g=G(L0,[-4.3,0,-2.6]);FM(rbox(1.6,2.4,.08,.02,1),PLAIN(0xfff6ea),g,[0,1.2,-.8],null,.004);[-1,1].forEach(s=>FM(rbox(.08,2.4,1.6,.02,1),PLAIN(0xfff6ea),g,[s*.8,1.2,0],null,.004));
      FM(CYL(.02,.02,1.6,6),SHINY(0xd9a441),g,[0,2.3,.78],[0,0,PI/2],0);for(let i=0;i<7;i++)FM(CYL(.09,.11,2.1,10,true),FAB(0xd23b4b),g,[-.66+i*.2,1.22,.8],null,0);
      const sg=priceTag(g,'Cabine',0,2.55,.82,0,'#ffe6f0');col(-4.3,-2.6,.85,.85);sp.push({x:-4.3,z:-1.4,r:1.3,label:'Cabine d’essayage',fn:()=>{toast('Essaie toutes les tenues !');openSheet('tenues')}})}
    /* clothes rack */{const g=G(L0,[3.8,0,1.6],[0,-PI/2,0]);[-1,1].forEach(s=>{FM(CYL(.03,.03,1.6,6),PLAIN(0x3a3448),g,[s*.9,.8,0],null,0);FM(rbox(.1,.04,.5,.02,1),PLAIN(0x3a3448),g,[s*.9,.02,0],null,0)});FM(CYL(.02,.02,1.9,6),SHINY(0xc0c8d8),g,[0,1.55,0],[0,0,PI/2],0);
      for(let i=0;i<8;i++){const c=[0xd23b4b,0x3a6ad8,0x2fbf8a,0xffd84a,0x9a5cff,0xff8ac8,0xf4f2f0,0x2a2733][i];const h=G(g,[-.75+i*.21,1.55,0]);FM(TOR(.04,.006,PI,8),SHINY(0xc0c8d8),h,[0,.02,0],[0,PI/2,0],0);FM(rbox(.05,.55,.42,.03,1),FAB(c),h,[0,-.3,0],null,.003)}
      col(3.8,1.6,.3,1);sp.push({x:2.9,z:1.6,r:1.4,label:'Portant : toutes les tenues',fn:()=>openSheet('tenues')})}
    /* accessory shelf */{const g=G(L0,[-5.35,0,1.2],[0,PI/2,0]);FM(rbox(2,1.9,.4,.03,1),WOOD(0xd8b48a),g,[0,.95,0],null,.004);for(let r=0;r<3;r++){FM(rbox(1.9,.04,.42,.01,1),WOOD(0xa8733a),g,[0,.5+r*.55,.02],null,0);
        for(let i=0;i<4;i++){const c=[0xe8cf8a,0x3a6ad8,0xb83a4a,0xffd84a,0x2a2733,0xff8ac8][(i+r*2)%6],x=-.7+i*.47,y=.52+r*.55;if((i+r)%2)FM(new THREE.SphereGeometry(.12,12,8,0,TAU,0,PI/2),FAB(c),g,[x,y,.05],null,.003);else{FM(CYL(.16,.16,.02,14),FAB(c),g,[x,y+.01,.05],null,.003);FM(CYL(.08,.09,.12,12),FAB(c),g,[x,y+.08,.05],null,.003)}}}
      col(-5.35,1.2,.25,1.05);sp.push({x:-4.5,z:1.2,r:1.4,label:'Accessoires',fn:()=>openSheet('acc')})}
    /* dress forms */[[-1.6,3.1,0xffb7c9],[1.6,3.1,0x7fb8ff]].forEach(([x,z,c])=>{const m=G(L0,[x,0,z]);FM(CYL(.2,.25,.06,14),PLAIN(0x2a2733),m,[0,.03,0],null,0);FM(CYL(.03,.03,.9,8),PLAIN(0x2a2733),m,[0,.5,0],null,0);
      FM(lathe([[0,0],[.42,.02],[.26,.55],[.18,.85],[.12,1],[0,1.05]]),FAB(c),m,[0,.85,0],null,.006);FM(SPH(.12,12,10),PLAIN(0xf4efe8),m,[0,2.05,0],null,.004);col(x,z,.4,.4)})}
  else if(kind==='animalerie'){
    /* ===== parc animalier : un enclos par espèce (décor adapté, petit groupe d'animaux qui se promènent), un panneau « Adopter » devant chaque barrière.
       Les positions des enfants directs de L0 et des col() sont étirées par boutiques.js : on donne donc les coordonnées finales divisées par SXa/SZa. ===== */
    const SZ_=(typeof SHOPSZ!=='undefined'&&SHOPSZ.animalerie)||[11,9,11,9],SXa=SZ_[2]/SZ_[0],SZa=SZ_[3]/SZ_[1],W2=SZ_[2]/2,D2=SZ_[3]/2;
    const at=(x,z,ry)=>G(L0,[x/SXa,0,z/SZa],[0,ry||0,0]),colF=(x,z,hx,hz)=>col(x/SXa,z/SZa,hx,hz);
    /* entrance plaza : counter, aquarium, food shelves, plants */
    {const c=counter(9.5/SXa,(D2-4.3)/SZa,0);}
    plant(-2.6/SXa,(D2-1)/SZa);plant(2.6/SXa,(D2-1)/SZa);plant(-16/SXa,(D2-1)/SZa);plant(16/SXa,(D2-1)/SZa);
    {const AX=-9.5,AZ=D2-4.6,g=at(AX,AZ);FM(rbox(2.6,.8,.9,.03,1),WOOD(0x6b4a34),g,[0,.4,0],null,.004);const gl=new THREE.Mesh(new THREE.BoxGeometry(2.5,1,.8),new THREE.MeshToonMaterial({color:0x7fd0f0,gradientMap:grad,transparent:true,opacity:.42}));gl.position.y=1.32;g.add(gl);
      for(let i=0;i<9;i++)FM(new THREE.ConeGeometry(.03,.25+i%3*.1,5),PLAIN(0x4aa04a),g,[-1.1+i*.27,.95+.1,(i%2-.5)*.4],null,0);const fish=[];for(let i=0;i<6;i++){const f=G(g,[0,1.3,0]);const c=[0xff8a2a,0xffd23a,0x3a8ae0,0xff6ab0,0xffffff,0x2fbf8a][i];const b=FM(SPH(.07,10,8),PLAIN(c),f,null,null,.002);b.scale.set(1.5,1,.6);FM(new THREE.ConeGeometry(.05,.08,4),PLAIN(c),f,[-.12,0,0],[0,0,PI/2],0);fish.push({f,i})}
      R.fx=R.fx||[];R.fx.push(t=>fish.forEach(({f,i})=>{const a=t*(.4+i*.07)+i*1.3;f.position.set(Math.cos(a)*1,1.15+Math.sin(a*1.7+i)*.25,Math.sin(a)*.25);f.rotation.y=Math.atan2(-Math.cos(a)*.25,-Math.sin(a))}));
      colF(AX,AZ,1.3,.45);sp.push({x:AX/SXa,z:(AZ+1.1)/SZa,r:1.3,label:'Regarder les poissons',fn:()=>{toast('Les poissons font des bulles !');const v=R.g.localToWorld(new V3(AX,1.6,AZ));PA.burst(v.x,v.y,v.z,20,.8,{c:0xdff6ff,s:.07,life:1.2,h:4,g:-1})}})}
    [-12.5,12.5].forEach(x=>{const g=at(x,D2-.35,PI);FM(rbox(2.4,1.8,.4,.03,1),WOOD(0xd8b48a),g,[0,.9,0],null,.004);for(let r=0;r<3;r++)for(let i=0;i<5;i++)FM(rbox(.3,.36,.22,.05,1),FAB([0xd23b4b,0xffd84a,0x3a8ae0,0x2fbf8a,0xff8a2a][(i+r)%5]),g,[-.9+i*.45,.4+r*.55,.06],null,.003);colF(x,D2-.35,1.25,.25)});
    /* habitats */
    const HB=['jardin','chenil','foret','pre','bambou','hibou','lave','arcenciel','lave','zen','chenil','neige','chenil','mare','foret','lave','paille','paille','pre','mare','mare','paille'];
    const GC={jardin:0x8fd07a,chenil:0x9ad27a,foret:0x5f8a3e,pre:0xa8dc78,bambou:0x7cbf6a,hibou:0x6a8a4a,lave:0x4a3a3a,arcenciel:0xffd6ec,zen:0xeee2c4,neige:0xf4f8ff,mare:0x8fd07a,paille:0xe8c870};
    const PW=4.8,PD=3.6,hw=PW/2,hd=PD/2;
    const tree=(g,x,z,s=1,c)=>{FM(CYL(.08*s,.11*s,1.1*s,8),WOOD(0x7a5030),g,[x,.55*s,z],null,.003);FM(SPH(.55*s,10,8),PLAIN(c||0x4f9a3e),g,[x,1.35*s,z],null,.004)};
    const pine=(g,x,z,s=1,c)=>{FM(CYL(.06*s,.08*s,.5*s,6),WOOD(0x7a5030),g,[x,.25*s,z],null,0);for(let k=0;k<3;k++)FM(new THREE.ConeGeometry((.55-k*.14)*s,.6*s,8),PLAIN(c||0x3f7f4a),g,[x,(.6+k*.32)*s,z],null,.003)};
    const rock=(g,x,z,s=1,c)=>{const m=FM(new THREE.DodecahedronGeometry(.3*s,0),PLAIN(c||0x9a948c),g,[x,.12*s,z],[x,z,0],.003);m.scale.y=.6};
    const bush=(g,x,z,s=1,c)=>{FM(SPH(.3*s,8,6),PLAIN(c||0x5aa84a),g,[x,.2*s,z],null,.003)};
    const pond=(g,x,z,rx,rz,c)=>{const m=FM(CYL(1,1,.03,24),PLAIN(c||0x5ab8e8),g,[x,.045,z],null,0);m.scale.set(rx,1,rz);const e=FM(CYL(1.06,1.06,.025,24),PLAIN(0xb8b0a0),g,[x,.038,z],null,0);e.scale.set(rx,1,rz);
      for(let k=0;k<3;k++)FM(CYL(.13,.13,.01,10),PLAIN(0x4aa04a),g,[x+Math.cos(k*2.1)*rx*.5,.065,z+Math.sin(k*2.1)*rz*.5],null,0);for(let k=0;k<5;k++)FM(CYL(.012,.012,.5,4),PLAIN(0x6a8a3a),g,[x+rx*.95*Math.cos(k*.3+2.6),.25,z+rz*.95*Math.sin(k*.3+2.6)],null,0)};
    const kennel=(g,x,z,c)=>{const k=G(g,[x,0,z],[0,.3,0]);FM(rbox(.8,.55,.7,.03,1),WOOD(c||0xd23b4b),k,[0,.28,0],null,.004);[-1,1].forEach(s=>FM(rbox(.5,.04,.8,.01,1),WOOD(0x5a3a2a),k,[s*.21,.68,0],[0,0,-s*.75],.003));FM(rbox(.3,.34,.02,.02,1),PLAIN(0x2a2026),k,[0,.2,.36],null,0)};
    const ball=(g,x,z,c)=>FM(SPH(.1,10,8),PLAIN(c||0xff5a5a),g,[x,.1,z],null,.002);
    const hay=(g,x,z)=>{FM(CYL(.3,.3,.55,12),PLAIN(0xe8c454),g,[x,.3,z],[0,0,PI/2],.003)};
    const trough=(g,x,z)=>{FM(rbox(1,.3,.35,.03,1),WOOD(0x8a6040),g,[x,.15,z],null,.003);FM(rbox(.9,.02,.27,.01,1),PLAIN(0x6ab8e8),g,[x,.29,z],null,0)};
    const deco={
      jardin:g=>{const ct=G(g,[-1.4,0,-.8]);FM(CYL(.06,.06,1.3,8),PLAIN(0xd8c0a0),ct,[0,.65,0],null,0);FM(CYL(.06,.06,.8,8),PLAIN(0xd8c0a0),ct,[.4,.4,.2],null,0);[[0,1.3,0,.4],[.4,.8,.2,.3],[0,.5,0,.35]].forEach(([x,y,z,r])=>FM(CYL(r,r,.06,14),FAB(0xb88aff),ct,[x,y,z],null,.003));
        bush(g,1.6,-1,1.1,0xff8ac8);bush(g,1.9,-.6,.8);ball(g,.6,.6,0xffd84a)},
      chenil:g=>{kennel(g,-1.5,-.9);ball(g,.8,.4);bush(g,1.8,-1.1);rock(g,1.2,-1.2,.8)},
      foret:g=>{tree(g,-1.5,-1,1.15);tree(g,1.4,-1.1,1.0,0x3f8a3a);bush(g,-.4,-1.3,1);bush(g,1.9,.2,.8);for(let k=0;k<6;k++)FM(new THREE.ConeGeometry(.12,.35,5),PLAIN(0x4a9a3a),g,[-2+k*.75,.17,1.1-(k%2)*.3],[.3,k,0],0)},
      pre:g=>{bush(g,-1.7,-1.1,1);for(let k=0;k<7;k++){const x=-1.2+k*.45,z=-.9+(k%2)*.3;FM(new THREE.ConeGeometry(.05,.22,6),PLAIN(0xff8a2a),g,[x,.11,z],[PI,0,0],0);FM(new THREE.ConeGeometry(.04,.12,4),PLAIN(0x4aa04a),g,[x,.26,z],null,0)}
        for(let k=0;k<8;k++)FM(SPH(.05,6,4),PLAIN([0xffffff,0xffd84a,0xff8ac8][k%3]),g,[-2+k*.55,.06,.9-(k%3)*.25],null,0)},
      bambou:g=>{for(let k=0;k<14;k++){const x=-2+(k%7)*.18+(k>6?3.2:0),z=-1.3+((k*7)%5)*.12;FM(CYL(.04,.04,2.2,6),PLAIN(k%2?0x7ac04a:0x5aa83a),g,[x,1.1,z],[0,0,(k%3-1)*.05],0);FM(new THREE.ConeGeometry(.12,.35,4),PLAIN(0x4a9a3a),g,[x,2.2,z],null,0)}rock(g,0,-1,1.2)},
      hibou:g=>{tree(g,1.4,-1,1.25,0x3f7f3a);FM(CYL(.35,.4,.45,12),WOOD(0x8a6040),g,[-1.2,.22,-.8],null,.003);FM(CYL(.3,.3,.02,12),WOOD(0xd8b48a),g,[-1.2,.46,-.8],null,0);const n=FM(new THREE.TorusGeometry(.22,.08,6,14),PLAIN(0xa87840),g,[-1.2,.52,-.8],[PI/2,0,0],0);bush(g,0,-1.2,.9)},
      lave:g=>{for(let k=0;k<5;k++)rock(g,-1.9+k*.95,-1.2+(k%2)*.3,1.1+(k%3)*.3,0x3a3034);const m=new THREE.MeshBasicMaterial({color:0xff6a1a});[[-1,-.5,.8],[.6,-.7,1.1],[1.6,.3,.6]].forEach(([x,z,l])=>{const c=new THREE.Mesh(new THREE.BoxGeometry(l,.02,.09),m);c.position.set(x,.03,z);c.rotation.y=x;g.add(c)})},
      arcenciel:g=>{[0xff5a5a,0xffa54a,0xffe14a,0x5ad86a,0x4aa8ff,0xa86aff].forEach((c,k)=>FM(new THREE.TorusGeometry(1.5-k*.09,.05,6,28,PI),PLAIN(c),g,[0,0,-1.3],null,0));[-1.6,1.6].forEach(x=>FM(SPH(.32,10,8),PLAIN(0xffffff),g,[x,.15,-1.3],null,.003));for(let k=0;k<5;k++)FM(SPH(.07,6,4),PLAIN(0xffb7e0),g,[-1.8+k*.9,.07,.8],null,0)},
      zen:g=>{const tr=G(g,[0,0,-1.25]);[-.6,.6].forEach(x=>FM(CYL(.06,.07,1.5,8),PLAIN(0xd8392b),tr,[x,.75,0],null,.003));FM(rbox(1.7,.1,.14,.03,1),PLAIN(0xd8392b),tr,[0,1.5,0],null,.003);FM(rbox(1.4,.07,.1,.02,1),PLAIN(0xd8392b),tr,[0,1.25,0],null,0);
        rock(g,-1.6,.2,1.1,0x8a8478);rock(g,1.5,-.2,.9,0x8a8478);for(let k=0;k<4;k++){const r_=FM(new THREE.TorusGeometry(.35+k*.2,.012,4,24),PLAIN(0xd8ccb0),g,[-1.6,.025,.2],[PI/2,0,0],0)}pine(g,1.9,-1.2,.9,0x2f6a3a)},
      neige:g=>{pine(g,-1.6,-1.1,1.2,0x2f6a4a);pine(g,1.6,-1.2,1,0x2f6a4a);[[-.2,-1.1,1.3],[1,.6,.9],[-1.8,.7,.8]].forEach(([x,z,s])=>{const m=FM(SPH(.4*s,10,6),PLAIN(0xffffff),g,[x,0,z],null,.003);m.scale.y=.45});const sm=G(g,[.5,0,-1.2]);FM(SPH(.25,10,8),PLAIN(0xffffff),sm,[0,.25,0],null,.003);FM(SPH(.17,10,8),PLAIN(0xffffff),sm,[0,.6,0],null,.003);FM(new THREE.ConeGeometry(.03,.12,5),PLAIN(0xff8a2a),sm,[0,.6,.18],[PI/2,0,0],0)},
      mare:g=>{pond(g,.3,-.3,1.5,.9);bush(g,-1.9,-1.2,1);bush(g,2,1,.8);rock(g,-1.8,.9,.8)},
      paille:g=>{hay(g,-1.6,-1.2);hay(g,-1.0,-1.25);trough(g,1.3,-1.25);FM(rbox(1,.02,.8,.01,1),PLAIN(0xd8b048),g,[.2,.025,.4],[0,.4,0],0)}};
    /* pens: 6 per row, 4 rows, aisle in front of each row */
    const BIG=[6,7,17,21],FLOCK=[16,18,19],SPAN=PW+.8,ROWS=[-11.4,-5.6,.2,6.0];
    R.pens=[];PETS.map((p,i)=>i).slice(0,24).forEach((i,k)=>{const X=(k%6-2.5)*SPAN,Z=ROWS[Math.floor(k/6)],hb=HB[i]||'jardin',g=at(X,Z);
      FM(rbox(PW,.03,PD,.01,1),PLAIN(GC[hb]),g,[0,.016,0],null,0);(deco[hb]||deco.jardin)(g);
      /* fence: posts + rails, gate opening in front */
      const rail=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/.6));const r=Math.atan2(x1-x0,z1-z0);[.3,.6].forEach(y=>FM(rbox(.05,.06,L,.02,1),WOOD(0xfff6ea),g,[(x0+x1)/2,y,(z0+z1)/2],[0,r,0],.002));
        for(let j=0;j<=n;j++)FM(rbox(.08,.72,.08,.02,1),WOOD(0xf4e6d0),g,[x0+(x1-x0)*j/n,.36,z0+(z1-z0)*j/n],null,0)};
      rail(-hw,-hd,hw,-hd);rail(-hw,-hd,-hw,hd);rail(hw,-hd,hw,hd);rail(-hw,hd,-.75,hd);rail(.75,hd,hw,hd);
      colF(X,Z-hd,hw,.06);colF(X-hw,Z,.06,hd);colF(X+hw,Z,.06,hd);colF(X-(hw+.75)/2,Z+hd,(hw-.75)/2,.06);colF(X+(hw+.75)/2,Z+hd,(hw-.75)/2,.06);
      /* gate arch with the name and the price */
      [-.75,.75].forEach(x=>FM(rbox(.1,1.55,.1,.02,1),WOOD(0xa8733a),g,[x,.78,hd],null,.003));FM(rbox(1.75,.34,.06,.03,1),WOOD(0xa8733a),g,[0,1.6,hd],null,.003);
      const tag=priceTag(g,PETS[i].n+' · '+(owns('p',i)?'Adopté ♥':CHEAT()?'Gratuit':PETP[i]+' pts'),0,1.6,hd+.04,0,'#fff6d8');tag.scale.set(2.5,1.4,1);
      /* little group of animals */
      const n=FLOCK.includes(i)?3:2,herd=[];for(let a=0;a<n;a++){const st=a===1?0:1,P=buildPetModel(i,st);P.fx=[];P.root.scale.setScalar(BIG.includes(i)?1:1.15);
        P.root.position.set(-1+a*1,0,-.2+(a%2)*.5);P.yaw=rnd(-1,1);P.root.rotation.y=P.yaw;g.add(P.root);herd.push({P,wait:rnd(0,3),tg:null})}
      R.pens.push({i,X,Z,herd});
      sp.push({x:X/SXa,z:(Z+hd+.95)/SZa,r:1.25,label:'Adopter · '+PETS[i].n,fn:()=>{shopPick('p',i,'pet');toast(owns('p',i)?`${PETS[i].n} te suit maintenant !`:`${PETS[i].n} · ${PETP[i]} pts : touche Acheter pour l’adopter`)}})});
    /* animals wander inside their pen, in small groups */
    const pick=(q,herd)=>{const m=herd[Math.floor(Math.random()*herd.length)].P.root.position;const near=Math.random()<.5&&m!==q.P.root.position;
      const x=near?m.x+rnd(-.9,.9):rnd(-hw+.55,hw-.55),z=near?m.z+rnd(-.7,.7):rnd(-hd+.5,hd-.55);return new V3(clamp(x,-hw+.5,hw-.5),0,clamp(z,-hd+.45,hd-.5))};
    R.fx=R.fx||[];R.fx.push((t,dt)=>{if(!dt)return;dt=Math.min(dt,.05);const sv=pet;try{R.pens.forEach(pn=>{const ctx={pos:new V3(pl.position.x-R.base.x-pn.X,0,pl.position.z-R.base.z-pn.Z),yaw:0,spd:0,act:null,jumped:false};
      pn.herd.forEach(q=>{const P=q.P,p=P.root.position;if(q.wait>0){q.wait-=dt;P.goal=new V3(p.x,0,p.z)}else{if(!q.tg)q.tg=pick(q,pn.herd);const dx=q.tg.x-p.x,dz=q.tg.z-p.z,d=Math.hypot(dx,dz);
        if(d<.3){q.tg=null;q.wait=rnd(1.5,5);P.goal=new V3(p.x,0,p.z)}else{const s=Math.min(d,.55)/d;P.goal=new V3(p.x+dx*s,0,p.z+dz*s)}}
        pet=P;updatePet(dt,t,ctx);p.x=clamp(p.x,-hw+.4,hw-.4);p.z=clamp(p.z,-hd+.35,hd-.4)})})}finally{pet=sv}})}
  else if(kind==='coiffeur'){counter(3.3,2.6,PI);plant(4.4,-3.2);rug(0,1.2,3,2,0xd0c0ff);
    /* checker floor */{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=(i+j)%2?'#2a2638':'#f4f0f8';x.fillRect(i*32,j*32,32,32)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(5,4);
      const f=new THREE.Mesh(new THREE.PlaneGeometry(9.8,7.8).rotateX(-PI/2),new THREE.MeshToonMaterial({map:t,gradientMap:grad}));f.position.y=.006;f.receiveShadow=true;L0.add(f)}
    /* 3 styling chairs facing mirrors on the back wall */
    [-3,0,3].forEach((x,k)=>{const z=-2.4;const g=G(L0,[x,0,z],[0,PI,0]);FM(CYL(.28,.32,.06,16),SHINY(0xc0c8d8),g,[0,.03,0],null,0);FM(CYL(.06,.06,.45,10),SHINY(0xc0c8d8),g,[0,.28,0],null,0);
      FM(rbox(.62,.16,.58,.06,1),FAB(0x9a5cff),g,[0,.55,0],null,.004);FM(rbox(.62,.75,.14,.06,1),FAB(0x9a5cff),g,[0,.98,-.26],null,.004);[-1,1].forEach(s=>FM(rbox(.08,.1,.5,.03,1),FAB(0x2a2733),g,[s*.33,.75,0],null,.003));
      const mr=G(L0,[x,1.6,-3.86]);FM(rbox(1.1,1.4,.06,.03,1),SHINY(0xd9a441),mr,null,null,.004);const mm=new THREE.Mesh(new THREE.PlaneGeometry(.95,1.25),new THREE.MeshToonMaterial({color:0xb8d4ea,gradientMap:grad,emissive:0x203848}));mm.position.z=.04;mr.add(mm);
      FM(rbox(1.2,.06,.35,.02,1),PLAIN(0xfff6ea),L0,[x,.95,-3.75],null,0);for(let i=0;i<3;i++)FM(CYL(.03,.035,.16+i*.03,8),PLAIN([0xff8ac8,0x7fd8ff,0xffd84a][i]),L0,[x-.3+i*.3,1.06,-3.72],null,0);
      col(x,z,.35,.35);sp.push({x,z:z+.95,r:.9,label:'S’installer · essayer une coiffure',fn:()=>{seatBegin('fseat',()=>R.g.localToWorld(g.position.clone().setY(.6)),()=>PI,{x:R.base.x+g.position.x,y:0,z:R.base.z+g.position.z+.95},'Se lever',{cy:.35,cp:.22,cd:2.3});setTimeout(()=>{openSheet('coiffures');toast('Choisis une coiffure : tu la vois dans le miroir !')},120)}})});
    /* wig wall: every hairstyle of this character in frames */
    R.wig=G(L0);
    /* wash basin */{const g=G(L0,[4.55,0,-1],[0,-PI/2,0]);FM(rbox(.9,.85,.6,.04,1),PLAIN(0x3a3448),g,[0,.42,0],null,.004);FM(CYL(.3,.22,.2,16,true),PLAIN(0xffffff),g,[0,.95,0],null,.003);FM(CYL(.02,.02,.3,6),SHINY(0xc0c8d8),g,[0,1.15,-.25],null,0);col(4.55,-1,.32,.47)}}
}
/* frames that depend on the current character, rebuilt at each visit */
function refreshShopFrames(kind,R){if(R.frames)R.frames.parent.remove(R.frames);const g=R.frames=G(R.L[0]);const sp=SPOTS[kind];if(sp)for(let i=sp.length-1;i>=0;i--)if(sp[i].dyn)sp.splice(i,1);
  if(kind==='mode'){const L_=OUT.map((o,i)=>i).filter(i=>forChar(OUT[i])).sort((a,b)=>(OUT[b].c===CH.id)-(OUT[a].c===CH.id)).slice(0,8);
    L_.forEach((i,k)=>{const back=k<5,x=back?-2.6+k*1.35:5.4,z=back?-4.35:-2.2+(k-5)*1.6,ry=back?0:-PI/2;const st=G(g,[x,0,z],[0,ry,0]);FM(CYL(.03,.03,1.2,6),PLAIN(0x3a3448),st,[0,.6,.05],null,0);
      frame(st,'o:'+i,.75,1,0,1.75,.1,0,OUT[i].f?0xff8ad8:0xd9a441);const pr=CHEAT()?'Gratuit':owns('o',i)||OUTP[i]===0?'À toi':OUTP[i]+' pts';priceTag(st,OUT[i].n,0,1.12,.12,0,OUT[i].c===CH.id?'#ffe6f0':'#fffaf0');priceTag(st,pr,0,.9,.12,0,'#fff2b0');
      const w=back?{x,z:z+1.05}:{x:x-1.05,z};sp.push({x:w.x,z:w.z,r:.8,dyn:1,label:'Essayer · '+OUT[i].n,fn:()=>shopPick('o',i,'tenues')})})}
  else if(kind==='coiffeur'){const L_=HAIRS.map((h,i)=>i).filter(i=>forChar(HAIRS[i])).sort((a,b)=>(HAIRS[b].c===CH.id)-(HAIRS[a].c===CH.id)).slice(0,6);
    L_.forEach((i,k)=>{const x=-4.88,z=-2.2+k*.95;const st=G(g,[x,0,z],[0,PI/2,0]);frame(st,'h:'+i,.7,.7,0,1.75,0,0,HAIRS[i].f?0xff8ad8:0xd9a441);priceTag(st,HAIRS[i].n,0,1.25,.04,0);
      sp.push({x:x+.9,z,r:.6,dyn:1,label:'Essayer · '+HAIRS[i].n,fn:()=>shopPick('h',i,'coiffures')})})}}
function enterShop(s){const h=shopHouse(s);const fresh=!h.room;enterHouse(h);const R=h.room;if(fresh)furnishShop(s.kind,R);refreshShopFrames(s.kind,R);
  $('houseBar').hidden=true;$('sub').textContent=s.name;toast({mode:'Bienvenue ! Approche-toi d’un présentoir pour essayer une tenue',animalerie:'Bienvenue au parc animalier ! Visite les enclos : le panneau « Adopter » est devant chaque barrière',coiffeur:'Bienvenue ! Installe-toi dans un fauteuil ou touche un cadre'}[s.kind])}
/* context actions + animation inside shops */
CTXP.push(()=>{if(!inShop()||aiming||(typeof FRIDE!=='undefined'&&FRIDE.on))return [];const R=inRoom.room,k=inRoom.h.shop,lx=pl.position.x-R.base.x,lz=pl.position.z-R.base.z;let best=null,bd=9;
  (SPOTS[k]||[]).forEach(q=>{const d=Math.hypot(lx-q.x,lz-q.z);if(d<q.r&&d<bd){bd=d;best=q}});return best?[{label:best.label,fn:best.fn,prio:6}]:[]});
{let lt=0;VILLAGE.anim.push(t=>{const dt=Math.min(.05,Math.max(0,t-lt));lt=t;if(inShop()&&inRoom.room.fx)inRoom.room.fx.forEach(f=>f(t,dt))})}
