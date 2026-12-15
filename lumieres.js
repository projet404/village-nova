/* ===== J14 : lumière des maisons achetées =====
   Allumer / éteindre (menu Actions dans la maison). Éteindre une lumière restée allumée au moins 30 s rapporte 3 pts.
   Sortir en laissant la lumière allumée : « Ton père est électricien ? » et -10 pts (on l'éteint en partant).
   Allumer/éteindre 5 fois de suite très vite grille l'ampoule : il faut une Ampoule du sac (Galeries, Déco & Maison).
   SV.lum[type]=1 lumière allumée ; SV.lumG[type]=1 ampoule grillée. */
SV.lum=SV.lum||{};SV.lumG=SV.lumG||{};
const LUM={dark:null,clicks:[],since:0,AMP:'Ampoule',PRIX:15};
{const d=document.createElement('div');d.id='lumDark';d.style.cssText='position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 45%,rgba(14,10,40,.5),rgba(6,4,20,.78));opacity:0;transition:opacity .35s;z-index:0';
  const c=$('stage')||document.querySelector('.stage');if(c&&c.firstChild)c.firstChild.after(d);else document.body.appendChild(d);LUM.dark=d}
const lumHouse=()=>inRoom&&inRoom.h&&!inRoom.h.shop&&ownsHouse(inRoom.h.type)?inRoom.h:null;
function lumShow(){const h=lumHouse();LUM.dark.style.opacity=h&&!SV.lum[h.type]?1:0}
VILLAGE.anim.push(lumShow);
function lumPop(titre,txt){let B=$('lumBox');if(!B){B=document.createElement('div');B.className='bend';B.id='lumBox';B.hidden=true;
    B.innerHTML='<div style="border-top-color:#ffc23a"><h2 id="lumT"></h2><p id="lumP"></p><div class="row"><button id="lumOk" style="background:#ffb020">D’accord !</button></div></div>';document.body.appendChild(B);$('lumOk').onclick=()=>B.hidden=true}
  $('lumT').textContent=titre;$('lumP').textContent=txt;B.hidden=false}
function lumToggle(){const h=lumHouse();if(!h)return;const t=performance.now()/1000,on=!SV.lum[h.type];
  if(on&&SV.lumG[h.type]){toast('L’ampoule est grillée : il faut la changer.');return}
  LUM.clicks=LUM.clicks.filter(c=>t-c<6);LUM.clicks.push(t);
  try{SFX.play('click')}catch(e){}
  if(on){SV.lum[h.type]=1;LUM.since=t;save();toast('💡 Lumière allumée')}
  else{delete SV.lum[h.type];save();if(t-LUM.since>=30){addPts(3);toast('💡 Lumière éteinte : bravo, tu économises l’électricité ! +3 pts')}else toast('Lumière éteinte')}
  if(LUM.clicks.length>=5){LUM.clicks=[];delete SV.lum[h.type];SV.lumG[h.type]=1;save();const p=pl.position;PA.burst(p.x,p.y+2.4,p.z,30,1.4,{c:0xffe27a,s:.06,life:.7,h:2});
    lumPop('Pof ! L’ampoule a grillé !','À force d’allumer et d’éteindre, l’ampoule a lâché. Achète une ampoule au centre commercial « Les Galeries » (Déco & Maison), puis « Changer l’ampoule » ici.')}
  lumShow()}
function lumChange(){const h=lumHouse();if(!h)return;if(!(SV.bag[LUM.AMP]>0)){toast('Il te faut une ampoule : centre commercial, boutique Déco & Maison ('+LUM.PRIX+' pts).');return}
  SV.bag[LUM.AMP]--;if(SV.bag[LUM.AMP]<=0)delete SV.bag[LUM.AMP];if(typeof bagBadge==='function')bagBadge();delete SV.lumG[h.type];SV.lum[h.type]=1;LUM.since=performance.now()/1000;save();lumShow();toast('💡 Ampoule changée : la lumière est revenue !')}
function lumBuy(){if(SV.pts<LUM.PRIX&&!CHEATON()){toast('Il te faut '+LUM.PRIX+' pts pour une ampoule.');return}if(bagCount()>=SV.bagCap){toast('Ton sac est plein !');return}addPts(-LUM.PRIX);bagAdd(LUM.AMP);toast('💡 Une ampoule dans ton sac ! Elle sert si une lumière grille chez toi.')}
CTXP.push(()=>{const h=lumHouse();if(!h)return [];if(SV.lumG[h.type])return [{label:'💡 Changer l’ampoule'+(SV.bag[LUM.AMP]>0?'':' (il en faut une)'),prio:2,fn:lumChange}];
  return [{label:'💡',prio:2,fn:lumToggle}]});/* AS5 : seulement l'ampoule (le bouton gênait la vue) */
/* BD5 (v215) : la pénalité ne tombe que si on s'éloigne vraiment de la maison (12 m de la porte) : passer au jardin, à la terrasse, à la véranda
   ou en vue de décoration n'est plus « sortir en laissant la lumière » */
{const _ex=exitHouse;exitHouse=function(){const h=lumHouse();_ex.apply(this,arguments);if(h&&SV.lum[h.type]){LUM.pend={h,t:performance.now()/1000};LUM.dark.style.opacity=0}}}
VILLAGE.anim.push(()=>{const P=LUM.pend;if(!P)return;const h=P.h,now=performance.now()/1000;if(now-P.t<1)return;P.t=now;
  if(!SV.lum[h.type]||(inRoom&&inRoom.h===h)){LUM.pend=null;return}if((typeof DECO!=='undefined'&&DECO.on)||(typeof JD!=='undefined'&&JD.on))return;
  const d=h.door?Math.hypot(pl.position.x-h.door.x,pl.position.z-h.door.z):99;if(d<12&&AREA==='out')return;
  LUM.pend=null;delete SV.lum[h.type];save();addPts(-10);
  lumPop('Ton père est électricien ?','Tu es parti(e) de ta maison en laissant la lumière allumée ! On l’a éteinte pour toi, mais ça te coûte 10 points. Pense à éteindre en partant.')});
{const _en=enterHouse;enterHouse=function(){_en.apply(this,arguments);const h=lumHouse();if(h&&!SV.lum[h.type]&&!SV.lumG[h.type])setTimeout(()=>toast('Il fait sombre… touche le bouton 💡 (et pense à éteindre en partant !)'),2100);lumShow()}}
