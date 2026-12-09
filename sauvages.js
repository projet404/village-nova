'use strict';
/* ===== P4 : animaux sauvages à apprivoiser. Un peu de toutes les espèces de compagnons du jeu vivent en liberté dans la nature
   (forêts, prés, là où rien n'est construit : VILLAGE.free). On les apprivoise en leur donnant à manger 3 fois ;
   les 3 repas coûtent en tout la moitié du prix d'adoption au Village des compagnons. Ensuite l'animal devient ton compagnon.
   Progrès gardé dans SV.wild = {indice de PETS : nombre de repas}. Les modèles ne sont construits que quand on s'approche. ===== */
const WILD={list:[],built:0,t:0,init:false,N:30};
const WILDMEALS=3;
const wildMeal=i=>Math.max(5,Math.ceil((PETP[i]||60)/2/WILDMEALS));/* prix d'un repas : 3 repas = moitié du prix d'achat */
function wildSpawn(){WILD.init=true;let seed=2024;const rr=()=>(seed=seed*16807%2147483647)/2147483647;
  const free=VILLAGE.free||(()=>true);const sp=[];PETS.forEach((p,i)=>{if((PETP[i]||0)>0&&p.k!=='glb')sp.push(i)});
  for(let k=sp.length-1;k>0;k--){const j=Math.floor(rr()*(k+1));[sp[k],sp[j]]=[sp[j],sp[k]]}
  const homes=[];for(let k=0;k<6000&&homes.length<WILD.N;k++){const x=(rr()*2-1)*(BOUND-8),z=(rr()*2-1)*(BOUND-8);
    if(Math.hypot(x,z)<30||!free(x,z,3))continue;if(homes.some(h=>Math.hypot(h.x-x,h.z-z)<22))continue;homes.push({x,z})}
  homes.forEach((h,k)=>{const i=sp[k%sp.length];WILD.list.push({i,home:h,P:null,tg:null,wait:rr()*3,hop:0,gone:((SV.wild&&SV.wild[i])||0)>=WILDMEALS})/* déjà apprivoisé : il n'est plus dans la nature */})}
function wildBuild(W){const P=buildPetModel(W.i,1);P.root.traverse(o=>{o.castShadow=false});P.fx=[];P.root.position.set(W.home.x,0,W.home.z);P.yaw=Math.random()*TAU;P.root.rotation.y=P.yaw;S.add(P.root);W.P=P;
  /* petite étiquette « sauvage » au-dessus */const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.fillStyle='rgba(47,106,58,.85)';x.beginPath();x.roundRect?x.roundRect(4,8,248,48,22):x.rect(4,8,248,48);x.fill();
  x.fillStyle='#fff6ea';x.font='800 26px "M PLUS Rounded 1c", system-ui, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🌿 '+PETS[W.i].n,128,33);
  const sm=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthWrite:false}));sm.scale.set(1.1,.28,1);sm.position.y=1.35;P.root.add(sm);W.tag=sm}
VILLAGE.anim.push(t=>{const dt=clamp(t-(WILD.t||t),0,.05);WILD.t=t;if(AREA!=='out'){WILD.list.forEach(W=>W.P&&(W.P.root.visible=false));return}
  if(!WILD.init)wildSpawn();if(!dt)return;const px=pl.position.x,pz=pl.position.z;let builds=0;const sv=pet;
  try{for(const W of WILD.list){const far=Math.abs(W.home.x-px)>60||Math.abs(W.home.z-pz)>60;
    if(W.gone||far){if(W.P)W.P.root.visible=false;continue}
    if(!W.P){if(builds++>0)continue;wildBuild(W)}
    const P=W.P,p=P.root.position;const dpl=Math.hypot(p.x-px,p.z-pz);P.root.visible=dpl<45;if(!P.root.visible)continue;
    if(W.tag)W.tag.visible=dpl<12;
    const fed=(SV.wild&&SV.wild[W.i])||0;
    if(W.come>t&&dpl>1.6){const s=Math.min(dpl-1.4,.55)/dpl;P.goal=new V3(p.x+(px-p.x)*s,0,p.z+(pz-p.z)*s)}
    else if(dpl<3.5&&!fed&&!W.come){/* encore farouche : il garde ses distances */const s=.6/Math.max(.1,dpl);P.goal=new V3(p.x+(p.x-px)*s,0,p.z+(p.z-pz)*s)}
    else if(W.wait>0){W.wait-=dt;P.goal=new V3(p.x,0,p.z)}
    else{if(!W.tg){for(let k=0;k<8;k++){const a=Math.random()*TAU,r=2+Math.random()*7,x=W.home.x+Math.cos(a)*r,z=W.home.z+Math.sin(a)*r;if(!VILLAGE.free||VILLAGE.free(x,z,0)){W.tg={x,z};break}}if(!W.tg)W.tg={x:W.home.x,z:W.home.z}}
      const dx=W.tg.x-p.x,dz=W.tg.z-p.z,d=Math.hypot(dx,dz);if(d<.3){W.tg=null;W.wait=1.5+Math.random()*4;P.goal=new V3(p.x,0,p.z)}else{const s=Math.min(d,.5)/d;P.goal=new V3(p.x+dx*s,0,p.z+dz*s)}}
    if(Math.hypot(p.x-W.home.x,p.z-W.home.z)>14&&!(W.come>t)){W.tg={x:W.home.x,z:W.home.z};W.wait=0}
    pet=P;updatePet(dt,t,{pos:new V3(px,0,pz),yaw:0,spd:0,act:null,jumped:false})}}finally{pet=sv}});
/* T5 : on peut nourrir avec ce qu'on a dans le sac (baies, fruits, légumes, poisson, goûters) : c'est gratuit ;
   sinon on achète à manger avec des points comme avant. Un buisson de baies pousse près de chaque animal sauvage. */
function wildFood(){const b=SV.bag||{},pref=['Baies sauvages','pommes','poires','abricots'];for(const n of pref)if(b[n]>0)return n;
  for(const n in b){if(!(b[n]>0)||/Amanite|Crottin|Ampoule|Bouquet|Seau/.test(n))continue;const v=typeof BAGV==='function'&&BAGV(n);if(v&&!v.noeat&&!v.drink)return n}return null}
function wildFeed(W){SV.wild=SV.wild||{};const i=W.i,n=SV.wild[i]||0,c=wildMeal(i),food=wildFood();
  if(food){bagTake(food)}else{if(SV.pts<c&&!CHEATON()){toast(`Il te faut ${c} pts pour acheter à manger à ${PETS[i].n} (ou des baies : cueille-les au buisson tout près !).`);return}SV.pts-=c;showPts()}
  SV.wild[i]=n+1;const P=W.P,v=P.root.position;W.come=WILD.t+6;P.trick=1.2;
  try{SFX.play(n+1>=WILDMEALS?'fanfare':'magic')}catch(_){}
  PN.burst(v.x,v.y+.8,v.z,8,1,{c:0xff6a9a,s:.12,life:1.1,h:3,g:-.4});popText(food?'Miam : '+food:'-'+c+' pts',v.clone().add(new V3(0,1.4,0)));
  if(n+1>=WILDMEALS){if(!owns('p',i))SV.own.p.push(i);save();W.gone=true;P.root.visible=false;wear('p',i,true);
    PA.burst(v.x,v.y+.5,v.z,60,2.2,{c:()=>hueC(Math.random()),s:.08,life:1.1,h:1,dr:1.8});
    toast(`🎉 ${PETS[i].n} est apprivoisé ! C'est maintenant ton compagnon (Garde-robe → Compagnons).`)}
  else{save();toast(`Miam ! ${PETS[i].n} a mangé (${n+1}/${WILDMEALS}). Encore ${WILDMEALS-n-1} repas pour l'apprivoiser.`)}}
CTXP.push(()=>{if(AREA!=='out'||RIDE.on||!WILD.init)return [];const px=pl.position.x,pz=pl.position.z;let best=null,bd=3.2;
  for(const W of WILD.list){if(W.gone||!W.P||!W.P.root.visible)continue;const p=W.P.root.position,d=Math.hypot(p.x-px,p.z-pz);if(d<bd){bd=d;best=W}}
  if(!best)return [];const i=best.i,n=(SV.wild&&SV.wild[i])||0;
  if(owns('p',i))return [{label:'Câlin · '+PETS[i].n+' (sauvage)',prio:5.5,fn:()=>{best.P.trick=1.2;best.come=WILD.t+4;const v=best.P.root.position;PN.burst(v.x,v.y+.8,v.z,5,.8,{c:0xff6a9a,s:.1,life:1,h:3,g:-.4});toast(`${PETS[i].n} sauvage se laisse caresser. Tu as déjà ce compagnon !`)}}];
  const f=wildFood();return [{label:`Nourrir · ${PETS[i].n} (${f?f+' du sac':wildMeal(i)+' pts'} · ${n}/${WILDMEALS})`,prio:6.4,fn:()=>wildFeed(best)}]});
/* T5 : buisson de baies près de chaque animal sauvage (construit quand on s'approche) ; « Cueillir des baies » = 2 baies dans le sac, il repousse en 1 min */
const WBUSH=[];
VILLAGE.anim.push(t=>{if(AREA!=='out'||!WILD.init)return;const px=pl.position.x,pz=pl.position.z;
  for(const W of WILD.list){if(W.bush||W.gone)continue;if(Math.abs(W.home.x-px)>45||Math.abs(W.home.z-pz)>45)continue;
    let x=W.home.x+3,z=W.home.z+2;for(let k=0;k<8;k++){const a=k/8*TAU,xx=W.home.x+Math.cos(a)*3.5,zz=W.home.z+Math.sin(a)*3.5;if(!VILLAGE.free||VILLAGE.free(xx,zz,1)){x=xx;z=zz;break}}
    const g=G(S,[x,typeof outH==='function'?outH(x,z):0,z]);[[0,.35,0,.5],[.35,.3,.1,.38],[-.3,.28,-.1,.4],[0,.55,-.2,.35]].forEach(([a,b,c,r])=>FM(SPH(r,10,8),PLAIN(0x3f8a3a),g,[a,b,c],null,.006));
    const ber=G(g);for(let k=0;k<14;k++){const a=k*2.4,h=.2+(k%5)*.1;FM(SPH(.06,6,4),PLAIN(k%3?0x4a4ad8:0x9a3ac8),ber,[Math.cos(a)*.48,h,Math.sin(a)*.48],null,0)}
    const B={g,ber,x,z,next:0};W.bush=B;WBUSH.push(B);break}
  WBUSH.forEach(B=>{const on=t>=B.next;if(B.ber.visible!==on)B.ber.visible=on})});
CTXP.push(()=>{if(AREA!=='out'||RIDE.on)return [];const px=pl.position.x,pz=pl.position.z,t=WILD.t||0;const B=WBUSH.find(B=>Math.hypot(B.x-px,B.z-pz)<1.8);if(!B)return [];
  if(t<B.next)return [{label:'Buisson de baies (elles repoussent…)',prio:3,fn:()=>toast('Les baies repoussent, reviens dans une minute !')}];
  return [{label:'🫐 Cueillir des baies',prio:6.3,fn:()=>{const before=(SV.bag['Baies sauvages']||0);bagAdd('Baies sauvages',2);if((SV.bag['Baies sauvages']||0)===before){toast('Ton sac est plein !');return}B.next=(WILD.t||0)+60;
    toast('🫐 Des baies dans ton sac ! Donne-les aux animaux sauvages pour les apprivoiser.')}}]});
