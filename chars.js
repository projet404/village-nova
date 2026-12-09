'use strict';
/* ===== chars: 6 playable characters (Nova + 2 girls + 3 boys), their own outfits, hairstyles and accessories ===== */
const CHARS=[
 {id:'nova',n:'Nova',g:'f',d:'Curieuse et rêveuse',skin:[0xffe6d8,0xf2bcb4],h:1,w:1,eye:'#f0a030',hc:0xe4e6f0,face:{},fp:{}},
 {id:'lina',n:'Lina',g:'f',d:'Artiste pleine d’énergie',skin:[0xc68b64,0xb98a86],h:.97,w:1,eye:'#2fbf8a',hc:0x2a1c18,face:{lash:2,brow:1,browCol:'#2a1a16',blush:.16,lip:'#6a2a2a'},fp:{cheek:.009,jaw:.27}},
 {id:'maelle',n:'Maëlle',g:'f',d:'Cavalière intrépide',skin:[0xffeadf,0xf0b6ae],h:1.01,w:1,eye:'#3a7bff',hc:0xc8542e,face:{freck:1,brow:1,browCol:'#9a4a2a',lash:1},fp:{jaw:.3,chinLen:.008}},
 {id:'leo',n:'Léo',g:'m',d:'Sportif toujours souriant',skin:[0xffe0c8,0xeeb0a4],h:1.03,w:1.08,eye:'#3a9bd8',hc:0xf3d27a,face:{lash:0,eyeW:1.18,eyeH:1.18,top:-64,lid:12,blush:.1,brow:2,browCol:'#b8904a',lip:'#8a4a4a'},fp:{jaw:.2,chinFwd:.01,chinH:.002,lipU:.0006,lipL:.0008,cheek:.004,nose:[.55,1.75,1]}},
 {id:'malik',n:'Malik',g:'m',d:'Le roi du basket',skin:[0x9c6748,0xa47672],h:1.06,w:1.1,eye:'#8a5a2a',hc:0x17120f,face:{lash:0,eyeW:1.2,eyeH:1.16,top:-62,lid:12,blush:.08,brow:2,browCol:'#1a1210',lip:'#5a2a2a'},fp:{jaw:.18,chinFwd:.012,chinH:.003,lipU:.0008,lipL:.0012,cheek:.004,nose:[.62,1.6,1]}},
 {id:'hugo',n:'Hugo',g:'m',d:'Explorateur et musicien',skin:[0xf0caa6,0xe0a496],h:1.04,w:1.07,eye:'#5a9a6a',hc:0x5a3a26,face:{lash:0,eyeW:1.2,eyeH:1.2,top:-66,lid:12,blush:.1,brow:2,browCol:'#3a2418',lip:'#7a4040'},fp:{jaw:.21,chinFwd:.012,chinH:.002,lipU:.0006,lipL:.0008,cheek:.005,nose:[.52,1.7,1]}},
];
let CH=CHARS[0];
const CHN=()=>CH.n;
/* ---- feminine pieces of the original wardrobe ---- */
['Espionne','Écolière','Robe d’été','Yukata','Gothique','Chevalière','Soirée','Ange céleste','Démone','Phénix de feu','Arc-en-ciel','Galaxie','Reine des glaces','Fée papillon','Tempête électrique'].forEach(n=>{const o=OUT.find(o=>o.n===n);if(o)o.g='f'});
['Queue de cheval','Carré court','Longs lâchés','Couettes','Chignon','Galaxie','Arc-en-ciel flottant'].forEach(n=>{const o=HAIRS.find(o=>o.n===n);if(o)o.g='f'});
['Tiare','Nœud géant','Couronne de fleurs','Collier de perles','Lunettes cœur'].forEach(n=>{const o=ACC.find(o=>o.n===n);if(o)o.g='f'});
const forChar=o=>o.c?o.c===CH.id:!(o.g&&o.g!==CH.g);

/* ---- extra outfit pieces ---- */
function numTex(txt,fg,bg){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');if(bg){x.fillStyle=bg;x.fillRect(0,0,128,128)}
  x.font='800 92px "M PLUS Rounded 1c", system-ui, sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=10;x.strokeStyle='rgba(31,26,43,.85)';x.strokeText(txt,64,70);x.fillStyle=fg;x.fillText(txt,64,70);
  const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
const XB={
  shorts(c,len=.2,w=.082){legs.forEach(l=>{const g=new THREE.CylinderGeometry(w,w*1.06,len,18,1,true);oAdd(M(g,Mt(c,{ds:true}),l.h,[0,-len/2+.03,0],null,.003))})},
  tee(c,len=.12){arms.forEach(a=>{oAdd(M(new THREE.CylinderGeometry(.06,.056,len,16,1,true),Mt(c,{ds:true}),a.sh,[0,-len/2+.02,0],[0,0,a.s*.05],.003));oAdd(M(SPH(.058,16,12),Mt(c),a.sh,[0,.005,0],null,.003))})},
  number(n,fg,front=true){const m=new THREE.MeshBasicMaterial({map:numTex(n,fg),transparent:true,depthWrite:false});
    oAdd(M(new THREE.PlaneGeometry(.13,.13),m,sp,[0,.19,-.089],[0,PI,0],0));if(front)oAdd(M(new THREE.PlaneGeometry(.06,.06),m,sp,[.04,.23,.087],[-.12,.25,0],0))},
  print(txt,fg){const m=new THREE.MeshBasicMaterial({map:numTex(txt,fg),transparent:true,depthWrite:false});oAdd(M(new THREE.PlaneGeometry(.09,.09),m,sp,[0,.17,.09],[-.08,0,0],0))},
  collar(c,y=.31,r=.068){const t=oAdd(M(new THREE.TorusGeometry(r,.012,8,24),Mt(c),sp,[0,y,0],[PI/2,0,0],.002));t.scale.y=.78},
  chain(c){const t=oAdd(M(new THREE.TorusGeometry(.068,.0045,6,32),Mt(c,{spec:1}),sp,[0,.29,.02],[PI/2-.5,0,0],0));t.scale.x=1.05;oAdd(M(SPH(.012,10,8),Mt(c,{spec:1}),sp,[0,.235,.088],null,0))},
  overalls(c,btn=0xd9a441){const m=Mt(c);oAdd(M(rbox?rbox(.15,.13,.03,.01,1):new THREE.BoxGeometry(.15,.13,.03),m,sp,[0,.14,.078],[-.06,0,0],.002));
    [-1,1].forEach(s=>{oAdd(M(new THREE.BoxGeometry(.03,.012,.2),m,sp,[s*.055,.29,-.005],[0,0,0],.002));oAdd(M(new THREE.BoxGeometry(.03,.2,.012),m,sp,[s*.055,.2,-.088],[.05,0,0],.002));oAdd(M(SPH(.012,10,8),Mt(btn,{spec:1}),sp,[s*.055,.2,.095],null,0))});
    oAdd(M(new THREE.BoxGeometry(.06,.045,.008),Mt(c,{tint:0x8a8ac8}),sp,[0,.15,.096],[-.06,0,0],.0015))},
  tutu(c,c2){for(let k=0;k<3;k++)X.skirt(k%2?c2:c,.07+k*.012,.34-k*.06,26,.06-k*.006)},
  tank(c){arms.forEach(a=>oAdd(M(new THREE.TorusGeometry(.05,.009,8,20),Mt(c),a.sh,[0,.005,0],[0,PI/2,0],0)));XB.collar(c,.31,.064)},
  pocketBrush(){const g=oAdd(G(sp,[.05,.15,.1],[0,0,-.3]));M(CYL(.006,.006,.12,6),Mt(0xc8935a),g,[0,.04,0],null,.0015);M(CYL(.01,.006,.03,8),Mt(0xd23b4b),g,[0,.11,0],null,.0015)},
  fin(c,c2){const pv=oAdd(G(pel,[0,-.86,-.06]));const sh=new THREE.Shape();sh.moveTo(0,0);sh.bezierCurveTo(.12,-.02,.2,-.1,.22,-.16);sh.bezierCurveTo(.12,-.1,.04,-.12,0,-.07);sh.bezierCurveTo(-.04,-.12,-.12,-.1,-.22,-.16);sh.bezierCurveTo(-.2,-.1,-.12,-.02,0,0);
    const g=new THREE.ShapeGeometry(sh,10);withT(g,v=>clamp(-v.y/.16,0,1));M(g,T(c,{ds:true,c2,defs:['GRAD','USE_T'],bias:.2}),pv,[0,0,0],[-1.2,0,0],.002);
    oFx((dt,t,st)=>{pv.rotation.x=.15*Math.sin(t*2.2)+st.spd*.1})},
  bubbles(){emitter(pel,5,v=>PN.emit(v.x+rnd(-.3,.3),v.y+rnd(-.6,.4),v.z+rnd(-.3,.3),0,rnd(.25,.5),0,{c:0xdff6ff,s:rnd(.04,.08),life:2,h:4,sw:.4}))},
  sakura(){emitter(pel,7,v=>PN.emit(v.x+rnd(-1.2,1.2),v.y+rnd(.8,1.5),v.z+rnd(-1.2,1.2),rnd(-.1,.1),-rnd(.15,.3),0,{c:Math.random()<.6?0xffb7d0:0xfff0f6,s:rnd(.06,.09),life:3,h:3,sw:.6}))},
  gold(){sparkleFx(()=>Math.random()<.6?0xffd84a:0xfff6c8,10)},
};
/* ---- per-character outfits (appended at the end of OUT: saved numbers stay valid) ---- */
OUT.push(
 /* Léo */
 {n:'Footballeur',c:'leo',p:0,main:0x2f6ad8,r:{top:'M',bot:0xffffff,thigh:'skin',shin:'M',foot:0x1a1824,sole:0xf4f2f0,uarm:'skin',farm:'skin',hand:'skin'},
  x:c=>{XB.tee(c);XB.collar(0xffffff);XB.number('10',0xffffff);XB.shorts(0xffffff,.17,.076)}},
 {n:'Skateur',c:'leo',p:180,main:0xff8a3a,r:{top:0x3a3d52,bot:0xb5a06a,thigh:0xb5a06a,shin:0xb5a06a,foot:0xf4f2f0,sole:0xd04848,uarm:0x3a3d52,farm:0x3a3d52,hand:'skin'},
  x:c=>{X.hood(0x3a3d52);XB.print('★',c);X.cuffs(c,.034,-.2);legs.forEach(l=>oAdd(M(new THREE.BoxGeometry(.03,.06,.05),Mt(0xa08a58),l.h,[l.s*.07,-.22,0],null,.002)))}},
 {n:'Chevalier dragon',c:'leo',f:1,p:680,main:0x3fbf6a,r:{top:0x24402e,bot:0x24402e,thigh:0x1a2a20,shin:0xc9d0da,foot:0xc9d0da,sole:0x24402e,uarm:0x24402e,farm:0xc9d0da,hand:0x4a3626},
  x:c=>{X.armor(0x3a8a5a,0xd9a441);X.cape(0x2a7a4a,0x0e2a1a,.78);X.wingsShape('bat',0x2a6a3a,c,1.1);X.belt(0x4a3626);
    emitter(pel,12,v=>PA.emit(v.x+rnd(-.35,.35),v.y+rnd(-.8,.5),v.z+rnd(-.35,.35),0,rnd(.3,.7),0,{c:Math.random()<.5?c:0xffc23a,s:rnd(.03,.06),life:rnd(.7,1.3),sw:.4}))}},
 /* Malik */
 {n:'Streetwear',c:'malik',p:0,main:0x2fbf8a,r:{top:0xf6f4f9,bot:0x3a5a8a,thigh:0x3a5a8a,shin:0x3a5a8a,foot:0xf4f4f4,sole:0x1a1824,uarm:'M',farm:'M',hand:'skin'},
  x:c=>{X.jacket(c,null,false,.5);XB.chain(0xd9a441);X.cuffs(0x1a1824,.035,-.22);XB.collar(0x1a1824,.325,.07)}},
 {n:'Basketteur',c:'malik',p:180,main:0xffb02e,r:{top:'M',bot:'M',thigh:'skin',shin:'skin',foot:0xf4f4f4,sole:'M',uarm:'skin',farm:'skin',hand:'skin'},
  x:c=>{XB.tank(0x5a2a8a);XB.number('23',0x5a2a8a);XB.shorts(c,.26,.086);X.cuffs(0xffffff,.034,-.19);legs.forEach(l=>oAdd(M(new THREE.CylinderGeometry(.045,.045,.09,14,1,true),Mt(0xffffff,{ds:true}),l.k,[0,-.36,0],null,.002)))}},
 {n:'Pharaon solaire',c:'malik',f:1,p:700,main:0xffd23a,r:{top:0xfbf6e8,bot:0xfbf6e8,thigh:'skin',shin:'skin',foot:'M',sole:0x8a6a2a,uarm:'skin',farm:'skin',hand:'skin'},
  x:c=>{X.skirt(0xfbf6e8,.26,.12,18,.07);X.belt(c,0x2a4ab0,.05,.014);for(let i=0;i<16;i++){const a=(i/16-.5)*PI*1.05;oAdd(M(SPH(.02,8,6),Mt(i%2?0x2a4ab0:c,{spec:1}),sp,[Math.sin(a)*.1,.3-Math.cos(a*.9)*.03,Math.cos(a)*.08],null,0))}
    X.cape(0x2a4ab0,c,.8);X.cuffs(c,.036,-.08);X.cuffs(c,.04,-.2);X.orbit([0xffd23a,0xffb02e,0xfff2a0]);XB.gold()}},
 /* Hugo */
 {n:'Explorateur',c:'hugo',p:0,main:0xc8b07a,r:{top:'M',bot:0x6b5a3a,thigh:'skin',shin:0x5a3a28,foot:0x5a3a28,sole:0x2a1e18,uarm:'M',farm:'skin',hand:'skin'},
  x:c=>{X.jacket(0x6b7a4a,null,false,.75);XB.shorts(0x6b5a3a,.2);X.scarf(0xd23b4b);X.belt(0x4a3a2a);X.cuffs(c,.046,-.02)}},
 {n:'Rockeur',c:'hugo',p:200,main:0x24202e,r:{top:0xd23b4b,bot:0x2a3a5a,thigh:0x2a3a5a,shin:0x2a3a5a,foot:0x1a1824,sole:0x0a0a10,uarm:['M',{spec:.6}],farm:['M',{spec:.6}],hand:'skin'},
  x:c=>{X.jacket(c,SILVER,false,.42);X.zip(SILVER);X.belt(0x1a1824,SILVER);XB.chain(SILVER);XB.print('♪',0xffffff)}},
 {n:'Mage des étoiles',c:'hugo',f:1,p:720,main:0x7a6cff,r:{top:[0x1a1446,{defs:['GALAXY'],c2:'M'}],bot:0x1a1446,thigh:0x1a1446,shin:0x1a1446,foot:0x2a2050,sole:0x0c0a20,uarm:[0x1a1446,{defs:['GALAXY'],c2:'M'}],farm:[0x1a1446,{defs:['GALAXY'],c2:'M'}],hand:'skin'},
  x:c=>{X.coatLong(0x231c5a);X.cape(0x1a1446,c,.85);X.sleevesWide(0x231c5a);X.orbit([0xfff2a0,0x7fd8ff,c]);X.trail('stars',.14);sparkleFx(()=>Math.random()<.5?0xffffff:c,10)}},
 /* Lina */
 {n:'Salopette arty',c:'lina',p:0,main:0x3a7bff,r:{top:[0xffffff,{defs:['STRIPE'],c2:0xe2384a}],bot:'M',thigh:'M',shin:'M',foot:0xffd84a,sole:0xffffff,uarm:[0xffffff,{defs:['STRIPE'],c2:0xe2384a}],farm:'skin',hand:'skin'},
  x:c=>{XB.overalls(c);XB.pocketBrush();X.cuffs(0xffffff,.044,-.02)}},
 {n:'Danseuse',c:'lina',p:160,main:0xff6ab0,r:{top:'M',bot:'M',thigh:0xffd6e6,shin:0xffd6e6,foot:0xffb7c9,sole:0xd87aa0,uarm:'skin',farm:'skin',hand:'skin'},
  x:c=>{XB.tutu(0xffd6e6,c);X.bow(c,.3,1);XB.tank(c);legs.forEach(l=>oAdd(M(new THREE.TorusGeometry(.04,.004,6,16),Mt(0xffb7c9),l.a,[0,.02,.0],[PI/2,0,0],0)))}},
 {n:'Sirène des mers',c:'lina',f:1,p:700,main:0x2fd8c8,r:{top:['M',{defs:['SCALES']}],bot:['M',{defs:['SCALES']}],thigh:'M',shin:'M',foot:'M',sole:'M',uarm:'skin',farm:'skin',hand:'skin'},
  x:c=>{X.skirt(c,.9,.12,20,.06,{c2:0x7a4ad8,defs:['GRAD','USE_T','SCALES']},.9);XB.fin(0x7a4ad8,0x2fd8c8);X.ruff(0xffffff,.315,.066);XB.bubbles();sparkleFx(()=>Math.random()<.5?0xdff6ff:c,6)}},
 /* Maëlle */
 {n:'Cavalière',c:'maelle',p:0,main:0xc23b4b,r:{top:0xffffff,bot:0xf4efe6,thigh:0xf4efe6,shin:0x1a1824,foot:0x1a1824,sole:0x0a0a10,uarm:'M',farm:'M',hand:0x5a3a2a},
  x:c=>{X.jacket(c,0xd9a441,true,.4);X.bow(0xffffff,.33,.7);X.belt(0x5a3a2a);X.buttons(0xd9a441,3,.0)}},
 {n:'Pull marin',c:'maelle',p:160,main:0x22305e,r:{top:[0xffffff,{defs:['STRIPE'],c2:'M'}],bot:'M',thigh:'M',shin:'M',foot:0xf4f2f0,sole:0x8a6a4a,uarm:[0xffffff,{defs:['STRIPE'],c2:'M'}],farm:[0xffffff,{defs:['STRIPE'],c2:'M'}],hand:'skin'},
  x:c=>{X.belt(0x8a6a4a);for(let i=0;i<3;i++)oAdd(M(SPH(.008,8,6),Mt(0xd9a441,{spec:1}),sp,[.075,.29-i*.035,.06],null,0));XB.collar(0xffffff,.315,.07)}},
 {n:'Fleur de cerisier',c:'maelle',f:1,p:680,main:0xff9ac8,r:{top:0xfff0f6,bot:0xfff0f6,thigh:'skin',shin:0xffd6e6,foot:'M',sole:0xb05a7a,uarm:'skin',farm:'skin',hand:'skin'},
  x:c=>{X.petalSkirt(c,0xfff0fa);X.skirt(0xfff0f6,.2,.2,12,.08);X.wingsShape('butterfly',c,0xfff0fa,.9);X.belt(0x8fd8a8,null,.08,.01);XB.sakura()}},
);
/* ---- boys' short hairstyles + one own hairstyle per character ---- */
function mergeG(list){const pos=[],nor=[];list.forEach(([g,m])=>{const q=g.index?g.toNonIndexed():g;q.applyMatrix4(m);pos.push(...q.attributes.position.array);nor.push(...q.attributes.normal.array)});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));return g}
function curls(m,pts,r=.024,par=hairRoot){const mx=new THREE.Matrix4();const L_=pts.map((p,i)=>{const s=r*(.85+((i*37)%7)/20);const g=new THREE.IcosahedronGeometry(1,1);
    return [g,mx.clone().compose(new V3(p.x,p.y,p.z),new THREE.Quaternion().setFromEuler(new THREE.Euler(i,i*2,i*3)),new V3(s,s,s))]});return hAdd(M(mergeG(L_),m,par,null,null,.0022))}
function capsB(m,back=.75,top=.36){hAdd(M(new THREE.SphereGeometry(.107,40,16,0,TAU,0,PI*top),m,hairRoot,[0,.1,0],null,.002));hAdd(M(new THREE.SphereGeometry(.106,40,24,PI/2+1.25,TAU-2.5,0,PI*back),m,hairRoot,[0,.1,-.003],null,.002))}
function shortFringe(m,tip=1.12,n=4,sw=0){for(let i=-n;i<=n;i++){const ph=i*.2,t=tip+(i%2?.06:0)-.02*Math.abs(i);L([dir(.3,ph*.5,.104),dir(.8,ph*.85+sw*.4,.123),dir(t,ph+sw,.117)],.034,.5,m)}}
function shortSides(m,end=1.85){[-1,1].forEach(s=>{L([dir(.6,s*1.1,.108),dir(1.3,s*1.28,.121),dir(end,s*1.36,.113)],.036,.5,m);L([dir(.6,s*1.6,.108),dir(1.35,s*1.68,.12),dir(end+.1,s*1.7,.11)],.04,.5,m)})}
HAIRS.push(
 {n:'Coupe courte',g:'m',p:90,b(){const m=hm();capsB(m,.72);shortFringe(m,1.02);shortSides(m);backs(m,2.15,.044,.104)}},
 {n:'Chignon samouraï',g:'m',p:140,b(){const m=hm();capsB(m,.75);shortSides(m,1.75);backs(m,2.05,.04,.104);[-1,1].forEach(s=>L([dir(.3,s*.4,.104),dir(.9,s*.9,.122),dir(1.25,s*1.05,.116)],.036,.5,m));
   const bn=hAdd(M(SPH(.038,16,12),m,tailRoot,[0,.235,-.06],null,.0025));bn.scale.set(1,.85,1);hAdd(M(new THREE.TorusGeometry(.026,.007,6,16),Mt(0xd23b4b),tailRoot,[0,.215,-.055],[PI/2-.5,0,0],.0015))}},
 {n:'Épis de Léo',c:'leo',p:0,b(){const m=hm();capsB(m,.72);shortFringe(m,1.06,4,.12);shortSides(m,1.8);backs(m,2.1,.044,.104);
   for(let k=0;k<13;k++){const ph=k/13*TAU+.2,th=.32+(k%3)*.26;if(Math.cos(ph)>.6&&th>.6)continue;const a=dir(th,ph,.1),n=a.clone().sub(HC).normalize();
     L([a,a.clone().addScaledVector(n,.045).add(new V3(0,.012,-.01)),a.clone().addScaledVector(n,.085).add(new V3(0,.03,-.03))],.04,.75,m,hairRoot,.0024,HC,10,6,1)}
   ahogeL(m)}},
 {n:'Boucles de Malik',c:'malik',p:0,b(){const m=hm({spec:.3}),mi=hm({spec:0});capsB(mi,.7,.3);const P=[];
   for(let k=0;k<120;k++){const th=Math.acos(1-2*((k+.5)/240)),ph=k*2.399;const f=Math.cos(ph);if(th>1.12-Math.max(0,f)*.35)continue;if(f<-.3&&th>1.0)continue;const p=dir(th,ph,.111+.008*Math.cos(th));if(th<.5)p.y+=.012;P.push(p)}
   curls(m,P,.024)}},
 {n:'Mèche de Hugo',c:'hugo',p:0,b(){const m=hm(),mt=hm({tail:true});capsB(m,.8);for(let i=-5;i<=5;i++){const ph=i*.17;L([dir(.3,ph*.5,.104),dir(.85,ph*.8+.18,.123),dir(1.22,ph*.9+.38,.12),dir(1.42+.04*(i%2),ph+.58,.112)],.031,.45,m)}
   shortSides(m,2.0);backs(m,2.35,.048,.106);[2.4,PI,3.9].forEach(ph=>L([dir(1.6,ph,.118),dir(2.2,ph,.12),new V3(Math.sin(ph)*.07,-.02,Math.cos(ph)*.08-.02)],.03,.5,mt));ahogeL(m)}},
 {n:'Macarons de Lina',c:'lina',p:0,b(){const m=hm({spec:.3}),mi=hm({spec:.2});capsB(mi,.82,.3);[-1,1].forEach(s=>L([dir(.6,s*1.3,.108),dir(1.4,s*1.5,.118),dir(1.9,s*1.55,.11)],.03,.5,mi));
   [-1,1].forEach(s=>{const c=new V3(s*.075,.2,-.02),P=[];for(let k=0;k<46;k++){const th=Math.acos(1-2*(k+.5)/46),ph=k*2.399;P.push(new V3(c.x+Math.sin(th)*Math.cos(ph)*.062,c.y+Math.cos(th)*.06,c.z+Math.sin(th)*Math.sin(ph)*.062))}
     curls(m,P,.026);hAdd(M(SPH(.055,14,10),m,hairRoot,c.toArray(),null,0));hAdd(M(new THREE.TorusGeometry(.03,.008,6,18),Mt(0xffd84a),hairRoot,[s*.065,.165,-.015],[PI/2-.3,0,s*.6],.0015))})}},
 {n:'Tresse de Maëlle',c:'maelle',p:0,b(){const m=hm(),mt=hm({tail:true});caps(m);bangs(m,-.06);sides(m);backs(m,2.3);ahogeL(m);
   const tg=hAdd(G(tailRoot,[.075,.12,-.075]));const pts=[[0,0,0],[.03,-.08,-.01],[.05,-.17,.02],[.055,-.27,.06],[.05,-.37,.085],[.045,-.46,.09]].map(a=>new V3(...a));const cv=new THREE.CatmullRomCurve3(pts);
   for(let i=0;i<11;i++){const u=i/10,p=cv.getPointAt(u),tn=cv.getTangentAt(u);const s=1-u*.35;const e=hAdd(M(SPH(.034,12,10),mt,tg,null,null,.002));e.position.copy(p).add(new V3((i%2?.012:-.012)*s,0,0));e.scale.set(.85*s,1.25*s,.8*s);
     e.quaternion.setFromUnitVectors(new V3(0,1,0),tn.clone().negate());e.rotateZ(i%2?.45:-.45)}
   const tip=cv.getPointAt(1);hAdd(M(new THREE.TorusGeometry(.02,.008,6,14),Mt(0x3a7bff),tg,[tip.x,tip.y-.01,tip.z],[PI/2,0,0],.0015));hAdd(M(new THREE.ConeGeometry(.025,.06,8),mt,tg,[tip.x,tip.y-.05,tip.z],[PI,0,0],.002))}},
);
HAIRS.push(
 {n:'Surfeur',c:'leo',p:160,b(){const m=hm(),mt=hm({tail:true});capsB(m,.78);for(let i=-5;i<=5;i++){const ph=i*.17;L([dir(.3,ph*.5,.104),dir(.85,ph*.8-.2,.123),dir(1.25,ph*.9-.45,.12),dir(1.5+.04*(i%2),ph-.7,.112)],.03,.45,m)}
   shortSides(m,2.1);[1.9,2.3,2.7,PI,3.6,4.0,4.4].forEach(ph=>L([dir(.5,ph,.108),dir(1.3,ph,.124),dir(2.1,ph,.118),new V3(Math.sin(ph)*.09,-.03,Math.cos(ph)*.09-.01)],.044,.5,mt))}},
 {n:'Tresses plaquées',c:'malik',p:160,b(){const m=hm({spec:.4}),mi=hm({spec:0});capsB(mi,.72,.34);const P=[];for(let r=-3;r<=3;r++){for(let k=0;k<17;k++){const u=-.95+k*.19,th=Math.abs(u),ph=u<0?r*.27:PI-r*.27;P.push(dir(th,ph,.113))}}
   curls(m,P,.017)}},
 {n:'Boucles en bataille',c:'hugo',p:160,b(){const m=hm({spec:.4}),mi=hm({spec:.1});capsB(mi,.8,.33);const P=[];for(let k=0;k<150;k++){const th=Math.acos(1-2*((k+.5)/300)),ph=k*2.399;const f=Math.cos(ph);if(th>1.5-Math.max(0,f)*.45)continue;P.push(dir(th,ph,.115+.012*Math.sin(k)))}curls(m,P,.027)}},
 {n:'Tresses africaines',c:'lina',p:180,b(){const m=hm({spec:.4}),mt=hm({tail:true,spec:.4});capsB(m,.82,.3);for(let k=0;k<22;k++){const ph=1.3+k*(TAU-2.6)/21,a=dir(.5+.4*Math.abs(Math.cos(ph)),ph,.108),b=dir(1.55,ph,.122);const x=Math.sin(ph),z=Math.cos(ph);
     L([a,b,new V3(x*.12,-.08,z*.1-.02),new V3(x*.13,-.3,z*.1-.03),new V3(x*.12,-.5-(k%3)*.04,z*.1-.04)],.017,.9,mt,hairRoot,.0018,HC,18,5,.3)}
   [-1,1].forEach(s=>hAdd(M(SPH(.012,8,6),Mt(0xffd84a,{spec:1}),hairRoot,[s*.115,-.2,.0],null,0)))}},
 {n:'Couronne tressée',c:'maelle',p:180,b(){const m=hm();caps(m,.85);bangs(m,-.12);backs(m,2.25);sides(m,.04);for(let i=0;i<26;i++){const a=i/26*TAU;const e=hAdd(M(SPH(.026,10,8),m,hairRoot,[Math.sin(a)*.112,.165+Math.cos(a)*.012,Math.cos(a)*.105-.005],null,.0018));e.scale.set(1.2,.8,.9);e.rotation.set(0,a,i%2?.5:-.5)}
   hAdd(M(SPH(.016,8,6),Mt(0xff8ac8),hairRoot,[.085,.2,.06],null,.0015))}},
);
/* ---- per-character accessories ---- */
ACC.push(
 {n:'Ballon de foot',s:'main',c:'leo',u:'raise',p:120,b:g=>{const b=A(new THREE.IcosahedronGeometry(.1,1),0xffffff,g,[0,.02,.1],null,.003,{bias:.2});b.geometry=facet(b.geometry);
   for(let i=0;i<6;i++){const d=new V3(Math.sin(i*1.9),Math.cos(i*2.7),Math.sin(i*3.3)).normalize();const p=A(new THREE.CircleGeometry(.032,5),0x1f1a2b,b,d.clone().multiplyScalar(.099).toArray(),null,0);p.lookAt(d.clone().multiplyScalar(2))}}},
 {n:'Ballon de basket',s:'main',c:'malik',u:'raise',p:120,b:g=>{const b=A(SPH(.11,24,18),0xe8742a,g,[0,.02,.11],null,.003);[[0,0,0],[PI/2,0,0],[0,0,PI/2]].forEach(r=>A(TOR(.111,.004,TAU,40),0x2a1a14,b,null,r,0))}},
 {n:'Lunettes d’aviateur',s:'tete',c:'hugo',p:110,b:g=>{[-1,1].forEach(s=>{A(CYL(.03,.034,.03,16),0x8a5a3a,g,[s*.045,-.03,.08],[PI/2-.5,0,0],.002);A(CYL(.024,.024,.005,16),0x7fd8ff,g,[s*.045,-.022,.093],[PI/2-.5,0,0],0,{spec:1})});
   A(TOR(.11,.008,TAU,32),0x5a3a2a,g,[0,-.05,-.005],[PI/2-.12,0,0],0)}},
 {n:'Pinceau magique',s:'main',c:'lina',u:'cast',p:130,b:g=>{A(CYL(.008,.01,.3,8),0xc8935a,g,[0,.13,.0],null,.002);A(CYL(.012,.012,.03,10),SILVER,g,[0,.29,0],null,.002,{spec:1});A(new THREE.ConeGeometry(.018,.06,10),0xff6ab0,g,[0,.33,0],null,.002)},
   x:g=>{const v=new V3(0,.35,0);g.localToWorld(v);PA.burst(v.x,v.y,v.z,40,1.8,{c:()=>hueC(Math.random()),s:.08,life:1,h:4,g:2})}},
 {n:'Bombe d’équitation',s:'tete',c:'maelle',p:110,b:g=>{A(new THREE.SphereGeometry(.118,24,14,0,TAU,0,PI/2),0x1f1a2b,g,[0,-.075,-.005],null,.003);A(new THREE.SphereGeometry(.12,24,4,-.6,1.2,PI/2-.02,.18),0x1f1a2b,g,[0,-.07,.0],null,.002,{ds:true});A(SPH(.013),0x1f1a2b,g,[0,.04,-.005],null,0)}},
);
/* ---- apply a character: skin, head shape, face style, body build ---- */
const TOPG={f:RG.top[0].geometry,m:lathe([[.088,0],[.091,.05],[.099,.11],[.11,.17],[.118,.22],[.117,.262],[.095,.3],[.05,.322],[0,.33]])};
/* O13 : noms choisis par le joueur (SV.cn[id]) ; le nom d'origine est gardé dans n0 */
function charNames(){if(typeof SV==='undefined'||!SV||!SV.cn)return;CHARS.forEach(c=>{if(c.n0==null)c.n0=c.n;c.n=SV.cn[c.id]||c.n0})}
function applyChar(i){charNames();CH=CHARS[i]||CHARS[0];setC(skinM,CH.skin[0]);skinM.uniforms.uTint.value.set(CH.skin[1]);setC(headMesh.material,CH.skin[0]);headMesh.material.uniforms.uTint.value.set(CH.skin[1]);
  CHF=Object.assign({},CHF0,CH.face,{id:CH.id});lastFace='';reshapeHead(CH.fp);BODYW=CH.w;hg.scale.set(1/BODYW,1,1);inner.scale.setScalar(CH.h);
  const tp=RG.top[0],tg=TOPG[CH.g];if(tp.geometry!==tg){tp.geometry=tg;tp.children.forEach(c=>{if(c.userData.ol)c.geometry=tg})}RG.bot[0].scale.x=CH.g==='m'?.9:1;
  const h1=document.querySelector('.name h1');if(h1)h1.textContent=CH.n;document.title=CH.n+' sur la place'}
const charIdx=id=>Math.max(0,CHARS.findIndex(c=>c.id===id));
function charDefaultLo(i,keep){const c=CHARS[i];if(c.id==='nova')return {o:0,oc:null,h:0,hc:c.hc,a:{},p:keep?keep.p:0,ps:keep?keep.ps:0,e:c.eye};return {o:OUT.findIndex(o=>o.c===c.id&&!o.f),oc:null,h:HAIRS.findIndex(h=>h.c===c.id),hc:c.hc,a:{},p:keep?keep.p:0,ps:keep?keep.ps:0,e:c.eye}}
