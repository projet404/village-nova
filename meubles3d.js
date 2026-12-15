'use strict';
/* v229 (BO1) : meubles 3D reçus d'elle (dossier « objet 3d/meubles », modèles Sketchfab CC BY 4.0, crédits dans models/CREDITS.md).
   Packs découpés en un fichier par meuble et allégés (models/fu_*.glb : textures WebP 512, triangles réduits).
   Ajoutés à la FIN de FURN (chargé juste après jardeco.js : numéros des sauvegardes gardés, on ajoute toujours à la fin).
   Chargement direct par cp3Load (registre CP3F, compagnons3d.js) ; vignettes : plantes3d.js attend déjà le modèle (champ e.glb).
   Champs : [nom, catégorie, prix, fichier, hauteur (ou largeur si o.w), options {ry : modèle tourné vers l'avant, y : accroché en hauteur, w : taille = largeur, seat : hauteur d'assise imposée, bulb : ampoule}].
   Les noms commencent comme les meubles existants pour avoir les mêmes actions (Canapé/Fauteuil/Chaise = s'asseoir, Lit = s'allonger, Lampadaire/Lustre = lumière…). */
const MB3=[
 ['Lit escamotable','Chambre',380,'fu_ti0',2.4],
 ['Canapé escamotable','Salon',300,'fu_ti1',2.4,{seat:.47}],
 ['Pile de livres et plante','Déco',45,'fu_ti2',.31],
 ['Meuble TV à étagères','Salon',260,'fu_ti3',2.09],
 ['Meuble TV avec écran','Salon',220,'fu_ti4',1.2],
 ['Table basse ronde turquoise','Salon',90,'fu_ti5',.5],
 ['Canapé orange','Salon',200,'fu_ti6',.91],
 ['Lit simple en bois','Chambre',170,'fu_ti7',1.11],
 ['Lustre trois suspensions','Lumières',150,'fu_ti9',.79,{y:1.9}],
 ['Lampadaire trépied','Lumières',90,'fu_ti10',1.85,{bulb:[0,.76,0]}],
 ['Plateau zen et bougies','Déco',60,'fu_ti11',.34],
 ['Lampe de bureau','Lumières',45,'fu_ti12',.56],
 ['Commode haute','Chambre',140,'fu_ti13',1.51,{ry:1}],
 ['Miroir ovale','Salle de bain',70,'fu_ti14',.75,{ry:1,y:1}],
 ['Mini jardin vertical','Plantes',60,'fu_ti15',.84,{ry:1,y:.8}],
 ['Étagère murale à cordes','Cuisine',80,'fu_ti16',1.08,{ry:1,y:.7}],
 ['Serviettes et étagère','Salle de bain',70,'fu_ti17',.99,{ry:1,y:.7}],
 ['Lavabo en bois','Salle de bain',150,'fu_ti18',1.37],
 ['Fauteuil turquoise','Salon',160,'fu_ti19',1.03],
 ['Table de bistrot en verre','Cuisine',100,'fu_ti20',1],
 ['Pouf à zigzags','Salon',50,'fu_ti21',.53],
 ['Bureau secrétaire','Chambre',130,'fu_ti22',1,{ry:1}],
 ['Commode colorée','Chambre',120,'fu_ti23',1.36,{ry:1}],
 ['Tableau fleur bleue','Déco',80,'fu_ti24',.84,{ry:1,y:1.1}],
 ['Tapis à losanges','Salon',70,'fu_ti25',2.85,{w:1}],
 ['Tabouret de bar turquoise','Cuisine',50,'fu_ti26',1.03],
 ['Chaise en bois rayée','Cuisine',45,'fu_ti27',.99],
 ['Table ronde d’appoint','Salon',60,'fu_ti28',.58],
 ['Console d’entrée en bois','Déco',70,'fu_ti29',.79],
 ['Toilettes modernes','Salle de bain',110,'fu_ti30',.89],
 ['Bibliothèque colonne','Salon',150,'fu_ti31',2.4],
 ['Canapé moderne gris','Salon',280,'fu_sofa',2.3,{w:1}],
 ['Arche gothique','Déco',220,'fu_go0',2.6],
 ['Colonne gothique fine','Déco',150,'fu_go1',2.6],
 ['Pilier de pierre','Déco',130,'fu_go2',2.6],
 ['Colonne à chapiteau','Déco',180,'fu_go5',2.6],
 ['Balustrade de pierre','Déco',140,'fu_go8',1.8,{w:1}],
 ['Socle de pierre','Déco',80,'fu_go10',.9],
 ['Rosace gothique','Déco',120,'fu_go12',1,{y:1.3}],
 ['Statue de pierre','Déco',300,'fu_go15',1.9],
 ['Statue de pierre au livre','Déco',300,'fu_go16',1.9],
 ['Fenêtre gothique','Déco',200,'fu_go20',2.4],
 ['Bouquet de ballons','Déco',90,'fu_bal',2.4,{w:1}],
];
const MB30=FURN.length;
MB3.forEach(([n,cat,p,f,h,o={}])=>{CP3F[f]={ry:o.ry?-PI/2:0};
  const e=[n,cat,p,g=>{let t=g;if(o.y){t=new THREE.Group();t.position.y=o.y;g.add(t)}
    glbPut(t,f,h,{byW:!!o.w,done:(c,gl)=>{if(o.bulb){/* ampoule (pour allumer / éteindre, comme les lampes du jeu) */const b=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),LIT(0xfff2a0));b.position.set(o.bulb[0],o.bulb[1]*h,o.bulb[2]);b.userData.bulb=0;t.add(b)}}});
    if(o.y)t.updateMatrixWorld(true)}];
  e.glb=f;FURN.push(e)});
/* Le modèle arrive après coup (téléchargé à la première utilisation) : hauteur/assise (furnTop) pas gardée tant qu'il n'est pas là,
   et collisions de l'objet refaites quand il est chargé (sinon on traverserait le meuble). Vaut aussi pour les plantes 3D. */
{const _ft=furnTop,SEAT={};MB3.forEach(([,,,,,o],k)=>{if(o&&o.seat)SEAT[MB30+k]=o.seat});
 furnTop=function(id){if(SEAT[id]&&FH[id]==null&&GLB[FURN[id].glb]){const r=_ft.apply(this,arguments);r.seat=SEAT[id];return r}const f=FURN[id]&&FURN[id].glb;if(f&&!GLB[f]){if(GLB[f]===undefined&&typeof cp3Load==='function')cp3Load(f);const r=_ft.apply(this,arguments);delete FH[id];return isFinite(r.h)?r:{h:1,d:.8,w:.8,z1:.4}}return _ft.apply(this,arguments)}}
{const _pi=placeItem;placeItem=function(R,id){const it=_pi.apply(this,arguments);try{const f=FURN[id]&&FURN[id].glb;
  if(f&&it&&!GLB[f]&&typeof cp3Load==='function')cp3Load(f).then(gl=>{if(!gl||!it.g||!R.items.includes(it))return;R.g.updateMatrixWorld(true);itColsSet(it,R.area,it.lv)})}catch(e){}return it}}
/* Bulles transparentes des ballons (matériau « transparent », presque invisible) : le style toon les rendait blanches et opaques (on ne voyait plus les ballons ni les confettis).
   Seulement pour ce nom de matériau, pour ne rien changer aux autres modèles. */
{const _cs=cp3Style;cp3Style=function(root){const gl=[];root.traverse(n=>{if(n.isMesh&&!Array.isArray(n.material)&&n.material.name==='transparent'&&n.material.opacity<.3)gl.push([n,n.material.color.clone()])});
  const r=_cs.apply(this,arguments);gl.forEach(([n,c])=>{n.material=new THREE.MeshBasicMaterial({color:c.convertLinearToSRGB().lerp(new THREE.Color(0xffffff),.3),transparent:true,opacity:.28,depthWrite:false,side:THREE.DoubleSide});
    n.children.slice().forEach(k=>{if(k.userData.ol)n.remove(k)})});return r}}
