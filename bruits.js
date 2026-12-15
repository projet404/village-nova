'use strict';
/* ===== AU6 + AU13 (14 déc.) : bruitages des objets de la maison, chasse d'eau, faire caca =====
   Sons fabriqués par le jeu (Web Audio, comme audio.js) : BRU.play(nom, volume).
   AU6 : chaque façon d'utiliser un meuble (seatBegin de plan.js, meubles2.js) a son bruit ; chasse d'eau en quittant les toilettes.
   AU13 : « 💩 Faire caca » dans Actions et sur les toilettes (bouton fAlt) : +2 pts sur les toilettes, -10 pts dans la rue ;
   toutes les 2 h de jeu (temps réel, page ouverte) une fenêtre « envie de faire caca » (SV.cacaT, secondes de jeu cumulées). */
const BRU=(()=>{
  let nb=null;const C=()=>typeof SFX!=='undefined'&&!SFX.muted&&!SFX.fxOff?SFX.ctx:null;
  const noiseBuf=c=>{if(nb&&nb.sampleRate===c.sampleRate)return nb;nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return nb};
  const out=(c,v)=>{const g=c.createGain();g.gain.value=v;g.connect(c.destination);return g};
  /* bruit filtré : t départ, d durée, f fréquence (ou [début,fin]), q, v volume, a attaque, typ filtre */
  function nz(c,o,dst){const T=c.currentTime+(o.t||0),s=c.createBufferSource();s.buffer=noiseBuf(c);const f=c.createBiquadFilter();f.type=o.typ||'bandpass';const fr=Array.isArray(o.f)?o.f:[o.f||1000,o.f||1000];
    f.frequency.setValueAtTime(fr[0],T);f.frequency.exponentialRampToValueAtTime(Math.max(20,fr[1]),T+o.d);f.Q.value=o.q||1;const g=c.createGain();g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(o.v||.3,T+(o.a||.01));
    g.gain.exponentialRampToValueAtTime(.0008,T+o.d);s.connect(f);f.connect(g);g.connect(dst);s.start(T,Math.random()*1.2);s.stop(T+o.d+.05)}
  function tn(c,o,dst){const T=c.currentTime+(o.t||0),os=c.createOscillator();os.type=o.w||'sine';const fr=Array.isArray(o.f)?o.f:[o.f,o.f];os.frequency.setValueAtTime(fr[0],T);os.frequency.exponentialRampToValueAtTime(Math.max(20,fr[1]),T+o.d);
    const g=c.createGain();g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(o.v||.2,T+(o.a||.01));g.gain.exponentialRampToValueAtTime(.0008,T+o.d);os.connect(g);g.connect(dst);os.start(T);os.stop(T+o.d+.05)}
  const S={
    flush(c,d){nz(c,{f:[600,250],d:2.6,q:.6,v:.5,a:.15,typ:'lowpass'},d);nz(c,{f:[1800,700],d:2.2,q:2,v:.18,a:.3},d);for(let i=0;i<7;i++)tn(c,{t:1.4+i*.17+Math.random()*.08,f:[300+Math.random()*200,700],d:.09,v:.08},d)},
    water(c,d){nz(c,{f:2600,d:2,q:.8,v:.22,a:.2},d);for(let i=0;i<10;i++)tn(c,{t:Math.random()*1.8,f:[900+Math.random()*700,1800],d:.05,v:.05},d)},
    sizzle(c,d){nz(c,{f:5000,d:2.6,q:.5,v:.16,a:.2,typ:'highpass'},d);for(let i=0;i<18;i++)nz(c,{t:Math.random()*2.4,f:3500,d:.03,q:3,v:.12},d)},
    page(c,d){nz(c,{f:[2500,4500],d:.25,q:1.2,v:.3,a:.05},d);nz(c,{t:.3,f:[2200,4000],d:.2,q:1.2,v:.2,a:.04},d)},
    slurp(c,d){tn(c,{f:[300,700],d:.35,w:'triangle',v:.12},d);nz(c,{f:[900,1600],d:.35,q:4,v:.12},d);tn(c,{t:.6,f:[200,150],d:.12,v:.15},d)},
    brush(c,d){for(let i=0;i<5;i++)nz(c,{t:i*.28,f:4200,d:.18,q:.7,v:.14,a:.06},d)},
    crackle(c,d){nz(c,{f:300,d:1.6,q:.6,v:.12,a:.2,typ:'lowpass'},d);for(let i=0;i<14;i++)nz(c,{t:Math.random()*1.5,f:2000+Math.random()*2000,d:.02,q:2,v:.25},d)},
    ding(c,d){tn(c,{f:1320,d:1.1,v:.12},d);tn(c,{f:1980,d:.8,v:.05},d)},
    creak(c,d){const T=c.currentTime,os=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter();os.type='sawtooth';os.frequency.setValueAtTime(110,T);os.frequency.linearRampToValueAtTime(160,T+.5);os.frequency.linearRampToValueAtTime(95,T+.8);
      f.type='bandpass';f.frequency.value=900;f.Q.value=6;g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(.18,T+.08);g.gain.exponentialRampToValueAtTime(.001,T+.85);os.connect(f);f.connect(g);g.connect(d);os.start(T);os.stop(T+.9)},
    squeak(c,d){tn(c,{f:[900,1500],d:.15,w:'triangle',v:.14},d);tn(c,{t:.2,f:[1400,900],d:.15,w:'triangle',v:.12},d)},
    sparkle(c,d){for(let i=0;i<9;i++)tn(c,{t:i*.07,f:[1600+i*220,2400+i*200],d:.25,v:.06},d)},
    sniff(c,d){for(let i=0;i<3;i++)nz(c,{t:i*.22,f:[1200,2200],d:.14,q:1.5,v:.2,a:.05},d);nz(c,{t:.9,f:[2500,900],d:.35,q:1,v:.35,a:.01},d)},
    bubbles(c,d){for(let i=0;i<9;i++)tn(c,{t:i*.12+Math.random()*.05,f:[350+Math.random()*250,900],d:.08,v:.1},d)},
    boing(c,d){tn(c,{f:[160,520],d:.35,w:'triangle',v:.18},d)},
    pouf(c,d){nz(c,{f:[500,150],d:.3,q:.6,v:.3,a:.01,typ:'lowpass'},d)},
    sigh(c,d){nz(c,{f:[800,400],d:.9,q:1.5,v:.12,a:.25},d)},
    munch(c,d){for(let i=0;i<4;i++)nz(c,{t:i*.22,f:1500,d:.1,q:.8,v:.3},d)},
    blow(c,d){nz(c,{f:[1500,600],d:.8,q:.8,v:.3,a:.08},d)},
    bleep(c,d){for(let i=0;i<6;i++)tn(c,{t:i*.12,f:[400+Math.random()*900,400+Math.random()*900],d:.09,w:'square',v:.05},d)},
    plop(c,d){tn(c,{f:[420,90],d:.25,v:.3},d);nz(c,{t:.02,f:[700,200],d:.2,q:2,v:.2},d)},
    prout(c,d){const T=c.currentTime,os=c.createOscillator(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain();os.type='sawtooth';os.frequency.setValueAtTime(95,T);os.frequency.linearRampToValueAtTime(70,T+.6);
      l.frequency.value=32;lg.gain.value=25;l.connect(lg);lg.connect(os.frequency);const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=600;g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(.25,T+.03);g.gain.exponentialRampToValueAtTime(.001,T+.65);
      os.connect(f);f.connect(g);g.connect(d);[os,l].forEach(o=>{o.start(T);o.stop(T+.7)})},
    click(c,d){tn(c,{f:[2200,1800],d:.03,w:'square',v:.08},d)},
  };
  return {play(k,v=1){const c=C();if(!c||!S[k])return;try{if(c.state==='suspended')c.resume();S[k](c,out(c,Math.min(1,v)))}catch(e){}},has:k=>!!S[k]}})();

/* ---------- AU6 : un bruit pour chaque façon d'utiliser un meuble ---------- */
const BRUK={fseat:'pouf',ftoilet:'pouf',flie:'sigh',ftramp:'boing',frock:'creak',fcook:'sizzle',fwash:'water',fread:'page',fdrinkL:'slurp',fbrush:'brush',fwarm:'crackle',flook:'ding',
  fopen:'creak',fplay:'squeak',fhug:'squeak',fwater:'water',fmagic:'sparkle',fsniff:'sniff',ffeed:'bubbles',fballs:'pouf',fpad:'bleep',farcade:'bleep'};
{const _sb=seatBegin;seatBegin=function(kind){const was=FRIDE.on;const r=_sb.apply(this,arguments);if(!was&&FRIDE.on==='siege'){BRU.k=kind;const s=BRUK[kind];if(s)BRU.play(s,.9)}return r}}
{const _se=seatEnd;seatEnd=function(){const k=FRIDE.on==='siege'?BRU.k:null;BRU.k=null;const r=_se.apply(this,arguments);/* AU6 : chasse d'eau en quittant les toilettes */if(k==='ftoilet')BRU.play('flush',1);return r}}
if(typeof mUse==='function'){const _mu=mUse;mUse=function(it){try{const r=mRule(it.id);if(r&&r[2]==='x'){const lab=r[1]||'';const s=/Manger|fruit/i.test(lab)?'munch':/bougies/i.test(lab)?'blow':/portail|Traverser/i.test(lab)?'sparkle':/musique/i.test(lab)?null:'click';if(s)BRU.play(s,.9)}}catch(e){}return _mu.apply(this,arguments)}}

/* ---------- AU13 : faire caca ---------- */
SV.cacaT=SV.cacaT||0;SV.cacaP=SV.cacaP||0;
const CACA={list:[],ask:false,fall:[]};
function cacaOnToilet(){return FRIDE.on==='siege'&&BRU.k==='ftoilet'}
function cacaDo(){const now=Date.now();
  if(cacaOnToilet()){BRU.play('plop',1);act=act&&act.lock?act:act;SV.cacaT=0;CACA.ask=false;
    if(now-(SV.cacaP||0)>5*60*1000){SV.cacaP=now;addPts(2);toast('💩 Ouf, ça va mieux ! +2 points (n’oublie pas la chasse d’eau en te levant)')}else toast('💩 Plouf ! (les points, c’est une fois toutes les 5 minutes)');save();return}
  if(AREA==='out'&&!inRoom){const air=pl.position.y>groundNow+.3||(typeof aloftNow==='function'&&aloftNow());
    if(SWIM.on||(!air&&(RIDE.on||FRIDE.on))){toast('Pas maintenant !');return}
    if(air){/* v210 (BB7) : en l'air, le caca tombe tout droit et reste au sol */BRU.play('prout',1);const x=pl.position.x,z=pl.position.z;setTimeout(()=>cacaPut(x,z,pl.position.y+.7*((pl.scale&&pl.scale.y)||1)),250);
      addPts(-10);SV.cacaT=0;CACA.ask=false;save();toast('💩 Attention en dessous ! -10 points… La prochaine fois, va aux toilettes 🚽');return}
    act={id:'assise',t:0,loop:1};setTimeout(()=>{if(act&&act.id==='assise')act=null},1600);BRU.play('prout',1);setTimeout(()=>BRU.play('plop',1),700);
    const b=yaw+PI,x=pl.position.x+Math.sin(b)*.25,z=pl.position.z+Math.cos(b)*.25;setTimeout(()=>cacaPut(x,z),800);
    addPts(-10);SV.cacaT=0;CACA.ask=false;save();toast('💩 Beurk, dans la rue ! -10 points… La prochaine fois, va aux toilettes 🚽');return}
  toast('Pas ici ! Va sur les toilettes 🚽 (Actions → s’asseoir dessus)')}
function cacaPut(x,z,y0){const gy=typeof outH==='function'?outH(x,z):0,g=G(S,[x,gy,z]),m=Mt(0x6b4226);if(y0>gy+.3){g.position.y=y0;CACA.fall.push({g,gy,vy:0})}[[.12,.06],[.09,.13],[.055,.19]].forEach(([r,y])=>{const s=M(SPH(r,10,8),m,g,[0,y,0],null,.002);s.scale.y=.7});
  M(new THREE.ConeGeometry(.03,.06,8),m,g,[0,.24,0],null,0);CACA.list.push({g,t:performance.now()});if(CACA.list.length>6){const o=CACA.list.shift();freeObj(o.g)}}
VILLAGE.anim.push(()=>{const n=performance.now();
  /* caca qui tombe du ciel (BB7) */const fdt=Math.min(.05,(n-(CACA.ft||n))/1000);CACA.ft=n;
  for(let i=CACA.fall.length-1;i>=0;i--){const f=CACA.fall[i];if(!f.g.parent){CACA.fall.splice(i,1);continue}f.vy-=14*fdt;f.g.position.y+=f.vy*fdt;f.g.rotation.y+=fdt*3;
    if(f.g.position.y<=f.gy){f.g.position.y=f.gy;CACA.fall.splice(i,1);if(Math.hypot(pl.position.x-f.g.position.x,pl.position.z-f.g.position.z)<30)BRU.play('plop',1);
      for(let k=0;k<8;k++)PN.emit(f.g.position.x,f.gy+.05,f.g.position.z,rnd(-1,1),rnd(.5,1.5),rnd(-1,1),{c:0x6b4226,s:.05,life:.6,g:6})}}
  for(let i=CACA.list.length-1;i>=0;i--){const o=CACA.list[i];if(n-o.t>60000){freeObj(o.g);CACA.list.splice(i,1);continue}
    if(Math.random()<.05){const p=o.g.position;PN.emit(p.x+rnd(-.2,.2),p.y+.35,p.z+rnd(-.2,.2),rnd(-.4,.4),rnd(-.1,.2),rnd(-.4,.4),{c:0x222222,s:.03,life:1,sw:2})}}
  /* toutes les 2 h de jeu (page ouverte), envie de faire caca */
  const dt=Math.min(1,(n-(CACA.lt||n))/1000);CACA.lt=n;if(document.hidden)return;SV.cacaT+=dt;
  if(SV.cacaT>=7200&&!CACA.ask){CACA.ask=true;/* v220 : 10 minutes pour aller aux toilettes (toilettes.js, tâche dans le menu Tâches) */if(!(SV.cacaW>0)){SV.cacaW=600;save()}if(typeof m2Open==='function')m2Open('💩 Oh oh…','<p>Nova a très envie de faire caca ! Tu as <b>10 minutes</b> pour aller sur des toilettes (+2 points) : celles de ta maison ou les toilettes publiques (sur le plan et les panneaux). Sinon : accident (-10 points) !</p><div style="display:flex;gap:8px"><button class="go" data-c="go">💩 Faire caca maintenant</button><button data-c="x">J’attends</button></div>',ds=>{if(ds.c==='go'){m2Close();cacaDo()}else if(ds.c==='x')m2Close()});else toast('💩 Nova a très envie de faire caca !')}
  if(n-(CACA.sv||0)>30000){CACA.sv=n;save()}});
/* bouton dans Actions */
{const mv=$('moves');if(mv){const b=document.createElement('button');b.dataset.m='caca';b.textContent='💩 Faire caca';mv.appendChild(b)}
 const _sa=startAct;startAct=function(id){if(id==='caca'){cacaDo();return}return _sa.apply(this,arguments)}}
/* sur les toilettes : bouton à côté de « Arrêter » */
VILLAGE.anim.push(()=>{const b=$('fAlt');if(!b)return;const on=cacaOnToilet();if(on&&(b.hidden||b.dataset.caca!=='1')){b.hidden=false;b.dataset.caca='1';b.textContent='💩 Faire caca'}else if(!on&&b.dataset.caca==='1'){b.dataset.caca='';b.hidden=true}});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#fAlt');if(!b||b.dataset.caca!=='1')return;e.stopPropagation();e.preventDefault();cacaDo()},true);
