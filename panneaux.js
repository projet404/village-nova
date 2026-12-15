/* v208 (AV6) : panneaux de direction recalculés à partir des lieux du plan (DEST, plan.js) et des boutiques (VILLAGE.shops) :
   chaque poteau montre les lieux importants les plus proches, dans des directions différentes. Poteaux placés hors des rues, chemins et bâtiments. */
const PANX=[[57,-3.5],[-57,3.5],[-3.5,57],[3.5,-57],[-40,-58.6],[9,9],[-9,-9],[-62,-52],[-20,-126],[-148,30],[-148,-60],[-148,110],[128,-40],[60,124],[50,-50],[-30,110],[85,45],[-95,10],[20,-85],[110,10],[-60,-150],[30,-150]];
const PANS=[];
function panShort(n){n=String(n).replace(/^[^A-Za-zÀ-ÿ0-9]+\s*/,'');n=n.split(' (')[0].split(' · ')[0];if(/Galeries$/.test(n)&&/Centre commercial/.test(n))n='Centre commercial';return n}
function panFree(x,z){if(Math.abs(z)<SW_+.9&&Math.abs(x)>11&&Math.abs(x)<66)return false;if(Math.abs(x)<SW_+.9&&Math.abs(z)>11&&Math.abs(z)<66)return false;if(Math.abs(x+165)<4.4)return false;if(typeof LSTRIP!=='undefined'&&LSTRIP.some(([a,b,c,d,w])=>{const L=Math.hypot(c-a,d-b),t=clamp(((x-a)*(c-a)+(z-b)*(d-b))/(L*L),0,1);return Math.hypot(x-a-t*(c-a),z-b-t*(d-b))<w/2+.7}))return false;
  if(typeof onPathStrip==='function'&&onPathStrip(x,z,.6))return false;const v=new V3(x,0,z);collide(v,.6,'out');if(Math.hypot(v.x-x,v.z-z)>.01)return false;
  if(typeof inLake==='function'&&inLake(x,z))return false;if(typeof inPool!=='undefined'&&inPool(x,z))return false;return Math.abs(x)<BOUND-4&&Math.abs(z)<BOUND-4}
function panBuild(){PANS.forEach(g=>{freeObj(g)});PANS.length=0;let L_=[];try{L_=DEST()}catch(e){return}
  const skip=/^(Chez |👫|🐴|🦄|⭐|Place$|Rue |Résidence)/;const seen=new Set(),D=[];
  L_.forEach(([n,x,z,c])=>{if(skip.test(n)||/^🚽/.test(n))return;/* v220 : les toilettes sont ajoutées à part (les plus proches) */const s=panShort(n);if(seen.has(s))return;seen.add(s);D.push([s,x,z,c])});
  (VILLAGE.shops||[]).forEach(s=>{const n=panShort(s.name);if(!seen.has(n)&&s.door){seen.add(n);D.push([n,s.door.x,s.door.z,'#9a5cff'])}});
  PANX.forEach(([x0,z0])=>{let x=x0,z=z0,ok=panFree(x,z);for(let r=1;!ok&&r<=6;r++)for(let k=0;k<8&&!ok;k++){const a=k/8*TAU;x=x0+Math.cos(a)*r;z=z0+Math.sin(a)*r;ok=panFree(x,z)}if(!ok)return;
    const C=D.map(d=>({d,dist:Math.hypot(d[1]-x,d[2]-z),a:Math.atan2(d[1]-x,d[2]-z)})).filter(o=>o.dist>14&&o.dist<190).sort((a,b)=>a.dist-b.dist),pick=[];
    for(const o of C){if(pick.length>=6)break;/* au plus 2 flèches dans la même direction */if(pick.filter(p=>Math.abs(Math.atan2(Math.sin(p.a-o.a),Math.cos(p.a-o.a)))<.35).length>=2)continue;pick.push(o)}
    /* v220 : chaque panneau montre aussi les toilettes publiques les plus proches */{const T=typeof TOIL!=='undefined'&&TOIL.list.length?TOIL.list.reduce((a,b)=>Math.hypot(a.front.x-x,a.front.z-z)<Math.hypot(b.front.x-x,b.front.z-z)?a:b):null;if(T&&Math.hypot(T.front.x-x,T.front.z-z)>4)pick.push({d:['Toilettes',T.front.x,T.front.z,'#3a8ae0'],a:Math.atan2(T.front.x-x,T.front.z-z)})}
    if(!pick.length)return;const g=G(S,[x,0,z]);PANS.push(g);const H=1.3+pick.length*.42;FM(CYL(.09,.11,H+.4,10),WOOD(0x6b4a34),g,[0,(H+.4)/2,0],null,.006);FM(SPH(.14,12,8),SHINY(0xffc83a),g,[0,H+.45,0],null,.004);colCirc(x,z,.18);
    pick.forEach((o,i)=>arrowPlank(g,o.d[0],H-i*.42,o.a-PI/2,o.d[3]||'#6b4a34'))})}
/* construits quand tous les fichiers sont chargés (boitenoire.js = presque le dernier) */{let n=0;const f=()=>{if(typeof BN==='undefined'&&n++<40){setTimeout(f,500);return}try{panBuild()}catch(e){console.warn('panneaux',e)}};setTimeout(f,500)}
