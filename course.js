'use strict';
/* ===== O10 : course de voiliers (sans jeu de français), points selon la place =====
   En voilier, bouton « Course » : départ devant le port (x 200), 5 bouées numérotées à contourner dans l'ordre, puis l'arrivée.
   Seulement entre joueurs connectés (2 ou plus) qui ont rejoint la course : les autres joueurs continuent à faire autre chose.
   Plus de voiliers d'habitants (9 déc.). Points : 1er 60, 2e 40, 3e 25, ensuite 10.
   En ligne (reseau2.js) : la course est annoncée aux copains qui naviguent (monde/course) ; ils peuvent la rejoindre, et le classement
   mélange les habitants et les copains (temps depuis le départ commun). */
const COURSE={on:false,cps:[[235,20],[245,-30],[230,-75],[200,-55],[200,0],[205,40]],start:[200,40],ai:[],marks:[],t0:0,ph:'',my:0,res:[],online:null};
const CRSWAIT=15;/* secondes d'attente, une fois tout le monde prêt, pour laisser d'autres joueurs rejoindre */
const CRSN=['Lucie','Sam','Inès','Paul'],CRSP=[60,40,25,10];
/* bouées de parcours : grande bouée orange avec drapeau et numéro, cachées hors course */
COURSE.cps.forEach(([x,z],i)=>{const g=G(S,[x,SEA.y,z]);const last=i===COURSE.cps.length-1;
  FM(CYL(.9,1.1,1.6,14),PLAIN(last?0xffffff:0xff8a2a),g,[0,.5,0],null,.008);FM(CYL(1.12,1.12,.3,14),PLAIN(last?0xe2384a:0xffffff),g,[0,.9,0],null,0);FM(CYL(.05,.05,3.4,6),PLAIN(0x2a2733),g,[0,2.6,0],null,0);
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:signTex(last?'ARRIVÉE':String(i+1),last?'#e2384a':'#ff8a2a','#fff',256,128),depthTest:false}));sp.scale.set(last?4:2.4,last?2:1.2,1);sp.position.y=4.6;sp.renderOrder=10;g.add(sp);
  g.visible=false;COURSE.marks.push(g)});
const crsNear=(x,z,i)=>Math.hypot(x-COURSE.cps[i][0],z-COURSE.cps[i][1])<8;
function crsPlace(q,x,z,yaw){q.g.position.set(x,q.g.position.y,z);q.yaw=yaw;q.g.rotation.y=yaw+PI/2}
function crsHud(){const n=COURSE.cps.length,el=Math.max(0,performance.now()/1000-COURSE.t0);$('ghT').textContent='Course de voiliers · '+(COURSE.ph==='go'?'passe près des bouées dans l’ordre':COURSE.ph==='lobby'?(COURSE.ready?'en attente des autres joueurs…':'clique « ✅ Prêt »'):'prépare-toi…');
  if(COURSE.ph==='lobby'){const L=(COURSE.plist||[]).map(k=>{const p=(COURSE.pinfo||{})[k]||{};return `<span>${p.r?'✅':'⏳'} ${esc(String(p.n||'?').slice(0,14))}</span>`}).join('');
    const wl=COURSE.waitT?Math.max(0,Math.ceil(COURSE.waitT-performance.now()/1000)):0;
    $('ghP').innerHTML=`<b style="background:#ff8a2a">${wl?'Départ dans '+wl+' s… d’autres joueurs peuvent encore rejoindre':COURSE.ready?'Prêt(e) ! On attend les autres…':'Clique « ✅ Prêt » pour commencer'}</b>`;$('ghS').innerHTML=L+((COURSE.plist||[]).length<2?'<span>En attente d’un autre joueur…</span>':'');$('ghO').innerHTML='';return}
  $('ghP').innerHTML=`<b style="background:#ff8a2a">${COURSE.my>=n?'Arrivé(e) !':COURSE.my===n-1?'Fonce vers l’ARRIVÉE':'Bouée '+(COURSE.my+1)+' / '+(n-1)}</b>`;
  const rank=crsRank();$('ghS').innerHTML=`<span>⏱ ${el.toFixed(1)} s</span><span style="color:#ffd84a">${rank}e place</span>`;$('ghO').innerHTML=''}
/* classement provisoire : bouées passées, puis distance à la prochaine */
function crsScore(k,x,z){const n=COURSE.cps.length;if(k>=n)return 1e6;const c=COURSE.cps[k];return k*1000-Math.hypot(x-c[0],z-c[1])}
function crsRank(){const bp=SAIL.b.g.position,me=COURSE.myT?1e7-COURSE.myT:crsScore(COURSE.my,bp.x,bp.z);let r=1;
  COURSE.ai.forEach(a=>{const s=a.t?1e7-a.t:crsScore(a.k,a.q.g.position.x,a.q.g.position.z);if(s>me)r++});
  (COURSE.others||[]).forEach(o=>{if(o.t&&(!COURSE.myT||o.t<COURSE.myT))r++});return r}
function crsStart(online){if(FRIDE.on!=='voilier'||!SAIL.b||COURSE.on)return;if(!online&&typeof crsAnnounce!=='function'){toast('La course de voiliers se joue à 2 joueurs ou plus : connecte-toi avec ton compte pour défier tes copains !');return}if(typeof MJ!=='undefined'&&MJ.on)mjStop();
  COURSE.on=true;COURSE.ph='lobby';COURSE.ready=false;COURSE.waitT=0;COURSE.my=0;COURSE.myT=0;COURSE.others=[];COURSE.plist=null;COURSE.online=online||null;COURSE.marks.forEach(m=>m.visible=true);
  COURSE.ai=[];crsLayout();COURSE.t0=performance.now()/1000+1e6;$('gameHud').hidden=false;$('gameHud').dataset.k='course';crsHud();
  if(!online&&typeof crsAnnounce==='function')crsAnnounce();
  toast(online?'Clique « ✅ Prêt » quand tu es prêt(e) !':'Course annoncée aux copains ! Elle part quand au moins 2 joueurs l’ont rejointe et que tous sont prêts.')}
/* T4 : un voilier par joueur. Places sur la ligne de départ : 0 au centre, puis à gauche/à droite (4,5 m d'écart).
   Les joueurs en ligne prennent les premières places (ordre de leur identifiant, le même chez tout le monde),
   les habitants (chacun dans son voilier, avec un équipage visible) prennent les suivantes. */
function crsSlot(k){const [sx,sz]=COURSE.start,yaw0=Math.atan2(COURSE.cps[0][0]-sx,COURSE.cps[0][1]-sz),l=k===0?0:(k%2?-1:1)*Math.ceil(k/2)*4.5,rx=-Math.cos(yaw0),rz=Math.sin(yaw0);
  return [sx+rx*l-Math.sin(yaw0)*(k%2)*1.5,sz+rz*l-Math.cos(yaw0)*(k%2)*1.5,yaw0]}
function crsLayout(){const pl_=COURSE.plist||[],me=typeof RNET!=='undefined'&&RNET.ME?pl_.indexOf(RNET.ME):-1,mySlot=me>=0?me:(COURSE.online&&typeof RNET!=='undefined'&&COURSE.online.by!==RNET.ME?1:0),/* X1 : celui qui rejoint ne prend pas la place du premier en attendant la liste */nP=Math.max(1,pl_.length);
  const [x,z,y]=crsSlot(mySlot);COURSE.myPos=[x,z];crsPlace(SAIL.b,x,z,y);SAIL.yaw=y;SAIL.spd=0;if(COURSE.ph==='lobby')cy=y+PI;
  /* plus de voiliers d'habitants (demande du 9 déc.) : la course se joue seulement entre les joueurs qui l'ont rejointe */const nAI=0,boats=BEACH.boats.filter(q=>q!==SAIL.b).slice(0,nAI);
  COURSE.ai.forEach(a=>{if(!boats.includes(a.q)){a.q.g.position.copy(a.q.home);a.q.yaw=-PI/2;a.q.g.rotation.y=0;crsCrew(a,false)}});
  COURSE.ai=boats.map((q,i)=>{const old=COURSE.ai.find(a=>a.q===q),a=old||{q,k:0,t:0,n:CRSN[i],spd:5.3+Math.random()*.9,ph:Math.random()*9,wob:0};const [bx,bz,by]=crsSlot(nP+i);crsPlace(q,bx,bz,by);crsCrew(a,true);return a})}
/* équipage : une copie d'habitant assise dans chaque voilier des habitants (fabriquée une seule fois) */
const CRSCREW={};
function crsCrew(a,on){const q=a.q;if(!on){if(q.crew)q.crew.visible=false;return}
  if(!q.crew){try{const keys=typeof NPCSTY!=='undefined'?Object.keys(NPCSTY):[];if(typeof snapNpc==='function'&&keys.length){const cfg=NPCSTY[keys[(BEACH.boats.indexOf(q)*3+1)%keys.length]];const c=snapNpc(cfg);
      const B=c.userData.B;if(B.lh0){B.lh0.rotation.set(-1.4,0,-.25);B.lh1.rotation.set(-1.4,0,.25);B.lk0.rotation.x=1.4;B.lk1.rotation.x=1.4}if(B.as0){B.as0.rotation.set(-.9,0,-.1);B.as1.rotation.set(-.6,0,.2);B.ae0.rotation.x=-.6;B.ae1.rotation.x=-.4}
      c.position.set(1.45,.3,.32);c.rotation.y=-PI/2;q.hull.add(c);q.crew=c}}catch(e){console.warn('équipage',e)}}
  if(q.crew)q.crew.visible=true}
function crsGo(){if(!COURSE.on||COURSE.ph!=='lobby')return;COURSE.ph='ready';COURSE.waitT=0;if(typeof crsStartedNet==='function')crsStartedNet();crsLayout();COURSE.t0=performance.now()/1000+3;
  let n=3;toast('3…');const tick=()=>{n--;if(!COURSE.on)return;if(n>0){toast(n+'…');setTimeout(tick,1000)}else{COURSE.ph='go';toast('Partez !');try{SFX.play('pop')}catch(_){}}};setTimeout(tick,1000)}
function crsReady(){if(!COURSE.on||COURSE.ph!=='lobby'||COURSE.ready)return;COURSE.ready=true;crsHud();
  if(COURSE.online&&typeof crsReadyNet==='function'){crsReadyNet();toast('Tu es prêt(e) ! On attend les autres joueurs…')}else crsGo()}
function crsStop(){if(COURSE.on&&typeof crsLeaveNet==='function')crsLeaveNet();COURSE.on=false;COURSE.ph='';COURSE.marks.forEach(m=>m.visible=false);$('gameHud').hidden=true;
  /* les voiliers des habitants rentrent au port */COURSE.ai.forEach(a=>{a.q.g.position.copy(a.q.home);a.q.yaw=-PI/2;a.q.g.rotation.y=0;if(a.q.sail)a.q.sail.rotation.y=0;crsCrew(a,false)});COURSE.ai=[]}
function crsFinish(){const t=COURSE.myT;const rank=crsRank(),pts=CRSP[Math.min(rank-1,3)];addPts(pts);
  const list=[{n:(typeof CHN==='function'?CHN():'Toi')+' (toi)',t}].concat(COURSE.ai.map(a=>({n:a.n,t:a.t||null}))).concat((COURSE.others||[]).map(o=>({n:o.n+' 👫',t:o.t})));
  list.sort((a,b)=>(a.t||1e9)-(b.t||1e9));const med=['🥇','🥈','🥉'];
  setTimeout(()=>{crsStop();gameEnd(rank===1?'Victoire ! 🏆':rank<=3?'Sur le podium !':'Course terminée',`${rank}e place · +${pts} pts — `+list.slice(0,5).map((e,i)=>`${med[i]||(i+1)+'.'} ${e.n} ${e.t?e.t.toFixed(1)+' s':'…'}`).join(' · '),()=>{if(FRIDE.on==='voilier')crsStart()})},1200)}
/* bouton « 🏁 Course » ajouté au-dessus de « Plonger » quand on navigue */
const CRSB=document.createElement('button');CRSB.className='rb ctx';CRSB.id='fCrs';CRSB.hidden=true;CRSB.textContent='🏁 Course';$('fQuit').parentNode.appendChild(CRSB);
const CRSR=document.createElement('button');CRSR.className='rb ctx';CRSR.id='fCrsR';CRSR.hidden=true;CRSR.textContent='✅ Prêt';CRSR.style.background='#2f9a5a';CRSR.style.color='#fff';$('fQuit').parentNode.appendChild(CRSR);
CRSR.addEventListener('click',e=>{e.stopPropagation();crsReady()});
CRSB.addEventListener('click',e=>{e.stopPropagation();if(FRIDE.on!=='voilier')return;if(COURSE.on){crsStop();toast('Course arrêtée.')}else crsStart()});
FAIR.anim.push((dt,t)=>{const show=FRIDE.on==='voilier'&&!(typeof MJ!=='undefined'&&MJ.on);if(CRSB.hidden===show)CRSB.hidden=!show;const l=COURSE.on?'Arrêter la course':'🏁 Course';if(CRSB.textContent!==l)CRSB.textContent=l;{const r=COURSE.on&&COURSE.ph==='lobby'&&!COURSE.ready;if(CRSR.hidden===r)CRSR.hidden=!r}
  if(!COURSE.on)return;if(FRIDE.on!=='voilier'||!SAIL.b){crsStop();return}if(COURSE.ph==='lobby'&&COURSE.waitT&&performance.now()/1000>=COURSE.waitT)crsGo();const now=performance.now()/1000,n=COURSE.cps.length;
  if(COURSE.ph!=='go'){SAIL.spd=0;const [sx,sz]=COURSE.myPos||COURSE.start;SAIL.b.g.position.x=sx;SAIL.b.g.position.z=sz}
  COURSE.marks.forEach((m,i)=>{m.position.y=SEA.y+Math.sin(t*1.5+i)*.12;m.children.forEach(c=>{if(c.isSprite)c.material.opacity=i===COURSE.my?1:.55})});
  /* moi */const bp=SAIL.b.g.position;if(COURSE.ph==='go'&&COURSE.my<n&&crsNear(bp.x,bp.z,COURSE.my)){COURSE.my++;PA.burst(bp.x,2,bp.z,30,2,{c:()=>hueC(Math.random()),s:.1,life:1,h:1});
    if(COURSE.my>=n){COURSE.myT=now-COURSE.t0;toast('Arrivée ! '+COURSE.myT.toFixed(1)+' s');if(typeof crsSendResult==='function')crsSendResult(COURSE.myT);crsFinish()}else toast(COURSE.my===n-1?'Dernière ligne droite : l’ARRIVÉE !':'Bouée '+COURSE.my+' passée !')}
  /* les habitants */COURSE.ai.forEach((a,i)=>{const q=a.q,g=q.g;if(COURSE.ph!=='go'||a.k>=n){if(a.k>=n){a.v=lerp(a.v||0,0,dt)}return}
    const c=COURSE.cps[a.k],want=Math.atan2(c[0]-g.position.x,c[1]-g.position.z);let d=want-q.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));q.yaw+=clamp(d,-.8*dt,.8*dt);
    a.v=lerp(a.v||0,a.spd*(1+.06*Math.sin(t*.4+a.ph)),dt*.6);const nx=g.position.x+Math.sin(q.yaw)*a.v*dt,nz=g.position.z+Math.cos(q.yaw)*a.v*dt;
    if(sailFree(nx,nz,q)){g.position.x=nx;g.position.z=nz}else{q.yaw+=(i%2?1:-1)*1.2*dt;a.v*=.9}
    g.rotation.y=q.yaw+PI/2;if(q.sail)q.sail.rotation.y=.6;q.hull.rotation.x=Math.min(.12,a.v*.02);
    if(Math.random()<.4)PN.emit(g.position.x-Math.sin(q.yaw)*2.2,SEA.y+.02,g.position.z-Math.cos(q.yaw)*2.2,0,.1,0,{c:0xffffff,s:.12,life:1,gr:1.5});
    if(crsNear(g.position.x,g.position.z,a.k)){a.k++;if(a.k>=n)a.t=now-COURSE.t0}});
  if(!COURSE.myT)crsHud()});
{const _se=sailEnd;sailEnd=function(){if(COURSE.on)crsStop();return _se.apply(this,arguments)}}
{const _ms=mjStart;mjStart=function(){if(COURSE.on){toast('Termine d’abord la course !');return}return _ms.apply(this,arguments)}}
