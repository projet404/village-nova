/* v208 (AV14) : catégorie « Jardin » (objets à poser dans le jardin de ses maisons, maison2.js jardStart) + carré potager qui pousse vraiment.
   Ajoutés à la FIN de FURN (numéros des sauvegardes gardés). Graines du potager = SV.seeds (farm.js), cultures CROPS. Carré planté : SV.jpot['type:x:z']={c,t}. */
FCAT.push('Jardin');const JARDI0=FURN.length;
{const gr=c=>PLAIN(c),wd=c=>WOOD(c),st=c=>tm(c,'stone');
FURN.push(
 ['Carré potager','Jardin',150,g=>{const w=wd(0x8a5a3a);[[0,-.6,1.4,.1],[0,.6,1.4,.1],[-.65,0,.1,1.3],[.65,0,.1,1.3]].forEach(([x,z,a,b])=>fb(g,a,.36,b,w,x,.18,z,.02));const s=new THREE.Mesh(new THREE.BoxGeometry(1.2,.06,1.1),tm(0x6a4a30,'sand'));s.position.y=.3;g.add(s);g.userData.jpot=1}],
 ['Salon de jardin','Jardin',220,g=>{const w=wd(0xb88a5a);fc(g,.55,.55,.06,w,0,.72,0,24);fc(g,.05,.05,.7,w,0,.36,0,8);fc(g,.3,.35,.04,w,0,.02,0,16);[0,1,2,3].forEach(i=>{const a=i*PI/2,c=G(g,[Math.sin(a)*.95,0,Math.cos(a)*.95],[0,a,0])/* BD13 (v215) : chaises tournées vers la table */;fb(c,.45,.05,.45,w,0,.45,0,.02);fb(c,.45,.5,.05,w,0,.72,.2,.02);legs4(c,.45,.45,.43,w,.025)})}],
 ['Parasol','Jardin',90,g=>{fc(g,.03,.03,2.2,PLAIN(0xffffff),0,1.1,0,8);fc(g,.25,.28,.08,st(0xb8b0a4),0,.04,0,16);const m=new THREE.Mesh(new THREE.ConeGeometry(1.3,.5,8,1,true),tm(0xe2384a,'stripes'));m.position.y=2.2;m.material.side=THREE.DoubleSide;g.add(m)}],
 ['Transat','Jardin',80,g=>{const w=wd(0xb88a5a),f=tm(0x3a8ae0,'stripes');fb(g,.6,.06,1.2,f,0,.32,.2,.02);const b=G(g,[0,.32,-.4],[.9,0,0]);fb(b,.6,.06,.7,f,0,0,-.32,.02);/* BD12 (v215) : dossier relevé vers l'arrière */[-1,1].forEach(s=>{fb(g,.05,.3,1.3,w,s*.3,.16,0,.01)})}],
 ['Barbecue','Jardin',140,g=>{const m=PLAIN(0x2a2a30);fc(g,.4,.3,.35,m,0,.8,0,20);legs4(g,.5,.5,.65,m,.025);fb(g,.7,.04,.7,PLAIN(0x6a6470),0,.35,0,.01);for(let i=0;i<5;i++)fb(g,.62,.015,.015,SHINY(0xc8ccd4),0,.98,-.24+i*.12,0);[[-.1,0],[.12,.1]].forEach(([x,z])=>fc(g,.04,.04,.18,PLAIN(0xc86a4a),x,1.02,z,8))}],
 ['Fontaine de jardin','Jardin',260,g=>{const s=st(0xd8d0c4);fc(g,.8,.85,.35,s,0,.18,0,24);const e=new THREE.Mesh(new THREE.CylinderGeometry(.72,.72,.02,24),new THREE.MeshBasicMaterial({color:0x4ab8ea,transparent:true,opacity:.8}));e.position.y=.33;g.add(e);fc(g,.12,.16,.9,s,0,.7,0,12);fc(g,.35,.2,.15,s,0,1.15,0,18);FM(SPH(.1,10,8),s,g,[0,1.32,0],null,0)}],
 ['Nain de jardin','Jardin',40,g=>{fc(g,.14,.17,.3,PLAIN(0x3a8ae0),0,.15,0,12);FM(SPH(.12,12,10),PLAIN(0xffd2b0),g,[0,.38,0],null,.004);FM(new THREE.ConeGeometry(.13,.32,12),PLAIN(0xe2384a),g,[0,.6,0],null,.004);FM(new THREE.ConeGeometry(.1,.2,10),PLAIN(0xffffff),g,[0,.28,.08],[PI*.95,0,0],0)}],
 ['Brouette de fleurs','Jardin',110,g=>{const m=PLAIN(0x3aa45a);fb(g,.6,.3,.9,m,0,.45,0,.04);FM(new THREE.TorusGeometry(.15,.04,8,16),PLAIN(0x2a2a30),g,[0,.18,.5],[0,PI/2,0],0);[-1,1].forEach(s=>fb(g,.05,.05,.8,wd(0x8a5a3a),s*.28,.38,-.6,.01));for(let i=0;i<9;i++)FM(SPH(.08,8,6),PLAIN([0xff6aa0,0xffd84a,0xffffff,0xb48aff][i%4]),g,[((i%3)-1)*.16,.66,((i/3|0)-1)*.22],null,0)}],
 ['Bac à fleurs','Jardin',60,g=>{fb(g,1.2,.4,.4,wd(0x9a6a3a),0,.2,0,.02);for(let i=0;i<8;i++){fc(g,.012,.012,.25,PLAIN(0x4a9a3a),-.5+i*.14,.52,0,5,0);FM(SPH(.07,8,6),PLAIN([0xff6aa0,0xffd84a,0xb48aff,0xff8a3a][i%4]),g,[-.5+i*.14,.66,0],null,0)}}],
 ['Cabane à oiseaux','Jardin',70,g=>{fc(g,.04,.04,1.5,wd(0x8a5a3a),0,.75,0,8);fb(g,.3,.32,.3,wd(0xd8a86a),0,1.66,0,.02);FM(new THREE.ConeGeometry(.28,.22,4),PLAIN(0xd23b4b),g,[0,1.93,0],[0,PI/4,0],.004);FM(new THREE.CircleGeometry(.05,12),PLAIN(0x2a1a10),g,[0,1.7,.152],null,0)}],
 ['Trampoline','Jardin',300,g=>{FM(new THREE.TorusGeometry(1.2,.05,8,32),PLAIN(0x3a8ae0),g,[0,.6,0],[PI/2,0,0],0);const t=new THREE.Mesh(new THREE.CircleGeometry(1.15,32),PLAIN(0x2a2a30));t.rotation.x=-PI/2;t.position.y=.59;g.add(t);for(let i=0;i<6;i++){const a=i/6*TAU;fc(g,.03,.03,.6,SHINY(0xc8ccd4),Math.cos(a)*1.15,.3,Math.sin(a)*1.15,6,0)}}],
 ['Lanterne de jardin','Jardin',50,g=>{fc(g,.03,.03,1.1,PLAIN(0x2a2a30),0,.55,0,8);fb(g,.2,.26,.2,PLAIN(0x2a2a30),0,1.2,0,.01);FM(SPH(.08,10,8),LIT(0xffe6a0),g,[0,1.2,0],null,0)}]
)}
/* BD8 (v215) : arbre fruitier, balançoire, banc (avant : options de « Modifier ma maison ») = objets du jardin, ajoutés à la FIN de FURN */
/* v217 : ajoutés à la VRAIE fin de FURN par jardeco.js (en v215 ils étaient insérés avant les plantes 3D et les piscines : numéros décalés) */
const JARDXL=[
 ['Arbre fruitier','Jardin',120,g=>{FM(CYL(.16,.24,1.6,8),tm(0x8a6a4a,'bark'),g,[0,.8,0],null,.004);FM(new THREE.IcosahedronGeometry(1.2,1),PLAIN(0x6fb36a),g,[0,2.3,0],null,.006);for(let k=0;k<7;k++)FM(SPH(.09,8,6),PLAIN(0xe2384a),g,[Math.cos(k*2.3)*1.05,1.9+(k%3)*.35,Math.sin(k*2.3)*1.05],null,0)}],
 ['Balançoire','Jardin',160,g=>{const s=G(g);[-1,1].forEach(k=>W(.12,2.4,.12,PLAIN(0xd23b4b),s,k*1,1.2,0,0,false));W(2.2,.12,.12,PLAIN(0xd23b4b),s,0,2.4,0,0,false);
   const sw=G(s,[0,2.35,0]);[-.25,.25].forEach(x=>W(.02,1.8,.02,PLAIN(0x9aa0b0),sw,x,-.9,0,0,false));W(.5,.06,.24,PLAIN(0x3a8ae0),sw,0,-1.8,0,0,false);(VILLAGE.swings||(VILLAGE.swings=[])).push({sw,seat:-1.8,on:false,ang:0,amp:.7,j:1})}],
 ['Banc de jardin','Jardin',90,g=>{g.userData.jb=1;if(typeof bench==='function')bench(g)}]
];
/* balançoires du jardin : balancement au repos ; balançoires et bancs d'objets retirés (rangés, vendus, photo de vignette) oubliés */
{const inS=o=>{while(o){if(o===S)return true;o=o.parent}return false};let pt=0;VILLAGE.anim.push(t=>{(VILLAGE.swings||[]).forEach(r=>{if(r.j&&!r.on)r.sw.rotation.x=Math.sin(t*1.7)*.3});
  if(t-pt<2)return;pt=t;if(VILLAGE.swings)for(let i=VILLAGE.swings.length-1;i>=0;i--){const r=VILLAGE.swings[i];if(r.j&&!inS(r.sw))VILLAGE.swings.splice(i,1)}
  if(VILLAGE.benches)for(let i=VILLAGE.benches.length-1;i>=0;i--)if(VILLAGE.benches[i].userData.jb&&!inS(VILLAGE.benches[i]))VILLAGE.benches.splice(i,1)})}
/* ---- carré potager : planter une de ses graines, ça pousse en vrai temps, on récolte (points + sac) ---- */
SV.jpot=SV.jpot||{};const JPOT0=JARDI0;
const jpKey=it=>it.t+':'+Math.round(it.x*4)+':'+Math.round(it.z*4);
function jpProg(s){const c=CROPS[s.c];if(!c)return 0;return Math.min(1,(Date.now()-s.t)/1000/Math.max(60,c[2]*.6))}
function jpDraw(it){const s=SV.jpot[jpKey(it)],k=s?Math.floor(jpProg(s)*4):-1,key=s?s.c+':'+k:'';if(it.jpk===key)return;it.jpk=key;if(it.jpg){freeObj(it.jpg);it.jpg=null}if(!s)return;
  const g=G(it.g,[0,.32,0]);it.jpg=g;const sc=.3+k*.25,col=[0xff4a6a,0x7ac85a,0xff8a3a,0xe2384a,0xd23b4b][s.c%5];
  for(let i=0;i<6;i++){const x=((i%3)-1)*.36,z=((i/3|0)-.5)*.5;fc(g,.015,.015,.3*sc,PLAIN(0x4a9a3a),x,.15*sc,z,5,0);FM(SPH(.09*sc,8,6),PLAIN(0x5aa43a),g,[x,.3*sc,z],null,0);if(k>=3)FM(SPH(.07,8,6),PLAIN(col),g,[x+.06,.22,z],null,0)}}
VILLAGE.anim.push((dt,t)=>{if(Math.floor(t*2)===Math.floor((t-dt)*2))return;if(typeof JARD==='undefined')return;Object.keys(JARD.g).forEach(ty=>JARD.g[ty].items.forEach(it=>{if(it.id===JPOT0&&SV.own.H.includes(ty))jpDraw(it)}))});
CTXP.push(()=>{if(inRoom||AREA!=='out'||typeof jardNear!=='function'||JARD.jpl)return [];const it=jardNear(1.6);if(!it||it.id!==JPOT0||!SV.own.H.includes(it.t))return [];const k=jpKey(it),s=SV.jpot[k];
  if(!s)return [{label:'🌱 Planter dans le carré potager',prio:6,fn:()=>{const L_=CROPS.map((c,i)=>i).filter(i=>(SV.seeds[i]||0)>0);if(!L_.length){toast('Tu n’as pas de graines : achète-en chez le marchand de graines du potager');return}
    m2Open('Que veux-tu planter ?','<p>Choisis une de tes graines :</p>'+L_.map(i=>`<button data-c="${i}" style="display:block;width:100%;margin:0 0 6px">${esc(CROPS[i][0])} · ${SV.seeds[i]} graine${SV.seeds[i]>1?'s':''}</button>`).join(''),d=>{if(d.c==null)return;const c=+d.c;if(!(SV.seeds[c]>0))return;SV.seeds[c]--;SV.jpot[k]={c,t:Date.now()};save();m2Close();it.jpk=null;jpDraw(it);toast(CROPS[c][0]+' planté ! Reviens quand ça a poussé.')})}}];
  const p=jpProg(s),c=CROPS[s.c];if(p<1)return [{label:`💧 Arroser · ${c?c[0]:'Plant'} (${Math.round(p*100)} %)`,prio:6,/* v218 : avant prio 2, caché par « Admirer » et « Ranger » */fn:()=>{PN.burst(it.g.position.x,.8,it.g.position.z,20,1.2,{c:0x4ab8ea,s:.06,life:.6,g:6});toast('Tu arroses le carré potager')}}];
  return [{label:`🧺 Récolter · ${c[0]}`,prio:7,fn:()=>{delete SV.jpot[k];const pts=Math.max(2,Math.round(c[6]*.25));addPts(pts);if(typeof bagAdd==='function')bagAdd(c[0],2);save();it.jpk=null;jpDraw(it);PA.burst(it.g.position.x,.8,it.g.position.z,24,1.4,{c:()=>hueC(Math.random()),s:.07,life:.7,h:1});toast(c[0]+' récolté !')}}]});
