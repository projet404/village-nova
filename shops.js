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
/* l'animalerie a fermé : tous les compagnons vivent maintenant au Parc animalier (zoo.js) ; à sa place, un petit jardin avec un panneau */
occ(-58,-33,-45.6,-20);{const g=G(S,[-51.4,0,-26.6]);const gr=new THREE.Mesh(new THREE.PlaneGeometry(11,11).rotateX(-PI/2),tm(0x9ad27a,'grass',{polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4}));gr.position.y=.02;g.add(gr);
 [[-3,-3],[3,-3],[-3,3],[3,3]].forEach(([x,z],k)=>{FM(CYL(1.1,1.2,.35,16),tm(0xd8d0c4,'stone'),g,[x,.17,z],null,.004);for(let f=0;f<7;f++)FM(SPH(.14,8,6),PLAIN([0xff8ac8,0xffd23a,0xe2384a,0x9a5cff][(f+k)%4]),g,[x+Math.cos(f)*.6,.45,z+Math.sin(f)*.6],null,0);colCirc(-51.4+x,-26.6+z,1.2)});
 {const b=G(g,[0,0,-4.2]);bench(b)}
 const s=G(g,[4.6,0,0],[0,PI/2,0]);[-.9,.9].forEach(a=>FM(CYL(.06,.07,1.7,8),WOOD(0x6b4a34),s,[a,.85,0],null,.003));const m=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.1),fsignMat('L’animalerie a déménagé !',{w:1024,h:470,bg:'#2f6a3a',sub:'Tous les compagnons sont au Village des compagnons (nord)'}));m.position.set(0,1.55,.05);s.add(m);colCirc(-46.8,-26.6,.4)}
SHOPL.coiffeur=lotAt(-51.4,-39.4,PI/2,null,{spec:{lw:12,ld:12,bd:6,b:g=>shopB(g,'coiffeur')},hedge:true});
['coiffeur'].forEach(k=>{const L_=SHOPL[k];VILLAGE.shops.push({kind:k,name:SHOPDEF[k].n,door:L_.door,doorRot:L_.doorRot})});
/* shop-front details */
{const P=SHOPL.coiffeur.P,bz=SHOPL.coiffeur.bz;const pole=G(P,[2.9,0,bz+3.35]);FM(CYL(.06,.06,.12,10),SHINY(0xd9a441),pole,[0,2.45,0],null,0);FM(CYL(.06,.06,.12,10),SHINY(0xd9a441),pole,[0,1.45,0],null,0);
 const st=document.createElement('canvas');st.width=64;st.height=256;const x=st.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,64,256);for(let i=-4;i<12;i++){x.fillStyle=i%2?'#e2384a':'#3a6ad8';x.beginPath();x.moveTo(0,i*32);x.lineTo(64,i*32-40);x.lineTo(64,i*32-20);x.lineTo(0,i*32+20);x.fill()}
 const tx=new THREE.CanvasTexture(st);tx.wrapT=THREE.RepeatWrapping;const cyl=new THREE.Mesh(CYL(.05,.05,.9,16),new THREE.MeshBasicMaterial({map:tx}));cyl.position.y=1.95;pole.add(cyl);FM(SPH(.07,10,8),SHINY(0xd9a441),pole,[0,2.55,0],null,0);
 VILLAGE.anim.push(t=>{tx.offset.y=(t*.4)%1})}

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
