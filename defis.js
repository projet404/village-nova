'use strict';
/* ===== O16 : mode « défi » des jeux de la fête : classement des 3 premiers avec les points gagnés =====
   À la fin de chaque partie d'un stand (tir à l'arc, chamboule-tout, tir au but, pêche aux canards, autos tamponneuses…),
   le score (points gagnés) est comparé à ton record (SV.defi) et, si tu as un compte, envoyé au classement en ligne
   (defis/<jeu>/<uid> = {n,s,t} : seul ton meilleur score est gardé). L'écran de fin montre le podium (🥇🥈🥉).
   Près d'un stand : bouton « 🏆 Classement ». Sans compte : ton record seulement. */
SV.defi=SV.defi||{};
const defKey=n=>String(n).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z0-9]+/g,'_').slice(0,40);
function defOnline(){return typeof NET!=='undefined'&&NET.on&&typeof RNET!=='undefined'&&RNET.ref}
function defTop(name,cb){if(!defOnline()){cb(null);return}RNET.ref('defis/'+defKey(name)).orderByChild('s').limitToLast(3).get()
  .then(s=>{const a=[];s.forEach(c=>{const v=c.val();if(v&&typeof v.s==='number')a.push({n:String(v.n||'?').slice(0,16),s:v.s,me:c.key===RNET.ME})});a.sort((x,y)=>y.s-x.s);cb(a)}).catch(()=>cb(null))}
function defHtml(name,top){const med=['🥇','🥈','🥉'],rec=SV.defi[defKey(name)]||0;
  let h=`<div style="margin:6px 0 4px;font-weight:900">🏆 Défi · ${esc(name)}</div>`;
  if(top&&top.length)h+=top.map((e,i)=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:3px 8px;border-radius:10px;${e.me?'background:#fff4c8;':''}"><span>${med[i]} ${esc(e.n)}</span><b>${e.s} pts</b></div>`).join('');
  else if(top)h+='<div>Personne encore : sois le premier !</div>';else h+='<div style="font-size:13px;color:#6a6480">Connecte-toi avec un compte pour le classement avec les copains.</div>';
  return h+`<div style="margin-top:4px;font-size:14px">Ton record : <b>${rec} pts</b></div>`}
function defShowIn(el,name){el.innerHTML=defHtml(name,defOnline()?[]:null);defTop(name,top=>{if(el.isConnected)el.innerHTML=defHtml(name,top)})}
function defSubmit(name,score){const k=defKey(name),old=SV.defi[k]||0;let rec=false;if(score>old){SV.defi[k]=score;save();rec=old>0}
  if(defOnline()&&score>0&&!(typeof CHEATON==='function'&&CHEATON())){const r=RNET.ref('defis/'+k+'/'+RNET.ME);r.get().then(s=>{const v=s.val();if(!v||!(v.s>=score))return r.set({n:NET.nom,s:score,t:RNET.TS})}).catch(()=>{}).finally(()=>{const el=$('geRank');if(el&&!$('gameEnd').hidden)defShowIn(el,name)})}
  return rec}
{const p=$('geS');const d=document.createElement('div');d.id='geRank';d.style.cssText='background:#f7f6fb;border-radius:14px;padding:8px 10px;margin:4px 0 10px;text-align:left;font-size:15px';d.hidden=true;p.after(d)}
{const _ff=fairFinish;fairFinish=function(){const st=FGM.st,e=FGM.earned;const r=_ff.apply(this,arguments);if(st){const rec=defSubmit(st.name,e);const el=$('geRank');el.hidden=false;defShowIn(el,st.name);if(rec)toast('🏆 Nouveau record : '+e+' pts !')}return r}}
{const _ge=gameEnd;gameEnd=function(){const el=$('geRank');if(el)el.hidden=true;return _ge.apply(this,arguments)}}
/* bouton « 🏆 Classement » près d'un stand */
CTXP.push(()=>{if(AREA!=='out'||aiming||RIDE.on||FGM.st)return [];for(const st of STANDS){const p=st.g.localToWorld(new V3(...st.spot));if(Math.hypot(pl.position.x-p.x,pl.position.z-p.z)<2.3)
  return [{label:'🏆 Classement',prio:2,fn:()=>{const b=$('gameEnd');$('geT').textContent='Défi du stand';$('geS').textContent='Gagne le plus de points possible en une partie !';const el=$('geRank');el.hidden=false;defShowIn(el,st.name);
    b.hidden=false;$('geA').textContent='Jouer';$('geA').onclick=()=>{b.hidden=true;$('geA').textContent='Rejouer';fairBegin(st)};$('geQ').onclick=()=>{b.hidden=true;$('geA').textContent='Rejouer'}}}]}return []});
