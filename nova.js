'use strict';
/* ===== Nova: skeleton, face, outfits, hairstyles ===== */
const skinM=T(0xffe6d8,{tint:0xf2bcb4,bias:.12});
const pl=G(S,[3.2,0,4.2]);
const body=G(pl,[0,.8,0]),inner=G(body,[0,-.8,0]);
const pel=G(inner,[0,.95,0]);let BODYW=1;
const RG={top:[],bot:[],thigh:[],shin:[],foot:[],sole:[],uarm:[],farm:[],hand:[]};
function RM(geo,reg,par,p,r,w){const m=M(geo,skinM,par,p,r,w);RG[reg].push(m);return m}
{const l=RM(lathe([[0,-.1],[.08,-.095],[.122,-.05],[.13,.02],[.12,.09],[.1,.15],[.09,.2]]),'bot',pel,null,null,.003);l.scale.z=.74}
const legs=[-1,1].map(s=>{
  const h=G(pel,[s*.075,-.05,0]);
  RM(SPH(.062),'thigh',h,[0,0,0],null,0);
  RM(limb(.42,[.07,.068,.062,.055,.048]),'thigh',h);
  const k=G(h,[0,-.42,0]);
  RM(SPH(.047),'shin',k,[0,0,0],null,0);
  RM(limb(.41,[.05,.054,.05,.043,.038]),'shin',k);
  const a=G(k,[0,-.41,0]);
  RM(new THREE.CapsuleGeometry(.04,.1,6,12),'foot',a,[0,-.02,.038],[PI/2,0,0]);
  RM(new THREE.BoxGeometry(.086,.016,.18),'sole',a,[0,-.06,.038],null,0);
  return {h,k,a,s};
});
const sp=G(pel,[0,.19,0]);
{const u=RM(lathe([[.09,0],[.095,.05],[.105,.11],[.112,.17],[.116,.22],[.112,.265],[.09,.3],[.05,.322],[0,.33]]),'top',sp,null,null,.003);u.scale.z=.7}
M(limb(.1,[.028,.029,.032]),skinM,sp,[0,.4,0],null,0);
const arms=[-1,1].map(s=>{
  const sh=G(sp,[s*.132,.265,0]);
  RM(SPH(.048),'uarm',sh,[0,0,0],null,.003);
  RM(limb(.26,[.047,.045,.042,.038]),'uarm',sh);
  const e=G(sh,[0,-.26,0]);
  RM(SPH(.037),'farm',e,[0,0,0],null,0);
  RM(limb(.25,[.038,.036,.033,.029,.026]),'farm',e);
  const hd=G(e,[0,-.245,0]);
  const pm=RM(SPH(.03),'hand',hd,[0,-.02,0],null,.002);pm.scale.set(1,1.45,.65);
  const fg=RM(new THREE.CapsuleGeometry(.018,.03,4,8),'hand',hd,[s*.004,-.065,.004],null,.002);fg.scale.set(1.4,1,.8);
  const th=RM(SPH(.012),'hand',hd,[s*-.026,-.01,.014],null,.002);th.scale.set(1,2,1);
  const it=G(hd,[0,-.06,.005],[PI/2,0,0]);
  return {sh,e,hd,it,s};
});

/* ---- head, face D ---- */
const hg=G(sp,[0,.385,0]);
const sk=G(hg);sk.scale.set(.95,1.08,1);
const gs=(x,y,cx,cy,sx,sy)=>Math.exp(-((x-cx)**2/(2*sx*sx)+(y-cy)**2/(2*sy*sy)));
const FP={jaw:.28,lowZ:.02,chinFwd:.014,chinH:.004,chinLen:.006,cheek:.008,cheekX:.045,socket:.003,brow:.001,lipU:.0012,lipL:.0014,nose:[.5,1.6,.9],noseY:-.029};
function deform(g){const p=g.attributes.position,v=new V3();
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=v.clone().normalize();
    if(n.z>0)v.z*=1-.08*n.z*Math.max(0,1-Math.abs(n.y)*1.2);
    if(n.y<.2){const k=(.2-n.y)/1.2;v.x*=1-FP.jaw*Math.pow(k,1.25);v.z*=n.z<0?1-.35*k:1-FP.lowZ*k;v.y-=FP.chinLen*k*k}
    if(v.y<-.07&&v.z<.04){const f=clamp((.04-v.z)/.06,0,1);v.y=-.07+(v.y+.07)*(1-.7*f)}
    const X=Math.abs(v.x),y=v.y,w=clamp((n.z-.25)/.45,0,1),wc=clamp((n.z+.15)/.4,0,1);
    let h=-FP.socket*gs(X,y,.034,-.013,.02,.013)+FP.brow*gs(X,y,0,.014,.045,.008)+FP.cheek*gs(X,y,FP.cheekX,-.034,.02,.018)
      -.002*gs(X,y,0,-.084,.012,.004)+FP.lipU*gs(X,y,0,-.06,.012,.006)+FP.lipL*gs(X,y,0,-.072,.01,.005);
    v.z+=h*w+(FP.chinFwd*gs(X,y,0,-.1,.022,.016)+FP.chinH*gs(X,y,0,-.098,.015,.011))*wc;
    p.setXYZ(i,v.x,v.y,v.z)}
  g.computeVertexNormals();return g}
function frontZ(g,x,y){const p=g.attributes.position;let best=1e9,z=0;for(let i=0;i<p.count;i++){const pz=p.getZ(i);if(pz<=0)continue;const d=(p.getX(i)-x)**2+(p.getY(i)-y)**2;if(d<best){best=d;z=pz}}return z}
const fcv=document.createElement('canvas');fcv.width=fcv.height=1024;const fx=fcv.getContext('2d');
const ftex=new THREE.CanvasTexture(fcv);ftex.anisotropy=4;
const headG=deform(new THREE.SphereGeometry(.1,GFX.low?72:128,GFX.low?54:96));
const headMesh=M(headG,T(0xffe6d8,{tint:0xf2bcb4,bias:.22,face:ftex}),sk,[0,.1,0],null,.003);
const noseM=M(SPH(.0062),skinM,headMesh,[0,FP.noseY,frontZ(headG,0,FP.noseY)-.0012],[-.38,0,0],0);noseM.scale.set(...FP.nose);
const FP0=Object.assign({},FP,{nose:FP.nose.slice()});
/* rebuild the head shape for another character (FP overrides) */
function reshapeHead(o){Object.assign(FP,FP0,{nose:FP0.nose.slice()},o||{});const g=deform(new THREE.SphereGeometry(.1,GFX.low?72:128,GFX.low?54:96));const old=headMesh.geometry;headMesh.geometry=g;headMesh.children.forEach(c=>{if(c.userData.ol)c.geometry=g});
  if(old!==headG)old.dispose();noseM.position.set(0,FP.noseY,frontZ(g,0,FP.noseY)-.0012);noseM.scale.set(...FP.nose)}
/* character face style (set by chars.js) */
const CHF0={id:'nova',lash:1,eyeW:1.25,eyeH:1.42,top:-80,lid:14,blush:.22,brow:0,browCol:'#5a3a3a',freck:0,mouth:1,lip:'#7a3040',iris2:null};
let CHF=Object.assign({},CHF0);
[-1,1].forEach(s=>{const e=M(SPH(.018,12,10),skinM,sk,[s*.088,.085,-.005],null,.002);e.scale.set(.5,1,.8)});

let eye='#f0a030',lastFace='';
function drawEye(c,x,y,s,st){
  c.save();c.translate(x,y);c.scale(CHF.eyeW*s,CHF.eyeH);c.lineCap='round';c.lineJoin='round';
  const ink='#1a1424';c.strokeStyle=ink;
  if(st==='closed'){c.lineWidth=12;c.beginPath();c.moveTo(-100,2);c.quadraticCurveTo(0,30,104,-12);c.stroke();c.restore();return}
  if(st==='happy'){c.lineWidth=12;c.beginPath();c.moveTo(-100,18);c.quadraticCurveTo(0,-50,100,12);c.stroke();c.restore();return}
  const focus=st==='focus';
  c.strokeStyle='rgba(130,70,90,.55)';c.lineWidth=3.5;c.beginPath();c.moveTo(-68,-62);c.quadraticCurveTo(10,-94,94,-50);c.stroke();
  c.save();c.beginPath();const top=focus?-50:CHF.top;c.moveTo(-100,4);c.quadraticCurveTo(-20,top,100,-28);c.quadraticCurveTo(40,58,-100,4);c.closePath();
  c.fillStyle='#fbf8ff';c.fill();c.clip();
  const g=c.createLinearGradient(0,-70,0,70);g.addColorStop(0,'#150e20');g.addColorStop(.38,eye);g.addColorStop(.8,eye);g.addColorStop(1,'#fff1d6');
  c.fillStyle=g;c.beginPath();c.ellipse(4,2,56,70,0,0,7);c.fill();
  c.strokeStyle='rgba(20,12,30,.75)';c.lineWidth=4;c.stroke();
  c.fillStyle='rgba(255,250,235,.35)';c.beginPath();c.ellipse(4,34,34,18,0,0,7);c.fill();
  c.fillStyle='#120c1c';c.beginPath();c.ellipse(4,6,21,31,0,0,7);c.fill();
  c.fillStyle='rgba(50,25,60,.4)';c.beginPath();c.ellipse(0,-58,140,42,0,0,7);c.fill();
  c.fillStyle='#fff';c.beginPath();c.ellipse(-16,-20,15,19,-.25,0,7);c.fill();c.beginPath();c.arc(26,30,7,0,7);c.fill();
  c.restore();
  c.strokeStyle=ink;c.lineWidth=CHF.lid;c.beginPath();c.moveTo(-104,8);c.quadraticCurveTo(-20,focus?-54:CHF.top-4,102,-30);c.stroke();
  if(CHF.lash){c.lineWidth=10;c.beginPath();c.moveTo(92,-30);c.lineTo(116,-12);c.stroke();
    if(CHF.lash>1){c.lineWidth=7;c.beginPath();c.moveTo(70,-46);c.lineTo(96,-50);c.stroke()}
    c.lineWidth=5;c.beginPath();c.moveTo(-100,4);c.lineTo(-112,12);c.stroke()}
  c.strokeStyle='#3a2530';c.lineWidth=CHF.lash?4:3;c.beginPath();c.moveTo(34,30);c.quadraticCurveTo(82,18,100,-22);c.stroke();
  c.restore();
}
function face(ex){
  if(ex+eye+CHF.id===lastFace)return;lastFace=ex+eye+CHF.id;
  const c=fx;c.clearRect(0,0,1024,1024);c.lineCap='round';
  c.fillStyle=`rgba(255,120,140,${CHF.blush})`;[[262,712],[762,712]].forEach(([x,y])=>{c.beginPath();c.ellipse(x,y,58,20,0,0,7);c.fill()});
  if(CHF.freck){c.fillStyle='rgba(170,95,60,.55)';[[230,690],[262,676],[292,694],[250,712],[214,708],[280,716]].forEach(([x,y],i)=>[1,-1].forEach(s=>{c.beginPath();c.arc(s>0?x:1024-x,y,4.5+(i%2)*1.5,0,7);c.fill()}))}
  if(CHF.brow){const up=ex==='happy'||ex==='wink'?-10:ex==='o'?-18:ex==='focus'?8:0;c.strokeStyle=CHF.browCol;c.lineWidth=CHF.brow>1?17:9;
    [[332,-1],[692,1]].forEach(([x,s])=>{c.beginPath();c.moveTo(x-s*92,454+up+(CHF.brow>1?6:10));c.quadraticCurveTo(x+s*6,430+up-(ex==='focus'?-8:0),x+s*96,450+up+(ex==='focus'?14:0));c.stroke()})}
  const glad=ex==='happy'||ex==='wink';
  if(glad){c.strokeStyle='rgba(220,90,110,.5)';c.lineWidth=3;[[238,262,286],[738,762,786]].forEach(a=>a.forEach(x=>{c.beginPath();c.moveTo(x+6,698);c.lineTo(x-3,722);c.stroke()}))}
  const st=ex==='blink'?'closed':ex==='happy'?'happy':ex==='focus'?'focus':'open';
  drawEye(c,332,592,-1,ex==='wink'?'happy':ex==='focus'?'closed':st);drawEye(c,692,592,1,st);
  c.fillStyle='rgba(225,150,140,.45)';c.beginPath();c.moveTo(500,640);c.lineTo(507,686);c.lineTo(494,684);c.closePath();c.fill();
  c.strokeStyle='rgba(190,120,110,.6)';c.lineWidth=3;c.beginPath();c.moveTo(503,690);c.quadraticCurveTo(512,696,521,690);c.stroke();
  c.strokeStyle=CHF.lip;c.lineWidth=4.5;c.beginPath();
  if(glad){c.fillStyle='#a8344a';c.moveTo(488,780);c.quadraticCurveTo(512,826,536,780);c.closePath();c.fill();c.stroke();
    c.fillStyle='#e8788a';c.beginPath();c.ellipse(512,806,11,6,0,0,7);c.fill()}
  else if(ex==='o'){c.fillStyle='#8a2a3c';c.ellipse(512,796,13,17,0,0,7);c.fill();c.stroke()}
  else if(ex==='focus'){c.moveTo(498,794);c.lineTo(526,792);c.stroke()}
  else{c.moveTo(496,792);c.quadraticCurveTo(512,800,528,791);c.stroke()}
  ftex.needsUpdate=true;
}

/* ---- anchors for accessories ---- */
const AN={head:G(hg,[0,.228,0]),face:G(hg,[0,.092,0]),neck:G(sp,[0,.335,0]),back:G(sp,[0,.17,-.09]),chest:G(sp,[0,.22,.085]),
  hips:G(pel,[0,.04,0]),handR:arms[0].it,handL:arms[1].it,carry:G(sp,[0,.04,.42]),root:pl};

/* ================= OUTFITS ================= */
let OF={objs:[],fx:[],trails:[]};
const oAdd=o=>{OF.objs.push(o);return o},oFx=f=>OF.fx.push(f);
function clearOutfit(){freeObj(OF.objs);OF.trails.forEach(t=>t.dispose());OF={objs:[],fx:[],trails:[]}}
function regMat(spec,main){if(spec==null||spec==='skin')return skinM;let c=spec,o={};if(Array.isArray(spec)){c=spec[0];o=Object.assign({},spec[1]||{})}
  if(c==='M')c=main;if(o.c2==='M')o.c2=main;return TC(c,o)}
const Mt=(c,o)=>TC(c,o||{});
/* emit particles from a bone at a rate */
function emitter(bone,rate,fn){let acc=0;const v=new V3();oFx((dt,t,st)=>{acc+=dt*rate*(st.boost||1);while(acc>1){acc--;wp(bone,v);fn(v,t,st)}})}
const X={
  jacket(c,trim,tails=true,open=.45){const m=Mt(c,{ds:true});const j=oAdd(M(lathe([[.1,-.03],[.104,.06],[.118,.13],[.126,.19],[.13,.24],[.122,.285],[.09,.315],[.07,.33]],open,TAU-2*open),m,sp,null,null,0));j.scale.z=.76;
    [-1,1].forEach(s=>{if(trim!=null)oAdd(M(new THREE.BoxGeometry(.006,.3,.012),Mt(trim),sp,[s*.046,.15,.094],[0,0,s*-.06],0));oAdd(M(new THREE.BoxGeometry(.05,.09,.008),m,sp,[s*.055,.27,.085],[-.2,s*.35,s*.35],.002))});
    oAdd(M(new THREE.CylinderGeometry(.058,.072,.07,20,1,true),m,sp,[0,.33,-.004],null,0));
    if(tails){const ct=oAdd(M(lathe([[.175,-.32],[.155,-.15],[.135,0],[.12,.08]],1,TAU-2),m,pel,null,null,0));ct.scale.z=.8}},
  skirt(c,len=.2,flare=.2,pleats=12,top=.07,o={},rz=.85){const rs=pleats*2,g=new THREE.CylinderGeometry(.124,.124+flare*.6,len,rs,4,true);g.translate(0,top-len/2,0);
    const p=g.attributes.position;for(let i=0;i<p.count;i++){const col=i%(rs+1),u=clamp((top-p.getY(i))/len,0,1),k=1+(col%2?.07:0)*u;p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k*rz)}
    g.computeVertexNormals();withT(g,v=>clamp((top-v.y)/len,0,1));
    const s=oAdd(M(g,Mt(c,Object.assign({ds:true},o)),pel,null,null,.003));
    oFx(()=>{const f=Math.min(legs[0].h.rotation.x,legs[1].h.rotation.x,0);s.rotation.x=f*.45*(len>.5?.4:1)});return s},
  belt(c,buck=0xd9a441,y=.04,w=.013){const b=oAdd(M(new THREE.TorusGeometry(.128,w,8,32),Mt(c),pel,[0,y,0],[PI/2,0,0],0));b.scale.y=.78;
    if(buck!=null)oAdd(M(new THREE.BoxGeometry(.03,.024,.012),Mt(buck),pel,[0,y,.1],null,0))},
  bow(c,y=.325,big=1,par=sp,z=.062){const m=Mt(c,{tint:0xa08aa8});[-1,1].forEach(s=>oAdd(M(new THREE.ConeGeometry(.028*big,.06*big,4),m,par,[s*.028*big,y,z],[0,0,s*PI/2],.002)));oAdd(M(SPH(.014*big),m,par,[0,y,z+.004],null,.002))},
  tie(c){oAdd(M(new THREE.BoxGeometry(.03,.16,.008),Mt(c),sp,[0,.23,.088],[-.08,0,0],.002));oAdd(M(new THREE.BoxGeometry(.034,.03,.012),Mt(c),sp,[0,.315,.075],null,.002))},
  sailor(c,stripe){const m=Mt(c,{ds:true});const f=oAdd(M(new THREE.BoxGeometry(.2,.12,.008),m,sp,[0,.27,-.085],[.25,0,0],.002));
    oAdd(M(new THREE.BoxGeometry(.19,.008,.01),Mt(stripe),f,[0,-.045,-.005],null,0));
    [-1,1].forEach(s=>oAdd(M(new THREE.BoxGeometry(.035,.14,.008),m,sp,[s*.045,.27,.08],[-.2,0,s*.45],.002)));
    oAdd(M(new THREE.CylinderGeometry(.062,.1,.04,20,1,true),m,sp,[0,.315,0],null,0))},
  scarf(c,long=false){const m=long?Mt(c):Mt(c,{defs:['PLAID'],c2:0x2a2633});oAdd(M(new THREE.TorusGeometry(.055,.025,10,24),m,sp,[0,.33,.005],[PI/2,0,0],.002));
    if(long){const mt=T(c,{tail:false,defs:['TAIL2'],ds:true});[-1,1].forEach(s=>oAdd(M(lock([[s*.03,.33,-.05],[s*.05,.3,-.14],[s*.06,.25,-.3],[s*.05,.2,-.5],[s*.04,.16,-.7]],.03,.25,new V3(0,.6,-.3),16,6,.2),mt,sp,null,null,.002)))}
    else{const g=oAdd(G(sp,[.03,.32,.06]));M(new THREE.BoxGeometry(.05,.18,.015),m,g,[0,-.09,0],null,.002);M(new THREE.BoxGeometry(.05,.15,.015),m,g,[.035,-.075,.005],[0,0,-.15],.002);
      oFx((dt,t,st)=>{g.rotation.x=-.1-st.spd*.12+Math.sin(t*3)*.03})}},
  hood(c){oAdd(M(SPH(.1,20,14),Mt(c,{ds:true}),sp,[0,.33,-.1],[.4,0,0],.003)).scale.set(1,.7,.8);
    [-1,1].forEach(s=>oAdd(M(new THREE.CylinderGeometry(.004,.004,.12,6),Mt(0xffffff),sp,[s*.03,.26,.088],null,0)));
    oAdd(M(new THREE.BoxGeometry(.13,.07,.02),Mt(c),sp,[0,.06,.085],null,.002))},
  sleevesWide(c){arms.forEach(a=>oAdd(M(new THREE.CylinderGeometry(.045,.11,.26,16,1,true),Mt(c,{ds:true}),a.e,[0,-.1,-.02],null,.003)))},
  puff(c){arms.forEach(a=>oAdd(M(SPH(.066),Mt(c),a.sh,[0,-.025,0],null,.003)))},
  cuffs(c,r=.032,y=-.22){arms.forEach(a=>oAdd(M(new THREE.TorusGeometry(r,.009,6,20),Mt(c),a.e,[0,y,0],[PI/2,0,0],0)))},
  garter(c){legs.forEach(l=>oAdd(M(new THREE.TorusGeometry(.066,.008,6,24),Mt(c),l.h,[0,-.1,0],[PI/2,0,0],0)))},
  ruff(c,y=.33,r=.07,par=sp){for(let i=0;i<14;i++){const a=i/14*TAU;oAdd(M(SPH(.018,8,6),Mt(c),par,[Math.sin(a)*r,y,Math.cos(a)*r*.85],null,0))}},
  obi(c,c2){const o=oAdd(M(new THREE.CylinderGeometry(.118,.128,.1,24),Mt(c),pel,[0,.15,0],null,.003));o.scale.z=.8;
    oAdd(M(new THREE.TorusGeometry(.122,.006,6,24),Mt(c2),pel,[0,.15,0],[PI/2,0,0],0)).scale.y=.8;
    const b=oAdd(G(pel,[0,.16,-.11]));[-1,1].forEach(s=>M(new THREE.BoxGeometry(.1,.07,.03),Mt(c),b,[s*.06,0,-.01],[0,0,s*.25],.002));M(new THREE.BoxGeometry(.05,.14,.02),Mt(c),b,[0,-.07,-.005],null,.002)},
  vcollar(c){[-1,1].forEach(s=>oAdd(M(new THREE.BoxGeometry(.03,.17,.01),Mt(c),sp,[s*.03,.24,.084],[-.15,0,s*.38],.002)))},
  stripes(c){legs.forEach(l=>{oAdd(M(new THREE.BoxGeometry(.012,.4,.012),Mt(c),l.h,[l.s*.064,-.2,0],null,0));oAdd(M(new THREE.BoxGeometry(.01,.38,.01),Mt(c),l.k,[l.s*.05,-.19,0],null,0))});
    arms.forEach(a=>oAdd(M(new THREE.BoxGeometry(.01,.26,.01),Mt(c),a.sh,[a.s*.044,-.13,0],null,0)))},
  zip(c){oAdd(M(new THREE.BoxGeometry(.006,.3,.006),Mt(c),sp,[0,.16,.09],[-.05,0,0],0))},
  buttons(c,n=4,x=0){for(let i=0;i<n;i++)oAdd(M(SPH(.008,8,6),Mt(c),sp,[x,.06+i*.055,.088-(i>2?.004:0)],null,0))},
  heels(c){legs.forEach(l=>oAdd(M(new THREE.BoxGeometry(.018,.05,.018),Mt(c),l.a,[0,-.05,-.03],null,.002)))},
  armor(c,trim){const m=Mt(c,{spec:.8,tint:0x7f8aa6});
    arms.forEach(a=>{oAdd(M(new THREE.SphereGeometry(.072,16,10,0,TAU,0,PI/2),m,a.sh,[0,.005,0],[0,0,a.s*-.3],.003));oAdd(M(new THREE.CylinderGeometry(.044,.036,.14,14),m,a.e,[0,-.15,0],null,.003))});
    const cp=oAdd(M(lathe([[.106,.1],[.118,.16],[.122,.22],[.118,.265],[.095,.3]],-1.1,2.2),m,sp,null,null,.003));cp.scale.z=.78;
    oAdd(M(new THREE.TorusGeometry(.12,.007,6,24,2.2),Mt(trim),sp,[0,.22,0],[PI/2,0,-1.1+PI/2],0)).scale.y=.78;
    legs.forEach(l=>{oAdd(M(new THREE.CylinderGeometry(.058,.046,.24,14,1,true),m,l.k,[0,-.14,.004],null,.003));oAdd(M(SPH(.052,12,8),m,l.k,[0,0,.01],null,.003))});
    for(let i=0;i<4;i++){const a=(i-1.5)*.5;oAdd(M(new THREE.BoxGeometry(.07,.11,.01),m,pel,[Math.sin(a)*.13,-.03,Math.cos(a)*.1],[-.15,a,0],.002))}},
  cape(c,c2,len=.75){const pv=oAdd(G(sp,[0,.31,-.085]));const g=new THREE.PlaneGeometry(.34,len,6,12);g.translate(0,-len/2,0);
    const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setX(i,x*(1+(-y)*.9));p.setZ(i,-x*x*1.8)}g.computeVertexNormals();
    withT(g,v=>clamp(-v.y/len,0,1));const cm=M(g,T(c,{ds:true,c2:c2!=null?c2:c,defs:['GRAD','USE_T']}),pv,null,null,0);
    oFx((dt,t,st)=>{pv.rotation.x=lerp(pv.rotation.x,.08+st.spd*.13+(st.air?.5:0)+Math.sin(t*2.2)*.03,dt*5)})},
  coatLong(c,fur){const m=Mt(c,{ds:true});const lo=oAdd(M(lathe([[.2,-.55],[.17,-.3],[.14,-.05],[.125,.08]],.35,TAU-.7),m,pel,null,null,.003));lo.scale.z=.82;
    oFx(()=>{const f=Math.min(legs[0].h.rotation.x,legs[1].h.rotation.x,0);lo.rotation.x=f*.35});
    const top=oAdd(M(lathe([[.104,-.02],[.11,.06],[.12,.13],[.127,.19],[.131,.24],[.122,.285],[.09,.315],[.07,.33]],.12,TAU-.24),m,sp,null,null,.003));top.scale.z=.78;
    if(fur!=null){const fm=Mt(fur,{tint:0xc9c2dc});for(let i=0;i<16;i++){const a=i/16*TAU;oAdd(M(new THREE.IcosahedronGeometry(.026,0),fm,sp,[Math.sin(a)*.08,.33,Math.cos(a)*.065],null,0))}}
    X.buttons(0xd9a441,5,.035)},
  /* --- incredible pieces --- */
  wingsFeather(c,c2,size=1,flap=1){const root=oAdd(G(sp,[0,.22,-.1]));const piv=[];
    [-1,1].forEach(s=>{const pv=G(root,[s*.03,0,0]);piv.push(pv);
      const rows=[[7,.34,c2,0],[6,.22,c,.03],[5,.13,c,.05]];
      rows.forEach(([n,L,col,off],r)=>{for(let k=0;k<n;k++){const a=1.35-k/(n-1)*1.75*(r===0?1:.85);const d=new V3(s*Math.cos(a),Math.sin(a),-.25).normalize();
        const f=M(SPH(1,10,8),Mt(col,{tint:0xc9c0e6,bias:.2}),pv,null,null,.003/size);f.scale.set(.032*size,L*size*.5,.012*size);
        f.quaternion.setFromUnitVectors(new V3(0,1,0),d);f.position.copy(d.clone().multiplyScalar((L*.5+off+.04*(n-k)/n)*size)).add(new V3(s*.02*r,-.03*r,-.005*r))}})});
    oFx((dt,t,st)=>{const sp_=st.air?9:st.spd>.5?4:1.6,amp=st.air?.55:.22;piv.forEach((p,i)=>{const s=i?1:-1;p.rotation.y=s*(.35+amp*Math.sin(t*sp_*flap));p.rotation.z=s*.1*Math.sin(t*sp_*flap)})});return root},
  wingsShape(kind,c,c2,size=1){const root=oAdd(G(sp,[0,.2,-.1]));const piv=[];let parts;
    if(kind==='bat')parts=[[[0,0],[.12,.2],[.42,.36],[.62,.3],[.58,.12,.5,.06],[.46,.12,.4,-.02],[.32,.07,.26,-.1],[.14,.0,0,-.1]]];
    else if(kind==='butterfly')parts=[[[0,0],[.12,.34,.4,.36],[.56,.24,.46,.04],[.2,-.02,0,0]],[[0,-.02],[.32,-.04,.3,-.26],[.16,-.36,0,-.06]]];
    else parts=[[[0,0],[.1,.25,.3,.42],[.38,.3,.5,.36],[.48,.22,.62,.18],[.5,.1,.56,0],[.4,.02,.44,-.12],[.26,-.05,.2,-.2],[.1,-.05,0,-.06]]];
    const defs=kind==='fire'?['GRAD','USE_T','GLOW']:['GRAD','USE_T'];
    [-1,1].forEach(s=>{const pv=G(root,[s*.03,0,0]);piv.push(pv);
      const wg=G(pv,null,[0,s*.25,0]);wg.scale.set(s*size,size,size);
      parts.forEach(pts=>{const g=shapeGeo(pts);withT(g,v=>clamp(Math.hypot(v.x,v.y)/.6,0,1));M(g,T(c,{ds:true,c2,defs,bias:.25}),wg,null,null,0)});
      if(kind==='bat')[[.42,.36],[.58,.12],[.4,-.02],[.26,-.1]].forEach(([x,y])=>{const l=Math.hypot(x,y);M(new THREE.CylinderGeometry(.007,.004,l,5),Mt(0x1c1420),wg,[x/2,y/2,.003],[0,0,Math.atan2(y,x)-PI/2],0)})});
    oFx((dt,t,st)=>{const f=kind==='butterfly'?(st.air?12:3):st.air?8:st.spd>.5?3.5:1.4,amp=kind==='butterfly'?.6:st.air?.5:.2;
      piv.forEach((p,i)=>{const s=i?1:-1;p.rotation.y=s*(.3+amp*(.5+.5*Math.sin(t*f)))})});return root},
  halo(c=0xffe27a){const h=oAdd(M(new THREE.TorusGeometry(.09,.012,8,32),T(c,{defs:['GLOW']}),hg,[0,.31,-.02],[PI/2-.25,0,0],0));oFx((dt,t)=>{h.position.y=.31+Math.sin(t*2)*.01})},
  horns(c){[-1,1].forEach(s=>oAdd(M(lock([[s*.05,.2,.02],[s*.08,.26,.0],[s*.11,.3,-.04],[s*.1,.35,-.09]],.02,.9,new V3(0,0,0),12,8,.9),Mt(c,{spec:.5}),hg,null,null,.002)))},
  tailDevil(c){const g=oAdd(G(pel,[0,-.02,-.1]));const tl=M(lock([[0,0,0],[0,-.08,-.12],[0,-.25,-.18],[0,-.32,-.1],[0,-.28,0]],.014,1,new V3(0,0,.3),16,6,.15),T(c,{tail:true}),g,null,null,.002);
    const tip=M(new THREE.ConeGeometry(.03,.05,4),Mt(c),g,[0,-.27,.02],[-.8,0,0],.002);oFx((dt,t)=>{g.rotation.z=.25*Math.sin(t*2.5);g.rotation.x=.1*Math.sin(t*1.7)})},
  trail(mode,w=.18,bone=pel){const tr=new Trail(26,w,mode);OF.trails.push(tr);const v=new V3();oFx((dt,t,st)=>{wp(bone,v);tr.update(v,t,st.spd>.4||st.air)})},
  orbit(cols){const g=oAdd(G(pl,[0,1.1,0]));const ps=cols.map((c,i)=>{const o=M(SPH(.04+.012*(i%2),16,12),T(c,{defs:['GLOW']}),g,null,null,.002);o.userData.r=.5+i*.08;o.userData.sp=1+i*.35;o.userData.ph=i*2.1;return o});
    const rg=M(new THREE.TorusGeometry(.065,.006,6,24),T(0xffe0a0,{defs:['GLOW']}),ps[0],null,[1.2,0,0],0);
    oFx((dt,t)=>ps.forEach(o=>{const a=t*o.userData.sp+o.userData.ph;o.position.set(Math.cos(a)*o.userData.r,Math.sin(a*1.3)*.25,Math.sin(a)*o.userData.r)}))},
  spikes(c,o={defs:['CRYSTAL'],spec:1}){const m=T(c,Object.assign({bias:.2,tint:0x9fb0e0},o));arms.forEach(a=>{for(let i=0;i<3;i++){const g=facet(new THREE.ConeGeometry(.02,.1+i*.03,5));oAdd(M(g,m,a.sh,[a.s*(.02+i*.015),.04+i*.01,-.01+i*.012],[0,0,a.s*-(.5+i*.25)],.002))}})},
  jetpack(c,glow){const g=oAdd(G(sp,[0,.16,-.12]));const m=T(c,{c2:glow,defs:['NEON']});M(new THREE.BoxGeometry(.16,.2,.07),m,g,null,null,.003);
    const nz=[-1,1].map(s=>{const n=M(new THREE.CylinderGeometry(.03,.04,.24,12),m,g,[s*.07,-.04,-.04],null,.003);M(new THREE.CylinderGeometry(.034,.024,.04,12),T(glow,{defs:['GLOW']}),n,[0,-.13,0],null,0);return G(n,[0,-.16,0])});
    const v=new V3();oFx((dt,t,st)=>{const n=(st.air?4:st.spd>.3?1.5:.3);nz.forEach(q=>{wp(q,v);for(let i=0;i<n;i++)PA.emit(v.x,v.y,v.z,rnd(-.2,.2),-rnd(1,2.2),rnd(-.2,.2),{c:glow,s:.06,life:.35,gr:-.6})})})},
  lightning(col){const N=8,geo=new THREE.BufferGeometry(),pos=new Float32Array(N*6*6);geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
    const ln=new THREE.LineSegments(geo,new THREE.LineBasicMaterial({color:col,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));ln.frustumCulled=false;S.add(ln);
    OF.trails.push({dispose(){S.remove(ln);geo.dispose()}});const bs=[hg,sp,pel,arms[0].hd,arms[1].hd,legs[0].a,legs[1].a],v=new V3();let tk=0;
    oFx((dt,t)=>{tk-=dt;if(tk>0)return;tk=.05;let j=0;for(let i=0;i<N;i++){wp(bs[(Math.random()*bs.length)|0],v);let x=v.x,y=v.y,z=v.z;
      for(let k=0;k<6;k++){const nx=x+rnd(-.12,.12),ny=y+rnd(-.1,.14),nz=z+rnd(-.12,.12);pos.set([x,y,z,nx,ny,nz],j);j+=6;x=nx;y=ny;z=nz}}
      geo.attributes.position.needsUpdate=true;ln.material.opacity=.5+Math.random()*.5;if(Math.random()<.15){wp(arms[(Math.random()*2)|0].hd,v);PA.burst(v.x,v.y,v.z,4,.8,{c:col,s:.05,life:.25,h:1})}})},
  /* AN1 (v176) : pétales qui tombent comme une jupe (attachés en haut à la taille, pointe vers le bas, évasés vers l'extérieur), deux rangées décalées ; suivent les jambes */
  petalSkirt(c,c2){const g0=oAdd(G(pel,[0,.07,0]));
    const pg=()=>{const g=new THREE.SphereGeometry(1,12,10),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),k=y<0?Math.pow(1+y,.75):1;p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k);p.setY(i,y-1)}
      g.computeVertexNormals();return withT(g,v=>clamp(-v.y/2,0,1))};
    const m=T(c,{c2,defs:['GRAD','USE_T'],ds:true}),g=pg();
    [[10,0,.13,.1,.13,.07,-.42],[10,.5,.115,.088,.1,.065,-.3]].forEach(([n,off,rx,rz,len,w,tilt])=>{for(let i=0;i<n;i++){const a=(i+off)/n*TAU;
      const p=M(g,m,g0,[Math.sin(a)*rx,0,Math.cos(a)*rz],null,.002);p.scale.set(w,len,.022);p.rotation.order='YXZ';p.rotation.set(tilt,a,0)}});
    oFx(()=>{const f=Math.min(legs[0].h.rotation.x,legs[1].h.rotation.x,0);g0.rotation.x=f*.4})},
};
const sparkleFx=(cfn,rate=8,o={})=>emitter(pel,rate,(v)=>{const a=Math.random()*TAU,r=rnd(.2,.5);PA.emit(v.x+Math.cos(a)*r,v.y+rnd(-.6,.8),v.z+Math.sin(a)*r,0,rnd(.05,.3),0,Object.assign({c:cfn(),s:rnd(.04,.08),life:rnd(.8,1.6),h:1},o))});

const OUT=[
 {n:'Espionne',main:0x2f3445,r:{top:0xf6f4f9,bot:0x272333,thigh:0x1f1c27,shin:0x3b3042,foot:0x3b3042,sole:0x272333,uarm:'M',farm:'M',hand:0x2b2834},
  x:c=>{X.jacket(c,0xd9a441);X.belt(0x6b5440);X.bow(0xc8384c);X.buttons(0x2a2733,3,0);X.garter(0xd9a441);X.cuffs(0xd9a441,.034,-.1)}},
 {n:'Écolière',main:0x22305e,r:{top:0xf8f6fa,bot:'M',thigh:'skin',shin:0x22305e,foot:0x5a3a2a,sole:0x2a1e18,uarm:0xf8f6fa,farm:0xf8f6fa,hand:'skin'},
  x:c=>{X.skirt(c,.2,.17,14,.07,{defs:['PLAID'],c2:0xc23b4b});X.sailor(c,0xffffff);X.bow(0xd23b4b,.3,1.25);X.cuffs(c,.034,-.08);X.buttons(0xd9a441,2,.0)}},
 {n:'Décontractée',main:0x9a7fd1,r:{top:'M',bot:0x4a6fa5,thigh:0x4a6fa5,shin:0x4a6fa5,foot:0xf4f2f0,sole:0xd04848,uarm:'M',farm:'M',hand:'skin'},
  x:c=>{X.hood(c);X.cuffs(c,.034,-.2);X.belt(0x3a3046,null,.04,.008);X.stripes(0xffffff)}},
 {n:'Robe d’été',main:0xffb7c9,r:{top:['M',{defs:['DOTS'],c2:0xffffff}],bot:'M',thigh:'skin',shin:'skin',foot:0xc8a070,sole:0x8a6a4a,uarm:'skin',farm:'skin',hand:'skin'},
  x:c=>{X.skirt(c,.3,.25,10,.12,{defs:['DOTS'],c2:0xffffff});X.skirt(0xffffff,.32,.27,10,.1);X.belt(0xffffff,null,.1,.009);X.puff(c);X.bow(0xffffff,.32,.8)}},
 {n:'Yukata',main:0x3b5a9a,r:{top:['M',{defs:['FLORAL'],c2:0xffd6e6}],bot:'M',thigh:'M',shin:'skin',foot:0xf2efe8,sole:0x6b4a3a,uarm:['M',{defs:['FLORAL'],c2:0xffd6e6}],farm:['M',{defs:['FLORAL'],c2:0xffd6e6}],hand:'skin'},
  x:c=>{X.skirt(c,.68,.05,16,.1,{defs:['FLORAL'],c2:0xffd6e6});X.obi(0xd23b4b,0xd9a441);X.sleevesWide(c);X.vcollar(0xf2efe8)}},
 {n:'Sportive',main:0xe2483f,r:{top:'M',bot:0x2a2a35,thigh:0x2a2a35,shin:0x2a2a35,foot:0xf4f4f4,sole:'M',uarm:'M',farm:'M',hand:'skin'},
  x:c=>{X.stripes(0xffffff);X.zip(0xffffff);X.cuffs(0xffffff,.034,-.2)}},
 {n:'Gothique',main:0x7a2a6e,r:{top:0x1d1a24,bot:0x1d1a24,thigh:0x1d1a24,shin:0x2a2030,foot:0x2a2030,sole:0x120e16,uarm:0x1d1a24,farm:0xf2eef6,hand:'skin'},
  x:c=>{X.skirt(0xf2eef6,.27,.3,16,.06);X.skirt(0x1d1a24,.23,.27,16,.08,{defs:['GLITTER']});X.ruff(0xf2eef6,-.2,.29,pel);X.bow(c,.325,1.3);X.puff(0x1d1a24);X.ruff(0xf2eef6);X.belt(c,null,.06,.012)}},
 {n:'Chevalière',main:0x2f5ea8,r:{top:'M',bot:'M',thigh:0x3a3040,shin:0xbfc6d0,foot:0xbfc6d0,sole:0x3a3040,uarm:0x6a5a7a,farm:0xbfc6d0,hand:0x5a4636},
  x:c=>{X.armor(0xc9d0da,0xd9a441);X.skirt(c,.24,.08,8,.06);X.belt(0x5a4636);X.cape(c,0x1a2a50,.72)}},
 {n:'Hiver',main:0x8a5a3a,r:{top:'M',bot:'M',thigh:0x2a2633,shin:0x6b4a3a,foot:0x6b4a3a,sole:0x2a1e18,uarm:'M',farm:'M',hand:0xb83a3a},
  x:c=>{X.coatLong(c,0xf4f0f6);X.scarf(0xd84848);X.cuffs(0xf4f0f6,.04,-.2)}},
 {n:'Soirée',main:0x5a2a8a,r:{top:['M',{spec:.6,defs:['GLITTER']}],bot:'M',thigh:'M',shin:'M',foot:0xd9a441,sole:0x8a6a2a,uarm:'skin',farm:0xf6f4f9,hand:0xf6f4f9},
  x:c=>{X.skirt(c,.88,.34,18,.08,{spec:.6,defs:['GLITTER']});X.belt(0xd9a441,null,.1,.008);X.bow(c,.13,1.6,pel,-.1)}},
 /* ---- incredible ---- */
 {n:'Ange céleste',f:1,main:0xffd86a,r:{top:0xfbf8ff,bot:0xfbf8ff,thigh:'skin',shin:0xf6eccb,foot:'M',sole:0xb08a3a,uarm:'skin',farm:0xfbf8ff,hand:'skin'},
  x:c=>{X.skirt(0xfbf8ff,.36,.3,12,.07,{c2:c,defs:['GRAD','USE_T','GLITTER']});X.belt(c,null,.06,.01);X.wingsFeather(0xfbf8ff,0xffffff,1.15);X.halo(c);X.cuffs(c,.034,-.1);
    sparkleFx(()=>new THREE.Color(c).lerp(new THREE.Color(0xffffff),Math.random()*.6),9)}},
 {n:'Démone',f:1,main:0xc42a3a,r:{top:0x2a1a2e,bot:0x2a1a2e,thigh:0x1a121e,shin:0x3a1424,foot:0x3a1424,sole:0x120a10,uarm:0x2a1a2e,farm:0x2a1a2e,hand:0x2a1a2e},
  x:c=>{X.skirt(c,.22,.26,9,.07,{c2:0x2a1a2e,defs:['GRAD','USE_T']});X.wingsShape('bat',0x3a1a3a,c,1.05);X.horns(0x2a1a2e);X.tailDevil(0x2a1a2e);X.belt(c,null,.05,.01);
    emitter(pel,14,v=>PA.emit(v.x+rnd(-.35,.35),v.y+rnd(-.9,.4),v.z+rnd(-.35,.35),0,rnd(.3,.7),0,{c:Math.random()<.5?c:0xff7a2a,s:rnd(.03,.06),life:rnd(.8,1.5),sw:.3}))}},
 {n:'Phénix de feu',f:1,main:0xff7a1a,r:{top:0xe8452a,bot:0xe8452a,thigh:0x3a1a1a,shin:0xffb02e,foot:0xffb02e,sole:0x5a1a0a,uarm:'skin',farm:0xffb02e,hand:'skin'},
  x:c=>{X.skirt(0xe8331e,.32,.3,14,.07,{c2:0xffd23a,defs:['GRAD','FLAME','GLOW']});X.wingsShape('fire',0xff3a1a,0xffe04a,1.15);X.trail('fire',.16);
    [arms[0].hd,arms[1].hd,legs[0].a,legs[1].a].forEach(b=>emitter(b,16,v=>PA.emit(v.x+rnd(-.03,.03),v.y,v.z+rnd(-.03,.03),rnd(-.1,.1),rnd(.4,.9),rnd(-.1,.1),{c:Math.random()<.5?0xff5a1a:0xffc23a,s:rnd(.05,.09),life:rnd(.3,.6),gr:-.8})))}},
 {n:'Arc-en-ciel',f:1,main:0xffffff,r:{top:['M',{defs:['RAINBOWY']}],bot:['M',{defs:['RAINBOWY']}],thigh:0xffffff,shin:['M',{defs:['RAINBOWY']}],foot:0xffffff,sole:0xff6ab0,uarm:['M',{defs:['RAINBOWY']}],farm:0xffffff,hand:'skin'},
  x:c=>{X.skirt(0xffffff,.3,.28,14,.07,{defs:['RAINBOW','USE_T']});X.trail('rainbow',.2);X.bow(0xff6ab0,.325,1.2);
    sparkleFx(()=>hueC(Math.random()),12);emitter(legs[0].a,6,v=>PN.emit(v.x,v.y+.03,v.z,rnd(-.2,.2),rnd(.1,.3),rnd(-.2,.2),{c:0xffffff,s:.12,life:.8,gr:1.5}))}},
 {n:'Galaxie',f:1,main:0xb05cff,r:{top:[0x1a1446,{defs:['GALAXY'],c2:'M'}],bot:[0x1a1446,{defs:['GALAXY'],c2:'M'}],thigh:[0x1a1446,{defs:['GALAXY'],c2:'M'}],shin:[0x1a1446,{defs:['GALAXY'],c2:'M'}],foot:0x1a1446,sole:0x0c0a20,uarm:[0x1a1446,{defs:['GALAXY'],c2:'M'}],farm:[0x1a1446,{defs:['GALAXY'],c2:'M'}],hand:'skin'},
  x:c=>{X.skirt(0x1a1446,.5,.32,14,.07,{c2:c,defs:['GALAXY']});X.orbit([0xffb347,0x7fd8ff,c,0xff7ab8]);X.trail('stars',.14);
    sparkleFx(()=>Math.random()<.5?0xffffff:c,14)}},
 {n:'Reine des glaces',f:1,main:0x9fd8ff,r:{top:[0xcfeeff,{spec:.9,defs:['GLITTER']}],bot:[0xcfeeff,{spec:.9}],thigh:0xe8f6ff,shin:'M',foot:'M',sole:0x5a8ab0,uarm:'skin',farm:[0xe8f6ff,{defs:['CRYSTAL']}],hand:'skin'},
  x:c=>{X.skirt(0xcfeeff,.86,.36,18,.08,{c2:0xffffff,defs:['GRAD','USE_T','CRYSTAL']});X.spikes(c);X.cape(0xe8f6ff,c,.85);X.trail('ice',.15);
    emitter(pel,10,v=>PN.emit(v.x+rnd(-1.2,1.2),v.y+rnd(.8,1.6),v.z+rnd(-1.2,1.2),0,-rnd(.2,.4),0,{c:0xffffff,s:rnd(.05,.09),life:3,h:5,sw:.3}))}},
 {n:'Mecha néon',f:1,main:0x3ff0ff,r:{top:[0x1a1d2a,{defs:['NEON'],c2:'M'}],bot:[0x1a1d2a,{defs:['NEON'],c2:'M'}],thigh:[0x23273a,{defs:['NEON'],c2:'M'}],shin:[0x1a1d2a,{defs:['NEON'],c2:'M'}],foot:0x1a1d2a,sole:'M',uarm:[0x23273a,{defs:['NEON'],c2:'M'}],farm:[0x1a1d2a,{defs:['NEON'],c2:'M'}],hand:0x1a1d2a},
  x:c=>{X.jetpack(0x23273a,c);X.armor(0x2a2f44,c)}},
 {n:'Fée papillon',f:1,main:0xff8ad8,r:{top:0xbff0d0,bot:0xbff0d0,thigh:'skin',shin:0x8fd8a8,foot:0x8fd8a8,sole:0x4a8a5a,uarm:'skin',farm:'skin',hand:'skin'},
  x:c=>{X.petalSkirt(c,0xfff0fa);X.wingsShape('butterfly',c,0x7fd8ff,1);X.belt(0x8fd8a8,null,.08,.01);
    emitter(pel,6,v=>PN.emit(v.x+rnd(-1,1),v.y+rnd(.6,1.4),v.z+rnd(-1,1),0,-rnd(.15,.3),0,{c:Math.random()<.5?c:0xffffff,s:rnd(.06,.1),life:3,h:3,sw:.5}));sparkleFx(()=>0xfff4a0,6)}},
 {n:'Tempête électrique',f:1,main:0x7fd8ff,r:{top:[0x1f2a5a,{defs:['NEON'],c2:'M'}],bot:0x1f2a5a,thigh:0x141a3a,shin:[0x1f2a5a,{defs:['NEON'],c2:'M'}],foot:0x141a3a,sole:'M',uarm:0x1f2a5a,farm:[0x1f2a5a,{defs:['NEON'],c2:'M'}],hand:0x141a3a},
  x:c=>{X.lightning(c);X.skirt(0x1f2a5a,.22,.2,10,.07,{c2:c,defs:['GRAD','USE_T']});X.jacket(0x141a3a,c,false)}},
 {n:'Ombre ninja',f:1,main:0xd23b4b,r:{top:0x1d1b26,bot:0x1d1b26,thigh:0x1d1b26,shin:0x2a2833,foot:0x1d1b26,sole:0x0a0a10,uarm:0x1d1b26,farm:0x2a2833,hand:0x1d1b26},
  x:c=>{X.scarf(c,true);X.belt(c,null,.05,.012);X.vcollar(0x2a2833);
    emitter(pel,16,v=>PN.emit(v.x+rnd(-.3,.3),.05,v.z+rnd(-.3,.3),rnd(-.1,.1),rnd(.2,.5),rnd(-.1,.1),{c:0x3a3448,s:rnd(.15,.3),life:rnd(.8,1.4),gr:1.5}))}},
];
let outfitIdx=0,outfitMain=null;
function applyOutfit(i,main){clearOutfit();outfitIdx=i;const O=OUT[i];outfitMain=main!=null?main:O.main;
  Object.keys(RG).forEach(k=>{const m=regMat(O.r[k],outfitMain);RG[k].forEach(x=>x.material=m)});O.x(outfitMain)}

/* ================= HAIR ================= */
let HR={objs:[],fx:[]};
const hairRoot=G(sk),tailRoot=G(hg);
const hAdd=o=>{HR.objs.push(o);return o},hFx=f=>HR.fx.push(f);
function clearHair(){freeObj(HR.objs);HR={objs:[],fx:[]}}
let hairCol=0xe4e6f0,hairIdx=0;
const HC=new V3(0,.1,0);
const dir=(th,ph,r)=>new V3(Math.sin(th)*Math.sin(ph)*r,.1+Math.cos(th)*r,Math.sin(th)*Math.cos(ph)*r);
const hm=o=>T(hairCol,Object.assign({spec:1,ds:true},o||{}));
const L=(pts,r0,flat,m,par=hairRoot,w=.0022,c=HC,seg,rad,pw)=>hAdd(M(lock(pts,r0,flat,c,seg,rad,pw),m,par,null,null,w));
function caps(m,back=.8){hAdd(M(new THREE.SphereGeometry(.107,40,24,0,TAU,0,PI*.5),m,hairRoot,[0,.1,0],null,.002));hAdd(M(new THREE.SphereGeometry(.106,40,24,PI/2+1,TAU-2,0,PI*back),m,hairRoot,[0,.1,-.003],null,.002))}
function bangs(m,len=0){for(let i=-5;i<=5;i++){const ph=i*.17,sg=Math.sign(i),tip=1.5+(i%2===0?.06:0)+.02*Math.abs(i)+len;L([dir(.3,ph*.5,.104),dir(.85,ph*.8,.121),dir(1.2,ph*.93,.118),dir(tip,ph+.07*sg,.11)],.028,.45,m)}}
function sides(m,drop=.07){[-1,1].forEach(s=>{L([dir(.6,s*.9,.108),dir(1.3,s*1.0,.121),dir(1.9,s*1.0,.116),dir(2.3,s*.95,.112).add(new V3(0,-drop,0))],.032,.5,m);
  L([dir(.6,s*1.45,.108),dir(1.4,s*1.5,.122),dir(2.1,s*1.5,.115),dir(2.45,s*1.45,.105)],.04,.5,m)})}
function backs(m,end=2.45,r0=.046,rad=.1){[1.9,2.25,2.6,PI,3.68,4.03,4.38].forEach(ph=>L([dir(.5,ph,.108),dir(1.3,ph,.123),dir(2.1,ph,.113),dir(end,ph,rad)],r0,.5,m))}
function ahogeL(m){const g=hAdd(G(sk,[0,.205,.02]));hAdd(M(lock([[0,0,0],[.005,.035,.01],[.02,.055,-.01],[.03,.045,-.035]],.009,.6,new V3(0,-.1,0)),m,g,null,null,.0015));hFx((dt,t)=>g.rotation.z=.15*Math.sin(t*2.3))}
function longFall(m,len=.45,spreadZ=0,float=0){ /* long locks down the back, m should sway (TAIL) */
  [1.75,2.1,2.45,2.8,PI,3.48,3.83,4.18,4.53].forEach((ph,i)=>{const a=dir(.5,ph,.108),b=dir(1.3,ph,.125),c=dir(2.0,ph,.122);const x=c.x*1.08,z=c.z*1.05-spreadZ;
    L([a,b,c,new V3(x*1.1,-.05+float*.1,z-.01),new V3(x*1.15,-len*.5+float*.3,z-.02-float*.1),new V3(x*1.1+(i%2?.01:-.01),-len+float*.6,z-.02-float*.25)],.05,.55,m)})}
function tail(m,anchor,dirx,len=.6,sway='TAIL'){const tg=hAdd(G(tailRoot,anchor));
  for(let i=0;i<7;i++){const s=new V3((i-3)*.012,(i%2)*.01,(i%3)*.006);const P=(x,y,z,k)=>new V3(x,y,z).add(s.clone().multiplyScalar(k));
    hAdd(M(lock([P(0,0,0,.3),P(dirx*.04,.03,-.07,1),P(dirx*.08,-.06,-.14,1.3),P(dirx*.1,-.25*len/.6,-.15,1.7),P(dirx*.1,-.45*len/.6,-.11,2),P(dirx*.08+.01*(i-3),-len,-.07,2.2)],i===3?.04:.032,.8,new V3(0,-.2,.25)),m,tg,null,null,.0022))}
  return tg}
const HAIRS=[
 {n:'Queue de cheval',b(){const m=hm(),mt=hm({tail:true,ds:false});caps(m);bangs(m);sides(m);backs(m);ahogeL(m);const tg=tail(mt,[0,.205,-.065],0);hAdd(M(new THREE.TorusGeometry(.03,.012,8,16),Mt(0xd9a441),tg,[0,0,0],[.6,0,0],.002))}},
 {n:'Carré court',b(){const m=hm();caps(m,.75);bangs(m);[-1,1].forEach(s=>{L([dir(.6,s*.9,.108),dir(1.3,s*1.0,.124),dir(1.95,s*1.0,.12),dir(2.25,s*.88,.1)],.036,.55,m);L([dir(.6,s*1.4,.108),dir(1.4,s*1.45,.126),dir(2.05,s*1.45,.12),dir(2.3,s*1.35,.098)],.046,.55,m)});
   [1.85,2.2,2.55,2.9,PI,3.38,3.73,4.08,4.43].forEach(ph=>L([dir(.5,ph,.108),dir(1.3,ph,.126),dir(2.0,ph,.122),dir(2.3,ph,.098)],.055,.55,m));ahogeL(m)}},
 {n:'Longs lâchés',b(){const m=hm(),mt=hm({tail:true});caps(m);bangs(m);[-1,1].forEach(s=>L([dir(.6,s*.95,.108),dir(1.3,s*1.02,.122),dir(1.95,s*1.0,.12),new V3(s*.1,-.08,.05),new V3(s*.11,-.28,.04),new V3(s*.1,-.42,.03)],.034,.5,mt));longFall(mt,.5);ahogeL(m)}},
 {n:'Couettes',b(){const m=hm();caps(m);bangs(m);sides(m,.02);backs(m,2.35);ahogeL(m);
   [[-1,'TAIL'],[1,'TAIL2']].forEach(([s,k])=>{const mt=T(hairCol,{spec:1,defs:[k]});const tg=tail(mt,[s*.085,.19,-.03],s,.62);
     hAdd(M(SPH(.02),Mt(0xd23b4b),tg,[0,0,0],null,.002));[-1,1].forEach(q=>hAdd(M(new THREE.ConeGeometry(.02,.045,4),Mt(0xd23b4b),tg,[q*.025,.01,0],[0,0,q*PI/2],.002)))})}},
 {n:'Chignon',b(){const m=hm();caps(m,.85);bangs(m);sides(m);backs(m,2.2,.05,.105);ahogeL(m);
   const bn=hAdd(M(SPH(.058,20,16),m,tailRoot,[0,.21,-.095],null,.003));bn.scale.set(1,.9,.85);
   for(let i=0;i<6;i++){const a=i/6*TAU;hAdd(M(new THREE.TorusGeometry(.04,.006,6,16,PI),m,bn,[0,0,0],[a,PI/2,0],0))}
   [-1,1].forEach(s=>hAdd(M(new THREE.CylinderGeometry(.004,.004,.2,6),Mt(0x6b3a2a),tailRoot,[s*.03,.24,-.11],[.3,0,s*.9],.002)));hAdd(M(SPH(.012),Mt(0xd23b4b),tailRoot,[.06,.29,-.12],null,.002))}},
 /* ---- incredible ---- */
 {n:'Flammes',f:1,b(){const m=T(0xe8331e,{c2:0xffd23a,defs:['GRAD','FLAME','GLOW'],ds:true});const mc=T(0xc8261a,{bias:.3,ds:true});caps(mc);
   for(let i=-4;i<=4;i++){const ph=i*.2;L([dir(.3,ph*.5,.104),dir(.9,ph*.8,.12),dir(1.3,ph,.114)],.026,.45,m)}
   for(let k=0;k<14;k++){const ph=k/14*TAU,th=.35+(k%3)*.18;const a=dir(th,ph,.104),b=dir(th*.6,ph,.15).add(new V3(0,.05,0));L([a,b,new V3(b.x*1.25,b.y+.08+(k%2)*.03,b.z*1.15-.04),new V3(b.x*1.5,b.y+.15+(k%3)*.04,b.z*1.3-.1)],.035,.7,m)}
   const v=new V3();hFx((dt,t)=>{if(Math.random()<.7){wp(AN.head,v);PA.emit(v.x+rnd(-.08,.08),v.y+rnd(0,.15),v.z+rnd(-.08,.08),rnd(-.1,.1),rnd(.6,1.1),rnd(-.1,.1),{c:Math.random()<.5?0xff5a1a:0xffd23a,s:rnd(.06,.1),life:rnd(.3,.6),gr:-.7})}})}},
 {n:'Cristal',f:1,b(){const m=T(0xa8e4ff,{defs:['CRYSTAL'],spec:1,tint:0x8fa0d8,bias:.15});const mb=hm({});setC(mb,0x9fd8f0);caps(mb);bangs(mb);
   for(let k=0;k<16;k++){const ph=k/16*TAU,th=.3+(k%4)*.22;const p=dir(th,ph,.1),n=p.clone().sub(HC).normalize();const g=facet(new THREE.ConeGeometry(.024+(k%3)*.008,.12+(k%4)*.05,5));
     const c=hAdd(M(g,m,hairRoot,null,null,.002));c.quaternion.setFromUnitVectors(new V3(0,1,0),n.add(new V3(0,.6,0)).normalize());c.position.copy(p).addScaledVector(n,.05)}
   const v=new V3();hFx(()=>{if(Math.random()<.25){wp(AN.head,v);PA.emit(v.x+rnd(-.15,.15),v.y+rnd(-.05,.15),v.z+rnd(-.15,.15),0,.1,0,{c:0xdff6ff,s:.07,life:.5,h:1})}})}},
 {n:'Pointes dorées',f:1,b(){const m=T(0xffd84a,{spec:1,bias:.3,tint:0xd8a050,ds:true});caps(m);
   for(let i=-3;i<=3;i++){const ph=i*.22;L([dir(.35,ph*.5,.104),dir(.95,ph*.85,.122),dir(1.35,ph,.115)],.03,.5,m)}
   for(let k=0;k<11;k++){const ph=PI+(k-5)*.32,th=.25+(k%2)*.3;const a=dir(th,ph,.1);L([a,a.clone().add(new V3(a.x*.5,.08,a.z*.4-.03)),a.clone().add(new V3(a.x*1.2,.18+(k%3)*.04,a.z*1.1-.1))],.05,.8,m,hairRoot,.0025,HC,14,7,1)}
   const v=new V3();hFx((dt,t)=>{wp(pel,v);for(let i=0;i<2;i++){const a=Math.random()*TAU;PA.emit(v.x+Math.cos(a)*.35,v.y-.9,v.z+Math.sin(a)*.35,0,rnd(1.5,2.5),0,{c:Math.random()<.6?0xffe066:0xffffff,s:rnd(.04,.08),life:.7})}})}},
 {n:'Galaxie',f:1,b(){const m=T(0x1c1650,{c2:0xd06cff,defs:['GALAXY'],ds:true}),mw=T(0x1c1650,{c2:0xd06cff,defs:['GALAXY','WAVE'],ds:true});caps(m);bangs(m);
   [-1,1].forEach(s=>L([dir(.6,s*.95,.108),dir(1.3,s*1.02,.122),dir(1.95,s*1.0,.12),new V3(s*.12,-.08,.05),new V3(s*.14,-.3,.04),new V3(s*.12,-.5,.02)],.036,.5,mw));longFall(mw,.85,.02);
   const v=new V3();hFx(()=>{if(Math.random()<.5){wp(hg,v);PA.emit(v.x+rnd(-.2,.2),v.y+rnd(-.8,.1),v.z+rnd(-.25,-.05),0,rnd(-.05,.1),0,{c:Math.random()<.5?0xffffff:0xd06cff,s:rnd(.03,.06),life:1.2,h:1})}})}},
 {n:'Arc-en-ciel flottant',f:1,b(){const m=T(0xffffff,{defs:['RAINBOW','USE_T'],ds:true}),mw=T(0xffffff,{defs:['RAINBOW','WAVE'],ds:true});caps(T(0xff9ad0,{spec:1,ds:true}));bangs(m);
   [1.4,1.75,2.1,2.45,2.8,PI,3.48,3.83,4.18,4.53,4.88].forEach((ph,i)=>{const a=dir(.5,ph,.108),b=dir(1.2,ph,.13),o=new V3(Math.sin(ph),0,Math.cos(ph));
     L([a,b,b.clone().addScaledVector(o,.05).add(new V3(0,.04,-.05)),b.clone().addScaledVector(o,.1).add(new V3(0,.14+(i%3)*.03,-.15)),b.clone().addScaledVector(o,.13).add(new V3(0,.26+(i%2)*.05,-.28))],.045,.6,mw)});
   const v=new V3();hFx(()=>{if(Math.random()<.3){wp(hg,v);PN.emit(v.x+rnd(-.4,.4),v.y+rnd(-.1,.4),v.z+rnd(-.4,.4),0,.2,0,{c:hueC(Math.random()),s:.09,life:1.5,h:4,sw:.2})}})}},
];
function applyHair(i){clearHair();hairIdx=i;HAIRS[i].b()}
