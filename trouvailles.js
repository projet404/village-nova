'use strict';
/* ===== Trouvailles : objets CC0 importés (Kenney, Quaternius) pour décorer les maisons, + quelques décors dans le village ===== */
FCAT.push('Trouvailles');
[['Gâteau d’anniversaire','cake',.55,120],['Cupcake géant','cupcake',.5,80],['Donut géant','donut',.6,90,1],['Glace géante','ice_cream',.75,90],['Pastèque','watermelon',.55,60,1],
 ['Pizza party','pizza',.6,70,1],['Citrouille','pumpkin',.45,60],['Coffre au trésor','chest',.8,250,1],['Tonneau','barrel',.8,80],['Champignon rouge','mushroom_red',.6,70],
 ['Fleur rouge géante','flower_red',.9,60],['Palmier','tree_palm',2.3,200],['Cactus','cactus',.9,90],['Cristal magique','crystal',.9,300,0,1],['Gemme rose','gem_pink',.5,220,0,1],
 ['Tente d’intérieur','tent',1.9,300,1],['Feu de camp (décor)','campfire',.9,150,1],['Pomme géante','apple',.4,40],['Souche','stump',.5,50,1]]
.forEach(([n,glb,h,p,byW,glow])=>{const f=[n,'Trouvailles',p,g=>glbPut(g,glb,h,{byW:!!byW,st:glow?{glow:1}:{}})];f.glb=glb;FURN.push(f)});
/* fun flags (no country flags) for the Maison & Déco shop */
FCAT.push('Drapeaux');['Drapeau soleil','Drapeau nuage','Drapeau feuille','Drapeau étoile','Drapeau cœur','Drapeau chat','Drapeau lune','Drapeau arc-en-ciel'].forEach((n,k)=>FURN.push([n,'Drapeaux',45,g=>{FM(CYL(.025,.03,1.9,8),SHINY(0xd9a441),g,[0,.95,0],null,.003);FM(SPH(.05,10,8),SHINY(0xffd23a),g,[0,1.92,0],null,0);FM(CYL(.18,.2,.06,14),WOOD(0x6b4a34),g,[0,.03,0],null,.003);
  const f=new THREE.Mesh(new THREE.PlaneGeometry(.76,.5,8,1),new THREE.MeshBasicMaterial({map:funFlag(k),side:THREE.DoubleSide}));const p=f.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin((p.getX(i)+.38)*5)*.04);f.position.set(.4,1.6,0);g.add(f);g.userData.flag=1}]));
const thumbReady=key=>{if(key[0]==='p')return petReady(+key.split(':')[1]);if(key[0]==='F'){const f=FURN[+key.split(':')[1]];if(f&&f.glb&&GLB[f.glb]===undefined){loadGlb(f.glb);return false}}return true};
setTimeout(()=>FURN.forEach(f=>{if(f.glb)loadGlb(f.glb,f.glb==='crystal'||f.glb==='gem_pink'?{glow:1}:{})}),2500);
/* ---- decor in the village (after every district has registered its space): mushrooms in the woods, pumpkins by the orchard ---- */
setTimeout(()=>{const put=(name,x,z,h,ry=0)=>{const g=G(S,[x,typeof outH==='function'?outH(x,z):0,z],[0,ry,0]);glbPut(g,name,h);return g};
 const free=(x,z)=>Math.abs(x)<112&&Math.abs(z)<112&&Math.hypot(x,z)>16&&!VILLAGE.occ.some(r=>x>r[0]-1.5&&x<r[2]+1.5&&z>r[1]-1.5&&z<r[3]+1.5)&&!(typeof LAKE!=='undefined'&&LAKE.k&&LAKE.k(x,z)<1.6);
 let seed=7;const rn=()=>(seed=(seed*16807)%2147483647)/2147483647;let n=0;
 [[-38,24.4],[-36.6,24.6],[-35.2,24.3]].forEach(([x,z],i)=>{put('pumpkin',x,z,.4+i*.05,i*.7);colCirc(x,z,.26+i*.03)})},0);
