'use strict';
/* v209 (BA4) : plantes 3D (Sketchfab CC BY, crédits models/CREDITS.md) dans la catégorie « Plantes » des objets de maison.
   Ajoutées à la FIN de FURN (après jardin.js : numéros des sauvegardes gardés). Fichiers models/pl_*.glb chargés par cp3Load (compagnons3d.js).
   Vignettes : makeThumb attend que le modèle soit chargé (sinon photo vide gardée jusqu'à la version suivante). */
const PL3=[
 ['Pothos sur pieds','pl_pothos',.95,120],
 ['Monstera sur colonne','pl_monstera',1.35,160],
 ['Aloe vera','pl_aloe',.45,45],
 ['Grande plante d’intérieur','pl_grande',1.6,140],
 ['Orchidée','pl_orchidee',.62,90],
 ['Cactus en pot','pl_cactus',.5,50],
 ['Jardinière d’herbes','pl_jardiniere',.9,70,1],
 ['Petite plante verte','pl_potvert',.45,35],
];
const PL30=FURN.length;
PL3.forEach(([n,f,h,p,byW])=>{CP3F[f]={ry:0};const e=[n,'Plantes',p,g=>glbPut(g,f,h,{byW:!!byW})];e.glb=f;FURN.push(e)});
{const _mt=makeThumb;makeThumb=function(key){try{
  if(key[0]==='p'){const i=+key.split(':')[1],cp=typeof CP3!=='undefined'&&CP3[i-CP30];if(cp&&!GLB[cp.f]){if(GLB[cp.f]===undefined)cp3Load(cp.f);TQ.push(key);return}}
  if(key[0]==='F'){const f=FURN[+key.split(':')[1]];if(f&&f.glb&&CP3F[f.glb]&&!GLB[f.glb]){if(GLB[f.glb]===undefined)cp3Load(f.glb);TQ.push(key);return}}}catch(e){}
  return _mt.apply(this,arguments)}}
/* crédit CC BY affiché quand on essaie un de ces compagnons */
const CP3CRED={c3_chat:'Evil_Katz',c3_tigre:'CGJAY1111',c3_pigeon:'AntijnvanderGun',c3_aigle:'GremorySaiyan',c3_papillon:'LasquetiSpice',c3_papfee:'lunequinox'};
{const _sp=shopPick;shopPick=function(k,i){const r=_sp.apply(this,arguments);try{const cp=k==='p'&&CP3[i-CP30];if(cp)setTimeout(()=>toast('Modèle 3D : '+CP3CRED[cp.f]+' (Sketchfab, CC BY 4.0)'),1800)}catch(e){}return r}}
/* ANr2 (v209) : vignettes des tenues avec les chaussures qu'on porte (applyOutfit les remet déjà, garde.js) : la chaussure fait partie de la clé de la photo, et les photos des tenues sont refaites quand on change de chaussures */
{const _ck=thumbCK;thumbCK=function(key){const r=_ck.apply(this,arguments);return r&&key[0]==='o'?r+'|s'+(SV.lo&&SV.lo.sh!=null?SV.lo.sh:-1):r}
 let sh0=null;VILLAGE.anim.push(()=>{const s=SV.lo&&SV.lo.sh!=null?SV.lo.sh:-1;if(s===sh0)return;const first=sh0===null;sh0=s;if(first)return;Object.keys(THUMB).forEach(k=>{if(k[0]==='o'&&k[1]===':')delete THUMB[k]});
   if(!$('sheet').hidden&&typeof renderBody==='function'&&tab==='tenues')renderBody()})}
/* BA3 (v209) : pouvoirs, couleurs et allure des nouveaux compagnons en fusion (fusion.js) */
Object.assign(FUSAB,{'Chat siamois':{j:1.9,s:1.2,t:'saute comme un chat'},'Tigre blanc':{s:1.8,j:1.4,t:'court comme un tigre'},'Pigeon guerrier':{j:1.6,t:'saute en battant des ailes'},
  'Aigle blanc':{fly:1,s:1.3,t:'vole comme un aigle',c:0xffffff},'Papillon bleu':{fly:1,j:1.5,t:'vole avec des ailes bleues',c:0x3a8aff},'Papillon féerique':{fly:1,j:1.5,t:'vole avec des ailes de fée',c:0xff9ae8}});
Object.assign(FUSCOL,{'Chat siamois':[0xf2e6d4,0x5a4636],'Tigre blanc':[0xf4f4f8,0x2a2a30],'Pigeon guerrier':[0x8a96b0,0xd8dce8],'Aigle blanc':[0xffffff,0xe8c84a],'Papillon bleu':[0x3a8aff,0x1a1a2a],'Papillon féerique':[0xff9ae8,0x9ae0ff]});
Object.assign(FUSLOOK,{'Chat siamois':['cat','cat'],'Tigre blanc':['lion','tuft'],'Pigeon guerrier':['tuft','feather'],'Aigle blanc':['crest','feather'],'Papillon bleu':['antenna','none'],'Papillon féerique':['antenna','none']});
