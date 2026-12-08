# Nova — suivi du projet (à lire en premier par chaque session)

⚠️ Fichiers ajoutés : **fair.js** (nuit 1), **lac.js**, **gare.js**, **camping.js** (nuit 2, chargés dans cet ordre entre fair.js et accro.js), **plan.js** (nuit 2, après accro.js), **chars.js** (nuit 3, juste après items.js), **gltf.js** + **assets.js** (nuit 3, après pets.js), **trouvailles.js** (nuit 3, après furn.js), **shops.js** (nuit 3, après gare.js), **audio.js** (nuit 3, en dernier) et le dossier **models/** (26 modèles .glb encodés en base64 dans des .txt : les .glb ne sont pas servis et les .json à data: URI bloquent la relecture publique ; `glbLoadB64` les décode). Les récupérer et les republier avec les autres.

Artifact : https://claude.ai/artifact/TRyVwWE8HFo2GjqCBhPcgY (toujours republier à CETTE URL)
Utilisateur francophone : toute l'interface et les messages en français. Public : jeu mobile anime 3D (three.js 0.149, toon shading), jeux éducatifs de français niveau 5e.

## Récupérer le projet
1. `Artifact` action `read` sur l'URL (obligatoire avant de republier), puis `read` avec `paths` :
   index.html, TODO.md, dev/run.py, dev/sync.sh et TOUS les .js (ordre exact = balises <script> d'index.html, au 4 déc. 20 h : core.js tex.js nova.js items.js chars.js pets.js gltf.js assets.js farmpets.js booth.js village.js game.js shop.js furn.js trouvailles.js housing.js lots.js farm.js pool.js stable.js fair.js lac.js gare.js shops.js pool2.js market.js fair2.js camping.js camping2.js accro.js plan.js nature.js snack.js tasks.js lacjeu.js npc.js npc2.js bag2.js fusion.js campfeu.js boutiques.js audio.js), plus models/*.txt (26 modèles, liste avec `Artifact` list scope files) et music/danse.mp3 (chanson de l'utilisatrice, à ne pas modifier). Les fichiers non renvoyés à la publication sont conservés : ne renvoyer que les fichiers modifiés (+ index.html avec ?v=N incrémenté partout).
2. Mettre les fichiers dans un dossier de travail (ex. `scratchpad/nova3/`).
3. Tests : les modèles .glb sont chargés par `fetch` → servir le dossier en http (`python3 -m http.server`), pas en file://. `npm i three@0.149.0` dans un dossier de test, copier `three.min.js`, copier tous les fichiers, remplacer dans index.html l'URL CDN par `three.min.js`. Playwright Python avec `chromium.launch(args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"])`, page en `file://`. Écouter `pageerror`. Les fonctions globales sont accessibles via `page.evaluate` (pl, cy, cp, cd, camT, keys, enterHouse, mount, poolStart, openShop, BEDS, VILLAGE…).
4. `node --check` chaque fichier après modification.
5. Publier : `Artifact` publish avec `url` = l'URL ci-dessus, `file_path` = index.html, `root` = dossier, `files` = map de TOUS les .js + TODO.md. Mettre à jour TODO.md (section « Fait ») avant chaque publication.

## Architecture (ordre de chargement dans index.html)
core (renderer, shader toon T/TC/M, particules PA/PN, Trail) → tex (textures procédurales, rbox, tbox/wuv, FM, WOOD/FAB/PLAIN/SHINY/LIT, tm) → nova (perso, tenues OUT, coiffures HAIRS, visage) → items (ACC accessoires, props, stand de cibles TG/BAL/CANS, tir fire()) → pets (compagnons PETS, FORMS évolutions, buildPetModel) → booth (stand « Tir aux mots » BG) → village (COL/collide, inst/buildInst, house(), BLD, boutiques, lots, rues E/W/N/S, VILLAGE.houses/shops/beds) → game (boucle, poses, Macarena, CTXP = actions contextuelles, gameEnd) → shop (garde-robe, vignettes THUMB/makeThumb, CHEAT(), code secret) → furn (FURN 94 meubles, FCAT) → housing (PLANS intérieurs, étages, escaliers heightAt, visite libre, achat, placement) → farm (CROPS, BEDS potager, FOODS crêperie, effets EFF) → pool (piscine PL0, nage SWIM, jeu bouées PG) → stable (chevaux HORSES, RIDE, arène AR, CSO) → fair (fête foraine : FG groupe local, STANDS, FGM état du mini-jeu, FAIR.anim) → accro (accrobranche, appelle buildInst() à la fin : tout `inst()` doit être appelé avant).
Actions contextuelles : `CTXP.push(()=>[{label,fn,prio}])` → boutons #ctxA/#ctxB.
Plan : place centrale (0,0) r=12.5 ; fête foraine centrée FAIRC=(41.5,41.5), repère local FAIRRY=-3π/4 (fairW(x,z) → monde, +z local = entrée), accès par l'allée x=28.4 depuis la rue E (entre la boutique Graines et le jardin partagé) ; rue E = marché (boutiques, jardin partagé, mairie) puis écuries/arène x 64→111 ; rue W = maisons puis piscine x -66→-112 ; rue N = maisons puis accrobranche z 62→92 ; rue S = maisons puis palais z -84. BOUND=118.

## Fait
- Macarena (Actions > Macarena), DAB, acrobaties, mode tir, stand « Tir aux mots » (homophones).
- Village refait : textures (enduit, brique, bardage, tuiles, pavés), volets, jardinières, portes avec auvent et lanterne, lampadaires, fanions, bancs, jardinières, palais, moulin, tour, cabane perchée, ferme, chalet, école et mairie (sans panneaux), 4 boutiques (Graines, Mode, Maison & Déco, Crêperie), jardin partagé (8 parcelles), collisions partout.
- Maisons : visite libre de toutes les maisons, achat = droit de décorer ; intérieurs avec étages, escaliers praticables (testé : montée jusqu'à y=3.2), pièces avec portes ; murs qui s'effacent devant la caméra.
- 94 meubles refaits (bords arrondis, textures, contours) en 9 catégories.
- Potager : bêcher, semer, arroser, désherber, récolter ; 10 cultures (facile → expert) ; crêperie 10 plats avec bonus (vitesse, saut, points ×2, potager ×2, paillettes).
- Piscine avec nage (crawl / sur place), toboggan, plongeoir, transats, jeu « Remets la phrase dans l'ordre » (bouées-mots, 20 phrases 5e).
- Écuries : 4 chevaux montables (pas, trot, galop, saut), arène CSO 6 obstacles à 3 sections A/B/C, 30 questions de vocabulaire/orthographe 5e.
- Accrobranche déplacée au bout de la rue Nord (accessible depuis la place).
- Mode triche : Actions > Code secret > 314159 (tout gratuit, re-saisir pour désactiver).
- Tête de licorne refaite (tête de cheval sculptée + museau peint) — À VÉRIFIER visuellement.


### Nuit 1 (4 déc.) — fait
- Tâche 1 (potager) : le choix de graines fonctionnait quand on avait des graines ; sans graine, la fenêtre était vide. Désormais « Semer » ouvre toujours la liste complète : graines possédées (×n) + graines à acheter (« Acheter et semer » en un geste, prix en points). Testé en 390×800.
- Tâche 2 (queues) : corps des compagnons refaits (profil lissé Catmull-Rom + extrémités arrondies, `bodyR()`), point d'attache de la queue calculé sur la surface arrière (`tu`, `tR`), boule de raccord dans la couleur du pelage, queues épaisses (renard, kitsune, renard de feu) enfoncées dans le corps ; pointe du dragon et cristal du lynx suivent le balancement (TAIL3) ; queue en éventail pour le hibou ; le bébé hibou n'a plus la crête de flammes du phénix. Vérifié en gros plan de profil et de 3/4 arrière pour les 10 espèces × 3 âges.
- Tâche 3 (fête foraine, fair.js) : nouvelle place au nord-est (allée pavée depuis la rue du Marché, arche « Fête foraine ↑ », poteau indicateur sur la place centrale), clôture colorée, grande roue animée (nacelles qui restent droites, ampoules), carrousel animé (chevaux de bois qui montent et descendent), guirlandes lumineuses clignotantes, fanions, kiosques (barbe à papa, glaces, churros), vendeur de ballons, guichet, bancs, jardinières.
  - Stand « Tir aux mots » (booth.js) et cibles/ballons/canettes du mode tir (items.js) déplacés dans la fête (coin « tir libre » à gauche).
  - Tir au but : visée au joystick ou en glissant, jauge de puissance, gardien ourson, 4 cibles-mots dans le but ; conjugaison (passé simple, imparfait, futur, conditionnel, subjonctif, impératif, passé composé, plus-que-parfait).
  - Grappin : machine vitrée, pince au joystick, « Descendre », capsules-mots ; orthographe et accords.
  - Pêche aux canards : on touche le canard (ou son bouton) ; classes grammaticales, fonctions (sujet, COD, COI, CC, attribut), vocabulaire.
  - Roue de la fortune : on lance la roue (thème + multiplicateur ×1/×2/×3, jackpot), puis QCM ; figures de style, Moyen Âge, Molière, Ulysse, vocabulaire, accords.
  - Cadre commun : `fairBegin/fairNext/fairAnswer/fairQuit`, 3 cœurs, série de bonnes réponses = bonus, points ajoutés au total ; caméra dédiée par stand (paysage et portrait), HUD #fairHud, boutons #fairActs, jauge #fGauge. Hooks ajoutés dans game.js : `FAIRCAM` (caméra), `FAIRLOCK` (bloque le déplacement), appel `fairTick`.
- Manèges : « Monter sur le carrousel » (Nova à cheval sur un cheval de bois qui tourne) et « Monter dans la grande roue » (assise dans une nacelle, vue sur tout le village) ; bouton « Descendre ».
- Liste A (bugs graves) faite :
  - Maisons : les linteaux au-dessus des portes intérieures avaient un collisionneur qui bouchait les portes → supprimé (`seg(...,nocol)`). Test automatique : 69 portes de tous les plans traversables (le chalet avait une porte d'étage bouchée par une cloison : portes déplacées à x=-3 et x=1.2).
  - Escaliers : hauteur = dessus de la marche (plus de pieds dans les marches) et animation de montée (genou levé, `onStair`).
  - Palais : marches praticables (`outH()` dans village.js, utilisée par game.js) + palier devant la porte.
  - Chevaux : encolure orientée vers l'avant, tête inclinée vers le bas, chanfrein, ganaches, grands yeux anime, oreilles, toupet, crinière, filet ; vérifié de profil, de face et monté.
- Performances : `mergeStatic(root, skip)` (fair.js) fusionne les maillages statiques par matériau ; appliqué à la fête (1282 → 521 appels de dessin) et à tous les terrains du village à la fin d'accro.js (place : 936 → 743) ; les objets animés par VILLAGE.anim sont détectés automatiquement et laissés à part.
- Mobile : pendant les mini-jeux (piscine, CSO, accrobranche, fête), les boutons Objets/Garde-robe se cachent (CSS :has) et le bandeau de question descend sous le titre ; fin de CSO interrompu = « Parcours interrompu ».
- Les panneaux A/B/C de l'arène CSO ne se voient plus à travers les murs (depthTest).
- 5e stand « Chamboule-tout » (familles de mots, champs lexicaux, classes de mots, personnages : faire tomber la pile de l'intrus ; on touche la pile ou son bouton, Nova lance la balle).
- Meubles : 58 nouveaux objets (152 au total) ajoutés À LA FIN de FURN (les numéros enregistrés restent valables) : canapé velours, pouf, méridienne, rocking-chair, lit à baldaquin, lit superposé, lit cabane, coiffeuse, îlot, four à pizza, frigo rétro, baignoire sur pieds, douche vitrée, horloge comtoise, armure de chevalier, statue grecque, masques de théâtre, monstera, bonsaï, lustre, lanterne, baby-foot, ping-pong, mini grappin, borne d'arcade, piscine à balles, chaudron, portail étoilé, mini grande roue, boîte à musique carrousel…
- Décor vivant : nuages qui dérivent, 3 vols d'oiseaux, papillons près des fleurs (fin de village.js).
- Les icônes du potager ne se voient plus à travers les murs.
- Balançoires (école ×2, cabane perchée) : action « Se balancer », Nova s'assoit, se tient aux cordes et l'élan grandit ; « Descendre » (VILLAGE.swings, swingBegin dans fair.js). → premier point de la liste B fait.
- Attention au piège ASI : une ligne qui commence par `[` après un commentaire doit être précédée d'un `;`.

### Nuit 2 (4 déc.) — fait
- Tâche 4 (vérifs en jeu) : piscine (entrée/sortie, jeu des bouées), CSO, boutiques, crêperie, placement de meuble à l'étage, écran 390×800. Corrigés : onglets d'« Objets » écrasés (flex:none, défilement), toasts cachés par les boutons sur téléphone (toast à gauche au-dessus du joystick), étiquettes-bouées qui couvraient l'écran quand la caméra les frôle (masquées à moins de 3,8 m de la caméra), caméra plus haute à cheval.
- Tâche 5 (village plus grand) :
  - Boulevard du Palais (z=-62) de part et d'autre du palais. Est : **avenue du Lac** (bibliothèque « Lire un livre » = fiches 5e, Café du Lac → menu) puis **Parc du Lac** (lac.js) : lac creusé (fond dégradé, eau animée avec écume), île avec pavillon, pont en arc praticable, ponton, 3 barques (« Monter dans une barque », on rame au joystick, « Accoster »), « Nourrir les canards », canards + canetons, cygnes, poissons qui sautent, jet d'eau, kiosque à musique (« Danser au kiosque »), saules pleureurs, roseaux, nénuphars, rochers, boucle de promenade éclairée, bancs, massifs, aire de pique-nique, roseraie, grand chêne avec balançoire, 2 portails « PARC DU LAC » (avenue et allée depuis la rue du Marché).
  - Ouest : **rue des Artisans** (gare.js) : boulangerie (→ menu), fleuriste (→ graines), La Poste, cinéma « Le Lumière » (marquise lumineuse, affiches), 2 maisons à colombages ; **gare** (horloge, quai couvert, bancs, chariot) et **petit train** à vapeur (loco + 3 voitures, fumée, arrêt 8 s en gare, « Monter dans le train », « Descendre » au prochain arrêt), tunnel dans une colline, **pré** clôturé (moutons, vaches, grange, foin, abreuvoir, épouvantail), lapins et cerfs qui broutent et s'enfuient.
  - Nord-ouest (camping.js) : chemin du camping depuis la rue du Nord, **camping des Écureuils** (3 tentes rayées, feu de camp animé avec étincelles et fumée, « Griller des guimauves », bûches, table, hamac « S'allonger dans le hamac », tas de bois), **verger** (15 arbres fruitiers, « Cueillir des pommes/poires/abricots » +3 pts, caisses, échelle, ruches avec abeilles).
  - Nouvelles maisons à acheter (visitables, plans dans PLANS) : Maison à colombages (1300 pts, rue des Artisans), Villa du lac (2600 pts, rive sud).
  - Nom du quartier affiché sous « Nova » selon l'endroit (ZONES dans camping.js).
- plan.js : **Plan du village** (Actions > Plan du village ou touche M) : carte dessinée (rues, lots, lac, train, forêt, Nova), boutons de déplacement rapide vers 15 lieux + « Chez Nova ».
- Liste B faite en partie :
  - Objets utilisables : s'asseoir sur tous les bancs (dehors), et dans les maisons : canapés/fauteuils/poufs/chaises/tabourets/trône (S'asseoir), lits et hamacs (S'allonger, yeux fermés), piano (Jouer du piano, notes), baignoire (bain moussant), douche (eau), trampoline (Sauter), cheval à bascule, télévision/console (assise par terre devant). Joystick ou « Se lever » pour repartir. Hauteur d'assise déduite de la taille du meuble (furnTop).
  - « Jouer avec le compagnon » ouvre un menu : Lancer la balle (il la rapporte), Caresser, Faire un tour, Câlin (il saute dans les bras), Donner une friandise ; cœurs et quelques points (1 fois / 20 s par jeu). pets.js : `P.goal`, `P.carry`, `P.happyT`, `P.sitT`.
- Moteur : `VILLAGE.block` (collisions personnalisées, ex. lac), `VILLAGE.ground` (hauteur du sol : pont, ponton, kiosque, quai ; utilisée aussi par le compagnon), `lotAt(x,z,ry,type,o)` + `homeReg()`, rues avec origine (`ST.A`, `ST.L`), `streetX()`, `pathStrip()`, `plantForest()` appelé à la fin de camping.js, `mergeCells()` fusionne les nouveaux quartiers par cases de 80 m, `seatBegin()` (FRIDE.on='siege') pour tout ce qui s'utilise assis/allongé.
- Tests : script Playwright avec `ff(sec)` (avance le jeu sans rendu) pour vérifier train, balle, barque malgré le rendu lent en SwiftShader.

### Nuit 3-4 (4 déc., matin ; la session de 5 h 25 n’a pas pu démarrer, limite d’utilisation atteinte, la session de 7 h 10 a fait son travail) — fait
- D1 Personnages (chars.js) : 6 personnages jouables — Nova, Lina, Maëlle (filles), Léo, Malik, Hugo (garçons). Garde-robe > onglet « Personnage » (ou toucher le nom en haut à gauche). Chaque personnage : teinte de peau, forme de tête (`reshapeHead(FP)`), style de visage (`CHF` : cils, sourcils, taches de rousseur, taille des yeux), carrure garçon (`BODYW` épaules, torse `TOPG.m`, hanches), taille ; 3 tenues propres (2 classiques dont 1 offerte + 1 incroyable), 1 coiffure propre offerte (+ 2 coiffures courtes garçon), 1 accessoire propre. Les vêtements féminins existants (champ `g:'f'`) ne sont proposés qu'aux filles ; `c:'id'` = réservé à un personnage ; `p` = prix. Sauvegarde : `SV.ch` + `SV.los[id]` (tenue de chaque personnage), points/maisons/compagnon partagés. Nouveaux motifs shader STRIPE / VSTRIPE.
- D2 Son (audio.js, WebAudio pur, aucun fichier) : pas (pavés/herbe/parquet), saut, réception, roulade, plouf + brasse, sabots (pas/trot/galop), clic des boutons, pièces, réussite/erreur (bandeaux des stands, toasts « Raté »), fanfare de fin, magie, oiseaux, canards au lac, notes de piano quand on joue du piano ; musique de fond originale (valse-pop douce en fa majeur) et, pendant la danse, une boucle latino-pop originale en la mineur (aucune mélodie existante reprise). Bouton haut-parleur en haut à droite (son coupé mémorisé). L'audio démarre au premier contact.
- D3 Modèles libres de droits (CC0, voir « Crédits ») : `gltf.js` = GLTFLoader de three r149 (MIT) en script classique ; `assets.js` = chargement, stylisation (MeshToonMaterial + dégradé du jeu, couleurs ravivées, contour encre qui suit aussi le squelette), clone squelette, boîtes réelles des maillages skinnés (`sceneBox`). **6 nouveaux compagnons animés** (squelette + animations Idle/Walk/Gallop/Jump…) : Shiba, Husky, Carlin, Grenouille, Faon, Dragonnet volant ; 3 âges (taille) + accessoire adulte (bandana, écharpe, couronne, fleurs, étincelles). **19 « Trouvailles »** (nouvel onglet d'Objets pour décorer les maisons : gâteau, cupcake, donut, glace, pastèque, pizza, citrouille, coffre au trésor, tonneau, champignon, fleur géante, palmier, cactus, cristal et gemme lumineux, tente, feu de camp, pomme, souche) ; décor : champignons dans les bois, citrouilles au verger. Fichiers prétraités avec gltf-transform (décompression meshopt, animations inutiles retirées).
- B Potager en temps réel : chaque culture pousse en minutes/heures réelles (radis 3 min → fleur arc-en-ciel 4 h), y compris jeu fermé (`s.t` horodatage, rattrapage au chargement, message « pendant ton absence… »). L'eau d'un arrosage dure un temps défini ; sans eau la pousse s'arrête puis la plante fane (délai long) ; mauvaises herbes = pousse ÷ 2. Étiquette flottante au-dessus de chaque parcelle (nom, barre, « Prêt dans 12 min », « A soif : arrose ! »), panneau **Mon potager** (Actions > Mon potager, ou au jardin) avec toutes les parcelles et « Aller au potager ». Récompenses augmentées.
- B Chevaux : vraies allures (pas 4 temps, trot diagonal, galop 3 temps avec temps de suspension, galop de course 4 temps), dos qui bascule et encolure qui balance ; sauts en 3 phases (battue : avant-main levée, postérieurs qui poussent ; planer : jambes repliées, gravité réduite au sommet ; réception : antérieurs tendus puis amorti) ; la cavalière se met en équilibre (position en avant). Arène agrandie (38 × 28 m) et 6 obstacles différents bien espacés : vertical, oxer, mur de briques, rivière, bacs de fleurs, chandeliers rayés ; panneaux A/B/C masqués quand la caméra les frôle.
- B Lampes : Allumer / Éteindre la lumière (lampes, lampadaires, lustres, guirlandes, lanternes, bougies) dans les maisons (non sauvegardé).
- C Boutiques où l'on entre (shops.js, intérieurs = salles des maisons) : **Boutique de mode** (rue du Marché) : présentoirs encadrés avec chaque tenue du personnage et son prix (« Essayer · … » = aperçu + achat), mannequins, portant, étagère d'accessoires, cabine d'essayage. Nouveau **Passage des Boutiques** (arche depuis la rue de l'Ouest, entre deux jardins) avec la nouvelle **Animalerie** (enclos avec de vrais compagnons animés, prix, « Adopter », aquarium avec poissons, cages ouvertes, rayon croquettes) et le nouveau **Salon de coiffure** (enseigne à rayures qui tourne, sol damier, 3 fauteuils devant des miroirs « S'installer · essayer une coiffure », mur de cadres avec chaque coiffure, bac à shampoing). Plan du village : destination « Boutiques ».
- « Chez Nova » devient « Chez <personnage> ».
- 2e coiffure propre par personnage : Surfeur (Léo), Tresses plaquées (Malik), Boucles en bataille (Hugo), Tresses africaines (Lina), Couronne tressée (Maëlle).
- Ambiance (Actions > Ambiance) : Jour / Coucher de soleil / Nuit étoilée / Selon l'heure réelle ; ciel à étoiles (`SKYU`), teinte globale du shader toon (`U.uAmb`), lumières ; les vignettes sont toujours rendues en plein jour (`ambDay`). Oiseaux silencieux la nuit.
- Performances : modèles importés statiques avec frustum culling (≈ 570–800 appels de dessin dans le village, comme avant).

## Crédits (modèles 3D, tous CC0 1.0 — domaine public, attribution non obligatoire)
Source : paquet npm `@netforge/asset-library-files` 0.2.0 (copies optimisées, fichier NOTICE qui vérifie la licence de chaque pack).
- Quaternius (https://quaternius.com, modèles publiés en CC0 sur poly.pizza/u/Quaternius) : shiba, husky, pug (carlin), frog, deer (faon), dragon_whelp, mushroom_red, flower_red, barrel, tree_palm, cactus, campfire, tent, stump, chest.
- Kenney (https://kenney.nl, Food Kit / Nature Kit, « License: Creative Commons Zero, CC0 ») : cake, cupcake, donut, ice_cream, watermelon, pizza, pumpkin, apple, fish, crystal, gem_pink.
- GLTFLoader : three.js r149, licence MIT.
- Sons et musiques : synthétisés dans le jeu (audio.js), compositions originales.

## Reste à faire (par priorité)
1. ✅ FAIT (nuit 1) — BUG à vérifier : au potager, après « Bêcher », le bouton « Semer » doit ouvrir le choix de graines (openSeedPicker) ; le test automatique n'a pas trouvé de carte dans #tabBody3 → vérifier renderShop en mode pickBed (onglet 'bag'), et le cas « aucune graine » (afficher un lien vers la boutique).
2. ✅ FAIT (nuit 1) — BUG signalé : les queues des compagnons ne sont pas bien attachées au corps (toutes espèces et tous âges, pets.js : `tb=G(ctr,[0,r*.45,-L/2+r*.08])` + géométries lock). Vérifier en gros plan de profil et corriger chaque queue pour qu'elle parte du corps.
3. ✅ FAIT (nuit 1 : tir aux mots déplacé, tir au but, grappin, pêche aux canards, roue de la fortune, chamboule-tout, carrousel et grande roue montables ; idée restante : course de chevaux de bois) — NOUVEAU : une 2e place « Fête foraine » (nouvelle rue ou extension, accessible à pied, panneau) : y déplacer le stand de tir existant (booth.js BG + cibles items.js TG/BAL/CANS) et ajouter des stands, tous avec exercices de français 5e et gain de points :
   - Tir au but : Nova tire un ballon de foot dans un but divisé en zones avec des mots ; viser le bon mot (visée + puissance simples, gardien optionnel).
   - Grappin (pince) : machine vitrée, on déplace la pince et on attrape la bonne orthographe / le bon mot parmi des capsules.
   - Autres stands au choix : pêche aux canards (canards avec mots), chamboule-tout (boîtes avec mots), roue de la fortune (questions), course de chevaux de bois, etc. Décor forain : grande roue animée, carrousel, guirlandes lumineuses, stands rayés.
   Thèmes 5e à varier : conjugaison (passé simple, subjonctif, conditionnel), accords (participe passé, adjectifs), classes grammaticales, fonctions, figures de style, vocabulaire, littérature (Moyen Âge, Molière, Ulysse).
4. ✅ (nuit 2 : vérifié + corrections, voir ci-dessus) (nuit 1 : parcours automatique sans erreur de la piscine, du CSO, des boutiques, de la crêperie et du placement de meuble à l'étage ; bandeaux de jeu mobiles corrigés — reste à vérifier à la main les sensations de jeu) Vérifier tout le reste en jeu et corriger : piscine (entrée/sortie de l'eau, jeu), CSO (sauts, sections, questions), boutiques et vignettes, crêperie (manger, effets), placement de meubles à l'étage, mobile 390×800 (aucun bouton qui se chevauche, panneaux lisibles).
5. ✅ en grande partie (nuit 2 : parc du lac, rue des Artisans, gare + train, pré, camping, verger, 2 nouvelles maisons, plan du village ; idées restantes : port/plage, cycle jour/nuit optionnel, marché couvert) (nuit 1 : meubles 152 ✅, nuages/oiseaux/papillons ✅) Améliorer encore : village plus grand (nouvelles rues, quartier, parc, lac, port, gare…), plus de bâtiments différents, plus de meubles (objectif 150), plus de décor (animaux sauvages, oiseaux, nuages, cycle jour/nuit optionnel), qualité graphique générale.
6. Garder les performances correctes sur téléphone (instancing via inst(), éviter trop de meshes).
7. Idées restantes (nuit 3) : état des lampes non sauvegardé ; miroirs du coiffeur sans vrai reflet ; compagnons « classiques » des enclos de l'animalerie peu animés (seuls les modèles importés jouent leurs animations) ; mannequins de la boutique de mode = présentoirs avec vignettes (pas de mannequins 3D portant chaque tenue) ; course de chevaux de bois ; port/plage ; marché couvert ; l'eau du lac ne s'assombrit pas la nuit ; vérifier à la main le son sur iPhone (mode silencieux = pas de son WebAudio).

## Ajouts demandés par l'utilisatrice (4 déc., 1 h 23) — à intégrer à la liste, par priorité
Répartition conseillée : nuit 1 = A puis tâches 1-3 ; nuit 2 = B + tâches 4-5 ; nuit 3 = C + finitions ; nuit 4 (7 h 10) = D + tout ce qui reste + bilan. Chaque session prend ce qui n'est pas coché, dans l'ordre.
A. ✅ FAIT (nuit 1) — Bugs graves (rapides, à faire en premier)
 - Maisons : Nova ne peut entrer que dans la pièce de l'entrée → les portes des cloisons doivent être franchissables (vérifier collisions des segments de mur autour des ouvertures, largeur de porte ≥ 1.1 m, rayon Nova 0.28, feuille de porte sans collision) ; tester chaque plan de PLANS en marchant dans toutes les pièces et à l'étage.
 - Chevaux : vrai problème de tête et d'encolure (stable.js buildHorse : encolure mal orientée, tête mal placée). Refaire tête + encolure crédibles, style anime toon, vérifier de profil et de face.
 - Palais : Nova traverse les marches devant le palais → marches praticables (hauteur de sol par marche, comme heightAt) ou collisions + rampe.
 - Escaliers dans les maisons : les pieds s'enfoncent dans les marches ; elle monte bien mais doit plier les jambes (animation de montée : alterner genoux pliés selon la phase, pieds posés sur la marche).
B. ✅ FAIT (nuits 1-3) Gameplay et lieux
 - ✅ FAIT (nuit 1) Balançoires (école, cabane perchée…) : Nova peut s'y asseoir et se balancer (action contextuelle).
 - ✅ FAIT (nuit 2 ; lampes on/off nuit 3) Interaction avec les objets : s'asseoir (chaises, canapés, bancs), s'allonger (lits, transats, hamac), utiliser selon la fonction (TV allumée, piano qui joue, lampe on/off, baignoire, etc.) dans les maisons et dehors. Ajouter dans FURN un champ d'usage (sit/lie/use + point d'ancrage).
 - ✅ FAIT (nuit 3) Potager plus long et sans rester sur place : cultures en minutes ou heures réelles (pousse basée sur l'heure réelle Date.now(), sauvegardée), progression affichée (barre et temps restant au-dessus de chaque parcelle et dans un panneau « Mon potager »), besoins affichés (arroser dans X min…), on peut partir, fermer le jeu, revenir et continuer.
 - ✅ FAIT (nuit 3) Chevaux : meilleur galop (vraie allure à 3 temps, mouvement du dos et de l'encolure) et vrais sauts d'obstacles (battue, planer, réception) ; parcours CSO plus beau (obstacles variés : verticaux, oxers, mur, rivière, fleurs, chandeliers rayés) et plus d'espace entre les obstacles (agrandir l'arène si besoin).
 - ✅ FAIT (nuit 2) « Jouer avec le compagnon » : vraie interaction (lancer une balle qu'il rapporte, caresse avec réaction, tour, câlin, le compagnon saute dans les bras, friandise) avec animations des deux.
C. ✅ FAIT (nuit 3) Boutiques où l'on entre vraiment (intérieurs walkables, comme les maisons)
 - Boutique de mode : on entre, présentoirs, mannequins qui portent les tenues, portants d'accessoires, cabine d'essayage ; acheter en touchant un mannequin/présentoir.
 - Nouvelle animalerie : on entre et on voit les compagnons (enclos, cages ouvertes, aquariums) ; adoption/achat sur place.
 - Nouveau coiffeur : on entre, têtes à perruques ou mannequins avec chaque coiffure, fauteuils de coiffure, miroirs ; essayage et achat sur place.
D. ✅ FAIT (nuit 3) Contenu et ambiance
 - 5 nouveaux personnages dans le même style que Nova : 3 garçons et 2 filles (avec Nova : 3 filles, 3 garçons). Sélection du personnage (menu), visages distincts, silhouettes garçons crédibles. Tenues, accessoires et coiffures propres à chaque personnage, en plus de l'existant.
 - Sons et musique en WebAudio (aucun fichier externe nécessaire) : pas, saut, eau, sabots, boutons, réussite/erreur, ambiance du village, musique de fond douce avec bouton couper le son. Démarrer l'audio au premier contact (exigence navigateur). Pour la danse : NE PAS reproduire la mélodie de la Macarena (œuvre protégée, refus de recopier une mélodie existante même pour un usage privé) ; composer à la place une boucle originale entraînante dans le même esprit latino-pop.
 - Récupérer sur internet des objets 3D et des compagnons gratuits sous licence libre (CC0 de préférence : Kenney, Quaternius, poly.pizza CC0, dépôts GitHub en CC0) au format glTF/GLB, les styliser pour le jeu (matériau toon + contours, palette du jeu) et les animer si besoin ; joindre les fichiers à l'artifact (`files`, binaires ≤ 15 Mo) et noter la source et la licence de chacun dans TODO.md (section « Crédits »). Le réseau du conteneur est limité (souvent seulement npm/PyPI/GitHub) : si un site est bloqué, ne pas contourner, passer à une autre source autorisée ou modéliser en code. Charger avec GLTFLoader (three@0.149.0 examples/js depuis cdn.jsdelivr.net/npm/three@0.149.0/examples/js/loaders/GLTFLoader.js).

## Bilan de la nuit (relu le 4 déc. à 14 h)
- Nuit 1 (1 h 35) : terminée. Nuit 2 (3 h 30) : arrêtée au bout de 47 min (limite d'utilisation), mais son travail est publié. Nuit 3 (5 h 25) : n'a pas démarré (limite). Nuit 4 (7 h 10) : terminée, a fait les blocs C et D.
- Non fait ou imparfait d'après la liste : mannequins 3D (présentoirs à vignettes à la place), course de chevaux de bois, port/plage, marché couvert, lampes non sauvegardées, miroirs sans reflet.

## Fait le 4 déc. après-midi (session avec l'utilisatrice)
- pool2.js (nouveau, après shops.js) : 3 toboggans (petit, moyen, géant, demi-tubes ouverts) avec une question par échelle (QLAD facile/moyen/difficile) → grimper, glisser, plouf (+2/+4/+8) ; plongeoir haut avec escalier, rebonds et plongeon tête la première (+5) ; « S'allonger sur le transat » ; bords de piscine praticables (VILLAGE.ground : carrelage .02, margelle .16). `askQ(q,titre,ok,ko)` = fenêtre de question réutilisable (#qPop).
- gare.js : grand circuit du train autour de toute la ville (TR.cv, 965 m) avec 4 gares (TR.st : Gare du Village, Halte du Nord, Halte des Écuries, Halte du Lac) reliées par des chemins ; le train ne s'arrête jamais (arrêt 9 s à chaque gare) ; on monte/descend à n'importe quelle gare ; wagons ouverts avec banquettes visibles ; caméra latérale. BOUND=140, plan.js à l'échelle ±145.
- Bug du train immobile : un pas de temps négatif (accro.js appelle VILLAGE.anim avec t=4.7 au chargement) faisait reculer le train ; tous les dt sont maintenant bornés à [0, .05].
- Barque : flotte plus haut (plus d'eau dans la coque), plancher relevé ; ne traverse plus les nénuphars (LILY) ; canards et cygnes s'écartent.
- Animaux solides (moutons, vaches, cerfs, lapins : ANR) pour le joueur et le compagnon ; pré : Caresser le mouton, Traire la vache, Donner du foin ; nouveau stand « Saute-mouton » (STANDS, 24 questions QSAUTE) au bord du pré.
- Passage des Boutiques dégagé : passage à x=-44.2, maisons rue Ouest décalées (36.4 et 54.2), animalerie et coiffeur à x=-51.4.
- Compagnons importés qui faisaient tourner le personnage : conflit de nom `petPlay` (assets.js ↔ plan.js) → renommé `glbPlay` dans assets.js.
- Bug écran bleu : farm.js utilisait EFF avant sa déclaration quand une parcelle était semée (rattrapage au chargement) → `var EFF` en tête de fichier. Rapporteur d’erreurs à l’écran (#errBox) + boucle protégée (loop → loopIn dans try/catch) + `?v=N` sur les scripts (à incrémenter à chaque publication).
- Marches devant les portes (door() → DOORSTEPS) et perron de la mairie (STEPB) praticables via outH ; sortie d'un bâtiment : 1,5 m devant la porte, caméra de 3/4 ; porte d'entrée intérieure solide ; P.noWin (murs sans fenêtres) pour coiffeur/mode ; fauteuils du coiffeur retournés face aux miroirs.
- Postures assises : mains sur les cuisses (fseat), assise par terre relevée (FLOORY) ; hamac (pose fhammock) ; guimauves assise sur la bûche la plus proche avec long bâton au-dessus du feu (seatBegin 'fmarsh', +4 toutes les 6 s, recharge 30 s) ; chemin du verger refait jusqu'au portail ; chemin de la Halte du Nord part du chemin du camping.
- Zoom : pincement à deux doigts, molette multiplicative, boutons ＋/－ (ZMIN 1.4, ZMAX 14).
- Drapeau tricolore de la mairie remplacé par un drapeau rigolo (funFlag(k), FUNFLAGS : soleil, nuage, feuille, étoile, cœur, chat, lune, arc-en-ciel) → à réutiliser pour la boutique de drapeaux.
- Placement d'objets : poussés hors des cloisons intérieures (côté du joueur). Licorne : museau plus long et fin, yeux plus hauts, naseaux discrets. Grande roue : nacelles ×1,5 avec banquette (pose fseat), axe relevé (H=8.3), bouton Pause/Repartir (FAIR.wpause).
- nature.js (nouveau, après plan.js) : 70 champignons au pied des arbres de la forêt (cèpe, bolet orangé, trompette de la mort +5 ; amanite tue-mouches −10), repoussent en 4 min ; SV.inv2 compte les cueillettes (à brancher sur F4). Champignons glb retirés des allées (trouvailles.js).
- snack.js (nouveau, après nature.js) : achats à emporter (kiosques Glaces/Churros/Barbe à papa, Café du Lac et boulangerie à emporter, 2+ distributeurs de canettes) ; tenu en main, boutons Manger/Boire (bonus EFF 12 s), Jeter (poubelle +3, par terre −3 et déchet au sol) ; ~19 poubelles ; déchets à ramasser (+2) ; « Basket ! » vers une poubelle devant soi (jauge de timing, zone plus petite de loin, points = 4 + 2×distance). addPts ne descend plus sous 0.
- Potager par étapes (farm.js) : après bêchage la terre se repose 1 min (s.rest) ; semis → « Arroser » tout de suite ; puis nCk(c) étapes (1 très facile/facile, 2 moyen, 3 difficile, 4 très difficile) où la pousse s'arrête (s.need = 'desherber' puis 'arroser'…) jusqu'au passage du joueur ; sans soin pendant c[4] s → fane. Étiquettes « Étape k/n dans … ».
- tasks.js (nouveau) : bouton « Tâches » (pastille rouge = choses à faire), liste triée (urgent / prêt / en attente) avec « Y aller » ; TASKP.push(fn) pour ajouter d'autres tâches (missions…).
- Jardin partagé : 20 parcelles (5×4), une seule cultivée à la fois par joueur (B.shared). Chaque maison achetable a sa parcelle dans le jardin de devant (B.home = type), visible et utilisable seulement quand la maison est achetée (pas de limite).
- Chevaux (stable.js) : grande carrière 52×34 m (AR x=94), 6 obstacles espacés de 16 à 21 m ; après chaque nouvelle question du CSO, 4,5 s d'allure limitée au trot (CSO.readT) pour lire ; sauts libres hors CSO (freeJump : élan au trot/galop → saut, +2 pts ; trop lent → barre tombée) ; « Descendre » propose « le cheval reste ici » (h.stay) ou « renvoyer à l'écurie » ; achat d'un cheval (1500 pts, SV.horses) ; les chevaux du club restent dans la zone des écuries (x 64-122, z -26..36).
- lacjeu.js (nouveau) : en barque, bouton « Jeu des bouées » : 3 bouées-réponses sur le lac, ramer vers la bonne (8 questions QLAC, 3 cœurs, +25…).
- Accrobranche : 3 parcours (COURSES : Petit chat 4 plateformes basses + questions faciles, Koala = parcours d'origine, Singe 8 plateformes à 5-7,4 m + questions difficiles) ; accroUse(ci) bascule PLAT/AC/ACCRO.lanes/ACCRO.start ; points 20/30/45 par plateforme ; troncs avec collisions.
- npc.js (nouveau, après lacjeu.js) : 8 habitants (NPCS) qui se promènent entre des points, solides ; « Parler » → dialogue : il faut dire « Bonjour » d'abord (+2 une fois par jour et par habitant), « De rien » (+1), « Au revoir » (+1) ; 6 missions (MISS) : pain de Mme Martin (boulangerie), courses de M. Bernard (donner 2 fruits/légumes), accompagner Mamie Jeanne jusqu'au banc (elle suit), ballon de Lucie (porter un ballon), lettre de Paul pour Henri, aider Henri au jardin (arroser/désherber/semer) ; les missions reviennent 10 min après ; elles apparaissent dans Tâches. Modèles simples (à embellir).
- Sac (bouton « Sac », SV.bag) : récoltes du potager (×2 + 25 % des points), fruits du verger (×2), champignons ; Manger (bonus 20 s), Vendre (80 % de la valeur), Donner à un habitant proche (125 % + énergie).
- Boussole toujours visible en haut à droite (tasks.js, #compass, tourne avec la caméra) ; la toucher ouvre le plan.
- fusion.js (nouveau, après npc.js) : Actions > « Fusion (compagnon) » (120 pts, 90 s) : aptitudes selon l'animal (FUSAB : vitesse SPEEDMUL, saut JUMPMUL, vol pour hibou/dragon/licorne/phénix/dragonnet : ailes, battements avec « Saut » en l'air, plané) ; le compagnon disparaît dans le personnage puis réapparaît. jumpBtn appelle maintenant doJump() par son nom (surchargeable).
- campfeu.js (nouveau, après fusion.js) : « Ton feu de camp » (foyer à allumer, CF) : briquet +2, allumettes +4 (zone), silex +8 (3 frappes dans la zone), archet à feu +12 (tapotements rapides contre le refroidissement) ; brûle 3 min ; table : s'asseoir / pique-niquer (+3, énergie) ; tentes : « Entrer dans la tente » (allongé, tente transparente).
- 8 drapeaux rigolos (catégorie « Drapeaux » d'Objets, 45 pts, funFlag) en fin de FURN.
- boutiques.js (nouveau, après campfeu.js) : boutons Objets/Garde-robe masqués ; boutiques agrandies (mode 16×12, animalerie 16×12, coiffeur 14×10,5 : l'ancien aménagement est mis à l'échelle, colBox intercepté) ; TOUS les articles exposés en cadres (murs sur 2-4 rangées + gondoles) : mode = toutes les tenues + accessoires du personnage, coiffeur = coiffures + yeux, animalerie = 16 compagnons, nouvelle boutique Maison & Déco où l'on entre (18×13, 5 meubles sur podiums, tous les objets en cadres) ; toucher un cadre = essayer / voir (raycast SFR.list) ; spot « menu » près de l'entrée ; dans sa maison : barre « Placer un objet » + « Ma penderie ».
- Outil de test : run.py + ff(sec) (avance le jeu sans rendu) dans /tmp/tt.

## Retours de l'utilisatrice (4 déc., 14 h) — liste E, à faire dans l'ordre
Bugs
- [x] E1 Barque : on dirait qu'il y a de l'eau dans la barque ; on traverse canards, cygnes, nénuphars.
- [x] E2 Train : assis, on ne voit pas les sièges, le personnage semble coupé en deux par le haut du wagon. Le train ne bouge pas.
- [x] E3 On traverse moutons, vaches et autres animaux.
- [x] E4 Piscine : pieds dans le carrelage du bord ; s'allonger sur les transats.
- [x] E5 Le Passage des Boutiques est bloqué par deux maisons.
- [x] E6 Shiba, husky, carlin, grenouille, faon, dragonnet perturbent les déplacements du personnage.
- [x] E7 Marches devant les bâtiments à l'extérieur : on passe au travers. Presque toutes les chaises sont à l'envers.
- [x] E8 Salon de coiffure : fenêtres derrière les miroirs et les cadres.
- [x] E9 En sortant des bâtiments, le personnage est caché par le mur.
- [x] E10 Dans une maison, on traverse la porte d'entrée et on se retrouve dans le vide : impossible sans « Sortir ».
- [x] E11 Placement d'objets : on peut les poser dans les murs.
- [x] E12 Enlever le drapeau français de la mairie ; boutique de drapeaux jolis et rigolos (aucun pays).
- [x] E13 La licorne a toujours une tête bizarre.
- [x] E14 Grande roue : pouvoir faire une pause pour la vue ; pieds et tête qui dépassent de la nacelle.
Jeux et contenus
- [x] E15 Jeu de français en barque.
- [x] E16 Pré aux moutons interactif + jeu de saute-mouton avec exercices 5e.
- [x] E17 Train : circuit complet en boucle permanente, plusieurs gares dans la ville.
- [x] E18 Bouton « Plan » avec mini-plan, position du personnage, boussole toujours visible.
- [x] E19 Piscine : 3 toboggans (petit, moyen, immense), une question de français différente par échelle pour monter ; plongeoir praticable avec vraie animation de plongeon (+5 pts).
- [x] E20 Supprimer les menus Objets et Garde-robe : tout acheter dans les boutiques (vérifier que tout y est), boutiques agrandies, articles présentés en vrai + menu quand on est dans la boutique.
- [x] E21 Champignons à cueillir (trompette de la mort, cèpe, bolet = +5 pts ; amanite vénéneuse = perte de points).
- [x] E22 Accrobranche 3 niveaux : Petit chat, Koala, Singe (plus haut, plus long, questions plus difficiles).
- [x] E23 Menu « Tâches en cours » (potager, puis autres).
- [x] E24 Potager par étapes espacées : bêcher, attendre, semer, arroser, attendre, ré-arroser/désherber (1 à 4 retours selon difficulté).
- [x] E25 Cheval : sauter des obstacles sans lancer le CSO ; CSO dans une grande carrière, obstacles plus espacés ; en descendant : renvoyer à l'écurie ou laisser sur place ; acheter son propre cheval pour se balader en ville.
- [x] E26 Fête foraine : acheter dans les kiosques (glaces, churros, barbe à papa…).
- [ ] E27 10 terrains vierges où construire sa maison (murs, étages, toit, pièces, portes, potager, extérieur).
- [x] E28 Personnages non jouables qui se promènent, avec qui on parle ; petites missions (pain, courses, aider à marcher…) ; la politesse rapporte des points (bonjour, au revoir, merci).

## Retours de l'utilisatrice (4 déc., 14 h 31) — liste F
- [x] F1 Cultiver le potager de la maison achetée.
- [x] F2 Le zoom / dézoom n'est pas assez sensible.
- [x] F3 Fusion personnage + compagnon (payante) : le personnage obtient les aptitudes de l'animal (voler, courir plus vite, sauter plus haut…).
- [x] F4 Fruits du verger et légumes du potager gardés en stock : manger, donner (rapporte plus de points + un bonus, ex. énergie) ou vendre.
- [x] F5 Chemin du verger : commence trop tôt (chevauche le chemin du camping) et s'arrête avant la clôture.
- [x] F6 Guimauves : assise sur les bûches, bâton tendu au-dessus du feu.
- [x] F7 Camping : table en bois (s'asseoir, pique-nique…), entrer dans les tentes, allumer son propre feu (briquet, allumette, silex, archet… les difficiles rapportent plus).
- [x] F8 Hamac : le personnage passe au travers, mauvaise hauteur, posture toute droite.
- [ ] F9 Camping plus grand : tentes, mobil-homes, activités avec jeux de français.
- [x] F10 Jardin partagé : une seule parcelle par joueur, 20 parcelles.
- [x] F11 Assise par terre : pieds et mains traversent le sol.
- [x] F12 Champignons au milieu des allées → sous les arbres en forêt (avec E21).
- [x] F13 Boissons (café, thé, chocolat chaud, canettes…) : se promener avec, boire sur commande, jeter (par terre = perte de points, poubelle = gain) ; poubelles dans toute la ville ; jeu de basket vers la poubelle (plus loin = plus de points) ; ramasser les déchets au sol (+ points).
- [x] F14 Bras bizarres en position assise.

## Non publié (prêt en local, à publier à la reprise)
- game.js : setPointerCapture protégé par try/catch (erreur « No active pointer with the given id » signalée à 15 h 08).
- E27 terrains à bâtir : PAS commencé (seulement repérage : zone libre au sud du palais, z -96..-118, x -57..-15 et 15..40 ; le parc du lac occupe x 40..114, z -114..-26 ; palais occ x ±18, z -98..-62).

## Retours de l'utilisatrice (4 déc., 18 h 57) — liste G (feu vert 19 h 08)

Multijoueur (19 h 08) : impossible dans l'artefact claude.ai (room/db refusés aux visiteurs du lien public, CSP bloque les autres serveurs). Proposé : GitHub Pages + Firebase (comptes gratuits à créer par elle). EN ATTENTE DE SA RÉPONSE.
Fait v34 : plein écran, musique danse (music/danse.mp3), G1 (plongeon, apnée, bras crawl), G2, G9, G10, G11, G12, G14, G15 (carrière 56×64, écuries à z=60), G17, G19 (queue, piscine, habitants, joueur solide, siffler), G20, G21, G22, G23, G25, G28.
Reste G19 : lancer/donner à cheval, collisions barrières sauf saut.
Fait v35 : G3 (quais à côté des rails, poteaux, collines repoussées, tchou tchou, panneaux recto verso, quiz horloge + nouvelles), G4 (5 poteaux), G6 (atterrissage, barrière + évasions), G13 partiel (passage, kiosques, viseur grappin, musique ; agrandissement → avec G26), G16 (npc2.js clones style Nova + collisions), G18.
Fait v36 : G5 rames (bras), G7 (farmpets.js : mouton, vache, lapin, canard, cygne, poney), G8 (étable ouverte, Marguerite, seau 40 pts, traite → sac ; fromagerie à faire avec G30), G24 (défusionner + oreilles/queues manga).
Fait v37 : G27 (jeu des roses, market.js), G29 (8 fruitiers en ville), G30 (marché au sud du palais : 6 stands dont fromagerie ; centre commercial ; vente seulement là), G32 (soleil/lune + mode cycle), G33 (animalerie 27×22, 22 enclos).
Fait v38 : G5 (lac ≈2× plus grand, 2e pont île→rive sud = chemin au milieu). v39 : E27 (lots.js, Quartier des Bâtisseurs à l'ouest au-delà des rails, 10 terrains 500 pts + constructeur de maison avec intérieur), BOUND 200, plan ±205.
Fait v40 : F9 (camping2.js Grand camping des Pins au nord : 8 tentes, 4 mobil-homes à louer 350 pts, course d'orientation, veillée devinettes), G13 (fair2.js Allée des jeux : 4 stands + chaises volantes). v41 : G19 lancer à cheval, 2 haltes de plus (Bâtisseurs, Pins) → le train dessert les nouveaux quartiers.
RESTE (ancien) : G26 (réorganisation complète, ville plus grande, train DANS la ville), G5 (lac ×4 + chemin au milieu), G13 (fête plus grande), E27 (lots), F9 (camping plus grand), G19 (lancer/donner à cheval), G31 (courrier → multijoueur), multijoueur (réponse attendue).
Questions posées (réponses données dans la conversation) : multijoueur, identifiants, garder l'artifact, gratuit PC éteint, sauvegarde par compte, joueurs ensemble sur la carte.
- G1 Vrais plongeons (tête et bras en avant) ; nager sous l'eau dans la piscine ; bras qui tournent dans le mauvais sens en nageant.
- G2 Toboggans : afficher les points gagnés dans la question.
- G3 Train : quai d'une gare posé sur les rails ; toit et poteaux des wagons en lévitation ; le train traverse les collines (tunnels ou déplacer les collines) ; « tchou tchou » aux arrivées/départs ; panneaux des gares recto verso ; occupations en attendant le train.
- G4 Panneaux de direction : boutiques, gares, verger, pré, etc.
- G5 Chemin au milieu du lac ; lac 4 fois plus grand ; barque : bras croisés, mauvais mouvement de rame.
- G6 Saute-mouton dans le pré (le personnage atterrit dans les moutons) ; porte du pré à ouvrir/fermer (animaux qui s'échappent = points perdus).
- G7 Tous les animaux du jeu comme compagnons, avec animations et évolutions (cheval, mouton, vache, lapin, cygne, canard…).
- G8 Étable où l'on entre ; traire seulement avec un seau acheté ; banc près de la vache, animation de traite ; seau de lait à stocker, donner, vendre (gens ou nouvelle fromagerie).
- G9 Sac avec places limitées : 5 au départ puis 10, 15, 20 (achat).
- G10 Son rigolo quand on cueille une amanite ; trompettes de la mort en groupes.
- G11 Tenue des gobelets et canettes pour boire.
- G12 Habitant aidé : il arrête de suivre après « Au revoir ».
- G13 Passage impossible entre le carrousel et le jeu de foot ; kiosque à churros qui dépasse du terrain ; grappin : on voit mal où l'on guide la pince ; musique de fête foraine ; fête plus grande, plus de stands, alignements soignés.
- G14 Sons : galop trop rapide (mobylette), pas de galop pendant les sauts, hennissements et souffles ; bruits de pas trop forts et incohérents.
- G15 CSO : carrière au moins 2 fois plus grande, obstacles encore plus espacés.
- G16 Habitants plus beaux, dans le style de Nova ; ils ne traversent plus clôtures, haies, poubelles.
- G17 Plan : position du cheval laissé ; orientation de la flèche du joueur fausse ; plan faux ; verger absent ; sous le titre « Clique sur la carte pour te téléporter (coût 5 points) ». Tâches : « Y aller » coûte 5 points (l'afficher).
- G18 Balançoires qui passent dans les murs ou les arbres ; maison près de la place avec balançoires et un objet jaune et bleu non identifié.
- G19 Cheval : ne pas marcher sur la piscine ; bloqué par barrières, pierres, bancs… sauf en sautant ; le joueur ne traverse pas le cheval ; à cheval on ne traverse pas les habitants ; siffler son cheval (Actions) ; lancer/donner des objets à cheval ; les chevaux n'ont pas de queue.
- G20 Poubelles mieux rangées (plusieurs au milieu des passages) ; enlever le distributeur de la place.
- G21 Cou de la biche mal raccordé au buste et à la tête.
- G22 Code triche : points illimités seulement, ne pas tout posséder.
- G23 Musique de danse : fichier de l'utilisatrice « chanson danse jeu.mp3 » (voir la réponse sur les droits et la solution « choisir ma musique » stockée sur l'appareil).
- G24 Fusion : pouvoir défusionner ; vraie transformation de style manga mi-humain mi-animal (oreilles, ailes, queue de renard ou de chien…), soignée comme Nova.
- G25 Citrouilles près du verger : collisions.
- G26 Réorganiser toute la ville, plus grande, chemins et allées soignés ; le train fait un circuit DANS la ville.
- G27 Roseraie plus grande avec un jeu de français.
- G28 Transats : tête et pieds inversés.
- G29 Arbres fruitiers partout en ville.
- G30 Marché + boutique fruits et légumes pour acheter et vendre (on ne vend plus de n'importe où) ; centre commercial (achats plus chers, ventes moins chères que dans les boutiques).
- G31 Boîtes aux lettres interactives : courrier envoyé depuis la poste au propriétaire de la maison (lié au multijoueur).
- G32 Course du soleil et de la lune, ombres qui suivent.
- G33 Animalerie : garder les panneaux, beaucoup plus grande, tous les animaux exposés en vrai.

## Liste H (4 déc., 20 h 07) — GitHub + Firebase : elle a déjà les comptes, on le fera ensemble plus tard
- H1 Grande écurie (barn) avec 20 chevaux dans des box ; chevaux ↔ licornes (évolution dans les deux sens).
- H2 Téléphone : bouton Saut ne marche pas au galop ni en marchant (marche à l'arrêt).
- H3 Téléphone paysage : le menu Actions déborde de l'écran.
- H4 « le personnage dans(e) un peu plus vite ».
- H5 Sac : stocker meubles, animaux, tout ; malles de rangement dans sa maison.
Fait v42 : H1 (barn 34×12, 20 box, 20 chevaux, licorne ↔ cheval 600 pts, saut ×1.35), H2 (saut en pointerdown + tolérance sol), H3 (menu Actions défilant, 3 colonnes en paysage), H4 (danse plus rapide BT .38 — interprété « danse »), H5 (bag2.js : onglets Récoltes/Meubles/Compagnons, meubles comptent dans le sac, Malle de rangement 90 pts, 40 places par malle).

## Liste I (4 déc., 20 h 29) + PLAN DE LA NUIT
Retours :
- I1 Pré aux moutons : pas d'animation quand on ouvre/ferme la barrière (PENG.gt, gare.js : vérifier que le groupe n'est pas fusionné/instancié, sinon reconstruire la barrière en vrais meshes qui pivotent).
- I2 BUG : on ne peut plus regarder autour avec « cliquer-glisser » (caméra drag, game.js cv pointerdown/move/up + PTRS/drag). Chercher ce qui a cassé (overlay plein écran invisible ? #roseQ/#lotUI/#chestBox ? setPointerCapture ? bouton saut pointerdown ?). PRIORITÉ 1.
- I3 Le menu du centre commercial ne se ferme pas (market.js openStall utilise #snkMenu ; vérifier #snkX + le listener en capture de market.js). PRIORITÉ 1.
- I4 Une seule GRANDE fête foraine : fusionner fête (fair.js, FAIRC) et Allée des jeux (fair2.js) en un seul grand champ de foire cohérent (clôture unique, allées alignées, tous les stands, grande roue, carrousel, chaises volantes, kiosques), plus de stands.
- I5 Quartier des Bâtisseurs : terrains de toutes les tailles (les actuels 15×14 = PETITS) → ajouter moyens et grands (et maisons constructibles plus grandes : 3 étages possibles si l'intérieur le permet).
- I6 Refaire entièrement la ville : plus de maisons, plus de boutiques, un GRAND centre commercial où l'on entre (intérieur avec plusieurs boutiques : vêtements, déco, alimentation, jouets…), améliorer tous les bâtiments (détails, façades, toits, portes, enseignes).
Éléments demandés plus tôt et pas (complètement) faits :
- G31 courrier entre joueurs → attend le multijoueur (GitHub + Firebase, à faire AVEC l'utilisatrice, ne pas commencer).
- Multijoueur : ne pas commencer.
- Lac : demandé ×4, fait ≈×2 (place) → à agrandir dans la refonte I6.
- G26 : refonte complète de la ville → I6.
- Bilan nuit 3 : mannequins 3D portant les tenues dans la boutique de mode (aujourd'hui des cadres), course de chevaux de bois (fête), port/plage, lampes allumées non sauvegardées, miroirs du coiffeur sans reflet, compagnons « classiques » peu animés dans les enclos de l'animalerie.
- H4 « personnage dans(e) plus vite » : interprété « danse » (BT .38) → à confirmer avec elle.
- Habitants style Nova : visibles à moins de 34 m seulement (silhouette simple au-delà) → OK, mais à garder en tête pour les performances.

### Organisation des sessions planifiées (nuit du 4 au 5 déc.)
Sessions automatiques (tâches planifiées) : 23 h 55, 1 h 30, 3 h 05, 4 h 40 (heure de Paris). Limite d'utilisation réinitialisée à 23 h 50.
RÈGLE DU VERROU (éviter deux sessions en même temps) : la ligne « VERROU » ci-dessous dit qui travaille. Au démarrage, relire TODO.md publié : si VERROU = « actif » et que l'heure indiquée a moins de 50 min → une autre session travaille : s'arrêter sans rien publier. Sinon écrire « VERROU : actif depuis HH:MM (heure de Paris) » et publier TODO.md tout de suite. Republier (jeu + TODO.md, VERROU mis à jour avec l'heure) au moins toutes les 30 min, même pour un petit avancement. À la fin (ou si la limite approche) : VERROU = « libre », bilan dans « Fait (nuit 5) ».
VERROU : actif depuis 00:47 (heure de Paris), session nuit 5 (démarrée 23:57)
Ordre de travail : I2 → I3 → I1 → I5 → I4 → I6 (par étapes, publier après chaque quartier) → bilan nuit 3 (mannequins, chevaux de bois, port/plage, lampes, miroirs, enclos) → améliorer tout (performances téléphone, finitions). Toujours tester (dev/run.py, aucune erreur, captures), ne jamais casser les sauvegardes (SV, localStorage 'nova-save-v1' ; ne jamais renuméroter FURN/PETS/OUT/HAIRS/ACC ; ajouter à la fin).
## Fait (nuit 5)
- v42 (0 h 05) : I2 caméra « cliquer-glisser » rendue robuste (impossible à reproduire en test souris/tactile ; corrigé les causes possibles : pointeurs fantômes dans PTRS vidés à chaque nouvel appui principal, déplacement/relâchement suivis sur window même quand le pointeur passe sur un bouton, blur = remise à zéro ; conteneurs .acts/.stack/.zoomB en pointer-events:none pour qu'on puisse commencer à glisser entre les boutons). → à confirmer par l'utilisatrice.
- I3 menu du centre commercial : la liste dépassait l'écran et le bouton « Fermer » était hors de l'écran → fenêtre limitée à la hauteur de l'écran, liste défilante, « Fermer » toujours visible, fermeture aussi en touchant le fond ou avec Échap.
- I1 barrière du pré : le portail était fusionné avec le décor (mergeCells) → GR.dyn.add(gt), il pivote maintenant (vérifié par captures) ; ajout d'une écharpe en diagonale.
- v43 (0 h 10) : I5 Quartier des Bâtisseurs : 18 terrains (les 10 petits n°1-10 inchangés pour les sauvegardes + 4 terrains moyens 22×20 au nord, 900 pts, + 4 grands terrains 28×24 au sud, 1400 pts ; rue prolongée z -130→120, lampadaires, panneaux « Terrains moyens ↑ / Grands terrains ↓ », plan mis à jour). Constructeur : tailles « Très grande » 14×10 et « Manoir » 18×12, « 3 étages » (taille Grande minimum, terrains moyens/grands), « 4 pièces » ; chaque classe de terrain limite les choix (LOTCL, lotFix). Intérieurs à 3 niveaux : housing.js généralisé (R.L[k], R.sts = escaliers par niveau, 2e escalier du côté opposé, heightAt/curLv/housingTick/collide multi-niveaux) — testé : montée 0→1→2 (y = 3,2 puis 6,4). Noms de quartier ajoutés : Quartier des Bâtisseurs, Grand camping des Pins, Marché, Centre commercial.
- v44 (0 h 16) : I4 UNE seule grande fête foraine (fair3.js, chargé après fair2.js) : l'ancienne clôture ronde est supprimée, une seule clôture (polygone BIGF.poly, x 20,8→63, z 20,5→103,5) entoure la fête ronde ET l'Allée des jeux, sol de sable commun, 2 entrées (grande arche au sud-ouest + « Entrée nord » face à l'accrobranche), allée centrale pavée entre la grande roue et l'Allée des jeux (lampadaires, fanions, bancs). Nouveau : autos tamponneuses (piste couverte, 6 voitures qui se cognent, « Autos tamponneuses (10 pts) » = tour de 30 s assise dans la voiture rouge), **course de chevaux de bois** (4 couloirs, ton cheval rouge avance à chaque bonne réponse, 14 questions 5e QCOURSE, +40 si tu gagnes, +5 sinon), 2 kiosques (Crêpes & gaufres, Pommes d'amour + barbe à papa) avec 3 nouvelles friandises (SNACKS crepe/gaufre/pomme). Nom de quartier « Fête foraine » dans tout le polygone (inBigFair), plan mis à jour.
- v45 (00 h 24) : I6 refonte, étape 1 = nouveau **Quartier des Galeries** au sud des rails (galeries.js, chargé après market.js) : passage à niveau (planches + barrières) depuis le marché, chemin depuis la gare, arche « Quartier des Galeries », **rue des Galeries** (z -139) et **rue des Tilleuls** (z -182) reliées par 2 rues (x ±32), place avec fontaine, bancs, jardinières, lampadaires, arbres. **Grand centre commercial « Les Galeries »** (44×24 m, façade vitrée, enseigne, auvent, drapeaux) où l'on ENTRE (intérieur 40×24, H 4,6 ; maison id 70, type shop_mall, SPOTS.mall) : Mode & Accessoires (cadres de toutes les tenues du personnage + accessoires, mannequins), Le Coffre à jouets (cadres des objets « Jeux », ours géant, ballons), Déco & Maison (cadres + vrais meubles exposés), Épicerie fine (rayons, cageots, caisse → acheter/vendre comme la supérette), Café des Galeries (comptoir, 3 tables où s'asseoir, menu), fontaine (vœu 1 pt, 20 % de chance +8), bancs, accueil, photomaton. Rue des Galeries : 8 boutiques (Librairie → « Lire un livre », Pâtisserie, Coffre à jouets, Fleuriste → graines, Glacier, Papeterie → dictée éclair +6, Chaussures & Chapeaux → accessoires, Salon de thé). Rue des Tilleuls : **12 nouvelles maisons à acheter**, chacune son propre type (gal0…gal11, 950 à 2700 pts, plans copiés des modèles maison/chalet/colombage/grande/villa avec couleurs propres), potager et boîte aux lettres. L'ancien « Centre commercial » du marché devient « Supérette du marché ». Noms de lieux : Quartier des Galeries, Place des Galeries, Rue des Tilleuls.
- v46 (00 h 32) : **Plage du Grand Lac + port** (plage.js, après galeries.js ; « port/plage » du bilan et « lac plus grand ») à l'est, au-delà des rails des écuries (passage à niveau z=-30 depuis la Halte des Écuries) : grand lac jusqu'à l'horizon (eau animée, écume, collines = îles), plage de sable de 224 m, promenade en planches + lampadaires, 9 cabines de plage rayées, poste de secours, filet de volley, 11 parasols + serviettes (« S'allonger sur la serviette »), « Construire un château de sable » (4 questions = 4 tours, +5 chacune), kiosque « Glaces de la plage », ponton du port praticable (37 m) avec garde-corps, 5 voiliers qui tanguent, phare rayé avec faisceau tournant la nuit, mouettes, « Pêcher (question) » au bout du ponton (+6/+12, poisson ou grosse truite dans le sac, vendables). On peut entrer dans l'eau jusqu'aux genoux. Plan : plage, lac, ponton ; destinations Galeries, Tilleuls, Plage, Port, autos tamponneuses, grands terrains ; noms de rues autour de la place corrigés (Rue du Nord/Sud/Marché/Ouest au lieu de « Bois du village »).
- v47 (00 h 34) : bilan nuit 3 : lampes allumées/éteintes **sauvegardées** (champ off dans SV.houses, rétabli à l'entrée) ; **vrais reflets dans les 3 miroirs du coiffeur** (nuit5.js, nouveau fichier chargé en dernier : réflexion plane rendue dans une texture 512², 30 fois/s, seulement dans le salon).
- v48 (00 h 42) : **performances** (mesuré avec R.info.render.calls, caméra sur la place regardant au nord) : 1893 → 1227 appels de dessin. nuit5.js au chargement : lateMerge (camping des Pins fusionné, 192 → 52), mergeEdges (contours noirs des anciens terrains regroupés par cases de 80 m), mergeLoose (les ~400 boîtes posées directement dans la scène — surtout l'accrobranche — regroupées par case et fusionnées, objets animés détectés et laissés à part) ; autos tamponneuses et course de chevaux : seules les voitures/chevaux restent dynamiques, le reste est fusionné. Vérifié : accrobranche jouable, aucune erreur. Ailleurs : Galeries 400, Tilleuls 390, fête 534, Bâtisseurs 373. Reste lourd : ~1 M triangles partout (arbres instanciés non coupés hors champ ?), à étudier.
- v49 (00 h 43) : les grands maillages instanciés (arbres, clôtures, lampadaires, fleurs… 838 000 triangles toujours dessinés) sont découpés en morceaux de 60 m que la caméra peut ignorer (chunkInstances, nuit5.js) : triangles dessinés place 1,25 M → 0,71 M, Galeries 1,05 M → 0,30 M, Bâtisseurs 0,98 M → 0,25 M.
- v50 (00 h 45) : **Halte des Galeries** (7e arrêt du train, près du passage à niveau : le train dessert le nouveau quartier) ; bâtiments : plaque de numéro émaillée bleue à côté de chaque porte (texture commune 1-64), gouttières sous les toits à pignon, œil-de-bœuf sur les pignons des maisons à étage, fumée qui sort des cheminées (seulement près de la caméra).
- v51 (00 h 47) : **vrais mannequins 3D** (bilan nuit 3) dans la boutique Mode & Accessoires des Galeries : 4 copies du personnage actuel (snapNpc de npc2.js) qui portent 4 tenues de la boutique (d'abord celles du personnage, puis les incroyables), visage effacé comme un vrai mannequin, sur socle, étiquette au nom de la tenue, « Essayer · … » devant chacun ; refaits à chaque visite (changent avec le personnage).
