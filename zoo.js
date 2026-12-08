'use strict';
/* ===== zoo.js : Parc animalier de Nova, au nord de la ville (de l'autre côté des rails) =====
   Grand parc à visiter à pied : porte d'entrée, deux grandes allées, 11 enclos avec un décor adapté à chaque espèce,
   animaux en groupes qui se promènent, Terre des singes où l'on marche au milieu des singes, paons en liberté,
   panneaux « Quiz du soigneur » (questions de français, points) devant chaque enclos.
   Doit être chargé avant camping2.js (forêt) et accro.js (buildInst). */
function zR(a,b){return a+Math.random()*(b-a)}
const ZOO={x0:4,x1:126,z0:132,z1:198,gate:{x:66,z:132},enc:[],animals:[],groups:[],dyn:[],quizT:{}};
occ(ZOO.x0-1,ZOO.z0-3,ZOO.x1+1,ZOO.z1+2);occ(63.5,52,68.5,131);/* allée d'accès depuis l'écurie */
{
const g=G(S);/* décor fixe (fusionné ensuite pour les performances) */
const gM=(c,tex)=>tm(c,tex||null,{polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-6});
const plane=(x0,z0,x1,z1,mat,y=.03,par=g)=>{const p=new THREE.PlaneGeometry(x1-x0,z1-z0);p.rotateX(-PI/2);wuv(p,.4);const m=new THREE.Mesh(p,mat);m.position.set((x0+x1)/2,y,(z0+z1)/2);m.receiveShadow=true;par.add(m);return m};
const disc=(x,z,rx,rz,mat,y=.05,par=g)=>{const m=new THREE.Mesh(new THREE.CircleGeometry(1,28).rotateX(-PI/2),mat);m.scale.set(rx,1,rz);m.position.set(x,y,z);par.add(m);return m};
const waterM=c=>new THREE.MeshToonMaterial({color:c||0x5ab8e8,gradientMap:grad,transparent:true,opacity:.88,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-10});
const hardCol=(x,z,hx,hz)=>{colBox(x,z,hx,hz);COL[COL.length-1].hgt=3};/* barrières du zoo : trop hautes pour sauter à cheval */
const rock=(x,z,s,c,par=g)=>{const m=FM(new THREE.DodecahedronGeometry(s,0),tm(c||0xa89c8c,'stone'),par,[x,s*.35,z],[x*.7,z*1.3,0],.004);m.scale.y=.7;return m};
const acacia=(x,z,s=1)=>{FM(CYL(.14*s,.2*s,3.2*s,7),tm(0x7a5a3a,'bark'),g,[x,1.6*s,z],[0,0,.08],.003);const c=FM(SPH(1.9*s,10,6),PLAIN(0x6a9a3a),g,[x+.2*s,3.4*s,z],null,.004);c.scale.y=.32;colCirc(x,z,.25*s)};
const palm=(x,z,s=1)=>{for(let i=0;i<6;i++)FM(CYL(.13*s,.15*s,.6*s,7),tm(0x9a7a4a,'bark'),g,[x+i*.06*s,.3*s+i*.58*s,z],[0,0,-.06],0);for(let k=0;k<7;k++){const l=FM(SPH(1,8,4),PLAIN(k%2?0x3f9a3a:0x56b04a),g,[x+.35*s+Math.cos(k*.9)*1.1*s,3.6*s,z+Math.sin(k*.9)*1.1*s],[0,-k*.9,.35],0);l.scale.set(1.3*s,.08*s,.35*s)}colCirc(x,z,.22*s)};
const pine=(x,z,s=1)=>{FM(CYL(.15*s,.2*s,1.2*s,7),tm(0x7a5a3a,'bark'),g,[x,.6*s,z],null,0);for(let k=0;k<3;k++)FM(new THREE.ConeGeometry((1.5-k*.4)*s,1.6*s,8),PLAIN(0x2f6a3a),g,[x,(1.6+k*.9)*s,z],null,.004);colCirc(x,z,.3*s)};
const leafy=(x,z,s=1,c)=>{FM(CYL(.16*s,.24*s,2.4*s,7),tm(0x7a5a3a,'bark'),g,[x,1.2*s,z],null,.003);FM(SPH(1.5*s,10,8),PLAIN(c||0x4f9a3e),g,[x,3*s,z],null,.004);FM(SPH(1*s,8,6),PLAIN(c||0x5aa848),g,[x+.8*s,2.6*s,z+.4*s],null,0);colCirc(x,z,.3*s)};
const bushZ=(x,z,s=1,c)=>{const m=FM(SPH(.7*s,8,6),PLAIN(c||0x4f9a3e),g,[x,.4*s,z],null,.003);m.scale.y=.75};
const tuft=(x,z,c)=>{for(let k=0;k<4;k++)FM(new THREE.ConeGeometry(.06,.5,4),PLAIN(c||0xc8b060),g,[x+Math.cos(k*1.6)*.12,.22,z+Math.sin(k*1.6)*.12],[Math.cos(k)*.3,0,Math.sin(k)*.3],0)};
/* ---------- signs ---------- */
const sign=(x,z,ry,title,sub,col)=>{const s=G(g,[x,0,z],[0,ry,0]);[-.9,.9].forEach(a=>FM(CYL(.06,.07,1.6,8),WOOD(0x6b4a34),s,[a,.8,0],null,.003));
  const m=new THREE.Mesh(new THREE.PlaneGeometry(2.2,.95),fsignMat(title,{w:1024,h:440,bg:col||'#2f6a3a',sub}));m.position.set(0,1.5,.05);s.add(m);const b=FM(rbox(2.3,1.05,.06,.02,1),WOOD(0x6b4a34),s,[0,1.5,0],null,0);return s};
/* ---------- perimeter, entrance ---------- */
{const H=2.1,seg=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),ry=Math.atan2(x1-x0,z1-z0);const m=new THREE.Mesh(new THREE.BoxGeometry(.25,H,L),tm(0x8a6a4a,'planks'));m.position.set((x0+x1)/2,H/2,(z0+z1)/2);m.rotation.y=ry;m.castShadow=m.receiveShadow=true;g.add(m);
    for(let d=0;d<=L;d+=3.2)FM(CYL(.13,.13,H+.3,6),WOOD(0x5a3a2a),g,[x0+(x1-x0)*d/L,(H+.3)/2,z0+(z1-z0)*d/L],null,0);if(Math.abs(x1-x0)>Math.abs(z1-z0))hardCol((x0+x1)/2,z0,L/2,.15);else hardCol(x0,(z0+z1)/2,.15,L/2)};
  const {x0,x1,z0,z1}=ZOO,gx=ZOO.gate.x;seg(x0,z0,gx-4,z0);seg(gx+4,z0,x1,z0);seg(x0,z1,x1,z1);seg(x0,z0,x0,z1);seg(x1,z0,x1,z1);
  /* entrance arch */const a=G(g,[gx,0,z0]);[-4,4].forEach(s=>{FM(rbox(1.2,4.6,1.2,.08,1),tm(0xd8c4a0,'stone'),a,[s,2.3,0],null,.005);FM(new THREE.ConeGeometry(.95,1,4),PLAIN(0x3f8a4a),a,[s,5.1,0],[0,PI/4,0],.004);hardCol(gx+s,z0,.6,.6)});
  FM(rbox(9.2,.9,.5,.08,1),WOOD(0x6b4a34),a,[0,4.3,0],null,.005);[-1,1].forEach(k=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(7.4,1.25),fsignMat('PARC ANIMALIER',{w:1400,h:236,bg:'#2f6a3a',br:'#ffd23a',sub:'Girafes · Éléphants · Lions · Singes · Pandas'}));m.position.set(0,4.3,k*.27);if(k<0)m.rotation.y=PI;a.add(m)});
  /* little animal heads on the arch : giraffe & elephant silhouettes made of shapes */
  {const gh=G(a,[-2.6,5.35,0]);FM(CYL(.09,.11,.9,8),PLAIN(0xf0c050),gh,[0,.4,0],null,.003);FM(SPH(.22,10,8),PLAIN(0xf0c050),gh,[0,.95,.08],null,.003);[-1,1].forEach(s=>FM(CYL(.03,.03,.18,6),PLAIN(0x8a5a2a),gh,[s*.08,1.17,0],null,0));
   const el=G(a,[2.6,5.2,0]);FM(SPH(.4,12,10),PLAIN(0x9aa0aa),el,[0,.4,0],null,.003);[-1,1].forEach(s=>{const e=FM(SPH(.32,10,8),PLAIN(0x8a909a),el,[s*.42,.45,-.05],null,.003);e.scale.set(.35,1,.9)});FM(CYL(.08,.06,.55,8),PLAIN(0x9aa0aa),el,[0,.1,.32],[.3,0,0],.003)}
  /* plaza */disc(gx,z0+8,7,7,gM(0xe8dcc4,'cobble'),.035);
  /* ticket booth (free entry) */{const b=G(g,[gx-7.5,0,z0+5],[0,PI/2,0]);W(2.4,2.4,2,tm(0xd8c4a0,'planks'),b,0,1.2,0,0,true);const rf=FM(new THREE.ConeGeometry(2,1,4),PLAIN(0x3f8a4a),b,[0,2.9,0],[0,PI/4,0],.004);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(2,.5),fsignMat('Accueil · entrée libre',{w:900,h:220,bg:'#3a8ae0'}));m.position.set(0,2.05,1.04);b.add(m);hardCol(gx-7.5,z0+5,1.05,1.25)}
  /* map board */{const s=sign(gx+6.5,z0+5.5,-PI/2+.3,'Plan du parc','Flamants · Manchots · Kangourous · Tortues · Savane · Éléphants · Lions · Singes · Pandas · Hippos · Ours','#7a4a2a');colCirc(gx+6.5,z0+5.5,.4)}
  [[gx-4,z0+11],[gx+4,z0+11]].forEach(([x,z])=>{const b=G(g,[x,0,z],[0,x<gx?PI/2:-PI/2,0]);bench(b)});
}
/* ---------- avenues (gravel) ---------- */
pathStrip([[65.6,51.5],[66,62],[66.1,76],[66,104],[66,124],[66,133]],3.2,gravelM);
{const pl_=(x)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(3.4,.06,.5),WOOD(0x8a6a4a));m.position.set(66,.05,x);g.add(m)};for(let k=-3;k<=3;k++)pl_(127.6+k*.6)}/* passage à niveau */
pathStrip([[10,150],[122,150]],4,gravelM);pathStrip([[10,176],[122,176]],4,gravelM);
pathStrip([[10,148],[10,178]],3.4,gravelM);pathStrip([[122,148],[122,178]],3.4,gravelM);pathStrip([[66,140],[66,178]],3.4,gravelM);
for(let x=16;x<122;x+=14){lampPost(x,152.4);lampPost(x+7,173.6)}
[[30,152.6,0],[52,152.6,0],[84,152.6,0],[108,152.6,0],[38,173.4,PI],[88,173.4,PI],[112,173.4,PI]].forEach(([x,z,ry])=>{const b=G(g,[x,0,z],[0,ry,0]);bench(b)});
/* ---------- enclosure builder ---------- */
/* view: sides that face an avenue get a low wall + glass ; others a high palisade. sides: 'n','s','w','e' */
function enclosure(o){const {x0,x1,z0,z1}=o,e=Object.assign({},o);ZOO.enc.push(e);e.grp=G(S);ZOO.dyn.push(e.grp);
  plane(x0,z0,x1,z1,gM(o.ground,o.tex||'sand'),.03);
  const side=(k,a0,a1,fix,axis)=>{const view=o.view.includes(k),L=a1-a0,c=(a0+a1)/2,gap=o.gap&&o.gap[k];
    const parts=gap?[[a0,gap[0]],[gap[1],a1]]:[[a0,a1]];parts.forEach(([p0,p1])=>{const L_=p1-p0,c_=(p0+p1)/2;if(L_<.2)return;
      const pos=axis==='x'?[c_,0,fix]:[fix,0,c_],ry=axis==='x'?0:PI/2;const s=G(g,pos,[0,ry,0]);
      if(view){FM(rbox(L_,.7,.4,.06,1),tm(0xd8c4a0,'stone'),s,[0,.35,0],null,.004);const gl=new THREE.Mesh(new THREE.BoxGeometry(L_,1.3,.06),new THREE.MeshToonMaterial({color:0xcfefff,gradientMap:grad,transparent:true,opacity:.28,depthWrite:false}));gl.position.y=1.35;s.add(gl);
        FM(rbox(L_,.08,.12,.02,1),WOOD(0x6b4a34),s,[0,2.02,0],null,0);for(let d=-L_/2;d<=L_/2+.01;d+=2.4)FM(CYL(.05,.05,1.35,6),PLAIN(0x5a5a64),s,[d,1.35,0],null,0)}
      else{FM(rbox(L_,2,.3,.06,1),tm(o.wall||0x8a6a4a,o.wall?'stone':'planks'),s,[0,1,0],null,.004)}
      if(axis==='x')hardCol(c_,fix,L_/2,.25);else hardCol(fix,c_,.25,L_/2)})};
  side('s',x0,x1,z0,'x');side('n',x0,x1,z1,'x');side('w',z0,z1,x0,'z');side('e',z0,z1,x1,'z');
  /* info panel + quiz spot in front of each view side */
  o.view.forEach(k=>{const vx=k==='s'||k==='n'?(o.px!=null?o.px:(x0+x1)/2):k==='w'?x0-1.6:x1+1.6,vz=k==='n'?z1+1.6:k==='s'?z0-1.6:(z0+z1)/2,ry=k==='n'?0:k==='s'?PI:k==='w'?-PI/2:PI/2,sz=k==='n'?z1+.45:k==='s'?z0-.45:vz;
    if(o.noPanel&&o.noPanel.includes(k))return;const s=sign(vx+(k==='n'||k==='s'?2.4:0),sz,ry,o.name,o.fact,o.col);colCirc(vx+(k==='n'||k==='s'?2.4:0),sz,.3);(e.spots=e.spots||[]).push({x:vx,z:vz})});
  return e}
/* ---------- decor per habitat ---------- */
const habitats={
 flamants:e=>{disc((e.x0+e.x1)/2,(e.z0+e.z1)/2,8,4,waterM(0x7fd0f0));for(let k=0;k<14;k++){const a=k/14*TAU;for(let j=0;j<3;j++)FM(CYL(.02,.02,.9,4),PLAIN(0x6a8a3a),g,[(e.x0+e.x1)/2+Math.cos(a)*8.6+j*.1,.45,(e.z0+e.z1)/2+Math.sin(a)*4.5],[0,0,(j-1)*.1],0)}palm(e.x0+2,e.z0+2,.9);palm(e.x1-2,e.z0+2.5,.8)},
 manchots:e=>{plane(e.x0+1,e.z0+1,e.x1-1,e.z0+6,gM(0xf4fbff),.04);disc((e.x0+e.x1)/2+3,(e.z0+e.z1)/2+2.2,8,3,waterM(0x3a9ad8),.06);for(let k=0;k<7;k++){const m=FM(new THREE.DodecahedronGeometry(zR(.6,1.4),0),PLAIN(0xffffff),g,[zR(e.x0+1,e.x1-1),.4,zR(e.z0+.8,e.z0+4)],[k,k*2,0],.004);m.scale.y=.6}
   const sl=G(g,[e.x0+3,0,e.z0+5],[0,.2,0]);FM(rbox(1.2,.1,4,.05,1),PLAIN(0xdff6ff),sl,[0,.9,0],[-.4,0,0],.003);FM(rbox(1.4,1.6,1.2,.1,1),PLAIN(0xffffff),sl,[0,.8,-1.9],null,.004)},
 kangourous:e=>{for(let k=0;k<3;k++){const x=e.x0+4+k*8,z=e.z0+3+(k%2)*5;FM(CYL(.12,.18,4.2,7),PLAIN(0xe8e0d0),g,[x,2.1,z],[0,0,.06],.003);const c=FM(SPH(1.4,8,6),PLAIN(0x7aa86a),g,[x+.2,4.4,z],null,.004);c.scale.y=.55;colCirc(x,z,.2)}
   for(let k=0;k<12;k++)tuft(zR(e.x0+1,e.x1-1),zR(e.z0+1,e.z1-1),0xc8a050);rock(e.x1-4,e.z0+3,1.3,0xc87a4a)},
 tortues:e=>{palm(e.x0+3,e.z0+3,1);palm(e.x1-3,e.z0+4,.9);rock(e.x0+10,e.z0+3,1.1);rock(e.x0+16,e.z0+5,.8);disc(e.x1-8,e.z0+7,3,1.6,waterM(0x6ac0d0));for(let k=0;k<8;k++)tuft(zR(e.x0+1,e.x1-1),zR(e.z0+1,e.z1-1),0x8ac060)},
 savane:e=>{acacia(e.x0+8,e.z0+6,1.1);acacia(e.x0+30,e.z1-5,1.25);acacia(e.x1-8,e.z0+8,1);disc(e.x0+22,e.z0+8,4,2.2,waterM(0x6ab0c8));rock(e.x1-16,e.z1-6,1.6,0xc8a47a);rock(e.x1-14.5,e.z1-5,1,0xc8a47a);
   {const t=G(g,[e.x0+40,0,e.z0+5]);FM(new THREE.ConeGeometry(.9,2.6,8),tm(0xb07a4a,'sand'),t,[0,1.3,0],null,.004);colCirc(e.x0+40,e.z0+5,.8)}/* termitière */
   {const f=G(g,[e.x0+16,0,e.z1-3]);FM(CYL(.12,.14,4.2,7),WOOD(0x6b4a34),f,[0,2.1,0],null,.003);FM(CYL(.7,.5,.6,10,true),WOOD(0x8a6a4a),f,[0,4.3,0],null,.003);FM(SPH(.6,8,6),PLAIN(0x9ac04a),f,[0,4.5,0],null,0);colCirc(e.x0+16,e.z1-3,.2)}/* mangeoire haute des girafes */
   for(let k=0;k<26;k++)tuft(zR(e.x0+1,e.x1-1),zR(e.z0+1,e.z1-1))},
 elephants:e=>{disc(e.x1-8,(e.z0+e.z1)/2,6,4.5,waterM(0x5aa0c8));rock(e.x0+4,e.z1-4,1.8,0xa08a70);rock(e.x0+6.5,e.z1-3,1.2,0xa08a70);leafy(e.x0+12,e.z1-4,1.2);
   for(let k=0;k<3;k++){const l=FM(CYL(.35,.35,3.2,10),tm(0x7a5a3a,'bark'),g,[e.x0+5+k*1.2,.35,e.z0+4+k*.9],[0,k*.5,PI/2],.003);colCirc(e.x0+5+k*1.2,e.z0+4+k*.9,.4)}},
 lions:e=>{const cx=(e.x0+e.x1)/2+3,cz=e.z1-6;rock(cx,cz,3.2,0xc8a47a);rock(cx-3,cz+1,2.2,0xb8946a);rock(cx+2.5,cz-2,1.6,0xc8a47a);colCirc(cx,cz,2.4);
   {const t=G(g,[e.x0+4,0,e.z0+5]);FM(CYL(.18,.3,3.4,7),tm(0x8a6a4a,'bark'),t,[0,1.7,0],[0,0,.1],.003);[[-.6,2.6,.8],[.7,2.9,-.7],[.2,3.3,.9]].forEach(([a,b,c])=>FM(CYL(.06,.1,1.6,6),tm(0x8a6a4a,'bark'),t,[a*.6,b,0],[0,0,c],0));colCirc(e.x0+4,e.z0+5,.3)}
   for(let k=0;k<16;k++)tuft(zR(e.x0+1,e.x1-1),zR(e.z0+1,e.z1-1))},
 singes:e=>{const P=[];[[10,183],[18,193],[30,195],[38,186],[14,190],[34,181]].forEach(([x,z],i)=>{leafy(x,z,1.15,i%2?0x3f8a3a:0x4f9a3e);P.push([x,z])});
   /* platforms on trunks + rope bridges */
   [[10,183],[18,193],[30,195],[38,186]].forEach(([x,z])=>{FM(CYL(1.1,1.1,.12,12),WOOD(0xa8733a),g,[x,2.2,z],null,.003)});
   const rope=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),ry=Math.atan2(b[0]-a[0],b[1]-a[1]);const r=G(g,[(a[0]+b[0])/2,2.15,(a[1]+b[1])/2],[0,ry,0]);for(let d=-L/2+1.1;d<L/2-1.1;d+=.5)FM(rbox(.7,.05,.25,.01,1),WOOD(0xc8935a),r,[0,-Math.cos(d/L*PI)*.25,d],null,0);[-.35,.35].forEach(s=>FM(CYL(.02,.02,L-2,4),PLAIN(0xd8c8a0),r,[s,.4,0],[PI/2,0,0],0))};
   rope([10,183],[18,193]);rope([18,193],[30,195]);rope([30,195],[38,186]);
   {const c=G(g,[24,0,186]);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>FM(CYL(.08,.08,3,6),WOOD(0x6b4a34),c,[a*1.2,1.5,b*1.2],null,0));[1,2,2.9].forEach(y=>[-1,1].forEach(s=>FM(CYL(.04,.04,2.4,6),WOOD(0x8a6a4a),c,[s*1.2,y,0],[PI/2,0,0],0)));colCirc(24,186,1.4)}/* portique d'escalade */
   for(let k=0;k<10;k++)bushZ(zR(e.x0+2,e.x1-2),zR(e.z0+3,e.z1-2),zR(.6,1));
   /* inner walking loop */pathStrip([[24,178],[22,182],[16,187],[22,191],[30,190],[34,185],[28,181],[24,178]],2.2,gravelM)},
 pandas:e=>{for(let c=0;c<3;c++){const bx=e.x0+3+c*8,bz=e.z1-3-(c%2)*2;for(let k=0;k<9;k++){const x=bx+Math.cos(k*2.4)*1.1,z=bz+Math.sin(k*2.4)*.8;FM(CYL(.05,.05,3.4,6),PLAIN(k%2?0x7ac04a:0x5aa83a),g,[x,1.7,z],[0,0,(k%3-1)*.05],0);FM(new THREE.ConeGeometry(.3,.8,5),PLAIN(0x4a9a3a),g,[x,3.4,z],null,0)}colCirc(bx,bz,1)}
   {const p=G(g,[e.x1-5,0,e.z0+5]);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>FM(CYL(.12,.12,2.4,8),PLAIN(0xd8392b),p,[a*1.5,1.2,b*1.5],null,.003));FM(new THREE.ConeGeometry(2.8,1.2,4),PLAIN(0x2f6a5a),p,[0,2.9,0],[0,PI/4,0],.004);FM(rbox(3.6,.12,3.6,.05,1),WOOD(0xa8733a),p,[0,.12,0],null,0)}/* pagode */
   rock(e.x0+12,e.z0+3,1.1,0x9a948c);bushZ(e.x0+4,e.z0+3,1,0x5aa848)},
 hippos:e=>{disc((e.x0+e.x1)/2,(e.z0+e.z1)/2,9,6,waterM(0x6a8a6a),.06);disc((e.x0+e.x1)/2,(e.z0+e.z1)/2,10,7,gM(0x8a6a4a,'sand'),.045);palm(e.x0+2.5,e.z1-2.5,1);bushZ(e.x1-2,e.z1-2,1.2)},
 ours:e=>{pine(e.x0+3,e.z1-3,1.2);pine(e.x1-4,e.z1-4,1.1);pine(e.x0+10,e.z1-2.5,1);rock(e.x1-8,e.z0+4,1.5);rock(e.x1-6,e.z0+5.5,1);disc(e.x0+7,e.z0+6,3.5,2.2,waterM(0x4a90b8));
   {const l=FM(CYL(.4,.45,4,10),tm(0x7a5a3a,'bark'),g,[(e.x0+e.x1)/2,.4,e.z0+4],[0,.6,PI/2],.003);colCirc((e.x0+e.x1)/2,e.z0+4,.5)}}};
/* ---------- the enclosures ---------- */
const E=[
 {k:'flamants',name:'Flamants roses',fact:'Ils sont roses grâce aux crevettes qu’ils mangent !',x0:8,x1:30,z0:135,z1:147,view:['n'],ground:0xe8dcb0,col:'#e86a9a'},
 {k:'manchots',name:'Manchots',fact:'Ils ne volent pas, mais nagent très vite.',x0:33,x1:60,z0:135,z1:147,view:['n'],ground:0xdfe8ee,col:'#2a6ad8'},
 {k:'kangourous',name:'Kangourous',fact:'Le bébé grandit dans la poche de sa maman.',x0:72,x1:96,z0:135,z1:147,view:['n'],ground:0xd8925a,col:'#c86a2a'},
 {k:'tortues',name:'Tortues géantes',fact:'Elles peuvent vivre plus de 100 ans.',x0:99,x1:124,z0:135,z1:147,view:['n'],ground:0xe8d8a8,col:'#3a8a5a'},
 {k:'savane',name:'Savane : girafes et zèbres',fact:'La girafe est l’animal le plus grand du monde.',x0:13,x1:63,z0:152.5,z1:173.5,view:['s','n'],ground:0xe0c070,col:'#c8843a'},
 {k:'elephants',name:'Éléphants',fact:'Leur trompe sert de nez, de main et de douche !',x0:69,x1:96,z0:152.5,z1:173.5,view:['s','n'],ground:0xc8a880,col:'#6a6a7a'},
 {k:'lions',name:'Lions',fact:'Un lion dort jusqu’à 20 heures par jour.',x0:99,x1:119,z0:152.5,z1:173.5,view:['s','n'],ground:0xd8b070,col:'#c8843a'},
 {k:'singes',name:'Terre des singes',fact:'Entre par la porte : les singes vivent en liberté autour de toi !',x0:6,x1:42,z0:178.5,z1:197,view:['s'],ground:0x7aa85a,tex:'grass',gap:{s:[22.2,25.8]},col:'#5a8a2a',px:30},
 {k:'pandas',name:'Pandas géants',fact:'Un panda mange 30 kg de bambou par jour.',x0:45,x1:68,z0:178.5,z1:197,view:['s'],ground:0x8ab86a,tex:'grass',col:'#2a2733'},
 {k:'hippos',name:'Hippopotames',fact:'Ils passent la journée dans l’eau pour se rafraîchir.',x0:71,x1:96,z0:178.5,z1:197,view:['s'],ground:0x9ab070,tex:'grass',col:'#7a5a8a'},
 {k:'ours',name:'Ours bruns',fact:'L’ours adore le miel et les poissons.',x0:99,x1:124,z0:178.5,z1:197,view:['s'],ground:0x6a8a4a,tex:'grass',col:'#7a4a2a'}];
E.forEach(o=>{const e=enclosure(o);habitats[o.k](e)});
/* hedges between neighbouring enclosures (no empty corridors) */
[[30,33,135,147],[96,99,135,147],[96,99,152.5,173.5],[42,45,178.5,197],[68,71,178.5,197],[96,99,178.5,197],[4.2,8,135,147],[4.2,6,178.5,197]].forEach(([a,b,c,d])=>{const m=FM(rbox(b-a,1.7,d-c,.4,2),PLAIN(0x3f8a3a),g,[(a+b)/2,.85,(c+d)/2],null,.006);
  for(let z=c+1;z<d-.5;z+=2.2)FM(SPH(.32,8,6),PLAIN(0x4f9a3e),g,[(a+b)/2,1.75,z],null,0);hardCol((a+b)/2,(c+d)/2,(b-a)/2,(d-c)/2)});
/* monkey land : the walkway inside is a real visit (gap in the glass) ; sign at the door */
{const s=sign(28.2,177.9,PI,'Terre des singes','Entrée · les singes sont en liberté','#5a8a2a');}
ZOO.g=g}
/* ================= animals ================= */
const ZTX={zebre:fTex('zebre',128,128,(x,w,h)=>{x.fillStyle='#fbfaf6';x.fillRect(0,0,w,h);x.fillStyle='#1f1c24';for(let i=0;i<9;i++){x.beginPath();x.moveTo(i*15,0);x.bezierCurveTo(i*15+12,40,i*15-6,80,i*15+8,128);x.lineTo(i*15+15,128);x.bezierCurveTo(i*15+2,80,i*15+19,40,i*15+8,0);x.fill()}}),
  girafe:fTex('girafe',128,128,(x,w,h)=>{x.fillStyle='#f6dc9a';x.fillRect(0,0,w,h);x.fillStyle='#b8692a';for(let i=0;i<5;i++)for(let j=0;j<5;j++){x.beginPath();const cx=i*26+(j%2)*13+6,cy=j*26+6;x.moveTo(cx,cy);x.lineTo(cx+18,cy+2);x.lineTo(cx+20,cy+18);x.lineTo(cx+3,cy+20);x.closePath();x.fill()}})};
const ZT=m=>new THREE.MeshToonMaterial({gradientMap:grad,map:m});
/* a generic body with 4 legs : forward = +z */
function zLegs(par,pts,len,r,mat){return pts.map(([x,z],i)=>{const p=G(par,[x,len,z]);FM(CYL(r,r*.85,len,7),mat,p,[0,-len/2,0],null,0);return {p,ph:(i===0||i===3)?0:PI}})}
const ZB={
 girafe:()=>{const g=G(null),m=ZT(ZTX.girafe),d=PLAIN(0x8a5a2a);const b=FM(SPH(1,12,10),m,g,[0,2.3,0],null,.006);b.scale.set(.62,.6,1.05);const legs=zLegs(g,[[-.35,.6],[.35,.6],[-.35,-.6],[.35,-.6]],2,.08,m);
   const nk=G(g,[0,2.6,.75],[.42,0,0]);FM(CYL(.13,.22,2.4,8),m,nk,[0,1.2,0],null,.004);const hd=G(nk,[0,2.4,0],[-.9,0,0]);const h=FM(SPH(.28,10,8),m,hd,[0,.05,.18],null,.004);h.scale.set(.8,.8,1.5);
   [-1,1].forEach(s=>{FM(CYL(.03,.03,.25,6),d,hd,[s*.1,.3,0],null,0);FM(SPH(.05,6,5),d,hd,[s*.1,.43,0],null,0);const e=FM(SPH(.08,6,5),m,hd,[s*.2,.18,-.05],null,0);e.scale.set(1.6,.5,.6)});FM(SPH(.05,6,5),PLAIN(0x1f1c24),hd,[.15,.15,.3],null,0);FM(SPH(.05,6,5),PLAIN(0x1f1c24),hd,[-.15,.15,.3],null,0);
   const tl=G(g,[0,2.45,-1]);FM(CYL(.03,.02,.9,5),m,tl,[0,-.45,0],null,0);return {g,legs,head:nk,tail:tl,spd:1.1,amp:.4,scale:1}},
 zebre:()=>{const g=G(null),m=ZT(ZTX.zebre),k=PLAIN(0x1f1c24);const b=FM(SPH(1,12,10),m,g,[0,1.15,0],null,.006);b.scale.set(.42,.45,.85);const legs=zLegs(g,[[-.22,.5],[.22,.5],[-.22,-.55],[.22,-.55]],.95,.07,m);
   const nk=G(g,[0,1.3,.65],[.75,0,0]);FM(CYL(.13,.2,.7,8),m,nk,[0,.35,0],null,.004);FM(rbox(.06,.7,.18,.02,1),k,nk,[0,.35,-.12],null,0);const hd=G(nk,[0,.72,0],[-1.2,0,0]);const h=FM(SPH(.18,10,8),m,hd,[0,0,.18],null,.003);h.scale.set(.8,.8,1.8);
   [-1,1].forEach(s=>{const e=FM(new THREE.ConeGeometry(.05,.18,5),m,hd,[s*.1,.17,0],null,0)});FM(SPH(.08,8,6),k,hd,[0,-.02,.45],null,0);
   const tl=G(g,[0,1.3,-.82]);FM(CYL(.025,.02,.6,5),m,tl,[0,-.3,0],null,0);FM(SPH(.06,6,5),k,tl,[0,-.62,0],null,0);return {g,legs,head:nk,tail:tl,spd:1.6,amp:.5,scale:1}},
 elephant:()=>{const g=G(null),m=PLAIN(0x9aa0aa),dk=PLAIN(0x868c96);const b=FM(SPH(1,14,10),m,g,[0,2,0],null,.008);b.scale.set(1.1,1,1.55);const legs=zLegs(g,[[-.6,.9],[.6,.9],[-.6,-.9],[.6,-.9]],1.3,.3,m);
   const hd=G(g,[0,2.4,1.55]);FM(SPH(.75,12,10),m,hd,[0,0,0],null,.006);[-1,1].forEach(s=>{const e=FM(SPH(.7,10,8),dk,hd,[s*.7,0,-.25],[0,s*.3,0],.004);e.scale.set(.18,1,.85)});
   const tr=G(hd,[0,-.25,.6],[.3,0,0]);const segs=[];let p=tr;for(let i=0;i<4;i++){const s=G(p,[0,i?-.36:0,0]);FM(CYL(.17-i*.03,.2-i*.03,.38,8),m,s,[0,-.18,0],null,0);segs.push(s);p=s}
   [-1,1].forEach(s=>{FM(new THREE.ConeGeometry(.07,.55,6),PLAIN(0xfff8ea),hd,[s*.3,-.45,.45],[1.9,0,0],0);FM(SPH(.07,6,5),PLAIN(0x1f1c24),hd,[s*.42,.18,.48],null,0)});
   const tl=G(g,[0,2.3,-1.5]);FM(CYL(.04,.03,.9,5),m,tl,[0,-.45,0],null,0);return {g,legs,head:hd,tail:tl,trunk:segs,spd:.9,amp:.3,scale:1}},
 lion:(female)=>{const g=G(null),m=PLAIN(0xd8a050),mn=PLAIN(0x9a5a2a);const b=FM(SPH(1,12,10),m,g,[0,.95,0],null,.006);b.scale.set(.42,.42,.95);const legs=zLegs(g,[[-.2,.55],[.2,.55],[-.2,-.6],[.2,-.6]],.75,.09,m);
   const hd=G(g,[0,1.25,.95]);if(!female){const mane=FM(SPH(.5,12,10),mn,hd,[0,0,-.08],null,.005);mane.scale.set(1,1,.8)}FM(SPH(.32,12,10),m,hd,[0,0,.12],null,.004);const sn=FM(SPH(.17,8,6),PLAIN(0xf0c890),hd,[0,-.1,.4],null,0);sn.scale.set(1.1,.8,.8);FM(SPH(.05,6,5),PLAIN(0x3a2a2a),hd,[0,-.03,.53],null,0);
   [-1,1].forEach(s=>{FM(SPH(.09,8,6),m,hd,[s*.22,.27,.05],null,0);FM(SPH(.04,6,5),PLAIN(0x2a2026),hd,[s*.12,.08,.4],null,0)});
   const tl=G(g,[0,1.05,-.92],[-.9,0,0]);FM(CYL(.03,.025,.9,5),m,tl,[0,-.45,0],null,0);FM(SPH(.08,6,5),mn,tl,[0,-.92,0],null,0);return {g,legs,head:hd,tail:tl,spd:1.3,amp:.45,scale:female?.9:1,lazy:1}},
 singe:()=>{const g=G(null),m=PLAIN(0x8a5a3a),f=PLAIN(0xf0c8a0);const b=FM(SPH(.3,10,8),m,g,[0,.55,0],null,.004);b.scale.set(.85,1,1.1);const legs=zLegs(g,[[-.15,.18],[.15,.18],[-.15,-.18],[.15,-.18]],.42,.05,m);
   const hd=G(g,[0,.82,.25]);FM(SPH(.2,10,8),m,hd,null,null,.004);const fc=FM(SPH(.15,8,6),f,hd,[0,-.02,.1],null,0);fc.scale.set(1,.85,.7);[-1,1].forEach(s=>{FM(SPH(.07,6,5),f,hd,[s*.2,.04,0],null,0);FM(SPH(.03,6,5),PLAIN(0x1f1c24),hd,[s*.06,.04,.2],null,0)});
   const tl=G(g,[0,.55,-.32],[-.4,0,0]);FM(new THREE.TorusGeometry(.25,.025,5,10,PI*1.3),m,tl,[0,.25,0],[0,PI/2,0],0);return {g,legs,head:hd,tail:tl,spd:1.6,amp:.6,scale:1}},
 panda:()=>{const g=G(null),w=PLAIN(0xfaf8f4),k=PLAIN(0x1f1c24);const b=FM(SPH(1,12,10),w,g,[0,.8,0],null,.006);b.scale.set(.6,.55,.85);FM(rbox(1.15,.5,.55,.2,2),k,g,[0,.85,.35],null,0);const legs=zLegs(g,[[-.32,.45],[.32,.45],[-.32,-.45],[.32,-.45]],.55,.16,k);
   const hd=G(g,[0,1.15,.8]);FM(SPH(.42,12,10),w,hd,null,null,.005);[-1,1].forEach(s=>{FM(SPH(.13,8,6),k,hd,[s*.3,.32,-.05],null,0);const e=FM(SPH(.1,8,6),k,hd,[s*.15,.05,.34],[0,0,s*.5],0);e.scale.set(.8,1.2,.5);FM(SPH(.03,6,5),w,hd,[s*.15,.07,.39],null,0)});FM(SPH(.06,6,5),k,hd,[0,-.1,.42],null,0);
   return {g,legs,head:hd,tail:null,spd:.7,amp:.35,scale:1,lazy:1}},
 ours:()=>{const g=G(null),m=PLAIN(0x6a4a34);const b=FM(SPH(1,12,10),m,g,[0,1,0],null,.006);b.scale.set(.65,.62,1.1);const legs=zLegs(g,[[-.35,.6],[.35,.6],[-.35,-.6],[.35,-.6]],.65,.17,m);
   const hd=G(g,[0,1.25,1.05]);FM(SPH(.42,12,10),m,hd,null,null,.005);const sn=FM(SPH(.2,8,6),PLAIN(0xb08a64),hd,[0,-.08,.35],null,0);sn.scale.z=1.2;FM(SPH(.06,6,5),PLAIN(0x1f1c24),hd,[0,-.02,.57],null,0);
   [-1,1].forEach(s=>{FM(SPH(.12,8,6),m,hd,[s*.3,.33,-.05],null,0);FM(SPH(.04,6,5),PLAIN(0x1f1c24),hd,[s*.16,.1,.36],null,0)});return {g,legs,head:hd,tail:null,spd:1,amp:.4,scale:1}},
 hippo:()=>{const g=G(null),m=PLAIN(0x8a7a9a),p=PLAIN(0xe8a0b0);const b=FM(SPH(1,14,10),m,g,[0,.9,0],null,.007);b.scale.set(.9,.75,1.4);const legs=zLegs(g,[[-.5,.8],[.5,.8],[-.5,-.8],[.5,-.8]],.45,.22,m);
   const hd=G(g,[0,1.05,1.35]);const h=FM(SPH(.6,12,10),m,hd,[0,0,.2],null,.005);h.scale.set(1.05,.75,1.1);FM(SPH(.14,8,6),p,hd,[0,-.05,.85],null,0);[-1,1].forEach(s=>{FM(SPH(.1,8,6),m,hd,[s*.32,.42,0],null,0);FM(SPH(.06,6,5),PLAIN(0x1f1c24),hd,[s*.28,.32,.15],null,0)});
   return {g,legs,head:hd,tail:null,spd:.8,amp:.3,scale:1,swim:1}},
 kangourou:()=>{const g=G(null),m=PLAIN(0xc87a4a),l=PLAIN(0xf0c8a0);const b=FM(SPH(1,12,10),m,g,[0,.95,0],[.5,0,0],.005);b.scale.set(.38,.6,.42);const pc=FM(SPH(.2,8,6),l,g,[0,.75,.28],null,0);pc.scale.set(1,1.1,.6);
   const legs=[-1,1].map(s=>{const p=G(g,[s*.2,.6,-.05]);const t=FM(SPH(.2,8,6),m,p,[0,-.1,0],null,0);t.scale.set(.7,1.2,1.2);FM(rbox(.1,.08,.55,.03,1),m,p,[0,-.55,.15],null,0);return {p,ph:0}});
   const hd=G(g,[0,1.5,.32]);const h=FM(SPH(.17,10,8),m,hd,[0,0,.08],null,.003);h.scale.z=1.5;[-1,1].forEach(s=>{const e=FM(new THREE.ConeGeometry(.06,.25,5),m,hd,[s*.08,.22,-.02],[0,0,-s*.2],0);FM(SPH(.03,6,5),PLAIN(0x1f1c24),hd,[s*.08,.05,.22],null,0)});
   [-1,1].forEach(s=>FM(CYL(.03,.03,.3,5),m,g,[s*.15,1.05,.32],[.8,0,0],0));const tl=G(g,[0,.6,-.3],[-2.1,0,0]);FM(CYL(.09,.03,1.1,6),m,tl,[0,.55,0],null,0);return {g,legs,head:hd,tail:tl,spd:2.2,amp:0,scale:1,hop:1}},
 manchot:()=>{const g=G(null),k=PLAIN(0x1f1c24),w=PLAIN(0xfaf8f4);const b=FM(SPH(.25,10,8),k,g,[0,.38,0],null,.003);b.scale.set(.9,1.4,.8);const bl=FM(SPH(.21,10,8),w,g,[0,.36,.06],null,0);bl.scale.set(.85,1.3,.8);
   const hd=G(g,[0,.78,0]);FM(SPH(.15,10,8),k,hd,null,null,.003);FM(new THREE.ConeGeometry(.04,.14,5),PLAIN(0xffa030),hd,[0,-.02,.17],[PI/2,0,0],0);[-1,1].forEach(s=>{FM(SPH(.03,6,5),w,hd,[s*.07,.04,.11],null,0);const f=FM(SPH(.1,6,5),k,g,[s*.22,.4,0],[0,0,s*.25],0);f.scale.set(.3,1.2,.6);FM(rbox(.1,.03,.14,.01,1),PLAIN(0xffa030),g,[s*.08,.02,.06],null,0)});
   return {g,legs:[],head:hd,tail:null,spd:.6,amp:0,scale:1,waddle:1}},
 flamant:()=>{const g=G(null),p=PLAIN(0xff8ab0),dk=PLAIN(0xe86a94);const b=FM(SPH(.28,10,8),p,g,[0,1.15,0],null,.003);b.scale.set(.8,.75,1.3);
   const legs=[-1,1].map(s=>{const lp=G(g,[s*.07,1,0]);FM(CYL(.018,.018,1,5),dk,lp,[0,-.5,0],null,0);FM(rbox(.1,.02,.14,.01,1),dk,lp,[0,-1,.04],null,0);return {p:lp,ph:s>0?0:PI}});
   const nk=G(g,[0,1.25,.3]);const c=new THREE.CatmullRomCurve3([new V3(0,0,0),new V3(0,.35,.05),new V3(0,.55,-.08),new V3(0,.75,.06)]);FM(new THREE.TubeGeometry(c,10,.035,5),p,nk,null,null,0);
   const hd=G(nk,[0,.78,.08]);FM(SPH(.07,8,6),p,hd,null,null,0);FM(new THREE.ConeGeometry(.03,.13,5),PLAIN(0x2a2026),hd,[0,-.04,.08],[2,0,0],0);return {g,legs,head:nk,tail:null,spd:.6,amp:.5,scale:1,flam:1}},
 tortue:()=>{const g=G(null),sh=tm(0x8a7a4a,'stone'),sk=PLAIN(0xa8a070);const s=FM(new THREE.SphereGeometry(.7,12,8,0,TAU,0,PI/2),sh,g,[0,.3,0],null,.005);s.scale.set(1,.85,1.25);FM(CYL(.72,.72,.08,14),PLAIN(0x6a5a3a),g,[0,.3,0],null,0).scale.z=1.25;
   const legs=zLegs(g,[[-.45,.5],[.45,.5],[-.45,-.5],[.45,-.5]],.32,.1,sk);const hd=G(g,[0,.4,.95]);FM(CYL(.1,.12,.3,8),sk,hd,[0,0,-.1],[PI/2,0,0],0);FM(SPH(.15,10,8),sk,hd,[0,.05,.08],null,.003);[-1,1].forEach(q=>FM(SPH(.025,6,5),PLAIN(0x1f1c24),hd,[q*.1,.1,.16],null,0));
   return {g,legs,head:hd,tail:null,spd:.25,amp:.35,scale:1}},
 paon:()=>{const g=G(null),b=PLAIN(0x2a5ad8),gr=PLAIN(0x2fa87a);const bd=FM(SPH(.22,10,8),b,g,[0,.55,0],null,.003);bd.scale.set(.8,.9,1.3);const legs=[-1,1].map(s=>{const lp=G(g,[s*.07,.42,0]);FM(CYL(.015,.015,.42,5),PLAIN(0x8a8a8a),lp,[0,-.21,0],null,0);return {p:lp,ph:s>0?0:PI}});
   const nk=G(g,[0,.62,.22]);FM(CYL(.05,.07,.4,6),b,nk,[0,.2,0],null,0);FM(SPH(.07,8,6),b,nk,[0,.42,.03],null,0);for(let i=0;i<3;i++)FM(CYL(.006,.006,.12,4),b,nk,[(i-1)*.03,.53,0],null,0);
   const tl=G(g,[0,.55,-.25]);const fan=G(tl);for(let i=0;i<13;i++){const a=(i/12-.5)*2.4;const f=G(fan,null,[0,0,a]);FM(rbox(.06,1.1,.02,.01,1),gr,f,[0,.55,0],null,0);FM(SPH(.06,6,5),PLAIN(0x1a3a9a),f,[0,1.05,.02],null,0);FM(SPH(.035,6,5),PLAIN(0xffd23a),f,[0,1.05,.04],null,0)}
   fan.rotation.x=-1.35;return {g,legs,head:nk,tail:tl,fan,spd:.7,amp:.5,scale:1}}};
/* spawn: inside an enclosure's rectangle (margin) ; some animals follow special zones */
function zSpawn(kind,e,n,o={}){const grp=e?e.grp:(o.grp||ZOO.free||(ZOO.free=G(S),ZOO.dyn.push(ZOO.free),ZOO.free));for(let i=0;i<n;i++){const A=(o.make||ZB[kind])(i);A.kind=kind;A.e=e;A.area=o.area||{x0:e.x0+1.6,x1:e.x1-1.6,z0:e.z0+1.6,z1:e.z1-1.6};
  const a=A.area;A.g.position.set(zR(a.x0,a.x1),0,zR(a.z0,a.z1));A.yaw=zR(0,TAU);A.g.rotation.y=A.yaw;A.g.scale.setScalar(A.scale*(o.sc||1));A.wait=zR(0,4);A.ph=zR(0,TAU);A.v=0;grp.add(A.g);ZOO.animals.push(A);
  if(o.perch&&o.perch[i]){A.perch=o.perch[i];A.g.position.set(...o.perch[i]);A.wait=1e9}}}
{const byK=k=>ZOO.enc.find(e=>e.k===k);
 zSpawn('flamant',byK('flamants'),7,{area:{x0:12,x1:26,z0:137.5,z1:144.5}});zSpawn('manchot',byK('manchots'),7);zSpawn('kangourou',byK('kangourous'),4);zSpawn('tortue',byK('tortues'),3);
 const sv=byK('savane');zSpawn('girafe',sv,3);zSpawn('zebre',sv,4);zSpawn('elephant',byK('elephants'),2);
 const li=byK('lions');zSpawn('lion',li,3,{make:i=>ZB.lion(i>0)});zSpawn('panda',byK('pandas'),2);zSpawn('hippo',byK('hippos'),2);zSpawn('ours',byK('ours'),2);
 /* monkeys : some on the platforms, the others everywhere in the land (even on the walkway, around the visitors) */
 zSpawn('singe',byK('singes'),8,{perch:[[10,2.28,183],[18,2.28,193],[30,2.28,195],[38,2.28,186],[24,3.05,186]]});
 /* peacocks : free on the avenues */zSpawn('paon',null,2,{area:{x0:14,x1:118,z0:148.6,z1:151.4}});zSpawn('paon',null,1,{area:{x0:14,x1:118,z0:174.6,z1:177.4}})}
/* ---------- life : wander inside the area, legs, heads, tails ---------- */
VILLAGE.anim.push(t=>{const dt=clamp(t-(ZOO.t||t),0,.05);ZOO.t=t;if(AREA!=='out')return;const px=pl.position.x,pz=pl.position.z,near=pz>ZOO.z0-40&&px>ZOO.x0-30&&px<ZOO.x1+30;
  ZOO.dyn.forEach(gr=>gr.visible=near);if(!near||!dt)return;
  for(const A of ZOO.animals){const g=A.g,p=g.position;if(Math.abs(p.x-px)>75)continue;
    if(A.perch){A.head.rotation.y=Math.sin(t*.7+A.ph)*.6;g.rotation.y=A.yaw+Math.sin(t*.2+A.ph)*.4;A.tail&&(A.tail.rotation.z=Math.sin(t*1.5+A.ph)*.3);continue}
    if(A.wait>0){A.wait-=dt;A.v=lerp(A.v,0,Math.min(1,dt*4));if(A.call&&A.call>t){/* fed: come to the visitors */const c=A.callP;const dx=c.x-p.x,dz=c.z-p.z;if(Math.hypot(dx,dz)>2.2){A.tg={x:clamp(c.x,A.area.x0,A.area.x1),z:clamp(c.z,A.area.z0,A.area.z1)};A.wait=0}}}
    else{if(!A.tg){const a=A.area,o=Math.random()<.5&&ZOO.animals.find(B=>B!==A&&B.kind===A.kind&&B.e===A.e&&!B.perch);A.tg=o?{x:clamp(o.g.position.x+zR(-2.5,2.5),a.x0,a.x1),z:clamp(o.g.position.z+zR(-2.5,2.5),a.z0,a.z1)}:{x:zR(a.x0,a.x1),z:zR(a.z0,a.z1)}}
      const dx=A.tg.x-p.x,dz=A.tg.z-p.z,d=Math.hypot(dx,dz);if(d<.4){A.tg=null;A.wait=A.lazy?zR(4,12):zR(1.5,6)}else{const ty=Math.atan2(dx,dz);let dy=ty-A.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));A.yaw+=clamp(dy,-1.6*dt,1.6*dt);
        A.v=lerp(A.v,Math.abs(dy)>1.2?A.spd*.3:A.spd,Math.min(1,dt*2));p.x+=Math.sin(A.yaw)*A.v*dt;p.z+=Math.cos(A.yaw)*A.v*dt;p.x=clamp(p.x,A.area.x0-.3,A.area.x1+.3);p.z=clamp(p.z,A.area.z0-.3,A.area.z1+.3)}}
    g.rotation.y=A.yaw;const k=Math.min(1,A.v/Math.max(.1,A.spd));A.ph+=dt*(1.5+A.v*4/Math.max(.4,A.scale));
    A.legs.forEach(l=>{l.p.rotation.x=Math.sin(A.ph+l.ph)*A.amp*k});
    if(A.hop){const h=Math.abs(Math.sin(A.ph*.5));p.y=k>.2?h*.55*k:0;A.legs.forEach(l=>l.p.rotation.x=k>.2?(h-.5)*.8:0);if(A.tail)A.tail.rotation.x=-2.1+(k>.2?(h-.5)*.4:0)}
    if(A.waddle)g.rotation.z=Math.sin(A.ph*1.4)*.14*k+(k<.1?Math.sin(t*1.3+A.ph)*.03:0);
    if(A.flam&&k<.05){A.legs[0].p.rotation.x=0;A.legs[1].p.rotation.x=-1.2+Math.sin(t*.3)*.02}
    if(A.head){A.head.rotation.y=k<.1?Math.sin(t*.5+A.ph)*.5:0;if(!A.flam&&!A.hop)A.head.rotation.x=(A.head.userData.rx0??(A.head.userData.rx0=A.head.rotation.x))+Math.sin(A.ph*2)*.04*k+(k<.1?Math.sin(t*.4+A.ph)*.06:0)}
    if(A.tail&&!A.hop)A.tail.rotation.z=Math.sin(t*2+A.ph)*.35;if(A.trunk)A.trunk.forEach((s,i)=>s.rotation.x=Math.sin(t*1.2+A.ph+i*.6)*.18*(i+1)*.5);
    if(A.fan)A.fan.rotation.x=(A.fanUp>t)?lerp(A.fan.rotation.x,-.2,Math.min(1,dt*3)):lerp(A.fan.rotation.x,-1.35,Math.min(1,dt*2));
    if(A.swim){const w=A.e&&Math.hypot((p.x-(A.e.x0+A.e.x1)/2)/9,(p.z-(A.e.z0+A.e.z1)/2)/6)<.9;p.y=lerp(p.y,w?-.55:0,Math.min(1,dt*2))}}
  /* a peacock spreads its tail when you come close */
  for(const A of ZOO.animals)if(A.fan&&Math.hypot(A.g.position.x-px,A.g.position.z-pz)<4&&!(A.fanUp>t)){A.fanUp=t+6;A.wait=6;A.yaw=Math.atan2(px-A.g.position.x,pz-A.g.position.z)+PI}});
/* ---------- the keeper's quiz : questions de français (5e) sur les animaux ---------- */
const QZOO=[['Les girafes ___ (manger) des feuilles d’acacia — présent','mangent',['mange','manges']],['Le pluriel de « un animal » ?','des animaux',['des animals','des animauxs']],['Le féminin de « lion » ?','lionne',['lione','lionesse']],
 ['« L’éléphant boit avec sa trompe. » Le COD est…','rien : « boit » n’a pas de COD ici',['sa trompe','l’éléphant']],['Homophones : le singe ___ grimpé dans l’arbre','a',['à','as']],['Les manchots ___ (nager) hier — passé composé','ont nagé',['ont nagés','sont nagé']],
 ['Un synonyme de « féroce » ?','sauvage et cruel',['gentil','timide']],['Le pluriel de « un kangourou » ?','des kangourous',['des kangourouxs','des kangouroux']],['« Rapide comme un guépard » est une…','comparaison',['métaphore','personnification']],
 ['Demain, nous ___ (voir) les pandas — futur','verrons',['voirons','verons']],['Les tortues que j’ai ___ (voir) étaient énormes','vues',['vu','vus']],['Le féminin de « ours » ?','ourse',['oursse','ourson']],
 ['Il faut que tu ___ (être) calme devant les lions','sois',['es','soit']],['« Les flamants roses » : « roses » est un…','adjectif',['nom','verbe']],['Le petit de la girafe s’appelle…','le girafon',['le girafeau','le girafin']],
 ['« L’hippopotame se baigne. » Le verbe est…','pronominal',['transitif','impersonnel']],['Antonyme de « sauvage » ?','domestique',['libre','féroce']],['Les singes ___ (sauter) partout pendant que je les regardais — imparfait','sautaient',['sautait','sautèrent']]];
CTXP.push(()=>{if(AREA!=='out'||RIDE.on||FRIDE.on||FGM.st)return [];const x=pl.position.x,z=pl.position.z;if(z<ZOO.z0-2)return [];
  for(const e of ZOO.enc)for(const s of e.spots||[]){if(Math.hypot(x-s.x,z-s.z)<2.2){const now=performance.now()/1000,cd=(ZOO.quizT[e.k]||0)-now;
    return [{label:cd>0?`${e.name} · reviens dans ${Math.ceil(cd)} s`:`Quiz du soigneur · ${e.name}`,prio:6,fn:()=>{if(cd>0){toast(e.fact);return}const q=QZOO[Math.floor(Math.random()*QZOO.length)];
      askQ(q,'Quiz du soigneur · '+e.name+' · +6 pts',()=>{ZOO.quizT[e.k]=performance.now()/1000+45;addPts(6);popText('+6',new V3(x,2,z));toast('Bravo ! Les '+e.name.toLowerCase().replace(/^.*: /,'')+' viennent te voir.');
        const t=performance.now()/1000;ZOO.animals.forEach(A=>{if(A.e===e&&!A.perch){A.call=ZOO.t+14;A.callP={x:s.x,z:s.z};A.wait=.1}});PA&&PA.burst&&PA.burst(x,1.6,z,16,1,{c:0xff6a9a,s:.12,life:1,h:3})},
        ()=>{ZOO.quizT[e.k]=performance.now()/1000+15;toast('Pas tout à fait… '+e.fact)})}}]}}
  return []});
/* ---------- plan ---------- */
function zooPlan(x,X,Y,k,road){x.fillStyle='#b8dca0';x.fillRect(X(ZOO.x1),Y(ZOO.z1),(ZOO.x1-ZOO.x0)*k,(ZOO.z1-ZOO.z0)*k);
  ZOO.enc.forEach(e=>{x.fillStyle={flamants:'#ffc8d8',manchots:'#dff0ff',kangourous:'#f0c090',tortues:'#f0e0b0',savane:'#f0d890',elephants:'#d8c8b0',lions:'#f0d090',singes:'#a8d888',pandas:'#c8e8a8',hippos:'#c0d8a0',ours:'#a8c890'}[e.k]||'#e0e0d0';x.fillRect(X(e.x1),Y(e.z1),(e.x1-e.x0)*k,(e.z1-e.z0)*k)});
  road(10,150,122,150,4,'#f0e2c2');road(10,176,122,176,4,'#f0e2c2');road(10,150,10,176,3,'#f0e2c2');road(122,150,122,176,3,'#f0e2c2');road(66,124,66,176,3,'#f0e2c2');road(66,52,66,124,3,'#f0e2c2')}
