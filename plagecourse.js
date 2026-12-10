'use strict';
/* ===== AD11 : course de chevaux sur la plage (le long de l'eau, du sud z -190 au nord z 190, AE6), à cheval seulement.
   - Seul, avec questions : 6 portes de 3 arches ; passer sous l'arche de la bonne réponse (+6 pts, le cheval accélère ; mauvaise = il ralentit),
     +20 pts à l'arrivée, +20 de plus si tout est juste. Questions : QCOURSE (fair3.js) + QSABLE (plage.js).
   - À plusieurs, sans questions : salle d'attente « Prêt » partagée (Firebase monde/plage), départ ensemble, points selon la place (CRSP).
   Arches de réponses : de gauche à droite vu par le cavalier (il regarde vers le nord, +z) = x qui diminue ; mêmes couleurs que les bulles (OPTC). ===== */
/* AE6 : d'un bout à l'autre de la plage (z -190 → 190) */
const BR={on:false,mode:'',ph:'',zS:-190,zE:190,gates:[],gi:0,good:0,earned:0,t0:0,goT:0,pz:0,slot:null,net:null,ready:false,myT:0};
SV.brBest=SV.brBest||0;
BR.lx=(i,z)=>BEACH.shore(z)+2.6-i*3.2;
/* arches de départ et d'arrivée */
function brArch(z,txt,col){const x0=BEACH.shore(z)+4.8,x1=BEACH.shore(z)-5.8,g=G(S,[(x0+x1)/2,0,z]);const w=x0-x1;
  [-w/2,w/2].forEach(dx=>{FM(CYL(.18,.2,4.4,10),tmap(stripeT(col,'#fff6ea',8),[1,3]),g,[dx,2.2,0],null,.004);FM(SPH(.28,12,10),SHINY(0xffc83a),g,[dx,4.55,0],null,0);colCirc(g.position.x+dx,z,.22)});
  const sm=new THREE.Mesh(new THREE.PlaneGeometry(w-.6,1),fsignMat(txt,{w:1400,h:200,bg:col}));sm.position.set(0,4,0);g.add(sm);const sb=sm.clone();sb.rotation.y=PI;sb.position.z=-.02;g.add(sb);return g}
brArch(BR.zS,'🏇 DÉPART · COURSE DE LA PLAGE','#e2384a');brArch(BR.zE,'🏁 ARRIVÉE · COURSE DE LA PLAGE','#2f6ae0');
{const p=G(S,[BEACH.shore(BR.zS-4)-6.6,0,BR.zS-4]);FM(CYL(.06,.07,2.2,8),WOOD(0x6b4a34),p,[0,1.1,0],null,.003);colCirc(p.position.x,p.position.z,.1);
 const sm=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.1),fsignMat('Course de la plage : viens à cheval !',{w:900,h:400,bg:'#e2384a'}));sm.position.set(0,2.2,0);sm.rotation.y=-PI/2;p.add(sm);const sb=sm.clone();sb.rotation.y=PI/2;p.add(sb)}
DESTX.push(()=>['🏇 Course de la plage',BEACH.shore(BR.zS-6)-3,BR.zS-6,'#e2384a']);

function brHud(){const H=$('gameHud');if(!BR.on){if(H.dataset.k==='plage'){H.hidden=true;H.dataset.k=''}return}H.hidden=false;H.dataset.k='plage';
  const el=BR.ph==='go'?Math.max(0,performance.now()/1000-BR.t0):0;
  if(BR.mode==='solo'){const g=BR.gates[BR.gi];$('ghT').textContent='Course de la plage · passe sous l’arche de la bonne réponse';
    $('ghP').innerHTML=g?`<b style="background:#e2384a">${esc(g.q[0].replace('___','……'))}</b>`:`<b style="background:#2f6ae0">Fonce vers l’ARRIVÉE !</b>`;
    $('ghS').innerHTML=`<span>Porte ${Math.min(BR.gi+1,BR.gates.length)}/${BR.gates.length}</span><span>⏱ ${el.toFixed(1)} s</span><span style="color:#ffd84a">+${BR.earned} pts</span>`;
    $('ghO').innerHTML=g?g.opts.map((w,k)=>`<span class="opt" style="--c:${OPTC[k]}">${esc(w)}</span>`).join(''):''}
  else{$('ghT').textContent='Course de la plage · à plusieurs';const P=(BR.net&&BR.net.players)||{};
    $('ghP').innerHTML=`<b style="background:#2f6ae0">${BR.ph==='lobby'?(BR.ready?'Prêt(e) ! On attend les autres…':'Touche « ✅ Prêt » quand tu es prêt(e)'):BR.ph==='ready'?'Attention…':BR.myT?'Arrivé(e) en '+BR.myT.toFixed(1)+' s !':'Galope jusqu’à l’ARRIVÉE !'}</b>`;
    $('ghS').innerHTML=BR.ph==='lobby'?Object.keys(P).map(k=>`<span>${P[k].r?'✅':'⏳'} ${esc(String(P[k].n||'?').slice(0,14))}</span>`).join('')+(Object.keys(P).length<2?'<span>Il faut au moins 2 joueurs</span>':''):`<span>⏱ ${(BR.myT||el).toFixed(1)} s</span>`;$('ghO').innerHTML=''}}
function brSlot(k){const z=BR.zS+1.5-Math.floor(k/4)*3;return [BEACH.shore(z)+2.6-(k%4)*2.3,z]}
function brClearGates(){BR.gates.forEach(g=>freeObj(g.g));BR.gates=[]}
function brBegin(mode){const h=RIDE.h;if(!RIDE.on||!h){toast('Monte d’abord sur ton cheval !');return false}if(typeof ownHorse==='function'&&!ownHorse(h)){toast('Il faut ton propre cheval : ceux du club restent à la carrière. Achète un cheval à l’écurie !');return false}if(BR.on)return false;
  BR.on=true;BR.mode=mode;BR.gi=0;BR.good=0;BR.earned=0;BR.myT=0;BR.ready=false;BR.slot=brSlot(1);BR.pz=BR.zS;brClearGates();cy=PI;cp=.3;return true}
function brCount(){BR.ph='ready';BR.goT=performance.now()/1000+3;let n=3;toast('3…');const tick=()=>{n--;if(!BR.on)return;if(n>0){toast(n+'…');setTimeout(tick,1000)}else{toast('Partez ! 🏇');try{SFX.play('neigh')}catch(e){}}};setTimeout(tick,1000)}
/* seul, avec questions */
function brSolo(){if(!brBegin('solo'))return;const L=fshuffle(QCOURSE.concat(typeof QSABLE!=='undefined'?QSABLE:[])).slice(0,6);
  L.forEach((q,k)=>{const z=BR.zS+(k+1)*(BR.zE-BR.zS)/(L.length+1)/* AE6 : portes espacées sur toute la plage (≈ 54 m) */,opts=fshuffle([q[1],...q[2]]),g=G(S);
    opts.forEach((w,i)=>{const x=BR.lx(i,z),a=G(g,[x,0,z]),col=parseInt(OPTC[i].slice(1),16);[-1.35,1.35].forEach(dx=>FM(CYL(.09,.1,2.9,8),PLAIN(col),a,[dx,1.45,0],null,.003));FM(rbox(2.9,.24,.24,.06,1),PLAIN(col),a,[0,2.95,0],null,.003);
      const t=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1),new THREE.MeshBasicMaterial({map:tagTex(w,OPTC[i]),transparent:true}));t.position.set(0,3.75,0);t.rotation.y=PI;a.add(t);
      const n=new THREE.Mesh(new THREE.CircleGeometry(.22,20),new THREE.MeshBasicMaterial({map:discTex(String(i+1),OPTC[i]),transparent:true}));n.position.set(1.3,3.75,-.01);n.rotation.y=PI;a.add(n)});
    BR.gates.push({g,z,q,opts})});
  toast('Passe sous l’arche de la bonne réponse ! Les arches sont dans le même ordre que les bulles en haut.');brCount()}
/* fin */
function brStop(msg){if(!BR.on)return;if(BR.mode==='multi'&&typeof brLeaveNet==='function')brLeaveNet();BR.on=false;BR.ph='';brClearGates();brHud();if(msg)toast(msg)}
function brFinish(){const t=performance.now()/1000-BR.t0;BR.myT=t;
  if(BR.mode==='solo'){const n=BR.gates.length,bonus=20+(BR.good===n?20:0);addPts(bonus);BR.earned+=bonus;const rec=!SV.brBest||t<SV.brBest;if(rec){SV.brBest=+t.toFixed(1);save()}
    const p=RIDE.h?RIDE.h.root.position:pl.position;PA.burst(p.x,2.5,p.z,80,3,{c:()=>hueC(Math.random()),s:.12,life:1.4,h:2});try{SFX.play('fanfare')}catch(e){}
    const g=BR.good,e=BR.earned;brStop();gameEnd(rec?'Nouveau record : '+t.toFixed(1)+' s !':'Arrivée en '+t.toFixed(1)+' s',`${g} bonne${g>1?'s':''} réponse${g>1?'s':''} sur ${n} · +${e} pts · record : ${SV.brBest} s`,()=>brSolo());return}
  if(typeof brResultNet==='function')brResultNet(t);const rank=brRank(),pts=CRSP[Math.min(rank-1,3)];addPts(pts);toast((['🥇','🥈','🥉'][rank-1]||'🏅')+' '+rank+(rank>1?'e':'re')+' place en '+t.toFixed(1)+' s · +'+pts+' pts');
  try{SFX.play('fanfare')}catch(e){}setTimeout(()=>{if(BR.on&&BR.mode==='multi'&&BR.myT)brStop()},9000)}
function brRank(){const R=(BR.net&&BR.net.res)||{},id=BR.net&&BR.net.id;let r=1;Object.keys(R).forEach(k=>{if(typeof RNET!=='undefined'&&k===RNET.ME)return;const o=R[k];if(o&&o.id===id&&o.t<BR.myT)r++});return r}
VILLAGE.anim.push(()=>{if(!BR.on)return;if(!RIDE.on||!RIDE.h||AREA!=='out'){brStop('Tu n’es plus à cheval : course arrêtée.');return}
  const h=RIDE.h,p=h.root.position,now=performance.now()/1000;
  if(BR.ph==='lobby'||BR.ph==='ready'){const [x,z]=BR.slot;p.x=x;p.z=z;h.yaw=0;RIDE.spd=0;if(BR.ph==='ready'&&now>=BR.goT){BR.ph='go';BR.t0=now;BR.pz=p.z}brHud();return}
  if(BR.ph!=='go'){brHud();return}
  if(BR.myT){brHud();return}
  if(BR.mode==='solo'){const g=BR.gates[BR.gi];if(g&&BR.pz<g.z&&p.z>=g.z){let li=0,bd=1e9;for(let i=0;i<3;i++){const d=Math.abs(p.x-BR.lx(i,g.z));if(d<bd){bd=d;li=i}}
      const ok=bd<1.8&&g.opts[li]===g.q[1];if(ok){BR.good++;BR.earned+=6;addPts(6);RIDE.spd*=1.25;popText('+6',new V3(p.x,3,p.z));PA.burst(p.x,2.5,p.z,40,2.2,{c:()=>hueC(Math.random()),s:.1,life:1,h:1});try{SFX.play('coin')}catch(e){}}
      else{RIDE.spd*=.35;toast((bd<1.8?'Raté':'Tu as raté les arches')+' : il fallait « '+g.q[1]+' »');try{SFX.play('error')}catch(e){}}
      freeObj(g.g);g.g=null;BR.gi++}}
  if(BR.pz<BR.zE&&p.z>=BR.zE&&(BR.mode!=='solo'||BR.gi>=BR.gates.length)){BR.pz=p.z;brFinish();return}
  if(Math.abs(p.x-BEACH.shore(p.z))>22||p.z<BR.zS-30||p.z>BR.zE+30){brStop('Tu es sorti(e) de la piste : course arrêtée.');return}
  BR.pz=p.z;brHud()});
CTXP.push(()=>{if(AREA!=='out')return [];const out=[];
  if(BR.on){if(BR.mode==='multi'&&BR.ph==='lobby'&&!BR.ready)out.push({label:'✅ Prêt',prio:10,fn:()=>{BR.ready=true;if(typeof brReadyNet==='function')brReadyNet();brHud()}});
    out.push({label:'Quitter la course de la plage',prio:9,fn:()=>brStop('Course quittée.')});return out}
  const x=BR.lx(1,BR.zS),near=Math.hypot(pl.position.x-x,pl.position.z-BR.zS)<12;if(!near)return [];
  if(!RIDE.on){out.push({label:'🏇 Course de la plage (viens à cheval)',prio:5,fn:()=>toast('La course se fait à cheval : va chercher ton cheval (Actions → Siffler mon cheval) !')});return out}
  out.push({label:'🏇 Course de la plage · seul(e) avec questions',prio:8,fn:brSolo});
  if(typeof brJoinNet==='function')out.push({label:'🏁 Course de la plage · à plusieurs',prio:8,fn:()=>{if(brBegin('multi')){BR.ph='lobby';brJoinNet();brHud()}}});return out});

/* ---------- à plusieurs (en ligne) : monde/plage = {id, by, n, st, players {uid:{n,r}}, res {uid:{n,t,id}}} ---------- */
if(typeof NET!=='undefined'&&NET.on&&typeof RNET!=='undefined'&&RNET.ref){const R_=RNET.ref('monde/plage'),ME=RNET.ME;let seen=0;
  const open=v=>v&&v.id&&v.st!=='go'&&Date.now()-v.id<300000;
  window.brJoinNet=()=>{const v=BR.net;if(open(v)){BR.net.idMe=v.id;RNET.ref('monde/plage/players/'+ME).set({n:NET.nom,r:false}).catch(()=>{})}
    else{const id=Date.now();R_.set({id,by:ME,n:NET.nom,t:RNET.TS,players:{[ME]:{n:NET.nom,r:false}}}).catch(()=>toast('Course à plusieurs pas encore activée (règles Firebase à mettre à jour).'))}
    try{RNET.ref('monde/plage/players/'+ME).onDisconnect().remove()}catch(e){}};
  window.brReadyNet=()=>{RNET.ref('monde/plage/players/'+ME+'/r').set(true).catch(()=>{})};
  window.brLeaveNet=()=>{if(BR.ph==='lobby')RNET.ref('monde/plage/players/'+ME).remove().catch(()=>{})};
  window.brResultNet=t=>{if(BR.net)RNET.ref('monde/plage/res/'+ME).set({n:NET.nom,t:+t.toFixed(2),id:BR.net.id}).catch(()=>{})};
  R_.on('value',s=>{const v=s.val();BR.net=v;
    if(v&&v.id&&v.id!==seen&&v.by!==ME&&open(v)){seen=v.id;if(!BR.on)RNET.netPop('🏇 '+String(v.n||'Un copain').slice(0,16)+' lance une course de chevaux sur la plage : viens au départ à cheval !')}
    if(!BR.on||BR.mode!=='multi'||!v)return;const P=v.players||{},L=Object.keys(P).sort();
    if(BR.ph==='lobby'){const k=L.indexOf(ME);BR.slot=brSlot(k<0?0:k);const ok=L.length>=2&&L.includes(ME)&&L.every(q=>P[q]&&P[q].r);
      if(ok&&v.st!=='go'&&L[0]===ME)R_.child('st').set('go').catch(()=>{});if(v.st==='go'&&L.includes(ME))brCount()}
    brHud()})}
