'use strict';
/* ===== marché (au sud du palais) + fromagerie + centre commercial : on n'achète et ne vend plus que là ===== */
const MKT={x:22,z:-99,stalls:[],mall:{x:36,z:-118}};
occ(5,-126,49,-84);occ(-104,134,-4,196);/* grand camping (camping2.js) */
{const g=G(S);
 /* square */const sq=new THREE.Mesh(new THREE.PlaneGeometry(24,18).rotateX(-PI/2),tm(0xf2e6cc,'cobble'));wuv(sq.geometry,.4);sq.position.set(MKT.x,.02,MKT.z);sq.receiveShadow=true;g.add(sq);
 /* L : le chemin arrive tout droit par le nord, entre la Fromagerie et les Fleurs, sous l'arche d'entrée (déplacée ici) */{const cv=pathStrip([[15.5,-63.6],[15.8,-76],[17.4,-84],[18.25,-89.6]],2.6,gravelM);for(let i=0;i<=40;i++){const p=cv.getPointAt(i/40);occ(p.x-2,p.z-2,p.x+2,p.z+2)}}
 /* a stall: counter, striped awning, produce crates, sign */
 const stall=(x,z,ry,title,col,goods,kind)=>{const s=G(g,[x,0,z],[0,ry,0]);W(2.6,.9,.8,WOOD(0xa8733a),s,0,.45,0,0,true);W(2.8,.06,1,WOOD(0x8a5a3a),s,0,.93,0,0,false);
   [-1.25,1.25].forEach(px=>W(.1,2.4,.1,WOOD(0x6b4a34),s,px,1.2,-.45,0,false));const aw=new THREE.Mesh(new THREE.BoxGeometry(3,.12,1.6),new THREE.MeshToonMaterial({map:awningTex(col),gradientMap:grad}));aw.position.set(0,2.4,.1);aw.rotation.x=.22;s.add(aw);
   const sg=new THREE.Mesh(new THREE.PlaneGeometry(2.2,.42),new THREE.MeshBasicMaterial({map:signTex(title,col,'#fff6ea',512,100)}));sg.position.set(0,2.05,.42);s.add(sg);
   goods.forEach((c,i)=>{const cr=G(s,[-.9+i*.6,.97,.05]);W(.5,.14,.45,WOOD(0xc8935a),cr,0,.07,0,0,false);for(let k=0;k<5;k++)FM(SPH(.07,8,6),PLAIN(c),cr,[(k%3-1)*.13,.17+(k>2?.08:0),(k>2?0:-.06)+(k%2)*.1],null,0)});
   const v=s.localToWorld(new V3(0,0,0));colBox(v.x,v.z,1.35,.45,ry);const f=s.localToWorld(new V3(0,0,1.3));MKT.stalls.push({kind,title,x:f.x,z:f.z,g:s});return s};
 const Z0=MKT.z-4.6,Z1=MKT.z+4.6;
 stall(MKT.x-7.5,Z0,0,'Fruits','#e2384a',[0xe2384a,0xffc83a,0xff8a2a,0x7fd86a],'fruits');
 stall(MKT.x,Z0,0,'Légumes','#2f9a5a',[0xff8a2a,0x6ac04a,0xd23b4b,0xffd84a],'legumes');
 stall(MKT.x+7.5,Z0,0,'Champignons','#8a5a34',[0x8a5a34,0xd2783a,0x3a3440,0xfff6ea],'champis');
 stall(MKT.x-7.5,Z1,PI,'Fromagerie','#e8b84a',[0xffe08a,0xfff2c0,0xffd060,0xffffff],'fromage');
 stall(MKT.x,Z1,PI,'Fleurs','#ff7ab0',[0xff7ab0,0xffd23a,0xb98aff,0xffffff],'fleurs');
 stall(MKT.x+7.5,Z1,PI,'Miel & confitures','#d9a441',[0xd9a441,0xe2384a,0xff8a2a,0x9a5cff],'miel');
 /* arch sign at the entrance (L : au nord, au bout du chemin) */{const AX=MKT.x-3.75,AZ=MKT.z+9;const a=G(g,[AX,0,AZ],[0,0,0]);[-1.6,1.6].forEach(x=>{W(.2,3.2,.2,WOOD(0x6b4a34),a,x,1.6,0,0,true);colCirc(AX+x,AZ,.15)});W(3.6,.5,.15,WOOD(0x8a5a3a),a,0,3.25,0,0,true);
   const sm=new THREE.Mesh(new THREE.PlaneGeometry(3.3,.42),new THREE.MeshBasicMaterial({map:signTex('Marché du village','#2f9a5a','#fff6ea',640,82)}));[-1,1].forEach(k=>{const m=sm.clone();m.position.set(0,3.25,k*.08);m.rotation.y=k>0?0:PI;a.add(m)})}
 /* the mall */{const M_=MKT.mall,b=G(g,[M_.x,0,M_.z],[0,0,0]);house(b,{w:14,d:8,fl:2,wc:0xe8ecf4,wt:'plaster',rc:0x5a6a8a,shut:null,trim:0xffffff,dc:0x3a8ae0,roof:'flat',box:6});
   const gl=new THREE.Mesh(new THREE.PlaneGeometry(9,2.4),new THREE.MeshToonMaterial({color:0x9fd8ff,gradientMap:grad,transparent:true,opacity:.75}));gl.position.set(0,1.55,4.06);b.add(gl);
   const sg=new THREE.Mesh(new THREE.PlaneGeometry(7,.9),new THREE.MeshBasicMaterial({map:signTex('Centre commercial','#3346c8','#ffd23a',768,100)}));sg.position.set(0,3.4,4.1);b.add(sg);for(let i=0;i<5;i++)win(b,-5+i*2.5,4.4,4.06,0,{trim:0xffffff});[-1,1].forEach(k=>{FM(CYL(.5,.5,.9,14),PLAIN(0x6ac04a),b,[k*5.6,.45,4.8],null,.004);FM(SPH(.55,10,8),PLAIN(0x4fa94f),b,[k*5.6,1.2,4.8],null,.004)});
   const v=b.localToWorld(new V3(0,0,0));colBox(v.x,v.z,7.1,4.1);const f=b.localToWorld(new V3(0,0,5.2));MKT.stalls.push({kind:'mall',title:'Supérette du marché',x:f.x,z:f.z,g:b})}
}
/* ---------- prices: the market buys at the normal price ; the mall buys cheaper and sells dearer ---------- */
const MKTSELL={fruits:/^(pommes|poires|abricots)$/,legumes:null,champis:/Cèpe|Bolet|Trompette/,fromage:/^(Seau de lait|Fromage)$/,mall:/./};
function mktAccepts(st,n){if(st.kind==='legumes')return typeof CROPS!=='undefined'&&CROPS.some(c=>c[0]===n);const r=MKTSELL[st.kind];return !!(r&&r.test(n))}
function mktMult(st,n){return st.kind==='mall'?.6:st.kind==='fromage'&&n==='Seau de lait'?1.5:1}
function nearStall(r=3.2){let best=null,bd=r;for(const st of MKT.stalls){const d=Math.hypot(st.x-pl.position.x,st.z-pl.position.z);if(d<bd){bd=d;best=st}}return best}
/* what each stall sells (name, price) */
function stallGoods(st){const L=[];if(st.kind==='fruits')['pommes','poires','abricots'].forEach(n=>L.push([n,8]));
  if(st.kind==='legumes'&&typeof CROPS!=='undefined')CROPS.slice(0,6).forEach(c=>L.push([c[0],Math.round(c[6]*1.3)]));
  if(st.kind==='champis')[['Cèpe',12],['Bolet orangé',12]].forEach(q=>L.push(q));
  if(st.kind==='fromage')L.push(['Fromage',30]);
  if(st.kind==='fleurs')L.push(['Bouquet de fleurs',20]);if(st.kind==='miel')L.push(['Pot de miel',18],['Confiture',15]);
  if(st.kind==='mall'){['pommes','poires','abricots'].forEach(n=>L.push([n,12]));if(typeof CROPS!=='undefined')CROPS.slice(0,8).forEach(c=>L.push([c[0],Math.round(c[6]*2)]));L.push(['Fromage',45],['Pot de miel',28],['Bouquet de fleurs',30])}return L}
function openStall(st){const L=stallGoods(st);$('snkT').textContent=st.title+(st.kind==='mall'?' · plus cher, mais tout au même endroit':'');
  $('snkL').innerHTML=(L.length?L.map(([n,p])=>`<button data-buy="${esc(n)}" data-p="${p}"><b class="nm">Acheter : ${esc(n)}${(()=>{const v=typeof BAGV==='function'?BAGV(n):null;return v&&!v.noeat&&typeof fxTag==='function'?fxTag(v.fx):''})()}</b><span>${p} pts</span></button>`).join(''):'')+`<button data-sellhere="1">Vendre ce que j’ai dans mon sac<span>›</span></button>`;$('snkMenu').hidden=false}
addEventListener('load',()=>$('snkL').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.buy){e.stopImmediatePropagation();const n=b.dataset.buy,p=+b.dataset.p;if(SV.pts<p){toast('Pas assez de points');return}if(bagCount()>=SV.bagCap){toast('Ton sac est plein !');return}addPts(-p);bagAdd(n);toast(n+' dans ton sac (−'+p+' pts)')}
  else if(b.dataset.sellhere){e.stopImmediatePropagation();$('snkMenu').hidden=true;$('bagBox').hidden=false;renderBag()}},true));
CTXP.push(()=>{if(AREA!=='out'||FRIDE.on)return [];const st=nearStall(2.4);if(!st||st.kind==='x')return [];return [{label:(st.kind==='mall'?'Entrer à la ':'Stand · ')+st.title,prio:7,fn:()=>openStall(st)}]});
/* ===== roseraie agrandie : le jeu des roses (orthographe) — va toucher le rosier qui porte le bon mot ===== */
const ROSEG={on:false,qi:0,list:[],score:0,bushes:[]};
const QROSE=[['Les roses ___ belles.','sont',['son','sons']],['Elle ___ cueilli une rose.','a',['à','as']],['Il va ___ la roseraie.','à',['a','as']],['Le jardinier ___ sa fille arrosent.','et',['est','ait']],
 ['Cette rose ___ rouge.','est',['et','ai']],['Ils ont planté ___ rosiers.','leurs',['leur','l’heure']],['Les fleurs que j’ai ___ sentent bon.','cueillies',['cueilli','cueillis']],['___ abeilles butinent les roses.','Ces',['Ses','C’est']],
 ['Tu ___ arrosé les tulipes.','as',['a','à']],['Nous avons ___ des graines.','semé',['semer','semez']],['Il faut ___ les rosiers en hiver.','tailler',['taillé','taillez']],['Mes amies sont ___ voir le jardin.','venues',['venu','venus']],
 ['Les pétales ___ tombés.','sont',['son','sont-ils']],['Je ___ un bouquet pour maman.','fais',['fait','fai']],['Vous ___ très gentils.','êtes',['étés','êtres']],['___ roses sont à moi.','Ces',['Ses','C’est']]];
occ(41,-124,63,-107);
{const g=G(S),C0={x:52,z:-115.5};
 const lawn=new THREE.Mesh(new THREE.CircleGeometry(8,40).rotateX(-PI/2),tm(0x8cc46a,'grass'));lawn.position.set(C0.x,.018,C0.z);g.add(lawn);
 for(let k=0;k<22;k++){const a=k/22*TAU;const x=C0.x+Math.cos(a)*7.4,z=C0.z+Math.sin(a)*7.4;if(Math.abs(a-PI/2)<.35)continue;/* gap = entrance (north) */
   FM(SPH(.55,10,8),PLAIN(0x4a9a4a),g,[x,.45,z],null,.004).scale.set(1,.8,1);for(let j=0;j<4;j++)FM(SPH(.11,8,6),PLAIN([0xff6a9a,0xe2384a,0xfff0f4][(k+j)%3]),g,[x+Math.cos(j*1.6)*.42,.7+(j%2)*.15,z+Math.sin(j*1.6)*.42],null,0);colCirc(x,z,.5)}
 [[-4.2,1.2],[0,-3.2],[4.2,1.2]].forEach(([dx,dz],i)=>{const x=C0.x+dx,z=C0.z+dz,b=G(g,[x,0,z]);FM(SPH(.9,14,10),PLAIN(0x3f8a4a),b,[0,.85,0],null,.005).scale.set(1,1.1,1);
   for(let j=0;j<14;j++){const a=j*2.4,h=.4+(j%5)*.3;FM(SPH(.15,10,8),PLAIN([0xff6a9a,0xe2384a,0xffd0e0][i]),b,[Math.cos(a)*.85,h,Math.sin(a)*.85],null,.002)}colCirc(x,z,.9);
   const p=G(b,[0,0,1.25]);BX(.06,.9,.06,0x6b4a34,p,0,.45,0,0,false);const pl_=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.42),new THREE.MeshBasicMaterial({map:signTex('?','#fff6ea','#8a2a4a',384,120)}));pl_.position.set(0,1.05,.04);p.add(pl_);
   ROSEG.bushes.push({x,z:z+1.25,plate:pl_,b})});
 const sg=G(g,[C0.x,0,C0.z+8.6]);BX(.1,1.6,.1,0x6b4a34,sg,0,.8,0,0,false);const sm=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.6),new THREE.MeshBasicMaterial({map:signTex('Jeu des roses','#e05aa0','#fff6ea',640,140)}));sm.position.set(0,1.6,.06);sg.add(sm);colCirc(C0.x,C0.z+8.6,.12);ROSEG.sign={x:C0.x,z:C0.z+8.6};
 pathStrip([[50,-101],[51.5,-106],[C0.x,C0.z+7.6]],2,gravelM)}
{const d=document.createElement('div');d.id='roseQ';d.hidden=true;$('stage').appendChild(d);const st=document.createElement('style');st.textContent='#roseQ{position:absolute;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 64px);background:#fff;border-radius:18px;padding:10px 16px;box-shadow:0 6px 0 rgba(31,26,43,.2);border-top:6px solid #e05aa0;font:800 17px system-ui,sans-serif;color:#1f1a2b;max-width:min(520px,calc(100vw - 24px));text-align:center;z-index:30}#roseQ small{display:block;font-weight:600;font-size:13px;color:#6a6480}#roseQ[hidden]{display:none!important}';document.head.appendChild(st)}
function roseAsk(){const q=ROSEG.list[ROSEG.qi];const opts=fshuffle([q[1],...q[2]]);ROSEG.opts=opts;ROSEG.bushes.forEach((b,i)=>{b.plate.material.map=signTex(opts[i],'#fff6ea','#8a2a4a',384,120);b.plate.material.needsUpdate=true});
  $('roseQ').innerHTML=`${esc(q[0].replace('___','……'))}<small>Rose ${ROSEG.qi+1}/8 · va toucher le rosier qui porte le bon mot</small>`;$('roseQ').hidden=false}
function roseStart(){ROSEG.on=true;ROSEG.qi=0;ROSEG.score=0;ROSEG.list=fshuffle(QROSE.slice()).slice(0,8);roseAsk();toast('Lis la phrase en haut, puis va au rosier qui porte le bon mot !')}
function roseEnd(){ROSEG.on=false;$('roseQ').hidden=true;ROSEG.bushes.forEach(b=>{b.plate.material.map=signTex('?','#fff6ea','#8a2a4a',384,120)});const bonus=ROSEG.score>=7?15:0;if(bonus)addPts(bonus);toast(`Jeu des roses terminé : ${ROSEG.score}/8 bonnes réponses${bonus?' · bonus +15 pts !':''}`)}
CTXP.push(()=>{if(AREA!=='out'||FRIDE.on)return [];const x=pl.position.x,z=pl.position.z,out=[];
  if(Math.hypot(x-ROSEG.sign.x,z-ROSEG.sign.z)<2.2)out.push(ROSEG.on?{label:'Arrêter le jeu des roses',prio:6,fn:roseEnd}:{label:'Jeu des roses (orthographe)',prio:7,fn:roseStart});
  if(ROSEG.on)ROSEG.bushes.forEach((b,i)=>{if(Math.hypot(x-b.x,z-b.z)<1.6)out.push({label:'Choisir « '+ROSEG.opts[i]+' »',prio:9,fn:()=>{const q=ROSEG.list[ROSEG.qi],ok=ROSEG.opts[i]===q[1];act={id:'fpick',t:0,dur:.9,lock:true};
    if(ok){ROSEG.score++;addPts(4);popText('+4',new V3(b.x,1.8,b.z));PA.burst(b.x,1.4,b.z-1.2,24,1.4,{c:0xff6a9a,s:.1,life:1,h:2,g:-.5});toast('Bravo ! « '+q[0].replace('___',q[1])+' »')}
    else toast('Raté : il fallait « '+q[1]+' » → '+q[0].replace('___',q[1]));
    ROSEG.qi++;if(ROSEG.qi>=8)setTimeout(roseEnd,900);else setTimeout(roseAsk,900)}})});
  return out});
