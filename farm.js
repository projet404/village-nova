'use strict';
var EFF={};
/* ===== vegetable garden, seed shop, crêperie, food effects ===== */
/* [name, seed price, grow seconds, seconds before thirsty, seconds dry before dying, weed chance /s, reward, difficulty] */
/* [name, seed price, grow seconds (REAL time), water lasts (s), dry time before wilting (s), weed chance /s, reward, difficulty] — the garden keeps growing while the game is closed */
const CROPS=[['Radis',10,180,120,1800,1/300,30,'Très facile'],['Laitue',15,360,200,2400,1/500,50,'Facile'],['Carotte',20,600,300,3600,1/700,75,'Facile'],['Fraise',30,1200,480,3600,1/1000,120,'Moyen'],['Tomate',40,1800,600,5400,1/1300,170,'Moyen'],
 ['Maïs',45,2700,900,7200,1/1700,230,'Moyen'],['Tournesol',55,3600,1200,7200,1/2000,300,'Difficile'],['Citrouille',70,5400,1500,10800,1/2600,420,'Difficile'],['Pastèque',85,7200,1800,10800,1/3200,560,'Très difficile'],['Fleur arc-en-ciel',140,14400,2400,14400,1/5000,1000,'Expert']];
const fmtDur=sec=>{sec=Math.max(0,Math.round(sec));if(sec<60)return sec+' s';const m=Math.round(sec/60);if(m<60)return m+' min';const h=Math.floor(m/60),r=m%60;return h+' h'+(r?' '+String(r).padStart(2,'0'):'')};
SV.seeds=SV.seeds||{};SV.food=SV.food||{};SV.farm=SV.farm||[];
/* ---- crop models ---- */
const leafM=PLAIN(0x4a9a3a),leafM2=PLAIN(0x6ac04a);
function leafy(g,n,len,w,y,tilt,m=leafM){for(let i=0;i<n;i++){const a=i/n*TAU+(i%2)*.3;const l=FM(SPH(1,10,8),m,g,[Math.cos(a)*len*.45,y+len*.35,Math.sin(a)*len*.45],[Math.sin(a)*tilt,0,-Math.cos(a)*tilt],.004);l.scale.set(w,len*.55,w*.5);l.rotation.order='YXZ';l.rotation.y=-a}}
function cropModel(i,stage){const g=new THREE.Group();if(stage===3){const s=FM(CYL(.012,.012,.25,4),PLAIN(0x8a6a3a),g,[0,.12,0],[0,0,.6],0);leafy(g,3,.16,.05,.02,1.4,PLAIN(0x9a7a4a));return g}
  if(stage===0){FM(CYL(.01,.01,.12,4),leafM2,g,[0,.06,0],null,0);[-1,1].forEach(s=>{const l=FM(SPH(1,8,6),leafM2,g,[s*.05,.12,0],[0,0,s*.6],.003);l.scale.set(.05,.025,.035)});return g}
  const ripe=stage===2,k=ripe?1:.6;
  switch(i){
   case 0:leafy(g,5,.22*k,.06,0,.7);if(ripe)FM(SPH(.07,12,10),PLAIN(0xe2385a),g,[0,.03,0],null,.004).scale.set(1,1.1,1);break;
   case 1:for(let r=0;r<3;r++)leafy(g,6,.18*k-r*.03,.09,.02+r*.03,1.2-r*.3,r%2?leafM2:PLAIN(0x9ad86a));break;
   case 2:for(let i2=0;i2<7;i2++){const a=i2/7*TAU;FM(new THREE.ConeGeometry(.03,.3*k,5),leafM,g,[Math.cos(a)*.03,.15*k,Math.sin(a)*.03],[Math.sin(a)*.3,0,-Math.cos(a)*.3],0)}if(ripe)FM(new THREE.ConeGeometry(.05,.06,8),PLAIN(0xff8a2a),g,[0,.02,0],[PI,0,0],.004);break;
   case 3:leafy(g,6,.16*k,.08,0,1.2);if(ripe)for(let j=0;j<4;j++){const a=j*1.6;FM(new THREE.ConeGeometry(.04,.07,10),PLAIN(0xe2384a),g,[Math.cos(a)*.12,.05,Math.sin(a)*.12],[PI,0,0],.003)}FM(SPH(.025,6,4),PLAIN(0xffffff),g,[.05,.16*k,0],null,0);break;
   case 4:FM(CYL(.012,.012,.7*k,4),PLAIN(0x8a6a4a),g,[0,.35*k,0],null,0);for(let j=0;j<4;j++)leafy(g,3,.12,.06,.12+j*.14*k,1);if(ripe)[[.06,.35],[-.05,.5],[.04,.22]].forEach(([x,y])=>FM(SPH(.055,10,8),PLAIN(0xe2384a),g,[x,y,.04],null,.004));break;
   case 5:FM(CYL(.02,.025,.9*k,6),leafM2,g,[0,.45*k,0],null,.003);for(let j=0;j<5;j++){const l=FM(SPH(1,8,6),leafM,g,[0,.15+j*.15*k,0],[0,j*2.4,.9],.003);l.scale.set(.25*k,.02,.04)}if(ripe){FM(new THREE.CapsuleGeometry(.035,.12,4,8),PLAIN(0xffd23a),g,[.05,.6,0],[0,0,-.3],.004);FM(new THREE.ConeGeometry(.045,.16,6),leafM2,g,[.04,.62,0],[0,0,-.3],0)}break;
   case 6:FM(CYL(.015,.02,1.0*k,6),leafM,g,[0,.5*k,0],null,.003);leafy(g,4,.12,.07,.25*k,1);if(ripe){const h=G(g,[0,1.02,.02],[-.4,0,0]);for(let j=0;j<12;j++){const a=j/12*TAU;const p=FM(SPH(1,8,6),PLAIN(0xffd23a),h,[Math.cos(a)*.11,Math.sin(a)*.11,0],[0,0,a],0);p.scale.set(.07,.03,.01)}FM(CYL(.07,.07,.03,14),PLAIN(0x5a3a2a),h,null,[PI/2,0,0],.003)}break;
   case 7:leafy(g,5,.25*k,.12,0,1.3);if(ripe)for(let j=0;j<6;j++){const a=j/6*TAU;const p=FM(SPH(.12,12,10),PLAIN(0xff8a2a),g,[Math.cos(a)*.06,.1,Math.sin(a)*.06],null,.004);p.scale.set(.6,1,1)}if(ripe)FM(CYL(.015,.02,.06,5),PLAIN(0x4a7a2a),g,[0,.22,0],null,0);break;
   case 8:leafy(g,5,.22*k,.1,0,1.3);if(ripe){const w=FM(SPH(.14,14,10),T(0x2a8a3a,{tint:0x9ab0c0}),g,[0,.11,0],null,.004);w.scale.set(1,.85,1.35);for(let j=0;j<6;j++){const s=FM(SPH(1,8,6),PLAIN(0x6ac04a),w,[0,0,0],[0,j*PI/6,0],0);s.scale.set(.02,.86,1.002)}}break;
   case 9:FM(CYL(.012,.012,.5*k,4),leafM2,g,[0,.25*k,0],null,0);leafy(g,4,.12,.06,.05,1);if(ripe){const h=G(g,[0,.55,0]);for(let j=0;j<7;j++){const a=j/7*TAU;const p=FM(SPH(1,8,6),T(0xffffff,{defs:['GLOW']}),h,[Math.cos(a)*.08,0,Math.sin(a)*.08],[0,-a,.4],0);p.scale.set(.09,.02,.05);p.material=new THREE.MeshBasicMaterial({color:new THREE.Color().setHSL(j/7,.9,.65)})}FM(SPH(.04,8,6),LIT(0xfff2a0),h,null,null,0)}break}
  g.scale.setScalar(ripe?1:.85);return g}
/* ---- beds ---- */
const ICONS={};function icon(kind){if(ICONS[kind])return ICONS[kind];const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#fffdf6';x.strokeStyle='#3a2a4a';x.lineWidth=8;x.beginPath();x.arc(64,64,54,0,7);x.fill();x.stroke();
  if(kind==='eau'){x.fillStyle='#3a8ae0';x.beginPath();x.moveTo(64,22);x.bezierCurveTo(90,60,96,72,96,82);x.arc(64,82,32,0,PI);x.bezierCurveTo(32,72,38,60,64,22);x.fill()}
  else if(kind==='herbe'){x.strokeStyle='#3a9a3a';x.lineWidth=10;[[44,96,36,40],[64,96,64,30],[84,96,92,40]].forEach(([a,b,c2,d])=>{x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a,60,c2,d);x.stroke()})}
  else if(kind==='pret'){x.fillStyle='#ffc23a';x.beginPath();for(let i=0;i<10;i++){const a=i/10*TAU-PI/2,r=i%2?18:40;x.lineTo(64+Math.cos(a)*r,64+Math.sin(a)*r)}x.fill()}
  else if(kind==='mort'){x.fillStyle='#8a7a6a';x.font='800 64px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('×',64,68)}
  else if(kind==='beche'){x.fillStyle='#8a5a3a';x.fillRect(58,24,12,56);x.fillStyle='#9aa0b0';x.beginPath();x.moveTo(40,80);x.lineTo(88,80);x.lineTo(82,104);x.lineTo(46,104);x.fill()}
  else if(kind==='graine'){x.fillStyle='#a8733a';[[48,56],[78,52],[62,80]].forEach(([a,b])=>{x.beginPath();x.ellipse(a,b,12,17,.4,0,7);x.fill()})}
  return ICONS[kind]=new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c)})}
const SOIL={friche:0xa88a64,laboure:0x6a4a30,sec:0x7a5838,humide:0x4a3220};
const BEDS=VILLAGE.beds.map((b,i)=>{const g=G(b.P,[b.lx,0,b.lz]);const shared=!b.home;g.userData.home=b.home;const w=WOOD(0x8a5a3a);
  [[0,-.8,2.6,.12],[0,.8,2.6,.12],[-1.25,0,.12,1.5],[1.25,0,.12,1.5]].forEach(([x,z,sx,sz])=>FM(rbox(sx,.24,sz,.03,1),w,g,[x,.12,z],null,.005));
  const soil=new THREE.Mesh(tbox(2.4,.18,1.5,2),tm(0xffffff,'sand'));soil.position.y=.1;soil.receiveShadow=true;g.add(soil);
  const fur=G(g);for(let r=0;r<2;r++){const m=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,2.3,10,1,false,0,PI),tm(0xffffff,'sand'));m.rotation.set(0,0,PI/2);m.position.set(0,.19,-.38+r*.76);fur.add(m)}
  const weeds=G(g);for(let k=0;k<5;k++){const wg=G(weeds,[rnd(-1,1),.19,rnd(-.6,.6)]);for(let j=0;j<4;j++)FM(new THREE.ConeGeometry(.02,.2,4),PLAIN(0x5aa43a),wg,[(j-1.5)*.03,.08,0],[0,0,(j-1.5)*.3],0)}
  const stones=G(g);for(let k=0;k<6;k++)FM(SPH(.05,6,4),PLAIN(0xb8b0a4),stones,[rnd(-1,1),.2,rnd(-.6,.6)],null,0);
  const plants=G(g);const ic=new THREE.Sprite(icon('beche'));ic.scale.set(.5,.5,.5);ic.position.set(0,1.4,0);ic.renderOrder=10;g.add(ic);
  const s=Object.assign({st:'friche',crop:-1,prog:0,water:0,dry:0,weeds:0},SV.farm[i]||{});if(!s.t)s.t=Date.now();
  const lc=document.createElement('canvas');lc.width=320;lc.height=112;const lt=new THREE.CanvasTexture(lc);lt.anisotropy=4;const lb=new THREE.Sprite(new THREE.SpriteMaterial({map:lt,transparent:true}));lb.scale.set(1.5,.525,1);lb.position.set(0,1.05,0);lb.renderOrder=10;g.add(lb);
  return {i,g,soil,fur,weeds,stones,plants,ic,s,shown:'',stage:-1,wx:b.x,wz:b.z,lc,lt,lb,lkey:'',shared,home:b.home}});
/* time left and needs of a bed, for the floating label and the « Mon potager » panel */
function bedInfo(B,short){const s=B.s,c=CROPS[s.crop],boost=effOn('pousse')?2:1;if(s.st==='friche')return {t:'Parcelle libre',l:'À bêcher',col:'#a88a64'};if(s.st==='laboure')return {t:'Terre bêchée',l:s.rest&&Date.now()<s.rest?'Repos · '+fmtDur((s.rest-Date.now())/1000):'Prête à semer',col:'#6a4a30'};
  if(s.st==='mort')return {t:c?c[0]:'Plant',l:'Fané : à nettoyer',col:'#8a7a6a'};if(s.st==='mur')return {t:c[0],l:'Prêt à récolter !',p:1,col:'#ffb02e'};
  if(s.need){const k=c[4]-(s.dry||0);return {t:c[0],p:s.prog,l:(s.need==='arroser'?'A soif : arrose !':'Désherbe !')+(short?'':' (fane dans '+fmtDur(k)+')'),col:s.need==='arroser'?'#d2603a':'#c8a020',warn:true}}
  const ni=nextIn(B),n=nCk(c),k=s.ck||0;return {t:c[0],p:s.prog,l:(k<n?'Étape '+(k+1)+'/'+n+' dans ':'Prêt dans ')+fmtDur(ni),col:'#2f9a5a',warn:false}}
function drawLabel(B){const I=bedInfo(B,1),key=I.t+I.l+(I.p!=null?Math.round(I.p*100):'');if(key===B.lkey)return;B.lkey=key;const x=B.lc.getContext('2d'),W=320,H=112;x.clearRect(0,0,W,H);
  x.fillStyle='rgba(31,26,43,.78)';x.beginPath();x.roundRect?x.roundRect(4,4,W-8,H-8,22):x.rect(4,4,W-8,H-8);x.fill();x.textAlign='center';x.fillStyle='#fff';x.font='800 30px "M PLUS Rounded 1c", system-ui, sans-serif';x.fillText(I.t,W/2,38);
  if(I.p!=null){x.fillStyle='rgba(255,255,255,.25)';x.fillRect(24,50,W-48,14);x.fillStyle=I.col;x.fillRect(24,50,(W-48)*I.p,14)}
  x.font='800 21px "M PLUS Rounded 1c", system-ui, sans-serif';x.fillStyle=I.warn?'#ffd0b0':'#e8f6e0';let l=I.l;while(x.measureText(l).width>W-30&&l.length>8)l=l.slice(0,-2);x.fillText(l===I.l?l:l+'…',W/2,I.p!=null?92:80);B.lt.needsUpdate=true}
function bedStage(B){const s=B.s;return s.st==='mort'?3:s.st==='mur'?2:s.st==='seme'?(s.prog<.35?0:1):-1}
function refreshBed(B){const s=B.s,stg=bedStage(B);const key=s.st+'|'+stg+'|'+s.crop;
  if(B.shown!==key){B.shown=key;B.plants.clear();if(stg>=0)for(let r=0;r<2;r++)for(let c=0;c<3;c++){const m=cropModel(s.crop,stg);m.position.set(-.75+c*.75,.19,-.38+r*.76);m.rotation.y=rnd(0,TAU);B.plants.add(m)}
    B.fur.visible=s.st!=='friche';B.stones.visible=s.st==='friche'}
  B.weeds.visible=s.st==='friche'||s.weeds>0;B.soil.material=tm(s.st==='friche'?SOIL.friche:s.st==='seme'||s.st==='mur'?(s.water>0?SOIL.humide:SOIL.sec):SOIL.laboure,'sand');B.fur.children.forEach(m=>m.material=B.soil.material);
  const need=s.st==='friche'?'beche':s.st==='laboure'?'graine':s.st==='mort'?'mort':s.st==='mur'?'pret':s.weeds>0?'herbe':s.water<=.3?'eau':null;
  B.ic.visible=!!need;if(need)B.ic.material=icon(need)}
BEDS.forEach(refreshBed);
let farmSave=0;function saveFarm(){SV.farm=BEDS.map(B=>B.s);save()}
/* ---- tools in hand ---- */
const TOOLS={beche:g=>{FM(CYL(.018,.018,1.1,6),WOOD(0x8a5a3a),g,[0,.35,0],null,0);FM(rbox(.2,.05,.25,.01,1),SHINY(0x9aa0b0),g,[0,.9,.1],[.3,0,0],.004)},
  arrosoir:g=>{const b=G(g,[0,-.05,.12]);FM(CYL(.13,.15,.24,16),SHINY(0x3a9a5a),b,null,null,.005);FM(CYL(.02,.035,.35,8),SHINY(0x3a9a5a),b,[0,.08,.22],[-1,0,0],0);FM(TOR(.1,.015,PI,12),SHINY(0x3a9a5a),b,[0,.14,-.02],[0,PI/2,0],0)},
  sachet:g=>{FM(rbox(.14,.2,.04,.02,1),PLAIN(0xffd84a),g,[0,0,.05],null,.004)},panier:g=>{FM(new THREE.SphereGeometry(.16,14,8,0,TAU,PI/2,PI/2),WOOD(0xc8935a),g,[0,-.05,.1],[PI,0,0],.004);FM(TOR(.15,.012,PI,12),WOOD(0xc8935a),g,[0,-.05,.1],null,0)}};
let toolG=null;function holdTool(k){dropTool();if(EQ.main)EQ.main.g.visible=false;toolG=G(AN.handR);if(k)TOOLS[k](toolG)}
function dropTool(){if(toolG){toolG.parent.remove(toolG);toolG=null;if(EQ.main)EQ.main.g.visible=true}}
const FARMPOSE={
 becher(p,t,one){const a=Math.sin(p*PI*3);ARM_R.sh.rotation.set(-1.2-a*.9,0,.3);ARM_L.sh.rotation.set(-1.2-a*.9,0,-.3);arms.forEach(q=>q.e.rotation.x=-.6);sp.rotation.x=.25+a*.15;
   if(a<-.8&&Math.random()<.5){const B=one.bed;PN.emit(B.wx+rnd(-.5,.5),.3,B.wz+rnd(-.4,.4),rnd(-.3,.3),1.2,rnd(-.3,.3),{c:0x6a4a30,s:.06,life:.5,g:5})}return 'focus'},
 semer(p,t,one){ARM_R.sh.rotation.set(-1+Math.sin(p*PI*4)*.4,0,.2);ARM_R.e.rotation.x=-.5;sp.rotation.x=.3;if(Math.random()<.25){const B=one.bed;PN.emit(B.wx+rnd(-.9,.9),.8,B.wz+rnd(-.5,.5),0,-.5,0,{c:0xa8733a,s:.04,life:.5,g:4})}return 'happy'},
 arroser(p,t,one){ARM_R.sh.rotation.set(-1.3,0,.15);ARM_R.e.rotation.x=-.2;ARM_R.hd.rotation.x=.4+Math.sin(p*PI)*.6;if(toolG){const v=new V3();toolG.localToWorld(v.set(0,.15,.45));for(let k=0;k<3;k++)PN.emit(v.x,v.y,v.z,rnd(-.2,.2),-.2,rnd(-.2,.2)+.3,{c:0x7fc8f0,s:.05,life:.6,g:6})}return 'happy'},
 desherber(p,t,one){sp.rotation.x=.55;legs.forEach(l=>{l.h.rotation.x=-.5;l.k.rotation.x=1});pel.position.y=.82;ARM_R.sh.rotation.set(-.8+Math.sin(p*PI*4)*.3,0,.2);ARM_L.sh.rotation.set(-.8-Math.sin(p*PI*4)*.3,0,-.2);
   if(Math.random()<.2){const B=one.bed;PN.emit(B.wx+rnd(-.8,.8),.4,B.wz+rnd(-.4,.4),rnd(-.5,.5),1.5,rnd(-.5,.5),{c:0x5aa43a,s:.07,life:.6,g:5})}return 'focus'},
 recolter(p,t,one){sp.rotation.x=.5*Math.sin(p*PI);legs.forEach(l=>{l.k.rotation.x=.8*Math.sin(p*PI);l.h.rotation.x=-.4*Math.sin(p*PI)});pel.position.y=.95-.12*Math.sin(p*PI);ARM_R.sh.rotation.set(-1*Math.sin(p*PI),0,.2);ARM_L.sh.rotation.set(-1*Math.sin(p*PI),0,-.2);return 'happy'},
 manger(p,t,one){const a=sm(p/.25)*(1-sm((p-.8)/.2));ARM_R.sh.rotation.set(-.55*a,0,.28*a-.13*(1-a));ARM_R.e.rotation.set(-.15-2.25*a,0,0);if(p>.4&&p<.75&&Math.random()<.2){const v=new V3();wp(hg,v);PN.emit(v.x,v.y,v.z+.1,rnd(-.3,.3),.5,.3,{c:0xffe6c8,s:.04,life:.5,g:4})}return p<.7?'o':'happy'}};
function farmAct(kind,bed,dur,tool,done){if(act&&!act.loop)return;holdTool(tool);act={id:kind,t:0,dur,fired:0,bed,lock:true,done:()=>{dropTool();done()}};if(pet)pet.trick=0}
function bedAction(B){const s=B.s,c=CROPS[s.crop];
  if(s.st==='friche'){const mine=BEDS.find(o=>o!==B&&o.shared&&o.s.st!=='friche');if(B.shared&&mine)return {label:'Parcelle d’un autre jardinier',fn:()=>toast('Tu cultives déjà la parcelle '+(mine.i+1)+'. Une parcelle par jardinier au jardin partagé : on partage !')};
    return {label:'Bêcher la terre',fn:()=>farmAct('becher',B,1.6,'beche',()=>{s.st='laboure';s.weeds=0;s.rest=Date.now()+60000;saveFarm();toast('La terre est retournée. Laisse-la se reposer 1 min avant de semer : va te promener !')})};}
  if(s.st==='laboure'&&s.rest&&Date.now()<s.rest)return {label:'La terre se repose…',fn:()=>toast('Encore '+fmtDur((s.rest-Date.now())/1000)+' avant de pouvoir semer')};
  if(s.st==='laboure')return {label:'Semer',fn:()=>openSeedPicker(B)};
  if(s.st==='mort')return {label:'Nettoyer',fn:()=>farmAct('desherber',B,1.2,null,()=>{s.st='friche';s.crop=-1;saveFarm();toast('La parcelle est propre')})};
  if(s.st==='mur')return {label:`Récolter · ${c[0]}`,fn:()=>farmAct('recolter',B,1.1,'panier',()=>{const pts=Math.max(2,Math.round(c[6]*.25));s.st='friche';s.crop=-1;saveFarm();addPts(pts);if(typeof bagAdd==='function')bagAdd(c[0],2);popText('+'+(effOn('x2')?pts*2:pts),new V3(B.wx,1.6,B.wz));
    PA.burst(B.wx,1,B.wz,40,2,{c:()=>hueC(Math.random()),s:.08,life:1,h:1});toast(`${c[0]} récolté ! 2 dans ton sac : mange, vends ou donne-les.`)})};
  if(s.need==='desherber')return {label:'Désherber',fn:()=>farmAct('desherber',B,1.4,null,()=>{s.weeds=0;s.need=null;s.dry=0;saveFarm();toast('Parcelle désherbée : ça repousse ! Reviens plus tard.')})};
  if(s.need==='arroser')return {label:'Arroser',fn:()=>farmAct('arroser',B,1.5,'arrosoir',()=>{s.water=1;s.dry=0;s.need=null;saveFarm();toast('Bien arrosé ! La plante pousse : reviens plus tard.')})};
  return {label:'Ça pousse… ('+fmtDur(nextIn(B))+')',fn:()=>toast(c[0]+' : prochaine étape dans '+fmtDur(nextIn(B))+'. Va te promener !')}}
function nextIn(B){const s=B.s,c=CROPS[s.crop],n=nCk(c),k=s.ck||0,tgt=k<n?(k+1)/(n+1):1,boost=effOn('pousse')?2:1;return Math.max(0,(tgt-s.prog)*c[2]/boost)}
CTXP.push(()=>{if(AREA!=='out'||aiming||ACCRO.on||RIDE.on)return [];let best=null,bd=1.9;BEDS.forEach(B=>{if(B.home&&!ownsHouse(B.home))return;const d=Math.hypot(pl.position.x-B.wx,pl.position.z-B.wz);if(d<bd){bd=d;best=B}});if(!best)return [];const a=bedAction(best);a.prio=7;
  const out=[a];out.push({label:'Mon potager',fn:openGarden,prio:1});return out});
/* advance a bed by real elapsed seconds (also used to catch up after the game was closed) */
const nCk=c=>({'Très facile':1,'Facile':1,'Moyen':2,'Difficile':3,'Très difficile':4}[c[7]]||4);
const REST=c=>60;/* the dug soil rests one minute before sowing */
function growBed(B,sec){const s=B.s,c=CROPS[s.crop];if(s.st!=='seme'||!c)return;const boost=effOn('pousse')?2:1;let left=sec,res;const n=nCk(c);
  while(left>0){const step=Math.min(left,30);left-=step;
    if(s.need){s.dry=(s.dry||0)+step;s.water=0;if(s.dry>c[4]){s.st='mort';s.need=null;return 'mort'}continue}
    s.water=1;s.prog+=step/c[2]*boost;const k=s.ck||0;if(k<n&&s.prog>=(k+1)/(n+1)){s.prog=(k+1)/(n+1);s.ck=k+1;s.need=k%2===0?'desherber':'arroser';if(s.need==='desherber')s.weeds=1;s.dry=0;res='need';continue}
    if(s.prog>=1){s.st='mur';s.prog=1;return 'mur'}}return res}
{const now=Date.now();let ripe=0,dead=0,needy=0;BEDS.forEach(B=>{const r=growBed(B,Math.min(30*86400,(now-B.s.t)/1000));B.s.t=now;if(r==='mur')ripe++;if(r==='mort')dead++;if(B.s.need)needy++;refreshBed(B)});
  if(ripe||dead||needy)setTimeout(()=>toast(ripe?`Pendant ton absence, ${ripe} culture${ripe>1?'s ont':' a'} mûri au potager !`:dead?'Une culture a fané pendant ton absence…':'Ton potager a besoin de toi !'),2500)}
function farmTick(dt,t){const now=Date.now();BEDS.forEach(B=>{if(B.home){const own=ownsHouse(B.home);B.g.visible=own;if(!own){B.lb.visible=false;B.ic.visible=false;return}}const s=B.s,c=CROPS[s.crop];const el=(now-s.t)/1000;if(el>=.25){s.t=now;const r=growBed(B,el);if(r==='mort')toast(`Oh non, un plant de ${c[0].toLowerCase()} a fané`);else if(r==='mur')toast(`${c[0]} : prêt à récolter au potager !`);else if(r==='need')toast(`${c[0]} : ${s.need==='arroser'?'il a soif, viens l’arroser':'les mauvaises herbes poussent, viens désherber'} !`)}
    if(s.st==='mur'&&Math.random()<.04)PA.emit(B.wx+rnd(-1,1),.6,B.wz+rnd(-.6,.6),0,.4,0,{c:0xffe27a,s:.06,life:.8,h:1});refreshBed(B);B.ic.position.y=1.75+Math.sin(t*3+B.i)*.06;
    const d=Math.hypot(pl.position.x-B.wx,pl.position.z-B.wz);B.lb.visible=AREA==='out'&&d<(B.s.st==='friche'?6:16)&&(!B.home||ownsHouse(B.home));if(B.lb.visible&&(Math.floor(t*2)+B.i)%4===0)drawLabel(B)});
  farmSave+=dt;if(farmSave>5){farmSave=0;saveFarm()}}
/* ---- « Mon potager » panel: every bed, its progress, time left and needs ---- */
function openGarden(){shopKind='potager';pickBed=null;closeSheet();if(typeof closeSheet2==='function')closeSheet2();$('shop3').hidden=false;renderGarden()}
function renderGarden(){$('shopT').textContent='Mon potager';$('tabs3').innerHTML='';$('buyBar3').hidden=true;
  $('tabBody3').innerHTML='<p class="note" style="margin:0 0 10px">Les cultures poussent en temps réel, même quand le jeu est fermé. L’eau d’un arrosage dure un moment ; sans eau, la plante s’arrête de pousser puis fane.</p>'+
   BEDS.map(B=>{const I=bedInfo(B);return `<div style="display:grid;gap:4px;padding:10px 12px;border:2px solid var(--line);border-radius:14px;margin-bottom:8px"><div style="display:flex;justify-content:space-between;gap:8px"><b>Parcelle ${B.i+1} · ${esc(I.t)}</b>${I.p!=null?`<span style="font-variant-numeric:tabular-nums">${Math.round(I.p*100)} %</span>`:''}</div>`+
     (I.p!=null?`<div style="height:10px;border-radius:99px;background:#efecf5;overflow:hidden"><div style="height:100%;width:${Math.round(I.p*100)}%;background:${I.col}"></div></div>`:'')+`<span style="font-size:13px;color:${I.warn?'#c0502a':'var(--soft)'}">${esc(I.l)}</span></div>`}).join('')+
   '<div class="petbar"><button data-gotogarden="1">Aller au potager</button></div>'}
$('shop3').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.dataset.gotogarden){closeShop();const B=BEDS[0];if(typeof planGo==='function')planGo(B.wx+2,B.wz+2);else pl.position.set(B.wx+2,0,B.wz+2)}},true);
setInterval(()=>{if(shopKind==='potager'&&!$('shop3').hidden)renderGarden()},2000);
{const b=document.createElement('button');b.dataset.m='potager';b.textContent='Mon potager';$('moves').appendChild(b)}
{const _sa=startAct;startAct=function(id){if(id==='potager'){openGarden();return}return _sa(id)}}
/* ---- foods ---- */
const FOODS=[['Crêpe au sucre',25,'vitesse',90],['Croissant',20,'saut',90],['Glace trois boules',35,'x2',120],['Bubble tea',30,'pousse',150],['Part de pizza',30,'pet',120],['Onigiri',20,'pousse',90],
 ['Macarons',40,'x2',150],['Smoothie fraise',25,'vol',120],['Gaufre',30,'geant',90],['Barbe à papa',35,'x2',90]];
const EFFN={vitesse:'Course rapide',saut:'Super saut',x2:'Points ×2',pousse:'Potager ×2',etoiles:'Paillettes'};
function foodModel(i){const g=new THREE.Group();switch(i){
  case 0:{const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(.22,0);s.quadraticCurveTo(.2,.18,0,.22);s.closePath();const m=FM(new THREE.ExtrudeGeometry(s,{depth:.03,bevelEnabled:true,bevelSize:.01,bevelThickness:.01}),PLAIN(0xe8b870),g,[-.08,0,-.02],null,.004);for(let k=0;k<6;k++)FM(SPH(.008,4,3),PLAIN(0xffffff),g,[rnd(-.05,.08),rnd(.02,.14),.03],null,0);break}
  case 1:for(let k=0;k<5;k++){const a=(k-2)*.35;FM(SPH(.05-Math.abs(k-2)*.008,10,8),PLAIN(0xd8a05a),g,[Math.sin(a)*.1,0,Math.cos(a)*.1-.1],null,.003).scale.set(1,.8,1.2)}break;
  case 2:FM(new THREE.ConeGeometry(.05,.16,12),PLAIN(0xd8a05a),g,[0,-.08,0],[PI,0,0],.003);[0xffb7c9,0xfff6ea,0x8a5a3a].forEach((c,k)=>FM(SPH(.05,12,10),PLAIN(c),g,[0,.02+k*.06,0],null,.003));FM(SPH(.015,6,4),PLAIN(0xe2384a),g,[0,.18,0],null,0);break;
  case 3:FM(CYL(.06,.05,.18,14),new THREE.MeshBasicMaterial({color:0xe8c8a8,transparent:true,opacity:.85}),g,[0,0,0],null,0);for(let k=0;k<6;k++)FM(SPH(.015,6,4),PLAIN(0x2a1a24),g,[rnd(-.03,.03),-.07,rnd(-.03,.03)],null,0);FM(CYL(.008,.008,.26,6),PLAIN(0xff6ab0),g,[.02,.1,0],[0,0,.15],0);FM(CYL(.062,.062,.015,14),PLAIN(0xffffff),g,[0,.09,0],null,0);break;
  case 4:{const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(-.1,.22);s.quadraticCurveTo(0,.26,.1,.22);s.closePath();FM(new THREE.ExtrudeGeometry(s,{depth:.02,bevelEnabled:false}),PLAIN(0xffc85a),g,[0,-.1,0],null,.003);[[0,.06],[-.03,.13],[.04,.15]].forEach(([x,y])=>FM(CYL(.018,.018,.01,10),PLAIN(0xd23b4b),g,[x,y-.1,.025],[PI/2,0,0],0));break}
  case 5:{const s=new THREE.Shape();s.moveTo(-.08,0);s.lineTo(.08,0);s.quadraticCurveTo(.06,.13,0,.14);s.quadraticCurveTo(-.06,.13,-.08,0);FM(new THREE.ExtrudeGeometry(s,{depth:.05,bevelEnabled:true,bevelSize:.01,bevelThickness:.01}),PLAIN(0xffffff),g,[0,-.06,-.025],null,.003);FM(rbox(.09,.06,.07,.005,1),PLAIN(0x1a2a1a),g,[0,-.04,0],null,0);break}
  case 6:[0xffb7c9,0xbff0d0,0xd0c0ff,0xfff2a0].forEach((c,k)=>{FM(CYL(.04,.04,.025,14),PLAIN(c),g,[0,k*.05,0],null,.003);FM(CYL(.04,.04,.012,14),PLAIN(c),g,[0,k*.05+.022,0],null,.003);FM(CYL(.034,.034,.01,14),PLAIN(0xfff6ea),g,[0,k*.05+.011,0],null,0)});break;
  case 7:FM(CYL(.055,.045,.18,14),new THREE.MeshBasicMaterial({color:0xffb7c9}),g,[0,0,0],null,.003);FM(CYL(.007,.007,.22,6),PLAIN(0xffffff),g,[.02,.12,0],[0,0,.2],0);FM(new THREE.ConeGeometry(.02,.04,8),PLAIN(0xe2384a),g,[-.03,.1,0],[PI,0,0],0);break;
  case 8:FM(rbox(.16,.03,.2,.01,1),PLAIN(0xe8b870),g,[0,0,0],null,.003);for(let k=0;k<4;k++){FM(new THREE.BoxGeometry(.16,.035,.008),PLAIN(0xd8a05a),g,[0,.005,-.075+k*.05],null,0);FM(new THREE.BoxGeometry(.008,.035,.2),PLAIN(0xd8a05a),g,[-.06+k*.04,.005,0],null,0)}FM(SPH(.03,8,6),PLAIN(0xfff6ea),g,[0,.03,0],null,0);break;
  case 9:FM(CYL(.006,.006,.3,6),PLAIN(0xfff6ea),g,[0,-.05,0],null,0);[[0,.14,0,.08],[.05,.12,.02,.06],[-.05,.13,-.02,.06],[0,.19,0,.05]].forEach(([x,y,z,r])=>FM(SPH(r,10,8),PLAIN(0xffb7e0),g,[x,y,z],null,.003));break}return g}
function effOn(k){return EFF[k]&&EFF[k]>performance.now()/1000}
function eat(i){const f=FOODS[i];if(!CHEAT()){if(!bagTake(f[0]))return}closeShop();if(act&&!act.loop)act=null;
  if(EQ.main)EQ.main.g.visible=false;toolG&&dropTool();toolG=G(AN.handR);const m=foodModel(i);m.position.set(0,.02,.1);m.scale.setScalar(1.2);toolG.add(m);
  act={id:'manger',t:0,dur:1.6,fired:0,lock:true,done:()=>{dropTool();EFF[f[2]]=performance.now()/1000+f[3];toast(`${f[0]} : ${EFFN[f[2]]} pendant ${f[3]} s`);const v=pl.position;PA.burst(v.x,v.y+1.4,v.z,30,1.5,{c:()=>hueC(Math.random()),s:.07,life:.8,h:1})}}}
const _addPts=addPts;addPts=function(n){_addPts(n>0&&effOn('x2')?n*2:n)};
let effKey='';function effTick(t){SPEEDMUL=(effOn('vitesse')?1.45:1)*(pl.scale.x>1.5?Math.min(3,pl.scale.x*.4):1);JUMPMUL=effOn('saut')?2.2:1;if(effOn('etoiles')){const v=pl.position,s=Math.max(1,pl.scale.x);for(let i=0;i<6;i++)PA.emit(v.x+rnd(-.9,.9)*s,v.y+rnd(-.1,2.1)*s,v.z+rnd(-.9,.9)*s,rnd(-.4,.4),rnd(.2,.9),rnd(-.4,.4),{c:hueC(Math.random()),s:rnd(.07,.16)*s,life:rnd(.7,1.3),h:1})}
  const now=performance.now()/1000,on=Object.keys(EFF).filter(k=>EFF[k]>now);const key=on.map(k=>k+Math.ceil(EFF[k]-now)).join();if(key!==effKey){effKey=key;$('effBar').innerHTML=on.map(k=>EFF[k]>1e9?`<span>${EFFN[k]}</span>`:`<span>${EFFN[k]} · ${Math.ceil(EFF[k]-now)} s</span>`).join('');$('effBar').hidden=!on.length}}
/* ---- shop sheet (seeds, crêperie, my bag) ---- */
let shopKind=null,shopTab='buy',shopSel=null,pickBed=null;
function openShop(kind,tab){shopKind=kind;shopTab=tab||'buy';shopSel=null;pickBed=null;closeSheet();closeSheet2();$('shop3').hidden=false;renderShop()}
function openSeedPicker(B){pickBed=B;shopKind='graines';shopTab='bag';shopSel=null;closeSheet();closeSheet2();$('shop3').hidden=false;renderShop()}
function closeShop(){$('shop3').hidden=true;pickBed=null}
/* Q1 : les plats achetés vont dans le sac (SV.bag, sous leur nom) */
function foodInv(){const o={};FOODS.forEach((f,i)=>o[i]=SV.bag[f[0]]||0);return o}
const SHOPT={graines:'Graines & Potager',creperie:'Crêperie'};
function renderShop(){const seeds=shopKind==='graines';$('shopT').textContent=pickBed?'Choisis une graine à semer':SHOPT[shopKind];
  $('tabs3').innerHTML=pickBed?'':[['buy',seeds?'Graines':'Menu'],['bag',seeds?'Mes graines':'Mon sac']].map(([k,n])=>`<button role="tab" data-t="${k}" aria-selected="${k===shopTab}">${n}</button>`).join('');
  const L_=seeds?CROPS:FOODS,inv=seeds?SV.seeds:foodInv();let h='<div class="grid">';
  if(pickBed&&seeds&&shopSel==null){const k=CROPS.findIndex((c,i)=>inv[i]>0);shopSel=k>=0?k:null}
  L_.forEach((c,i)=>{const n=CHEAT()?'∞':(inv[i]||0);if(shopTab==='bag'&&!pickBed&&!CHEAT()&&!(inv[i]>0))return;const key=(seeds?'C:':'K:')+i;want(key);const src=THUMB[key]?` src="${THUMB[key]}" class="ok"`:'';
    const own=CHEAT()||inv[i]>0,tag=pickBed?(own?'×'+n:c[1]+' pts'):shopTab==='bag'?'×'+n:(CHEAT()?'Gratuit':c[1]+' pts');h+=`<button class="card${pickBed&&!own?' locked':''}" data-i="${i}" aria-pressed="${shopSel===i}"><span class="ph"><img data-k="${key}" alt=""${src}></span><span class="nm">${esc(c[0])}</span>${!seeds&&typeof fxTag==='function'?fxTag(c[2]):''}<span class="tag${(pickBed?own:shopTab==='bag')?' on':''}">${tag}</span></button>`});
  h+='</div>';if(pickBed)h=(CHEAT()||CROPS.some((c,i)=>inv[i]>0)?'<p class="note" style="margin:0 0 10px">Touche une graine puis « Semer ». Celles marquées en points s’achètent et se sèment d’un coup.</p>':'<p class="note" style="margin:0 0 10px">Tu n’as pas encore de graines : choisis-en une ici, elle sera achetée et semée tout de suite (ou va à la boutique Graines &amp; Potager, rue du Marché).</p>')+h;
  else if(shopTab==='bag'&&h==='<div class="grid"></div>')h=`<p class="note">${seeds?'Tu n’as pas encore de graines. Achète-en à la boutique Graines & Potager, rue du Marché.':'Ton sac est vide. Achète à manger à la Crêperie.'}</p>`;
  if(seeds&&shopTab==='buy')h+='<p class="note">Les cultures poussent en temps réel (de 3 min à 4 h), même jeu fermé. Plus une culture rapporte, plus elle est longue et demande de l’attention. Bêche, sème, arrose, désherbe et récolte au jardin partagé.</p>';
  if(!seeds&&shopTab==='buy')h+='<p class="note">Chaque plat a un effet pendant un moment (écrit sous le plat) : courir plus vite, sauter plus haut, voler, devenir géant ou tout petit, points ×2, potager ×2, paillettes… ou péter !</p>';
  $('tabBody3').innerHTML=h;const b=$('buyBar3');if(shopSel==null){b.hidden=true;return}b.hidden=false;const c=L_[shopSel],n=CHEAT()?'∞':(inv[shopSel]||0);
  const info=seeds?`${c[7]} · pousse en ${fmtDur(c[2])} · rapporte ${c[6]} pts`:`${EFFN[c[2]]} · ${c[3]} s`;
  b.innerHTML=`<span class="bt"><b>${esc(c[0])}</b><span>${info} · ${n} en stock</span></span>`+(CHEAT()||(pickBed&&!(inv[shopSel]>0))?'':`<button class="alt" data-buy3="1"${SV.pts>=c[1]?'':' disabled'}>Acheter ${c[1]} pts</button>`)+
    (seeds?(pickBed?(CHEAT()||inv[shopSel]>0?`<button data-sow="1">Semer</button>`:`<button data-sow="1" data-buyfirst="1"${SV.pts>=c[1]?'':' disabled'}>Acheter et semer</button>`):''):`<button data-eat="1"${CHEAT()||inv[shopSel]>0?'':' disabled'}>Manger</button>`)}
$('tabs3').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;shopTab=b.dataset.t;shopSel=null;renderShop()});
$('shop3').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;const seeds=shopKind==='graines',inv=seeds?SV.seeds:foodInv(),L_=seeds?CROPS:FOODS;
  if(d.i!=null)shopSel=+d.i;
  else if(d.buy3){const c=L_[shopSel];if(SV.pts<c[1])return;if(!seeds&&SV.bagCap-bagCount()<1){toast(`Ton sac est plein (${SV.bagCap} places) ! Mange, vends ou donne quelque chose d’abord.`);return}SV.pts-=c[1];if(seeds)inv[shopSel]=(inv[shopSel]||0)+1;else bagAdd(c[0]);save();showPts();toast(seeds?`${c[0]} ajouté`:`${c[0]} est dans ton sac ! (Sac → Manger)`)}
  else if(d.sow&&pickBed){if(!CHEAT()){if(d.buyfirst&&!(inv[shopSel]>0)){const c=L_[shopSel];if(SV.pts<c[1])return;SV.pts-=c[1];inv[shopSel]=(inv[shopSel]||0)+1;showPts()}if(!(inv[shopSel]>0))return;inv[shopSel]--;save()}const B=pickBed,i=shopSel;closeShop();farmAct('semer',B,1.5,'sachet',()=>{Object.assign(B.s,{st:'seme',crop:i,prog:0,water:0,dry:0,weeds:0,need:'arroser',ck:0});saveFarm();toast(`${CROPS[i][0]} semé ! Arrose tes graines. Il faudra revenir ${nCk(CROPS[i])} fois pour t’en occuper.`)});return}
  else if(d.eat){eat(shopSel);return}
  else if(d.close){closeShop();return}
  else return;renderShop()});
$('closeShop3').addEventListener('click',closeShop);
CTXP.push(()=>{if(AREA!=='out'||aiming||ACCRO.on||RIDE.on)return [];const s=VILLAGE.shops.find(q=>Math.hypot(pl.position.x-q.door.x,pl.position.z-q.door.z)<2.4);if(!s)return [];
  const fn=s.kind==='graines'?()=>openShop('graines'):s.kind==='creperie'?()=>openShop('creperie'):s.kind==='mode'||s.kind==='animalerie'||s.kind==='coiffeur'?()=>enterShop(s):()=>openSheet2('Salon');return [{label:`Entrer · ${s.name}`,fn,prio:6}]});
function farmThumb(key){const [k,a]=key.split(':'),i=+a;const g=G(S,[STUDIO.x,0,STUDIO.z]);pl.visible=false;let url='';
  try{if(k==='C'){const m=cropModel(i,2);g.add(m);const s=FM(CYL(.3,.32,.12,20),tm(0x6a4a30,'sand'),g,[0,-.04,0],null,0)}else{const m=foodModel(i);m.scale.setScalar(3);g.add(m)}g.rotation.y=-.4;g.updateMatrixWorld(true);
    const bb=new THREE.Box3().setFromObject(g),c=bb.getCenter(new V3()),sz=bb.getSize(new V3());THC.fov=30;const dist=Math.max(sz.x,sz.y,sz.z)*1.9+.2;THC.position.set(c.x,c.y+dist*.45,c.z+dist);THC.lookAt(c);url=shot(200,200)}catch(e){console.error(e)}
  S.remove(g);pl.visible=true;return url}
