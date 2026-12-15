'use strict';
/* ===== jardeco.js (après plantes3d.js) : v210 =====
   BB6 : décorer le JARDIN en vue du dessus, comme dans la maison (toucher et glisser les objets, ↻ Tourner, 🎨 Couleur, 📦 Ranger, ＋ Objet) ;
         piscines = objets du jardin (catégorie Jardin, 3 tailles) où l'on nage et plonge (GPOOLS de lots.js, gpAt de maison2.js).
   BB8 : décorer la TERRASSE du toit plat de la même façon : dans 🏠 → Décorer, ⬆ au dernier étage = la terrasse ; ⬇ en bas = le jardin.
   Sauvegarde : mêmes listes SV.jard[type] = [{id,x,z,r,c}] ; champ en plus tr:1 = objet posé sur la terrasse (partagé en ligne avec le reste, champ j). */
/* ---------- piscines (à la FIN de FURN : numéros des sauvegardes gardés) ---------- */
const JPOOL0=FURN.length;
function jPoolBuild(g,w,d,board){const wh=PLAIN(0xffffff),tl=tm(0xffffff,'pooltile');
  [[0,-d/2,w+.3,.3],[0,d/2,w+.3,.3],[-w/2,0,.3,d],[w/2,0,.3,d]].forEach(([x,z,a,b])=>W(a,.62,b,wh,g,x,.31,z,0,true,.6));
  poolDig(g,0,0,w-.3,d-.3,.5);/* BJ7 (v222) : fond creusé dans le sol (lots.js) */
  const wp=new THREE.Mesh(new THREE.PlaneGeometry(w-.3,d-.3),new THREE.MeshBasicMaterial({color:0x4ab8ea,transparent:true,opacity:.75,depthWrite:false}));wp.rotation.x=-PI/2;wp.position.y=.52;wp.renderOrder=3;g.add(wp);
  [-.25,.25].forEach(dx=>{const v=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new V3(-w/2+.6+dx,.1,d/2-.25),new V3(-w/2+.6+dx,.9,d/2-.25),new V3(-w/2+.6+dx,1,d/2+.05),new V3(-w/2+.6+dx,.05,d/2+.35)]),12,.03,6),SHINY(0xd8dde6));g.add(v)});
  if(board){const bd=G(g,[0,0,-d/2-.2]);W(.6,.08,1.4,PLAIN(0x3a8ae0),bd,0,.75,.55,0,false);W(.3,.75,.3,wh,bd,0,.37,-.05,0,false)}
  g.userData.pool=[w,d,!!board]}
FURN.push(
 ['Petite piscine','Jardin',250,g=>jPoolBuild(g,2.4,3.4,false)],
 ['Piscine moyenne','Jardin',400,g=>jPoolBuild(g,3.4,5,true)],
 ['Grande piscine','Jardin',600,g=>jPoolBuild(g,4.4,7,true)]);
const jIsPool=id=>id>=JPOOL0&&id<JPOOL0+3;

/* ---------- construire le jardin (remplace jardBuild/jardSave de maison2.js : terrasse + piscines) ---------- */
function jardHouse(t){return VILLAGE.houses.find(q=>q.type===t)}
function jardTerrY(t){const h=jardHouse(t);if(!h||h.lot==null||typeof m2Roof!=='function'||!m2Flat(h))return null;const q=m2Roof(h);return q?q.y:null}
{const _jc=jardClear;jardClear=function(t){for(let k=GPOOLS.length-1;k>=0;k--)if(GPOOLS[k].jard===t)GPOOLS.splice(k,1);return _jc.apply(this,arguments)}}
jardBuild=function(t){jardClear(t);const L_=jardData(t);if(!L_.length)return;const J=JARD.g[t]={items:[]},ty=L_.some(d=>d.tr)?jardTerrY(t):null;
  L_.forEach(d=>{if(!FURN[d.id])return;if(d.tr&&ty==null)return;const y=d.tr?ty:(typeof outH==='function'?outH(d.x,d.z):0);const g=G(S,[d.x,y,d.z],[0,(d.r||0)*PI/2,0]);try{FURN[d.id][3](g)}catch(e){return}if(d.sz&&!g.userData.pool)g.scale.setScalar(d.sz);/* v219 (BG1) : taille */g.updateMatrixWorld(true);
    const bb=new THREE.Box3().setFromObject(g),it={id:d.id,x:d.x,z:d.z,r:d.r||0,g,col:null,t,tr:d.tr?1:0,cols:[]};if(d.sz&&!g.userData.pool)it.sz=d.sz;
    if(g.userData.pool){/* piscine : pas d'obstacle (on entre dans l'eau en marchant), zone de nage */const [w,dd,board]=g.userData.pool,a=it.r*PI/2,c_=Math.abs(Math.cos(a)),s_=Math.abs(Math.sin(a)),hw=(w*c_+dd*s_)/2-.2,hd=(w*s_+dd*c_)/2-.2;
      const bv=g.localToWorld(new V3(0,0,board?-dd/2-.2:0));GPOOLS.push({jard:t,x0:d.x-hw,x1:d.x+hw,z0:d.z-hd,z1:d.z+hd,y:y+.5,fl:y+POOLDEP,board:board?bv:new V3(1e6,0,1e6),c:new V3(d.x,y,d.z)})}
    else if(!d.tr){itColsSet(it,'out');it.cols.forEach(o=>{delete o.lv;o.ht=bb.max.y-y})}
    if(d.c!=null)try{furnColor(it,d.c)}catch(e){}J.items.push(it)})};
jardSave=function(t){const J=JARD.g[t];SV.jard[t]=J?J.items.map(i=>Object.assign({id:i.id,x:+i.x.toFixed(2),z:+i.z.toFixed(2),r:i.r},i.c!=null?{c:i.c}:{},i.tr?{tr:1}:{},i.sz?{sz:i.sz}:{})):[];if(!SV.jard[t].length)delete SV.jard[t];save()};
/* terrain reconstruit (le sien ou celui d'un copain) : la terrasse aussi */
{const _lb=lotBuild_;lotBuild_=function(L,c){L._c=c;const r=_lb.apply(this,arguments);try{if(JARD.g[L.type]||(SV.jard&&SV.jard[L.type])||(typeof HREM!=='undefined'&&HREM[L.type]))setTimeout(()=>jardBuild(L.type),0)}catch(e){}return r}}
jardAll();

/* ===== v212 (BB5, BB6, BB8) : « 🌳 Modifier l'extérieur » = la même vue et les mêmes boutons que « Décorer » dans la maison =====
   jardin ou terrasse : ✋ Objets (toucher-glisser, ↻, 🎨, 📦 Ranger dans le sac), ＋ Objet = le catalogue (catégorie Jardin), vue qui tourne (glisser à un doigt),
   deux doigts / clic droit = déplacer, pincer / molette / ＋ － = zoom ; jardin d'un terrain : 🧱 Véranda = tracer des murs vitrés, portes vitrées, portes vers la maison,
   le toit vitré et le sol suivent la forme tracée. Sauvegarde : une entrée {v:1,w:[[x0,z0,x1,z1,[portes]]],hd:[[x,z]]} dans SV.jard[type] (coordonnées du terrain),
   partagée en ligne avec le reste du jardin (champ j) ; les anciennes versions l'ignorent (pas d'id). */
const JD={on:false,h:null,t:null,m:'jard',c:new V3(),y0:0,ext:10,zoom:1,cx:0,cz:0,sel:null,drag:null,pan:null,rot:null,box:null,fc:null,cd0:3.3,yaw:0,tilt:1.15,tool:'move',vm:null,pts:new Map(),pinch:null,und:[],ghost:null,wsel:null,line:null};
{const st=document.createElement('style');st.textContent=`#jdTop,#jdBot{position:absolute;left:50%;transform:translateX(-50%);z-index:40;background:rgba(255,255,255,.94);border-radius:16px;box-shadow:0 4px 18px rgba(40,20,80,.25);font:600 14px system-ui,sans-serif;color:#3a2f55;max-width:calc(100vw - 16px);box-sizing:border-box}
#jdTop{top:8px;display:flex;align-items:center;gap:6px;padding:6px 8px;flex-wrap:wrap;justify-content:center}#jdBot{bottom:8px;padding:8px;max-height:44vh;overflow:auto;width:min(620px,calc(100vw - 16px))}
#jdTop button,#jdBot button{border:0;border-radius:12px;padding:8px 11px;background:#efe9ff;color:#3a2f55;font:inherit;cursor:pointer}#jdTop button[aria-pressed=true],#jdBot button[aria-pressed=true]{background:#9a5cff;color:#fff}
#jdTop .ok{background:#2f9a5a;color:#fff}#jdBot .red{background:#e05a5a;color:#fff}#jdTop b{min-width:96px;text-align:center}
#jdBot .dRow{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:4px 0}#jdBot p{margin:2px 4px 6px;font-weight:500;font-size:13px}`;document.head.appendChild(st)}
const JDT=document.createElement('div');JDT.id='jdTop';JDT.hidden=true;stage.appendChild(JDT);
const JDB=document.createElement('div');JDB.id='jdBot';JDB.hidden=true;stage.appendChild(JDB);
function jdItems(){const J=JARD.g[JD.t];return J?J.items.filter(i=>!!i.tr===(JD.m==='terr')):[]}
/* l'objet (boîte au sol) est-il bien dans le jardin / sur la terrasse, sans toucher la maison ? */
function jdOk(it){it.g.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(it.g),hx=(bb.max.x-bb.min.x)/2,hz=(bb.max.z-bb.min.z)/2,cx=(bb.min.x+bb.max.x)/2,cz=(bb.min.z+bb.max.z)/2;
  if(JD.m==='terr'){const q=m2Roof(JD.h);if(!q)return false;return [[-1,-1],[1,-1],[-1,1],[1,1]].every(([a,b])=>{const l=q.g.worldToLocal(new V3(cx+a*hx,q.y,cz+b*hz));return Math.abs(l.x)<q.w/2-.25&&Math.abs(l.z)<q.d/2-.25&&!(l.x<-q.w/2+1.5&&l.z<-q.d/2+1.5)/* trappe */})}
  const inG=[[-1,-1],[1,-1],[-1,1],[1,1]].every(([a,b])=>jardAt(cx+a*hx,cz+b*hz)===JD.h);if(!inG)return false;
  const mine=new Set(it.cols||[]),V=VD[JD.t],vc=new Set(V?V.cols:[]);return !COL.some(o=>!mine.has(o)&&!vc.has(o)&&o.area==='out'&&o.t==='b'&&o.c===1&&Math.abs(cx-o.x)<hx+o.hx-.05&&Math.abs(cz-o.z)<hz+o.hz-.05&&!((JARD.g[JD.t]||{items:[]}).items).some(i=>i!==it&&(i.cols||[]).includes(o)))&&!jdBlk(cx,cz)}
/* BJ (v222, BF2) : comme m2Blocked mais sans les collisions des objets du jardin (avant : l'objet se bloquait lui-même → « Pas la place de le tourner / pour cette taille ») */
function jdBlk(x,z){const J=JARD.g[JD.t],own=new Set();if(J)J.items.forEach(i=>(i.cols||[]).forEach(o=>own.add(o)));const V=VD[JD.t];if(V&&V.cols)V.cols.forEach(o=>own.add(o));
  for(const o of COL){if(o.area!=='out'||own.has(o))continue;if(o.t==='c'){if(Math.hypot(x-o.x,z-o.z)<o.r)return true}else{const dx=x-o.x,dz=z-o.z,lx=dx*o.c-dz*o.s,lz=dx*o.s+dz*o.c;if(Math.abs(lx)<o.hx&&Math.abs(lz)<o.hz)return true}}return false}
/* BF2 (v218) : après avoir tourné un objet près d'un bord (mur, clôture, maison), on cherche tout près une place où il tient au lieu de refuser */
/* BF2 (v221) : tourner ou changer la taille se fait SUR PLACE (l'objet ne se déplace plus) : accepté tant que le milieu reste dans le jardin, hors de la maison */
function jdCenterOk(it){const p=it.g.position;if(JD.m==='terr'){const q=m2Roof(JD.h);if(!q)return false;const l=q.g.worldToLocal(new V3(p.x,q.y,p.z));return Math.abs(l.x)<q.w/2-.3&&Math.abs(l.z)<q.d/2-.3}return jardAt(p.x,p.z)===JD.h&&!jdBlk(p.x,p.z)}
function jdNudge(it){const p=it.g.position,x0=p.x,z0=p.z;for(let d=.25;d<=2.01;d+=.25)for(let k=0;k<16;k++){const a=k/16*TAU;p.x=x0+Math.cos(a)*d;p.z=z0+Math.sin(a)*d;if(jdOk(it))return true}p.x=x0;p.z=z0;return false}
function jdRegion(){const h=JD.h;if(JD.m==='terr'){const q=m2Roof(h);JD.c.copy(q.g.localToWorld(new V3(0,0,0)));JD.y0=q.y;JD.ext=Math.max(q.w,q.d)/2+1.5;return}
  if(h.lot!=null&&typeof LOTS!=='undefined'){const L=LOTS.list[h.lot];JD.c.copy(L.P.localToWorld(new V3(0,0,0)));JD.ext=Math.max(L.lw,L.ld)/2+1}else{JD.c.set(h.door.x+Math.sin(h.doorRot)*3,0,h.door.z+Math.cos(h.doorRot)*3);JD.ext=10}
  JD.y0=typeof outH==='function'?outH(JD.c.x,JD.c.z):0}
/* où suis-je dehors chez moi ? {h,m} (jardin ou terrasse) ou null */
function jdWhere(){if(inRoom||AREA!=='out')return null;if(typeof TERR!=='undefined'&&TERR.on&&TERR.h&&SV.own.H.includes(TERR.h.type))return {h:TERR.h,m:'terr'};const h=jardAt(pl.position.x,pl.position.z);return h&&pl.position.y<groundNow+.5?{h,m:'jard'}:null}
/* petite fenêtre « Modifier l'extérieur » : ＋ Objet / 🧱 Travaux / ✋ Déplacer */
function jdAsk(h,m){const lot=h.lot!=null&&m==='jard',bt=(k,t,c)=>`<button data-ja="${k}" style="flex:1;min-width:120px;padding:12px;border:0;border-radius:12px;font:700 15px system-ui;background:${c};color:#fff">${t}</button>`;
  m2Open(m==='terr'?'☀️ Modifier la terrasse':'🌳 Modifier l’extérieur','<p style="margin:0 0 8px">Que veux-tu faire ?</p><div style="display:flex;gap:6px;flex-wrap:wrap">'+bt('add','＋ Objet','#9a5cff')+(lot?bt('trav','🪟 Véranda','#d0883a'):'')+bt('move','✋ Déplacer mes objets','#2f9a5a')+'</div>',
    d=>{if(!d.ja)return;m2Close();JD.pl=d.ja==='trav'?'ver':m;jdStart(h,m,d.ja==='trav'?'ver':'move');if(d.ja==='add'&&JD.on)openSheet2('Jardin')})}
function jdStart(h,m,tool){if(!h||!SV.own.H.includes(h.type)){toast('Seulement chez toi');return}if(m==='terr'&&!jardTerrY(h.type)){toast('Pas de terrasse sur ce toit');return}
  if(typeof DECO!=='undefined'&&DECO.on)decoEnd();if(typeof cancelPlace==='function')cancelPlace();if(JARD.jpl)jardCancel();if(typeof m2Close==='function')m2Close();
  const same=JD.on&&JD.h===h&&JD.m===m;JD.h=h;JD.t=h.type;JD.m=m;jdSel(null);JD.wsel=null;JD.vm=null;JD.tool=tool==='ver'&&m==='jard'&&h.lot!=null?'ver':'move';
  if(!same){JD.cx=0;JD.cz=0;JD.zoom=1;JD.und=[];const L=h.lot!=null&&typeof LOTS!=='undefined'?LOTS.list[h.lot]:null;JD.yaw=L?L.ry||0:(h.doorRot||0);JD.tilt=1.15}jdRegion();
  if(!JD.on){JD.on=true;JD.fc=FAIRCAM;JD.cd0=cd;FAIRLOCK=true;act=null;document.body.classList.add('decoOn');
    const cam=dt=>{const asp=Math.max(.45,Math.min(1.6,C.aspect)),dist=clamp(JD.ext*2.1*(asp<1?1.2/asp:1)*JD.zoom,4,90),k=1-Math.exp(-dt*10);
      const tx=JD.c.x+JD.cx,tz=JD.c.z+JD.cz,ch=Math.cos(JD.tilt)*dist,tg=new V3(tx,JD.y0,tz),ps=new V3(tx+Math.sin(JD.yaw)*ch,JD.y0+Math.sin(JD.tilt)*dist,tz+Math.cos(JD.yaw)*ch);
      if(!JD.p0){JD.p0=C.position.clone();JD.t0=camT.clone()}JD.p0.lerp(ps,k);JD.t0.lerp(tg,k);C.position.copy(JD.p0);camT.copy(JD.t0);C.lookAt(JD.t0)};cam.fov=()=>48;FAIRCAM=cam}
  jdUI();toast(m==='terr'?'☀️ Terrasse : touche et glisse les objets. Glisse ailleurs pour tourner la vue.':JD.tool==='ver'?'🧱 Véranda : « ✏️ Tracer un mur vitré » puis glisse sur le sol.':'🌳 Jardin : touche et glisse les objets. Glisse ailleurs pour tourner la vue.')}
function jdEnd(){if(!JD.on)return;JD.on=false;jdSel(null);JD.wsel=null;jdGhost(null);JD.drag=null;JD.pan=null;JD.rot=null;JD.pinch=null;JD.line=null;JD.pts.clear();FAIRCAM=JD.fc||null;FAIRLOCK=false;cd=JD.cd0;JD.p0=null;document.body.classList.remove('decoOn');JDT.hidden=true;JDB.hidden=true;camT.copy(pl.position);camT.y+=1.15}
function jdSel(it){JD.sel=it;jdBoxOf(it?new THREE.Box3().setFromObject(it.g):null)}
function jdBoxOf(b){if(JD.box){freeObj(JD.box);JD.box=null}if(b){JD.box=new THREE.Box3Helper(b,0xffc23a);JD.box.renderOrder=9;S.add(JD.box)}}
function jdBoxUpd(ok){if(!JD.box||!JD.sel)return;JD.box.box.setFromObject(JD.sel.g);JD.box.material.color.set(ok===false?0xe05a5a:0xffc23a)}
function jdUI(){const h=JD.h,lot=h.lot!=null,terr=lot&&jardTerrY(h.type)!=null,tb=(k,l)=>`<button data-jt="${k}" aria-pressed="${JD.tool===k}">${l}</button>`;
  JD.pl=JD.m==='terr'?'terr':(JD.pl==='ver'||JD.tool==='ver')&&lot?'ver':'jard';/* BD6 (v215) : même barre de lieux partout : Maison, Jardin, Véranda, Terrasse */
  JDT.innerHTML=decoPlaceBar(h,JD.pl)+(JD.pl==='ver'?tb('ver','🧱 Murs et portes')+tb('move','✋ Objets'):tb('move','✋ Objets'))+`<button data-j="add">＋ Objet</button>`+(JD.und.length?'<button data-j="undo">↩ Annuler</button>':'')+`<button class="ok" data-j="end">✔ Terminé</button>`;JDT.hidden=false;
  const s=JD.sel;let html='';
  if(JD.tool==='ver'){const V=vGet(JD.t),w=JD.wsel!=null&&V&&V.w[JD.wsel];
    if(w)html=`<p><b>Mur vitré</b> touché${JD.wdoor!=null?' · près d’une porte':''}</p><div class="dRow">${JD.wdoor!=null?'<button data-v="ddel">Enlever cette porte</button>':'<button data-v="dput">🚪 Mettre une porte vitrée ici</button>'}<button class="red" data-v="wdel">Enlever ce mur</button><button data-v="desel">✕</button></div>`;
    else html=`<p>${JD.vm==='draw'?'<b>Glisse sur le sol</b> d’un point à un autre pour construire un mur vitré (en partant du mur de la maison).':JD.vm==='door'?'<b>Touche un mur vitré</b> là où tu veux la porte (elle s’ouvre en glissant).':JD.vm==='hdoor'?'<b>Touche le mur de la maison</b> là où tu veux une porte pour entrer dans la maison (évite les fenêtres).':JD.vm==='del'?'<b>Touche le mur vitré</b> (ou la porte de la maison) à enlever.':'Choisis ce que tu veux faire, ou touche un mur vitré.'} Le toit vitré et le sol se font tout seuls dans la partie fermée. Glisse ailleurs pour tourner la vue.</p>`
      +`<div class="dRow"><button data-vm="draw" aria-pressed="${JD.vm==='draw'}">✏️ Tracer un mur vitré</button><button data-vm="door" aria-pressed="${JD.vm==='door'}">🚪 Porte vitrée</button><button data-vm="hdoor" aria-pressed="${JD.vm==='hdoor'}">🏠 Porte vers la maison</button><button data-vm="del" aria-pressed="${JD.vm==='del'}">❌ Enlever</button></div>`
      +(V&&(V.w.length||V.hd.length)?'<div class="dRow"><button class="red" data-v="all">♻️ Enlever toute la véranda</button></div>':'')}
  else if(s)html=`<p><b>${esc(FURN[s.id][0])}</b> · glisse-le où tu veux</p><div class="dRow"><button data-j="rot">↻ Tourner</button><button data-j="rotb">↺</button>${jIsPool(s.id)?'':'<button data-j="col">🎨 Couleur</button>'}<button class="red" data-j="away">📦 Ranger dans le sac</button><button data-j="desel">✕</button></div>${jIsPool(s.id)?'':`<div class="dRow"><span style="align-self:center">📏 Taille :</span>${szBtns(s.sz,'data-jsz')}</div>`}`;
  else html=`<p>Touche un objet et glisse-le. Glisse ailleurs (un doigt) pour <b>tourner la vue</b> ; deux doigts (ou clic droit) pour la déplacer ; pince (ou ＋ －, molette) pour zoomer.</p><div class="dRow"><button data-j="add">＋ Ajouter un objet</button><button data-j="zi">＋</button><button data-j="zo">－</button></div>`;
  JDB.innerHTML=html;JDB.hidden=false}
const JRAY=new THREE.Raycaster(),JNDC=new THREE.Vector2();
function jdRay(e){const r=R.domElement.getBoundingClientRect();JNDC.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);C.updateMatrixWorld();JRAY.setFromCamera(JNDC,C);return JRAY}
function jdPt(e){const p=new V3();return jdRay(e).ray.intersectPlane(new THREE.Plane(new V3(0,1,0),-JD.y0),p)?p:null}
function jdHit(e){const L_=jdItems();if(!L_.length)return null;const hs=jdRay(e).intersectObjects(L_.map(i=>i.g),true);for(const x of hs){let o=x.object;if(o.isLineSegments)continue;while(o&&!L_.some(i=>i.g===o))o=o.parent;if(o)return L_.find(i=>i.g===o)}return null}
function jdPlace(it,x,z){it.g.position.x=x;it.g.position.z=z;if(!it.tr&&typeof outH==='function')it.g.position.y=outH(x,z)}
function jdCommit(it){/* BF2 (v221) : si le jardin a été refait entre-temps, on applique le changement au vrai objet */let L=it;if(!jdItems().includes(it)){L=jdNear(it.id,it.x,it.z);if(L){L.r=it.r;L.sz=it.sz;L.g.position.copy(it.g.position)}else L=it}
  L.x=L.g.position.x;L.z=L.g.position.z;jardSave(JD.t);const x=L.x,z=L.z;jardBuild(JD.t);jdSel(jdNear(L.id,x,z));jdUI()}
/* BF2 (v220) : l'objet choisi est retrouvé même si le jardin a été reconstruit entre-temps (sauvegarde en ligne, terrain refait) : le menu ne saute plus sur l'aide */
function jdNear(id,x,z){let b=null,bd=1e9;jdItems().forEach(i=>{if(i.id!==id)return;const d=Math.hypot(i.x-x,i.z-z);if(d<bd){bd=d;b=i}});return bd<3?b:null}
function jdLive(it){if(!it)return null;const L_=jdItems();return L_.includes(it)?it:jdNear(it.id,it.x,it.z)}

/* ---------- véranda tracée (BB5) ---------- */
const VD={};/* par maison : {g,cols,doors,hdw,G} */
function vLotOf(t){const h=jardHouse(t);return h&&h.lot!=null&&typeof LOTS!=='undefined'?LOTS.list[h.lot]:null}
function vGet(t){const d=jardData(t).find(x=>x&&x.v);return d?{w:(d.w||[]).map(x=>x.slice(0,4).concat([(x[4]||[]).slice()])),hd:(d.hd||[]).map(x=>x.slice())}:null}
function vSet(t,V){const L_=(SV.jard[t]||[]).filter(x=>!(x&&x.v));if(V&&(V.w.length||V.hd.length))L_.push({v:1,w:V.w,hd:V.hd});SV.jard[t]=L_;if(!L_.length)delete SV.jard[t];save();jardBuild(t)}
/* rectangle de la maison dans le terrain [x0,x1,z0,z1] */
function vHouse(L){const c=L._c||(typeof m2LotCfg==='function'?m2LotCfg(L.i):null);if(c){const H=lotHD(L,c);if(H)return [-H.w/2,H.w/2,H.bz-H.d/2,H.bz+H.d/2]}
  if(!L.house)return null;const b=new THREE.Box3().setFromObject(L.house),q=[b.min,b.max].map(v=>L.P.worldToLocal(v.clone()));return [Math.min(q[0].x,q[1].x)+.4,Math.max(q[0].x,q[1].x)-.4,Math.min(q[0].z,q[1].z)+.4,Math.max(q[0].z,q[1].z)-.4]}
/* trame de 50 cm du terrain (une case de marge tout autour) */
function vGrid(L){const st=.5,ax=Math.floor((L.lw-1.4)/2/st)*st,az=Math.floor((L.ld-1.4)/2/st)*st,nx=Math.round(2*ax/st)+2,nz=Math.round(2*az/st)+2;return {st,x0:-ax-st,z0:-az-st,nx,nz,ax,az}}
const vSnap=(v,o,st)=>o+Math.round((v-o)/st)*st;
/* cases fermées (dans la véranda) : on part du bord du terrain, les murs vitrés et la maison arrêtent */
function vCells(L,V,hr){const Gd=vGrid(L),{st,x0,z0,nx,nz}=Gd,ins=new Uint8Array(nx*nz),hs=new Uint8Array(nx*nz),bx=new Set(),bz=new Set();
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const x=x0+(i+.5)*st,z=z0+(j+.5)*st;if(hr&&x>hr[0]-st/2&&x<hr[1]+st/2&&z>hr[2]-st/2&&z<hr[3]+st/2)hs[j*nx+i]=1}
  V.w.forEach(([a,b,c,d])=>{if(Math.abs(b-d)<.01){const j=Math.round((b-z0)/st),i0=Math.round((Math.min(a,c)-x0)/st),i1=Math.round((Math.max(a,c)-x0)/st);for(let i=i0;i<i1;i++)bz.add(i+','+j)}
    else{const i=Math.round((a-x0)/st),j0=Math.round((Math.min(b,d)-z0)/st),j1=Math.round((Math.max(b,d)-z0)/st);for(let j=j0;j<j1;j++)bx.add(i+','+j)}});
  const seen=new Uint8Array(nx*nz),q=[],push=(i,j)=>{if(i<0||j<0||i>=nx||j>=nz)return;const k=j*nx+i;if(seen[k]||hs[k])return;seen[k]=1;q.push(i,j)};
  for(let i=0;i<nx;i++){push(i,0);push(i,nz-1)}for(let j=0;j<nz;j++){push(0,j);push(nx-1,j)}
  while(q.length){const j=q.pop(),i=q.pop();if(!bx.has(i+','+j))push(i-1,j);if(!bx.has((i+1)+','+j))push(i+1,j);if(!bz.has(i+','+j))push(i,j-1);if(!bz.has(i+','+(j+1)))push(i,j+1)}
  for(let k=0;k<nx*nz;k++)ins[k]=!seen[k]&&!hs[k]?1:0;Gd.ins=ins;return Gd}
/* rectangles des cases fermées (lignes regroupées) */
function vRects(Gd){const {st,x0,z0,nx,nz,ins}=Gd,out=[];let prev=[];for(let j=0;j<nz;j++){const runs=[];let i=0;while(i<nx){if(!ins[j*nx+i]){i++;continue}const a=i;while(i<nx&&ins[j*nx+i])i++;runs.push([a,i])}
    prev=runs.map(([a,b])=>{const p=prev.find(r=>r.a===a&&r.b===b&&r.j1===j);if(p){p.j1=j+1;return p}const r={a,b,j0:j,j1:j+1};out.push(r);return r})}
  return out.map(r=>[x0+r.a*st,x0+r.b*st,z0+r.j0*st,z0+r.j1*st])}
function vClear(t){const V=VD[t];if(!V)return;V.cols.forEach(o=>{const k=COL.indexOf(o);if(k>=0)COL.splice(k,1)});if(V.g){if(V.g.parent)V.g.parent.remove(V.g);freeObj(V.g)}delete VD[t]}
const VGM=new THREE.MeshBasicMaterial({color:0xcfeef4,transparent:true,opacity:.3,depthWrite:false,side:THREE.DoubleSide}),VRM=new THREE.MeshBasicMaterial({color:0xbfe6f0,transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide});
function vBuild(t){vClear(t);const L=vLotOf(t),V=vGet(t);if(!L||!V||!(V.w.length||V.hd.length))return;const hr=vHouse(L),g=G(L.P),O={g,cols:[],doors:[],hdw:[],L,t};VD[t]=O;
  /* v217 : véranda plus haute : son toit arrive au plancher du 1er étage (0,45 + 2,8 m) */const VH=3.2;const box=(lx,lz,hx,hz,ht)=>{const v=L.W2(lx,lz);colBox(v.x,v.z,hx,hz,L.ry);const o=COL[COL.length-1];o.ht=ht||VH;O.cols.push(o);return o};
  const wood=PLAIN(0xfafafa);
  V.w.forEach(w=>{let [ax,az,bx_,bz_,ds]=w;const alongX=Math.abs(az-bz_)<.01;
    /* bouts collés au mur de la maison (pas d'espace, pas de mur qui rentre dedans) */if(hr){if(alongX&&az>hr[2]-.05&&az<hr[3]+.05){[0,1].forEach(k=>{const v=k?bx_:ax;let n=v;if(v>hr[0]-.55&&v<hr[0]+.3)n=hr[0];else if(v<hr[1]+.55&&v>hr[1]-.3)n=hr[1];if(k)bx_=n;else ax=n})}
      if(!alongX&&ax>hr[0]-.05&&ax<hr[1]+.05){[0,1].forEach(k=>{const v=k?bz_:az;let n=v;if(v>hr[2]-.55&&v<hr[2]+.3)n=hr[2];else if(v<hr[3]+.55&&v>hr[3]-.3)n=hr[3];if(k)bz_=n;else az=n})}}
    const len=alongX?Math.abs(bx_-ax):Math.abs(bz_-az);if(len<.4)return;const sg=alongX?Math.sign(bx_-ax)||1:Math.sign(bz_-az)||1,P=u=>alongX?[ax+sg*u,az]:[ax,az+sg*u];
    const D=(ds||[]).map(u=>clamp(u,.65,len-.65)).filter((u,k,a)=>a.findIndex(x=>Math.abs(x-u)<1.25)===k).sort((a,b)=>a-b),solid=[];let u0=0;D.forEach(u=>{if(u-.6>u0+.05)solid.push([u0,u-.6]);u0=u+.6});if(len>u0+.05)solid.push([u0,len]);
    solid.forEach(([u,v])=>{const l=v-u,[cx,cz]=P((u+v)/2);const pane=new THREE.Mesh(new THREE.PlaneGeometry(l,VH-.13),VGM);pane.position.set(cx,.07+(VH-.13)/2,cz);pane.rotation.y=alongX?0:PI/2;g.add(pane);
      W(alongX?l:.09,.1,alongX?.09:l,wood,g,cx,.05,cz,0,false);box(cx,cz,alongX?l/2:.07,alongX?.07:l/2)});
    {const [mx,mz]=P(len/2);W(alongX?len+.1:.09,.1,alongX?.09:len+.1,wood,g,mx,VH,mz,0,false)}
    const np=Math.max(1,Math.round(len/1.3));for(let k=0;k<=np;k++){const u=len*k/np;if(D.some(d=>Math.abs(d-u)<.62))continue;const [px,pz]=P(u);W(.1,VH,.1,wood,g,px,VH/2,pz,0,false)}
    D.forEach(u=>{const [cx,cz]=P(u),dg=G(g,[cx,0,cz],[0,alongX?0:PI/2,0]);{const m=new THREE.Mesh(new THREE.PlaneGeometry(1.12,2.3),VGM);m.position.y=1.2;dg.add(m);
        [[-.57,1.2,.06,2.36],[.57,1.2,.06,2.36],[0,.04,1.2,.06],[0,2.36,1.2,.06]].forEach(([a,b,w_,h_])=>W(w_,h_,.06,wood,dg,a,b,0,0,false));W(.04,.3,.07,PLAIN(0x8a8a92),dg,-.42,1.1,.04,0,false)}
      {const [tx,tz]=P(u),tp=new THREE.Mesh(new THREE.PlaneGeometry(1.24,VH-2.42),VGM);tp.position.set(tx,2.42+(VH-2.42)/2,tz);tp.rotation.y=alongX?0:PI/2;g.add(tp)}
      [-.62,.62].forEach(e=>{const [px,pz]=P(u+e);W(.1,VH,.1,wood,g,px,VH/2,pz,0,false)});
      const dc=box(cx,cz,alongX?.6:.07,alongX?.07:.6);O.doors.push({dg,x0:cx,z0:cz,ax:alongX,dc,op:0,w:L.W2(cx,cz)})})});
  /* sol et toit vitré sur la partie fermée */const Gd=vCells(L,V,hr);O.G=Gd;const stone=tm(0xd2cabe,'stone');
  vRects(Gd).forEach(([x0,x1,z0,z1])=>{const w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2;W(w,.05,d,stone,g,cx,.025,cz,0,false,.7);
    const rf=new THREE.Mesh(new THREE.BoxGeometry(w+.1,.04,d+.1),VRM);rf.position.set(cx,VH+.06,cz);g.add(rf);
    [[cx,z0,w+.12,.1],[cx,z1,w+.12,.1],[x0,cz,.1,d+.12],[x1,cz,.1,d+.12]].forEach(([x,z,a,b])=>W(a,.1,b,wood,g,x,VH+.08,z,0,false));
    for(let x=x0+1;x<x1-.3;x+=1)W(.06,.06,d,wood,g,x,VH+.1,cz,0,false)});
  /* portes vers la maison (sur le mur de la maison) */if(hr)V.hd.forEach(([x,z])=>{const e=[Math.abs(x-hr[0]),Math.abs(x-hr[1]),Math.abs(z-hr[2]),Math.abs(z-hr[3])],k=e.indexOf(Math.min(...e));
    const pos=[[hr[0]-.05,z,-PI/2],[hr[1]+.05,z,PI/2],[x,hr[2]-.05,PI],[x,hr[3]+.05,0]][k],ig=G(g,[pos[0],0,pos[1]],[0,pos[2],0]);
    W(1.05,2.22,.08,PLAIN(0xffffff),ig,0,1.11,-.02,0,false);W(.95,2.15,.07,WOOD(0x8a5a3a),ig,0,1.1,.01,0,false);W(.06,.06,.08,PLAIN(0xd8b84a),ig,.32,1.05,.06,0,false);
    const out=[[-.8,0],[.8,0],[0,-.8],[0,.8]][k];O.hdw.push({w:L.W2(pos[0]+out[0],pos[1]+out[1]),ry:(L.ry||0)+pos[2],lx:k<2?(k?hr[1]:hr[0]):x,lz:k<2?z:(k===3?hr[3]:hr[2]),k,a:pos[2]})});
  L.P.updateMatrixWorld(true)}
/* Nova (ou un point) dans la véranda tracée de la maison t ? */
function vIn(t,p){const O=VD[t];if(!O||!O.G)return false;const q=O.L.P.worldToLocal(new V3(p.x,0,p.z)),Gd=O.G,i=Math.floor((q.x-Gd.x0)/Gd.st),j=Math.floor((q.z-Gd.z0)/Gd.st);return i>=0&&j>=0&&i<Gd.nx&&j<Gd.nz&&!!Gd.ins[j*Gd.nx+i]}
function verInH(h,p){if(!h)return false;if(vIn(h.type,p))return true;return typeof VERS!=='undefined'&&h.lot!=null&&VERS.some(v=>v.lot===h.lot&&verIn(v,p))}
{const _jc2=jardClear;jardClear=function(t){vClear(t);return _jc2.apply(this,arguments)}}
{const _jb=jardBuild;jardBuild=function(t){const s0=JD.on&&JD.t===t&&JD.sel?JD.sel:null;_jb.apply(this,arguments);try{vBuild(t)}catch(e){console.warn('véranda',e)}
  /* BF2 (v220) : jardin reconstruit pendant qu'on décore : on garde l'objet choisi */if(s0){const D=JD.drag,n=D&&D.it===s0?jdNear(s0.id,D.x0,D.z0):jdLive(s0);if(D&&D.it===s0){if(n){n.g.position.copy(s0.g.position);D.it=n}else JD.drag=null}JD.sel=n;jdBoxOf(n?new THREE.Box3().setFromObject(n.g):null);if(!n)jdUI()}}}
{const _js=jardSave;jardSave=function(t){const v=(SV.jard[t]||[]).find(d=>d&&d.v);_js.apply(this,arguments);if(v){(SV.jard[t]||(SV.jard[t]=[])).push(v);save()}}}
/* portes vitrées : elles s'ouvrent devant moi ou un copain, pas si la maison d'un autre est fermée à clé */
{let warn=0;VILLAGE.anim.push(()=>{const now=performance.now(),p=pl.position;for(const t in VD){const O=VD[t];if(!O.doors.length)continue;const o=SV.own.H.includes(t)?null:(typeof hOther==='function'?hOther(t):null),lk=!!(o&&o.lk)&&!(typeof NET!=='undefined'&&NET.admin);
  O.doors.forEach(D=>{const d=Math.hypot(p.x-D.w.x,p.z-D.w.z);let want=AREA==='out'&&!inRoom&&d<2.2&&!lk?1:0;
    if(!want&&typeof RNET!=='undefined'&&RNET.others)try{for(const r of RNET.others.values()){const x=r.d;if(x&&!x.i&&x.x!=null&&Math.hypot(x.x-D.w.x,x.z-D.w.z)<2.2){want=1;break}}}catch(e){}
    D.op+=(want-D.op)*.12;if(Math.abs(want-D.op)<.01)D.op=want;const s=D.op*1.1;D.dg.position.set(D.x0-(D.ax?s:0),0,D.z0-(D.ax?0:s));D.dc.area=D.op>.7?'_ouvert':'out';
    if(lk&&d<1.5&&AREA==='out'&&!inRoom&&now>warn){warn=now+4000;toast('🔒 La véranda de '+((o&&o.n)||'ce joueur')+' est fermée à clé')}})}})}
/* entrer dans la maison par une porte de la véranda, et en ressortir */
CTXP.push(()=>{/* BD15 (v215) : on passe la porte en marchant (vdTick) */return [];if(AREA!=='out'||inRoom||RIDE.on||FRIDE.on)return [];for(const t in VD){const O=VD[t];for(const D of O.hdw){if(Math.hypot(pl.position.x-D.w.x,pl.position.z-D.w.z)<1.3){const h=jardHouse(t);if(h)return [{label:'🚪 Entrer dans la maison',prio:6,fn:()=>enterHouse(h)}]}}}return []});
CTXP.push(()=>{/* BD15 (v215) : plus de bouton « Aller dans la véranda » */return [];if(!inRoom||inRoom.h.lot==null||FRIDE.on||(typeof curLv==='function'&&curLv()!==0))return [];const t=inRoom.h.type,O=VD[t];if(!O||!O.hdw.length)return [];
  return [{label:vIn(t,O.hdw[0].w)?'🪟 Aller dans la véranda':'🚪 Sortir par la porte de derrière',prio:2,fn:()=>{const D=O.hdw[0],sub=vIn(t,D.w)?'La véranda':null;exitHouse();pl.position.set(D.w.x,0,D.w.z);yaw=D.ry;cy=yaw+PI;camT.copy(pl.position);camT.y=1.15;if(sub)$('sub').textContent=sub}}]});

/* ---------- outil 🧱 Véranda : tracer, portes, enlever ---------- */
function jdVSnap(L,q){/* BD11 (v215) : aimant vers les bouts des murs vitrés et les coins de la maison */const m=jdMag(L,q);if(m)return m;const Gd=vGrid(L);return [clamp(vSnap(q.x,Gd.x0,Gd.st),-Gd.ax,Gd.ax),clamp(vSnap(q.z,Gd.z0,Gd.st),-Gd.az,Gd.az)]}
function jdVLine(A,B){const ax=Math.abs(B[0]-A[0])>=Math.abs(B[1]-A[1]);return ax?[A[0],A[1],B[0],A[1]]:[A[0],A[1],A[0],B[1]]}
function jdVOk(L,w){const hr=vHouse(L),alongX=Math.abs(w[1]-w[3])<.01,len=alongX?Math.abs(w[2]-w[0]):Math.abs(w[3]-w[1]);if(len<.99)return 'Mur trop court (1 m au moins)';
  if(hr){const m=.1;if(alongX){const z=w[1],a=Math.min(w[0],w[2]),b=Math.max(w[0],w[2]);if(z>hr[2]+m&&z<hr[3]-m&&b>hr[0]+.6&&a<hr[1]-.6)return 'Le mur ne peut pas traverser la maison'}
    else{const x=w[0],a=Math.min(w[1],w[3]),b=Math.max(w[1],w[3]);if(x>hr[0]+m&&x<hr[1]-m&&b>hr[2]+.6&&a<hr[3]-.6)return 'Le mur ne peut pas traverser la maison'}}return ''}
function jdGhost(w,ok){if(JD.ghost){if(JD.ghost.parent)JD.ghost.parent.remove(JD.ghost);JD.ghost.geometry.dispose();JD.ghost.material.dispose();JD.ghost=null}if(!w)return;const L=vLotOf(JD.t);if(!L)return;const alongX=Math.abs(w[1]-w[3])<.01,len=Math.max(.1,alongX?Math.abs(w[2]-w[0]):Math.abs(w[3]-w[1]));
  const m=new THREE.Mesh(new THREE.BoxGeometry(alongX?len:.14,2.4,alongX?.14:len),new THREE.MeshBasicMaterial({color:ok?0x2fbf6a:0xe05a5a,transparent:true,opacity:.45,depthWrite:false}));m.position.set((w[0]+w[2])/2,1.2,(w[1]+w[3])/2);m.renderOrder=8;L.P.add(m);JD.ghost=m}
/* mur vitré le plus proche d'un point (coordonnées du terrain) : {i, u (distance au début), d, len} */
function jdVNear(V,q){let best=null;V.w.forEach((w,i)=>{const alongX=Math.abs(w[1]-w[3])<.01,a=alongX?w[0]:w[1],b=alongX?w[2]:w[3],s=Math.sign(b-a)||1,v=alongX?q.x:q.z,len=Math.abs(b-a),raw=(v-a)*s;
  const u=clamp(raw,0,len),d=Math.hypot(alongX?q.z-w[1]:q.x-w[0],raw-u);if(!best||d<best.d)best={i,u,d,len}});return best&&best.d<.8?best:null}
function jdVSnapUndo(){JD.und.push(JSON.stringify(vGet(JD.t)||{w:[],hd:[]}));if(JD.und.length>30)JD.und.shift()}
function jdVTap(e){const L=vLotOf(JD.t),p=jdPt(e);if(!L||!p)return;const q=L.P.worldToLocal(p.clone()),V=vGet(JD.t)||{w:[],hd:[]},hr=vHouse(L);
  if(JD.vm==='hdoor'){if(!hr)return;const cx=clamp(q.x,hr[0],hr[1]),cz=clamp(q.z,hr[2],hr[3]),e4=[Math.abs(q.x-hr[0]),Math.abs(q.x-hr[1]),Math.abs(q.z-hr[2]),Math.abs(q.z-hr[3])],k=e4.indexOf(Math.min(...e4));
    if(Math.hypot(q.x-cx,q.z-cz)>1.2){toast('Touche tout près du mur de la maison');return}const ex=k<2?[k?hr[1]:hr[0],clamp(q.z,hr[2]+.7,hr[3]-.7)]:[clamp(q.x,hr[0]+.7,hr[1]-.7),k===3?hr[3]:hr[2]];
    if(k===3&&Math.abs(ex[0])<.9){toast('Là, c’est déjà la porte d’entrée');return}if(V.hd.some(d=>Math.hypot(d[0]-ex[0],d[1]-ex[1])<1.3)){toast('Il y a déjà une porte ici');return}
    jdVSnapUndo();V.hd.push([+ex[0].toFixed(2),+ex[1].toFixed(2)]);vSet(JD.t,V);toast('🚪 Porte vers la maison ajoutée');jdUI();return}
  if(JD.vm==='del'){const hdk=V.hd.findIndex(d=>Math.hypot(d[0]-q.x,d[1]-q.z)<.9);if(hdk>=0){jdVSnapUndo();V.hd.splice(hdk,1);vSet(JD.t,V);toast('Porte de la maison enlevée');jdUI();return}
    const n=jdVNear(V,q);if(!n){toast('Touche un mur vitré');return}jdVSnapUndo();V.w.splice(n.i,1);vSet(JD.t,V);toast('Mur enlevé');jdUI();return}
  const n=jdVNear(V,q);if(JD.vm==='door'){if(!n){toast('Touche un mur vitré');return}if(n.len<1.4){toast('Ce mur est trop petit pour une porte');return}const w=V.w[n.i],ds=w[4]||(w[4]=[]),u=clamp(n.u,.65,n.len-.65);
    if(ds.some(x=>Math.abs(x-u)<1.3)){toast('Il y a déjà une porte ici');return}jdVSnapUndo();ds.push(+u.toFixed(2));vSet(JD.t,V);toast('🚪 Porte vitrée ajoutée');jdUI();return}
  if(n){JD.wsel=n.i;const ds=V.w[n.i][4]||[],k=ds.findIndex(x=>Math.abs(x-n.u)<.8);JD.wdoor=k>=0?k:null;JD.wu=n.u;const w=V.w[n.i],a=L.W2(w[0],w[1]),b=L.W2(w[2],w[3]);
    jdBoxOf(new THREE.Box3(new V3(Math.min(a.x,b.x)-.1,0,Math.min(a.z,b.z)-.1),new V3(Math.max(a.x,b.x)+.1,2.6,Math.max(a.z,b.z)+.1)))}else{JD.wsel=null;jdBoxOf(null)}jdUI()}
function jdUndo(){if(!JD.und.length)return;const V=JSON.parse(JD.und.pop());vSet(JD.t,V);JD.wsel=null;jdBoxOf(null);jdUI()}

/* ---------- toucher, glisser, tourner la vue ---------- */
function jdPanBy(c0x,c0z,dx,dy){const r=R.domElement.getBoundingClientRect(),k=JD.ext*2.2*JD.zoom/Math.max(r.width,r.height),c=Math.cos(JD.yaw),s=Math.sin(JD.yaw),ax=dx*k,az=dy*k;
  JD.cx=clamp(c0x-ax*c-az*s,-JD.ext,JD.ext);JD.cz=clamp(c0z+ax*s-az*c,-JD.ext,JD.ext)}
['pointerdown','pointermove','pointerup','pointercancel','click','dblclick','contextmenu'].forEach(ty=>addEventListener(ty,e=>{if(!JD.on||e.target!==R.domElement)return;e.stopPropagation();e.preventDefault();const P=JD.pts;
  if(ty==='pointerdown'){try{R.domElement.setPointerCapture(e.pointerId)}catch(_){}P.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(P.size===2){if(JD.drag){const d=JD.drag;jdPlace(d.it,d.x0,d.z0);JD.drag=null}JD.rot=null;JD.pan=null;JD.line=null;jdGhost(null);const [a,b]=[...P.values()];JD.pinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,z:JD.zoom,mx:(a.x+b.x)/2,my:(a.y+b.y)/2,cx:JD.cx,cz:JD.cz,P:jdGroundRel((a.x+b.x)/2,(a.y+b.y)/2)};return}
    if(P.size>2)return;
    if(e.button===2||e.ctrlKey){JD.pan={x:e.clientX,y:e.clientY,cx:JD.cx,cz:JD.cz};return}
    if(JD.tool==='ver'){if(JD.vm==='draw'){const L=vLotOf(JD.t),p=jdPt(e);if(L&&p){const A=jdVSnap(L,L.P.worldToLocal(p.clone()));JD.line={A,B:A}}return}
      JD.rot={x:e.clientX,y:e.clientY,yaw:JD.yaw,tilt:JD.tilt,mv:false};return}
    const it=jdHit(e),p=jdPt(e);
    if(it&&p){if(JD.sel!==it){jdSel(it);jdUI()}JD.drag={it,ox:it.g.position.x-p.x,oz:it.g.position.z-p.z,x0:it.g.position.x,z0:it.g.position.z,mv:false}}
    else JD.rot={x:e.clientX,y:e.clientY,yaw:JD.yaw,tilt:JD.tilt,mv:false}}
  else if(ty==='pointermove'){if(!P.has(e.pointerId))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(JD.pinch&&P.size>=2){const [a,b]=[...P.values()],k=JD.pinch,d=Math.hypot(a.x-b.x,a.y-b.y)||1;JD.zoom=clamp(k.z*k.d/d,.3,2.2);const f=JD.zoom/k.z,P_=k.P;/* BD10 */jdPanBy(P_?P_.x+(k.cx-P_.x)*f:k.cx,P_?P_.z+(k.cz-P_.z)*f:k.cz,(a.x+b.x)/2-k.mx,(a.y+b.y)/2-k.my);return}
    if(JD.line){const L=vLotOf(JD.t),p=jdPt(e);if(L&&p){JD.line.B=jdVSnap(L,L.P.worldToLocal(p.clone()));const w=jdVLine(JD.line.A,JD.line.B);jdGhost(w,!jdVOk(L,w))}return}
    if(JD.drag){const p=jdPt(e);if(!p)return;const d=JD.drag;jdPlace(d.it,p.x+d.ox,p.z+d.oz);d.mv=true;jdBoxUpd(jdOk(d.it));return}
    if(JD.pan){jdPanBy(JD.pan.cx,JD.pan.cz,e.clientX-JD.pan.x,e.clientY-JD.pan.y);return}
    if(JD.rot){const r=JD.rot,dx=e.clientX-r.x,dy=e.clientY-r.y;if(Math.abs(dx)+Math.abs(dy)>6)r.mv=true;if(!r.mv)return;JD.yaw=r.yaw-dx*.008;JD.tilt=clamp(r.tilt+dy*.005,.45,1.5)}}
  else if(ty==='pointerup'||ty==='pointercancel'){if(!P.has(e.pointerId))return;P.delete(e.pointerId);if(JD.pinch){if(P.size<2)JD.pinch=null;return}
    if(JD.line){const L=vLotOf(JD.t),l=JD.line;JD.line=null;jdGhost(null);if(!L||ty==='pointercancel')return;const w=jdVLine(l.A,l.B),er=jdVOk(L,w);if(er){toast(er);return}
      const V=vGet(JD.t)||{w:[],hd:[]};jdVSnapUndo();V.w.push(w.map(v=>+v.toFixed(2)).concat([[]]));vSet(JD.t,V);toast('Mur vitré construit ! Ferme la forme jusqu’au mur de la maison : le toit se fait tout seul.');jdUI();return}
    if(JD.drag){const d=JD.drag;JD.drag=null;if(d.mv){if(jdOk(d.it))jdCommit(d.it);else{jdPlace(d.it,d.x0,d.z0);jdBoxUpd(true);toast(JD.m==='terr'?'Reste sur la terrasse':'Reste dans ton jardin, sans toucher la maison')}}return}
    if(JD.pan){JD.pan=null;return}
    if(JD.rot){const r=JD.rot;JD.rot=null;if(!r.mv&&ty==='pointerup'){if(JD.tool==='ver')jdVTap(e);else if(JD.sel){jdSel(null);jdUI()}}}}},{capture:true,passive:false}));
addEventListener('wheel',e=>{if(!JD.on||e.target!==R.domElement)return;e.stopPropagation();e.preventDefault();const P_=jdGroundRel(e.clientX,e.clientY),z0=JD.zoom;JD.zoom=clamp(JD.zoom*(e.deltaY>0?1.12:.89),.3,2.2);
  /* BD10 (v215) : zoom vers la souris */if(P_){const f=JD.zoom/z0;JD.cx=clamp(P_.x+(JD.cx-P_.x)*f,-JD.ext,JD.ext);JD.cz=clamp(P_.z+(JD.cz-P_.z)*f,-JD.ext,JD.ext)}},{capture:true,passive:false});
function jdGroundRel(sx,sy){try{const r=R.domElement.getBoundingClientRect();JNDC.set((sx-r.left)/r.width*2-1,-(sy-r.top)/r.height*2+1);C.updateMatrixWorld();JRAY.setFromCamera(JNDC,C);
  const o=JRAY.ray.origin,d=JRAY.ray.direction;if(Math.abs(d.y)<1e-4)return null;const t=(JD.y0-o.y)/d.y;if(t<0)return null;return {x:o.x+d.x*t-JD.c.x,z:o.z+d.z*t-JD.c.z}}catch(e){return null}}
addEventListener('keydown',e=>{if(!JD.on)return;if(e.key==='Escape'){e.stopPropagation();if(JD.sel||JD.wsel!=null){jdSel(null);JD.wsel=null;jdUI()}else jdEnd()}},true);
/* le panneau Objets (＋ Objet) ouvert : nos barres se cachent le temps qu'il soit là */
VILLAGE.anim.push(()=>{if(!JD.on)return;const s2=$('sheet2'),open=!!(s2&&!s2.hidden);const v=open?'hidden':'';if(JDT.style.visibility!==v){JDT.style.visibility=v;JDB.style.visibility=v}});
function jdAdd(id){if(!CHEAT()&&!(SV.inv[id]>0)){toast('Tu n’en as plus');return}const L_=SV.jard[JD.t]||(SV.jard[JD.t]=[]);
  const ty=JD.m==='terr'?JD.y0:0,g=G(S,[0,ty,0]);FURN[id][3](g);const it={id,g,r:0,tr:JD.m==='terr'?1:0,cols:[]};let ok=false;
  for(let k=0;k<80&&!ok;k++){const a=k*2.4,rr=k?.6+k*.25:0;jdPlace(it,JD.c.x+JD.cx+Math.cos(a)*rr,JD.c.z+JD.cz+Math.sin(a)*rr);ok=jdOk(it)}
  const x=it.g.position.x,z=it.g.position.z;freeObj(g);if(!ok){toast('Pas assez de place ici : déplace la vue vers un endroit libre');return}
  if(!CHEAT())SV.inv[id]=Math.max(0,(SV.inv[id]||0)-1);L_.push(Object.assign({id,x:+x.toFixed(2),z:+z.toFixed(2),r:0},it.tr?{tr:1}:{}));save();jardBuild(JD.t);JD.tool='move';
  const n=jdItems().find(i=>i.id===id&&Math.abs(i.x-x)<.02&&Math.abs(i.z-z)<.02);jdSel(n||null);jdUI();PA.burst(x,ty+.6,z,20,1.2,{c:()=>hueC(Math.random()),s:.07,life:.7,h:1});toast(FURN[id][0]+' posé : glisse-le où tu veux')}
function jdGo(m){const h=JD.h,ver=m==='ver';if(ver)m='jard';if(m==='house'){jdEnd();enterHouse(h);if(inRoom&&inRoom.h===h&&typeof decoStart==='function'){decoStart('move');if(JD.m==='terr'){DECO.lv=(h.room.fl||1)-1;decoTop();decoBot()}}return}
  if(m==='terr'){/* aller sur la terrasse (comme l'échelle) */const q=m2Roof(h);if(!q)return;const v=q.g.localToWorld(new V3(-q.w/2+1.7,0,-q.d/2+.9));pl.position.set(v.x,q.y+.02,v.z);vy=0;TERR.on=true;TERR.h=h;TERR.q=q;FLY.roof=true;FLY.rh=q.y;FLY.rx=1e9;$('sub').textContent='Terrasse du toit'}
  else{if(typeof TERR!=='undefined')TERR.on=false;if(pl.position.y>.6)pl.position.set(h.door.x+Math.sin(h.doorRot)*1.5,0,h.door.z+Math.cos(h.doorRot)*1.5);vy=0}
  JD.pl=ver?'ver':m;jdStart(h,m,ver?'ver':'move')}
JDT.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!JD.on)return;e.stopPropagation();const j=b.dataset.j;
  if(b.dataset.jt){JD.tool=b.dataset.jt;JD.vm=null;JD.wsel=null;jdSel(null);jdUI();return}
  if(b.dataset.jgo){const m=b.dataset.jgo;if(m!==JD.pl)jdGo(m);return}
  if(j==='end')jdEnd();else if(j==='undo')jdUndo();else if(j==='add')openSheet2('Jardin');else if(j==='house'||j==='terr'||j==='jard')jdGo(j)});
JDB.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!JD.on)return;e.stopPropagation();const d=b.dataset,j=d.j;if(JD.sel&&!jdItems().includes(JD.sel))jdSel(jdLive(JD.sel));const it=JD.sel;
  if(d.jt){JD.tool=d.jt;JD.vm=null;JD.wsel=null;jdSel(null);jdUI();return}
  if(d.vm){JD.vm=JD.vm===d.vm?null:d.vm;JD.wsel=null;jdBoxOf(null);jdUI();return}
  if(d.v){const V=vGet(JD.t)||{w:[],hd:[]};if(d.v==='desel'){JD.wsel=null;jdBoxOf(null);jdUI();return}
    if(d.v==='all'){if(!confirm('Enlever toute la véranda (murs vitrés, portes, toit) ?'))return;jdVSnapUndo();vSet(JD.t,{w:[],hd:[]});JD.wsel=null;jdBoxOf(null);jdUI();toast('Véranda enlevée (↩ Annuler pour la remettre)');return}
    const w=V.w[JD.wsel];if(!w)return;jdVSnapUndo();
    if(d.v==='wdel'){V.w.splice(JD.wsel,1);toast('Mur enlevé')}else if(d.v==='ddel'&&JD.wdoor!=null){(w[4]||[]).splice(JD.wdoor,1);toast('Porte enlevée')}
    else if(d.v==='dput'){const len=Math.abs(w[2]-w[0])+Math.abs(w[3]-w[1]);if(len<1.4){JD.und.pop();toast('Ce mur est trop petit pour une porte');return}const ds=w[4]||(w[4]=[]);ds.push(+clamp(JD.wu||len/2,.65,len-.65).toFixed(2));toast('🚪 Porte vitrée ajoutée')}
    vSet(JD.t,V);JD.wsel=null;jdBoxOf(null);jdUI();return}
  if(j==='add'){openSheet2('Jardin');return}if(j==='zi'){JD.zoom=clamp(JD.zoom*.8,.3,2.2);return}if(j==='zo'){JD.zoom=clamp(JD.zoom*1.25,.3,2.2);return}
  if(j==='desel'){jdSel(null);jdUI();return}if(!it)return;
  if(d.jsz){/* v219 (BG1) : taille gratuite */const s0=it.sz||1,v=+d.jsz;it.sz=v===1?undefined:v;it.g.scale.setScalar(v);if(!jdOk(it)&&!jdCenterOk(it)){it.sz=s0===1?undefined:s0;it.g.scale.setScalar(s0);toast('Pas la place pour cette taille ici');return}jdCommit(it);return}
  if(j==='rot'||j==='rotb'){const r0=it.r,s=j==='rot'?1:-1;it.r=jIsPool(it.id)?((Math.round(it.r)+s+4)%4):((Math.round(it.r*3)+s+12)%12)/3;it.g.rotation.y=it.r*PI/2;if(!jdOk(it)&&!jdCenterOk(it)){it.r=r0;it.g.rotation.y=r0*PI/2;toast('Pas la place de le tourner ici');return}jdCommit(it)}
  else if(j==='away'){/* BK1 (v223) : objet resté d'une ancienne construction du jardin = on retrouve le vrai */const J=JARD.g[JD.t];let R=J&&J.items.includes(it)?it:jdNear(it.id,it.x,it.z);if(!J||!R){jardBuild(JD.t);const J2=JARD.g[JD.t];R=J2&&jdNear(it.id,it.x,it.z);if(!R){toast('Objet introuvable, réessaie');jdSel(null);jdUI();return}}const JJ=JARD.g[JD.t];JJ.items.splice(JJ.items.indexOf(R),1);/* le dessin 3D n'est plus dans la liste : jardClear ne l'enlèverait pas */(R.cols||(R.col?[R.col]:[])).forEach(o=>{const k=COL.indexOf(o);if(k>=0)COL.splice(k,1)});freeObj(R.g);if(!CHEAT())SV.inv[it.id]=(SV.inv[it.id]||0)+1;jdSel(null);jardSave(JD.t);jardBuild(JD.t);jdUI();toast(FURN[it.id][0]+' rangé dans ton sac (Sac → Meubles)')}
  else if(j==='col'&&typeof cpOpen==='function'){const c0=it.c;cpOpen({title:'Couleur : '+FURN[it.id][0],hex:c0==null?null:c0,reset:()=>{furnColor(it,null)},onChange:c=>furnColor(it,c),onEnd:c=>{furnColor(it,c);jardSave(JD.t)},onCancel:()=>furnColor(it,c0==null?null:c0)})}});
/* « Placer » (catalogue Objets ou Sac → Meubles) quand on est dehors chez soi : l'objet arrive dans la vue « Modifier l'extérieur » */
{const _sp=startPlace;startPlace=function(id){const w=JD.on?null:jdWhere();if(JD.on||w){if(typeof closeSheet2==='function')closeSheet2();const bg=$('bag');if(bg&&!bg.hidden&&typeof closeBag==='function')try{closeBag()}catch(e){}if(!JD.on)jdStart(w.h,w.m);if(JD.on)jdAdd(id);return}return _sp.apply(this,arguments)}}
{const _rb=renderBuy2;renderBuy2=function(){_rb.apply(this,arguments);if(inRoom||!sel2||sel2.k!=='F')return;const w=JD.on?{m:JD.m}:jdWhere();if(!w)return;const b=$('buyBar2').querySelector('[data-place]');if(b){b.disabled=!(CHEAT()||(SV.inv[sel2.i]||0)>0);b.textContent=w.m==='terr'?'Placer sur la terrasse':'Placer au jardin'}}}
{const _rb2=renderBody2;renderBody2=function(){_rb2.apply(this,arguments);if(inRoom||!(JD.on||jdWhere()))return;$('tabBody2').querySelectorAll('.note').forEach(n=>{if(/Entre dans une de tes maisons/.test(n.textContent))n.textContent='Choisis un objet, achète-le si besoin, puis « Placer » : il arrive dehors, glisse-le où tu veux.'})}}
/* pas de question « fermer à clé ? » pendant qu'on modifie dehors */
if(typeof m2LockAsk==='function'){const _la=m2LockAsk;m2LockAsk=function(){if(JD.on)return;return _la.apply(this,arguments)}}
/* sur la terrasse (Actions) : « ☀️ Modifier la terrasse » ; dans le jardin : « 🌳 Modifier l'extérieur » (maison2.js) */
CTXP.push(()=>{if(JD.on||AREA!=='out'||inRoom||RIDE.on||FRIDE.on||SWIM.on)return [];/* v217 : remplacé par le petit bouton 🏠 */return []});
/* « Ranger l'objet » dehors (Actions) : seulement ceux à ma hauteur (terrasse ou jardin) */
{const _jn=jardNear;jardNear=function(r){const it=_jn.apply(this,arguments);if(!it)return it;const onT=typeof TERR!=='undefined'&&TERR.on;return !!it.tr===onT?it:null}}
if(typeof decoTop==='function'){const _dt=decoTop;decoTop=function(){_dt.apply(this,arguments);try{if(!DECO.on||!inRoom)return;const h=inRoom.h,R_=inRoom.room,fl=R_.fl||1;if(!SV.own.H.includes(h.type)||h.appt||h.shop)return;
  DTOP.insertAdjacentHTML('afterbegin',decoPlaceBar(h,'house'))}catch(e){console.warn('jardeco',e)}}}
if(typeof DTOP!=='undefined')DTOP.addEventListener('click',e=>{const b=e.target.closest('button[data-jgo]');if(!b||!DECO.on||!inRoom)return;e.stopPropagation();e.stopImmediatePropagation();const h=inRoom.h,m=b.dataset.jgo;if(m==='house')return;
  decoEnd();JD.h=h;JD.m=m==='terr'?'terr':'jard';exitHouse();jdGo(m)},true);
/* vérandas tracées déjà enregistrées (le jardin a été construit avant que ce fichier n'ajoute la véranda) */
setTimeout(()=>{Object.keys(SV.jard||{}).forEach(t=>{try{vBuild(t)}catch(e){console.warn('véranda',e)}})},0);
function jdMag(L,q){try{const V=vGet(JD.t),hr=vHouse(L),P=[];if(V)V.w.forEach(w=>{P.push([w[0],w[1]],[w[2],w[3]])});if(hr)P.push([hr[0],hr[2]],[hr[0],hr[3]],[hr[1],hr[2]],[hr[1],hr[3]]);
  let best=null,bd=.6;P.forEach(p=>{const d=Math.hypot(q.x-p[0],q.z-p[1]);if(d<bd){bd=d;best=[p[0],p[1]]}});return best}catch(e){return null}}
/* ===== BD15 (v215) : la véranda se rejoint comme une pièce : la porte maison ↔ véranda se voit aussi de l'intérieur, et on la passe en marchant
   (plus de bouton « Aller dans la véranda » ni « Entrer dans la maison »). vDoors(h) = portes du mur de la maison (véranda tracée + ancienne véranda VERS) :
   {c: point du mur (monde), o: point de sortie dehors, ry: regard dehors, lx,lz: point du mur sur le terrain, k: côté 0 ouest 1 est 2 arrière 3 avant, a: angle local}. ===== */
function vDoors(h){const out=[];if(!h||h.lot==null)return out;const O=VD[h.type],A=[-PI/2,PI/2,PI,0],N=[[-1,0],[1,0],[0,-1],[0,1]];
  const add=(L,lx,lz,k)=>{const n=N[k];out.push({c:L.W2(lx,lz),o:L.W2(lx+n[0]*1.15,lz+n[1]*1.15),ry:(L.ry||0)+A[k],lx,lz,k,a:A[k],L})};
  if(O)O.hdw.forEach(D=>{if(D.lx!=null)add(O.L,D.lx,D.lz,D.k)});
  if(typeof VERS!=='undefined')VERS.forEach(V=>{if(V.lot!==h.lot)return;const hr=vHouse(V.L);if(!hr)return;const k=V.lx>(hr[0]+hr[1])/2?1:0;add(V.L,k?hr[1]:hr[0],V.lz,k)});return out}
/* point de la porte dans la pièce du rez-de-chaussée (mêmes proportions que la maison vue de dehors) */
function vdIn(R,d){const hr=vHouse(d.L);if(!hr)return null;const fx=(d.lx-(hr[0]+hr[1])/2)/(hr[1]-hr[0]),fz=(d.lz-(hr[2]+hr[3])/2)/(hr[3]-hr[2]);
  const x=d.k<2?(d.k?R.w/2:-R.w/2):clamp(fx*R.w,-R.w/2+.7,R.w/2-.7),z=d.k<2?clamp(fz*R.d,-R.d/2+.7,R.d/2-.7):(d.k===3?R.d/2:-R.d/2),n=[[1,0],[-1,0],[0,1],[0,-1]][d.k];return {x,z,n,ry:d.a+PI}}
{const _br=buildRoom;buildRoom=function(h){const had=h.room,R=_br.apply(this,arguments);try{if(!had&&R&&h.lot!=null&&!R.round){R._vd=[];vDoors(h).forEach(d=>{const q=vdIn(R,d);if(!q)return;R._vd.push(Object.assign({},d,{ix:q.x,iz:q.z,n:q.n,iry:q.ry}));
    const ig=G(R.L[0],[q.x+q.n[0]*.06,0,q.z+q.n[1]*.06],[0,d.k<2?PI/2:0,0]);W(1.05,2.22,.06,PLAIN(0xffffff),ig,0,1.11,0,0,false);W(.95,2.15,.07,WOOD(0x8a5a3a),ig,0,1.1,0,0,false);
    [-1,1].forEach(sd=>W(.06,.06,.1,PLAIN(0xd8b84a),ig,.32,1.05,sd*.05,0,false))})}}catch(e){console.warn('porte véranda',e)}return R}}
const VDW={t:0};
VILLAGE.anim.push(()=>{const now=performance.now();if(now<VDW.t||(typeof FRIDE!=='undefined'&&FRIDE.on)||(typeof RIDE!=='undefined'&&RIDE.on)||(typeof DECO!=='undefined'&&DECO.on)||JD.on)return;const p=pl.position;
  if(inRoom){const R=inRoom.room,h=inRoom.h;if(!R||!R._vd||!R._vd.length||(typeof curLv==='function'&&curLv()!==0))return;const lx=p.x-R.base.x,lz=p.z-R.base.z;
    for(const d of R._vd){if(Math.hypot(lx-d.ix,lz-d.iz)<.62){VDW.t=now+1200;exitHouse();if(inRoom)return;pl.position.set(d.o.x,0,d.o.z);yaw=d.ry;cy=yaw+PI;camT.copy(pl.position);camT.y=1.15;
      if(pet)pet.root.position.set(d.o.x,0,d.o.z);if(verInH(h,pl.position))$('sub').textContent='La véranda';return}}return}
  if(AREA!=='out')return;const hs=VILLAGE.houses.filter(h=>h.lot!=null&&Math.hypot(p.x-h.door.x,p.z-h.door.z)<40);
  for(const h of hs){for(const d of vDoors(h)){if(Math.hypot(p.x-d.c.x,p.z-d.c.z)<.72){VDW.t=now+1200;enterHouse(h);if(!inRoom||inRoom.h!==h)return;const R=inRoom.room,v=(R._vd||[]).find(q=>q.k===d.k&&Math.abs(q.lx-d.lx)<.01&&Math.abs(q.lz-d.lz)<.01);
      if(v){pl.position.set(R.base.x+v.ix+v.n[0]*.95,0,R.base.z+v.iz+v.n[1]*.95);yaw=v.iry;cy=yaw+PI;camT.copy(pl.position);camT.y=1.15;if(pet)pet.root.position.set(pl.position.x+v.n[0]*.6,0,pl.position.z+v.n[1]*.6)}return}}}})
/* BD6 (v215) : barre des lieux commune à la décoration de la maison (DECO) et de l'extérieur (JD) */
function decoPlaceBar(h,cur){const lot=h.lot!=null,terr=lot&&typeof jardTerrY==='function'&&jardTerrY(h.type)!=null,b=(k,l)=>`<button data-jgo="${k}" aria-pressed="${cur===k}" style="${cur===k?'background:#9a5cff;color:#fff':''}">${l}</button>`;
  return b('house','🏠 Maison')+b('jard','🌳 Jardin')+(lot?b('ver','🪟 Véranda'):'')+(terr?b('terr','☀️ Terrasse'):'')+'<span style="width:100%;height:0"></span>'}
/* ===== v217 : arbre fruitier, balançoire, banc ajoutés à la VRAIE fin de FURN (jardeco.js est le dernier fichier qui ajoute des meubles).
   En v215-v216 ils avaient été insérés avant les plantes 3D et les piscines (et une erreur de virgule y laissait un trou) : tout ce qui suivait était décalé de 2
   (une piscine devenait une plante). Les numéros des sauvegardes d'avant v215 redeviennent justes ; une fois, les objets achetés en v215-v216 tout à la fin
   (numéros JARDX0 et JARDX0+1 d'alors = les 2 dernières piscines) sont renumérotés (-2). ===== */
const JARDX0=FURN.length;FURN.push(...JARDXL);
if(!SV.mig217){SV.mig217=1;try{const f=id=>id===JARDX0||id===JARDX0+1?id-2:id,fx=L=>(L||[]).forEach(it=>{if(it&&typeof it.id==='number')it.id=f(it.id)});
  Object.values(SV.houses||{}).forEach(h=>h&&fx(h.items));Object.values(SV.jard||{}).forEach(fx);
  if(SV.inv)[JARDX0,JARDX0+1].forEach(i=>{if(SV.inv[i]){SV.inv[i-2]=(SV.inv[i-2]||0)+SV.inv[i];delete SV.inv[i]}});save()}catch(e){console.warn('mig217',e)}}
/* BE7 (v218) : en v215-v216 le décalage était de 3 (pas 2) : la « Grande piscine » achetée alors (numéro JARDX0+2 d'aujourd'hui) était devenue un banc.
   Une fois : les bancs posés dans le jardin ou rangés avant cette version redeviennent des grandes piscines. */
if(!SV.mig218){SV.mig218=1;try{const B=JARDX0+2,P=JPOOL0+2;let n=0;Object.values(SV.jard||{}).forEach(L=>(L||[]).forEach(it=>{if(it&&it.id===B){it.id=P;n++}}));
  if(SV.inv&&SV.inv[B]){SV.inv[P]=(SV.inv[P]||0)+SV.inv[B];delete SV.inv[B];n++}if(n)save()}catch(e){console.warn('mig218',e)}}
/* ===== v217 : dehors chez soi (jardin, véranda, terrasse) : le même petit bouton rond 🏠 que dans la maison (au lieu de « Modifier l'extérieur »),
   qui ouvre le même menu : 🖌️ Décorer et travaux, 💰 Vendre, ✕ Fermer. ===== */
const JHB={open:false,k:''};
function jhbWhere(){return inRoom||JD.on||(typeof SWIM!=='undefined'&&SWIM.on)||RIDE.on||FRIDE.on?null:jdWhere()}
{const _u=updateHouseBar;updateHouseBar=function(){_u.apply(this,arguments);try{if(inRoom)return;const b=$('houseBar'),w=jhbWhere();if(!b)return;b.classList.remove('hbMini');b.style.left=b.style.top=b.style.right='';
  if(!w){b.hidden=true;return}const h=w.h;b.hidden=false;b.innerHTML='';
  if(!JHB.open){b.classList.add('hbMini');const o=document.createElement('button');o.textContent='🏠';o.title='Ma maison';o.setAttribute('aria-label','Ma maison : décorer et travaux');o.onclick=e=>{e.stopPropagation();JHB.open=true;updateHouseBar()};b.appendChild(o);if(typeof m2HbPlace==='function')m2HbPlace();return}
  const add=(t,c,fn)=>{const x=document.createElement('button');x.textContent=t;if(c)x.style.background=c;x.onclick=e=>{e.stopPropagation();JHB.open=false;fn()};b.appendChild(x)};
  /* BE6 (v218) : comme dans la maison, seulement Décorer et travaux / Vendre / Fermer (objets et véranda : dans Décorer et travaux) */
  add('🖌️ Décorer et travaux','#9a5cff',()=>{JD.pl=w.m;jdStart(h,w.m,'move')});
  if(typeof m2Sell==='function')add((h.lot!=null?'💰 Vendre maison et terrain':'💰 Vendre la maison')+(typeof m2Refund==='function'?' (+'+m2Refund(h)+' pts)':''),'#2f9a5a',()=>m2Sell(h));
  add('✕ Fermer','#7a7690',()=>updateHouseBar())}catch(e){console.warn('bouton maison dehors',e)}}}
{let nt=0;VILLAGE.anim.push(()=>{const now=performance.now();if(now<nt)return;nt=now+300;if(inRoom)return;const w=jhbWhere(),k=w?w.h.type+'|'+w.m:'';if(k!==JHB.k){JHB.k=k;JHB.open=false;updateHouseBar()}})}
/* ===== v218 (BF3, BF4) : tous les objets du jardin deviennent interactifs, avec une animation de Nova (dehors ET dans la maison) =====
   Règles ajoutées EN TÊTE de MUSE (meubles2.js) : avant la règle « Arbre → Admirer ». Transat = s'allonger. */
/* BF4 (v220) : allongé sur le transat, le dos suit le dossier relevé (la tête ne passe plus au travers) */
FARMPOSE.flounge=(p,t)=>{FARMPOSE.flie(p,t);body.rotation.x=-.72;body.position.set(0,.02,0);legs.forEach((l,i)=>{l.h.rotation.set(-.82,0,(i?1:-1)*.06);l.k.rotation.x=.12});arms.forEach(a=>{a.sh.rotation.set(-.15,0,a.s*-.3);a.e.rotation.set(-.3,0,0)});hg.rotation.set(.12,0,.08*Math.sin(t*.3));return 'blink'};
if(typeof BRUK!=='undefined')BRUK.flounge='sigh';
MUSE.unshift(
 [/^Transat/,'S’allonger','l','flounge','Ahh, on est bien au soleil ☀️',{y:.4,z:-.2}],
 [/^Salon de jardin/,'Prendre le goûter','s','fdrinkL','🍹 Un petit goûter au jardin !'],
 [/^Parasol/,'Se mettre à l’ombre','f','ffloor','😎 Bien au frais à l’ombre'],
 [/^Barbecue/,'Faire un barbecue','s','fcook',it=>{const v=it.g.localToWorld(new V3(0,1.1,0));for(let i=0;i<24;i++)setTimeout(()=>PA.emit(v.x+rnd(-.2,.2),v.y,v.z+rnd(-.2,.2),rnd(-.1,.1),.7,rnd(-.1,.1),{c:0xb8b8c0,s:.09,life:1.2,h:0}),i*110);setTimeout(()=>toast('🌭 Ça grille… Miam, c’est prêt !'),2500)}],
 [/^Nain de jardin/,'Caresser le bonnet du nain','s','fpet',it=>{mFx(it,0xe2384a,14);toast('Le nain te fait un clin d’œil 😉')}],
 [/^(Brouette de fleurs|Bac à fleurs)/,'Arroser les fleurs','s','fwater',it=>{const v=it.g.localToWorld(new V3(0,.9,.3));for(let i=0;i<16;i++)setTimeout(()=>PA.emit(v.x,v.y,v.z,rnd(-.1,.1),-.5,rnd(-.1,.1),{c:0x7ac8ff,s:.05,life:.6,h:0}),i*80);toast('💧 Les fleurs te disent merci !')}],
 [/^Cabane à oiseaux/,'Donner des graines aux oiseaux','s','ffeed',it=>{mFx(it,0xffd08a,18);toast('🐦 Cui-cui ! Les oiseaux se régalent.')}],
 [/^Arbre fruitier/,'Cueillir un fruit','s','fpick',()=>{if(MCD('arbreF',120))EFF.saut=Math.max(EFF.saut||0,performance.now()/1000)+10;toast('🍎 Une belle pomme ! Croquante : super saut 10 s.')}]);
/* trampoline, lit, hamac, cheval à bascule posés DEHORS (plan.js ne s'en occupe que dans la maison) */
CTXP.push(()=>{if(inRoom||AREA!=='out'||FRIDE.on||RIDE.on||aiming||(typeof JARD==='undefined')||JARD.jpl||typeof jardNear!=='function')return [];const it=jardNear(1.6);if(!it||typeof FUSE==='undefined')return [];
  const u=FUSE.find(f=>f[0].test(FURN[it.id][0]));if(!u||u[1]==='fseat')return [];const kind=u[1],fd=furnTop(it.id),g=it.g,by=g.position.y;
  const y=kind==='flie'?(fd.h<.9?fd.h:.58):kind==='ftramp'?Math.min(fd.h,.6):kind==='frock'?Math.min(fd.h*.55,.6):kind==='fbath'?.25:kind==='fshower'?.05:.5;
  return [{label:u[2],prio:5,fn:()=>{const st=g.localToWorld(new V3(0,0,Math.max(fd.d/2+.45,.8)));seatBegin(kind,()=>g.localToWorld(new V3(0,y,0)),()=>yawOf(g),{x:st.x,y:by,z:st.z},kind==='flie'?'Se lever':'Arrêter')}}]});
/* lanterne de jardin : allumer / éteindre */
CTXP.push(()=>{if(inRoom||AREA!=='out'||FRIDE.on||typeof jardNear!=='function'||(typeof JARD!=='undefined'&&JARD.jpl))return [];const it=jardNear(1.6);if(!it||!/^Lanterne/.test(FURN[it.id][0]))return [];const off=!!it.g.userData.off;
  return [{label:off?'💡 Allumer la lanterne':'🌙 Éteindre la lanterne',prio:5,fn:()=>{it.g.userData.off=!off;it.g.traverse(o=>{if(o.isMesh&&o.material&&o.material.isMeshBasicMaterial&&o.geometry&&o.geometry.type==='SphereGeometry')o.visible=off})}}]});
/* BF3 : carré potager posé DANS la maison : planter, arroser, récolter comme au jardin (clé « i:<maison>:<étage> ») */
function jpIn(it){if(!it._jp)it._jp={t:'i:'+inRoom.h.type+':'+it.lv,x:it.x,z:it.z,g:it.g};it._jp.g=it.g;return it._jp}
VILLAGE.anim.push(()=>{if(!inRoom||!SV.own.H.includes(inRoom.h.type))return;const n=performance.now();if(n<(jpIn.nt||0))return;jpIn.nt=n+500;inRoom.room.items.forEach(it=>{if(it.id===JPOT0)try{jpDraw(jpIn(it))}catch(e){}})});
CTXP.push(()=>{if(!inRoom||FRIDE.on||aiming||(typeof place!=='undefined'&&place)||!SV.own.H.includes(inRoom.h.type))return [];const lv=curLv();let it=null,bd=1.6;
  inRoom.room.items.forEach(i=>{if(i.id!==JPOT0||i.lv!==lv)return;const d=itDist(i,pl.position.x,pl.position.z);if(d<bd){bd=d;it=i}});if(!it)return [];const P=jpIn(it),k=jpKey(P),s=SV.jpot[k],wp=it.g.getWorldPosition(new V3());
  if(!s)return [{label:'🌱 Planter dans le carré potager',prio:6,fn:()=>{const L_=CROPS.map((c,i)=>i).filter(i=>(SV.seeds[i]||0)>0);if(!L_.length){toast('Tu n’as pas de graines : achète-en chez le marchand de graines du potager');return}
    m2Open('Que veux-tu planter ?','<p>Choisis une de tes graines :</p>'+L_.map(i=>`<button data-c="${i}" style="display:block;width:100%;margin:0 0 6px">${esc(CROPS[i][0])} · ${SV.seeds[i]} graine${SV.seeds[i]>1?'s':''}</button>`).join(''),d=>{if(d.c==null)return;const c=+d.c;if(!(SV.seeds[c]>0))return;SV.seeds[c]--;SV.jpot[k]={c,t:Date.now()};save();m2Close();P.jpk=null;jpDraw(P);toast(CROPS[c][0]+' planté ! Reviens quand ça a poussé.')})}}];
  const p=jpProg(s),c=CROPS[s.c];if(p<1)return [{label:`💧 Arroser · ${c?c[0]:'Plant'} (${Math.round(p*100)} %)`,prio:6,fn:()=>{const st=it.g.localToWorld(new V3(0,0,1.1));seatBegin('fwater',()=>{const q=it.g.localToWorld(new V3(0,0,.95));q.y=wp.y;return q},()=>yawOf(it.g)+PI,{x:st.x,y:wp.y,z:st.z},'Arrêter');PN.burst(wp.x,wp.y+.8,wp.z,20,1.2,{c:0x4ab8ea,s:.06,life:.6,g:6});toast('Tu arroses le carré potager')}}];
  return [{label:`🧺 Récolter · ${c[0]}`,prio:7,fn:()=>{delete SV.jpot[k];const pts=Math.max(2,Math.round(c[6]*.25));addPts(pts);if(typeof bagAdd==='function')bagAdd(c[0],2);save();P.jpk=null;jpDraw(P);PA.burst(wp.x,wp.y+.8,wp.z,24,1.4,{c:()=>hueC(Math.random()),s:.07,life:.7,h:1});toast(c[0]+' récolté !')}}]});
/* BF5 : en entrant chez soi (par la porte), la petite fenêtre « fermer à clé ? » (comme en sortant) */
{const _eh=enterHouse;enterHouse=function(h){const was=inRoom,terr=typeof TERR!=='undefined'&&TERR.on,vd=performance.now()<VDW.t,deco=(typeof JD!=='undefined'&&JD.on)||(typeof DECO!=='undefined'&&DECO.on);const r=_eh.apply(this,arguments);
  try{if(!was&&!terr&&!vd&&!deco&&h&&!h.shop&&inRoom&&inRoom.h===h&&SV.own.H.includes(h.type)&&performance.now()>15000&&typeof m2LockAsk==='function')setTimeout(()=>{if(inRoom&&inRoom.h===h&&!(typeof DECO!=='undefined'&&DECO.on))m2LockAsk(h)},500)}catch(e){}return r}}
/* BF6 (v218) : couleur des canapés, fauteuils, poufs, lits : c'est le TISSU qui prend la couleur (tous les coussins, avec leurs nuances),
   au lieu de la seule plus grande pièce (avant : coussins et plaid gardaient leur couleur, ou le bois du lit changeait). */
{const _fc=furnColor,SOFT=/^(Canapé|Fauteuil|Pouf|Banquette|Méridienne|Lit|Lits)/;
 furnColor=function(it,c){if(!it||!it.g||c==null||!FURN[it.id]||!SOFT.test(FURN[it.id][0]))return _fc.apply(this,arguments);
  _fc(it,null);const fab=typeof TEX!=='undefined'&&TEX.fabric,L=[],W=new Map();
  it.g.traverse(o=>{if(!o.isMesh||o.userData.ol||!o.material||o.material.isMeshBasicMaterial||!o.material.color||o.material.map!==fab)return;L.push(o);if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();const r=o.geometry.boundingSphere.radius;W.set(o.material,(W.get(o.material)||0)+r*r)});
  if(!L.length)return _fc.apply(this,arguments);let ref=null,bw=-1;W.forEach((w,m)=>{if(w>bw){bw=w;ref=m}});const hr={},ho={};ref.color.getHSL(hr);it.c=c;it.orig=[];const mm=new Map();
  L.forEach(o=>{const om=o.material;let m=mm.get(om);if(!m){m=om.clone();om.color.getHSL(ho);m.color.set(c).offsetHSL(0,0,clamp(ho.l-hr.l,-.22,.22));mm.set(om,m)}it.orig.push([o,om]);o.material=m})}}
