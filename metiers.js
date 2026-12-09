'use strict';
/* ===== J20 : plus de monde dans le village, des habitants qui travaillent, et on peut les aider =====
   Travailleurs : Claire la fermière (trait une vache devant l'étable), Hugo le palefrenier (brosse un cheval dans l'écurie),
   Margot la fromagère et Léa la marchande de fruits (marché, derrière leur étal), Tom le forain (se promène dans la fête).
   Promeneurs : Emma, Noah, Chloé, Gabriel (rues autour de la place).
   « Aider · … » : une petite question de français (askQ) ; bonne réponse = 12 pts (+ un produit pour certains métiers).
   5 aides récompensées par habitant et par jour (SV.met), 40 s entre deux aides. Ajoutés à NPCS (npc.js) : parler, donner, etc. marchent aussi. */
SV.met=SV.met&&SV.met.d===new Date().toDateString()?SV.met:{d:new Date().toDateString(),n:{}};
const METQ={
 traire:[['Le lait ___ (couler, présent) dans le seau.','coule',['coules','coulent']],['Pluriel de « un veau » :','des veaux',['des veaus','des veauxs']],['Fonction de « la vache » dans « Claire trait la vache » :','COD',['sujet','COI']],
  ['Hier, la fermière ___ (traire, passé composé) les vaches.','a trait',['a trais','a traite']],['Mot de la famille de « lait » :','laitier',['laid','laisser']],['Féminin de « fermier » :','fermière',['fermiere','fermièrre']]],
 brosser:[['Le palefrenier ___ (brosser, imparfait) le cheval.','brossait',['brossé','brossa']],['Pluriel de « un cheval » :','des chevaux',['des chevals','des chevaus']],['Synonyme de « galoper » :','courir',['marcher','trotter']],
  ['« Ses » ou « ces » : « Il range ___ brosses. »','ses',['ces','c’est']],['Le petit du cheval est le…','poulain',['veau','chevreau']],['Accord : « Les crinières sont ___ » (doux)','douces',['doux','douce']]],
 fromage:[['Classe grammaticale de « délicieux » :','adjectif',['adverbe','nom']],['« Quel » ou « quelle » : « ___ fromage veux-tu ? »','Quel',['Quelle','Qu’elle']],['Pluriel de « un prix » :','des prix',['des prixs','des prix.']],
  ['Il faut que vous ___ (goûter, subjonctif) ce fromage.','goûtiez',['goûtez','goûterez']],['Antonyme de « frais » :','sec',['froid','neuf']],['« À » ou « a » : « Elle ___ vendu tout son brie. »','a',['à','as']]],
 fruits:[['Pluriel de « une noix » :','des noix',['des noixs','des noies']],['Accord : « Des pommes ___ » (mûr)','mûres',['mûrs','mûre']],['Classe de « vite » dans « elle sert vite » :','adverbe',['adjectif','verbe']],
  ['Futur de « cueillir », je :','cueillerai',['cueillirai','cueillais']],['« Ou » ou « où » : « Pommes ___ poires ? »','ou',['où','houx']],['Mot de la famille de « fruit » :','fructueux',['frite','frugal']]],
 forain:[['La grande roue ___ (tourner, imparfait) sans arrêt.','tournait',['tourna','tourné']],['Pluriel de « un manège » :','des manèges',['des manèges.','des manèjes']],['« Ce » ou « se » : « Il ___ amuse beaucoup. »','s’',['c’','ce']],
  ['Synonyme de « s’amuser » :','se divertir',['s’ennuyer','se fatiguer']],['Fonction de « les tickets » dans « Tom vend les tickets » :','COD',['COI','attribut']],['Passé simple de « rire », ils :','rirent',['rièrent','riaient']]]};
const METJ={traire:{v:'traire la vache',r:'Seau de lait'},brosser:{v:'brosser le cheval'},fromage:{v:'servir les clients',r:'Fromage'},fruits:{v:'vendre les fruits',r:'pommes'},forain:{v:'ranger les lots de la fête'}};
const METN=[
 {n:'Claire la fermière',skin:0xf0c8a8,top:0x3a8ae0,bot:0x6a5a4a,hair:0xc8843a,bun:1,spd:.8,home:[-103,-63.5],face:-PI/2,job:'traire',sty:{ch:'lina',o:33,h:1,hc:0xc8843a,acc:['Chapeau de paille'],e:'#5a8a3a',sc:1}},
 {n:'Hugo le palefrenier',skin:0xe0b090,top:0x8a5a3a,bot:0x3a3448,hair:0x2a1a10,spd:.8,home:[BARN.x0+1.7+3*3.4,BARN.zc-1.45],face:PI,job:'brosser',sty:{ch:'hugo',o:21,h:12,hc:0x2a1a10,acc:['Casquette'],e:'#5a3a2a',sc:1}},
 {n:'Margot la fromagère',skin:0xf6d8c4,top:0xfff6ea,bot:0x3a3448,hair:0x7a4a32,skirt:1,spd:.7,home:[14.5,-92.9],face:PI,job:'fromage',sty:{ch:'maelle',o:9,h:4,hc:0x7a4a32,acc:['Béret'],e:'#3a7bff',sc:1}},
 {n:'Léa la marchande',skin:0x9a6a4a,top:0xff8a3a,bot:0x2a2733,hair:0x1a1418,bun:1,spd:.7,home:[14.5,-105.1],face:0,job:'fruits',sty:{ch:'lina',o:30,h:15,hc:0x1a1418,acc:['Fleur'],e:'#2fbf8a',sc:1}},
 {n:'Tom le forain',skin:0xe8b890,top:0xe2384a,bot:0x2a2733,hair:0xf3d27a,hat:0x2a2733,spd:.9,home:[36,44],job:'forain',sty:{ch:'malik',o:23,h:18,hc:0xf3d27a,acc:['Haut-de-forme'],e:'#8a5a2a',sc:1.02}},
 {n:'Emma',skin:0xf6d8c4,top:0xb48cff,bot:0x3a3448,hair:0xe8c070,skirt:1,spd:1,home:[-3.6,18],wp:[[-3.6,18],[-3.6,56],[3.6,56],[3.6,18]],sty:{ch:'maelle',o:3,h:3,hc:0xe8c070,acc:['Nœud géant'],e:'#9a5cff',sc:.95}},
 {n:'Noah',skin:0xc89070,top:0x2fbf8a,bot:0x2a2733,hair:0x1a1418,spd:1.1,home:[-18,-3.6],wp:[[-18,-3.6],[-58,-3.6],[-58,3.6],[-18,3.6]],sty:{ch:'leo',o:21,h:10,hc:0x1a1418,acc:['Casque audio'],e:'#3a9bd8',sc:.85}},
 {n:'Chloé',skin:0xf0c8a8,top:0xff8ac0,bot:0xfff6ea,hair:0x6a3a22,spd:.9,home:[3.6,-18],wp:[[3.6,-18],[3.6,-56],[-3.6,-56],[-3.6,-18]],sty:{ch:'lina',o:9,h:1,hc:0x6a3a22,acc:['Lunettes rondes'],e:'#5a3a2a',sc:1}},
 {n:'Gabriel',skin:0xe8b890,top:0x3a6ad8,bot:0x6b4a34,hair:0x9a9aa8,spd:.75,home:[18,3.6],wp:[[18,3.6],[58,3.6],[58,-3.6],[18,-3.6]],sty:{ch:'hugo',o:26,h:14,hc:0x9a9aa8,acc:['Lunettes rondes'],e:'#4a6a8a',sc:1.03}}];
/* Tom le forain : une boucle dans la grande fête (points pris dans le polygone de la fête, sur le sable) */
{const T_=METN.find(o=>o.job==='forain');const P=[[34,40],[48,40],[52,60],[46,80],[34,74],[30,56]].filter(([x,z])=>typeof inBigFair!=='function'||inBigFair(x,z));T_.wp=P.length>1?P:[[36,44]];T_.home=T_.wp[0]}
METN.forEach(o=>{o.wp=o.wp||[o.home];o.mis=null;const M=npcMesh(o);Object.assign(o,M);o.i=NPCS.length;o.g.position.set(o.home[0],0,o.home[1]);if(o.face!=null)o.g.rotation.y=o.face;
  o.wi=0;o.wait=Math.random()*3;o.ph=0;o.greet=0;o.mission=null;NPCSTY[o.n]=o.sty;NPCS.push(o)});
/* décor des métiers : vache, tabouret et seau de la fermière ; brosse du palefrenier */
{const C_=NPCS.find(o=>o.job==='traire');if(typeof cowMesh==='function'){const cw=cowMesh();cw.position.set(C_.home[0]-1.3,0,C_.home[1]+.9);cw.rotation.y=0;S.add(cw);C_.cow=cw;colCirc(cw.position.x,cw.position.z,.9)}
 const g=G(S,[C_.home[0],0,C_.home[1]]);FM(CYL(.18,.18,.04,12),WOOD(0x8a5a3a),g,[0,.42,0],null,.004);[0,1,2].forEach(k=>{const a=k*TAU/3;FM(CYL(.025,.025,.42,5),WOOD(0x6b4a34),g,[Math.cos(a)*.12,.21,Math.sin(a)*.12],null,0)});
 const b=G(S,[C_.home[0]-.75,0,C_.home[1]+.45]);FM(CYL(.17,.14,.3,14,1,true),SHINY(0xd8dde6),b,[0,.15,0],null,.004);FM(CYL(.16,.16,.02,14),PLAIN(0xfffaf2),b,[0,.27,0],null,0)}
VILLAGE.anim.push(t=>{const P=pl.position;NPCS.forEach(o=>{if(!o.job)return;const p=o.g.position,dP=Math.hypot(p.x-P.x,p.z-P.z);
  const atWork=o.wp.length===1&&Math.hypot(p.x-o.home[0],p.z-o.home[1])<.35&&TALK.o!==o;if(atWork&&o.face!=null&&dP>2.6){let a=o.face-o.g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));o.g.rotation.y+=a*.1}
  const c=o.nova;if(!c||!c.visible||!atWork)return;const B=c.userData.B;if(!B.as0)return;const w=Math.sin(t*(o.job==='traire'?9:5)+o.ph);
  if(o.job==='traire'){B.pel.position.y=.52;B.lh0.rotation.set(-1.45,0,-.15);B.lh1.rotation.set(-1.45,0,.15);B.lk0.rotation.x=1.5;B.lk1.rotation.x=1.5;B.as0.rotation.set(-1+w*.25,0,-.1);B.as1.rotation.set(-1-w*.25,0,.1);B.ae0.rotation.x=-.5;B.ae1.rotation.x=-.5;if(B.sp)B.sp.rotation.x=.25;
    if(Math.random()<.04&&dP<25)PN.emit(p.x-Math.sin(o.g.rotation.y+.9)*.6,.45,p.z-Math.cos(o.g.rotation.y+.9)*.6,0,-.5,0,{c:0xffffff,s:.04,life:.4,g:4})}
  else if(o.job==='brosser'){B.as0.rotation.set(-1.4+w*.45,0,-.25);B.ae0.rotation.x=-.4;B.as1.rotation.set(-.2,0,.15);B.ae1.rotation.x=-.3}
  else if(o.job==='fromage'||o.job==='fruits'){const k=Math.sin(t*.8+o.ph);if(k>.6){B.as1.rotation.set(-2.5+Math.sin(t*9)*.25,0,.2);B.ae1.rotation.x=-.3}else{B.as1.rotation.set(-.9,0,.1);B.ae1.rotation.x=-.9}B.as0.rotation.set(-.9,0,-.1);B.ae0.rotation.x=-.9}})});
/* brosse dans la main du palefrenier (quand sa version « Nova » est prête) */
VILLAGE.anim.push(()=>{const o=NPCS.find(q=>q.job==='brosser');if(!o||o.brush||!o.nova)return;const B=o.nova.userData.B;if(!B.ae0)return;const br=G(B.ae0,[0,-.3,.04]);FM(rbox(.1,.04,.16,.02,1),WOOD(0x8a5a3a),br,null,null,.003);FM(rbox(.09,.04,.14,.02,1),PLAIN(0x3a2a2a),br,[0,-.035,0],null,0);o.brush=br});
/* aider */
function metHelp(o){const j=METJ[o.job],now=performance.now()/1000,n=SV.met.n[o.n]||0;
  if(n>=5){toast(o.n.split(' ')[0]+' : « Merci, tu m’as beaucoup aidé(e) aujourd’hui ! Reviens demain. »');return}
  if(o.cd>now){toast(o.n.split(' ')[0]+' : « Merci ! Laisse-moi souffler un peu… »');return}o.cd=now+40;
  const q=METQ[o.job][Math.floor(Math.random()*METQ[o.job].length)];
  askQ(q,'Aider '+o.n.split(' ')[0]+' à '+j.v,()=>{SV.met.n[o.n]=n+1;addPts(12);popText('+12',o.g.position.clone().add(new V3(0,2.2,0)));o.joy=performance.now()/1000+1.6;
    let gift='';if(j.r&&bagAdd(j.r,1))gift=' Tu reçois : '+j.r+' (dans ton sac).';save();toast('Merci pour ton aide ! +12 pts.'+gift)},()=>{o.cd=now+8})}
CTXP.push(()=>{if(AREA!=='out'||inRoom||aiming||RIDE.on||FRIDE.on||FGM.st||TALK.o)return [];let best=null,bd=2.3;
  for(const o of NPCS){if(!o.job)continue;const d=Math.hypot(o.g.position.x-pl.position.x,o.g.position.z-pl.position.z);if(d<bd){bd=d;best=o}}
  return best?[{label:'Aider · '+best.n.split(' ')[0]+' ('+METJ[best.job].v+')',prio:6.5,fn:()=>metHelp(best)}]:[]});
