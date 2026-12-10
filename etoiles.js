'use strict';
/* ===== Deux grosses étoiles dans le ciel (v131, chargé après vol.js) =====
   On les atteint en volant (ailes, jetpack, compagnon volant, fusion, effet « fait voler », licorne ailée).
   - « Étoile des mots » (ETOS[0]) : jeu de français « Les anneaux des mots » (ETM) : 3 anneaux de couleur, traverser celui
     de la bonne réponse (points, dans BONUSJ).
   - « Étoile de la course » (ETOS[1]) : course d'anneaux entre joueurs (ECR), même principe que la course de voiliers :
     seulement entre joueurs connectés (2 ou plus), salle d'attente « ✅ Prêt », attente CRSWAIT s, places sur la ligne
     de départ ; en ligne dans reseau2.js (monde/ciel). Points selon la place (CRSP). */
const ETOS=[{k:'mots',n:'Étoile des mots',x:-40,y:32,z:-20,c:0xffd84a,css:'#d8a800'},{k:'course',n:'Étoile de la course',x:40,y:32,z:-20,c:0x7ad8ff,css:'#2a8ad8'}];
/* qui vole et où : la licorne ailée (son dos) ou Nova */
function flyAny(){return (RIDE.on&&RIDE.h&&RIDE.h.ailee)||(typeof flyCan==='function'&&flyCan()&&!RIDE.on)}
function fpos(){if(RIDE.on&&RIDE.h){const p=RIDE.h.root.position;return {x:p.x,y:p.y+1.3,z:p.z,yaw:RIDE.h.yaw,lic:true}}const p=pl.position,s=pl.scale.y||1;return {x:p.x,y:p.y+.9*s,z:p.z,yaw,lic:false}}
/* tenir le volant immobile en l'air (salle d'attente, compte à rebours) ; Y = hauteur du centre */
function fhold(x,z,Y,yw){if(RIDE.on&&RIDE.h&&RIDE.h.ailee){const h=RIDE.h,p=h.root.position;p.x=x;p.z=z;h.yaw=yw;h.root.rotation.y=yw;RIDE.spd=0;RIDE.y=Math.max(RIDE.y,1);RIDE.hh=Y-1.3}
  else{pl.position.x=x;pl.position.z=z;pl.position.y=Y-.9;FLY.h=Y-.9;vy=0;yaw=yw}}
/* ---------- les deux étoiles : étoile à 5 branches en relief, halo, nom en dessous ---------- */
function etoGeo(R,r,d){const sh=new THREE.Shape();for(let i=0;i<10;i++){const a=i*PI/5,q=i%2?r:R;const x=Math.sin(a)*q,y=Math.cos(a)*q;i?sh.lineTo(x,y):sh.moveTo(x,y)}sh.closePath();
  const g=new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelThickness:d*.35,bevelSize:R*.06,bevelSegments:2});g.translate(0,0,-d/2);return g}
function glowTex(col){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,col);g.addColorStop(.35,col+'88');g.addColorStop(1,col+'00');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)}
ETOS.forEach(e=>{const g=G(S,[e.x,e.y,e.z]);e.g=g;const st=new THREE.Mesh(etoGeo(4.2,1.8,1.2),LIT(e.c));g.add(st);e.st=st;
  const in2=new THREE.Mesh(etoGeo(2.2,.95,1.5),LIT(0xffffff));in2.position.z=.05;st.add(in2);
  const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(e.k==='mots'?'#ffe680':'#9ae0ff'),transparent:true,depthWrite:false,fog:false}));halo.scale.set(18,18,1);g.add(halo);
  const lb=new THREE.Sprite(new THREE.SpriteMaterial({map:signTex(e.n,e.css,'#fff',512,128),depthTest:false}));lb.scale.set(8,2,1);lb.position.y=-6;lb.renderOrder=10;g.add(lb);
  const ic=new THREE.Sprite(new THREE.SpriteMaterial({map:signTex(e.k==='mots'?'📚 Jeu des anneaux':'🏁 Course entre joueurs','#ffffff',e.css,512,128),depthTest:false}));ic.scale.set(6.4,1.6,1);ic.position.y=-8;ic.renderOrder=10;g.add(ic)});
VILLAGE.anim.push(t=>{ETOS.forEach((e,i)=>{/* toujours tournée vers la caméra (jamais vue par la tranche), avec un petit balancement */e.st.rotation.y=Math.atan2(C.position.x-e.x,C.position.z-e.z)+Math.sin(t*.9+i)*.35;e.st.rotation.z=Math.sin(t*.5+i)*.15;e.g.position.y=e.y+Math.sin(t*.8+i)*.5});
  /* petites étincelles autour quand on est près */const f=fpos();ETOS.forEach(e=>{const d=Math.hypot(f.x-e.x,f.y-e.y,f.z-e.z);if(d<40&&Math.random()<.3)PA.emit(e.x+rnd(-5,5),e.y+rnd(-5,5),e.z+rnd(-5,5),0,rnd(-.3,.3),0,{c:e.c,s:.12,life:1.2,h:0})})});
DESTX.push(()=>ETOS.map(e=>['⭐ '+e.n+' (dans le ciel, il faut voler)',e.x+3,e.z+3,e.css]));
const etoNear=e=>{const f=fpos();return Math.hypot(f.x-e.x,f.y-e.y,f.z-e.z)<11};
/* bulle d'aide la première fois qu'on approche en volant */
{const told={};VILLAGE.anim.push(t=>{if(AREA!=='out'||!flyAny())return;ETOS.forEach(e=>{const n=etoNear(e);if(n&&!told[e.k]){told[e.k]=1;toast(e.k==='mots'?'⭐ L’Étoile des mots ! Ouvre « Actions » pour jouer aux anneaux des mots.':'⭐ L’Étoile de la course ! Ouvre « Actions » pour lancer une course d’anneaux avec tes copains.')}if(!n&&told[e.k]&&!etoNearFar(e))told[e.k]=0})})}
function etoNearFar(e){const f=fpos();return Math.hypot(f.x-e.x,f.y-e.y,f.z-e.z)<40}
CTXP.push(()=>{if(AREA!=='out'||!flyAny())return [];const out=[];
  if(ETM.on)out.push({label:'Arrêter les anneaux des mots',prio:9,air:1,fn:etmStop});else if(etoNear(ETOS[0])&&!ECR.on)out.push({label:'⭐ Jouer : les anneaux des mots',prio:9,air:1,fn:etmStart});
  if(ECR.on)out.push({label:'Quitter la course d’anneaux',prio:9,air:1,fn:()=>{ecrStop();toast('Course quittée.')}});else if(etoNear(ETOS[1])&&!ETM.on)out.push({label:'🏁 Course d’anneaux avec les copains',prio:9,air:1,fn:()=>ecrStart()});
  return out});

/* ---------- 1. jeu de français : « Les anneaux des mots » (5e) ---------- */
const QETM=[
 ['Les étoiles ___ (briller, imparfait) dans la nuit.','brillaient',['brillait','brillèrent']],['Demain, tu ___ (voir, futur) la Grande Ourse.','verras',['voiras','verrais']],
 ['Hier soir, une étoile filante ___ (passer, passé simple) dans le ciel.','passa',['passait','passat']],['Il faut que tu ___ (faire, subjonctif) un vœu.','fasses',['fais','feras']],
 ['Les comètes que nous avons ___ (apercevoir) étaient belles.','aperçues',['aperçu','aperçus']],['Les astronautes se sont ___ (préparer).','préparés',['préparé','préparer']],
 ['Classe grammaticale de « brillante » dans « une étoile brillante » :','adjectif',['adverbe','nom']],['Classe grammaticale de « doucement » :','adverbe',['adjectif','verbe']],
 ['Fonction de « la Lune » dans « La Lune éclaire la plage » :','sujet',['COD','COI']],['Fonction de « aux étoiles » dans « Il parle aux étoiles » :','COI',['COD','sujet']],
 ['« La Lune nous sourit » est une :','personnification',['comparaison','hyperbole']],['« Le ciel est un océan d’étoiles » est une :','métaphore',['comparaison','énumération']],
 ['« Brillant comme un diamant » est une :','comparaison',['métaphore','personnification']],['Synonyme de « scintiller » :','étinceler',['s’éteindre','trembler']],
 ['Antonyme de « obscur » :','lumineux',['sombre','noir']],['Pluriel de « un ciel étoilé » (poésie) :','des cieux étoilés',['des ciels étoilés','des cieux étoilé']],
 ['« Ces » ou « ses » : « Regarde ___ étoiles là-haut ! »','ces',['ses','c’est']],['« Son » ou « sont » : « Les étoiles ___ très loin. »','sont',['son','sons']],
 ['« Ou » ou « où » : « ___ se trouve l’Étoile du Berger ? »','Où',['Ou','Houx']],['Mot de la même famille que « étoile » :','étoilé',['étole','toile']],
 ['Le suffixe de « lumineux » est :','-eux',['lumi-','-neux-']],['Accord : « Des nuits ___ » (étoilé)','étoilées',['étoilés','étoilée']],
 ['Dans la mythologie, qui porte le ciel sur ses épaules ?','Atlas',['Hercule','Zeus']],['Infinitif de « nous apercevions » :','apercevoir',['apercevir','apercer']],
 ['Mode de « Regarde le ciel ! » :','impératif',['indicatif','subjonctif']],['Temps de « nous aurons vu » :','futur antérieur',['futur simple','passé composé']]];
const ETM={on:false,q:null,qi:0,list:[],hearts:3,earned:0,streak:0,rings:[],wait:0,row:null,t:0};
function etmClear(){ETM.rings.forEach(r=>freeObj(r.g));ETM.rings=[];ETM.row=null}
/* 3 anneaux alignés devant soi, à sa hauteur ; k=0 à gauche vu du joueur, k=2 à droite (comme les bulles du haut, OPTC[k]) */
function etmSpawn(opts){etmClear();const f=fpos(),y=f.yaw,fx=Math.sin(y),fz=Math.cos(y),rx=-Math.cos(y),rz=Math.sin(y);
  const H=clamp(f.y+.5,4,40),cx=clamp(f.x+fx*24,-BOUND+8,BOUND-8),cz=clamp(f.z+fz*24,-BOUND+8,BOUND-8);ETM.row={cx,cz,H};
  opts.forEach((w,k)=>{const s=k-1,x=cx+rx*s*8,z=cz+rz*s*8,col=OPTC[k],c=parseInt(col.slice(1),16),g=G(S,[x,H,z]);g.rotation.y=y;
    g.add(new THREE.Mesh(new THREE.TorusGeometry(2.8,.3,12,40),LIT(c)));g.add(new THREE.Mesh(new THREE.TorusGeometry(3.15,.07,6,40),LIT(0xffffff)));
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tagTex(w,col),depthTest:false}));sp.scale.set(5.6,2.3,1);sp.position.y=4.4;sp.renderOrder=11;g.add(sp);
    ETM.rings.push({g,x,z,y:H,w,ok:w===ETM.q[1],ph:Math.random()*9})});etmHud()}
function etmNext(){etmClear();if(ETM.hearts<=0||ETM.qi>=ETM.list.length){etmEnd();return}const q=ETM.q=ETM.list[ETM.qi++];etmSpawn(fshuffle([q[1],...q[2]]))}
function etmHud(){const q=ETM.q;$('ghT').textContent='Les anneaux des mots · vole à travers la bonne réponse';$('ghP').innerHTML=q?`<b style="background:#d8a800">${esc(q[0].replace('___','……'))}</b>`:'';
  $('ghS').innerHTML='<i class="h"></i>'.repeat(ETM.hearts)+'<i class="h off"></i>'.repeat(3-ETM.hearts)+`<span>Question ${ETM.qi}/${ETM.list.length}</span><span style="color:#ffd84a">+${ETM.earned} pts</span>`;
  $('ghO').innerHTML=ETM.rings.map((r,k)=>`<span class="opt" style="--c:${OPTC[k]}">${esc(r.w)}</span>`).join('')}
function etmStart(){if(!flyAny()||ECR.on)return;if(typeof SKY!=='undefined'&&SKY.on)skyStop();ETM.on=true;ETM.qi=0;ETM.hearts=3;ETM.earned=0;ETM.streak=0;ETM.wait=0;ETM.list=fshuffle(QETM).slice(0,8);
  $('gameHud').hidden=false;$('gameHud').dataset.k='mots';etmNext();toast('Vole à travers l’anneau de la bonne réponse ! (Saut = monter, « Descendre » = descendre)')}
function etmStop(){ETM.on=false;etmClear();$('gameHud').hidden=true}
function etmEnd(){const e=ETM.earned,h=ETM.hearts,n=ETM.qi;etmStop();gameEnd(h>0?'Bravo, étoile des mots !':'Plus de vies !',`${n} question(s) · +${e} pts`,()=>{if(flyAny())etmStart()})}
{const _ss=skyStart;skyStart=function(){if(ETM.on||ECR.on){toast('Termine d’abord ton jeu dans le ciel !');return}return _ss.apply(this,arguments)}}
VILLAGE.anim.push(t=>{if(!ETM.on)return;if(!flyAny()||AREA!=='out'){etmStop();toast('Tu ne voles plus : le jeu des anneaux s’arrête.');return}const dt=clamp(t-(ETM.t||t),0,.05);ETM.t=t;
  ETM.rings.forEach(r=>{r.g.position.y=r.y+Math.sin(t*1.3+r.ph)*.2;r.g.children[0].rotation.z=t*.6});
  if(ETM.wait>0){ETM.wait-=dt;if(ETM.wait<=0)etmNext();return}
  const f=fpos();
  for(const r of ETM.rings){if(Math.hypot(f.x-r.x,f.y-r.g.position.y,f.z-r.z)<2.9){
    if(r.ok){ETM.streak++;const pts=15+Math.min(4,ETM.streak-1)*5;ETM.earned+=pts;addPts(pts);popText('+'+pts,new V3(r.x,r.y+2,r.z));PA.burst(r.x,r.y,r.z,70,3,{c:()=>hueC(Math.random()),s:.12,life:1.2,h:1});toast('Bonne réponse !')}
    else{ETM.hearts--;ETM.streak=0;PA.burst(r.x,r.y,r.z,30,2,{c:0xdddddd,s:.14,life:.9,h:0});toast(`Raté : il fallait « ${ETM.q[1]} »`)}
    ETM.wait=1.3;etmClear();etmHud();return}}
  /* anneaux dépassés ou trop loin : ils reviennent devant (même question, même ordre) */
  const R=ETM.row;if(R){const ahead=(R.cx-f.x)*Math.sin(f.yaw)+(R.cz-f.z)*Math.cos(f.yaw),far=Math.hypot(R.cx-f.x,R.cz-f.z);
    if(far>70||(ahead<-10&&far>16)){etmSpawn(ETM.rings.map(r=>r.w));toast('Les anneaux se sont replacés devant toi !')}}});

/* ---------- 2. course d'anneaux entre joueurs (comme la course de voiliers) ---------- */
const ECR={on:false,ph:'',ready:false,waitT:0,my:0,myT:0,others:[],plist:null,pinfo:null,online:null,t0:0,marks:[],cps:[]};
/* le circuit : 8 anneaux autour de l'Étoile de la course, à des hauteurs différentes ; le dernier (doré) = l'arrivée */
/* AD3 : circuit beaucoup plus grand (anneaux à 60-75 m les uns des autres, rayon 85 à 125 m autour de l'étoile, hauteur 20 à 46 m), anneaux 2× plus grands */
{const e=ETOS[1],N=10,Rr=a=>105+20*Math.sin(a*3+.6),hs=[24,34,20,40,28,46,22,36,30,26];const P=a=>[e.x+Math.sin(a)*Rr(a),e.z+Math.cos(a)*Rr(a)];
  for(let i=1;i<=N;i++){const a=i*TAU/N-(i===N?.06:0),[x,z]=P(a),[x2,z2]=P(a+.01),ty=Math.atan2(x2-x,z2-z);ECR.cps.push([x,hs[i-1],z,ty])}
  {const a=.12,[x,z]=P(a),[x2,z2]=P(a+.01);ECR.start=[x,26,z,Math.atan2(x2-x,z2-z)]}
  ECR.cps.forEach(([x,y,z,ty],i)=>{const last=i===ECR.cps.length-1,g=G(S,[x,y,z]);g.rotation.y=ty;const m=LIT(last?0xffd84a:0x7ad8ff);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(8,.8,12,56),m);g.add(ring);g.add(new THREE.Mesh(new THREE.TorusGeometry(8.9,.18,6,56),LIT(0xffffff)));
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:signTex(last?'ARRIVÉE':String(i+1),last?'#e2384a':'#2a8ad8','#fff',256,128),depthTest:false}));sp.scale.set(last?8:4.8,last?4:2.4,1);sp.position.y=11.2;sp.renderOrder=10;g.add(sp);
    g.visible=false;ECR.marks.push({g,ring,sp})})}
function ecrSlot(k){const [sx,sy,sz,yw]=ECR.start,l=k===0?0:(k%2?-1:1)*Math.ceil(k/2)*4,rx=-Math.cos(yw),rz=Math.sin(yw);return [sx+rx*l-Math.sin(yw)*(k%2)*2,sy,sz+rz*l-Math.cos(yw)*(k%2)*2,yw]}
function ecrLayout(){const L=ECR.plist||[],me=typeof RNET!=='undefined'&&RNET.ME?L.indexOf(RNET.ME):-1;ECR.myPos=ecrSlot(me>=0?me:0);const [x,y,z,yw]=ECR.myPos;fhold(x,z,y,yw);if(ECR.ph==='lobby')cy=yw+PI}
function ecrRank(){let r=1;(ECR.others||[]).forEach(o=>{if(o.t&&(!ECR.myT||o.t<ECR.myT))r++});return r}
function ecrHud(){const n=ECR.cps.length,el=Math.max(0,performance.now()/1000-ECR.t0);$('ghT').textContent='Course d’anneaux · '+(ECR.ph==='go'?'traverse les anneaux dans l’ordre':ECR.ph==='lobby'?(ECR.ready?'en attente des autres joueurs…':'clique « ✅ Prêt »'):'prépare-toi…');
  if(ECR.ph==='lobby'){const L=(ECR.plist||[]).map(k=>{const p=(ECR.pinfo||{})[k]||{};return `<span>${p.r?'✅':'⏳'} ${esc(String(p.n||'?').slice(0,14))}</span>`}).join('');
    const wl=ECR.waitT?Math.max(0,Math.ceil(ECR.waitT-performance.now()/1000)):0;
    $('ghP').innerHTML=`<b style="background:#2a8ad8">${wl?'Départ dans '+wl+' s… d’autres joueurs peuvent encore rejoindre':ECR.ready?'Prêt(e) ! On attend les autres…':'Clique « ✅ Prêt » pour commencer'}</b>`;$('ghS').innerHTML=L+((ECR.plist||[]).length<2?'<span>En attente d’un autre joueur…</span>':'');$('ghO').innerHTML='';return}
  $('ghP').innerHTML=`<b style="background:#2a8ad8">${ECR.my>=n?'Arrivé(e) !':ECR.my===n-1?'Fonce vers l’ARRIVÉE':'Anneau '+(ECR.my+1)+' / '+(n-1)}</b>`;
  $('ghS').innerHTML=`<span>⏱ ${el.toFixed(1)} s</span><span style="color:#ffd84a">${ecrRank()}e place</span>`;$('ghO').innerHTML=''}
function ecrStart(online){if(!flyAny()||ECR.on)return;if(!online&&typeof ecrAnnounce!=='function'){toast('La course d’anneaux se joue à 2 joueurs ou plus : connecte-toi avec ton compte pour défier tes copains !');return}
  if(ETM.on)etmStop();if(typeof SKY!=='undefined'&&SKY.on)skyStop();
  ECR.on=true;ECR.ph='lobby';ECR.ready=false;ECR.waitT=0;ECR.my=0;ECR.myT=0;ECR.others=[];ECR.abSeen=null;ECR.plist=null;ECR.online=online||null;ECR.marks.forEach(m=>m.g.visible=true);
  ecrLayout();ECR.t0=performance.now()/1000+1e6;$('gameHud').hidden=false;$('gameHud').dataset.k='anneaux';ecrHud();
  if(!online&&typeof ecrAnnounce==='function')ecrAnnounce();
  toast(online?'Clique « ✅ Prêt » quand tu es prêt(e) !':'Course annoncée aux copains ! Elle part quand au moins 2 joueurs l’ont rejointe et que tous sont prêts.')}
function ecrGo(){if(!ECR.on||ECR.ph!=='lobby')return;ECR.ph='ready';ECR.waitT=0;if(typeof ecrStartedNet==='function')ecrStartedNet();ecrLayout();ECR.t0=performance.now()/1000+3;
  let n=3;toast('3…');const tick=()=>{n--;if(!ECR.on)return;if(n>0){toast(n+'…');setTimeout(tick,1000)}else{ECR.ph='go';toast('Partez ! Traverse les anneaux dans l’ordre.');try{SFX.play('pop')}catch(_){}}};setTimeout(tick,1000)}
function ecrReady(){if(!ECR.on||ECR.ph!=='lobby'||ECR.ready)return;ECR.ready=true;ecrHud();if(ECR.online&&typeof ecrReadyNet==='function'){ecrReadyNet();toast('Tu es prêt(e) ! On attend les autres joueurs…')}}
function ecrStop(){if(ECR.on&&typeof ecrLeaveNet==='function')ecrLeaveNet();ECR.on=false;if(typeof ECRA!=='undefined')ECRA.hidden=true;ECR.ph='';ECR.marks.forEach(m=>m.g.visible=false);$('gameHud').hidden=true}
function ecrFinish(){ECRA.hidden=true;const t=ECR.myT,rank=ecrRank(),pts=CRSP[Math.min(rank-1,3)];addPts(pts);
  const list=[{n:(typeof CHN==='function'?CHN():'Toi')+' (toi)',t}].concat((ECR.others||[]).map(o=>({n:o.n+' 👫',t:o.t,ab:o.ab})));list.sort((a,b)=>(a.t||1e9)-(b.t||1e9));const med=['🥇','🥈','🥉'];
  setTimeout(()=>{ecrStop();gameEnd(rank===1?'Victoire dans le ciel ! 🏆':rank<=3?'Sur le podium !':'Course terminée',`${rank}e place · +${pts} pts — `+list.slice(0,5).map((e,i)=>`${med[i]||(i+1)+'.'} ${e.n} ${e.t?e.t.toFixed(1)+' s':e.ab?'a quitté':'…'}`).join(' · '),()=>{if(flyAny())ecrStart()})},1200)}
/* bouton « ✅ Prêt » (salle d'attente) */
const ECRR=document.createElement('button');ECRR.className='rb ctx';ECRR.id='ecrR';ECRR.hidden=true;ECRR.textContent='✅ Prêt';ECRR.style.background='#2f9a5a';ECRR.style.color='#fff';$('acts').querySelector('.stack').prepend(ECRR);
ECRR.addEventListener('click',e=>{e.stopPropagation();ecrReady()});
VILLAGE.anim.push(t=>{{const r=ECR.on&&ECR.ph==='lobby'&&!ECR.ready;if(ECRR.hidden===r)ECRR.hidden=!r}if(!ECR.on)return;
  if(!flyAny()||AREA!=='out'){ecrStop();toast('Tu ne voles plus : tu quittes la course d’anneaux.');return}
  const now=performance.now()/1000,n=ECR.cps.length;if(ECR.ph==='lobby'&&ECR.waitT&&now>=ECR.waitT)ecrGo();
  if(ECR.ph!=='go'&&ECR.myPos){const [x,y,z,yw]=ECR.myPos;fhold(x,z,y,yw)}
  ECR.marks.forEach((m,i)=>{const nx=i===ECR.my;m.ring.scale.setScalar(nx?1+.06*Math.sin(t*5):1);m.sp.material.opacity=nx?1:.5});
  const f=fpos();if(ECR.ph==='go'&&ECR.my<n){const c=ECR.cps[ECR.my];if(Math.hypot(f.x-c[0],f.y-c[1],f.z-c[2])<9.2){ECR.my++;PA.burst(c[0],c[1],c[2],40,2.5,{c:()=>hueC(Math.random()),s:.12,life:1,h:1});try{SFX.play('pop')}catch(_){}
    if(ECR.my>=n){ECR.myT=now-ECR.t0;toast('Arrivée ! '+ECR.myT.toFixed(1)+' s');if(typeof ecrSendResult==='function')ecrSendResult(ECR.myT);ecrFinish()}else toast(ECR.my===n-1?'Dernier anneau : l’ARRIVÉE !':'Anneau '+ECR.my+' passé !')}}
  if(!ECR.myT)ecrHud();ecrArrow()});
/* AD3 : flèche qui montre l'anneau suivant tant qu'on ne le voit pas à l'écran (avec la distance) */
const ECRA=document.createElement('div');ECRA.id='ecrArrow';ECRA.hidden=true;ECRA.innerHTML='<b>➤</b><span></span>';document.body.appendChild(ECRA);
{const st=document.createElement('style');st.textContent='#ecrArrow{position:fixed;left:50%;top:50%;z-index:30;pointer-events:none;display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-50%)}#ecrArrow b{font-size:54px;line-height:1;color:#ffd84a;text-shadow:0 0 6px #1f1a2b,0 2px 0 #1f1a2b}#ecrArrow span{font:800 14px/1.2 system-ui,sans-serif;color:#fff;background:rgba(31,26,43,.75);border-radius:10px;padding:2px 8px;margin-top:2px}';document.head.appendChild(st)}
const _ecrV=new V3();
function ecrArrow(){const n=ECR.cps.length;const show=ECR.on&&ECR.ph==='go'&&ECR.my<n;if(!show){if(!ECRA.hidden)ECRA.hidden=true;return}
  const c=ECR.cps[ECR.my];_ecrV.set(c[0],c[1],c[2]).project(C);let x=_ecrV.x,y=_ecrV.y;const behind=_ecrV.z>1;if(behind){x=-x;y=-y}
  const vis=!behind&&Math.abs(x)<.9&&Math.abs(y)<.85;if(vis){if(!ECRA.hidden)ECRA.hidden=true;return}
  const a=Math.atan2(-y,x),R_=Math.min(innerWidth,innerHeight)*.3;ECRA.hidden=false;ECRA.style.left=(innerWidth/2+Math.cos(a)*R_)+'px';ECRA.style.top=(innerHeight/2+Math.sin(a)*R_)+'px';
  ECRA.firstChild.style.transform='rotate('+a+'rad)';const f=fpos();ECRA.lastChild.textContent=(ECR.my===n-1?'ARRIVÉE · ':'Anneau '+(ECR.my+1)+' · ')+Math.round(Math.hypot(f.x-c[0],f.y-c[1],f.z-c[2]))+' m'}
