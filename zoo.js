'use strict';
/* ===== zoo.js : le VILLAGE DES COMPAGNONS, au nord de la ville (de l'autre côté des rails) =====
   Un seul grand parc : on entre et on sort par la BOUTIQUE (au bout de l'allée qui vient de l'écurie), puis des allées
   mènent à 15 enclos aux formes arrondies, avec des collines, des mares et un décor adapté. Tous les compagnons y vivent
   (animaux du zoo, compagnons classiques, animaux de la ferme, créatures de légende) et on peut tous les adopter.
   La Mini-ferme et la Terre des singes se visitent de l'intérieur. Quiz du soigneur (français, 5e) devant chaque enclos.
   Doit être chargé avant camping2.js (forêt) et accro.js (buildInst). Modèles des animaux : zpets.js. */
function zR(a,b){return a+Math.random()*(b-a)}
const ZOO={x0:0,x1:130,z0:131.5,z1:198,gate:{x:66,z:131.5},shop:{x0:60,x1:72,z0:131.5,z1:139.5},enc:[],animals:[],dyn:[],keep:[],quizT:{},seg:[],grid:new Map(),spots:[]};
occ(ZOO.x0-1,ZOO.z0-1,ZOO.x1+1,ZOO.z1+2);occ(63.5,52,68.5,131);/* allée d'accès depuis l'écurie */
/* ---------- fences of the enclosures : collision segments (grid) ---------- */
function zooSeg(ax,az,bx,bz){const i=ZOO.seg.length;ZOO.seg.push([ax,az,bx,bz]);for(let cx=Math.floor((Math.min(ax,bx)-1)/8);cx<=Math.floor((Math.max(ax,bx)+1)/8);cx++)for(let cz=Math.floor((Math.min(az,bz)-1)/8);cz<=Math.floor((Math.max(az,bz)+1)/8);cz++){const k=cx+','+cz;let a=ZOO.grid.get(k);if(!a)ZOO.grid.set(k,a=[]);a.push(i)}}
function zooCol(p,r){const a=ZOO.grid.get(Math.floor(p.x/8)+','+Math.floor(p.z/8));if(!a)return;const m=r+.14;
  for(const i of a){const [ax,az,bx,bz]=ZOO.seg[i],dx=bx-ax,dz=bz-az,L=dx*dx+dz*dz||1;let t=((p.x-ax)*dx+(p.z-az)*dz)/L;t=t<0?0:t>1?1:t;const qx=ax+dx*t,qz=az+dz*t,ex=p.x-qx,ez=p.z-qz,d=Math.hypot(ex,ez);
    if(d<m&&d>1e-6){p.x=qx+ex/d*m;p.z=qz+ez/d*m}}}
{const _c=collide;collide=function(p,r,area){_c(p,r,area);if(area==='out'&&p.x>ZOO.x0-3&&p.x<ZOO.x1+3&&p.z>ZOO.z0-3&&p.z<ZOO.z1+3)zooCol(p,r)}}
/* ---------- organic enclosure shape : squircle + wobble, inside a rectangle ---------- */
function zShape(e){const ph=e.seed||0;return th=>{const c=Math.abs(Math.cos(th)),s=Math.abs(Math.sin(th)),p=2.7;return Math.pow(Math.pow(c,p)+Math.pow(s,p),-1/p)*(.9+.055*Math.sin(3*th+ph)+.045*Math.sin(5*th+ph*2))}}
function zF(e,x,z){const u=(x-e.cx)/e.rx,v=(z-e.cz)/e.rz,th=Math.atan2(v,u);return Math.hypot(u,v)/e.sh(th)}
function zHeight(e,x,z){if(x<e.x0||x>e.x1||z<e.z0||z>e.z1)return 0;const f=zF(e,x,z);if(f>=1)return 0;let h=0;for(const m of e.mounds){const d2=(x-m[0])**2+(z-m[1])**2;h+=m[2]*Math.exp(-d2/(m[3]*m[3]))}
  const s=Math.min(1,(1-f)/.3);return h*s*s*(3-2*s)}
const zInside=(e,x,z,k=.82)=>x>e.x0&&x<e.x1&&z>e.z0&&z<e.z1&&zF(e,x,z)<k;
function zRandIn(e,k=.8){for(let i=0;i<40;i++){const x=zR(e.x0,e.x1),z=zR(e.z0,e.z1);if(zInside(e,x,z,k))return {x,z}}return {x:e.cx,z:e.cz}}
VILLAGE.ground.push((x,z)=>{if(x<ZOO.x0||x>ZOO.x1||z<ZOO.z0||z>ZOO.z1)return 0;for(const e of ZOO.enc)if(x>e.x0&&x<e.x1&&z>e.z0&&z<e.z1)return zHeight(e,x,z);return 0});
{
const g=G(S);/* décor fixe (fusionné ensuite pour les performances) */
const gM=(c,tex)=>tm(c,tex||null,{polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-6});
const disc=(x,z,rx,rz,mat,y=.05,par=g)=>{const m=new THREE.Mesh(new THREE.CircleGeometry(1,32).rotateX(-PI/2),mat);m.scale.set(rx,1,rz);m.position.set(x,y,z);m.receiveShadow=true;par.add(m);return m};
const waterM=c=>new THREE.MeshToonMaterial({color:c||0x5ab8e8,gradientMap:grad,transparent:true,opacity:.88,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-10});
const hardCol=(x,z,hx,hz,ry=0)=>{colBox(x,z,hx,hz,ry);COL[COL.length-1].hgt=3};
/* ---------- props (y = height of the ground at that place) ---------- */
let HY=()=>0;const Y=(x,z)=>HY(x,z);
const rock=(x,z,s,c,par=g)=>{const m=FM(new THREE.DodecahedronGeometry(s,0),tm(c||0xa89c8c,'stone'),par,[x,Y(x,z)+s*.3,z],[x*.7,z*1.3,0],.004);m.scale.y=.7;return m};
const acacia=(x,z,s=1)=>{const y=Y(x,z);FM(CYL(.14*s,.2*s,3.2*s,7),tm(0x7a5a3a,'bark'),g,[x,y+1.6*s,z],[0,0,.08],.003);const c=FM(SPH(1.9*s,12,6),PLAIN(0x6a9a3a),g,[x+.2*s,y+3.4*s,z],null,.004);c.scale.y=.32};
const palm=(x,z,s=1)=>{const y=Y(x,z);for(let i=0;i<6;i++)FM(CYL(.13*s,.15*s,.6*s,7),tm(0x9a7a4a,'bark'),g,[x+i*.06*s,y+.3*s+i*.58*s,z],[0,0,-.06],0);for(let k=0;k<7;k++){const l=FM(SPH(1,8,4),PLAIN(k%2?0x3f9a3a:0x56b04a),g,[x+.35*s+Math.cos(k*.9)*1.1*s,y+3.6*s,z+Math.sin(k*.9)*1.1*s],[0,-k*.9,.35],0);l.scale.set(1.3*s,.08*s,.35*s)}};
const pine=(x,z,s=1,c)=>{const y=Y(x,z);FM(CYL(.15*s,.2*s,1.2*s,7),tm(0x7a5a3a,'bark'),g,[x,y+.6*s,z],null,0);for(let k=0;k<3;k++)FM(new THREE.ConeGeometry((1.5-k*.4)*s,1.6*s,8),PLAIN(c||0x2f6a3a),g,[x,y+(1.6+k*.9)*s,z],null,.004)};
const leafy=(x,z,s=1,c)=>{const y=Y(x,z);FM(CYL(.16*s,.24*s,2.4*s,7),tm(0x7a5a3a,'bark'),g,[x,y+1.2*s,z],null,.003);FM(SPH(1.5*s,10,8),PLAIN(c||0x4f9a3e),g,[x,y+3*s,z],null,.004);FM(SPH(1*s,8,6),PLAIN(c||0x5aa848),g,[x+.8*s,y+2.6*s,z+.4*s],null,0)};
const bushZ=(x,z,s=1,c)=>{const m=FM(SPH(.7*s,9,7),PLAIN(c||0x4f9a3e),g,[x,Y(x,z)+.4*s,z],null,.003);m.scale.y=.75};
const tuft=(x,z,c)=>{const y=Y(x,z);for(let k=0;k<4;k++)FM(new THREE.ConeGeometry(.06,.5,4),PLAIN(c||0xc8b060),g,[x+Math.cos(k*1.6)*.12,y+.22,z+Math.sin(k*1.6)*.12],[Math.cos(k)*.3,0,Math.sin(k)*.3],0)};
const flowers=(x,z,n=8,r=1)=>{for(let k=0;k<n;k++){const a=k*2.4,d=r*Math.sqrt(k/n),px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d,y=Y(px,pz);FM(CYL(.012,.012,.3,4),PLAIN(0x4a9a3a),g,[px,y+.15,pz],null,0);FM(SPH(.07,6,5),PLAIN([0xff8ac8,0xffd84a,0xffffff,0xb88aff,0xff6a6a][k%5]),g,[px,y+.32,pz],null,0)}};
const pond=(x,z,rx,rz,c)=>{const y=Y(x,z);disc(x,z,rx+.35,rz+.35,gM(0xc8b8a0,'sand'),y+.045);disc(x,z,rx,rz,waterM(c),y+.07);for(let k=0;k<3;k++){const l=disc(x+Math.cos(k*2.1)*rx*.5,z+Math.sin(k*2.1)*rz*.5,.3,.3,PLAIN(0x4aa04a),y+.09);}for(let k=0;k<6;k++)FM(CYL(.015,.015,.7,4),PLAIN(0x6a8a3a),g,[x+rx*1.02*Math.cos(k*.3+2.6),y+.35,z+rz*1.02*Math.sin(k*.3+2.6)],null,0)};
const kennel=(x,z,c,ry=0)=>{const k=G(g,[x,Y(x,z),z],[0,ry,0]);FM(rbox(1,.7,.9,.03,1),WOOD(c||0xd23b4b),k,[0,.35,0],null,.004);[-1,1].forEach(s=>FM(rbox(.62,.05,1,.01,1),WOOD(0x5a3a2a),k,[s*.26,.86,0],[0,0,-s*.75],.003));FM(rbox(.38,.44,.02,.02,1),PLAIN(0x2a2026),k,[0,.25,.46],null,0)};
const ball=(x,z,c)=>FM(SPH(.15,10,8),PLAIN(c||0xff5a5a),g,[x,Y(x,z)+.15,z],null,.002);
const hay=(x,z)=>FM(CYL(.4,.4,.7,12),PLAIN(0xe8c454),g,[x,Y(x,z)+.4,z],[0,x,PI/2],.003);
const trough=(x,z,ry=0)=>{const t=G(g,[x,Y(x,z),z],[0,ry,0]);FM(rbox(1.4,.4,.5,.03,1),WOOD(0x8a6040),t,[0,.2,0],null,.003);FM(rbox(1.3,.02,.4,.01,1),PLAIN(0x6ab8e8),t,[0,.39,0],null,0)};
const crystal=(x,z,s,c)=>{const y=Y(x,z);for(let k=0;k<4;k++){const m=FM(new THREE.OctahedronGeometry(s*(k?.55:.8),0),new THREE.MeshToonMaterial({color:c,gradientMap:grad,emissive:new THREE.Color(c).multiplyScalar(.3)}),g,[x+(k?Math.cos(k*2.1)*s*.7:0),y+s*(k?.5:.9),z+(k?Math.sin(k*2.1)*s*.7:0)],[0,k,(k?.4:0)],.003);m.scale.y=1.8}};
const sign=(x,z,ry,title,sub,col,par=g)=>{const s=G(par,[x,0,z],[0,ry,0]);[-.9,.9].forEach(a=>FM(CYL(.06,.07,1.6,8),WOOD(0x6b4a34),s,[a,.8,0],null,.003));
  const m=new THREE.Mesh(new THREE.PlaneGeometry(2.2,.95),fsignMat(title,{w:1024,h:440,bg:col||'#2f6a3a',sub}));m.position.set(0,1.5,.05);s.add(m);FM(rbox(2.3,1.05,.06,.02,1),WOOD(0x6b4a34),s,[0,1.5,0],null,0);return s};
/* ---------- perimeter palisade (the south side is closed by the shop) ---------- */
{const H=2.1,seg=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),ry=Math.atan2(x1-x0,z1-z0);const m=new THREE.Mesh(new THREE.BoxGeometry(.25,H,L),tm(0x8a6a4a,'planks'));m.position.set((x0+x1)/2,H/2,(z0+z1)/2);m.rotation.y=ry;m.castShadow=m.receiveShadow=true;g.add(m);
    for(let d=0;d<=L;d+=3.2)FM(CYL(.13,.13,H+.3,6),WOOD(0x5a3a2a),g,[x0+(x1-x0)*d/L,(H+.3)/2,z0+(z1-z0)*d/L],null,0);if(Math.abs(x1-x0)>Math.abs(z1-z0))hardCol((x0+x1)/2,z0,L/2,.15);else hardCol(x0,(z0+z1)/2,.15,L/2)};
  const {x0,x1,z0,z1}=ZOO,S_=ZOO.shop;seg(x0,z0,S_.x0,z0);seg(S_.x1,z0,x1,z0);seg(x0,z1,x1,z1);seg(x0,z0,x0,z1);seg(x1,z0,x1,z1)}
/* ================= LA BOUTIQUE : entrée ET sortie du parc ================= */
{const S_=ZOO.shop,cx=(S_.x0+S_.x1)/2,W_=S_.x1-S_.x0,D_=S_.z1-S_.z0,H=3.6,dw=2.8;const shell=G(S);ZOO.dyn.push(shell);ZOO.shell=shell;
  const wallM=tm(0xf6e8cc,'planks'),trim=WOOD(0x7a5236),bm=tm(0xd8c4a0,'stone');
  /* low stone base stays visible (cut-away view when you are inside) ; the high walls + roof hide */
  const wall=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),ry=Math.atan2(x1-x0,z1-z0),mx=(x0+x1)/2,mz=(z0+z1)/2;const b=new THREE.Mesh(new THREE.BoxGeometry(.34,.5,L),bm);b.position.set(mx,.25,mz);b.rotation.y=ry;b.castShadow=b.receiveShadow=true;g.add(b);
    const w=new THREE.Mesh(new THREE.BoxGeometry(.3,H-.5,L),wallM);w.position.set(mx,.5+(H-.5)/2,mz);w.rotation.y=ry;w.castShadow=w.receiveShadow=true;shell.add(w);hardCol(mx,mz,.2,L/2,ry)};
  wall(S_.x0,S_.z0,S_.x0,S_.z1);wall(S_.x1,S_.z0,S_.x1,S_.z1);[S_.z0,S_.z1].forEach(z=>{wall(S_.x0,z,cx-dw/2,z);wall(cx+dw/2,z,S_.x1,z);
    const l=new THREE.Mesh(new THREE.BoxGeometry(dw,H-2.7,.3),wallM);l.position.set(cx,2.7+(H-2.7)/2,z);shell.add(l);[-1,1].forEach(s=>FM(rbox(.2,2.8,.4,.04,1),trim,g,[cx+s*(dw/2+.1),1.4,z],null,.003))});
  /* windows */[S_.z0,S_.z1].forEach(z=>[-1,1].forEach(s=>{const w=new THREE.Mesh(new THREE.PlaneGeometry(2.2,1.3),new THREE.MeshToonMaterial({color:0xbfe6ff,gradientMap:grad,emissive:0x203040}));w.position.set(cx+s*3.8,1.9,z+(z===S_.z0?-.17:.17));if(z===S_.z0)w.rotation.y=PI;shell.add(w);FM(rbox(2.4,.12,.25,.03,1),trim,shell,[cx+s*3.8,1.2,z+(z===S_.z0?-.17:.17)],null,0)}));
  /* roof (gable) */{const rw=W_+1.2,rd=D_/2+.7,a=.45;[-1,1].forEach(s=>{const r=FM(rbox(rw,.22,rd,.05,1),tm(0x3f8a5a,'planks'),shell,[cx,H+Math.sin(a)*rd/2,(S_.z0+S_.z1)/2+s*Math.cos(a)*rd/2],[s*a,0,0],.006)});
    const sh=new THREE.Shape();sh.moveTo(-D_/2,0);sh.lineTo(D_/2,0);sh.lineTo(0,Math.sin(a)*rd*1.05);sh.closePath();const gg=new THREE.ShapeGeometry(sh),gabM=wallM.clone();gabM.side=THREE.DoubleSide;[S_.x0,S_.x1].forEach(x=>{const m=new THREE.Mesh(gg,gabM);m.position.set(x,H,(S_.z0+S_.z1)/2);m.rotation.y=PI/2;shell.add(m)})}
  /* big signs : outside (from the railway) and inside the park */
  {const m=new THREE.Mesh(new THREE.PlaneGeometry(8,1.5),fsignMat('VILLAGE DES COMPAGNONS',{w:1500,h:282,bg:'#2f6a3a',br:'#ffd23a',sub:'Entrée et sortie par la boutique · adopte ton compagnon'}));m.position.set(cx,H+.95,S_.z0-.5);m.rotation.y=PI;shell.add(m);
   FM(rbox(8.3,1.7,.12,.04,1),trim,shell,[cx,H+.95,S_.z0-.42],null,0);
   const m2=new THREE.Mesh(new THREE.PlaneGeometry(5,.9),fsignMat('Sortie par la boutique',{w:1100,h:198,bg:'#7a4a2a',br:'#ffd23a'}));m2.position.set(cx,3.1,S_.z1+.2);shell.add(m2)}
  /* animal heads above the door : giraffe & elephant */{const gh=G(shell,[cx-4.6,H+.5,S_.z0-.4]);FM(CYL(.09,.11,.9,8),PLAIN(0xf0c050),gh,[0,.4,0],null,.003);FM(SPH(.22,10,8),PLAIN(0xf0c050),gh,[0,.95,-.08],null,.003);[-1,1].forEach(s=>FM(CYL(.03,.03,.18,6),PLAIN(0x8a5a2a),gh,[s*.08,1.17,0],null,0));
    const el=G(shell,[cx+4.6,H+.4,S_.z0-.4]);FM(SPH(.4,12,10),PLAIN(0x9aa0aa),el,[0,.4,0],null,.003);[-1,1].forEach(s=>{const e=FM(SPH(.32,10,8),PLAIN(0x8a909a),el,[s*.42,.45,.05],null,.003);e.scale.set(.35,1,.9)});FM(CYL(.08,.06,.55,8),PLAIN(0x9aa0aa),el,[0,.1,-.32],[-.3,0,0],.003)}
  /* inside : floor, counter, shelves with plush toys, rug, posters */
  {const f=new THREE.Mesh(new THREE.PlaneGeometry(W_-.3,D_-.3).rotateX(-PI/2),gM(0xc89a6a,'planks'));f.position.set(cx,.04,(S_.z0+S_.z1)/2);f.receiveShadow=true;g.add(f);
   disc(cx,(S_.z0+S_.z1)/2,2.2,1.6,gM(0xd85a7a,'fabric'),.055);
   const dk=G(g,[S_.x0+1.4,0,(S_.z0+S_.z1)/2]);FM(rbox(1,1.05,3.2,.06,1),WOOD(0xa8733a),dk,[0,.52,0],null,.004);FM(rbox(1.2,.08,3.4,.03,1),WOOD(0x7a5236),dk,[0,1.08,0],null,.003);hardCol(S_.x0+1.4,(S_.z0+S_.z1)/2,.55,1.65);
   const m=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.6),fsignMat('Adoption',{w:800,h:200,bg:'#e8608e'}));m.position.set(S_.x0+.2,2.2,(S_.z0+S_.z1)/2);m.rotation.y=PI/2;g.add(m);ZOO.desk={x:S_.x0+2.6,z:(S_.z0+S_.z1)/2};
   [S_.z0+1.6,S_.z1-1.6].forEach(z=>{const sh=G(g,[S_.x1-.6,0,z]);[.4,1.1,1.8].forEach(y=>FM(rbox(.7,.07,2.6,.02,1),WOOD(0xd8a870),sh,[0,y,0],null,.002));[-1.25,1.25].forEach(d=>FM(rbox(.7,2.1,.07,.02,1),WOOD(0xb88050),sh,[0,1.05,d],null,.002));hardCol(S_.x1-.6,z,.4,1.35)});
   const pg=G(g);ZOO.plush=pg;/* peluches (vrais petits modèles) */
   [['lion',S_.z0+.9,1.18],['panda',S_.z0+1.8,1.18],['manchot',S_.z0+2.4,1.18],['elephant',S_.z0+1.2,1.88],['girafe',S_.z0+2,1.88],['zebre',S_.z1-2.3,1.18],['singe',S_.z1-1.5,1.18],['hippo',S_.z1-.9,1.18],['kangourou',S_.z1-2.1,1.88],['paon',S_.z1-1.1,1.88]].forEach(([k,z,y],i)=>{
     const A=ZB[k]();A.g.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(A.g),s=.42/Math.max(b.max.y-b.min.y,.01);A.g.scale.setScalar(s);A.g.position.set(S_.x1-.6,y+.035,z);A.g.rotation.y=-PI/2+(i%2?.3:-.3);pg.add(A.g);if(A.fan)A.fan.rotation.x=-.3});
   [[cx-2.5,S_.z1-.2,0],[cx+2.5,S_.z1-.2,0]].forEach(([x,z])=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.1),fsignMat(x<cx?'Bienvenue !':'Bonne visite !',{w:600,h:400,bg:x<cx?'#3a8ae0':'#5aa04a',sub:x<cx?'Les animaux t’attendent':'Ne nourris pas les lions'}));p.position.set(x,2.1,z);p.rotation.y=PI;shell.add(p)})}
  /* plaza with a fountain in the park, after the shop */
  disc(66,147,9,7.6,gM(0xe8dcc4,'cobble'),.035);{const f=G(g,[66,0,147.5]);FM(CYL(2.2,2.4,.55,20),tm(0xd8c4a0,'stone'),f,[0,.27,0],null,.005);disc(66,147.5,2,2,waterM(0x6ac8f0),.5);FM(CYL(.3,.4,1.2,10),tm(0xd8c4a0,'stone'),f,[0,.9,0],null,.003);
    colCirc(66,147.5,2.45);ZOO.fountain=f}
  [[59.5,145,PI/2],[72.5,145,-PI/2],[59.5,150,PI/2],[72.5,150,-PI/2]].forEach(([x,z,ry])=>bench(G(g,[x,0,z],[0,ry,0])));
  /* plan of the park */{sign(60,153.2,PI*.85,'Plan du parc','Ferme · Copains · Bois enchanté · Manchots · Flamants · Kangourous · Hippos · Tortues · Pandas · Ours · Légendes · Singes · Savane · Éléphants · Lions','#7a4a2a');colCirc(60,153.2,.4)}
  /* ice-cream kiosk */{const k=G(g,[72.5,0,154],[0,-PI/2,0]);FM(rbox(2,1.1,1.2,.05,1),WOOD(0xffd8e8),k,[0,.55,0],null,.004);[-1,1].forEach(s=>FM(CYL(.05,.05,2.2,6),PLAIN(0xffffff),k,[s*.9,1.1,-.5],null,0));const r=FM(new THREE.ConeGeometry(1.6,.8,12),PLAIN(0xff8ab0),k,[0,2.5,0],null,.004);
    for(let i=0;i<3;i++)FM(SPH(.14,8,6),PLAIN([0xffe0f0,0x8a5a3a,0xfff0a0][i]),k,[(i-1)*.4,1.25,.3],null,0);hardCol(72.5,154,.65,1.05)}}
/* ---------- avenues (gravel) ---------- */
pathStrip([[65.6,51.5],[66,62],[66.1,76],[66,104],[66,124],[66,131.6]],3.2,gravelM);
{const pl_=(x)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(3.4,.06,.5),WOOD(0x8a6a4a));m.position.set(66,.05,x);g.add(m)};for(let k=-3;k<=3;k++)pl_(127.6+k*.6)}/* passage à niveau */
const AV=[];const av=(pts,w)=>{pathStrip(pts,w,gravelM);AV.push({pts,w})};
{const wav=(z0,a)=>{const p=[];for(let x=3;x<=127;x+=6)p.push([x,z0+Math.sin(x*.09+a)*.9]);return p};av(wav(156.5,0),3.6);av(wav(178.6,2),3.6);
  av([[66,156.5],[66.2,167],[66,178.6]],2.8);av([[21.5,156.5],[21.3,167],[21.5,178.6]],2.6);av([[107.5,156.5],[107.7,167],[107.5,178.6]],2.6)}
const zAvDist=(x,z)=>{let best=1e9;for(const a of AV)for(let i=0;i<a.pts.length-1;i++){const [ax,az]=a.pts[i],[bx,bz]=a.pts[i+1],dx=bx-ax,dz=bz-az,L=dx*dx+dz*dz||1;let t=((x-ax)*dx+(z-az)*dz)/L;t=t<0?0:t>1?1:t;best=Math.min(best,Math.hypot(x-ax-dx*t,z-az-dz*t)-a.w/2)}return best};
for(let x=9;x<126;x+=13){lampPost(x,154.2);lampPost(x+6,159);lampPost(x+3,176.4);lampPost(x+9,181)}
/* ---------- the enclosures ---------- */
/* r : rectangle that holds the round shape ; front : side with the path ('n' or 's') ; sp : species (pets indexes or zoo names) ;
   mounds : [u,v,height,size] (u,v from -1 to 1 inside the shape) ; walk : door to visit inside (x along the front) */
const E=[
 {k:'ferme',name:'La Mini-ferme',fact:'Entre ! Les moutons, les vaches et les poneys vivent ici.',r:[2,30,133,153],front:'n',ground:0x8ac860,tex:'grass',col:'#c8843a',sp:[16,17,18,19,20,21],mounds:[[-.95,-.7,.6,2],[.95,.75,.5,2]],walk:16},
 {k:'copains',name:'Jardin des copains & papillons',fact:'La chenille devient chrysalide, puis papillon : c’est la métamorphose.',r:[33,56,133,153],front:'n',ground:0x96d07a,tex:'grass',col:'#e86a9a',sp:[0,1,3,10,11,12].concat(typeof PAP0!=='undefined'?[PAP0,PAP0+1,PAP0+2]:[]),mounds:[[-.4,-.4,.8,2.6],[.5,.1,.6,2.2]]},
 {k:'bois',name:'Bois enchanté',fact:'Le hibou peut tourner la tête de 270 degrés !',r:[76,99,133,153],front:'n',ground:0x5f8a3e,tex:'grass',col:'#3a6a3a',sp:[2,5,9,13,14,4],mounds:[[-.3,-.5,1.3,3],[.5,-.2,.9,2.5],[.1,.5,.6,2]]},
 {k:'manchots',name:'Banquise des manchots',fact:'Ils ne volent pas, mais nagent très vite.',r:[102,128,133,153],front:'n',ground:0xeef6fb,col:'#2a6ad8',sp:['Manchot'],mounds:[[-.45,-.4,1.6,3.2],[.4,-.5,1.1,2.6]]},
 {k:'flamants',name:'Lagune des flamants',fact:'Ils sont roses grâce aux crevettes qu’ils mangent !',r:[2,20,160,175],front:'s',ground:0xe8dcb0,tex:'sand',col:'#e86a9a',sp:['Flamant rose'],mounds:[[-.6,.5,.6,2]]},
 {k:'kangourous',name:'Bush des kangourous',fact:'Le bébé grandit dans la poche de sa maman.',r:[23,43,160,175],front:'s',ground:0xd8925a,tex:'sand',col:'#c86a2a',sp:['Kangourou'],mounds:[[.4,.4,1.4,3],[-.5,.3,.7,2.4]]},
 {k:'hippos',name:'Rivière des hippopotames',fact:'Ils passent la journée dans l’eau pour se rafraîchir.',r:[46,64,160,175],front:'s',ground:0x9ab070,tex:'grass',col:'#7a5a8a',sp:['Hippopotame'],mounds:[[.55,.5,.8,2.4]],swim:{u:-.1,v:-.1,rx:.55,rz:.5}},
 {k:'tortues',name:'Île aux tortues',fact:'Elles peuvent vivre plus de 100 ans.',r:[68,84,160,175],front:'s',ground:0xe8d8a8,tex:'sand',col:'#3a8a5a',sp:['Tortue géante'],mounds:[[0,.3,.9,2.6]]},
 {k:'pandas',name:'Forêt de bambous',fact:'Un panda mange 30 kg de bambou par jour.',r:[87,106,160,175],front:'s',ground:0x8ab86a,tex:'grass',col:'#2a2733',sp:['Panda géant'],mounds:[[-.3,.4,1.2,2.8],[.5,-.1,.7,2.2]]},
 {k:'ours',name:'Montagne des ours',fact:'L’ours adore le miel et les poissons.',r:[109,128,160,175],front:'s',ground:0x6a8a4a,tex:'grass',col:'#7a4a2a',sp:['Ours brun'],mounds:[[.3,.5,2.2,3.2],[-.4,.4,1.2,2.6]]},
 {k:'legendes',name:'Vallon des légendes',fact:'Dragons, licornes et phénix : des animaux sortis des contes !',r:[2,24,182,197],front:'s',ground:0xc8e8a8,tex:'grass',col:'#8a4ad8',sp:[6,7,8,15],mounds:[[.3,.5,1.8,3],[-.5,.2,1,2.4]]},
 {k:'singes',name:'Terre des singes',fact:'Entre par la porte : les singes vivent en liberté autour de toi !',r:[27,52,182,197],front:'s',ground:0x7aa85a,tex:'grass',col:'#5a8a2a',sp:['Singe'],mounds:[[-.95,.75,.8,2.2],[.95,.75,.7,2.2]],walk:39.5},
 {k:'savane',name:'Savane : girafes et zèbres',fact:'La girafe est l’animal le plus grand du monde.',r:[55,95,182,197],front:'s',ground:0xe0c070,tex:'sand',col:'#c8843a',sp:['Girafe','Zèbre'],mounds:[[-.6,.4,1,3.5],[.5,.5,1.4,4],[.1,-.2,.5,3]]},
 {k:'elephants',name:'Plaine des éléphants',fact:'Leur trompe sert de nez, de main et de douche !',r:[98,113,182,197],front:'s',ground:0xc8a880,tex:'sand',col:'#6a6a7a',sp:['Éléphant'],mounds:[[.4,.5,1,2.6]]},
 {k:'lions',name:'Rocher des lions',fact:'Un lion dort jusqu’à 20 heures par jour.',r:[115,128,182,197],front:'s',ground:0xd8b070,tex:'sand',col:'#c8843a',sp:['Lion'],mounds:[[.1,.45,2,2.8]]}];
const zSpName=s=>typeof s==='number'?PETS[s].n:s,zSpIdx=s=>typeof s==='number'?s:zPetOf(s);
E.forEach((o,ei)=>{const e=Object.assign({},o);[e.x0,e.x1,e.z0,e.z1]=o.r;e.cx=(e.x0+e.x1)/2;e.cz=(e.z0+e.z1)/2;e.rx=(e.x1-e.x0)/2-.5;e.rz=(e.z1-e.z0)/2-.5;e.seed=ei*1.7+.4;e.sh=zShape(e);
  e.mounds=o.mounds.map(([u,v,h,s])=>[e.cx+u*e.rx*.8,e.cz+v*e.rz*.8,h,s]);ZOO.enc.push(e);e.grp=G(S);ZOO.dyn.push(e.grp);HY=(x,z)=>zHeight(e,x,z);
  /* ground with relief */{const R_=14,N=64,pos=[],idx=[];for(let k=0;k<=R_;k++)for(let j=0;j<N;j++){const th=j/N*TAU,r=e.sh(th)*k/R_*1.015,x=e.cx+Math.cos(th)*r*e.rx,z=e.cz+Math.sin(th)*r*e.rz;pos.push(x,zHeight(e,x,z)+.04,z)}
    for(let k=0;k<R_;k++)for(let j=0;j<N;j++){const a=k*N+j,b=k*N+(j+1)%N,c=(k+1)*N+j,d=(k+1)*N+(j+1)%N;idx.push(a,c,b,b,c,d)}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();const p=geo.attributes.position,uv=[];for(let i=0;i<p.count;i++)uv.push(p.getX(i)*.35,p.getZ(i)*.35);geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    const m=new THREE.Mesh(geo,gM(e.ground,e.tex||null));m.receiveShadow=true;g.add(m)}
  /* fence : low stone wall + 2 round rails + posts ; a door for the walk-in enclosures */
  {const N=Math.max(40,Math.round((e.rx+e.rz)*4)),pts=[];for(let j=0;j<N;j++){const th=j/N*TAU,r=e.sh(th);pts.push([e.cx+Math.cos(th)*r*e.rx,e.cz+Math.sin(th)*r*e.rz])}
    const fz=e.front==='n'?e.z1:e.z0;const inDoor=(x,z)=>e.walk!=null&&Math.abs(x-e.walk)<1.4&&Math.abs(z-fz)<e.rz*.6;
    const runs=[];let cur=[];const st=pts.findIndex(p=>inDoor(p[0],p[1]))>=0?pts.findIndex((p,j)=>inDoor(...p)&&!inDoor(...pts[(j+1)%N]))+1:0;
    for(let k=0;k<=N;k++){const p=pts[(st+k)%N];if(inDoor(p[0],p[1])){if(cur.length>1)runs.push(cur);cur=[]}else cur.push(p)}if(cur.length>1)runs.push(cur);
    const wm=tm(0xd0c0a0,'stone'),rm=WOOD(0x8a6040);
    runs.forEach(run=>{const pos=[],idx=[],th=.35,h=.5;for(let i=0;i<run.length;i++){const a=run[Math.max(0,i-1)],b=run[Math.min(run.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,nx=-dz/l*th/2,nz=dx/l*th/2,[x,z]=run[i];
        pos.push(x+nx,0,z+nz,x+nx,h,z+nz,x-nx,h,z-nz,x-nx,0,z-nz)}
      for(let i=0;i<run.length-1;i++){const a=i*4,b=(i+1)*4;idx.push(a,b,a+1,a+1,b,b+1,a+1,b+1,a+2,a+2,b+1,b+2,a+2,b+2,a+3,a+3,b+2,b+3)}
      const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));ge.setIndex(idx);ge.computeVertexNormals();wuv(ge,.5);const wmh=new THREE.Mesh(ge,wm);wmh.castShadow=wmh.receiveShadow=true;g.add(wmh);
      const cv=new THREE.CatmullRomCurve3(run.map(p=>new V3(p[0],0,p[1])));[.85,1.25].forEach(y=>{const tg=new THREE.TubeGeometry(cv,run.length*3,.055,6,false);tg.translate(0,y,0);const t=new THREE.Mesh(tg,rm);t.castShadow=true;g.add(t)});
      run.forEach((p,i)=>{if(i%2===0)inst('zpost',CYL(.07,.08,1.25,6),WOOD(0x6b4a34),S,[p[0],.85,p[1]]);if(i<run.length-1)zooSeg(p[0],p[1],run[i+1][0],run[i+1][1])})});
    if(e.walk!=null){const s=e.front==='n'?1:-1;[-1.5,1.5].forEach(d=>FM(rbox(.3,2.6,.3,.05,1),WOOD(0x8a6a4a),g,[e.walk+d,1.3,fz-s*.6],null,.003));FM(rbox(3.4,.5,.2,.05,1),WOOD(0x8a6a4a),g,[e.walk,2.6,fz-s*.6],null,.003);
      const m=new THREE.Mesh(new THREE.PlaneGeometry(3,.45),fsignMat(e.name,{w:900,h:135,bg:e.col}));m.position.set(e.walk,2.6,fz-s*.6+s*.12);if(s<0)m.rotation.y=PI;g.add(m);
      /* inner loop path */const P=[];for(let j=0;j<=16;j++){const th=j/16*TAU,r=e.sh(th)*.55;P.push([e.cx+Math.cos(th)*r*e.rx,e.cz+Math.sin(th)*r*e.rz])}pathStrip(P,2,gravelM,.06);pathStrip([[e.walk,fz+s*1.5],[e.walk,fz-s*e.rz*.45]],2,gravelM,.06)}}
  /* panels + adoption spots along the front (one per species) */
  {const fz=e.front==='n'?e.z1:e.z0,s=e.front==='n'?1:-1,n=e.sp.length;const xs=[];let span=Math.min(e.x1-e.x0-6,n*4.2);for(let i=0;i<n;i++)xs.push(e.cx-span/2+(n>1?span*i/(n-1):span/2));
    if(e.walk!=null)xs.forEach((x,i)=>{if(Math.abs(x-e.walk)<2.4)xs[i]=x+(x<e.walk?-2.4:2.4)});e.spots=[];
    xs.forEach((x,i)=>{const sp=e.sp[i],pi=zSpIdx(sp);const sx=x,sz=fz+s*1.6;e.spots.push({x:sx,z:sz,i:pi});ZOO.spots.push({x:sx,z:sz,i:pi,e});
      const post=G(g,[sx+s*.0,0,fz+s*.95]);FM(CYL(.05,.06,1.3,6),WOOD(0x6b4a34),post,[0,.65,0],null,.002);const tag=priceTag(post,PETS[pi].n+' · '+(PETP[pi]?PETP[pi]+' pts':'Gratuit'),0,1.25,s*.04,s>0?0:PI,'#fff6d8');tag.scale.set(2.4,1.5,1)});
    const bx=e.walk!=null?(e.walk<e.cx?e.x1-3:e.x0+3):(n>2?e.x0+2.2:e.cx+(n>1?0:3.2)),bz=fz+s*1.8;sign(bx,bz,s>0?0:PI,e.name,e.fact,e.col);colCirc(bx,bz,.35)}
});
/* ---------- decor per enclosure (u,v from -1 to 1 inside the shape) ---------- */
const byK=k=>ZOO.enc.find(e=>e.k===k);
const D={
 ferme:(e,at)=>{const [hx,hz]=at(-.55,-.5);const b=G(g,[hx,Y(hx,hz),hz],[0,.3,0]);W(4,2.6,3.2,tm(0xc8463a,'planks'),b,0,1.3,0,0,true);[-1,1].forEach(s=>FM(rbox(4.4,.12,2.1,.04,1),PLAIN(0x5a4a44),b,[0,3.1,s*.9],[s*.6,0,0],.004));FM(rbox(1.2,1.6,.05,.02,1),PLAIN(0xfff6ea),b,[0,.8,1.62],null,0);hardCol(hx,hz,2.1,1.7,.3);
   pond(...at(.45,-.35),2.4,1.6,0x6ac0e8);hay(...at(-.1,-.6));hay(...at(.05,-.7));trough(...at(.6,.3),.4);leafy(...at(-.75,.5),1);bushZ(...at(.8,.6),1);for(let k=0;k<10;k++)tuft(...at(zR(-.8,.8),zR(-.8,.8)),0x7aa850)},
 copains:(e,at)=>{kennel(...at(-.6,-.4),0xd23b4b,.4);kennel(...at(-.3,-.62),0x3a7bff,-.2);ball(...at(.2,.1));ball(...at(-.1,.4),0xffd84a);ball(...at(.5,-.3),0x5ad86a);leafy(...at(.65,-.55),.9,0x5aa848);
   const [cx,cz]=at(.55,.35);const ct=G(g,[cx,Y(cx,cz),cz]);FM(CYL(.08,.08,1.8,8),PLAIN(0xd8c0a0),ct,[0,.9,0],null,0);[[1.8,.5],[1.2,.4],[.6,.45]].forEach(([y,r])=>FM(CYL(r,r,.08,14),FAB(0xb88aff),ct,[0,y,0],null,.003));
   flowers(...at(-.5,.5),10,1.2);flowers(...at(.1,-.5),8,1);bushZ(...at(-.85,.1),.9,0xff8ac8)},
 bois:(e,at)=>{[[-.6,-.5,1.1],[.6,-.55,1],[-.2,.6,1.2],[.7,.45,.9]].forEach(([u,v,s],i)=>(i%2?pine:leafy)(...at(u,v),s));pond(...at(.15,-.05),2,1.4,0x5aa8d8);
   {const [x,z]=at(-.6,.2);const y=Y(x,z);FM(CYL(.5,.55,.6,12),WOOD(0x8a6040),g,[x,y+.3,z],null,.003);FM(CYL(.45,.45,.02,12),WOOD(0xd8b48a),g,[x,y+.61,z],null,0)}
   for(let k=0;k<9;k++){const [x,z]=at(zR(-.8,.8),zR(-.8,.8));const y=Y(x,z);FM(CYL(.04,.05,.18,6),PLAIN(0xf4ead8),g,[x,y+.09,z],null,0);FM(new THREE.SphereGeometry(.12,8,6,0,TAU,0,PI/2),PLAIN(k%2?0xe2384a:0xff9a3a),g,[x,y+.17,z],null,0)}
   for(let k=0;k<6;k++){const [x,z]=at(zR(-.7,.7),zR(-.7,.7));const m=new THREE.Mesh(SPH(.06,6,5),LIT(0xfff6a0));m.position.set(x,Y(x,z)+zR(.8,2),z);g.add(m)}},
 manchots:(e,at)=>{pond(...at(.3,.2),4.2,2.6,0x3a9ad8);for(let k=0;k<6;k++){const [x,z]=at(zR(-.8,-.1),zR(-.7,.5));const m=FM(new THREE.DodecahedronGeometry(zR(.6,1.2),0),PLAIN(0xffffff),g,[x,Y(x,z)+.3,z],[k,k*2,0],.004);m.scale.y=.6}
   {const [x,z]=at(-.55,-.35);const sl=G(g,[x,Y(x,z),z],[0,.6,0]);FM(rbox(1,.1,3.4,.05,1),PLAIN(0xdff6ff),sl,[0,.7,1.4],[-.4,0,0],.003)}
   {const [x,z]=at(.5,-.55);const ig=FM(new THREE.SphereGeometry(1.2,14,8,0,TAU,0,PI/2),PLAIN(0xf4fbff),g,[x,Y(x,z),z],null,.004);FM(rbox(.6,.7,.5,.1,1),PLAIN(0x6a8aa8),g,[x,Y(x,z)+.35,z+1.05],null,0)}},
 flamants:(e,at)=>{pond(...at(.05,-.05),5.2,3.6,0x7fd0f0);palm(...at(-.75,.55),.8);palm(...at(.7,.6),.7);for(let k=0;k<8;k++)tuft(...at(zR(-.8,.8),zR(.5,.8)),0x8ac060)},
 kangourous:(e,at)=>{for(let k=0;k<3;k++){const [x,z]=at(-.6+k*.55,k%2?.5:-.45);const y=Y(x,z);FM(CYL(.12,.18,4.2,7),PLAIN(0xe8e0d0),g,[x,y+2.1,z],[0,0,.06],.003);const c=FM(SPH(1.4,8,6),PLAIN(0x7aa86a),g,[x+.2,y+4.4,z],null,.004);c.scale.y=.55}
   for(let k=0;k<12;k++)tuft(...at(zR(-.8,.8),zR(-.8,.8)),0xc8a050);rock(...at(.6,-.3),1.1,0xc87a4a)},
 hippos:(e,at)=>{const sw=e.swim,[x,z]=at(sw.u,sw.v);disc(x,z,sw.rx*e.rx+.5,sw.rz*e.rz+.5,gM(0x8a6a4a,'sand'),.06);disc(x,z,sw.rx*e.rx,sw.rz*e.rz,waterM(0x5a8a7a),.09);palm(...at(.7,.6),.9);bushZ(...at(-.7,.6),1.2);for(let k=0;k<6;k++)FM(CYL(.02,.02,1,4),PLAIN(0x6a8a3a),g,[x+Math.cos(k)*sw.rx*e.rx,.5,z+Math.sin(k)*sw.rz*e.rz],null,0)},
 tortues:(e,at)=>{pond(...at(-.4,-.3),1.8,1.2,0x6ac0d0);palm(...at(.6,.5),.9);palm(...at(-.6,.55),.8);rock(...at(.45,-.4),.9);for(let k=0;k<8;k++)tuft(...at(zR(-.8,.8),zR(-.8,.8)),0x8ac060)},
 pandas:(e,at)=>{for(let c=0;c<4;c++){const [bx,bz]=at([-.6,.1,.65,-.15][c],[.5,.65,.3,-.55][c]);for(let k=0;k<9;k++){const x=bx+Math.cos(k*2.4)*1.1,z=bz+Math.sin(k*2.4)*.8,y=Y(x,z);FM(CYL(.05,.05,3.4,6),PLAIN(k%2?0x7ac04a:0x5aa83a),g,[x,y+1.7,z],[0,0,(k%3-1)*.05],0);FM(new THREE.ConeGeometry(.3,.8,5),PLAIN(0x4a9a3a),g,[x,y+3.4,z],null,0)}}
   {const [x,z]=at(.55,-.4);const p=G(g,[x,Y(x,z),z]);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>FM(CYL(.12,.12,2.4,8),PLAIN(0xd8392b),p,[a*1.4,1.2,b*1.4],null,.003));FM(new THREE.ConeGeometry(2.6,1.2,4),PLAIN(0x2f6a5a),p,[0,2.9,0],[0,PI/4,0],.004);FM(rbox(3.4,.12,3.4,.05,1),WOOD(0xa8733a),p,[0,.12,0],null,0)}},
 ours:(e,at)=>{pine(...at(-.7,.5),1.2);pine(...at(.75,.2),1.1);pine(...at(-.2,.7),1);rock(...at(.3,.45),1.6);rock(...at(.45,.6),1);pond(...at(-.4,-.35),2.4,1.6,0x4a90b8);
   {const [x,z]=at(.4,-.45);FM(CYL(.4,.45,3.5,10),tm(0x7a5a3a,'bark'),g,[x,Y(x,z)+.4,z],[0,.6,PI/2],.003)}{const [x,z]=at(.3,.5);const c=FM(new THREE.SphereGeometry(1.3,12,8,0,PI),PLAIN(0x2a2026),g,[x,Y(x,z)-.2,z-1.5],null,0)}},
 legendes:(e,at)=>{const [rx,rz]=at(.05,.55);[0xff5a5a,0xffa54a,0xffe14a,0x5ad86a,0x4aa8ff,0xa86aff].forEach((c,k)=>FM(new THREE.TorusGeometry(3.2-k*.18,.1,6,36,PI),PLAIN(c),g,[rx,Y(rx,rz),rz],null,0));
   crystal(...at(-.6,-.3),.6,0xb88aff);crystal(...at(.65,-.2),.5,0x8ad8ff);crystal(...at(-.2,.65),.45,0xff9ad0);
   for(let k=0;k<4;k++){const [x,z]=at(zR(-.7,.7),zR(-.7,.7));rock(x,z,.6,0x3a3034)}pond(...at(.4,-.45),1.6,1.1,0xb8a8ff);
   {const [x,z]=at(-.55,.4);const t=G(g,[x,Y(x,z),z]);FM(CYL(.9,1,3,10),tm(0xd8d0e8,'stone'),t,[0,1.5,0],null,.004);FM(new THREE.ConeGeometry(1.2,1.6,10),PLAIN(0x8a5ad8),t,[0,3.8,0],null,.004)}},
 singes:(e,at)=>{const P_=[[-.65,.35],[-.25,.7],[.25,.7],[.65,.35]].map(([u,v])=>at(u,v));P_.forEach(([x,z],i)=>{leafy(x,z,1.15,i%2?0x3f8a3a:0x4f9a3e);FM(CYL(1.1,1.1,.12,12),WOOD(0xa8733a),g,[x,Y(x,z)+2.2,z],null,.003);colCirc(x,z,.35)});
   const rope=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),ry=Math.atan2(b[0]-a[0],b[1]-a[1]),y=(Y(...a)+Y(...b))/2;const r=G(g,[(a[0]+b[0])/2,y+2.15,(a[1]+b[1])/2],[0,ry,0]);for(let d=-L/2+1.1;d<L/2-1.1;d+=.5)FM(rbox(.7,.05,.25,.01,1),WOOD(0xc8935a),r,[0,-Math.cos(d/L*PI)*.25,d],null,0);[-.35,.35].forEach(s=>FM(CYL(.02,.02,L-2,4),PLAIN(0xd8c8a0),r,[s,.4,0],[PI/2,0,0],0))};
   rope(P_[0],P_[1]);rope(P_[1],P_[2]);rope(P_[2],P_[3]);ZOO.perch=P_.map(([x,z])=>[x,Y(x,z)+2.28,z]);
   for(let k=0;k<8;k++)bushZ(...at(zR(-.85,.85),zR(-.2,.85)),zR(.6,1))},
 savane:(e,at)=>{acacia(...at(-.7,.3),1.1);acacia(...at(.2,.65),1.25);acacia(...at(.75,-.3),1);pond(...at(-.15,-.35),3.4,2,0x6ab0c8);rock(...at(.45,.2),1.4,0xc8a47a);rock(...at(.52,.32),.9,0xc8a47a);
   {const [x,z]=at(-.4,-.55);FM(new THREE.ConeGeometry(.9,2.6,8),tm(0xb07a4a,'sand'),g,[x,Y(x,z)+1.3,z],null,.004)}
   {const [x,z]=at(-.2,.4);const f=G(g,[x,Y(x,z),z]);FM(CYL(.12,.14,4.2,7),WOOD(0x6b4a34),f,[0,2.1,0],null,.003);FM(CYL(.7,.5,.6,10,true),WOOD(0x8a6a4a),f,[0,4.3,0],null,.003);FM(SPH(.6,8,6),PLAIN(0x9ac04a),f,[0,4.5,0],null,0)}
   for(let k=0;k<26;k++)tuft(...at(zR(-.85,.85),zR(-.85,.85)))},
 elephants:(e,at)=>{pond(...at(.3,-.3),2.8,2,0x5aa0c8);rock(...at(-.6,.5),1.5,0xa08a70);leafy(...at(.65,.55),1.1);for(let k=0;k<3;k++){const [x,z]=at(-.5+k*.15,-.4+k*.12);FM(CYL(.35,.35,3,10),tm(0x7a5a3a,'bark'),g,[x,Y(x,z)+.35,z],[0,k*.5,PI/2],.003)}},
 lions:(e,at)=>{const [x,z]=at(.1,.4);rock(x,z,2.4,0xc8a47a);rock(x-2,z-.6,1.6,0xb8946a);{const [tx,tz]=at(-.55,-.4);const y=Y(tx,tz);FM(CYL(.18,.3,3.4,7),tm(0x8a6a4a,'bark'),g,[tx,y+1.7,tz],[0,0,.1],.003);[[-.6,2.6,.8],[.7,2.9,-.7]].forEach(([a,b,c])=>FM(CYL(.06,.1,1.6,6),tm(0x8a6a4a,'bark'),g,[tx+a*.6,y+b,tz],[0,0,c],0))}
   for(let k=0;k<14;k++)tuft(...at(zR(-.8,.8),zR(-.8,.8)))}};
ZOO.enc.forEach(e=>{HY=(x,z)=>zHeight(e,x,z);const at=(u,v)=>[e.cx+u*e.rx*.85,e.cz+v*e.rz*.85];D[e.k](e,at)});HY=()=>0;
/* ---------- trees, bushes and flower beds between the enclosures ---------- */
{let n=0;for(let i=0;i<900&&n<90;i++){const x=zR(ZOO.x0+1.5,ZOO.x1-1.5),z=zR(ZOO.z0+1.5,ZOO.z1-1.5);if(zAvDist(x,z)<1.6)continue;if(ZOO.enc.some(e=>x>e.x0-1.2&&x<e.x1+1.2&&z>e.z0-1.2&&z<e.z1+1.2))continue;
  if(x>55&&x<77&&z<157)continue;if(Math.abs(z-131.5)<1.5)continue;const r=Math.random();if(r<.35)bushZ(x,z,zR(.7,1.1),[0x4f9a3e,0x5aa848,0x3f8a3a][n%3]);else if(r<.55)flowers(x,z,7,.8);else if(r<.8)leafy(x,z,zR(.7,1));else pine(x,z,zR(.6,.9));n++}}
ZOO.g=g}
const byK=k=>ZOO.enc.find(e=>e.k===k);
/* ================= animals of the zoo species ================= */
function zSpawn(kind,e,n,o={}){const grp=e?e.grp:(o.grp||ZOO.free||(ZOO.free=G(S),ZOO.dyn.push(ZOO.free),ZOO.free));for(let i=0;i<n;i++){const A=(o.make||ZB[kind])(i);A.kind=kind;A.e=e;A.band=o.band;
  const p=e?zRandIn(e,.7):{x:zR(o.band.x0,o.band.x1),z:zR(o.band.z0,o.band.z1)};A.g.position.set(p.x,0,p.z);A.yaw=zR(0,TAU);A.g.rotation.y=A.yaw;A.g.scale.setScalar(A.scale*(o.sc||1));A.wait=zR(0,4);A.ph=zR(0,TAU);A.seed=zR(0,9);A.v=0;grp.add(A.g);zMergeRig(A);A.g.traverse(o=>{o.castShadow=false});ZOO.animals.push(A);
  if(o.perch&&o.perch[i]){A.perch=o.perch[i];A.g.position.set(...o.perch[i]);A.wait=1e9}}}
/* démarrage plus rapide : les animaux (le plus long à fabriquer) sont construits petit à petit, seulement quand on s'approche
   du parc, un groupe par image (ZOO.todo, zooBuildStep) */
ZOO.herds=[];ZOO.todo=[
 ()=>zSpawn('flamant',byK('flamants'),5),()=>zSpawn('manchot',byK('manchots'),5,{make:i=>ZB.manchot(i<2)}),()=>zSpawn('kangourou',byK('kangourous'),4),()=>zSpawn('tortue',byK('tortues'),3),
 ()=>zSpawn('girafe',byK('savane'),2),()=>zSpawn('zebre',byK('savane'),3),()=>zSpawn('elephant',byK('elephants'),2,{make:i=>{const A=ZB.elephant();if(i)A.scale=.6;return A}}),
 ()=>zSpawn('lion',byK('lions'),3,{make:i=>ZB.lion(i>0)}),()=>zSpawn('panda',byK('pandas'),2),()=>zSpawn('hippo',byK('hippos'),2),()=>zSpawn('ours',byK('ours'),2),
 ()=>zSpawn('singe',byK('singes'),7,{perch:ZOO.perch}),()=>zSpawn('paon',null,3,{band:{x0:8,x1:122,z0:155.6,z1:157.4}})];
/* the 22 « classic » companions live in the Mini-ferme, the Jardin des copains, the Bois enchanté and the Vallon des légendes */
ZOO.enc.forEach(e=>{const cls=e.sp.filter(s=>typeof s==='number');if(!cls.length)return;ZOO.todo.push(()=>{const ag=G(S);ag.visible=false;ZOO.keep.push(ag);const herd=[];
  cls.forEach((i,ci)=>{for(let a=0;a<(cls.length<5?2:1);a++){const P=buildPetModel(i,a===1?0:1);P.root.traverse(o=>{o.castShadow=false});P.fx=[];P.root.scale.setScalar([6,7,17,21].includes(i)?1.1:1.3);const p=zRandIn(e,.7);P.root.position.set(p.x,0,p.z);P.yaw=zR(0,TAU);P.root.rotation.y=P.yaw;ag.add(P.root);herd.push({P,wait:zR(0,3),tg:null})}});
  ZOO.herds.push({e,ag,herd})})});
function zooBuildStep(){const f=ZOO.todo.shift();if(f)try{f()}catch(err){console.warn('zoo',err)}}
VILLAGE.anim.push(()=>{if(!ZOO.todo.length||AREA!=='out')return;const px=pl.position.x,pz=pl.position.z;
  if(pz>ZOO.z0-75&&px>ZOO.x0-70&&px<ZOO.x1+70)zooBuildStep()});/* à 75 m du parc : un groupe par image (les animaux ne se montrent qu'à moins de 48 m) */
/* ---------- life : wander inside the shape, over the hills ---------- */
VILLAGE.anim.push(t=>{const dt=clamp(t-(ZOO.t||t),0,.05);ZOO.t=t;if(AREA!=='out')return;const px=pl.position.x,pz=pl.position.z,near=pz>ZOO.z0-45&&px>ZOO.x0-40&&px<ZOO.x1+40;
  ZOO.dyn.forEach(gr=>gr.visible=near);ZOO.keep.forEach(gr=>gr.visible=near);if(!near||!dt)return;
  /* shop : cut-away view when you are inside */const S_=ZOO.shop,inShop=px>S_.x0&&px<S_.x1&&pz>S_.z0&&pz<S_.z1;ZOO.shell.visible=!inShop;
  if(inShop!==ZOO.inShop){if(inShop)toast(pz<(S_.z0+S_.z1)/2&&ZOO.inShop!=null?'Bienvenue à la boutique du Village des compagnons !':'Boutique du Village des compagnons');else if(ZOO.inShop&&pz<S_.z0)toast('À bientôt au Village des compagnons !');ZOO.inShop=inShop}
  for(const A of ZOO.animals){const g=A.g,p=g.position,far=Math.abs(p.x-px)>48||Math.abs(p.z-pz)>42;g.visible=!far;if(far)continue;const e=A.e;
    if(A.perch){A.head.rotation.y=Math.sin(t*.7+A.ph)*.6;g.rotation.y=A.yaw+Math.sin(t*.2+A.ph)*.4;A.tail&&(A.tail.rotation.z=Math.sin(t*1.5+A.ph)*.3);continue}
    if(A.wait>0){A.wait-=dt;A.v=lerp(A.v,0,Math.min(1,dt*4));if(A.call&&A.call>t&&e){const c=A.callP,dx=c.x-p.x,dz=c.z-p.z;if(Math.hypot(dx,dz)>2.6){/* come to the fence, toward the visitors */let k=1;for(;k>0;k-=.05)if(zInside(e,e.cx+(c.x-e.cx)*k,e.cz+(c.z-e.cz)*k,.78))break;A.tg={x:e.cx+(c.x-e.cx)*k,z:e.cz+(c.z-e.cz)*k};A.wait=0}}}
    else{if(!A.tg){if(e){const o=Math.random()<.5&&ZOO.animals.find(B=>B!==A&&B.kind===A.kind&&B.e===e&&!B.perch);const q=o?{x:o.g.position.x+zR(-2.5,2.5),z:o.g.position.z+zR(-2.5,2.5)}:null;A.tg=q&&zInside(e,q.x,q.z,.78)?q:zRandIn(e,.78)}else A.tg={x:zR(A.band.x0,A.band.x1),z:zR(A.band.z0,A.band.z1)}}
      const dx=A.tg.x-p.x,dz=A.tg.z-p.z,d=Math.hypot(dx,dz);if(d<.4){A.tg=null;A.wait=A.lazy?zR(4,12):zR(1.5,6)}else{const ty=Math.atan2(dx,dz);let dy=ty-A.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));A.yaw+=clamp(dy,-1.6*dt,1.6*dt);
        A.v=lerp(A.v,Math.abs(dy)>1.2?A.spd*.3:A.spd,Math.min(1,dt*2));const nx=p.x+Math.sin(A.yaw)*A.v*dt,nz=p.z+Math.cos(A.yaw)*A.v*dt;if(!e||zInside(e,nx,nz,.86)){p.x=nx;p.z=nz}else A.tg=null}}
    g.rotation.y=A.yaw;zAnimate(A,dt,t,A.v,A.g,A.g);let gy=e?zHeight(e,p.x,p.z):0;
    if(A.fan)A.fan.rotation.x=(A.fanUp>t)?lerp(A.fan.rotation.x,-.2,Math.min(1,dt*3)):lerp(A.fan.rotation.x,-1.35,Math.min(1,dt*2));
    if(A.swim&&e&&e.swim){const w=Math.hypot((p.x-(e.cx+e.swim.u*e.rx*.85))/(e.swim.rx*e.rx),(p.z-(e.cz+e.swim.v*e.rz*.85))/(e.swim.rz*e.rz))<.85;A.sy=lerp(A.sy||0,w?-.55:0,Math.min(1,dt*2));gy+=A.sy}
    if(A.hop)p.y+=gy;else p.y=gy}
  for(const A of ZOO.animals)if(A.fan&&Math.hypot(A.g.position.x-px,A.g.position.z-pz)<4&&!(A.fanUp>t)){A.fanUp=t+6;A.wait=6;A.yaw=Math.atan2(px-A.g.position.x,pz-A.g.position.z)+PI}
  /* the classic companions (updatePet, as when they follow you) */
  const sv=pet;try{ZOO.herds.forEach(H=>{const e=H.e;if(Math.abs(e.cx-px)>50||Math.abs(e.cz-pz)>45){H.herd.forEach(q=>q.P.root.visible=false);return}const ctx={pos:new V3(px,0,pz),yaw:0,spd:0,act:null,jumped:false};
    H.herd.forEach(q=>{const P=q.P,p=P.root.position;const far=Math.abs(p.x-px)>34||Math.abs(p.z-pz)>30;P.root.visible=!far;if(far)return;if(q.call&&q.call>t){q.tg=q.callP;q.wait=0}if(q.wait>0){q.wait-=dt;P.goal=new V3(p.x,0,p.z)}else{if(!q.tg)q.tg=zRandIn(e,.78);const dx=q.tg.x-p.x,dz=q.tg.z-p.z,d=Math.hypot(dx,dz);
      if(d<.3){q.tg=null;q.wait=zR(1.5,5);P.goal=new V3(p.x,0,p.z)}else{const s=Math.min(d,.55)/d;P.goal=new V3(p.x+dx*s,0,p.z+dz*s)}}
      const ox=p.x,oz=p.z;pet=P;updatePet(dt,t,ctx);if(!zInside(e,p.x,p.z,.86)){p.x=ox;p.z=oz;q.tg=null}})})}finally{pet=sv}});
/* ---------- the keeper's quiz : questions de français (5e) sur les animaux ---------- */
const QZOO=[['Les girafes ___ (manger) des feuilles d’acacia — présent','mangent',['mange','manges']],['Le pluriel de « un animal » ?','des animaux',['des animals','des animauxs']],['Le féminin de « lion » ?','lionne',['lione','lionesse']],
 ['« L’éléphant boit avec sa trompe. » Le COD est…','rien : « boit » n’a pas de COD ici',['sa trompe','l’éléphant']],['Homophones : le singe ___ grimpé dans l’arbre','a',['à','as']],['Les manchots ___ (nager) hier — passé composé','ont nagé',['ont nagés','sont nagé']],
 ['Un synonyme de « féroce » ?','sauvage et cruel',['gentil','timide']],['Le pluriel de « un kangourou » ?','des kangourous',['des kangourouxs','des kangouroux']],['« Rapide comme un guépard » est une…','comparaison',['métaphore','personnification']],
 ['Demain, nous ___ (voir) les pandas — futur','verrons',['voirons','verons']],['Les tortues que j’ai ___ (voir) étaient énormes','vues',['vu','vus']],['Le féminin de « ours » ?','ourse',['oursse','ourson']],
 ['Il faut que tu ___ (être) calme devant les lions','sois',['es','soit']],['« Les flamants roses » : « roses » est un…','adjectif',['nom','verbe']],['Le petit de la girafe s’appelle…','le girafon',['le girafeau','le girafin']],
 ['« L’hippopotame se baigne. » Le verbe est…','pronominal',['transitif','impersonnel']],['Antonyme de « sauvage » ?','domestique',['libre','féroce']],['Les singes ___ (sauter) partout pendant que je les regardais — imparfait','sautaient',['sautait','sautèrent']],
 ['Le petit de la vache s’appelle…','le veau',['le vachon','le taurillon']],['Le pluriel de « un cheval » ?','des chevaux',['des chevals','des chevauxs']],['« Le renard est rusé. » « rusé » est…','attribut du sujet',['COD','complément de lieu']],
 ['Les licornes ___ (être) des animaux imaginaires — présent','sont',['est','son']],['Le cri du hibou : il…','hulule',['brame','barrit']],['Le cri de l’éléphant : il…','barrit',['rugit','bêle']]];
function zQuiz(e,s){const now=performance.now()/1000,cd=(ZOO.quizT[e.k]||0)-now;if(cd>0){toast(e.fact);return}const q=QZOO[Math.floor(Math.random()*QZOO.length)],x=pl.position.x,z=pl.position.z;
  askQ(q,'Quiz du soigneur · '+e.name+' · +6 pts',()=>{ZOO.quizT[e.k]=performance.now()/1000+45;addPts(6);popText('+6',new V3(x,2,z));toast('Bravo ! Les animaux de « '+e.name+' » viennent te voir.');
    ZOO.animals.forEach(A=>{if(A.e===e&&!A.perch){A.call=ZOO.t+14;A.callP={x:s.x,z:s.z};A.wait=.1}});ZOO.herds.forEach(H=>{if(H.e===e)H.herd.forEach(q_=>{let k=1;for(;k>0;k-=.05)if(zInside(e,e.cx+(s.x-e.cx)*k,e.cz+(s.z-e.cz)*k,.78))break;q_.call=ZOO.t+10;q_.callP={x:e.cx+(s.x-e.cx)*k+zR(-.8,.8),z:e.cz+(s.z-e.cz)*k}})});
    PA&&PA.burst&&PA.burst(x,1.6,z,16,1,{c:0xff6a9a,s:.12,life:1,h:3})},()=>{ZOO.quizT[e.k]=performance.now()/1000+15;toast('Pas tout à fait… '+e.fact)})}
/* ---------- adopt : every animal of the park can become your companion ---------- */
function zAdopt(i){shopPick('p',i,'pet');toast(owns('p',i)?`${PETS[i].n} te suit maintenant !`:`${PETS[i].n} · ${PETP[i]} pts : touche Acheter pour l’adopter`)}
const zAdoptAct=i=>({label:(owns('p',i)?'Prendre · ':'Adopter · ')+PETS[i].n,prio:6.5,fn:()=>zAdopt(i)});
CTXP.push(()=>{if(AREA!=='out'||RIDE.on||FRIDE.on||FGM.st)return [];const x=pl.position.x,z=pl.position.z,out=[];if(z<ZOO.z0-1||z>ZOO.z1||x<ZOO.x0||x>ZOO.x1)return out;
  let best=null,bd=1.7;for(const s of ZOO.spots){const d=Math.hypot(x-s.x,z-s.z);if(d<bd){bd=d;best=s}}
  if(best){out.push(zAdoptAct(best.i));const e=best.e,cd=(ZOO.quizT[e.k]||0)-performance.now()/1000;out.push({label:cd>0?`${e.name} · reviens dans ${Math.ceil(cd)} s`:`Quiz du soigneur · ${e.name}`,prio:6,fn:()=>zQuiz(e,best)})}
  if(ZOO.desk&&Math.hypot(x-ZOO.desk.x,z-ZOO.desk.z)<2.4){out.push({label:'Tous les compagnons (menu)',prio:7,fn:()=>openSheet('pet')});out.push(zAdoptAct(zPetOf('Paon')))}
  if(Math.hypot(x-66,z-150.5)<2.2)out.push(zAdoptAct(zPetOf('Paon')));
  return out});
/* ---------- plan ---------- */
function zooPlan(x,X,Y,k,road){x.fillStyle='#b8dca0';x.fillRect(X(ZOO.x1),Y(ZOO.z1),(ZOO.x1-ZOO.x0)*k,(ZOO.z1-ZOO.z0)*k);
  ZOO.enc.forEach(e=>{x.fillStyle={ferme:'#d8ec98',copains:'#ffd0e0',bois:'#8ab870',manchots:'#dff0ff',flamants:'#ffc8d8',kangourous:'#f0c090',hippos:'#c0d8a0',tortues:'#f0e0b0',pandas:'#c8e8a8',ours:'#a8c890',legendes:'#e0c8ff',singes:'#a8d888',savane:'#f0d890',elephants:'#d8c8b0',lions:'#f0d090'}[e.k]||'#e0e0d0';
    x.beginPath();for(let j=0;j<=24;j++){const th=j/24*TAU,r=e.sh(th);const px=X(e.cx+Math.cos(th)*r*e.rx),py=Y(e.cz+Math.sin(th)*r*e.rz);j?x.lineTo(px,py):x.moveTo(px,py)}x.fill()});
  road(66,52,66,131,3,'#f0e2c2');road(3,156.5,127,156.5,4,'#f0e2c2');road(3,178.6,127,178.6,4,'#f0e2c2');road(66,139,66,178.6,3,'#f0e2c2');road(21.5,156.5,21.5,178.6,3,'#f0e2c2');road(107.5,156.5,107.5,178.6,3,'#f0e2c2');
  const S_=ZOO.shop;x.fillStyle='#e8608e';x.fillRect(X(S_.x1),Y(S_.z1),(S_.x1-S_.x0)*k,(S_.z1-S_.z0)*k)}
