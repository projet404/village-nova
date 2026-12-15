'use strict';
/* ===== companions v2: sculpted heads, painted anime eyes, articulated legs, physical tails ===== */
const STAGES=['Bébé','Jeune','Adulte'];
const PETS=[
 {n:'Chat',k:'quad',fur:0xb3b7c9,belly:0xfff6fa,eye:'#7fd86a',pup:'slit',nose:'#ff8aa8',sn:.02,snW:.03,ex:.044,ey:.012,ny:-.028,mouth:'w',marks:'tabby',ear:'cat',tail:'cat',L:.34,bR:.095,legH:.2,legR:.026,size:1,whisk:1,fierce:1},
 {n:'Chien',k:'quad',fur:0xe8a35c,belly:0xfff6ea,eye:'#5a3420',pup:'round',nose:'#2a1a24',sn:.05,snW:.034,ex:.046,ey:.018,ny:-.03,mouth:'dog',marks:'shiba',ear:'shiba',tail:'curl',L:.36,bR:.105,legH:.21,legR:.03,size:1.1,ruff:1},
 {n:'Renard',k:'quad',fur:0xf2772a,belly:0xfffaf2,eye:'#ffb02e',pup:'slit',nose:'#2a1a24',sn:.07,snW:.026,ex:.045,ey:.02,ny:-.03,mouth:'w',marks:'fox',ear:'fox',tail:'fox',L:.36,bR:.092,legH:.22,legR:.024,size:1.05,legC:0x3a2630,whisk:1,ruff:1,fierce:1},
 {n:'Lapin',k:'quad',fur:0xfbf7f4,belly:0xffffff,eye:'#d23b6b',pup:'round',nose:'#ff8aa8',sn:.015,snW:.03,ex:.046,ey:.008,ny:-.03,mouth:'w',marks:'blush',ear:'rabbit',tail:'pom',L:.26,bR:.12,legH:.13,legR:.03,size:.9,hop:1,whisk:1},
 {n:'Panda',k:'quad',fur:0xfbfaf8,belly:0xffffff,eye:'#1a1424',pup:'round',nose:'#1a1424',sn:.035,snW:.04,ex:.045,ey:.008,ny:-.035,mouth:'w',marks:'panda',ear:'panda',tail:'stub',L:.38,bR:.145,legH:.17,legR:.045,size:1.15,legC:0x23202c,band:1},
 {n:'Hibou',k:'bird',fur:0xa77c56,belly:0xf2e2c8,eye:'#ffb02e',owl:1,size:1,fierce:1},
 {n:'Dragon',k:'quad',fur:0x3fae86,belly:0xf2e2a0,eye:'#ffd23a',pup:'slit',nose:'#1f5a48',sn:.075,snW:.042,ex:.048,ey:.025,ny:-.03,mouth:'fang',marks:'dragon',ear:'dragon',tail:'dragon',L:.42,bR:.11,legH:.21,legR:.034,size:1.15,wings:1,spikes:1,neck:.06,scales:1,fierce:1},
 {n:'Licorne',k:'quad',fur:0xfbf8ff,belly:0xfbf8ff,eye:'#9a5cff',pup:'round',nose:'#e0a8c0',sn:.1,snW:.038,ex:.05,ey:.05,ny:-.045,es:.95,mouth:'horse',marks:'blush',ear:'horse',tail:'mane',L:.42,bR:.115,legH:.32,legR:.026,size:1.2,horn:1,neck:.14,hoof:0xffd84a},
 {n:'Phénix',k:'bird',fur:0xe8452a,belly:0xffb02e,eye:'#ffe04a',phoenix:1,size:1.1,fierce:1},
 {n:'Kitsune céleste',k:'quad',fur:0xf6f8ff,belly:0xffffff,eye:'#5ad8ff',pup:'slit',nose:'#2a1a34',sn:.065,snW:.026,ex:.045,ey:.02,ny:-.03,mouth:'w',marks:'kitsune',ear:'fox',tail:'multi',L:.36,bR:.092,legH:.22,legR:.024,size:1.1,legC:0xbfe8ff,whisk:1,ruff:1,spirit:1,fierce:1},
];
let pet=null;
const FORMS=[['Minou','Félin','Lynx astral'],['Chiot','Shiba','Loup gardien'],['Renardeau','Renard','Renard de feu'],['Lapinou','Lapin','Lapin lunaire'],['Pandou','Panda','Panda maître'],['Plumichou','Hibou','Grand-duc astral'],['Dragonnet','Dragon','Dragon royal'],['Poulain','Licorne','Alicorne'],['Poussin de braise','Phénix','Phénix solaire'],['Kitsu','Kitsune','Kyūbi céleste']];
const ADULT=[{fur:0x5a6aa8,belly:0xbfe8ff,eye:'#7fe8ff',ruff:1,ex2:'lynx'},{fur:0x6a7aa0,belly:0xffffff,eye:'#5ad8ff',pup:'slit',fierce:1,ex2:'wolf',marks:'wolf'},{fur:0xe8501a,ex2:'flamefox'},{fur:0xd8ccff,eye:'#ffd23a',ex2:'moon'},{ex2:'master'},{fur:0x2e2e70,belly:0x5a5aa8,eye:'#ffd23a',ex2:'astral'},{fur:0x2a8a6a,ex2:'royal'},{ex2:'alicorn'},{fur:0xffa82a,belly:0xffe04a,ex2:'solar'},{ex2:'kyubi'}];
const BABY=[{},{},{},{},{},{},{ex2:'egg'},{horn:0},{},{}];

/* ---- sculpted head with snout ---- */
function petHead(D){const g=new THREE.SphereGeometry(.1,GFX.low?40:64,GFX.low?30:48),p=g.attributes.position,v=new V3(),sn=(D.mouth==='horse'?0:(D.sn||0)*.6),w=D.snW||.03,sy=(D.ny||-.03)+.008;
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=v.clone().normalize();
    if(D.mouth==='horse'){v.x*=.9;const fz=clamp((n.z-.05)/.95,0,1),fy=clamp((.4-n.y)/.9,0,1),f=fz*fz*(3-2*fz)*fy;v.z+=.135*f;v.y-=.032*f-.01*fz*(1-fy);v.x*=1-.42*f;if(n.y>.55)v.y+=.006;p.setXYZ(i,v.x,v.y,v.z);continue}
    if(n.y<0)v.x*=1-.18*(-n.y);
    if(n.z>0){const gx=Math.exp(-(v.x*v.x)/(2*w*w)),gy=Math.exp(-((v.y-sy)**2)/(2*(w*.85)**2));v.z+=sn*gx*gy*Math.sqrt(n.z);v.y-=sn*.15*gx*gy}
    if(D.ruff||D.k==='bird'){const ch=Math.exp(-((v.y+.04)**2)/.0012)*Math.max(0,Math.abs(n.x)-.4);v.x*=1+ch*.25}
    p.setXYZ(i,v.x,v.y,v.z)}
  g.computeVertexNormals();return g}
/* ---- painted face ---- */
const PP=(x,y)=>[(x/.24+.5)*1024,(1-(y+.12)/.24)*1024];
function aEye(c,x,y,s,k,col,pup,fierce,ex){
  c.save();c.translate(x,y);c.scale(s*k,k);c.lineCap='round';c.lineJoin='round';const ink='#1a1424';c.strokeStyle=ink;
  if(ex==='blink'){c.lineWidth=14;c.beginPath();c.moveTo(-62,4);c.quadraticCurveTo(0,30,64,0);c.stroke();c.restore();return}
  if(ex==='happy'){c.lineWidth=14;c.beginPath();c.moveTo(-60,20);c.quadraticCurveTo(0,-46,60,20);c.stroke();c.restore();return}
  const shape=()=>{c.beginPath();if(fierce){c.moveTo(-66,8);c.quadraticCurveTo(-30,-44,70,-50);c.quadraticCurveTo(86,10,36,56);c.quadraticCurveTo(-40,64,-66,8);c.closePath()}else c.ellipse(0,0,60,70,0,0,7)};
  shape();c.fillStyle='#fdfbff';c.fill();c.save();shape();c.clip();
  const g=c.createRadialGradient(4,14,6,4,6,64);g.addColorStop(0,'#fff8e0');g.addColorStop(.35,col);g.addColorStop(.85,col);g.addColorStop(1,'#120c1c');
  c.fillStyle=g;c.beginPath();c.ellipse(4,6,52,62,0,0,7);c.fill();
  c.fillStyle='#120c1c';c.beginPath();if(pup==='slit')c.ellipse(4,6,fierce?7:11,46,0,0,7);else c.ellipse(4,8,25,30,0,0,7);c.fill();
  c.fillStyle='rgba(40,20,50,.45)';c.beginPath();c.ellipse(0,-58,110,38,0,0,7);c.fill();
  c.fillStyle='#fff';c.beginPath();c.ellipse(-20,-22,17,21,-.3,0,7);c.fill();c.beginPath();c.arc(24,28,9,0,7);c.fill();c.beginPath();c.arc(28,-8,4,0,7);c.fill();
  c.restore();
  c.lineWidth=13;c.beginPath();if(fierce){c.moveTo(-68,10);c.quadraticCurveTo(-30,-46,72,-52);c.lineTo(96,-40)}else{c.ellipse(0,0,60,70,0,PI*1.08,PI*1.92);c.moveTo(48,-42);c.lineTo(70,-56)}c.stroke();
  c.restore()}
function drawPetFace(c,D,st,ex){c.clearRect(0,0,1024,1024);c.lineCap='round';
  const fierce=D.fierce&&st===2,k=[1.42,1.2,1.02][st]*(D.es||1);
  const furHex='#'+new THREE.Color(D.fur).getHexString();
  if(D.marks==='panda')[-1,1].forEach(s=>{const[x,y]=PP(s*D.ex,D.ey-.004);c.save();c.translate(x,y);c.rotate(s*.45);c.fillStyle='#23202c';c.beginPath();c.ellipse(0,0,95,125,0,0,7);c.fill();c.restore()});
  if(D.marks==='fox'||D.marks==='kitsune'||D.marks==='shiba'){c.fillStyle='rgba(255,255,255,.96)';[-1,1].forEach(s=>{const[x,y]=PP(s*.045,-.038);c.beginPath();c.ellipse(x,y,140,110,s*.3,0,7);c.fill()});const[x0,y0]=PP(0,-.05);c.beginPath();c.ellipse(x0,y0,120,120,0,0,7);c.fill()}
  if(D.marks==='shiba'){c.fillStyle='rgba(255,255,255,.95)';[-1,1].forEach(s=>{const[x,y]=PP(s*.032,D.ey+.03);c.beginPath();c.ellipse(x,y,26,18,0,0,7);c.fill()})}
  if(D.marks==='tabby'){c.fillStyle='rgba(70,72,96,.45)';[-1,0,1].forEach(i=>{const[x,y]=PP(i*.018,.075);c.beginPath();c.ellipse(x,y,14,52,i*.2,0,7);c.fill()});[-1,1].forEach(s=>{for(let j=0;j<2;j++){const[x,y]=PP(s*(.085),-.005-j*.02);c.beginPath();c.ellipse(x,y,40,10,s*.3,0,7);c.fill()}})}
  if(D.marks==='kitsune'){c.strokeStyle='#e8344a';c.lineWidth=10;[-1,1].forEach(s=>{const[x,y]=PP(s*.05,D.ey+.038);c.beginPath();c.moveTo(x-s*50,y+10);c.quadraticCurveTo(x,y-30,x+s*60,y-6);c.stroke()});
    c.fillStyle='#5ad8ff';const[x,y]=PP(0,.07);c.beginPath();c.moveTo(x,y-34);c.lineTo(x+16,y);c.lineTo(x,y+34);c.lineTo(x-16,y);c.closePath();c.fill()}
  if(D.marks==='wolf'){c.strokeStyle='#5ad8ff';c.lineWidth=12;[-1,1].forEach(s=>{for(let j=0;j<2;j++){const[x,y]=PP(s*(D.ex+.02),D.ey-.03-j*.014);c.beginPath();c.moveTo(x-s*10,y);c.lineTo(x+s*60,y+10);c.stroke()}})}
  if(D.marks==='dragon'){c.strokeStyle='rgba(20,60,50,.75)';c.lineWidth=12;[-1,1].forEach(s=>{const[x,y]=PP(s*D.ex,D.ey+.032);c.beginPath();c.moveTo(x-s*60,y+18);c.lineTo(x+s*55,y-14);c.stroke()});
    c.fillStyle='rgba(255,240,180,.35)';for(let i=0;i<14;i++){const[x,y]=PP(((i*37)%9-4)*.012,.05+((i*53)%5)*.008);c.beginPath();c.arc(x,y,10,0,7);c.fill()}}
  if(st<2||D.marks==='blush'){c.fillStyle='rgba(255,120,150,.32)';[-1,1].forEach(s=>{const[x,y]=PP(s*(D.ex+.02),D.ey-.03);c.beginPath();c.ellipse(x,y,48,22,0,0,7);c.fill()})}
  [-1,1].forEach(s=>{const[x,y]=PP(s*D.ex,D.ey);aEye(c,x,y,s,k,D.eye,D.pup,fierce,ex)});
  if(D.mouth==='horse'){const[mx,my]=PP(0,-.06);const gm=c.createRadialGradient(mx,my,10,mx,my,120);gm.addColorStop(0,'rgba(250,222,240,.85)');gm.addColorStop(.6,'rgba(250,222,240,.55)');gm.addColorStop(1,'rgba(250,222,240,0)');
    c.fillStyle=gm;c.beginPath();c.ellipse(mx,my,175,120,0,0,7);c.fill();c.fillStyle='#b0607e';[-1,1].forEach(s=>{const[x,y]=PP(s*.019,-.052);c.beginPath();c.ellipse(x,y,15,24,s*.35,0,7);c.fill()});
    c.strokeStyle='#9a4a64';c.lineWidth=7;c.beginPath();const[sx,sy]=PP(0,-.083);c.moveTo(sx-40,sy-6);c.quadraticCurveTo(sx,sy+(ex==='happy'?26:10),sx+40,sy-6);c.stroke();return}
  if(D.sn>=.05)return;
  const[nx,ny]=PP(0,D.ny);c.fillStyle=D.nose;
  if(D.mouth==='horse'){c.fillStyle='#b07890';[-1,1].forEach(s=>{c.beginPath();c.ellipse(nx+s*24,ny,7,11,s*.45,0,7);c.fill()});c.strokeStyle='#8a4a62';c.lineWidth=5;c.beginPath();c.moveTo(nx-18,ny+44);c.quadraticCurveTo(nx,ny+54,nx+18,ny+44);c.stroke()}
  else{c.beginPath();c.moveTo(nx-24,ny-12);c.quadraticCurveTo(nx,ny-20,nx+24,ny-12);c.quadraticCurveTo(nx+6,ny+16,nx,ny+16);c.quadraticCurveTo(nx-6,ny+16,nx-24,ny-12);c.fill();
    c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.ellipse(nx-7,ny-8,7,4,0,0,7);c.fill();
    c.strokeStyle='#3a1a2a';c.lineWidth=6;c.beginPath();c.moveTo(nx,ny+16);c.lineTo(nx,ny+30);
    if(ex==='happy'||D.mouth==='dog'){c.moveTo(nx-36,ny+28);c.quadraticCurveTo(nx-18,ny+50,nx,ny+30);c.quadraticCurveTo(nx+18,ny+50,nx+36,ny+28);c.stroke();
      if(ex==='happy'||D.mouth==='dog'){c.fillStyle='#ff7a9a';c.beginPath();c.ellipse(nx,ny+46,14,16,0,0,7);c.fill()}}
    else if(D.mouth==='fang'){c.moveTo(nx-60,ny+22);c.quadraticCurveTo(nx,ny+52,nx+60,ny+22);c.stroke();c.fillStyle='#fff';[-1,1].forEach(s=>{c.beginPath();c.moveTo(nx+s*36,ny+32);c.lineTo(nx+s*28,ny+56);c.lineTo(nx+s*22,ny+36);c.fill()})}
    else{c.moveTo(nx-30,ny+26);c.quadraticCurveTo(nx-14,ny+42,nx,ny+30);c.quadraticCurveTo(nx+14,ny+42,nx+30,ny+26);c.stroke()}}
}
function drawBirdFace(c,D,st,ex){c.clearRect(0,0,1024,1024);const fierce=D.fierce&&st===2;
  if(D.owl){c.fillStyle='#f6e6cc';[-1,1].forEach(s=>{const[x,y]=PP(s*.042,.0);c.beginPath();c.arc(x,y,150,0,7);c.fill()});c.strokeStyle='rgba(120,80,50,.5)';c.lineWidth=8;[-1,1].forEach(s=>{const[x,y]=PP(s*.042,.0);c.beginPath();c.arc(x,y,150,0,7);c.stroke()});
    c.fillStyle='rgba(90,60,40,.6)';const[x,y]=PP(0,.05);c.beginPath();c.moveTo(x-140,y-40);c.lineTo(x,y+40);c.lineTo(x+140,y-40);c.lineTo(x+120,y-10);c.lineTo(x,y+70);c.lineTo(x-120,y-10);c.closePath();c.fill()}
  else{c.strokeStyle='#ffd23a';c.lineWidth=10;[-1,1].forEach(s=>{const[x,y]=PP(s*.046,.0);c.beginPath();c.moveTo(x+s*40,y+20);c.quadraticCurveTo(x+s*120,y+10,x+s*170,y-50);c.stroke()})}
  if(st<2){c.fillStyle='rgba(255,120,150,.35)';[-1,1].forEach(s=>{const[x,y]=PP(s*.06,-.03);c.beginPath();c.ellipse(x,y,44,20,0,0,7);c.fill()})}
  const k=(D.owl?1.55:1.15)*[1.25,1.1,1][st];[-1,1].forEach(s=>{const[x,y]=PP(s*(D.owl?.042:.046),D.owl?.0:.008);aEye(c,x,y,s,k,D.eye,'round',fierce,ex)})}

/* ---- builders ---- */
function petMats(D){return{fur:T(D.fur,{tint:0xb0a6d6,defs:D.scales?['SCALES']:[]}),belly:Mt(D.belly,{tint:0xc0b6e0}),leg:D.legC!=null?Mt(D.legC,{tint:0xb0a6d6}):T(D.fur,{tint:0xb0a6d6,defs:D.scales?['SCALES']:[]}),pink:Mt(0xffa3c0),dark:Mt(0x23202c)}}
/* smooth body: Catmull-Rom radii + rounded (capsule-like) ends; bodyR(u) gives the radius at u (0 = rear, 1 = front) */
function bodyR(r,rs,u){const n=rs.length,x=clamp(u*(n+1)-1,0,n-1),i=Math.floor(Math.min(x,n-1.0001)),f=x-i,q=k=>rs[clamp(k,0,n-1)];
  const p0=q(i-1),p1=q(i),p2=q(i+1),p3=q(i+2);const cr=.5*((2*p1)+(-p0+p2)*f+(2*p0-5*p1+4*p2-p3)*f*f+(-p0+3*p1-3*p2+p3)*f*f*f);
  const a=.55,e=Math.max(0,Math.abs(2*u-1)-a)/(1-a);return r*cr*Math.sqrt(Math.max(0,1-e*e))}
function bodyGeo(L,r,rs){const pts=[];const N=30;for(let k=0;k<=N;k++){const u=.5-.5*Math.cos(k/N*PI);pts.push([k===0||k===N?0:bodyR(r,rs,u),-L/2+L*u])}const g=lathe(pts,0,TAU,32);g.rotateX(PI/2);return g}
function legBuild(par,pos,up,lo,r,mat,paw,D,back){const hip=G(par,pos);M(limb(up,[r*1.35,r*1.15,r*.9]),mat,hip,null,null,.005);const knee=G(hip,[0,-up,0]);M(SPH(r*.9,10,8),mat,knee,null,null,0);
  M(limb(lo,[r*.9,r*.78,r*.72]),mat,knee,null,null,.005);const ft=G(knee,[0,-lo,0]);
  if(D.hoof){M(CYL(r*.95,r*1.1,r*1.2,12),Mt(D.hoof,{spec:1}),ft,[0,-r*.3,0],null,.004)}
  else{const p=M(SPH(r*1.15,12,10),paw,ft,[0,-r*.2,r*.45],null,.004);p.scale.set(1,.62,1.35);if(D.n==='Dragon'||D.fierce)[-1,0,1].forEach(i=>M(new THREE.ConeGeometry(r*.25,r*.7,4),Mt(0xf4efe4),ft,[i*r*.45,-r*.35,r*1.6],[PI/2,0,0],0))}
  return{hip,knee,back}}
function buildPetModel(i,st){
  const D=Object.assign({},PETS[i],st===2?ADULT[i]:st===0?BABY[i]:{}),sc=[.55,.76,1][st]*D.size,hs=[1.5,1.22,1][st],lk=[.6,.82,1][st];
  const root=G(null);const sk=G(root);sk.scale.setScalar(sc);
  const P={D,idx:i,form:FORMS[i][st],st,root,sk,legs:[],wings:[],ears:[],phase:0,spd:0,yaw:0,trick:0,y:0,vy:0,sway:new THREE.Vector2(),swv:new THREE.Vector2(),fx:[],face:'normal',lastFace:''};
  const fcv=document.createElement('canvas'),fq=GFX.low?512:1024;fcv.width=fcv.height=fq;const fctx=fcv.getContext('2d');if(fq<1024)fctx.scale(fq/1024,fq/1024);/* mode téléphone : visage en 512 ; ordinateur : 1024 */const ftex=new THREE.CanvasTexture(fcv);ftex.anisotropy=4;
  P.drawFace=ex=>{if(ex===P.lastFace)return;P.lastFace=ex;(D.k==='bird'?drawBirdFace:drawPetFace)(fctx,D,st,ex);ftex.needsUpdate=true};
  const m=petMats(D);const tailM=c=>T(c,{tint:0xb0a6d6,defs:['TAIL3'],ds:true});
  if(D.k==='quad'){
    const L=D.L*[.8,.92,1][st],r=D.bR,lh=D.legH*lk;
    const ctr=G(sk,[0,lh+r*.75,0]);P.ctr=ctr;ctr.userData.y0=ctr.position.y;
    const prof=D.n==='Panda'?[.85,1,1.05,1.05,1,.92]:D.n==='Lapin'?[.95,1.08,1.08,1,.88,.75]:D.n==='Licorne'||D.n==='Dragon'?[.75,.88,.9,.95,1.05,1]:[.78,.92,.86,.88,1,.95];
    const bd=M(bodyGeo(L,r,prof),m.fur,ctr,null,null,.006);bd.scale.set(.92,1,1);
    M(SPH(r*.82,16,12),m.belly,ctr,[0,-r*.28,L*.1],null,0).scale.set(.85,.7,1.6);
    if(D.band)M(new THREE.CapsuleGeometry(r*1.02,L*.12,8,16),m.dark,ctr,[0,.0,L*.22],[PI/2,0,0],0);
    if(D.ruff)for(let k=0;k<9;k++){const a=(k-4)*.32;M(new THREE.ConeGeometry(r*.22,r*.55,5),m.belly,ctr,[Math.sin(a)*r*.55,-r*.15+Math.cos(a*1.3)*r*.12,L/2+r*.1],[PI/2+.35,0,a*.4],.003)}
    if(D.spikes){for(let k=0;k<6;k++)M(new THREE.ConeGeometry(r*.14,r*(.35+.12*st),4),Mt(0xf2e2a0),ctr,[0,r*.98,L*.38-k*L*.16],[-.25,0,0],.003)}
    /* legs */
    const ly=-r*.35;[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([sx,sz],j)=>{const up=lh*.55,lo=lh*.5;
      const lg=legBuild(ctr,[sx*r*.55,ly,sz*L*.32],up,lo,D.legR*[1.25,1.1,1][st]*(sz<0?1.12:1),m.leg,D.legC!=null?m.leg:m.belly,D,sz<0);lg.ph=(j===0||j===3)?0:PI;lg.sz=sz;P.legs.push(lg)});
    /* neck + head */
    const nk=D.neck||0;const hp=G(ctr,[0,r*.55+nk*.8,L/2+r*.15+nk*.35]);P.head=hp;
    if(nk){const ng=M(new THREE.CapsuleGeometry(r*.55,nk*1.3,8,12),m.fur,ctr,[0,r*.4+nk*.45,L/2-r*.05+nk*.12],[.75,0,0],.005);
      if(D.tail==='mane'){const mm=T(0xffffff,{defs:['RAINBOW','USE_T'],ds:true});for(let k=0;k<6;k++)M(lock([[0,r*.25+k*nk*.18,-r*.45+k*.012],[(k%2?.03:-.03),r*.25+k*nk*.18+.03,-r*.75],[(k%2?.05:-.05),r*.05+k*nk*.18,-r*1.05]],.03,.6,new V3(0,0,.3),10,6),mm,ng,null,null,.003)}}
    const hsc=hs*(D.n==='Panda'?1.15:D.n==='Lapin'?1.08:1);
    const head=M(petHead(D),T(D.fur,{tint:0xb0a6d6,bias:.25,face:ftex,defs:D.scales?['SCALES']:[]}),hp,null,null,.006);head.scale.setScalar(hsc);P.headMesh=head;
    if(D.mouth!=='horse'&&D.sn>=.05){const ml=D.sn*1.7,mw=D.snW*1.45,mc=D.n==='Licorne'?Mt(0xffe6f0,{tint:0xc0b6e0}):m.belly;
      const mz=M(SPH(1,20,14),mc,head,[0,D.ny+.004,.06+ml*.45],null,.004);mz.scale.set(mw,mw*.85,ml*.75);
      const ns=M(SPH(1,12,10),Mt(new THREE.Color(D.nose).getHex(),{spec:1}),head,[0,D.ny+.014,.06+ml*1.15],null,0);ns.scale.set(.016,.011,.01);
      M(TOR(mw*.55,.0025,PI,10),Mt(0x3a1a2a),head,[0,D.ny-.01,.06+ml*1.02],[PI/2+.3,0,PI],0);
      if(D.mouth==='fang')[-1,1].forEach(s=>M(new THREE.ConeGeometry(.005,.016,4),Mt(0xffffff),head,[s*mw*.5,D.ny-.016,.06+ml*1.0],[PI,0,0],0));
      if(D.mouth==='horse')[-1,1].forEach(s=>M(SPH(.006,8,6),Mt(0x9a5a7a),head,[s*mw*.4,D.ny+.008,.06+ml*1.15],null,0))}
    const E=(geo,mat,p,rot,inner,sc2)=>{const e=G(head,p,rot);const em=M(geo,mat,e,null,null,.004);if(sc2)em.scale.set(...sc2);if(inner){const im=M(inner,m.pink,e,[0,-.004,.008],null,0);if(sc2)im.scale.set(...sc2)}P.ears.push(e);return e};
    [-1,1].forEach(s=>{
      if(D.ear==='cat'){const e=E(new THREE.ConeGeometry(.045,.085,4),m.fur,[s*.058,.075,-.01],[-.1,s*-.2+PI/4,s*-.32],new THREE.ConeGeometry(.028,.06,4),[1,1,.45]);if(st===2)M(new THREE.ConeGeometry(.008,.04,4),m.dark,e,[0,.06,0],null,0)}
      else if(D.ear==='shiba')E(new THREE.ConeGeometry(.04,.07,4),m.fur,[s*.06,.075,-.01],[-.15,PI/4,s*-.28],new THREE.ConeGeometry(.024,.048,4),[1,1,.5]);
      else if(D.ear==='fox'){const e=E(new THREE.ConeGeometry(.05,.11,4),m.fur,[s*.058,.085,-.015],[-.1,PI/4,s*-.28],new THREE.ConeGeometry(.03,.075,4),[1,1,.45]);M(new THREE.ConeGeometry(.024,.04,4),D.spirit?T(0x5ad8ff,{defs:['GLOW']}):m.dark,e,[0,.04,0],[0,0,0],0).scale.z=.5}
      else if(D.ear==='rabbit'){const e=E(new THREE.CapsuleGeometry(.024,.13*[.8,1,1.1][st],6,10),m.fur,[s*.032,.12,-.02],[st===0?-.9:-.15,0,s*-.15],new THREE.CapsuleGeometry(.014,.1,4,8),[1,1,.45]);e.children[0].position.y=.06;if(e.children[1])e.children[1].position.set(0,.06,.008)}
      else if(D.ear==='panda')E(SPH(.03,12,10),m.dark,[s*.07,.07,-.01],null,null,[1,1,.6]);
      else if(D.ear==='horse')E(new THREE.ConeGeometry(.022,.06,4),m.fur,[s*.045,.09,-.03],[-.2,PI/4,s*-.15],new THREE.ConeGeometry(.012,.04,4),[1,1,.5]);
      else if(D.ear==='dragon'){const hl=[.05,.09,.14][st];M(lock([[s*.04,.07,-.02],[s*.06,.1,-.06],[s*.07,.1+hl*.3,-.06-hl*.6],[s*.06,.12+hl*.6,-.06-hl]],.016,.9,new V3(0,0,0),12,7,.9),Mt(0xf2e2a0,{spec:.6}),head,null,null,.003);
        E(new THREE.ConeGeometry(.02,.06,3),m.belly,[s*.09,.03,-.02],[0,0,s*-1.2],null,[1,1,.4])}});
    if(D.horn){const hl=[.05,.09,.14][st];const h=M(new THREE.ConeGeometry(.014,hl,12),T(0xffe27a,{spec:1,defs:['GLOW']}),head,[0,.1+hl*.35,.04],[.45,0,0],.003);for(let k=0;k<4;k++)M(TOR(.012*(1-k/5),.0025,TAU,12),Mt(0xffd84a),h,[0,-hl*.35+k*hl*.18,0],[PI/2,0,0],0);
      const mm=T(0xffffff,{defs:['RAINBOW','USE_T'],ds:true});for(let k=0;k<4;k++)M(lock([[(k-1.5)*.012,.1,.02],[(k-1.5)*.03,.12,-.02],[(k-1.5)*.04,.06,.06]],.02,.5,new V3(0,0,0),8,6),mm,head,null,null,.002)}
    if(D.whisk){const wm=Mt(st===2&&D.fierce?0x3a3046:0xffffff);[-1,1].forEach(s=>[0,1,2].forEach(j=>{const w=M(CYL(.0012,.0006,.07,4),wm,head,[s*(.04+D.sn*.3),D.ny+.004-j*.008,.085+D.sn*.6],[0,0,s*(PI/2-.12+j*.12)],0);w.position.x+=s*.03}))}
    if(D.spirit){const j=M(new THREE.OctahedronGeometry(.012),T(0x5ad8ff,{defs:['GLOW']}),head,[0,.085,.06],null,0);
      P.fx.push((dt,t,P_)=>{if(Math.random()<.4){const v=new V3();wp(P_.root,v);const a=t*2+Math.random()*TAU;PA.emit(v.x+Math.cos(a)*.35*sc,v.y+.25*sc+Math.random()*.25,v.z+Math.sin(a)*.35*sc,0,.25,0,{c:Math.random()<.6?0x5ad8ff:0xffffff,s:.06,life:1,sw:.3})}})}
    if(st===0&&!D.spirit&&D.n!=='Dragon'&&D.n!=='Licorne'){const b=G(head,[.05,.085,0],[0,0,-.4]);[-1,1].forEach(s=>M(new THREE.ConeGeometry(.012,.026,4),Mt(0xff6ab0),b,[s*.012,0,0],[0,0,s*PI/2],.0015));M(SPH(.006),Mt(0xff6ab0),b,null,null,0)}
    if(st===1&&(D.n==='Chien'||D.n==='Chat'||D.n==='Renard')){M(TOR(r*.62,r*.09,TAU,20),Mt(0xd23b4b),ctr,[0,r*.45,L/2-r*.05],[PI/2-.4,0,0],.003);M(SPH(r*.12,10,8),Mt(0xffd84a,{spec:1}),ctr,[0,r*.05,L/2+r*.38],null,.002)}
    /* tail */
    /* anchor sits just inside the rounded rear of the body so every tail grows out of it */
    const tu=.06,tR=bodyR(r,prof,tu),tby=D.tail==='dragon'?tR*.15:D.tail==='pom'||D.tail==='stub'?tR*.3:tR*.42;
    const tb=G(ctr,[0,tby,-L/2+L*tu+(D.tail==='pom'||D.tail==='stub'?-.01:D.ex2==='flamefox'?.05:D.tail==='fox'||D.tail==='multi'?.034:.012)]);P.tb=tb;const T3=D.scales?T(D.fur,{tint:0xb0a6d6,defs:['TAIL3','SCALES'],ds:true}):tailM(D.fur);
    if(D.tail!=='pom'&&D.tail!=='stub'){const rb=M(SPH(1,14,10),m.fur,tb,[0,0,-.004],null,.004);rb.scale.set(D.tail==='fox'||D.tail==='multi'?.05:D.tail==='dragon'?.045:D.tail==='curl'?.032:.024,D.tail==='fox'?.045:D.tail==='dragon'?.04:D.tail==='curl'?.03:.022,.03)}
    if(D.tail==='cat')M(lock([[0,0,0],[0,.06,-.06],[0,.18,-.1],[0,.3,-.06],[0,.34,.02]],.022,1,new V3(0,0,.3),20,8,.25),T3,tb,null,null,.004);
    else if(D.tail==='curl')M(lock([[0,0,0],[0,.08,-.03],[0,.14,.02],[0,.12,.08],[0,.06,.08]],.038,.9,new V3(0,.06,.04),16,8,.4),T3,tb,null,null,.004);
    else if(D.tail==='fox'){const fm=T(D.fur,{c2:0xffffff,tint:0xb0a6d6,defs:['TAIL3','GRAD']});M(lock([[0,0,0],[0,.03,-.08],[0,.08,-.2],[0,.16,-.3],[0,.25,-.33]],.07*[.9,1,1.15][st],.85,new V3(0,.3,0),20,10,.35),fm,tb,null,null,.005)}
    else if(D.tail==='pom'){[0,1,2,3].forEach(k=>M(SPH(.035,10,8),m.belly,tb,[(k%2-.5)*.025,.01+(k>>1)*.02,-.02],null,k?0:.004))}
    else if(D.tail==='stub')M(SPH(.035,10,8),m.dark,tb,[0,0,-.02],null,.004);
    else if(D.tail==='dragon'){const len=[.3,.45,.6][st];M(lock([[0,0,0],[0,-.03,-len*.3],[0,-.06,-len*.6],[.04,-.06,-len*.85],[.08,-.04,-len]],.05,.9,new V3(0,.3,0),20,8,.6),T3,tb,null,null,.005);
      const tg=new THREE.ConeGeometry(.03,.07,4);tg.scale(1,1,.4);tg.rotateX(-PI/2);tg.translate(.08,-.04,-len-.02);withT(tg,()=>1);M(tg,T(0xf2e2a0,{tint:0xb0a6d6,defs:['TAIL3']}),tb,null,null,.003)}
    else if(D.tail==='mane'){const mm=T(0xffffff,{defs:['RAINBOW','TAIL3'],ds:true});for(let k=0;k<6;k++)M(lock([[0,-.01,.03],[(k-2.5)*.008,.035,-.05],[(k-2.5)*.022,.0,-.15],[(k-2.5)*.03,-.16,-.17],[(k-2.5)*.025,-.32,-.11]],.032,.6,new V3(0,.3,.3),16,6),mm,tb,null,null,.003)}
    else if(D.tail==='multi'){const n=[1,3,9][st];const km=T(0xf6f8ff,{c2:0x5ad8ff,tint:0xb8c8f0,bias:.25,defs:['TAIL3','GRAD']});
      for(let k=0;k<n;k++){const a=(k-(n-1)/2)*(n>1?1.9/(n-1):0);const g=G(tb,null,[0,a*.7,a*.35]);M(lock([[0,0,0],[0,.03,-.08],[0,.08,-.18],[0,.16,-.26],[0,.24,-.28]],.055,.85,new V3(0,.3,0),18,9,.35),km,g,null,null,.004)}}
    const glow=c=>T(c,{defs:['GLOW']});
    if(D.ex2==='lynx'){[-1,1].forEach(s=>[0,1].forEach(k=>M(starGeo(.028,.012,5,.004),glow(0x9ff0ff),ctr,[s*r*.93,r*.15-k*.08,L*.08-k*.12],[0,s*PI/2,0],0)));{const cg=SPH(.045,14,10);cg.translate(0,.35,.03);withT(cg,()=>1);M(cg,T(0x7fe8ff,{defs:['CRYSTAL','TAIL3'],spec:1}),tb,null,null,.003)}
      P.fx.push((dt,t,P_)=>{if(Math.random()<.25){const v=new V3();wp(P_.tb,v);PA.emit(v.x+rnd(-.1,.1),v.y+.3*sc,v.z+rnd(-.1,.1),0,.2,0,{c:0x9ff0ff,s:.05,life:.8,h:1})}})}
    if(D.ex2==='wolf'){for(let k=0;k<12;k++){const a=k/12*TAU;M(new THREE.ConeGeometry(r*.2,r*.6,5),m.belly,ctr,[Math.sin(a)*r*.75,r*.35+Math.cos(a)*r*.5,L/2-r*.15],[PI/2-Math.cos(a)*.6,0,-a],.003)}
      M(TOR(r*.62,r*.07,TAU,20),Mt(0xd9a441,{spec:1}),ctr,[0,r*.4,L/2-r*.05],[PI/2-.4,0,0],.003);M(new THREE.OctahedronGeometry(r*.15),glow(0x5ad8ff),ctr,[0,r*.05,L/2+r*.38],null,0)}
    if(D.ex2==='flamefox'){tb.children.forEach(c=>c.visible=false);M(lock([[0,0,0],[0,.03,-.08],[0,.08,-.2],[0,.16,-.3],[0,.3,-.33]],.085,.85,new V3(0,.3,0),20,10,.35),T(0xe8501a,{c2:0xffd23a,tint:0xb0a6d6,defs:['TAIL3','GRAD','FLAME']}),tb,null,null,.005);
      P.ears.forEach(e=>M(new THREE.ConeGeometry(.02,.07,6),glow(0xffb02e),e,[0,.09,0],null,0));P.fx.push((dt,t,P_)=>{if(Math.random()<.6){const v=new V3();wp(P_.tb,v);PA.emit(v.x+rnd(-.08,.08),v.y+.15*sc,v.z+rnd(-.08,.08),0,rnd(.3,.6),0,{c:Math.random()<.5?0xff5a1a:0xffd23a,s:.06,life:.5,gr:-.6})}})}
    if(D.ex2==='moon'){P.ears.forEach(e=>M(TOR(.03,.008,PI*1.3,16),glow(0xffe27a),e,[0,.17,.01],[0,0,.6],0));P.fx.push((dt,t,P_)=>{if(Math.random()<.3){const v=new V3();wp(P_.root,v);const a=t*2;PA.emit(v.x+Math.cos(a)*.4*sc,v.y+.45*sc,v.z+Math.sin(a)*.4*sc,0,0,0,{c:0xfff2a0,s:.06,life:.7,h:1})}})}
    if(D.ex2==='master'){M(TOR(.098,.016,TAU,24),Mt(0xd23b4b),head,[0,.045,0],[PI/2+.2,0,0],.003);[-1,1].forEach(s=>M(new THREE.BoxGeometry(.025,.09,.008),Mt(0xd23b4b),head,[s*.02,.02,-.105],[.5,0,s*.4],.002));
      const sf=G(ctr,[0,r*.95,0],[0,0,.95]);M(CYL(.02,.02,L*1.7,8),Mt(0x6ac06a),sf,null,null,.003);for(let k=0;k<5;k++)M(TOR(.021,.004,TAU,10),Mt(0x3a8a3a),sf,[0,-L*.7+k*L*.35,0],[PI/2,0,0],0)}
    if(D.ex2==='royal'){[[-.05,.085],[.05,.085],[-.02,.1],[.02,.1]].forEach(([x,y],k)=>M(new THREE.ConeGeometry(.012,.075,6),Mt(0xffd23a,{spec:1}),head,[x,y,-.02],[-.25,0,x*4],.002));
      M(new THREE.SphereGeometry(r*.75,16,10,0,TAU,0,PI/2),Mt(0xffd23a,{spec:1}),ctr,[0,-r*.1,L*.36],[PI/2+.5,0,0],.003)}
    if(D.ex2==='alicorn'){[-1,1].forEach(s=>{const pv=G(ctr,[s*r*.5,r*.8,L*.12]);const wg=G(pv,null,[0,s*-.2,0]);wg.scale.set(s*1.3,1.3,1.3);const g2=shapeGeo([[0,0],[.06,.07,.18,.06],[.28,.04],[.34,-.02,.26,-.05],[.24,-.07],[.22,-.11,.15,-.1],[.12,-.13,.07,-.1],[.03,-.08,0,-.04]]);
      withT(g2,v=>clamp(Math.hypot(v.x,v.y)/.32,0,1));M(g2,T(0xffffff,{c2:0xffb7e0,ds:true,defs:['GRAD','USE_T']}),wg,null,null,0);P.wings.push({g:pv,s})});
      P.fx.push((dt,t,P_)=>{if(Math.random()<.4){const v=new V3();wp(P_.root,v);PA.emit(v.x+rnd(-.2,.2),v.y,v.z+rnd(-.2,.2),0,-.2,0,{c:hueC(Math.random()),s:.06,life:.8,h:1})}})}
    if(D.ex2==='kyubi'){const orbs=[];for(let k=0;k<4;k++)orbs.push(M(SPH(.035,12,10),glow(0x5ad8ff),P.root,null,null,0));P.fx.push((dt,t)=>orbs.forEach((o,k)=>{const a=t*1.5+k*TAU/4;o.position.set(Math.cos(a)*.6,.6+Math.sin(t*2+k)*.1,Math.sin(a)*.6)}));
      const mk=M(SPH(.045,14,10),Mt(0xffffff),head,[.075,.065,.04],[0,.6,0],.002);mk.scale.set(1,1.2,.35)}
    if(D.ex2==='egg'){M(lathe([[0,0],[.16,.02],[.2,.12],[.19,.2],[.17,.22]],0,TAU,20),T(0xfff8ec,{ds:true,tint:0xc8c0e0}),ctr,[0,-r*1.45,0],null,.004);for(let k=0;k<12;k++){const a=k/12*TAU;M(new THREE.ConeGeometry(.03,.06,4),Mt(0xfff8ec),ctr,[Math.cos(a)*.17,-r*1.45+.24,Math.sin(a)*.17],null,.002)}}
    if(D.wings){const ws=[.4,.7,1.05][st];[-1,1].forEach(s=>{const pv=G(ctr,[s*r*.45,r*.75,L*.15]);const wg=G(pv,null,[0,s*-.2,0]);wg.scale.set(s*ws*.6,ws*.6,ws*.6);
      M(shapeGeo([[0,0],[.12,.2],[.42,.36],[.62,.3],[.58,.12,.5,.06],[.46,.12,.4,-.02],[.32,.07,.26,-.1],[.14,0,0,-.1]]),Mt(0x2a8a6a,{ds:true,bias:.2}),wg,null,null,0);
      [[.42,.36],[.58,.12],[.4,-.02],[.26,-.1]].forEach(([x,y])=>{const l=Math.hypot(x,y);M(CYL(.008,.005,l,5),Mt(0x1f5a48),wg,[x/2,y/2,.003],[0,0,Math.atan2(y,x)-PI/2],0)});P.wings.push({g:pv,s})});
      if(st===2)P.fx.push((dt,t,P_)=>{if(Math.random()<.04){const v=new V3();wp(P_.headMesh,v);const f=new V3(Math.sin(P_.yaw),0,Math.cos(P_.yaw));for(let k=0;k<5;k++)PN.emit(v.x+f.x*.12,v.y-.02,v.z+f.z*.12,f.x*rnd(.3,.7),rnd(.1,.3),f.z*rnd(.3,.7),{c:0xb8bccb,s:rnd(.06,.1),life:.9,gr:2})}})}
  }else{ /* bird */
    const r=.14;const ctr=G(sk,[0,.24,0]);P.ctr=ctr;ctr.userData.y0=.24;
    const bd=M(SPH(r,22,18),m.fur,ctr,null,null,.006);bd.scale.set(1,D.owl?1.12:1.05,D.owl?.95:1.2);
    M(SPH(r*.8,16,12),m.belly,ctr,[0,-.02,r*.35],null,0).scale.set(1,1.15,.6);
    if(D.owl)for(let k=0;k<12;k++){const a=(k%4-1.5)*.35,y=-.06+Math.floor(k/4)*.045;M(new THREE.SphereGeometry(.018,8,6,0,TAU,0,PI/2),Mt(0xd8c4a0),ctr,[Math.sin(a)*r*.55,y,r*.62+Math.cos(a)*.02],[PI/2+.3,0,0],0)}
    const hp=G(ctr,[0,r*(D.owl?.85:1.05),D.owl?.02:.07]);P.head=hp;
    const head=M(petHead({sn:0,snW:.03,ny:-.03,k:'bird'}),T(D.fur,{tint:0xb0a6d6,bias:.25,face:ftex}),hp,null,null,.006);head.scale.setScalar(hs*(D.owl?1.25:.9));P.headMesh=head;
    M(new THREE.ConeGeometry(.018,.05,6),Mt(D.owl?0xf2b03a:0xffd23a,{spec:.5}),head,[0,-.022,.1],[PI/2+.5,0,0],.003);
    if(D.owl&&st>0)[-1,1].forEach(s=>{const e=G(head,[s*.06,.08,0],[0,0,s*-.35]);M(lock([[0,0,0],[s*.005,.03,0],[s*.015,.06,-.01]],.018,.5,new V3(0,-.2,0),8,6),m.fur,e,null,null,.003);P.ears.push(e)});
    else if(D.owl){for(let k=0;k<3;k++)M(lock([[(k-1)*.012,.085,0],[(k-1)*.02,.11,-.01],[(k-1)*.03,.125,.01]],.012,.6,new V3(0,0,0),8,6),m.fur,head,null,null,.002)}
    else{const cm=T(0xff3a1a,{c2:0xffe04a,defs:['GRAD','FLAME','GLOW'],ds:true});for(let k=0;k<[3,4,6][st];k++)M(lock([[0,.07,-.02],[0,.12+k*.01,-.05-k*.012],[0,.18+k*.03,-.1-k*.035]],.012,.6,new V3(0,0,0),10,6),cm,head,null,null,0)}
    const ws=[.65,.9,1.3][st]*(D.phoenix?1.25:1);
    [-1,1].forEach(s=>{const pv=G(ctr,[s*r*.8,r*.35,0]);const wg=G(pv,null,[0,0,s*-.15]);wg.scale.set(s*ws,ws,ws);
      const pts=[[0,0],[.06,.07,.18,.06],[.28,.04],[.34,-.02,.26,-.05],[.24,-.07],[.22,-.11,.15,-.1],[.12,-.13,.07,-.1],[.03,-.08,0,-.04]];
      const g=shapeGeo(pts);withT(g,v=>clamp(Math.hypot(v.x,v.y)/.32,0,1));
      M(g,D.phoenix?T(0xff5a1a,{c2:0xffe04a,ds:true,defs:['GRAD','USE_T','GLOW']}):T(D.fur,{c2:0x6a4a32,ds:true,defs:['GRAD','USE_T'],tint:0xb0a6d6}),wg,[0,0,0],[0,s*0,0],0);
      P.wings.push({g:pv,s})});
    [-1,1].forEach(s=>{const f=G(ctr,[s*.05,-r*.95,.03]);[-1,0,1].forEach(j=>M(new THREE.ConeGeometry(.007,.035,4),Mt(0xf2b03a),f,[j*.012,-.01,.015],[PI/2-.3,0,j*.3],0));P.legs.push({hip:f,knee:f,ph:s>0?0:PI,sz:0})});
    const tb=G(ctr,[0,-.03,-r*1.0]);P.tb=tb;
    if(D.phoenix){const tm=T(0xff3a1a,{c2:0xffe04a,defs:['GRAD','FLAME','GLOW'],ds:true});const n=[3,5,7][st];
      for(let k=0;k<n;k++){const a=(k-(n-1)/2)*.2,len=[.25,.42,.6][st]*(1-Math.abs(k-(n-1)/2)*.08);M(lock([[0,0,0],[Math.sin(a)*.06,-.04,-len*.3],[Math.sin(a)*.14,-.1,-len*.7],[Math.sin(a)*.2,-.06,-len]],.024,.4,new V3(0,.4,0),14,6),tm,tb,null,null,.002);
        M(SPH(.018,8,6),T(0xffe04a,{defs:['GLOW']}),tb,[Math.sin(a)*.2,-.06,-len],null,0)}
      P.fx.push((dt,t,P_)=>{if(Math.random()<.7){const v=new V3();wp(P_.tb,v);PA.emit(v.x+rnd(-.1,.1),v.y,v.z+rnd(-.1,.1),rnd(-.1,.1),rnd(.2,.5),rnd(-.1,.1),{c:Math.random()<.5?0xff5a1a:0xffd23a,s:.07,life:.5,gr:-.6})}})}
    else{const fm2=T(D.fur,{c2:D.ex2==='astral'?0x9a9aff:0x5a3a24,tint:0xb0a6d6,defs:['GRAD','USE_T']});for(let k=0;k<5;k++){const a=(k-2)*.32;const fg=G(tb,[Math.sin(a)*.03,0,.03],[-.5,a,(k-2)*.25]);
      const gq=withT(SPH(1,12,8),v=>clamp(-v.z,0,1));const f=M(gq,fm2,fg,[0,0,-.07],null,.003);f.scale.set(.034,.012,.1)}}
    if(D.ex2==='astral'){for(let k=0;k<10;k++){const a=k/10*TAU;M(SPH(.012,8,6),T(0xffd23a,{defs:['GLOW']}),ctr,[Math.cos(a)*.13,-.02+Math.sin(a*2)*.06,Math.sin(a)*.12],null,0)}P.ears.forEach(e=>e.scale.set(1.4,2,1.4))}
    if(D.ex2==='solar'){const halo=M(TOR(.2,.022,TAU,40),T(0xffb02e,{defs:['GLOW']}),hp,[0,.03,-.07],null,0);P.fx.push((dt,t)=>{halo.rotation.z=t*1.5})}
  }
  P.fly=D.k==='bird'||(D.wings&&st===2)||D.ex2==='alicorn';
  P.drawFace('normal');return P}
/* v195 (AV23) : libère un modèle de compagnon retiré pour de bon (avant : restait en mémoire à chaque changement). Modèles .glb : seulement retirés (pièces partagées, comme les vignettes de shop.js). Mettre pet=null AVANT (freeObj garde ce qu'utilise pet). */
function petFree(P){if(!P||!P.root)return;if(P.glb){if(P.root.parent)P.root.parent.remove(P.root)}else freeObj(P.root)}
function buildPet(i,stage,pos){if(pet){const o=pet;pet=null;petFree(o)}const P=buildPetModel(i,stage);S.add(P.root);
  if(pos)P.root.position.set(pos.x,0,pos.z);else P.root.position.set(pl.position.x+.8,0,pl.position.z-.6);pet=P;return P}
function petTrick(){if(pet)pet.trick=1.2}
function evolvePet(){if(!pet)return;const i=pet.idx,pos=pet.root.position.clone();buildPet(i,(pet.st+1)%3,pos);const v=pos.clone().add(new V3(0,.4,0));
  PA.burst(v.x,v.y,v.z,60,2.2,{c:()=>hueC(Math.random()),s:.08,life:1.1,h:1,dr:1.8});PN.burst(v.x,v.y,v.z,12,1.5,{c:0xff8ac0,s:.1,life:1.2,h:2,g:-.5})}
function poseIdlePet(P,t){if(!P.ctr)return;P.legs.forEach(l=>{l.hip.rotation.x=0;if(l.knee!==l.hip)l.knee.rotation.x=0});P.wings.forEach(w=>w.g.rotation.z=w.s*-.1)}
function updatePet(dt,t,ctx){const P=pet;if(!P)return;const D=P.D,root=P.root;
  const f=new V3(Math.sin(ctx.yaw),0,Math.cos(ctx.yaw)),r=new V3(-Math.cos(ctx.yaw),0,Math.sin(ctx.yaw));
  const tgt=P.goal?P.goal.clone():ctx.pos.clone().addScaledVector(f,-.65).addScaledVector(r,-.8);tgt.y=0;
  const to=tgt.clone().sub(new V3(root.position.x,0,root.position.z));const d=to.length();
  const want=d>.3?clamp((d-.2)*2.4,0,Math.max(5.2,ctx.spd*1.25)):0;P.spd=lerp(P.spd,want,Math.min(1,dt*6));
  if(d>.01){to.normalize();root.position.x+=to.x*P.spd*dt;root.position.z+=to.z*P.spd*dt}
  const look=P.spd>.2?Math.atan2(to.x,to.z):Math.atan2(ctx.pos.x-root.position.x,ctx.pos.z-root.position.z);
  const prevYaw=P.yaw;let dy=look-P.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));P.yaw+=dy*Math.min(1,dt*7);root.rotation.y=P.yaw;
  if(d>9&&!P.goal){root.position.x=tgt.x;root.position.z=tgt.z}
  if(P.carry){const v=P.carry();root.position.x=v.x;root.position.z=v.z;P.y=v.y;P.vy=0;P.spd=0;P.yaw=ctx.yaw+PI;root.rotation.y=P.yaw}
  const happy=ctx.act==='salut'||ctx.act==='danse'||ctx.act==='dab'||P.trick>0||P.happyT>0;
  if(ctx.jumped&&P.y<=.001)P.vy=3.2;
  const gY=AREA==='out'&&typeof outH==='function'?outH(root.position.x,root.position.z):(P.carry?P.y:0);if(!P.carry){P.vy-=11*dt;P.y=Math.max(gY,P.y+P.vy*dt);if(P.y===gY&&P.vy<0)P.vy=0}
  if(D.hop&&P.spd>.3&&P.y===gY)P.vy=2.4;
  if(P.trick>0){P.trick-=dt;if(P.y===gY&&P.trick>.4)P.vy=3;root.rotation.y+=(1-P.trick/1.2)*TAU;if(Math.random()<.3){const v=root.position;PN.emit(v.x+rnd(-.2,.2),v.y+.4,v.z+rnd(-.2,.2),0,.5,0,{c:0xff5a9a,s:.08,life:1,h:2})}}
  const fly=P.fly,hov=fly?(P.cp3?1.2*((typeof pl!=='undefined'&&pl.scale.y)||1)+Math.sin(t*2.2)*.06:.85+Math.sin(t*2.2)*.08):/* v210 (BB2) : compagnons 3D volants à hauteur d'épaule */(D.spirit&&P.st===2?.12+Math.sin(t*1.8)*.04:0);
  /* Z1 : un compagnon qui vole suit Nova en l'air, à sa hauteur (en vol, sur un toit, à cheval…), au lieu de rester au sol */
  if(fly&&!P.carry){const wy=Math.max(gY,ctx.pos.y-.15);if(Math.abs(wy-P.y)>9)P.y=wy;else P.y+=(wy-P.y)*Math.min(1,dt*4);P.vy=0}
  root.position.y=P.y+(P.carry?0:hov);
  if(P.glb){const mv_=clamp(P.spd/2,0,1);if(P.anim)P.anim(dt,t,P,happy,ctx);P.fx.forEach(fn=>fn(dt,t,P));return}
  const ctr=P.ctr;P.phase+=dt*(P.spd*7/P.sk.scale.x+(P.spd>.1?2:0));
  const mv=clamp(P.spd/2,0,1),sitting=(ctx.act==='assise'||P.sitT>0)&&P.spd<.2&&!fly;
  ctr.position.y=ctr.userData.y0;ctr.rotation.set(0,0,0);ctr.scale.y=1+.02*Math.sin(t*2.2)*(1-mv);
  if(D.k==='quad'){
    P.legs.forEach(l=>{const q=P.phase+l.ph;if(D.hop&&mv>.1){l.hip.rotation.x=(l.sz<0?.9:-.6)*Math.sin(P.phase*.7)*mv;l.knee.rotation.x=.3*mv}
      else{l.hip.rotation.x=mv*.65*Math.sin(q);l.knee.rotation.x=(l.back?-1:1)*mv*.7*Math.max(0,Math.sin(q+1.3))}
      if(sitting&&l.back){l.hip.rotation.x=-1.1;l.knee.rotation.x=2.0}});
    if(sitting){ctr.rotation.x=-.5;ctr.position.y-=.04*P.sk.scale.x}
    ctr.position.y+=mv*.015*Math.abs(Math.sin(P.phase));
    const hl=Math.atan2(ctx.pos.x-root.position.x,ctx.pos.z-root.position.z)-P.yaw;
    P.head.rotation.y=mv<.2?clamp(Math.atan2(Math.sin(hl),Math.cos(hl)),-.7,.7)*.7:0;P.head.rotation.x=sitting?.2:Math.sin(t*1.3)*.05-mv*.1;P.head.rotation.z=happy?Math.sin(t*8)*.15:Math.sin(t*.9)*.05;
  }else{
    P.legs.forEach(l=>{l.hip.rotation.x=fly?.7:mv*.5*Math.sin(P.phase*1.5+l.ph)});
    ctr.rotation.x=fly?.3*mv:0;P.head.rotation.z=happy?Math.sin(t*8)*.18:0;P.head.rotation.x=fly?-.25*mv:0;if(D.owl)P.head.rotation.y=Math.sin(t*.6)*.7*(1-mv);
  }
  const fl=fly?(P.spd>.3?15:8):(happy?10:0),amp=fly?.75:(happy?.45:.05);
  P.wings.forEach(w=>{w.g.rotation.z=w.s*(fl?Math.sin(t*fl)*amp:-.1)});
  P.ears.forEach((e,k)=>{e.rotation.x=(Math.sin(t*.8+k)>.88?Math.sin(t*25)*.18:0)});
  /* tail physics */
  const angV=(P.yaw-prevYaw)/Math.max(dt,1e-3),wag=happy?13:mv>.2?7:2.5,wa=(happy?.09:.035)*(D.tail==='multi'?.6:1);
  const tx=Math.sin(t*wag)*wa-clamp(angV*.02,-.1,.1),tz=-mv*.06+(P.vy>0?-.04:0);
  P.swv.x+=((tx-P.sway.x)*60-P.swv.x*7)*dt;P.swv.y+=((tz-P.sway.y)*60-P.swv.y*7)*dt;P.sway.addScaledVector(P.swv,dt);U.uSway3.value.copy(P.sway);
  const bl=(t%3.7)<.12;P.drawFace(happy?'happy':bl?'blink':'normal');
  P.fx.forEach(fn=>fn(dt,t,P));
}
