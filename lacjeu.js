'use strict';
/* ===== jeu de la barque : « Les bouées du lac » — rame jusqu'à la bouée qui porte la bonne réponse (5e) ===== */
const QLAC=[
 ['Ils ___ (aller, passé simple) au château.','allèrent',['allaient','allérent']],['Que tu ___ (faire, subjonctif) tes devoirs.','fasses',['fais','ferais']],['Je ___ (venir, futur) demain.','viendrai',['viendrais','venirai']],
 ['Les fleurs que j’ai ___ (cueillir).','cueillies',['cueilli','cueillis']],['Elle s’est ___ (blesser) au genou.','blessée',['blessé','blesser']],['Nous ___ (finir, imparfait) tard.','finissions',['finîmes','finissons']],
 ['Classe de « malheureusement » :','adverbe',['adjectif','nom']],['Classe de « parce que » :','conjonction',['préposition','adverbe']],['Fonction de « à son ami » dans « Il écrit à son ami » :','COI',['COD','sujet']],
 ['« Le ciel pleure » est une :','personnification',['comparaison','hyperbole']],['« Rapide comme l’éclair » est une :','comparaison',['métaphore','antithèse']],['Ulysse est le héros de :','L’Odyssée',['L’Iliade','L’Énéide']],
 ['Qui a écrit Les Fourberies de Scapin ?','Molière',['Racine','La Fontaine']],['Un « chevalier » sert son :','suzerain',['vassal','serf']],['Synonyme de « courageux » :','vaillant',['peureux','lent']],
 ['Antonyme de « ancien » :','moderne',['vieux','antique']],['Pluriel de « un festival » :','des festivals',['des festivaux','des festivales']],['Féminin de « un héros » :','une héroïne',['une héroe','une herosse']],
 ['« Leurs » ou « leur » : « Je ___ parle. »','leur',['leurs','l’heure']],['« Quand » ou « quant » : « ___ à moi, je reste. »','Quant',['Quand','Qu’en']],['Préfixe de « relire » :','re-',['-lire','-ire']],
 ['Mot de la famille de « mer » :','marin',['mère','maire']],['« Il faut que nous ___ (être) prêts. »','soyons',['soyions','sommes']],['Passé composé de « naître », elle :','elle est née',['elle a né','elle est naît']]];
const LJ={on:false,q:null,qi:0,list:[],hearts:3,earned:0,streak:0,buoys:[],wait:0};
function ljBuoyTex(t,col){const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.fillStyle='#fffdf6';x.strokeStyle=col;x.lineWidth=12;x.beginPath();x.roundRect?x.roundRect(6,6,500,116,40):x.rect(6,6,500,116);x.fill();x.stroke();
  let fs=58;x.font=`800 ${fs}px "M PLUS Rounded 1c", system-ui, sans-serif`;while(x.measureText(t).width>460&&fs>22){fs-=3;x.font=`800 ${fs}px "M PLUS Rounded 1c", system-ui, sans-serif`}x.fillStyle='#1f1a2b';x.textAlign='center';x.textBaseline='middle';x.fillText(t,256,68);return new THREE.CanvasTexture(c)}
function ljClear(){LJ.buoys.forEach(b=>S.remove(b.g));LJ.buoys=[]}
function ljNext(){ljClear();if(LJ.hearts<=0||LJ.qi>=LJ.list.length){ljEnd();return}const q=LJ.q=LJ.list[LJ.qi++];const opts=fshuffle([q[1],...q[2]]);const bp=BOAT.b.g.position;const cols=['#e2384a','#3a8ae0','#e8a400'];
  opts.forEach((w,k)=>{let x,z,tr=0;do{const [px,pz]=LAKE.pt(Math.random()*TAU,.25+Math.random()*.55);x=px;z=pz;tr++}while(tr<80&&(!boatFree(x,z)||Math.hypot(x-bp.x,z-bp.z)<7||LJ.buoys.some(b=>Math.hypot(b.x-x,b.z-z)<6)));
    const g=G(S,[x,-.05,z]);FM(CYL(.35,.45,.5,14),PLAIN([0xe2384a,0x3a8ae0,0xffc23a][k]),g,[0,.15,0],null,.006);FM(new THREE.ConeGeometry(.3,.5,12),PLAIN(0xffffff),g,[0,.65,0],null,.004);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:ljBuoyTex(w,cols[k]),depthTest:false}));sp.scale.set(3,.75,1);sp.position.y=1.6;sp.renderOrder=11;g.add(sp);LJ.buoys.push({g,x,z,w,ok:w===q[1],ph:Math.random()*9})});
  ljHud()}
function ljHud(){const q=LJ.q;$('ghT').textContent='Les bouées du lac · rame vers la bonne réponse';$('ghP').innerHTML=q?`<b style="background:#3346c8">${esc(q[0].replace('___','……'))}</b>`:'';
  $('ghS').innerHTML='<i class="h"></i>'.repeat(LJ.hearts)+'<i class="h off"></i>'.repeat(3-LJ.hearts)+`<span>Question ${LJ.qi}/${LJ.list.length}</span><span style="color:#ffd84a">+${LJ.earned} pts</span>`;
  $('ghO').innerHTML=LJ.buoys.map((b,k)=>`<span class="opt" style="--c:${['#e2384a','#3a8ae0','#e8a400'][k]}">${esc(b.w)}</span>`).join('')}
function ljStart(){if(FRIDE.on!=='barque')return;LJ.on=true;LJ.qi=0;LJ.hearts=3;LJ.earned=0;LJ.streak=0;LJ.list=fshuffle(QLAC).slice(0,8);$('gameHud').hidden=false;$('gameHud').dataset.k='lac';$('fAlt').hidden=true;ljNext();toast('Rame jusqu’à la bouée de la bonne réponse !')}
function ljEnd(){const e=LJ.earned,h=LJ.hearts,n=LJ.qi;LJ.on=false;ljClear();$('gameHud').hidden=true;if(FRIDE.on==='barque'){$('fAlt').hidden=false}gameEnd(h>0?'Bravo, capitaine !':'Plus de vies !',`${n} question(s) · +${e} pts`,()=>{if(FRIDE.on==='barque')ljStart()})}
FAIR.anim.push((dt,t)=>{if(FRIDE.on==='barque'&&!LJ.on){$('fAlt').hidden=false;$('fAlt').textContent='Jeu des bouées'}if(!LJ.on)return;if(FRIDE.on!=='barque'){LJ.on=false;ljClear();$('gameHud').hidden=true;return}
  if(LJ.wait>0){LJ.wait-=dt;if(LJ.wait<=0)ljNext();return}const bp=BOAT.b.g.position;
  LJ.buoys.forEach(b=>{b.g.position.y=-.05+Math.sin(t*1.8+b.ph)*.06;b.g.children[b.g.children.length-1].visible=Math.hypot(C.position.x-b.x,C.position.z-b.z)>4.5;b.g.rotation.z=Math.sin(t*1.2+b.ph)*.06;if(Math.hypot(bp.x-b.x,bp.z-b.z)<1.9&&LJ.wait<=0){
    if(b.ok){LJ.streak++;const pts=25+Math.min(4,LJ.streak-1)*5;LJ.earned+=pts;addPts(pts);popText('+'+pts,new V3(b.x,1.8,b.z));PA.burst(b.x,1,b.z,40,2,{c:()=>hueC(Math.random()),s:.08,life:1,h:1});toast('Bonne réponse !')}
    else{LJ.hearts--;LJ.streak=0;PN.burst(b.x,.4,b.z,20,1.5,{c:0xbfeaff,s:.1,life:.8,g:4});toast(`Raté : il fallait « ${LJ.q[1]} »`)}LJ.wait=1.4;ljHud()}})});
$('fAlt').addEventListener('click',()=>{if(FRIDE.on==='barque'&&!LJ.on)ljStart()});
