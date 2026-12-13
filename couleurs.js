/* AS2 (13 déc.) : panneau de couleurs « classique », utilisé partout où l'on choisit une couleur.
   - cpOpen({title,hex,reset,onChange,onEnd}) : carré (intensité → droite, clarté → haut) + barre des teintes + pastilles + aperçu.
     onChange(hex) en direct ; onEnd(hex) à « Valider », onEnd(null) pour « couleur d'origine » ; « Annuler » remet la couleur de départ.
   - garde-robe (hslUI de garde.js) : le rond d'aperçu et le bouton « 🎨 Toutes les couleurs » ouvrent ce panneau.
   - objets des maisons et du jardin : une pastille de couleur au-dessus des boutons d'action quand on est près d'un objet à soi. */
const CPK={el:null,o:null,h:0,s:1,v:1,init:null};
{const st=document.createElement('style');st.textContent=`
#cpk{position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;background:rgba(31,26,43,.35)}
#cpk[hidden]{display:none}
#cpk .cpP{background:#fffbe8;border:3px solid #ffd84a;border-radius:20px;padding:12px 14px;width:min(330px,94vw);max-height:94svh;overflow:auto;box-shadow:0 6px 0 rgba(31,26,43,.25);font:600 14px system-ui,sans-serif;color:#1f1a2b}
#cpk h3{margin:0 0 8px;font-size:16px;display:flex;justify-content:space-between;align-items:center;gap:8px}
#cpk h3 button{border:0;background:#e8e4f4;border-radius:50%;width:34px;height:34px;font-size:18px;cursor:pointer}
#cpk .cpSV{position:relative;width:100%;aspect-ratio:3/2;border-radius:12px;overflow:hidden;touch-action:none;cursor:crosshair}
#cpk .cpHue{position:relative;width:100%;height:26px;margin-top:10px;border-radius:13px;touch-action:none;cursor:pointer;background:linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)}
#cpk canvas{width:100%;height:100%;display:block}
#cpk .cpK{position:absolute;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px rgba(0,0,0,.45);pointer-events:none}
#cpk .cpHue .cpK{top:50%;width:26px;height:26px;margin:-13px 0 0 -13px}
#cpk .cpRow{display:flex;align-items:center;gap:10px;margin-top:10px}
#cpk .cpPrev{flex:0 0 46px;height:46px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px #c9c6d6}
#cpk .cpSw{display:flex;flex-wrap:wrap;gap:6px;flex:1}
#cpk .cpSw button{width:24px;height:24px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #c9c6d6;cursor:pointer;padding:0}
#cpk .cpB{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
#cpk .cpB button{flex:1;font:800 14px system-ui,sans-serif;border:0;border-radius:12px;min-height:42px;padding:0 10px;background:#3346c8;color:#fff;cursor:pointer}
#cpk .cpB button.g{background:#e8e4f4;color:#1f1a2b}
.hslBox .hslPrev{cursor:pointer}.hslBox .hslRs{display:none}
.cpBtn{font:800 14px system-ui,sans-serif;border:0;border-radius:12px;min-height:44px;padding:0 14px;background:#3346c8;color:#fff;cursor:pointer}
#cpDot{width:46px;height:46px;min-height:46px;padding:0;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px rgba(31,26,43,.35),0 3px 0 rgba(31,26,43,.25);cursor:pointer;
  background:conic-gradient(#f44,#ff4,#4f4,#4ff,#44f,#f4f,#f44);justify-self:end}
#cpDot[hidden]{display:none}`;document.head.appendChild(st)}
const CPSW=[0xffffff,0x1f1a2b,0x8a8a96,0xe2384a,0xff7ab0,0xff8a1a,0xffd84a,0x8a5a3a,0x5aa04a,0x2fbf8a,0x3a8ae0,0x3346c8,0x9a5cff,0xc8935a,0xf2e3c6,0x2a6ad8];
function cpHex(){return new THREE.Color().setHSL(...cpHsl()).getHex()}
function cpHsl(){/* HSV → HSL */const h=CPK.h,s=CPK.s,v=CPK.v,l=v*(1-s/2),sl=l===0||l===1?0:(v-l)/Math.min(l,1-l);return [h,sl,l]}
function cpSet(hex){const c=new THREE.Color(hex),hsl={};c.getHSL(hsl);const l=hsl.l,v=l+hsl.s*Math.min(l,1-l),s=v===0?0:2*(1-l/v);if(s>.01)CPK.h=hsl.h;CPK.s=s;CPK.v=v}
function cpBuild(){if(CPK.el)return CPK.el;const d=document.createElement('div');d.id='cpk';d.hidden=true;
  d.innerHTML=`<div class="cpP" role="dialog" aria-label="Choisir une couleur"><h3><span id="cpT">Couleur</span><button type="button" data-cp="x" aria-label="Annuler">✕</button></h3>
  <div class="cpSV" id="cpSV"><canvas width="240" height="160"></canvas><span class="cpK" id="cpK1"></span></div>
  <div class="cpHue" id="cpHue"><span class="cpK" id="cpK2"></span></div>
  <div class="cpRow"><span class="cpPrev" id="cpPv"></span><div class="cpSw">${CPSW.map(c=>`<button type="button" data-cs="${c}" style="background:#${c.toString(16).padStart(6,'0')}" aria-label="Couleur"></button>`).join('')}</div></div>
  <div class="cpB"><button type="button" class="g" data-cp="r" id="cpR">Couleur d’origine</button><button type="button" class="g" data-cp="x">Annuler</button><button type="button" data-cp="ok">✔ Valider</button></div></div>`;
  document.body.appendChild(d);CPK.el=d;
  /* rien ne passe au jeu ou aux fenêtres derrière */['pointerdown','click','touchstart','mousedown'].forEach(ev=>d.addEventListener(ev,e=>{e.stopPropagation()},false));
  d.addEventListener('click',e=>{if(e.target===d){cpClose(false);return}const b=e.target.closest('button');if(!b)return;
    if(b.dataset.cs){cpSet(+b.dataset.cs);cpDraw(true);return}const k=b.dataset.cp;if(k==='x')cpClose(false);else if(k==='ok')cpClose(true);else if(k==='r'){const o=CPK.o;CPK.o=null;d.hidden=true;if(o&&o.onEnd)o.onEnd(null)}});
  const drag=(el,fn)=>{let on=false;const mv=e=>{const r=el.getBoundingClientRect();fn(clamp((e.clientX-r.left)/r.width,0,1),clamp((e.clientY-r.top)/r.height,0,1));cpDraw(true)};
    el.addEventListener('pointerdown',e=>{on=true;try{el.setPointerCapture(e.pointerId)}catch(_){}mv(e);e.preventDefault()});el.addEventListener('pointermove',e=>{if(on)mv(e)});
    ['pointerup','pointercancel'].forEach(ev=>el.addEventListener(ev,()=>{on=false}))};
  drag(d.querySelector('#cpSV'),(x,y)=>{CPK.s=x;CPK.v=1-y});drag(d.querySelector('#cpHue'),x=>{CPK.h=Math.min(x,.999)});
  return d}
function cpDraw(live){const d=CPK.el,cv=d.querySelector('#cpSV canvas'),x=cv.getContext('2d'),W=cv.width,H=cv.height;
  x.fillStyle=`hsl(${CPK.h*360},100%,50%)`;x.fillRect(0,0,W,H);let g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,'#fff');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
  g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,W,H);
  const hex='#'+cpHex().toString(16).padStart(6,'0');const k1=d.querySelector('#cpK1');k1.style.left=(CPK.s*100)+'%';k1.style.top=((1-CPK.v)*100)+'%';k1.style.background=hex;
  const k2=d.querySelector('#cpK2');k2.style.left=(CPK.h*100)+'%';k2.style.background=`hsl(${CPK.h*360},100%,50%)`;d.querySelector('#cpPv').style.background=hex;
  if(live&&CPK.o&&CPK.o.onChange)CPK.o.onChange(cpHex())}
function cpOpen(o){const d=cpBuild();CPK.o=o;CPK.init=o.hex;cpSet(o.hex==null?0xffffff:o.hex);d.querySelector('#cpT').textContent=o.title||'Choisis une couleur';
  const r=d.querySelector('#cpR');r.hidden=!o.reset;r.textContent=o.reset||'';d.hidden=false;cpDraw(false)}
function cpClose(ok){const o=CPK.o;CPK.o=null;if(CPK.el)CPK.el.hidden=true;if(!o)return;if(ok){if(o.onEnd)o.onEnd(cpHex())}else{if(o.onChange&&CPK.init!=null)o.onChange(CPK.init);if(o.onCancel)o.onCancel(CPK.init)}}

/* garde-robe : peau et couleur des tenues (les curseurs cachés restent la source pour shop.js) */
{const _h=hslUI;hslUI=function(attr,hex){return _h(attr,hex).replace(/<\/div><\/div>$/,`</div><button type="button" class="cpBtn" data-cpo="${attr}">🎨 Toutes les couleurs</button></div>`)}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-cpo],.hslBox .hslPrev');if(!b)return;const box=b.closest('.hslBox');if(!box)return;e.stopPropagation();
  const inp=p=>box.querySelector(`input[data-p="${p}"]`);if(!inp('h'))return;const set=(hex,ev)=>{const c={};new THREE.Color(hex).getHSL(c);inp('h').value=Math.round(c.h*360);inp('s').value=Math.round(c.s*100);inp('l').value=Math.round(c.l*100);inp('h').dispatchEvent(new Event(ev,{bubbles:true}))};
  cpOpen({title:box.dataset.box==='sk'?'Couleur de peau':'Couleur',hex:hslRead(box),onChange:h=>set(h,'input'),onEnd:h=>{if(h!=null)set(h,'change')},onCancel:h=>{if(h!=null)set(h,'change')}})},true);

/* objets des maisons et du jardin : pastille de couleur + panneau */
function cpItemNear(){if(typeof place!=='undefined'&&place)return null;if(aiming||FRIDE.on)return null;
  if(inRoom){const it=m2NearItem();return it?{it,save:()=>persistRoom(inRoom.room)}:null}
  if(typeof jardNear==='function'&&AREA==='out'&&!(typeof JARD!=='undefined'&&JARD.jpl)){const it=jardNear();return it?{it,save:()=>jardSave(it.t)}:null}return null}
m2ColorPick=function(it,done){const c0=it.c==null?null:it.c;let base=0xffffff;if(c0==null){it.g.traverse(o=>{if(base===0xffffff&&o.isMesh&&o.material&&o.material.uniforms&&o.material.uniforms.uCol)base=o.material.uniforms.uCol.value.getHex()})}
  cpOpen({title:'Couleur : '+FURN[it.id][0],hex:c0==null?base:c0,reset:'Couleurs d’origine',onChange:h=>furnColor(it,h),onEnd:h=>{furnColor(it,h);done()},onCancel:()=>furnColor(it,c0)})};
{const dot=document.createElement('button');dot.id='cpDot';dot.hidden=true;dot.title='Couleur de l’objet';dot.setAttribute('aria-label','Changer la couleur de l’objet');
  const stk=document.querySelector('#acts .stack');if(stk)stk.prepend(dot);
  dot.addEventListener('click',e=>{e.stopPropagation();const n=cpItemNear();if(n)m2ColorPick(n.it,n.save)});
  let t=0;VILLAGE.anim.push(()=>{const nw=performance.now();if(nw<t)return;t=nw+200;let n=null;try{n=cpItemNear()}catch(e){}const show=!!n&&!(CPK.el&&!CPK.el.hidden);
    if(dot.hidden===show)dot.hidden=!show;if(n){const c=n.it.c;dot.style.background=c==null?'':'#'+(c>>>0).toString(16).padStart(6,'0')}})}
/* cheveux (garde-robe → Coiffures) */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-cph]');if(!b)return;e.stopPropagation();const h0=hairCol;
  const put=h=>{hairCol=h;applyHair(hairIdx)};cpOpen({title:'Couleur des cheveux',hex:h0,onChange:put,onEnd:h=>{put(h);SV.lo.hc=h;save();Object.keys(THUMB).forEach(k=>{if(k[0]==='h')delete THUMB[k]})},onCancel:()=>put(h0)})},true);
