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
  {const m=new THREE.Mesh(new THREE.BoxGeometry(w-.3,.04,d-.3),tl);m.position.y=.03;g.add(m)}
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
  L_.forEach(d=>{if(!FURN[d.id])return;if(d.tr&&ty==null)return;const y=d.tr?ty:(typeof outH==='function'?outH(d.x,d.z):0);const g=G(S,[d.x,y,d.z],[0,(d.r||0)*PI/2,0]);try{FURN[d.id][3](g)}catch(e){return}g.updateMatrixWorld(true);
    const bb=new THREE.Box3().setFromObject(g),it={id:d.id,x:d.x,z:d.z,r:d.r||0,g,col:null,t,tr:d.tr?1:0,cols:[]};
    if(g.userData.pool){/* piscine : pas d'obstacle (on entre dans l'eau en marchant), zone de nage */const [w,dd,board]=g.userData.pool,a=it.r*PI/2,c_=Math.abs(Math.cos(a)),s_=Math.abs(Math.sin(a)),hw=(w*c_+dd*s_)/2-.2,hd=(w*s_+dd*c_)/2-.2;
      const bv=g.localToWorld(new V3(0,0,board?-dd/2-.2:0));GPOOLS.push({jard:t,x0:d.x-hw,x1:d.x+hw,z0:d.z-hd,z1:d.z+hd,y:y+.5,board:board?bv:new V3(1e6,0,1e6),c:new V3(d.x,y,d.z)})}
    else if(!d.tr){itColsSet(it,'out');it.cols.forEach(o=>{delete o.lv;o.ht=bb.max.y-y})}
    if(d.c!=null)try{furnColor(it,d.c)}catch(e){}J.items.push(it)})};
jardSave=function(t){const J=JARD.g[t];SV.jard[t]=J?J.items.map(i=>Object.assign({id:i.id,x:+i.x.toFixed(2),z:+i.z.toFixed(2),r:i.r},i.c!=null?{c:i.c}:{},i.tr?{tr:1}:{})):[];if(!SV.jard[t].length)delete SV.jard[t];save()};
/* terrain reconstruit (le sien ou celui d'un copain) : la terrasse aussi */
{const _lb=lotBuild_;lotBuild_=function(L){const r=_lb.apply(this,arguments);try{if(JARD.g[L.type]||(SV.jard&&SV.jard[L.type])||(typeof HREM!=='undefined'&&HREM[L.type]))setTimeout(()=>jardBuild(L.type),0)}catch(e){}return r}}
jardAll();

/* ---------- mode « décorer dehors » en vue du dessus ---------- */
const JD={on:false,h:null,t:null,m:'jard',c:new V3(),y0:0,ext:10,zoom:1,cx:0,cz:0,sel:null,drag:null,pan:null,box:null,fc:null,cd0:3.3,yaw:0};
{const st=document.createElement('style');st.textContent=`#jdTop,#jdBot{position:absolute;left:50%;transform:translateX(-50%);z-index:40;background:rgba(255,255,255,.94);border-radius:16px;box-shadow:0 4px 18px rgba(40,20,80,.25);font:600 14px system-ui,sans-serif;color:#3a2f55;max-width:calc(100vw - 16px);box-sizing:border-box}
#jdTop{top:8px;display:flex;align-items:center;gap:6px;padding:6px 8px;flex-wrap:wrap;justify-content:center}#jdBot{bottom:8px;padding:8px;max-height:44vh;overflow:auto;width:min(620px,calc(100vw - 16px))}
#jdTop button,#jdBot button{border:0;border-radius:12px;padding:8px 11px;background:#efe9ff;color:#3a2f55;font:inherit;cursor:pointer}#jdTop .ok{background:#2f9a5a;color:#fff}#jdBot .red{background:#e05a5a;color:#fff}
#jdBot .dRow{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:4px 0}#jdBot p{margin:2px 4px 6px;font-weight:500;font-size:13px}`;document.head.appendChild(st)}
const JDT=document.createElement('div');JDT.id='jdTop';JDT.hidden=true;stage.appendChild(JDT);
const JDB=document.createElement('div');JDB.id='jdBot';JDB.hidden=true;stage.appendChild(JDB);
function jdItems(){const J=JARD.g[JD.t];return J?J.items.filter(i=>!!i.tr===(JD.m==='terr')):[]}
/* l'objet (boîte au sol) est-il bien dans le jardin / sur la terrasse, sans toucher la maison ? */
function jdOk(it){it.g.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(it.g),hx=(bb.max.x-bb.min.x)/2,hz=(bb.max.z-bb.min.z)/2,cx=(bb.min.x+bb.max.x)/2,cz=(bb.min.z+bb.max.z)/2;
  if(JD.m==='terr'){const q=m2Roof(JD.h);if(!q)return false;return [[-1,-1],[1,-1],[-1,1],[1,1]].every(([a,b])=>{const l=q.g.worldToLocal(new V3(cx+a*hx,q.y,cz+b*hz));return Math.abs(l.x)<q.w/2-.25&&Math.abs(l.z)<q.d/2-.25&&!(l.x<-q.w/2+1.5&&l.z<-q.d/2+1.5)/* trappe */})}
  const inG=[[-1,-1],[1,-1],[-1,1],[1,1]].every(([a,b])=>jardAt(cx+a*hx,cz+b*hz)===JD.h);if(!inG)return false;
  const mine=new Set(it.cols||[]);return !COL.some(o=>!mine.has(o)&&o.area==='out'&&o.t==='b'&&o.c===1&&Math.abs(cx-o.x)<hx+o.hx-.05&&Math.abs(cz-o.z)<hz+o.hz-.05&&!((JARD.g[JD.t]||{items:[]}).items).some(i=>i!==it&&(i.cols||[]).includes(o)))&&!m2Blocked(cx,cz,'out',undefined,0)}
function jdRegion(){const h=JD.h;if(JD.m==='terr'){const q=m2Roof(h);JD.c.copy(q.g.localToWorld(new V3(0,0,0)));JD.y0=q.y;JD.ext=Math.max(q.w,q.d)/2+1.5;return}
  if(h.lot!=null&&typeof LOTS!=='undefined'){const L=LOTS.list[h.lot];JD.c.copy(L.P.localToWorld(new V3(0,0,0)));JD.ext=Math.max(L.lw,L.ld)/2+1;JD.yaw=L.ry}else{JD.c.set(h.door.x+Math.sin(h.doorRot)*3,0,h.door.z+Math.cos(h.doorRot)*3);JD.ext=10;JD.yaw=h.doorRot}
  JD.y0=typeof outH==='function'?outH(JD.c.x,JD.c.z):0}
function jdStart(h,m){if(!h||!SV.own.H.includes(h.type)){toast('Seulement chez toi');return}if(m==='terr'&&!jardTerrY(h.type)){toast('Pas de terrasse sur ce toit');return}
  if(typeof DECO!=='undefined'&&DECO.on)decoEnd();if(typeof cancelPlace==='function')cancelPlace();if(JARD.jpl)jardCancel();
  JD.h=h;JD.t=h.type;JD.m=m;JD.sel=null;JD.cx=0;JD.cz=0;JD.zoom=1;if(m==='terr')JD.yaw=(LOTS.list[h.lot]||{}).ry||0;jdRegion();
  if(!JD.on){JD.on=true;JD.fc=FAIRCAM;JD.cd0=cd;FAIRLOCK=true;act=null;document.body.classList.add('decoOn');
    const cam=dt=>{const asp=Math.max(.45,Math.min(1.6,C.aspect)),dist=clamp(JD.ext*2.1*(asp<1?1.2/asp:1)*JD.zoom,4,90),k=1-Math.exp(-dt*10),tilt=1.2;
      const tx=JD.c.x+JD.cx,tz=JD.c.z+JD.cz,ch=Math.cos(tilt)*dist,tg=new V3(tx,JD.y0,tz),ps=new V3(tx+Math.sin(JD.yaw)*ch,JD.y0+Math.sin(tilt)*dist,tz+Math.cos(JD.yaw)*ch);
      if(!JD.p0){JD.p0=C.position.clone();JD.t0=camT.clone()}JD.p0.lerp(ps,k);JD.t0.lerp(tg,k);C.position.copy(JD.p0);camT.copy(JD.t0);C.lookAt(JD.t0)};cam.fov=()=>48;FAIRCAM=cam}
  jdUI();toast(m==='terr'?'☀️ Terrasse : touche et glisse les objets. « ✔ Terminé » pour revenir.':'🌳 Jardin : touche et glisse les objets. « ✔ Terminé » pour revenir.')}
function jdEnd(){if(!JD.on)return;JD.on=false;jdSel(null);JD.drag=null;JD.pan=null;FAIRCAM=JD.fc||null;FAIRLOCK=false;cd=JD.cd0;JD.p0=null;document.body.classList.remove('decoOn');JDT.hidden=true;JDB.hidden=true;camT.copy(pl.position);camT.y+=1.15}
function jdSel(it){JD.sel=it;if(JD.box){freeObj(JD.box);JD.box=null}if(it){const b=new THREE.Box3().setFromObject(it.g);JD.box=new THREE.Box3Helper(b,0xffc23a);JD.box.renderOrder=9;S.add(JD.box)}}
function jdBoxUpd(ok){if(!JD.box||!JD.sel)return;JD.box.box.setFromObject(JD.sel.g);JD.box.material.color.set(ok===false?0xe05a5a:0xffc23a)}
function jdUI(){const h=JD.h,lot=h.lot!=null,terr=lot&&jardTerrY(h.type)!=null;
  JDT.innerHTML=`<button data-j="house">🏠 Maison</button>`+(JD.m==='terr'?`<b>☀️ Terrasse</b>`+`<button data-j="jard">⬇ Jardin</button>`:`<b>🌳 Jardin</b>`+(terr?`<button data-j="terr">⬆ Terrasse</button>`:''))
    +`<button data-j="zi">＋</button><button data-j="zo">－</button><button data-j="add">＋ Objet</button><button class="ok" data-j="end">✔ Terminé</button>`;JDT.hidden=false;
  const s=JD.sel;if(JD.add){const L_=[];FURN.forEach((f,i)=>{const n=CHEAT()?1:(SV.inv[i]||0);if(n>0)L_.push([f[1]==='Jardin'?0:1,f[0],i,n])});L_.sort((a,b)=>a[0]-b[0]||a[1].localeCompare(b[1]));
    JDB.innerHTML=`<p>Tes objets (achète-en au catalogue, catégorie <b>Jardin</b>) :</p><div class="dRow">${L_.length?L_.map(([,n,i,c])=>`<button data-put="${i}">${esc(n)}${CHEAT()?'':' ×'+c}</button>`).join(''):'<i>Aucun objet dans ton sac d’objets.</i>'}</div><div class="dRow"><button data-j="noadd">Fermer</button></div>`}
  else if(s)JDB.innerHTML=`<p><b>${esc(FURN[s.id][0])}</b> : glisse-le avec le doigt.</p><div class="dRow"><button data-j="rot">↻ Tourner</button>${jIsPool(s.id)?'':'<button data-j="col">🎨 Couleur</button>'}<button class="red" data-j="away">📦 Ranger</button><button data-j="desel">OK</button></div>`;
  else JDB.innerHTML=`<p>Touche un objet pour le déplacer, le tourner ou le ranger. Glisse ailleurs pour bouger la vue.${JD.m==='jard'?' Les piscines (3 tailles) sont dans la catégorie Jardin du catalogue.':''}</p>`;JDB.hidden=false}
const JRAY=new THREE.Raycaster(),JNDC=new THREE.Vector2();
function jdRay(e){const r=R.domElement.getBoundingClientRect();JNDC.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);C.updateMatrixWorld();JRAY.setFromCamera(JNDC,C);return JRAY}
function jdPt(e){const p=new V3();return jdRay(e).ray.intersectPlane(new THREE.Plane(new V3(0,1,0),-JD.y0),p)?p:null}
function jdHit(e){const L_=jdItems();if(!L_.length)return null;const hs=jdRay(e).intersectObjects(L_.map(i=>i.g),true);for(const x of hs){let o=x.object;if(o.isLineSegments)continue;while(o&&!L_.some(i=>i.g===o))o=o.parent;if(o)return L_.find(i=>i.g===o)}return null}
function jdPlace(it,x,z){it.g.position.x=x;it.g.position.z=z;if(!it.tr&&typeof outH==='function')it.g.position.y=outH(x,z)}
function jdCommit(it){it.x=it.g.position.x;it.z=it.g.position.z;jardSave(JD.t);const id=it.id,x=it.x,z=it.z;jardBuild(JD.t);const n=jdItems().find(i=>i.id===id&&Math.abs(i.x-x)<.01&&Math.abs(i.z-z)<.01);jdSel(n||null);jdUI()}
['pointerdown','pointermove','pointerup','pointercancel','click','dblclick','contextmenu'].forEach(ty=>addEventListener(ty,e=>{if(!JD.on||e.target!==R.domElement)return;e.stopPropagation();e.preventDefault();
  if(ty==='pointerdown'){try{R.domElement.setPointerCapture(e.pointerId)}catch(_){}const it=jdHit(e),p=jdPt(e);
    if(it&&p){if(JD.sel!==it){jdSel(it);JD.add=false;jdUI()}JD.drag={it,ox:it.g.position.x-p.x,oz:it.g.position.z-p.z,x0:it.g.position.x,z0:it.g.position.z,mv:false}}
    else JD.pan={x:e.clientX,y:e.clientY,cx:JD.cx,cz:JD.cz,mv:false}}
  else if(ty==='pointermove'){if(JD.drag){const p=jdPt(e);if(!p)return;const d=JD.drag;jdPlace(d.it,p.x+d.ox,p.z+d.oz);d.mv=true;jdBoxUpd(jdOk(d.it))}
    else if(JD.pan){const r=R.domElement.getBoundingClientRect(),k=JD.ext*2.2*JD.zoom/Math.max(r.width,r.height),dx=(e.clientX-JD.pan.x)*k,dz=(e.clientY-JD.pan.y)*k,c=Math.cos(JD.yaw),s=Math.sin(JD.yaw);
      if(Math.abs(dx)+Math.abs(dz)>.2)JD.pan.mv=true;JD.cx=clamp(JD.pan.cx-dx*c-dz*s,-JD.ext,JD.ext);JD.cz=clamp(JD.pan.cz+dx*s-dz*c,-JD.ext,JD.ext)}}
  else if(ty==='pointerup'||ty==='pointercancel'){if(JD.drag){const d=JD.drag;JD.drag=null;if(d.mv){if(jdOk(d.it))jdCommit(d.it);else{jdPlace(d.it,d.x0,d.z0);jdBoxUpd(true);toast(JD.m==='terr'?'Reste sur la terrasse':'Reste dans ton jardin, sans toucher la maison')}}}
    else if(JD.pan){if(!JD.pan.mv&&JD.sel){jdSel(null);jdUI()}JD.pan=null}}},{capture:true,passive:false}));
addEventListener('wheel',e=>{if(!JD.on||e.target!==R.domElement)return;e.stopPropagation();e.preventDefault();JD.zoom=clamp(JD.zoom*(e.deltaY>0?1.12:.89),.35,2)},{capture:true,passive:false});
addEventListener('keydown',e=>{if(!JD.on)return;if(e.key==='Escape'){e.stopPropagation();if(JD.sel){jdSel(null);jdUI()}else jdEnd()}},true);
function jdAdd(id){if(!CHEAT()&&!(SV.inv[id]>0)){toast('Tu n’en as plus');return}const L_=SV.jard[JD.t]||(SV.jard[JD.t]=[]);
  const ty=JD.m==='terr'?JD.y0:0,g=G(S,[0,ty,0]);FURN[id][3](g);const it={id,g,r:0,tr:JD.m==='terr'?1:0,cols:[]};let ok=false;
  for(let k=0;k<60&&!ok;k++){const a=k*2.4,rr=k?.6+k*.25:0;jdPlace(it,JD.c.x+JD.cx+Math.cos(a)*rr,JD.c.z+JD.cz+Math.sin(a)*rr);ok=jdOk(it)}
  const x=it.g.position.x,z=it.g.position.z;freeObj(g);if(!ok){toast('Pas assez de place ici : déplace la vue vers un endroit libre');return}
  if(!CHEAT())SV.inv[id]=Math.max(0,(SV.inv[id]||0)-1);L_.push(Object.assign({id,x:+x.toFixed(2),z:+z.toFixed(2),r:0},it.tr?{tr:1}:{}));save();jardBuild(JD.t);JD.add=false;
  const n=jdItems().find(i=>i.id===id&&Math.abs(i.x-x)<.02&&Math.abs(i.z-z)<.02);jdSel(n||null);jdUI();PA.burst(x,ty+.6,z,20,1.2,{c:()=>hueC(Math.random()),s:.07,life:.7,h:1})}
function jdGo(m){const h=JD.h;if(m==='house'){jdEnd();enterHouse(h);if(inRoom&&inRoom.h===h&&typeof decoStart==='function'){decoStart('move');if(JD.m==='terr'){DECO.lv=(h.room.fl||1)-1;decoTop();decoBot()}}return}
  if(m==='terr'){/* aller sur la terrasse (comme l'échelle) */const q=m2Roof(h);if(!q)return;const v=q.g.localToWorld(new V3(-q.w/2+1.7,0,-q.d/2+.9));pl.position.set(v.x,q.y+.02,v.z);vy=0;TERR.on=true;TERR.h=h;TERR.q=q;FLY.roof=true;FLY.rh=q.y;FLY.rx=1e9;$('sub').textContent='Terrasse du toit'}
  else{if(typeof TERR!=='undefined')TERR.on=false;if(pl.position.y>.6)pl.position.set(h.door.x+Math.sin(h.doorRot)*1.5,0,h.door.z+Math.cos(h.doorRot)*1.5);vy=0}
  jdStart(h,m)}
JDT.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!JD.on)return;e.stopPropagation();const j=b.dataset.j;
  if(j==='end')jdEnd();else if(j==='zi')JD.zoom=clamp(JD.zoom*.8,.35,2);else if(j==='zo')JD.zoom=clamp(JD.zoom*1.25,.35,2);else if(j==='add'){JD.add=true;jdSel(null);jdUI()}
  else if(j==='house'||j==='terr'||j==='jard')jdGo(j)});
JDB.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!JD.on)return;e.stopPropagation();const j=b.dataset.j,it=JD.sel;
  if(b.dataset.put){jdAdd(+b.dataset.put);return}if(j==='noadd'){JD.add=false;jdUI();return}if(j==='desel'){jdSel(null);jdUI();return}if(!it)return;
  if(j==='rot'){const r0=it.r;it.r=jIsPool(it.id)?((Math.round(it.r)+1)%4):((Math.round(it.r*3)+1)%12)/3;it.g.rotation.y=it.r*PI/2;if(!jdOk(it)){it.r=r0;it.g.rotation.y=r0*PI/2;toast('Pas la place de le tourner ici');return}jdCommit(it)}
  else if(j==='away'){const J=JARD.g[JD.t];J.items.splice(J.items.indexOf(it),1);if(!CHEAT())SV.inv[it.id]=(SV.inv[it.id]||0)+1;jdSel(null);jardSave(JD.t);jardBuild(JD.t);jdUI();toast(FURN[it.id][0]+' rangé dans tes objets')}
  else if(j==='col'&&typeof cpOpen==='function'){const c0=it.c;cpOpen({title:'Couleur : '+FURN[it.id][0],hex:c0==null?null:c0,reset:()=>{furnColor(it,null)},onChange:c=>furnColor(it,c),onEnd:c=>{furnColor(it,c);jardSave(JD.t)},onCancel:()=>furnColor(it,c0==null?null:c0)})}});
/* pas de question « fermer à clé ? » pendant qu'on décore dehors */
if(typeof m2LockAsk==='function'){const _la=m2LockAsk;m2LockAsk=function(){if(JD.on)return;return _la.apply(this,arguments)}}
/* entrées : dans le jardin / sur la terrasse (Actions), et depuis 🏠 → Décorer (⬇ au rez-de-chaussée = jardin, ⬆ au dernier étage = terrasse) */
CTXP.push(()=>{if(JD.on||AREA!=='out'||inRoom||RIDE.on||FRIDE.on||SWIM.on)return [];if(typeof TERR!=='undefined'&&TERR.on&&TERR.h&&SV.own.H.includes(TERR.h.type))return [{label:'☀️ Décorer la terrasse',prio:1,fn:()=>jdStart(TERR.h,'terr')}];
  const h=jardAt(pl.position.x,pl.position.z);return h&&pl.position.y<groundNow+.3?[{label:'🌳 Décorer le jardin',prio:1,fn:()=>jdStart(h,'jard')}]:[]});
if(typeof decoTop==='function'){const _dt=decoTop;decoTop=function(){_dt.apply(this,arguments);try{if(!DECO.on||!inRoom)return;const h=inRoom.h,R_=inRoom.room,fl=R_.fl||1;if(!SV.own.H.includes(h.type)||h.appt||h.shop)return;
  const up=DTOP.querySelector('[data-lv="1"]'),dn=DTOP.querySelector('[data-lv="-1"]');
  if(DECO.lv===fl-1&&jardTerrY(h.type)!=null){const b=document.createElement('button');b.dataset.jgo='terr';b.textContent='⬆ ☀️ Terrasse';if(up)up.replaceWith(b);else DTOP.insertBefore(b,DTOP.querySelector('[data-tool]'))}
  if(DECO.lv===0){const b=document.createElement('button');b.dataset.jgo='jard';b.textContent='⬇ 🌳 Jardin';if(dn)dn.replaceWith(b);else DTOP.insertBefore(b,DTOP.firstChild)}}catch(e){console.warn('jardeco',e)}}}
if(typeof DTOP!=='undefined')DTOP.addEventListener('click',e=>{const b=e.target.closest('button[data-jgo]');if(!b||!DECO.on||!inRoom)return;e.stopPropagation();e.stopImmediatePropagation();const h=inRoom.h,m=b.dataset.jgo;
  decoEnd();JD.h=h;if(m==='terr'){exitHouse();jdGo('terr')}else{exitHouse();jdGo('jard')}},true);
