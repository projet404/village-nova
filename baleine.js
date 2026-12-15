'use strict';
/* v209 (BA5) : baleines bleues qui nagent toutes seules dans la mer (modèle Sketchfab CC BY « Blue Whale - Textured », models/baleine.glb, animation Swimming).
   v210 (BB3) : 3 baleines (une maman et deux plus petites), plus près de la plage, le dos sort de l'eau quand elles remontent : on les voit en nageant.
   Trajets en ovale au large, calculés à partir de l'heure commune NOWS() : mêmes baleines au même endroit chez tous les joueurs.
   Elles remontent respirer (jet d'eau) puis replongent un peu ; animées seulement quand on est assez près (téléphone). */
const BALN={L:20,list:[
  {cx:216,rx:8,rz:150,w:.026,ph:0,L:20,sp:.21,jet:0},
  {cx:237,rx:8,rz:120,w:.031,ph:2.1,L:15,sp:.25,jet:0},
  {cx:203,rx:4,rz:170,w:-.022,ph:4.2,L:12,sp:.29,jet:0}]};
CP3F.baleine={ry:0,anim:1};
BALN.at=(b,a)=>[b.cx+b.rx*Math.cos(a),b.rz*Math.sin(a)];
setTimeout(()=>{BALN.list.forEach(b=>{b.g=G(S,[b.cx,0,0]);b.g.visible=false;
  glbPut(b.g,'baleine',b.L,{byW:1,done:(c,gl)=>{b.c=c;b.hy=gl.size.y*b.L/Math.max(gl.size.x,gl.size.z);
    if(gl.animations[0]){b.mx=new THREE.AnimationMixer(c);b.mx.clipAction(gl.animations[0]).play();b.mx.update(b.ph)}}})});BALN.g=BALN.list[0].g},3000);
{let last=performance.now();VILLAGE.anim.push(t=>{const now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now;
  const T0=((typeof NOWS==='function'?NOWS():Date.now())/1000)%1e6,sy=typeof SEA!=='undefined'?SEA.y:.18;
  BALN.list.forEach(b=>{const g=b.g;if(!g)return;const T=T0+b.ph*10,a=T*b.w+b.ph,[x,z]=BALN.at(b,a),s=Math.sign(b.w),dx=-b.rx*Math.sin(a)*s,dz=b.rz*Math.cos(a)*s;
    const d=Math.hypot(pl.position.x-x,pl.position.z-z),near=AREA==='out'&&d<(GFX.low?150:240);g.visible=near;if(!near)return;
    const bb=Math.sin(T*b.sp),up=.5+.5*bb,hy=b.hy||3.5;
    /* en haut : le dos dépasse de l'eau (≈15 % de la hauteur) ; en bas : 3 m plus bas, toujours visible depuis la surface */
    g.position.set(x,Math.max(sy-hy*.85-3*(1-up),typeof seaFloor==='function'?seaFloor(x,z)+.4:-99),z);g.rotation.set(-Math.cos(T*b.sp)*.06,Math.atan2(dx,dz),0);
    if(b.mx&&d<(GFX.low?110:200))b.mx.update(dt*.8);
    if(bb>.85&&now>b.jet&&d<200){b.jet=now+2600;const f=new V3(Math.sin(g.rotation.y),0,Math.cos(g.rotation.y));const hx=x+f.x*b.L*.3,hz=z+f.z*b.L*.3;
      for(let i=0;i<22;i++)PA.emit(hx+rnd(-.3,.3),sy+1.2,hz+rnd(-.3,.3),rnd(-.6,.6),rnd(4,7)*b.L/20,rnd(-.6,.6),{c:Math.random()<.5?0xffffff:0xbfe8ff,s:.25,life:1.5,g:7,gr:1});
      if(d<60)try{SFX.play('splash')}catch(e){}}})})}
ZONEX.push((x,z)=>{for(const b of BALN.list)if(b.g&&b.g.visible&&Math.hypot(x-b.g.position.x,z-b.g.position.z)<b.L*1.2)return 'Les baleines bleues';return null});
