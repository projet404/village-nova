'use strict';
/* ===== zpets.js : les animaux du Village des compagnons (modèles 3D soignés, formes lisses) + ils deviennent tous des compagnons =====
   Chargé juste après farmpets.js (avant shop.js qui recrée le compagnon sauvegardé). Les nouveaux compagnons sont AJOUTÉS
   à la fin de PETS (on ne renumérote jamais). zoo.js réutilise ZB (constructeurs) et zAnimate (animation).
   Forme 3 (évoluée) : chaque espèce prend un ÉLÉMENT (feu, éclair, eau, plante, glace, cosmos…) avec des parties animées. */
/* ---------- textures ---------- */
const ZTX={};
{const tex=(w,h,draw,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rep)t.repeat.set(...rep);return t};
 /* zebra : stripes across u (u runs along the body, so they wrap around it) */
 ZTX.zebre=tex(512,128,(x,w,h)=>{x.fillStyle='#fbfaf6';x.fillRect(0,0,w,h);x.fillStyle='#1f1c24';for(let i=0;i<22;i++){const a=i*w/22;x.beginPath();x.moveTo(a,0);x.bezierCurveTo(a+9,h*.3,a-7,h*.6,a+4,h);x.lineTo(a+13,h);x.bezierCurveTo(a+3,h*.6,a+18,h*.3,a+9,0);x.fill()}});
 ZTX.zebreF=tex(512,128,(x,w,h)=>{x.fillStyle='#2a2c5a';x.fillRect(0,0,w,h);x.fillStyle='#ffe23a';for(let i=0;i<22;i++){const a=i*w/22;x.beginPath();x.moveTo(a,0);x.lineTo(a+10,h*.35);x.lineTo(a+2,h*.5);x.lineTo(a+12,h);x.lineTo(a+16,h);x.lineTo(a+8,h*.5);x.lineTo(a+16,h*.35);x.lineTo(a+7,0);x.fill()}});
 /* AO2 : girafe refaite : vraies taches (cellules qui se répètent sans couture, distance « en boucle »), fines lignes crème ;
    pattes : taches en haut, crème en bas ; version cosmique : taches de nébuleuse, lignes dorées lumineuses, étoiles */
 {const zVoro=(w,h,n,seed,px,post)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),im=x.createImageData(w,h),d=im.data;let s=seed;const R=()=>(s=(s*16807)%2147483647)/2147483647;
   const P=[],md=.62*Math.sqrt(w*h/n);for(let i=0,g=0;i<n&&g<5000;g++){const q=[R()*w,R()*h,R()];if(P.every(o=>{let dx=Math.abs(o[0]-q[0]),dy=Math.abs(o[1]-q[1]);if(dx>w/2)dx=w-dx;if(dy>h/2)dy=h-dy;return dx*dx+dy*dy>md*md})){P.push(q);i++}}n=P.length;/* taches bien espacées */
   for(let j=0;j<h;j++)for(let i=0;i<w;i++){let d1=1e9,d2=1e9,k1=0;for(let k=0;k<n;k++){let dx=Math.abs(i-P[k][0]),dy=Math.abs(j-P[k][1]);if(dx>w/2)dx=w-dx;if(dy>h/2)dy=h-dy;const q=dx*dx+dy*dy;if(q<d1){d2=d1;d1=q;k1=k}else if(q<d2)d2=q}
     const a=Math.sqrt(d1),e=Math.sqrt(d2)-a,o=(j*w+i)*4,col=px(i/w,e,P[k1][2],a);d[o]=col[0];d[o+1]=col[1];d[o+2]=col[2];d[o+3]=255}
   x.putImageData(im,0,0);if(post)post(x,w,h,R);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
  const mix=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f],sm=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
  const CRM=[251,236,206],PAT=[[214,128,52],[200,112,44],[226,146,68],[190,102,42]];
  const fur=(f,e,r,a)=>{const p=PAT[Math.floor(r*4)%4],k=sm(2.6,4.2,e);return mix(CRM,mix(p,p.map(v=>v*.93),sm(40,0,a)),k)};
  const NEB=[[44,30,112],[60,36,142],[34,46,124],[78,48,162]],GLD=[255,228,170];
  const neb=(f,e,r,a)=>{const p=NEB[Math.floor(r*4)%4],k=sm(2.4,4.4,e);return mix(mix(GLD,[200,170,255],r),mix(p.map(v=>v*1.5),p,sm(0,10,a)),k)};
  const stars=(x,w,h,R)=>{for(let i=0;i<w*h/700;i++){x.fillStyle=i%6?'#ffffff':'#ffe46a';x.globalAlpha=.6+R()*.4;const r=R()<.9?.6+R()*.9:1.8;x.beginPath();x.arc(R()*w,R()*h,r,0,TAU);x.fill()}x.globalAlpha=1};
  /* préparées seulement la première fois qu'une girafe est construite (rien au lancement du jeu) */const lazy=(k,f)=>{let v=null;Object.defineProperty(ZTX,k,{get:()=>v||(v=f()),configurable:true})};
  lazy('girafe',()=>{const t=zVoro(256,256,14,11,fur);t.repeat.set(1,2);return t});
  lazy('girafeL',()=>zVoro(512,128,18,23,(u,e,r,a)=>mix(fur(u,e,r,a),CRM,sm(.34,.56,u))));
  lazy('girafeC',()=>{const t=zVoro(256,256,14,11,neb,stars);t.repeat.set(1,2);return t});
  lazy('girafeCL',()=>zVoro(512,128,18,23,(u,e,r,a)=>mix(neb(u,e,r,a),[150,120,235],sm(.34,.62,u)),stars))}
 ZTX.ecaille=tex(128,128,(x,w,h)=>{x.fillStyle='#6a5a32';x.fillRect(0,0,w,h);x.strokeStyle='#3e301c';x.lineWidth=5;for(let j=0;j<4;j++)for(let i=0;i<4;i++){const cx=i*32+(j%2)*16,cy=j*32+16;x.fillStyle=(i+j)%2?'#9a8a4a':'#8a7a40';x.beginPath();for(let k=0;k<6;k++){const a=k/6*TAU;x.lineTo(cx+Math.cos(a)*15,cy+Math.sin(a)*15)}x.closePath();x.fill();x.stroke()}},[2,2]);
 ZTX.mousse=tex(128,128,(x,w,h)=>{x.fillStyle='#4a8a3a';x.fillRect(0,0,w,h);for(let i=0;i<260;i++){x.fillStyle=['#5aa848','#3f7a32','#6ab85a','#8ad06a'][i%4];x.beginPath();x.arc(Math.random()*w,Math.random()*h,2+Math.random()*4,0,TAU);x.fill()}},[2,2]);
 ZTX.lave=tex(256,256,(x,w,h)=>{x.fillStyle='#2e2630';x.fillRect(0,0,w,h);x.strokeStyle='#ff7a1a';x.lineCap='round';for(let i=0;i<16;i++){x.lineWidth=2+Math.random()*4;x.beginPath();let px=Math.random()*w,py=Math.random()*h;x.moveTo(px,py);for(let k=0;k<5;k++){px+=rnd(-30,30);py+=rnd(-30,30);x.lineTo(px,py)}x.stroke()}
   x.strokeStyle='#ffd23a';for(let i=0;i<10;i++){x.lineWidth=1.5;x.beginPath();let px=Math.random()*w,py=Math.random()*h;x.moveTo(px,py);for(let k=0;k<3;k++){px+=rnd(-20,20);py+=rnd(-20,20);x.lineTo(px,py)}x.stroke()}},[2,2]);
 ZTX.plume=tex(64,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1f8a6a');g.addColorStop(1,'#3fc08a');x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle='#6ae0aa';x.lineWidth=2;for(let i=0;i<h;i+=6){x.beginPath();x.moveTo(w/2,i);x.lineTo(0,i+10);x.moveTo(w/2,i);x.lineTo(w,i+10);x.stroke()}
   const ey=h-40;x.fillStyle='#e8c02a';x.beginPath();x.ellipse(w/2,ey,26,32,0,0,TAU);x.fill();x.fillStyle='#2a8a5a';x.beginPath();x.ellipse(w/2,ey,20,25,0,0,TAU);x.fill();x.fillStyle='#1a3a9a';x.beginPath();x.ellipse(w/2,ey+2,13,16,0,0,TAU);x.fill();x.fillStyle='#0a1a4a';x.beginPath();x.ellipse(w/2,ey+4,6,8,0,0,TAU);x.fill()})}
const ZT=(m,c)=>new THREE.MeshToonMaterial({gradientMap:grad,map:m,color:c||0xffffff});
/* ---------- smooth shapes ---------- */
/* zSweep : a smooth tube that follows a curve (pts) with an oval section (rad = [rx,ry] at each point) ; closed ends.
   uv : u runs along the curve (×o.ur), v around it. Used for bodies, necks, heads, legs, tails. */
function zSweepGeo(pts,rad,o={}){const n=o.n||Math.max(10,pts.length*6),m=o.m||14,cv=new THREE.CatmullRomCurve3(pts.map(p=>new V3(...p)));
  const R=t=>{const f=t*(rad.length-1),i=Math.min(rad.length-2,Math.floor(f)),u=f-i,s=u*u*(3-2*u),a=rad[i],b=rad[i+1],ay=a[1]!=null?a[1]:a[0],by=b[1]!=null?b[1]:b[0];return [a[0]+(b[0]-a[0])*s,ay+(by-ay)*s]};
  const pos=[],uv=[],idx=[];let X=null;const up=new V3(0,1,0),fr=[];
  for(let i=0;i<=n;i++){const t=i/n,p=cv.getPoint(t),T=cv.getTangent(t).normalize();if(!X){X=new V3().crossVectors(up,T);if(X.lengthSq()<1e-4)X.set(1,0,0);X.normalize()}else{X.addScaledVector(T,-T.dot(X)).normalize()}
    const Y=new V3().crossVectors(T,X).normalize(),[rx,ry]=R(t);fr.push(p);
    for(let j=0;j<=m;j++){const a=j/m*TAU,c=Math.cos(a),s=Math.sin(a);pos.push(p.x+X.x*c*rx+Y.x*s*ry,p.y+X.y*c*rx+Y.y*s*ry,p.z+X.z*c*rx+Y.z*s*ry);uv.push(t*(o.ur||1),j/m)}}
  const W=m+1;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*W+j,b=(i+1)*W+j,c=i*W+j+1,d=(i+1)*W+j+1;idx.push(a,c,b,c,d,b)}
  if(o.cap!==false){const s0=pos.length/3,p0=fr[0];pos.push(p0.x,p0.y,p0.z);uv.push(0,.5);const e0=s0+1,p1=fr[n];pos.push(p1.x,p1.y,p1.z);uv.push(o.ur||1,.5);
    for(let j=0;j<m;j++){idx.push(s0,j+1,j);idx.push(e0,n*W+j,n*W+j+1)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  /* smooth the seam (first and last column share the same place) */const nr=g.attributes.normal;for(let i=0;i<=n;i++){const a=i*W,b=i*W+m;const x=nr.getX(a)+nr.getX(b),y=nr.getY(a)+nr.getY(b),z=nr.getZ(a)+nr.getZ(b),l=Math.hypot(x,y,z)||1;nr.setXYZ(a,x/l,y/l,z/l);nr.setXYZ(b,x/l,y/l,z/l)}
  return g}
const zSw=(par,mat,pts,rad,o={})=>FM(zSweepGeo(pts,rad,o),mat,par,o.p||null,o.r||null,o.ol!=null?o.ol:.005);
/* anime eye : white + big iris + pupil + 2 sparkles + a dark lash on top ; ry turns it toward the side */
function zEye(par,x,y,z,s,ry=0,iris=0x3a2a1a){const e=G(par,[x,y,z],[0,ry,0]);const w=FM(SPH(s,14,12),PLAIN(0xffffff),e,null,null,0);w.scale.set(1,1.1,.55);w.userData.eye=1;
  const ir=FM(SPH(s*.74,12,10),PLAIN(iris),e,[0,-s*.06,s*.3],null,0);ir.scale.set(1,1.1,.45);ir.userData.eye=1;const pu=FM(SPH(s*.42,10,8),PLAIN(0x15121c),e,[0,-s*.08,s*.42],null,0);pu.scale.set(1,1.1,.4);pu.userData.eye=1;
  [[.26,.3,.24],[-.2,-.22,.11]].forEach(([a,b,r])=>{const h=FM(SPH(s*r,6,5),LIT(0xffffff),e,[s*a,s*b,s*.6],null,0);h.userData.eye=1});
  const l=FM(TOR(s*1.02,s*.13,PI*.95,12),PLAIN(0x1f1a26),e,[0,s*.04,s*.1],[0,0,PI*.025],0);l.scale.set(1,1.12,1);l.userData.eye=1;return e}
const zBlush=(par,x,y,z,s,ry)=>{const b=FM(new THREE.CircleGeometry(s,14),new THREE.MeshBasicMaterial({color:0xff9ab0,transparent:true,opacity:.5,depthWrite:false}),par,[x,y,z],[0,ry,0],0);b.scale.y=.65;b.userData.eye=1;return b};
const zEllip=(par,mat,p,s,ol=.005,seg=[16,12])=>{const m=FM(SPH(1,seg[0],seg[1]),mat,par,p,null,ol);m.scale.set(...s);return m};
/* a leg hanging from its hip pivot : bent (front : knee forward ; back : hock backward), hoof / paw at the bottom */
function zLeg(par,x,y,z,len,r,mat,foot,ph,o={}){const p=G(par,[x,y,z]);const b=o.back?-1:1,k=o.bend!=null?o.bend:.08;
  const pts=o.back?[[0,r*.3,0],[0,-len*.3,len*.06],[0,-len*.62,-len*k],[0,-len*.94,-len*.02],[0,-len,0]]:[[0,r*.3,0],[0,-len*.32,0],[0,-len*.6,len*k*.5],[0,-len*.94,0],[0,-len,0]];
  const th=o.thick||1.35;zSw(p,mat,pts,[[r*th,r*th*1.1],[r*th*.92,r*th],[r*.78,r*.8],[r*.7,r*.7],[r*.72,r*.72]],{m:10,n:14,ol:.003});
  let f=null;if(foot==='paw'){f=FM(SPH(r*.95,10,8),mat,p,[0,-len+r*.42,r*.3],null,.002);f.scale.set(1.05,.62,1.35)}
  else if(foot){f=FM(CYL(r*.74,r*.86,len*.08,10),PLAIN(foot),p,[0,-len*.96,0],null,.002)}
  const tip=G(p,[0,-len,0]);return {p,ph,tip}}
/* curved tail with a tuft */
function zTail(par,pos,rot,len,r,mat,tuft){const t=G(par,pos,rot);zSw(t,mat,[[0,0,0],[0,-len*.4,-len*.08],[0,-len*.8,0],[0,-len,len*.06]],[[r,r],[r*.8],[r*.6],[r*.5]],{m:8,ol:.002});const tip=G(t,[0,-len,len*.06]);
  if(tuft){const q=zEllip(tip,tuft,[0,-r*2,0],[r*2.2,r*4,r*2.2],.002)}t.userData.tip=tip;return t}
/* ---------- the animals (forward = +z, sizes in metres, "real" zoo size) ---------- */
const ZB={
 /* AO2 : girafe refaite (corps court au garrot haut, long cou gracieux avec une petite crinière lisse, tête douce, grands yeux, ossicônes, oreilles) */
 girafe:()=>{const g=G(null),m=ZT(ZTX.girafe),l=ZT(ZTX.girafeL),cr=PLAIN(0xfbecd0),mn=PLAIN(0xb0642a),k=PLAIN(0x4a2e1e),os=PLAIN(0xd8893c);
   zSw(g,m,[[0,2.26,-.98],[0,2.4,-.72],[0,2.52,-.12],[0,2.68,.42],[0,2.76,.74]],[[.12,.12],[.4,.43],[.46,.5],[.48,.55],[.3,.36]],{ur:1.4});
   zEllip(g,m,[0,2.42,-.6],[.42,.44,.42]);zEllip(g,m,[0,2.62,.58],[.45,.52,.44]);
   const legs=[[-.24,.58,0,0],[.24,.58,PI,0],[-.22,-.66,PI,1],[.22,-.66,0,1]].map(([x,z,ph,b])=>zLeg(g,x,2.42,z,2.37,.072,l,0x3e2a20,ph,{back:b,thick:1.7}));
   const nk=G(g,[0,2.72,.7],[.32,0,0]);zSw(nk,m,[[0,-.25,-.1],[0,.45,.04],[0,1.15,.12],[0,1.82,.16]],[[.32,.36],[.22,.25],[.16,.18],[.13,.14]],{ur:3.3});
   zSw(nk,mn,[[0,.1,-.33],[0,.5,-.19],[0,1.15,-.05],[0,1.8,.03],[0,2,0]],[[.03,.04],[.035,.07],[.03,.065],[.025,.05],[.012,.02]],{m:8,ol:.003});/* crinière lisse */
   const hd=G(nk,[0,1.9,.2],[.12,0,0]);zSw(hd,m,[[0,.03,-.2],[0,.05,-.04],[0,.02,.16],[0,-.03,.32],[0,-.05,.42]],[[.12,.12],[.155,.165],[.14,.15],[.11,.115],[.088,.09]],{ur:1.4});
   zEllip(hd,cr,[0,-.055,.4],[.1,.088,.095],.003);[-1,1].forEach(s=>zEllip(hd,k,[s*.04,-.03,.485],[.014,.02,.012],0));
   FM(TOR(.03,.006,PI*.7,10),k,hd,[0,-.088,.49],[-.3,0,-PI/2-PI*.35],0);/* petit sourire */
   const oss=[];[-1,1].forEach(s=>{zEye(hd,s*.132,.075,.06,.062,s*.8,0x4a2a14);zBlush(hd,s*.138,-.02,.2,.032,s*.95);
     const o=G(hd,[s*.065,.15,-.1],[-.25,0,s*-.22]);FM(CYL(.024,.032,.2,10),os,o,[0,.1,0],null,.003);oss.push(zEllip(o,k,[0,.21,0],[.042,.04,.042],.003));
     const e=G(hd,[s*.13,.1,-.13],[0,0,s*-.3]);zEllip(e,os,[s*.08,0,0],[.11,.035,.055],.003);zEllip(e,PLAIN(0xffc4b4),[s*.085,0,.024],[.075,.022,.032],0)});
   const top=G(hd,[0,.4,-.05]);const tl=zTail(g,[0,2.44,-.98],[.18,0,0],1,.032,os,k);const back=G(g,[0,3.1,-.15]);
   return {g,legs,head:nk,hd,top,back,tail:tl,oss,spd:1.1,amp:.28,scale:1,u:.25,mt:{m,cr,l,mn,k,os}}},
 zebre:()=>{const g=G(null),m=ZT(ZTX.zebre),k=PLAIN(0x1f1c24),mz=PLAIN(0x3a3438);
   zSw(g,m,[[0,1.16,-.88],[0,1.3,-.55],[0,1.32,0],[0,1.36,.42],[0,1.3,.78]],[[.1,.1],[.37,.4],[.4,.43],[.39,.45],[.2,.24]],{ur:1});
   const legs=[[-.2,.52,0,0],[.2,.52,PI,0],[-.19,-.58,PI,1],[.19,-.58,0,1]].map(([x,z,ph,b])=>zLeg(g,x,1.15,z,1.12,.07,m,0x1f1c24,ph,{back:b}));
   const nk=G(g,[0,1.38,.62],[.15,0,0]);zSw(nk,m,[[0,-.1,-.05],[0,.28,.12],[0,.58,.26]],[[.22,.28],[.16,.21],[.13,.16]],{ur:.6});
   for(let i=0;i<7;i++)FM(rbox(.06,.16,.1,.025,1),i%2?k:PLAIN(0xfbfaf6),nk,[0,.0+i*.1,-.13+i*.055],[.45,0,0],0);
   const hd=G(nk,[0,.62,.3],[-.35,0,0]);zSw(hd,m,[[0,.05,-.14],[0,.06,.04],[0,-.02,.28],[0,-.08,.42]],[[.1,.11],[.14,.15],[.1,.11],[.085,.08]],{ur:.4});zEllip(hd,mz,[0,-.07,.4],[.095,.08,.08],0);
   [-1,1].forEach(s=>{const e=G(hd,[s*.08,.17,-.04],[0,0,-s*.25]);zSw(e,m,[[0,0,0],[0,.12,.01],[0,.22,0]],[[.045,.025],[.05,.03],[.012]],{m:8,ol:.002});zEye(hd,s*.12,.08,.06,.05,s*.9);FM(SPH(.014,6,5),k,hd,[s*.04,-.06,.47],null,0)});
   const top=G(hd,[0,.24,-.02]);const tl=zTail(g,[0,1.3,-.86],[-.3,0,0],.62,.025,m,k);const back=G(g,[0,1.74,-.1]);
   return {g,legs,head:nk,hd,top,back,tail:tl,spd:1.6,amp:.5,scale:1,u:.16,mt:{m}}},
 elephant:()=>{const g=G(null),m=PLAIN(0x9aa2b0),dk=PLAIN(0x8a92a2),pk=PLAIN(0xf2b8c6),iv=PLAIN(0xfff8ea);
   zSw(g,m,[[0,1.95,-1.4],[0,2.2,-.95],[0,2.35,0],[0,2.32,.72],[0,2.12,1.2]],[[.4,.4],[.98,.98],[1.12,1.12],[1.05,1.08],[.6,.66]],{m:18});
   const legs=[[-.58,.78,0,0],[.58,.78,PI,0],[-.58,-.82,PI,1],[.58,-.82,0,1]].map(([x,z,ph,b])=>{const L=zLeg(g,x,1.55,z,1.55,.27,m,null,ph,{back:b,bend:.03,thick:1.2});for(let k=0;k<3;k++)FM(SPH(.07,6,5),iv,L.p,[(k-1)*.13,-1.48,.26],null,0);return L});
   const hd=G(g,[0,2.55,1.45]);zSw(hd,m,[[0,.32,-.32],[0,.28,0],[0,.06,.34],[0,-.16,.5]],[[.5,.5],[.72,.74],[.6,.58],[.34,.34]],{m:16});
   const ears=[-1,1].map(s=>{const ear=G(hd,[s*.62,.18,-.12],[0,s*.45,0]);const e1=zEllip(ear,dk,[s*.32,-.05,0],[.45,.62,.07],.004);zEllip(ear,pk,[s*.32,-.05,.045],[.34,.48,.03],0);
     zEye(hd,s*.36,.24,.5,.085,s*.6);FM(new THREE.ConeGeometry(.075,.7,10),iv,hd,[s*.3,-.4,.48],[2.05,0,s*.15],.003);zBlush(hd,s*.46,.0,.48,.08,s*.7);return ear});
   const tr=G(hd,[0,-.12,.55],[.3,0,0]);const segs=[];let p=tr;for(let i=0;i<5;i++){const s=G(p,[0,i?-.3:0,0]);const r0=.2-i*.03,r1=.18-i*.03;zSw(s,m,[[0,.02,0],[0,-.16,0],[0,-.32,0]],[[r0],[r0*.95+r1*.05],[r1]],{m:12,cap:i===4,ol:.003});
     FM(TOR(r0-.005,.012,TAU,16),dk,s,[0,-.14,0],[PI/2,0,0],0);segs.push(s);p=s}
   FM(CYL(.1,.11,.06,12),dk,p,[0,-.33,0],null,0);const top=G(hd,[0,.8,-.1]);const tl=zTail(g,[0,2.3,-1.42],[-.3,0,0],1,.04,m,PLAIN(0x3a3a44));const back=G(g,[0,3.4,-.1]);
   return {g,legs,head:hd,hd,top,back,tail:tl,trunk:segs,ears,spd:.9,amp:.26,scale:1,u:.6,mt:{m,dk}}},
 lion:(female)=>{const g=G(null),m=PLAIN(0xe6b062),bl=PLAIN(0xf8e0b0),mn=PLAIN(0xa8521e),mn2=PLAIN(0xc87a2e);
   zSw(g,m,[[0,.92,-.86],[0,1.0,-.55],[0,.98,0],[0,1.04,.42],[0,1.06,.7]],[[.12,.12],[.33,.35],[.34,.37],[.39,.43],[.28,.32]]);
   zSw(g,bl,[[0,.78,-.4],[0,.74,.1],[0,.8,.5]],[[.22,.1],[.25,.12],[.2,.1]],{ol:0});
   const legs=[[-.21,.52,0,0],[.21,.52,PI,0],[-.21,-.56,PI,1],[.21,-.56,0,1]].map(([x,z,ph,b])=>zLeg(g,x,.95,z,.92,.085,m,'paw',ph,{back:b}));
   const hd=G(g,[0,1.3,.86]);let mane=null;if(!female){mane=G(hd,[0,0,-.06]);for(let i=0;i<18;i++){const a=i/18*TAU;const t_=G(mane,[Math.cos(a)*.3,Math.sin(a)*.3,-.05],[0,0,a-PI/2]);zSw(t_,i%2?mn:mn2,[[0,-.05,0],[0,.14,-.04],[0,.26,-.1]],[[.12,.09],[.11,.08],[.02]],{m:8,ol:.003})}
     zEllip(mane,mn,[0,0,-.14],[.44,.44,.22],.004);zSw(g,mn,[[0,1.2,.55],[0,1.0,.82],[0,.8,.8]],[[.26,.2],[.3,.22],[.18,.12]],{ol:.004})}
   zSw(hd,m,[[0,.06,-.16],[0,.05,.04],[0,-.04,.24],[0,-.08,.32]],[[.2,.19],[.28,.26],[.2,.16],[.12,.09]]);[-1,1].forEach(s=>zEllip(hd,bl,[s*.07,-.1,.3],[.09,.07,.07],0));zEllip(hd,bl,[0,-.16,.26],[.08,.05,.06],0);
   FM(new THREE.ConeGeometry(.05,.05,3),PLAIN(0x8a4a3a),hd,[0,-.03,.36],[-PI/2,0,PI],0);
   [-1,1].forEach(s=>{const e=FM(SPH(.08,10,8),m,hd,[s*.2,.24,-.02],null,.002);e.scale.set(1,1,.6);FM(SPH(.045,6,5),PLAIN(0xd8907a),hd,[s*.2,.245,.02],null,0).scale.z=.5;zEye(hd,s*.12,.1,.24,.062,s*.35,0x8a5a1a);zBlush(hd,s*.2,-.03,.24,.045,s*.6)});
   const top=G(hd,[0,.3,0]);const tl=zTail(g,[0,1.0,-.86],[-.9,0,0],.95,.025,m,mn);const back=G(g,[0,1.42,-.1]);
   return {g,legs,head:hd,hd,top,back,tail:tl,mane,spd:1.3,amp:.45,scale:female?.9:1,lazy:1,u:.28,mt:{m,mn,mn2,bl}}},
 singe:()=>{const g=G(null),m=PLAIN(0x7a4e32),f=PLAIN(0xf2c8a0);
   zSw(g,m,[[0,.5,-.2],[0,.6,-.1],[0,.74,.06],[0,.86,.14]],[[.12,.12],[.21,.21],[.23,.22],[.17,.16]]);zEllip(g,f,[0,.66,.12],[.14,.17,.09],0);
   const legs=[[-.17,.14,0,0],[.17,.14,PI,0],[-.13,-.12,PI,1],[.13,-.12,0,1]].map(([x,z,ph,b],i)=>zLeg(g,x,i<2?.8:.52,z,i<2?.8:.52,.045,m,'paw',ph,{back:b}));
   const hd=G(g,[0,1.02,.2]);zEllip(hd,m,[0,0,0],[.2,.19,.19],.004);[-1,1].forEach(s=>zEllip(hd,f,[s*.06,.03,.13],[.08,.09,.06],0));zEllip(hd,f,[0,-.06,.15],[.11,.08,.07],0);
   [-1,1].forEach(s=>{zEllip(hd,m,[s*.21,.03,0],[.075,.085,.035],.002);zEllip(hd,f,[s*.215,.03,.015],[.05,.06,.02],0);zEye(hd,s*.06,.03,.19,.04,s*.2);zBlush(hd,s*.12,-.04,.17,.03,s*.5)});
   FM(TOR(.035,.007,PI,10),PLAIN(0x5a3a2a),hd,[0,-.07,.215],[0,0,PI],0);
   const top=G(hd,[0,.19,0]);const tl=G(g,[0,.52,-.22],[-.4,0,0]);const tc=new THREE.CatmullRomCurve3([new V3(0,0,0),new V3(0,.05,-.25),new V3(0,.35,-.38),new V3(0,.55,-.22),new V3(0,.48,-.08)]);
   FM(new THREE.TubeGeometry(tc,20,.022,6),m,tl,null,null,.002);tl.userData.tip=G(tl,[0,.48,-.08]);const back=G(g,[0,.98,-.04]);
   return {g,legs,head:hd,hd,top,back,tail:tl,spd:1.6,amp:.6,scale:1,u:.2,mt:{m,f}}},
 panda:()=>{const g=G(null),w=PLAIN(0xfaf8f4),k=PLAIN(0x26232c);
   zSw(g,w,[[0,.74,-.82],[0,.86,-.5],[0,.9,0],[0,.92,.42],[0,.86,.7]],[[.24,.24],[.54,.5],[.6,.55],[.58,.55],[.34,.34]],{m:16});
   zSw(g,k,[[0,.92,.18],[0,.93,.4],[0,.88,.62]],[[.62,.57],[.61,.58],[.46,.46]],{cap:false,m:16,ol:.004});
   const legs=[[-.32,.45,0,0],[.32,.45,PI,0],[-.32,-.46,PI,1],[.32,-.46,0,1]].map(([x,z,ph,b])=>zLeg(g,x,.66,z,.66,.15,k,'paw',ph,{back:b,bend:.03}));
   const hd=G(g,[0,1.2,.82]);zEllip(hd,w,[0,0,0],[.42,.38,.38],.005);zEllip(hd,w,[0,-.12,.3],[.16,.11,.12],0);FM(SPH(.055,8,6),k,hd,[0,-.07,.41],null,0).scale.set(1.2,.8,.8);
   [-1,1].forEach(s=>{FM(SPH(.13,10,8),k,hd,[s*.29,.31,-.04],null,.002);const p=zEllip(hd,k,[s*.15,.05,.31],[.1,.13,.06],0);p.rotation.z=s*.5;zEye(hd,s*.15,.06,.35,.045,s*.2);zBlush(hd,s*.27,-.1,.28,.05,s*.7)});
   const top=G(hd,[0,.38,0]);const tl=G(g,[0,.95,-.82]);zEllip(tl,w,[0,0,0],[.09,.09,.06],0);tl.userData.tip=tl;const back=G(g,[0,1.45,-.05]);
   return {g,legs,head:hd,hd,top,back,tail:tl,spd:.7,amp:.35,scale:1,lazy:1,u:.4,mt:{w,k}}},
 ours:()=>{const g=G(null),m=PLAIN(0x7a5236),mz=PLAIN(0xc8a07a);
   zSw(g,m,[[0,.86,-.92],[0,1.02,-.56],[0,1.12,0],[0,1.24,.38],[0,1.1,.76]],[[.24,.24],[.58,.55],[.64,.6],[.62,.62],[.38,.38]],{m:16});
   /* AF : pattes qui partent de l'intérieur du corps (avant : le haut plat des pattes dépassait sous le ventre, « mal intégrées ») ; plus épaisses, un peu rentrées */
   const legs=[[-.27,.5,0,0],[.27,.5,PI,0],[-.27,-.58,PI,1],[.27,-.58,0,1]].map(([x,z,ph,b])=>{const L=zLeg(g,x,1.12,z,1.12,.19,m,'paw',ph,{back:b,bend:.03,thick:1.45});for(let c=0;c<3;c++)FM(new THREE.ConeGeometry(.02,.065,5),PLAIN(0xf0e6d0),L.p,[(c-1)*.07,-1.08,.33],[PI/2,0,0],0);return L});
   const hd=G(g,[0,1.32,1.0]);zSw(hd,m,[[0,.05,-.2],[0,.06,.02],[0,-.03,.24],[0,-.08,.4]],[[.24,.24],[.36,.33],[.22,.19],[.13,.11]],{m:14});zEllip(hd,mz,[0,-.08,.32],[.15,.11,.12],0);FM(SPH(.06,8,6),PLAIN(0x1f1c24),hd,[0,-.03,.45],null,0).scale.set(1.2,.8,.9);
   [-1,1].forEach(s=>{FM(SPH(.1,8,6),m,hd,[s*.26,.27,-.06],null,.002).scale.z=.6;FM(SPH(.06,6,5),mz,hd,[s*.26,.27,-.02],null,0).scale.z=.5;zEye(hd,s*.15,.11,.26,.05,s*.3);zBlush(hd,s*.24,-.03,.24,.05,s*.6)});
   const top=G(hd,[0,.36,-.02]);const tl=G(g,[0,1.05,-.95]);zEllip(tl,m,[0,0,0],[.08,.08,.06],0);tl.userData.tip=tl;const back=G(g,[0,1.82,.1]);
   return {g,legs,head:hd,hd,top,back,tail:tl,spd:1,amp:.4,scale:1,u:.38,mt:{m,mz}}},
 hippo:()=>{const g=G(null),m=PLAIN(0x8e7ea0),p=PLAIN(0xf2a8ba),tt=PLAIN(0xfff8ea),bl=PLAIN(0xb8a8c4);
   zSw(g,m,[[0,.86,-1.28],[0,.98,-.9],[0,1.02,0],[0,.98,.85],[0,.92,1.15]],[[.4,.34],[.86,.72],[.96,.8],[.9,.76],[.55,.5]],{m:18});zSw(g,bl,[[0,.52,-.6],[0,.46,0],[0,.5,.6]],[[.6,.2],[.7,.24],[.6,.2]],{ol:0});
   const legs=[[-.52,.78,0,0],[.52,.78,PI,0],[-.52,-.8,PI,1],[.52,-.8,0,1]].map(([x,z,ph,b])=>zLeg(g,x,.6,z,.6,.2,m,0x6a5a7a,ph,{back:b,bend:.02,thick:1.15}));
   const hd=G(g,[0,1.08,1.32]);zSw(hd,m,[[0,.12,-.24],[0,.14,.08],[0,0,.44],[0,-.04,.66]],[[.44,.38],[.5,.42],[.56,.36],[.5,.3]],{m:16});zSw(hd,p,[[0,-.2,.2],[0,-.2,.5],[0,-.18,.68]],[[.4,.06],[.48,.07],[.36,.05]],{ol:0});
   [-1,1].forEach(s=>{FM(SPH(.09,8,6),m,hd,[s*.3,.46,-.1],null,.002).scale.z=.6;FM(SPH(.11,10,8),m,hd,[s*.2,.3,.16],null,.002);zEye(hd,s*.21,.34,.24,.075,s*.3);
     FM(SPH(.08,8,6),m,hd,[s*.17,.16,.66],null,.002);FM(SPH(.035,6,5),PLAIN(0x5a4a6a),hd,[s*.17,.2,.72],null,0);FM(new THREE.ConeGeometry(.045,.13,6),tt,hd,[s*.32,-.13,.62],[PI,0,0],0);zBlush(hd,s*.4,.1,.4,.07,s*.8)});
   const top=G(hd,[0,.52,-.05]);const tl=zTail(g,[0,1.05,-1.3],[-.4,0,0],.32,.04,m,null);const back=G(g,[0,1.82,-.1]);
   return {g,legs,head:hd,hd,top,back,tail:tl,spd:.8,amp:.28,scale:1,swim:1,u:.48,mt:{m,bl}}},
 kangourou:()=>{const g=G(null),m=PLAIN(0xc87a4a),l=PLAIN(0xf6d0a8);
   zSw(g,m,[[0,.56,-.26],[0,.76,-.12],[0,1.04,.06],[0,1.3,.16]],[[.24,.27],[.33,.34],[.25,.25],[.13,.13]]);zEllip(g,l,[0,.82,.2],[.2,.28,.1],0);FM(TOR(.12,.018,PI,12),PLAIN(0xb8683a),g,[0,.68,.29],[-.2,0,PI],0);
   const legs=[-1,1].map(s=>{const p=G(g,[s*.22,.62,-.06]);zSw(p,m,[[0,.05,-.05],[0,-.14,.04],[0,-.28,-.04]],[[.12,.16],[.15,.2],[.08,.1]]);zSw(p,m,[[0,-.28,-.06],[0,-.45,-.12],[0,-.58,-.08]],[[.065],[.055],[.05]],{m:8,ol:.002});zSw(p,m,[[0,-.6,-.12],[0,-.6,.12],[0,-.6,.3]],[[.06,.04],[.06,.045],[.03,.025]],{m:8,ol:.002});return {p,ph:0,tip:G(p,[0,-.6,.2])}});
   const arms=[-1,1].map(s=>{const a=G(g,[s*.15,1.08,.2],[.7,0,s*.15]);zSw(a,m,[[0,0,0],[0,-.18,.02],[0,-.32,0]],[[.04],[.035],[.03]],{m:8,ol:.002});return a});
   const hd=G(g,[0,1.46,.24]);zSw(hd,m,[[0,.04,-.1],[0,.04,.05],[0,-.02,.18],[0,-.04,.24]],[[.11,.11],[.14,.13],[.08,.07],[.05,.04]]);FM(SPH(.03,6,5),PLAIN(0x2a2026),hd,[0,-.02,.27],null,0).scale.set(1.3,.8,.8);
   [-1,1].forEach(s=>{const e=G(hd,[s*.07,.12,-.04],[0,0,-s*.22]);zSw(e,m,[[0,0,0],[0,.14,.01],[0,.26,0]],[[.05,.025],[.06,.03],[.012]],{m:8,ol:.002});zEllip(e,l,[0,.12,.018],[.03,.08,.01],0);zEye(hd,s*.08,.06,.1,.04,s*.45);zBlush(hd,s*.1,-.01,.1,.025,s*.6)});
   const top=G(hd,[0,.15,0]);const tl=G(g,[0,.56,-.3],[-2.05,0,0]);zSw(tl,m,[[0,0,0],[0,.5,.02],[0,1.05,0]],[[.12,.14],[.08,.09],[.03]],{m:10});tl.userData.tip=G(tl,[0,1.05,0]);const back=G(g,[0,1.28,-.1]);
   return {g,legs,head:hd,hd,top,back,tail:tl,arms,spd:2.2,amp:0,scale:1,hop:1,u:.14,mt:{m,l}}},
 manchot:(emp)=>{const g=G(null),k=PLAIN(0x26232c),w=PLAIN(0xfaf8f4),o=PLAIN(0xffa030);
   zSw(g,k,[[0,.04,-.02],[0,.24,-.03],[0,.5,-.02],[0,.72,0]],[[.12,.11],[.25,.23],[.24,.21],[.13,.12]],{m:16});zSw(g,w,[[0,.08,.06],[0,.26,.08],[0,.5,.09],[0,.66,.07]],[[.12,.05],[.2,.12],[.19,.11],[.11,.06]],{ol:0});
   if(emp)zEllip(g,PLAIN(0xffd23a),[0,.62,.12],[.12,.06,.06],0);
   const hd=G(g,[0,.82,0]);zEllip(hd,k,[0,0,0],[.15,.15,.15],.003);zEllip(hd,w,[0,-.03,.075],[.105,.09,.08],0);if(emp)[-1,1].forEach(s=>zEllip(hd,PLAIN(0xffc83a),[s*.12,-.04,.02],[.035,.06,.05],0));
   FM(new THREE.ConeGeometry(.035,.14,8),o,hd,[0,-.03,.17],[PI/2,0,0],.002);
   const fl=[-1,1].map(s=>{const f=G(g,[s*.22,.52,0],[0,0,s*.22]);zSw(f,k,[[0,0,0],[0,-.15,-.01],[0,-.3,0]],[[.04,.08],[.035,.07],[.01,.02]],{m:8,ol:.002});return f});
   [-1,1].forEach(s=>{zEye(hd,s*.06,.035,.11,.032,s*.35);zBlush(hd,s*.09,-.04,.11,.024,s*.6);zEllip(g,o,[s*.08,.02,.06],[.06,.02,.09],0)});
   const top=G(hd,[0,.15,0]);const back=G(g,[0,.62,-.2]);return {g,legs:[],head:hd,hd,top,back,tail:null,flip:fl,spd:.6,amp:0,scale:1,waddle:1,u:.15,mt:{k,w}}},
 flamant:()=>{const g=G(null),p=PLAIN(0xff8ab0),dk=PLAIN(0xe8608e),wg=PLAIN(0xff6a9a);
   zSw(g,p,[[0,1.1,-.4],[0,1.15,-.15],[0,1.17,.12],[0,1.15,.3]],[[.04,.03],[.19,.17],[.2,.18],[.1,.1]]);
   const wings=[-1,1].map(s=>{const w=G(g,[s*.15,1.22,.12]);zSw(w,wg,[[0,0,0],[s*.03,0,-.25],[s*.02,-.02,-.5]],[[.05,.12],[.05,.13],[.02,.04]],{m:8,ol:.002});zEllip(w,PLAIN(0x1f1c24),[s*.02,-.02,-.48],[.03,.05,.08],0);return w});
   const legs=[-1,1].map(s=>{const lp=G(g,[s*.07,1.02,0]);FM(CYL(.017,.017,.5,6),dk,lp,[0,-.25,0],null,0);FM(SPH(.026,6,5),dk,lp,[0,-.5,0],null,0);FM(CYL(.015,.015,.5,6),dk,lp,[0,-.75,0],null,0);FM(rbox(.1,.02,.13,.01,1),dk,lp,[0,-1.01,.04],null,0);return {p:lp,ph:s>0?0:PI,tip:G(lp,[0,-1,0])}});
   const nk=G(g,[0,1.22,.28]);const c=new THREE.CatmullRomCurve3([new V3(0,0,0),new V3(0,.28,.1),new V3(0,.5,-.08),new V3(0,.72,.04)]);FM(new THREE.TubeGeometry(c,16,.034,8),p,nk,null,null,.002);
   const hd=G(nk,[0,.75,.06]);FM(SPH(.068,12,10),p,hd,null,null,.002);FM(new THREE.ConeGeometry(.028,.1,8),PLAIN(0xfff0f0),hd,[0,-.01,.085],[1.7,0,0],0);FM(new THREE.ConeGeometry(.022,.065,8),PLAIN(0x2a2026),hd,[0,-.055,.125],[2.5,0,0],0);
   [-1,1].forEach(s=>zEye(hd,s*.045,.02,.035,.021,s*1));const top=G(hd,[0,.065,0]);const back=G(g,[0,1.36,-.05]);const tl=G(g,[0,1.15,-.4]);tl.userData.tip=tl;
   return {g,legs,head:nk,hd,top,back,tail:tl,wings,spd:.6,amp:.5,scale:1,flam:1,u:.1,mt:{p,wg}}},
 tortue:()=>{const g=G(null),sh=ZT(ZTX.ecaille),sk=PLAIN(0xa8a070);
   const s=FM(new THREE.SphereGeometry(.7,22,12,0,TAU,0,PI/2),sh,g,[0,.3,0],null,.005);s.scale.set(1,.82,1.25);FM(TOR(.71,.06,TAU,32),PLAIN(0x6a5a3a),g,[0,.31,0],[PI/2,0,0],0).scale.set(1,1.25,1);
   [[0,.82,0,.2],[0,.78,.4,.16],[0,.78,-.4,.16],[.32,.72,.15,.15],[-.32,.72,.15,.15],[.32,.72,-.2,.15],[-.32,.72,-.2,.15]].forEach(([x,y,z,r])=>{const q=FM(CYL(r,r*1.1,.05,6),PLAIN(0x9a8a4a),g,[x,y-.02,z],[x*.5,0,-x*.6],.002);q.rotation.set(z*.5,0,-x*.9)});
   const legs=[[-.45,.5,0,0],[.45,.5,PI,0],[-.45,-.5,PI,1],[.45,-.5,0,1]].map(([x,z,ph,b])=>zLeg(g,x,.34,z,.32,.1,sk,'paw',ph,{back:b,bend:0,thick:1.2}));
   const hd=G(g,[0,.4,.86]);zSw(hd,sk,[[0,-.06,-.3],[0,0,-.1],[0,.06,.08],[0,.06,.22]],[[.11],[.1],[.14,.13],[.1,.09]]);[-1,1].forEach(q=>{zEye(hd,q*.09,.11,.14,.037,q*.55);zBlush(hd,q*.11,.02,.15,.025,q*.7)});
   FM(TOR(.05,.008,PI,10),PLAIN(0x4a4a2a),hd,[0,.02,.23],[0,0,PI],0);const top=G(hd,[0,.18,.05]);const back=G(g,[0,.88,0]);const tl=G(g,[0,.3,-.85]);tl.userData.tip=tl;
   return {g,legs,head:hd,hd,top,back,tail:tl,shell:s,spd:.25,amp:.35,scale:1,u:.14,mt:{sh,sk}}},
 paon:(white)=>{const g=G(null),b=PLAIN(white?0xfaf8f4:0x2a5ad8),bk=white?b:PLAIN(0x6a5a3a);
   zSw(g,b,[[0,.52,-.3],[0,.58,-.1],[0,.6,.12],[0,.62,.24]],[[.06,.05],[.17,.19],[.17,.2],[.07,.07]]);zEllip(g,bk,[0,.6,-.16],[.15,.14,.2],0);
   const legs=[-1,1].map(s=>{const lp=G(g,[s*.07,.44,0]);FM(CYL(.015,.015,.44,6),PLAIN(0x8a8a8a),lp,[0,-.22,0],null,0);return {p:lp,ph:s>0?0:PI,tip:G(lp,[0,-.44,0])}});
   const nk=G(g,[0,.64,.2]);zSw(nk,b,[[0,0,0],[0,.22,.03],[0,.42,.02]],[[.07,.075],[.05,.05],[.045]],{m:10,ol:.002});const hd=G(nk,[0,.45,.03]);FM(SPH(.075,12,10),b,hd,null,null,.002);FM(new THREE.ConeGeometry(.025,.07,6),PLAIN(0xd8c8a0),hd,[0,-.01,.09],[PI/2,0,0],0);
   [-1,1].forEach(s=>{zEye(hd,s*.05,.02,.04,.023,s*.9);FM(rbox(.02,.02,.05,.01,1),PLAIN(0xffffff),hd,[s*.06,-.02,.03],null,0)});for(let i=0;i<4;i++){FM(CYL(.004,.004,.13,4),b,hd,[(i-1.5)*.025,.12,-.01],[-.1,0,(i-1.5)*.15],0);FM(SPH(.016,6,5),b,hd,[(i-1.5)*.04,.19,-.02],null,0)}
   const tl=G(g,[0,.58,-.3]);const fan=G(tl);const fm=new THREE.MeshToonMaterial({gradientMap:grad,map:white?null:ZTX.plume,color:white?0xfaf8f4:0xffffff,side:THREE.DoubleSide});const fe=[];
   for(let i=0;i<17;i++){const a=(i/16-.5)*2.7;const f=G(fan,null,[0,0,a]);const q=new THREE.PlaneGeometry(.2,1.25,1,4);const pp=q.attributes.position;for(let j=0;j<pp.count;j++){const y=pp.getY(j);pp.setX(j,pp.getX(j)*(.5+.5*(y+.62)/1.25))}q.computeVertexNormals();
     FM(q,fm,f,[0,.62,0],null,0);fe.push(f)}fan.rotation.x=-1.4;tl.userData.tip=G(fan,[0,1.2,0]);
   const top=G(hd,[0,.2,0]);const back=G(g,[0,.76,-.05]);return {g,legs,head:nk,hd,top,back,tail:tl,fan,fe,spd:.7,amp:.5,scale:1,u:.08,mt:{b,fm}}}};
/* ---------- shared animation (zoo animals and companions) ---------- */
/* A : rig from ZB ; v : speed ; lift/rot : object that bounces / waddles (zoo : A.g ; companion : body) */
function zAnimate(A,dt,t,v,lift,rot){const k=Math.min(1,v/Math.max(.1,A.spd));A.ph=(A.ph||0)+dt*(1.5+v*4/Math.max(.4,A.scale||1));
  A.legs.forEach(l=>{l.p.rotation.x=Math.sin(A.ph+l.ph)*A.amp*k});
  if(A.hop){const h=Math.abs(Math.sin(A.ph*.5));lift.position.y=k>.2?h*.55*k*(A.hopS||1):0;A.legs.forEach(l=>l.p.rotation.x=k>.2?(h-.5)*.8:0);if(A.tail)A.tail.rotation.x=-2.05+(k>.2?(h-.5)*.4:0)}
  if(A.waddle){rot.rotation.z=Math.sin(A.ph*1.4)*.14*k+(k<.1?Math.sin(t*1.3+(A.seed||0))*.03:0);if(A.flip)A.flip.forEach((f,i)=>f.rotation.z=(i?1:-1)*(.22+Math.max(0,Math.sin(A.ph*1.4+i*PI))*.4*k+(k<.1?Math.max(0,Math.sin(t*2+(A.seed||0)))*.15:0)))}
  if(A.flam&&k<.05){A.legs[0].p.rotation.x=0;A.legs[1].p.rotation.x=-1.2+Math.sin(t*.3)*.02}
  if(A.head){const ud=A.head.userData;if(ud.rx0==null)ud.rx0=A.head.rotation.x;A.head.rotation.y=k<.1?Math.sin(t*.5+(A.seed||0))*.5:0;if(!A.flam&&!A.hop)A.head.rotation.x=ud.rx0+Math.sin(A.ph*2)*.04*k+(k<.1?Math.sin(t*.4+(A.seed||0))*.06:0)}
  if(A.ears)A.ears.forEach((e,i)=>e.rotation.y=(i?1:-1)*(.45+.25*Math.max(0,Math.sin(t*1.6+(A.seed||0)))));
  if(A.tail&&!A.hop)A.tail.rotation.z=Math.sin(t*2+(A.seed||0))*.35;if(A.trunk)A.trunk.forEach((s,i)=>s.rotation.x=Math.sin(t*1.2+(A.seed||0)+i*.6)*.18*(i+1)*.5);
  if(A.fx)A.fx.forEach(f=>f(dt,t,v))}
/* zoo animals : merge the parts that never move against each other (fewer things to draw) ; uses mergeStatic (fair.js) */
function zMergeRig(A){const J=new Set([A.g]);const add=o=>{if(o&&o.isObject3D)J.add(o)};A.legs.forEach(l=>add(l.p));add(A.head);add(A.tail);(A.trunk||[]).forEach(add);(A.ears||[]).forEach(add);add(A.fan);(A.wings||[]).forEach(add);(A.flip||[]).forEach(add);(A.arms||[]).forEach(add);
  J.forEach(j=>mergeStatic(j,new Set([...J].filter(o=>o!==j))))}
/* ================= ÉVOLUTIONS ÉLÉMENTAIRES (forme 3 des compagnons du parc) ================= */
/* petites pièces animées (dans l'espace du modèle, tailles en mètres « réels » de l'animal) */
const zGlow=(c,op=.85)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op,depthWrite:false});
const zFX=o=>{o.userData.fx=1;o.traverse(n=>{n.castShadow=false});return o};
function zFlame(par,s,pos,rot){const f=zFX(G(par,pos,rot));[[0xff3a1a,.8,1],[0xff8a1a,.9,.72],[0xffe25a,1,.45]].forEach(([c,op,k],i)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(.32*s*k,1.3*s*k,9),zGlow(c,op));m.position.y=.55*s*k;m.renderOrder=6+i;f.add(m);
    const b=new THREE.Mesh(new THREE.SphereGeometry(.32*s*k,10,8),zGlow(c,op));b.scale.y=.8;b.renderOrder=6+i;f.add(b)});f.userData.ph=Math.random()*9;return f}
function zBolt(par,len,c,pos,rot){const b=zFX(G(par,pos,rot)),mt=zGlow(c||0xffe94a,1);let x=0,y=0;const n=5;for(let i=0;i<n;i++){const nx=(i%2?-1:1)*len*.14,ny=y+len/n;const L=Math.hypot(nx-x,ny-y);
    const m=new THREE.Mesh(new THREE.BoxGeometry(len*.07,L,len*.04),mt);m.position.set((x+nx)/2,(y+ny)/2,0);m.rotation.z=-Math.atan2(nx-x,ny-y);b.add(m);x=nx;y=ny}return b}
function zLeaf(par,s,c,pos,rot){const sh=new THREE.Shape();sh.moveTo(0,0);sh.quadraticCurveTo(.5*s,.5*s,0,1.3*s);sh.quadraticCurveTo(-.5*s,.5*s,0,0);const m=FM(new THREE.ShapeGeometry(sh,6),new THREE.MeshToonMaterial({color:c||0x4fb84a,gradientMap:grad,side:THREE.DoubleSide}),par,pos,rot,0);zFX(m);return m}
function zCrystal(par,s,c,pos,rot,op=.85){const m=FM(new THREE.OctahedronGeometry(s,0),new THREE.MeshToonMaterial({color:c,gradientMap:grad,emissive:new THREE.Color(c).multiplyScalar(.35),transparent:true,opacity:op}),par,pos,rot,.002);m.scale.set(.6,1.6,.6);zFX(m);return m}
function zStar(par,s,c,pos){const sh=new THREE.Shape();for(let i=0;i<10;i++){const a=i/10*TAU+PI/2,r=i%2?s*.42:s;i?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(Math.cos(a)*r,Math.sin(a)*r)}const m=new THREE.Mesh(new THREE.ShapeGeometry(sh),new THREE.MeshBasicMaterial({color:c||0xffe46a,side:THREE.DoubleSide}));if(pos)m.position.set(...pos);par.add(m);return zFX(m)}
function zCloud(par,s,pos,c){const g=zFX(G(par,pos));[[0,0,0,1],[.8,-.1,.1,.75],[-.8,-.1,0,.8],[.35,.35,0,.7],[-.4,.3,-.1,.65],[0,-.15,.5,.7],[0,-.1,-.5,.7]].forEach(([x,y,z,r])=>FM(SPH(s*r*.6,12,10),PLAIN(c||0xffffff),g,[x*s,y*s,z*s],null,.003));return g}
function zOrb(par,r,c,pos){const g=zFX(G(par,pos));const m=new THREE.Mesh(SPH(r,14,12),new THREE.MeshToonMaterial({color:c,gradientMap:grad,transparent:true,opacity:.75,emissive:new THREE.Color(c).multiplyScalar(.3)}));g.add(m);const h=new THREE.Mesh(SPH(r*.25,8,6),LIT(0xffffff));h.position.set(-r*.35,r*.4,r*.6);g.add(h);return g}
function zRibbon(par,len,w,cols,pos,rot){const q=new THREE.PlaneGeometry(w,len,1,14);q.translate(0,-len/2,0);const pc=q.attributes.position,col=[];for(let i=0;i<pc.count;i++){const t=-pc.getY(i)/len,c=new THREE.Color(cols[0]).lerp(new THREE.Color(cols[1]),t);col.push(c.r,c.g,c.b)}
  q.setAttribute('color',new THREE.Float32BufferAttribute(col,3));const m=new THREE.Mesh(q,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.7,side:THREE.DoubleSide,depthWrite:false}));if(pos)m.position.set(...pos);if(rot)m.rotation.set(...rot);par.add(m);m.userData.y0=Float32Array.from(pc.array);return zFX(m)}
/* recolour : material → new colour (or texture), on a clone so the zoo animals keep their own colours */
function zRecolor(g,map){const done=new Map();g.traverse(o=>{if(!o.isMesh||o.userData.ol||o.userData.eye||o.userData.fx)return;const r=map.get(o.material);if(!r)return;let c=done.get(o.material);
  if(!c){c=o.material.clone();if(r.map!==undefined){c.map=r.map;c.needsUpdate=true}if(r.c!=null)c.color.set(r.c);if(r.e)c.emissive=new THREE.Color(r.e);done.set(o.material,c)}o.material=c})}
const wp_=new V3();
/* each element : name shown to the player, recolouring, parts (with their animation) and particles */
const ZELEM={
 feu:{nom:'Feu',fx:(A,P,E)=>{const u=A.u,mt=A.mt;const rc=new Map();rc.set(mt.m,{c:0xf2a040});if(mt.mn)rc.set(mt.mn,{c:0xd8321a});if(mt.mn2)rc.set(mt.mn2,{c:0xff7a1a});if(mt.bl)rc.set(mt.bl,{c:0xffe0a0});zRecolor(A.g,rc);
   const fl=[];const ring=A.mane||A.hd;for(let i=0;i<12;i++){const a=i/12*TAU;fl.push(zFlame(ring,u*.55,[Math.cos(a)*u*1.2,Math.sin(a)*u*1.2,-u*.3],[0,0,a-PI/2]))}
   const tt=A.tail&&A.tail.userData.tip;if(tt)fl.push(zFlame(tt,u*.7,[0,-u*.2,0],[PI,0,0]));A.legs.forEach(l=>fl.push(zFlame(l.tip,u*.32,[0,u*.05,0])));
   E.up.push((dt,t)=>fl.forEach((f,i)=>{const k=1+.28*Math.sin(t*13+i*1.7+f.userData.ph)+.12*Math.sin(t*23+i);f.scale.set(1-.12*(k-1),k,1-.12*(k-1))}));
   E.emit=(t,W,H)=>{A.top.getWorldPosition(wp_);PA.emit(wp_.x+rnd(-.1,.1)*W,wp_.y,wp_.z+rnd(-.1,.1)*W,rnd(-.2,.2),rnd(.6,1.2),rnd(-.2,.2),{c:Math.random()<.5?0xff5a1a:0xffd23a,s:.05+.04*H,life:.6,gr:-.8})}}},
 foudre:{nom:'Éclair',fx:(A,P,E)=>{const u=A.u,mt=A.mt;zRecolor(A.g,new Map([[mt.m,{map:ZTX.zebreF}]]));const bolts=[];
   for(let i=0;i<5;i++)bolts.push(zBolt(A.head,u*1.6,0xffe94a,[0,i*u*.75-u*.2,-u*.6+i*u*.3],[-.6,0,PI]));
   const tt=A.tail.userData.tip;const tb=zBolt(tt,u*2,0xffe94a,[0,0,0],[PI,0,0]);bolts.push(tb);const fl=[];
   for(let i=0;i<4;i++){const f=zBolt(A.g,u*3.2,0xbfeaff,[rnd(-1,1)*u*3,u*4+i*u,rnd(-1,1)*u*4],[rnd(-.5,.5),rnd(0,TAU),rnd(-.4,.4)]);f.visible=false;fl.push(f)}
   E.up.push((dt,t)=>{bolts.forEach((b,i)=>{b.scale.x=1+.3*Math.sin(t*30+i*2)});fl.forEach((f,i)=>{f.visible=Math.sin(t*9+i*2.3)>.93})});
   E.emit=(t,W,H)=>{A.back.getWorldPosition(wp_);PA.emit(wp_.x+rnd(-.3,.3)*W,wp_.y+rnd(-.2,.1)*H,wp_.z+rnd(-.3,.3)*W,rnd(-.6,.6),rnd(-.2,.6),rnd(-.6,.6),{c:Math.random()<.6?0xfff04a:0xbfeaff,s:.05+.03*H,life:.25,h:1})}}},
 eau:{nom:'Eau',fx:(A,P,E)=>{const u=A.u,mt=A.mt;zRecolor(A.g,new Map([[mt.m,{c:0x6ab0f0}],[mt.dk,{c:0x3a7ad8}]]));const orbs=[];
   for(let i=0;i<5;i++)orbs.push(zOrb(A.g,u*.22,i%2?0x5ad0ff:0x3a8aff,[0,0,0]));
   const fin=G(A.back);for(let i=0;i<5;i++){const f=FM(new THREE.ConeGeometry(u*.22,u*.6,4),new THREE.MeshToonMaterial({color:0x7ae0ff,gradientMap:grad,transparent:true,opacity:.8}),fin,[0,u*.15,(i-2)*u*.35],[-.5,0,0],.002);f.scale.z=.3;zFX(f)}
   const tip=A.trunk?A.trunk[A.trunk.length-1]:A.hd;const by=A.back.position.y;
   E.up.push((dt,t)=>orbs.forEach((o,i)=>{const a=t*1.2+i/orbs.length*TAU;o.position.set(Math.cos(a)*u*2.6,by*.55+Math.sin(t*2+i)*u*.4,Math.sin(a)*u*2.6)}));
   E.emit=(t,W,H)=>{tip.getWorldPosition(wp_);if(Math.sin(t*1.3)>.2)PA.emit(wp_.x,wp_.y,wp_.z,rnd(-.3,.3),rnd(1.2,2)*H,rnd(.2,.6),{c:Math.random()<.5?0x7ad8ff:0xffffff,s:.06+.03*H,life:.8,g:3*H,h:4});
     else{A.back.getWorldPosition(wp_);PA.emit(wp_.x+rnd(-.3,.3)*W,wp_.y,wp_.z+rnd(-.3,.3)*W,0,rnd(.3,.6),0,{c:0xbfeaff,s:.05,life:1,h:4})}}}},
 plante:{nom:'Plante',fx:(A,P,E)=>{const u=A.u,mt=A.mt;zRecolor(A.g,new Map([[mt.sh,{map:ZTX.mousse}],[mt.sk,{c:0x8ac070}]]));const tr=G(A.back,[0,-u*.6,0]);tr.scale.setScalar(2.2);zFX(tr);
   FM(CYL(u*.18,u*.28,u*2.2,8),WOOD(0x7a5030),tr,[0,u*1.1,0],[0,0,.05],.003);const cr=[];[[0,2.5,0,1.3],[.7,2.1,.3,.9],[-.7,2.15,-.2,.95],[0,2.2,-.7,.8],[0,2.1,.7,.8]].forEach(([x,y,z,r])=>cr.push(FM(SPH(u*r*.75,12,10),PLAIN([0x4fa83a,0x5ab848,0x3f9a32][cr.length%3]),tr,[x*u,y*u,z*u],null,.004)));
   for(let i=0;i<7;i++){const a=i/7*TAU;const f=G(tr,[Math.cos(a)*u*.95,u*2.35+Math.sin(i*2)*u*.3,Math.sin(a)*u*.95]);for(let k=0;k<5;k++)FM(SPH(u*.09,6,5),PLAIN([0xff8ac8,0xffd84a,0xffffff][i%3]),f,[Math.cos(k/5*TAU)*u*.1,0,Math.sin(k/5*TAU)*u*.1],null,0);FM(SPH(u*.07,6,5),PLAIN(0xffc83a),f,[0,u*.02,0],null,0)}
   for(let i=0;i<8;i++){const a=i/8*TAU;zLeaf(A.back,u*.5,i%2?0x5ac04a:0x3f9a32,[Math.cos(a)*u*2.6,-u*1.2,Math.sin(a)*u*3.2],[-.9,a+PI/2,0])}
   zLeaf(A.top,u*.6,0x6ad05a,[0,0,0],[-.4,0,.3]);zLeaf(A.top,u*.5,0x4fb84a,[0,0,0],[-.4,0,-.5]);
   E.up.push((dt,t)=>{tr.rotation.z=Math.sin(t*1.1)*.05;cr.forEach((c,i)=>c.scale.setScalar(1+.04*Math.sin(t*2+i)))});
   E.emit=(t,W,H)=>{A.back.getWorldPosition(wp_);PA.emit(wp_.x+rnd(-.4,.4)*W,wp_.y+H*.4,wp_.z+rnd(-.4,.4)*W,rnd(-.2,.2),rnd(-.1,.2),rnd(-.2,.2),{c:Math.random()<.6?0x6ad05a:0xff9ad0,s:.06+.03*H,life:1.6,g:.4,h:3,sw:1})}}},
 glace:{nom:'Glace',fx:(A,P,E)=>{const u=A.u,mt=A.mt;zRecolor(A.g,new Map([[mt.k,{c:0x2a4a8a}],[mt.w,{c:0xeaf8ff}]]));const cr=[];
   for(let i=0;i<5;i++){const a=(i/4-.5)*1.6;cr.push(zCrystal(A.top,u*(i===2?.6:.42),0xaee8ff,[Math.sin(a)*u*.5,u*.15,-Math.abs(a)*u*.1],[0,0,-a*.6]))}
   for(let i=0;i<3;i++)cr.push(zCrystal(A.back,u*.5,0x8ad8ff,[0,i*u*.4,-u*.2-i*u*.05],[-.6,0,0]));
   const scarf=FM(TOR(u*.95,u*.17,TAU,20),PLAIN(0x5ab0ff),A.g,[0,A.hd.parent===A.g?A.hd.position.y-u*.9:u*4.6,0],[PI/2,0,0],.003);zFX(scarf);
   const fl=[];for(let i=0;i<6;i++)fl.push(zStar(A.g,u*.18,0xdff6ff,[0,0,0]));
   E.up.push((dt,t)=>{fl.forEach((f,i)=>{const a=t*.9+i/6*TAU;f.position.set(Math.cos(a)*u*3,u*3+Math.sin(t*2+i)*u*1.5,Math.sin(a)*u*3);f.rotation.y=t*2+i;f.rotation.z=t});cr.forEach((c,i)=>c.material.opacity=.7+.2*Math.sin(t*3+i))});
   E.emit=(t,W,H)=>{A.top.getWorldPosition(wp_);PA.emit(wp_.x+rnd(-.6,.6)*W,wp_.y+.2*H,wp_.z+rnd(-.6,.6)*W,rnd(-.1,.1),rnd(-.3,-.1),rnd(-.1,.1),{c:0xffffff,s:.05+.03*H,life:1.4,h:5,sw:1})}}},
 /* AO2 : girafe cosmique refaite : pelage de nébuleuse aux lignes dorées, étoiles au bout des ossicônes, petite couronne d'étoiles qui tourne au-dessus de la tête */
 cosmos:{nom:'Cosmos',fx:(A,P,E)=>{const u=A.u,mt=A.mt,rc=new Map([[mt.m,{map:ZTX.girafeC,e:0x140a34}],[mt.cr,{c:0xe0d4ff,e:0x1a1040}]]);
   if(mt.l)rc.set(mt.l,{map:ZTX.girafeCL,e:0x140a34});if(mt.mn)rc.set(mt.mn,{c:0xd0b0ff,e:0x6a3ac0});if(mt.os)rc.set(mt.os,{c:0x6a4ac8,e:0x1a0a40});if(mt.k)rc.set(mt.k,{c:0x2a1a5a});zRecolor(A.g,rc);
   const st=(A.oss||[]).map((o,i)=>{o.visible=false;return zStar(o.parent,u*.26,i?0xffe46a:0xfff4c0,[o.position.x,o.position.y,o.position.z])});
   const cw=zFX(G(A.hd,[0,u*1.25,-u*.2])),cs=[];for(let i=0;i<6;i++)cs.push(zStar(cw,u*(.12+.05*(i%2)),[0xffe46a,0xffffff,0xff9ae0][i%3],[0,0,0]));
   const tt=A.tail.userData.tip,co=zOrb(tt,u*.22,0xb8a0ff,[0,-u*.25,0]);
   E.up.push((dt,t)=>{cs.forEach((s,i)=>{const a=i/6*TAU+t*.8;s.position.set(Math.cos(a)*u*1.25,Math.sin(t*2+i)*u*.12,Math.sin(a)*u*1.25);s.rotation.y=t*2});st.forEach((s,i)=>{s.rotation.y=t*1.5;s.scale.setScalar(1+.15*Math.sin(t*4+i))});co.scale.setScalar(1+.12*Math.sin(t*3))});
   E.emit=(t,W,H)=>{A.back.getWorldPosition(wp_);PA.emit(wp_.x+rnd(-.5,.5)*W,wp_.y+rnd(-.3,.4)*H,wp_.z+rnd(-.5,.5)*W,0,rnd(.05,.2),0,{c:[0xffffff,0xffe46a,0xc8a8ff][Math.floor(Math.random()*3)],s:.04+.03*H,life:1.2,h:1})}}},
 nuage:{nom:'Nuage',fx:(A,P,E)=>{const u=A.u,mt=A.mt;zRecolor(A.g,new Map([[mt.m,{c:0xe8d8c0}],[mt.f,{c:0xfff4e6}]]));const cl=zCloud(A.g,u*1.6,[0,u*.3,0],0xffffff);
   const band=FM(TOR(u*1.02,u*.09,TAU,20),PLAIN(0x7ac8ff),A.hd,[0,u*.25,0],[PI/2-.15,0,0],.002);zFX(band);const pu=[];[-1,1].forEach(s=>pu.push(zCloud(A.g,u*.45,[s*u*1.3,u*4.4,u*.2],0xf4fbff)));
   E.lift=u*1.3;E.up.push((dt,t)=>{cl.position.y=u*.3+Math.sin(t*2)*u*.12;cl.rotation.y=t*.3;pu.forEach((p,i)=>p.position.y=u*4.4+Math.sin(t*2.4+i*2)*u*.15)});
   E.emit=(t,W,H)=>{cl.getWorldPosition(wp_);PA.emit(wp_.x+rnd(-.5,.5)*W,wp_.y,wp_.z+rnd(-.5,.5)*W,rnd(-.2,.2),rnd(-.05,.05),rnd(-.2,.2),{c:0xffffff,s:.09+.05*H,life:1,h:0})}}},
 eclipse:{nom:'Éclipse',fx:(A,P,E)=>{const u=A.u,mt=A.mt;zRecolor(A.g,new Map([[mt.k,{c:0x3a1a6a,e:0x1a0a3a}],[mt.w,{c:0xfff8ec,e:0x3a3020}]]));
   const sun=zOrb(A.g,u*.3,0xffd84a,[0,0,0]),moon=zOrb(A.g,u*.3,0x5a3aa0,[0,0,0]);const cm=G(A.top,[0,-u*.25,u*.55]);zFX(cm);const sh=new THREE.Shape();sh.absarc(0,0,u*.2,PI*.3,PI*1.7,false);sh.absarc(u*.08,0,u*.15,PI*1.6,PI*.4,true);
   const c=new THREE.Mesh(new THREE.ShapeGeometry(sh),new THREE.MeshBasicMaterial({color:0xffe46a,side:THREE.DoubleSide}));c.rotation.z=PI/2;cm.add(c);
   const by=A.back.position.y;E.up.push((dt,t)=>{const a=t*1.6;sun.position.set(Math.cos(a)*u*2.4,by+Math.sin(a*2)*u*.3,Math.sin(a)*u*2.4);moon.position.set(-Math.cos(a)*u*2.4,by-Math.sin(a*2)*u*.3,-Math.sin(a)*u*2.4)});
   E.emit=(t,W,H)=>{(Math.random()<.5?sun:moon).getWorldPosition(wp_);PA.emit(wp_.x,wp_.y,wp_.z,rnd(-.1,.1),rnd(-.1,.1),rnd(-.1,.1),{c:Math.random()<.5?0xffe46a:0x8a5ad8,s:.05+.03*H,life:.7,h:1})}}},
 roche:{nom:'Roche',fx:(A,P,E)=>{const u=A.u,mt=A.mt;zRecolor(A.g,new Map([[mt.m,{c:0x8a7a6a}],[mt.mz,{c:0xb8a890}]]));const rk=[];
   [[0,0,0,.55],[.45,-.15,.4,.4],[-.45,-.15,.4,.4],[.4,-.2,-.45,.38],[-.4,-.2,-.45,.38],[0,-.05,.75,.35],[0,-.1,-.8,.35]].forEach(([x,y,z,r],i)=>{const m=FM(new THREE.DodecahedronGeometry(u*r*1.5,0),tm(0x8a8478,'stone'),A.back,[x*u*1.6,y*u,z*u*1.4],[i,i*2,0],.004);m.scale.y=.75;zFX(m);rk.push(m)});
   const cr=[];for(let i=0;i<4;i++)cr.push(zCrystal(A.back,u*.45,[0xb88aff,0x8ad8ff,0xff9ad0,0xb88aff][i],[(i-1.5)*u*.4,u*.5,(i%2-.5)*u*.6],[(i%2-.5)*.6,0,(i-1.5)*.3]));
   FM(new THREE.DodecahedronGeometry(u*.2,0),tm(0x8a8478,'stone'),A.top,[0,0,0],null,.003);zFX(A.top.children[A.top.children.length-1]);
   E.up.push((dt,t)=>cr.forEach((c,i)=>c.material.opacity=.75+.2*Math.sin(t*2.5+i)));
   E.emit=(t,W,H,P_)=>{if(P_&&P_.spd>.5&&Math.random()<.6){const v=P_.root.position;PA.emit(v.x+rnd(-.3,.3)*W,v.y+.05,v.z+rnd(-.3,.3)*W,rnd(-.3,.3),rnd(.2,.5),rnd(-.3,.3),{c:0xb8a890,s:.08+.04*H,life:.6,g:2})}else{A.back.getWorldPosition(wp_);PA.emit(wp_.x+rnd(-.2,.2)*W,wp_.y+.3*H,wp_.z,0,rnd(.1,.3),0,{c:0xd8b8ff,s:.04+.02*H,life:.8,h:1})}}}},
 lave:{nom:'Lave',fx:(A,P,E)=>{const u=A.u,mt=A.mt;zRecolor(A.g,new Map([[mt.m,{map:ZTX.lave,c:0xa09098,e:0x2a0800}],[mt.bl,{c:0x5a3a3a}]]));
   const v=G(A.back,[0,-u*.25,0]);zFX(v);FM(new THREE.CylinderGeometry(u*.35,u*.9,u*.9,12,1,true),tm(0x4a3a3a,'stone'),v,[0,u*.45,0],null,.004);const lv=new THREE.Mesh(new THREE.CircleGeometry(u*.36,14),LIT(0xff7a1a));lv.rotation.x=-PI/2;lv.position.y=u*.86;v.add(lv);
   const gl=[];for(let i=0;i<6;i++){const m=new THREE.Mesh(SPH(u*.08,8,6),LIT(0xffa02a));m.position.set(rnd(-1,1)*u*.9,rnd(-.6,.2)*u,rnd(-1,1)*u*1.2);A.back.add(m);zFX(m);gl.push(m)}
   E.up.push((dt,t)=>{lv.material.color.setHSL(.06+.03*Math.sin(t*4),1,.55);gl.forEach((m,i)=>m.scale.setScalar(.8+.3*Math.sin(t*5+i)))});
   E.emit=(t,W,H)=>{lv.getWorldPosition(wp_);if(Math.random()<.5)PA.emit(wp_.x,wp_.y,wp_.z,rnd(-.3,.3),rnd(.8,1.6)*H,rnd(-.3,.3),{c:Math.random()<.5?0xff5a1a:0xffd23a,s:.06+.03*H,life:.9,g:2*H});else PA.emit(wp_.x,wp_.y+.1,wp_.z,rnd(-.1,.1),rnd(.3,.6),rnd(-.1,.1),{c:0x6a6a74,s:.12+.06*H,life:1.6,gr:-.2})}}},
 vent:{nom:'Vent',fx:(A,P,E)=>{const u=A.u,mt=A.mt;zRecolor(A.g,new Map([[mt.m,{c:0x6ac8a8}],[mt.l,{c:0xe8fff4}]]));const rg=[];
   const tt=A.tail.userData.tip;for(let i=0;i<4;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(u*(1.6-i*.3),u*.06,5,24,TAU*.75),zGlow(0xe8fff8,.75));r.rotation.x=PI/2;r.position.y=-i*u*1.4;const w=zFX(G(tt,[0,0,0]));w.add(r);rg.push(w)}
   A.arms.forEach(a=>{const r=new THREE.Mesh(new THREE.TorusGeometry(u*.6,u*.04,5,20,TAU*.7),zGlow(0xe8fff8,.7));r.position.y=-u*2.3;r.rotation.x=PI/2;const w=zFX(G(a));w.add(r);rg.push(w)});
   [-1,1].forEach(s=>zLeaf(A.top,u*.8,0x8ae0c0,[s*u*.4,-u*.1,-u*.3],[-.6,0,-s*.7]));
   E.up.push((dt,t)=>rg.forEach((w,i)=>{w.rotation.y=t*(6+i)*(i%2?1:-1)}));
   E.emit=(t,W,H)=>{tt.getWorldPosition(wp_);const a=t*8;PA.emit(wp_.x+Math.cos(a)*.3*W,wp_.y+rnd(-.2,.2)*H,wp_.z+Math.sin(a)*.3*W,Math.cos(a+PI/2)*.8,rnd(.2,.5),Math.sin(a+PI/2)*.8,{c:Math.random()<.5?0xffffff:0x8ae0c0,s:.05+.03*H,life:.7,h:3})}}},
 aurore:{nom:'Aurore',fx:(A,P,E)=>{const u=A.u,mt=A.mt;zRecolor(A.g,new Map([[mt.p,{c:0xd88aff}],[mt.wg,{c:0x8a7aff}]]));const rb=[];
   A.wings.forEach((w,i)=>{rb.push(zRibbon(w,u*9,u*1.6,[0x7affc8,0xc87aff],[0,-u*.5,-u*5],[-PI/2+.3,0,0]))});rb.push(zRibbon(A.tail,u*10,u*2,[0xff9ae0,0x7ac8ff],[0,0,0],[-PI/2-.4,0,0]));
   const halo=new THREE.Mesh(new THREE.TorusGeometry(u*.9,u*.1,6,24),zGlow(0xfff0a0,.8));halo.rotation.x=PI/2;halo.position.y=u*.6;A.top.add(halo);zFX(halo);
   E.up.push((dt,t)=>rb.forEach((r,k)=>{const p=r.geometry.attributes.position,y0=r.userData.y0;for(let i=0;i<p.count;i++){const y=y0[i*3+1];p.setZ(i,Math.sin(t*3+y*1.5/u*.2+k)*(-y)*.25)}p.needsUpdate=true}));
   E.emit=(t,W,H)=>{A.back.getWorldPosition(wp_);PA.emit(wp_.x+rnd(-.3,.3)*W,wp_.y,wp_.z+rnd(-.3,.3)*W,0,rnd(.1,.3),0,{c:[0x7affc8,0xc87aff,0xff9ae0][Math.floor(Math.random()*3)],s:.05+.03*H,life:1.2,h:1})}}},
 prisme:{nom:'Cristal',fx:(A,P,E)=>{const u=A.u,mt=A.mt;zRecolor(A.g,new Map([[mt.b,{c:0xe8f4ff}]]));A.fe.forEach((f,i)=>{f.children.forEach(c=>c.visible=false);const c=zCrystal(f,u*1.1,new THREE.Color().setHSL(i/A.fe.length,.75,.68).getHex(),[0,u*8,0],null,.8);c.scale.set(.45,5.5,.2)});
   const cr=zCrystal(A.top,u*.5,0xff9ae0,[0,u*.6,0]);E.up.push((dt,t)=>{A.fe.forEach((f,i)=>{const c=f.children[f.children.length-1];c.material.color.setHSL((i/A.fe.length+t*.08)%1,.75,.68)});cr.rotation.y=t*2});
   E.emit=(t,W,H)=>{A.tail.userData.tip.getWorldPosition(wp_);PA.emit(wp_.x+rnd(-.5,.5)*W,wp_.y+rnd(-.3,.3)*H,wp_.z,0,rnd(.05,.2),0,{c:new THREE.Color().setHSL(Math.random(),.8,.7).getHex(),s:.05+.03*H,life:1,h:1})}}}};
/* ---------- they all become companions (added at the END of PETS) ---------- */
const ZPETS=[
 {n:'Girafe',b:'girafe',h:1.7,p:1200,el:'cosmos',forms:['Girafon','Girafe','Girafe Cosmique']},
 {n:'Zèbre',b:'zebre',h:1,p:800,el:'foudre',forms:['Bébé zèbre','Zèbre','Zèbre Tonnerre']},
 {n:'Éléphant',b:'elephant',h:1.25,p:1400,el:'eau',forms:['Éléphanteau','Éléphant','Éléphant Cascade']},
 {n:'Lion',b:'lion',h:.9,p:1300,el:'feu',forms:['Lionceau','Lion','Lion Brasier']},
 {n:'Singe',b:'singe',h:.62,p:600,el:'nuage',forms:['Bébé singe','Singe','Singe Nuage']},
 {n:'Panda géant',b:'panda',h:.8,p:1100,el:'eclipse',forms:['Bébé panda','Panda géant','Panda Éclipse']},
 {n:'Ours brun',b:'ours',h:.9,p:1000,el:'roche',forms:['Ourson','Ours brun','Ours Rocher']},
 {n:'Hippopotame',b:'hippo',h:.75,p:1000,el:'lave',forms:['Bébé hippo','Hippopotame','Hippo Volcan']},
 {n:'Kangourou',b:'kangourou',h:1,p:900,el:'vent',forms:['Petit kangourou','Kangourou','Kangourou Tornade']},
 {n:'Manchot',b:'manchot',h:.55,p:500,el:'glace',forms:['Poussin manchot','Manchot','Manchot Blizzard']},
 {n:'Flamant rose',b:'flamant',h:1,p:700,el:'aurore',forms:['Petit flamant','Flamant rose','Flamant Aurore']},
 {n:'Tortue géante',b:'tortue',h:.42,p:600,el:'plante',forms:['Bébé tortue','Tortue géante','Tortue Forêt']},
 {n:'Paon',b:'paon',h:.8,p:800,el:'prisme',forms:['Paonneau','Paon','Paon Prisme']}];
const ZPET0=PETS.length;
ZPETS.forEach(f=>{PETS.push({n:f.n,k:'zoo',size:1,p:f.p,fx:0});FORMS.push(f.forms);ADULT.push({});BABY.push({})});
const zPetOf=n=>ZPET0+ZPETS.findIndex(f=>f.n===n);
{const _b=buildPetModel;buildPetModel=function(i,st){const zp=ZPETS[i-ZPET0];if(!zp)return _b(i,st);
  const root=G(null),sk=G(root),body=G(sk);sk.scale.setScalar([.55,.8,1][st]);
  const P={D:Object.assign({},PETS[i]),idx:i,form:FORMS[i][st],st,root,sk,legs:[],wings:[],ears:[],phase:0,spd:0,yaw:0,trick:0,y:0,vy:0,sway:new THREE.Vector2(),swv:new THREE.Vector2(),fx:[],drawFace(){},glb:{anim:{}},acts:{}};
  const A=ZB[zp.b]();A.seed=i;const m=A.g;
  if(st===0)A.hd.scale.multiplyScalar(1.3);/* bébés : grosse tête */
  /* normalise to the wanted height, feet on the ground (the elemental parts are ignored) */
  m.updateMatrixWorld(true);const bb=new THREE.Box3();m.traverse(o=>{if(o.isMesh&&!o.userData.ol){let p=o,fx=false;while(p&&p!==m){if(p.userData.fx){fx=true;break}p=p.parent}if(!fx)bb.expandByObject(o)}});
  const sz=bb.getSize(new V3()),s=zp.h/Math.max(.01,sz.y);m.scale.setScalar(s);m.position.set(-(bb.min.x+sz.x/2)*s,-bb.min.y*s,-(bb.min.z+sz.z/2)*s);body.add(m);P.model=m;P.zA=A;
  /* forme 3 : évolution élémentaire */
  const E={up:[],emit:null,lift:0};if(st===2&&ZELEM[zp.el]){ZELEM[zp.el].fx(A,P,E);P.elem=zp.el;m.position.y+=E.lift*s}
  const sc=[.55,.8,1][st];P.anim=(dt,t,P_,happy)=>{const sp=P_.spd;body.position.y=0;body.rotation.set(0,0,0);zAnimate(A,dt,t,sp*1.4,body,body);
    if(A.fan&&!P_.elem)A.fan.rotation.x=happy||sp<.05&&Math.sin(t*.3+i)>.6?lerp(A.fan.rotation.x,-.2,Math.min(1,dt*3)):lerp(A.fan.rotation.x,-1.4,Math.min(1,dt*2));
    if(A.fan&&P_.elem)A.fan.rotation.x=lerp(A.fan.rotation.x,-.25,Math.min(1,dt*3));/* le paon prisme garde sa roue ouverte */
    if(happy&&sp<.25){body.position.y=Math.abs(Math.sin(t*7))*.14;body.rotation.y=Math.sin(t*5)*.25}
    E.up.forEach(f=>f(dt,t));if(E.emit&&P_.root.parent&&Math.random()<.45)E.emit(t,zp.h*sc*.6,zp.h*sc,P_)};
  return P}}
