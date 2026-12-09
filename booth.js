'use strict';
/* ===== fairground booth: "Tir aux mots" with homophones ===== */
const QB=[
 ['Le ciel ___ bleu aujourd’hui.','est',['et','ai']],['J’ai un chat ___ un chien.','et',['est','ai']],['Ma sœur ___ partie à l’école.','est',['et','ai']],['Il pleut ___ il fait froid.','et',['est','es']],
 ['Léa ___ un nouveau vélo.','a',['à','as']],['Nous allons ___ la plage.','à',['a','as']],['Il ___ mangé une pomme.','a',['à','as']],['Je pense souvent ___ toi.','à',['a','as']],
 ['Les enfants ___ dans la cour.','sont',['son']],['Tom a perdu ___ cartable.','son',['sont']],['Mes amis ___ très gentils.','sont',['son']],
 ['Ils ___ gagné le match.','ont',['on']],['___ va au cinéma ce soir ?','On',['Ont']],['Mes parents ___ une voiture rouge.','ont',['on']],
 ['Tu veux du thé ___ du café ?','ou',['où']],['___ as-tu caché la clé ?','Où',['Ou']],['Je ne sais pas ___ il habite.','où',['ou']],
 ['Regarde ___ belles fleurs !','ces',['ses','c’est']],['Paul range ___ jouets dans sa chambre.','ses',['ces','c’est']],['___ mon anniversaire demain.','C’est',['S’est','Ses']],['Elle ___ levée très tôt.','s’est',['c’est','ces']],
 ['Il ___ lave les mains.','se',['ce']],['___ livre est passionnant.','Ce',['Se']],
 ['J’aime le chocolat, ___ pas le café.','mais',['mes','met']],['J’ai oublié ___ lunettes.','mes',['mais','met']],['Il ___ son manteau.','met',['mes','mais']],
 ['Pose ton sac ___, près de la porte.','là',['la','l’a']],['Il a vu ___ maison de ses rêves.','la',['là','l’a']],['Ce gâteau, il ___ mangé en entier.','l’a',['la','là']],
 ['Tu ___ venir avec nous.','peux',['peut','peu']],['Il ___ courir très vite.','peut',['peux','peu']],['J’ai un ___ faim.','peu',['peut','peux']],
 ['Elle a pris ___ trousse.','sa',['ça']],['___ me fait très plaisir !','Ça',['Sa']],
 ['Les élèves ouvrent ___ cahiers.','leurs',['leur']],['Je ___ ai donné un bonbon.','leur',['leurs']],
 ['___ il fait beau, on sort jouer.','Quand',['Quant','Qu’en']],['Je ___ vais jamais seule.','n’y',['ni']],['Il n’aime ___ les épinards ni les choux.','ni',['n’y']],
 ['Le chat dort ___ son panier.','dans',['d’en']],['Il est parti ___ son manteau.','sans',['s’en','cent']],['Ce livre coûte ___ euros.','cent',['sans','s’en']],
 ['J’___ très faim ce matin.','ai',['es','est']],['Tu ___ vraiment drôle !','es',['est','ai']],['Mon frère ___ plus grand que moi.','est',['ai','es']],
];
const BOOTH={on:false,spot:new V3(),face:0,qs:[],qi:0,q:null,hearts:3,good:0,earned:0,streak:0,wait:0,phase:'idle',balloons:[]};
const BG=G(S);{BG.position.copy(fairW(-14.2,3.2));BG.rotation.y=FAIRRY+PI/2;BOOTH.face=BG.rotation.y}
{
 const ct=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t};
 const stripes=ct(256,64,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#fff6ea':'#e2384a';x.fillRect(i*32,0,32,h)}});stripes.wrapS=THREE.RepeatWrapping;
 const wood=tE(0xb5814f),dark=tE(0x3a2a4a),cream=tE(0xfff6ea),red=tE(0xe2384a),gold=tE(0xffd23a);
 E(new THREE.BoxGeometry(4.8,.12,3.2),wood,BG,[0,.06,0]);
 const fr=stripes.clone();fr.needsUpdate=true;fr.repeat.set(4,1);
 E(new THREE.BoxGeometry(4.5,1.0,.4),new THREE.MeshToonMaterial({map:fr,gradientMap:grad}),BG,[0,.55,1.3]);
 E(new THREE.BoxGeometry(4.7,.08,.6),wood,BG,[0,1.08,1.3]);
 [-1,1].forEach(s=>{E(new THREE.BoxGeometry(.12,3.1,3),cream,BG,[s*2.3,1.6,0]);E(new THREE.BoxGeometry(.18,3.4,.18),red,BG,[s*2.3,1.7,1.45]);
   for(let k=0;k<3;k++){const sh=E(new THREE.BoxGeometry(.5,.05,.5),wood,BG,[s*1.95,.9+k*.6,-.6]);const pc=[0xff9ac8,0x7fd8ff,0xffd84a][k];const pp=E(SPH(.14,12,10),tE(pc),sh,[0,.16,0]);E(SPH(.06,10,8),tE(pc),pp,[-.08,.12,0]);E(SPH(.06,10,8),tE(pc),pp,[.08,.12,0])}});
 const back=ct(1024,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a2a6a');g.addColorStop(1,'#4a2a6a');x.fillStyle=g;x.fillRect(0,0,w,h);
   x.fillStyle='rgba(255,240,180,.85)';for(let i=0;i<70;i++){const sx=(i*137)%w,sy=(i*61)%h,r=(i%3)+1.5;x.beginPath();x.arc(sx,sy,r,0,7);x.fill()}});
 E(new THREE.BoxGeometry(4.5,3.1,.12),new THREE.MeshToonMaterial({map:back,gradientMap:grad}),BG,[0,1.6,-1.4]);
 const aw=stripes.clone();aw.needsUpdate=true;aw.repeat.set(5,1);
 const roof=E(new THREE.BoxGeometry(4.9,.06,3.5),new THREE.MeshToonMaterial({map:aw,gradientMap:grad}),BG,[0,3.25,.15]);roof.rotation.x=-.12;
 for(let i=0;i<12;i++){const x0=-2.25+i*.41;E(new THREE.ConeGeometry(.2,.28,3),i%2?cream:red,BG,[x0,2.95,1.9],[PI,0,0])}
 const sign=ct(1024,220,(x,w,h)=>{x.fillStyle='#3a2a6a';x.fillRect(0,0,w,h);x.strokeStyle='#ffd23a';x.lineWidth=14;x.strokeRect(10,10,w-20,h-20);
   x.font='800 120px "M PLUS Rounded 1c", system-ui, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#ffd23a';x.fillText('TIR AUX MOTS',w/2,h/2+6)});
 E(new THREE.BoxGeometry(3.8,.8,.12),new THREE.MeshToonMaterial({map:sign,gradientMap:grad}),BG,[0,3.75,1.75]);
 const bulbs=[];for(let i=0;i<14;i++){const b=new THREE.Mesh(SPH(.045,8,6),new THREE.MeshBasicMaterial({color:0xfff2a0}));b.position.set(-1.8+i*(3.6/13),4.2,1.82);BG.add(b);bulbs.push(b);
   const b2=b.clone();b2.material=b.material.clone();b2.position.y=3.3;BG.add(b2);bulbs.push(b2)}
 BOOTH.bulbs=bulbs;
 /* sentence board */
 const bc=document.createElement('canvas');bc.width=1600;bc.height=300;BOOTH.bctx=bc.getContext('2d');BOOTH.btex=new THREE.CanvasTexture(bc);BOOTH.btex.anisotropy=4;
 const bd=new THREE.Mesh(new THREE.PlaneGeometry(4.0,.75),new THREE.MeshBasicMaterial({map:BOOTH.btex}));bd.position.set(0,2.55,-1.32);BG.add(bd);
 E(new THREE.BoxGeometry(4.15,.9,.06),wood,BG,[0,2.55,-1.37]);
 BOOTH.spot.set(0,0,2.05);
}
function drawBoard(txt,fill,col){const c=BOOTH.bctx,w=1600,h=300;c.fillStyle='#1f3a2e';c.fillRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.08)';c.lineWidth=2;for(let i=0;i<30;i++){c.beginPath();c.moveTo((i*97)%w,0);c.lineTo((i*97+60)%w,h);c.stroke()}
  let fs=96;c.font=`800 ${fs}px "M PLUS Rounded 1c", system-ui, sans-serif`;const parts=txt.split('___');const blank=fill||'      ';
  const W_=()=>c.measureText(parts[0]).width+c.measureText(blank).width+c.measureText(parts[1]||'').width+30;
  while(W_()>w-80&&fs>40){fs-=4;c.font=`800 ${fs}px "M PLUS Rounded 1c", system-ui, sans-serif`}
  let x=(w-W_())/2;const y=h/2+fs*.34;c.fillStyle='#fdfbf5';c.fillText(parts[0],x,y);x+=c.measureText(parts[0]).width+15;
  const bw=c.measureText(blank).width;if(fill){c.fillStyle=col;c.fillText(fill,x,y)}c.strokeStyle=fill?col:'#ffd23a';c.lineWidth=8;c.beginPath();c.moveTo(x-6,y+18);c.lineTo(x+bw+6,y+18);c.stroke();
  x+=bw+15;c.fillStyle='#fdfbf5';c.fillText(parts[1]||'',x,y);BOOTH.btex.needsUpdate=true}
const BCOL=[0xff4a6a,0x3a8ae0,0xffb02e,0x2fbf8a];
function tagTex(word,col){const c=document.createElement('canvas');c.width=384;c.height=160;const x=c.getContext('2d');x.fillStyle='#fffdf6';x.beginPath();if(x.roundRect)x.roundRect(6,6,372,148,34);else x.rect(6,6,372,148);x.fill();
  x.lineWidth=col?18:10;x.strokeStyle=col||'#3a2a4a';x.stroke();let fs=92;x.font=`800 ${fs}px "M PLUS Rounded 1c", system-ui, sans-serif`;while(x.measureText(word).width>330&&fs>40){fs-=4;x.font=`800 ${fs}px "M PLUS Rounded 1c", system-ui, sans-serif`}
  x.fillStyle='#2a1a3a';x.textAlign='center';x.textBaseline='middle';x.fillText(word,192,86);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
function clearBalloons(){BOOTH.balloons.forEach(b=>{BG.remove(b.g);b.meshes.forEach(m=>{const k=SHOOT.indexOf(m);if(k>=0)SHOOT.splice(k,1)})});BOOTH.balloons=[]}
function spawnBalloons(q){clearBalloons();const opts=[q[1],...q[2]].sort(()=>Math.random()-.5),n=opts.length,xs=n===2?[-.95,.95]:n===3?[-1.35,0,1.35]:[-1.55,-.52,.52,1.55];
  const sx=C.aspect<.8?.7:1;opts.forEach((w,k)=>{const g=G(BG,[xs[k]*sx,1.75,-1.05]);const info={word:w,good:w===q[1],alive:true,g,meshes:[],ph:Math.random()*TAU,x:xs[k]};
    const ball=M(SPH(.22,20,16),T(BCOL[k%4],{spec:1}),g,null,null,.006);ball.scale.y=1.15;M(new THREE.ConeGeometry(.03,.05,8),Mt(BCOL[k%4]),ball,[0,-.22,0],[PI,0,0],0);
    M(CYL(.003,.003,.4,4),Mt(0xffffff),g,[0,-.45,0],null,0);
    const tag=new THREE.Mesh(new THREE.PlaneGeometry(.62,.26),new THREE.MeshBasicMaterial({map:tagTex(w),transparent:true}));tag.position.set(0,-.72,.02);g.add(tag);
    info.meshes=[ball,tag];[ball,tag].forEach(m=>{m.userData.word=info;SHOOT.push(m)});BOOTH.balloons.push(info);
    g.scale.setScalar(.01);info.pop=0})}
function boothNext(){if(BOOTH.hearts<=0||BOOTH.qi>=BOOTH.qs.length){boothEnd();return}BOOTH.q=BOOTH.qs[BOOTH.qi++];BOOTH.phase='play';drawBoard(BOOTH.q[0]);spawnBalloons(BOOTH.q);boothHud()}
function boothHud(){$('bq').textContent=BOOTH.q?BOOTH.q[0].replace('___','……'):'';$('bhearts').innerHTML='<i class="h"></i>'.repeat(BOOTH.hearts)+'<i class="h off"></i>'.repeat(3-BOOTH.hearts);
  $('bscore').textContent=`Phrase ${Math.min(BOOTH.qi,BOOTH.qs.length)}/${BOOTH.qs.length} · ${BOOTH.good} juste${BOOTH.good>1?'s':''}`;$('bpts').textContent=`+${BOOTH.earned} pts`}
function boothFeedback(txt,good){const f=$('bfb');f.textContent=txt;f.className='bfb '+(good?'good':'bad');f.style.opacity=1;clearTimeout(f._t);f._t=setTimeout(()=>f.style.opacity=0,1500)}
function boothHit(info,p){if(!BOOTH.on||BOOTH.phase!=='play'||!info.alive)return null;info.alive=false;info.g.visible=false;
  const v=new V3();info.meshes[0].getWorldPosition(v);
  if(info.good){BOOTH.streak++;const pts=20+Math.min(4,BOOTH.streak-1)*5;BOOTH.good++;BOOTH.earned+=pts;addPts(pts);
    PA.burst(v.x,v.y,v.z,50,2.6,{c:()=>hueC(Math.random()),s:.09,life:1.1,h:1,g:2});PN.burst(v.x,v.y,v.z,24,2,{c:()=>hueC(Math.random()),s:.08,life:1.2,h:3,g:3});
    drawBoard(BOOTH.q[0],BOOTH.q[1],'#7dff9a');boothFeedback(BOOTH.streak>1?`Bravo ! Série de ${BOOTH.streak}`:'Bravo !',true);BOOTH.phase='wait';BOOTH.wait=1.3;boothHud();return '+'+pts}
  BOOTH.streak=0;BOOTH.hearts--;PN.burst(v.x,v.y,v.z,18,1.6,{c:0x8a8aa0,s:.1,life:.8,g:3});drawBoard(BOOTH.q[0],BOOTH.q[1],'#ffb02e');
  boothFeedback(`Raté : il fallait « ${BOOTH.q[1]} »`,false);BOOTH.phase='wait';BOOTH.wait=1.9;boothHud();return null}
function boothStart(){BOOTH.qs=QB.slice().sort(()=>Math.random()-.5).slice(0,10);BOOTH.qi=0;BOOTH.hearts=3;BOOTH.good=0;BOOTH.earned=0;BOOTH.streak=0;$('bend').hidden=true;boothNext()}
function boothEnd(){BOOTH.phase='end';clearBalloons();drawBoard('Merci d’avoir joué ! ___','','#ffd23a');
  $('bendT').textContent=BOOTH.hearts<=0?'Plus de vies !':'Partie terminée';$('bendS').textContent=`${BOOTH.good} bonne${BOOTH.good>1?'s':''} réponse${BOOTH.good>1?'s':''} sur ${BOOTH.qi} · +${BOOTH.earned} pts`;$('bend').hidden=false}
function boothUpdate(dt,t){BOOTH.bulbs.forEach((b,i)=>b.material.color.setHex(((i+Math.floor(t*4))%3)?0xfff2a0:0xff8a3a));
  BOOTH.balloons.forEach(b=>{if(b.g.scale.x<1)b.g.scale.setScalar(Math.min(1,b.g.scale.x+dt*4));b.g.position.y=1.75+Math.sin(t*1.6+b.ph)*.035;b.g.rotation.z=Math.sin(t*1.2+b.ph)*.04});
  if(BOOTH.phase==='wait'){BOOTH.wait-=dt;if(BOOTH.wait<=0)boothNext()}}
const boothFront=()=>BG.localToWorld(BOOTH.spot.clone());
drawBoard('Approche-toi et touche « Jouer » ___','','#ffd23a');
/* rifle */
const RIFLE=G(null);{const w=Mt(0x8a5a3a),m=Mt(0x3a4a6a,{spec:.6});
  A(new THREE.BoxGeometry(.05,.09,.26),0x8a5a3a,RIFLE,[0,-.03,-.16],[.15,0,0],.003);A(new THREE.BoxGeometry(.045,.06,.3),0x3a4a6a,RIFLE,[0,0,.1],null,.003,{spec:.6});
  A(CYL(.013,.013,.55,10),0x3a4a6a,RIFLE,[0,.012,.5],[PI/2,0,0],.002,{spec:.6});A(CYL(.018,.018,.04,10),0xffd23a,RIFLE,[0,.012,.78],[PI/2,0,0],0,{spec:1});
  A(new THREE.BoxGeometry(.01,.02,.02),0x1a1424,RIFLE,[0,.04,.7],null,0);A(new THREE.BoxGeometry(.06,.035,.12),0x8a5a3a,RIFLE,[0,-.035,.35],null,.002);
  G(RIFLE,[0,.012,.81]).name='muzzle'}
