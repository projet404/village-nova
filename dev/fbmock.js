/* Faux Firebase (en mémoire, gardé dans localStorage 'fbmock') pour tester compte.js / reseau.js sans vrai projet.
   Utilisation : bash dev/mocktest.sh crée test-mock.html (à ne pas publier), puis ouvrir http://localhost:8777/test-mock.html */
(function(){const LS='fbmock';let D=JSON.parse(localStorage.getItem(LS)||'{"db":{},"users":{},"cur":null}');const persist=()=>localStorage.setItem(LS,JSON.stringify(D));
window.NOVA_FB_TEST={apiKey:'x',authDomain:'test-nova.firebaseapp.com',databaseURL:'x',projectId:'test-nova'};
const TS={'.sv':'timestamp'};const fixTS=v=>{if(v&&typeof v==='object'){if(v['.sv'])return Date.now();const o=Array.isArray(v)?[]:{};for(const k in v){const x=fixTS(v[k]);if(x!=null)o[k]=x}return Object.keys(o).length?o:null}return v};
const parts=p=>String(p).split('/').filter(Boolean);
const getAt=p=>{let o=D.db;for(const k of parts(p)){if(o==null||typeof o!=='object')return null;o=o[k]}return o==null?null:JSON.parse(JSON.stringify(o))};
const setAt=(p,v)=>{v=fixTS(v);const ks=parts(p);if(!ks.length){D.db=v||{};return}let o=D.db;for(let i=0;i<ks.length-1;i++){if(o[ks[i]]==null||typeof o[ks[i]]!=='object')o[ks[i]]={};o=o[ks[i]]}
  if(v==null)delete o[ks[ks.length-1]];else o[ks[ks.length-1]]=v;prune(D.db)};
const prune=o=>{for(const k in o){if(o[k]&&typeof o[k]==='object'){prune(o[k]);if(!Object.keys(o[k]).length)delete o[k]}}};
const L=[];const snap=(p,v)=>({key:parts(p).pop()||null,val:()=>v==null?null:JSON.parse(JSON.stringify(v)),exists:()=>v!=null,ref:ref(p)});
function fire(){const now=L.map(l=>JSON.stringify(getAt(l.p)));L.forEach((l,i)=>{const nv=getAt(l.p),ns=now[i];if(ns===l.last)return;const old=l.last&&l.last!=='#'?JSON.parse(l.last):null;l.last=ns;
  if(l.ev==='value'){l.cb(snap(l.p,nv));return}const o=old||{},n=(nv&&typeof nv==='object')?nv:{};
  if(l.ev==='child_added')for(const k in n)if(!(k in o))l.cb(snap(l.p+'/'+k,n[k]));
  if(l.ev==='child_changed')for(const k in n)if(k in o&&JSON.stringify(o[k])!==JSON.stringify(n[k]))l.cb(snap(l.p+'/'+k,n[k]));
  if(l.ev==='child_removed')for(const k in o)if(!(k in n))l.cb(snap(l.p+'/'+k,o[k]))})}
const write=(fn)=>{fn();persist();setTimeout(fire,0);return Promise.resolve()};
function ref(p){p=parts(p).join('/');return {key:parts(p).pop(),
  child:c=>ref(p+'/'+c),push:v=>{const k='k'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);const r=ref(p+'/'+k);return v===undefined?r:r.set(v).then(()=>r)},orderByChild:()=>ref(p),limitToLast:()=>ref(p),off:()=>{},get:()=>Promise.resolve(snap(p,p==='.info/connected'?true:getAt(p))),
  set:v=>write(()=>setAt(p,v)),update:o=>write(()=>{for(const k in o)setAt(p+'/'+k,o[k])}),remove:()=>write(()=>setAt(p,null)),
  on:(ev,cb)=>{if(p==='.info/connected'){setTimeout(()=>cb(snap(p,true)),10);return cb}const l={p,ev,cb,last:ev==='value'?'#':null};L.push(l);
    if(ev==='value')setTimeout(()=>{l.last=JSON.stringify(getAt(p));cb(snap(p,getAt(p)))},0);else setTimeout(()=>{const v=getAt(p)||{};l.last=JSON.stringify(getAt(p));if(ev==='child_added')for(const k in v)cb(snap(p+'/'+k,v[k]))},0);return cb},
  onDisconnect:()=>({remove:()=>Promise.resolve()}),
  transaction:(fn,done)=>{const r=fn(getAt(p));if(r===undefined){done&&done(null,false);return Promise.resolve()}return write(()=>setAt(p,r)).then(()=>done&&done(null,true,snap(p,r)))}}}
const mkUser=u=>u&&{uid:u.uid,email:u.email,displayName:u.dn||null,updateProfile:o=>{u.dn=o.displayName;persist();return Promise.resolve()},
  reauthenticateWithCredential:c=>c.pw===u.pw?Promise.resolve():Promise.reject({code:'auth/wrong-password'}),updatePassword:n=>{u.pw=n;persist();return Promise.resolve()}};
const auth={get currentUser(){return mkUser(D.users[D.cur])},onAuthStateChanged:cb=>{setTimeout(()=>cb(auth.currentUser),50);return ()=>{}},
  signInWithEmailAndPassword:(e,pw)=>{const u=D.users[e];if(!u||u.pw!==pw)return Promise.reject({code:'auth/invalid-credential'});D.cur=e;persist();return Promise.resolve({user:mkUser(u)})},
  createUserWithEmailAndPassword:(e,pw)=>{if(D.users[e])return Promise.reject({code:'auth/email-already-in-use'});if(pw.length<6)return Promise.reject({code:'auth/weak-password'});
    D.users[e]={uid:'u'+Math.random().toString(36).slice(2,9),email:e,pw};D.cur=e;persist();return Promise.resolve({user:mkUser(D.users[e])})},
  signOut:()=>{D.cur=null;persist();return Promise.resolve()}};
const fb={initializeApp:()=>{},auth:()=>auth,database:()=>({ref})};fb.auth.EmailAuthProvider={credential:(e,pw)=>({e,pw})};fb.database.ServerValue={TIMESTAMP:TS};
window.firebase=fb;window.FBMOCK={D,getAt,setAt:(p,v)=>write(()=>setAt(p,v)),reset:()=>{localStorage.removeItem(LS)}}})();
