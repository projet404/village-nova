'use strict';
/* perf.js — AH2 (téléphone lent, 10 déc.) : chargé juste après three.js, avant tout le reste.
   Mesuré sur le Samsung A14 (profileur) : ~32 000 objets dans la scène ; à chaque image, three.js recalculait la position de TOUS
   (43 % du temps de l'image). Or :
   - ~14 000 sont des « fantômes » : le décor fusionné (mergeStatic, fair.js) garde les objets d'origine sur la couche 31, jamais dessinés ;
   - ~6 000 sont cachés (visible=false : chevaux au box, intérieurs, animaux du zoo pas encore là…).
   Ici, SEULEMENT pendant la mise à jour automatique de chaque image (renderer → scene.updateMatrixWorld) :
   - un objet caché n'est pas recalculé ; il est marqué « à refaire » (matrixWorldNeedsUpdate) et sera recalculé dès qu'il réapparaît ;
   - un groupe de fantômes « figé » (perfFreeze, matrixWorldAutoUpdate=false, et visible=false pour que le moteur ne le parcoure plus
     non plus pour choisir quoi dessiner) n'est plus parcouru ; perfThaw le remet comme avant.
   Les appels faits par le jeu lui-même (obj.updateMatrixWorld(true), getWorldPosition, localToWorld…) restent complets, comme avant.
   Aucun champ ajouté aux objets (ça ralentissait le téléphone lors d'un premier essai). */
const PERF={on:true,inF:false,frozen:0,scans:0};
(function(){
  const P=THREE.Object3D.prototype;
  /* copie exacte de three.js r149 (Object3D.updateMatrixWorld), plus les deux sauts « image » */
  function umw(force){
    if(this.matrixAutoUpdate)this.updateMatrix();
    if(this.matrixWorldNeedsUpdate||force){
      if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);
      this.matrixWorldNeedsUpdate=false;force=true}
    const ch=this.children;
    if(PERF.inF){
      for(let i=0,l=ch.length;i<l;i++){const c=ch[i];
        if(c.visible===false){c.matrixWorldNeedsUpdate=true;continue}
        if(c.matrixWorldAutoUpdate===false)continue;
        c.updateMatrixWorld(force)}
    }else{
      for(let i=0,l=ch.length;i<l;i++){const c=ch[i];if(c.matrixWorldAutoUpdate===true||force===true)c.updateMatrixWorld(force)}
    }
  }
  P.updateMatrixWorld=umw;
  /* la scène (appelée par le moteur à chaque rendu) : mode « image » */
  THREE.Scene.prototype.updateMatrixWorld=function(force){
    if(!PERF.on||PERF.inF)return umw.call(this,force);
    PERF.inF=true;try{umw.call(this,force)}finally{PERF.inF=false}};
  /* sécurité : si le jeu ajoute un objet DANS un groupe figé, ce groupe redevient normal */
  const add0=P.add;
  P.add=function(){const r=add0.apply(this,arguments);for(let p=this;p;p=p.parent)if(p.matrixWorldAutoUpdate===false&&p.userData.perfFrz)perfThaw(p);return r};
})();
/* Fige les groupes faits UNIQUEMENT de fantômes (couche 31) : rien n'y est dessiné, rien ne doit y être recalculé.
   Appelé après les fusions (chargement), puis de temps en temps (fusions faites plus tard, ex. zoo). */
function perfFreeze(){
  if(typeof S==='undefined'||!PERF.on)return 0;const G31=2147483648;let n=0;
  /* rec(o) : 0 = contient autre chose ; 1 = rien du tout (groupe vide, cible de la lumière…) ; 2 = uniquement des fantômes.
     On ne fige QUE le cas 2 : un objet vide peut servir de repère (la cible du soleil suit Nova) ou recevoir des objets plus tard. */
  const P0=THREE.Object3D.prototype.onBeforeRender;
  const freeze=c=>{c.updateMatrixWorld(true);c.matrixWorldAutoUpdate=false;c.userData.perfFrz=c.visible?1:2;
    /* caché aussi (visible=false) : le moteur ne le parcourt plus du tout pour savoir quoi dessiner (rien n'y était dessiné) */
    c.visible=false;n++;PERF.frozen++};
  /* un seul passage, des feuilles vers le haut : on fige le plus grand groupe possible fait uniquement de fantômes */
  const rec=o=>{
    if(o.matrixWorldAutoUpdate===false)return o.userData.perfFrz?2:0;
    let r=1;
    if(o.isLight||o.isCamera||o.isBone||o.isSkinnedMesh||o.isInstancedMesh||o.isAudio||o.type==='Audio'||o.type==='PositionalAudio'||o.onBeforeRender!==P0)r=0;
    else if(o.isMesh||o.isLine||o.isPoints||o.isSprite)r=(o.layers.mask>>>0)===G31?2:0;
    const ch=o.children,l=ch.length;let ks=null;
    for(let i=0;i<l;i++){const k=rec(ch[i]);if(k===0){r=0}else if(k===2&&r!==0)r=2;if(k===2)(ks||(ks=[])).push(ch[i])}
    if(r===0&&ks)for(const c of ks)if(c.matrixWorldAutoUpdate!==false)freeze(c);
    return r};
  const ch=S.children;for(let i=0;i<ch.length;i++){const c=ch[i];if(rec(c)===2&&c.matrixWorldAutoUpdate!==false)freeze(c)}
  PERF.scans++;return n}
function perfThaw(p){p.matrixWorldAutoUpdate=true;if(p.userData.perfFrz===1)p.visible=true;delete p.userData.perfFrz;PERF.frozen--}
addEventListener('load',()=>{setTimeout(()=>{try{perfFreeze()}catch(e){console.warn('perfFreeze',e)}},3000);
  setInterval(()=>{try{perfFreeze()}catch(e){}},60000)});
