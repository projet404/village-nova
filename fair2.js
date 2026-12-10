'use strict';
/* ===== Allée des jeux (la fête foraine s'agrandit, au nord) : 4 nouveaux stands de français bien alignés + chaises volantes ===== */
const AJ={z:92,x0:24,x1:62,stands:[],ride:null};
occ(20,64,64,120);
{const g=G(S),Z=AJ.z;
 /* v110 : plus de sol à part pour l'Allée des jeux : c'est le sol unique de la grande fête (fair3.js) qui est dessous (les deux sols se mélangeaient et cachaient les pavés) */
 /* S3 : le chemin arrive bien droit au milieu de la porte « Entrée nord » (x 20,8) et s'arrête à la porte (v110 : il n'entre plus dans la fête) */
 pathLink([[2.5,63],[3,70],[4.6,78.6],[9,86.4],[14,91.2],[17,92],[20.9,Z]],3,gravelM);/* J13 : ne passe plus à travers les arbres */
 /* S4 : l'ancienne arche « Fête foraine · Jeux » est retirée (doublon de la porte « Entrée nord » de fair3.js, juste à côté) */
 /* bunting along the promenade */for(const s of [-1,1]){const pts=[];for(let i=0;i<=12;i++){const x=AJ.x0+2+i*(AJ.x1-AJ.x0-4)/12;pts.push(new V3(x,3.6-Math.sin(i/12*PI)*.6+(i%2?.15:0),Z+s*4.6))}
   for(let i=0;i<pts.length-1;i++){const m=new THREE.Mesh(new THREE.ConeGeometry(.22,.4,3),PLAIN([0xe2384a,0xffd23a,0x3a8ae0,0x2fbf8a,0xff7ab0][i%5]));m.position.copy(pts[i]).lerp(pts[i+1],.5);m.position.y-=.25;m.rotation.x=PI;g.add(m)}
   FM(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,.012,4),PLAIN(0x3a3046),g,null,null,0);[AJ.x0+2,AJ.x1-2].forEach(x=>{FM(CYL(.07,.09,3.8,8),PLAIN(0xfff6ea),g,[x,1.9,Z+s*4.6],null,.003);colCirc(x,Z+s*4.6,.1)})}
 /* stands */
 const stand=(x,side,title,col,kind,deco)=>{const s=G(g,[x,0,Z+side*7],[0,side>0?PI:0,0]);W(3.6,1,1,WOOD(0xa8733a),s,0,.5,0,0,true);W(3.8,.08,1.2,WOOD(0x8a5a3a),s,0,1.04,0,0,false);W(3.8,2.8,.15,tmap(stripeT(col,'#fff6ea',10),[1,1]),s,0,1.4,-1.6,0,true);
   [-1.8,1.8].forEach(px=>W(.12,3,.12,WOOD(0x6b4a34),s,px,1.5,.45,0,false));const rf=new THREE.Mesh(new THREE.BoxGeometry(4.2,.14,2.6),new THREE.MeshToonMaterial({map:awningTex(col),gradientMap:grad}));rf.position.set(0,3.05,-.4);rf.rotation.x=.12;s.add(rf);
   const sg=new THREE.Mesh(new THREE.PlaneGeometry(3.4,.55),fsignMat(title,{w:900,h:150,bg:col}));sg.position.set(0,2.6,.52);s.add(sg);deco(s);s.updateMatrixWorld(true);const v=s.localToWorld(new V3(0,0,-.3));colBox(v.x,v.z,1.95,.95,s.rotation.y);
   const f=s.localToWorld(new V3(0,0,1.6));AJ.stands.push({kind,title,x:f.x,z:f.z,g:s});return s};
 stand(30,-1,'Chamboule-tout','#e2384a','cans',s=>{for(let r=0;r<3;r++)for(let i=0;i<3-r;i++){const c=FM(CYL(.13,.13,.3,12),SHINY([0xe2384a,0xffd23a,0x3a8ae0][(r+i)%3]),s,[-.27+i*.27+r*.135,1.23+r*.3,-.7],null,.002);c.userData.can=1}});
 /* S2 : déplacé (il était sur le bout de l'allée centrale) */stand(49,-1,'Lancer d’anneaux','#3a8ae0','rings',s=>{for(let i=0;i<9;i++)FM(CYL(.05,.08,.35,10),new THREE.MeshToonMaterial({color:[0x5ac05a,0x9fd8ff,0xffc83a][i%3],gradientMap:grad,transparent:true,opacity:.85}),s,[-.8+(i%3)*.8,1.27,-.9+Math.floor(i/3)*.25],null,.002)});
 stand(30,1,'Tir à l’arc','#2fbf8a','arc',s=>{const t=G(s,[0,1.9,-1.45]);[[.6,0xffffff],[.48,0xe2384a],[.34,0xffffff],[.2,0xe2384a],[.08,0xffd23a]].forEach(([r,c],k)=>{const m=new THREE.Mesh(new THREE.CircleGeometry(r,28),PLAIN(c));m.position.z=.01+k*.004;t.add(m)})});
 /* S1 : déplacée à droite de l'accès aux autos tamponneuses (elle était posée juste devant la porte nord, sur le passage) */stand(48.5,1,'Roue des homophones','#9a5cff','wheel',s=>{const w=G(s,[0,1.9,-1.42]);for(let i=0;i<8;i++){const m=new THREE.Mesh(new THREE.CircleGeometry(.75,12,i/8*TAU,TAU/8),PLAIN([0xff7ab0,0xffd23a,0x3a8ae0,0x2fbf8a][i%4]));w.add(m)}s.userData.wheel=w;
   VILLAGE.anim.push(t=>{w.rotation.z+=AJ.spin?.3:.01;if(AJ.spin)AJ.spin=Math.max(0,AJ.spin-.02)})});
 /* flying chairs ride */{const R_={x:55,z:Z,a:0,chairs:[]};const r=G(g,[R_.x,0,R_.z]);FM(CYL(1.6,1.8,.4,20),tm(0xd8d0c4,'stone'),r,[0,.2,0],null,.004);FM(CYL(.25,.3,6,14),tmap(stripeT('#ffd23a','#e2384a',8),[1,4]),r,[0,3.2,0],null,.004);
   const top=G(r,[0,6.1,0]);FM(new THREE.ConeGeometry(3.6,1.4,16,1,true),new THREE.MeshToonMaterial({map:awningTex('#e2384a'),gradientMap:grad,side:THREE.DoubleSide}),top,[0,.6,0],null,.006);FM(SPH(.3,12,10),SHINY(0xffd23a),top,[0,1.4,0],null,0);
   for(let k=0;k<8;k++){const a=k/8*TAU,arm=G(top,[0,-.05,0],[0,a,0]);const ch=G(arm,[3.1,0,0]);[-.18,.18].forEach(z=>FM(CYL(.012,.012,3.2,4),SHINY(0xc0c8d8),ch,[0,-1.6,z],null,0));const seat=G(ch,[0,-3.25,0]);FM(rbox(.5,.08,.5,.03,1),PLAIN([0x3a8ae0,0xe2384a,0x2fbf8a,0xffd23a][k%4]),seat,[0,0,0],null,.003);FM(rbox(.5,.45,.06,.03,1),PLAIN([0x3a8ae0,0xe2384a,0x2fbf8a,0xffd23a][k%4]),seat,[-.22,.24,0],[0,PI/2,0],.003);R_.chairs.push({arm,ch,seat})}
   colCirc(R_.x,R_.z,1.9);R_.top=top;AJ.ride=R_;
   const sg=new THREE.Mesh(new THREE.PlaneGeometry(3,.5),fsignMat('Chaises volantes · 10 pts',{w:900,h:150,bg:'#e2384a'}));sg.position.set(0,1.3,2.2);sg.rotation.y=-PI/2;r.add(sg);
   /* J4 : le manège accélère, monte et les chaises s'envolent vers l'extérieur */VILLAGE.anim.push(t=>{const dt=clamp(t-(R_.t||t),0,.05);R_.t=t;R_.k=lerp(R_.k||0,R_.on?1:0,Math.min(1,dt*.6));const k=R_.k;R_.a+=dt*(.25+1.25*k);top.rotation.y=R_.a;top.position.y=6.1+1.3*k;R_.chairs.forEach((c,i)=>{c.ch.rotation.z=.08+.62*k+Math.sin(t*1.7+i)*.03*k})})}
}
const QCAN=[['Nous ___ (chanter) — présent','chantons',['chantez','chante']],['Ils ___ (finir) — présent','finissent',['finisent','finit']],['Tu ___ (aller) — futur','iras',['ira','allera']],['Je ___ (être) — imparfait','étais',['était','été']],
 ['Vous ___ (faire) — présent','faites',['faisez','fait']],['Elle ___ (avoir) — passé simple','eut',['avait','eût']],['On ___ (pouvoir) — présent','peut',['peux','peuvent']],['Nous ___ (manger) — imparfait','mangions',['mangeons','mangeions']]];
const QRING=[['Le pluriel de « un bijou » ?','des bijoux',['des bijous','des bijoues']],['Le pluriel de « un journal » ?','des journaux',['des journals','des journeaux']],['Le pluriel de « un œil » ?','des yeux',['des œils','des oeuils']],
 ['Le pluriel de « un festival » ?','des festivals',['des festivaux','des festivales']],['Le pluriel de « un genou » ?','des genoux',['des genous','des genoues']],['Le pluriel de « un travail » ?','des travaux',['des travails','des travails']],['Le pluriel de « un bleu » ?','des bleus',['des bleux','des bleues']]];
const QARC=[['Un synonyme de « rapide » ?','vif',['lent','lourd']],['Un synonyme de « content » ?','heureux',['fâché','fatigué']],['Un synonyme de « beau » ?','joli',['laid','petit']],['Un synonyme de « commencer » ?','débuter',['terminer','attendre']],
 ['Un synonyme de « crier » ?','hurler',['chuchoter','dormir']],['Un synonyme de « peur » ?','frayeur',['courage','joie']],['Un synonyme de « maison » ?','demeure',['jardin','route']]];
const QHOM=[['Il ___ un vélo rouge.','a',['à','as']],['Elle pense ___ ses amis.','à',['a','as']],['C’est ___ cartable.','son',['sont','sons']],['Ils ___ partis en vacances.','sont',['son','ont']],['Où ___ -tu caché la clé ?','as',['a','à']],
 ['Tom ___ Léa jouent.','et',['est','ai']],['Le chat ___ noir.','est',['et','ai']],['___ livres sont à moi.','Ces',['Ses','C’est']],['Il range ___ affaires.','ses',['ces','c’est']],['Je ne sais pas ___ aller.','où',['ou','houx']]];
CTXP.push(()=>{if(AREA!=='out'||FRIDE.on||typeof askQ!=='function')return [];const x=pl.position.x,z=pl.position.z;if(x<AJ.x0-4||x>AJ.x1+4||Math.abs(z-AJ.z)>12)return [];const out=[];
  for(const st of (AJ.real?[]:AJ.stands)){/* AC6 : vrais jeux dans allee.js */if(Math.hypot(x-st.x,z-st.z)>2.2)continue;const bank={cans:QCAN,rings:QRING,arc:QARC,wheel:QHOM}[st.kind];
    out.push({label:'Jouer · '+st.title,prio:8,fn:()=>{const q=bank[Math.floor(Math.random()*bank.length)];if(st.kind==='wheel')AJ.spin=1;act={id:st.kind==='cans'||st.kind==='rings'?'lancer':'salut',t:0,dur:1,fired:1};
      askQ(q,st.title+' · +5 pts',()=>{addPts(5);popText('+5',new V3(st.x,2,st.z));const v=st.g.localToWorld(new V3(0,1.6,-1));PA.burst(v.x,v.y,v.z,30,2,{c:()=>hueC(Math.random()),s:.1,life:1,h:1});
        if(st.kind==='cans'){const cans=[];st.g.traverse(o=>{if(o.userData.can)cans.push(o)});cans.forEach(c=>{const p0=c.position.clone(),vx=rnd(-1,1),vy=rnd(1,2.5);let tt=0;const tick=()=>{tt+=.03;c.position.set(p0.x+vx*tt,Math.max(1.14,p0.y+vy*tt-5*tt*tt),p0.z-tt*.6);c.rotation.z+=.2;if(tt<1.2)requestAnimationFrame(tick);else setTimeout(()=>{c.position.copy(p0);c.rotation.set(0,0,0)},1200)};tick()})}
        toast('Gagné ! '+q[0].replace('___',q[1]))})}})}
  const R_=AJ.ride;if(R_&&Math.hypot(x-R_.x,z-R_.z)<4.2)out.push({label:'Monter dans les chaises volantes (10 pts)',prio:7,fn:()=>{if(!CHEATON()&&SV.pts<10){toast('Il faut 10 points');return}addPts(-10);const k=Math.floor(Math.random()*8),c=R_.chairs[k];R_.on=true;
    seatBegin('fseat',()=>{c.seat.updateMatrixWorld(true);return c.seat.localToWorld(new V3(0,.04,0))},()=>{const q=new THREE.Quaternion();c.seat.getWorldQuaternion(q);const d=new V3(1,0,0).applyQuaternion(q);return Math.atan2(d.x,d.z)},{x:R_.x+4.6,y:0,z:R_.z},'Descendre',{cd:9,cp:.3});
    toast('Wiiii ! On s’envole !')}});
  return out});
addEventListener('load',()=>{const _se=seatEnd;seatEnd=function(){if(AJ.ride)AJ.ride.on=false;_se()}});
