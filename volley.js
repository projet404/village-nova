'use strict';
/* ===== volley.js (W3, 10 déc.) : terrain de beach-volley sur la plage, loin des cahutes =====
   Deux équipes : 🔵 Bleus (côté sud) et 🔴 Rouges (côté nord). On rejoint une équipe près du terrain, même pendant
   une partie ; 1 contre 1 ou plusieurs par équipe. Une équipe sans joueur est tenue par Coco le crabe.
   Le ballon suit une courbe (départ, arrivée, durée) écrite dans monde/volley : chaque appareil la dessine pareil.
   C'est l'équipe qui reçoit le ballon qui décide : un de ses joueurs le renvoie (il suffit d'être dessous, cercle au sol),
   ou il tombe et le point va à l'autre équipe (écrit par le premier joueur de l'équipe qui reçoit, sinon l'hôte).
   Hors ligne : même jeu, contre le crabe. Points : +1 par renvoi (30 max par partie), +2 par point gagné, +10 victoire. */
const VB={x:148,z:-130,hx:3.2,hl:6.5,WIN:7,me:null,st:{},bk:null,t0:0,landK:null,landT:0,sub:false,loc:{},seen:false,crab:{},hits:0,lastHit:0};
const VBN={A:'🔵 Bleus',B:'🔴 Rouges'},vbOther=e=>e==='A'?'B':'A',vbSide=e=>e==='A'?-1:1;/* A au sud (z plus petit) */
function vbOnline(){return typeof NET!=='undefined'&&NET.on&&typeof RNET!=='undefined'&&!!RNET.ref}
function vbMe(){return vbOnline()?RNET.ME:'moi'}
/* ---------- décor : sable tassé, lignes, poteaux, filet, panneau ---------- */
{const g=G(S,[VB.x,0,VB.z]);
 const sand=new THREE.Mesh(new THREE.PlaneGeometry(VB.hx*2+3,VB.hl*2+3).rotateX(-PI/2),PLAIN(0xe9d39a));sand.position.y=.02;/* au-dessus du sable de la plage (.014), sinon les deux se disputaient */sand.receiveShadow=true;g.add(sand);
 const ln=PLAIN(0xffffff),L=(w,d,x,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,.02,d),ln);m.position.set(x,.025,z);g.add(m)};
 [-1,1].forEach(s=>{L(.08,VB.hl*2,s*VB.hx,0);L(VB.hx*2+.08,.08,0,s*VB.hl)});
 [-1,1].forEach(s=>{FM(CYL(.06,.07,2.6,10),PLAIN(0xffffff),g,[s*(VB.hx+.6),1.3,0],null,.003);FM(SPH(.08,10,8),PLAIN(0xe2384a),g,[s*(VB.hx+.6),2.62,0],null,0);colCirc(VB.x+s*(VB.hx+.6),VB.z,.1)});
 const net=new THREE.Mesh(new THREE.PlaneGeometry(VB.hx*2+1.2,.9,22,3),new THREE.MeshBasicMaterial({color:0x2a2733,wireframe:true}));net.position.y=2.0;g.add(net);
 FM(new THREE.BoxGeometry(VB.hx*2+1.2,.07,.03),PLAIN(0xffffff),g,[0,2.46,0],null,0);FM(new THREE.BoxGeometry(VB.hx*2+1.2,.04,.03),PLAIN(0xffffff),g,[0,1.55,0],null,0);
 /* petits drapeaux de couleur au bout de chaque camp */
 [['A',0x3a8ae0],['B',0xe2384a]].forEach(([e,c])=>{const z=vbSide(e)*(VB.hl+1.1);FM(CYL(.03,.03,1.6,6),PLAIN(0xffffff),g,[-VB.hx-1,0.8,z],null,0);const f=new THREE.Mesh(new THREE.PlaneGeometry(.6,.4),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide}));f.position.set(-VB.hx-.7,1.4,z);g.add(f)});
 const a=G(g,[-VB.hx-2.2,0,0],[0,-PI/2,0]);FM(CYL(.08,.09,2.6,8),WOOD(0x8a6a4a),a,[0,1.3,0],null,.003);
 [-1,1].forEach(k=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.6),fsignMat('🏐 Volley de la plage',{w:800,h:200,bg:'#ff8a3a'}));m.position.set(0,2.5,k*.05);if(k<0)m.rotation.y=PI;a.add(m)});colCirc(VB.x-VB.hx-2.2,VB.z,.12)}
/* ballon + cercle au sol là où il va tomber */
VB.ball=G(S);{const bm=FM(SPH(.2,16,12),PLAIN(0xfff6ea),VB.ball,[0,0,0],null,.004);[0,1,2].forEach(i=>{const r=FM(TOR(.2,.022,TAU,24),PLAIN([0xffd23a,0x3a8ae0,0xe2384a][i]),bm,[0,0,0],[i*PI/3,i*.7,0],0)})}VB.ball.visible=false;
VB.ring=new THREE.Mesh(new THREE.RingGeometry(.55,.75,28).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.75,depthWrite:false}));VB.ring.position.y=.04;VB.ring.visible=false;S.add(VB.ring);
/* Coco le crabe : joue pour l'équipe sans joueur */
function vbCrab(e){const g=G(S),red=PLAIN(e==='A'?0x3a8ae0:0xe2384a),dk=PLAIN(0x2a2733);
  FM(SPH(.4,16,12),red,g,[0,.45,0],null,.004).scale.set(1.2,.7,.9);
  [-1,1].forEach(s=>{FM(CYL(.03,.03,.3,6),red,g,[s*.16,.8,.22],null,0);FM(SPH(.08,10,8),PLAIN(0xffffff),g,[s*.16,.97,.24],null,.002);FM(SPH(.04,8,6),dk,g,[s*.16,.98,.31],null,0);
    const c=G(g,[s*.52,.6,.3]);FM(SPH(.17,12,10),red,c,[0,0,0],null,.003).scale.set(1,.8,1.3);c.userData.s=s;(g.userData.cl=g.userData.cl||[]).push(c);
    for(let i=0;i<3;i++)FM(CYL(.03,.02,.45,6),red,g,[s*.42,.22,-.2+i*.2],[0,0,s*.9],0)});
  FM(TOR(.08,.02,PI,10),dk,g,[0,.55,.35],[0,0,PI],0);g.visible=false;return {g,x:VB.x,z:VB.z+vbSide(e)*3.5,e,hitK:null}}
VB.crab.A=vbCrab('A');VB.crab.B=vbCrab('B');
/* ---------- état partagé ---------- */
function vbWrite(patch){if(vbOnline()){RNET.ref('monde/volley').update(patch).catch(()=>{});return}
  for(const k in patch){const ks=k.split('/');let o=VB.loc;for(let i=0;i<ks.length-1;i++){if(!o[ks[i]]||typeof o[ks[i]]!=='object')o[ks[i]]={};o=o[ks[i]]}if(patch[k]==null)delete o[ks[ks.length-1]];else o[ks[ks.length-1]]=JSON.parse(JSON.stringify(patch[k]))}
  const v=JSON.parse(JSON.stringify(VB.loc));setTimeout(()=>vbState(v),0)}
function vbSub(){if(VB.sub)return;VB.sub=true;if(vbOnline())RNET.ref('monde/volley').on('value',s=>vbState(s.val()))}
function vbState(v){v=v||{};const old=VB.st||{};VB.st=v;const b=v.b;
  if(b&&b.k!==VB.bk){VB.bk=b.k;VB.t0=performance.now()/1000+(+b.w||0);VB.landK=null}
  const os=old.sc||{A:0,B:0},ns=v.sc||{A:0,B:0};
  if(VB.seen&&VB.me){const mine=VB.me,oth=vbOther(VB.me);
    if((ns[mine]||0)>(os[mine]||0)){addPts(2);toast('🏐 Point pour ton équipe ! ('+VBN[mine]+' '+(ns[mine]||0)+' – '+(ns[oth]||0)+') +2 points');try{SFX.play('coin')}catch(_){}}
    else if((ns[oth]||0)>(os[oth]||0))toast('🏐 Point pour les '+VBN[oth]+'. Cours sous le ballon (le cercle au sol) pour le renvoyer !')}
  if(v.win&&v.win.k!==(old.win&&old.win.k)&&VB.seen&&VB.me){if(v.win.e===VB.me){addPts(10);toast('🏆 Victoire des '+VBN[VB.me]+' ! +10 points. Une nouvelle partie commence.')}else toast('🏐 Les '+VBN[v.win.e]+' gagnent la partie ! Une nouvelle partie commence.');VB.hits=0}
  VB.seen=true;vbHud()}
function vbPlayers(){const P=VB.st.players||{};return Object.keys(P).filter(k=>P[k]&&(P[k].e==='A'||P[k].e==='B')).sort()}
function vbTeam(e){const P=VB.st.players||{};return vbPlayers().filter(k=>P[k].e===e)}
function vbHost(){return vbPlayers()[0]||null}
function vbRndOn(e){return [VB.x+rnd(-VB.hx+.5,VB.hx-.5),VB.z+vbSide(e)*rnd(1.5,VB.hl-.6)]}
function vbBallAt(t){const b=VB.st.b;if(!b)return null;const u=clamp((t-VB.t0)/(+b.d||2),0,1),H=2.6+Math.hypot(b.x1-b.x0,b.z1-b.z0)*.12;
  return {x:lerp(b.x0,b.x1,u),y:lerp(b.y0,.2,u)+4*H*u*(1-u),z:lerp(b.z0,b.z1,u),u}}
/* service : le ballon part du fond du camp e vers l'autre camp, après une petite attente */
function vbServe(e,extra){const [x1,z1]=vbRndOn(vbOther(e)),k=((VB.st.b&&VB.st.b.k)||0)+1;
  const p=Object.assign({b:{k,x0:VB.x+rnd(-1.5,1.5),y0:2.2,z0:VB.z+vbSide(e)*(VB.hl-.3),x1,z1,d:2.3,w:1.8,s:vbOther(e),by:'serve',ts:Date.now()}},extra||{});vbWrite(p)}
function vbHit(from,by){const b=VB.st.b,to=vbOther(b.s),[x1,z1]=vbRndOn(to);
  vbWrite({b:{k:b.k+1,x0:+from.x.toFixed(2),y0:+Math.max(1.4,from.y).toFixed(2),z0:+from.z.toFixed(2),x1:+x1.toFixed(2),z1:+z1.toFixed(2),d:+rnd(1.7,2.3).toFixed(2),w:0,s:to,by,ts:Date.now()}})}
/* le ballon est tombé dans le camp b.s : point pour l'autre équipe, puis service du gagnant */
function vbPoint(){const b=VB.st.b,w=vbOther(b.s),sc=Object.assign({A:0,B:0},VB.st.sc||{});sc[w]=(sc[w]||0)+1;const ex={sc};
  if(sc[w]>=VB.WIN){ex.win={e:w,k:b.k};ex.sc={A:0,B:0}}vbServe(w,ex)}
/* ---------- rejoindre / quitter ---------- */
function vbJoin(e){if(FRIDE.on||RIDE.on){toast('Descends d’abord pour jouer au volley.');return}vbSub();const me=vbMe(),nom=(typeof NET!=='undefined'&&NET.nom)||(typeof SV!=='undefined'&&SV.cn&&SV.cn.nova)||'Nova';
  const others=vbPlayers().filter(k=>k!==me),fresh=!others.length||!VB.st.b||Date.now()-(+VB.st.b.ts||0)>30000;
  VB.me=e;VB.hits=0;const p={['players/'+me]:{n:String(nom).slice(0,16),e}};vbWrite(p);
  if(vbOnline())try{RNET.ref('monde/volley/players/'+me).onDisconnect().remove()}catch(_){}
  pl.position.set(VB.x+rnd(-1,1),0,VB.z+vbSide(e)*4);yaw=e==='A'?0:PI;cy=yaw+PI;vy=0;
  if(fresh)setTimeout(()=>vbServe(vbOther(e),{sc:{A:0,B:0},win:null}),300);
  toast('🏐 Tu joues chez les '+VBN[e]+' ! Cours sous le ballon (cercle blanc au sol) pour le renvoyer. '+VB.WIN+' points pour gagner.');vbHud()}
/* Y1 : pendant la partie, Nova reste face au filet (game.js FACELOCK) : on recule à reculons, on se déplace de côté */
/* AC2 : face au filet selon le côté où l'on est vraiment (avant : selon l'équipe, donc dos au filet si on passait de l'autre côté) */
{const _fl=FACELOCK;FACELOCK=()=>VB.me&&AREA==='out'?(pl.position.z<VB.z?0:PI):(_fl?_fl():null)}
/* AC2 : pendant une partie, on reste dans son camp (on ne traverse plus le filet) */
VILLAGE.anim.push(()=>{if(!VB.me||AREA!=='out'||Math.abs(pl.position.x-VB.x)>VB.hx+3)return;const s=vbSide(VB.me),lim=.45;if(s<0&&pl.position.z>VB.z-lim)pl.position.z=VB.z-lim;else if(s>0&&pl.position.z<VB.z+lim)pl.position.z=VB.z+lim});
function vbLeave(msg){if(!VB.me)return;vbWrite({['players/'+vbMe()]:null});VB.me=null;vbHud();if(msg)toast(msg)}
/* ---------- tableau du score ---------- */
const VBH=document.createElement('div');VBH.style.cssText='position:fixed;top:54px;left:50%;transform:translateX(-50%);z-index:30;background:rgba(255,250,240,.92);border-radius:14px;padding:5px 14px;font:700 15px system-ui,sans-serif;color:#2a2733;box-shadow:0 2px 8px #0003;pointer-events:none;text-align:center';VBH.hidden=true;document.body.appendChild(VBH);
function vbHud(){const near=AREA==='out'&&Math.hypot(pl.position.x-VB.x,pl.position.z-VB.z)<VB.hl+10;if(!VB.me&&!(near&&vbPlayers().length)){VBH.hidden=true;return}
  const sc=VB.st.sc||{A:0,B:0},P=VB.st.players||{},nm=e=>{const L=vbTeam(e).map(k=>String(P[k].n||'?'));return L.length?L.join(', '):'🦀 Coco'};
  VBH.hidden=false;VBH.innerHTML=`🏐 <span style="color:#3a8ae0">Bleus ${sc.A||0}</span> – <span style="color:#e2384a">${sc.B||0} Rouges</span><div style="font-weight:400;font-size:12px">${esc2(nm('A'))} · ${esc2(nm('B'))}</div>`}
const esc2=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
FARMPOSE.vbhit=(p,t)=>{ARM_R.sh.rotation.set(-2.6,0,-.2);ARM_L.sh.rotation.set(-2.6,0,.2);ARM_R.e.rotation.x=-.2;ARM_L.e.rotation.x=-.2;return 'happy'};
/* ---------- chaque image ---------- */
VILLAGE.anim.push(t=>{const now=performance.now()/1000,dt=clamp(now-(VB.tt||now),0,.1);VB.tt=now;
  const d=Math.hypot(pl.position.x-VB.x,pl.position.z-VB.z);if(AREA==='out'&&d<60)vbSub();
  if(VB.me&&(AREA!=='out'||d>VB.hl+14||FRIDE.on||RIDE.on))vbLeave('Tu as quitté le terrain de volley.');
  if(((t*4)|0)!==VB.hudT){VB.hudT=(t*4)|0;vbHud()}
  const b=VB.st.b,P=vbPlayers(),act_=P.length>0&&b&&Date.now()-(+b.ts||0)<120000;
  /* crabes : là où une équipe n'a personne */
  ['A','B'].forEach(e=>{const c=VB.crab[e],on=act_&&!vbTeam(e).length;c.g.visible=on&&d<120;if(!on)return;
    let tx=VB.x,tz=VB.z+vbSide(e)*3.5;if(b&&b.s===e){const bp=vbBallAt(now);if(bp&&bp.u<1){tx=b.x1;tz=b.z1}}
    const dx=tx-c.x,dz=tz-c.z,L_=Math.hypot(dx,dz),sp=Math.min(L_,5.5*dt);if(L_>.01){c.x+=dx/L_*sp;c.z+=dz/L_*sp}
    c.g.position.set(c.x,Math.abs(Math.sin(now*9))*(L_>.1?.08:0),c.z);c.g.rotation.y=e==='A'?0:PI;c.g.userData.cl.forEach(k=>k.rotation.z=k.userData.s*(.3+.3*Math.sin(now*6)))});
  if(!b||!act_){VB.ball.visible=false;VB.ring.visible=false;return}
  const bp=vbBallAt(now);VB.ball.visible=d<120;VB.ball.position.set(bp.x,now<VB.t0?b.y0+Math.sin(now*6)*.05:bp.y,bp.z);VB.ball.rotation.x+=dt*6;
  VB.ring.visible=bp.u<1;VB.ring.position.x=b.x1;VB.ring.position.z=b.z1;VB.ring.material.color.setHex(b.s==='A'?0x3a8ae0:0xe2384a);VB.ring.scale.setScalar(1+.15*Math.sin(now*8));
  const me=vbMe();
  /* je renvoie le ballon s'il vient dans mon camp et que je suis dessous */
  if(VB.me&&b.s===VB.me&&bp.u<1&&bp.u>.4&&bp.y<3.2&&now-VB.lastHit>.5&&Math.hypot(pl.position.x-bp.x,pl.position.z-bp.z)<1.5&&pl.position.y<1.5){
    VB.lastHit=now;vbHit(bp,me);if(VB.hits<30){VB.hits++;addPts(1)}if(!act||act.loop)act={id:'vbhit',t:0,dur:.4};try{SFX.play('pop')}catch(_){}
    PA.burst(bp.x,bp.y,bp.z,10,1.2,{c:0xffffff,s:.06,life:.4});return}
  /* le crabe renvoie (décidé par l'hôte : le premier joueur) */
  const c=VB.crab[b.s];if(c&&c.g.visible&&me===vbHost()&&bp.u>.55&&bp.u<1&&c.hitK!==b.k){if(c.wk!==b.k){c.wk=b.k;c.will=Math.random()<.8}if(c.will&&Math.hypot(c.x-bp.x,c.z-bp.z)<1.4){c.hitK=b.k;vbHit({x:bp.x,y:Math.max(1.5,bp.y),z:bp.z},'crabe');return}}
  /* le ballon tombe : l'équipe qui reçoit (son premier joueur), sinon l'hôte, compte le point */
  if(bp.u>=1){if(VB.landK!==b.k){VB.landK=b.k;VB.landT=now;PN.burst(b.x1,.15,b.z1,12,1.2,{c:0xe9d39a,s:.07,life:.5,g:5})}
    const rec=vbTeam(b.s),writer=rec[0]||vbHost();
    if((writer===me&&now-VB.landT>.6&&VB.wrote!==b.k)||(me===vbHost()&&now-VB.landT>4&&VB.wrote!==b.k)){VB.wrote=b.k;vbPoint()}}});
/* Y2 : le terrain sur le plan (téléportation à côté du panneau) et son nom de lieu */
DESTX.push(()=>['🏐 Volley de la plage',VB.x-VB.hx-3.4,VB.z+1.5,'#ff8a3a']);
ZONEX.push((x,z)=>Math.abs(x-VB.x)<VB.hx+2&&Math.abs(z-VB.z)<VB.hl+2?'Volley de la plage':null);
/* ---------- actions près du terrain ---------- */
CTXP.push(()=>{if(AREA!=='out'||FRIDE.on||RIDE.on)return [];const x=pl.position.x,z=pl.position.z;if(Math.abs(x-VB.x)>VB.hx+4||Math.abs(z-VB.z)>VB.hl+4)return [];vbSub();
  if(VB.me)return [{label:'🔄 Changer d’équipe ('+VBN[vbOther(VB.me)]+')',prio:5,fn:()=>{const e=vbOther(VB.me);VB.me=e;vbWrite({['players/'+vbMe()+'/e']:e});toast('Tu joues maintenant chez les '+VBN[e]+' !')}},{label:'🚪 Quitter le volley',prio:6,fn:()=>vbLeave('À bientôt sur le terrain !')}];
  const n=e=>vbTeam(e).length,lab=e=>'🏐 Volley · '+VBN[e]+' ('+(n(e)?n(e)+' joueur'+(n(e)>1?'s':''):'Coco le crabe')+')';
  return [{label:lab('A'),prio:7,fn:()=>vbJoin('A')},{label:lab('B'),prio:7,fn:()=>vbJoin('B')}]});
