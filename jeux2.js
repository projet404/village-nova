'use strict';
/* ===== AM : jeux à acheter, interactifs, seul (contre l'ordinateur) ou à deux avec un copain en ligne (13 déc.) =====
   Nouveaux objets (ajoutés à la FIN de FURN) : Jeu d'échecs, Jeu de dames, Puissance 4, Table de hockey.
   Jeux : échecs, dames, puissance 4 (chacun son tour) ; baby-foot, ping-pong, hockey (en direct) ; borne d'arcade / console (attrape-étoiles),
   mini grappin, panier de basket, tapis de danse (seul).
   À deux : Firebase monde/tables/<clé> (clé = pièce + position de l'objet, la même chez tous) = {g,p0,n0,p1,n1,s (état en texte JSON),tr,live,i1,q1,t}.
   Le joueur 0 (celui qui crée la partie) est devant l'objet, le joueur 1 derrière (jamais l'un sur l'autre). En direct, le joueur 0 calcule la balle. */
const JX0=FURN.length;
{const tableT=(g,w,d,c)=>{fb(g,w,.06,d,WOOD(c),0,.74,0,.02);legs4(g,w,d,.71,WOOD(new THREE.Color(c).multiplyScalar(.8).getHex()))};
 const board=(g,y,s,draw)=>{const cv=document.createElement('canvas');cv.width=cv.height=256;draw(cv.getContext('2d'),256);const t=new THREE.CanvasTexture(cv);const m=new THREE.Mesh(new THREE.PlaneGeometry(s,s),new THREE.MeshToonMaterial({map:t,gradientMap:grad}));m.rotation.x=-PI/2;m.position.y=y;g.add(m)};
 const checker=(a,b)=>(x,s)=>{const k=s/8;for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=(i+j)%2?a:b;x.fillRect(i*k,j*k,k,k)}};
 FURN.push(
  ['Jeu d’échecs','Jeux',220,g=>{tableT(g,.8,.8,0x8a5a3a);board(g,.775,.62,checker('#6b4a34','#f4e6c8'));[[-1,0xffffff],[1,0x2a2733]].forEach(([s,c])=>{for(let i=0;i<8;i++){const x=-.27+i*.0775;fc(g,.022,.026,.05,PLAIN(c),x,.8,s*.27,10,.003);fc(g,.022,.026,.05,PLAIN(c),x,.8,s*.19,10,.003)}
     fc(g,.026,.03,.12,PLAIN(c),-.0388,.84,s*.27,10,.003);fs(g,.025,PLAIN(0xffd23a),-.0388,.92,s*.27,0)})}],
  ['Jeu de dames','Jeux',160,g=>{tableT(g,.8,.8,0xc8935a);board(g,.775,.62,checker('#3a2a24','#e8d8c0'));[[-1,0xfff6ea],[1,0x9a2a2a]].forEach(([s,c])=>{for(let r=0;r<3;r++)for(let i=0;i<4;i++){const x=-.27+(i*2+(r%2))*.0775,z=s*(.27-r*.0775);fc(g,.03,.03,.018,PLAIN(c),x,.785,z,12,.002)}})}],
  ['Puissance 4','Jeux',140,g=>{fb(g,.7,.06,.28,PLAIN(0x2a5ad8),0,.03,0,.02);fb(g,.62,.52,.05,PLAIN(0x3a6ae8),0,.33,0,.02);for(let r=0;r<6;r++)for(let c=0;c<7;c++){const k=(r*7+c)%5;fc(g,.03,.03,.06,PLAIN(k===1?0xe2384a:k===3?0xffd23a:0xf4f2fa),-.255+c*.085,.12+r*.08,0,12,0).rotation.x=PI/2}}],
  ['Table de hockey','Jeux',380,g=>{fb(g,1,.12,1.7,PLAIN(0x3a8ae0),0,.72,0,.03);fb(g,.92,.02,1.62,PLAIN(0xf4f8ff),0,.79,0,.01,0);legs4(g,1,1.7,.68,PLAIN(0x2a2733));fb(g,.92,.006,.02,PLAIN(0xe2384a),0,.801,0,.002,0);
    [-1,1].forEach(s=>{fc(g,.06,.06,.05,PLAIN(s>0?0xe2384a:0x3346c8),0,.83,s*.6,16,.003);fb(g,.3,.06,.03,PLAIN(0x2a2733),0,.8,s*.82,.01,0)});fc(g,.04,.04,.015,PLAIN(0x2a2733),.1,.81,.1,14,0)}]);}
const JXN=['Jeu d’échecs','Jeu de dames','Puissance 4','Table de hockey'];
/* sorte de jeu d'un objet (null = pas un jeu) */
function GAMEOF(id){const n=FURN[id]&&FURN[id][0];if(!n)return null;if(n==='Jeu d’échecs')return 'echecs';if(n==='Jeu de dames')return 'dames';if(n==='Puissance 4')return 'p4';if(n==='Table de hockey')return 'hockey';
  if(/^Baby-foot/.test(n))return 'foot';if(/ping-pong/i.test(n))return 'pong';if(/^(Borne d’arcade|Console de jeu)/.test(n))return 'etoiles';if(/^Mini grappin/.test(n))return 'grappin';if(/^Panier de basket/.test(n))return 'basket';if(/^Tapis de danse/.test(n))return 'danse';return null}
const GINFO={echecs:['♟️ Échecs',1,'ftable'],dames:['⚪ Dames',1,'ftable'],p4:['🔴 Puissance 4',1,'ftable'],foot:['⚽ Baby-foot',1,'ftable'],pong:['🏓 Ping-pong',1,'farcade'],hockey:['🏒 Hockey de table',1,'ftable'],
  etoiles:['⭐ Attrape-étoiles',0,'farcade'],grappin:['🧸 Mini grappin',0,'farcade'],basket:['🏀 Panier de basket',0,'flook'],danse:['💃 Tapis de danse',0,null]};
/* ---------- fenêtre ---------- */
{const d=document.createElement('div');d.className='plan';d.id='gmBox';d.hidden=true;d.innerHTML='<div style="max-width:560px"><header><h2 id="gmT"></h2><button class="x" id="gmX">Quitter</button></header><p class="bagHint" id="gmS" style="margin:0 0 6px;font-weight:700"></p><canvas id="gmC" width="520" height="520" style="width:100%;touch-action:none;border-radius:12px;display:block;background:#2a2733"></canvas><div id="gmB" style="margin-top:8px"></div></div>';
 $('stage').appendChild(d);d.addEventListener('pointerdown',e=>e.stopPropagation());
 const st=document.createElement('style');st.textContent='#gmBox>div{max-height:calc(100svh - 16px);overflow-y:auto}#gmB{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}#gmB button{flex:1 1 auto;min-width:64px;padding:10px 12px;border:0;border-radius:12px;font:700 15px system-ui;background:#efeaf8;color:#2a2733}#gmB button.go{background:#9a5cff;color:#fff}';document.head.appendChild(st);$('gmX').addEventListener('click',()=>gmQuit(true))}
const GM={on:false};
const gmS=t=>{$('gmS').textContent=t};
function gmBtns(L){$('gmB').innerHTML=L.map(([k,t,c])=>`<button data-b="${k}" class="${c||''}">${t}</button>`).join('')}
$('gmB').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!GM.on)return;e.stopPropagation();const k=b.dataset.b;if(GM.btn)GM.btn(k)});
/* récompense : 3 pts par victoire ou beau score, 10 fois par jour */
function gmReward(msg){const day=new Date().toDateString();SV.jxw=SV.jxw&&SV.jxw.d===day?SV.jxw:{d:day,n:0};if(SV.jxw.n<10){SV.jxw.n++;save();addPts(3);toast(msg+' +3 pts')}else toast(msg)}
const NETOK=()=>typeof RNET!=='undefined'&&RNET.ref&&RNET.conn&&typeof NET!=='undefined'&&NET.on;
/* ---------- ouvrir un jeu ---------- */
function gmOpen(it,by){const k=GAMEOF(it.id);if(!k)return;const I=GINFO[k],fd=furnTop(it.id),g=it.g,w=it.g.getWorldPosition(new V3());
  Object.assign(GM,{on:true,k,it,by,g,fd,side:0,net:null,key:(AREA+'_'+Math.round(w.x*10)+'_'+Math.round(w.z*10)).replace(/[.#$\[\]\/]/g,'_'),G:null,btn:null,loop:0});
  $('gmT').textContent=I[0];$('gmBox').hidden=false;const cv=$('gmC');const sq=['echecs','dames','p4','grappin','basket'].includes(k);cv.width=520;cv.height=sq?520:Math.round(520*1.45);
  /* v206 (AZ2) : en paysage sur téléphone, le jeu tient dans la hauteur de l'écran (on voyait pas le bas) */cv.style.width=sq?'min(100%,calc(100svh - 170px))':'min(100%,calc((100svh - 190px)/1.45))';cv.style.margin='0 auto';gmMenu()}
function gmMenu(){const I=GINFO[GM.k];gmDraw0();
  if(!I[1]){gmS('');gmBtns([['solo','▶ Jouer','go']]);GM.btn=k=>{if(k==='solo')gmStart(null)};return}
  const L=[['solo','🤖 Contre l’ordinateur','go']];if(NETOK())L.push(['host','👫 Avec un copain']);gmBtns(L);gmS(NETOK()?'Joue seul, ou invite un copain qui est près de toi.':'Connecte-toi en ligne pour jouer avec un copain.');
  GM.btn=k=>{if(k==='solo')gmStart(null);else if(k==='host')gmHost();else if(k==='join')gmJoin()};
  /* AS3 : la demande d'un copain s'affiche en direct (avant : lue une seule fois à l'ouverture → rien si le copain invitait après) ;
     une demande d'un joueur qui n'est plus en ligne est effacée */
  gmWatchOff();if(NETOK()){const ref=RNET.ref('monde/tables/'+GM.key),k0=GM.k;
    const f=s=>{if(!GM.on||GM.G||GM.k!==k0||GM.host||GM.joining)return;const v=s.val();
      if(v&&v.p0&&v.p0!==RNET.ME&&!v.p1&&!(RNET.others&&RNET.others.has(v.p0))&&(!v.t||NOWS()-v.t>15000)){ref.remove().catch(()=>{});return}
      const L2=L.slice();if(v&&v.g===k0&&v.p0&&v.p0!==RNET.ME&&!v.p1){L2.unshift(['join','▶ Rejoindre la partie de '+String(v.n0||'?').slice(0,16),'go']);gmBtns(L2);gmS(v.n0+' t’attend pour jouer !')}
      else{gmBtns(L2);gmS('Joue seul, ou invite un copain qui est près de toi.')}};
    ref.on('value',f,()=>{});GM.wr={ref,f}}}
function gmWatchOff(){if(GM.wr){try{GM.wr.ref.off('value',GM.wr.f)}catch(e){}GM.wr=null}}
function gmDraw0(){const cv=$('gmC'),x=cv.getContext('2d');x.fillStyle='#2a2733';x.fillRect(0,0,cv.width,cv.height);x.fillStyle='#fff';x.font='bold 30px system-ui';x.textAlign='center';x.fillText(GINFO[GM.k][0],cv.width/2,cv.height/2)}
/* Nova s'installe : devant (joueur 0) ou derrière (joueur 1) */
function gmSeat(){const I=GINFO[GM.k],g=GM.g,fd=GM.fd,s=GM.side?-1:1,by=GM.by;if(GM.k==='danse'){act={id:'danse',t:0,loop:1};return}
  const floor=/^Console/.test(FURN[GM.it.id][0]),ax=GM.k==='pong'&&fd.w>fd.d,dz=floor?1.5:ax?fd.w/2+.35:(fd.d/2+.32),pose=floor?'fpad':I[2]||'ftable',L=d=>ax?new V3(s*d,0,0):new V3(0,0,s*d);const st=g.localToWorld(L(dz+.5));
  seatBegin(pose,()=>{const p=g.localToWorld(L(dz));p.y=by+(floor?.02:0);return p},()=>yawOf(g)+(ax?(GM.side?PI/2:-PI/2):(GM.side?0:PI)),{x:st.x,y:by,z:st.z},'Arrêter')}
function gmStart(net){gmWatchOff();const T=GT[GM.k];GM.net=net;GM.side=net?net.side:0;GM.G=T.init();GM.G.over=false;gmBtns(T.btns?T.btns():[]);GM.btn=T.btn||null;gmSeat();if(T.start)T.start();gmHud();
  if(!GM.loop){let lt=performance.now();const f=()=>{if(!GM.on){GM.loop=0;return}const n=performance.now(),dt=Math.min(.05,(n-lt)/1000);lt=n;if(GM.G){if(T.step&&!GM.G.over)T.step(dt);GT[GM.k].draw()}GM.loop=requestAnimationFrame(f)};GM.loop=requestAnimationFrame(f)}}
function gmHud(){const T=GT[GM.k];if(T.hud)gmS(T.hud())}
function gmEnd(msg,won){if(!GM.G||GM.G.over)return;GM.G.over=true;gmS(msg);if(won)gmReward(msg);else toast(msg);gmBtns([['again','🔁 Rejouer','go'],['menu','Menu']]);
  GM.btn=k=>{if(k==='again'){const n=GM.net;if(n&&n.ref&&n.side===1){toast('C’est '+(n.n||'ton copain')+' qui relance la partie');return}if(n&&n.ref){if(n.side===0)n.ref.update({s:JSON.stringify(Object.assign(GT[GM.k].init(),{z:Date.now()})),live:null,w:null}).catch(()=>{});GM.G=GT[GM.k].init();GM.G.over=false;gmBtns(GT[GM.k].btns?GT[GM.k].btns():[]);GM.btn=GT[GM.k].btn||null;gmHud()}else gmStart(null)}else if(k==='menu'){gmLeave();GM.G=null;gmMenu()}}}
function gmLeave(){const n=GM.net;if(n&&n.ref){try{n.ref.off()}catch(e){}if(n.side===0)n.ref.remove().catch(()=>{});else n.ref.update({q1:1}).catch(()=>{});clearInterval(n.iv)}GM.net=null;if(FRIDE.on==='siege')seatEnd();if(act&&act.id==='danse')act=null}
function gmQuit(){gmWatchOff();/* AS3 : on attendait un copain → la demande est retirée (avant : elle restait affichée chez les autres) */if(GM.host){try{GM.host.off();GM.host.remove().catch(()=>{})}catch(e){}GM.host=null}gmLeave();if(GM.loop)cancelAnimationFrame(GM.loop);GM.loop=0;GM.on=false;GM.G=null;$('gmBox').hidden=true}
VILLAGE.anim.push(()=>{if(GM.on&&!inRoom&&!(typeof JARD!=='undefined'&&Object.values(JARD.g).some(J=>J.items.includes(GM.it))))gmQuit()});
/* clavier : pendant un jeu, les flèches vont au jeu (pas à Nova) */
addEventListener('keydown',e=>{if(!GM.on||!GM.G)return;const T=GT[GM.k];if(T.key&&T.key(e.code,true)!==false){e.preventDefault();e.stopImmediatePropagation()}},true);
addEventListener('keyup',e=>{if(!GM.on||!GM.G)return;const T=GT[GM.k];if(T.key&&T.key(e.code,false)!==false){e.preventDefault();e.stopImmediatePropagation()}},true);
{const cv=$('gmC');const pt=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
 cv.addEventListener('pointerdown',e=>{if(!GM.G)return;cv.setPointerCapture(e.pointerId);GM.drag=1;const T=GT[GM.k];if(T.tap)T.tap(...pt(e));if(T.move)T.move(...pt(e))});
 cv.addEventListener('pointermove',e=>{if(!GM.G||!GM.drag)return;const T=GT[GM.k];if(T.move)T.move(...pt(e))});
 const up=()=>{GM.drag=0};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up)}
/* ---------- à deux, en ligne ---------- */
function gmHost(){gmWatchOff();const ref=RNET.ref('monde/tables/'+GM.key),T=GT[GM.k];GM.host=ref;
  ref.set({g:GM.k,p0:RNET.ME,n0:NET.nom,s:JSON.stringify(T.init()),tr:0,t:RNET.TS}).then(()=>{ref.onDisconnect().remove();gmS('En attente d’un copain… Dis-lui de venir toucher ce jeu et « Rejoindre ».');gmBtns([['cancel','Annuler']]);
    GM.btn=k=>{if(k==='cancel'){ref.off();ref.remove().catch(()=>{});GM.host=null;gmMenu()}};
    ref.on('value',s=>{const v=s.val();if(!GM.on)return;if(!v){if(GM.net){toast('La partie est terminée');gmLeave();GM.G=null;gmMenu()}return}
      if(!GM.net&&v.p1){GM.host=null;gmStart({ref,side:0,n:v.n1});toast(v.n1+' joue avec toi !');gmNetStart()}if(GM.net)gmNetIn(v)})}).catch(()=>toast('Jeu à deux pas encore activé : l’adulte doit recoller les règles Firebase.'))}
/* v204 (AM3) : le copain ne pouvait pas rejoindre : gmWatchOff() AVANT la transaction vidait la copie locale de la table, la transaction voyait « rien » et abandonnait.
   Maintenant on garde l'écoute pendant la transaction, et une table vue vide est renvoyée telle quelle (Firebase recommence alors avec la vraie valeur du serveur). */
function gmJoin(){const ref=RNET.ref('monde/tables/'+GM.key);GM.joining=1;ref.transaction(v=>{if(v==null)return null;if(v.g===GM.k&&v.p0&&v.p0!==RNET.ME&&(!v.p1||v.p1===RNET.ME)){v.p1=RNET.ME;v.n1=NET.nom;v.q1=null;return v}return}).then(r=>{GM.joining=0;gmWatchOff();const v=r.snapshot.val();if(!r.committed||!v||v.p1!==RNET.ME){toast('La partie n’est plus libre');gmMenu();return}
    ref.child('q1').onDisconnect().set(1);gmStart({ref,side:1,n:v.n0});gmNetStart();ref.on('value',s=>{const w=s.val();if(!GM.on||!GM.net)return;if(!w){toast(v.n0+' a quitté la partie');gmLeave();GM.G=null;gmMenu();return}gmNetIn(w)})}).catch(()=>{GM.joining=0;toast('Impossible de rejoindre');gmMenu()})}
function gmNetStart(){const n=GM.net,T=GT[GM.k];if(T.rt)n.iv=setInterval(()=>{if(!GM.net||!GM.G)return;if(n.side===0)n.ref.update({live:T.live()}).catch(()=>{});else n.ref.update({i1:Math.round(GM.G.p[1]*1000)/1000}).catch(()=>{})},110)}
function gmNetIn(v){const n=GM.net,T=GT[GM.k];if(n.side===0&&v.q1){toast((n.n||'Ton copain')+' a quitté la partie');gmLeave();GM.G=null;gmMenu();return}
  if(T.rt){if(n.side===0){if(v.i1!=null)GM.G.p1t=v.i1}else if(v.live)T.recv(v.live);if(v.s&&n.side===1&&v.s!==n.ls){n.ls=v.s;if(GM.G.over){GM.G=T.init();GM.G.over=false;gmBtns([]);gmHud()}}return}
  if(v.s&&v.s!==n.ls){n.ls=v.s;let s=null;try{s=JSON.parse(v.s)}catch(e){}if(s){const was=GM.G&&GM.G.over;GM.G=Object.assign(s,{over:false,sel:null});if(was)gmBtns([]);gmHud();T.check&&T.check()}}}
/* jouer un coup (chacun son tour) : en ligne on l'envoie, seul l'ordinateur répond */
function gmPlayed(){const T=GT[GM.k],G=GM.G;gmHud();if(GM.net){const s=Object.assign({},G);delete s.over;delete s.sel;const js=JSON.stringify(s);GM.net.ls=js;GM.net.ref.update({s:js}).catch(()=>{})}if(T.check&&T.check())return;
  if(!GM.net&&G.tr===1)setTimeout(()=>{if(GM.G===G&&!G.over&&G.tr===1){T.ai();gmHud();T.check&&T.check();if(G.tr===1&&!G.over)gmPlayed()}},550)}
const myTurn=()=>GM.G&&!GM.G.over&&GM.G.tr===GM.side;
const nm=s=>GM.net?(s===GM.side?'Toi':(GM.net.n||'Ton copain')):(s===0?'Toi':'L’ordinateur');
function bdraw(cell){const cv=$('gmC'),x=cv.getContext('2d'),W=cv.width,k=W/8;for(let r=0;r<8;r++)for(let c=0;c<8;c++){const i=GM.side?63-(r*8+c):r*8+c;cell(x,i,c*k,r*k,k,(r+c)%2)}return x}
const bidx=(u,v)=>{const c=clamp(Math.floor(u*8),0,7),r=clamp(Math.floor(v*8),0,7),i=r*8+c;return GM.side?63-i:i};
/* ---------- les jeux ---------- */
const GT={};
/* Puissance 4 */
GT.p4={init:()=>({b:Array(42).fill(0),tr:0}),
 hud:()=>GM.G.over?'':myTurn()?'À toi : touche une colonne':'Au tour de '+nm(GM.G.tr),
 drop(G,c){for(let r=5;r>=0;r--)if(!G.b[r*7+c]){G.b[r*7+c]=G.tr+1;return r}return -1},
 win(b,v){const at=(r,c)=>r>=0&&r<6&&c>=0&&c<7?b[r*7+c]:0;for(let r=0;r<6;r++)for(let c=0;c<7;c++){if(at(r,c)!==v)continue;for(const [a,e] of [[0,1],[1,0],[1,1],[1,-1]])if(at(r+a,c+e)===v&&at(r+2*a,c+2*e)===v&&at(r+3*a,c+3*e)===v)return true}return false},
 tap(u){if(!myTurn())return;const G=GM.G,c=clamp(Math.floor(u*7),0,6);if(GT.p4.drop(G,c)<0)return;G.tr=1-G.tr;gmPlayed()},
 check(){const G=GM.G;for(const s of [0,1])if(GT.p4.win(G.b,s+1)){gmEnd(s===GM.side?'🎉 Tu as gagné !':nm(s)+' gagne !',s===GM.side);return true}if(G.b.every(Boolean)){gmEnd('Match nul !',false);return true}return false},
 ai(){const G=GM.G,T=GT.p4,free=[0,1,2,3,4,5,6].filter(c=>!G.b[c]);const tryC=(c,v)=>{const b=G.b.slice();for(let r=5;r>=0;r--)if(!b[r*7+c]){b[r*7+c]=v;break}return T.win(b,v)};
   let c=free.find(c=>tryC(c,2));if(c==null)c=free.find(c=>tryC(c,1));if(c==null){const w=free.map(c=>[c,4-Math.abs(3-c)+Math.random()*3]).sort((a,b)=>b[1]-a[1]);c=w[0][0]}T.drop(G,c);G.tr=0},
 draw(){const cv=$('gmC'),x=cv.getContext('2d'),W=cv.width,H=cv.height,k=W/7;x.fillStyle='#2a5ad8';x.fillRect(0,0,W,H);const top=(H-k*6)/2;
   for(let r=0;r<6;r++)for(let c=0;c<7;c++){const v=GM.G.b[r*7+c];x.fillStyle=v===1?'#e2384a':v===2?'#ffd23a':'#f4f2fa';x.beginPath();x.arc(c*k+k/2,top+r*k+k/2,k*.4,0,TAU);x.fill()}
   x.fillStyle='#fff';x.font='bold 16px system-ui';x.textAlign='left';x.fillText('🔴 '+nm(0)+'   🟡 '+nm(1),8,top-8)}};
/* Dames (8×8) : 1/3 = joueur 0 (monte), 2/4 = joueur 1 (descend) ; 3/4 = dames */
const dOwn=(p,s)=>s?(p===2||p===4):(p===1||p===3);
GT.dames={init:()=>{const b=Array(64).fill(0);for(let r=0;r<8;r++)for(let c=0;c<8;c++)if((r+c)%2){if(r<3)b[r*8+c]=2;if(r>4)b[r*8+c]=1}return {b,tr:0,ch:null}},
 hud:()=>GM.G.over?'':myTurn()?(GM.G.ch!=null?'Encore une prise possible !':'À toi : touche un pion puis sa case'):'Au tour de '+nm(GM.G.tr),
 moves(G,s){const b=G.b,M=[];for(let i=0;i<64;i++){const p=b[i];if(!dOwn(p,s))continue;if(G.ch!=null&&i!==G.ch)continue;const r=i>>3,c=i&7,king=p>2,fw=s?1:-1;
   for(const dr of [-1,1])for(const dc of [-1,1]){const r1=r+dr,c1=c+dc;if(r1<0||r1>7||c1<0||c1>7)continue;const q=b[r1*8+c1];
     if(!q){if(G.ch==null&&(king||dr===fw))M.push([i,r1*8+c1,-1])}else if(dOwn(q,1-s)){const r2=r1+dr,c2=c1+dc;if(r2>=0&&r2<8&&c2>=0&&c2<8&&!b[r2*8+c2])M.push([i,r2*8+c2,r1*8+c1])}}}return M},
 play(G,m){const b=G.b,s=G.tr;let p=b[m[0]];b[m[1]]=p;b[m[0]]=0;if(m[2]>=0)b[m[2]]=0;const r=m[1]>>3;let promo=false;if(p<3&&((s===0&&r===0)||(s===1&&r===7))){b[m[1]]=p+2;promo=true}
   if(m[2]>=0&&!promo){G.ch=m[1];if(GT.dames.moves(G,s).some(q=>q[2]>=0))return}G.ch=null;G.tr=1-s},
 tap(u,v){if(!myTurn())return;const G=GM.G,i=bidx(u,v),M=GT.dames.moves(G,G.tr);if(dOwn(G.b[i],G.tr)&&(G.ch==null||G.ch===i)){G.sel=i;return}if(G.sel==null)return;const m=M.find(q=>q[0]===G.sel&&q[1]===i);if(!m){G.sel=null;return}
   GT.dames.play(G,m);G.sel=G.ch;gmPlayed()},
 check(){const G=GM.G;const has=s=>G.b.some(p=>dOwn(p,s)),can=s=>GT.dames.moves(Object.assign({},G,{ch:G.tr===s?G.ch:null}),s).length>0;
   for(const s of [0,1])if(!has(1-s)||(G.tr===1-s&&!can(1-s))){gmEnd(s===GM.side?'🎉 Tu as gagné !':nm(s)+' gagne !',s===GM.side);return true}return false},
 ai(){const G=GM.G;let n=0;while(G.tr===1&&!G.over&&n++<12){const M=GT.dames.moves(G,1);if(!M.length)return;const C=M.filter(m=>m[2]>=0),L=C.length?C:M;GT.dames.play(G,L[Math.floor(Math.random()*L.length)])}},
 draw(){const G=GM.G,M=G.sel!=null&&myTurn()?GT.dames.moves(G,G.tr).filter(m=>m[0]===G.sel).map(m=>m[1]):[];
   bdraw((x,i,X,Y,k,dk)=>{x.fillStyle=dk?'#6b4a34':'#e8d8c0';x.fillRect(X,Y,k,k);if(M.includes(i)){x.fillStyle='rgba(120,255,140,.45)';x.fillRect(X,Y,k,k)}if(i===G.sel){x.strokeStyle='#ffd23a';x.lineWidth=4;x.strokeRect(X+2,Y+2,k-4,k-4)}
     const p=G.b[i];if(!p)return;x.fillStyle=p===1||p===3?'#fff6ea':'#b02a2a';x.beginPath();x.arc(X+k/2,Y+k/2,k*.38,0,TAU);x.fill();x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=3;x.stroke();if(p>2){x.fillStyle='#ffd23a';x.font=`bold ${k*.4}px system-ui`;x.textAlign='center';x.textBaseline='middle';x.fillText('♛',X+k/2,Y+k/2+1)}})}};
/* Échecs (sans roque ni prise en passant ; on gagne en prenant le roi) */
const CHV={P:1,N:3,B:3,R:5,Q:9,K:60},CHG={wK:'♔',wQ:'♕',wR:'♖',wB:'♗',wN:'♘',wP:'♙',bK:'♚',bQ:'♛',bR:'♜',bB:'♝',bN:'♞',bP:'♟'};
GT.echecs={init:()=>{const b=Array(64).fill(''),R='RNBQKBNR';for(let c=0;c<8;c++){b[c]='b'+R[c];b[8+c]='bP';b[48+c]='wP';b[56+c]='w'+R[c]}return {b,tr:0}},
 hud:()=>GM.G.over?'':myTurn()?'À toi ('+(GM.side?'noirs':'blancs')+') : touche une pièce puis sa case':'Au tour de '+nm(GM.G.tr),
 moves(b,s){const me=s?'b':'w',op=s?'w':'b',M=[];for(let i=0;i<64;i++){const p=b[i];if(!p||p[0]!==me)continue;const r=i>>3,c=i&7,t=p[1];
   const add=(rr,cc)=>{if(rr<0||rr>7||cc<0||cc>7)return false;const j=rr*8+cc,q=b[j];if(!q){M.push([i,j]);return true}if(q[0]===op)M.push([i,j]);return false};
   if(t==='P'){const d=s?1:-1,st=s?1:6,r1=r+d;if(r1>=0&&r1<8&&!b[r1*8+c]){M.push([i,r1*8+c]);if(r===st&&!b[(r+2*d)*8+c])M.push([i,(r+2*d)*8+c])}for(const dc of [-1,1]){const cc=c+dc;if(r1>=0&&r1<8&&cc>=0&&cc<8){const q=b[r1*8+cc];if(q&&q[0]===op)M.push([i,r1*8+cc])}}}
   else if(t==='N'||t==='K'){const D=t==='N'?[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]]:[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];D.forEach(([a,e])=>add(r+a,c+e))}
   else{const D=t==='R'?[[1,0],[-1,0],[0,1],[0,-1]]:t==='B'?[[1,1],[1,-1],[-1,1],[-1,-1]]:[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];D.forEach(([a,e])=>{let rr=r+a,cc=c+e;while(add(rr,cc)){rr+=a;cc+=e}})}}return M},
 play(G,m){const b=G.b;b[m[1]]=b[m[0]];b[m[0]]='';const p=b[m[1]];if(p[1]==='P'&&((m[1]>>3)===0||(m[1]>>3)===7))b[m[1]]=p[0]+'Q';G.tr=1-G.tr;G.last=m},
 tap(u,v){if(!myTurn())return;const G=GM.G,i=bidx(u,v),me=G.tr?'b':'w';if(G.b[i]&&G.b[i][0]===me){G.sel=i;return}if(G.sel==null)return;const m=GT.echecs.moves(G.b,G.tr).find(q=>q[0]===G.sel&&q[1]===i);G.sel=null;if(!m)return;
   GT.echecs.play(G,m);gmPlayed()},
 check(){const G=GM.G;for(const s of [0,1]){const k=(s?'w':'b')+'K';if(!G.b.includes(k)){gmEnd(s===GM.side?'🎉 Échec et mat : tu as gagné !':nm(s)+' a pris le roi !',s===GM.side);return true}}if(!GT.echecs.moves(G.b,G.tr).length){gmEnd('Partie nulle !',false);return true}return false},
 ai(){const G=GM.G,T=GT.echecs,M=T.moves(G.b,1);if(!M.length)return;let best=null,bs=-1e9;for(const m of M){const cap=G.b[m[1]]?CHV[G.b[m[1]][1]]:0,b2=G.b.slice();b2[m[1]]=b2[m[0]];b2[m[0]]='';if(b2[m[1]][1]==='P'&&(m[1]>>3)===7)b2[m[1]]='bQ';
     let rep=0;for(const q of T.moves(b2,0))if(b2[q[1]])rep=Math.max(rep,CHV[b2[q[1]][1]]);const sc=cap*1.1-rep*.9+((m[1]>>3)*.05)+Math.random()*.6;if(sc>bs){bs=sc;best=m}}T.play(G,best)},
 draw(){const G=GM.G,M=G.sel!=null&&myTurn()?GT.echecs.moves(G.b,G.tr).filter(m=>m[0]===G.sel).map(m=>m[1]):[];
   bdraw((x,i,X,Y,k,dk)=>{x.fillStyle=dk?'#8a6a4a':'#f4e6c8';x.fillRect(X,Y,k,k);if(G.last&&(G.last[0]===i||G.last[1]===i)){x.fillStyle='rgba(255,210,58,.35)';x.fillRect(X,Y,k,k)}if(M.includes(i)){x.fillStyle='rgba(120,255,140,.45)';x.fillRect(X,Y,k,k)}
     if(i===G.sel){x.strokeStyle='#3346c8';x.lineWidth=4;x.strokeRect(X+2,Y+2,k-4,k-4)}const p=G.b[i];if(!p)return;chPiece(x,p,X+k/2,Y+k/2,k)})}};
/* v206 (AZ2) : sur téléphone, les symboles d'échecs s'affichaient parfois en émoji (pion noir en couleur, plus large : pièces superposées, blancs et noirs mélangés).
   Chaque pièce est maintenant un pion rond de SA couleur (blanc ou noir) avec le dessin de la pièce dessus, toujours en « texte » (\uFE0E). */
function chPiece(x,p,cx,cy,k){const w=p[0]==='w',fg=w?'#2a2733':'#fff6ea',bg=w?'#fffdf6':'#2a2733';x.beginPath();x.arc(cx,cy+k*.03,k*.4,0,TAU);x.fillStyle=bg;x.fill();x.lineWidth=Math.max(2,k*.05);x.strokeStyle=w?'#8a7a6a':'#000';x.stroke();
  if(p[1]==='P'){x.beginPath();x.arc(cx,cy-k*.08,k*.1,0,TAU);x.fillStyle=fg;x.fill();x.beginPath();x.moveTo(cx-k*.15,cy+k*.2);x.quadraticCurveTo(cx,cy-k*.12,cx+k*.15,cy+k*.2);x.closePath();x.fill();return}
  x.fillStyle=fg;x.font=`${Math.round(k*.52)}px "Segoe UI Symbol","DejaVu Sans","Noto Sans Symbols2",serif`;x.textAlign='center';x.textBaseline='middle';x.fillText({K:'\u265A',Q:'\u265B',R:'\u265C',B:'\u265D',N:'\u265E'}[p[1]]+'\uFE0E',cx,cy+k*.04)}
/* jeux en direct : baby-foot, ping-pong, hockey (terrain 1 × 1,6 ; joueur 0 en bas) */
const RTC={foot:{bg:'#2f9a5a',line:'#e8fff0',goal:[.33,.67],rows:[[0,1.46,[0],.09],[0,.62,[-.3,0,.3],.08],[1,.14,[0],.09],[1,.98,[-.3,0,.3],.08]],c:['#e2384a','#3346c8']},
  pong:{bg:'#2a6ad8',line:'#ffffff',goal:null,rows:[[0,1.52,[0],.24],[1,.08,[0],.24]],c:['#e2384a','#ffd23a'],net:1},
  hockey:{bg:'#f4f8ff',line:'#e2384a',goal:[.32,.68],rows:[[0,1.4,[0],.16],[1,.2,[0],.16]],c:['#e2384a','#3346c8'],round:1}};
const rtGame=k=>({rt:1,
 init:()=>({p:[.5,.5],p1t:.5,b:{x:.5,y:.8,vx:.25,vy:.55},s:[0,0],tr:0,kd:0}),
 hud:()=>{const G=GM.G;return G.over?'':`${nm(GM.side)} ${G.s[GM.side]} – ${G.s[1-GM.side]} ${nm(1-GM.side)} · premier à 5 · glisse le doigt (ou ← →)`},
 move(u){if(GM.G)GM.G.tx=clamp(GM.side?1-u:u,.05,.95)},key(c,dn){if(c!=='ArrowLeft'&&c!=='ArrowRight')return false;GM.G.kd=dn?(c==='ArrowLeft'?-1:1)*(GM.side?-1:1):0},
 serve(G,to){const a=(Math.random()-.5)*.6;G.b={x:.5,y:.8,vx:Math.sin(a)*.6,vy:(to?-1:1)*.6}},
 step(dt){const G=GM.G,C=RTC[k],me=GM.side,b=G.b;if(G.kd)G.tx=clamp((G.tx!=null?G.tx:G.p[me])+G.kd*dt*1.2,.05,.95);if(G.tx!=null)G.p[me]+=clamp(G.tx-G.p[me],-dt*2.4,dt*2.4);
   const host=!GM.net||me===0;if(!GM.net){const tg=b.vy<0?b.x+(Math.random()-.5)*.02:.5;G.p[1]+=clamp(tg-G.p[1],-dt*.75,dt*.75)}else if(me===0)G.p[1]+=clamp((G.p1t||.5)-G.p[1],-dt*3,dt*3);else if(G.p0t!=null)G.p[0]+=(G.p0t-G.p[0])*Math.min(1,dt*10);
   b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x<.03){b.x=.03;b.vx=Math.abs(b.vx)}if(b.x>.97){b.x=.97;b.vx=-Math.abs(b.vx)}
   for(const [s,y,offs,w] of C.rows){const dir=s?1:-1;if(Math.abs(b.y-y)>.035||Math.sign(b.vy)===dir)continue;for(const o of offs){const px=G.p[s]+o;if(Math.abs(b.x-px)<w/2+.03){b.vy=dir*Math.min(1.5,Math.abs(b.vy)*1.04+.02);b.vx=clamp(b.vx+(b.x-px)*3,-1.1,1.1);if(host)try{SFX.play('pop')}catch(e){}break}}}
   if(!host){if(b.y<.02)b.y=.02;if(b.y>1.58)b.y=1.58;return}
   const inG=x=>!C.goal||(x>C.goal[0]&&x<C.goal[1]);
   if(b.y<0){if(inG(b.x)){G.s[0]++;GT[k].serve(G,1);GT[k].pt(0)}else{b.y=0;b.vy=Math.abs(b.vy)}}
   if(b.y>1.6){if(inG(b.x)){G.s[1]++;GT[k].serve(G,0);GT[k].pt(1)}else{b.y=1.6;b.vy=-Math.abs(b.vy)}}},
 pt(s){gmHud();toast((s===GM.side?'⚽ But pour toi !':'But pour '+nm(s)));const G=GM.G;if(G.s[s]>=5){if(GM.net&&GM.net.side===0)GM.net.ref.update({live:GT[k].live(),w:s+1}).catch(()=>{});gmEnd(s===GM.side?'🎉 Tu as gagné !':nm(s)+' gagne !',s===GM.side)}},
 live(){const G=GM.G,r=v=>Math.round(v*1000)/1000;return {b:[r(G.b.x),r(G.b.y),r(G.b.vx),r(G.b.vy)],p0:r(G.p[0]),s:G.s.slice(),w:G.over?1:0}},
 recv(L){const G=GM.G;if(!G)return;G.b={x:L.b[0],y:L.b[1],vx:L.b[2],vy:L.b[3]};G.p0t=L.p0;const os=G.s.join();G.s=(L.s||[0,0]).slice();if(os!==G.s.join()){gmHud();const w=G.s[0]>G.s[1]?0:1;if(G.s[w]>=5)gmEnd(w===GM.side?'🎉 Tu as gagné !':nm(w)+' gagne !',w===GM.side)}},
 draw(){const G=GM.G,C=RTC[k],cv=$('gmC'),x=cv.getContext('2d'),W=cv.width,H=cv.height,sx=W,sy=H/1.6,fl=GM.side===1,X=v=>(fl?1-v:v)*sx,Y=v=>(fl?1.6-v:v)*sy;
   x.fillStyle=C.bg;x.fillRect(0,0,W,H);x.strokeStyle=C.line;x.lineWidth=3;x.strokeRect(4,4,W-8,H-8);x.beginPath();x.moveTo(0,H/2);x.lineTo(W,H/2);x.stroke();x.beginPath();x.arc(W/2,H/2,W*.12,0,TAU);x.stroke();
   if(C.goal){x.fillStyle='rgba(0,0,0,.35)';x.fillRect(X(fl?C.goal[1]:C.goal[0]),0,(C.goal[1]-C.goal[0])*sx,8);x.fillRect(X(fl?C.goal[1]:C.goal[0]),H-8,(C.goal[1]-C.goal[0])*sx,8)}
   for(const [s,y,offs,w] of C.rows){if(offs.length>1){x.strokeStyle='#c8c8d0';x.lineWidth=3;x.beginPath();x.moveTo(0,Y(y));x.lineTo(W,Y(y));x.stroke()}x.fillStyle=C.c[s];
     for(const o of offs){const px=G.p[s]+o;if(C.round){x.beginPath();x.arc(X(px),Y(y),w/2*sx,0,TAU);x.fill()}else x.fillRect(X(px)-w/2*sx,Y(y)-7,w*sx,14)}}
   x.fillStyle=k==='pong'?'#ffffff':'#1f1a2b';if(k==='foot')x.fillStyle='#ffffff';x.beginPath();x.arc(X(G.b.x),Y(G.b.y),.028*sx,0,TAU);x.fill();
   x.fillStyle='rgba(0,0,0,.5)';x.fillRect(W/2-60,H/2-22,120,44);x.fillStyle='#fff';x.font='bold 26px system-ui';x.textAlign='center';x.textBaseline='middle';x.fillText(G.s[fl?1:0]+' – '+G.s[fl?0:1],W/2,H/2)}});
['foot','pong','hockey'].forEach(k=>GT[k]=rtGame(k));
/* jeux seul */
GT.etoiles={init:()=>({x:.5,f:[],t:45,s:0,life:3,sp:0,kd:0}),hud:()=>GM.G.over?'':`⭐ ${GM.G.s} · ❤️ ${GM.G.life} · ⏱ ${Math.ceil(GM.G.t)} s · glisse le doigt (ou ← →)`,
 move(u){GM.G.tx=clamp(u,.06,.94)},key(c,dn){if(c!=='ArrowLeft'&&c!=='ArrowRight')return false;GM.G.kd=dn?(c==='ArrowLeft'?-1:1):0},
 step(dt){const G=GM.G;if(G.kd)G.tx=clamp((G.tx!=null?G.tx:G.x)+G.kd*dt*1.4,.06,.94);if(G.tx!=null)G.x+=clamp(G.tx-G.x,-dt*2.2,dt*2.2);G.t-=dt;G.sp-=dt;
   if(G.sp<0){G.sp=.45+Math.random()*.4;const r=Math.random();G.f.push({x:.06+Math.random()*.88,y:-.05,v:.35+Math.random()*.35+(45-G.t)*.01,k:r<.18?'☁️':r<.3?'💎':'⭐'})}
   for(const o of G.f){o.y+=o.v*dt;if(!o.done&&o.y>1.32&&o.y<1.42&&Math.abs(o.x-G.x)<.1){o.done=1;if(o.k==='☁️'){G.life--;try{SFX.play('wahwah')}catch(e){}}else{G.s+=o.k==='💎'?3:1;try{SFX.play('pop')}catch(e){}}}}
   G.f=G.f.filter(o=>o.y<1.5&&!o.done);gmHud();if(G.life<=0||G.t<=0)gmEnd('Partie finie : '+G.s+' étoiles !',G.s>=25)},
 draw(){const G=GM.G,cv=$('gmC'),x=cv.getContext('2d'),W=cv.width,H=cv.height,sy=H/1.45;const gr=x.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#1a1440');gr.addColorStop(1,'#3a2a6a');x.fillStyle=gr;x.fillRect(0,0,W,H);
   x.font='34px system-ui';x.textAlign='center';x.textBaseline='middle';G.f.forEach(o=>x.fillText(o.k,o.x*W,o.y*sy));x.font='52px system-ui';x.fillText('🧺',G.x*W,1.38*sy)}};
GT.grappin={init:()=>({c:.5,d:1,n:6,got:0,dropT:0,P:Array.from({length:7},()=>({x:.08+Math.random()*.84,k:['🧸','🦄','🐰','🐻','🐱','🐶','🐼','🦊'][Math.floor(Math.random()*8)]}))}),
 hud:()=>GM.G.over?'':`Essais : ${GM.G.n} · Peluches : ${GM.G.got} · touche « Attraper » quand la pince est au-dessus d’une peluche`,btns:()=>[['grab','🪝 Attraper','go']],
 btn(k){const G=GM.G;if(k!=='grab'||G.over||G.dropT>0||G.n<=0)return;G.dropT=1.2;G.n--},key(c,dn){if(c!=='Space'&&c!=='Enter')return false;if(dn)GT.grappin.btn('grab')},
 step(dt){const G=GM.G;if(G.dropT>0){G.dropT-=dt;if(G.dropT<=.6&&!G.res){const p=G.P.find(o=>Math.abs(o.x-G.c)<.055);G.res=1;if(p&&Math.random()<.8){G.P.splice(G.P.indexOf(p),1);G.got++;toast('Tu as attrapé '+p.k+' !');try{SFX.play('success')}catch(e){}}else toast('Raté… la pince a glissé')}if(G.dropT<=0){G.res=0;gmHud();if(G.n<=0||!G.P.length)gmEnd('Bravo : '+G.got+' peluche'+(G.got>1?'s':'')+' !',G.got>=2)}return}
   G.c+=G.d*dt*.32;if(G.c>.94){G.c=.94;G.d=-1}if(G.c<.06){G.c=.06;G.d=1}},
 draw(){const G=GM.G,cv=$('gmC'),x=cv.getContext('2d'),W=cv.width,H=cv.height;x.fillStyle='#ffd6e0';x.fillRect(0,0,W,H);x.fillStyle='#ff8ac0';x.fillRect(0,H*.82,W,H*.18);x.font='46px system-ui';x.textAlign='center';x.textBaseline='middle';
   G.P.forEach(o=>x.fillText(o.k,o.x*W,H*.78));const dy=G.dropT>0?(G.dropT>.6?(1.2-G.dropT)/.6:G.dropT/.6):0,cy=H*.1+dy*H*.6;x.strokeStyle='#6a6480';x.lineWidth=4;x.beginPath();x.moveTo(G.c*W,0);x.lineTo(G.c*W,cy);x.stroke();x.font='40px system-ui';x.fillText('🪝',G.c*W,cy+16)}};
GT.basket={init:()=>({g:0,d:1,n:10,s:0,anim:0}),hud:()=>GM.G.over?'':`Tirs : ${GM.G.n} · Paniers : ${GM.G.s} · « Tirer » quand la barre est dans le vert`,btns:()=>[['shoot','🏀 Tirer','go']],
 btn(k){const G=GM.G;if(k!=='shoot'||G.over||G.anim>0)return;G.anim=1;G.n--;const ok=G.g>.42&&G.g<.62;G.ok=ok;G.sg=G.g;if(ok)G.s++;setTimeout(()=>{toast(ok?'🏀 Panier !':'Raté !');try{SFX.play(ok?'success':'wahwah')}catch(e){}},700)},
 key(c,dn){if(c!=='Space'&&c!=='Enter')return false;if(dn)GT.basket.btn('shoot')},
 step(dt){const G=GM.G;if(G.anim>0){G.anim-=dt*1.1;if(G.anim<=0){G.anim=0;gmHud();if(G.n<=0)gmEnd(G.s+' paniers sur 10 !',G.s>=6)}return}G.g+=G.d*dt*.9;if(G.g>1){G.g=1;G.d=-1}if(G.g<0){G.g=0;G.d=1}},
 draw(){const G=GM.G,cv=$('gmC'),x=cv.getContext('2d'),W=cv.width,H=cv.height;x.fillStyle='#f4e6c8';x.fillRect(0,0,W,H);x.fillStyle='#fff';x.fillRect(W*.35,H*.08,W*.3,H*.2);x.strokeStyle='#e2384a';x.lineWidth=6;x.beginPath();x.moveTo(W*.42,H*.3);x.lineTo(W*.58,H*.3);x.stroke();
   x.fillStyle='#ddd';x.fillRect(W*.1,H*.88,W*.8,26);x.fillStyle='#2fbf8a';x.fillRect(W*(.1+.8*.42),H*.88,W*.8*.2,26);x.fillStyle='#1f1a2b';x.fillRect(W*(.1+.8*G.g)-3,H*.86,6,34);
   const k=G.anim>0?1-G.anim:0,bx=G.anim>0?lerp(.5,G.ok?.5:(G.sg<.42?.36:.64),k):.5,by=G.anim>0?lerp(.78,.27,k)-Math.sin(k*PI)*.25:.78;x.font='48px system-ui';x.textAlign='center';x.textBaseline='middle';x.fillText('🏀',bx*W,by*H)}};
GT.danse={init:()=>({t:40,s:0,f:[],sp:0,ok:0,miss:0}),hud:()=>GM.G.over?'':`Points : ${GM.G.s} · ⏱ ${Math.ceil(GM.G.t)} s · touche la flèche quand elle arrive sur la ligne`,
 btns:()=>['←','↓','↑','→'].map((a,i)=>['L'+i,a,'go']),btn(k){if(k[0]==='L')GT.danse.hit(+k[1])},
 key(c,dn){const i=['ArrowLeft','ArrowDown','ArrowUp','ArrowRight'].indexOf(c);if(i<0)return false;if(dn)GT.danse.hit(i)},tap(u,v){if(v>.6)GT.danse.hit(clamp(Math.floor(u*4),0,3))},
 hit(l){const G=GM.G;if(!G||G.over)return;const o=G.f.find(q=>q.l===l&&!q.done&&Math.abs(q.y-1.2)<.12);if(o){o.done=1;G.s+=Math.abs(o.y-1.2)<.05?3:1;G.fl=[l,.3,1]}else{G.fl=[l,.3,0]}},
 step(dt){const G=GM.G;G.t-=dt;G.sp-=dt;if(G.fl)G.fl[1]-=dt;if(G.sp<0&&G.t>1.5){G.sp=Math.max(.35,.75-(40-G.t)*.008);G.f.push({l:Math.floor(Math.random()*4),y:-.05})}G.f.forEach(o=>o.y+=dt*.55);G.f=G.f.filter(o=>o.y<1.45&&!o.done);gmHud();if(G.t<=0)gmEnd('Bravo, '+G.s+' points de danse !',G.s>=40)},
 draw(){const G=GM.G,cv=$('gmC'),x=cv.getContext('2d'),W=cv.width,H=cv.height,sy=H/1.45,A=['←','↓','↑','→'],C=['#e2384a','#3a8ae0','#2fbf8a','#ffd23a'];x.fillStyle='#1f1a2b';x.fillRect(0,0,W,H);
   for(let i=0;i<4;i++){x.fillStyle=G.fl&&G.fl[0]===i&&G.fl[1]>0?(G.fl[2]?'rgba(120,255,140,.35)':'rgba(255,80,80,.25)'):'rgba(255,255,255,.05)';x.fillRect(i*W/4+4,0,W/4-8,H)}
   x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.moveTo(0,1.2*sy);x.lineTo(W,1.2*sy);x.stroke();x.font='bold 44px system-ui';x.textAlign='center';x.textBaseline='middle';
   G.f.forEach(o=>{x.fillStyle=C[o.l];x.fillText(A[o.l],(o.l+.5)*W/4,o.y*sy)});for(let i=0;i<4;i++){x.fillStyle='rgba(255,255,255,.35)';x.fillText(A[i],(i+.5)*W/4,1.2*sy)}}};
/* ---------- actions ---------- */
CTXP.push(()=>{if(aiming||FRIDE.on||GM.on||(typeof place!=='undefined'&&place)||(typeof JARD!=='undefined'&&JARD.jpl))return [];let best=null,bd=1.7,by=0;
  if(inRoom){const R=inRoom.room,lv=curLv();R.items.forEach(it=>{if(it.lv!==lv||!GAMEOF(it.id))return;const d=itDist(it,pl.position.x,pl.position.z);if(d<bd){bd=d;best=it;by=lv*R.H}})}
  else if(AREA==='out'&&typeof JARD!=='undefined')Object.values(JARD.g).forEach(J=>J.items.forEach(it=>{if(!GAMEOF(it.id))return;const d=Math.hypot(it.g.position.x-pl.position.x,it.g.position.z-pl.position.z);if(d<bd){bd=d;best=it;by=it.g.position.y}}));
  if(!best)return [];const k=GAMEOF(best.id),it=best,y=by;return [{label:'🎮 Jouer · '+GINFO[k][0].replace(/^\S+\s/,''),prio:7,fn:()=>gmOpen(it,y)}]});

/* ---------- stands de la fête à deux : jamais l'un sur l'autre ----------
   Si un copain est déjà à la place du stand, on prend la place d'à côté (à gauche ou à droite). */
const copainNear=(x,z,r=.65)=>typeof RNET!=='undefined'&&RNET.others&&[...RNET.others.values()].some(o=>o.g&&o.g.visible&&((o.d&&o.d.i)||'')===(AREA==='out'?'':AREA)&&Math.hypot(o.g.position.x-x,o.g.position.z-z)<r);
function freeSpotNear(p,yw){const lx=Math.cos(yw),lz=-Math.sin(yw);for(const k of [0,1,-1,2,-2]){const x=p.x+lx*k*.95,z=p.z+lz*k*.95;if(!copainNear(x,z))return {x,z,k}}return {x:p.x,z:p.z,k:0}}
{const _fb=fairBegin;fairBegin=function(st){if(st._sp0){st.spot=st._sp0;st._sp0=null}const p=st.g.localToWorld(new V3(...st.spot)),f=freeSpotNear(p,st.yaw());
   if(f.k){st._sp0=st.spot;const l=st.g.worldToLocal(new V3(f.x,p.y,f.z));st.spot=[l.x,st.spot[1],l.z]}const r=_fb.apply(this,arguments);if(f.k)toast('Ton copain joue à côté de toi !');return r}}
{const _fq=fairQuit;fairQuit=function(){const st=FGM.st;const r=_fq.apply(this,arguments);if(st&&st._sp0){st.spot=st._sp0;st._sp0=null}return r}}
/* Tir aux mots (booth.js) : même chose avec BOOTH.spot */
{const _sa=setAim;setAim=function(on,booth){if(on&&booth&&typeof BOOTH!=='undefined'&&BOOTH.spot){if(BOOTH._sp0){BOOTH.spot.copy(BOOTH._sp0);BOOTH._sp0=null}const p=boothFront(),f=freeSpotNear(p,BOOTH.face!=null?BOOTH.face+PI:0);
   if(f.k){BOOTH._sp0=BOOTH.spot.clone();const l=BG.worldToLocal(new V3(f.x,0,f.z));BOOTH.spot.set(l.x,BOOTH.spot.y,l.z)}}
  const r=_sa.apply(this,arguments);if(!on&&typeof BOOTH!=='undefined'&&BOOTH._sp0){BOOTH.spot.copy(BOOTH._sp0);BOOTH._sp0=null}return r}}

/* AS6 : pendant un stand de la fête (ou le Tir aux mots), les ailes ne gênent plus la vue : on cache les ailes de Nova et celles des copains
   tout près ; elles reviennent dès qu'on quitte le stand. Les ailes sont marquées userData.aile (gardé par les copies faites avec clone). */
{const _eq=equip;equip=function(i){const r=_eq.apply(this,arguments);const a=ACC[i];if(r&&a&&/aile/i.test(a.n)&&EQ[a.s])EQ[a.s].g.userData.aile=1;return r}}
{const _fw=fusWings;fusWings=function(){const g=_fw.apply(this,arguments);if(g)g.userData.aile=1;return g}}
const WGH={t:0,hid:[]};
VILLAGE.anim.push(()=>{const nw=performance.now();if(nw<WGH.t)return;WGH.t=nw+250;
  if(EQ.dos&&/aile/i.test((ACC[EQ.dos.i]||{}).n||''))EQ.dos.g.userData.aile=1;if(typeof FUS!=='undefined'&&FUS.wings)FUS.wings.userData.aile=1;
  const on=!!((typeof FGM!=='undefined'&&FGM.st)||aiming);
  if(!on){if(WGH.hid.length){WGH.hid.forEach(o=>{o.visible=true;o.userData.ahid=0});WGH.hid=[]}return}
  const hide=root=>root.traverse(o=>{if(o.userData&&o.userData.aile&&o.visible&&!o.userData.ahid){o.visible=false;o.userData.ahid=1;WGH.hid.push(o)}});
  hide(pl);if(typeof RNET!=='undefined'&&RNET.others)RNET.others.forEach(o=>{if(o.g&&o.g.visible&&Math.hypot(o.g.position.x-pl.position.x,o.g.position.z-pl.position.z)<8)hide(o.g)})});
