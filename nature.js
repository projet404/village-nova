'use strict';
/* ===== nature : champignons à cueillir sous les arbres de la forêt (comestibles +5, amanite vénéneuse −10) ===== */
const CHAMP={list:[],kinds:[
 {n:'Cèpe',ok:1,cap:0x8a5a34,cap2:0x6b4226,stem:0xf4ead8,h:.16,r:.12,shape:'dome'},
 {n:'Bolet orangé',ok:1,cap:0xd2783a,cap2:0xb0582a,stem:0xe8d8b0,h:.15,r:.11,shape:'dome'},
 {n:'Trompette de la mort',ok:1,cap:0x3a3440,cap2:0x2a2430,stem:0x4a4450,h:.14,r:.06,shape:'funnel'},
 {n:'Amanite tue-mouches',ok:0,cap:0xe2384a,cap2:0xc82a3a,stem:0xfff6ea,h:.2,r:.11,shape:'amanite'}],t0:0};
function champMesh(K,s){const g=G(S);const stem=PLAIN(K.stem),cap=PLAIN(K.cap);
  if(K.shape==='funnel'){FM(lathe([[0,0],[.025,0],[.03,.06],[.05,.11],[K.r,K.h],[K.r*.82,K.h+.01],[.035,.07],[0,.05]],0,TAU,14),cap,g,null,null,.003)}
  else{FM(CYL(K.r*.38,K.r*.48,K.h*.75,10),stem,g,[0,K.h*.37,0],null,.003);const c=FM(new THREE.SphereGeometry(K.r,14,8,0,TAU,0,PI/2),cap,g,[0,K.h*.72,0],null,.004);c.scale.y=K.shape==='dome'?.75:.6;
    FM(new THREE.CircleGeometry(K.r*.98,14).rotateX(PI/2),PLAIN(K.shape==='amanite'?0xfff6ea:0xe8d8a0),g,[0,K.h*.72,0],null,0);
    if(K.shape==='amanite'){for(let i=0;i<7;i++){const a=i*2.4,rr=K.r*(.25+.5*((i*37)%10)/10);FM(SPH(.013,6,4),PLAIN(0xffffff),g,[Math.cos(a)*rr,K.h*.72+Math.sqrt(Math.max(0,K.r*K.r-rr*rr))*.6,Math.sin(a)*rr],null,0)}FM(CYL(K.r*.5,K.r*.45,.02,10,true),PLAIN(0xfff6ea),g,[0,K.h*.45,0],null,0)}}
  g.scale.setScalar(s);return g}
/* place mushrooms around tree trunks (forest), away from paths and buildings */
setTimeout(()=>{const tr=INS.trunk;if(!tr)return;let seed=21;const rn=()=>(seed=(seed*16807)%2147483647)/2147483647;const p=new V3();const trees=[];tr.m.forEach(m=>{p.setFromMatrixPosition(m);trees.push(p.clone())});
  const ok=(x,z)=>VILLAGE.free?VILLAGE.free(x,z,.4):true;let n=0;
  for(let k=0;k<trees.length*3&&n<70;k++){const t=trees[Math.floor(rn()*trees.length)];if(Math.hypot(t.x,t.z)<20)continue;const a=rn()*TAU,d=.55+rn()*.6,x=t.x+Math.cos(a)*d,z=t.z+Math.sin(a)*d;if(!ok(x,z))continue;
    if(CHAMP.list.some(c=>Math.hypot(c.x-x,c.z-z)<1.2))continue;const ki=rn()<.22?3:Math.floor(rn()*3);const K=CHAMP.kinds[ki];const g=champMesh(K,1.15+rn()*.45);g.position.set(x,0,z);g.rotation.y=rn()*6;
    CHAMP.list.push({g,x,z,k:ki,gone:0});n++;
    /* les trompettes de la mort poussent en groupes */if(ki===2){const m=3+Math.floor(rn()*4);for(let j=0;j<m;j++){const a2=rn()*TAU,d2=.12+rn()*.3,x2=x+Math.cos(a2)*d2,z2=z+Math.sin(a2)*d2;const g2=champMesh(K,.8+rn()*.6);g2.position.set(x2,0,z2);g2.rotation.set((rn()-.5)*.3,rn()*6,(rn()-.5)*.3);CHAMP.list.push({g:g2,x:x2,z:z2,k:ki,gone:0})}}}},50);
FARMPOSE.fpick=(p,t)=>{const k=Math.sin(Math.min(1,p)*PI);pel.position.y=.95-.42*k;legs.forEach((l,i)=>{l.h.rotation.x=-1.4*k*(i?1:.7);l.k.rotation.x=2.2*k*(i?1:.8)});sp.rotation.x=.5*k;ARM_R.sh.rotation.set(-1.2*k,0,-.1);ARM_R.e.rotation.set(-.3,0,0);hg.rotation.x=.4*k;return 'happy'};
CTXP.push(()=>{if(AREA!=='out'||aiming||RIDE.on||FRIDE.on||FGM.st)return [];const x=pl.position.x,z=pl.position.z;let best=null,bd=1.3;
  for(const c of CHAMP.list){if(c.gone)continue;const d=Math.hypot(c.x-x,c.z-z);if(d<bd){bd=d;best=c}}if(!best)return [];const c=best,K=CHAMP.kinds[c.k];
  return [{label:'Cueillir · '+K.n,prio:6,fn:()=>{yaw=Math.atan2(c.x-x,c.z-z);act={id:'fpick',t:0,dur:1.1,lock:true};setTimeout(()=>{c.gone=performance.now()/1000;c.g.visible=false;const v=new V3(c.x,.6,c.z);
    if(K.ok){addPts(5);popText('+5',v);PN.burst(c.x,.3,c.z,10,1,{c:0xffe6a0,s:.08,life:.8,h:1,g:2});if(typeof bagAdd==='function')bagAdd(K.n);toast(K.n+' dans ton sac ! +5 pts')}
    else{addPts(-10);popText('−10',v);try{SFX.play('wahwah')}catch(_){}PN.burst(c.x,.3,c.z,16,1,{c:0x8aff6a,s:.1,life:1,g:-1});toast('Attention, '+K.n+' : champignon vénéneux ! Ne jamais la manger. −10 pts')}},700)}}]});
/* mushrooms grow back after 4 minutes */
VILLAGE.anim.push(t=>{if(t-CHAMP.t0<2)return;CHAMP.t0=t;const now=performance.now()/1000;CHAMP.list.forEach(c=>{if(c.gone&&now-c.gone>240){c.gone=0;c.g.visible=true}})});
