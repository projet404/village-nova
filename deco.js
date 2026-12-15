'use strict';
/* ===== deco.js (après couleurs.js) : v199, AK3 — décorer sa maison en vue du dessus =====
   🏠 → « 🖌️ Décorer » (aussi « Placer un objet », Travaux → « Murs et sols » / « Escalier ») :
   - la caméra passe au-dessus de l'étage choisi (⬆ ⬇ pour changer d'étage), Nova et le compagnon disparaissent ;
   - meubles et objets : on les touche et on les glisse où on veut (pas de trame), ↻ Tourner, 🎨 Couleur, 📦 Ranger ;
   - escalier : on le touche et on le glisse (il se colle aux murs), ↻ Tourner, sorte d'escalier, Enlever ;
   - 🖌️ Peindre : on choisit texture + couleur, puis on touche un mur (ce mur) ou le sol (le sol de cette pièce) ;
   - glisser ailleurs = déplacer la vue, pincer / molette / boutons ＋ － = zoom.
   DECO.on = mode actif ; DECO.lv = étage regardé. Rien de nouveau dans la sauvegarde (mêmes champs : items, plan.sts, plan.wz, plan.fz). */
const DECO={on:false,lv:0,cx:0,cz:0,tool:'move',sel:null,drag:null,pan:null,pts:new Map(),pinch:null,box:null,ghost:null,pw:{c:0xffffff,t:'plaster'},pf:{c:0xc8935a,t:'planks'},pm:'w',d0:12,cd0:3.3,tgt:new V3(),pos:new V3(),yaw:0,tilt:1.3,und:[],draw:false};
/* v201 (AK3) : la vue tourne comme la caméra habituelle (glisser à un doigt), deux doigts = déplacer + zoomer ; Travaux (murs, portes) dans la même vue (outil « 🧱 Murs et portes ») ; ↩ annule peinture, murs, portes et escaliers */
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
#decoBot.side,#jdBot.side{left:8px;top:132px;bottom:auto;transform:none;width:auto;max-height:none;overflow:visible;display:flex;flex-direction:column;gap:6px;padding:5px}
#decoBot.side button,#jdBot.side button{width:46px;height:46px;padding:0;font-size:22px;line-height:1;display:flex;align-items:center;justify-content:center;gap:1px}#decoBot.side small,#jdBot.side small{font-size:13px;font-weight:800}
#decoLv{min-width:118px;text-align:center}`;document.head.appendChild(st)}
const DTOP=document.createElement('div');DTOP.id='decoTop';DTOP.hidden=true;stage.appendChild(DTOP);
const DBOT=document.createElement('div');DBOT.id='decoBot';DBOT.hidden=true;stage.appendChild(DBOT);
function decoTop(){const R_=decoRoom();if(!R_)return;const fl=R_.fl||1,tb=(k,l)=>`<button data-tool="${k}" aria-pressed="${DECO.tool===k}">${l}</button>`;
  DTOP.innerHTML=(fl>1?`<button data-lv="-1" ${DECO.lv>0?'':'disabled'} aria-label="Étage du dessous">⬇</button><span id="decoLv">${DLVN[DECO.lv]||'Étage'}</span><button data-lv="1" ${DECO.lv<fl-1?'':'disabled'} aria-label="Étage du dessus">⬆</button>`:`<span id="decoLv">${DLVN[0]}</span>`)
    +tb('move','✋ Meubles')+tb('wall','🧱 Murs et portes')+tb('paint','🖌️ Peindre')+`<button data-add="1">＋ Objet</button>`+(DECO.und.length?'<button data-undo="1">↩ Annuler</button>':'')+`<button class="ok" data-end="1">✔ Terminé</button>`}
function decoSw(c,on){return `<button class="sw" data-c="${c}" aria-pressed="${!!on}" aria-label="couleur"><i style="background:${hexS(c)}"></i></button>`}
function decoBot(){const R_=decoRoom();if(!R_){DBOT.hidden=true;return}const h=inRoom.h,lv=DECO.lv,fl=R_.fl||1;let html='',side=false;
  const s=DECO.sel;
  if(DECO.tool==='paint'){const w=DECO.pm==='w',cur=w?DECO.pw:DECO.pf,L_=w?M2WT:M2FT;
    html=`<div class="dRow"><button data-pm="w" aria-pressed="${w}">🧱 Pour les murs</button><button data-pm="f" aria-pressed="${!w}">🟫 Pour le sol</button></div>`
      +`<p>Choisis, puis <b>touche un mur</b> (ce mur seulement) ou <b>le sol</b> (le sol de cette pièce).</p>`
      +`<div class="dRow dTx">${L_.map(([n,k])=>`<button data-tx="${k}" aria-pressed="${cur.t===k}"><img src="${m2Thumb(k,cur.c)}" alt="">${n}</button>`).join('')}</div>`
      +`<div class="dRow">${(w?M2WC:M2FC).map(c=>decoSw(c,c===cur.c)).join('')}<button data-cpw="1">🎨 Toutes les couleurs</button></div>`
      +`<div class="dRow"><button data-all="${w?'w':'f'}">${w?'🧱 Peindre tous les murs de l’étage':'🟫 Peindre tout le sol de l’étage'}</button></div>`}
  else if(DECO.tool==='wall'&&s&&s.k==='w'){const q=s.pi>=0?travStart(h).parts[s.pi]:null;
    html=q?`<p><b>Mur</b> touché${s.door!=null?' · près d’une porte':''}</p><div class="dRow">${s.door!=null?'<button data-wdd="1">Enlever cette porte</button>':'<button data-wdo="1">🚪 Mettre une porte ici</button>'}<button class="red" data-wdel="1">Enlever ce mur</button><button data-desel="1">✕</button></div>`
      :`<p>C’est un mur du tour de la maison : on ne peut pas l’enlever (tu peux le peindre avec 🖌️).</p><div class="dRow"><button data-desel="1">✕</button></div>`}
  else if(DECO.tool==='wall'){html=`<p>${DECO.draw?'<b>Glisse sur le sol</b> d’un point à un autre pour construire un mur (il se colle aux autres murs).':DECO.wm==='door'?'<b>Touche un mur</b> à l’endroit où tu veux la porte.':DECO.wm==='del'?'<b>Touche le mur</b> à supprimer.':'Choisis ce que tu veux faire, ou touche un mur.'} Glisse ailleurs pour tourner la vue.</p>`
      +`<div class="dRow"><button data-draw="1" aria-pressed="${DECO.draw}">✏️ Tracer un mur</button><button data-wm="door" aria-pressed="${DECO.wm==='door'}">🚪 Faire une porte</button><button data-wm="del" aria-pressed="${DECO.wm==='del'}">❌ Supprimer un mur</button></div>`+decoMoreBtns()}
  else if(s&&s.k==='it'&&R_.items.includes(s.it)){const it=s.it;
    /* BN1 (v227) : objet choisi = icônes sur le côté gauche de la vue (plus de menu du bas) */side=true;html=decoSideBtns(it.sz,'data-rot="1"','data-col="1"','data-rem="1"','data-tsz')}
  else if(s&&s.k==='st'){const cur=decoStCur();if(!cur){DECO.sel=null;return decoBot()}
    html=`<p><b>Escalier</b> · glisse-le où tu veux (il se colle aux murs)</p><div class="dRow"><button data-srot="1">↻ Tourner</button></div>${/* BH1 (v222) : plus la liste des sortes ici (elle est dans Objets → Escaliers) ; « Jusqu’en haut » aussi sur les escaliers des étages de la chaîne */(()=>{const cb=cur.ch?decoChainBase(travStart(h)):null,um=cur.up||(cb&&cb.st.up)||'';return lv<fl-2||cur.up||cur.ch?'<div class="dRow"><span style="align-self:center">Jusqu’en haut :</span><button data-sup="d" aria-pressed="'+(um==='d')+'">⬆️ Tout droit</button><button data-sup="t" aria-pressed="'+(um==='t')+'">🔄 En tournant à chaque étage</button></div>':''})()}<div class="dRow"><button class="red" data-sdel="1">Enlever l’escalier${cur.$?' (+'+cur.$+' points rendus)':''}</button><button data-desel="1">✕</button></div>`}
  else if(0){const cur=travStart(h).sts[lv];/* BN1 (v227) : plus de menu d'aide en bas (tout est dans le menu du haut) */
    html=`<p>Touche un meuble ou ${cur?'l’escalier':'un objet'} et glisse-le. Glisse ailleurs (un doigt) pour <b>tourner la vue</b> ; deux doigts (ou clic droit) pour la déplacer ; pince (ou ＋ －, molette) pour zoomer.</p><div class="dRow"><button data-add="1">＋ Ajouter un objet</button>`
      +(fl>1&&lv<fl-1?`<button data-sadd="1">🪜 Ajouter ${cur?'un autre escalier':'un escalier qui monte d’ici'}</button>`:'')+`<button data-tool="paint">🖌️ Peindre murs et sols</button></div>`}
  DBOT.innerHTML=html;DBOT.hidden=!html;DBOT.classList.toggle('side',side)}
/* BN1 (v227) : boutons en icônes (côté gauche) : tourner, couleur, ranger dans le sac, taille (un seul bouton : petit → moyen → grand → petit) */
function decoSideBtns(sz,rot,col,rem,szA){const i=Math.max(0,SZS.findIndex(q=>q[0]===(sz||1))),nx=SZS[(i+1)%SZS.length];
  return `<button ${rot} title="Tourner" aria-label="Tourner">↻</button>`+(col?`<button ${col} title="Couleur" aria-label="Couleur">🎨</button>`:'')+`<button class="red" ${rem} title="Ranger dans le sac" aria-label="Ranger dans le sac">📦</button>`
    +(szA?`<button ${szA}="${nx[0]}" title="Taille : ${SZS[i][1]} (touche pour ${nx[1].toLowerCase()})" aria-label="Taille">📏<small>${SZS[i][1][0]}</small></button>`:'')}
/* ---------- démarrer / finir ---------- */
function decoStart(tool){if(!inRoom||!decoMine()){toast('Seulement dans une maison à toi');return}const R_=decoRoom();
  if(typeof cancelPlace==='function')cancelPlace();if(typeof FRIDE!=='undefined'&&FRIDE.on==='siege'&&typeof seatEnd==='function')seatEnd();if(typeof TRM!=='undefined')TRM.hidden=true;if(typeof m2Close==='function')m2Close();
  if(!DECO.on){DECO.on=true;DECO.lv=curLv();DECO.cx=0;DECO.cz=0;DECO.yaw=0;DECO.tilt=1.3;DECO.und=[];DECO.draw=false;DECO.wm=null;DECO.cd0=cd;DECO.prevFC=FAIRCAM;FAIRLOCK=true;act=null;
    DECO.pos.copy(C.position);DECO.tgt.copy(camT);document.body.classList.add('decoOn');
    const cam=(dt)=>{const R2=decoRoom();if(!R2)return;const asp=Math.max(.45,Math.min(1.6,C.aspect)),base=Math.max(R2.w,R2.d)*(asp<1?1.25/asp:1.05)+2;DECO.d0=base;
      const dist=clamp(base*cd/DECO.cd0,3,60),y0=DECO.lv*R2.H,tx=R2.base.x+DECO.cx,tz=R2.base.z+DECO.cz,k=1-Math.exp(-dt*10);
      const ch=Math.cos(DECO.tilt)*dist;DECO.tgt.lerp(new V3(tx,y0,tz),k);DECO.pos.lerp(new V3(tx+Math.sin(DECO.yaw)*ch,y0+Math.sin(DECO.tilt)*dist,tz+Math.cos(DECO.yaw)*ch),k);C.position.copy(DECO.pos);camT.copy(DECO.tgt);C.lookAt(DECO.tgt)};
    cam.fov=()=>48;FAIRCAM=cam;
    {const p=travStart(inRoom.h),lv=DECO.lv,z=p.wz&&Object.keys(p.wz).find(k=>k.split('|')[0]==String(lv));DECO.pw={c:z?p.wz[z][0]:(p.wc[lv]!=null?p.wc[lv]:p.wc[0]),t:z?p.wz[z][1]:((p.wt&&p.wt[lv])||'plaster')};
      DECO.pf={c:p.fc&&p.fc[lv]!=null?p.fc[lv]:0xc8935a,t:(p.ft&&p.ft[lv])||'planks'}}
    toast('Décoration : touche et glisse les meubles. « ✔ Terminé » pour revenir à Nova.')}
  DECO.tool=tool==='paint'||tool==='wall'?tool:'move';DECO.sel=null;decoSelBox();decoTop();decoBot();DTOP.hidden=false}
function decoEnd(){if(!DECO.on)return;DECO.on=false;try{decoUpGhost(null)}catch(e){}DECO.sel=null;DECO.drag=null;DECO.pan=null;DECO.pts.clear();decoSelBox();decoGhost(null);
  {const R2=decoRoom();if(R2)R2.walls.forEach(w=>w.meshes.forEach(m=>{m.material.opacity=1;m.material.depthWrite=true}))}FAIRCAM=DECO.prevFC||null;FAIRLOCK=false;cd=DECO.cd0;document.body.classList.remove('decoOn');DTOP.hidden=true;DBOT.hidden=true;pl.visible=true;if(pet&&pet.root)pet.root.visible=true;
  if(inRoom){camT.copy(pl.position);camT.y+=1.15;if(typeof m2Unstick==='function')try{m2Unstick()}catch(e){}/* v206 (AZ4) : retour à la vue normale, sans la fenêtre de la maison ouverte */if(typeof HBX!=='undefined')HBX.open=false;if(typeof updateHouseBar==='function')updateHouseBar()}}
{const _ex=exitHouse;exitHouse=function(){decoEnd();return _ex.apply(this,arguments)}}
/* chaque image : Nova et le compagnon cachés, étages au-dessus cachés, murs un peu transparents (devant : très) */
{const _ht=housingTick;housingTick=function(dt,t){_ht(dt,t);if(!DECO.on)return;const R_=decoRoom();if(!R_||!decoMine()){decoEnd();return}
  pl.visible=false;if(pet&&pet.root)pet.root.visible=false;R_.L.forEach((L,k)=>L.visible=k<=DECO.lv);
  const cxl=C.position.x-R_.base.x,czl=C.position.z-R_.base.z;R_.walls.forEach(w=>{if(w.lv!==DECO.lv)return;const front=w.outer&&(w.axis==='x'?(czl-w.c)*Math.sign(w.c)>0:w.axis==='z'?(cxl-w.c)*Math.sign(w.c)>0:w.axis==='r'?(cxl-w.cx)*w.nx+(czl-w.cz)*w.nz>0:false),o=front?.18:(DECO.sel&&DECO.sel.k==='w'&&DECO.sel.key===w.key?.95:.62);w.meshes.forEach(m=>{m.material.opacity=o;m.material.depthWrite=false})});
  if(DECO.box&&DECO.sel&&DECO.sel.k==='it')DECO.box.update();
  /* une fenêtre ouverte par-dessus (Objets, couleurs…) : on range nos barres le temps qu'elle soit là */
  const hid=(id)=>{const el=$(id);return !!el&&!el.hidden},cov=hid('sheet2')||hid('m2Box')||(typeof CPK!=='undefined'&&CPK.el&&!CPK.el.hidden),dv=cov?'none':'';if(DTOP.style.display!==dv){DTOP.style.display=dv;DBOT.style.display=dv}}}
/* ---------- sélection ---------- */
function decoSelBox(){if(DECO.box){S.remove(DECO.box);DECO.box.geometry.dispose();DECO.box=null}const s=DECO.sel,R_=decoRoom();if(!s||!R_)return;
  if(s.k==='it'){DECO.box=new THREE.BoxHelper(s.it.g,0xffc23a);DECO.box.material.depthTest=false;DECO.box.renderOrder=9;S.add(DECO.box)}
  else if(s.k==='st'){const st=decoStCur();if(!st)return;const y=DECO.lv*R_.H+.08,b=R_.base;const g=new THREE.BufferGeometry().setFromPoints([[st.x-st.w/2,st.zt],[st.x+st.w/2,st.zt],[st.x+st.w/2,st.zb],[st.x-st.w/2,st.zb],[st.x-st.w/2,st.zt]].map(([x,z])=>new V3(b.x+x,y,b.z+z)));
    DECO.box=new THREE.Line(g,new THREE.LineBasicMaterial({color:0xffc23a,depthTest:false}));DECO.box.renderOrder=9;DECO.box.update=()=>{};S.add(DECO.box)}}
function decoGhost(fp){if(DECO.ghost){S.remove(DECO.ghost);DECO.ghost.geometry.dispose();DECO.ghost=null}if(!fp)return;const R_=decoRoom();
  const m=new THREE.Mesh(new THREE.PlaneGeometry(fp.w,fp.d),new THREE.MeshBasicMaterial({color:0xffc23a,transparent:true,opacity:.45,depthTest:false,side:THREE.DoubleSide}));m.rotation.x=-PI/2;m.renderOrder=9;m.position.set(R_.base.x+fp.x,DECO.lv*R_.H+.1,R_.base.z+fp.z);S.add(m);DECO.ghost=m}
/* ---------- géométrie ---------- */
const DRAY=new THREE.Raycaster(),DNDC=new THREE.Vector2();
function decoRay(e){const r=R.domElement.getBoundingClientRect();DNDC.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);C.updateMatrixWorld();DRAY.setFromCamera(DNDC,C);return DRAY}
function decoFloorPt(e){const R_=decoRoom(),ray=decoRay(e),pt=new V3();if(!ray.ray.intersectPlane(new THREE.Plane(new V3(0,1,0),-DECO.lv*R_.H),pt))return null;return {x:pt.x-R_.base.x,z:pt.z-R_.base.z,d:ray.ray.origin.distanceTo(pt)}}
function decoItemAt(e){const R_=decoRoom(),ray=decoRay(e),L_=R_.items.filter(it=>it.lv===DECO.lv);if(!L_.length)return null;const hits=ray.intersectObjects(L_.map(it=>it.g),true);
  for(const h of hits){let o=h.object;if(!o.visible||o.isLine||o.isLineSegments)continue;while(o&&!L_.some(it=>it.g===o))o=o.parent;if(o)return L_.find(it=>it.g===o)}return null}
/* BD2 (v215) : plusieurs escaliers par étage : DECO.sel={k:'st',i} (i = null → escalier principal plan.sts[lv], sinon numéro dans plan.sx) */
function decoStL(){const p=travStart(inRoom.h),lv=DECO.lv,L=[];if(p.sts[lv])L.push({st:p.sts[lv],i:null});(p.sx||[]).forEach((st,i)=>{if(st&&st.lv===lv)L.push({st,i})});return L}
function decoStCur(){const s=DECO.sel;if(!s||s.k!=='st'||!inRoom)return null;const p=travStart(inRoom.h),st=s.i==null?p.sts[DECO.lv]:(p.sx&&p.sx[s.i]);return st&&(s.i==null||st.lv===DECO.lv)?st:null}
function decoStairAt(x,z){return decoStL().find(({st})=>x>st.x-st.w/2-.15&&x<st.x+st.w/2+.15&&z>st.zt-.15&&z<st.zb+.15)||null}
/* boîte d'un objet (repère de la maison) et son décalage par rapport à son centre */
function decoItBox(it){const R_=decoRoom();R_.g.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(it.g),gx=R_.base.x+it.g.position.x,gz=R_.base.z+it.g.position.z;
  return {hx:Math.max(.05,(bb.max.x-bb.min.x)/2),hz:Math.max(.05,(bb.max.z-bb.min.z)/2),ox:(bb.min.x+bb.max.x)/2-gx,oz:(bb.min.z+bb.max.z)/2-gz,bb}}
function decoClampIt(it,x,z,B){const R_=decoRoom(),m=.1;B=B||decoItBox(it);let cx=x+B.ox,cz=z+B.oz;
  if(R_.round){const lim=R_.round-Math.hypot(B.hx,B.hz)-m,d=Math.hypot(cx,cz);if(d>lim&&d>0){cx*=Math.max(0,lim)/d;cz*=Math.max(0,lim)/d}}
  else{cx=clamp(cx,-R_.w/2+m+B.hx,R_.w/2-m-B.hx);cz=clamp(cz,-R_.d/2+m+B.hz,R_.d/2-m-B.hz)}return [cx-B.ox,cz-B.oz]}
/* met à jour la boîte de collision d'un objet (il bloque Nova à sa vraie place) */
function decoCol(it){const R_=decoRoom();R_.g.updateMatrixWorld(true);itColsSet(it,R_.area,it.lv)}
function decoItSet(it,x,z){it.x=Math.round(x*100)/100;it.z=Math.round(z*100)/100;it.g.position.set(it.x,it.lv*decoRoom().H,it.z)}
/* escalier : place (sorte k, sens r) centré sur (x,z), collé aux murs s'il en est tout près */
function decoStairPut(k,r,x,z,i){const h=inRoom.h,p=travStart(h),R_=decoRoom(),lv=DECO.lv,old=i==null?p.sts[lv]:(i>=0&&p.sx?p.sx[i]:null);
  const Dm=travStairDim(h,p,k,r,old),ex=Dm.ex,ez=Dm.ez,wm=.09,sn=.45;if(!R_.round){const hx=ex/2,hz=ez/2;x=clamp(x,-R_.w/2+wm+hx,R_.w/2-wm-hx);z=clamp(z,-R_.d/2+wm+hz,R_.d/2-wm-hz);
    if(!DECO.chainOK/* BK6 : escaliers de la chaîne posés exactement où prévu (pas d'aimant) */){if(x-hx<-R_.w/2+wm+sn)x=-R_.w/2+wm+hx;if(x+hx>R_.w/2-wm-sn)x=R_.w/2-wm-hx;if(z-hz<-R_.d/2+wm+sn)z=-R_.d/2+wm+hz;if(z+hz>R_.d/2-wm-sn)z=R_.d/2-wm-hz}}
  const snap=JSON.stringify(p),p0=SV.pts;TSEL.k=k;TSEL.r=r;TSEL.i=i==null?null:i;let e='';try{e=travStairAt(h,p,lv,x,z)}finally{TSEL.k=null;TSEL.r=null;TSEL.i=null}if(e){toast(e);return false}DECO.und.push(snap);
  DECO.sel={k:'st',i:i===-2?p.sx.length-1:(i==null?null:i)};travRebuild(h);decoTop();if(SV.pts<p0)setTimeout(()=>toast('🪜 Escalier acheté : '+(p0-SV.pts)+' points'),900);return true}
/* BH1 (v221) : escalier qui monte jusqu'en haut, avec un arrêt à chaque étage. L'escalier de départ garde le choix (champ up : 'd' tout droit, 't' en tournant),
   les escaliers ajoutés au-dessus sont marqués ch:1. Choisir l'option enlève d'abord TOUS les escaliers des étages supérieurs (points rendus).
   Bouger, tourner ou changer la sorte de n'importe quel escalier de la chaîne = toute la chaîne suit (elle est refaite à partir de celui du bas).
   Tout droit : la volée suivante continue dans le même sens ; en tournant : elle part juste à côté, dans l'autre sens.
   travaux.js travStairOk laisse les escaliers d'une même chaîne se toucher d'un étage à l'autre (DECO.chainOK). */
function decoAllSt(p){const L=[];(p.sts||[]).forEach((st,lv)=>{if(st)L.push({st,lv,i:null})});(p.sx||[]).forEach((st,i)=>{if(st)L.push({st,lv:st.lv,i})});return L}
function decoChainBase(p){return decoAllSt(p).find(o=>o.st.up)||null}
function decoChainClear(p,all){/* enlève les escaliers ajoutés de la chaîne (points rendus) ; all : aussi ceux des étages au-dessus de lv=all */
  decoAllSt(p).forEach(o=>{const del=all!=null?o.lv>all:!!o.st.ch;if(!del)return;if(o.st.$)addPts(o.st.$);if(o.i==null)p.sts[o.lv]=null;else o.st._del=1});if(p.sx)p.sx=p.sx.filter(q=>q&&!q._del)}
function decoPutQ(k,r,x,z,i){const t0=toast;let er='';toast=m=>{if(typeof m==='string')er=m};let ok=false;DECO.chainOK=true;try{ok=decoStairPut0(k,r,x,z,i)}finally{toast=t0;DECO.chainOK=false}return ok?'':(er||'Pas la place')}
function decoSelOf(p,lv){const s=DECO.sel;return s&&s.k==='st'?(s.i==null?p.sts[lv]:p.sx&&p.sx[s.i]):null}
/* refait les escaliers au-dessus de celui du bas (champ up) ; renvoie le nombre posé et la raison d'un arrêt */
function decoChainGen(h){const R_=decoRoom(),fl=R_.fl||1,lv0=DECO.lv;let p=travStart(h);const b=decoChainBase(p);if(!b)return {n:0,er:''};const mode=b.st.up;let st=b.st,n=0,er='';
  for(let L=b.lv+1;L<=fl-2;L++){p=travStart(h);const k=st.k||'droit',F=stF(st),r0=st.r|0,P=[-F.D[1],F.D[0]],pl=st.pl>0?st.pl:0;
    /* BH1 (v222) : en tournant, la volée du dessus commence au bout de la DERNIÈRE MARCHE de celle du dessous (pas au bout du palier) : poteaux superposés côté contact */
    const cands=mode==='d'?[[F.cx+F.D[0]*F.A,F.cz+F.D[1]*F.A,r0]]:[[F.cx+P[0]*F.B-F.D[0]*pl,F.cz+P[1]*F.B-F.D[1]*pl,(r0+2)&3],[F.cx-P[0]*F.B-F.D[0]*pl,F.cz-P[1]*F.B-F.D[1]*pl,(r0+2)&3]];
    DECO.lv=L;let ok=false;for(const [x,z,r] of cands){const e=decoPutQ(k,r,x,z,p.sts[L]?-2:null);if(!e){
        /* BH1 (v222) : l'escalier posé a été repoussé contre un mur (pas la place tout droit) ou chevauche celui du dessous → refusé (avant : ils se retrouvaient l'un au-dessus de l'autre) */
        const q=travStart(h),ns=decoSelOf(q,L),G_=ns&&stF(ns),E=stEff(st),ov=ns?Math.max(0,Math.min(ns.x+ns.w/2,E.x+E.w/2)-Math.max(ns.x-ns.w/2,E.x-E.w/2))*Math.max(0,Math.min(ns.zb,E.zb)-Math.max(ns.zt,E.zt)):0;
        if(ns&&(Math.hypot(G_.cx-x,G_.cz-z)>.06||ov>.05)){if(ns.$)addPts(ns.$);if(q.sts[L]===ns)q.sts[L]=null;else if(q.sx){const j=q.sx.indexOf(ns);if(j>=0)q.sx.splice(j,1)}travRebuild(h);er='pas la place';continue}
        ok=true;break}er=e}
    if(!ok){er='étage '+(L+1)+' : '+er;break}p=travStart(h);const ns=decoSelOf(p,L);if(!ns)break;ns.ch=1;st=ns;n++}
  DECO.lv=lv0;return {n,er:n<fl-2-b.lv?er:''}}
function decoChainSel(h,lv){const p=travStart(h),o=decoAllSt(p).find(o=>o.lv===lv&&(o.st.up||o.st.ch));DECO.sel=o?{k:'st',i:o.i}:null}
function decoStairUp(mode){const h=inRoom.h,lv0=DECO.lv;let p=travStart(h);const cur=decoStCur();if(!cur)return;decoSnap();
  decoAllSt(p).forEach(o=>{delete o.st.up;delete o.st.ch});cur.up=mode;decoChainClear(p,lv0);travRebuild(h);
  const r=decoChainGen(h);/* BK6 (v223) : pas la place jusqu'en haut = rien n'est posé ; l'option reste : en faisant glisser l'escalier, les carrés montrent la suite */
  if(r.er){decoChainClear(travStart(h));try{travRebuild(h)}catch(e){}decoChainSel(h,lv0);decoSelBox();decoTop();decoBot();toast('Pas la place pour monter jusqu’en haut ici ('+r.er+'). Fais glisser l’escalier : les carrés montrent où iront ceux du dessus (vert = ça rentre)');return}
  try{travRebuild(h)}catch(e){}decoChainSel(h,lv0);decoSelBox();decoTop();decoBot();
  toast(r.n?'🪜 Escalier jusqu’en haut ('+(mode==='d'?'tout droit':'en tournant')+') : '+r.n+' escalier'+(r.n>1?'s':'')+' ajouté'+(r.n>1?'s':'')+(r.er?' (arrêt à l’'+r.er+')':''):'Pas la place pour monter plus haut ici'+(r.er?' ('+r.er+')':''))}
/* bouger / tourner / changer un escalier de la chaîne : on bouge celui du bas du même écart, puis on refait la chaîne */
const decoStairPut0=decoStairPut;
decoStairPut=function(k,r,x,z,i){if(DECO.chainOK||!inRoom)return decoStairPut0.apply(this,arguments);const h=inRoom.h,lv=DECO.lv;let p=travStart(h);
  const old=i==null?p.sts[lv]:(i>=0&&p.sx?p.sx[i]:null);if(!old||!(old.up||old.ch))return decoStairPut0.apply(this,arguments);
  const b=decoChainBase(p);if(!b)return decoStairPut0.apply(this,arguments);const mode=b.st.up,dx=x-old.x,dz=z-(old.zb+old.zt)/2,dr=(r-(old.r|0)+4)&3;
  const snap=JSON.stringify(p),bx=b.st.x,bz=(b.st.zb+b.st.zt)/2,br=b.st.r|0,bk=b.st.k||'droit';decoChainClear(p);travRebuild(h);p=travStart(h);
  const bb=decoChainBase(p);DECO.lv=b.lv;let e=decoPutQ(k,(br+dr)&3,bx+dx,bz+dz,bb?bb.i:b.i);
  if(e){/* impossible : on remet tout comme avant */const p0=JSON.parse(snap);Object.keys(p).forEach(q=>delete p[q]);Object.assign(p,p0);DECO.lv=lv;travRebuild(h);decoChainSel(h,lv);toast(e);return false}
  p=travStart(h);const nb=decoSelOf(p,b.lv);if(nb)nb.up=mode;const g=decoChainGen(h);
  if(g.er){/* BK6 (v223) : toute la suite doit avoir la place (carrés verts), sinon l'escalier reste où il était */const p0=JSON.parse(snap);Object.keys(p).forEach(q=>delete p[q]);Object.assign(p,p0);DECO.lv=lv;try{travRebuild(h)}catch(_){}decoChainSel(h,lv);toast('🪜 Pas la place pour la suite de l’escalier ici ('+g.er+') : pose-le là où les carrés sont verts');return false}
  DECO.und.push(snap);try{travRebuild(h)}catch(_){}DECO.lv=lv;decoChainSel(h,lv);decoTop();return true};
/* enlever un escalier de la chaîne : la chaîne s'arrête (escaliers ajoutés enlevés, points rendus) */
function decoChainDel(h){const p=travStart(h);decoSnap();decoChainClear(p);decoAllSt(p).forEach(o=>{delete o.st.up});travRebuild(h);DECO.sel=null;decoSelBox();decoBot();toast('Escaliers ajoutés enlevés (points rendus)')}
/* pendant qu'on déplace un escalier : carrés rouges = escaliers de l'étage du dessus (ils suivent si c'est la même chaîne) */
/* BK6 (v223) : où iront les escaliers du dessus si on lâche ici (même calcul que decoChainGen) ; ok = dans la maison */
function decoChainPred(p,R_,dx,dz){const b=decoChainBase(p);if(!b)return [];const fl=R_.fl||1,mode=b.st.up,out=[],m=.09,
    inR=q=>q.x-q.w/2>=-R_.w/2+m&&q.x+q.w/2<=R_.w/2-m&&q.zt>=-R_.d/2+m&&q.zb<=R_.d/2-m;let s=Object.assign({},b.st,{x:b.st.x+dx,zb:b.st.zb+dz,zt:b.st.zt+dz});
  for(let L=b.lv+1;L<=fl-2;L++){const F=stF(s),P=[-F.D[1],F.D[0]],pl=s.pl>0?s.pl:0;
    const C=mode==='d'?[[F.D[0]*F.A,F.D[1]*F.A,0]]:[[P[0]*F.B-F.D[0]*pl,P[1]*F.B-F.D[1]*pl,2],[-P[0]*F.B-F.D[0]*pl,-P[1]*F.B-F.D[1]*pl,2]];
    let q=null;for(const [ox,oz,rr] of C){const t=Object.assign({},s,{x:s.x+ox,zb:s.zb+oz,zt:s.zt+oz,r:((s.r|0)+rr)&3});if(inR(t)){q=t;break}if(!q)q=t}
    out.push({s:q,lv:L,ok:inR(q)});s=q}return out}
function decoUpGhost(D){(DECO.ughost||[]).forEach(m=>{S.remove(m);m.geometry.dispose()});DECO.ughost=[];if(!D||!inRoom)return;const R_=decoRoom(),p=travStart(inRoom.h),lv=DECO.lv+1;
  const ch=D.st.up||D.st.ch;if(ch){const dx_=D.x-D.st.x,dz_=D.z-(D.st.zb+D.st.zt)/2;let bad=false;
    decoChainPred(p,R_,dx_,dz_).forEach(o=>{if(o.lv===DECO.lv)return;const s=o.s,ok=o.ok&&!bad;if(!o.ok)bad=true;const m=new THREE.Mesh(new THREE.PlaneGeometry(s.w,s.zb-s.zt),new THREE.MeshBasicMaterial({color:ok?0x2fb35a:0xe03a3a,transparent:true,opacity:.45,depthTest:false,side:THREE.DoubleSide}));
      m.rotation.x=-PI/2;m.renderOrder=9;m.position.set(R_.base.x+s.x,DECO.lv*R_.H+.13+(o.lv-DECO.lv)*.01,R_.base.z+(s.zb+s.zt)/2);S.add(m);DECO.ughost.push(m)})}
  if(lv>(R_.fl||1)-2)return;
  const dx=D.x-D.st.x,dz=D.z-(D.st.zb+D.st.zt)/2;
  decoAllSt(p).filter(o=>o.lv===lv&&!(ch&&(o.st.up||o.st.ch))/* la chaîne : carrés prévus ci-dessus */).forEach(o=>{const s=o.st,f=0,w=s.w,d=s.zb-s.zt,m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({color:0xe03a3a,transparent:true,opacity:.4,depthTest:false,side:THREE.DoubleSide}));
    m.rotation.x=-PI/2;m.renderOrder=9;m.position.set(R_.base.x+s.x+dx*f,DECO.lv*R_.H+.13,R_.base.z+(s.zb+s.zt)/2+dz*f);S.add(m);DECO.ughost.push(m)})}
function decoStairFp(st,x,z){return {x,z,w:st.w,d:st.zb-st.zt}}
/* ---------- peinture ---------- */
function decoRect(R_,lv,lx,lz){let x0=-R_.w/2,x1=R_.w/2,z0=-R_.d/2,z1=R_.d/2;(R_.P.parts||[]).forEach(([l,axis,c,a0,a1])=>{if(l!==lv)return;if(axis==='x'){if(lx>=a0&&lx<=a1){if(c<=lz&&c>z0)z0=c;if(c>lz&&c<z1)z1=c}}else{if(lz>=a0&&lz<=a1){if(c<=lx&&c>x0)x0=c;if(c>lx&&c<x1)x1=c}}});
  const r=v=>Math.round(v*100)/100;return [r(x0+.09),r(x1-.09),r(z0+.09),r(z1-.09)]}
/* ASr2 (v209) : sol d'une pièce de n'importe quelle forme (en L…). La maison est découpée en cases par les lignes des murs ;
   on part de la case touchée et on avance tant qu'aucun mur ne sépare deux cases (les portes comptent comme mur : la pièce s'arrête à la porte).
   Renvoie une liste de rectangles [x0,x1,z0,z1] (rentrés de 9 cm le long des murs) ; plan.fz garde une entrée par rectangle (même format qu'avant). */
function roomRects(R_,lv,lx,lz){const P=(R_.P.parts||[]).filter(q=>q[0]===lv),W2=R_.w/2,D2=R_.d/2,u=a=>[...new Set(a.map(v=>Math.round(v*100)/100))].sort((a,b)=>a-b);
  const XS=u([-W2,W2,...P.filter(q=>q[1]==='z').map(q=>q[2]),...P.filter(q=>q[1]==='x').flatMap(q=>[q[3],q[4]])]).filter(v=>v>=-W2&&v<=W2),ZS=u([-D2,D2,...P.filter(q=>q[1]==='x').map(q=>q[2]),...P.filter(q=>q[1]==='z').flatMap(q=>[q[3],q[4]])]).filter(v=>v>=-D2&&v<=D2);/* bouts des murs aussi : un passage au bout d'un mur reste ouvert */
  const nx=XS.length-1,nz=ZS.length-1;if(nx<1||nz<1)return [decoRect(R_,lv,lx,lz)];
  const wallX=(c,zm)=>Math.abs(c-W2)<.01||Math.abs(c+W2)<.01||P.some(q=>q[1]==='z'&&Math.abs(q[2]-c)<.01&&zm>=q[3]-.01&&zm<=q[4]+.01),/* mur à x=c au niveau z=zm */
        wallZ=(c,xm)=>Math.abs(c-D2)<.01||Math.abs(c+D2)<.01||P.some(q=>q[1]==='x'&&Math.abs(q[2]-c)<.01&&xm>=q[3]-.01&&xm<=q[4]+.01);
  let i0=XS.findIndex((v,i)=>i<nx&&lx>=v&&lx<=XS[i+1]),k0=ZS.findIndex((v,k)=>k<nz&&lz>=v&&lz<=ZS[k+1]);if(i0<0||k0<0)return [decoRect(R_,lv,lx,lz)];
  const seen=new Set([i0+','+k0]),Q=[[i0,k0]],out=[];
  while(Q.length){const [i,k]=Q.shift(),x0=XS[i],x1=XS[i+1],z0=ZS[k],z1=ZS[k+1],xm=(x0+x1)/2,zm=(z0+z1)/2;
    const bW=wallX(x0,zm),bE=wallX(x1,zm),bN=wallZ(z0,xm),bS=wallZ(z1,xm);
    out.push([x0+(bW?.09:0),x1-(bE?.09:0),z0+(bN?.09:0),z1-(bS?.09:0)].map(v=>Math.round(v*100)/100));
    [[i-1,k,bW],[i+1,k,bE],[i,k-1,bN],[i,k+1,bS]].forEach(([a,b,wl])=>{if(wl||a<0||b<0||a>=nx||b>=nz)return;const key=a+','+b;if(seen.has(key))return;seen.add(key);Q.push([a,b])})}
  return out.filter(r=>r[1]-r[0]>.05&&r[3]-r[2]>.05)}
/* peindre un sol de pièce : remplace les anciens rectangles de cette pièce (ceux dont le milieu est dans un des rectangles) */
function roomFzSet(q,lv,rects,c,t){const arr=q.fz||(q.fz=[]),inR=(x,z)=>rects.some(r=>x>=r[0]-.1&&x<=r[1]+.1&&z>=r[2]-.1&&z<=r[3]+.1);
  q.fz=arr.filter(z=>!(z[0]===lv&&inR((z[1]+z[2])/2,(z[3]+z[4])/2)));rects.forEach(r=>q.fz.push([lv,...r,c,t]))}
function decoSnap(){const q=travStart(inRoom.h);DECO.und.push(JSON.stringify(q));if(DECO.und.length>30)DECO.und.shift();decoTop()}
/* BD14 (v215) : annuler rend ou reprend aussi le prix des escaliers */function decoStSum(q){return (q.sts||[]).concat(q.sx||[]).reduce((a,s)=>a+((s&&s.$)||0),0)+((q.toit&&q.toit[2])||0)}
function decoUndo(){if(!DECO.und.length)return;const h=inRoom.h,q=travStart(h),o=JSON.parse(DECO.und.pop()),dp=decoStSum(q)-decoStSum(o);Object.keys(q).forEach(k=>delete q[k]);Object.assign(q,o);if(dp)addPts(dp);travRebuild(h);DECO.sel=null;decoSelBox();decoTop();decoBot();toast('Annulé')}
function decoPaint(kind,key,rect){const h=inRoom.h,q=travStart(h),lv=DECO.lv,arr=k=>q[k]||(q[k]=[]);decoSnap();
  const W=DECO.pw,F=DECO.pf;
  if(kind==='w1')(q.wz||(q.wz={}))[key]=[W.c,W.t];
  else if(kind==='wa'){q.wc[lv]=W.c;for(let k=0;k<lv;k++)if(q.wc[k]==null)q.wc[k]=q.wc[0];arr('wt')[lv]=W.t;q.inC=1;if(q.wz)Object.keys(q.wz).forEach(k=>{if(k.split('|')[0]==String(lv))delete q.wz[k]})}
  else if(kind==='f1'){roomFzSet(q,lv,Array.isArray(rect[0])?rect:[rect],F.c,F.t)}
  else{arr('fc')[lv]=F.c;arr('ft')[lv]=F.t;if(q.fz)q.fz=q.fz.filter(z=>z[0]!==lv)}
  travRebuild(h);try{BRU.play('click',.8)}catch(e){}decoBot()}
function decoPaintAt(e){const R_=decoRoom(),ray=decoRay(e),fp=decoFloorPt(e);const ms=[],map=new Map();R_.walls.forEach(w=>{if(w.lv!==DECO.lv)return;const m=w.meshes[0];if(m){ms.push(m);map.set(m,w)}});
  const hit=ray.intersectObjects(ms,false)[0];
  if(hit&&(!fp||hit.distance<fp.d-.05)){const w=map.get(hit.object);if(R_.round||!w.key)decoPaint('wa');else decoPaint('w1',w.key);DECO.pm='w';return}
  if(!fp)return;if(R_.round||Math.abs(fp.x)>R_.w/2||Math.abs(fp.z)>R_.d/2){decoPaint('fa');DECO.pm='f';return}decoPaint('f1',null,roomRects(R_,DECO.lv,fp.x,fp.z));DECO.pm='f'}
/* ---------- doigts et souris sur l'image ---------- */
function decoDown(e){const P=DECO.pts;P.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(P.size===2){const [a,b]=[...P.values()];DECO.pinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,cd:cd,mx:(a.x+b.x)/2,my:(a.y+b.y)/2,cx:DECO.cx,cz:DECO.cz,P:decoGroundRel((a.x+b.x)/2,(a.y+b.y)/2)};decoDrop(true);DECO.pan=null;DECO.rot=null;DECO.wd=null;decoGhost(null);return}if(P.size>2)return;
  const look=()=>{if(e.button===2||e.shiftKey)DECO.pan={x:e.clientX,y:e.clientY,cx:DECO.cx,cz:DECO.cz,moved:false};else DECO.rot={x:e.clientX,y:e.clientY,yaw:DECO.yaw,tilt:DECO.tilt,moved:false,e}};
  if(e.button===2||e.shiftKey){look();return}
  if(DECO.tool==='paint'){look();return}
  const fp=decoFloorPt(e);
  if(DECO.tool==='wall'){if(DECO.draw&&fp){const m=decoMag(fp);DECO.wd={a:m,b:m,sx:e.clientX,sy:e.clientY};return}look();return}
  const it=decoItemAt(e);
  if(it){DECO.sel={k:'it',it};decoSelBox();decoBot();const B=decoItBox(it);DECO.drag={k:'it',it,B,dx:fp?it.x-fp.x:0,dz:fp?it.z-fp.z:0,x0:it.x,z0:it.z,moved:false,sx:e.clientX,sy:e.clientY};return}
  const sa=fp&&decoStairAt(fp.x,fp.z),st=sa&&sa.st;
  if(st){DECO.sel={k:'st',i:sa.i};decoSelBox();decoBot();const cx=st.x,cz=(st.zb+st.zt)/2;DECO.drag={k:'st',st,i:sa.i,dx:cx-fp.x,dz:cz-fp.z,x:cx,z:cz,moved:false,sx:e.clientX,sy:e.clientY};return}
  look();DECO.rot&&(DECO.rot.desel=true)}
/* déplacer la vue de (dx,dy) pixels, en tenant compte du sens où l'on regarde */
function decoPanBy(c0x,c0z,dx,dy){const R_=decoRoom(),dist=clamp(DECO.d0*cd/DECO.cd0,3,60),wpp=2*dist*Math.tan(24*PI/180)/(R.domElement.clientHeight||600),lim=Math.max(R_.w,R_.d)/2+1,
    rx=Math.cos(DECO.yaw),rz=-Math.sin(DECO.yaw),fx=-Math.sin(DECO.yaw),fz=-Math.cos(DECO.yaw),k=1/Math.max(.35,Math.sin(DECO.tilt));
  DECO.cx=clamp(c0x-dx*wpp*rx+dy*wpp*k*fx,-lim,lim);DECO.cz=clamp(c0z-dx*wpp*rz+dy*wpp*k*fz,-lim,lim)}
function decoMove(e){const P=DECO.pts;if(!P.has(e.pointerId))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(DECO.pinch&&P.size>=2){const [a,b]=[...P.values()],q=DECO.pinch;cd=clamp(q.cd*q.d/(Math.hypot(a.x-b.x,a.y-b.y)||1),ZMIN,ZMAX);const f=cd/q.cd,P_=q.P;/* BD10 : on zoome vers l'endroit entre les deux doigts */decoPanBy(P_?P_.x+(q.cx-P_.x)*f:q.cx,P_?P_.z+(q.cz-P_.z)*f:q.cz,(a.x+b.x)/2-q.mx,(a.y+b.y)/2-q.my);return}
  const W=DECO.wd;if(W){const fp=decoFloorPt(e);if(fp){W.b=decoMag(fp);const L=decoWallLine(W.a,W.b);decoGhost(L?{x:L.ax==='x'?(L.a0+L.a1)/2:L.c,z:L.ax==='x'?L.c:(L.a0+L.a1)/2,w:L.ax==='x'?L.a1-L.a0:.18,d:L.ax==='x'?.18:L.a1-L.a0}:null)}return}
  const D=DECO.drag;if(D){if(!D.moved&&Math.hypot(e.clientX-D.sx,e.clientY-D.sy)<6)return;D.moved=true;const fp=decoFloorPt(e);if(!fp)return;
    if(D.k==='it'){const [x,z]=decoClampIt(D.it,fp.x+D.dx,fp.z+D.dz,D.B);decoItSet(D.it,x,z)}
    else{D.x=fp.x+D.dx;D.z=fp.z+D.dz;decoGhost(decoStairFp(D.st,D.x,D.z));decoUpGhost(D)}return}
  const ro=DECO.rot;if(ro){const dx=e.clientX-ro.x,dy=e.clientY-ro.y;if(!ro.moved&&Math.hypot(dx,dy)<6)return;ro.moved=true;DECO.yaw=ro.yaw-dx*.008;DECO.tilt=clamp(ro.tilt+dy*.006,.45,1.53);return}
  const pn=DECO.pan;if(pn){const dx=e.clientX-pn.x,dy=e.clientY-pn.y;if(!pn.moved&&Math.hypot(dx,dy)<6)return;pn.moved=true;decoPanBy(pn.cx,pn.cz,dx,dy)}}
function decoDrop(cancel){const D=DECO.drag;DECO.drag=null;if(!D)return;
  if(D.k==='it'){if(cancel&&D.moved){decoItSet(D.it,D.x0,D.z0);return}if(!D.moved)return;decoCol(D.it);persistRoom(decoRoom());try{BRU.play('click',.6)}catch(e){}return}
  decoGhost(null);decoUpGhost(null);if(cancel||!D.moved)return;const cur=D.st;if(decoStairPut(cur.k||'droit',cur.r|0,D.x,D.z,D.i)){decoSelBox();decoBot()}else decoSelBox()}
function decoUp(e){const P=DECO.pts;if(!P.has(e.pointerId))return;P.delete(e.pointerId);if(DECO.pinch){if(P.size<2)DECO.pinch=null;DECO.pan=null;DECO.rot=null;return}
  const W=DECO.wd;DECO.wd=null;if(W){decoGhost(null);if(Math.hypot(e.clientX-W.sx,e.clientY-W.sy)>12)decoWallBuild(W.a,W.b);return}
  const ro=DECO.rot;DECO.rot=null;const pn=DECO.pan;DECO.pan=null;const tap=(ro&&!ro.moved)||(pn&&!pn.moved);
  if(tap&&DECO.tool==='paint'){decoPaintAt(e);return}
  if(tap&&DECO.tool==='wall'){decoWallTap(e);return}
  if(tap&&ro&&ro.desel&&DECO.sel){DECO.sel=null;decoSelBox();decoBot()}
  decoDrop(false)}
/* ---------- murs et portes (même chose que Travaux, mais en touchant) ---------- */
const decoKey=q=>q[0]+'|'+q[1]+'|'+(+q[2]).toFixed(2)+'|'+(+q[3]).toFixed(2)+'|'+(+q[4]).toFixed(2);
function decoWallHit(e){const R_=decoRoom(),ray=decoRay(e),fp=decoFloorPt(e),ms=[],map=new Map();R_.walls.forEach(w=>{if(w.lv!==DECO.lv)return;w.meshes.slice(0,1).forEach(m=>{ms.push(m);map.set(m,w)})});
  const hit=ray.intersectObjects(ms,false)[0];if(!hit||(fp&&hit.distance>fp.d+.05))return null;const w=map.get(hit.object),pt=hit.point;return {w,x:pt.x-R_.base.x,z:pt.z-R_.base.z}}
function decoWallTap(e){const H_=decoWallHit(e);if(!H_){if(DECO.sel){DECO.sel=null;decoSelBox();decoBot()}return}const p=travStart(inRoom.h),w=H_.w,pi=w.outer?-1:p.parts.findIndex(q=>decoKey(q)===w.key);
  let door=null;if(pi>=0){const q=p.parts[pi],al=q[1]==='x'?H_.x:H_.z;(q[5]||[]).forEach((dc,j)=>{if(Math.abs(dc-al)<.9)door=j})}
  DECO.sel={k:'w',key:w.key,pi,door,al:pi>=0?(p.parts[pi][1]==='x'?H_.x:H_.z):0};decoSelBox();decoBot();
  /* v206 (AZ4) : mode choisi avant → on le fait tout de suite */const wm=DECO.wm;if(wm){if(pi<0){toast('C’est un mur du tour de la maison : on ne peut pas le supprimer ni y faire une porte ici');return}
    if(wm==='door'&&door!=null){toast('Il y a déjà une porte ici');return}const b=DBOT.querySelector(wm==='door'?'[data-wdo]':'[data-wdel]');if(b)b.click()}}
/* trait A→B → mur droit (le long de x ou de z), collé aux murs proches */
function decoWallLine(A,B){const R_=decoRoom(),h=inRoom.h,p=travStart(h),lv=DECO.lv,ax=Math.abs(B.x-A.x)>=Math.abs(B.z-A.z)?'x':'z';
  const c=travR(ax==='x'?A.z:A.x),half=travChord(p,c,ax==='x'?R_.w/2:R_.d/2);let a0=Math.min(ax==='x'?A.x:A.z,ax==='x'?B.x:B.z),a1=Math.max(ax==='x'?A.x:A.z,ax==='x'?B.x:B.z);
  const snap=v=>{let best=null,bd=.45;[-half,half].forEach(t=>{if(Math.abs(v-t)<bd){bd=Math.abs(v-t);best=t}});p.parts.forEach(q=>{if(q[0]!==lv||q[1]===ax||c<q[3]-.05||c>q[4]+.05)return;if(Math.abs(v-q[2])<bd){bd=Math.abs(v-q[2]);best=q[2]}});return best==null?v:best};
  a0=Math.max(-half,snap(a0));a1=Math.min(half,snap(a1));if(a1-a0<.6)return null;return {ax,c,a0:travR(a0),a1:travR(a1)}}
function decoWallBuild(A,B){const L=decoWallLine(A,B);if(!L){toast('Mur trop court');return}const h=inRoom.h,p=travStart(h),R_=decoRoom(),lv=DECO.lv,{ax,c,a0,a1}=L,cHalf=ax==='x'?R_.d/2:R_.w/2;
  if(Math.abs(c)>cHalf-.35){toast('Trop près du mur extérieur');return}
  if(p.parts.some(q=>q[0]===lv&&q[1]===ax&&Math.abs(q[2]-c)<.5&&q[4]>a0+.1&&q[3]<a1-.1)){toast('Trop près d’un autre mur');return}
  if(travHitsStairs(h,p,lv,ax,c,a0,a1)){toast('Il y a l’escalier ici');return}if(travBlocksFront(h,lv,ax,c,a0,a1)){toast('Ça bloquerait la porte d’entrée');return}
  decoSnap();p.parts.push([lv,ax,c,a0,a1,[]]);travRebuild(h);decoBot();toast('Mur construit ! Touche-le pour y mettre une porte.')}
['pointerdown','pointermove','pointerup','pointercancel','click','dblclick','contextmenu'].forEach(ty=>addEventListener(ty,e=>{if(!DECO.on||e.target!==R.domElement)return;e.stopPropagation();e.preventDefault();
  if(ty==='pointerdown'){try{R.domElement.setPointerCapture(e.pointerId)}catch(_){}decoDown(e)}else if(ty==='pointermove')decoMove(e);else if(ty==='pointerup')decoUp(e);else if(ty==='pointercancel'){DECO.pts.delete(e.pointerId);decoDrop(true);DECO.pan=null;DECO.pinch=null}},{capture:true,passive:false}));
addEventListener('keydown',e=>{if(!DECO.on)return;if(e.key==='Escape'){e.stopPropagation();if(DECO.sel){DECO.sel=null;decoSelBox();decoBot()}else decoEnd()}
  else if((e.key==='r'||e.key==='R')&&DECO.sel&&DECO.sel.k==='it'){e.stopPropagation();decoRot(1)}},true);
/* ---------- boutons ---------- */
function decoRot(s){const it=DECO.sel&&DECO.sel.it;if(!it)return;it.r=((Math.round(it.r*3)+s+12)%12)/3;it.g.rotation.y=it.r*PI/2;const [x,z]=decoClampIt(it,it.x,it.z);decoItSet(it,x,z);decoCol(it);persistRoom(decoRoom());decoSelBox()}
function decoAddAt(){const R_=decoRoom(),fl=R_.fl||1;return [clamp(DECO.cx,-R_.w/2+1,R_.w/2-1),clamp(DECO.cz,-R_.d/2+1,R_.d/2-1)]}
DTOP.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!DECO.on)return;e.stopPropagation();const R_=decoRoom();
  if(b.dataset.end){decoEnd();return}if(b.dataset.undo){decoUndo();return}if(b.dataset.add){openSheet2();return}
  if(b.dataset.lv){DECO.lv=clamp(DECO.lv+(+b.dataset.lv),0,(R_.fl||1)-1);DECO.sel=null;decoSelBox();decoTop();decoBot();return}
  if(b.dataset.tool){DECO.tool=b.dataset.tool;DECO.sel=null;decoSelBox();decoTop();decoBot()}});
DBOT.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!DECO.on)return;e.stopPropagation();const d=b.dataset,h=inRoom.h,R_=decoRoom(),lv=DECO.lv;
  if(d.tool){DECO.tool=d.tool;DECO.sel=null;decoSelBox();decoTop();decoBot();return}
  if(d.add){openSheet2();return}if(d.desel){DECO.sel=null;decoSelBox();decoBot();return}
  if(d.pm){DECO.pm=d.pm;decoBot();return}
  if(d.draw){DECO.draw=!DECO.draw;DECO.wm=null;decoBot();return}
  /* v206 (AZ4) : modes « Faire une porte » / « Supprimer un mur » : on choisit puis on touche le mur */if(d.wm){DECO.wm=DECO.wm===d.wm?null:d.wm;DECO.draw=false;DECO.sel=null;decoSelBox();decoBot();return}
  if(d.reset){if(!confirm('Remettre la maison comme au début (murs, portes, escaliers, peinture) ? Tes meubles restent.'))return;decoSnap();const q=travStart(h);Object.keys(q).forEach(k=>delete q[k]);travReset(h);DECO.sel=null;decoSelBox();decoTop();decoBot();toast('La maison est comme au début (↩ Annuler pour revenir)');return}
  if(d.toit){const p=travStart(h),R0=h.room;decoSnap();if(p.toit){toitBack(p);delete p.toit;travRebuild(h);toast('Escalier de la terrasse enlevé')}else{const c=toitPay();if(c==null){DECO.und.pop();decoTop();return}const [x,z]=decoAddAt();p.toit=[travR(clamp(x,-R0.w/2+.8,R0.w/2-.8)),travR(clamp(z,-R0.d/2+.8,R0.d/2-.8)),c];travRebuild(h);toast('☀️ Escalier vers la terrasse installé au milieu de la vue')}decoBot();return}
  if((d.wdel||d.wdo||d.wdd)&&DECO.sel&&DECO.sel.k==='w'){const p=travStart(h),q=p.parts[DECO.sel.pi];if(!q)return;
    if(d.wdel){decoSnap();p.parts.splice(DECO.sel.pi,1);toast('Mur enlevé')}
    else if(d.wdd){decoSnap();q[5].splice(DECO.sel.door,1);toast('Porte enlevée')}
    else{if(q[4]-q[3]<1.5){toast('Ce mur est trop petit pour une porte');return}const dc=travR(clamp(DECO.sel.al,q[3]+.7,q[4]-.7));q[5]=q[5]||[];if(q[5].some(x=>Math.abs(x-dc)<1.3)){toast('Il y a déjà une porte ici');return}decoSnap();q[5].push(dc);toast('Porte ajoutée')}
    travRebuild(h);DECO.sel=null;decoSelBox();decoBot();return}
  if(d.tx){(DECO.pm==='w'?DECO.pw:DECO.pf).t=d.tx;decoBot();return}
  if(d.c){(DECO.pm==='w'?DECO.pw:DECO.pf).c=+d.c;decoBot();return}
  if(d.cpw){const cur=DECO.pm==='w'?DECO.pw:DECO.pf;cpOpen({title:DECO.pm==='w'?'Couleur des murs':'Couleur du sol',hex:cur.c,onChange:()=>{},onEnd:c=>{if(c!=null){cur.c=c;decoBot()}},onCancel:()=>{}});return}
  if(d.all){decoPaint(d.all==='w'?'wa':'fa');return}
  const it=DECO.sel&&DECO.sel.it;
  if(d.rot){decoRot(+d.rot);return}
  if(d.tsz&&it){itSize(it,+d.tsz,R_);const [x,z]=decoClampIt(it,it.x,it.z);decoItSet(it,x,z);decoCol(it);persistRoom(R_);decoSelBox();decoBot();return}/* v219 (BG1) : taille gratuite */
  if(d.col&&it){m2ColorPick(it,()=>persistRoom(decoRoom()));return}
  if(d.rem&&it){removeItem(R_,it);DECO.sel=null;decoSelBox();decoBot();toast(FURN[it.id][0]+' rangé dans ton sac (Objets)');return}
  const p=travStart(h),cur=decoStCur(),si=DECO.sel&&DECO.sel.k==='st'?DECO.sel.i:null;
  if(d.srot&&cur){decoStairPut(cur.k||'droit',((cur.r|0)+1)&3,cur.x,(cur.zb+cur.zt)/2,si);decoSelBox();decoBot();return}
  if(d.sk&&cur){decoStairPut(d.sk,cur.r|0,cur.x,(cur.zb+cur.zt)/2,si);decoSelBox();decoBot();return}
  if(d.sdel&&cur&&(cur.up||cur.ch)&&!cur.up){decoChainDel(h);return}
  if(d.sdel&&cur&&cur.up){decoChainDel(h);const p2=travStart(h),c2=p2.sts[lv]===cur||p2.sx&&p2.sx.includes(cur)?cur:null;if(!c2)return;DECO.sel={k:'st',i:si};if(c2.$)addPts(c2.$);if(si==null)p2.sts[lv]=null;else p2.sx.splice(p2.sx.indexOf(c2),1);travRebuild(h);DECO.sel=null;decoSelBox();decoBot();toast('Escalier enlevé');return}
  if(d.sdel&&cur){decoSnap();if(cur.$)addPts(cur.$);if(si==null)p.sts[lv]=null;else p.sx.splice(si,1);travRebuild(h);DECO.sel=null;decoSelBox();decoBot();toast('Escalier enlevé'+(cur.$?' : '+cur.$+' points rendus':''));return}
  if(d.sup&&cur){/* BH1 (v222) : depuis un escalier d'étage de la chaîne : on refait la chaîne depuis celui du bas */if(cur.ch){const b=decoChainBase(travStart(inRoom.h));if(b){const l0=DECO.lv;DECO.lv=b.lv;DECO.sel={k:'st',i:b.i};decoStairUp(d.sup);DECO.lv=l0;decoChainSel(inRoom.h,l0);decoSelBox();decoTop();decoBot();return}}decoStairUp(d.sup);return}
  if(d.sadd){const [x,z]=decoAddAt();if(decoStairPut('droit',0,x,z,p.sts[lv]?-2:null)){decoSelBox();decoBot();toast('Escalier ajouté : glisse-le où tu veux')}return}});
/* « Placer » depuis le menu Objets pendant la décoration : l'objet arrive au milieu de la vue, sélectionné */
{const _sp=startPlace;startPlace=function(id){if(!DECO.on)return _sp.apply(this,arguments);if(typeof closeSheet2==='function')closeSheet2();const R_=decoRoom();if(!R_)return;
  if(!CHEAT())SV.inv[id]=(SV.inv[id]||0)-1;const [x,z]=decoAddAt(),it=placeItem(R_,id,x,z,0,DECO.lv,false);const [cx,cz]=decoClampIt(it,x,z);decoItSet(it,cx,cz);decoCol(it);persistRoom(R_);
  DECO.sel={k:'it',it};DECO.tool='move';decoTop();decoSelBox();decoBot();const v=R_.g.localToWorld(new V3(it.x,DECO.lv*R_.H+.5,it.z));PA.burst(v.x,v.y,v.z,24,1.4,{c:()=>hueC(Math.random()),s:.07,life:.7,h:1});toast(FURN[id][0]+' posé : glisse-le où tu veux')}}
/* une maison reconstruite (travaux, peinture, escalier) : l'objet sélectionné n'existe plus */
{const _tr=travRebuild;travRebuild=function(h){const r=_tr.apply(this,arguments);if(DECO.on){if(DECO.sel&&(DECO.sel.k==='it'||DECO.sel.k==='w'))DECO.sel=null;decoSelBox()}return r}}
/* v202 (AZ1) : « Autres travaux » intégrés dans la vue : terrasse du toit, remettre comme au début */
function decoMoreBtns(){const h=inRoom&&inRoom.h,R_=decoRoom();if(!h||!R_)return '';let o='';
  if(typeof m2Flat==='function'&&m2Flat(h)&&SV.own.H.includes(h.type)&&DECO.lv===(R_.fl||1)-1)o+=`<button data-toit="1">${travStart(h).toit?'☀️ Enlever l’escalier de la terrasse':'☀️ Escalier vers la terrasse du toit'}</button>`;
  return `<div class="dRow">${o}<button class="red" data-reset="1">♻️ Remettre la maison comme au début</button></div>`}
/* ---------- entrées : fenêtre 🏠, « Placer un objet », Travaux → Murs et sols / Escalier ---------- */
{const _uh=updateHouseBar;updateHouseBar=function(){_uh();const b=$('houseBar');if(!b||b.hidden||!decoMine()||!HBX.open)return;
  const o=$('hbObj');if(o)o.onclick=e=>{e&&e.stopPropagation();decoStart('move');openSheet2()};
  /* v201 (AK3) : « Travaux de la maison » = la même vue, outil Murs et portes */const tv=$('hbTrav');if(tv)tv.onclick=e=>{e&&e.stopPropagation();decoStart('wall')};
  /* v202 (AZ1) : un seul bouton « Décorer et travaux » ; « Placer un objet », « Ma penderie » (penderie : en touchant le nom en haut à gauche) et « Travaux » cachés */
  ['hbObj','hbWard','hbTrav'].forEach(k=>{const q=$(k);if(q)q.style.display='none'});
  if(!$('hbDeco')){const d=document.createElement('button');d.id='hbDeco';d.textContent='🖌️ Décorer et travaux';d.style.background='#9a5cff';d.onclick=e=>{e.stopPropagation();decoStart('move')};
    const sp=b.querySelector('span');if(sp&&sp.nextSibling)b.insertBefore(d,sp.nextSibling);else b.prepend(d)}}}
/* sur stage en capture : passe avant les écouteurs de TRM (maison2.js) */stage.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#travMenu button[data-t="co"],#travMenu button[data-t="st"]');if(!b||!inRoom||!decoMine())return;e.stopPropagation();e.stopImmediatePropagation();TRM.hidden=true;
  if(b.dataset.t==='co'){decoStart('paint');return}decoStart('move');const p=travStart(inRoom.h);if(p.sts[DECO.lv]){DECO.sel={k:'st',i:null};decoSelBox();decoBot()}},true);
/* ===== BC7 (v212) : onglet « 🪜 Escaliers » dans le panneau Objets (toutes les sortes d'escaliers + celui de la terrasse du toit), gratuits ;
   « Placer » : l'escalier arrive au milieu de la vue de décoration, on le glisse et on le tourne comme un meuble (un seul par étage). ===== */
function decoSkList(){const L=M2SK.map(([k,i,n])=>({k,i,n})),h=inRoom&&inRoom.h;if(h&&typeof m2Flat==='function'&&m2Flat(h))L.push({k:'toit',i:'☀️',n:'Escalier vers la terrasse du toit'});return L}
{const _rt=renderTabs2;renderTabs2=function(){_rt();const t=$('tabs2');if(!t)return;const b=document.createElement('button');b.setAttribute('role','tab');b.dataset.t='Escaliers';
  b.setAttribute('aria-selected',String(tab2==='Escaliers'));b.textContent='🪜 Escaliers';const k=t.querySelector('button[data-t="Maisons"]');if(k&&k.nextSibling)t.insertBefore(b,k.nextSibling);else t.appendChild(b)}}
{const _rb=renderBody2;renderBody2=function(){if(tab2!=='Escaliers')return _rb.apply(this,arguments);try{const L=decoSkList(),own=!!(inRoom&&decoMine());
  let h='<p class="note">L’escalier droit est gratuit, les autres coûtent des points (rendus si tu l’enlèves). Choisis-en un puis « Placer » : il arrive au milieu de la vue, glisse-le où tu veux, ↻ pour le tourner. Tu peux en mettre plusieurs par étage.</p><div class="grid">'
    +L.map(s=>`<button class="card" data-sk2="${s.k}" aria-pressed="${!!(sel2&&sel2.k==='S'&&sel2.s===s.k)}"><span class="ph" data-stk="${s.k}" style="display:flex;align-items:center;justify-content:center;font-size:34px">${THUMB['S:'+s.k]?`<img alt="" class="ok" src="${THUMB['S:'+s.k]}">`:s.i}</span><span class="nm">${esc(s.n)}</span><span class="tag${stPrix(s.k)?'':' on'}">${stPrix(s.k)?stPrix(s.k)+' pts':'Gratuit'}</span></button>`).join('')+'</div>';
  if(!own)h+='<p class="note">Entre dans une de tes maisons pour placer un escalier.</p>';$('tabBody2').innerHTML=h;
  const b=$('buyBar2'),s=sel2&&sel2.k==='S'?L.find(q=>q.k===sel2.s):null;if(!s){b.hidden=true;return}b.hidden=false;b.innerHTML=`<span class="bt"><b>${esc(s.n)}</b><span>${stPrix(s.k)?stPrix(s.k)+' points':'Gratuit'}</span></span><button data-splace="1"${own?'':' disabled'}>${stPrix(s.k)?'Acheter et placer':'Placer'}</button>`}finally{setTimeout(stThumbs,60)}}}
function decoStairAdd(k){if(!inRoom||!decoMine()){toast('Entre dans une de tes maisons pour placer un escalier');return}closeSheet2();if(!DECO.on)decoStart('move');if(!DECO.on)return;
  const h=inRoom.h,R_=decoRoom(),p=travStart(h);DECO.tool='move';
  if(k==='toit'){const top=(R_.fl||1)-1;DECO.lv=top;const back=p.toit&&p.toit[2]||0;const c=p.toit?back:toitPay();if(c==null)return;decoSnap();const [x,z]=decoAddAt();p.toit=[travR(clamp(x,-R_.w/2+.8,R_.w/2-.8)),travR(clamp(z,-R_.d/2+.8,R_.d/2-.8)),c];travRebuild(h);
    DECO.sel=null;decoSelBox();decoTop();decoBot();toast('☀️ Escalier vers la terrasse installé au dernier étage, au milieu de la vue');return}
  if(DECO.lv>=(R_.fl||1)-1&&(R_.fl||1)>1)DECO.lv=(R_.fl||1)-2;
  if((R_.fl||1)<2){toast('Ta maison n’a qu’un étage : construis un étage en plus pour mettre un escalier');decoTop();decoBot();return}
  const cur=p.sts[DECO.lv],[x,z]=decoAddAt();if(decoStairPut(k,cur?cur.r|0:0,x,z,cur?-2:null)){decoSelBox();decoTop();decoBot();toast('🪜 Escalier posé : glisse-le où tu veux, ↻ pour le tourner')}}
$('sheet2').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.sk2){e.stopImmediatePropagation();sel2={k:'S',s:d.sk2};renderBody2();return}
  if(d.splace&&sel2&&sel2.k==='S'){e.stopImmediatePropagation();decoStairAdd(sel2.s)}},true);
/* BD10 (v215) : zoom vers l'endroit montré (molette : sous la souris ; pincer : entre les doigts) au lieu du centre de la vue.
   P = point du sol visé ; nouveau centre = P + (centre − P) × (nouvelle distance / ancienne) : P reste sous le pointeur. */
function decoGroundRel(sx,sy){try{const R_=decoRoom();if(!R_)return null;const r=R.domElement.getBoundingClientRect();DNDC.set((sx-r.left)/r.width*2-1,-(sy-r.top)/r.height*2+1);C.updateMatrixWorld();DRAY.setFromCamera(DNDC,C);
  const o=DRAY.ray.origin,d=DRAY.ray.direction,y0=DECO.lv*R_.H;if(Math.abs(d.y)<1e-4)return null;const t=(y0-o.y)/d.y;if(t<0)return null;return {x:o.x+d.x*t-R_.base.x,z:o.z+d.z*t-R_.base.z}}catch(e){return null}}
addEventListener('wheel',e=>{if(!DECO.on||e.target!==R.domElement)return;e.stopPropagation();e.preventDefault();const P_=decoGroundRel(e.clientX,e.clientY),c0=cd;cd=clamp(cd*Math.exp(e.deltaY*.0022),ZMIN,ZMAX);
  if(!P_)return;const f=cd/c0,R_=decoRoom(),lim=Math.max(R_.w,R_.d)/2+1;DECO.cx=clamp(P_.x+(DECO.cx-P_.x)*f,-lim,lim);DECO.cz=clamp(P_.z+(DECO.cz-P_.z)*f,-lim,lim)},{capture:true,passive:false});
/* BD11 (v215) : aimant : un bout de mur tracé se colle au bout d'un mur proche (60 cm), sinon contre un mur (35 cm) : angles et T bien fermés */
function decoMag(pt){try{const p=travStart(inRoom.h),lv=DECO.lv;let best=null,bd=.6;
  p.parts.forEach(q=>{if(q[0]!==lv)return;[q[3],q[4]].forEach(a=>{const x=q[1]==='x'?a:q[2],z=q[1]==='x'?q[2]:a,d=Math.hypot(pt.x-x,pt.z-z);if(d<bd){bd=d;best={x,z}}})});
  if(!best){bd=.35;p.parts.forEach(q=>{if(q[0]!==lv)return;const a=clamp(q[1]==='x'?pt.x:pt.z,q[3],q[4]),x=q[1]==='x'?a:q[2],z=q[1]==='x'?q[2]:a,d=Math.hypot(pt.x-x,pt.z-z);if(d<bd){bd=d;best={x,z}}})}
  return best?Object.assign({},pt,best):pt}catch(e){return pt}}
/* BD1 (v215) : photos des vrais escaliers (construits au studio photo avec stBuild, une par une pour ne pas bloquer l'écran) */
function stThumb(k){const key='S:'+k;if(THUMB[key]!=null)return THUMB[key];const toit=k==='toit';if(toit)k='meunier';const D=STK[k];if(!D){THUMB[key]='';return ''}const H=2.6,A=D[2]||4,B=D[1];
  const g=G(S,[STUDIO.x,0,STUDIO.z]),Ld=G(g),Lu=G(g),R_={H,base:STUDIO,area:'stthumb',w:40,d:40},st={x:0,zb:A/2,zt:-A/2,w:B};if(k!=='droit')st.k=k;
  pl.visible=false;let url='';const n0=VILLAGE.anim.length,c0=COL.length;
  try{stBuild(R_,st,0,Ld,Lu,PLAIN(0xd9cbb2));{const m=new THREE.Mesh(new THREE.BoxGeometry(B+.3,.05,.9),PLAIN(0xd9cbb2));m.position.set(0,H-.025,-A/2-.45);if(D[2]==0||toit)Lu.add(m);else freeObj(m)}
    if(toit){/* v217 : escalier de la terrasse : échelle + trappe et soleil au-dessus */const tp=new THREE.Mesh(new THREE.BoxGeometry(1.2,.06,1.2),WOOD(0x8a5a3a));tp.position.set(0,H+.6,-A/2);tp.rotation.x=-.9;Lu.add(tp);const su=new THREE.Mesh(new THREE.SphereGeometry(.35,14,10),LIT(0xffd23a));su.position.set(.9,H+1.2,-A/2-.3);Lu.add(su)}
    g.rotation.y=-.75;g.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(g),c=bb.getCenter(new V3()),sz=bb.getSize(new V3());THC.fov=30;const dist=Math.max(sz.x,sz.y,sz.z)*1.75+.6;
    THC.position.set(c.x,c.y+dist*.4,c.z+dist);THC.lookAt(c);url=shot(200,200)}catch(e){console.warn('stThumb',e)}
  VILLAGE.anim.length=n0;COL.length=c0;freeObj(g);pl.visible=true;THUMB[key]=url||'';return url}
function stThumbs(){if(tab2!=='Escaliers')return;const sp=[...document.querySelectorAll('#tabBody2 [data-stk]')].find(q=>!q.querySelector('img')&&THUMB['S:'+q.dataset.stk]==null&&(STK[q.dataset.stk]||q.dataset.stk==='toit'));if(!sp)return;
  const u=stThumb(sp.dataset.stk);if(u)sp.innerHTML=`<img alt="" class="ok" src="${u}">`;setTimeout(stThumbs,40)}
/* BL2 (v225) : l’escalier de la terrasse du toit se touche et se glisse dans « Décorer » comme les autres escaliers (plan.toit = [x,z,prix]) */
function decoToit(){if(!DECO.on||!inRoom)return null;const R_=decoRoom(),p=travStart(inRoom.h);if(!R_||!p.toit||DECO.lv!==(R_.fl||1)-1)return null;return {R_,p,t:p.toit}}
function decoToitFp(x,z,r){const o=toitOff([0,0,0,r||0],0,-.125),odd=(r||0)%2;return {x:x+o[0],z:z+o[1],w:odd?1.6:1.1,d:odd?1.1:1.6}}
function decoToitClamp(R_,x,z){return [clamp(x,-R_.w/2+.8,R_.w/2-.8),clamp(z,-R_.d/2+.8,R_.d/2-.8)]}
{const _dd=decoDown;decoDown=function(e){try{const T=DECO.tool==='move'&&!(e.button===2||e.shiftKey)&&DECO.pts.size===0?decoToit():null;
  if(T){const fp=decoFloorPt(e);const lo=fp&&toitOff([0,0,0,(4-(T.t[3]||0))%4],fp.x-T.t[0],fp.z-T.t[1]);if(fp&&Math.abs(lo[0])<.6&&lo[1]>-.95&&lo[1]<.7&&!decoItemAt(e)){DECO.pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    DECO.sel={k:'toit'};decoSelBox();decoBot();DECO.drag={k:'toit',dx:T.t[0]-fp.x,dz:T.t[1]-fp.z,x:T.t[0],z:T.t[1],moved:false,sx:e.clientX,sy:e.clientY};return}}}catch(_){}return _dd.apply(this,arguments)}}
{const _dm=decoMove;decoMove=function(e){const D=DECO.drag;if(D&&D.k==='toit'&&DECO.pts.has(e.pointerId)&&DECO.pts.size===1){DECO.pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(!D.moved&&Math.hypot(e.clientX-D.sx,e.clientY-D.sy)<6)return;D.moved=true;const fp=decoFloorPt(e),R_=decoRoom();if(!fp||!R_)return;[D.x,D.z]=decoToitClamp(R_,fp.x+D.dx,fp.z+D.dz);const T=decoToit();decoGhost(decoToitFp(D.x,D.z,T&&T.t[3]));return}return _dm.apply(this,arguments)}}
{const _dr=decoDrop;decoDrop=function(cancel){const D=DECO.drag;if(!D||D.k!=='toit')return _dr.apply(this,arguments);DECO.drag=null;decoGhost(null);if(cancel||!D.moved)return;
  const T=decoToit();if(!T)return;decoSnap();T.p.toit=[travR(D.x),travR(D.z),T.t[2]||0,T.t[3]||0];travRebuild(inRoom.h);DECO.sel={k:'toit'};decoSelBox();decoBot();try{BRU.play('click',.6)}catch(_){}}}
{const _sb=decoSelBox;decoSelBox=function(){_sb.apply(this,arguments);const s=DECO.sel;if(!s||s.k!=='toit')return;const T=decoToit();if(!T)return;const f=decoToitFp(T.t[0],T.t[1],T.t[3]),y=DECO.lv*T.R_.H+.08,b=T.R_.base;
  const g=new THREE.BufferGeometry().setFromPoints([[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([a,c])=>new V3(b.x+f.x+a*f.w/2,y,b.z+f.z+c*f.d/2)));DECO.box=new THREE.Line(g,new THREE.LineBasicMaterial({color:0xffc23a,depthTest:false}));DECO.box.renderOrder=9;DECO.box.update=()=>{};S.add(DECO.box)}}
{const _bo=decoBot;decoBot=function(){const s=DECO.sel;if(!s||s.k!=='toit')return _bo.apply(this,arguments);const T=decoToit();if(!T){DECO.sel=null;decoSelBox();return _bo.apply(this,arguments)}
  DBOT.innerHTML=`<p><b>☀️ Escalier vers la terrasse</b> · glisse-le où tu veux</p><div class="dRow"><button data-toitrot="1">↻ Tourner</button><button data-toitrot="-1">↺</button><button class="red" data-toit="1">Enlever l’escalier de la terrasse${T.t[2]?' (+'+T.t[2]+' points rendus)':''}</button><button data-desel="1">✕</button></div>`;DBOT.hidden=false;DBOT.classList.remove('side')}}
/* BL2 suite (v226) : tourner l'escalier de la terrasse (boutons ↻ ↺, touche R) : plan.toit[3] = quart de tour (0 à 3) */
function decoToitRot(k){const T=decoToit();if(!T)return;decoSnap();const r=(((T.t[3]||0)+k)%4+4)%4;T.p.toit=[T.t[0],T.t[1],T.t[2]||0,r];travRebuild(inRoom.h);DECO.sel={k:'toit'};decoSelBox();decoBot();try{BRU.play('click',.6)}catch(_){}}
DBOT.addEventListener('click',e=>{const b=e.target.closest('button[data-toitrot]');if(!b||!DECO.on)return;e.stopImmediatePropagation();decoToitRot(+b.dataset.toitrot)},true);
addEventListener('keydown',e=>{if(DECO.on&&(e.key==='r'||e.key==='R')&&DECO.sel&&DECO.sel.k==='toit'){e.stopPropagation();decoToitRot(1)}},true);
/* BL4 (v225) : un objet choisi suit quand on change d’étage (boutons ⬆ ⬇ de la vue Décorer) */
DTOP.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!DECO.on||!b.dataset.lv)return;const s=DECO.sel,R_=decoRoom();if(!s||s.k!=='it'||!R_||!R_.items.includes(s.it))return;
  const it=s.it,lv=clamp(DECO.lv+(+b.dataset.lv),0,(R_.fl||1)-1);e.stopImmediatePropagation();e.preventDefault();if(lv===DECO.lv)return;
  DECO.lv=lv;it.lv=lv;(R_.L[lv]||R_.g).add(it.g);const [x,z]=decoClampIt(it,it.x,it.z);decoItSet(it,x,z);decoCol(it);persistRoom(R_);DECO.sel={k:'it',it};decoSelBox();decoTop();decoBot();
  toast(lv?'⬆ '+esc(FURN[it.id][0])+' monté à l’étage '+lv:'⬇ '+esc(FURN[it.id][0])+' descendu au rez-de-chaussée')},true);
/* v226 : bouton pour réduire / remettre les fenêtres des menus (Décorer et Travaux) pendant qu'on place ou modifie les meubles */
{const st=document.createElement('style');st.textContent=`#menuMin{position:absolute;left:8px;top:92px;z-index:41;border:0;border-radius:14px;padding:8px 12px;background:rgba(255,255,255,.94);color:#3a2f55;font:700 14px system-ui,sans-serif;box-shadow:0 4px 14px rgba(40,20,80,.25);cursor:pointer}
body.menuMin #decoTop,body.menuMin #decoBot,body.menuMin #travMenu{display:none!important}body.menuMin #menuMin{background:#9a5cff;color:#fff}`;document.head.appendChild(st);
  const B=document.createElement('button');B.id='menuMin';B.hidden=true;stage.appendChild(B);const cl=document.body.classList;let was='';
  B.addEventListener('click',e=>{e.stopPropagation();cl.toggle('menuMin');was=''});
  ['pointerdown','pointerup','touchstart'].forEach(k=>B.addEventListener(k,e=>e.stopPropagation()));
  VILLAGE.anim.push(()=>{const on=!!(DECO.on||(inRoom&&!TRM.hidden));if(!on&&cl.contains('menuMin'))cl.remove('menuMin');const s=on?(cl.contains('menuMin')?'▸ Remettre les menus':'▾ Réduire les menus'):'';if(s!==was){was=s;B.hidden=!on;B.textContent=s}})}
