'use strict';
/* ===== AM : tous les meubles deviennent interactifs, avec une animation de Nova (13 déc.) =====
   Les sièges, lits, piano, bain, douche, trampoline, cheval à bascule, télé restent dans plan.js (FUSE) ; les lampes aussi (LAMPRE) ;
   la malle (bag2.js) et le chaudron (maison2.js) gardent leurs actions. Ici : tout le reste (règles MUSE, sinon « Admirer »).
   Marche dans la maison ET au jardin (maison2.js). Les jeux (échecs, baby-foot…) sont dans jeux2.js. */
/* ---------- nouvelles poses (boucles pendant l'action) ---------- */
{const hips=()=>arms.forEach(a=>{a.sh.rotation.set(.2,0,-a.s*.35);a.e.rotation.set(-1.2,0,0)});
 FARMPOSE.fcook=(p,t)=>{ARM_R.sh.rotation.set(-1.05+Math.sin(t*5)*.12,0,.25+Math.cos(t*5)*.18);ARM_R.e.rotation.set(-.9,0,0);ARM_L.sh.rotation.set(-.9,0,-.15);ARM_L.e.rotation.set(-1.1,0,0);hg.rotation.x=.3;return 'focus'};
 FARMPOSE.fwash=(p,t)=>{arms.forEach((a,i)=>{a.sh.rotation.set(-.95,0,-a.s*(.32+Math.sin(t*11+i*PI)*.12));a.e.rotation.set(-.7,0,0)});hg.rotation.x=.3;sp.rotation.x=.15;return 'happy'};
 FARMPOSE.fread=(p,t)=>{arms.forEach(a=>{a.sh.rotation.set(-.85,0,-a.s*.3);a.e.rotation.set(-1.1,0,0)});hg.rotation.x=.28+Math.sin(t*.7)*.04;hg.rotation.y=Math.sin(t*1.3)*.12;return 'focus'};
 FARMPOSE.fdrinkL=(p,t)=>{const a=Math.max(0,Math.sin(t*1.4));ARM_R.sh.rotation.set(-.55*a-.3,0,.28*a);ARM_R.e.rotation.set(-.4-1.9*a,0,0);ARM_L.sh.rotation.set(-.6,0,-.1);ARM_L.e.rotation.set(-1,0,0);hg.rotation.x=-.15*a;return a>.6?'o':'happy'};
 FARMPOSE.fbrush=(p,t)=>{ARM_R.sh.rotation.set(-2.45,0,.35+Math.sin(t*6)*.15);ARM_R.e.rotation.set(-1.5,0,0);ARM_L.sh.rotation.set(.1,0,-.2);hg.rotation.z=Math.sin(t*6)*.06;return 'happy'};
 FARMPOSE.fwarm=(p,t)=>{arms.forEach(a=>{a.sh.rotation.set(-1.35+Math.sin(t*2)*.05,0,-a.s*.22);a.e.rotation.set(-.15,0,0);a.hd.rotation.set(0,0,-a.s*.6)});sp.rotation.x=.08;return 'happy'};
 FARMPOSE.flook=(p,t)=>{arms.forEach(a=>{a.sh.rotation.set(.35,0,-a.s*.12);a.e.rotation.set(-.5,0,0)});hg.rotation.z=Math.sin(t*.9)*.12;hg.rotation.x=-.08;return 'happy'};
 FARMPOSE.fopen=(p,t)=>{const k=Math.min(1,p*3||t%3);ARM_R.sh.rotation.set(-1.45,0,.12);ARM_R.e.rotation.set(-.25,0,0);ARM_L.sh.rotation.set(.15,0,-.3);ARM_L.e.rotation.set(-1.3,0,0);hg.rotation.x=.1;return 'o'};
 FARMPOSE.fplay=(p,t)=>{FARMPOSE.ffloor(p,t);arms.forEach((a,i)=>{a.sh.rotation.set(-1.05+Math.sin(t*4+i*2)*.25,0,-a.s*.2);a.e.rotation.set(-.6+Math.cos(t*4+i)*.2,0,0)});hg.rotation.x=.35;return 'happy'};
 FARMPOSE.fhug=(p,t)=>{arms.forEach(a=>{a.sh.rotation.set(-.8,0,-a.s*.55);a.e.rotation.set(-1.9,0,0)});hg.rotation.z=.15+Math.sin(t*2)*.05;sp.rotation.x=.12;return 'happy'};
 FARMPOSE.fwater=(p,t)=>{ARM_R.sh.rotation.set(-1.25,0,.1);ARM_R.e.rotation.set(-.2,0,0);ARM_R.hd.rotation.set(0,0,.5+Math.sin(t*3)*.2);ARM_L.sh.rotation.set(.1,0,-.25);hg.rotation.x=.3;return 'happy'};
 FARMPOSE.fmagic=(p,t)=>{arms.forEach((a,i)=>{a.sh.rotation.set(-1.6+Math.sin(t*3+i*PI)*.35,0,-a.s*.45);a.e.rotation.set(-.35,0,0);a.hd.rotation.set(0,0,Math.sin(t*6+i)*.4)});hg.rotation.x=.12;return 'focus'};
 FARMPOSE.fsniff=(p,t)=>{sp.rotation.x=.35;hg.rotation.x=.25+Math.sin(t*4)*.05;hips();return Math.sin(t*1.5)>.7?'happy':'blink'};
 FARMPOSE.ffeed=(p,t)=>{ARM_R.sh.rotation.set(-1.7,0,.1);ARM_R.e.rotation.set(-.4,0,0);ARM_R.hd.rotation.set(Math.sin(t*12)*.35,0,0);ARM_L.sh.rotation.set(.15,0,-.3);hg.rotation.x=.25;return 'happy'};
 FARMPOSE.ftoilet=(p,t)=>{FARMPOSE.fseat(p,t);arms.forEach(a=>{a.sh.rotation.set(-.6,0,-a.s*.1);a.e.rotation.set(-1.2,0,0)});hg.rotation.y=Math.sin(t*.6)*.25;return 'blink'};
 FARMPOSE.ftable=(p,t)=>{arms.forEach((a,i)=>{a.sh.rotation.set(-1.0+Math.sin(t*2+i)*.04,0,-a.s*.18);a.e.rotation.set(-.55,0,0)});sp.rotation.x=.18;hg.rotation.x=.3;return 'focus'};
 FARMPOSE.fpad=(p,t)=>{FARMPOSE.ffloor(p,t);arms.forEach((a,i)=>{a.sh.rotation.set(-.95,0,-a.s*.28);a.e.rotation.set(-1.35,0,0);a.hd.rotation.set(Math.sin(t*14+i*2)*.15,0,0)});hg.rotation.x=.1;return 'focus'};
 FARMPOSE.farcade=(p,t)=>{arms.forEach((a,i)=>{a.sh.rotation.set(-1.1+Math.sin(t*13+i*3)*.08,0,-a.s*.2);a.e.rotation.set(-.75,0,0)});hg.rotation.x=-.05;return 'focus'};
 FARMPOSE.fballs=(p,t)=>{FARMPOSE.flie(p,t);arms.forEach((a,i)=>{a.sh.rotation.set(-.2,0,a.s*(-1.2-Math.sin(t*3+i)*.6))});return 'happy'}}
/* ---------- règles : [nom, libellé, place, pose, message ou fonction] ----------
   place : s = debout devant · f = assis par terre devant · o = assis dessus · l = allongé dessus · x = geste rapide sans s'installer */
const MCD=(k,sec)=>{SV.mcd=SV.mcd||{};const n=Date.now();if(SV.mcd[k]&&n-SV.mcd[k]<sec*1000)return false;SV.mcd[k]=n;save();return true};/* attente entre deux cadeaux d'un meuble */
const mFx=(it,c,n=22)=>{const v=it.g.localToWorld(new V3(0,1,0));PA.burst(v.x,v.y,v.z,n,1.3,{c:c==null?()=>hueC(Math.random()):c,s:.07,life:.8,h:1})};
const mGive=(n,k,sec,msg)=>{if(typeof BAGV==='function'&&MCD(k,sec)&&bagCount()<SV.bagCap){bagAdd(n);toast(msg+' (dans ton sac)')}else toast(msg)};
const BOOKS=['« Le Petit Prince »','un livre de contes','un livre sur les chevaux','une bande dessinée','un livre de recettes','un roman d’aventure','un livre de poésie','un atlas du monde'];
const AVENIR=['Tu vas gagner plein de points aujourd’hui ✨','Un copain va bientôt t’écrire 📬','Ton compagnon t’adore 🐾','Une surprise t’attend à la fête foraine 🎡','Tu vas réussir ta prochaine dictée 📝','Le soleil brillera sur ta maison ☀️'];
const PAYS=['la France','le Japon','le Brésil','le Canada','l’Australie','l’Égypte','l’Italie','le Maroc','la Chine','le Sénégal'];
const MUSE=[
 [/^(Table basse|Table ronde)/,'Prendre le goûter','f','fdrinkL','Un bon goûter 🍪'],
 [/^Tapis(?! de danse)/,'S’allonger sur le tapis','lf','flie','Que c’est doux…'],
 [/^(Bibliothèque|Pile de livres|Étagère murale)/,'Lire un livre','s','fread',()=>toast('Tu lis '+BOOKS[Math.floor(Math.random()*BOOKS.length)]+' 📖')],
 [/^Bureau/,'Faire ses devoirs','s','fread','Au travail ! ✏️'],
 [/^Cheminée/,'Se réchauffer','s','fwarm','Bien au chaud 🔥',{front:.9}],
 [/^Horloge/,'Regarder l’heure','s','flook',()=>{const d=new Date();toast('Il est '+d.getHours()+' h '+String(d.getMinutes()).padStart(2,'0')+' 🕰️')}],
 [/^(Meuble hi-fi|Boîte à musique)/,'Mettre de la musique','x',null,it=>{mFx(it,null,30);toast('🎵 Musique ! Danse !');if(!(act&&act.id==='danse'))startAct('danse')}],
 [/^Console d’entrée/,'Poser ses clés','s','fopen','Clés rangées 🔑'],
 [/^(Armoire|Penderie|Commode)/,'Ouvrir l’armoire','s','fopen',()=>setTimeout(()=>openSheet('tenues',1),600)],
 [/^Coiffeuse/,'Se coiffer','s','fbrush',()=>setTimeout(()=>openSheet('coiffures',1),900)],
 [/^Table de chevet/,'Ranger ses affaires','s','fopen','C’est rangé !'],
 [/^Coffre à jouets/,'Jouer avec les jouets','f','fplay','🧸 Que d’histoires !'],
 [/^Frigo/,'Ouvrir le frigo','s','fopen',()=>mGive('Canette de jus de pomme','frigo',600,'🧃 Un jus de pomme bien frais')],
 [/^(Cuisinière|Four à pizza|Plan de travail|Îlot)/,'Cuisiner','s','fcook',it=>{mFx(it,0xffffff,14);setTimeout(()=>mGive('Part de pizza','cuisine',600,'🍕 Miam, c’est prêt !'),2500)}],
 [/^(Évier|Lavabo)/,'Se laver les mains','s','fwash',it=>{mFx(it,0xbfeaff,20);toast('🫧 Mains toutes propres !')}],
 [/^(Table à manger|Table de bistrot)/,'Manger à table','s','fdrinkL','Bon appétit ! 🍽️'],
 [/^Machine à café/,'Boire un chocolat chaud','s','fdrinkL',()=>{if(MCD('cafe',300)){EFF.vitesse=Math.max(EFF.vitesse||0,performance.now()/1000)+15;toast('☕ Plein d’énergie : course rapide 15 s !')}else toast('☕ Délicieux !')}],
 [/^Corbeille de fruits/,'Manger un fruit','x',null,()=>{act={id:'eat',t:0,dur:ONE.eat,fired:1};if(MCD('fruit',120))EFF.saut=Math.max(EFF.saut||0,performance.now()/1000)+10;toast('🍎 Croquant ! Super saut 10 s.')}],
 [/^Gâteau/,'Souffler les bougies','x',null,it=>{act={id:'blow',t:0,dur:ONE.blow,fired:1};setTimeout(()=>{mFx(it,null,60);toast('🎂 Joyeux anniversaire !')},700)}],
 [/^Étagère à épices/,'Sentir les épices','s','fsniff','Atchoum ! 🤧'],
 [/^Toilettes/,'Aller aux toilettes','o','ftoilet',null,{y:.42,end:it=>{mFx(it,0xbfeaff,24);toast('🚽 Chasse d’eau !')}}],
 [/^Panier à linge/,'Ranger le linge','s','fopen','Linge rangé 🧺'],
 [/^Serviettes/,'S’essuyer','s','fbrush','Tout sec !'],
 [/^(Canard de bain|Peluche licorne|Licorne en peluche)/,'Câliner','s','fhug','💖 Câlin !'],
 [/^Robot jouet/,'Faire danser le robot','s','fplay',it=>{const g=it.g,y0=g.position.y,t0=performance.now();const f=()=>{const e=(performance.now()-t0)/1000;if(e>4||!g.parent){g.position.y=y0;g.rotation.z=0;return}g.position.y=y0+Math.abs(Math.sin(e*8))*.08;g.rotation.z=Math.sin(e*8)*.1;requestAnimationFrame(f)};f();toast('🤖 Bip bip !')}],
 [/^Miroir|^Grand miroir/,'Se regarder dans le miroir','s','flook','Trop belle ! ✨'],
 [/^Vase/,'Sentir les fleurs','s','fsniff','Hmm, ça sent bon 🌸'],
 [/^Aquarium/,'Nourrir les poissons','s','ffeed',it=>{mFx(it,0xffd08a,16);toast('🐠 Les poissons sont contents !')}],
 [/^Globe/,'Faire tourner le globe','s','fopen',()=>toast('🌍 Ton doigt s’arrête sur '+PAYS[Math.floor(Math.random()*PAYS.length)]+' !')],
 [/^Coffre de pirate/,'Ouvrir le coffre','s','fopen',it=>{mFx(it,0xffd23a,40);if(MCD('pirate_'+new Date().toDateString(),86400)){addPts(3);toast('🏴‍☠️ Un trésor ! +3 pts')}else toast('🏴‍☠️ Le coffre est vide aujourd’hui…')}],
 [/^Toboggan/,'Glisser','slide',null,null],
 [/^Piscine à balles/,'Plonger dans les balles','l','fballs','Youpi ! 🎈',{y:.3}],
 [/^Maison de poupée/,'Jouer à la poupée','f','fplay','🏠 On joue à la maison !'],
 [/^Boule de cristal/,'Lire l’avenir','s','fmagic',it=>{mFx(it,0xc8a0ff,24);toast('🔮 '+AVENIR[Math.floor(Math.random()*AVENIR.length)])}],
 [/^Grimoire/,'Lire un sort','s','fmagic',it=>{mFx(it,null,30);EFF.etoiles=Math.max(EFF.etoiles||0,performance.now()/1000)+10;toast('✨ Abracadabra ! Paillettes 10 s.')}],
 [/^Portail/,'Traverser le portail','x',null,it=>{mFx(it,0x9a5cff,40);if(typeof DEST!=='function'||typeof planGo!=='function'){toast('Le portail scintille…');return}const L=DEST().filter(d=>d&&d[1]!=null&&d[2]!=null&&!/copain|cheval/i.test(d[0]||''));if(!L.length)return;const d=L[Math.floor(Math.random()*L.length)];
   setTimeout(()=>{const pt=SV.pts;planGo(d[1],d[2]);if(SV.pts<pt&&!CHEATON())addPts(pt-SV.pts);toast('🌀 Le portail t’emmène : '+d[0])},500)}],
 [/^Fontaine/,'Faire un vœu','s','ffeed',it=>{mFx(it,0xbfeaff,24);toast('🪙 Ton vœu est fait…')}],
 [/^Mini grande roue/,'Faire tourner la grande roue','s','fopen','🎡 Elle tourne !'],
 [/^(Cristal géant|Orbes|Pluie d’étoiles|Arbre)/,'Admirer','s','flook',it=>mFx(it,null,24)],
];
const MSKIP=it=>{const n=FURN[it.id][0];return (typeof FUSE!=='undefined'&&FUSE.some(f=>f[0].test(n)))||(typeof LAMPRE!=='undefined'&&LAMPRE.test(n))||it.id===MALLE||(typeof CHAUD!=='undefined'&&CHAUD.includes(it.id))||(typeof GAMEOF==='function'&&!!GAMEOF(it.id))};
function mRule(id){const n=FURN[id][0];if(FURN[id][1]==='Plantes')return [null,'Arroser la plante','s','fwater',it=>{const v=it.g.localToWorld(new V3(0,.9,.3));for(let i=0;i<16;i++)setTimeout(()=>PA.emit(v.x,v.y,v.z,rnd(-.1,.1),-.5,rnd(-.1,.1),{c:0x7ac8ff,s:.05,life:.6,h:0}),i*80);toast('💧 La plante te dit merci !')}];
  return MUSE.find(r=>r[0].test(n))||[null,'Admirer','s','flook',()=>toast('Joli ! 😊')]}
/* utiliser un meuble : g = groupe de l'objet, by = hauteur du sol */
function mUse(it,by){const r=mRule(it.id),[,lab,mode,pose,fn,o={}]=r,g=it.g,fd=furnTop(it.id),run=()=>{if(typeof fn==='function')fn(it);else if(fn)toast(fn)};
  if(mode==='x'){run();return}
  if(mode==='slide'){const top=g.localToWorld(new V3(0,0,-fd.d/2+.25)),bot=g.localToWorld(new V3(0,0,fd.d/2+.3)),hy=Math.min(fd.h,1.6),t0=performance.now()/1000;
    seatBegin('fseat',()=>{const k=clamp((performance.now()/1000-t0-.4)/1.1,0,1),p=top.clone().lerp(bot,k);p.y=by+hy*(1-k)*.85+.05;return p},()=>yawOf(g),{x:bot.x,y:by,z:bot.z},'Arrêter');setTimeout(()=>{if(FRIDE.on==='siege'&&SEAT.kind==='fseat')seatEnd();toast('Wiiiii ! 🛝')},1700);return}
  const front=o.front!=null?o.front:Math.max(fd.d/2+.32,.55),st=g.localToWorld(new V3(0,0,Math.max(fd.d/2+.5,.8)));let ptF,yawF=()=>yawOf(g)+PI;const lat=(mode==='s'||mode==='f')&&typeof copainNear==='function'?([0,.6,-.6].find(k=>{const p=g.localToWorld(new V3(k,0,front));return !copainNear(p.x,p.z,.5)})||0):0;
  if(mode==='s')ptF=()=>{const p=g.localToWorld(new V3(lat,0,front));p.y=by;return p};
  else if(mode==='f'){ptF=()=>{const p=g.localToWorld(new V3(lat,0,front+.1));p.y=by+.02;return p}}
  else if(mode==='o'){const y=o.y!=null?o.y:fd.h;ptF=()=>g.localToWorld(new V3(0,y,.05));yawF=()=>yawOf(g)}
  else if(mode==='l'||mode==='lf'){const y=mode==='lf'?.03:(o.y!=null?o.y:fd.h);ptF=()=>g.localToWorld(new V3(0,y,0));yawF=()=>yawOf(g)}
  seatBegin(pose,ptF,yawF,{x:st.x,y:by,z:st.z},'Arrêter');run();
  if(o.end){const k=pose;const iv=setInterval(()=>{if(!(FRIDE.on==='siege'&&SEAT.kind===k)){clearInterval(iv);o.end(it)}},300)}}
/* actions : maison et jardin */
CTXP.push(()=>{if(aiming||FRIDE.on||(typeof place!=='undefined'&&place)||(typeof JARD!=='undefined'&&JARD.jpl))return [];let best=null,bd=1.5,by=0;
  if(inRoom){const R=inRoom.room,lv=curLv();R.items.forEach(it=>{if(it.lv!==lv||MSKIP(it))return;const w=it.g.localToWorld(new V3(0,0,0)),d=Math.hypot(w.x-pl.position.x,w.z-pl.position.z);if(d<bd){bd=d;best=it;by=lv*R.H}})}
  else if(AREA==='out'&&typeof JARD!=='undefined'){Object.values(JARD.g).forEach(J=>J.items.forEach(it=>{if(MSKIP(it))return;const d=Math.hypot(it.g.position.x-pl.position.x,it.g.position.z-pl.position.z);if(d<bd){bd=d;best=it;by=it.g.position.y}}))}
  if(!best)return [];const r=mRule(best.id),it=best,y=by;return [{label:r[1],prio:4,fn:()=>mUse(it,y)}]});
