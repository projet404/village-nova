'use strict';
/* ===== Parc du lac (sud-est) : avenue du Lac, lac avec île, pont, ponton, barques, kiosque à musique, canards, cygnes ===== */
ST.A={u:[-1,0],o:[0,-62]};ST.L={u:[1,0],o:[0,-62]};
const PK={n0:S.children.length,ducks:[],swans:[],t0:0,feed:0};
/* E-W street segment with sidewalks, curbs and lamps (same look as the plaza streets) */
function streetX(x0,x1,z,o={}){const a=Math.min(x0,x1),b=Math.max(x0,x1),len=b-a,cx=(a+b)/2;
  const sg=new THREE.PlaneGeometry(len,SW_*2);sg.rotateX(-PI/2);sg.translate(cx,0,z);wuv(sg,.45);const sm=new THREE.Mesh(sg,tm(0xf2e6cc,'cobble'));sm.position.y=.014;sm.receiveShadow=true;S.add(sm);
  [-1,1].forEach(s=>{const wg=new THREE.PlaneGeometry(len,1.1);wg.rotateX(-PI/2);wg.translate(cx,0,z+s*(SW_+.55));wuv(wg,.6);const wm=new THREE.Mesh(wg,tm(0xe8e2d6,'stone'));wm.position.y=.06;wm.receiveShadow=true;S.add(wm);
    const cb=new THREE.Mesh(new THREE.BoxGeometry(len,.14,.14),vm(0xd2cabe));cb.position.set(cx,.07,z+s*SW_);S.add(cb)});
  occ(a,z-SW_-1.2,b,z+SW_+1.2);
  if(o.lamps!==false)for(let d=5;d<len-2;d+=12)[-1,1].forEach(s=>{const x=a+d+(s>0?6:0);if(x<b-1&&!(o.skip&&o.skip(x,s)))lampPost(x,z+s*(SW_+.75))})}
/* path strip along a polyline (gravel or cobble) */
/* J1/J13 : chaque chemin est dessiné nettement au-dessus de la pelouse et des autres chemins qu'il croise (plus de texture qui « bouge ») */
const PATHM=new Map(),PATHS=[];let PATHN=0;function pathMat(mat,k){let L=PATHM.get(mat);if(!L)PATHM.set(mat,L=[]);if(!L[k]){const m=mat.clone();m.polygonOffset=true;m.polygonOffsetFactor=-2-k;m.polygonOffsetUnits=-8-k*4;L[k]=m}return L[k]}
function pathStrip(pts,w,mat,y=.016,par=S){const slot=PATHN++%4;y=Math.max(y,.022)+slot*.004;mat=pathMat(mat,slot);const pos=[],idx=[];const P_=pts.map(p=>new V3(p[0],0,p[1]));const cv=new THREE.CatmullRomCurve3(P_);const n=Math.max(8,Math.round(cv.getLength()/.8));
  const onRing=(x,z)=>{const k=LAKE.k(x,z);return k>1.2&&k<1.36};let prevR=false;/* v73 : pas de gravier par-dessus les dalles de l'allée du lac */
  for(let i=0;i<=n;i++){const p=cv.getPointAt(i/n),tg=cv.getTangentAt(i/n),nx=-tg.z,nz=tg.x;pos.push(p.x+nx*w/2,y,p.z+nz*w/2,p.x-nx*w/2,y,p.z-nz*w/2);const r=onRing(p.x,p.z);if(i>0&&!(r&&prevR)){const k=(i-1)*2;idx.push(k,k+2,k+1,k+1,k+2,k+3)}prevR=r}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();wuv(g,.45);const m=new THREE.Mesh(g,mat);m.receiveShadow=true;par.add(m);
  /* v73 : bordure blanche coupée là où le chemin passe sur l'allée du lac (plus de traits qui se croisent) */
  [-1,1].forEach(s=>{let e=[];const flush=()=>{if(e.length>1)par.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(e),Math.max(2,e.length-1),.06,4),vm(0xd2cabe)));e=[]};for(let i=0;i<=n;i++){const p=cv.getPointAt(i/n),tg=cv.getTangentAt(i/n),x=p.x-tg.z*s*w/2,z=p.z+tg.x*s*w/2;const lk=LAKE.k(x,z);if(lk>1.17&&lk<1.39){flush();continue}e.push(new V3(x,.03,z))}flush()});PATHS.push({cv,w,pts});return cv}
/* v73 : est-ce que (x,z) est sur un chemin ? (pour ne pas y planter de lampadaire) */
function onPathStrip(x,z,m=0){for(const p of PATHS){if(!p.sm){const n=Math.max(4,Math.round(p.cv.getLength()/.8));p.sm=[];for(let i=0;i<=n;i++){const q=p.cv.getPointAt(i/n);p.sm.push(q.x,q.z)}}for(let i=0;i<p.sm.length;i+=2)if(Math.hypot(x-p.sm[i],z-p.sm[i+1])<p.w/2+m)return true}return false}
const gravelM=tm(0xf0e2c2,'sand'),cobM=tm(0xf2e6cc,'cobble');
/* v73 : chemin qui réserve aussi le terrain (la forêt plantée plus tard ne pousse pas dessus) */
function pathLink(pts,w,mat,y){const cv=pathStrip(pts,w,mat,y);const n=Math.max(4,Math.round(cv.getLength()/1.5));for(let i=0;i<=n;i++){const p=cv.getPointAt(i/n),r=w/2+1.4;occ(p.x-r,p.z-r,p.x+r,p.z+r)}return cv}
/* ---------- the palace boulevard: avenue du Lac (east) ---------- */
streetX(13,44,-62);
/* ---------- lake bowl (vertex-coloured), water, shore ---------- */
{const N=128,RK=[[1.08,.0,0xe2cf9a],[1.0,-.16,0xd8c48e],[.93,-.5,0x9cbf9a],[.82,-.95,0x6f9f98],[.6,-1.35,0x4f8590],[.3,-1.55,0x467a88],[0,-1.6,0x447686]];
 const pos=[],col=[],idx=[],c=new THREE.Color();
 RK.forEach(([k,y,hex])=>{c.setHex(hex);for(let i=0;i<N;i++){const [x,z]=LAKE.pt(i/N*TAU,k);pos.push(x,y,z);col.push(c.r,c.g,c.b)}});
 for(let r=0;r<RK.length-1;r++)for(let i=0;i<N;i++){const a=r*N+i,b=r*N+(i+1)%N,a2=a+N,b2=b+N;idx.push(a,a2,b,b,a2,b2)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();wuv(g,.35);
 const m=new THREE.Mesh(g,new THREE.MeshToonMaterial({color:0xffffff,map:TEX.sand,vertexColors:true,gradientMap:grad}));m.receiveShadow=true;S.add(m);
 /* water: rings carry aD (0 at the shore, 1 in the middle) */
 const WK=[1.03,.97,.9,.75,.5,.2,0],wp=[],wd=[],wi=[];WK.forEach(k=>{for(let i=0;i<N;i++){const [x,z]=LAKE.pt(i/N*TAU,k);wp.push(x,-.1,z);wd.push(1-k)}});
 for(let r=0;r<WK.length-1;r++)for(let i=0;i<N;i++){const a=r*N+i,b=r*N+(i+1)%N,a2=a+N,b2=b+N;wi.push(a,a2,b,b,a2,b2)}
 const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(wp,3));wg.setAttribute('aD',new THREE.Float32BufferAttribute(wd,1));wg.setIndex(wi);
 const wm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uTime:U.uTime},
  vertexShader:`attribute float aD;varying float vD;varying vec2 vP;void main(){vD=aD;vec4 w=modelMatrix*vec4(position,1.);vP=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:`uniform float uTime;varying float vD;varying vec2 vP;void main(){vec2 q=vP*.42;float w=sin(q.x*1.7+uTime*.9)*cos(q.y*1.5-uTime*.7)+.55*sin(q.x*3.1-q.y*2.6+uTime*1.4)+.3*sin(q.y*5.3+q.x*.7-uTime*2.1);
   vec3 sh=vec3(.5,.86,.86),dp=vec3(.2,.55,.78);vec3 col=mix(sh,dp,smoothstep(.02,.45,vD));col=mix(col,col*1.12+.04,.5+.5*sin(w));
   float st=smoothstep(1.15,1.32,w);col=mix(col,vec3(.95,1.,1.),st*.75);
   float fo=smoothstep(.055,.0,vD+.012*sin(vP.x*2.7+uTime*2.)+.01*sin(vP.y*3.3-uTime*1.6));col=mix(col,vec3(1.),fo*.9);
   gl_FragColor=vec4(col,mix(.88,.62,smoothstep(.45,0.,vD)*(1.-fo)));}`});
 const water=new THREE.Mesh(wg,wm);water.renderOrder=3;S.add(water);PK.water=water}
/* ---------- island + gazebo ---------- */
const ISL={x:80,z:-72,r:4};
{const g=G(S,[ISL.x,0,ISL.z]);const side=new THREE.Mesh(wuv(lathe([[0,-1.5],[ISL.r+1.4,-1.5],[ISL.r+.5,-.4],[ISL.r,.05],[ISL.r-.35,.28],[0,.3]],0,TAU,40),.5),tm(0xe2cf9a,'sand'));side.receiveShadow=true;g.add(side);
 const top=new THREE.Mesh(new THREE.CircleGeometry(ISL.r-.3,40).rotateX(-PI/2),tm(0xa8d488,'grass'));wuv(top.geometry,.3);top.position.y=.31;top.receiveShadow=true;g.add(top);
 const pv=new THREE.Mesh(new THREE.CircleGeometry(2.1,24).rotateX(-PI/2),tm(0xf4efe6,'stone'));wuv(pv.geometry,.6);pv.position.y=.33;g.add(pv);
 /* gazebo */
 const wht=PLAIN(0xfffdf6),gz=G(g,[0,.32,0]);FM(CYL(2,2.1,.22,24),tm(0xf4efe6,'stone'),gz,[0,.11,0],null,.006);
 for(let i=0;i<6;i++){const a=i/6*TAU;FM(CYL(.09,.11,2.4,10),wht,gz,[Math.cos(a)*1.75,1.42,Math.sin(a)*1.75],null,.004);colCirc(ISL.x+Math.cos(a)*1.75,ISL.z+Math.sin(a)*1.75,.14);
   const ar=FM(new THREE.TorusGeometry(.88,.05,6,16,PI),wht,gz,[Math.cos(a+PI/6)*1.52,2.5,Math.sin(a+PI/6)*1.52],[0,-(a+PI/6)+PI/2,0],.003)}
 FM(CYL(2.2,2.2,.14,24),wht,gz,[0,2.68,0],null,.005);const rf=FM(new THREE.ConeGeometry(2.45,1.5,6,1),tm(0x7ab8a8,'shingle'),gz,[0,3.5,0],[0,PI/6,0],.008);
 FM(SPH(.3,14,10),SHINY(0xffd23a),gz,[0,4.3,0],null,.004);FM(new THREE.ConeGeometry(.08,.6,8),SHINY(0xffd23a),gz,[0,4.75,0],null,0);
 for(let i=0;i<6;i++){const a=i/6*TAU+PI/6;if(i===1)continue;FM(rbox(1.5,.1,.42,.04,1),WOOD(0xb5814f),gz,[Math.cos(a)*1.45,.62,Math.sin(a)*1.45],[0,-a+PI/2,0],.004);FM(rbox(1.5,.4,.06,.02,1),WOOD(0xb5814f),gz,[Math.cos(a)*1.66,.92,Math.sin(a)*1.66],[0,-a+PI/2,0],.004)}
 for(let i=0;i<14;i++){const a=i/14*TAU;const r=ISL.r-.7;if(Math.abs(Math.atan2(Math.sin(a-PI/2),Math.cos(a-PI/2)))<.35)continue;inst('fl'+FLC[i%6],G_fl,PLAIN(FLC[i%6]),g,[Math.cos(a)*r,.42,Math.sin(a)*r],null,[1.6,1.6,1.6]);inst('lf',G_leaf,PLAIN(0x5aa45a),g,[Math.cos(a)*r+.1,.36,Math.sin(a)*r],null,[1.3,.7,1.3])}
 [[-2.6,-1.6],[2.4,-2.2]].forEach(([x,z])=>{inst('bush',new THREE.IcosahedronGeometry(.65,1),PLAIN(0x5aa45a),g,[x,.75,z]);colCirc(ISL.x+x,ISL.z+z,.6)});
 /* weeping tree on the island */
 PK.isl=g}
/* ---------- bridge from the north shore to the island ---------- */
/* J19 : ponts plus hauts (H 2,7 m au lieu de 1,05) : on passe dessous en barque */const BRG={x:ISL.x,z0:0,z1:ISL.z+ISL.r-.6,w:2.1,H:2.7};
{let z=ISL.z+ISL.r;while(LAKE.k(BRG.x,z)<1.0)z+=.1;BRG.z0=z+1.2;
 BRG.h=z=>{const t=clamp((BRG.z0-z)/(BRG.z0-BRG.z1),0,1);return lerp(0,.3,t)+BRG.H*Math.sin(PI*t)};
 const g=G(S),L_=BRG.z0-BRG.z1,N=24,deck=WOOD(0xb5814f),rail=WOOD(0x8a5a3a);
 for(let i=0;i<N;i++){const z=BRG.z0-(i+.5)/N*L_,z2=BRG.z0-(i+1)/N*L_,z1=BRG.z0-i/N*L_,y=BRG.h(z),ang=Math.atan2(BRG.h(z2)-BRG.h(z1),L_/N);
   const m=new THREE.Mesh(rbox(BRG.w,.12,L_/N+.02,.03,1),deck);m.position.set(BRG.x,y+.06,z);m.rotation.x=-ang;m.castShadow=m.receiveShadow=true;g.add(m)}
 [-1,1].forEach(s=>{const pts=[],pts2=[];for(let i=0;i<=N;i++){const z=BRG.z0-i/N*L_;pts.push(new V3(BRG.x+s*(BRG.w/2-.06),BRG.h(z)+1.0,z));pts2.push(new V3(BRG.x+s*(BRG.w/2-.06),BRG.h(z)+.5,z))}
   [pts,pts2].forEach((P_,k)=>FM(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P_),40,k?.035:.06,6),rail,g,null,null,.004));
   for(let i=0;i<=8;i++){const z=BRG.z0-i/8*L_;FM(rbox(.12,1.05,.12,.03,1),rail,g,[BRG.x+s*(BRG.w/2-.06),BRG.h(z)+.52,z],null,.004);if(i%2===0)FM(SPH(.08,8,6),SHINY(0xffd23a),g,[BRG.x+s*(BRG.w/2-.06),BRG.h(z)+1.1,z],null,0)}
   [0,L_].forEach(d=>{const z=BRG.z0-d;FM(CYL(.14,.16,1.6,8),tm(0xd8d0c4,'stone'),g,[BRG.x+s*(BRG.w/2+.1),-.4,z],null,.004)});
   /* arch beams under the deck */
   const ab=[];for(let i=0;i<=N;i++){const z=BRG.z0-i/N*L_;ab.push(new V3(BRG.x+s*(BRG.w/2-.2),BRG.h(z)-.12,z))}FM(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ab),40,.1,6),rail,g,null,null,.004)});
 /* little lanterns at both ends */
 [BRG.z0,BRG.z1].forEach(z=>[-1,1].forEach(s=>{const y=BRG.h(z)+1.15;FM(rbox(.2,.26,.2,.04,1),PLAIN(0x2a2733),g,[BRG.x+s*(BRG.w/2-.06),y,z],null,0);const gl=new THREE.Mesh(new THREE.BoxGeometry(.14,.18,.14),LIT(0xffe6a0));gl.position.set(BRG.x+s*(BRG.w/2-.06),y,z);g.add(gl)}));
 PK.bridge=g}
/* ---------- second bridge: island → south shore, so a path crosses the middle of the lake ---------- */
const BRG2={x:ISL.x,z0:0,z1:ISL.z-ISL.r+.6,w:2.1,H:2.7,ok:false};
{let z=ISL.z-ISL.r;while(LAKE.k(BRG2.x,z)<1.0&&z>LAKE.z-LAKE.rz*1.5)z-=.1;BRG2.z0=z-1.2;BRG2.ok=true;
 BRG2.h=z=>{const t=clamp((z-BRG2.z0)/(BRG2.z1-BRG2.z0),0,1);return lerp(0,.3,t)+BRG2.H*Math.sin(PI*t)};
 const g=G(S),L_=BRG2.z1-BRG2.z0,N=28,deck=WOOD(0xb5814f),rail=WOOD(0x8a5a3a);
 for(let i=0;i<N;i++){const za=BRG2.z0+i/N*L_,zb=BRG2.z0+(i+1)/N*L_,z=(za+zb)/2,ang=Math.atan2(BRG2.h(zb)-BRG2.h(za),L_/N);const m=new THREE.Mesh(rbox(BRG2.w,.12,L_/N+.02,.03,1),deck);m.position.set(BRG2.x,BRG2.h(z)+.06,z);m.rotation.x=-ang;m.castShadow=m.receiveShadow=true;g.add(m)}
 [-1,1].forEach(s=>{const P1=[],P2=[],AB=[];for(let i=0;i<=N;i++){const z=BRG2.z0+i/N*L_;P1.push(new V3(BRG2.x+s*(BRG2.w/2-.06),BRG2.h(z)+1.0,z));P2.push(new V3(BRG2.x+s*(BRG2.w/2-.06),BRG2.h(z)+.5,z));AB.push(new V3(BRG2.x+s*(BRG2.w/2-.2),BRG2.h(z)-.12,z))}
   [P1,P2].forEach((P_,k)=>FM(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P_),48,k?.035:.06,6),rail,g,null,null,.004));FM(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(AB),48,.1,6),rail,g,null,null,.004);
   for(let i=0;i<=10;i++){const z=BRG2.z0+i/10*L_;FM(rbox(.12,1.05,.12,.03,1),rail,g,[BRG2.x+s*(BRG2.w/2-.06),BRG2.h(z)+.52,z],null,.004);if(i%2===0)FM(SPH(.08,8,6),SHINY(0xffd23a),g,[BRG2.x+s*(BRG2.w/2-.06),BRG2.h(z)+1.1,z],null,0)}
   for(let i=0;i<=4;i++){if(i===2)continue;/* J19 : plus de pilier au milieu (passage des barques) */const z=BRG2.z0+i/4*L_;FM(CYL(.14,.16,1.8,8),tm(0xd8d0c4,'stone'),g,[BRG2.x+s*(BRG2.w/2+.1),-.5+BRG2.h(z)*.2,z],null,.004)}});
 [BRG2.z0,BRG2.z1].forEach(z=>[-1,1].forEach(s=>{const y=BRG2.h(z)+1.15;FM(rbox(.2,.26,.2,.04,1),PLAIN(0x2a2733),g,[BRG2.x+s*(BRG2.w/2-.06),y,z],null,0);const gl=new THREE.Mesh(new THREE.BoxGeometry(.14,.18,.14),LIT(0xffe6a0));gl.position.set(BRG2.x+s*(BRG2.w/2-.06),y,z);g.add(gl)}));PK.bridge2=g}
const onBridge=(x,z,m=0)=>(Math.abs(x-BRG.x)<BRG.w/2+m&&z<BRG.z0+.4&&z>BRG.z1-.6)||(BRG2.ok&&Math.abs(x-BRG2.x)<BRG2.w/2+m&&z>BRG2.z0-.4&&z<BRG2.z1+.6);
const bridgeH=z=>z>ISL.z?BRG.h(z):BRG2.h(z);
/* J19 : une barque passe sous un pont seulement là où il est assez haut (sinon elle bute contre) */
const bridgeLow=(x,z,m)=>onBridge(x,z,m)&&bridgeH(z)<2.15;
/* ---------- dock (ponton) on the west shore ---------- */
const DOCK={z:-76,w:2.2,y:.22,x0:0,x1:0};
{let x=LAKE.x;while(LAKE.k(x,DOCK.z)<1.0)x-=.1;DOCK.x0=x-1.6;DOCK.x1=x+7.5;const g=G(S),L_=DOCK.x1-DOCK.x0,dk=WOOD(0xb5814f);
 const N=Math.round(L_/.34);for(let i=0;i<N;i++)inst('dkp',rbox(.3,.08,DOCK.w,.02,1),dk,g,[DOCK.x0+(i+.5)*L_/N,DOCK.y,DOCK.z],[0,0,(i%3-1)*.01]);
 for(let i=0;i<=Math.floor(L_/2);i++)[-1,1].forEach(s=>{const x=DOCK.x0+.2+i*2;inst('dkpo',CYL(.1,.11,1.9,8),WOOD(0x7a5a3a),g,[x,-.55,DOCK.z+s*(DOCK.w/2-.05)])});
 [-1,1].forEach(s=>{for(let i=0;i<4;i++){const x=DOCK.x1-.3-i*2.6;FM(CYL(.13,.13,.9,10),WOOD(0x6b4a34),g,[x,.55,DOCK.z+s*(DOCK.w/2-.1)],null,.004);FM(SPH(.13,10,6),WOOD(0x6b4a34),g,[x,1.02,DOCK.z+s*(DOCK.w/2-.1)],null,0)}});
 const lb=G(g,[DOCK.x1-.6,DOCK.y,DOCK.z+DOCK.w/2-.2]);FM(new THREE.TorusGeometry(.32,.09,8,20),PLAIN(0xe2384a),lb,[0,.5,.06],null,.004);for(let k=0;k<4;k++)FM(new THREE.TorusGeometry(.32,.095,8,4,.5),PLAIN(0xffffff),lb,[0,.5,.06],[0,0,k*PI/2],0);FM(rbox(.08,.9,.08,.02,1),WOOD(0x6b4a34),lb,[0,.45,0],null,0);
 /* ticket hut */
 const hx=DOCK.x0-1.4,hz=DOCK.z+3.2,h=G(S,[hx,0,hz],[0,PI/2,0]);W(2.2,2.2,1.8,tm(0xfff3e0,'siding'),h,0,1.1,0,0,true,.9);
 const rf=W(2.8,.1,2.4,tm(0x2a6ad8,'shingle'),h,0,2.35,.1,0,true,2);rf.rotation.x=.12;FM(rbox(1.6,.5,.06,.04,1),PLAIN(0xffffff),h,[0,1.3,.93],null,.004);
 const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.9,.5),new THREE.MeshBasicMaterial({map:signTex('Barques','#2a6ad8','#ffffff',512,134)}));sg.position.set(0,2.05,.92);h.add(sg);
 const aw=new THREE.Mesh(new THREE.BoxGeometry(2.3,.05,.8),new THREE.MeshToonMaterial({map:awningTex('#2a6ad8'),gradientMap:grad}));aw.position.set(0,1.78,1.2);aw.rotation.x=.35;h.add(aw);colBox(hx,hz,.95,1.15);
 for(let i=0;i<3;i++)FM(new THREE.TorusGeometry(.3,.09,8,18),PLAIN([0xe2384a,0xffd84a,0x3a8ae0][i]),h,[1.25,.35+i*.05,.3-i*.35],[PI/2,0,0],.004);
 PK.dock=g}
const onDock=(x,z,m=0)=>x>DOCK.x0-.5&&x<DOCK.x1+m&&Math.abs(z-DOCK.z)<DOCK.w/2+m;
/* ---------- rowing boats ---------- */
function rowBoat(c){const g=G(null);const hull=lathe([[0,-.32],[.38,-.3],[.62,-.14],[.72,.06],[.74,.16]],0,TAU,20);hull.scale(1,1,2.3);
  const hm=new THREE.MeshToonMaterial({color:c,gradientMap:grad,side:THREE.DoubleSide,map:TEX.planks});FM(hull,hm,g,null,null,.008);
  const rim=new THREE.TorusGeometry(.74,.05,6,28);rim.rotateX(PI/2);rim.scale(1,1,2.3);FM(rim,WOOD(0xf4efe6),g,[0,.16,0],null,.003);
  FM(new THREE.CircleGeometry(.66,20).rotateX(-PI/2).scale(1,1,2.25),WOOD(0xb5814f),g,[0,-.16,0],null,0);
  [-.55,.35,1.05].forEach(z=>FM(rbox(1.25-Math.abs(z)*.32,.06,.3,.02,1),WOOD(0xa8733a),g,[0,.02,z],null,.003));
  [-1,1].forEach(s=>{FM(CYL(.025,.03,.16,6),WOOD(0x6b4a34),g,[s*.73,.24,-.25],null,0);FM(TOR(.03,.008,TAU,10),SHINY(0xd8dde6),g,[s*.73,.31,-.25],null,0)});/* tolets */
  const oars=[-1,1].map(s=>{const o=G(g,[s*.72,.30,-.25]);const sh=FM(CYL(.025,.025,2.05,6),WOOD(0xd8b080),o,[s*.53,0,0],[0,0,PI/2],.002);FM(CYL(.035,.035,.18,8),WOOD(0x8a5a3a),o,[s*-.42,0,0],[0,0,PI/2],0);FM(rbox(.45,.02,.16,.01,1),WOOD(0xd8b080),o,[s*1.55,0,0],null,.002);return o});
  g.userData.oars=oars;mergeStatic(g,new Set(oars));return g}
const BOATS=[];{[[DOCK.x1-1.6,1],[DOCK.x1-4.4,1],[DOCK.x1-3,-1]].forEach(([x,s],i)=>{const b=rowBoat([0xffffff,0xe2384a,0x3a8ae0][i]);b.position.set(x,.1,DOCK.z+s*(DOCK.w/2+.9));b.rotation.y=PI/2+(i-1)*.08;S.add(b);BOATS.push({g:b,home:b.position.clone(),hy:b.rotation.y,ph:i*1.7})})}
/* ---------- lake blocking + ground heights ---------- */
VILLAGE.block.push((p,r)=>{if(Math.abs(p.x-LAKE.x)>LAKE.rx*1.3+2||Math.abs(p.z-LAKE.z)>LAKE.rz*1.3+2)return;
  /* W1/W2 : à pied (ou en vol), le joueur peut entrer dans le lac pour y nager, et le survoler ; licorne ailée en l'air aussi */
  if(p===pl.position&&!RIDE.on&&!FRIDE.on){if(!SWIM.on&&p.y>1.2&&onBridge(p.x,p.z,.6)&&p.y<bridgeH(p.z)+1.5&&p.z<BRG.z0+.2&&p.z>BRG2.z0-.2)p.x=clamp(p.x,BRG.x-BRG.w/2+r+.05,BRG.x+BRG.w/2-r-.05);return}
  if(RIDE.on&&RIDE.h&&p===RIDE.h.root.position&&RIDE.y>1.2)return;
  if(onBridge(p.x,p.z,.6)&&p.z<BRG.z0+.2&&p.z>BRG2.z0-.2){p.x=clamp(p.x,BRG.x-BRG.w/2+r+.05,BRG.x+BRG.w/2-r-.05);return}
  if(onDock(p.x,p.z,.5)&&p.x>DOCK.x0+.4){p.z=clamp(p.z,DOCK.z-DOCK.w/2+r,DOCK.z+DOCK.w/2-r);p.x=Math.min(p.x,DOCK.x1-r);return}
  const di=Math.hypot(p.x-ISL.x,p.z-ISL.z);if(di<ISL.r+2.2){if(di>ISL.r-.45){p.x=ISL.x+(p.x-ISL.x)/di*(ISL.r-.45);p.z=ISL.z+(p.z-ISL.z)/di*(ISL.r-.45)}return}
  const k=LAKE.k(p.x,p.z),lim=1.0+r/16;if(k<lim){const s=lim/Math.max(k,.01);p.x=LAKE.x+(p.x-LAKE.x)*s;p.z=LAKE.z+(p.z-LAKE.z)*s}});
VILLAGE.ground.push((x,z)=>{if(Math.abs(x-LAKE.x)>LAKE.rx*1.3||Math.abs(z-LAKE.z)>LAKE.rz*1.3)return 0;
  if(onBridge(x,z,.2)){onStair=onStair||0;return bridgeH(z)+.12}if(onDock(x,z))return DOCK.y+.04;const di=Math.hypot(x-ISL.x,z-ISL.z);if(di<ISL.r)return di<ISL.r-.35?.31:lerp(.31,.05,(di-ISL.r+.35)/.35);return 0});
/* W2 : nager dans le lac (game.js appelle inLake comme inPool/inSea) ; au bord, on a pied : le fond descend en pente douce (lakeBed) */
const LKBED=[[1.08,0],[1.0,-.16],[.93,-.5],[.82,-.95],[.6,-1.35],[.3,-1.55],[0,-1.6]];
function lakeBed(x,z){if(Math.abs(x-LAKE.x)>LAKE.rx*1.3||Math.abs(z-LAKE.z)>LAKE.rz*1.3)return null;const k=LAKE.k(x,z);if(k>=1.0)return null;
  if(Math.hypot(x-ISL.x,z-ISL.z)<ISL.r+.2||onBridge(x,z,.2)||onDock(x,z))return null;
  for(let i=1;i<LKBED.length;i++){const [k0,y0]=LKBED[i-1],[k1,y1]=LKBED[i];if(k>=k1)return lerp(y1,y0,(k-k1)/(k0-k1))}return -1.6}
function inLake(x,z){if(RIDE.on||FRIDE.on)return false;if(Math.abs(x-LAKE.x)>LAKE.rx*1.3||Math.abs(z-LAKE.z)>LAKE.rz*1.3)return false;
  if(LAKE.k(x,z)>=(SWIM.on?.9:.86))return false;if(Math.hypot(x-ISL.x,z-ISL.z)<ISL.r+.3)return false;if(!SWIM.on&&onDock(x,z,.1)&&pl.position.y>.1)return false;return true}
VILLAGE.anim.push(t=>{if(!SWIM.on||SWIM.under||!inLake(pl.position.x,pl.position.z))return;if(Math.random()<.12)PN.emit(pl.position.x+rnd(-.5,.5),-.07,pl.position.z+rnd(-.5,.5),0,.15,0,{c:0xffffff,s:.1,life:.8,gr:1})});
/* ---------- park paths: loop around the lake, kiosque alley, gate from the avenue ---------- */
{const N=160,k1=1.22,k2=1.34,pos=[],idx=[];for(let i=0;i<=N;i++){const a=i/N*TAU,[x1,z1]=LAKE.pt(a,k1),[x2,z2]=LAKE.pt(a,k2);pos.push(x1,.02,z1,x2,.02,z2);if(i<N){const k=i*2;idx.push(k,k+2,k+1,k+1,k+2,k+3)}}/* v73 : faces tournées vers le haut (la promenade était invisible) */
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();wuv(g,.45);const m=new THREE.Mesh(g,pathMat(cobM,0));/* v73 : dalles */ /* J13 : la promenade du lac passe au-dessus de la pelouse */m.receiveShadow=true;S.add(m);
 [k1,k2].forEach(k=>{const e=[];for(let i=0;i<N;i++){const [x,z]=LAKE.pt(i/N*TAU,k);e.push(new V3(x,.03,z))}S.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(e,true),N,.06,4,true),vm(0xd2cabe)))})}
PK.kio={x:60,z:-41};
{const [lx,lz]=LAKE.pt(PI*.62,1.33);pathStrip([[58,-3.8],[58,-20],[59.2,-30],[60,-34.5]],3,gravelM);pathStrip([[PK.kio.x,-48],[58,-52],[lx,lz]],3,gravelM);
 /* v73 : l'ancien raccord rue → lac (coupait l'allée en biais) est retiré : la rue arrive directement sur l'allée *//* J13 : évite le lampadaire et le panneau */
 const [dx,dz]=LAKE.pt(Math.atan2((DOCK.z-LAKE.z)/LAKE.rz,(DOCK.x0-LAKE.x)/LAKE.rx),1.23);pathStrip([[dx,dz],[(dx+DOCK.x0)/2,DOCK.z],[DOCK.x0+.6,DOCK.z]],2.2,gravelM,.018);
 const [bx,bz]=LAKE.pt(Math.atan2((BRG.z0-LAKE.z)/LAKE.rz,(BRG.x-LAKE.x)/LAKE.rx),1.23);pathStrip([[bx,bz],[BRG.x,(bz+BRG.z0)/2],[BRG.x,BRG.z0-.2]],2.2,gravelM,.018);{const [cx,cz]=LAKE.pt(Math.atan2((BRG2.z0-LAKE.z)/LAKE.rz,(BRG2.x-LAKE.x)/LAKE.rx),1.23);pathStrip([[cx,cz],[BRG2.x,(cz+BRG2.z0)/2],[BRG2.x,BRG2.z0+.2]],2.2,gravelM,.018)}
 const [px,pz]=LAKE.pt(.45,1.33);pathStrip([[px,pz],[99,-52],[97,-44]],2.6,gravelM);
 const [rx,rz]=LAKE.pt(PI*1.32,1.33);pathStrip([[rx,rz],[51,-96],[50,-100]],2.6,gravelM)}
/* ---------- kiosque à musique ---------- */
{const K=PK.kio,g=G(S,[K.x,0,K.z]);const pl_=new THREE.Mesh(new THREE.CircleGeometry(7,48).rotateX(-PI/2),cobM);wuv(pl_.geometry,.45);pl_.position.y=.017;pl_.receiveShadow=true;g.add(pl_);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(7,.12,6,64),tm(0xd8d0c4,'stone'));ring.rotation.x=PI/2;ring.position.y=.03;g.add(ring);
 const st=tm(0xf4efe6,'stone');const b1=new THREE.Mesh(wuv(new THREE.CylinderGeometry(4.6,4.7,.34,8),.6),st);b1.position.y=.17;b1.rotation.y=PI/8;b1.castShadow=b1.receiveShadow=true;g.add(b1);b1.add(new THREE.LineSegments(new THREE.EdgesGeometry(b1.geometry,30),edgeM));
 const b2=new THREE.Mesh(wuv(new THREE.CylinderGeometry(4.1,4.2,.34,8),.6),st);b2.position.y=.51;b2.rotation.y=PI/8;b2.castShadow=b2.receiveShadow=true;g.add(b2);b2.add(new THREE.LineSegments(new THREE.EdgesGeometry(b2.geometry,30),edgeM));
 const fl=new THREE.Mesh(new THREE.CircleGeometry(3.9,8).rotateX(-PI/2),tm(0xc8935a,'planks'));wuv(fl.geometry,.5);fl.rotation.y=PI/8;fl.position.y=.69;g.add(fl);
 const gold=SHINY(0xffd23a),grn=PLAIN(0x2f7a6a);
 for(let i=0;i<8;i++){const a=i/8*TAU;const x=Math.cos(a)*3.7,z=Math.sin(a)*3.7;FM(CYL(.08,.1,3.1,10),grn,g,[x,2.23,z],null,.004);FM(CYL(.16,.16,.12,10),gold,g,[x,.76,z],null,0);FM(CYL(.15,.08,.25,10),gold,g,[x,3.7,z],null,.003);colCirc(K.x+x,K.z+z,.14);
   const a2=(i+.5)/8*TAU;if(i!==6&&i!==2){const rl=G(g,[Math.cos(a2)*3.55,.7,Math.sin(a2)*3.55],[0,-a2+PI/2,0]);colBox(K.x+Math.cos(a2)*3.55,K.z+Math.sin(a2)*3.55,1.35,.08,-a2+PI/2);FM(rbox(2.7,.06,.06,.02,1),grn,rl,[0,.85,0],null,.003);for(let k=-5;k<=5;k++)FM(CYL(.015,.015,.8,4),grn,rl,[k*.24,.42,0],null,0);FM(new THREE.TorusGeometry(.2,.02,6,16),gold,rl,[0,.45,0],null,0)}
   }
 FM(CYL(4.1,4.1,.18,8),PLAIN(0xfff6ea),g,[0,3.85,0],[0,PI/8,0],.006);const rf=new THREE.Mesh(wuv(new THREE.ConeGeometry(4.4,2.1,8,1),1),tm(0xe2384a,'shingle'));rf.position.y=4.98;rf.rotation.y=PI/8;rf.castShadow=true;g.add(rf);rf.add(new THREE.LineSegments(new THREE.EdgesGeometry(rf.geometry,30),edgeM));
 const rs=new THREE.Mesh(new THREE.ConeGeometry(1.2,.9,8,1),PLAIN(0xfff6ea));rs.position.y=6.1;rs.rotation.y=PI/8;g.add(rs);FM(SPH(.22,12,8),gold,g,[0,6.65,0],null,.003);FM(new THREE.ConeGeometry(.06,.6,6),gold,g,[0,7.05,0],null,0);
 const pts=[];for(let i=0;i<8;i++){const a=i/8*TAU;for(let k=0;k<=6;k++){const u=k/6,b=a+u*TAU/8,r=3.95;pts.push([Math.cos(b)*r,3.55-Math.sin(PI*u)*.35,Math.sin(b)*r])}}ibulbs(g,pts);
 /* music stands + a big drum */
 [[-.9,-.6],[.2,-1.2],[1.1,-.3]].forEach(([x,z],i)=>{FM(CYL(.02,.02,1.1,6),PLAIN(0x2a2733),g,[x,1.25,z],null,0);FM(rbox(.42,.3,.03,.01,1),PLAIN(0x2a2733),g,[x,1.85,z],[-.4,Math.atan2(-x,-z),0],0)});
 FM(CYL(.45,.45,.5,20),PLAIN(0xe2384a),g,[0,1.02,.6],[PI/2,0,0],.005);FM(CYL(.46,.46,.06,20),PLAIN(0xfff6ea),g,[0,1.02,.86],[PI/2,0,0],0);
 for(let i=0;i<6;i++){const a=i/6*TAU+.3;const x=Math.cos(a)*6,z=Math.sin(a)*6;if(Math.abs(z+6)<2&&Math.abs(x)<2.5||Math.abs(z-6)<2&&Math.abs(x)<2.5)continue;const bg=G(g,[x,0,z],[0,-a-PI/2,0]);bench(bg);bg.updateMatrixWorld(true);colBox(K.x+x,K.z+z,.95,.35,-a-PI/2)}
 PK.kioG=g}
VILLAGE.ground.push((x,z)=>{const d=Math.hypot(x-PK.kio.x,z-PK.kio.z);if(d<3.85)return .69;if(d<4.45)return .35;return 0});
/* ---------- gates and signs ---------- */
function parkGate(x,z,ry,title,sub,hw=2.3){const g=G(S,[x,0,z],[0,ry,0]);const ir=PLAIN(0x2a2733),gold=SHINY(0xffd23a);
  [-1,1].forEach(s=>{W(.7,2.6,.7,tm(0xd8d0c4,'stone'),g,s*hw,1.3,0,0,true,.6);BX(.9,.16,.9,0xf4efe6,g,s*hw,2.68,0,0,false);FM(SPH(.24,12,8),gold,g,[s*hw,2.95,0],null,.004);
    for(let k=0;k<3;k++)FM(CYL(.025,.025,1.6,5),ir,g,[s*(hw-.4-k*.25),.8,0],null,0);FM(rbox(.7,.06,.06,.02,1),ir,g,[s*(hw-.65),1.55,0],null,0);FM(rbox(.7,.06,.06,.02,1),ir,g,[s*(hw-.65),.2,0],null,0)});
  const arc=FM(new THREE.TorusGeometry(hw,.07,8,30,PI),ir,g,[0,2.6,0],null,.003);arc.scale.y=.5;for(let i=1;i<8;i++){const a=i/8*PI;FM(SPH(.06,6,4),gold,g,[Math.cos(a)*hw,2.6+Math.sin(a)*hw*.5,0],null,0)}
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(3.4,.85),fsignMat(title,{bg:'#2f7a6a',fg:'#fff6ea',br:'#ffd23a',sub,w:1024,h:256}));sg.position.set(0,3.75,.06);g.add(sg);const sb=sg.clone();sb.rotation.y=PI;sb.position.z=-.06;g.add(sb);
  g.updateMatrixWorld(true);[-1,1].forEach(s=>{const v=g.localToWorld(new V3(s*hw,0,0));colCirc(v.x,v.z,.5)});return g}
parkGate(44.5,-62,PI/2,'PARC DU LAC','Barques · Kiosque · Île');parkGate(58,-5.6,0,'PARC DU LAC','Kiosque à musique · Lac',1.95);
/* ---------- lake shore: reeds, rocks, lily pads ---------- */
const LILY=[];
{let sd=5;const r_=()=>(sd=sd*16807%2147483647)/2147483647;const reedG=CYL(.022,.03,1.3,4),catG=new THREE.CapsuleGeometry(.045,.18,2,6),rockG=new THREE.IcosahedronGeometry(.5,0),lilyG=new THREE.CircleGeometry(.36,12,.35,TAU-.5).rotateX(-PI/2),lflG=new THREE.ConeGeometry(.12,.14,6);
 const bad=(x,z)=>onBridge(x,z,1.5)||onDock(x,z,1.6)||Math.hypot(x-ISL.x,z-ISL.z)<ISL.r+1;
 for(let i=0;i<34;i++){const a=i/34*TAU+r_()*.1;const [cx,cz]=LAKE.pt(a,1.0);if(bad(cx,cz))continue;const n=5+Math.floor(r_()*6);
   for(let k=0;k<n;k++){const x=cx+(r_()-.5)*1.4,z=cz+(r_()-.5)*1.4,h=.7+r_()*.6;inst('reed',reedG,PLAIN(k%2?0x5a9a4a:0x6aac52),S,[x,h*.65-.15,z],[(r_()-.5)*.2,0,(r_()-.5)*.2],[1,h,1]);if(k%2===0)inst('cat',catG,PLAIN(0x7a4a2a),S,[x,h*1.3-.15,z])}}
 for(let i=0;i<26;i++){const a=r_()*TAU;const [x,z]=LAKE.pt(a,1.04+r_()*.05);if(bad(x,z))continue;const s=.4+r_()*.7;inst('rock',rockG,tm(0xbab4ae,'stone'),S,[x,.05,z],[r_(),r_()*3,r_()],[s,s*.6,s])}
 for(let c=0;c<9;c++){const a=c/9*TAU+.4,[cx,cz]=LAKE.pt(a,.82);for(let k=0;k<6;k++){const x=cx+(r_()-.5)*3.2,z=cz+(r_()-.5)*3.2;if(bad(x,z)||LAKE.k(x,z)>.93)continue;const s=.7+r_()*.6;
   LILY.push([x,z,.36*s]);inst('lily',lilyG,PLAIN(k%2?0x5aac52:0x4a9a4a),S,[x,-.085,z],[0,r_()*6,0],[s,1,s],false);if(k%3===0)inst('lfl'+(c%2),lflG,PLAIN(c%2?0xff9ac8:0xfffdf6),S,[x+.08,-.02,z],null,[1.2,1,1.2],false)}}}
/* ---------- willows, trees, flower beds, benches, lamps ---------- */
function willow(x,z,sc=1){const g=G(S,[x,0,z]);FM(wuv(new THREE.CylinderGeometry(.32*sc,.5*sc,3.6*sc,10),.8),tm(0x8a6a4a,'bark'),g,[0,1.8*sc,0],[0,0,.05],.006);
  [[0,4.3,0,2.2],[1.1,4,.4,1.5],[-1,3.9,-.5,1.6],[.2,4.1,-1,1.4]].forEach(([a,b,c,r],i)=>{const m=FM(new THREE.IcosahedronGeometry(r*sc,1),PLAIN(i%2?0x8ac46a:0x7ab85a),g,[a*sc,b*sc,c*sc],null,.006);m.scale.y=.75});
  const n=26;for(let i=0;i<n;i++){const a=i/n*TAU,r=(1.7+(i%3)*.35)*sc;inst('wstr'+(i%2),new THREE.ConeGeometry(.28,2.6,5),PLAIN(i%2?0x8ac46a:0x9ad07a),g,[Math.cos(a)*r,(2.9+(i%2)*.3)*sc,Math.sin(a)*r],[PI,a,(i%2-.5)*.1],[sc,sc*(.9+(i%4)*.12),sc])}
  colCirc(x,z,.45*sc);return g}
[[.15,1.13],[.75,1.12],[2.25,1.14],[2.75,1.13],[3.75,1.12],[4.55,1.13],[5.4,1.13],[5.95,1.12]].forEach(([a,k],i)=>{const [x,z]=LAKE.pt(a,k);willow(x,z,.9+(i%3)*.12)});
{const N=26;for(let i=0;i<N;i++){const a=i/N*TAU+.05;const [x,z]=LAKE.pt(a,1.39);if(onPathStrip(x,z,.5))continue;lampPost(x,z)}
 /* J13 : bancs décalés pour ne plus être posés au bout des chemins qui arrivent à la promenade */[.7,1.15,2.2,2.55,3.45,3.85,5.15,5.6].forEach(a=>{const [x,z]=LAKE.pt(a,1.16),[x2,z2]=LAKE.pt(a,1.0);if(onDock(x,z,2)||onBridge(x,z,2))return;const ry=Math.atan2(x-x2,z-z2)+PI;const g=G(S,[x,0,z],[0,ry,0]);bench(g);colBox(x,z,.95,.35,ry)})}
function flowerBed(x,z,rx,rz,seed=1){const g=G(S,[x,0,z]);const e=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.2,28),tm(0x7a5a3a,'sand'));e.scale.set(rx,1,rz);e.position.y=.08;e.receiveShadow=true;g.add(e);
  const b=new THREE.Mesh(new THREE.TorusGeometry(1,.06,4,32),tm(0xd8d0c4,'stone'));b.rotation.x=PI/2;b.scale.set(rx,rz,1);b.position.y=.16;g.add(b);
  let sd=seed*97;const r_=()=>(sd=sd*16807%2147483647)/2147483647;const n=Math.round(rx*rz*9);for(let i=0;i<n;i++){const a=r_()*TAU,r=Math.sqrt(r_())*.86,c=FLC[(i+seed)%6];inst('fl'+c,G_fl,PLAIN(c),g,[Math.cos(a)*r*rx,.32+r_()*.12,Math.sin(a)*r*rz],null,[1.7,1.7,1.7]);inst('lf',G_leaf,PLAIN(0x5aa45a),g,[Math.cos(a+.3)*r*rx,.24,Math.sin(a+.3)*r*rz],null,[1.4,.8,1.4])}
  colBox(x,z,rx*.9,rz*.9);return g}
flowerBed(54.4,-22,1.3,2.2,1);flowerBed(61.8,-15,1.3,2.2,2);flowerBed(54.5,-41,1.2,2.4,3);flowerBed(65.5,-41,1.2,2.4,4);
/* picnic area (north-east) */
{const C_={x:97,z:-42};const cloth=fTex('vichy',128,128,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='rgba(226,56,74,.55)';for(let i=0;i<8;i+=2){x.fillRect(i*16,0,16,h);x.fillRect(0,i*16,w,16)}});
 const clothM=new THREE.MeshToonMaterial({map:cloth,gradientMap:grad});
 [[-4,-2,.3],[3.5,-3,-.2],[0,3.5,.1]].forEach(([dx,dz,r])=>{const g=G(S,[C_.x+dx,0,C_.z+dz],[0,r,0]);const wd=WOOD(0xa8733a);FM(rbox(2.2,.08,1,.03,1),wd,g,[0,.78,0],null,.004);FM(rbox(2.25,.02,1.05,.01,1),clothM,g,[0,.83,0],null,0);
   [-1,1].forEach(s=>{FM(rbox(2.2,.07,.32,.02,1),wd,g,[0,.45,s*.8],null,.004);[-1,1].forEach(q=>{const l=FM(rbox(.08,.9,1.9,.02,1),wd,g,[q*.85,.4,0],null,.003);l.scale.z=.95})});
   const bk=G(g,[.5,.86,0]);FM(CYL(.18,.15,.2,12),WOOD(0xc8935a),bk,[0,.1,0],null,.003);FM(new THREE.TorusGeometry(.17,.02,6,14,PI),WOOD(0xc8935a),bk,[0,.2,0],null,0);FM(SPH(.06,8,6),PLAIN(0xe2384a),g,[-.4,.9,.1],null,0);FM(SPH(.06,8,6),PLAIN(0x7ac25a),g,[-.25,.9,-.1],null,0);
   g.updateMatrixWorld(true);colBox(C_.x+dx,C_.z+dz,1.15,.95,r)});
 const sg=G(S,[C_.x-6,0,C_.z+5]);BX(.08,1.3,.08,0x6b4a34,sg,0,.65,0,0,false);const sm=new THREE.Mesh(new THREE.PlaneGeometry(1.8,.5),new THREE.MeshBasicMaterial({map:signTex('Pique-nique','#2f9a5a','#fff6ea')}));sm.position.set(0,1.45,.05);sm.rotation.y=-.6;sg.add(sm);colCirc(C_.x-6,C_.z+5,.12)}
/* rose garden (south-west): arches covered in roses */
{const C_={x:50,z:-103};const ir=PLAIN(0xfffdf6);/* v73 : les 3 arches enjambent le chemin qui monte au jeu des roses */const AP=[[50.25,-101.6],[50.85,-104],[51.45,-106.4]];for(let i=0;i<3;i++){const g=G(S,[AP[i][0],0,AP[i][1]],[0,-.24,0]);g.updateMatrixWorld(true);FM(new THREE.TorusGeometry(1.2,.05,6,24,PI),ir,g,[0,1.6,0],null,.003);[-1,1].forEach(s=>FM(CYL(.05,.05,1.6,6),ir,g,[s*1.2,.8,0],null,.003));
   for(let k=0;k<16;k++){const a=k/15*PI,r=1.2;inst('rose'+(k%3),SPH(.11,8,6),PLAIN([0xff6a9a,0xe2384a,0xfff0f4][k%3]),g,[Math.cos(a)*r+(k%2-.5)*.1,1.6+Math.sin(a)*r,(k%2-.5)*.14]);inst('rlf',G_leaf,PLAIN(0x4a9a4a),g,[Math.cos(a+.1)*r,1.6+Math.sin(a+.1)*r,.08],null,[1.6,1,1.6])}
   [-1,1].forEach(s=>{const v=g.localToWorld(new V3(s*1.2,0,0));colCirc(v.x,v.z,.1)})}
 flowerBed(C_.x-6,C_.z-1,1.6,1.6,5);flowerBed(C_.x+6,C_.z-1,1.6,1.6,6);const sg=G(S,[C_.x-2.6,0,C_.z+2.6],[0,-.5,0]);BX(.08,1.3,.08,0x6b4a34,sg,0,.65,0,0,false);const sm=new THREE.Mesh(new THREE.PlaneGeometry(1.8,.5),new THREE.MeshBasicMaterial({map:signTex('Roseraie','#e05aa0','#fff6ea')}));sm.position.set(0,1.45,.05);sg.add(sm);colCirc(C_.x-2.6,C_.z+2.6,.12)}
/* big oak + lookout rocks (south-east) */
{const x=108,z=-104;FM(wuv(new THREE.CylinderGeometry(.7,1.1,4.6,12),.8),tm(0x8a6a4a,'bark'),S,[x,2.3,z],null,.006);[[0,6,0,3.4],[2,5.2,1,2.4],[-2.1,5.4,-.6,2.6],[.4,7.2,-.8,2.2],[-.6,5,2,2.2]].forEach(([a,b,c,r],i)=>FM(new THREE.IcosahedronGeometry(r,1),PLAIN(i%2?0x5aa45a:0x6fb36a),S,[x+a,b,z+c],null,.008));colCirc(x,z,1);
 const sw=G(S,[x+2.4,4.4,z]);[-.3,.3].forEach(dz=>W(.03,3.75,.03,PLAIN(0xc8a36a),sw,0,-1.875,dz,0,false));W(.3,.08,.8,WOOD(0x2f9a5a),sw,0,-3.75,0,0,false);PK.oakSw=sw;const rec={sw,seat:-3.75,on:false,ang:0,amp:.55};(VILLAGE.swings||(VILLAGE.swings=[])).push(rec);VILLAGE.anim.push(t=>{sw.rotation.z=0;sw.rotation.x=rec.on?rec.ang:Math.sin(t*1.1)*.15});sw.rotation.order='YXZ';sw.rotation.y=0;/* balance le long du tronc, jamais dedans */
 [[-3,2],[3.5,3],[-1,-3.5]].forEach(([a,b],i)=>{const s=.9+i*.3;inst('rock',new THREE.IcosahedronGeometry(.5,0),tm(0xbab4ae,'stone'),S,[x+a,.2,z+b],[i,i*2,0],[s*1.6,s,s*1.4]);colCirc(x+a,z+b,.7*s)})}
/* ---------- wildlife: ducks, ducklings, swans, jumping fish ---------- */
function duckMesh(kind){const g=G(null);const male=kind==='m',baby=kind==='b';const bc=baby?0xffd84a:male?0xc8c0b4:0xb08a5a;
  const b=FM(SPH(.2,14,10),PLAIN(bc),g,[0,.08,0],null,.004);b.scale.set(1,.75,1.35);FM(new THREE.ConeGeometry(.12,.22,8),PLAIN(baby?0xffc83a:male?0x2a2a3a:0x9a7a4a),g,[0,.14,-.3],[-2,0,0],.003);
  if(male)FM(SPH(.16,12,8),PLAIN(0x7a4a3a),g,[0,.1,.16],null,0).scale.set(1,.8,.8);
  const h=FM(SPH(.12,12,10),PLAIN(baby?0xffd84a:male?0x2f8a5a:0xb08a5a),g,[0,.3,.22],null,.004);if(male)FM(new THREE.TorusGeometry(.085,.018,6,16),PLAIN(0xffffff),g,[0,.21,.21],[PI/2.4,0,0],0);
  FM(rbox(.09,.035,.13,.015,1),PLAIN(0xffa02e),h,[0,-.02,.13],null,.002);[-1,1].forEach(s=>{const e=new THREE.Mesh(SPH(.022,6,4),PLAIN(0x1a1424));e.position.set(s*.075,.035,.07);h.add(e)});
  [-1,1].forEach(s=>{const w=FM(SPH(.12,10,6),PLAIN(male?0xb0a89c:bc),g,[s*.15,.12,-.03],null,.002);w.scale.set(.4,.6,1.2)});if(baby)g.scale.setScalar(.55);g.userData.head=h;mergeStatic(g,new Set([h]));mergeStatic(h,new Set());return g}
function swanMesh(){const g=G(null),wm=PLAIN(0xfffdf6);const b=FM(SPH(.4,16,12),wm,g,[0,.18,0],null,.005);b.scale.set(1,.7,1.45);
  [-1,1].forEach(s=>{const w=FM(SPH(.32,12,8),wm,g,[s*.26,.34,-.1],[0,0,s*.3],.004);w.scale.set(.5,.55,1.25)});FM(new THREE.ConeGeometry(.18,.4,8),wm,g,[0,.38,-.62],[-2.1,0,0],.004);
  const nk=new THREE.CatmullRomCurve3([new V3(0,.3,.42),new V3(0,.7,.62),new V3(0,1.05,.5),new V3(0,1.2,.55)]);FM(new THREE.TubeGeometry(nk,16,.07,8),wm,g,null,null,.004);
  const h=FM(SPH(.11,12,10),wm,g,[0,1.22,.6],null,.004);FM(new THREE.ConeGeometry(.05,.22,8),PLAIN(0xff8a2a),h,[0,-.03,.16],[PI/2,0,0],.002);FM(SPH(.04,6,4),PLAIN(0x1a1424),h,[0,0,.08],null,0);
  [-1,1].forEach(s=>{const e=new THREE.Mesh(SPH(.02,6,4),PLAIN(0x1a1424));e.position.set(s*.07,.03,.06);h.add(e)});mergeStatic(g,new Set());return g}
{const fam=(k,a0,dir,n)=>{const list=[];const lead=duckMesh(k);S.add(lead);list.push({g:lead,lag:0,bob:0});for(let i=0;i<n;i++){const d=duckMesh('b');S.add(d);list.push({g:d,lag:.03*(i+1),bob:i})}PK.ducks.push({list,k:k==='m'?.78:.62,a0,dir,sp:.025+Math.random()*.01})};
 fam('f',0,1,4);fam('m',2,-1,0);fam('f',3.5,-1,3);fam('m',4.6,1,0);fam('m',1.2,1,0);
 for(let i=0;i<2;i++){const s=swanMesh();S.add(s);PK.swans.push({g:s,a0:i*PI+.5,k:.5+i*.12})}
 const fish=G(S);const fb=FM(SPH(.15,10,8),PLAIN(0xff9a3a),fish,null,null,.003);fb.scale.set(.55,.75,1.4);FM(new THREE.ConeGeometry(.12,.2,4),PLAIN(0xff9a3a),fish,[0,0,-.27],[-PI/2,0,0],.002);fish.visible=false;PK.fish={g:fish,t:-1,next:4}}
const duckPos=(D,a,out)=>{const [x,z]=LAKE.pt(a,D.k);out.set(x,-.1,z);const d=Math.hypot(x-ISL.x,z-ISL.z);if(d<ISL.r+1.6){out.x=ISL.x+(x-ISL.x)/d*(ISL.r+1.6);out.z=ISL.z+(z-ISL.z)/d*(ISL.r+1.6)}if(onDock(out.x,out.z,2.4))out.z=DOCK.z+Math.sign(out.z-DOCK.z||1)*(DOCK.w/2+2.4);return out};
VILLAGE.anim.push(t=>{const dt=clamp(t-(PK.t0||t),0,.05);PK.t0=t;const v=new V3(),v2=new V3();const feeding=PK.feed>t,fx=DOCK.x1+1.6,fz=DOCK.z;
  PK.ducks.forEach((D,j)=>{D.list.forEach((d,i)=>{const a=D.a0+D.dir*(t*D.sp*TAU*.25-d.lag);duckPos(D,a,v);duckPos(D,a+D.dir*.02,v2);
      if(feeding){const tx=fx+Math.cos(j*1.3+i)*1.4+(i?Math.sin(t+i):0)*.3,tz=fz+Math.sin(j*1.3+i)*1.6;d.f=Math.min(1,(d.f||0)+dt*.25);v.lerp(new V3(tx,-.1,tz),sm(d.f));v2.set(tx,-.1,tz)}else if(d.f>0){d.f=Math.max(0,d.f-dt*.2);v.lerp(new V3(fx,-.1,fz),sm(d.f))}
      if(BOAT.b){const bg=BOAT.b.g.position,yw=BOAT.yaw;const ax=Math.sin(yw),az=Math.cos(yw);const rx=v.x-bg.x,rz=v.z-bg.z;const al=clamp(rx*ax+rz*az,-1.4,1.4);const qx=rx-ax*al,qz=rz-az*al,qd=Math.hypot(qx,qz)||1e-3;if(qd<1.15){const pu=1.15-qd;v.x+=qx/qd*pu;v.z+=qz/qd*pu}}
      d.g.position.set(v.x,-.1+Math.sin(t*2.2+i+j)*.015,v.z);const dx=v2.x-v.x,dz=v2.z-v.z;if(Math.abs(dx)+Math.abs(dz)>1e-4){const ty=Math.atan2(dx,dz);let dd=ty-d.g.rotation.y;dd=Math.atan2(Math.sin(dd),Math.cos(dd));d.g.rotation.y+=dd*Math.min(1,dt*4)}
      d.g.userData.head.rotation.x=feeding&&Math.sin(t*5+i)>.6?.6:Math.sin(t*1.3+i)*.08;if(!feeding&&Math.random()<.01&&i===0)PN.emit(v.x,-.08,v.z,0,.05,0,{c:0xffffff,s:.18,life:1.2,gr:2})})});
  PK.swans.forEach((W_,i)=>{const a=W_.a0-t*.018*TAU*.25;duckPos(W_,a,v);duckPos(W_,a-.02,v2);if(BOAT.b){const bg=BOAT.b.g.position,yw=BOAT.yaw;const ax=Math.sin(yw),az=Math.cos(yw);const rx=v.x-bg.x,rz=v.z-bg.z;const al=clamp(rx*ax+rz*az,-1.4,1.4);const qx=rx-ax*al,qz=rz-az*al,qd=Math.hypot(qx,qz)||1e-3;if(qd<1.3){const pu=1.3-qd;v.x+=qx/qd*pu;v.z+=qz/qd*pu}}W_.g.position.set(v.x,-.12+Math.sin(t*1.5+i)*.02,v.z);W_.g.rotation.y=Math.atan2(v2.x-v.x,v2.z-v.z)});
  BOATS.forEach((b,i)=>{if(b.busy)return;b.g.position.y=.1+Math.sin(t*1.6+b.ph)*.025;b.g.rotation.z=Math.sin(t*1.1+b.ph)*.025;b.g.rotation.y=b.hy+Math.sin(t*.4+b.ph)*.04});
  const F=PK.fish;if(F.t<0){F.next-=dt;if(F.next<=0){const a=Math.random()*TAU,[x,z]=LAKE.pt(a,.35+Math.random()*.4);if(Math.hypot(x-ISL.x,z-ISL.z)>ISL.r+1.5){F.t=0;F.x=x;F.z=z;F.dir=Math.random()*TAU;F.g.visible=true;PN.burst(x,-.05,z,10,1.2,{c:0xdff6ff,s:.07,life:.5,g:5})}else F.next=.5}}
  else{F.t+=dt;const u=F.t/.9;const px=F.x+Math.sin(F.dir)*u*1.4,pz=F.z+Math.cos(F.dir)*u*1.4;F.g.position.set(px,-.1+Math.sin(PI*u)*.9,pz);F.g.rotation.set(-Math.cos(PI*u)*1.2,F.dir,0);
    if(u>=1){F.t=-1;F.next=3+Math.random()*6;F.g.visible=false;PN.burst(px,-.05,pz,14,1.4,{c:0xdff6ff,s:.08,life:.6,g:5})}}
  if(Math.random()<.6){const a=t*1.7;PN.emit(LAKE.x-4+Math.cos(a)*.05,.1,LAKE.z-3,Math.cos(a)*.25+rnd(-.1,.1),3.6+rnd(0,.6),Math.sin(a)*.25+rnd(-.1,.1),{c:0xdff6ff,s:.09,life:1.4,g:3.5})}});
/* fountain jet in the lake */
{const g=G(S,[LAKE.x-4,0,LAKE.z-3]);FM(CYL(.6,.7,.3,18),tm(0xf4efe6,'stone'),g,[0,-.05,0],null,.005);FM(CYL(.15,.2,.4,10),SHINY(0xd8dde6),g,[0,.15,0],null,.003)}
/* ---------- boat ride ---------- */
const BOAT={b:null,yaw:0,spd:0,ph:0};
/* J8 : rames qui poussent vraiment le bateau (pale dans l'eau pendant la poussée, levée au retour) et mains posées sur les poignées */
function oarAng(ph,spd){const m=clamp(spd/.6,0,1);return {th:m*-.35*Math.cos(ph),ps:lerp(-.25,-.26-.09*Math.sin(ph),m)}}
const _ik={T:new V3(),S:new V3(),d:new V3(),u:new V3(),X:new V3(),Y:new V3(),Z:new V3(),n:new V3(),m:new THREE.Matrix4(),q:new THREE.Quaternion()};
function armIK(a,Tw,pole){const K=_ik,sh=a.sh,par=sh.parent;par.updateWorldMatrix(true,false);K.T.copy(Tw);par.worldToLocal(K.T);K.d.copy(K.T).sub(sh.position);
  const A=.26,B=.245,L=clamp(K.d.length(),.06,A+B-.002);K.d.normalize();const al=Math.acos(clamp((A*A+L*L-B*B)/(2*A*L),-1,1)),be=Math.acos(clamp((A*A+B*B-L*L)/(2*A*B),-1,1));
  K.n.crossVectors(K.d,pole).normalize();if(K.n.lengthSq()<1e-6)K.n.set(1,0,0);K.u.copy(K.d).applyAxisAngle(K.n,al);
  K.Y.copy(K.u).negate();K.Z.copy(K.d).addScaledVector(K.u,-K.d.dot(K.u)).normalize();K.X.crossVectors(K.Y,K.Z).normalize();K.m.makeBasis(K.X,K.Y,K.Z);sh.quaternion.setFromRotationMatrix(K.m);
  a.e.rotation.set(-(PI-be),0,0);if(a.hd)a.hd.rotation.set(0,0,0)}
FARMPOSE.frow=(p,t)=>{body.position.y=.01;legs.forEach((l,i)=>{l.h.rotation.set(-1.4,0,(i?1:-1)*.15);l.k.rotation.x=1.0});const b=BOAT.b;if(!b)return 'normal';
  const o=oarAng(BOAT.ph,BOAT.spd);sp.rotation.x=.12+.2*Math.sin(o.th)/.343;
  const cY=Math.cos(yaw),sY=Math.sin(yaw);arms.forEach(a=>{const s=a.s;/* poignée de la rame de ce côté (même calcul que l'animation des rames) */
    const th=s*o.th,ps=s*o.ps,x=s*-.42;const h=new V3(.72*s+x*Math.cos(ps)*Math.cos(th),.30+x*Math.sin(ps),-.25-x*Math.cos(ps)*Math.sin(th));/* repère de la barque -> repère du rameur (assis en (0,.06,-.55), même direction) -> monde */h.y-=.06;h.z+=.55;h.set(pl.position.x+h.x*cY+h.z*sY,pl.position.y+h.y,pl.position.z-h.x*sY+h.z*cY);
    armIK(a,h,new V3(s,-1.2,-.6).normalize())});
  return BOAT.spd>1.8?'happy':'normal'};
function boatBegin(){if(FRIDE.on||FGM.st)return;const b=BOATS.find(q=>!q.busy)||BOATS[0];closeSheet();if(typeof closeSheet2==='function')closeSheet2();if(aiming)setAim(false);if(carried)throwProp(new V3(0,0,0),.1);
  FRIDE.on='barque';BOAT.b=b;b.busy=true;BOAT.yaw=b.g.rotation.y;BOAT.spd=0;FAIRLOCK=true;ctxKey='';uiKey='';useHold=null;act={id:'frow',t:0,dur:1e9,lock:true};
  $('acts').hidden=true;$('fairActs').hidden=false;$('fMain').hidden=true;$('fAlt').hidden=true;$('fQuit').textContent='Accoster';if(pet)pet.root.visible=false;cd=5.4;cp=.32;cy=BOAT.yaw+PI;toast('Pousse le joystick pour ramer. « Accoster » pour revenir au ponton.')}
function boatEnd(){const b=BOAT.b;FRIDE.on=null;FAIRLOCK=false;act=null;$('acts').hidden=false;$('fairActs').hidden=true;$('fMain').hidden=false;$('fQuit').textContent='Quitter';$('joy').hidden=false;cd=3.3;
  b.g.position.copy(b.home);b.g.rotation.set(0,b.hy,0);b.g.userData.oars.forEach(o=>o.rotation.set(0,0,0));b.busy=false;BOAT.b=null;pl.position.set(DOCK.x1-2.8,DOCK.y+.04,DOCK.z);yaw=-PI/2;cy=yaw+PI;vy=0;
  if(pet){pet.root.visible=true;pet.root.position.set(DOCK.x0-.5,0,DOCK.z+1)}ctxKey='';uiKey='';PN.burst(pl.position.x,.1,pl.position.z,16,1.2,{c:0xdff6ff,s:.08,life:.6,g:4})}
{const _re=rideEnd;rideEnd=function(){if(FRIDE.on==='barque'){boatEnd();return}_re()}}
const boatHit=(x,z,yw)=>{for(let k=-1;k<=1;k++){const px=x+Math.sin(yw)*k*1.15,pz=z+Math.cos(yw)*k*1.15;if(bridgeLow(px,pz,.7))return true;for(const L of LILY)if(Math.hypot(px-L[0],pz-L[1])<L[2]+.62)return true;}return false};
const boatFree=(x,z)=>LAKE.k(x,z)<.9&&Math.hypot(x-ISL.x,z-ISL.z)>ISL.r+1.4&&!bridgeLow(x,z,1.2)&&!onDock(x,z,.6)&&Math.hypot(x-LAKE.x+4,z-LAKE.z+3)>1.4;
FAIR.anim.push((dt,t)=>{if(FRIDE.on!=='barque')return;const b=BOAT.b,g=b.g;let ix=jx+((keys.KeyD||keys.ArrowRight)?1:0)-((keys.KeyA||keys.ArrowLeft)?1:0),iy=jy+((keys.KeyW||keys.ArrowUp)?1:0)-((keys.KeyS||keys.ArrowDown)?1:0);
  const mag=Math.min(1,Math.hypot(ix,iy));if(mag>.08){const fx=-Math.sin(cy),fz=-Math.cos(cy),rx=Math.cos(cy),rz=-Math.sin(cy);const ty=Math.atan2(fx*iy+rx*ix,fz*iy+rz*ix);let d=ty-BOAT.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));BOAT.yaw+=clamp(d,-1.4*dt,1.4*dt);
    if(!drag)cy+=Math.atan2(Math.sin(BOAT.yaw+PI-cy),Math.cos(BOAT.yaw+PI-cy))*dt*.8}
  BOAT.spd=lerp(BOAT.spd,mag>.08?2.6*mag:0,Math.min(1,dt*2));BOAT.ph+=dt*BOAT.spd*2.2;
  const nx=g.position.x+Math.sin(BOAT.yaw)*BOAT.spd*dt,nz=g.position.z+Math.cos(BOAT.yaw)*BOAT.spd*dt;if(boatFree(nx,nz)&&!boatHit(nx,nz,BOAT.yaw)){g.position.x=nx;g.position.z=nz}else BOAT.spd*=.3;
  g.position.y=.08+Math.sin(t*1.6)*.02;g.rotation.set(Math.sin(t*1.3)*.02,BOAT.yaw,Math.sin(t*1.1)*.03);
  const oa=oarAng(BOAT.ph,BOAT.spd);g.userData.oars.forEach((o,i)=>{const s=i?1:-1;o.rotation.set(0,s*oa.th,s*oa.ps)});
  if(BOAT.spd>.5&&Math.random()<.5)PN.emit(g.position.x-Math.sin(BOAT.yaw)*1.6+rnd(-.3,.3),-.06,g.position.z-Math.cos(BOAT.yaw)*1.6+rnd(-.3,.3),0,.1,0,{c:0xffffff,s:.12,life:.9,gr:1.5});
  g.updateMatrixWorld(true);const v=g.localToWorld(new V3(0,.06,-.55));pl.position.set(v.x,v.y,v.z);yaw=BOAT.yaw;vy=0;if(!act||act.id!=='frow')act={id:'frow',t:0,dur:1e9,lock:true}});
CTXP.push(()=>{if(AREA!=='out'||aiming||RIDE.on||FRIDE.on||FGM.st)return [];const x=pl.position.x,z=pl.position.z;const out=[];
  if(onDock(x,z)&&x>DOCK.x1-6){out.push({label:'Monter dans une barque',fn:boatBegin,prio:6});out.push({label:'Nourrir les canards',fn:()=>{const t=performance.now()/1000;PK.feed=t+12;act={id:'lancer',t:0,dur:ONE.lancer,fired:1};
      for(let i=0;i<14;i++)PN.emit(x+Math.sin(yaw)*.5,1.2,z+Math.cos(yaw)*.5,1.2+rnd(0,1.6),rnd(1,2.2),rnd(-1.2,1.2),{c:0xe8c890,s:.06,life:1.2,g:6});toast('Les canards arrivent !')},prio:4})}
  if(Math.hypot(x-PK.kio.x,z-PK.kio.z)<3.6&&pl.position.y>.5)out.push({label:'Danser au kiosque',fn:()=>{startAct('danse');for(let i=0;i<10;i++)PA.emit(x+rnd(-2,2),2+rnd(0,1),z+rnd(-2,2),0,.6,0,{c:hueC(Math.random()),s:.12,life:2,h:2,sw:.5})},prio:4});
  return out});
VILLAGE.anim.push(t=>{if(!(act&&act.id==='danse'&&Math.hypot(pl.position.x-PK.kio.x,pl.position.z-PK.kio.z)<4))return;if(Math.random()<.08)PA.emit(PK.kio.x+rnd(-3,3),1.8+rnd(0,1.5),PK.kio.z+rnd(-3,3),0,.5,0,{c:hueC(Math.random()),s:.14,life:2.2,h:2,sw:.6})});
/* ---------- avenue du Lac : library (north) and café with terrace (south) ---------- */
function bibliB(g){house(g,{w:10,d:6.4,fl:2,wc:0xece4d6,wt:'stone',rc:0x3e4a6a,roof:'hip',rh:2.2,shut:null,trim:0xf4efe6,door:false,gfWin:false});
  for(let i=0;i<4;i++)FM(CYL(.24,.28,4.2,14),PLAIN(0xffffff),g,[-2.7+i*1.8,2.55,3.9],null,.006);W(7,.5,1.5,tm(0xf4efe6,'stone'),g,0,4.85,3.9,0,true,.5);BX(7.2,.16,1.6,0xd9a441,g,0,5.15,3.9,0,false);
  for(let i=0;i<3;i++)W(6-i*.6,.16,.5,tm(0xf4efe6,'stone'),g,0,.53+i*.16-.08,5.2-i*.4,0,true,.5);
  [-1,1].forEach(s=>{const a=G(g,[s*3.7,0,3.22]);FM(rbox(1.5,2.2,.12,.05,2),PLAIN(0xffffff),a,[0,1.65,0],null,.004);const gl=new THREE.Mesh(new THREE.PlaneGeometry(1.2,1.9),glassM);gl.position.set(0,1.6,.07);a.add(gl);FM(new THREE.TorusGeometry(.6,.08,6,16,PI),PLAIN(0xffffff),a,[0,2.6,.02],null,.003)});
  door(g,0,3.2,{c:0x2a3a6a,w:1.4,h:2.4,awn:false,lamp:false});const sg=new THREE.Mesh(new THREE.PlaneGeometry(5,.6),new THREE.MeshBasicMaterial({map:signTex('BIBLIOTHÈQUE','#fffaf0','#3e4a6a',1024,124)}));sg.position.set(0,4.85,4.66);g.add(sg);
  /* book cart + reading bench */
  const ct=G(g,[3.6,0,5.4]);FM(rbox(1.2,.5,.5,.04,1),WOOD(0x8a5a3a),ct,[0,.6,0],null,.004);for(let i=0;i<8;i++)FM(rbox(.1,.32,.38,.01,1),PLAIN([0xe2384a,0x3a8ae0,0x2fbf8a,0xffd84a,0x9a5cff][i%5]),ct,[-.48+i*.135,1.01,0],[0,0,(i%3-1)*.06],.002);[-1,1].forEach(s=>FM(CYL(.15,.15,.05,12),PLAIN(0x2a2733),ct,[s*.45,.15,.26],[0,0,PI/2],0));
  return {col:[[0,0,5.2,3.4],[3.6,5.4,.7,.35],...[0,1,2,3].map(i=>[-2.7+i*1.8,3.9,.3,.3])],door:5.6}}
function cafeB(g){house(g,{w:8,d:6,fl:2,wc:0xfbe2c8,rc:0x5a3a2a,door:false,gfWin:false,shut:0x2f7a6a,trim:0xffffff,chim:1});
  BX(8.1,2.6,.12,0xffffff,g,0,1.75,3.04,0,false);[-1,1].forEach(s=>{const gl=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.7),glassM);gl.position.set(s*2.5,1.85,3.11);g.add(gl)});door(g,0,3.05,{c:0x2f7a6a,awn:false,lamp:false});
  const aw=new THREE.Mesh(new THREE.BoxGeometry(8.4,.06,1.8),new THREE.MeshToonMaterial({map:awningTex('#2f7a6a'),gradientMap:grad}));aw.position.set(0,3.25,3.85);aw.rotation.x=.38;aw.castShadow=true;g.add(aw);
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(4.2,.8),new THREE.MeshBasicMaterial({map:signTex('Café du Lac','#fffaf0','#2f7a6a',768,146)}));sg.position.set(0,3.95,3.13);g.add(sg);BX(4.4,.95,.08,0x2f7a6a,g,0,3.95,3.07,0,false);
  const tabs=[[-2.6,5.6],[0,6.3],[2.6,5.6]];tabs.forEach(([x,z],i)=>{const tb=G(g,[x,0,z]);FM(CYL(.45,.45,.05,18),PLAIN(0xffffff),tb,[0,.75,0],null,.005);FM(CYL(.05,.05,.75,8),PLAIN(0x2a2733),tb,[0,.37,0],null,0);FM(CYL(.04,.04,2.2,6),PLAIN(0xffffff),tb,[0,1.1,0],null,0);
    FM(new THREE.ConeGeometry(1.15,.5,10,1,true),new THREE.MeshToonMaterial({map:awningTex(i%2?'#2f7a6a':'#e2384a'),gradientMap:grad,side:THREE.DoubleSide}),tb,[0,2.3,0],null,0);
    [-1,1].forEach(k=>{const c=G(tb,[k*.72,0,0],[0,k*PI/2,0]);FM(rbox(.42,.05,.42,.02,1),PLAIN(0x2a2733),c,[0,.45,0],null,.003);FM(rbox(.42,.42,.04,.02,1),PLAIN(0x2a2733),c,[0,.68,-.2],null,.003);[-1,1].forEach(q=>[-1,1].forEach(r=>FM(CYL(.015,.015,.45,4),PLAIN(0x2a2733),c,[q*.18,.22,r*.18],null,0)))});
    FM(CYL(.05,.04,.1,10),PLAIN(0xffffff),tb,[.15,.83,0],null,0)});
  const cb=G(g,[3.6,0,4.4]);FM(rbox(.7,1.1,.06,.02,1),PLAIN(0x2a3a2e),cb,[0,.9,0],[-.15,0,0],.004);const ctex=fTex('ardoise',256,384,(x,w,h)=>{x.fillStyle='#24342a';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font=`800 40px ${FFONT}`;x.textAlign='center';x.fillText('Menu',w/2,60);x.font=`500 30px ${FFONT}`;['Chocolat','Crêpes','Gaufres','Glaces','Limonade'].forEach((s,i)=>x.fillText(s,w/2,120+i*50))},{wrap:false});
  const cm=new THREE.Mesh(new THREE.PlaneGeometry(.6,.9),new THREE.MeshBasicMaterial({map:ctex}));cm.position.set(0,.92,.04);cm.rotation.x=-.15;cb.add(cm);
  return {col:[[0,0,4.2,3.2],...tabs.map(([x,z])=>[x,z,1.05,.4])],door:3.05}}
placeLot('L',27,1,null,{spec:{lw:15,ld:13,bd:7.2,b:bibliB},hedge:true});
placeLot('L',26,-1,null,{spec:{lw:14,ld:13,bd:6.3,b:cafeB},hedge:true});
/* ---------- park bookkeeping: keep forest trees out, park trees in the margins ---------- */
occ(40,-114,114,-26);occ(52,-40,68,-3);
/* v73 : le chemin du coin pique-nique vers la plage (avant les arbres du parc) */pathLink([[97,-44],[103,-39.5],[110,-34],[115.5,-31],[121,-29.8]],2.6,gravelM);
{const PS=[];PATHS.forEach(p=>{const n=Math.max(4,Math.round(p.cv.getLength()/1.2));for(let i=0;i<=n;i++){const q=p.cv.getPointAt(i/n);PS.push(q.x,q.z,p.w/2+1.6)}});const onPath=(x,z)=>{for(let i=0;i<PS.length;i+=3)if(Math.hypot(x-PS[i],z-PS[i+1])<PS[i+2])return true;return false};
 let sd=33;const r_=()=>(sd=sd*16807%2147483647)/2147483647;let n=0;for(let k=0;k<2500&&n<70;k++){const x=42+r_()*70,z=-112+r_()*84;const lk=LAKE.k(x,z);if(lk<1.5)continue;if(onPath(x,z))continue;
   if(Math.hypot(x-PK.kio.x,z-PK.kio.z)<9||Math.hypot(x-97,z+42)<8||Math.hypot(x-50,z+101)<8||Math.hypot(x-108,z+104)<6||Math.abs(x-60)<3&&z>-40||Math.abs(z+62)<4&&x<52)continue;
   const pk=Math.atan2((z-LAKE.z)/LAKE.rz,(x-LAKE.x)/LAKE.rx);const [px,pz]=LAKE.pt(pk,1.28);if(Math.hypot(x-px,z-pz)<3||lk<1.62)continue;
   if(Math.hypot(x-99,z+50)<4||Math.hypot(x-51,z+97)<3||Math.hypot(x-52,z+115.5)<9.5||Math.hypot(x-51,z+104)<2.5||Math.abs(x-76)<10&&Math.abs(z+104)<8.5)continue;n++;treeAt(x,z,.85+r_()*.5,r_()<.25?0:r_()<.75?1:2)}}
/* plaza signpost (south-east of the fountain) */
/* BH3 (v221) : ancien petit panneau en double (panneaux.js les remplace) */if(0){const g=G(S,[7.2,0,-7.2]);FM(CYL(.09,.11,3.0,10),WOOD(0x6b4a34),g,[0,1.5,0],null,.006);FM(SPH(.14,12,8),SHINY(0xffc83a),g,[0,3.05,0],null,.004);colCirc(7.2,-7.2,.18);const dirTo=(x,z)=>Math.atan2(x,z)-PI/2;
 arrowPlank(g,'Parc du Lac',2.6,dirTo(1,-1),'#2f7a6a');arrowPlank(g,'Bibliothèque',2.2,dirTo(.6,-1),'#3e4a6a');arrowPlank(g,'Gare',1.8,dirTo(-.6,-1),'#c8643a');arrowPlank(g,'Rue des Artisans',1.4,dirTo(-1,-1),'#8a5a3a')}
/* junction signpost at the palace boulevard */
/* BH3 (v221) : ancien petit panneau en double (panneaux.js les remplace) */if(0){const g=G(S,[4.4,0,-58]);FM(CYL(.09,.11,3.0,10),WOOD(0x6b4a34),g,[0,1.5,0],null,.006);FM(SPH(.14,12,8),SHINY(0xffc83a),g,[0,3.05,0],null,.004);colCirc(4.4,-58,.18);const dirTo=(x,z)=>Math.atan2(x,z)-PI/2;
 arrowPlank(g,'Parc du Lac',2.6,dirTo(1,0),'#2f7a6a');arrowPlank(g,'Gare',2.2,dirTo(-1,0),'#c8643a');arrowPlank(g,'Place',1.8,dirTo(0,1),'#e2384a');arrowPlank(g,'Palais',1.4,dirTo(0,-1),'#9a5cff')}

