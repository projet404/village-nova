'use strict';
/* ===== deco.js (après couleurs.js) : v199, AK3 — décorer sa maison en vue du dessus =====
   🏠 → « 🖌️ Décorer » (aussi « Placer un objet », Travaux → « Murs et sols » / « Escalier ») :
   - la caméra passe au-dessus de l'étage choisi (⬆ ⬇ pour changer d'étage), Nova et le compagnon disparaissent ;
   - meubles et objets : on les touche et on les glisse où on veut (pas de trame), ↻ Tourner, 🎨 Couleur, 📦 Ranger ;
   - escalier : on le touche et on le glisse (il se colle aux murs), ↻ Tourner, sorte d'escalier, Enlever ;
   - 🖌️ Peindre : on choisit texture + couleur, puis on touche un mur (ce mur) ou le sol (le sol de cette pièce) ;
   - glisser ailleurs = déplacer la vue, pincer / molette / boutons ＋ － = zoom.
   DECO.on = mode actif ; DECO.lv = étage regardé. Rien de nouveau dans la sauvegarde (mêmes champs : items, plan.sts, plan.wz, plan.fz). */
const DECO={on:false,lv:0,cx:0,cz:0,tool:'move',sel:null,drag:null,pan:null,pts:new Map(),pinch:null,box:null,ghost:null,pw:{c:0xffffff,t:'plaster'},pf:{c:0xc8935a,t:'planks'},pm:'w',d0:12,cd0:3.3,tgt:new V3(),pos:new V3()};
const DLVN=['Rez-de-chaussée','1er étage','2e étage','3e étage','4e étage'];
const decoRoom=()=>inRoom&&inRoom.room;
const decoMine=()=>!!(inRoom&&!inRoom.h.shop&&ownsHouse(inRoom.h.type));
/* ---------- interface ---------- */
{const st=document.createElement('style');st.textContent=`
body.decoOn #acts,body.decoOn #joy,body.decoOn #houseBar,body.decoOn #travMenu,body.decoOn #cpDot,body.decoOn #ctxA,body.decoOn #ctxB,body.decoOn #movesBtn,body.decoOn #jumpBtn{display:none!important}
#decoTop,#decoBot{position:absolute;left:50%;transform:translateX(-50%);z-index:40;background:rgba(255,255,255,.94);border-radius:16px;box-shadow:0 4px 18px rgba(40,20,80,.25);font:600 14px system-ui,sans-serif;color:#3a2f55;max-width:calc(100vw - 16px);box-sizing:border-box}
#decoTop{top:8px;display:flex;align-items:center;gap:6px;padding:6px 8px;flex-wrap:wrap;justify-content:center}
#decoBot{bottom:8px;padding:8px;max-height:44vh;overflow:auto;width:min(620px,calc(100vw - 16px))}
#decoTop button,#decoBot button{border:0;border-radius:12px;padding:8px 11px;background:#efe9ff;color:#3a2f55;font:inherit;cursor:pointer}
#decoTop button[aria-pressed=true],#decoBot button[aria-pressed=true]{background:#9a5cff;color:#fff}
#decoTop .ok{background:#2f9a5a;color:#fff}#decoBot .red{background:#e05a5a;color:#fff}
#decoBot .dRow{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:4px 0}
#decoBot .dTx button{display:inline-flex;flex-direction:column;align-items:center;gap:2px;font-size:12px;padding:4px 6px}#decoBot .dTx img{width:40px;height:40px;border-radius:8px}
#decoBot .sw{width:32px;height:32px;padding:3px}#decoBot .sw i{display:block;width:100%;height:100%;border-radius:8px}
#decoBot p{margin:2px 4px 6px;font-weight:500;font-size:13px}
#decoLv{min-width:118px;text-align:center}`;document.head.appendChild(st)}
const DTOP=document.createElement('div');DTOP.id='decoTop';DTOP.hidden=true;stage.appendChild(DTOP);
const DBOT=document.createElement('div');DBOT.id='decoBot';DBOT.hidden=true;stage.appendChild(DBOT);
function decoTop(){const R_=decoRoom();if(!R_)return;const fl=R_.fl||1,tb=(k,l)=>`<button data-tool="${k}" aria-pressed="${DECO.tool===k}">${l}</button>`;
  DTOP.innerHTML=(fl>1?`<button data-lv="-1" ${DECO.lv>0?'':'disabled'} aria-label="Étage du dessous">⬇</button><span id="decoLv">${DLVN[DECO.lv]||'Étage'}</span><button data-lv="1" ${DECO.lv<fl-1?'':'disabled'} aria-label="Étage du dessus">⬆</button>`:`<span id="decoLv">${DLVN[0]}</span>`)
    +tb('move','✋ Déplacer')+tb('paint','🖌️ Peindre')+`<button data-add="1">＋ Objet</button><button class="ok" data-end="1">✔ Terminé</button>`}
function decoSw(c,on){return `<button class="sw" data-c="${c}" aria-pressed="${!!on}" aria-label="couleur"><i style="background:${hexS(c)}"></i></button>`}
function decoBot(){const R_=decoRoom();if(!R_){DBOT.hidden=true;return}const h=inRoom.h,lv=DECO.lv,fl=R_.fl||1;let html='';
  const s=DECO.sel;
  if(DECO.tool==='paint'){const w=DECO.pm==='w',cur=w?DECO.pw:DECO.pf,L_=w?M2WT:M2FT;
    html=`<div class="dRow"><button data-pm="w" aria-pressed="${w}">🧱 Pour les murs</button><button data-pm="f" aria-pressed="${!w}">🟫 Pour le sol</button>${M2.undo&&M2.undo.length?'<button data-undo="1">↩ Annuler</button>':''}</div>`
      +`<p>Choisis, puis <b>touche un mur</b> (ce mur seulement) ou <b>le sol</b> (le sol de cette pièce).</p>`
      +`<div class="dRow dTx">${L_.map(([n,k])=>`<button data-tx="${k}" aria-pressed="${cur.t===k}"><img src="${m2Thumb(k,cur.c)}" alt="">${n}</button>`).join('')}</div>`
      +`<div class="dRow">${(w?M2WC:M2FC).map(c=>decoSw(c,c===cur.c)).join('')}<button data-cpw="1">🎨 Toutes les couleurs</button></div>`
      +`<div class="dRow"><button data-all="${w?'w':'f'}">${w?'🧱 Peindre tous les murs de l’étage':'🟫 Peindre tout le sol de l’étage'}</button></div>`}
  else if(s&&s.k==='it'&&R_.items.includes(s.it)){const it=s.it;
    html=`<p><b>${esc(FURN[it.id][0])}</b> · glisse-le où tu veux</p><div class="dRow"><button data-rot="1">↻ Tourner</button><button data-rot="-1">↺</button><button data-col="1">🎨 Couleur</button><button class="red" data-rem="1">📦 Ranger dans le sac</button><button data-desel="1">✕</button></div>`}
  else if(s&&s.k==='st'){const p=travStart(h),cur=p.sts[lv];if(!cur){DECO.sel=null;return decoBot()}
    html=`<p><b>Escalier</b> · glisse-le où tu veux (il se colle aux murs)</p><div class="dRow"><button data-srot="1">↻ Tourner</button>${M2SK.map(([k,i,n])=>`<button data-sk="${k}" aria-pressed="${(cur.k||'droit')===k}">${i} ${n.replace(/ \(.*\)/,'')}</button>`).join('')}</div><div class="dRow"><button class="red" data-sdel="1">Enlever l’escalier</button><button data-desel="1">✕</button></div>`}
  else{const cur=travStart(h).sts[lv];
    html=`<p>Touche un meuble ou ${cur?'l’escalier':'un objet'} pour le déplacer. Glisse ailleurs pour bouger la vue, pince (ou ＋ －) pour zoomer.</p><div class="dRow"><button data-add="1">＋ Ajouter un objet</button>`
      +(fl>1&&lv<fl-1&&!cur?'<button data-sadd="1">🪜 Ajouter un escalier qui monte d’ici</button>':'')+`<button data-tool="paint">🖌️ Peindre murs et sols</button></div>`}
  DBOT.innerHTML=html;DBOT.hidden=false}
/* ---------- démarrer / finir ---------- */
function decoStart(tool){if(!inRoom||!decoMine()){toast('Seulement dans une maison à toi');return}const R_=decoRoom();
  if(typeof cancelPlace==='function')cancelPlace();if(typeof FRIDE!=='undefined'&&FRIDE.on==='siege'&&typeof seatEnd==='function')seatEnd();if(typeof TRM!=='undefined')TRM.hidden=true;if(typeof m2Close==='function')m2Close();
  if(!DECO.on){DECO.on=true;DECO.lv=curLv();DECO.cx=0;DECO.cz=0;DECO.cd0=cd;DECO.prevFC=FAIRCAM;FAIRLOCK=true;act=null;
    DECO.pos.copy(C.position);DECO.tgt.copy(camT);document.body.classList.add('decoOn');
    const cam=(dt)=>{const R2=decoRoom();if(!R2)return;const asp=Math.max(.45,Math.min(1.6,C.aspect)),base=Math.max(R2.w,R2.d)*(asp<1?1.25/asp:1.05)+2;DECO.d0=base;
      const dist=clamp(base*cd/DECO.cd0,3,60),y0=DECO.lv*R2.H,tx=R2.base.x+DECO.cx,tz=R2.base.z+DECO.cz,k=1-Math.exp(-dt*10);
      DECO.tgt.lerp(new V3(tx,y0,tz),k);DECO.pos.lerp(new V3(tx,y0+dist,tz+dist*.28),k);C.position.copy(DECO.pos);camT.copy(DECO.tgt);C.lookAt(DECO.tgt)};
    cam.fov=()=>48;FAIRCAM=cam;
    {const p=travStart(inRoom.h),lv=DECO.lv,z=p.wz&&Object.keys(p.wz).find(k=>k.split('|')[0]==String(lv));DECO.pw={c:z?p.wz[z][0]:(p.wc[lv]!=null?p.wc[lv]:p.wc[0]),t:z?p.wz[z][1]:((p.wt&&p.wt[lv])||'plaster')};
      DECO.pf={c:p.fc&&p.fc[lv]!=null?p.fc[lv]:0xc8935a,t:(p.ft&&p.ft[lv])||'planks'}}
    toast('Décoration : touche et glisse les meubles. « ✔ Terminé » pour revenir à Nova.')}
  DECO.tool=tool==='paint'?'paint':'move';DECO.sel=null;decoSelBox();decoTop();decoBot();DTOP.hidden=false}
function decoEnd(){if(!DECO.on)return;DECO.on=false;DECO.sel=null;DECO.drag=null;DECO.pan=null;DECO.pts.clear();decoSelBox();decoGhost(null);
  {const R2=decoRoom();if(R2)R2.walls.forEach(w=>w.meshes.forEach(m=>{m.material.opacity=1;m.material.depthWrite=true}))}FAIRCAM=DECO.prevFC||null;FAIRLOCK=false;cd=DECO.cd0;document.body.classList.remove('decoOn');DTOP.hidden=true;DBOT.hidden=true;pl.visible=true;if(pet&&pet.root)pet.root.visible=true;
  if(inRoom){camT.copy(pl.position);camT.y+=1.15;if(typeof m2Unstick==='function')try{m2Unstick()}catch(e){}if(typeof updateHouseBar==='function')updateHouseBar()}}
{const _ex=exitHouse;exitHouse=function(){decoEnd();return _ex.apply(this,arguments)}}
/* chaque image : Nova et le compagnon cachés, étages au-dessus cachés, murs un peu transparents (devant : très) */
{const _ht=housingTick;housingTick=function(dt,t){_ht(dt,t);if(!DECO.on)return;const R_=decoRoom();if(!R_||!decoMine()){decoEnd();return}
  pl.visible=false;if(pet&&pet.root)pet.root.visible=false;R_.L.forEach((L,k)=>L.visible=k<=DECO.lv);
  R_.walls.forEach(w=>{if(w.lv!==DECO.lv)return;const front=w.outer&&(w.axis==='x'?w.c>0:w.axis==='r'?w.nz>.5:false),o=front?.18:.62;w.meshes.forEach(m=>{m.material.opacity=o;m.material.depthWrite=false})});
  if(DECO.box&&DECO.sel&&DECO.sel.k==='it')DECO.box.update();
  /* une fenêtre ouverte par-dessus (Objets, couleurs…) : on range nos barres le temps qu'elle soit là */
  const hid=(id)=>{const el=$(id);return !!el&&!el.hidden},cov=hid('sheet2')||hid('m2Box')||(typeof CPK!=='undefined'&&CPK.el&&!CPK.el.hidden),dv=cov?'none':'';if(DTOP.style.display!==dv){DTOP.style.display=dv;DBOT.style.display=dv}}}
/* ---------- sélection ---------- */
function decoSelBox(){if(DECO.box){S.remove(DECO.box);DECO.box.geometry.dispose();DECO.box=null}const s=DECO.sel,R_=decoRoom();if(!s||!R_)return;
  if(s.k==='it'){DECO.box=new THREE.BoxHelper(s.it.g,0xffc23a);DECO.box.material.depthTest=false;DECO.box.renderOrder=9;S.add(DECO.box)}
  else if(s.k==='st'){const p=travStart(inRoom.h),st=p.sts[DECO.lv];if(!st)return;const y=DECO.lv*R_.H+.08,b=R_.base;const g=new THREE.BufferGeometry().setFromPoints([[st.x-st.w/2,st.zt],[st.x+st.w/2,st.zt],[st.x+st.w/2,st.zb],[st.x-st.w/2,st.zb],[st.x-st.w/2,st.zt]].map(([x,z])=>new V3(b.x+x,y,b.z+z)));
    DECO.box=new THREE.Line(g,new THREE.LineBasicMaterial({color:0xffc23a,depthTest:false}));DECO.box.renderOrder=9;DECO.box.update=()=>{};S.add(DECO.box)}}
function decoGhost(fp){if(DECO.ghost){S.remove(DECO.ghost);DECO.ghost.geometry.dispose();DECO.ghost=null}if(!fp)return;const R_=decoRoom();
  const m=new THREE.Mesh(new THREE.PlaneGeometry(fp.w,fp.d),new THREE.MeshBasicMaterial({color:0xffc23a,transparent:true,opacity:.45,depthTest:false,side:THREE.DoubleSide}));m.rotation.x=-PI/2;m.renderOrder=9;m.position.set(R_.base.x+fp.x,DECO.lv*R_.H+.1,R_.base.z+fp.z);S.add(m);DECO.ghost=m}
/* ---------- géométrie ---------- */
const DRAY=new THREE.Raycaster(),DNDC=new THREE.Vector2();
function decoRay(e){const r=R.domElement.getBoundingClientRect();DNDC.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);C.updateMatrixWorld();DRAY.setFromCamera(DNDC,C);return DRAY}
function decoFloorPt(e){const R_=decoRoom(),ray=decoRay(e),pt=new V3();if(!ray.ray.intersectPlane(new THREE.Plane(new V3(0,1,0),-DECO.lv*R_.H),pt))return null;return {x:pt.x-R_.base.x,z:pt.z-R_.base.z,d:ray.ray.origin.distanceTo(pt)}}
function decoItemAt(e){const R_=decoRoom(),ray=decoRay(e),L_=R_.items.filter(it=>it.lv===DECO.lv);if(!L_.length)return null;const hits=ray.intersectObjects(L_.map(it=>it.g),true);
  for(const h of hits){let o=h.object;if(!o.visible||o.isLine||o.isLineSegments)continue;while(o&&!L_.some(it=>it.g===o))o=o.parent;if(o)return L_.find(it=>it.g===o)}return null}
function decoStairAt(x,z){const p=travStart(inRoom.h),st=p.sts[DECO.lv];if(!st)return null;return x>st.x-st.w/2-.15&&x<st.x+st.w/2+.15&&z>st.zt-.15&&z<st.zb+.15?st:null}
/* boîte d'un objet (repère de la maison) et son décalage par rapport à son centre */
function decoItBox(it){const R_=decoRoom();R_.g.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(it.g),gx=R_.base.x+it.g.position.x,gz=R_.base.z+it.g.position.z;
  return {hx:Math.max(.05,(bb.max.x-bb.min.x)/2),hz:Math.max(.05,(bb.max.z-bb.min.z)/2),ox:(bb.min.x+bb.max.x)/2-gx,oz:(bb.min.z+bb.max.z)/2-gz,bb}}
function decoClampIt(it,x,z,B){const R_=decoRoom(),m=.1;B=B||decoItBox(it);let cx=x+B.ox,cz=z+B.oz;
  if(R_.round){const lim=R_.round-Math.hypot(B.hx,B.hz)-m,d=Math.hypot(cx,cz);if(d>lim&&d>0){cx*=Math.max(0,lim)/d;cz*=Math.max(0,lim)/d}}
  else{cx=clamp(cx,-R_.w/2+m+B.hx,R_.w/2-m-B.hx);cz=clamp(cz,-R_.d/2+m+B.hz,R_.d/2-m-B.hz)}return [cx-B.ox,cz-B.oz]}
/* met à jour la boîte de collision d'un objet (il bloque Nova à sa vraie place) */
function decoCol(it){const R_=decoRoom();R_.g.updateMatrixWorld(true);it.g.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(it.g);
  if(bb.max.y-it.lv*R_.H<=.15){if(it.col){const k=COL.indexOf(it.col);if(k>=0)COL.splice(k,1);it.col=null}return}
  const c={t:'b',x:(bb.min.x+bb.max.x)/2,z:(bb.min.z+bb.max.z)/2,hx:(bb.max.x-bb.min.x)/2,hz:(bb.max.z-bb.min.z)/2,c:1,s:0,area:R_.area,lv:it.lv};if(it.col)Object.assign(it.col,c);else{it.col=c;COL.push(c)}}
function decoItSet(it,x,z){it.x=Math.round(x*100)/100;it.z=Math.round(z*100)/100;it.g.position.set(it.x,it.lv*decoRoom().H,it.z)}
/* escalier : place (sorte k, sens r) centré sur (x,z), collé aux murs s'il en est tout près */
function decoStairPut(k,r,x,z){const h=inRoom.h,p=travStart(h),R_=decoRoom(),lv=DECO.lv,old=p.sts[lv],D=STK[k]||STK.droit;let B=D[1],A=D[2]||travStairLen(h,p);
  if(k==='droit'&&old&&!old.k&&old===p.sts[lv]&&(old.r|0)===r){B=(old.r|0)%2?old.zb-old.zt:old.w;A=(old.r|0)%2?old.w:old.zb-old.zt}
  const ex=r%2?A:B,ez=r%2?B:A,wm=.09,sn=.45;if(!R_.round){const hx=ex/2,hz=ez/2;x=clamp(x,-R_.w/2+wm+hx,R_.w/2-wm-hx);z=clamp(z,-R_.d/2+wm+hz,R_.d/2-wm-hz);
    if(x-hx<-R_.w/2+wm+sn)x=-R_.w/2+wm+hx;if(x+hx>R_.w/2-wm-sn)x=R_.w/2-wm-hx;if(z-hz<-R_.d/2+wm+sn)z=-R_.d/2+wm+hz;if(z+hz>R_.d/2-wm-sn)z=R_.d/2-wm-hz}
  TSEL.k=k;TSEL.r=r;let e='';try{e=travStairAt(h,p,lv,x,z)}finally{TSEL.k=null;TSEL.r=null}if(e){toast(e);return false}travRebuild(h);return true}
function decoStairFp(st,x,z){return {x,z,w:st.w,d:st.zb-st.zt}}
/* ---------- peinture ---------- */
function decoRect(R_,lv,lx,lz){let x0=-R_.w/2,x1=R_.w/2,z0=-R_.d/2,z1=R_.d/2;(R_.P.parts||[]).forEach(([l,axis,c,a0,a1])=>{if(l!==lv)return;if(axis==='x'){if(lx>=a0&&lx<=a1){if(c<=lz&&c>z0)z0=c;if(c>lz&&c<z1)z1=c}}else{if(lz>=a0&&lz<=a1){if(c<=lx&&c>x0)x0=c;if(c>lx&&c<x1)x1=c}}});
  const r=v=>Math.round(v*100)/100;return [r(x0+.09),r(x1-.09),r(z0+.09),r(z1-.09)]}
function decoPaint(kind,key,rect){const h=inRoom.h,q=travStart(h),lv=DECO.lv,arr=k=>q[k]||(q[k]=[]);M2.undo=M2.undo||[];M2.undo.push(JSON.stringify({wc:q.wc,wt:q.wt,fc:q.fc,ft:q.ft,inC:q.inC,wz:q.wz,fz:q.fz}));if(M2.undo.length>20)M2.undo.shift();
  const W=DECO.pw,F=DECO.pf;
  if(kind==='w1')(q.wz||(q.wz={}))[key]=[W.c,W.t];
  else if(kind==='wa'){q.wc[lv]=W.c;for(let k=0;k<lv;k++)if(q.wc[k]==null)q.wc[k]=q.wc[0];arr('wt')[lv]=W.t;q.inC=1;if(q.wz)Object.keys(q.wz).forEach(k=>{if(k.split('|')[0]==String(lv))delete q.wz[k]})}
  else if(kind==='f1'){const k=(q.fz||[]).findIndex(z=>z[0]===lv&&Math.abs(z[1]-rect[0])<.3&&Math.abs(z[2]-rect[1])<.3&&Math.abs(z[3]-rect[2])<.3&&Math.abs(z[4]-rect[3])<.3),v=[lv,...rect,F.c,F.t];if(k>=0)q.fz[k]=v;else arr('fz').push(v)}
  else{arr('fc')[lv]=F.c;arr('ft')[lv]=F.t;if(q.fz)q.fz=q.fz.filter(z=>z[0]!==lv)}
  travRebuild(h);try{BRU.play('click',.8)}catch(e){}decoBot()}
function decoPaintAt(e){const R_=decoRoom(),ray=decoRay(e),fp=decoFloorPt(e);const ms=[],map=new Map();R_.walls.forEach(w=>{if(w.lv!==DECO.lv)return;const m=w.meshes[0];if(m){ms.push(m);map.set(m,w)}});
  const hit=ray.intersectObjects(ms,false)[0];
  if(hit&&(!fp||hit.distance<fp.d-.05)){const w=map.get(hit.object);if(R_.round||!w.key)decoPaint('wa');else decoPaint('w1',w.key);DECO.pm='w';return}
  if(!fp)return;if(R_.round||Math.abs(fp.x)>R_.w/2||Math.abs(fp.z)>R_.d/2){decoPaint('fa');DECO.pm='f';return}decoPaint('f1',null,decoRect(R_,DECO.lv,fp.x,fp.z));DECO.pm='f'}
/* ---------- doigts et souris sur l'image ---------- */
function decoDown(e){const P=DECO.pts;P.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(P.size===2){const [a,b]=[...P.values()];DECO.pinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,cd:cd};decoDrop(true);DECO.pan=null;return}if(P.size>2)return;
  if(DECO.tool==='paint'){DECO.tap={x:e.clientX,y:e.clientY,e};DECO.pan={x:e.clientX,y:e.clientY,cx:DECO.cx,cz:DECO.cz,moved:false};return}
  const it=decoItemAt(e),fp=decoFloorPt(e);
  if(it){DECO.sel={k:'it',it};decoSelBox();decoBot();const B=decoItBox(it);DECO.drag={k:'it',it,B,dx:fp?it.x-fp.x:0,dz:fp?it.z-fp.z:0,x0:it.x,z0:it.z,moved:false,sx:e.clientX,sy:e.clientY};return}
  const st=fp&&decoStairAt(fp.x,fp.z);
  if(st){DECO.sel={k:'st'};decoSelBox();decoBot();const cx=st.x,cz=(st.zb+st.zt)/2;DECO.drag={k:'st',st,dx:cx-fp.x,dz:cz-fp.z,x:cx,z:cz,moved:false,sx:e.clientX,sy:e.clientY};return}
  if(DECO.sel){DECO.sel=null;decoSelBox();decoBot()}DECO.pan={x:e.clientX,y:e.clientY,cx:DECO.cx,cz:DECO.cz,moved:false}}
function decoMove(e){const P=DECO.pts;if(!P.has(e.pointerId))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(DECO.pinch&&P.size>=2){const [a,b]=[...P.values()];cd=clamp(DECO.pinch.cd*DECO.pinch.d/(Math.hypot(a.x-b.x,a.y-b.y)||1),ZMIN,ZMAX);return}
  const D=DECO.drag;if(D){if(!D.moved&&Math.hypot(e.clientX-D.sx,e.clientY-D.sy)<6)return;D.moved=true;const fp=decoFloorPt(e);if(!fp)return;
    if(D.k==='it'){const [x,z]=decoClampIt(D.it,fp.x+D.dx,fp.z+D.dz,D.B);decoItSet(D.it,x,z)}
    else{D.x=fp.x+D.dx;D.z=fp.z+D.dz;decoGhost(decoStairFp(D.st,D.x,D.z))}return}
  const pn=DECO.pan;if(pn){const dx=e.clientX-pn.x,dy=e.clientY-pn.y;if(!pn.moved&&Math.hypot(dx,dy)<6)return;pn.moved=true;const R_=decoRoom();
    const dist=clamp(DECO.d0*cd/DECO.cd0,3,60),wpp=2*dist*Math.tan(24*PI/180)/(R.domElement.clientHeight||600),lim=Math.max(R_.w,R_.d)/2+1;
    DECO.cx=clamp(pn.cx-dx*wpp,-lim,lim);DECO.cz=clamp(pn.cz-dy*wpp,-lim,lim)}}
function decoDrop(cancel){const D=DECO.drag;DECO.drag=null;if(!D)return;
  if(D.k==='it'){if(cancel&&D.moved){decoItSet(D.it,D.x0,D.z0);return}if(!D.moved)return;decoCol(D.it);persistRoom(decoRoom());try{BRU.play('click',.6)}catch(e){}return}
  decoGhost(null);if(cancel||!D.moved)return;const cur=D.st;if(decoStairPut(cur.k||'droit',cur.r|0,D.x,D.z)){DECO.sel={k:'st'};decoSelBox();decoBot()}else decoSelBox()}
function decoUp(e){const P=DECO.pts;if(!P.has(e.pointerId))return;P.delete(e.pointerId);if(DECO.pinch){if(P.size<2)DECO.pinch=null;DECO.pan=null;return}
  if(DECO.tool==='paint'){const pn=DECO.pan;DECO.pan=null;if(pn&&!pn.moved)decoPaintAt(e);return}
  decoDrop(false);DECO.pan=null}
['pointerdown','pointermove','pointerup','pointercancel','click','dblclick','contextmenu'].forEach(ty=>addEventListener(ty,e=>{if(!DECO.on||e.target!==R.domElement)return;e.stopPropagation();e.preventDefault();
  if(ty==='pointerdown'){try{R.domElement.setPointerCapture(e.pointerId)}catch(_){}decoDown(e)}else if(ty==='pointermove')decoMove(e);else if(ty==='pointerup')decoUp(e);else if(ty==='pointercancel'){DECO.pts.delete(e.pointerId);decoDrop(true);DECO.pan=null;DECO.pinch=null}},{capture:true,passive:false}));
addEventListener('keydown',e=>{if(!DECO.on)return;if(e.key==='Escape'){e.stopPropagation();if(DECO.sel){DECO.sel=null;decoSelBox();decoBot()}else decoEnd()}
  else if((e.key==='r'||e.key==='R')&&DECO.sel&&DECO.sel.k==='it'){e.stopPropagation();decoRot(1)}},true);
/* ---------- boutons ---------- */
function decoRot(s){const it=DECO.sel&&DECO.sel.it;if(!it)return;it.r=((Math.round(it.r*3)+s+12)%12)/3;it.g.rotation.y=it.r*PI/2;const [x,z]=decoClampIt(it,it.x,it.z);decoItSet(it,x,z);decoCol(it);persistRoom(decoRoom());decoSelBox()}
function decoAddAt(){const R_=decoRoom(),fl=R_.fl||1;return [clamp(DECO.cx,-R_.w/2+1,R_.w/2-1),clamp(DECO.cz,-R_.d/2+1,R_.d/2-1)]}
DTOP.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!DECO.on)return;e.stopPropagation();const R_=decoRoom();
  if(b.dataset.end){decoEnd();return}if(b.dataset.add){openSheet2();return}
  if(b.dataset.lv){DECO.lv=clamp(DECO.lv+(+b.dataset.lv),0,(R_.fl||1)-1);DECO.sel=null;decoSelBox();decoTop();decoBot();return}
  if(b.dataset.tool){DECO.tool=b.dataset.tool;DECO.sel=null;decoSelBox();decoTop();decoBot()}});
DBOT.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!DECO.on)return;e.stopPropagation();const d=b.dataset,h=inRoom.h,R_=decoRoom(),lv=DECO.lv;
  if(d.tool){DECO.tool=d.tool;DECO.sel=null;decoSelBox();decoTop();decoBot();return}
  if(d.add){openSheet2();return}if(d.desel){DECO.sel=null;decoSelBox();decoBot();return}
  if(d.pm){DECO.pm=d.pm;decoBot();return}
  if(d.tx){(DECO.pm==='w'?DECO.pw:DECO.pf).t=d.tx;decoBot();return}
  if(d.c){(DECO.pm==='w'?DECO.pw:DECO.pf).c=+d.c;decoBot();return}
  if(d.cpw){const cur=DECO.pm==='w'?DECO.pw:DECO.pf;cpOpen({title:DECO.pm==='w'?'Couleur des murs':'Couleur du sol',hex:cur.c,onChange:()=>{},onEnd:c=>{if(c!=null){cur.c=c;decoBot()}},onCancel:()=>{}});return}
  if(d.all){decoPaint(d.all==='w'?'wa':'fa');return}
  if(d.undo){const q=travStart(h),o=JSON.parse(M2.undo.pop());['wc','wt','fc','ft','inC','wz','fz'].forEach(k=>{if(o[k]==null)delete q[k];else q[k]=o[k]});travRebuild(h);decoBot();return}
  const it=DECO.sel&&DECO.sel.it;
  if(d.rot){decoRot(+d.rot);return}
  if(d.col&&it){m2ColorPick(it,()=>persistRoom(decoRoom()));return}
  if(d.rem&&it){removeItem(R_,it);DECO.sel=null;decoSelBox();decoBot();toast(FURN[it.id][0]+' rangé dans ton sac (Objets)');return}
  const p=travStart(h),cur=p.sts[lv];
  if(d.srot&&cur){decoStairPut(cur.k||'droit',((cur.r|0)+1)&3,cur.x,(cur.zb+cur.zt)/2);DECO.sel={k:'st'};decoSelBox();decoBot();return}
  if(d.sk&&cur){decoStairPut(d.sk,cur.r|0,cur.x,(cur.zb+cur.zt)/2);DECO.sel={k:'st'};decoSelBox();decoBot();return}
  if(d.sdel&&cur){p.sts[lv]=null;travRebuild(h);DECO.sel=null;decoSelBox();decoBot();toast('Escalier enlevé');return}
  if(d.sadd){const [x,z]=decoAddAt();if(decoStairPut('droit',0,x,z)){DECO.sel={k:'st'};decoSelBox();decoBot();toast('Escalier ajouté : glisse-le où tu veux')}return}});
/* « Placer » depuis le menu Objets pendant la décoration : l'objet arrive au milieu de la vue, sélectionné */
{const _sp=startPlace;startPlace=function(id){if(!DECO.on)return _sp.apply(this,arguments);if(typeof closeSheet2==='function')closeSheet2();const R_=decoRoom();if(!R_)return;
  if(!CHEAT())SV.inv[id]=(SV.inv[id]||0)-1;const [x,z]=decoAddAt(),it=placeItem(R_,id,x,z,0,DECO.lv,false);const [cx,cz]=decoClampIt(it,x,z);decoItSet(it,cx,cz);decoCol(it);persistRoom(R_);
  DECO.sel={k:'it',it};DECO.tool='move';decoTop();decoSelBox();decoBot();const v=R_.g.localToWorld(new V3(it.x,DECO.lv*R_.H+.5,it.z));PA.burst(v.x,v.y,v.z,24,1.4,{c:()=>hueC(Math.random()),s:.07,life:.7,h:1});toast(FURN[id][0]+' posé : glisse-le où tu veux')}}
/* une maison reconstruite (travaux, peinture, escalier) : l'objet sélectionné n'existe plus */
{const _tr=travRebuild;travRebuild=function(h){const r=_tr.apply(this,arguments);if(DECO.on){if(DECO.sel&&DECO.sel.k==='it')DECO.sel=null;decoSelBox()}return r}}
/* ---------- entrées : fenêtre 🏠, « Placer un objet », Travaux → Murs et sols / Escalier ---------- */
{const _uh=updateHouseBar;updateHouseBar=function(){_uh();const b=$('houseBar');if(!b||b.hidden||!decoMine()||!HBX.open)return;
  const o=$('hbObj');if(o)o.onclick=e=>{e&&e.stopPropagation();decoStart('move');openSheet2()};
  if(!$('hbDeco')){const d=document.createElement('button');d.id='hbDeco';d.textContent='🖌️ Décorer (vue du dessus)';d.style.background='#9a5cff';d.onclick=e=>{e.stopPropagation();decoStart('move')};
    const sp=b.querySelector('span');if(sp&&sp.nextSibling)b.insertBefore(d,sp.nextSibling);else b.prepend(d)}}}
/* sur stage en capture : passe avant les écouteurs de TRM (maison2.js) */stage.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#travMenu button[data-t="co"],#travMenu button[data-t="st"]');if(!b||!inRoom||!decoMine())return;e.stopPropagation();e.stopImmediatePropagation();TRM.hidden=true;
  if(b.dataset.t==='co'){decoStart('paint');return}decoStart('move');const p=travStart(inRoom.h);if(p.sts[DECO.lv]){DECO.sel={k:'st'};decoSelBox();decoBot()}},true);
