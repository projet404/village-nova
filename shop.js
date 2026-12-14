'use strict';
/* ===== shop: rendered thumbnails, prices, try-on, purchases, save ===== */
const OUTP=[0,120,100,150,200,120,220,250,180,300,500,520,700,600,800,650,700,550,750,620];
const HAIRP=[0,100,120,140,120,450,500,450,600,550];
const SLOTP={tete:70,visage:60,cou:60,dos:110,main:90,aura:220};
const ACCP=ACC.map((a,i)=>a.u==='aim'?0:SLOTP[a.s]+((i*37)%5)*20+(a.n.match(/laser|Couronne|Auréole|Sceptre|Jetpack|Anneaux|Boule/)?150:0));
const PETP=[0,250,300,250,350,400,900,800,1000,1200];
/* AU11 : jetpack et petites ailes à 600 points */ACC.forEach((a,i)=>{if(a.n==='Jetpack fusée'||a.n==='Petites ailes')ACCP[i]=600});OUT.forEach((o,i)=>{if(o.p!=null)OUTP[i]=o.p});HAIRS.forEach((o,i)=>{if(o.p!=null)HAIRP[i]=o.p});ACC.forEach((o,i)=>{if(o.p!=null)ACCP[i]=o.p});PETS.forEach((o,i)=>{if(o.p!=null)PETP[i]=o.p});
const EYEC=[['#f0a030','ambre'],['#9a5cff','violet'],['#e0344a','rouge'],['#3a7bff','bleu'],['#2fbf8a','vert'],['#ff6ab0','rose'],['#5a3a2a','brun'],['#c0c8d8','gris']];
const EYEP=EYEC.map((e,i)=>i?50:0);
const MAINC=[[0x2f3445,'ardoise'],[0xd23b4b,'rouge'],[0x3a6ad8,'bleu'],[0x2fbf8a,'vert'],[0xffb7c9,'rose'],[0xf2c94c,'or'],[0x9a5cff,'violet'],[0x1a1824,'noir'],[0xf4f2f0,'blanc'],[0x7fd8ff,'cyan']];
const HAIRC=[[0xe4e6f0,'argent'],[0x2a2733,'noir'],[0xf08bb5,'rose'],[0x3b4f9a,'bleu nuit'],[0xc8542e,'roux'],[0xf3d27a,'blond'],[0x7a4a32,'châtain'],[0x8fd8c8,'menthe']];
const KEY='nova-save-v1';
let SV={pts:300,own:{o:[0],h:[0],a:[ACC.findIndex(a=>a.u==='aim')],p:[0],e:['#f0a030']},lo:{o:0,oc:null,h:0,hc:0xe4e6f0,a:{},p:0,ps:0,e:'#f0a030'}};
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&s.own&&s.lo)SV=Object.assign(SV,s)}catch(e){}
if(!SV.ch)SV.ch='nova';if(!SV.los)SV.los={};SV.cn=SV.cn||{};SV.own.s=SV.own.s||[];/* AN4 : chaussures achetées *//* O13 : noms des personnages choisis par le joueur */
function save(){try{localStorage.setItem(KEY,JSON.stringify(SV))}catch(e){}}
/* triche = points illimités seulement (on achète quand même chaque chose) */const CHEAT=()=>false,CHEATON=()=>!!SV.cheat,CHEATPTS=999999;if(SV.cheat)SV.pts=CHEATPTS;const owns=(k,i)=>CHEAT()||SV.own[k].includes(i);
const ptsEl=$('pts');
function showPts(){if(CHEATON())SV.pts=CHEATPTS;ptsEl.textContent=CHEATON()?'∞ pts':SV.pts.toLocaleString('fr-FR')+' pts'}
function addPts(n){if(!n)return;SV.pts=CHEATON()?CHEATPTS:Math.max(0,SV.pts+n);save();showPts();ptsEl.classList.remove('bump');void ptsEl.offsetWidth;ptsEl.classList.add('bump')}
function applyLO(){const L_=SV.lo;applyOutfit(L_.o,L_.oc);lookX(L_);/* AN : peau + chaussures (garde.js) */hairCol=L_.hc;applyHair(L_.h);SLOTS.forEach(unequip);Object.keys(L_.a).forEach(s=>equip(L_.a[s]));
  if(L_.p>=0){const pos=pet?pet.root.position.clone():null;buildPet(L_.p,L_.ps,pos)}else if(pet){const o=pet;pet=null;petFree(o)}eye=L_.e;lastFace=''}
showPts();applyChar(charIdx(SV.ch));applyLO();

/* ---- thumbnails rendered with the game renderer ---- */
const THC=new THREE.PerspectiveCamera(30,1,.02,900),RT=new THREE.WebGLRenderTarget(10,10);
const tcv=document.createElement('canvas'),tctx=tcv.getContext('2d');
const THUMB={},TQ=[];const STUDIO=new V3(-420,0,420);/* O8 : studio photo des vignettes loin de tout (avant : en pleine mer depuis la plage, fond bleu) */
function shot(w,h){const W=w*2,H=h*2;RT.setSize(W,H);THC.aspect=w/h;THC.updateProjectionMatrix();THC.updateMatrixWorld();
  U.uL.value.copy(CL).applyAxisAngle(new V3(0,1,0),.3).transformDirection(THC.matrixWorldInverse);sky.position.copy(THC.position);
  if(typeof ambDay==='function')ambDay(true);R.setRenderTarget(RT);R.render(S,THC);if(typeof ambDay==='function')ambDay(false);const px=new Uint8Array(W*H*4);R.readRenderTargetPixels(RT,0,0,W,H,px);R.setRenderTarget(null);
  bcv.width=W;bcv.height=H;const id=bctx.createImageData(W,H);for(let y=0;y<H;y++)id.data.set(px.subarray((H-1-y)*W*4,(H-y)*W*4),y*W*4);bctx.putImageData(id,0,0);
  tcv.width=w;tcv.height=h;tctx.imageSmoothingEnabled=true;tctx.imageSmoothingQuality='high';tctx.drawImage(bcv,0,0,w,h);return tcv.toDataURL('image/jpeg',.9)}
const bcv=document.createElement('canvas'),bctx=bcv.getContext('2d');
function aimCam(tgt,dist,ang,up=0){THC.position.set(tgt.x+Math.sin(ang)*dist,tgt.y+up,tgt.z+Math.cos(ang)*dist);THC.lookAt(tgt)}
function studioPose(){resetPose();pel.rotation.z=.03;sp.rotation.z=-.03;legs[1].k.rotation.x=.14;legs[1].h.rotation.x=-.06;pl.updateMatrixWorld(true)}
function simFx(list,steps,st){for(let k=0;k<steps;k++){list.forEach(f=>f(.05,k*.05,st));}PA.update(.016,0);PN.update(.016,0)}
function makeThumb(key){if(key[0]==='C'||key[0]==='K'){const u=farmThumb(key);THUMB[key]=u||'';return u}if(key[0]==='F'||key[0]==='H'){const u=extThumb(key);THUMB[key]=u||'';return u}const [k,a]=key.split(':'),i=+a;const save_={pos:pl.position.clone(),rot:pl.rotation.y,o:outfitIdx,oc:outfitMain,h:hairIdx,e:eye,vis:pl.visible};
  pl.position.copy(STUDIO);pl.rotation.y=0;const stx={spd:0,air:false,useHold:null,boost:1};let url;
  try{
  if(k==='o'){applyOutfit(i);studioPose();simFx(OF.fx,12,stx);THC.fov=30;aimCam(new V3(STUDIO.x,.92,STUDIO.z),3.9,.38,.25);url=shot(200,266)}
  else if(k==='h'){applyHair(i);studioPose();simFx(HR.fx,10,stx);THC.fov=30;{const v=wp(hg).add(new V3(0,.12,0));aimCam(v,.95,.55,.06)}url=shot(200,200)}
  else if(k==='e'){eye=EYEC[i][0];lastFace='';face('normal');studioPose();THC.fov=30;{const v=wp(hg).add(new V3(0,.088,.05));aimCam(v,.3,.0,.0)}url=shot(220,140)}
  else if(k==='s'){const c0=SHO.cur;shoeSet(i);studioPose();THC.fov=30;{const v=wp(legs[0].a).add(wp(legs[1].a)).multiplyScalar(.5);v.y+=.04;aimCam(v,.7,.65,.22)}url=shot(200,200);shoeSet(c0)}
  else if(k==='a'){const A_=ACC[i],sl=A_.s,cur=EQ[sl];if(cur)cur.g.visible=false;studioPose();if(sl==='main'){ARM_R.e.rotation.x=-.9;pl.updateMatrixWorld(true)}
    const g=G(SLOTA[sl]());A_.b(g);pl.updateMatrixWorld(true);if(A_.f&&sl==='aura'){for(let q=0;q<40;q++){A_.f(g,.05,q*.05,stx)}PA.update(.016,0);PN.update(.016,0)}
    THC.fov=30;const v=new V3();
    if(sl==='tete'){aimCam(wp(AN.head).add(new V3(0,-.05,0)),.95,.6,.15)}
    else if(sl==='visage'){aimCam(wp(AN.face).add(new V3(0,0,.05)),.5,.35,.03)}
    else if(sl==='cou'){aimCam(wp(AN.neck).add(new V3(0,-.06,0)),.6,.3,.05)}
    else if(sl==='dos'){aimCam(wp(AN.back),1.35,PI+.7,.15)}
    else if(sl==='main'){wp(ARM_R.hd,v);v.y+=.08;aimCam(v,.85,-.5,.12)}
    else aimCam(new V3(STUDIO.x,1.05,STUDIO.z),3.2,.35,.3);
    url=shot(200,200);g.parent.remove(g);if(cur)cur.g.visible=true}
  else if(k==='c'){const cur=CHARS.indexOf(CH),lo=SV.lo,L2=(SV.los[CHARS[i].id]&&CHARS[i].id!==CH.id?SV.los[CHARS[i].id]:CHARS[i].id===CH.id?lo:charDefaultLo(i,lo));
    applyChar(i);applyOutfit(L2.o,L2.oc);lookX(L2);hairCol=L2.hc;applyHair(L2.h);SLOTS.forEach(s=>{if(EQ[s])EQ[s].g.visible=false});eye=L2.e;lastFace='';face('happy');studioPose();simFx(OF.fx,8,stx);
    THC.fov=30;aimCam(new V3(STUDIO.x,1.28*CH.h,STUDIO.z),1.75,.32,.08);url=shot(200,240);
    applyChar(cur);applyOutfit(lo.o,lo.oc);lookX(lo);hairCol=lo.hc;applyHair(lo.h);SLOTS.forEach(s=>{if(EQ[s])EQ[s].g.visible=true});eye=lo.e;lastFace=''}
  else if(k==='p'){pl.visible=false;const P=buildPetModel(i,+key.split(':')[2]||0);S.add(P.root);P.root.position.copy(STUDIO);P.root.rotation.y=.6;if(P.fly)P.root.position.y=.3;
    P.root.updateMatrixWorld(true);const bb=P.glb&&typeof sceneBox==='function'?sceneBox(P.root):new THREE.Box3().setFromObject(P.root),c=bb.getCenter(new V3()),sz=bb.getSize(new V3());THC.fov=30;aimCam(c,Math.max(sz.x,sz.y,sz.z)*2.0+.15,0,.08);url=shot(200,200);if(P.glb)S.remove(P.root);else freeObj(P.root)}
  }catch(err){console.error(err)}
  if(k==='o')applyOutfit(save_.o,save_.oc);if(k==='h')applyHair(save_.h);if(k==='e'){eye=save_.e;lastFace=''}
  pl.position.copy(save_.pos);pl.rotation.y=save_.rot;pl.visible=save_.vis;THUMB[key]=url||'';return url}
/* vignettes gardées dans l'appareil (IndexedDB « nova-vignettes », pas le localStorage de la sauvegarde) : on ne les refait plus à chaque lancement.
   Clé = version du jeu + vignette (+ personnage et couleur de cheveux pour vêtements, coiffures, yeux, accessoires). Les vignettes de compagnons ne sont pas gardées. */
const THDB={m:new Map(),ready:false,db:null};
function thumbCK(key){const k=key[0];if(key[1]!==':')return null;const v=typeof NOVA_V!=='undefined'?NOVA_V:0;
  if('FHCK'.includes(k))return v+'|'+key;if('oheas'.includes(k))return v+'|'+key+'|'+CH.id+'|'+hairCol+'|'+(SKIN.cur==null?'':SKIN.cur);return null}
try{const rq=indexedDB.open('nova-vignettes',1);rq.onupgradeneeded=()=>rq.result.createObjectStore('v');
  rq.onsuccess=()=>{const db=THDB.db=rq.result;try{const st=db.transaction('v','readwrite').objectStore('v'),cur=st.openCursor(),v=(typeof NOVA_V!=='undefined'?NOVA_V:0)+'|';
    cur.onsuccess=()=>{const c=cur.result;if(!c){THDB.ready=true;return}if(String(c.key).startsWith(v))THDB.m.set(c.key,c.value);else c.delete();/* anciennes versions effacées */c.continue()};cur.onerror=()=>THDB.ready=true}catch(e){THDB.ready=true}};
  rq.onerror=()=>THDB.ready=true}catch(e){THDB.ready=true}
setTimeout(()=>THDB.ready=true,4000);/* si la base ne répond pas, on photographie comme avant */
function thumbPut(ck,url){THDB.m.set(ck,url);if(!THDB.db)return;try{THDB.db.transaction('v','readwrite').objectStore('v').put(url,ck)}catch(e){}}
let thFr=0;
function thumbTick(){requestAnimationFrame(thumbTick);if(!THDB.ready)return;
  /* mode téléphone : une seule photo toutes les 3 images (le jeu reste fluide) ; ordinateur : comme avant */
  const lowT=GFX.low;if(lowT&&(++thFr%3))return;
  let n=0;const t0=performance.now();while(TQ.length&&performance.now()-t0<(lowT?12:28)&&n<(lowT?1:3)){const key=TQ.shift();if(THUMB[key]!=null)continue;
    const ck=thumbCK(key);if(ck&&THDB.m.has(ck))THUMB[key]=THDB.m.get(ck);/* déjà photographiée lors d'un lancement précédent */
    else{if(typeof thumbReady==='function'&&!thumbReady(key)){TQ.push(key);n++;continue}makeThumb(key);n++;if(ck&&THUMB[key])thumbPut(ck,THUMB[key])}
    document.querySelectorAll(`img[data-k="${key}"]`).forEach(im=>{im.src=THUMB[key];im.classList.add('ok')})}}
requestAnimationFrame(thumbTick);
const want=key=>{if(THUMB[key]==null&&!TQ.includes(key))TQ.push(key)};

/* ---- wardrobe UI ---- */
const TABS=[['perso','Personnage'],['tenues','Tenues'],['coiffures','Coiffures'],['acc','Accessoires'],['chaus','Chaussures'],['pet','Compagnon'],['yeux','Yeux']];let tab='tenues',pending=null;
const hx=c=>'#'+new THREE.Color(c).getHexString();
/* AV10 (v197) : hors des boutiques, la garde-robe ne montre que ce qu'on a (tenues, accessoires, chaussures, compagnons) ; le physique (peau, coiffure, yeux) reste ; l'adulte responsable voit tout (pour tester) */
let WARDOWN=false;/* true = ouverte depuis Nova, le bouton maison ou une armoire (pas depuis une boutique) */
function wardAll(){return CHEAT()||(typeof NET!=='undefined'&&NET&&NET.admin)||!WARDOWN||!['tenues','acc','chaus','pet'].includes(tab)}
function card(kind,i,name,price,on,fx,key,wide){if(CHEAT())price=0;const own=price===0||owns(kind,kind==='e'?EYEC[i][0]:i);if(!own&&!on&&!wardAll())return '';want(key);
  const src=THUMB[key]?` src="${THUMB[key]}"`:'';const tag=own?(on?'<span class="tag on">Porté</span>':''):`<span class="tag">${price} pts</span>`;
  return `<button class="card${fx?' fx':''}${wide?' tall':''}${own?'':' locked'}" data-kind="${kind}" data-i="${i}" aria-pressed="${on}"><span class="ph"><img data-k="${key}" alt=""${src}${src?' class="ok"':''}></span><span class="nm">${esc(name)}</span>${tag}</button>`}
const sw=(attr,list,cur)=>`<div class="sw">${list.map(([c,n])=>`<button data-${attr}="${c}" aria-label="${esc(n)}" aria-pressed="${c===cur}" style="background:${hx(c)}"></button>`).join('')}</div>`;
function renderTabs(){$('tabs').innerHTML=TABS.map(([k,n])=>`<button role="tab" data-t="${k}" aria-selected="${k===tab}">${n}</button>`).join('')}
function renderBody(){let h='';
  if(tab==='perso'){h+='<h3>Choisis ton personnage</h3><div class="grid">'+CHARS.map((c,i)=>{const key='c:'+i;want(key);const on=c===CH;
      return `<button class="card tall" data-char="${i}" aria-pressed="${on}"><span class="ph"><img data-k="${key}" alt=""${THUMB[key]?` src="${THUMB[key]}" class="ok"`:''}></span><span class="nm">${esc(c.n)}</span>${on?'<span class="tag on">Choisi</span>':''}</button>`}).join('')+'</div>';
    h+=`<p class="note">${esc(CH.n)} · ${esc(CH.d)}. Chaque personnage garde sa tenue, sa coiffure et ses accessoires ; les points, les maisons et le compagnon sont partagés.</p>`;
    /* O13 : changer le nom de son personnage */h+=`<h3>Nom de ton personnage</h3><div class="cnRow"><input id="cnIn" maxlength="16" autocomplete="off" value="${esc(CH.n)}" aria-label="Nom du personnage"><button data-cn="ok">Renommer</button>${CH.n0&&CH.n!==CH.n0?`<button data-cn="def">Reprendre « ${esc(CH.n0)} »</button>`:''}</div>`;
    /* AN2 : couleur de peau (gardée pour chaque personnage) */h+='<h3>Couleur de peau</h3>'+sw('sk',SKINC,SV.lo.sk)+hslUI('sk',SV.lo.sk!=null?SV.lo.sk:CH.skin[0])+`<div class="shoeBar"><button class="alt" data-skd="1">Peau d’origine</button></div>`}
  else if(tab==='tenues'){h+=`<h3>Tenues de ${esc(CH.n)}</h3><div class="grid g2">`+OUT.map((o,i)=>o.c===CH.id||(CH.id==='nova'&&i===0)?card('o',i,o.n,OUTP[i],i===outfitIdx,o.f,'o:'+i,1):'').join('')+'</div>';
    h+='<h3>Classiques</h3><div class="grid g2">'+OUT.map((o,i)=>o.f||o.c||!forChar(o)||(CH.id==='nova'&&i===0)?'':card('o',i,o.n,OUTP[i],i===outfitIdx,0,'o:'+i,1)).join('')+'</div>';
    h+='<h3>Incroyables</h3><div class="grid g2">'+OUT.map((o,i)=>o.f&&!o.c&&forChar(o)?card('o',i,o.n,OUTP[i],i===outfitIdx,1,'o:'+i,1):'').join('')+'</div>';
    h+='<h3>Couleur principale</h3>'+sw('oc',MAINC,outfitMain)+hslUI('oc',outfitMain)+'<p class="note">Touche « 🎨 Toutes les couleurs » pour choisir n’importe quelle couleur.</p>'}
  else if(tab==='chaus'){/* AN4 : chaussures (garde.js SHOES) */h+='<h3>Chaussures</h3><div class="grid">'+SHOES.map((o,i)=>card('s',i,o.n,o.p,SV.lo.sh===i,o.fx,'s:'+i)).join('')+'</div><div class="petbar"><button class="alt" data-shd="1">Chaussures de la tenue</button></div>'}
  else if(tab==='coiffures'){h+='<h3>Normales</h3><div class="grid">'+HAIRS.map((o,i)=>o.f||!forChar(o)?'':card('h',i,o.n,HAIRP[i],i===hairIdx,0,'h:'+i)).join('')+'</div>';
    h+='<h3>Incroyables</h3><div class="grid">'+HAIRS.map((o,i)=>o.f&&forChar(o)?card('h',i,o.n,HAIRP[i],i===hairIdx,1,'h:'+i):'').join('')+'</div>';
    h+='<h3>Couleur des cheveux</h3>'+sw('hc',HAIRC,hairCol)+'<button type="button" class="cpBtn" data-cph="1">🎨 Toutes les couleurs</button>'+'<p class="note">La couleur s’applique aux coiffures normales.</p>'}
  else if(tab==='acc'){SLOTS.forEach(s=>{h+=`<h3>${SLOTN[s]}</h3><div class="grid">`+ACC.map((a,i)=>a.s===s&&forChar(a)?card('a',i,a.n,ACCP[i],!!(EQ[s]&&EQ[s].i===i),0,'a:'+i):'').join('')+'</div>'});
    h+='<div class="petbar"><button class="alt" data-clear="1">Tout retirer</button></div>'}
  else if(tab==='pet'){const cur=pet?pet.idx:-1;
    if(pet){const i=pet.idx,nx=(pet.st===2?`Revenir à ${FORMS[i][0]}`:`Évoluer en ${FORMS[i][pet.st+1]}`)+(typeof pfOwn==='function'&&!pfOwn(i,(pet.st+1)%3)&&!CHEAT()?` · ${pfPrice(i,(pet.st+1)%3)} pts`:'');h+=`<div class="petbar"><span class="stage-l">${SV.pnm[i]?esc(SV.pnm[i])+' · ':''}${esc(pet.form)} · ${STAGES[pet.st]}</span><button class="alt" data-pnm="1">Donner un nom</button><button data-evo="1">${nx}</button><button class="alt" data-trick="1">Faire un tour</button></div>`;
      h+=`<div class="evo">${[0,1,2].map(k=>{const key='p:'+i+':'+k;want(key);/* AG3 : chaque forme s'achète une fois pour ce compagnon (evolution.js) */const own=typeof pfOwn!=='function'||pfOwn(i,k)||CHEAT(),pr=own?'':`<em class="pf">${pfPrice(i,k)} pts</em>`;return `<button class="ev${k===pet.st?' on':''}${own?'':' locked'}" data-kind="f" data-i="${i*3+k}"><span class="ph"><img data-k="${key}" alt=""${THUMB[key]?` src="${THUMB[key]}" class="ok"`:''}></span><span>${esc(FORMS[i][k])}</span>${pr}</button>`}).join('<span class="arr">›</span>')}</div>`}
    h+='<h3>Compagnons</h3><div class="grid">'+PETS.map((p,i)=>card('p',i,p.n,PETP[i],i===cur,p.k==='glb'?p.fx:i>=5&&i!==5,'p:'+i+':0')).join('')+'</div><div class="petbar"><button class="alt" data-nopet="1">Aucun compagnon</button></div>'}
  else{h+='<h3>Couleur des yeux</h3><div class="grid">'+EYEC.map((e,i)=>card('e',i,e[1],EYEP[i],eye===e[0],0,'e:'+i)).join('')+'</div>'}
  if(!wardAll())h='<p class="note">Ici, seulement ce que tu as déjà. Les autres articles sont en vente dans les boutiques (Boutique de mode, Salon de coiffure, Village des compagnons).</p>'+h.replace(/<h3>[^<]*<\/h3><div class="grid[^"]*"><\/div>/g,'');
  $('tabBody').innerHTML=h;renderBuy()}
function priceOf(k,i){return k==='s'?(SHOES[i]?SHOES[i].p:0):k==='o'?OUTP[i]:k==='h'?HAIRP[i]:k==='a'?ACCP[i]:k==='p'?PETP[i]:EYEP[i]}
function nameOf(k,i){return k==='s'?(SHOES[i]?SHOES[i].n:'Chaussures'):k==='o'?OUT[i].n:k==='h'?HAIRS[i].n:k==='a'?ACC[i].n:k==='p'?PETS[i].n:'Yeux '+EYEC[i][1]}
function wear(k,i,commit){const L_=SV.lo;
  if(k==='o'){applyOutfit(i);if(commit){L_.o=i;L_.oc=null}}
  else if(k==='h'){applyHair(i);if(commit)L_.h=i}
  else if(k==='a'){const on=equip(i);if(commit){const s=ACC[i].s;if(on)L_.a[s]=i;else delete L_.a[s]}
    if(on&&ACC[i].s==='main'){useHold=null;if(commit)toast(ACC[i].u==='aim'?'Touche Viser pour passer en mode tir':`Touche « ${USEL[ACC[i].u]} » pour l’utiliser`)}if(aiming&&!(EQ.main&&EQ.main.i===GUN))setAim(false)}
  else if(k==='p'){buildPet(i,commit?(L_.p===i?L_.ps:0):0,pet?pet.root.position.clone():null);if(commit){L_.p=i;L_.ps=pet.st}}
  else if(k==='e'){eye=EYEC[i][0];lastFace='';if(commit)L_.e=eye}
  else if(k==='s'){shoeSet(i);if(commit)L_.sh=i}
  if(commit)save()}
function renderBuy(){const b=$('buyBar');if(!pending){b.hidden=true;return}const p=priceOf(pending.k,pending.i),can=SV.pts>=p;b.hidden=false;
  b.innerHTML=`<span class="bt"><b>${esc(nameOf(pending.k,pending.i))}</b><span>${p} pts · tu as ${SV.pts} pts</span></span><button class="alt" data-cancel="1">Annuler</button><button data-buy="1"${can?'':' disabled'}>${can?'Acheter':'Pas assez'}</button>`}
function cancelPreview(){if(!pending)return;pending=null;applyLO()}
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cancelPreview();tab=b.dataset.t;renderTabs();renderBody()});
$('sheet').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.pnm){if(pet)petRename(pet.idx);return}
  if(d.cn){charRename(d.cn==='def'?'':($('cnIn')||{}).value||'');return}
  if(d.char!=null){switchChar(+d.char)}
  else if(d.kind){const k=d.kind,i=+d.i,key=k==='e'?EYEC[i][0]:i,own=priceOf(k,i)===0||owns(k,key);
    if(own){cancelPreview();wear(k,i,true)}else{if(pending)applyLO();pending={k,i};wear(k,i,false)}}
  else if(d.buy&&pending){const p=priceOf(pending.k,pending.i);if(SV.pts<p){toast(`Il te manque ${p-SV.pts} pts : gagne-en au stand de foire !`);return}
    SV.pts-=p;const k=pending.k,i=pending.i;SV.own[k].push(k==='e'?EYEC[i][0]:i);pending=null;applyLO();wear(k,i,true);showPts();save();
    const v=new V3();wp(sp,v);PA.burst(v.x,v.y,v.z,50,2,{c:()=>hueC(Math.random()),s:.08,life:1,h:1,dr:1.6});toast(`${nameOf(k,i)} est à toi !`)}
  else if(d.cancel)cancelPreview();
  else if(d.oc!=null){applyOutfit(outfitIdx,+d.oc);if(!pending){SV.lo.oc=+d.oc;save()}}
  else if(d.hc!=null){hairCol=+d.hc;SV.lo.hc=hairCol;applyHair(HAIRS[hairIdx].f&&!pending?hairIdx:hairIdx);save();Object.keys(THUMB).forEach(k=>{if(k[0]==='h')delete THUMB[k]})}
  else if(d.sk!=null){SV.lo.sk=+d.sk;skinSet(SV.lo.sk);save();skinThumbs()}
  else if(d.skd){SV.lo.sk=null;skinSet(null);save();skinThumbs()}
  else if(d.shd){cancelPreview();shoeSet(-1);SV.lo.sh=-1;save()}
  else if(d.clear){cancelPreview();SLOTS.forEach(unequip);SV.lo.a={};save();if(aiming)setAim(false)}
  else if(d.nopet){cancelPreview();if(pet){const o=pet;pet=null;petFree(o)}SV.lo.p=-1;save()}
  else if(d.evo){evolvePet();return}/* AG3 : evolution.js (essai + Acheter si la forme n'est pas à toi) */
  else if(d.trick)petTrick();
  else return;
  renderBody()});
function switchChar(i){if(CHARS[i]===CH)return;cancelPreview();const keep=SV.lo;SV.los[CH.id]=keep;applyChar(i);SV.ch=CH.id;
  SV.lo=SV.los[CH.id]||charDefaultLo(i,keep);SV.lo.p=keep.p;SV.lo.ps=keep.ps;save();applyLO();face('normal');
  Object.keys(THUMB).forEach(k=>{if('oheas'.includes(k[0])&&k[1]===':')delete THUMB[k]});TQ.length=0;
  const v=pl.position;PA.burst(v.x,v.y+1,v.z,60,2.2,{c:()=>hueC(Math.random()),s:.09,life:1.1,h:1,dr:1.6});toast(`Tu joues maintenant avec ${CH.n} !`);if(typeof refreshSigns==='function')refreshSigns();if(typeof SFX!=='undefined')SFX.play('magic')}
/* AN2/AN3 : curseurs de couleur (peau, tenue) : changement en direct, sauvegarde quand on lâche */
function skinThumbs(){Object.keys(THUMB).forEach(k=>{if('oheas'.includes(k[0])&&k[1]===':')delete THUMB[k]});TQ.length=0}
function hslLive(e,end){const r=e.target;if(!r||!r.dataset||!r.dataset.hsl)return;const box=r.closest('.hslBox');if(!box)return;const c=hslRead(box),a=r.dataset.hsl;
  const pv=box.querySelector('.hslPrev');if(pv)pv.style.background='#'+new THREE.Color(c).getHexString();document.querySelectorAll(`#tabBody button[data-${a}]`).forEach(b=>b.setAttribute('aria-pressed','false'));
  if(a==='oc'){applyOutfit(outfitIdx,c);if(!pending){SV.lo.oc=c;if(end)save()}}
  else if(a==='sk'){SV.lo.sk=c;skinSet(c);if(end){save();skinThumbs()}}}
$('sheet').addEventListener('input',e=>hslLive(e,false));$('sheet').addEventListener('change',e=>hslLive(e,true));
function openSheet(t,mine){WARDOWN=!!mine;if(t){cancelPreview();tab=t}$('sheet').hidden=false;$('wardBtn').setAttribute('aria-expanded','true');renderTabs();renderBody()}
function closeSheet(){cancelPreview();$('sheet').hidden=true;$('wardBtn').setAttribute('aria-expanded','false')}
$('wardBtn').addEventListener('click',()=>$('sheet').hidden?openSheet(null,1):closeSheet());$('charName').addEventListener('click',()=>openSheet('perso',1));$('closeSheet').addEventListener('click',closeSheet);
/* warm the cache in the background: outfits first */
setTimeout(()=>{OUT.forEach((o,i)=>want('o:'+i))},1500);

/* ---- secret code ---- */
function charRename(v){v=String(v).replace(/[<>&"]/g,'').replace(/\s+/g,' ').trim().slice(0,16);charNames();const n0=CH.n0||CH.n;if(!v||v===n0)delete SV.cn[CH.id];else SV.cn[CH.id]=v;save();
  charNames();const h1=document.querySelector('.name h1');if(h1)h1.textContent=CH.n;document.title=CH.n+' sur la place';if(typeof refreshSigns==='function')refreshSigns();renderBody();toast('Ton personnage s’appelle maintenant '+CH.n+' !')}
/* J22 : petite fenêtre pour donner un nom (cheval, compagnon) ; def = nom d'origine */
function cleanName(v){return String(v||'').replace(/[<>&"]/g,'').replace(/\s+/g,' ').trim().slice(0,16)}
function askName(titre,texte,val,def,cb){let B=$('nameBox');if(!B){B=document.createElement('div');B.className='bend';B.id='nameBox';B.hidden=true;
    B.innerHTML='<div style="border-top-color:#9a5cff"><h2 id="nmT"></h2><p id="nmP"></p><input id="nmIn" maxlength="16" autocomplete="off" aria-label="Nom"><div class="row"><button id="nmOk" style="background:#9a5cff">Valider</button><button class="alt" id="nmDef"></button><button class="alt" id="nmNo">Annuler</button></div></div>';
    document.body.appendChild(B);const fin=v=>{B.hidden=true;const f=B._cb;B._cb=null;if(f&&v!=null)f(v)};
    $('nmOk').onclick=()=>fin(cleanName($('nmIn').value));$('nmDef').onclick=()=>fin('');$('nmNo').onclick=()=>fin(null);
    $('nmIn').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')fin(cleanName($('nmIn').value));if(e.key==='Escape')fin(null)});$('nmIn').addEventListener('keyup',e=>e.stopPropagation())}
  $('nmT').textContent=titre;$('nmP').textContent=texte;$('nmIn').value=val||'';$('nmDef').textContent='Reprendre « '+def+' »';$('nmDef').hidden=!val||val===def;B._cb=cb;B.hidden=false;setTimeout(()=>{try{$('nmIn').focus();$('nmIn').select()}catch(e){}},50)}
/* J22 : surnom du compagnon (SV.pnm[numéro du compagnon]) ; sinon le nom de l'espèce */
SV.pnm=SV.pnm||{};const petNick=i=>SV.pnm[i]||PETS[i].n;
function petRename(i){askName('Nom de ton compagnon','Choisis un nom pour ton '+PETS[i].n.toLowerCase()+' (16 lettres au plus).',petNick(i),PETS[i].n,v=>{if(!v||v===PETS[i].n)delete SV.pnm[i];else SV.pnm[i]=v;save();if(!$('sheet').hidden&&tab==='pet')renderBody();toast(v&&v!==PETS[i].n?'Ton compagnon s’appelle maintenant '+v+' !':'Ton compagnon reprend son nom : '+PETS[i].n)})}
$('sheet').addEventListener('keydown',e=>{if(e.target&&e.target.id==='cnIn'){e.stopPropagation();if(e.key==='Enter')charRename(e.target.value)}});
$('codeOk').addEventListener('click',checkCode);$('codeIn').addEventListener('keydown',e=>{if(e.key==='Enter')checkCode()});$('codeNo').addEventListener('click',()=>$('codeBox').hidden=true);
function openCode(){$('codeBox').hidden=false;$('codeIn').value='';$('codeMsg').textContent=CHEATON()?'Le mode triche est actif. Retape le code pour le désactiver.':'';setTimeout(()=>{try{$('codeIn').focus()}catch(e){}},50)}
function checkCode(){const v=$('codeIn').value.trim();if(v==='314159'){SV.cheat=!SV.cheat;if(SV.cheat){SV.ptsBak=SV.pts;SV.pts=CHEATPTS}else{SV.pts=SV.ptsBak||0;delete SV.ptsBak}save();showPts();refreshSigns();$('codeBox').hidden=true;toast(SV.cheat?'Mode triche activé : points illimités !':'Mode triche désactivé');
  const p=pl.position;PA.burst(p.x,p.y+1.2,p.z,70,2.6,{c:()=>hueC(Math.random()),s:.09,life:1.2,h:1})}else{$('codeMsg').textContent='Code incorrect'}}
