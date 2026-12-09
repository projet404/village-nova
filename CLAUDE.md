# Nova — guide pour Claude (à lire en premier, court exprès)

Jeu 3D style anime toon pour téléphone et ordinateur, en **français**, avec des jeux éducatifs de français niveau **5e**.
JavaScript sans build : `index.html` charge `compte.js`, qui affiche l'écran de connexion (si Firebase est configuré) puis charge three.js 0.149 (CDN jsdelivr) et tous les fichiers `.js` dans l'ordre de la liste `NOVA_START([...], NOVA_V)` en bas d'index.html. **Nouveau fichier .js = l'ajouter à cette liste.**
Publication : **GitHub Pages** (branche `main`, racine). Chaque commit poussé sur `main` met le jeu en ligne.
Ancienne copie de secours (ne plus publier dessus sauf demande) : https://claude.ai/artifact/TRyVwWE8HFo2GjqCBhPcgY

## Règles
- Tout le texte du jeu et les réponses à l'utilisatrice en **français** ; elle n'est pas développeuse : explications simples.
- **Ne jamais casser les sauvegardes** : `SV` dans localStorage `nova-save-v1`, ET copie en ligne de chaque joueur (Firebase `saves/<pseudo>`, texte JSON de `SV`). Ne jamais renuméroter ni retirer d'éléments de `FURN`, `PETS`, `OUT`, `HAIRS`, `ACC`, `CROPS` : on ajoute à la fin. Ne jamais renommer ni supprimer un champ de `SV` ; un nouveau champ = valeur par défaut au chargement (`SV.x=SV.x||…`). Les noms d'objets du sac (`SV.bag`) servent aussi dans les échanges entre joueurs : ne pas les renommer.
- Ne lire que les fichiers utiles (ils sont gros) : chercher avec grep, puis lire la zone concernée.
- Après chaque modification : `node --check fichier.js`. Pour un gros changement, tester dans le navigateur (voir Tests). Pour une petite correction, un test ciblé suffit.
- Incrémenter `NOVA_V` (et `?v=` de `compte.js`) en bas d'index.html quand un .js change (cache des téléphones). Les sauvegardes en ligne retiennent la version : un appareil avec une version plus ancienne ne les écrase pas.
- Firebase (comptes, joueurs en ligne) : voir `FIREBASE_GUIDE.md` (pas à pas pour l'utilisatrice) et `firebase-regles.json` (règles de sécurité à coller dans la console). Formule gratuite Spark uniquement.
- **Toujours** tenir à jour, à chaque série de changements : `A_FAIRE.md` (cocher / retirer / ajouter), une ligne datée dans `HISTORIQUE.md`, et ce fichier `CLAUDE.md` (nouveaux fichiers .js, repères sur la carte, règles).
- **Chaque exercice ou jeu de français doit rapporter des points** (`addPts`), y compris tous ceux qu'on ajoutera.
- Pendant les tests dans le navigateur, le cache garde les anciens .js : incrémenter `NOVA_V` pour voir les changements.
- Tester les comptes sans vrai Firebase : `bash dev/mocktest.sh .` crée `test-mock.html` (faux Firebase `dev/fbmock.js`, ignoré par git, à supprimer après), serveur `.claude/launch.json` « nova » (port 8777), ouvrir `/test-mock.html`. Globales : `NET` (compte), `RNET` (en ligne), `FBMOCK.setAt(chemin,valeur)` pour simuler un autre joueur (`monde/joueurs/<uid>`).
- Fichiers à ne pas modifier : `music/danse.mp3` (chanson de l'utilisatrice), `models/*.txt` (modèles 3D CC0 en base64, décodés par `glbLoadB64`).

## Tests (si besoin)
`npm i three@0.149.0` dans un dossier de test, `bash dev/sync.sh . <dossier_test>` (copie, remplace le CDN par three.min.js, node --check), `cd <dossier_test> && python3 -m http.server 8765 &`, puis `python3 dev/run.py script.js 900 600`.
Script : blocs JS évalués dans la page, séparés par `@@wait ms`, `@@shot nom` (capture dans /tmp/tt/nom.png), `@@-`. `ff(sec)` avance le jeu sans rendu. Globales utiles : `pl` (joueur), `yaw`, `cy/cp/cd` (caméra), `SV`, `VILLAGE`, `CTXP`, `enterHouse(h)`, `mount(h)`, `HORSES`, `PETS`, `buildPet(i,stade,pos)`.

## Architecture (ordre de chargement)
- **compte** (avant tout) chargeur `NOVA_START`, écran de connexion pseudo + mot de passe, choix de la sauvegarde (`NET`, `FIREBASE_CONFIG`) · **reseau** (en dernier, seulement connecté) sauvegarde en ligne, joueurs visibles (copies de Nova par `snapNpc`), phrases, échanges, outils de l'adulte responsable (`RNET`)
- **core** moteur, shader toon `T/TC/M`, particules `PA/PN`, `FAIRC` · **tex** textures procédurales, `rbox`, `FM`, `W`, `BX`, `WOOD/PLAIN/SHINY/LIT`, `tm`
- **nova** personnage, tenues `OUT`, coiffures `HAIRS`, visage `face()` · **items** accessoires `ACC`, objets à porter/lancer · **chars** 6 personnages `CHARS`
- **pets** compagnons `PETS`, `FORMS` (3 formes), `buildPetModel` · **gltf + assets** chargeur GLB, compagnons importés · **farmpets** mouton, vache, lapin, canard, cygne, poney · **zpets** animaux du zoo `ZB` (corps lisses `zSweep`), `zAnimate`, compagnons `ZPETS`, évolutions élémentaires `ZELEM` (forme 3) · **papillon** papillons compagnons `PAPS` (PETS 35-37, `PAP0`, forme 1 = chenille)
- **booth** stand Tir aux mots · **village** collisions `COL/collide/colBox/colCirc`, `occ()` (réserve le terrain avant la forêt), `inst/buildInst`, `house()`, `win()`, rues, maisons, `VILLAGE.anim` (fonctions appelées chaque image), `BOUND=200`
- **game** boucle, poses `FARMPOSE`, actions contextuelles `CTXP.push(()=>[{label,fn,prio}])`, saut `doJump`, danse · **shop** points `addPts`, triche (`CHEATON`, code 314159 = points illimités seulement), `SV`
- **furn** meubles `FURN` · **trouvailles** drapeaux rigolos · **housing** intérieurs `PLANS`, étages, placement, achat · **lots** Quartier des Bâtisseurs (18 terrains + constructeur) · **farm** potager, `CROPS`, effets `EFF`
- **pool / pool2** piscine, nage, toboggans, plongeoir, `askQ()` (popup question) · **stable** grande écurie `BARN` 20 chevaux, licornes, carrière `AR`, CSO, `RIDE`
- **fair / fair2 / fair3** grande fête foraine unique (`BIGF.poly`), stands, grande roue, autos tamponneuses, course de chevaux de bois · **arc** tir à l'arc (`ARC`, `ARCST`, stand du système `STANDS`) · **lac** parc du lac `LAKE`, barque, ponts, roseraie
- **gare** train `TR` (7 haltes), pré `PEN`, barrière, saute-mouton, étable · **shops** boutiques où l'on entre · **market** marché du village + jeu des roses · **galeries** Quartier des Galeries + centre commercial « Les Galeries » · **plage** plage du Grand Lac + port · **zoo** Village des compagnons (`ZOO` : boutique d'entrée/sortie, 15 enclos arrondis `ZOO.enc` avec relief, adoption des 35 espèces, quiz du soigneur)
- **camping / camping2** camping, verger, panneaux, `plantForest()` (forêt : tout `occ()` doit venir avant) ; grand camping des Pins · **accro** accrobranche, appelle `buildInst()` (tout `inst()` avant)
- **plan** carte + téléportation, `seatBegin` · **nature** champignons · **snack** boissons, poubelles · **tasks** menu Tâches, boussole · **lacjeu** quiz en barque
- **npc / npc2** habitants, missions, sac `SV.bag`, `bagAdd`, `BAGV` ; habitants style Nova · **bag2** onglets du sac, malles · **fusion** fusion avec le compagnon · **campfeu** feu de camp · **boutiques** cadres d'articles dans les boutiques · **audio** sons, musiques, ambiances jour/nuit, soleil/lune, plein écran · **nuit5** fusions de maillages (performances), miroirs du coiffeur · **mer** nager dans la mer, naviguer en voilier, sauts à cheval par-dessus les obstacles · **effets** effets de la nourriture (`EFFN` : vol, pet, géant, mini…), `fxTag(k)` écrit l'effet sous un produit

## Repères sur la carte (x vers l'ouest = négatif, z vers le nord = positif)
Place centrale (0,0). Fête foraine x 21→63, z 20→104. Écurie x 76→110, z 56→68 ; carrière x 66→122, z -16→48. Parc du lac centre (74,-74). Marché (22,-99). Piscine x -112→-68. Gare (-67,-62). Pré aux moutons et vaches x -128→-85, z -112→-52 (étable (-112,-60), saute-mouton (-121,-109)). Autos tamponneuses (`BIGF.rink`, `DRVST`) : piste x 25→58, z 106,5→124,5, porte nord de la fête x 41,5. Tir à l'arc : ancienne clairière, ligne de tir (-38,66), cibles vers x -58. Quartier des Bâtisseurs rue x=-165. Grand camping des Pins (-52,164), avec le coin des Écureuils (`CAMP`, -108,160) à l'ouest ; ancienne clairière (-46,66) = tir à l'arc. Village des compagnons x 0→130, z 131,5→198 (boutique d'entrée x 60→72, au bout de l'allée x=66 qui part de l'écurie). Galeries au sud des rails (z ≈ -139 / -182). Plage à l'est des rails. Circuit du train ≈ carré à ±128.
