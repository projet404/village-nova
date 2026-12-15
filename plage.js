'use strict';
/* ===== Plage du Grand Lac + petit port (nuit 5, refonte : « port/plage » et lac plus grand) — à l'est, de l'autre côté des rails des écuries.
   Grand lac jusqu'à l'horizon, plage de sable, cabines, parasols et serviettes (s'allonger), château de sable (questions),
   ponton du port praticable, voiliers qui tanguent, phare, pêche aux mots au bout du ponton, kiosque à glaces, poste de secours. ===== */
const BEACH={x0:136,z0:-198,z1:198,/* plage sur tout le côté est de la carte */boats:[],gulls:[],pier:{z:58,x0:0,x1:0,w:2.6},castle:null};
BEACH.shore=z=>161+3.2*Math.sin(z/19)+2*Math.sin(z/7.3+1);
occ(132,-204,204,204);
{const g=G(S),N=160;
 /* sand: from x0 to a little beyond the shore (under the water) */
 {const pos=[],idx=[],XS=[[0,.014],[4.6,.014],[11,-1.4],[24,-2.6],[40,-5.5],[70,-9],[150,-11]];/* v217 : mer plus profonde au large (récif, baleines) ; x relatif au rivage, y : le fond descend pour pouvoir nager */const n=XS.length+1;
  for(let i=0;i<=N;i++){const z=lerp(BEACH.z0,BEACH.z1,i/N),s=BEACH.shore(z);pos.push(BEACH.x0,.014,z);XS.forEach(([dx,y])=>pos.push(s+dx,y,z))}for(let i=0;i<N;i++)for(let k=0;k<n-1;k++){const a=i*n+k,b=a+n;idx.push(a,b,a+1,a+1,b,b+1)}
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));sg.setIndex(idx);sg.computeVertexNormals();wuv(sg,.35);const m=new THREE.Mesh(sg,tm(0xf6e2b4,'sand'));m.receiveShadow=true;g.add(m)}
 /* water: shore -> horizon ; aD 0 at the shore, 1 far out */
 {const K=[0,1.5,4,9,18,35,70,140],pos=[],ad=[],idx=[];for(let i=0;i<=N;i++){const z=lerp(BEACH.z0-60,BEACH.z1+60,i/N),s=BEACH.shore(clamp(z,BEACH.z0,BEACH.z1))+(Math.abs(z)>BEACH.z1?Math.pow((Math.abs(z)-BEACH.z1)/60,2)*40:0);
    K.forEach(k=>{pos.push(s+k,.18,z);ad.push(Math.min(1,k/30))})}
  const n=K.length;for(let i=0;i<N;i++)for(let k=0;k<n-1;k++){const a=i*n+k,b=a+n;idx.push(a,b,a+1,a+1,b,b+1)}
  const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));wg.setAttribute('aD',new THREE.Float32BufferAttribute(ad,1));wg.setIndex(idx);
  const wm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{uTime:U.uTime,uAmb:U.uAmb,uCl:{value:0}},
   vertexShader:`attribute float aD;varying float vD;varying vec2 vP;void main(){vD=aD;vec4 w=modelMatrix*vec4(position,1.);vP=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}`,
   fragmentShader:`uniform float uTime;uniform vec3 uAmb;uniform float uCl;varying float vD;varying vec2 vP;void main(){vec2 q=vP*.35;float w=sin(q.x*1.7+uTime*.9)*cos(q.y*1.5-uTime*.7)+.55*sin(q.x*3.1-q.y*2.6+uTime*1.4)+.3*sin(q.y*5.3+q.x*.7-uTime*2.1);
    vec3 sh=vec3(.55,.9,.88),dp=vec3(.16,.48,.74);vec3 col=mix(sh,dp,smoothstep(.0,.7,vD));col=mix(col,col*1.12+.04,.5+.5*sin(w));float st=smoothstep(1.15,1.32,w);col=mix(col,vec3(.95,1.,1.),st*.7);
    float fo=smoothstep(.05,.0,vD-.012-.012*sin(vP.y*1.3+uTime*1.6)-.01*sin(vP.y*3.1-uTime*2.3));col=mix(col,vec3(1.),fo*.95);gl_FragColor=vec4(col*uAmb,mix(.75,.97,smoothstep(0.,.5,vD))*(1.-fo*.1)*(1.-.93*uCl));}`});/* BD16/BD17 (v215) : uCl = eau plus claire (sous l'eau, en vol) */
  const w=new THREE.Mesh(wg,wm);w.renderOrder=3;S.add(w);BEACH.water=w}
 /* the shore blocks walking further than knee-deep water */
 VILLAGE.block.push((p,r)=>{if(p.x<150||p.z<BEACH.z0-2||p.z>BEACH.z1+2)return;const P=BEACH.pier;if(Math.abs(p.z-P.z)<P.w/2-.2&&p.x<P.x1)return;const lim=RIDE.on||(typeof SAIL!=='undefined'&&SAIL.on)?BEACH.shore(p.z)+4.5:/* BC1 (v214) : en vol ou à la nage, jusqu'aux bouées (SEAL, mer.js) ; à pied, l'ancienne limite */(typeof SEAL!=='undefined'&&(SWIM.on||p.y>1.2)?SEAL.x1-2:199);if(p.x>lim)p.x=lim});
 /* access: level crossing over the eastern rails, south of the station of the stables */
 pathLink([[119.6,-29.8],[128,-30],[138,-30]],3.2,cobM);/* v73 : le chemin de la plage part du coin pique-nique du lac ; Q3 : le chemin de la Halte des Écuries le rejoint au bout du quai (gare.js) */for(let k=-3;k<=3;k++){const pl_=new THREE.Mesh(new THREE.BoxGeometry(.5,.06,3.4),WOOD(0x8a6a4a));pl_.position.set(127.6+k*.6,.05,-30);g.add(pl_)}
 /* entrance sign */{const a=G(g,[137,0,-30],[0,PI/2,0]);[-2.2,2.2].forEach(x=>{FM(CYL(.14,.16,3.6,10),WOOD(0x8a6a4a),a,[x,1.8,0],null,.004);colCirc(137,-30+x,.16)});
   [-1,1].forEach(k=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(4.6,.7),fsignMat('Plage du Grand Lac',{w:1024,h:156,bg:'#3a9ad8'}));m.position.set(0,3.3,k*.05);if(k<0)m.rotation.y=PI;a.add(m)})}
 /* boardwalk along the beach */{const pg=new THREE.PlaneGeometry(3,BEACH.z1-BEACH.z0-8);pg.rotateX(-PI/2);wuv(pg,.5);const m=new THREE.Mesh(pg,tm(0xc8935a,'planks'));m.position.set(141,.03,0);m.receiveShadow=true;g.add(m);
   for(let z=BEACH.z0+8;z<BEACH.z1-6;z+=16)lampPost(139.2,z)}
 /* beach huts */for(let i=0;i<9;i++){const z=-70+i*5.2,h=G(g,[145.5,0,z],[0,-PI/2,0]);const col=['#3a8ae0','#e2384a','#2fbf8a','#ffd23a','#ff7ab0','#9a5cff'][i%6];
   W(2.4,2.4,2.2,tmap(stripeT(col,'#fff6ea',10),[1,1]),h,0,1.35,0,0,true);const rf=new THREE.Mesh(new THREE.ConeGeometry(1.95,1,4),PLAIN(new THREE.Color(col).getHex()));rf.rotation.y=PI/4;rf.position.y=3.05;h.add(rf);W(.9,1.8,.06,PLAIN(0xfff6ea),h,0,1.05,1.12,0,false);
   W(2.6,.12,.9,WOOD(0xc8935a),h,0,.06,1.5,0,false);colBox(145.5,z,1.2,1.2)}
 /* lifeguard tower */{const t=G(g,[154,0,10]);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>FM(CYL(.08,.1,3,8),PLAIN(0xffffff),t,[a*.8,1.5,b*.8],null,.003));W(2.2,.15,2.2,WOOD(0xc8935a),t,0,3,0,0,true);W(2,1.2,2,PLAIN(0xe2384a),t,0,3.7,0,0,true);
   const rf=new THREE.Mesh(new THREE.ConeGeometry(1.7,.7,4),PLAIN(0xffffff));rf.rotation.y=PI/4;rf.position.y=4.65;t.add(rf);FM(CYL(.03,.03,2,6),PLAIN(0xffffff),t,[.9,5,.9],null,0);const fl=new THREE.Mesh(new THREE.PlaneGeometry(.8,.5),PLAIN(0x2fbf8a));fl.position.set(1.3,5.7,.9);t.add(fl);colBox(154,10,1,1)}
 /* W3 : l'ancien filet de volley a été enlevé : vrai terrain plus au sud (volley.js) */
}
/* ---------- parasols + towels (lie down) ---------- */
BEACH.towels=[];
{const C_=[[0xe2384a,0xfff6ea],[0x3a8ae0,0xfff6ea],[0x2fbf8a,0xffd23a],[0xff7ab0,0xffffff],[0x9a5cff,0xfff6ea],[0xffd23a,0xe2384a]];
 [[-96,0],[-84,1],[-52,2],[-40,3],[-18,4],[-6,5],[24,0],[36,1],[72,2],[84,3],[98,4]].forEach(([z,k])=>{const x=BEACH.shore(z)-8;const g=G(S,[x,0,z]);const [a,b]=C_[k];
   FM(CYL(.035,.035,2.4,6),PLAIN(0xfff6ea),g,[0,1.2,0],[0,0,.12],0);const um=new THREE.Mesh(new THREE.ConeGeometry(1.5,.6,12,1,true),new THREE.MeshToonMaterial({map:awningTex('#'+new THREE.Color(a).getHexString()),gradientMap:grad,side:THREE.DoubleSide}));um.position.set(-.28,2.35,0);um.rotation.z=.12;g.add(um);
   const tw=new THREE.Mesh(new THREE.PlaneGeometry(.9,1.9).rotateX(-PI/2),tmap(stripeT('#'+new THREE.Color(a).getHexString(),'#'+new THREE.Color(b).getHexString(),6,1),[1,1]));tw.position.set(1.1,.03,0);tw.rotation.y=PI/2;g.add(tw);colCirc(x,z,.12);
   BEACH.towels.push({x:x+1.1,z})})}
/* ---------- pier, boats, lighthouse ---------- */
{const P=BEACH.pier,s=BEACH.shore(P.z);P.x0=s-3;P.x1=s+34;const g=G(S,[0,0,P.z]);const L_=P.x1-P.x0;
 W(L_,.18,P.w,tm(0xb5814f,'planks'),g,(P.x0+P.x1)/2,.42,0,0,true,.8);for(let x=P.x0+1;x<P.x1;x+=3)[-1,1].forEach(k=>{FM(CYL(.14,.16,1.4,8),WOOD(0x6b4a34),g,[x,-.15,k*(P.w/2-.1)],null,.003)});
 [-1,1].forEach(k=>{for(let x=P.x0+4;x<P.x1;x+=2.5)FM(CYL(.03,.03,.9,6),PLAIN(0xfff6ea),g,[x,.95,k*(P.w/2-.05)],null,0);W(L_-4,.06,.06,PLAIN(0xfff6ea),g,(P.x0+P.x1)/2+2,1.4,k*(P.w/2-.05),0,false)});
 VILLAGE.ground.push((x,z)=>Math.abs(z-P.z)<P.w/2&&x>P.x0&&x<P.x1?.51:0);
 VILLAGE.block.push(p=>{/* AU9 : en vol (au-dessus du ponton), on n'est pas ramené sur les planches */if(p.y>1.6)return;if(p.x>BEACH.shore(p.z)+4.4&&p.x<P.x1+1&&Math.abs(p.z-P.z)<P.w/2+1){p.z=clamp(p.z,P.z-P.w/2+.35,P.z+P.w/2-.35);if(p.x>P.x1-.4)p.x=P.x1-.4}});
 /* lighthouse at the end */{const l=G(S,[P.x1+2.5,0,P.z]);FM(CYL(2.2,2.6,1.2,16),tm(0xd8d0c4,'stone'),l,[0,.4,0],null,.004);for(let i=0;i<5;i++)FM(CYL(1.3-i*.12,1.42-i*.12,1.6,16),PLAIN(i%2?0xffffff:0xe2384a),l,[0,1.8+i*1.6,0],null,.004);
   FM(CYL(.9,.9,.12,16),PLAIN(0x2a2733),l,[0,9.8,0],null,.003);const lamp=new THREE.Mesh(CYL(.55,.55,.9,12),LIT(0xfff2a0));lamp.position.y=10.3;l.add(lamp);FM(new THREE.ConeGeometry(.85,.8,12),PLAIN(0xe2384a),l,[0,11.15,0],null,.003);
   const beam=new THREE.Mesh(new THREE.ConeGeometry(1.6,14,16,1,true),new THREE.MeshBasicMaterial({color:0xfff2a0,transparent:true,opacity:.18,depthWrite:false,side:THREE.DoubleSide}));beam.rotation.z=PI/2;beam.position.set(7,0,0);const bp=G(l,[0,10.3,0]);bp.add(beam);
   VILLAGE.anim.push(t=>{bp.rotation.y=t*.9;beam.visible=U.uAmb.value.r<.75})}
 /* sailboats */for(let i=0;i<5;i++){const b=G(S,[s+12+(i%3)*9,0,P.z+(i<3?6:-6)+(i%2)*2]);const hull=G(b);FM(rbox(4,.7,1.5,.3,2),PLAIN([0xffffff,0x3a8ae0,0xe2384a,0x2fbf8a,0xffd23a][i]),hull,[0,.35,0],null,.006);FM(rbox(3.4,.08,1.2,.05,1),WOOD(0xc8935a),hull,[0,.72,0],null,.003);
   FM(CYL(.06,.07,5,8),WOOD(0x8a6a4a),hull,[.3,3.2,0],null,.003);const sail=new THREE.Mesh(shapeGeo([[0,0],[2.2,0],[0,4]]),new THREE.MeshToonMaterial({color:[0xfff6ea,0xffffff,0xfff0d8,0xffffff,0xfff6ea][i],gradientMap:grad,side:THREE.DoubleSide}));sail.position.set(.38,1,0);sail.rotation.y=PI/2*0;hull.add(sail);
   BEACH.boats.push({hull,ph:i*1.7})}
 VILLAGE.anim.push(t=>{BEACH.boats.forEach(b=>{b.hull.position.y=Math.sin(t*1.1+b.ph)*.12;b.hull.rotation.z=Math.sin(t*.9+b.ph)*.05;b.hull.rotation.x=Math.sin(t*.7+b.ph*1.3)*.04})})}
/* ---------- seagulls ---------- */
{const gm=PLAIN(0xffffff);for(let i=0;i<6;i++){const b=G(S);const body=FM(SPH(.18,8,6),gm,b,null,null,0);body.scale.set(1.6,.8,.8);const wl=G(b),wr=G(b);[wl,wr].forEach((w,k)=>{const m=FM(new THREE.BoxGeometry(.06,.02,.7),gm,w,[0,0,(k?-1:1)*.35],null,0)});
  BEACH.gulls.push({b,wl,wr,r:10+i*4,c:-40+i*22,h:7+i%3*2,ph:i})}
 VILLAGE.anim.push(t=>{if(pl.position.x<100)return;BEACH.gulls.forEach(q=>{const a=t*.25+q.ph,x=175+Math.cos(a)*q.r,z=q.c+Math.sin(a)*q.r;q.b.position.set(x,q.h+Math.sin(t+q.ph)*.6,z);q.b.rotation.y=-a;const f=Math.sin(t*6+q.ph)*.5;q.wl.rotation.x=f;q.wr.rotation.x=-f})})}
/* ---------- ice-cream kiosk on the beach ---------- */
{const g=G(S,[143,0,-8],[0,-PI/2,0]);W(2.4,.16,2,tm(0xd8d0c4,'stone'),g,0,.08,0,0,true,.7);W(2.1,1.05,1.6,tmap(stripeT('#7fd8ff','#fff6ea',8),[1,1]),g,0,.68,-.1,0,true);W(2.3,.1,.7,WOOD(0xc8935a),g,0,1.25,.62,0,false);
 [-1,1].forEach(s=>W(.1,2.4,.1,WOOD(0x8a5a3a),g,s*1.05,1.3,.9,0,false));const rf=new THREE.Mesh(new THREE.BoxGeometry(2.8,.14,2.4),new THREE.MeshToonMaterial({map:awningTex('#3aa8c8'),gradientMap:grad}));rf.position.set(0,2.55,0);g.add(rf);
 const sg=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.5),fsignMat('Glaces de la plage',{w:900,h:180,bg:'#3aa8c8'}));sg.position.set(0,2.95,.95);g.add(sg);colBox(143,-8,1.25,1.05);BEACH.kiosk=new V3(141.1,0,-8)}
/* ---------- sand castle (questions) & fishing (questions) ---------- */
const QSABLE=[['Le château ___ (être) magnifique — présent','est',['et','ai']],['Les vagues ___ (emporter) le sable — présent','emportent',['emporte','emportes']],['Le pluriel de « un château » ?','des châteaux',['des châteaus','des château']],
 ['Nous ___ (construire) une tour — futur','construirons',['construisons','construirions']],['Un synonyme de « bâtir » ?','construire',['détruire','dormir']],['« Ensablé » : quelle classe ?','adjectif',['nom','verbe']],
 ['Il faut que je ___ (faire) un donjon','fasse',['fais','ferai']],['Les tours que j’ai ___ (construire)','construites',['construit','construits']]];
const QPECHE=[['Le poisson ___ (nager) vite — présent','nage',['nages','nagent']],['Le féminin de « pêcheur » ?','pêcheuse',['pêcheresse','pêcheure']],['« Le pêcheur pêche une truite. » COD ?','une truite',['le pêcheur','pêche']],
 ['Homophones : il ___ pêché un poisson','a',['à','as']],['Le pluriel de « un bocal » ?','des bocaux',['des bocals','des bocales']],['Antonyme de « calme » (pour la mer) ?','agitée',['tranquille','plate']],
 ['Je ___ (aller) pêcher demain — futur','irai',['allerai','irais']],['« Le lac était calme. » : temps du verbe ?','imparfait',['passé simple','présent']]];
function castleBuild(){const x=pl.position.x+Math.sin(yaw)*1.4,z=pl.position.z+Math.cos(yaw)*1.4;if(BEACH.castle)S.remove(BEACH.castle.g);const g=G(S,[x,0,z]);BEACH.castle={g,n:0,x,z};
  const sand=tm(0xf0d29a,'sand');FM(CYL(.7,.8,.25,16),sand,g,[0,.12,0],null,.003);let k=0;const step=()=>{if(k>=4){toast('Ton château de sable est terminé !');return}const q=QSABLE[Math.floor(Math.random()*QSABLE.length)];
    askQ(q,'Château de sable · tour '+(k+1)+'/4 · +5 pts',()=>{const a=k/4*TAU;FM(CYL(.16,.2,.5,10),sand,g,[Math.cos(a)*.5,.5,Math.sin(a)*.5],null,.002);FM(new THREE.ConeGeometry(.2,.25,8),sand,g,[Math.cos(a)*.5,.87,Math.sin(a)*.5],null,.002);
      if(k===3){FM(CYL(.25,.3,.7,12),sand,g,[0,.6,0],null,.002);const f=new THREE.Mesh(new THREE.PlaneGeometry(.25,.16),PLAIN(0xe2384a));f.position.set(.13,1.2,0);g.add(f);FM(CYL(.01,.01,.4,4),PLAIN(0x6b4a34),g,[0,1.1,0],null,0)}
      addPts(5);popText('+5',new V3(x,1.2,z));k++;setTimeout(step,500)},()=>{k++;setTimeout(step,700)})};act={id:'assise',t:0,dur:2,fired:1};step()}
function fishGo(){const q=QPECHE[Math.floor(Math.random()*QPECHE.length)];act={id:'lancer',t:0,dur:1,fired:1};
  setTimeout(()=>askQ(q,'Pêche aux mots · un poisson mord !',()=>{const big=Math.random()<.3;addPts(big?12:6);popText(big?'+12':'+6',pl.position.clone().setY(2));if(typeof bagAdd==='function'&&typeof bagCount==='function'&&bagCount()<SV.bagCap)bagAdd(big?'Grosse truite':'Poisson');
    toast(big?'Une grosse truite ! Elle va dans ton sac.':'Un joli poisson ! Il va dans ton sac.')},()=>toast('Le poisson s’est échappé…')),900)}
CTXP.push(()=>{if(AREA!=='out'||FRIDE.on)return [];const x=pl.position.x,z=pl.position.z;if(x<130)return [];const out=[];
  if(Math.hypot(x-BEACH.kiosk.x,z-BEACH.kiosk.z)<2.4)out.push({label:'Acheter · Glaces de la plage',prio:6,fn:()=>snackMenu('Glaces de la plage',['glace','soda','jus'])});
  for(const t of BEACH.towels)if(Math.hypot(x-t.x,z-t.z)<1.6){out.push({label:'S’allonger sur la serviette',prio:6,fn:()=>seatBegin('flie',()=>new V3(t.x,.12,t.z),()=>PI/2,{x:t.x-1.2,y:0,z:t.z},null,{cp:.6,cd:4})});break}
  const P=BEACH.pier;if(Math.abs(z-P.z)<P.w/2+.2&&x>P.x1-6)out.push({label:'Pêcher (question)',prio:7,fn:fishGo});
  if(x>142&&x<BEACH.shore(z)-1&&Math.abs(z-P.z)>4&&!(typeof VB!=='undefined'&&Math.abs(x-VB.x)<VB.hx+3&&Math.abs(z-VB.z)<VB.hl+3))out.push({label:'Construire un château de sable',prio:4,fn:castleBuild});
  if(x>BEACH.shore(z)+.5&&Math.random()<.02){const v=pl.position;PA.burst(v.x,.3,v.z,6,1,{c:0xdff6ff,s:.06,life:.4,h:4})}
  return out});
