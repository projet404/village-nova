'use strict';
/* ===== audio: everything synthesised with WebAudio (no files). Original music only. ===== */
const SFX=(()=>{
 let ctx=null,master,musG,sfxG,ambG,noiseBuf,muted=false,started=false,musOff=false,fxOff=false;
 try{muted=localStorage.getItem('nova-mute')==='1';musOff=localStorage.getItem('nova-mus-off')==='1';fxOff=localStorage.getItem('nova-fx-off')==='1'}catch(e){}/* R2 : musique et bruitages coupables séparément */
 const N=n=>440*Math.pow(2,(n-69)/12);
 function init(){if(ctx)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ctx=new AC();
   master=ctx.createGain();master.gain.value=muted?0:1;
   const comp=ctx.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;master.connect(comp);comp.connect(ctx.destination);
   musG=ctx.createGain();musG.gain.value=musOff?0:.32;musG.connect(master);sfxG=ctx.createGain();sfxG.gain.value=fxOff?0:.7;sfxG.connect(master);ambG=ctx.createGain();ambG.gain.value=fxOff?0:.5;ambG.connect(master);
   loadSamples();noiseBuf=ctx.createBuffer(1,ctx.sampleRate*1.5,ctx.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 const now=()=>ctx.currentTime;
 /* J12 : vrais enregistrements (domaine public, Wikimedia Commons « Wiehern.ogg ») ; la synthèse reste en secours */
 const SMP={};function loadSamples(){[['neigh','sons/hennissement.mp3'],['sabots','sons/sabots.mp3']/* AE8 bis : 4 vrais coups de sabot ferré, 1 tous les 0,25 s (CC BY 4.0, voir sons/CREDITS.md) */].forEach(([k,u])=>{fetch(u).then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>new Promise((ok,ko)=>ctx.decodeAudioData(b,ok,ko))).then(buf=>{SMP[k]=buf}).catch(()=>{})})}
 function sample(k,t,v=1,rate=1){const b=SMP[k];if(!b)return false;const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=v;s.connect(g);g.connect(sfxG);s.start(t);return true}
 /* --- building blocks --- */
 function tone(f,t,dur,o={}){const os=ctx.createOscillator(),g=ctx.createGain();os.type=o.type||'sine';os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,t+(o.glide||dur));
   if(o.det)os.detune.value=o.det;const a=o.a||.005,v=o.v||.3;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+dur);
   let out=g;if(o.lp){const f_=ctx.createBiquadFilter();f_.type='lowpass';f_.frequency.value=o.lp;g.connect(f_);out=f_}os.connect(g);out.connect(o.dest||sfxG);os.start(t);os.stop(t+dur+.05)}
 function noise(t,dur,o={}){const s=ctx.createBufferSource();s.buffer=noiseBuf;const f=ctx.createBiquadFilter();f.type=o.ft||'bandpass';f.frequency.setValueAtTime(o.f||1200,t);if(o.fto)f.frequency.exponentialRampToValueAtTime(o.fto,t+dur);f.Q.value=o.q||1;
   const g=ctx.createGain();const v=o.v||.3;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(o.a||.004));g.gain.exponentialRampToValueAtTime(.0008,t+dur);s.connect(f);f.connect(g);g.connect(o.dest||sfxG);s.start(t,Math.random()*.5);s.stop(t+dur+.05)}
 const S={
  click(t){tone(1250,t,.06,{type:'triangle',v:.12,to:900,glide:.05})},
  wahwah(t){/* trombone rigolo « wah wah wah waaah » + boing */[[392,.0],[370,.32],[349,.64]].forEach(([f,d])=>tone(f,t+d,.3,{type:'sawtooth',v:.12,lp:1400,to:f*.97}));tone(330,t+.96,.9,{type:'sawtooth',v:.13,lp:1200,to:260,glide:.9});tone(180,t+1.9,.35,{type:'sine',v:.25,to:520,glide:.3})},
  step(t,o){const r=.8+Math.random()*.4;if(o==='wood'){tone(140*r,t,.06,{v:.06,to:90});noise(t,.04,{f:900,q:1.5,v:.035})}else if(o==='grass'){noise(t,.07,{f:2000*r,q:.7,v:.03})}else{noise(t,.05,{f:1400*r,q:2,v:.04});tone(105,t,.04,{v:.03,to:70})}},
  jump(t){tone(320,t,.22,{type:'triangle',v:.16,to:720,glide:.18});noise(t,.12,{f:2500,fto:900,q:.8,v:.05})},
  land(t){tone(120,t,.12,{v:.2,to:60});noise(t,.08,{f:700,q:1,v:.12})},
  splash(t){noise(t,.6,{ft:'lowpass',f:3500,fto:400,v:.35});for(let i=0;i<5;i++)tone(600+Math.random()*900,t+.05+i*.05,.08,{v:.05,to:300})},
  stroke(t){noise(t,.25,{ft:'lowpass',f:1800,fto:500,v:.14})},
  hoof(t,v=1){const r=.85+Math.random()*.3;tone(85*r,t,.1,{v:.2*v,to:50});noise(t,.04,{f:1600*r,q:2,v:.08*v})},
  /* AE8 : vrai bruit de sabot : « clac » du fer (sol dur) ou « toc » sourd (herbe, sable), un léger coup sourd du poids du cheval.
     o = {v volume, g allure 'walk'|'trot'|'canter'|'gallop', s sol 'hard'|'soft'|'sand'} */
  hoof2(t,o){const r=.9+Math.random()*.2,v=o.v||1,hard=o.s==='hard',sand=o.s==='sand',heavy=o.g==='gallop'||o.g==='canter';
    /* AE8 bis : vrai enregistrement (un des 4 coups au hasard) ; sur l'herbe et le sable il est filtré (plus sourd) */
    if(SMP.sabots){const src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();src.buffer=SMP.sabots;const rt=(hard?1:sand?.78:.88)*r;src.playbackRate.value=rt;
      f.type='lowpass';f.frequency.value=hard?14000:sand?650:1400;g.gain.value=.55*v*(hard?1:sand?1.7:1.4);src.connect(f);f.connect(g);g.connect(sfxG);src.start(t,(Math.random()*4|0)*.25,.245);
      if(heavy||!hard)tone((heavy?70:85)*r,t,heavy?.16:.1,{v:(heavy?.16:.07)*v,to:42});return}
    if(hard){noise(t,.025,{f:3200*r,q:4,v:.16*v});tone(420*r,t,.045,{type:'triangle',v:.1*v,to:240});noise(t+.012,.05,{f:1100*r,q:1.4,v:.07*v})}
    else if(sand){noise(t,.09,{ft:'lowpass',f:900*r,fto:300,v:.16*v});tone(95*r,t,.08,{v:.08*v,to:55})}
    else{noise(t,.06,{f:700*r,q:1.1,v:.12*v});tone(160*r,t,.06,{type:'triangle',v:.07*v,to:90});noise(t+.01,.08,{f:2600*r,q:.6,v:.025*v})}
    tone((heavy?70:85)*r,t,heavy?.16:.11,{v:(heavy?.22:.12)*v,to:42})},
  /* souffle du cheval au galop (un par foulée) */
  huff(t,v=1){noise(t,.22,{ft:'bandpass',f:520,fto:360,q:.9,v:.07*v,a:.04})},
  neigh(t){if(sample('neigh',t,.9,.94+Math.random()*.12))return;/* secours : hennissement de synthèse */S.neighSynth(t)},
  neighSynth(t){/* J12 : hennissement réaliste (synthèse) : deux voix qui chantent en même temps (comme un vrai cheval), formants de la gorge,
     montée aiguë puis long « hi-hi-hi-hi » qui tremble en descendant, souffle et petit ébrouement à la fin */
   const r=.9+Math.random()*.2,D=1.75,end=t+D,os=[];const osc=(type,pts,v)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(pts[0][1]*r,t);pts.slice(1).forEach(([d,f])=>o.frequency.exponentialRampToValueAtTime(f*r,t+d));g.gain.value=v;o.connect(g);os.push(o);return [o,g]};
   /* voix 1 (basse) et voix 2 (haute, non harmonique) */
   const [o1,g1]=osc('sawtooth',[[0,560],[.16,940],[.42,1080],[.8,820],[1.3,520],[D,330]],.5),[o2,g2]=osc('triangle',[[0,1350],[.2,2250],[.45,2420],[.9,1700],[1.4,1050],[D,760]],.16);
   /* rugosité : petit tremblement rapide de la hauteur + vibrato qui s'accélère */
   const jit=ctx.createOscillator(),jg=ctx.createGain();jit.type='triangle';jit.frequency.value=27;jg.gain.value=22*r;jit.connect(jg);jg.connect(o1.frequency);jg.connect(o2.frequency);os.push(jit);
   const vib=ctx.createOscillator(),vg=ctx.createGain();vib.frequency.setValueAtTime(6,t);vib.frequency.linearRampToValueAtTime(12,end);vg.gain.setValueAtTime(10,t);vg.gain.linearRampToValueAtTime(70,t+.9);vib.connect(vg);vg.connect(o1.frequency);os.push(vib);
   const mix=ctx.createGain();g1.connect(mix);g2.connect(mix);
   /* formants (la gorge et les naseaux du cheval) */
   const out=ctx.createGain();out.gain.value=1;[[620,3.5,1],[1500,4.5,.85],[2650,5,.5],[3600,6,.18]].forEach(([fr,q,gn])=>{const b=ctx.createBiquadFilter();b.type='bandpass';b.frequency.value=fr;b.Q.value=q;const g=ctx.createGain();g.gain.value=gn*2.2;mix.connect(b);b.connect(g);g.connect(out)});
   /* « hi-hi-hi-hi » : tremolo de plus en plus profond et rapide dans la 2e moitié */
   const trem=ctx.createGain();trem.gain.value=.75;const tl=ctx.createOscillator(),td=ctx.createGain();tl.frequency.setValueAtTime(7,t);tl.frequency.linearRampToValueAtTime(11.5,end);td.gain.setValueAtTime(0,t);td.gain.setValueAtTime(0,t+.5);td.gain.linearRampToValueAtTime(.7,t+1.05);tl.connect(td);td.connect(trem.gain);os.push(tl);
   const env=ctx.createGain();env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(.22,t+.05);env.gain.setValueAtTime(.22,t+.55);env.gain.linearRampToValueAtTime(.16,t+1.3);env.gain.exponentialRampToValueAtTime(.001,end);
   const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(5200,t);lp.frequency.exponentialRampToValueAtTime(2200,end);
   out.connect(trem);trem.connect(lp);lp.connect(env);env.connect(sfxG);os.forEach(o=>{o.start(t);o.stop(end+.05)});
   /* souffle mêlé à la voix, puis ébrouement des naseaux */
   noise(t+.02,.95,{f:2100,q:.6,v:.035,a:.25});noise(t+.9,.75,{f:1300,q:.7,v:.05,a:.3});noise(end-.12,.42,{ft:'lowpass',f:900,fto:260,v:.16});tone(105*r,end-.1,.3,{type:'sawtooth',v:.05,lp:420,to:80})},
  whistle(t){tone(1400,t,.18,{type:'sine',v:.12,to:2300,glide:.16});tone(2300,t+.22,.4,{type:'sine',v:.12,to:1500,glide:.38})},
  toot(t){/* tchou tchou : deux coups de sifflet à vapeur */[0,.45].forEach(d=>{[523,659,784].forEach(f=>tone(f,t+d,.38,{type:'sawtooth',v:.035,lp:1800,a:.03}));noise(t+d,.38,{f:2400,q:.8,v:.05})})},
  snort(t){noise(t,.32,{f:600,q:.8,v:.18,ft:'bandpass',fto:250});noise(t+.05,.2,{f:1800,q:1,v:.05})},
  coin(t){tone(N(88),t,.12,{type:'square',v:.06,lp:4000});tone(N(93),t+.07,.28,{type:'square',v:.06,lp:4000})},
  success(t){[72,76,79,84].forEach((n,i)=>tone(N(n),t+i*.075,.35,{type:'triangle',v:.16}));tone(N(96),t+.3,.5,{v:.06})},
  error(t){tone(N(62),t,.16,{type:'square',v:.06,lp:1400});tone(N(57),t+.14,.3,{type:'square',v:.06,lp:1200})},
  magic(t){for(let i=0;i<9;i++)tone(N(84+[0,4,7,11,12,16,19,23,24][i]),t+i*.045,.4,{v:.06,type:'sine'});noise(t,.6,{f:6000,q:4,v:.04})},
  whoosh(t){noise(t,.35,{f:400,fto:2400,q:1.2,v:.14})},
  fanfare(t){[[67,0],[72,.12],[76,.24],[79,.36],[76,.56],[79,.68],[84,.8]].forEach(([n,d])=>{tone(N(n),t+d,.35,{type:'triangle',v:.14});tone(N(n-12),t+d,.3,{type:'sine',v:.08})})},
  pop(t){tone(500,t,.08,{v:.15,to:1400,glide:.06});noise(t,.05,{f:3000,v:.08})},
  piano(t){const sc=[60,62,64,67,69,72,74,76],n=sc[(Math.random()*sc.length)|0];tone(N(n),t,1.1,{type:'triangle',v:.12});tone(N(n+12),t,.7,{v:.04})},
  bird(t){const f=2200+Math.random()*1600;for(let i=0;i<2+((Math.random()*3)|0);i++){tone(f,t+i*.11,.09,{v:.025,to:f*1.35,glide:.06,dest:ambG})}},
  duck(t){for(let i=0;i<2;i++)noise(t+i*.16,.1,{f:900,q:6,v:.08,dest:ambG})},
 };
 function play(n,o){if(!ctx||muted||fxOff||!S[n])return;try{S[n](now()+.01,o)}catch(e){}}
 /* --- music: two original loops written for the game --- */
 /* village: gentle waltz-pop in F major, I–vi–IV–V with a music-box melody */
 const VIL={bpm:84,len:32,chords:[[53,57,60,64],[50,53,57,60],[46,50,53,57],[48,52,55,58]],
   mel:[72,null,74,76,null,74,72,null, 69,null,72,74,null,72,69,null, 70,null,69,67,null,69,70,72, 74,null,72,null,70,67,null,null]};
 /* dance: original latin-pop groove in A minor (Am–F–C–G), syncopated piano + bass, congas, clave */
 const DAN={bpm:130,len:32,chords:[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],bass:[45,41,36,43],
   mel:[76,null,76,74,null,72,74,null, 72,null,69,null,72,74,76,null, 79,null,76,null,74,72,null,74, 72,71,69,null,null,64,67,69]};
 /* fête foraine : valse d'orgue de barbarie (originale) en C majeur, 3 temps */
 const FAI={bpm:168,len:48,waltz:1,chords:[[48,52,55],[53,57,60],[55,59,62],[48,52,55]],
   mel:[79,null,76, 77,79,81, 79,null,76, 72,null,null, 74,null,77, 76,null,74, 72,null,71, 72,null,null, 76,null,74, 72,74,76, 77,null,79, 81,null,null, 79,null,77, 76,null,74, 76,null,72, 72,null,null]};
 let song=null,step=0,nextT=0,timer=null;
 function setSong(s){if(song===s)return;song=s;step=0;if(ctx)nextT=now()+.08}
 function schedule(){if(!ctx||muted||!song){return}if(musOff){nextT=now()+.08;return}const sp=60/song.bpm/2;while(nextT<now()+.15){const t=nextT,st=step%song.len,bar=Math.floor(step/8)%4,ch=song.chords[bar];
     if(song.waltz){const sp3=60/song.bpm;const b3=st%3,bar3=Math.floor(st/12)%4,c3=song.chords[bar3];if(b3===0)tone(N(c3[0]-12),t,sp3*.9,{type:'triangle',v:.16,dest:musG,lp:800});else c3.forEach(n=>tone(N(n+12),t,sp3*.5,{type:'square',v:.016,dest:musG,lp:2400}));
       const m=song.mel[st];if(m){tone(N(m),t,sp3*.9,{type:'square',v:.03,dest:musG,lp:3200});tone(N(m+12),t,sp3*.6,{type:'sine',v:.03,dest:musG})}if(b3===0&&st%12===0)noise(t,.08,{f:3000,q:2,v:.03,dest:musG});
       nextT+=sp3;step++;continue}
     if(song===VIL){if(st%8===0){ch.forEach((n,i)=>tone(N(n),t+i*.03,sp*7,{type:'sine',v:.05,dest:musG,a:.04}));tone(N(ch[0]-12),t,sp*6,{type:'triangle',v:.12,dest:musG,a:.02})}
       if(st%8===4)ch.slice(1).forEach(n=>tone(N(n+12),t,sp*3,{type:'sine',v:.025,dest:musG}));
       const m=song.mel[st];if(m){tone(N(m),t,sp*2.6,{type:'triangle',v:.07,dest:musG});tone(N(m+12),t,sp*1.2,{type:'sine',v:.02,dest:musG})}
       if(st%2===1&&Math.random()<.25)tone(N(84+[0,2,4,7,9][(Math.random()*5)|0]),t,.3,{v:.012,dest:musG})}
     else{const b=song.bass[bar],k=st%8;
       if([0,3,6].includes(k))tone(N(b),t,sp*1.3,{type:'triangle',v:.2,dest:musG,lp:900});if(k===4)tone(N(b+7),t,sp,{type:'triangle',v:.15,dest:musG,lp:900});
       if([1,3,4,6].includes(k))ch.forEach(n=>tone(N(n+12),t,sp*.7,{type:'square',v:.018,dest:musG,lp:2600}));
       if([0,3,6].includes(st%16)||[10,12].includes(st%16))tone(2400,t,.04,{v:.06,dest:musG,type:'triangle'});
       if(k%2===0)noise(t,.05,{f:7000,q:1,v:.04,dest:musG});if(k===2||k===7)tone(220,t,.18,{v:.16,to:160,dest:musG});if(k===3)tone(300,t,.12,{v:.12,to:230,dest:musG});
       if(k===0||k===4)tone(60,t,.2,{v:.35,to:40,dest:musG});
       const m=song.mel[st];if(m)tone(N(m),t,sp*1.6,{type:'sawtooth',v:.035,dest:musG,lp:2200})}
     nextT+=sp;step++}}
 function start(){if(started)return;started=true;init();if(!ctx)return;if(ctx.state==='suspended')ctx.resume();nextT=now()+.1;timer=setInterval(schedule,40)}
 function setMute(m){muted=m;try{localStorage.setItem('nova-mute',m?'1':'0')}catch(e){}if(ctx){master.gain.cancelScheduledValues(now());master.gain.setTargetAtTime(m?0:1,now(),.05);if(!m)nextT=now()+.1}}
 function setMus(m){musOff=m;try{localStorage.setItem('nova-mus-off',m?'1':'0')}catch(e){}if(ctx){musG.gain.setTargetAtTime(m?0:.32,now(),.05);if(!m)nextT=now()+.1}}
 function setFx(m){fxOff=m;try{localStorage.setItem('nova-fx-off',m?'1':'0')}catch(e){}if(ctx){sfxG.gain.setTargetAtTime(m?0:.7,now(),.05);ambG.gain.setTargetAtTime(m?0:.5,now(),.05)}}
 return {play,start,setSong,setMute,setMus,setFx,get musOff(){return musOff},get fxOff(){return fxOff},get muted(){return muted},get ctx(){return ctx},VIL,DAN,FAI};
})();
/* ---- dance music: the player's own song (music/danse2.mp3) ---- */
const DMUS=(()=>{let a=null,bad=false,on=false;
 function el(){if(a||bad)return a;try{a=new Audio('music/danse2.mp3');a.loop=true;a.preload='auto';a.volume=.75;a.addEventListener('error',()=>{bad=true;a=null})}catch(e){bad=true}return a}
 return {want(w){if(w===on)return !!a&&!bad;on=w;const x=el();if(!x)return false;if(w&&!SFX.muted&&!SFX.musOff){x.currentTime=0;const p=x.play();if(p&&p.catch)p.catch(()=>{bad=true})}else x.pause();return !bad},
   mute(m){if(a&&m)a.pause();on=false}};
})();
/* ---- sound button (R2 : un petit menu — musique, bruitages, tout couper) ---- */
{const b=document.createElement('button');b.className='pill snd';b.id='sndBtn';const ico=m=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/>${m?'<path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>':'<path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>'}</svg>`;
 const pan=document.createElement('div');pan.id='sndPan';pan.hidden=true;
 pan.style.cssText='position:fixed;z-index:60;background:#fffdf6;color:#2a1a3a;border-radius:16px;padding:8px;box-shadow:0 6px 22px rgba(0,0,0,.3);display:flex;flex-direction:column;gap:6px;min-width:210px;font:700 15px "M PLUS Rounded 1c",system-ui,sans-serif';
 document.body.appendChild(pan);
 const allOff=()=>SFX.muted||(SFX.musOff&&SFX.fxOff);
 const upd=()=>{b.innerHTML=ico(allOff());b.setAttribute('aria-label','Son : musique et bruitages');b.title=b.getAttribute('aria-label');
   const row=(k,txt,on)=>`<button data-k="${k}" style="display:flex;justify-content:space-between;align-items:center;gap:10px;border:0;border-radius:12px;padding:9px 12px;font:inherit;cursor:pointer;background:${on?'#d9f5e4':'#f6dde2'};color:#2a1a3a">${txt}<b style="color:${on?'#1f8a4a':'#c02a4a'}">${on?'oui':'non'}</b></button>`;
   pan.innerHTML=row('mus','🎵 Musique',!SFX.muted&&!SFX.musOff)+row('fx','🔔 Bruitages',!SFX.muted&&!SFX.fxOff)+`<button data-k="all" style="border:0;border-radius:12px;padding:9px 12px;font:inherit;cursor:pointer;background:#3a2a4a;color:#fff">${allOff()?'🔊 Tout remettre':'🔇 Tout couper'}</button><small style="font:600 10px system-ui,sans-serif;opacity:.6;max-width:210px;line-height:1.25">Sabots : Work With Sounds / Museum of Municipal Engineering (Wikimedia Commons, CC BY 4.0)</small>`};upd();/* AE8 bis : crédit obligatoire de l'enregistrement */
 const place=()=>{const r=b.getBoundingClientRect();pan.style.top=(r.bottom+6)+'px';pan.style.left=Math.max(6,Math.min(innerWidth-226,r.left))+'px'};
 b.addEventListener('click',e=>{e.stopPropagation();SFX.start();upd();place();pan.hidden=!pan.hidden});
 pan.addEventListener('click',e=>{e.stopPropagation();const k=e.target.closest('button')&&e.target.closest('button').dataset.k;if(!k)return;SFX.start();
   if(k==='all'){const off=!allOff();SFX.setMute(false);SFX.setMus(off);SFX.setFx(off);toast(off?'Musique et bruitages coupés':'Musique et bruitages remis')}
   else{if(SFX.muted){SFX.setMute(false);SFX.setMus(true);SFX.setFx(true)}if(k==='mus'){SFX.setMus(!SFX.musOff);toast(SFX.musOff?'Musique coupée':'Musique remise')}else{SFX.setFx(!SFX.fxOff);toast(SFX.fxOff?'Bruitages coupés':'Bruitages remis')}}
   if(SFX.musOff)DMUS.mute(true);upd()});
 addEventListener('pointerdown',e=>{if(!pan.hidden&&!pan.contains(e.target)&&e.target!==b&&!b.contains(e.target))pan.hidden=true},true);
 const tr=document.querySelector('.tr');tr.insertBefore(b,tr.firstChild)}
/* first touch starts the audio (browser rule) */
['pointerdown','keydown'].forEach(ev=>addEventListener(ev,()=>SFX.start(),{once:false,passive:true}));
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('button');if(b&&b.id!=='sndBtn'&&!b.closest('#sndPan'))SFX.play('click')},true);
/* ---- hooks into the game ---- */
{const _add=addPts;addPts=function(n){_add(n);if(n>0)SFX.play('coin')}}
{const _t=toast;toast=function(s){_t(s);if(/^Raté|Dommage|Plus de vies/.test(s))SFX.play('error');else if(/est à toi|Bravo|Parfait|Super/.test(s))SFX.play('success')}}
{const _g=gameEnd;gameEnd=function(a,b,c){_g(a,b,c);SFX.play('fanfare')}}
{const watch=el=>{if(!el)return;new MutationObserver(()=>{if(el.style.opacity==='1'){SFX.play(el.classList.contains('good')?'success':el.classList.contains('bad')?'error':'pop')}}).observe(el,{attributes:true,attributeFilter:['style','class']})};
 ['bfb','fFb'].forEach(id=>watch($(id)));
 ['bend','accroEnd','gameEnd'].forEach(id=>{const el=$(id);if(el)new MutationObserver(()=>{if(!el.hidden)SFX.play('fanfare')}).observe(el,{attributes:true,attributeFilter:['hidden']})})}
{let tPrev=0,neighT=6,lastRide=false,lastPh=0,lastVy=0,wasAir=false,wasSwim=false,strokeT=0,hoofPh=null,birdT=3,duckT=8,pianoT=0,lastAct=null;
 const tick=(tm)=>{requestAnimationFrame(tick);const c=SFX.ctx;const dt=clamp(((tm||0)-tPrev)/1000,0,.1);tPrev=tm||0;if(!c||SFX.muted)return;
   /* music choice */
   if(typeof CHANT!=='undefined'&&CHANT.on()){DMUS.want(false);SFX.setSong(null)}/* v230 : on chante (ou un copain chante tout près) : la musique du jeu se tait */
   else {const d=act&&/^(danse|moonwalk|scuba)$/.test(act.id)/* AU12 */;const ok=d&&DMUS.want(true);if(!d)DMUS.want(false);SFX.setSong(d?(ok?null:SFX.DAN):(AREA==='out'&&!inRoom&&(typeof inBigFair==='function'?inBigFair(pl.position.x,pl.position.z):Math.hypot(pl.position.x-FAIRC.x,pl.position.z-FAIRC.z)<23))?SFX.FAI:SFX.VIL)}
   const grounded=pl.position.y<=groundNow+.02;
   if(!RIDE.on&&!SWIM.on&&grounded&&spd>.4&&!ACCRO.on){const k=Math.floor(phase/PI);if(k!==lastPh){lastPh=k;SFX.play('step',inRoom?'wood':(typeof ZONES==='function'&&/Parc|Bois|Verger|Camping|Pré/.test($('sub').textContent))?'grass':'stone')}}else lastPh=Math.floor(phase/PI);
   if(vy>2.5&&lastVy<=.5&&!SWIM.on)SFX.play(act&&ACRO.has(act.id)?'whoosh':'jump');
   if(act&&ACRO.has(act.id)&&lastAct!==act){lastAct=act;if(act.id!=='salto')SFX.play('whoosh')}if(!act)lastAct=null;
   const air=pl.position.y>groundNow+.05;if(wasAir&&!air&&lastVy<-4)SFX.play('land');wasAir=air;lastVy=vy;
   if(SWIM.on!==wasSwim){wasSwim=SWIM.on;SFX.play('splash')}if(SWIM.on&&spd>.3){strokeT-=dt;if(strokeT<0){strokeT=.7;SFX.play('stroke')}}
   if(RIDE.on!==lastRide){lastRide=RIDE.on;if(RIDE.on)SFX.play('neigh')}
   if(RIDE.on){const air=RIDE.y>.05||Math.abs(RIDE.vy||0)>.3;neighT-=dt;if(neighT<0){neighT=9+Math.random()*14;SFX.play(Math.random()<.5?'snort':'neigh')}
     /* AE8 : un bruit à chaque fois qu'un sabot du cheval (animé dans stable.js) touche le sol : pas = 4 temps, trot = 2 (pieds par deux), galop = 3 ou 4 temps */
     {const h=RIDE.h;if(h&&!air&&Math.abs(h.spd||0)>.3&&typeof GAIT!=='undefined'){const sp=Math.abs(h.spd),kind=sp<2.6?'walk':sp<5.5?'trot':sp<7.4?'canter':'gallop',G_=GAIT[kind],ph=h.ph||0;
       if(hoofPh!==null&&ph>hoofPh&&ph-hoofPh<3){const P_=h.root.position,inA=P_.x>62&&P_.x<123&&P_.z>-18&&P_.z<50,sand=inA||P_.x>136,hard=!sand&&((typeof onPathStrip==='function'&&onPathStrip(P_.x,P_.z))||/Place|Rue|Gare|Galeries|Marché|Port/.test(($('sub')||{}).textContent||''));
         const seen=new Set();G_.forEach((o,i)=>{const a=Math.floor((hoofPh+o)/TAU),b=Math.floor((ph+o)/TAU);if(b>a&&!seen.has(o)){seen.add(o);SFX.play('hoof2',{v:kind==='walk'?.55:kind==='trot'?.8:1,g:kind,s:sand?'sand':hard?'hard':'soft'});if(i===0&&(kind==='gallop'||kind==='canter'))SFX.play('huff',.9)}})}
       hoofPh=ph}else hoofPh=null}}
   if(act&&act.id==='fpiano'){pianoT-=dt;if(pianoT<0){pianoT=.18+Math.random()*.25;SFX.play('piano')}}
   if(AREA==='out'){birdT-=dt;if(birdT<0){birdT=2+Math.random()*6;if(!AMB||AMB.cur.st<.5)SFX.play('bird')}
     if(/Lac/.test($('sub').textContent)){duckT-=dt;if(duckT<0){duckT=5+Math.random()*9;SFX.play('duck')}}}};
 requestAnimationFrame(tick)}
/* ===== ambiance: jour / coucher de soleil / nuit / selon l'heure réelle ===== */
const AMB={mode:'jour',cur:null,list:['jour','soir','nuit','cycle','auto'],name:{jour:'Jour',soir:'Coucher de soleil',nuit:'Nuit étoilée',cycle:'Cycle jour/nuit (accéléré)',auto:'Selon l’heure réelle'},
  P:{jour:{a:[1,.86,.78],b:[.55,.72,.95],amb:[1,1,1],hemi:.5,sun:.62,sc:[1,.94,.86],st:0},soir:{a:[1,.6,.42],b:[.45,.42,.75],amb:[1,.84,.78],hemi:.42,sun:.52,sc:[1,.7,.5],st:.15},
     nuit:{a:[.17,.19,.38],b:[.04,.05,.17],amb:[.5,.55,.82],hemi:.24,sun:.2,sc:[.55,.62,1],st:1}}};
try{const m=localStorage.getItem('nova-amb');if(AMB.list.includes(m))AMB.mode=m}catch(e){}
/* hour of the (game) day: fixed for the fixed modes, real time for « auto », 1 day = 16 min for « cycle » */
/* en ligne (AMB.lock, reseau.js) : tout le monde a la même heure, celle du monde (cycle de 16 min calé sur l'heure commune NOWS) */
const ambMode=()=>AMB.lock?'cycle':AMB.mode;
function ambHour(){const m=ambMode();if(m==='jour')return 11;if(m==='soir')return 18.9;if(m==='nuit')return 23.5;if(m==='cycle')return (7+NOWS()/1000/40)%24;const d=new Date();return d.getHours()+d.getMinutes()/60+d.getSeconds()/3600}
const ambBlend=h=>{const P=AMB.P,L=(a,b,k)=>{const o={};for(const q of ['a','b','amb','sc'])o[q]=a[q].map((v,i)=>v+(b[q][i]-v)*k);for(const q of ['hemi','sun','st'])o[q]=a[q]+(b[q]-a[q])*k;return o},J=P.jour,S_=P.soir,N=P.nuit;
  if(h>=8&&h<17)return J;if(h>=17&&h<19)return L(J,S_,(h-17)/2);if(h>=19&&h<20.5)return L(S_,N,(h-19)/1.5);if(h>=20.5||h<5)return N;if(h<6.5)return L(N,S_,(h-5)/1.5);return L(S_,J,(h-6.5)/1.5)};
function ambTarget(){let k=ambMode();if(k==='cycle'||k==='auto')return ambBlend(ambHour());if(k==='auto'){const h=new Date().getHours()+new Date().getMinutes()/60;k=h>=7.5&&h<18?'jour':(h>=18&&h<20.5)||(h>=6&&h<7.5)?'soir':'nuit'}return AMB.P[k]}
function ambApply(p){SKYU.uA.value.setRGB(...p.a);SKYU.uB.value.setRGB(...p.b);U.uAmb.value.setRGB(...p.amb);HEMI.intensity=p.hemi;sun.intensity=p.sun;sun.color.setRGB(...p.sc);SKYU.uStars.value=p.st}
{const cur=JSON.parse(JSON.stringify(ambTarget()));AMB.cur=cur;ambApply(cur);const L=(a,b,k)=>a+(b-a)*k;
 let tl=0;const tick=t=>{requestAnimationFrame(tick);const dt=Math.min(.1,(t-tl)/1000);tl=t;SKYU.uTime.value=t/1000;const tg=ambTarget(),k=Math.min(1,dt*1.5);
   ['a','b','amb','sc'].forEach(q=>{for(let i=0;i<3;i++)cur[q][i]=L(cur[q][i],tg[q][i],k)});['hemi','sun','st'].forEach(q=>cur[q]=L(cur[q],tg[q],k));ambApply(cur)};requestAnimationFrame(tick)}
/* thumbnails are always shot in daylight */
function ambDay(on){if(on){ambApply(AMB.P.jour)}else ambApply(AMB.cur)}
{const b=document.createElement('button');b.dataset.m='ambiance';const lab=()=>b.textContent='Ambiance : '+(AMB.lock?'heure du monde':AMB.name[AMB.mode]);AMB.lab=lab;lab();$('moves').appendChild(b);
 const _sa=startAct;startAct=function(id){if(id==='ambiance'){if(AMB.lock){toast('En ligne, le jour et la nuit sont les mêmes pour tous les joueurs (une journée dure 16 minutes)');return}AMB.mode=AMB.list[(AMB.list.indexOf(AMB.mode)+1)%AMB.list.length];try{localStorage.setItem('nova-amb',AMB.mode)}catch(e){}lab();toast('Ambiance : '+AMB.name[AMB.mode]);return}return _sa(id)}}
/* ---- plein écran (téléphone) ---- */
{const b=document.createElement('button');b.className='pill snd';b.id='fsBtn';const D=document,E=D.documentElement;
 const isFs=()=>!!(D.fullscreenElement||D.webkitFullscreenElement);
 const ico=f=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${f?'<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>':'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'}</svg>`;
 const upd=()=>{const f=isFs();b.innerHTML=ico(f);b.setAttribute('aria-label',f?'Quitter le plein écran':'Plein écran');b.title=b.getAttribute('aria-label')};upd();
 b.addEventListener('click',e=>{e.stopPropagation();try{if(isFs()){(D.exitFullscreen||D.webkitExitFullscreen).call(D)}else{const fn=E.requestFullscreen||E.webkitRequestFullscreen;if(!fn)throw 0;const p=fn.call(E,{navigationUI:'hide'});if(p&&p.catch)p.catch(()=>fsHelp())}}catch(_){fsHelp()}});
 function fsHelp(){toast(/iPhone|iPad|iPod/.test(navigator.userAgent)?'Sur iPhone, le plein écran n’est pas permis : tourne le téléphone à l’horizontale pour agrandir le jeu.':'Plein écran impossible ici : tourne le téléphone à l’horizontale pour agrandir le jeu.')}
 D.addEventListener('fullscreenchange',upd);D.addEventListener('webkitfullscreenchange',upd);
 const tr=document.querySelector('.tr');tr.insertBefore(b,tr.firstChild)}

/* ===== course du soleil et de la lune : disques dans le ciel, la lumière (et donc les ombres) suit l'astre visible ===== */
{const sunTex=fTex('sunDisc',128,128,(x,w,h)=>{const g=x.createRadialGradient(64,64,10,64,64,64);g.addColorStop(0,'rgba(255,250,220,1)');g.addColorStop(.35,'rgba(255,230,140,1)');g.addColorStop(.5,'rgba(255,200,90,.55)');g.addColorStop(1,'rgba(255,190,80,0)');x.fillStyle=g;x.fillRect(0,0,w,h)},{wrap:false});
 const moonTex=fTex('moonDisc',128,128,(x,w,h)=>{const g=x.createRadialGradient(64,64,20,64,64,64);g.addColorStop(0,'rgba(220,230,255,.35)');g.addColorStop(1,'rgba(220,230,255,0)');x.fillStyle=g;x.fillRect(0,0,w,h);
   x.fillStyle='#f4f2ea';x.beginPath();x.arc(64,64,30,0,7);x.fill();x.fillStyle='rgba(180,180,200,.55)';[[54,56,7],[74,70,9],[60,80,5],[76,52,4]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()})},{wrap:false});
 const mk=(tex,sz)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(sz,sz),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,fog:false}));m.renderOrder=-1;sky.add(m);return m};
 const sunM=mk(sunTex,46),moonM=mk(moonTex,30);const dir=new V3(),md=new V3();
 VILLAGE.anim.push(()=>{const h=ambHour();const a=(h-6)/12*PI,am=(h-18)/12*PI;dir.set(Math.cos(a),Math.sin(a),.32).normalize();md.set(Math.cos(am),Math.sin(am),-.28).normalize();
   sunM.visible=dir.y>-.08;moonM.visible=md.y>-.08;sunM.position.copy(dir).multiplyScalar(255);moonM.position.copy(md).multiplyScalar(255);sunM.lookAt(0,0,0);moonM.lookAt(0,0,0);
   const L_=dir.y>.05?dir:md;SUN.set(L_.x,Math.max(.28,L_.y),L_.z).normalize()})}
