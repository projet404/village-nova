'use strict';
/* ===== boutiques : plus de menus « Objets » / « Garde-robe » dans l'interface ; tout s'achète dans des boutiques agrandies
   où chaque article est exposé (cadres sur les murs et sur des gondoles, toucher un cadre = essayer/voir) + menu de la boutique ===== */
{const st=document.createElement('style');st.textContent='#objBtn,#wardBtn{display:none!important}';document.head.appendChild(st)}
/* ---------- bigger shops: scale the old furnishing to the new room size ---------- */
const SHOPSZ={mode:[11,9,16,12],animalerie:[11,9,34,28],coiffeur:[10,8,14,10.5]};
Object.entries(SHOPSZ).forEach(([k,[,,w,d]])=>{const P=PLANS['shop_'+k];P.w=w;P.d=d;P.noWin=[0,1,2]});
PLANS.shop_deco={w:18,d:13,fl:1,fc:0xd8c4a8,wc:[0xf4f0e6],parts:[],noWin:[0,1,2]};
{const _sh=shopHouse;shopHouse=function(s){if(s.kind==='deco')return SHOPH.deco||(SHOPH.deco={id:63,type:'shop_deco',name:'Maison & Déco',door:s.door,doorRot:s.doorRot,price:0,shop:'deco'});return _sh(s)}}
{const _fs=furnishShop;furnishShop=function(kind,R){const sz=SHOPSZ[kind];if(!sz){if(kind==='deco')furnishDeco(R);return}const SX=sz[2]/sz[0],SZ=sz[3]/sz[1],L0=R.L[0],n0=L0.children.length,B=R.base,cb=colBox;
  colBox=(x,z,hx,hz,ry,area,lv)=>cb(B.x+(x-B.x)*SX,B.z+(z-B.z)*SZ,hx,hz,ry,area,lv);try{_fs(kind,R)}finally{colBox=cb}
  L0.children.slice(n0).forEach(o=>{if(o.userData.floor)return;o.position.x*=SX;o.position.z*=SZ});(SPOTS[kind]||[]).forEach(q=>{if(!q.dyn&&!q.sc){q.x*=SX;q.z*=SZ;q.sc=1}});
  /* stretch floor-covering meshes (checker floor) */L0.children.slice(n0).forEach(o=>{if(o.geometry&&o.geometry.type==='PlaneGeometry'&&o.position.y<.02){o.scale.set(SX,1,SZ)}})}}
/* ---------- frames everywhere: one per article, tap a frame to try / see it ---------- */
const SFR={list:[]};
function wallSlots(R,walls,step=1.05,rows=[.8,1.65,2.5]){const out=[],w=R.w,d=R.d;walls.forEach(W_=>{let a0,a1,fix,axis,ry;
  if(W_==='back'){axis='x';fix=-d/2+.12;ry=0;a0=-w/2+1;a1=w/2-1}else if(W_==='left'){axis='z';fix=-w/2+.12;ry=PI/2;a0=-d/2+1;a1=d/2-1.8}else{axis='z';fix=w/2-.12;ry=-PI/2;a0=-d/2+1;a1=d/2-1.8}
  for(const y of rows)for(let a=a0;a<=a1+.01;a+=step)out.push(axis==='x'?{x:a,z:fix,y,ry}:{x:fix,z:a,y,ry})});return out}
function gondola(R,x,z,len,col){const g=G(R.L[0],[x,0,z]);FM(rbox(len,2.2,.12,.03,1),PLAIN(col||0xfff6ea),g,[0,1.1,0],null,.004);FM(rbox(len+.1,.12,.5,.03,1),WOOD(0xa8733a),g,[0,.06,0],null,.003);
  colBox(R.base.x+x,R.base.z+z,len/2,.2,0,R.area,0);const out=[];for(const s of [1,-1])for(const y of [.85,1.7])for(let a=-len/2+.5;a<=len/2-.45;a+=1.0)out.push({x:x+a,z:z+s*.08,y,ry:s>0?0:PI});return out}
function frameItems(R,keys,slots,meta){const g=R.frames;keys.forEach((key,i)=>{const s=slots[i];if(!s)return;const f=frame(g,key,.74,.74,s.x,s.y,s.z,s.ry,meta(i).fx?0xff8ad8:0xd9a441);f.userData.pick=meta(i);f.traverse(o=>{if(o.isMesh)SFR.list.push(o)})})}
/* rebuild the frames of the current shop for the current character */
{const _rf=refreshShopFrames;refreshShopFrames=function(kind,R){SFR.list=[];if(R.frames)R.frames.parent.remove(R.frames);R.frames=G(R.L[0]);const sp=SPOTS[kind];if(sp)for(let i=sp.length-1;i>=0;i--)if(sp[i].dyn)sp.splice(i,1);
  if(kind==='mode'){const O=OUT.map((o,i)=>i).filter(i=>forChar(OUT[i])),A=ACC.map((a,i)=>i).filter(i=>!ACC[i].hide&&forChar(ACC[i]));
    const back=wallSlots(R,['back']),sides=wallSlots(R,['left','right']).filter(s=>!(s.x<0&&s.z<-2)),gd=gondola(R,0,1.2,7,0xffe6f0);
    frameItems(R,O.map(i=>'o:'+i),back.concat(gd),k=>({k:'o',i:O[k],tab:'tenues',n:OUT[O[k]].n,fx:OUT[O[k]].f}));frameItems(R,A.map(i=>'a:'+i),sides,k=>({k:'a',i:A[k],tab:'acc',n:ACC[A[k]].n}))}
  else if(kind==='coiffeur'){const H=HAIRS.map((h,i)=>i).filter(i=>forChar(HAIRS[i]));frameItems(R,H.map(i=>'h:'+i),wallSlots(R,['left','right'],1.0,[1.2,2.1]),k=>({k:'h',i:H[k],tab:'coiffures',n:HAIRS[H[k]].n,fx:HAIRS[H[k]].f}));
    const E_=EYEC.map((e,i)=>i);frameItems(R,E_.map(i=>'e:'+i),gondola(R,0,1.4,5,0xf4eefe),k=>({k:'e',i:E_[k],tab:'yeux',n:'Yeux '+EYEC[E_[k]][1]}))}
  else if(kind==='animalerie'){const P=PETS.map((p,i)=>i);frameItems(R,P.map(i=>'p:'+i+':1'),wallSlots(R,['back'],1.05,[1.7,2.55]).concat(wallSlots(R,['left','right'],1.05,[1.9])),k=>({k:'p',i:P[k],tab:'pet',n:PETS[P[k]].n}))}
  else if(kind==='deco'){const F=FURN.map((f,i)=>i);frameItems(R,F.map(i=>'F:'+i),wallSlots(R,['back','left','right'],.95,[.75,1.5,2.25,2.95]).concat(gondola(R,-4,1.2,6),gondola(R,4,1.2,6),gondola(R,-4,-2.6,6),gondola(R,4,-2.6,6)),k=>({k:'F',i:F[k],n:FURN[F[k]][0],cat:FURN[F[k]][1]}))}
  if(sp)sp.push({x:0,z:R.d/2-1.6,r:1.4,dyn:1,label:{mode:'Tout le rayon (menu)',coiffeur:'Toutes les coiffures (menu)',animalerie:'Tous les compagnons (menu)',deco:'Catalogue complet (menu)'}[kind],fn:()=>kind==='deco'?openSheet2():openSheet({mode:'tenues',coiffeur:'coiffures',animalerie:'pet'}[kind])})}}
/* tap a frame in the shop */
{let down=null;cv.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,t:performance.now()}});
 cv.addEventListener('pointerup',e=>{if(!down||!inShop()||!SFR.list.length)return;if(Math.hypot(e.clientX-down.x,e.clientY-down.y)>8||performance.now()-down.t>500)return;const r=screenRay(e);const h=r.intersectObjects(SFR.list,false)[0];if(!h||h.distance>9)return;
   let o=h.object;while(o&&!o.userData.pick)o=o.parent;if(!o)return;const P=o.userData.pick;if(P.k==='F'){openSheet2(P.cat);toast(`${P.n} · ${CHEAT()?'Gratuit':FURN[P.i][2]+' pts'} : achète-le dans le catalogue, puis place-le dans ta maison`)}else{shopPick(P.k,P.i,P.tab);toast('Essayage : '+P.n)}})}
/* ---------- the deco shop interior ---------- */
function furnishDeco(R){const L0=R.L[0],B=R.base,col=(x,z,hx,hz)=>colBox(B.x+x,B.z+z,hx,hz,0,R.area,0),sp=SPOTS.deco=[];
  {const g=G(L0,[5.5,0,R.d/2-2.2],[0,PI,0]);FM(rbox(2.4,1,.7,.05,1),WOOD(0xa8733a),g,[0,.5,0],null,.005);FM(rbox(2.5,.06,.8,.02,1),PLAIN(0xfff6ea),g,[0,1.02,0],null,.003);col(5.5,R.d/2-2.2,1.25,.4)}
  /* a few real pieces on podiums */[[0,-4.5,0],[38,-1.5,0],[86,1.5,0],[120,-1.5,PI],[94,0,0]].forEach(([id,x,r],k)=>{if(!FURN[id])return;const z=k<3?-.8:-.8;const p=G(L0,[x*2.2,0,z],[0,r,0]);FM(CYL(.9,.95,.18,20),PLAIN(0xfff6ea),p,[0,.09,0],null,.004);const g=G(p,[0,.18,0]);FURN[id][3](g);col(x*2.2,z,.9,.9)});
  sp.push({x:5.5,z:R.d/2-3.2,r:1.4,label:'Caisse · Catalogue complet',fn:()=>openSheet2()})}
{const _es=enterShop;enterShop=function(s){_es(s);if(s.kind==='deco')toast('Bienvenue chez Maison & Déco ! Touche un cadre pour voir un objet.')}}
/* the deco shop on the market street is now a walk-in shop */
{const fs=VILLAGE.shops.find(s=>s.kind==='deco');if(fs){CTXP.push(()=>{if(AREA!=='out'||FRIDE.on)return [];return Math.hypot(pl.position.x-fs.door.x,pl.position.z-fs.door.z)<2.6?[{label:'Entrer · Maison & Déco',fn:()=>enterShop(fs),prio:9}]:[]})}}
/* ---------- in your own house: place objects / open your wardrobe ---------- */
{const _uh=updateHouseBar;updateHouseBar=function(){_uh();const b=$('houseBar');if(inRoom&&!inRoom.h.shop&&ownsHouse(inRoom.h.type)){b.hidden=false;b.innerHTML=`<span><b>${esc(inRoom.h.name)}</b> · chez toi</span><button id="hbObj">Placer un objet</button><button id="hbWard" style="background:#ff6a9a">Ma penderie</button>`;
  $('hbObj').onclick=()=>openSheet2();$('hbWard').onclick=()=>openSheet('tenues',1)}}}
