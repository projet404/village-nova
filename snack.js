'use strict';
/* ===== à emporter : glaces, churros, barbe à papa, boissons chaudes, canettes ; poubelles, déchets, basket-poubelle ===== */
const SNK={held:null,bins:[],litter:[],aim:null,last:0};
const SNACKS={
 glace:{n:'Glace',p:15,bites:4,verb:'Manger',fx:'saut',empty:'cornet'},
 churros:{n:'Churros',p:12,bites:3,verb:'Manger',fx:'vitesse',empty:'sachet'},
 barbe:{n:'Barbe à papa',p:12,bites:4,verb:'Manger',fx:'vol',empty:'baton'},
 cafe:{n:'Café',p:10,bites:3,verb:'Boire',fx:'vitesse',empty:'gobelet'},
 the:{n:'Thé',p:10,bites:3,verb:'Boire',fx:'mini',empty:'gobelet'},
 choco:{n:'Chocolat chaud',p:14,bites:3,verb:'Boire',fx:'geant',empty:'gobelet'},
 soda:{n:'Canette de limonade',p:8,bites:3,verb:'Boire',fx:'pet',empty:'canette'},
 jus:{n:'Canette de jus de pomme',p:8,bites:3,verb:'Boire',fx:'saut',empty:'canette'}};
/* ---------- meshes held in the right hand ---------- */
function snackMesh(k,empty){const g=G(null);
  if(k==='glace'||(empty&&k==='cornet')){FM(new THREE.ConeGeometry(.04,.13,10),PLAIN(0xd8a060),g,[0,-.02,0],[PI,0,0],.002);if(!empty){FM(SPH(.045,10,8),PLAIN(0xff9ac8),g,[0,.06,0],null,.002);FM(SPH(.04,10,8),PLAIN(0xfff6ea),g,[0,.11,0],null,.002)}}
  else if(k==='churros'||k==='sachet'){FM(rbox(.08,.1,.04,.01,1),PLAIN(0xfff6ea),g,[0,0,0],null,.002);if(!empty)for(let i=0;i<3;i++)FM(CYL(.012,.012,.18,6),PLAIN(0xd8963a),g,[-.02+i*.02,.08,0],[0,0,(i-1)*.15],.001)}
  else if(k==='barbe'||k==='baton'){FM(CYL(.006,.006,.26,5),PLAIN(0xfff6ea),g,[0,.04,0],null,0);if(!empty)FM(SPH(.08,12,10),PLAIN(0xff9ad8),g,[0,.18,0],null,.002)}
  else if(k==='soda'||k==='jus'||k==='canette'){const c=k==='jus'?0x5ac05a:k==='soda'?0xffd23a:0xb0b8c8;FM(CYL(.03,.03,.1,12),SHINY(c),g,[0,.03,0],null,.002);FM(CYL(.026,.03,.01,12),SHINY(0xd8dde6),g,[0,.085,0],null,0)}
  else{const c={cafe:0xfff6ea,the:0xe8f4e0,choco:0xffe0d0}[k]||0xfff6ea;FM(CYL(.035,.028,.1,12),PLAIN(c),g,[0,.03,0],null,.002);FM(CYL(.037,.037,.015,12),PLAIN(0x6b4a34),g,[0,.085,0],null,0);FM(CYL(.036,.034,.03,12),PLAIN(0xb5814f),g,[0,.03,0],null,0);
    if(!empty)VILLAGE.anim.push(t=>{if(g.parent&&Math.random()<.05){const v=new V3();g.getWorldPosition(v);PN.emit(v.x,v.y+.12,v.z,0,.25,0,{c:0xffffff,s:.06,life:1,gr:1.5})}})}
  return g}
function holdSnack(k,empty){dropHeld(true);const m=snackMesh(k,empty);ARM_R.hd.add(m);m.position.set(0,-.07,.03);SNK.held={k,empty:!!empty,left:empty?0:SNACKS[k].bites,m};snackUI()}
function dropHeld(silent){if(!SNK.held)return;const m=SNK.held.m;if(m.parent)m.parent.remove(m);SNK.held=null;snackUI()}
const emptyKind=k=>SNACKS[k]?SNACKS[k].empty:k;
/* ---------- buttons ---------- */
{const d=document.createElement('div');d.id='snkActs';d.hidden=true;d.innerHTML='<button class="rb" id="snkUse"></button><button class="rb" id="snkThrow">Jeter</button><button class="rb ctx" id="snkShoot" hidden>Basket !</button>';$('stage').appendChild(d);
 const st=document.createElement('style');st.textContent='#snkActs{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 20px);display:flex;gap:8px}#snkActs .rb{height:46px;font-size:14px}.stage:has(#fairHud:not([hidden])) #snkActs,.stage:has(#gameHud:not([hidden])) #snkActs{display:none}@media(max-width:600px){#snkActs{bottom:calc(env(safe-area-inset-bottom,0px) + 150px)}}'
 +'#snkMenu{position:absolute;inset:0;display:grid;place-items:center;background:rgba(31,26,43,.35);z-index:55;padding:16px}#snkMenu[hidden]{display:none!important}#snkMenu .in{background:#fff;border-radius:22px;padding:16px;max-width:380px;width:100%;max-height:calc(100svh - 32px);display:flex;flex-direction:column;box-shadow:0 10px 0 rgba(31,26,43,.2)}#snkMenu .x{flex:none;align-self:stretch;min-height:46px}#snkMenu h3{margin:0 0 10px;font-size:19px}#snkMenu .l{display:grid;gap:8px;margin-bottom:10px;overflow-y:auto;min-height:0;flex:1 1 auto;overscroll-behavior:contain;padding:2px}#snkMenu .l button{display:flex;justify-content:space-between;font:inherit;font-weight:800;border:2px solid var(--line);background:#fff;border-radius:14px;min-height:48px;padding:6px 14px;cursor:pointer;color:var(--ink)}#snkMenu .l button span{color:var(--soft)}'
 +'#bGauge{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 80px);width:min(320px,80vw);height:26px;border-radius:13px;background:rgba(31,26,43,.6);border:3px solid #fff;overflow:hidden}#bGauge[hidden]{display:none!important}#bGauge i{position:absolute;top:0;bottom:0;background:rgba(125,255,154,.75)}#bGauge b{position:absolute;top:-2px;bottom:-2px;width:5px;background:#fff;box-shadow:0 0 0 1.5px #1f1a2b}';
 document.head.appendChild(st);const m=document.createElement('div');m.id='snkMenu';m.hidden=true;m.innerHTML='<div class="in"><h3 id="snkT"></h3><div class="l" id="snkL"></div><button class="x" id="snkX">Fermer</button></div>';$('stage').appendChild(m);
 const gg=document.createElement('div');gg.id='bGauge';gg.hidden=true;gg.innerHTML='<i id="bgZone"></i><b id="bgCur"></b>';$('stage').appendChild(gg)}
$('snkX').addEventListener('click',()=>$('snkMenu').hidden=true);$('snkMenu').addEventListener('click',e=>{if(e.target.id==='snkMenu')$('snkMenu').hidden=true});addEventListener('keydown',e=>{if(e.code==='Escape')$('snkMenu').hidden=true});
function snackMenu(title,keys){$('snkT').textContent=title;$('snkL').innerHTML=keys.map(k=>`<button data-k="${k}"><b class="nm">${esc(SNACKS[k].n)}${typeof fxTag==='function'?fxTag(SNACKS[k].fx):''}</b><span>${CHEAT()?'Gratuit':SNACKS[k].p+' pts'}</span></button>`).join('');$('snkMenu').hidden=false}
$('snkL').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k,S_=SNACKS[k];if(!CHEAT()){if(SV.pts<S_.p){toast('Pas assez de points');return}addPts(-S_.p)}$('snkMenu').hidden=true;holdSnack(k);toast(S_.n+' ! Touche « '+S_.verb+' » quand tu veux.')});
function snackUI(){const H=SNK.held;$('snkActs').hidden=!H;if(!H)return;$('snkUse').hidden=H.empty;if(!H.empty)$('snkUse').textContent=SNACKS[H.k].verb+(H.left>1?' ('+H.left+')':'');}
$('snkUse').addEventListener('click',()=>{const H=SNK.held;if(!H||H.empty)return;const S_=SNACKS[H.k];act={id:S_.verb==='Boire'?'drink':'eat',t:0,dur:ONE[S_.verb==='Boire'?'drink':'eat']||1.3,fired:1};H.left--;
  if(typeof EFF!=='undefined'&&S_.fx){EFF[S_.fx]=Math.max(EFF[S_.fx]||0,performance.now()/1000)+12;if(typeof fxTxt==='function'&&H.left===S_.bites-1)toast(S_.n+' : '+fxTxt(S_.fx)+' !')}
  if(H.left<=0){const k=H.k;setTimeout(()=>{holdSnack(emptyKind(k),true);toast('Fini ! Jette le '+({gobelet:'gobelet',canette:'canette',cornet:'cornet',sachet:'sachet',baton:'bâton'}[emptyKind(k)])+' dans une poubelle (ou vise-la !)')},900)}else snackUI()});
$('snkThrow').addEventListener('click',()=>{if(SNK.aim)return;const H=SNK.held;if(!H)return;const b=nearBin(1.8);
  if(b){dropHeld();addPts(3);popText('+3',b.p.clone().add(new V3(0,1.2,0)));toast('Merci ! La ville reste propre.');return}
  if(!H.empty){dropHeld();toast('Tu as jeté ton '+SNACKS[H.k].n.toLowerCase()+'…');return}
  const p=pl.position.clone().add(new V3(Math.sin(yaw)*.6,0,Math.cos(yaw)*.6));dropHeld();addLitter(emptyKind(H.k),p.x,p.z);addPts(-3);popText('−3',p.clone().add(new V3(0,1,0)));toast('Oups ! Un déchet par terre… ramasse-le !')});
/* ---------- bins all over town ---------- */
function binLook(g){FM(CYL(.28,.24,.8,14,true),PLAIN(0x2f7a5a),g,[0,.4,0],null,.004);FM(CYL(.24,.24,.04,14),PLAIN(0x1f3a2e),g,[0,.06,0],null,0);FM(TOR(.28,.035,TAU,16),PLAIN(0x3a9a6a),g,[0,.8,0],[PI/2,0,0],0);
  const sg=new THREE.Mesh(new THREE.CircleGeometry(.1,16),new THREE.MeshBasicMaterial({map:signTex('♻','#2f7a5a','#fff',128,128)}));sg.position.set(0,.45,.255);g.add(sg);return g}
function binMesh(x,z){const g=binLook(G(S,[x,0,z]));colCirc(x,z,.3);SNK.bins.push({g,p:new V3(x,0,z)});return g}
const spotFree=(x,z,r)=>{for(const o of COL){if(o.area!=='out')continue;if(o.t==='c'){if(Math.hypot(o.x-x,o.z-z)<o.r+r)return false}else{const dx=x-o.x,dz=z-o.z,lx=dx*o.c-dz*o.s,lz=dx*o.s+dz*o.c;if(Math.abs(lx)<o.hx+r&&Math.abs(lz)<o.hz+r)return false}}return true};
/* bins on the sidewalks (aligned with the street lamps, never on the road), plus a few at the plaza rim, fair, pool, stations… */
{const C_=[];[[1,0],[-1,0],[0,1],[0,-1]].forEach(([ux,uz])=>[18,34,50].forEach((d,i)=>{const s=i%2?1:-1,o=SW_+.45;/* L : plus près de la bordure, plus dans les haies */for(const a of [0,.9,-.9,1.8,-1.8,2.7]){const x=ux*(d+a)+uz*s*o,z=uz*(d+a)-ux*s*o;if(spotFree(x,z,.32)){binMesh(x,z);break}}}));
 C_.push([8.6,-8.6],[-8.6,8.6],[fairW(5,14).x,fairW(5,14).z],[fairW(-6,-4).x,fairW(-6,-4).z],[-70,5.5],[-80,9.2],[30,-65],[-74.4,-60],[-44,-49],[CAMP.x+3.5,CAMP.z+3],[-74,-64.8],[48,-58.6]);
 C_.forEach(([x,z])=>{for(let k=0;k<6;k++){if(Math.hypot(x,z)<14&&k>0)break;const ox=x+(k%3-1)*.9*(k>0?1:0),oz=z+(k>2?.9:0);if(spotFree(ox,oz,.45)){binMesh(ox,oz);break}}})}
function nearBin(r){let best=null,bd=r;for(const b of SNK.bins){const d=Math.hypot(b.p.x-pl.position.x,b.p.z-pl.position.z);if(d<bd){bd=d;best=b}}return best}
/* ---------- litter: pick it up (+2) ---------- */
function addLitter(k,x,z){const m=snackMesh(k,true);m.position.set(x,.03,z);m.rotation.set(PI/2,Math.random()*6,0);S.add(m);SNK.litter.push({m,k,x,z})}
{let sd=5;const rn=()=>(sd=sd*16807%2147483647)/2147483647;const K=['canette','gobelet','sachet','canette','cornet'];
 for(let i=0;i<14;i++){const a=rn()*TAU,d=16+rn()*60,x=Math.cos(a)*d,z=Math.sin(a)*d;if(spotFree(x,z,.3)&&(!VILLAGE.free||!VILLAGE.free(x,z,0)||Math.abs(x)<5||Math.abs(z)<5))addLitter(K[i%5],x,z)}}
CTXP.push(()=>{if(AREA!=='out'||aiming||RIDE.on||FRIDE.on||FGM.st)return [];const x=pl.position.x,z=pl.position.z,out=[];
  let L=null,ld=1.2;for(const l of SNK.litter){const d=Math.hypot(l.x-x,l.z-z);if(d<ld){ld=d;L=l}}
  if(L&&!SNK.held)out.push({label:'Ramasser le déchet',prio:6,fn:()=>{act={id:'fpick',t:0,dur:1,lock:true};setTimeout(()=>{S.remove(L.m);SNK.litter.splice(SNK.litter.indexOf(L),1);addPts(2);popText('+2',new V3(L.x,1,L.z));holdSnack(L.k,true);toast('Bravo ! Maintenant, à la poubelle.')},600)}});
  /* kiosks and drinks */
  const K=[[fairW(-8.6,-14.1),'Barbe à papa',['barbe']],[fairW(8.8,-13.5),'Glaces',['glace']],[fairW(-9.6,1.2),'Churros',['churros']],[new V3(26,0,-67.8),'Café du Lac · à emporter',['cafe','the','choco']],[new V3(-24,0,-56.2),'Boulangerie · à emporter',['cafe','choco']]];
  K.forEach(([p,t,ks])=>{if(Math.hypot(p.x-x,p.z-z)<3.2)out.push({label:'Acheter · '+t,prio:5,fn:()=>snackMenu(t,ks)})});
  for(const v of SNK.vend){if(Math.hypot(v.x-x,v.z-z)<1.6)out.push({label:'Distributeur de boissons',prio:5,fn:()=>snackMenu('Distributeur',['soda','jus'])})}
  return out});
/* vending machines */
SNK.vend=[];{[[-68.5,7.5,PI/2],[-73.6,-58,PI/2],[fairW(10.5,6).x,fairW(10.5,6).z,0]].forEach(([x,z,ry])=>{if(!spotFree(x,z,.6))return;const g=G(S,[x,0,z],[0,ry,0]);FM(rbox(.8,1.7,.6,.06,1),PLAIN(0xe2384a),g,[0,.85,0],null,.006);
   const f=new THREE.Mesh(new THREE.PlaneGeometry(.5,.9),new THREE.MeshBasicMaterial({map:signTex('BOISSONS','#fff6ea','#e2384a',256,420)}));f.position.set(-.08,1.05,.31);g.add(f);FM(rbox(.14,.3,.04,.02,1),PLAIN(0x2a2733),g,[.27,1.05,.31],null,0);FM(rbox(.5,.12,.05,.02,1),PLAIN(0x2a2733),g,[0,.3,.31],null,0);
   colBox(x,z,.45,.35,ry);SNK.vend.push({x:x+Math.sin(ry)*.7,z:z+Math.cos(ry)*.7})})}
/* ---------- basket into a bin: timing gauge, farther = more points ---------- */
VILLAGE.anim.push(t=>{const H=SNK.held;let can=false;if(H&&H.empty&&AREA==='out'&&!FRIDE.on&&!FGM.st){const b=nearestBinAhead();can=!!b}$('snkShoot').hidden=!can||!!SNK.aim;
  if(SNK.aim){const A_=SNK.aim;A_.u=(A_.u+(t-(A_.t||t))*1.25)%2;A_.t=t;const v=A_.u<1?A_.u:2-A_.u;$('bgCur').style.left=(v*100)+'%'}});
function nearestBinAhead(){let best=null,bd=14;for(const b of SNK.bins){const dx=b.p.x-pl.position.x,dz=b.p.z-pl.position.z,d=Math.hypot(dx,dz);if(d<2.2||d>bd)continue;const a=Math.atan2(dx,dz)-yaw,ad=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)));if(ad<.6){bd=d;best=b}}return best}
$('snkShoot').addEventListener('click',()=>{const b=nearestBinAhead();if(!b)return;const d=Math.hypot(b.p.x-pl.position.x,b.p.z-pl.position.z);const w=Math.max(.06,.3-d*.016);const c=.25+Math.random()*.5;
  SNK.aim={b,d,lo:c-w/2,hi:c+w/2,u:0,t:0};$('bgZone').style.left=(SNK.aim.lo*100)+'%';$('bgZone').style.width=(w*100)+'%';$('bGauge').hidden=false;$('snkShoot').hidden=true;$('snkThrow').textContent='Lancer !';toast('Touche « Lancer ! » quand le curseur est dans la zone verte')});
$('snkThrow').addEventListener('click',()=>{const A_=SNK.aim;if(!A_)return;SNK.aim=null;$('bGauge').hidden=true;$('snkThrow').textContent='Jeter';const v=A_.u<1?A_.u:2-A_.u;const ok=v>=A_.lo&&v<=A_.hi;const H=SNK.held;if(!H)return;
  yaw=Math.atan2(A_.b.p.x-pl.position.x,A_.b.p.z-pl.position.z);act={id:'lancer',t:0,dur:ONE.lancer,fired:1};const m=H.m;const from=new V3();m.getWorldPosition(from);m.parent.remove(m);S.add(m);m.position.copy(from);SNK.held=null;snackUI();
  const to=A_.b.p.clone().add(new V3(0,.7,0));if(!ok){const side=new V3(to.z-from.z,0,from.x-to.x).normalize().multiplyScalar((Math.random()<.5?-1:1)*(.7+Math.random()));to.add(side);to.y=.03}
  const T_=.5+A_.d*.06,t0=performance.now()/1000;const f=VILLAGE.anim.push(t=>{const u=Math.min(1,(performance.now()/1000-t0)/T_);if(!m.parent)return;m.position.lerpVectors(from,to,u);m.position.y+=Math.sin(u*PI)*(1+A_.d*.15);m.rotation.x+=.3;
    if(u>=1&&!m.userData.done){m.userData.done=1;if(ok){S.remove(m);const pts=Math.round(4+A_.d*2);addPts(pts);popText('+'+pts,to.clone().add(new V3(0,.8,0)));PA.burst(to.x,to.y+.3,to.z,30,2,{c:()=>hueC(Math.random()),s:.08,life:.9,h:1});toast(`Panier ! Tir à ${A_.d.toFixed(1)} m : +${pts} pts`)}
      else{addLitter(H.k,to.x,to.z);S.remove(m);toast('Raté ! Le déchet est tombé à côté : ramasse-le pour réessayer.')}}})});
/* ---------- hold the snack properly: forearm forward, cup/can/cone kept upright, tipped to the mouth when drinking ---------- */
{const qP=new THREE.Quaternion(),qD=new THREE.Quaternion(),qT=new THREE.Quaternion(),eY=new THREE.Euler(),X_=new V3(1,0,0);
 VILLAGE.anim.push(()=>{const H=SNK.held;if(!H||!H.m.parent)return;const busy=RIDE.on||FRIDE.on||SWIM.on||ACCRO.on||(act&&act.lock&&act.id!=='drink'&&act.id!=='eat');
   if(!act&&!busy){ARM_R.sh.rotation.set(-.32,0,-.14);ARM_R.e.rotation.set(-1.35,0,0);if(ARM_R.hd)ARM_R.hd.rotation.set(0,0,0)}
   pl.updateMatrixWorld(true);H.m.parent.getWorldQuaternion(qP).invert();qD.setFromEuler(eY.set(0,yaw,0));
   if(act&&act.id==='drink'){const p=clamp(act.t/act.dur,0,1),k=Math.sin(p*PI);qT.setFromAxisAngle(X_,-1.25*k);qD.multiply(qT)}
   H.m.quaternion.copy(qP.multiply(qD))})}
