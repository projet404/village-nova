'use strict';
/* ===== O9 : bulles de savon transparentes avec reflets arc-en-ciel, qui flottent et qu'on fait éclater
   (en les touchant du doigt / clic, ou en marchant dedans). On en fait avec la baguette « Bulles » (accessoire)
   ou avec « Faire des bulles » du menu Actions. S7 : chaque bulle éclatée par le joueur rapporte 5 points.
   S9 : en géant(e), bulles géantes, soufflées devant le visage (et plus dans la tête), qui ne s'éclatent pas toutes seules. ===== */
const BUL={list:[],t:0,max:45};
BUL.geo=new THREE.SphereGeometry(1,24,16);
BUL.mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:{value:0}},
 vertexShader:`varying vec3 vN;varying vec3 vV;varying vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=position;vN=normalize(mat3(modelMatrix)*normal);vV=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`uniform float uT;varying vec3 vN;varying vec3 vV;varying vec3 vP;
  vec3 hue(float h){return clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);}
  void main(){vec3 n=normalize(vN);float f=1.-abs(dot(n,vV));float fr=pow(f,1.6);
   vec3 c=mix(vec3(1.),hue(fr*1.3+vP.y*.6+vP.x*.3+uT*.15),.85);
   vec3 L=normalize(vec3(.4,.8,.3));float sp=pow(max(dot(reflect(-L,n),vV),0.),40.);float sp2=pow(max(dot(reflect(-normalize(vec3(-.5,.2,-.6)),n),vV),0.),18.)*.4;
   float a=.05+fr*.55+sp*.9+sp2;gl_FragColor=vec4(c+sp+sp2,clamp(a,0.,.95));}`});
function bulAdd(x,y,z,dx,dz,k){if(BUL.list.length>=BUL.max){bulPop(BUL.list[0],true)}
  k=k||1;const r=rnd(.09,.26)*k*(k>1.5?1.6:1),m=new THREE.Mesh(BUL.geo,BUL.mat);m.scale.setScalar(.01);m.position.set(x,y,z);m.renderOrder=8;S.add(m);
  BUL.list.push({m,r,v:new V3(dx*rnd(.5,1.4)+rnd(-.25,.25)*k,rnd(.15,.55)*Math.sqrt(k),dz*rnd(.5,1.4)+rnd(-.25,.25)*k),age:0,life:rnd(8,15),ph:Math.random()*9,g:0,k,pts:1})}
function bulPop(b,quiet,byMe){const i=BUL.list.indexOf(b);if(i<0)return;BUL.list.splice(i,1);S.remove(b.m);if(quiet)return;const p=b.m.position;
  PA.burst(p.x,p.y,p.z,10,1.2*b.k,{c:()=>hueC(Math.random()),s:.035*Math.min(b.k,4),life:.45,h:1});if(byMe&&b.pts)addPts(5);try{SFX.play('pop')}catch(_){}}
/* souffler des bulles depuis un point, vers l'avant de Nova (plus grosses et plus rapides quand Nova est géant(e)) */
function bulBlow(from,n){const fx=Math.sin(yaw),fz=Math.cos(yaw),k=Math.max(.3,pl.scale.x||1);for(let i=0;i<(n||8);i++)setTimeout(()=>bulAdd(from.x+rnd(-.08,.08)*k,from.y+rnd(-.05,.05)*k,from.z+rnd(-.08,.08)*k,fx*1.1*k,fz*1.1*k,k),i*90)}
/* S6 : les prouts font des bulles de savon (derrière Nova, géantes quand Nova est géant(e)) ; on les éclate pareil, 5 points chacune */
function bulPet(){const s=pl.scale.x||1,k=Math.max(.3,s),bx=-Math.sin(yaw),bz=-Math.cos(yaw),n=3+Math.floor(Math.random()*3);
  for(let i=0;i<n;i++)setTimeout(()=>{const p=pl.position;bulAdd(p.x+bx*.75*k+rnd(-.15,.15)*k,p.y+.7*s+rnd(-.1,.1)*k,p.z+bz*.75*k+rnd(-.15,.15)*k,bx*.9*k,bz*.9*k,k)},i*80)}
VILLAGE.anim.push(t=>{const dt=clamp(t-(BUL.t||t),0,.05);BUL.t=t;BUL.mat.uniforms.uT.value=t;if(!BUL.list.length)return;
  const P=pl.position,s=pl.scale.x||1;
  for(let i=BUL.list.length-1;i>=0;i--){const b=BUL.list[i],m=b.m,p=m.position;b.age+=dt;
    b.g=Math.min(1,b.g+dt*4);m.scale.setScalar(b.r*b.g*(1+Math.sin(t*5+b.ph)*.04));
    b.v.x*=1-dt*.5;b.v.z*=1-dt*.5;b.v.y+=(Math.sin(t*.9+b.ph)*.12-.02-b.v.y*.3)*dt*b.k;
    p.x+=(b.v.x+Math.sin(t*1.3+b.ph)*.18*b.k)*dt;p.y+=b.v.y*dt;p.z+=(b.v.z+Math.cos(t*1.1+b.ph)*.18*b.k)*dt;
    const gy=AREA==='out'&&!inRoom&&typeof outH==='function'?outH(p.x,p.z):0;if(p.y<gy+b.r){p.y=gy+b.r;b.v.y=Math.abs(b.v.y)*.5+.1}
    /* on éclate la bulle en marchant dedans : seulement une fois qu'elle est sortie du corps de Nova (S9 : en géant(e), elle naissait dedans) */
    const inMe=Math.abs(p.x-P.x)<.45*s+b.r&&Math.abs(p.z-P.z)<.45*s+b.r&&p.y>P.y&&p.y<P.y+1.7*s;
    if(!inMe&&b.age>.3)b.out=1;if(inMe&&b.out){bulPop(b,false,true);continue}
    const far=60*Math.max(1,b.k);if(b.age>b.life||Math.abs(p.x-P.x)>far||Math.abs(p.z-P.z)>far)bulPop(b,b.age<=b.life||Math.random()<.5)}});
/* toucher / cliquer une bulle pour l'éclater */
{let d=null;const cv_=cv;cv_.addEventListener('pointerdown',e=>{d={x:e.clientX,y:e.clientY,t:performance.now()}});
 cv_.addEventListener('pointerup',e=>{if(!d||!BUL.list.length){d=null;return}const ok=Math.hypot(e.clientX-d.x,e.clientY-d.y)<10&&performance.now()-d.t<500;d=null;if(!ok)return;
   const r=screenRay(e);const h=r.intersectObjects(BUL.list.map(b=>b.m),false)[0];if(h){const b=BUL.list.find(b=>b.m===h.object);if(b)bulPop(b,false,true)}})}
/* la baguette « Bulles » (accessoire) fait maintenant de vraies bulles */
{const it=ACC.find(a=>a.n==='Bulles');if(it){it.x=g=>{const v=new V3();const tip=g.getObjectByName('tip');if(tip)tip.getWorldPosition(v);else v.copy(pl.position).add(new V3(0,1.4,0));bulBlow(v,9)}}}
/* menu Actions : « Faire des bulles » (sans baguette) */
{const mv=$('moves');const b=document.createElement('button');b.dataset.bulles='1';b.textContent='🫧 Faire des bulles';mv.appendChild(b);
 b.addEventListener('click',e=>{e.stopPropagation();mv.hidden=true;$('movesBtn').setAttribute('aria-expanded','false');
  const s=pl.scale.x||1,v=new V3(pl.position.x+Math.sin(yaw)*.6*s,pl.position.y+1.45*s,pl.position.z+Math.cos(yaw)*.6*s);
  bulBlow(v,10);try{SFX.play('whoosh')}catch(_){}if(!BUL.told){BUL.told=1;toast('Touche les bulles (ou marche dedans) pour les faire éclater : +5 points par bulle !')}})}
