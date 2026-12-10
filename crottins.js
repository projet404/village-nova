/* ===== J21 : crottins de cheval et bac à compost du jardin partagé =====
   Le cheval qu'on monte fait un crottin de temps en temps (toutes les 1 à 2 min de balade).
   Sur une rue ou un chemin : s'il n'est pas ramassé en 1 min 30 → -5 pts (une fois).
   « Ramasser le crottin » le met dans le sac ('Crottin'), « Mettre au compost » (bac du jardin partagé) : +4 pts par crottin. */
const CROT={list:[],next:20+Math.random()*20,/* AD2 : le premier vient vite (avant 70-120 s : on n'en voyait jamais) */max:8,DELAI:90,AMENDE:5,GAIN:4,mat:null,bin:null,now:0};
const onRoad=(x,z)=>(Math.abs(z)<2.8&&Math.abs(x)<66)||(Math.abs(x)<2.8&&Math.abs(z)<66)||Math.hypot(x,z)<14||(typeof onPathStrip==='function'&&onPathStrip(x,z));
function crotDrop(x,z,nom){if(CROT.list.length>=CROT.max){const o=CROT.list.shift();o.g.parent&&o.g.parent.remove(o.g)}
  if(!CROT.mat)CROT.mat=PLAIN(0x6b4a2a);const g=G(S,[x,(typeof outH==='function'?outH(x,z):0),z]);g.scale.setScalar(1.5);/* AD2 : plus gros, posé sur le sol (relief) */[[0,.07,0,.09],[.09,.06,.05,.075],[-.08,.06,.06,.07],[.02,.06,-.09,.07],[.01,.17,0,.065]].forEach(([a,b,c,r])=>FM(SPH(r,8,6),CROT.mat,g,[a,b,c],null,0));
  const road=onRoad(x,z),c={g,x,z,t:CROT.now,road,fined:false};CROT.list.push(c);
  toast(road?`Oups ! ${nom} a fait un crottin sur le chemin. Ramasse-le vite et mets-le au compost du jardin partagé !`:`${nom} a fait un crottin. Tu peux le ramasser pour le compost.`)}
function crotPick(c){if(bagCount()>=SV.bagCap){toast('Ton sac est plein !');return}CROT.list.splice(CROT.list.indexOf(c),1);c.g.parent&&c.g.parent.remove(c.g);bagAdd('Crottin');
  try{SFX.play('pop')}catch(e){}toast('Crottin ramassé 💩 Va le mettre au compost du jardin partagé !')}
function crotCompost(){const n=SV.bag['Crottin']||0;if(!n){toast('Le bac à compost : ramasse les crottins de cheval et mets-les ici (+'+CROT.GAIN+' pts chacun).');return}
  delete SV.bag['Crottin'];if(typeof bagBadge==='function')bagBadge();save();addPts(n*CROT.GAIN);const p=CROT.bin;PA.burst(p.x,1.2,p.z,24,1,{c:0x7fd05a,s:.07,life:.9,h:1});toast(`${n} crottin${n>1?'s':''} au compost : bravo ! +${n*CROT.GAIN} pts (ça fera de l’engrais pour le jardin)`)}
/* bac à compost à côté des parcelles du jardin partagé */
{const b=VILLAGE.beds.find(q=>!q.home);if(b){const P=b.P,g=G(P,[-4.2,0,-6.5]),w=WOOD(0x7a5232),dk=WOOD(0x5a3a22);
  for(let i=0;i<4;i++){const a=i*PI/2;FM(rbox(1.5,.12,.06,.02,1),w,g,[Math.sin(a)*.72,.18,Math.cos(a)*.72],[0,a,0],.004);FM(rbox(1.5,.12,.06,.02,1),w,g,[Math.sin(a)*.72,.42,Math.cos(a)*.72],[0,a,0],.004);FM(rbox(1.5,.12,.06,.02,1),w,g,[Math.sin(a)*.72,.66,Math.cos(a)*.72],[0,a,0],.004)}
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sz])=>FM(rbox(.1,.86,.1,.02,1),dk,g,[sx*.72,.43,sz*.72],null,.004));
  FM(rbox(1.36,.3,1.36,.1,1),PLAIN(0x5a4028),g,[0,.5,0],null,0);
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.32),fsignMat('Compost',{w:440,h:128,bg:'#5aa04a'}));sg.position.set(0,.98,.78);g.add(sg);const sg2=sg.clone();sg2.position.z=-.78;sg2.rotation.y=PI;g.add(sg2);FM(rbox(.06,.4,.06,.02,1),dk,g,[0,.8,.74],null,0);
  P.updateMatrixWorld(true);const wp=g.getWorldPosition(new V3());CROT.bin=wp;colBox(wp.x,wp.z,.8,.8,b.ry)}}
CTXP.push(()=>{if(AREA!=='out')return [];const p=RIDE.on&&RIDE.h?RIDE.h.root.position:pl.position,out=[];let best=null,bd=RIDE.on?2.6:1.6;
  CROT.list.forEach(c=>{const d=Math.hypot(p.x-c.x,p.z-c.z),d2=Math.hypot(pl.position.x-c.x,pl.position.z-c.z);const dd=Math.min(d,d2);if(dd<bd){bd=dd;best=c}});
  if(best)out.push({label:'💩 Ramasser le crottin'+(best.road&&!best.fined?' (sur le chemin !)':''),prio:6.6,fn:()=>crotPick(best)});
  if(CROT.bin&&Math.hypot(pl.position.x-CROT.bin.x,pl.position.z-CROT.bin.z)<2)out.push({label:SV.bag['Crottin']?`Mettre au compost (${SV.bag['Crottin']} crottin${SV.bag['Crottin']>1?'s':''})`:'Bac à compost',prio:6,fn:crotCompost});return out});
{let last=0;VILLAGE.anim.push(t=>{const dt=Math.min(.1,t-(last||t));last=t;CROT.now=t;
  if(RIDE.on&&RIDE.h&&AREA==='out'&&!(typeof CSO!=='undefined'&&CSO.on)&&Math.abs(RIDE.spd)>.3){CROT.next-=dt;if(CROT.next<=0){CROT.next=45+Math.random()*45;try{SFX.play('pop')}catch(e){}const h=RIDE.h,p=h.root.position,yw=h.yaw;crotDrop(p.x-Math.sin(yw)*1.4,p.z-Math.cos(yw)*1.4,h.name)}}
  CROT.list.forEach(c=>{if(c.road&&!c.fined&&t-c.t>CROT.DELAI){c.fined=true;addPts(-CROT.AMENDE);toast(`Un crottin est resté sur le chemin : -${CROT.AMENDE} pts. Ramasse-le et mets-le au compost !`)}
    if(Math.random()<.02){const ph=t*3+c.x;PA.emit(c.x+Math.sin(ph)*.25,.35+Math.random()*.2,c.z+Math.cos(ph)*.25,0,.05,0,{c:0x2a2230,s:.025,life:.6,h:0})}})})}
