'use strict';
/* ===== O5 : jeu de français en voilier, « Les bouées de la mer » (5e) =====
   On navigue librement ; le bouton « Jeu des bouées » fait apparaître 3 bouées alignées devant le bateau.
   Passer sur la bouée de la bonne réponse rapporte des points (20, puis +5 par bonne réponse d'affilée, jusqu'à 40). 3 vies, 8 questions.
   Bouées et bulles du haut : même ordre de gauche à droite, mêmes couleurs (OPTC). */
const QMER=[
 ['Les marins ___ (hisser, passé simple) la voile.','hissèrent',['hissaient','hissérent']],['Demain, nous ___ (partir, futur) en mer.','partirons',['partirions','partons']],
 ['Il faut que tu ___ (prendre, subjonctif) la barre.','prennes',['prends','prendras']],['Les vagues que nous avons ___ (voir).','vues',['vu','vus']],
 ['Elle s’est ___ (baigner) dans la mer.','baignée',['baigné','baigner']],['Autrefois, les pirates ___ (naviguer, imparfait) ici.','naviguaient',['naviguèrent','naviguait']],
 ['Classe de « rapidement » :','adverbe',['adjectif','verbe']],['Classe de « vers » dans « vers le port » :','préposition',['conjonction','adverbe']],
 ['Fonction de « la voile » dans « Il hisse la voile » :','COD',['COI','sujet']],['« La mer rugit » est une :','personnification',['comparaison','antithèse']],
 ['« Le bateau file comme une flèche » est une :','comparaison',['métaphore','personnification']],['Qui affronte le cyclope Polyphème ?','Ulysse',['Hercule','Énée']],
 ['Synonyme de « naviguer » :','voguer',['nager','plonger']],['Antonyme de « calme » (pour la mer) :','agitée',['tranquille','plate']],
 ['Pluriel de « un bateau » :','des bateaux',['des bateaus','des batteaux']],['Pluriel de « un corail » :','des coraux',['des corails','des corals']],
 ['« Ses » ou « ces » : « Le capitaine range ___ cartes. »','ses',['ces','c’est']],
 ['« Ou » ou « où » : « ___ est le phare ? »','Où',['Ou','Houx']],['Mot de la famille de « navire » :','naviguer',['navet','navrer']],
 ['Préfixe de « débarquer » :','dé-',['-quer','-barque']],['« Il faut que nous ___ (aller) au port. »','allions',['allons','allassions']],
 ['Passé composé de « partir », ils :','ils sont partis',['ils ont parti','ils sont parti']],['Un récit de voyage en mer plein d’aventures est un récit…','d’aventures',['policier','de science-fiction']]];
const MJ={on:false,q:null,qi:0,list:[],hearts:3,earned:0,streak:0,buoys:[],wait:0,row:null};
function mjClear(){MJ.buoys.forEach(b=>S.remove(b.g));MJ.buoys=[];MJ.row=null}
/* 3 bouées en ligne, devant le bateau ; k=0 à gauche vu du joueur, k=2 à droite */
function mjPlace(){const bp=SAIL.b.g.position;for(const da of [0,.6,-.6,1.2,-1.2,1.9,-1.9,PI]){const y=SAIL.yaw+da,fx=Math.sin(y),fz=Math.cos(y),rx=-Math.cos(y),rz=Math.sin(y);
    for(const dist of [34,26,20]){const cx=bp.x+fx*dist,cz=bp.z+fz*dist,P=[-1,0,1].map(s=>[cx+rx*s*11,cz+rz*s*11]);if(P.every(([x,z])=>sailFree(x,z,SAIL.b)&&sailFree(x+3,z,SAIL.b)&&sailFree(x-3,z,SAIL.b)))return {P,cx,cz,fx,fz}}}return null}
function mjNext(){mjClear();if(MJ.hearts<=0||MJ.qi>=MJ.list.length){mjEnd();return}const q=MJ.q=MJ.list[MJ.qi++],opts=fshuffle([q[1],...q[2]]);mjSpawn(opts);mjHud()}
function mjSpawn(opts){mjClear();const R=mjPlace();if(!R){toast('Trop près de la côte : éloigne-toi un peu au large !');MJ.wait=2;MJ.pend=opts;return}MJ.pend=null;MJ.row=R;
  opts.forEach((w,k)=>{const [x,z]=R.P[k],col=OPTC[k],g=G(S,[x,SEA.y-.1,z]);FM(CYL(.7,.9,1,16),PLAIN(parseInt(col.slice(1),16)),g,[0,.3,0],null,.008);FM(new THREE.ConeGeometry(.55,1,14),PLAIN(0xffffff),g,[0,1.3,0],null,.006);
    FM(TOR(.75,.08,TAU,24),PLAIN(0xffffff),g,[0,.62,0],[PI/2,0,0],0);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tagTex(w,col),depthTest:false}));sp.scale.set(5.4,2.25,1);sp.position.y=3.4;sp.renderOrder=11;g.add(sp);MJ.buoys.push({g,x,z,w,ok:w===MJ.q[1],ph:Math.random()*9})});
  mjHud()}
function mjHud(){const q=MJ.q;$('ghT').textContent='Les bouées de la mer · navigue vers la bonne réponse';$('ghP').innerHTML=q?`<b style="background:#1f6fb8">${esc(q[0].replace('___','……'))}</b>`:'';
  $('ghS').innerHTML='<i class="h"></i>'.repeat(MJ.hearts)+'<i class="h off"></i>'.repeat(3-MJ.hearts)+`<span>Question ${MJ.qi}/${MJ.list.length}</span><span style="color:#ffd84a">+${MJ.earned} pts</span>`;
  $('ghO').innerHTML=MJ.buoys.map((b,k)=>`<span class="opt" style="--c:${OPTC[k]}">${esc(b.w)}</span>`).join('')}
function mjStart(){if(FRIDE.on!=='voilier')return;MJ.on=true;MJ.qi=0;MJ.hearts=3;MJ.earned=0;MJ.streak=0;MJ.wait=0;MJ.list=fshuffle(QMER).slice(0,8);$('gameHud').hidden=false;$('gameHud').dataset.k='mer';mjNext();
  toast('Navigue jusqu’à la bouée de la bonne réponse !')}
function mjStop(){MJ.on=false;mjClear();$('gameHud').hidden=true}
function mjEnd(){const e=MJ.earned,h=MJ.hearts,n=MJ.qi;mjStop();gameEnd(h>0?'Bravo, capitaine !':'Plus de vies !',`${n} question(s) · +${e} pts`,()=>{if(FRIDE.on==='voilier')mjStart()})}
$('fMain').addEventListener('click',()=>{if(FRIDE.on!=='voilier')return;if(MJ.on){mjStop();toast('Jeu des bouées arrêté. Navigue librement !')}else mjStart()});
FAIR.anim.push((dt,t)=>{if(FRIDE.on==='voilier'){$('fMain').hidden=false;const l=MJ.on?'Arrêter':'Jeu des bouées';if($('fMain').textContent!==l)$('fMain').textContent=l}
  if(!MJ.on)return;if(FRIDE.on!=='voilier'){mjStop();return}
  if(MJ.wait>0){MJ.wait-=dt;if(MJ.wait<=0){if(MJ.pend)mjSpawn(MJ.pend);else mjNext()}return}const bp=SAIL.b.g.position;
  MJ.buoys.forEach(b=>{b.g.position.y=SEA.y-.1+Math.sin(t*1.6+b.ph)*.12;b.g.rotation.z=Math.sin(t*1.1+b.ph)*.07;if(Math.hypot(bp.x-b.x,bp.z-b.z)<3.2&&MJ.wait<=0){
    if(b.ok){MJ.streak++;const pts=20+Math.min(4,MJ.streak-1)*5;MJ.earned+=pts;addPts(pts);popText('+'+pts,new V3(b.x,2.5,b.z));PA.burst(b.x,1.5,b.z,50,2.5,{c:()=>hueC(Math.random()),s:.1,life:1.1,h:1});toast('Bonne réponse !')}
    else{MJ.hearts--;MJ.streak=0;PN.burst(b.x,.5,b.z,26,2,{c:0xbfeaff,s:.12,life:.8,g:4});toast(`Raté : il fallait « ${MJ.q[1]} »`)}MJ.wait=1.4;mjHud()}});
  /* bouées dépassées ou très loin : elles reviennent devant le bateau (même question, même ordre) */
  const R=MJ.row;if(R&&MJ.wait<=0){const ahead=(R.cx-bp.x)*Math.sin(SAIL.yaw)+(R.cz-bp.z)*Math.cos(SAIL.yaw),far=Math.hypot(R.cx-bp.x,R.cz-bp.z);
    if(far>70||(ahead<-14&&far>22)){const opts=MJ.buoys.map(b=>b.w);mjSpawn(opts);toast('Les bouées se sont replacées devant toi !')}}});
{const _se=sailEnd;sailEnd=function(){if(MJ.on)mjStop();return _se.apply(this,arguments)}}
