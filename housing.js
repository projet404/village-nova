'use strict';
/* ===== interiors: floors, stairs, rooms with doors; free visits; buy to decorate ===== */
/* parts: [level, axis, c, a0, a1, [door centres]]  axis 'x' = wall running along x at z=c */
const PLANS={
 cabane:{w:7,d:6,fl:1,fc:0xc8935a,wc:[0xf4e6c8],parts:[[0,'z',1.4,-3,3,[-1.2]]]},
 arbre:{w:6,d:6,fl:1,fc:0xa8733a,wc:[0xe8f0d0],parts:[]},
 maison:{w:9,d:8,fl:2,fc:0xc8935a,wc:[0xfff3e0,0xe8eeff],st:{x:-3.75,zb:3.1,zt:-1.5,w:1.3},parts:[[0,'z',1.4,-4,4,[1.6]],[1,'x',0,-3,4.5,[0]],[1,'z',1.2,-4,0,[-2]]]},
 chalet:{w:10,d:8,fl:2,fc:0xa8733a,wc:[0xf4e6c8,0xfff0e0],st:{x:4.25,zb:3.1,zt:-1.5,w:1.3},parts:[[0,'z',-1.5,-4,4,[-1.6]],[1,'x',0,-5,3.5,[-3,1.2]],[1,'z',-1,-4,0,[-2]]]},
 grande:{w:12,d:10,fl:2,fc:0x9a6a4a,wc:[0xe8f0ff,0xfff3e0],st:{x:-5.3,zb:4,zt:-.7,w:1.3},parts:[[0,'x',-1,-4.6,1.5,[-2.5]],[0,'z',1.5,-5,5,[2.5,-3]],[0,'x',-1,1.5,6,[3.8]],[1,'x',0,-4.6,6,[-2,3]],[1,'z',1.8,-5,0,[-2.5]],[1,'z',1.8,0,5,[2.5]]]},
 moulin:{w:8,d:8,fl:2,fc:0xb8a088,wc:[0xfff2d8,0xf4ecd8],st:{x:3.25,zb:3.1,zt:-1.5,w:1.3},parts:[[0,'x',-1.6,-4,2.5,[-1]],[1,'z',0,-4,4,[1.2]]]},
 /* AK : tour du mage ronde, 4 étages (escaliers en alternance gauche/droite) */
 tour:{w:10,d:10,fl:4,round:1,fc:0x5a4a7a,wc:[0x8a7ab8,0x6a5aa6,0x7a6ab0,0x5a4a96],sts:[{x:-2.6,zb:2.2,zt:-2.2,w:1.2},{x:2.6,zb:2.2,zt:-2.2,w:1.2},{x:-2.6,zb:2.2,zt:-2.2,w:1.2}],parts:[]},
 ferme:{w:13,d:9,fl:1,fc:0xb89a6a,wc:[0xf4e6c8],parts:[[0,'z',-2.5,-4.5,4.5,[2]],[0,'z',2.5,-4.5,4.5,[2]]]},
 palace:{w:18,d:14,fl:2,H:3.6,fc:0xe8dccb,wc:[0xfff6e0,0xf8eef8],st:{x:0,zb:4.6,zt:-.6,w:2.4},parts:[[0,'z',-4.5,-7,7,[3,-4]],[0,'z',4.5,-7,7,[3,-4]],[0,'x',-1.5,-9,-4.5,[-6.8]],[0,'x',-1.5,4.5,9,[6.8]],[1,'z',-3,-7,7,[-4,3.5]],[1,'z',3,-7,7,[-4,3.5]],[1,'x',1,-9,-3,[-6]],[1,'x',1,3,9,[6]]]},
};
SV.houses=SV.houses||{};SV.inv=SV.inv||{};SV.own.H=SV.own.H||[];save();
/* maisons partagées entre joueurs (reseau.js remplit HREM depuis Firebase monde/maisons/h_<type> = {u,n,it,pl}) :
   une maison achetée par un autre joueur (et pas par moi) se visite avec SES meubles et SON plan, ne peut pas être achetée */
const HREM={};
const hOther=t=>{const o=HREM[t];return o&&o.u&&o.u!==(typeof NET!=='undefined'&&NET.uid)&&!SV.own.H.includes(t)?o:null};
function hData(t){const o=hOther(t);if(!o)return SV.houses[t];if(!o._d){let it=[],p=null;try{it=JSON.parse(o.it||'[]')||[]}catch(e){}try{p=o.pl?JSON.parse(o.pl):null}catch(e){}if(p)p.parts=p.parts||[];o._d={items:it,plan:p}}return o._d}
const ownsHouse=t=>SV.own.H.includes(t)||(CHEAT()&&!hOther(t));
function refreshSigns(){VILLAGE.houses.forEach(h=>{if(h.lot!=null&&typeof lotSign==='function'&&typeof LOTS!=='undefined'&&LOTS.list[h.lot]){lotSign(LOTS.list[h.lot]);return}const ot=hOther(h.type);if(ot&&!ownsHouse(h.type)){h.sign.material.map=signTex('Chez '+ot.n,'#eef4ff','#3346c8');h.sign.material.needsUpdate=true;return}const own=ownsHouse(h.type);h.sign.material.map=signTex(own?'Chez '+CHN():`À vendre · ${h.price} pts`,own?'#e8ffe8':'#fff6ea',own?'#2f9a5a':'#e2384a');h.sign.material.needsUpdate=true})}
refreshSigns();
function wallMat(c,tex){return new THREE.MeshToonMaterial({color:c,gradientMap:grad,map:TEX[tex],transparent:true,opacity:1})}
/* numéro de pièce identique sur tous les appareils (les maisons des terrains sont créées dans un ordre qui varie) */
function hRid(h){if(h.rid==null){const k=VILLAGE.houses.filter(q=>q.lot==null).indexOf(h);h.rid=h.lot!=null?200+h.lot:k>=0?k:400+h.id}return h.rid}
/* AK : couleur d'un objet posé (couleur principale de l'objet remplacée) ; c=null → couleurs d'origine */
function furnColor(it,c){const g=it.g;if(!g)return;if(it.orig){it.orig.forEach(([m,mt])=>m.material=mt);it.orig=null}it.c=c==null?undefined:c;if(c==null)return;
  const hexOf=m=>m.color?m.color.getHex():m.uniforms&&m.uniforms.uCol?m.uniforms.uCol.value.getHex():null,W={};
  g.traverse(o=>{if(!o.isMesh||o.userData.ol||!o.material||o.material.isMeshBasicMaterial)return;const x=hexOf(o.material);if(x==null)return;if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();const r=o.geometry.boundingSphere.radius*Math.max(o.scale.x,o.scale.y,o.scale.z);W[x]=(W[x]||0)+r*r});
  const top=Object.keys(W).sort((a,b)=>W[b]-W[a])[0];if(top==null)return;it.orig=[];
  g.traverse(o=>{if(!o.isMesh||o.userData.ol||!o.material||o.material.isMeshBasicMaterial||hexOf(o.material)!==+top)return;const om=o.material;it.orig.push([o,om]);const m=om.clone();if(m.color)m.color.setHex(c);if(m.uniforms&&m.uniforms.uCol){/* garder les réglages partagés (lumière, brume, temps) */m.uniforms=Object.assign({},om.uniforms,{uCol:{value:new THREE.Color(c)},uCol2:{value:new THREE.Color(c)}})}o.material=m})}
/* ===== AS9 : sortes d'escaliers (s.k) et sens de montée (s.r) =====
   s.x, s.w, s.zb, s.zt = boîte au sol (comme avant : tout le reste du code — trous des planchers, plan dessiné — s'en sert).
   s.r : 0 = monte vers le fond (-z, comme avant), 1 = vers +x, 2 = vers +z, 3 = vers -x. Dans le repère de l'escalier : a = 0 (bas) → A (haut), b = côté.
   s.k : droit (défaut), large, maj (majestueux), meunier (échelle de meunier), coli (colimaçon), demi (demi-palier, en U), angle (quart tournant, en L). */
const STK={droit:['Escalier droit',1.3,0],large:['Escalier large',2.2,0],maj:['Escalier majestueux',2.8,0],meunier:['Échelle de meunier',.85,1.9],coli:['Petit colimaçon',2.3,2.3],demi:['Escalier à demi-palier',2.6,3.6],angle:['Escalier d’angle',2.8,2.8],/* v200 (AS9) : on ajoute à la fin */coli2:['Colimaçon moyen',2.9,2.9],coli3:['Grand colimaçon',3.6,3.6],royal:['Grand escalier royal',3.2,0],/* BK5 (v223) : mêmes, deux fois moins larges */royal2:['Escalier royal (moitié moins large)',1.6,0],maj2:['Escalier majestueux (moitié moins large)',1.4,0]};
function stF(s){const r=(s.r|0)&3,cx=s.x,cz=(s.zb+s.zt)/2,ex=s.w,ez=s.zb-s.zt,A=r%2?ex:ez,B=r%2?ez:ex,D=[[0,-1],[1,0],[0,1],[-1,0]][r];
  return {r,cx,cz,A,B,D,th:Math.atan2(-D[0],-D[1]),loc:(x,z)=>{const dx=x-cx,dz=z-cz;return [dx*D[0]+dz*D[1]+A/2,dx*-D[1]+dz*D[0]]}}}
/* hauteur (0 → 1) d'un point de l'escalier, ou null si on n'est pas dessus */
function stAt(s,lx,lz){const F=stF(s),[a,b]=F.loc(lx,lz),A=F.A,B=F.B,k=s.k||'droit';if(a<0||a>A+.05||Math.abs(b)>B/2)return null;
  if(/^coli/.test(k)){const R0=B/2,xl=b,zl=A/2-a,rr=Math.hypot(xl,zl),an=(Math.atan2(xl,zl)+TAU)%TAU;
    /* v200 (AS9) : palier du haut = le quart avant-gauche (sauf les dernières marches), coins compris : on ne tombe plus en sortant *//* v202 (AS9) : le palier commence là où était la dernière marche */if(xl<=0&&zl>=0&&(an>=TAU*.775||rr>R0))return 1;
    if(rr>R0+.02||rr<.14)return null;return Math.min(1,an/(TAU*.82))}
  if(k==='demi'){const wl=B/2,L=A-wl;if(a>=L)return .5;return b>=0?.5*a/L:.5+.5*(L-a)/L}
  if(k==='angle'){const wl=Math.min(1.2,B*.43),L=A-wl,bb=B/2-wl;if(a>=L&&b>=bb)return .5;if(b>=bb)return .5*a/L;if(a>=L)return .5+.5*(bb-b)/(B-wl);return null}
  return clamp(a/A,0,1)}
/* le point est-il dans le trou du plancher du dessus ? */
function stHole(s,lx,lz){const F=stF(s),[a,b]=F.loc(lx,lz);if(a<=0||a>=F.A||Math.abs(b)>=F.B/2)return false;if(s.k==='angle'){const wl=Math.min(1.2,F.B*.43);if(a<F.A-wl&&b<F.B/2-wl)return false}return true}
/* BD4 (v215) : palier du haut (s.pl mètres, escaliers droits posés depuis la v215) : les marches s'arrêtent avant, le bout du haut est du plancher normal,
   on en sort sur le côté même si l'escalier touche un mur. stEff = partie avec les marches (trou du plancher, marches, hauteur). */
function stEff(s){if(!s||!(s.pl>0))return s;const r=(s.r|0)&3,pl=s.pl,o=Object.assign({},s);delete o.pl;
  if(r===0)o.zt=s.zt+pl;else if(r===2)o.zb=s.zb-pl;else if(r===1){o.x=s.x-pl/2;o.w=s.w-pl}else{o.x=s.x+pl/2;o.w=s.w-pl}return o}
/* BD2 (v215) : rectangle moins plusieurs trous d'escaliers → liste de rectangles [x0,x1,z0,z1] */
function rectsMinus(x0,x1,z0,z1,H_){const xs=[x0,x1],zs=[z0,z1];H_.forEach(h=>{[h.x-h.w/2,h.x+h.w/2].forEach(v=>{if(v>x0&&v<x1)xs.push(v)});[h.zt,h.zb].forEach(v=>{if(v>z0&&v<z1)zs.push(v)})});
  const sx=[...new Set(xs)].sort((a,b)=>a-b),sz=[...new Set(zs)].sort((a,b)=>a-b),out=[];
  for(let j=0;j<sz.length-1;j++){const zc=(sz[j]+sz[j+1])/2;let a=null;for(let i=0;i<sx.length-1;i++){const xc=(sx[i]+sx[i+1])/2,hole=H_.some(h=>xc>h.x-h.w/2&&xc<h.x+h.w/2&&zc>h.zt&&zc<h.zb);
    if(!hole){if(a==null)a=sx[i]}else if(a!=null){out.push([a,sx[i],sz[j],sz[j+1]]);a=null}}if(a!=null)out.push([a,sx[sx.length-1],sz[j],sz[j+1]])}return out}
function stBuild(R,st,k,Ld,Lu,fm){const H=R.H,base=R.base,area=R.area,F=stF(st),A=F.A,B=F.B,kind=({royal2:'royal',maj2:'maj'})[st.k]||st.k||'droit'/* BK5 : même dessin que le grand */,th=F.th,c=Math.cos(th),sn=Math.sin(th);
  const gd=G(Ld,[F.cx,k*H,F.cz],[0,th,0]),gu=G(Lu,[F.cx,k*H,F.cz],[0,th,0]);
  /* boîte de collision dans le repère de l'escalier (x = côté b, z = A/2 - a) → boîte du monde */
  const cb=(x0,x1,z0,z1,lv)=>{const P_=[[x0,z0],[x1,z0],[x0,z1],[x1,z1]].map(([x,z])=>[F.cx+x*c+z*sn,F.cz-x*sn+z*c]);const X=P_.map(p=>p[0]),Z=P_.map(p=>p[1]);
    const a0=Math.min(...X),a1=Math.max(...X),b0=Math.min(...Z),b1=Math.max(...Z);colBox(base.x+(a0+a1)/2,base.z+(b0+b1)/2,Math.max(.05,(a1-a0)/2),Math.max(.05,(b1-b0)/2),0,area,lv)};
  /* un côté (x local) est-il contre un mur extérieur ? */
  const nearWall=x=>{const wx=F.cx+x*c,wz=F.cz-x*sn;return Math.abs(Math.abs(wx)-R.w/2)<.35&&Math.abs(x*sn)<.01||Math.abs(Math.abs(wz)-R.d/2)<.35&&Math.abs(x*c)<.01};
  const lux=kind==='maj'||kind==='coli3'||kind==='royal',n=Math.round(H/.2),mk=lux?[PLAIN(kind==='royal'?0xf2f0f6:0xf4f0ea),SHINY(0xd9a441)]:[WOOD(0x8a5a3a),WOOD(0x6b4a34)],POST=lux?SHINY(0xd9a441):PLAIN(0xffffff);
  const flight=(x,w,z0,z1,y0,y1,m,open)=>{/* volée droite qui monte de z0 (bas) vers z1 (haut), le long de -z si z1<z0 */const N=Math.max(1,Math.round((y1-y0)/(H/n))),run=(z0-z1)/N;
    for(let i=0;i<N;i++){const hh=(i+1)*(y1-y0)/N,zc=z0-(i+.5)*run;if(open){FM(rbox(w,.05,Math.abs(run)+.04,.01,1),mk[0],gd,[x,y0+hh-.025,zc],null,0)}else{const q=new THREE.Mesh(rbox(w,y0+hh,Math.abs(run)+.01,.015,1),m);q.position.set(x,(y0+hh)/2,zc);q.castShadow=q.receiveShadow=true;gd.add(q);
      FM(new THREE.BoxGeometry(w+.04,.04,Math.abs(run)*.4),mk[1],gd,[x,y0+hh+.01,z0-(i+.2)*run],null,0)}}};
  const rail=(x,z0,z1,y0,y1,L)=>{/* main courante inclinée + barreaux */const Lz=Math.abs(z1-z0);if(kind!=='royal')for(let t=0;t<=1.001;t+=Math.min(1,.45/Math.max(.1,Lz)))FM(CYL(.025,.025,.95,6),POST,L,[x,y0+(y1-y0)*t+.47,z0+(z1-z0)*t],null,0);
    FM(new THREE.TubeGeometry(new THREE.LineCurve3(new V3(x,y0+.95,z0),new V3(x,y1+.95,z1)),4,.04,6),mk[1],L,null,null,0)};
  const guard=(x0,z0,x1,z1)=>{/* garde-corps du plancher du dessus (autour du trou) */const L_=Math.hypot(x1-x0,z1-z0);for(let t=0;t<=1.001;t+=Math.min(1,.4/Math.max(.1,L_)))FM(CYL(.025,.025,.95,6),POST,gu,[x0+(x1-x0)*t,H+.47,z0+(z1-z0)*t],null,0);
    const m=FM(rbox(Math.abs(x1-x0)+.08,.06,Math.abs(z1-z0)+.08,.02,1),mk[1],gu,[(x0+x1)/2,H+.95,(z0+z1)/2],null,0);cb(Math.min(x0,x1)-.06,Math.max(x0,x1)+.06,Math.min(z0,z1)-.06,Math.max(z0,z1)+.06,k+1)};
  const hA=A/2,hB=B/2;
  if(/^coli/.test(kind)){const R0=hB,N=Math.round(n*1.1),TT=TAU*.82,pr=R0>1.5?.16:.12;FM(CYL(pr,pr,H+.95,14),mk[1],gd,[0,(H+.95)/2,0],null,0);cb(-pr-.02,pr+.02,-pr-.02,pr+.02,k);cb(-pr-.02,pr+.02,-pr-.02,pr+.02,k+1);
    /* v202 (AS9) : la dernière marche n'est plus dessinée (le palier la remplace : elle dépassait sur le palier) */const S=TT*(1-1/N);for(let i=0;i<N;i++){const an=(i+.5)/N*TT,y=(i+1)*H/N,wd=TT*R0/N*1.15;const t=G(gd,[0,y,0],[0,an,0]);if(i<N-1)FM(rbox(wd,.06,R0-.1,.01,1),mk[0],t,[0,-.03,(R0-.1)/2+.1],null,0);
      /* v200 (AS9) : un barreau posé sur CHAQUE marche, jusqu'à la main courante (avant : barreaux qui flottaient entre les marches) */const yr=(i+.5)/N*H+.95;if(i<N-1)FM(CYL(.022,.022,yr-y,5),POST,gd,[Math.sin(an)*(R0-.06),(y+yr)/2,Math.cos(an)*(R0-.06)],null,0)}
    /* palier du haut : le quart avant-gauche moins les dernières marches (même forme que stAt) */{const P_=a=>[Math.sin(a)*R0,-Math.cos(a)*R0],sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(...P_(S));for(let i=1;i<=8;i++)sh.lineTo(...P_(S-(S-TAU*.75)*i/8));sh.lineTo(-hB,-hA);sh.lineTo(0,-hA);sh.lineTo(0,0);
      const ge=new THREE.ExtrudeGeometry(sh,{depth:.08,bevelEnabled:false});ge.rotateX(-PI/2);const m=new THREE.Mesh(ge,mk[0]);m.position.y=H-.08;m.receiveShadow=true;gd.add(m)}
    /* main courante : hélice puis tour du palier, bien appuyée sur les barreaux */{const pts=[];/* v202 (AS9) : plus de bout de rampe autour du palier : elle s'arrête au haut des marches */for(let i=0;i<=30;i++){const an=i/30*S;pts.push(new V3(Math.sin(an)*(R0-.06),an/TT*H+.95,Math.cos(an)*(R0-.06)))}FM(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),60,.035,6),mk[1],gd,null,null,0)}
    /* v200 (AS9) : plus de grande planche au départ ; seulement une petite barrière EN HAUT, au bord du palier (on ne saute pas du haut sur la 1re marche) */
    /* v201 (AS9) : plus rien de visible au départ ; seulement un mur invisible au bord du palier, à l'étage du dessus */cb(-.05,.05,pr,R0,k+1);
    /* v201 (AS9) : rampe solide : anneau de petits murs invisibles le long de la rampe ; ouvert en bas devant (entrée) et en haut sur le palier (sortie) */
    {const M=Math.max(16,Math.round(R0*12));for(let i=0;i<M;i++){const am=(i+.5)/M*TAU,f=am/TAU,len=2*(R0+.03)*Math.sin(PI/M)+.03,x=Math.sin(am)*(R0+.03),z=Math.cos(am)*(R0+.03),wx=F.cx+x*c+z*sn,wz=F.cz-x*sn+z*c;
      /* v202 (AS9) : rampe solide dès la 1re marche (on entre par l'avant-gauche, sous le palier) */if(f>.015&&f<.86)colBox(base.x+wx,base.z+wz,len/2,.05,th+am,area,k);if(f<.75)colBox(base.x+wx,base.z+wz,len/2,.05,th+am,area,k+1)}}
    guard(-hB,-hA,hB,-hA);guard(hB,-hA,hB,hA);guard(0,hA,hB,hA);guard(-hB,-hA,-hB,0);return}
  if(kind==='demi'){const wl=hB,L=A-wl,z0=hA,zl=hA-L;flight(hB/2,hB-.05,z0,zl,0,H/2,mk[0]);const pd=new THREE.Mesh(rbox(B,H/2,wl,.015,1),mk[0]);pd.position.set(0,H/4,zl-wl/2);gd.add(pd);
    /* 2e volée : revient vers l'avant */{const N=Math.round(n/2),run=L/N;for(let i=0;i<N;i++){const hh=H/2+(i+1)*H/2/N,zc=zl+(i+.5)*run;const q=new THREE.Mesh(rbox(hB-.05,hh,run+.01,.015,1),mk[0]);q.position.set(-hB/2,hh/2,zc);gd.add(q);FM(new THREE.BoxGeometry(hB,.04,run*.4),mk[1],gd,[-hB/2,hh+.01,zl+(i+.8)*run],null,0)}}
    FM(rbox(.1,H,L,.01,1),mk[1],gd,[0,H/2,zl+L/2],null,0);cb(-.06,.06,zl,z0,k);cb(-.06,.06,zl,z0,k+1);
    [hB,-hB].forEach(x=>{if(!nearWall(x))rail(x,x>0?z0:zl,x>0?zl:z0,x>0?0:H/2,x>0?H/2:H,gd);cb(x-.05,x+.05,-hA,hA,k)});cb(-hB,hB,-hA-.05,-hA+.05,k);
    guard(0,hA,hB,hA);guard(-hB,-hA,hB,-hA);[hB,-hB].forEach(x=>{if(!nearWall(x))guard(x,-hA,x,hA)});return}
  if(kind==='angle'){const wl=Math.min(1.2,B*.43),L=A-wl,bb=hB-wl,xr=hB-wl/2;flight(xr,wl-.05,hA,hA-L,0,H/2,mk[0]);const pd=new THREE.Mesh(rbox(wl,H/2,wl,.015,1),mk[0]);pd.position.set(xr,H/4,-hA+wl/2);gd.add(pd);
    {const N=Math.round(n/2),run=(B-wl)/N;for(let i=0;i<N;i++){const hh=H/2+(i+1)*H/2/N,xc=bb-(i+.5)*run;const q=new THREE.Mesh(rbox(run+.01,hh,wl-.05,.015,1),mk[0]);q.position.set(xc,hh/2,-hA+wl/2);gd.add(q);FM(new THREE.BoxGeometry(run*.4,.04,wl),mk[1],gd,[bb-(i+.2)*run,hh+.01,-hA+wl/2],null,0)}}
    /* plancher du dessus au-dessus du coin intérieur */{const m=new THREE.Mesh(tbox(B-wl,.22,A-wl,1),fm);m.position.set(-wl/2,H-.11,wl/2);m.receiveShadow=true;gu.add(m)}
    cb(bb-.05,bb+.05,-hA+wl,hA,k);cb(-hB,bb,-hA+wl-.05,-hA+wl+.05,k);if(!nearWall(hB))rail(hB,hA,-hA+wl,0,H/2,gd);cb(hB-.05,hB+.05,-hA,hA,k);
    guard(bb,hA,hB,hA);guard(bb,-hA+wl,bb,hA);guard(-hB,-hA+wl,bb,-hA+wl);guard(-hB+.6,-hA,hB,-hA);if(!nearWall(hB))guard(hB,-hA,hB,hA);return}
  /* droit, large, majestueux, meunier : une volée */
  const op=kind==='meunier';flight(0,B,hA,-hA,0,H,mk[0],op);
  if(kind==='maj'){/* tapis rouge + 3 marches du bas plus larges */const run=A/n;for(let i=0;i<3;i++){const hh=(i+1)*H/n;FM(rbox(B+.6-i*.2,hh,run+.01,.015,1),mk[0],gd,[0,hh/2,hA-(i+.5)*run],null,0)}
    FM(new THREE.TubeGeometry(new THREE.LineCurve3(new V3(0,.04,hA),new V3(0,H+.04,-hA)),2,.01,2),PLAIN(0xc8243a),gd,null,null,0);for(let i=0;i<n;i++)FM(new THREE.BoxGeometry(B*.55,.012,A/n),PLAIN(0xc8243a),gd,[0,(i+1)*H/n+.03,hA-(i+.5)*A/n],null,0)}
  if(kind==='royal'){/* v200 (AS9) : marbre, 3 marches du bas arrondies et plus larges, tapis bleu nuit bordé d'or, balustres en vase, piliers à boules dorées */const run=A/n;
    for(let i=0;i<3;i++){const hh=(i+1)*H/n,zc=hA-(i+.5)*run,ex=sd=>nearWall(sd*hB)?0:.45-i*.15,x0=-hB-ex(-1),x1=hB+ex(1);FM(rbox(x1-x0,hh,run+.01,.015,1),mk[0],gd,[(x0+x1)/2,hh/2,zc],null,0);[-1,1].forEach(sd=>{if(ex(sd)>0)FM(CYL(run/2+.005,run/2+.005,hh,16),mk[0],gd,[sd>0?x1:x0,hh/2,zc],null,0)})}
    for(let i=0;i<n;i++){const y=(i+1)*H/n+.03,zc=hA-(i+.5)*A/n;FM(new THREE.BoxGeometry(B*.6,.012,A/n),PLAIN(0x22306e),gd,[0,y,zc],null,0);[-1,1].forEach(sd=>FM(new THREE.BoxGeometry(.05,.014,A/n),SHINY(0xd9a441),gd,[sd*B*.3,y+.002,zc],null,0))}
    const vase=lathe([[0,0],[.05,0],[.05,.05],[.025,.1],[.03,.3],[.065,.5],[.03,.68],[.025,.8],[.05,.85],[0,.86]],0,TAU,8);
    [-hB,hB].forEach(x=>{if(nearWall(x))return;for(let i=0;i<n;i+=1){const y=(i+1)*H/n,zc=hA-(i+.5)*A/n;FM(vase,PLAIN(0xffffff),gd,[x,y,zc],null,0)}
      [[hA+.05,0],[-hA,H]].forEach(([z,y])=>{FM(rbox(.24,1.15,.24,.04,1),PLAIN(0xffffff),gd,[x,y+.58,z],null,0);FM(SPH(.12,14,10),SHINY(0xd9a441),gd,[x,y+1.27,z],null,0)})})}
  if(op){[-hB,hB].forEach(x=>{FM(new THREE.TubeGeometry(new THREE.LineCurve3(new V3(x,0,hA),new V3(x,H,-hA)),2,.04,6),mk[1],gd,null,null,0)})}
  [-hB,hB].forEach(x=>{if(op||!nearWall(x))rail(x,hA,-hA,0,H,gd);cb(x-.05,x+.05,-hA,hA,k);if(op||!nearWall(x))guard(x,-hA,x,hA)});cb(-hB,hB,-hA-.1,-hA,k);guard(-hB,hA,hB,hA)}
function buildRoom(h){if(h.room)return h.room;hRid(h);
  const P=PLANS[h.type],H=P.H||3.2,w=P.w,d=P.d,rr=P.round?w/2:0,area='room'+h.rid,base=new V3(2000+h.rid*40,0,2000);
  const g=G(S,[base.x,0,base.z]),L0=G(g),L1=G(g);L1.visible=false;const LL=[L0,L1];for(let k=2;k<(P.fl||1);k++){const Lk=G(g);Lk.visible=false;LL.push(Lk)}const walls=[];const R={g,L:LL,base,w,d,H,area,walls,items:[],P,fl:P.fl,round:rr,doors:[],spawn:new V3(base.x,0,base.z+d/2-1.3),door:new V3(base.x,0,base.z+d/2-.4)};
  /* AK : sol et murs de chaque étage (couleur + texture choisies dans les travaux) */
  const lvFloor=lv=>tm(P.fcs&&P.fcs[lv]!=null?P.fcs[lv]:lv?new THREE.Color(P.fc).offsetHSL(0,0,.08).getHex():P.fc,(P.fts&&P.fts[lv])||'planks');
  const fl0=new THREE.Mesh(rr?wuv(new THREE.CylinderGeometry(rr,rr,.2,40),1):tbox(w,.2,d,1),lvFloor(0));fl0.position.y=-.1;fl0.receiveShadow=true;L0.add(fl0);
  const pap=['plaster','stripes','dotsw'];const wmat=lv=>wallMat(P.wc[lv]!=null?P.wc[lv]:P.wc[0],(P.wts&&P.wts[lv])||pap[(h.rid+lv)%3]);
  const seg=(lv,axis,c,a0,a1,y0,hh,mat,outer,nocol)=>{if(a1-a0<.05)return null;const L_=a1-a0,m=new THREE.Mesh(tbox(axis==='x'?L_:.18,hh,axis==='x'?.18:L_,1.2),mat.clone());
    m.position.set(axis==='x'?(a0+a1)/2:c,y0+hh/2,axis==='x'?c:(a0+a1)/2);m.receiveShadow=true;m.castShadow=true;R.L[lv].add(m);
    if(!nocol)colBox(base.x+m.position.x,base.z+m.position.z,axis==='x'?L_/2:.1,axis==='x'?.1:L_/2,0,area,lv);
    const bb=new THREE.Mesh(new THREE.BoxGeometry(axis==='x'?L_:.22,.14,axis==='x'?.22:L_),new THREE.MeshToonMaterial({color:0xffffff,gradientMap:grad,transparent:true}));bb.position.set(m.position.x,y0+.07,m.position.z);R.L[lv].add(bb);
    const e={meshes:[m,bb],axis,c,a0,a1,lv,outer};walls.push(e);return e};
  /* AK : murs arrêtés 4 cm sous le plancher de l'étage (avant : même hauteur que le dessus du plancher → on voyait le haut des murs du dessous) */
  const WH=H-.04;
  const wallLine=(lv,axis,c,a0,a1,doors,mat,outer,doorW=1.1)=>{/* AS1 : chaque mur a sa clé (plan.wz) pour avoir sa propre couleur/texture */const key=lv+'|'+axis+'|'+(+c).toFixed(2)+'|'+(+a0).toFixed(2)+'|'+(+a1).toFixed(2),wz=P.wzs&&P.wzs[key],n0=walls.length;if(wz)mat=wallMat(wz[0],wz[1]);const y0=lv*H;let s=a0;const ds=(doors||[]).slice().sort((a,b)=>a-b);let last=null;
    ds.forEach(dc=>{last=seg(lv,axis,c,s,dc-doorW/2,y0,WH,mat,outer);seg(lv,axis,c,dc-doorW/2,dc+doorW/2,y0+2.25,WH-2.25,mat,outer,true);if(!outer||lv>0)doorLeaf(lv,axis,c,dc,doorW,y0);s=dc+doorW/2});last=seg(lv,axis,c,s,a1,y0,WH,mat,outer);for(let k=n0;k<walls.length;k++)walls[k].key=key};
  const doorLeaf=(lv,axis,c,dc,dw,y0)=>{const dg=G(R.L[lv],[axis==='x'?dc:c,y0,axis==='x'?c:dc],[0,axis==='x'?0:PI/2,0]);
    [-1,1].forEach(s=>FM(rbox(.1,2.3,.24,.02,1),PLAIN(0xffffff),dg,[s*(dw/2+.05),1.15,0],null,0));FM(rbox(dw+.3,.12,.24,.02,1),PLAIN(0xffffff),dg,[0,2.3,0],null,0);
    const leaf=G(dg,[-dw/2,0,.08],[0,-1.4,0]);/* AU2 : le battant recouvre tout le trou (il passe un peu derrière le cadre), plus de jour au-dessus ni côté poignée */FM(rbox(dw+.07,2.28,.05,.02,1),WOOD(0xc8935a),leaf,[dw/2+.01,1.14,0],null,0);FM(SPH(.035,8,6),SHINY(0xd9a441),leaf,[dw-.12,1.05,.05],null,0);
    const e=walls[walls.length-1];if(e)dg.traverse(o=>{if(o.isMesh&&!o.userData.ol){o.material=o.material.clone();o.material.transparent=true;e.meshes.push(o)}});
    /* AK : porte qu'on peut fermer/ouvrir (maison2.js) */R.doors.push({leaf,lv,axis,c,dc,dw,col:null,open:true,a:-1.4})};
  /* AK : tour ronde : mur circulaire en segments (porte d'entrée au segment 0, devant) */
  if(rr){const N=20,sl=TAU*rr/N*1.05;for(let lv=0;lv<P.fl;lv++){const mat=wmat(lv),y0=lv*H;for(let i=0;i<N;i++){const a=i/N*TAU,nx=Math.sin(a),nz=Math.cos(a),cx=nx*rr,cz=nz*rr,dr=lv===0&&i===0;
      const mk=(yy,hh,col)=>{const m=new THREE.Mesh(tbox(sl,hh,.2,1.2),mat.clone());m.position.set(cx,yy+hh/2,cz);m.rotation.y=a;m.receiveShadow=true;R.L[lv].add(m);if(col){colBox(base.x+cx,base.z+cz,sl/2,.12,a,area,lv);COL[COL.length-1].ht=99}return m};
      const e={meshes:[dr?mk(y0+2.25,WH-2.25,false):mk(y0,WH,true)],axis:'r',nx,nz,cx,cz,c:0,a0:0,a1:0,lv,outer:true,front:dr};walls.push(e);
      if(!dr&&(i%5===2||i%5===4)&&i!==N/2){const wg=G(R.L[lv],[nx*(rr-.12),y0+1.75,nz*(rr-.12)],[0,a+PI,0]);FM(rbox(1,1.4,.08,.03,1),PLAIN(0xffffff),wg,null,null,0);const gl=new THREE.Mesh(new THREE.PlaneGeometry(.84,1.22),new THREE.MeshBasicMaterial({map:TEX.glass}));gl.position.z=.045;wg.add(gl);
        wg.traverse(m=>{if(m.isMesh&&!m.userData.ol){m.material=m.material.clone();m.material.transparent=true;e.meshes.push(m)}})}}}}
  for(let lv=0;lv<P.fl&&!rr;lv++){const mat=wmat(lv);
    wallLine(lv,'x',-d/2,-w/2,w/2,null,mat,true);wallLine(lv,'x',d/2,-w/2,w/2,lv===0?[0]:null,mat,true,1.3);wallLine(lv,'z',-w/2,-d/2,d/2,null,mat,true);wallLine(lv,'z',w/2,-d/2,d/2,null,mat,true);
    [[0,-d/2+.1,0],[-w/2+.1,0,PI/2],[w/2-.1,0,-PI/2]].forEach(([x,z,ry],k)=>{if(P.noWin&&P.noWin.includes(k))return;const n=k?Math.max(1,Math.floor(d/3.5)):Math.max(1,Math.floor(w/3.5));for(let i=0;i<n;i++){const o=(i-(n-1)/2)*(k?d:w)/n;
      const wg=G(R.L[lv],[k?x:o,lv*H+1.75,k?o:z],[0,ry,0]);FM(rbox(1.2,1.4,.08,.03,1),PLAIN(0xffffff),wg,null,null,0);const gl=new THREE.Mesh(new THREE.PlaneGeometry(1.02,1.22),new THREE.MeshBasicMaterial({map:TEX.glass}));gl.position.z=.045;wg.add(gl);
      FM(new THREE.BoxGeometry(1.04,.05,.05),PLAIN(0xffffff),wg,[0,0,.05],null,0);FM(new THREE.BoxGeometry(.05,1.22,.05),PLAIN(0xffffff),wg,[0,0,.05],null,0);
      const e=walls.find(q=>q.lv===lv&&q.outer&&(k?q.axis==='z'&&q.c===(k===1?-w/2:w/2):q.axis==='x'&&q.c===-d/2));if(e)wg.traverse(m=>{if(m.isMesh&&!m.userData.ol){m.material=m.material.clone();m.material.transparent=true;e.meshes.push(m)}})}})}
  P.parts.forEach(([lv,axis,c,a0,a1,doors])=>wallLine(lv,axis,c,a0,a1,doors,P.inC?wmat(lv):wallMat(0xffffff,'plaster'),false));
  /* front door (outside) */
  colBox(base.x,base.z+d/2,.75,.12,0,area,0);
  {const dg=G(L0,[0,0,d/2-.1]);FM(rbox(1.3,2.25,.12,.03,1),WOOD(0x6b4a34),dg,[0,1.12,0],null,0);FM(SPH(.05,8,6),SHINY(0xd9a441),dg,[.45,1.1,-.08],null,0);const e=walls.find(q=>q.lv===0&&q.outer&&(q.front||q.axis==='x'&&q.c===d/2));dg.traverse(m=>{if(m.isMesh&&!m.userData.ol){m.material=m.material.clone();m.material.transparent=true;e.meshes.push(m)}});
   FM(rbox(1.6,.02,1,.01,1),FAB(0xd23b4b),L0,[0,.012,d/2-.8],null,0)}
  /* upper floor + stairs */
  /* AK : un escalier par passage d'un étage à l'autre (R.sts[k] = de l'étage k à k+1) ; null = escalier enlevé (plancher plein) */
  R.sts=[];for(let k=0;k<(P.fl||1)-1;k++)R.sts.push(stEff((P.sts||[P.st])[k]||null));R.st=R.sts[0]||null;
  /* BD2 (v215) : escaliers en plus (plan.sx : {lv,…}) ; R.stL(k) = tous les escaliers qui montent de l'étage k */
  R.sx=(P.sx||[]).filter(q=>q&&q.lv>=0&&q.lv<(P.fl||1)-1).map(q=>Object.assign(stEff(q),{lv:q.lv}));R.stL=k=>[R.sts[k]].concat(R.sx.filter(q=>q.lv===k)).filter(Boolean);
  /* AS1 : sol d'une seule pièce (plan.fz : [étage,x0,x1,z0,z1,couleur,texture]) posé 1,2 cm au-dessus du plancher, sans couvrir le trou de l'escalier */
  if(!rr)(P.fzs||[]).forEach(([lv,x0,x1,z0,z1,c,t])=>{if(!R.L[lv])return;const mt=tm(c,t||'planks',{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
    const pc=(a0,a1,b0,b1)=>{if(a1-a0<.05||b1-b0<.05)return;const m=new THREE.Mesh(tbox(a1-a0,.02,b1-b0,1),mt);m.position.set((a0+a1)/2,lv*H+.012,(b0+b1)/2);m.receiveShadow=true;R.L[lv].add(m)};
    const HS=lv>0?R.stL(lv-1):[];if(!HS.length){pc(x0,x1,z0,z1);return}rectsMinus(x0,x1,z0,z1,HS).forEach(q=>pc(...q))});
  R.sts.forEach((st0,k)=>{const Lu=R.L[k+1],y0=k*H,fm=lvFloor(k+1),HS=R.stL(k);
    if(rr){const sh=new THREE.Shape();sh.absarc(0,0,rr,0,TAU,false);HS.forEach(st=>{const ho=new THREE.Path();ho.moveTo(st.x-st.w/2,-st.zb);ho.lineTo(st.x+st.w/2,-st.zb);ho.lineTo(st.x+st.w/2,-st.zt);ho.lineTo(st.x-st.w/2,-st.zt);ho.lineTo(st.x-st.w/2,-st.zb);sh.holes.push(ho)});
      const ge=new THREE.ExtrudeGeometry(sh,{depth:.22,bevelEnabled:false,curveSegments:40});ge.rotateX(-PI/2);const m=new THREE.Mesh(ge,fm);m.position.y=y0+H-.22;m.receiveShadow=true;Lu.add(m)}
    const slab=(x0,x1,z0,z1)=>{if(rr||x1-x0<.05||z1-z0<.05)return;const m=new THREE.Mesh(tbox(x1-x0,.22,z1-z0,1),fm);m.position.set((x0+x1)/2,y0+H-.11,(z0+z1)/2);m.receiveShadow=true;Lu.add(m)};
    if(!HS.length){slab(-w/2,w/2,-d/2,d/2);return}const Ld=R.L[k];rectsMinus(-w/2,w/2,-d/2,d/2,HS).forEach(q=>slab(...q));
    HS.forEach(st=>stBuild(R,st,k,Ld,Lu,fm))})
  /* BH1 (v222) : mur sous le palier du haut d'un escalier quand ce palier arrive contre un mur EN FACE (mur du tour ou mur intérieur de l'étage du dessus / de cet étage).
     Chaque escalier (donc chaque étage) est regardé à part. Bloc plein du sol jusque sous le plancher, couleur des murs de l'étage, et on ne passe plus dessous. */
  if(!rr){const FL=(P.fl||1)-1,all=[];(P.sts||[P.st]).forEach((s,k)=>{if(s&&k<FL)all.push([s,k])});(P.sx||[]).forEach(s=>{if(s&&s.lv>=0&&s.lv<FL)all.push([s,s.lv])});
    all.forEach(([s,k])=>{if(!(s.pl>0))return;const r=(s.r|0)&3,pl=s.pl,x0=s.x-s.w/2,x1=s.x+s.w/2;let L,e,ax;
      if(r===0){L=[x0,x1,s.zt,s.zt+pl];e=s.zt;ax='x'}else if(r===2){L=[x0,x1,s.zb-pl,s.zb];e=s.zb;ax='x'}else if(r===1){L=[x1-pl,x1,s.zt,s.zb];e=x1;ax='z'}else{L=[x0,x0+pl,s.zt,s.zb];e=x0;ax='z'}
      const outer=ax==='x'?Math.abs(Math.abs(e)-d/2)<.35:Math.abs(Math.abs(e)-w/2)<.35,lo=ax==='x'?L[0]:L[2],hi=ax==='x'?L[1]:L[3];
      const inner=(P.parts||[]).some(q=>(q[0]===k||q[0]===k+1)&&q[1]===ax&&Math.abs(q[2]-e)<.35&&Math.min(q[3],q[4])<hi-.1&&Math.max(q[3],q[4])>lo+.1);if(!outer&&!inner)return;
      const hy=H-.22,m=new THREE.Mesh(tbox(L[1]-L[0],hy,L[3]-L[2],1),wmat(k));m.position.set((L[0]+L[1])/2,k*H+hy/2,(L[2]+L[3])/2);m.receiveShadow=true;R.L[k].add(m);
      colBox(base.x+(L[0]+L[1])/2,base.z+(L[2]+L[3])/2,(L[1]-L[0])/2,(L[3]-L[2])/2,0,area,k)})}
  h.room=R;const hd=hData(h.type)||(SV.houses[h.type]={items:[]});(hd.items||(hd.items=[])).forEach(it=>{if(!FURN[it.id])return;const q=placeItem(R,it.id,it.x,it.z,it.r,it.lv||0,false);if(it.sz)try{itSize(q,it.sz,R)}catch(e){}if(it.c!=null)try{furnColor(q,it.c)}catch(e){}if(it.off&&typeof toggleLamp==='function')try{toggleLamp(q,true)}catch(e){}});return R}
function heightAt(R,x,z,y){const lx=x-R.base.x,lz=z-R.base.z,H=R.H,sts=R.sts||(R.st?[R.st]:[]),SL=sts.map((s,k)=>[s,k]).concat((R.sx||[]).map(s=>[s,s.lv]));
  for(let j=0;j<SL.length;j++){const [s,k]=SL[j];if(!s)continue;const q=stAt(s,lx,lz);if(q==null)continue;const n=Math.round(H/.2),ys=k*H+Math.min(H,Math.ceil(q*n-.15)*H/n);if(y>ys-.9&&y<(k+1)*H+.5){onStair=q>.02&&q<.98?1:0;return Math.max(0,ys)}}
  if(!SL.some(q=>q[0])||Math.abs(lx)>=R.w/2||Math.abs(lz)>=R.d/2)return 0;let lv=Math.min(R.fl-1,Math.floor((y+H*.5)/H));
  while(lv>0&&SL.some(([s,k])=>s&&k===lv-1&&stHole(s,lx,lz)))lv--;return lv*H}
/* v199 (AK3) : distance de Nova au BORD d'un objet (sa boîte), plus à son centre : un grand meuble (canapé d'angle) s'utilise de tous les côtés */
function itDist(it,x,z){const L=it.cols||(it.col?[it.col]:[]),w=it.g.getWorldPosition(new V3()),dc=Math.hypot(w.x-x,w.z-z);if(!L.length)return dc;let best=1e9;
  L.forEach(o=>{if(o.t!=='b')return;const dx=x-o.x,dz=z-o.z,lx=dx*o.c-dz*o.s,lz=dx*o.s+dz*o.c;best=Math.min(best,Math.hypot(Math.max(0,Math.abs(lx)-o.hx),Math.max(0,Math.abs(lz)-o.hz)))});return best<1e8?best*.9+dc*.1:dc}
/* v201 (AS12) : collisions qui suivent la VRAIE forme d'un objet (canapé d'angle en L, tables…) : on dessine son empreinte au sol (cases de 10 cm),
   puis on la découpe en quelques rectangles tournés comme l'objet. Morceaux plus bas que 15 cm (tapis) ou plus hauts que 1,9 m (lustres) ignorés. */
function furnCols(g,area,lv){g.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(g.matrixWorld).invert(),m=new THREE.Matrix4(),bb=new THREE.Box3(),L=[];
  g.traverse(o=>{if(!o.isMesh||o.userData.ol||!o.geometry||!o.visible)return;const ge=o.geometry;if(!ge.boundingBox)ge.computeBoundingBox();bb.copy(ge.boundingBox).applyMatrix4(m.multiplyMatrices(inv,o.matrixWorld));
    if(bb.max.y<.15||bb.min.y>1.9||!isFinite(bb.min.x))return;L.push([bb.min.x,bb.max.x,bb.min.z,bb.max.z])});
  if(!L.length)return [];let X0=1e9,X1=-1e9,Z0=1e9,Z1=-1e9;L.forEach(r=>{X0=Math.min(X0,r[0]);X1=Math.max(X1,r[1]);Z0=Math.min(Z0,r[2]);Z1=Math.max(Z1,r[3])});
  let rects=[[X0,X1,Z0,Z1]];for(const cs of [.1,.15,.25]){const nx=Math.max(1,Math.ceil((X1-X0)/cs-1e-6)),nz=Math.max(1,Math.ceil((Z1-Z0)/cs-1e-6));if(nx*nz>8000)continue;const gr=new Uint8Array(nx*nz);
    L.forEach(([a0,a1,b0,b1])=>{const i0=clamp(Math.floor((a0-X0)/cs+.3),0,nx-1),i1=clamp(Math.ceil((a1-X0)/cs-.3)-1,i0,nx-1),j0=clamp(Math.floor((b0-Z0)/cs+.3),0,nz-1),j1=clamp(Math.ceil((b1-Z0)/cs-.3)-1,j0,nz-1);for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)gr[j*nx+i]=1});
    const R_=[];for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){if(gr[j*nx+i]!==1)continue;let w=1;while(i+w<nx&&gr[j*nx+i+w]===1)w++;let h=1;grow:while(j+h<nz){for(let q=0;q<w;q++)if(gr[(j+h)*nx+i+q]!==1)break grow;h++}
      for(let jj=j;jj<j+h;jj++)for(let q=0;q<w;q++)gr[jj*nx+i+q]=2;R_.push([X0+i*cs,Math.min(X1,X0+(i+w)*cs),Z0+j*cs,Math.min(Z1,Z0+(j+h)*cs)])}
    rects=R_;if(R_.length<=8)break}
  const e=g.matrixWorld.elements,ry=Math.atan2(e[8],e[10]),c=Math.cos(ry),sn=Math.sin(ry);
  return rects.map(([a0,a1,b0,b1])=>{const v=new V3((a0+a1)/2,0,(b0+b1)/2).applyMatrix4(g.matrixWorld);return {t:'b',x:v.x,z:v.z,hx:Math.max(.04,(a1-a0)/2),hz:Math.max(.04,(b1-b0)/2),c,s:sn,area,lv}})}
function itColsSet(it,area,lv){(it.cols||(it.col?[it.col]:[])).forEach(o=>{const k=COL.indexOf(o);if(k>=0)COL.splice(k,1)});it.cols=furnCols(it.g,area,lv);it.cols.forEach(o=>COL.push(o));it.col=it.cols[0]||null}
function placeItem(R,id,x,z,r,lv,saveIt=true){const g=G(R.L[lv],[x,lv*R.H,z],[0,r*PI/2,0]);FURN[id][3](g);/* v199 (AK3) : la maison qui vient d'être construite n'a pas encore sa place dans le monde : sans ça, la boîte de collision des objets chargés tombait à côté (on les traversait) */R.g.updateMatrixWorld(true);const it={id,x,z,r,lv,g,col:null};itColsSet(it,R.area,lv);R.items.push(it);if(saveIt)persistRoom(R);return it}
/* v219 (BG1) : taille d'un objet (champ sz : .7 petit, 1,4 grand ; absent = moyen, taille d'origine) */
const SZS=[[.7,'Petit'],[1,'Moyen'],[1.4,'Grand']];
function itSize(it,sz,R){sz=+sz||1;if(sz===1)delete it.sz;else it.sz=sz;it.g.scale.setScalar(sz);if(R){R.g.updateMatrixWorld(true);itColsSet(it,R.area,it.lv)}}
function szBtns(cur,attr){cur=cur||1;return SZS.map(([v,n])=>`<button ${attr}="${v}" aria-pressed="${cur===v}">${n}</button>`).join('')}
function persistRoom(R){const h=VILLAGE.houses.find(q=>q.room===R);/* AK : on garde les autres réglages de la maison (plan, portes fermées…) */const o=SV.houses[h.type]||(SV.houses[h.type]={});o.items=R.items.map(i=>Object.assign({id:i.id,x:i.x,z:i.z,r:i.r,lv:i.lv},i.off?{off:1}:{},i.sz?{sz:i.sz}:{},i.c!=null?{c:i.c}:{}));save()}
function removeItem(R,it){it.g.parent.remove(it.g);(it.cols||(it.col?[it.col]:[])).forEach(o=>{const k=COL.indexOf(o);if(k>=0)COL.splice(k,1)});R.items.splice(R.items.indexOf(it),1);if(!CHEAT())SV.inv[it.id]=(SV.inv[it.id]||0)+1;persistRoom(R)}
let inRoom=null,place=null;
/* défaire l'intérieur d'une maison (refait à la prochaine entrée, ou tout de suite si on est dedans) : meubles d'un autre joueur qui ont changé */
function hReset(h){const R=h.room;if(!R)return;const me=!!(inRoom&&inRoom.h===h),lp=pl.position.clone();if(me&&typeof cancelPlace==='function')cancelPlace();
  for(let k=COL.length-1;k>=0;k--)if(COL[k].area===R.area)COL.splice(k,1);if(typeof freeObj==='function')freeObj(R.g);else if(R.g.parent)R.g.parent.remove(R.g);h.room=null;
  if(me){const R2=buildRoom(h);inRoom.room=R2;AREA=R2.area;pl.position.copy(lp)}}
/* une maison partagée a changé (reseau.js) */
function hRemote(t,v){const old=HREM[t],ok=JSON.stringify(old?[old.u,old.n,old.it,old.pl]:null),nk=JSON.stringify(v?[v.u,v.n,v.it,v.pl]:null);if(ok===nk)return;const wasO=hOther(t);
  if(v)HREM[t]=v;else delete HREM[t];const isO=hOther(t);if(!wasO&&!isO)return;const h=VILLAGE.houses.find(q=>q.type===t);if(h){hReset(h);if(inRoom&&inRoom.h===h)updateHouseBar()}clearTimeout(hRemote.t);hRemote.t=setTimeout(refreshSigns,300)}
function curLv(){if(!inRoom)return 0;const R=inRoom.room;return clamp(Math.floor(pl.position.y/R.H+.5),0,(R.fl||1)-1)}
function enterHouse(h){const R=buildRoom(h);inRoom={h,room:R};AREA=R.area;pl.position.copy(R.spawn);vy=0;yaw=PI;cy=0;cp=.85;cd=Math.min(cd,6);camT.copy(pl.position);
  if(pet){pet.root.position.set(R.spawn.x+.8,0,R.spawn.z-.5)}const ot=hOther(h.type);$('sub').textContent=h.lot!=null?/* BG2 (v220) : terrain : seulement « Maison de … » */'Maison de '+(ownsHouse(h.type)?CHN():ot?ot.n:(typeof LOTS!=='undefined'&&LOTS.list[h.lot]&&LOTS.list[h.lot].foreign)||'quelqu’un'):h.name+(ownsHouse(h.type)?' de '+CHN():ot?' de '+ot.n:' · visite');
  toast(ownsHouse(h.type)?'Touche 🏠 puis « Décorer et travaux »':ot?'Tu visites la maison de '+ot.n:`Visite libre · achète-la (${h.price} pts) pour la décorer`);updateHouseBar()}
function exitHouse(){if(!inRoom)return;if(typeof FRIDE!=='undefined'&&FRIDE.on==='siege')seatEnd();cancelPlace();const h=inRoom.h;inRoom=null;AREA='out';pl.position.set(h.door.x+Math.sin(h.doorRot)*1.5,0,h.door.z+Math.cos(h.doorRot)*1.5);vy=0;yaw=h.doorRot;cy=yaw+.5;cp=.3;cd=Math.max(cd,4);camT.copy(pl.position);camT.y=1.15;
  if(pet)pet.root.position.set(h.door.x+Math.sin(h.doorRot)*1.5+.8,0,h.door.z+Math.cos(h.doorRot)*1.5);$('sub').textContent='Place de la vieille ville';updateHouseBar()}
function updateHouseBar(){const b=$('houseBar');if(!inRoom||inRoom.h.shop||ownsHouse(inRoom.h.type)){b.hidden=true;return}const h=inRoom.h;b.hidden=false;{const ot=hOther(h.type);if(ot){b.hidden=true;return}/* v219 (BG2) : chez un copain, plus de fenêtre qui cache la vue */if(ot||(h.lot!=null&&!(SV.lots&&SV.lots[h.lot]))){b.innerHTML=`<span><b>${esc(h.name)}</b> · ${ot?'maison de '+esc(ot.n):'visite'}</span>`;return}}b.innerHTML=`<span><b>${esc(h.name)}</b> à vendre · ${h.price} pts</span><button id="hbBuy"${SV.pts>=h.price?'':' disabled'}>${SV.pts>=h.price?'Acheter':'Pas assez de points'}</button>`;
  $('hbBuy').onclick=()=>buyHouse(h)}
function buyHouse(h){if(ownsHouse(h.type))return;{const ot=hOther(h.type);if(ot){toast('Cette maison appartient à '+ot.n);return}}if(SV.pts<h.price){toast('Pas assez de points');return}SV.pts-=h.price;SV.own.H.push(h.type);save();showPts();refreshSigns();updateHouseBar();toast(`${h.name} est à toi ! Ouvre « Objets » pour la décorer`);
  const v=pl.position;PA.burst(v.x,v.y+1.2,v.z,60,2.2,{c:()=>hueC(Math.random()),s:.08,life:1.1,h:1})}
/* placement */
function startPlace(id){if(!inRoom){toast('Entre dans une de tes maisons pour placer des objets');return}if(!ownsHouse(inRoom.h.type)){toast('Achète cette maison pour la décorer');return}
  closeSheet2();const g=G(inRoom.room.L[curLv()]);FURN[id][3](g);g.traverse(o=>{if(o.material&&!o.isLineSegments){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.65}});place={id,g,r:0,lv:curLv()};$('placeHud').hidden=false;$('acts').hidden=true}
function cancelPlace(){if(!place)return;place.g.parent&&place.g.parent.remove(place.g);place=null;$('placeHud').hidden=true;$('acts').hidden=false}
function confirmPlace(){if(!place)return;const {id,r,lv}=place,x=place.g.position.x,z=place.g.position.z;cancelPlace();if(!CHEAT())SV.inv[id]--;placeItem(inRoom.room,id,x,z,r,lv);
  const v=inRoom.room.g.localToWorld(new V3(x,lv*inRoom.room.H+.5,z));PA.burst(v.x,v.y,v.z,24,1.4,{c:()=>hueC(Math.random()),s:.07,life:.7,h:1});toast(`${FURN[id][0]} posé !`)}
/* AK : rotation par pas de 30° (r compte en quarts de tour : 1/3 = 30°) */$('pRot').addEventListener('click',()=>{if(place)place.r=((Math.round(place.r*3)+1)%12)/3});$('pOk').addEventListener('click',confirmPlace);$('pNo').addEventListener('click',cancelPlace);
/* context actions */
CTXP.push(()=>{const out=[];if(aiming||ACCRO.on)return out;
  if(inRoom){const R=inRoom.room;if(curLv()===0&&Math.hypot(pl.position.x-R.door.x,pl.position.z-R.door.z)<1.6)out.push({label:'Sortir',fn:exitHouse,prio:5});
    if(!place&&ownsHouse(inRoom.h.type)){let best=null,bd=1.3;R.items.forEach(it=>{if(it.lv!==curLv())return;const d=itDist(it,pl.position.x,pl.position.z);if(d<bd){bd=d;best=it}});
      if(best)out.push({label:'Ranger l’objet',fn:()=>{removeItem(R,best);toast(`${FURN[best.id][0]} rangé dans l’inventaire`)},prio:3})}}
  else{const h=VILLAGE.houses.find(q=>!q.appt&&Math.hypot(pl.position.x-q.door.x,pl.position.z-q.door.z)<2.2);if(h)out.push({label:ownsHouse(h.type)?`Entrer · ${h.name}`:`Visiter · ${h.name}`,fn:()=>enterHouse(h),prio:6})}
  return out});
/* per frame */
const _cl=new V3();
function housingTick(dt,t){if(!inRoom)return;const R=inRoom.room,lv=curLv();for(let k=1;k<R.L.length;k++)R.L[k].visible=lv>=k||pl.position.y>(k-1)*R.H+R.H*.3;
  _cl.copy(C.position).sub(R.base);const px=pl.position.x-R.base.x,pz=pl.position.z-R.base.z;
  R.walls.forEach(w=>{if(w.lv!==lv&&w.lv!==lv-1){return}let fade=false;if(w.lv===lv){if(w.axis==='r')fade=(_cl.x-w.cx)*w.nx+(_cl.z-w.cz)*w.nz>0;else if(w.outer)fade=w.axis==='x'?(_cl.z-w.c)*Math.sign(w.c)>0:(_cl.x-w.c)*Math.sign(w.c)>0;else if(w.axis==='x')fade=(_cl.z-w.c)*(pz-w.c)<0&&px>w.a0-1.5&&px<w.a1+1.5;else fade=(_cl.x-w.c)*(px-w.c)<0&&pz>w.a0-1.5&&pz<w.a1+1.5}
    const o=fade?.1:1;w.meshes.forEach(m=>{m.material.opacity+=(o-m.material.opacity)*Math.min(1,dt*9);m.material.depthWrite=m.material.opacity>.9})});
  R.items.forEach(it=>it.g.traverse(o=>{const u=o.userData;if(u.flame)o.scale.y=.8+.3*Math.sin(t*12+o.position.x*40);if(u.fish!=null){const a=t*.8+u.fish*1.3;o.position.set(Math.cos(a)*.38,1+Math.sin(a*1.7)*.15,Math.sin(a)*.12);o.rotation.y=-a}
    if(u.spin)o.rotation.y=t*.8;if(u.bulb!=null)o.material.color.setHSL(((u.bulb*.08+t*.3)%1),.9,.65);if(u.screen)o.material.color.setHSL((t*.12)%1,.8,.62);if(u.tile!=null)o.material.color.setHSL(((u.tile*.13+Math.floor(t*2)*.17)%1),.85,.6);
    if(u.float){o.position.y=1.05+Math.sin(t*1.6)*.08;o.rotation.y=t*.5}if(u.portal)o.rotation.z=t;if(u.pend)o.rotation.z=Math.sin(t*3)*.25;
    if(u.lava)o.position.set(Math.sin(t*.7+u.orb)*.03,.25+((t*.12+u.orb*.33)%1)*.3,0);else if(u.stars){const k=(t*.4+u.orb*.1)%1;o.position.set(Math.cos(u.orb*2.4)*.3,1.8-k*1.6,Math.sin(u.orb*2.4)*.3);o.rotation.z=t*2}
    else if(u.orb!=null){const a=t+u.orb*TAU/5;o.position.set(Math.cos(a)*.35,.8+Math.sin(t*2+u.orb)*.2,Math.sin(a)*.35)}
    if((u.brew||u.drip)&&Math.random()<.2){const v=new V3();o.getWorldPosition(v);PA.emit(v.x+rnd(-.2,.2),v.y,v.z+rnd(-.2,.2),0,u.brew?.4:-.4,0,{c:u.brew?0x6aff7a:0xbfeaff,s:.07,life:.8,h:u.brew?4:0})}}));
  if(place){const f=new V3(Math.sin(yaw),0,Math.cos(yaw));const w=pl.position.clone().addScaledVector(f,1.7);const lc=w.sub(R.base);place.g.updateMatrixWorld(true);
    const bb=new THREE.Box3().setFromObject(place.g);const hx=(bb.max.x-bb.min.x)/2||.3,hz=(bb.max.z-bb.min.z)/2||.3;
    /* AS12 : un meuble dont le centre n'est pas au milieu (canapé d'angle) : on cale sa vraie boîte contre le mur, plus de vide derrière */
    const gw=place.g.getWorldPosition(new V3()),ox=(bb.min.x+bb.max.x)/2-gw.x,oz=(bb.min.z+bb.max.z)/2-gw.z;
    let px=clamp(Math.round(lc.x*4)/4,-R.w/2+hx+.15-ox,R.w/2-hx-.15-ox),pz=clamp(Math.round(lc.z*4)/4,-R.d/2+hz+.15-oz,R.d/2-hz-.15-oz);
    if(R.round){const m=R.round-Math.hypot(hx,hz)-.2,dd=Math.hypot(px,pz);if(dd>m&&dd>0){px*=Math.max(0,m)/dd;pz*=Math.max(0,m)/dd}}
    /* keep the item out of the inner walls: push it to the side of the wall the player is on */
    const plx=pl.position.x-R.base.x,plz=pl.position.z-R.base.z;
    px+=ox;pz+=oz;for(let it=0;it<3;it++)R.walls.forEach(w=>{if(w.outer||w.lv!==place.lv)return;const T_=.09+.06;if(w.axis==='x'){if(px+hx>w.a0&&px-hx<w.a1&&Math.abs(pz-w.c)<hz+T_){pz=plz>=w.c?w.c+hz+T_:w.c-hz-T_}}else{if(pz+hz>w.a0&&pz-hz<w.a1&&Math.abs(px-w.c)<hx+T_){px=plx>=w.c?w.c+hx+T_:w.c-hx-T_}}});px-=ox;pz-=oz;
    place.g.position.set(px,place.lv*R.H,pz);place.g.rotation.y=place.r*PI/2}}
/* ---- Objets menu ---- */
let tab2='Maisons',sel2=null;
/* AK : objets d'un onglet rangés par sorte (tous les canapés ensemble, puis les fauteuils…) : ordre alphabétique sans « Grand/Petit/Mini » devant */
const FKEY=n=>n.replace(/^(Grand|Grande|Petit|Petite|Mini|Gros|Grosse)\s+/i,'').toLowerCase();
function furnOrder(cat){return FURN.map((f,i)=>i).filter(i=>FURN[i][1]===cat).sort((a,b)=>FKEY(FURN[a][0]).localeCompare(FKEY(FURN[b][0]),'fr')||a-b)}
function renderTabs2(){$('tabs2').innerHTML=['Maisons',...FCAT].map(k=>`<button role="tab" data-t="${k}" aria-selected="${k===tab2}">${k}</button>`).join('')}
function card2(k,i,name,tagTxt,key,own){want(key);const src=THUMB[key]?` src="${THUMB[key]}"`:'';return `<button class="card${own?'':' locked'}" data-k2="${k}" data-i="${i}" aria-pressed="${!!(sel2&&sel2.k===k&&sel2.i===i)}"><span class="ph"><img data-k="${key}" alt=""${src}${src?' class="ok"':''}></span><span class="nm">${esc(name)}</span><span class="tag${own?' on':''}">${tagTxt}</span></button>`}
function renderBody2(){let h='';
  if(tab2==='Maisons'){h+='<p class="note">Tu peux visiter toutes les maisons. Achète-en une pour la décorer.</p><div class="grid g2">'+VILLAGE.houses.map((q,i)=>card2('H',i,q.name,ownsHouse(q.type)?'À toi':q.price+' pts','H:'+q.type,ownsHouse(q.type))).join('')+'</div>'}
  else{h+=`<div class="grid">`+furnOrder(tab2).map(i=>{const f=FURN[i];return card2('F',i,f[0],CHEAT()?'Gratuit':(SV.inv[i]?'×'+SV.inv[i]:f[2]+' pts'),'F:'+i,CHEAT()||SV.inv[i]>0)}).join('')+'</div>';
    if(!inRoom)h+='<p class="note">Entre dans une de tes maisons pour placer tes objets.</p>';else if(!ownsHouse(inRoom.h.type))h+='<p class="note">Achète cette maison pour pouvoir la décorer.</p>'}
  $('tabBody2').innerHTML=h;renderBuy2()}
function renderBuy2(){const b=$('buyBar2');if(!sel2){b.hidden=true;return}/* BD9 : escalier choisi (onglet Escaliers, deco.js) = sa propre barre */if(sel2.k!=='H'&&sel2.k!=='F')return;b.hidden=false;
  if(sel2.k==='H'){const q=VILLAGE.houses[sel2.i],own=ownsHouse(q.type);b.innerHTML=`<span class="bt"><b>${esc(q.name)}</b><span>${own?'Elle est à toi':q.price+' pts · tu as '+SV.pts+' pts'}</span></span><button class="alt" data-go="1">Y aller</button>`+(own?'':`<button data-buy2="1"${SV.pts>=q.price?'':' disabled'}>Acheter</button>`)}
  else{const f=FURN[sel2.i],n=CHEAT()?'∞':(SV.inv[sel2.i]||0),can=inRoom&&ownsHouse(inRoom.h.type)&&(CHEAT()||n>0);b.innerHTML=`<span class="bt"><b>${esc(f[0])}</b><span>${CHEAT()?'Gratuit':f[2]+' pts'} · ${n} en stock</span></span>`+(CHEAT()?'':`<button class="alt" data-buy2="1"${SV.pts>=f[2]?'':' disabled'}>Acheter</button>`)+`<button data-place="1"${can?'':' disabled'}>Placer</button>`}}
$('tabs2').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tab2=b.dataset.t;sel2=null;renderTabs2();renderBody2()});
$('sheet2').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.k2){sel2={k:d.k2,i:+d.i}}
  else if(d.buy2&&sel2){if(sel2.k==='H'){const q=VILLAGE.houses[sel2.i];buyHouse(q)}
    else{const f=FURN[sel2.i];if(SV.pts<f[2])return;SV.pts-=f[2];/* v196 (AU14) : meubles sans place dans le sac */SV.inv[sel2.i]=(SV.inv[sel2.i]||0)+1;save();showPts();toast(`${f[0]} ajouté à ton stock`)}}
  else if(d.place&&sel2){startPlace(sel2.i);return}
  else if(d.go&&sel2){const q=VILLAGE.houses[sel2.i];closeSheet2();if(inRoom)exitHouse();pl.position.set(q.door.x,0,q.door.z);yaw=q.doorRot+PI;cy=q.doorRot;camT.copy(pl.position);return}
  else return;renderBody2()});
function openSheet2(t){if(t)tab2=t;closeSheet();if(typeof closeShop==='function')closeShop();$('sheet2').hidden=false;$('objBtn').setAttribute('aria-expanded','true');renderTabs2();renderBody2()}
function closeSheet2(){$('sheet2').hidden=true;$('objBtn').setAttribute('aria-expanded','false')}
$('objBtn').addEventListener('click',()=>$('sheet2').hidden?openSheet2():closeSheet2());$('closeSheet2').addEventListener('click',closeSheet2);
$('wardBtn').addEventListener('click',closeSheet2);
function extThumb(key){const [k,a]=key.split(':');const g=G(S,[STUDIO.x,0,STUDIO.z]);pl.visible=false;let url='';const n0=VILLAGE.anim.length;
  try{if(k==='F'){FURN[+a][3](g);g.rotation.y=-.5}else{BLD[a].b(g);g.rotation.y=-.55}VILLAGE.anim.length=n0;
    g.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(g),c=bb.getCenter(new V3()),sz=bb.getSize(new V3());THC.fov=30;const dist=Math.max(sz.x,sz.y,sz.z)*1.7+.6;
    THC.position.set(c.x,c.y+dist*.35,c.z+dist);THC.lookAt(c);url=shot(200,200)}catch(e){console.error(e)}
  freeObj(g);pl.visible=true;return url}
