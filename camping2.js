'use strict';
/* ===== Grand camping des Pins (au nord, de l'autre côté des rails) : tentes, mobil-homes à louer, course d'orientation des mots, veillée des devinettes ===== */
const GC={x:-52,z:164,bal:[],found:{},on:false};
{const g=G(S),O=GC;
 const lawn=new THREE.Mesh(new THREE.CircleGeometry(1,64).rotateX(-PI/2),tm(0xa8d488,'grass'));lawn.scale.set(46,1,27);lawn.position.set(O.x,.016,O.z);lawn.receiveShadow=true;g.add(lawn);
 /* paths: from the Halte du Nord across the rails, then a loop */
 /* J13 : le chemin contourne l'accueil par l'est, passe devant sa porte et rejoint la boucle */pathStrip([[-30,126],[-30,134],[-27.3,139.5],[-27.1,144.5],[-30.5,148.4],[-33.5,151.4]],2.6,gravelM);
 const loop=[];for(let i=0;i<=40;i++){const a=i/40*TAU;loop.push([O.x+Math.cos(a)*30,O.z+Math.sin(a)*16])}pathStrip(loop,2.4,gravelM);/* J1/J13 : l'allée centrale contourne le feu de camp par le nord */pathStrip([[O.x-30,O.z],[O.x-17,O.z],[O.x-13,O.z+3.6],[O.x-8,O.z+5.8],[O.x-3,O.z+3.6],[O.x+1,O.z],[O.x+30,O.z]],2.2,gravelM);
 /* welcome hut */{const h=G(g,[O.x+20,0,O.z-21],[0,-.4,0]);house(h,{w:5,d:4,wc:0xc8935a,wt:'siding',rc:0x3a6a4a,shut:0x2f7a5a,rh:1.6,dc:0x3a5a7a});h.updateMatrixWorld(true);const v=h.localToWorld(new V3());colBox(v.x,v.z,2.6,2.1,-.4);
   const sg=new THREE.Mesh(new THREE.PlaneGeometry(3.4,.6),new THREE.MeshBasicMaterial({map:signTex('Grand camping des Pins','#2f6a3a','#ffe6a0',768,120)}));sg.position.set(0,3.5,2.1);h.add(sg);GC.desk=h.localToWorld(new V3(0,0,3.2))}
 /* tents */
 const tent=(x,z,ry,c1,c2)=>{const t=G(g,[x,0,z],[0,ry,0]);const sh=new THREE.Shape();sh.moveTo(-1.3,0);sh.lineTo(1.3,0);sh.lineTo(0,1.9);sh.closePath();const eg=new THREE.ExtrudeGeometry(sh,{depth:2.8,bevelEnabled:false});eg.translate(0,0,-1.4);wuv(eg,.45);
   const m=FM(eg,new THREE.MeshToonMaterial({map:stripeT(c1,c2,6),gradientMap:grad}),t,null,null,.008);const fl=new THREE.Shape();fl.moveTo(-.55,0);fl.lineTo(.55,0);fl.lineTo(0,1.15);fl.closePath();
   const dr=new THREE.Mesh(new THREE.ShapeGeometry(fl),new THREE.MeshBasicMaterial({color:0x2a1a24}));dr.position.set(0,.01,1.41);t.add(dr);t.updateMatrixWorld(true);const w=t.localToWorld(new V3());colBox(w.x,w.z,1.35,1.45,ry);(CAMP.tents||(CAMP.tents=[])).push({t,m});return t};
 [[-20,-7.5,.2,'#e8743a','#ffd8a8'],[-14,-11,-.1,'#3a8ae0','#d8ecff'],[-6,-11.5,0,'#4aa05a','#e0f4d8'],[2,-11,.1,'#d23b6b','#ffd8e8'],[-20,7.5,PI-.2,'#9a5cff','#ece0ff'],[-14,11,PI,'#ffc83a','#fff4d0'],[-6,11.5,PI+.1,'#2fbf8a','#d8fff0'],[2,11,PI,'#e2384a','#ffe0e0']]
   .forEach(([dx,dz,ry,a,b])=>tent(O.x+dx,O.z+dz,ry,a,b));
 /* mobile homes to rent (you can visit and decorate them) */
 const names=['Mouette','Écureuil','Libellule','Hérisson'];PLANS.mobil={w:8,d:3.6,fl:1,fc:0xd8b890,wc:[0xf4f0e6],parts:[[0,'z',1.5,-1.8,1.8,[0]]]};
 /* J13 : mobil-homes rangés de part et d'autre de l'allée centrale, porte tournée vers elle (plus sur les chemins) */[[12,4.4,PI],[21.5,4.4,PI],[12,-4.4,0],[21.5,-4.4,0]].forEach(([dx,dz,ry],k)=>{const type='mobil'+k;PLANS[type]=PLANS.mobil;const P=G(g,[O.x+dx,0,O.z+dz],[0,ry,0]);
   W(8,2.5,3.6,PLAIN([0xfffaf2,0xe8f4ff,0xfff0e0,0xeefff0][k]),P,0,1.55,0,0,true);W(8.1,.22,3.7,PLAIN([0x3a8ae0,0x2f9a5a,0xe8743a,0x9a5cff][k]),P,0,.42,0,0,false);W(8.2,.14,3.8,PLAIN(0xb8bcc8),P,0,2.86,0,0,false);
   [-2.6,2.6].forEach(x=>{const wv=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.8),glassM);wv.position.set(x,1.8,1.81);P.add(wv)});const dr=W(.9,2,.06,PLAIN(0x6b4a34),P,0,1.3,1.81,0,false);
   W(1.4,.25,.8,WOOD(0xb5814f),P,0,.22,2.25,0,false);const aw=new THREE.Mesh(new THREE.BoxGeometry(4,.08,1.6),new THREE.MeshToonMaterial({map:awningTex(['#3a8ae0','#2f9a5a','#e8743a','#9a5cff'][k]),gradientMap:grad}));aw.position.set(-1.6,2.5,2.5);aw.rotation.x=-.18;P.add(aw);
   [-1,1].forEach(s=>FM(CYL(.04,.04,2.3,6),SHINY(0xd8dde6),P,[-1.6+s*1.9,1.15,3.25],null,0));P.updateMatrixWorld(true);const v=P.localToWorld(new V3());colBox(v.x,v.z,4.05,1.85,ry);
   const sp=G(P,[2.8,0,2.4]);BX(.07,1.1,.07,0x6b4a34,sp,0,.55,0,0,false);const sgn=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.42),new THREE.MeshBasicMaterial({map:signTex('À louer','#fff6ea','#e2384a')}));sgn.position.set(0,1.25,.04);sp.add(sgn);
   const door=P.localToWorld(new V3(0,0,3.1));VILLAGE.houses.push({type,P,ry,door,doorRot:ry,price:350,name:'Mobil-home '+names[k],id:VILLAGE.houses.length,sign:sgn})});
 /* big fire circle for the evening riddles */{const f=G(g,[O.x-8,0,O.z]);FM(CYL(.9,1,.2,16),tm(0xa8a098,'stone'),f,[0,.1,0],null,.004);for(let i=0;i<5;i++)FM(CYL(.08,.1,1.1,6),WOOD(0x6b4a34),f,[Math.cos(i*1.25)*.3,.45,Math.sin(i*1.25)*.3],[Math.sin(i*1.25)*.5,0,-Math.cos(i*1.25)*.5],0);
   const fire=new THREE.Mesh(SPH(.45,12,10),new THREE.MeshBasicMaterial({color:0xffa03a,transparent:true,opacity:.75}));fire.position.set(0,.75,0);f.add(fire);GC.fire={x:O.x-8,z:O.z};colCirc(O.x-8,O.z,1);
   for(let i=0;i<6;i++){const a=i/6*TAU;const l=G(g,[O.x-8+Math.cos(a)*3.4,0,O.z+Math.sin(a)*3.4],[0,-a,0]);FM(CYL(.28,.28,1.8,10),WOOD(0x8a5a3a),l,[0,.28,0],[PI/2,0,0],.004);const v=l.position;colBox(v.x,v.z,.3,.9,-a)}
   VILLAGE.anim.push(t=>{fire.scale.setScalar(1+Math.sin(t*13)*.12+Math.sin(t*7)*.08);if(Math.random()<.4)PA.emit(O.x-8+rnd(-.3,.3),.5,O.z+rnd(-.3,.3),rnd(-.1,.1),rnd(.6,1.2),rnd(-.1,.1),{c:Math.random()<.5?0xff7a1a:0xffd23a,s:.12,life:.7,gr:-.6})})}
 /* orientation beacons */
 [[-28,-2],[-18,-16],[0,-17],[24,-14],[27,8],[-2,17]].forEach(([dx,dz],k)=>{const b=G(g,[O.x+dx,0,O.z+dz]);FM(CYL(.08,.08,1.2,8),WOOD(0x6b4a34),b,[0,.6,0],null,.003);const bx=FM(rbox(.5,.5,.5,.03,1),PLAIN(0xffffff),b,[0,1.35,0],[0,PI/4,0],.004);
   const st=new THREE.Mesh(new THREE.PlaneGeometry(.5,.25),new THREE.MeshBasicMaterial({color:0xff7a1a,side:THREE.DoubleSide}));st.position.set(0,1.45,0);st.rotation.y=PI/4;b.add(st);GC.bal.push({x:O.x+dx,z:O.z+dz,g:b,n:k+1})});
 /* lamps and fairy lights */for(let i=0;i<10;i++){const a=i/10*TAU+.3,x=O.x+Math.cos(a)*32.5,z=O.z+Math.sin(a)*17.5;const l=G(g,[x,0,z]);FM(CYL(.06,.08,2.8,8),WOOD(0x6b4a34),l,[0,1.4,0],null,.003);const gl=new THREE.Mesh(SPH(.18,10,8),LIT(0xffe6a0));gl.position.y=2.9;l.add(gl);colCirc(x,z,.1)}
}
/* ---------- activities ---------- */
const QORI=[['Quel mot est un synonyme de « joyeux » ?','gai',['triste','lent']],['Quel est le pluriel de « un cheval » ?','des chevaux',['des chevals','des chevauxs']],['Quel mot est un adjectif ?','rapide',['courir','rapidement']],
 ['« Ils ___ partis tôt. »','sont',['son','ont']],['Le contraire de « monter » ?','descendre',['grimper','tomber']],['Quel mot est un verbe ?','camper',['tente','campeur']],['« Une tente ___ » (vert)','verte',['vert','verts']],
 ['Quel mot s’écrit avec « ph » ?','photo',['fotographe','téléfone']],['« Nous ___ au camping. » (être, présent)','sommes',['somme','êtes']],['Le féminin de « campeur » ?','campeuse',['campeure','campeuze']],
 ['Quel mot est un nom ?','forêt',['forestier','boisé']],['« Demain, je ___ un feu. » (faire, futur)','ferai',['ferais','fairai']]];
const QDEV=[['Je suis plein de trous mais je retiens l’eau. Qui suis-je ?','une éponge',['un panier','un filet']],['Plus j’ai de gardiens, moins je suis gardé. Qui suis-je ?','un secret',['un trésor','un château']],
 ['Je commence la nuit et je finis le matin. Qui suis-je ?','la lettre N',['la lune','le rêve']],['On me prend avant de me donner. Qui suis-je ?','la parole',['un cadeau','un ballon']],
 ['J’ai des dents mais je ne mange pas. Qui suis-je ?','un peigne',['un loup','un requin']],['Je monte et je descends sans bouger. Qui suis-je ?','un escalier',['un ascenseur','un oiseau']],
 ['Plus je sèche, plus je suis mouillée. Qui suis-je ?','une serviette',['une plante','la pluie']],['J’ai un lit mais je ne dors jamais. Qui suis-je ?','une rivière',['un hôtel','un bébé']]];
CTXP.push(()=>{if(AREA!=='out'||FRIDE.on||typeof askQ!=='function')return [];const x=pl.position.x,z=pl.position.z,out=[];if(Math.abs(x-GC.x)>40||Math.abs(z-GC.z)>30)return [];
  if(GC.desk&&Math.hypot(x-GC.desk.x,z-GC.desk.z)<2.6)out.push(GC.on?{label:`Course d’orientation : ${Object.keys(GC.found).length}/6 balises`,prio:5,fn:()=>toast('Trouve les 6 balises orange et blanches autour du camping !')}:
    {label:'Commencer la course d’orientation des mots',prio:7,fn:()=>{GC.on=true;GC.found={};GC.qs=fshuffle(QORI.slice());toast('C’est parti ! 6 balises orange et blanches sont cachées autour du camping. À chaque balise, une question.')}});
  if(GC.on)for(const b of GC.bal){if(GC.found[b.n]||Math.hypot(x-b.x,z-b.z)>1.8)continue;out.push({label:'Balise n°'+b.n+' : répondre',prio:9,fn:()=>{const q=GC.qs[b.n%GC.qs.length];askQ(q,'Balise n°'+b.n+' · +4 pts',()=>{GC.found[b.n]=1;addPts(4);popText('+4',new V3(b.x,1.9,b.z));
      const n=Object.keys(GC.found).length;if(n>=6){GC.on=false;addPts(20);toast('Bravo, tu as trouvé les 6 balises ! Bonus +20 pts');PA.burst(x,1.5,z,60,2.5,{c:()=>hueC(Math.random()),s:.1,life:1.2,h:1})}else toast('Balise validée ('+n+'/6) ! Cherche la suivante.')},()=>{toast('Raté… Relis la question et reviens à cette balise.')})}});break}
  if(Math.hypot(x-GC.fire.x,z-GC.fire.z)<5)out.push({label:'Veillée : écouter une devinette',prio:6,fn:()=>{const q=QDEV[Math.floor(Math.random()*QDEV.length)];askQ(q,'Devinette de la veillée · +3 pts',()=>{addPts(3);toast('Bien trouvé : '+q[1]+' !')})}});
  return out});
/* pines all around the camping (« des Pins ») */
{let sd=5;const r_=()=>(sd=sd*16807%2147483647)/2147483647;for(let i=0;i<44;i++){const a=i/44*TAU+r_()*.08,k=1.05+r_()*.25,x=GC.x+Math.cos(a)*36*k,z=GC.z+Math.sin(a)*21*k;if(Math.abs(x+30)<4&&z<GC.z)continue;if(z>196||z<133)continue;/* L12 : laisse libre l'allée vers le coin des Écureuils */if(x<-78&&Math.abs(z-163)<5)continue;treeAt(x,z,.9+r_()*.5,r_()<.75?0:1)}
 [[-4,-4],[8,4],[-16,3],[-26,-6],[6,-4]].forEach(([dx,dz])=>treeAt(GC.x+dx,GC.z+dz,1+r_()*.3,0))}
