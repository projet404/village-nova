'use strict';
/* v209 (BA5) : une baleine bleue nage toute seule dans la mer (modèle Sketchfab CC BY « Blue Whale - Textured », models/baleine.glb, animation Swimming).
   Trajet en ovale au large (x 222→246, z -160→160), calculé à partir de l'heure commune NOWS() : la même baleine au même endroit chez tous les joueurs.
   Elle remonte respirer (jet d'eau) puis replonge ; animée seulement quand on est assez près (téléphone). */
const BALN={g:null,c:null,mx:null,L:20,cx:234,rx:12,rz:160,w:.026,jet:0};
CP3F.baleine={ry:0,anim:1};
BALN.at=a=>[BALN.cx+BALN.rx*Math.cos(a),BALN.rz*Math.sin(a)];
setTimeout(()=>{BALN.g=G(S,[BALN.cx,0,0]);glbPut(BALN.g,'baleine',BALN.L,{byW:1,done:(c,gl)=>{BALN.c=c;if(gl.animations[0]){BALN.mx=new THREE.AnimationMixer(c);BALN.mx.clipAction(gl.animations[0]).play()}}})},3000);
{let last=performance.now();VILLAGE.anim.push(t=>{const g=BALN.g;if(!g)return;const now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now;
  const T=((typeof NOWS==='function'?NOWS():Date.now())/1000)%1e6,a=T*BALN.w,[x,z]=BALN.at(a),dx=-BALN.rx*Math.sin(a),dz=BALN.rz*Math.cos(a);
  const d=Math.hypot(pl.position.x-x,pl.position.z-z),near=AREA==='out'&&d<(GFX.low?170:260);g.visible=near;if(!near)return;
  const b=Math.sin(T*.21),up=.5+.5*b,sy=typeof SEA!=='undefined'?SEA.y:.18;
  g.position.set(x,sy-6.3+1.6*up,z);g.rotation.set(-Math.cos(T*.21)*.06,Math.atan2(dx,dz),0);
  if(BALN.mx)BALN.mx.update(dt*.8);
  if(b>.85&&now>BALN.jet&&d<200){BALN.jet=now+2600;const f=new V3(Math.sin(g.rotation.y),0,Math.cos(g.rotation.y));const hx=x+f.x*BALN.L*.3,hz=z+f.z*BALN.L*.3;
    for(let i=0;i<26;i++)PA.emit(hx+rnd(-.3,.3),sy+1.2,hz+rnd(-.3,.3),rnd(-.6,.6),rnd(5,8),rnd(-.6,.6),{c:Math.random()<.5?0xffffff:0xbfe8ff,s:.25,life:1.5,g:7,gr:1});
    if(d<60)try{SFX.play('splash')}catch(e){}}})}
ZONEX.push((x,z)=>{if(!BALN.g||!BALN.g.visible)return null;return Math.hypot(x-BALN.g.position.x,z-BALN.g.position.z)<25?'La baleine bleue':null});
