# Nova — ce qui reste à faire

(Cocher ou retirer une ligne quand c'est fait, et noter le détail dans HISTORIQUE.md. Travailler dans l'ordre des sections, bugs d'abord.)

## À confirmer par l'utilisatrice
- [ ] Caméra « cliquer-glisser » : corrigée à l'aveugle pendant la nuit 5 (non reproduite en test) → marche-t-elle chez elle ?
- [ ] Bouton Saut sur téléphone au galop et en marchant (corrigé le 4 déc., à confirmer).
- [ ] « Le personnage dans(e) plus vite » : on a accéléré la DANSE ; voulait-elle dire « court plus vite » ?

## Reste du plan des nuits (sessions 2 à 4 de la nuit 5 non faites, faute de crédit)
- [ ] Refonte de la ville (suite de I6) : plus de maisons et de boutiques dans le centre, améliorer tous les anciens bâtiments (façades, toits, portes, enseignes). Déjà faits (voir HISTORIQUE.md, « Fait (nuit 5) ») : Quartier des Galeries + centre commercial où l'on entre, plage et port, une seule grande fête foraine, terrains de toutes tailles.
- [ ] Amélioration générale : performances téléphone, finitions. (Mesuré le 8 déc. : quand on regarde la ville depuis le nord, environ 4 600 dessins ; il faudrait cacher les objets lointains.)
  - Fait le 9 déc. (v71) : mode « Graphismes rapide » automatique sur téléphone (vue limitée à 170 m, résolution 1 adaptative, têtes allégées, grands maillages recoupés en carrés de 50 m). Reste possible : alléger les contours (« ol ») et les arbres lointains si ça rame encore.
  - Fait le 9 déc. (v90) : mode « Équilibré » par défaut sur téléphone (bords lisses, image plus fine, vue 300 m avec brume, petits objets et contours lointains cachés). Pistes si besoin : versions simplifiées des arbres/habitants lointains, ombres en taches.
  - Fait le 9 déc. (v93) : le vrai frein était le nombre de dessins (processeur), pas la résolution. Ombres « taches » sur téléphone, petits objets répétés cachés au loin (~1 000 → ~480 dessins sur la place), démarrage plus rapide (mergeStatic, fitFont) + écran de chargement.
  - Pistes suivantes si ça rame encore : alléger Nova (~200 dessins à elle seule avec ses contours), regrouper les morceaux d'objets répétés par matériau (attention mémoire), construire le camping seulement quand on s'approche (peu utile : il se construit en < 50 ms ; ce qui coûte dans camping.js est `mergeCells` + la forêt). Fait (v94) : animaux du zoo construits à l'approche.
- [ ] À confirmer : sur le téléphone A14, la v94 démarre-t-elle plus vite et est-elle fluide ? Le zoo saccade-t-il quand on arrive (animaux construits à ce moment-là) ?

## Liste J (8 déc., 18 h 39) — bugs
- [x] J1 à J13 corrigés le 8 déc. (v52, détail dans HISTORIQUE.md).

## Liste K (8 déc.) — demandes faites le 8 déc. (v53)
- [x] Vrai parc animalier en plein air (zoo au nord), plage sur tout le côté est, naviguer avec les voiliers, nager dans la mer, sauter les obstacles à cheval (= J16). À faire valider par l'utilisatrice.

- [x] Animalerie fermée : tous les compagnons au Parc animalier (Village des compagnons), animaux du zoo plus beaux et tous adoptables (v54). À faire valider par l'utilisatrice.
- [x] Un seul « Village des compagnons » (entrée/sortie par la boutique, enclos arrondis avec relief), animaux refaits, évolutions élémentaires (v55). À faire valider par l'utilisatrice.

## Liste J — nouveautés
- [x] J14 (v114) Lumières de la maison : en sortant avec une lumière allumée → popup « Ton père est électricien ? » + perte de points ; éteindre rapporte des points ; allumer/éteindre 5 fois d'affilée grille l'ampoule (contre les points faciles) ; ampoules à acheter en boutique. Fait : menu Actions dans ses maisons achetées, pièce sombre lumière éteinte, -10 pts en sortant allumé, +3 pts en éteignant (si allumée depuis 30 s), 5 clics très vite = ampoule grillée, ampoule 15 pts à la caisse Déco & Maison des Galeries. À faire valider.
- [x] J15 (v121) Licorne ailée « Arc-en-ciel » au Pré de la licorne (à l'est de l'écurie, 1 500 pts) : on vole en sautant en l'air ; jeu « Les anneaux du ciel » (bouton Actions en vol, 3 anneaux de couleur, 20 à 40 pts, dans `BONUSJ`). À faire valider.
- [x] J17 (v121) Sac → onglet « Vêtements » : tenues, coiffures, accessoires qu'on a, avec Mettre / Enlever (ne prennent pas de place). À faire valider.
- [x] J18 (v114) Voler avec jetpack, ailes, animal volant : porter « Petites ailes » ou « Jetpack fusée » (Garde-robe → Accessoires, dos), ou avoir un compagnon qui vole → saute puis ressaute en l'air pour monter (flammes du jetpack). À faire valider.
- [x] J19 (v111) Ponts du lac plus hauts : on doit pouvoir passer dessous en barque. À faire valider.
- [x] J20 (v121) 5 habitants qui travaillent (Claire trait la vache à l'étable, Hugo brosse les chevaux à l'écurie, Margot la fromagère et Léa la marchande au marché, Tom le forain à la fête) + 4 promeneurs ; « Aider » = une question de français (+12 pts et un objet : seau de lait, fromage, pommes ; 5 fois par jour chacun). À faire valider.
- [x] J21 (v114) Crottins de cheval de temps en temps ; sur une route ou un chemin, perte de points si on ne les ramasse pas et ne les met pas au compost (bac à compost dans le jardin partagé). Fait : le cheval qu'on monte en fait un toutes les 1 à 2 min ; sur une rue/un chemin, -5 pts s'il n'est pas ramassé en 1 min 30 ; « Ramasser » → sac ; bac « Compost » au jardin partagé : +4 pts par crottin. À faire valider.
- [x] J22 (v111 + v114) Choisir le nom de son personnage, de son cheval, de son compagnon : cheval acheté → Actions « Donner un nom à … » ; compagnon → Garde-robe → Compagnon « Donner un nom ». Bouton « Reprendre » le nom d'origine. À faire valider.
- [x] J23 (v121) Travaux de la maison → « ✏️ Dessiner le plan » : on dessine les murs au doigt, les portes, l'escalier, la couleur, étage par étage (Gomme, Annuler, Tout effacer, Valider). Les maisons toutes faites restent. À faire valider.
- [x] J24 (v121) 3 résidences (les Lilas et les Tilleuls près de la place, les Glycines vers le Quartier des Bâtisseurs) de 3 étages, 2 appartements par palier, 250 pts : hall avec la liste des appartements (Visiter / Acheter / Entrer). À faire valider.
- [x] J25 (v106, validé le 9 déc.) Toutes les 24 h : bonus points ×2 sur UN jeu de français (tous les jeux existants et futurs), qui change chaque jour, avec une annonce pour que le joueur le sache.
- [x] J26 (v121) Fusion : mains et pieds en pattes de fourrure (coussinets, doigts), touffes aux poignets, chevilles, cou et joues, museau et moustaches (ou bec), cheveux et yeux de la couleur du compagnon. À faire valider.
- [x] J27 (v104) Verger : si on vide tous les fruits d'un coup sans en laisser aux autres → perte de points.
- [x] J28 Compagnons : ajouter les papillons (v61, = L6). À faire valider par l'utilisatrice.

## Liste L (9 déc.) — nouvelles demandes (L1, L2, L5, L6, L9 à L12 faits le 9 déc. en v61 ; L3, L4, L7, L8 faits en v67 : tout est à faire valider)
- [x] L1 Plan : mieux indiquer où le joueur a laissé son cheval.
- [x] L2 Fête foraine : regrouper « fête foraine » et « allée des jeux » en UNE seule fête foraine (même musique partout).
- [x] L3 Autos tamponneuses : on peut vraiment conduire ; piste au moins 5 fois plus grande ; chocs et rebonds comme en vrai ; vibrations du téléphone à chaque choc ; un jeu de français pour jouer.
- [x] L4 Stand de tir à l'arc : on tire vraiment à l'arc sur les réponses du jeu de français.
- [x] L5 La gare près du pré aux moutons est posée sur les rails : la déplacer.
- [x] L6 Compagnons : ajouter les papillons (= J28).
- [x] L7 Pré aux moutons et aux vaches 3 fois plus grand, avec le jeu du saute-mouton dedans, et une étable plus grande.
- [x] L8 Tout ce qu'on mange ou boit a un effet (marcher plus vite, sauter plus haut, voler, péter…) ; l'effet est toujours écrit sous le produit, partout où il est vendu.
- [x] L9 Poubelles dans le centre commercial Les Galeries.
- [x] L10 Un exercice de français pour pouvoir plonger (qui rapporte des points).
- [x] L11 Vérifier que TOUS les exercices de français rapportent des points (et corriger ceux qui n'en donnent pas).
- [x] L12 Il y a deux campings : les regrouper en un seul.

## Liste M (9 déc., faite en v72 : à faire valider)
- [x] M1 La gare devant le pré aux moutons était encore sur les rails (la ligne faisait un petit ventre sur le quai) : ligne bien droite le long du quai.
- [x] M2 Bouton « Macarena » renommé « Danse » (seulement le nom).
- [x] M3 Maison avec toboggan et balançoire (l'école, près de la place) : la poubelle du trottoir était dans la haie → poubelles des trottoirs plus près de la bordure.
- [x] M4 Chemin gare → Galeries refait : part de la gare, longe le pré, traverse les rails sur un passage en planches, plus d'arbres dessus.
- [x] M5 Chemin du marché refait : arrive tout droit sous l'arche d'entrée, déplacée au nord du marché.

## Liste N (9 déc., faite en v80 : à faire valider)
- [x] N1 Chemins : l'allée du tour du lac était invisible (surface à l'envers) → refaite en dalles ; raccords propres (plus de gravier ni de bordures blanches par-dessus les dalles, plus de lampadaires au milieu des chemins) ; roseraie : les 3 arches enjambent le chemin du jeu des roses, panneau sur le côté ; chemin de la plage relié à l'allée des écuries et au coin pique-nique du lac (il commençait dans l'herbe, un arbre dessus) ; chemin des Galeries relié au marché ; allée de la halte de l'écurie reliée à l'allée du kiosque ; vieux raccord en biais retiré.
- [ ] N1 bis : si d'autres chemins semblent encore mal faits, noter OÙ (nom du lieu affiché en haut à gauche) pour les reprendre.
- [x] N2 Travaux dans les maisons achetées (menu Actions → « Travaux de la maison ») : construire un mur (avec une porte), enlever un mur, ajouter/enlever une porte, déplacer l'escalier, couleur des murs, tout remettre comme avant.
- [x] N3 Bouton « Faire évoluer le compagnon » dans le menu Actions (partout).
- [x] N4 Bug : entrer dans un bâtiment à cheval → on descend tout seul, le cheval attend dehors (avant : on restait bloqué en selle).
- [x] N5 Géant / tout petit : plus de compte à rebours, bouton « Taille normale » pour revenir.

## Liste O (9 déc.) — O1, O2, O4, O7, O14 faits en v82 (à faire valider)
- [x] O1 Ce qu'on mange/boit et qui donne des paillettes : au moins 10 fois plus de paillettes.
- [x] O2 Ce qui rend géant : au moins 5 fois plus grand.
- [x] O3 (v121) Stand « Autos tamponneuses (libre) » : conduire sans jeu de français ; les copains en ligne sont dans les autres autos. À faire valider (à 2 appareils).
- [x] O4 Plan : se téléporter en cliquant n'importe où, pas seulement sur un nom d'endroit.
- [x] O5 (v114) Voilier : bouton « Jeu des bouées » en naviguant : 3 bouées devant le bateau, aller sur la bonne réponse (20 à 40 pts), 3 vies, 8 questions ; dans `BONUSJ`. À faire valider.
- [x] O6 (v104) Étable : les murs gênent la vue.
- [x] O7 Si le train nous passe au travers : -5 points.
- [x] O8 (v104) Garde-robe → Compagnons : images mal faites (du bleu sur beaucoup d'entre elles, on voit mal les animaux).
- [x] O9 (v106, validé le 9 déc.) Faire éclater des bulles de savon (transparentes, reflets arc-en-ciel).
- [x] O10 (v121) Voilier → bouton « 🏁 Course » : 5 bouées puis l'arrivée, contre 4 habitants en voilier et les copains en ligne (ils reçoivent une invitation) ; 60 / 40 / 25 / 10 pts selon la place. À faire valider.
- [x] O11 (v104) Naviguer sur toute la surface de la mer ; si c'est la limite de la carte, mettre des bouées de limite.
- [x] O12 (v104) À cheval dans les écuries : les murs gênent la vue.
- [x] O13 (v111) Le joueur peut changer le nom de son personnage (Garde-robe → Personnage → « Nom de ton personnage ») (= J22 en partie, reste cheval et compagnon). À faire valider.
- [x] O14 Petit message en haut quand un joueur se connecte / se déconnecte.
- [x] O15 Stand de churros et chamboule-tout l'un sur l'autre : les séparer (v89).
- [x] O16 (v121) À la fin de chaque jeu de stand : podium des 3 meilleurs joueurs (en ligne) et ton record ; près d'un stand : bouton « 🏆 Classement ». À faire valider.

## Liste P (9 déc.) — faite en v89 (avec O15) : à faire valider
- [x] P1 Enlever le panneau « le camping a déménagé » et les autres panneaux de déménagement (le jeu n'a pas encore été partagé) : camping et animalerie retirés.
- [x] P2 Croisement des chemins du verger et du tir à l'arc mal fait : vrai carrefour.
- [x] P3 Quand on a mangé/bu un produit « saute plus haut » (ou « fait voler »), on peut passer par-dessus les obstacles bas (barrières, bancs…).
- [x] P4 Un peu de tous les animaux du jeu en liberté partout, à apprivoiser en leur donnant à manger (3 repas = moitié du prix d'adoption).

## Liste Q (9 déc.) — faite en v100 : à faire valider
- [x] Q1 Ce qu'on achète à la crêperie (ou ailleurs) va dans le sac ; dans le sac, « Manger / Boire » joue l'animation.
- [x] Q2 Chemin devant la carrière de CSO mal fait.
- [x] Q3 Chemin de la gare « Halte des écuries » mal fait.
- [x] Q4 Effet « devenir petit » : rendre encore plus petit, et croiser des fourmis géantes.
- [x] Q5 Plan : écrire « Maison de … » si la maison appartient à quelqu'un.

## Liste R (9 déc.) — R2, R3, R4 faits en v106 (avec J25 et O9) : **tout validé par l'utilisatrice le 9 déc.** (reste R1 à décider)
- [x] R1 Changer l'adresse « https://adriankell4-bit.github.io/nova/ » : compte GitHub renommé « projet404 » et projet renommé « village-nova » (9 déc.) → **https://projet404.github.io/village-nova/**. Domaine projet404.github.io autorisé dans Firebase (fait le 9 déc.). Les parties sans compte de l'ancienne adresse sont perdues (les comptes en ligne sont gardés).
- [x] R2 Option pour couper la musique du jeu et/ou les effets sonores.
- [x] R3 Tir à l'arc : les réponses sont inversées entre les bulles de couleur du haut et les panneaux des réponses (trompeur) ; vérifier que ça n'arrive pas ailleurs dans le jeu. Vérifié : seul le tir à l'arc était inversé ; le chamboule-tout avait des boîtes de couleurs différentes des bulles (corrigé).
- [x] R4 Quand on quitte le jeu et qu'on revient, on réapparaît sur la place : revenir là où on était, avec le sac comme il était, la taille, etc.

## Liste S (9 déc.) — S2, S3, S4, S7, S9 faits en v109 ; S2, S4, S7, S9 validés le 9 déc. ; sol unique et chemin corrigés en v110 ; S1, S6, S8, S11 faits en v111 (à faire valider)
- [x] S1 (v111) Déplacer le stand « Roue des homophones » (violet, Allée des jeux) pour le mettre devant l'accès aux autos tamponneuses sans gêner le passage : il est maintenant juste à droite de l'allée pavée qui mène à la porte nord (il était posé au milieu du passage). Vérifié : il rapporte toujours 5 points (questions en fenêtre, comptées dans `BONUSJ` « Questions surprises »).
- [x] S2 (v109) Stand de lancer d'anneaux posé sur un chemin, et ce chemin ne va pas jusqu'au bout : stand décalé à côté, l'allée centrale va jusqu'à l'Allée des jeux.
- [x] S3 (v109, repris en v110) Chemin du côté du panneau « Fête foraine – entrée nord » mal fait. v110 : le chemin s'arrête à la porte, il n'entre plus dans la fête.
- [x] S4 (v109) Enlever le panneau « Fête foraine – jeux » près de la porte d'entrée nord ; garder le panneau « Fête foraine – entrée nord ».
- [ ] S5 (pas reproduit le 9 déc. sur ordinateur, même en mode Équilibré : sans doute la carte graphique du téléphone ; à regarder avec elle : est-ce aussi noir dans les boutiques Mode/Coiffeur ? dans ses maisons ? de jour comme de nuit ?) **Bug sur téléphone seulement** : en entrant dans le centre commercial « Les Galeries », beaucoup d'éléments, dont le sol, deviennent noirs ; pareil en ressortant.
- [x] S6 (v111) Quand le personnage pète, il pète des bulles de savon transparentes arc-en-ciel (derrière lui). Aussi en géant(e) : bulles géantes. On les éclate pareil (5 points par bulle).
- [x] S7 (v109) Action « Faire des bulles » : chaque bulle éclatée rapporte 5 points.
- [x] S8 (v111) Un comptoir « Caisse » dans chaque boutique du centre commercial (Mode & Accessoires, Coffre à jouets, Déco & Maison ; l'épicerie et le café avaient déjà le leur) pour ouvrir le menu complet de la boutique.
- [x] S9 (v109) En géant(e), les bulles ne se voient pas et éclatent tout de suite (on l'entend au son) : sans doute nées dans la tête du personnage. Corriger, et faire des bulles géantes quand on est géant(e).
- [x] S10 (v110) La fête foraine et l'Allée des jeux n'ont plus qu'un seul sol (les deux sols se mélangeaient et cachaient les pavés de l'allée centrale).
- [x] S11 (ajouté le 9 déc., fait en v111) La route pavée qui mène aux autos tamponneuses était en partie cachée dans la fête foraine (par le stand « Roue des homophones », posé devant la porte nord, et les pavés s'arrêtaient au milieu de la fête) : stand déplacé (S1), pavés prolongés de l'Allée des jeux jusqu'à la porte nord puis jusqu'au bord de la piste. À faire valider.

 (avec l'utilisatrice, pas à pas)
- [ ] Multijoueur (Firebase, gratuit) — **code fait (v69)**, reste à faire avec l'utilisatrice (voir FIREBASE_GUIDE.md) :
  - [x] Projet Firebase « nova-jeu » créé et configuré (9 déc. : connexion e-mail/mot de passe, Realtime Database en Belgique + règles, appli web « nova », domaine adriankell4-bit.github.io autorisé, puis projet404.github.io le 9 déc.), configuration dans `FIREBASE_CONFIG` (compte.js), v70 publiée.
  - [ ] Elle crée son compte en premier et devient « l'adulte responsable » (étape 6), puis test à 2 appareils (téléphone + ordinateur).
  - [x] Comptes pseudo + mot de passe, mot de passe oublié (réinitialisation par l'adulte, partie gardée), changer de mot de passe, plusieurs comptes sur un appareil, jouer sans compte.
  - [x] Sauvegarde en ligne par compte + 7 copies de secours (une par jour), protection contre les vieilles versions et contre 2 appareils en même temps.
  - [x] Joueurs visibles (tenue, coiffure, accessoires, nom au-dessus de la tête), coucou/danse visibles, phrases toutes faites en bulles, « Rejoindre » un joueur.
  - [x] Échanges et cadeaux : objets du sac, meubles, points ; donner rapporte 10 points (3 fois par jour) (= J29 en partie).
  - [x] (v121) Voir les copains sur le plan (👫), cheval sous un joueur à cheval, voilier et auto tamponneuse des copains, échanger vêtements/coiffures/accessoires/compagnons.
  - [ ] Plus tard : chat libre (à décider avec l'utilisatrice : pour l'instant phrases toutes faites seulement, plus sûr pour des enfants), jeux de français à plusieurs.
- [x] Courrier entre joueurs (v121) : menu Actions → « 📬 Courrier » : lettres de 1 à 3 phrases toutes faites, Répondre / Jeter ; 15 lettres par jour, +5 pts pour 3 lettres envoyées par jour. À faire valider.
- [ ] **À faire par l'utilisatrice** : recoller les règles `firebase-regles.json` dans la console Firebase (Realtime Database → Règles → Publier), sinon le courrier, la course en ligne et les classements ne marchent pas.
- [x] J29 Donner ou échanger tout avec les autres joueurs : objets du sac, meubles et points (v69) ; vêtements, coiffures, accessoires, compagnons (v121). À faire valider.

## Petites choses
