'use strict';
/* ===== AD6 : « 📤 Partager le jeu » (Actions, pour tout le monde) : SMS sur téléphone, autres applis, copier le lien
   ===== AD9 : codes cadeaux. Seul l'adulte responsable (NET.admin) peut en créer (Actions → « 🎁 Créer un code cadeau ») :
   points, tenues, coiffures, accessoires, compagnons, meubles, objets du sac ; pour un ou plusieurs joueurs, ou tout le monde.
   Le code (6 chiffres) arrive dans le courrier du joueur (même s'il n'est pas connecté) ; il le tape dans Actions → « Code secret ».
   Firebase : codes/<code> = {r (le cadeau), to {uid:true} ou all:true, n (texte), de, t, used {uid:true}} (règles : firebase-regles.json).
   Sauvegarde : SV.gifts = codes déjà utilisés sur cette partie. Liste de tout ce qui peut être donné : ACHATS.md ===== */
const NOVA_URL='https://projet404.github.io/village-nova/';
SV.gifts=SV.gifts||[];
function cdxBox(html,col){const d=document.createElement('div');d.className='bend';d.style.zIndex=60;d.innerHTML=`<div style="border-top-color:${col||'#3a8ae0'};max-height:86vh;overflow:auto">${html}</div>`;
  ['pointerdown','pointerup','touchstart','touchend','keydown','keyup','wheel'].forEach(ev=>d.addEventListener(ev,e=>e.stopPropagation()));document.body.appendChild(d);return d}
const cdxEsc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- AD6 : partager ---------- */
{const b=document.createElement('button');b.dataset.m='partage';b.textContent='📤 Partager le jeu';$('moves').appendChild(b);
 const _sa=startAct;startAct=function(id){if(id==='partage'){shareOpen();return}return _sa(id)}}
function shareOpen(){const txt='Rejoins-moi sur Nova ! 🌟 '+NOVA_URL,phone=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||matchMedia('(pointer:coarse)').matches;
  const ios=/iPhone|iPad|iPod/i.test(navigator.userAgent),sms='sms:'+(ios?'&':'?')+'body='+encodeURIComponent(txt);
  const d=cdxBox(`<h2>📤 Partager le jeu</h2><p>« ${cdxEsc(txt)} »</p><div style="display:grid;gap:8px">
    ${phone?`<a href="${sms}" data-sms="1" style="display:block;text-decoration:none;background:#2f9a5a;color:#fff;font-weight:800;border-radius:14px;padding:12px">💬 Envoyer par SMS</a>`:''}
    ${navigator.share?'<button data-sh="1" style="background:#3a8ae0">📲 Autres applis…</button>':''}
    <button data-cp="1" style="background:#9a5cff">📋 Copier le lien</button><button class="alt" data-x="1">Fermer</button></div>
    ${phone?'':'<p style="margin:10px 0 0;font-size:14px">Sur téléphone, le bouton « Envoyer par SMS » ouvre tes messages avec le texte déjà écrit.</p>'}`,'#2f9a5a');
  d.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;if(b.dataset.x){d.remove();return}
    if(b.dataset.sms){setTimeout(()=>d.remove(),300);return}
    if(b.dataset.sh){navigator.share({title:'Nova',text:'Rejoins-moi sur Nova ! 🌟',url:NOVA_URL}).then(()=>d.remove()).catch(()=>{});return}
    if(b.dataset.cp){const done=()=>{toast('Lien copié ! Colle-le dans un message.');d.remove()};
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(done).catch(()=>prompt('Copie ce texte :',txt));else{prompt('Copie ce texte :',txt);d.remove()}}})}

/* ---------- AD9 : ce qui peut être donné ---------- */
function giftCats(){const nm=(L,f)=>L.map((x,i)=>[i,f(x,i)]).filter(x=>x[1]);
  const food=typeof SNACKS!=='undefined'?Object.values(SNACKS).map(s=>s.n):[];const bagN=[...new Set(food.concat(['Seau de lait','Fromage','Pot de miel','Baies sauvages','Ampoule']))];
  return {o:{t:'👗 Tenue',L:nm(OUT,x=>x.n)},h:{t:'💇 Coiffure',L:nm(HAIRS,x=>x.n)},a:{t:'🎀 Accessoire',L:nm(ACC,x=>x.n)},pe:{t:'🐾 Compagnon',L:nm(PETS,x=>x.n)},
    f:{t:'🪑 Meuble',L:nm(FURN,x=>x&&x[0]),q:1},b:{t:'🎒 Objet du sac',L:bagN.map(n=>[n,n]),q:1}}}
function giftLabel(r){const C=giftCats(),a=[];if(r.p)a.push(r.p+' pts');
  ['o','h','a','pe'].forEach(k=>(r[k]||[]).forEach(i=>{const x=C[k].L.find(y=>y[0]===i);if(x)a.push(x[1])}));
  ['f','b'].forEach(k=>Object.keys(r[k]||{}).forEach(i=>{const x=C[k].L.find(y=>String(y[0])===String(i));if(x)a.push(r[k][i]+' × '+x[1])}));return a.join(' + ')||'(rien)'}
function giftApply(r,code){const got=[];if(r.p>0){addPts(r.p);got.push(r.p+' pts')}const own={o:'o',h:'h',a:'a',pe:'p'};
  for(const k in own){(r[k]||[]).forEach(i=>{const L=SV.own[own[k]];if(L&&!L.includes(i)){L.push(i);got.push(nameOf(own[k],i))}})}
  for(const i in (r.f||{})){const n=Math.max(0,r.f[i]|0);if(n&&FURN[i]){SV.inv[i]=(SV.inv[i]||0)+n;got.push(n+' × '+FURN[i][0])}}
  for(const i in (r.b||{})){const n=Math.max(0,r.b[i]|0);if(n){SV.bag[i]=(SV.bag[i]||0)+n;got.push(n+' × '+i)}}
  SV.gifts.push(code);save();showPts();if(typeof bagBadge==='function')bagBadge();
  const p=pl.position;PA.burst(p.x,p.y+1.2,p.z,90,2.8,{c:()=>hueC(Math.random()),s:.1,life:1.3,h:1});try{SFX.play('fanfare')}catch(e){}
  const d=cdxBox(`<h2>🎁 Cadeau !</h2><p>${got.length?'Tu reçois : <b>'+cdxEsc(got.join(', '))+'</b>':'Tu avais déjà tout ce qu’il y a dans ce cadeau 🙂'}</p><button data-x="1" style="background:#9a5cff">Super !</button>`,'#9a5cff');d.addEventListener('click',e=>{if(e.target.closest('[data-x]'))d.remove()})}

/* code tapé dans « Code secret » : un code cadeau à 6 chiffres est vérifié en ligne (le code 314159 reste celui du mode test) */
{const P=$('codeBox')&&$('codeBox').querySelector('p');if(P)P.textContent='Entre ton code (code cadeau reçu au courrier, ou code de test).';
 const tryGift=e=>{const raw=($('codeIn').value||'').trim();if(raw==='314159')return;const v=giftNorm(raw);/* AE7 : codes à 6 chiffres OU nom choisi par l'adulte (lettres, chiffres, tiret) */if(!/^[A-Z0-9-]{3,20}$/.test(v))return;e.stopPropagation();e.preventDefault();const msg=t=>$('codeMsg').textContent=t;
   if(!(NET&&NET.on&&typeof RNET!=='undefined'&&RNET.ref)){msg('Les codes cadeaux marchent seulement connecté(e) à ton compte.');return}
   if(SV.gifts.includes(v)){msg('Tu as déjà utilisé ce code 🙂');return}msg('Vérification…');
   const ME=RNET.ME;RNET.ref('codes/'+v).get().then(s=>{const c=s.val();if(!c||!(c.all||(c.to&&c.to[ME]))){msg('Code incorrect');return}if(c.used&&c.used[ME]){msg('Tu as déjà utilisé ce code 🙂');return}
     RNET.ref('codes/'+v+'/used/'+ME).set(true).then(()=>{$('codeBox').hidden=true;giftApply(c.r||{},v)}).catch(()=>msg('Les codes cadeaux ne sont pas encore activés (règles Firebase à mettre à jour).'))})
     .catch(()=>msg('Vérifie ta connexion internet, puis réessaie.'))};
 document.addEventListener('click',e=>{if(e.target&&e.target.id==='codeOk')tryGift(e)},true);
 document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='codeIn')tryGift(e)},true)}

/* création d'un code (adulte responsable seulement) */
{const b=document.createElement('button');b.dataset.m='giftnew';b.textContent='🎁 Créer un code cadeau';b.hidden=true;$('moves').appendChild(b);
 $('movesBtn').addEventListener('click',()=>{b.hidden=!(typeof NET!=='undefined'&&NET.on&&NET.admin&&typeof RNET!=='undefined'&&RNET.ref)},true);
 const _sa=startAct;startAct=function(id){if(id==='giftnew'){giftNew();return}return _sa(id)}}
/* AE7 : nom de code choisi : sans accents, en majuscules, lettres/chiffres/tiret seulement (même règle quand le joueur le tape) */
function giftNorm(t){return String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z0-9-]/g,'').slice(0,20)}
function giftNew(){if(!(NET.admin&&RNET.ref))return;const C=giftCats(),r={p:0},to=new Set();let all=false,cat='o',P=[],nm='';
  const d=cdxBox('<h2>🎁 Créer un code cadeau</h2><p>Chargement des joueurs…</p>','#9a5cff');
  const draw=()=>{const c=C[cat];d.firstChild.innerHTML=`<h2>🎁 Créer un code cadeau</h2>
    <p style="text-align:left;margin:4px 0"><b>1. Le cadeau</b></p>
    <label style="display:flex;gap:8px;align-items:center;justify-content:flex-start">Points : <input id="gfP" type="number" min="0" max="100000" step="10" value="${r.p||0}" style="width:110px"></label>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0">${Object.keys(C).map(k=>`<button class="${k===cat?'':'alt'}" data-cat="${k}" style="padding:4px 10px;min-height:34px">${C[k].t}</button>`).join('')}</div>
    <div style="display:flex;gap:6px;align-items:center"><select id="gfI" style="flex:1;min-width:0;min-height:38px">${c.L.map(([i,n])=>`<option value="${cdxEsc(i)}">${cdxEsc(n)}</option>`).join('')}</select>
      ${c.q?'<input id="gfQ" type="number" min="1" max="99" value="1" style="width:60px">':''}<button data-add="1" style="min-height:38px">Ajouter</button></div>
    <p style="text-align:left;margin:8px 0 4px">Dans le cadeau : <b>${cdxEsc(giftLabel(r))}</b> ${giftLabel(r)!=='(rien)'?'<button class="alt" data-clr="1" style="padding:2px 8px;min-height:28px">Vider</button>':''}</p>
    <p style="text-align:left;margin:10px 0 4px"><b>2. Pour qui ?</b></p>
    <div style="display:flex;flex-wrap:wrap;gap:6px;max-height:22vh;overflow:auto"><button class="${all?'':'alt'}" data-all="1">👥 Tout le monde</button>${P.map(p=>`<button class="${!all&&to.has(p.uid)?'':'alt'}" data-to="${cdxEsc(p.uid)}">${cdxEsc(p.nom)}</button>`).join('')}</div>
    <p style="text-align:left;margin:10px 0 4px"><b>3. Nom du code</b> <small style="opacity:.7">(facultatif : sinon 6 chiffres au hasard)</small></p>
    <input id="gfN" maxlength="20" placeholder="ex. NOEL2026" value="${cdxEsc(nm)}" style="width:100%;box-sizing:border-box;min-height:38px;text-transform:uppercase">
    <div class="row" style="margin-top:12px"><button data-go="1" style="background:#9a5cff">Créer et envoyer au courrier</button><button class="alt" data-x="1">Fermer</button></div>`};
  RNET.ref('pseudos').get().then(s=>{const v=s.val()||{};P=Object.keys(v).map(k=>({uid:v[k]&&v[k].uid,nom:String(v[k]&&v[k].nom||k).slice(0,16)})).filter(p=>p.uid).sort((a,b)=>a.nom.localeCompare(b.nom));draw()}).catch(()=>draw());
  d.addEventListener('change',e=>{if(e.target.id==='gfP')r.p=Math.max(0,Math.min(100000,Math.round(+e.target.value||0)))});
  d.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const gp=d.querySelector('#gfP');if(gp)r.p=Math.max(0,Math.min(100000,Math.round(+gp.value||0)));const gn=d.querySelector('#gfN');if(gn)nm=gn.value;
    if(b.dataset.x){d.remove();return}
    if(b.dataset.cat){cat=b.dataset.cat;draw();return}
    if(b.dataset.add){const sel=d.querySelector('#gfI');if(!sel)return;const c=C[cat];const raw=sel.value,i=cat==='b'?raw:+raw;
      if(c.q){const q=Math.max(1,Math.min(99,+(d.querySelector('#gfQ')||{}).value||1));r[cat]=r[cat]||{};r[cat][i]=(r[cat][i]||0)+q}else{r[cat]=r[cat]||[];if(!r[cat].includes(i))r[cat].push(i)}draw();return}
    if(b.dataset.clr){for(const k in r)delete r[k];r.p=0;draw();return}
    if(b.dataset.all){all=!all;draw();return}
    if(b.dataset.to){all=false;if(to.has(b.dataset.to))to.delete(b.dataset.to);else to.add(b.dataset.to);draw();return}
    if(b.dataset.go){const lab=giftLabel(r);if(lab==='(rien)'){toast('Ajoute d’abord des points ou un objet au cadeau');return}const dest=all?P:P.filter(p=>to.has(p.uid));if(!dest.length){toast('Choisis à qui envoyer le code');return}
      const cn=giftNorm(nm);if(nm.trim()&&(cn.length<3||cn==='314159')){toast('Nom du code : au moins 3 lettres ou chiffres (sans espace)');return}
      b.disabled=true;giftCreate(r,all,dest,lab,cn).then(code=>{d.firstChild.innerHTML=`<h2>🎁 Code créé !</h2><p>Code <b style="font-size:26px;letter-spacing:3px">${code}</b><br>${cdxEsc(lab)}<br>envoyé au courrier de ${all?'tout le monde':dest.length+' joueur'+(dest.length>1?'s':'')}.</p><button data-x="1">Fermer</button>`})
        .catch(err=>{b.disabled=false;toast('Code pas créé : '+((err&&err.code)||'erreur')+' (règles Firebase à mettre à jour ?)')})}})}
function giftCreate(r,all,dest,lab,want){const ref=RNET.ref,ME=RNET.ME;const pick=()=>{let c;do{c=String(100000+Math.floor(Math.random()*900000))}while(c==='314159');return c};
  const tryC=n=>{const c=pick();return ref('codes/'+c).get().then(s=>s.exists()&&n>0?tryC(n-1):c)};
  /* AE7 : nom choisi : refusé s'il existe déjà */
  const first=want?ref('codes/'+want).get().then(s=>{if(s.exists())throw {code:'ce nom de code existe déjà, choisis-en un autre'};return want}):tryC(5);
  return first.then(c=>{const R={p:r.p||0};['o','h','a','pe'].forEach(k=>{if(r[k]&&r[k].length)R[k]=r[k]});['f','b'].forEach(k=>{if(r[k]&&Object.keys(r[k]).length)R[k]=r[k]});
    const doc={r:R,n:lab.slice(0,200),de:ME,t:RNET.TS};if(all)doc.all=true;else{doc.to={};dest.forEach(p=>doc.to[p.uid]=true)}
    return ref('codes/'+c).set(doc).then(()=>Promise.all(dest.map(p=>ref('courrier/'+p.uid).push({de:ME,n:String(NET.nom||'Nova').slice(0,16),m:(`🎁 Code cadeau : ${c} (${lab.slice(0,200)}). Pour l’avoir : Actions → Code secret, tape ${c}.`).slice(0,400),t:RNET.TS}).catch(()=>{})))).then(()=>c)})}
