'use strict';
/* ===== Comptes en ligne (Firebase) : charge le jeu après la connexion =====
   - Tant que FIREBASE_CONFIG vaut null : le jeu se lance comme avant (sans compte, sauvegarde sur l'appareil).
   - Connexion par PSEUDO + mot de passe (adresse e-mail inventée « pseudo@<projet>.firebaseapp.com », jamais utilisée pour écrire).
   - Mot de passe oublié : l'adulte responsable « réinitialise » le compte dans le jeu (En ligne → Joueurs) ; la partie est gardée,
     l'enfant recrée son compte avec le même pseudo et un nouveau mot de passe (le n° « n » de l'adresse change : lea.1@…).
   - La sauvegarde du jeu reste « nova-save-v1 » dans l'appareil : on y écrit la sauvegarde du compte AVANT de charger le jeu,
     donc le code du jeu ne change pas. Copies de secours par compte : « nova-save-u-<pseudo> » (et « nova-save-u-invite » sans compte).
   Données dans la base (voir firebase-regles.json) : pseudos/<p> {uid,n,nom,reset?} · saves/<p> {d (texte JSON de SV),t,v} ·
   saves_bak/<p>/<jour 0-6> · admins/<uid> · monde/joueurs/<uid> · monde/bulles/<uid> · monde/echanges/<id> */
/* configuration du projet Firebase « nova-jeu » (console Firebase → Paramètres du projet → Vos applications → nova). Pas secrète : la sécurité vient des règles (firebase-regles.json). NOVA_FB_TEST = faux Firebase de dev/fbmock.js */
const FIREBASE_CONFIG=window.NOVA_FB_TEST||{apiKey:'AIzaSyCntZy7v7epz8FYlAJqDngCq02aqepajFM',authDomain:'nova-jeu.firebaseapp.com',
  databaseURL:'https://nova-jeu-default-rtdb.europe-west1.firebasedatabase.app',projectId:'nova-jeu',storageBucket:'nova-jeu.firebasestorage.app',
  messagingSenderId:'132999201899',appId:'1:132999201899:web:ed41432b0085c14237dd2e'};
const FB_SDK='https://www.gstatic.com/firebasejs/10.14.1/';
const NOVA_KEY='nova-save-v1';
const NET={on:false,p:null,nom:null,uid:null,admin:false,db:null,auth:null,v:0,cloudT:0,readonly:false,files:[]};
const netNorm=s=>String(s||'').trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9_]/g,'');
const netMail=(p,n)=>p+(n?'.'+n:'')+'@'+FIREBASE_CONFIG.authDomain;
const netLS=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};

/* charge les fichiers du jeu dans l'ordre ; si la page était déjà chargée, on relance l'évènement « load » attendu par certains fichiers */
/* écran de chargement : barre qui avance à chaque fichier du jeu, retiré par gfx.js (novaReady) quand les premières images sont dessinées */
function novaLoadScreen(){if(document.getElementById('novaLoad'))return;const d=document.createElement('div');d.id='novaLoad';
  d.innerHTML='<div class="nl-c"><h1>Nova</h1><p id="nlT">Le village se prépare…</p><div class="nl-b"><i id="nlB"></i></div></div>';
  const st=document.createElement('style');st.textContent=`#novaLoad{position:fixed;inset:0;z-index:90;display:grid;place-items:center;background:linear-gradient(#ffd9b8,#9cc4f0);font:16px/1.4 "M PLUS Rounded 1c",system-ui,sans-serif;color:#1f1a2b;transition:opacity .5s}
#novaLoad .nl-c{text-align:center;width:min(320px,80vw)}#novaLoad h1{margin:0;font-size:46px;font-weight:800;color:#3346c8}#novaLoad p{margin:4px 0 14px;color:#4a4560;font-weight:700}
#novaLoad .nl-b{height:14px;border-radius:9px;background:rgba(255,255,255,.7);overflow:hidden;box-shadow:inset 0 1px 3px rgba(0,0,0,.12)}#novaLoad .nl-b i{display:block;height:100%;width:3%;border-radius:9px;background:linear-gradient(90deg,#ff9ac2,#3346c8);transition:width .25s}`;
  document.head.appendChild(st);document.body.appendChild(d)}
function novaLoadStep(k,n){const b=document.getElementById('nlB'),t=document.getElementById('nlT');if(b)b.style.width=Math.round(3+92*k/n)+'%';
  if(t)t.textContent=k>=n?'Presque prêt : on allume les lampions…':k>n*.6?'On installe la fête foraine et le zoo…':k>n*.3?'On construit les maisons…':'Le village se prépare…'}
function novaReady(){const d=document.getElementById('novaLoad');if(!d||d.dataset.out)return;d.dataset.out=1;const b=document.getElementById('nlB');if(b)b.style.width='100%';d.style.opacity=0;setTimeout(()=>d.remove(),550)}
function novaLoad(){const before=document.readyState==='complete',F=NET.files;window.NOVA_LATE=before;novaLoadScreen();let done=0;
  F.forEach((f,k)=>{const s=document.createElement('script');s.src=f+(/^https?:/.test(f)||!NET.v?'':'?'+'v='+NET.v);s.async=false;
    s.addEventListener('load',()=>{done++;novaLoadStep(done,F.length);if(done>=F.length)setTimeout(novaReady,25000)});/* sécurité : jamais bloqué derrière l'écran */
    if(k===F.length-1)s.onload=()=>{if(before)dispatchEvent(new Event('load'))};document.body.appendChild(s)})}
function NOVA_START(files,v){NET.files=files;NET.v=v;if(!FIREBASE_CONFIG){novaLoad();return}netScreen()}

/* ---------- gestion des copies locales ---------- */
function netStash(){const cur=localStorage.getItem(NOVA_KEY);if(!cur)return;const a=localStorage.getItem('nova-active')||'invite';try{localStorage.setItem('nova-save-u-'+a,cur)}catch(e){}}
function netUse(obj,who){if(obj)localStorage.setItem(NOVA_KEY,JSON.stringify(obj));else localStorage.removeItem(NOVA_KEY);localStorage.setItem('nova-active',who)}
function netGuest(){netStash();const g=localStorage.getItem('nova-save-u-invite');if(g)localStorage.setItem(NOVA_KEY,g);else localStorage.removeItem(NOVA_KEY);
  localStorage.setItem('nova-active','invite');NET.on=false;netClose();novaLoad()}

/* ---------- écran de connexion ---------- */
function netCss(){if(document.getElementById('netCss'))return;const st=document.createElement('style');st.id='netCss';st.textContent=`
#netLog{position:fixed;inset:0;z-index:80;display:grid;place-items:center;background:linear-gradient(#ffd9b8,#9cc4f0);font:16px/1.4 "M PLUS Rounded 1c",system-ui,sans-serif;color:#1f1a2b;overflow:auto;padding:16px}
#netLog .card{text-align:left;background:#fff;border-radius:24px;padding:22px 22px 18px;width:min(380px,100%);box-shadow:0 12px 40px rgba(31,26,43,.25);border-top:10px solid #3346c8}
#netLog h1{margin:0 0 2px;font-size:38px;font-weight:800;text-align:center;color:#3346c8}#netLog .sub{text-align:center;color:#6b6680;margin:0 0 14px;font-size:14px}
#netLog .tabs{display:flex;gap:6px;margin-bottom:12px}#netLog .tabs button{flex:1;background:#f3f1f8;color:#1f1a2b}#netLog .tabs button.on{background:#3346c8;color:#fff}
#netLog label{display:block;font-weight:800;font-size:14px;margin:8px 0 4px}#netLog input{width:100%;font:inherit;font-size:18px;padding:10px 12px;border:2px solid #e6e2ef;border-radius:12px}
#netLog input:focus{outline:none;border-color:#3346c8}#netLog button{font:inherit;font-weight:800;font-size:16px;border:0;border-radius:14px;min-height:48px;padding:0 16px;cursor:pointer;background:#3346c8;color:#fff}
#netLog .go{width:100%;margin-top:14px}#netLog .alt{background:#f3f1f8;color:#1f1a2b}#netLog .lnk{background:none;color:#3346c8;min-height:36px;padding:0;text-decoration:underline;font-weight:500;font-size:14px}
#netLog .err{color:#c0203a;font-weight:800;min-height:1.4em;margin:10px 0 0;font-size:14px}#netLog .info{background:#eef1ff;border-radius:12px;padding:10px 12px;font-size:14px;margin:10px 0 0}
#netLog .row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:10px}#netLog .sep{border:0;border-top:2px dashed #e6e2ef;margin:16px 0 8px}
#netLog .show{float:right;font-weight:500;font-size:13px;color:#3346c8;cursor:pointer;background:none;min-height:0;padding:0}`;document.head.appendChild(st)}
function netClose(){const d=document.getElementById('netLog');if(d)d.remove()}
function netBox(html){netCss();let d=document.getElementById('netLog');if(!d){d=document.createElement('div');d.id='netLog';document.body.appendChild(d)}
  d.innerHTML=`<div class="card"><h1>Nova</h1>${html}</div>`;return d}
function netErrText(e){const c=(e&&e.code)||'';if(typeof e==='string')return e;
  if(c.includes('network'))return 'Pas de connexion internet. Réessaie, ou joue sans compte.';
  if(c.includes('wrong-password')||c.includes('invalid-credential')||c.includes('invalid-login'))return 'Mot de passe incorrect.';
  if(c.includes('weak-password'))return 'Mot de passe trop court : au moins 6 caractères.';
  if(c.includes('too-many'))return 'Trop d’essais : attends quelques minutes.';
  if(c.includes('PERMISSION')||c.includes('permission'))return 'Accès refusé par la base (règles de sécurité à vérifier).';
  return 'Oups, une erreur : '+(c||(e&&e.message)||e)}
function netSdk(){if(window.firebase)return Promise.resolve();const L=f=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=FB_SDK+f;s.onload=ok;s.onerror=()=>ko('sdk');document.head.appendChild(s)});
  return L('firebase-app-compat.js').then(()=>Promise.all([L('firebase-auth-compat.js'),L('firebase-database-compat.js')]))}

function netScreen(){netBox(`<p class="sub">Connexion…</p>`);
  const t=setTimeout(()=>netOffline(),9000);
  netSdk().then(()=>{if(!window.firebase)throw 'sdk';firebase.initializeApp(FIREBASE_CONFIG);NET.auth=firebase.auth();NET.db=firebase.database();
    const un=NET.auth.onAuthStateChanged(u=>{un();clearTimeout(t);if(NET.started)return;
      if(u&&u.displayName)netWelcome(u);else netForm('in')})}).catch(()=>{clearTimeout(t);netOffline()})}
function netOffline(){if(NET.started)return;const a=localStorage.getItem('nova-active');const me=a&&a!=='invite'?a:null;
  netBox(`<p class="sub">Impossible de joindre le serveur (pas d’internet ?).</p>
  ${me?`<button class="go" id="nOffMe">Continuer hors ligne (${me})</button><p class="info">Ta partie sera envoyée en ligne la prochaine fois que tu te connecteras.</p>`:''}
  <button class="go alt" id="nRetry">Réessayer</button><button class="go alt" id="nGuest">Jouer sans compte</button>`);
  const q=id=>document.getElementById(id);q('nRetry').onclick=()=>location.reload();q('nGuest').onclick=()=>{NET.started=1;netGuest()};
  if(me)q('nOffMe').onclick=()=>{NET.started=1;netClose();novaLoad()}}
function netWelcome(u){const p=u.displayName;NET.db.ref('pseudos/'+p+'/nom').get().then(x=>{const b=document.getElementById('nPlay');if(b&&x.val())b.textContent='Jouer en tant que '+String(x.val()).replace(/[<>"&]/g,'')}).catch(()=>{});
  netBox(`<p class="sub">Content de te revoir !</p><button class="go" id="nPlay">Jouer en tant que ${p}</button>
   <button class="go alt" id="nOther">Changer de compte</button><p class="err" id="nErr"></p>`);
  const q=id=>document.getElementById(id);
  q('nPlay').onclick=()=>{q('nPlay').disabled=true;netEnter(p).catch(e=>{q('nPlay').disabled=false;q('nErr').textContent=netErrText(e)})};
  q('nOther').onclick=()=>NET.auth.signOut().then(()=>netForm('in'))}
function netForm(mode,msg,pre){const inn=mode==='in';
  netBox(`<p class="sub">Le village des copains et des copines</p>
  <div class="tabs"><button id="tIn" class="${inn?'on':''}">Se connecter</button><button id="tNew" class="${inn?'':'on'}">Créer mon compte</button></div>
  <label for="nP">Pseudo</label><input id="nP" maxlength="16" autocomplete="username" autocapitalize="off" spellcheck="false" value="${pre?String(pre).replace(/"/g,''):''}">
  <label for="nW">Mot de passe <button class="show" id="nShow" type="button">voir</button></label><input id="nW" type="password" autocomplete="${inn?'current':'new'}-password">
  ${inn?'':'<label for="nW2">Mot de passe (encore une fois)</label><input id="nW2" type="password" autocomplete="new-password"><p class="info">Choisis un pseudo (3 à 16 lettres ou chiffres) que tes copains reconnaîtront, et un mot de passe d’au moins 6 caractères. <b>Note-les quelque part !</b></p>'}
  <p class="err" id="nErr">${msg||''}</p><button class="go" id="nGo">${inn?'Jouer':'Créer mon compte et jouer'}</button>
  ${inn?'<div class="row"><button class="lnk" id="nLost">Mot de passe oublié ?</button></div>':''}
  <hr class="sep"><button class="go alt" id="nGuest">Jouer sans compte</button><p class="sub" style="margin:6px 0 0">Sans compte : partie gardée seulement sur cet appareil, pas de copains.</p>`);
  const q=id=>document.getElementById(id),err=s=>q('nErr').textContent=s;
  q('tIn').onclick=()=>netForm('in',null,q('nP').value);q('tNew').onclick=()=>netForm('new',null,q('nP').value);
  q('nShow').onclick=()=>{const t=q('nW').type==='password'?'text':'password';q('nW').type=t;if(q('nW2'))q('nW2').type=t};
  q('nGuest').onclick=()=>{NET.started=1;netGuest()};
  if(inn)q('nLost').onclick=()=>netBox(`<p class="sub">Mot de passe oublié</p><p class="info">Pas de panique, <b>ta partie n’est pas perdue</b> !<br><br>
    1. Demande à l’adulte qui s’occupe de Nova de <b>réinitialiser ton compte</b> (pour lui : dans le jeu, bouton « En ligne », puis « Joueurs »).<br><br>
    2. Reviens ici, va dans <b>« Créer mon compte »</b>, et tape le <b>même pseudo</b> avec un <b>nouveau mot de passe</b>.<br><br>Tu retrouveras tout : points, maison, compagnons…</p>
    <button class="go" id="nBack">Retour</button>`).querySelector('#nBack').onclick=()=>netForm('in');
  const go=async()=>{const nom=q('nP').value.trim(),p=netNorm(nom),pw=q('nW').value;err('');
    if(p.length<3||p.length>16)return err('Le pseudo doit avoir de 3 à 16 lettres ou chiffres (sans espace).');
    if(pw.length<6)return err('Le mot de passe doit avoir au moins 6 caractères.');
    if(!inn&&pw!==q('nW2').value)return err('Les deux mots de passe ne sont pas pareils.');
    q('nGo').disabled=true;q('nGo').textContent='Un instant…';
    try{const cur=(await NET.db.ref('pseudos/'+p).get()).val();
      if(inn){if(!cur)throw 'Ce pseudo n’existe pas. Vérifie l’orthographe, ou crée ton compte.';
        if(cur.reset){netForm('new','Ton compte a été réinitialisé : choisis un nouveau mot de passe (ta partie est gardée).',nom);return}
        await NET.auth.signInWithEmailAndPassword(netMail(p,cur.n||0),pw)}
      else{if(cur&&!cur.reset)throw 'Ce pseudo est déjà pris : choisis-en un autre.';const n=cur?(cur.n||0):0;let cr;
        try{cr=await NET.auth.createUserWithEmailAndPassword(netMail(p,n),pw)}
        catch(e){if(String(e.code).includes('email-already-in-use'))cr=await NET.auth.signInWithEmailAndPassword(netMail(p,n),pw);else throw e}
        await cr.user.updateProfile({displayName:p});
        await NET.db.ref('pseudos/'+p).set({uid:cr.user.uid,n,nom:nom.replace(/[<>"&]/g,'').slice(0,16),t:firebase.database.ServerValue.TIMESTAMP})}
      await netEnter(p)}
    catch(e){q('nGo').disabled=false;q('nGo').textContent=inn?'Jouer':'Créer mon compte et jouer';err(netErrText(e))}};
  q('nGo').onclick=go;q('nW').onkeydown=e=>{if(e.key==='Enter'&&inn)go()};(q('nP').value?q('nW'):q('nP')).focus()}

/* ---------- entrée dans le jeu : choisir la bonne sauvegarde ---------- */
async function netEnter(p){const u=NET.auth.currentUser;if(!u)throw 'Pas connecté';
  const ps=(await NET.db.ref('pseudos/'+p).get()).val();
  if(!ps||ps.uid!==u.uid){await NET.auth.signOut();if(ps&&ps.reset)netForm('new','Ton compte a été réinitialisé : choisis un nouveau mot de passe (ta partie est gardée).',ps.nom||p);else netForm('in','Reconnecte-toi.',p);return}
  const cloud=(await NET.db.ref('saves/'+p).get()).val();
  const ad=(await NET.db.ref('admins/'+u.uid).get().catch(()=>null));NET.admin=!!(ad&&ad.val());
  netStash();const local=netLS('nova-save-u-'+p);let use=null;
  if(cloud&&cloud.d){try{use=JSON.parse(cloud.d)}catch(e){use=null}NET.cloudT=cloud.t||0;
    if((cloud.v||0)>NET.v){NET.readonly=true}/* sauvegarde faite par une version plus récente du jeu : on ne l'écrase pas */
    if(local&&(local._t||0)>(cloud.t||0))use=local}/* partie jouée hors ligne pas encore envoyée */
  else if(local)use=local;
  else{const inv=netLS('nova-save-u-invite');if(inv&&inv.pts!=null)use=await netAsk(`<p class="sub">Bienvenue ${String(ps.nom||p).replace(/[<>"&]/g,'')} !</p><p class="info">Une partie a déjà été commencée sur cet appareil (${inv.pts} points). Veux-tu la reprendre dans ton compte ?</p>`,[['Oui, je la reprends',inv],['Non, nouvelle partie',null]])}
  NET.on=true;NET.p=p;NET.nom=ps.nom||p;NET.uid=u.uid;NET.started=1;netUse(use,p);netClose();novaLoad()}
function netAsk(html,opts){return new Promise(ok=>{const d=netBox(html+`<div class="row">${opts.map((o,i)=>`<button class="${i?'alt':''}" data-i="${i}">${o[0]}</button>`).join('')}</div>`);
  d.querySelectorAll('button[data-i]').forEach(b=>b.onclick=()=>ok(opts[+b.dataset.i][1]))})}
