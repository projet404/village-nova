# Archives de A_FAIRE.md (ne pas lire en début de session)

Copie complète de A_FAIRE.md au 10 déc. (v142), avant son allègement : toutes les listes (J à AB) avec le détail de ce qui a été fait et validé. Le détail technique est aussi dans HISTORIQUE.md.

---

# Nova — ce qui reste à faire

(Cocher ou retirer une ligne quand c'est fait, et noter le détail dans HISTORIQUE.md. Travailler dans l'ordre des sections, bugs d'abord.)

## À confirmer par l'utilisatrice
- [x] Caméra « cliquer-glisser » : **validée le 9 déc.**
- [x] Bouton Saut sur téléphone au galop et en marchant : **validé le 9 déc.**
- [x] « Le personnage dans(e) plus vite » : c'était bien la DANSE, **validé le 9 déc.**

## Reste du plan des nuits (sessions 2 à 4 de la nuit 5 non faites, faute de crédit)
- [ ] Refonte de la ville (suite de I6) : plus de maisons et de boutiques dans le centre, améliorer tous les anciens bâtiments (façades, toits, portes, enseignes). Déjà faits (voir HISTORIQUE.md, « Fait (nuit 5) ») : Quartier des Galeries + centre commercial où l'on entre, plage et port, une seule grande fête foraine, terrains de toutes tailles.
- [ ] Amélioration générale : performances téléphone, finitions. (Mesuré le 8 déc. : quand on regarde la ville depuis le nord, environ 4 600 dessins ; il faudrait cacher les objets lointains.)
  - Fait le 9 déc. (v71) : mode « Graphismes rapide » automatique sur téléphone (vue limitée à 170 m, résolution 1 adaptative, têtes allégées, grands maillages recoupés en carrés de 50 m). Reste possible : alléger les contours (« ol ») et les arbres lointains si ça rame encore.
  - Fait le 9 déc. (v90) : mode « Équilibré » par défaut sur téléphone (bords lisses, image plus fine, vue 300 m avec brume, petits objets et contours lointains cachés). Pistes si besoin : versions simplifiées des arbres/habitants lointains, ombres en taches.
  - Fait le 9 déc. (v93) : le vrai frein était le nombre de dessins (processeur), pas la résolution. Ombres « taches » sur téléphone, petits objets répétés cachés au loin (~1 000 → ~480 dessins sur la place), démarrage plus rapide (mergeStatic, fitFont) + écran de chargement.
  - Fait le 10 déc. (v134) : **lags et écran noir sur téléphone** (mémoire graphique pleine). A objets retirés vraiment effacés de la mémoire (étiquettes des jeux de mots, mannequins, vignettes, tenues/coiffures changées, copains en ligne) ; B visages des habitants/compagnons en 512 sur téléphone ; C vignettes gardées dans l'appareil, une à la fois sur téléphone ; D si les images sont perdues : message puis rechargement automatique ; E grandes pancartes allégées sur téléphone ; F petits objets lointains cachés un peu plus tôt sur téléphone. Ordinateur inchangé.
- [ ] **À faire valider sur le téléphone (v134)** : démarrage plus fluide ? plus d'écran noir après une longue partie ?
  - Pistes suivantes si ça rame encore : alléger Nova (~200 dessins à elle seule avec ses contours), regrouper les morceaux d'objets répétés par matériau (attention mémoire), construire le camping seulement quand on s'approche (peu utile : il se construit en < 50 ms ; ce qui coûte dans camping.js est `mergeCells` + la forêt). Fait (v94) : animaux du zoo construits à l'approche.
- [x] **Validé le 9 déc.** (démarrage rapide et fluide, zoo sans saccade) : sur le téléphone A14, la v94 démarre-t-elle plus vite et est-elle fluide ? Le zoo saccade-t-il quand on arrive (animaux construits à ce moment-là) ?

## Liste T (9 déc.) — retours de la vérification (à faire)
- [x] T1 (v128, fait : deux départs séparés de chaque côté de la porte nord, panneau vert « 🚗 Conduite libre » et panneau bleu « 📚 Jeu de français », rond de couleur au sol ; le bouton dit « Jouer · 📚 Autos tamponneuses + jeu de français » ou « 🚗 … libres ») À faire valider. Autos tamponneuses : des panneaux clairs et bien distincts pour « Autos tamponneuses libre » et « Autos tamponneuses jeu de français » (remarque notée « O6 », elle concerne les autos, O3).
- [x] T2 (v128, fait : en vol, la caméra suit toute la hauteur) À faire valider. Quand on vole (licorne, ailes, jetpack, compagnon), la caméra doit suivre aussi vers le haut et vers le bas.
- [x] T3 (v128, corrigé : la licorne était « figée » avec le décor du pré au démarrage, une optimisation ; en vol seuls la selle et une aile la suivaient) À faire valider. J15 Licorne ailée : quand on la monte, elle apparaît incomplète et noire.
- [x] T4 (v128, fait : salle d'attente avec bouton « ✅ Prêt », liste des joueurs ✅/⏳, départ quand TOUS sont prêts ; chaque joueur a sa place sur la ligne de départ ; les voiliers des habitants ont un équipage) À faire valider (à 2 appareils). O10 Course de voiliers : ne démarre que quand chaque joueur a cliqué « Prêt » ; les joueurs se superposent sur le même voilier → un voilier par joueur ; pas de voilier vide.
- [x] T5 (v128, fait : on nourrit avec ce qu'on a dans le sac — baies, fruits, légumes, poisson, goûters — gratuitement, sinon avec des points comme avant ; un buisson de baies à côté de chaque animal sauvage : « 🫐 Cueillir des baies », 2 baies, repousse en 1 min) À faire valider. P4 Animaux en liberté : ça marche, mais il faut aller chercher de la nourriture ou en avoir dans le sac (à préciser avec elle : nourriture plus facile à trouver près des animaux ?).
- [x] T6 (v124, fait : plus de minuterie, on revient avec le bouton « Défusionner ») Fusion avec le compagnon : plus de limite de temps, on revient seulement avec un bouton.
- [x] T7 (v128, fait : tout petit, près d'une fourmi géante → « 🐜 Monter sur la fourmi », on la dirige au joystick, Saut ou « Descendre de la fourmi » pour descendre) À faire valider. Q4 (tout petit) : pouvoir monter sur une fourmi géante comme on monte à cheval.
- [x] T8 (v128, fait : bouton « 👫 Interagir » au-dessus d'« Actions » : « 🔁 Échanger avec … » pour chaque joueur connecté, et « 💬 Discuter » ; l'onglet « Dire » s'appelle « Discuter ») À faire valider. Multijoueur : un bouton « Interagir » au-dessus de « Actions », avec dedans « Échanger avec … » et « Discuter » (à la place de « Dire »).
- [x] T9 (v128, fait : quand un menu est ouvert, il passe devant tout, les boutons bleus qui le recouvraient se cachent, et il se place au-dessus d'« Interagir »/« Actions ») À faire valider. Le menu est parfois un peu caché par les boutons (sur ordinateur et sur téléphone).
- [x] T10 (v123, fait : phrase ajoutée à l’inscription) O13 Nom du personnage : elle n'a pas trouvé où le changer ; pour l'instant le nom dans le jeu est le pseudo de l'inscription. À l'inscription, écrire : « Le nom que tu entres sera ton nom dans le jeu. »
- [x] (v129, 9 déc.) Retours sur la v128 : course de voiliers seulement entre joueurs qui la rejoignent (2 ou plus, les autres font autre chose), plus de voiliers d'habitants ; Nova bien assise sur la fourmi ; tête de la licorne calme en vol ; 2 autres licornes vivent toujours au pré ; animaux sauvages : jamais payés avec des points (il faut à manger dans le sac). À faire valider.
- [x] (v130, 9 déc.) Bug : tous les habitants avaient des ailes de papillon (ils étaient copiés sur Nova alors qu'elle était en fusion) → corrigé. Course de voiliers : une fois au moins 2 joueurs prêts, on attend encore 15 s pour que d'autres rejoignent (à 2 ou plus) ; l'invitation reste valable tant que la course n'est pas partie, même en montant en voilier plus tard. À faire valider.
- [ ] Pas encore vérifié : J21 (crottins et compost) : pas encore eu de crottin (9 déc.).

## Liste U (9 déc.) — vol et fusion (à faire)
- [x] U1 (v128, fait : en vol, on se pose sur les toits — et les murs, les arbres… — et on peut y marcher ; on tombe en passant le bord) À faire valider. Quand on vole, on doit pouvoir atterrir sur les toits des bâtiments.
- [x] U2 (v128, fait) À faire valider. Quand on vole et qu'on avance, ne plus faire l'animation de marche ou de course en l'air : personnage penché en avant (45° en marchant, 85° en courant), un bras le long du corps et un bras tendu devant (comme un super-héros).
- [x] U3 (v128, fait : oreilles/cornes/antennes, queue et couleurs propres à chaque compagnon, y compris les 13 animaux du zoo — crinière du lion, trompe de l'éléphant, carapace de la tortue, roue du paon… ; ailes selon le compagnon : papillon avec motifs (Morpho bleu, Monarque, arc-en-ciel), plumes (hibou, phénix, flamant rose), ailes de dragon, ailes de licorne ; le flamant rose vole) À faire valider. Fusion avec le compagnon : un style qui correspond au compagnon (aujourd'hui on ressemble toujours à une fusion avec un chat). Plusieurs styles selon le compagnon : belles ailes de papillon, couleurs différentes selon le compagnon, etc.
- [x] U4 (v128, fait : pour toutes les façons de voler, licorne comprise : un saut = on reste à 2,6 m, chaque saut en l'air monte de 2,5 m, bouton « ⬇️ Descendre » à maintenir — ou touche C — pour redescendre) À faire valider. Quand on vole, quelle que soit la manière (accessoire, fusion avec le compagnon ou autre) : sauter nous met en l'air à une hauteur stable (on ne redescend pas tout seul) ; sauter plusieurs fois fait monter plus haut ; il faut aussi pouvoir redescendre jusqu'au sol.

## Liste V (10 déc.) — vol et étoiles du ciel (à faire valider)
- [x] V1 (v132, fait : quand on vole au-dessus de la plate-forme en haut d'un toboggan de la piscine, on s'y pose ; bouton « 🛝 Glisser · … » pour redescendre en glissant, après la question de français comme d'habitude) À faire valider. Lorsque l'on vole, on doit pouvoir se poser en haut des toboggans.
- [x] V2 (v132, corrigé : la hauteur de beaucoup d'obstacles ne pouvait pas être mesurée — arbres de la forêt, clôtures des terrains, etc. : 884 obstacles sur 2 030 — et ils étaient « infiniment hauts » ; maintenant, en vol, on passe au-dessus de tout obstacle dès qu'on est à 11 m du sol, et au-dessus des autres dès qu'on dépasse leur vraie hauteur. Aussi : en volant au-dessus de la piscine ou de la mer, on ne tombe plus dans l'eau) À faire valider. Parfois en volant, certains éléments au sol (un arbre, une clôture de maison…) ne peuvent pas être survolés.
- [x] V3 (v132, fait : « Étoile des mots », grosse étoile jaune dans le ciel au-dessus du village (-40, 32 m de haut, -20) ; en volant près d'elle, « Actions » → « ⭐ Jouer : les anneaux des mots » : 3 anneaux de couleur, traverser celui de la bonne réponse, 8 questions, 3 vies, 15 à 35 pts, dans le bonus du jour) À faire valider. Grosse étoile dans le ciel pour un jeu de français : voler dans des anneaux.
- [x] V4 (v132, fait : « Étoile de la course », grosse étoile bleue (40, 32 m, -20) ; « 🏁 Course d'anneaux avec les copains » : 8 anneaux numérotés autour de l'étoile à des hauteurs différentes, le dernier doré = arrivée ; comme la course de voiliers : 2 joueurs ou plus, « ✅ Prêt », 15 s d'attente, invitation aux copains qui volent, 60/40/25/10 pts) À faire valider à 2 appareils. **L'adulte doit recoller les règles Firebase** (`firebase-regles.json`, nouvelle partie `monde/ciel`) sinon la course d'anneaux en ligne ne marche pas.

## Liste X (10 déc.) — à plusieurs joueurs, fusion, survol
- [x] X1 (v138, fait : un voilier pris par un copain disparaît du port chez soi — avant, on voyait deux voiliers l'un dans l'autre ; le voilier du copain a sa vraie couleur ; on ne peut plus traverser le voilier d'un copain ; au départ de la course, celui qui rejoint prend tout de suite une autre place) À faire valider à 2 appareils. Course de voiliers à deux joueurs : au départ, les voiliers se superposent.
- [x] X2 (v138, fait : les copains sont assis dans leur voilier, comme soi) À faire valider. On se voit bien assise sur son voilier, mais on voit les autres joueurs debout sur les leurs.
- [x] X3 (v138, fait : à pied, on ne traverse plus un autre joueur ni son cheval ; si deux joueurs arrivent au même endroit, chacun s'écarte de son côté) À faire valider à 2 appareils. Partout dans le jeu, les joueurs ne doivent pas pouvoir se passer au travers, même quand ils arrivent au même endroit (ex. : fin de la course de voiliers à deux, un sur l'ordinateur et l'autre sur le téléphone : ils atterrissent au même endroit).
- [x] X4 (v138, fait : les autres joueurs voient la fusion — oreilles, queue, ailes, pattes, couleurs — en plus de la tenue, coiffure, couleurs et accessoires déjà envoyés ; et aussi la taille géante/mini) À faire valider à 2 appareils (si les vêtements ne s'affichent toujours pas, le dire). À deux joueurs, on voit la Nova d'origine de l'autre : il faut la voir telle qu'elle est (fusion, accessoires, vêtements, coiffure, etc.).
- [x] X5 (v138, fait) À faire valider. Même fusionnée, le compagnon doit toujours nous suivre, et non disparaître.
- [x] X6 (v138, fait : en vol, plus de boutons pour ce qui est au sol ni « Prendre » ; seuls restent les jeux du ciel — étoiles, anneaux de la licorne ; une fois posé, tout revient) À faire valider. En survolant des éléments interactifs au sol, le jeu propose de les faire : ne plus le proposer.

## Liste Y (10 déc.) — volley, plan, à plusieurs joueurs, course, téléphone (faite en v139, à faire valider)
- [x] Y1 (v139, fait : pendant une partie, Nova reste tournée vers le filet ; reculer = marche arrière un peu moins vite, gauche/droite = pas chassés ; en quittant le volley, déplacement normal) À faire valider. Volley : pendant une partie, le personnage reste toujours tourné face au filet ; on se déplace sans tourner (reculer = marche arrière, pas de côté à gauche/droite, avancer vers le filet) ; quand on quitte le volley, on revient au déplacement normal.
- [x] Y2 (v139, fait : « 🏐 Volley de la plage » dans la liste du plan, téléportation à côté du panneau ; nom du lieu affiché sur le terrain) À faire valider. Le terrain de volley de la plage n'est pas indiqué sur le plan (à ajouter, avec téléportation, via `DESTX`/`ZONEX`).
- [x] Y3 (v139, corrigé : le corps des copains n'était pas abaissé dans le voilier comme le sien) À faire valider à 2 appareils. Voiliers à plusieurs : les autres joueurs sont bien assis, mais flottent juste au-dessus de leur voilier au lieu d'être dedans (suite de X2).
- [x] Y4 (v139, fait : les copains envoient leur posture exacte (assis, en vol, actions, objets en main…), leur vraie danse est rejouée au même rythme, leurs ailes/paillettes/traînées/accessoires bougent, et leur compagnon les suit) À faire valider à 2 appareils. Quand on regarde un autre joueur : ses accessoires ne bougent pas (ailes, paillettes…), on ne voit pas sa posture exacte (le salut des Actions marche, mais la danse montrée n'est pas sa danse enregistrée, et beaucoup d'autres postures manquent), et on ne voit pas son compagnon.
- [x] Y5 (v139, fait : course 4,2 → 8,4 m/s, jambes plus rapides) À faire valider. Quand on court, aller deux fois plus vite.
- [x] Y6 (v139, fait : le menu ne dépasse plus en haut de l'écran ; s'il est trop grand, il devient moins haut et on le fait défiler ; 4 colonnes sur les grands téléphones en paysage) À faire valider sur le téléphone. Téléphone en paysage et plein écran : le haut du menu « Actions » est coupé (on ne le voit pas).

## Liste Z (10 déc.) — vol (faite en v140, à faire valider)
- [x] Z1 (v140, fait : le compagnon qui vole — hibou, phénix, papillons, dragon, alicorne… — monte et descend avec toi, en vol, sur un toit ou à cheval ; il redescend quand tu te poses ; pareil pour le compagnon des copains) À faire valider. Les compagnons qui volent (papillons, hibou, phénix, dragon, flamant rose, licorne…) doivent nous suivre en vol, à notre hauteur, et non rester au sol.
- [x] Z2 (v140, fait : en vol, marche 1,7 → 3,4 m/s et course 8,4 → 16,8 m/s ; licorne ailée en vol aussi 2× plus vite) À faire valider. Quand on vole, aller deux fois plus vite (toutes les façons de voler : ailes, jetpack, compagnon, fusion, licorne ailée).

## Liste AA (10 déc.) — compagnons (faite en v141, à faire valider)
- [x] AA1 (v141, corrigé : depuis l'ajout des étoiles du ciel (v132), une fonction « étoile » avait le même nom qu'une autre ; les petites étoiles du Lynx astral — et d'autres objets en étoile, accessoires et meubles — devenaient de longues barres) À faire valider. Le chat évolué au maximum a deux étranges grandes barres bleu clair horizontales.
- [x] AA2 (v141, fait : « Fusion (compagnon) » demande avec quel compagnon fusionner quand on en a plusieurs ; celui qui te suit reste avec toi ; on peut aussi sortir un autre compagnon du sac pendant la fusion ; la fusion est retrouvée en revenant dans le jeu) À faire valider. On doit pouvoir être fusionné avec un compagnon et se balader avec un autre.

## Liste AB (10 déc.) — ordinateur : clavier et image (faite en v142, à faire valider)
- [x] AB1 (v142, fait : avec les flèches (ou Z Q S D), on court par défaut, et en vol on file 2× plus vite ; maintenir Maj pour marcher doucement) À faire valider. Sur ordinateur, avec les flèches du clavier, on doit pouvoir marcher et voler plus vite (le joystick à la souris marchait déjà).
- [x] AB2 (v142, corrigé : la caméra rattrapait le personnage avec un retard qui changeait selon la fluidité de l'image ; à grande vitesse (course, vol), le personnage semblait sauter d'avant en arrière ; maintenant la caméra le suit exactement) À faire valider. Parfois l'image du personnage « saute », comme en accéléré (depuis le changement de vitesse de course et de vol).

## Liste W (10 déc.) — lac, plage, train, pose en vol (faite en v137, à faire valider)
- [x] W1 (v137, fait : à pied ou à la licorne ailée, en vol on passe au-dessus du lac) À faire valider. On doit pouvoir survoler le lac.
- [x] W2 (v137, fait : on entre dans le lac en marchant, on a pied au bord puis on nage ; on passe sous les ponts à la nage ; en vol, « Descendre » au-dessus de l'eau = on plonge dans le lac) À faire valider. On doit pouvoir nager dans le lac.
- [x] W3 (v137, fait : ancien filet enlevé ; terrain « 🏐 Volley de la plage » au sud des cahutes, vers (148, -130) ; près du terrain : « 🏐 Volley · 🔵 Bleus » ou « 🔴 Rouges », on peut rejoindre une partie en cours, changer d'équipe, quitter ; on renvoie le ballon en courant sous lui (cercle de couleur au sol) ; une équipe sans joueur est tenue par Coco le crabe ; 7 points pour gagner ; +1 point par renvoi (30 max), +2 par point gagné, +10 pour la victoire) À faire valider à 2 appareils. **L'adulte doit recoller les règles Firebase** (`firebase-regles.json`, nouvelle partie `monde/volley`) sinon le volley en ligne ne marche pas (hors ligne : on joue contre le crabe). Plage : enlever le filet de volley-ball et faire, plus loin des cahutes, un terrain de volley où les joueurs jouent ensemble (1 contre 1 ou en équipes de plusieurs) ; on peut rejoindre une partie en cours.
- [x] W4 (v137, fait : on se pose sur le toit des wagons et de la locomotive, le train nous emporte, même dans les virages ; plus de « -5 points » quand on est au-dessus du train) À faire valider. Si on atterrit sur le toit du train pendant qu'il roule, on reste dessus.
- [x] W5 (v137, fait) À faire valider. En vol à l'arrêt : pieds joints et immobiles, pointes des pieds légèrement vers le bas.

## Liste J (8 déc., 18 h 39) — bugs
- [x] J1 à J13 corrigés le 8 déc. (v52, détail dans HISTORIQUE.md).

## Liste K (8 déc.) — demandes faites le 8 déc. (v53)
- [x] Vrai parc animalier en plein air (zoo au nord), plage sur tout le côté est, naviguer avec les voiliers, nager dans la mer, sauter les obstacles à cheval (= J16). **Validé le 9 déc.**

- [x] Animalerie fermée : tous les compagnons au Parc animalier (Village des compagnons), animaux du zoo plus beaux et tous adoptables (v54). **Validé le 9 déc.**
- [x] Un seul « Village des compagnons » (entrée/sortie par la boutique, enclos arrondis avec relief), animaux refaits, évolutions élémentaires (v55). **Validé le 9 déc.**

## Liste J — nouveautés
- [x] J14 (v114) Lumières de la maison : en sortant avec une lumière allumée → popup « Ton père est électricien ? » + perte de points ; éteindre rapporte des points ; allumer/éteindre 5 fois d'affilée grille l'ampoule (contre les points faciles) ; ampoules à acheter en boutique. Fait : menu Actions dans ses maisons achetées, pièce sombre lumière éteinte, -10 pts en sortant allumé, +3 pts en éteignant (si allumée depuis 30 s), 5 clics très vite = ampoule grillée, ampoule 15 pts à la caisse Déco & Maison des Galeries. **Validé le 9 déc.**
- [ ] J15 (v121) **Pas OK le 9 déc. ; T2 et T3 corrigés en v128, à revalider.** Licorne ailée « Arc-en-ciel » au Pré de la licorne (à l'est de l'écurie, 1 500 pts) : on vole en sautant en l'air ; jeu « Les anneaux du ciel » (bouton Actions en vol, 3 anneaux de couleur, 20 à 40 pts, dans `BONUSJ`). À faire valider.
- [x] J17 (v121) Sac → onglet « Vêtements » : tenues, coiffures, accessoires qu'on a, avec Mettre / Enlever (ne prennent pas de place). **Validé le 9 déc.**
- [x] J18 (v114) Voler avec jetpack, ailes, animal volant : porter « Petites ailes » ou « Jetpack fusée » (Garde-robe → Accessoires, dos), ou avoir un compagnon qui vole → saute puis ressaute en l'air pour monter (flammes du jetpack). **Validé le 9 déc.**
- [x] J19 (v111) Ponts du lac plus hauts : on doit pouvoir passer dessous en barque. **Validé le 9 déc.**
- [x] J20 (v121) 5 habitants qui travaillent (Claire trait la vache à l'étable, Hugo brosse les chevaux à l'écurie, Margot la fromagère et Léa la marchande au marché, Tom le forain à la fête) + 4 promeneurs ; « Aider » = une question de français (+12 pts et un objet : seau de lait, fromage, pommes ; 5 fois par jour chacun). **Validé le 9 déc.**
- [x] J21 (v114) Crottins de cheval de temps en temps ; sur une route ou un chemin, perte de points si on ne les ramasse pas et ne les met pas au compost (bac à compost dans le jardin partagé). Fait : le cheval qu'on monte en fait un toutes les 1 à 2 min ; sur une rue/un chemin, -5 pts s'il n'est pas ramassé en 1 min 30 ; « Ramasser » → sac ; bac « Compost » au jardin partagé : +4 pts par crottin. À faire valider.
- [x] J22 (v111 + v114) Choisir le nom de son personnage, de son cheval, de son compagnon : cheval acheté → Actions « Donner un nom à … » ; compagnon → Garde-robe → Compagnon « Donner un nom ». Bouton « Reprendre » le nom d'origine. **Validé le 9 déc.**
- [x] J23 (v121) Travaux de la maison → « ✏️ Dessiner le plan » : on dessine les murs au doigt, les portes, l'escalier, la couleur, étage par étage (Gomme, Annuler, Tout effacer, Valider). Les maisons toutes faites restent. **Validé le 9 déc.**
- [x] J24 (v121) 3 résidences (les Lilas et les Tilleuls près de la place, les Glycines vers le Quartier des Bâtisseurs) de 3 étages, 2 appartements par palier, 250 pts : hall avec la liste des appartements (Visiter / Acheter / Entrer). **Validé le 9 déc.**
- [x] J25 (v106, validé le 9 déc.) Toutes les 24 h : bonus points ×2 sur UN jeu de français (tous les jeux existants et futurs), qui change chaque jour, avec une annonce pour que le joueur le sache.
- [x] J26 (v121) Fusion : mains et pieds en pattes de fourrure (coussinets, doigts), touffes aux poignets, chevilles, cou et joues, museau et moustaches (ou bec), cheveux et yeux de la couleur du compagnon. **Validé le 9 déc.**
- [x] J27 (v104) Verger : si on vide tous les fruits d'un coup sans en laisser aux autres → perte de points. **Validé le 9 déc.**
- [x] J28 Compagnons : ajouter les papillons (v61, = L6). **Validé le 9 déc.**

## Liste L (9 déc.) — **validée le 9 déc.** — nouvelles demandes (L1, L2, L5, L6, L9 à L12 faits le 9 déc. en v61 ; L3, L4, L7, L8 faits en v67 : tout est à faire valider)
- [x] L1 Plan : mieux indiquer où le joueur a laissé son cheval. **Validé le 9 déc.**
- [x] L2 Fête foraine : regrouper « fête foraine » et « allée des jeux » en UNE seule fête foraine (même musique partout). **Validé le 9 déc.**
- [x] L3 Autos tamponneuses : on peut vraiment conduire ; piste au moins 5 fois plus grande ; chocs et rebonds comme en vrai ; vibrations du téléphone à chaque choc ; un jeu de français pour jouer. **Validé le 9 déc.**
- [x] L4 Stand de tir à l'arc : on tire vraiment à l'arc sur les réponses du jeu de français. **Validé le 9 déc.**
- [x] L5 La gare près du pré aux moutons est posée sur les rails : la déplacer. **Validé le 9 déc.**
- [x] L6 Compagnons : ajouter les papillons (= J28). **Validé le 9 déc.**
- [x] L7 Pré aux moutons et aux vaches 3 fois plus grand, avec le jeu du saute-mouton dedans, et une étable plus grande. **Validé le 9 déc.**
- [x] L8 Tout ce qu'on mange ou boit a un effet (marcher plus vite, sauter plus haut, voler, péter…) ; l'effet est toujours écrit sous le produit, partout où il est vendu. **Validé le 9 déc.**
- [x] L9 Poubelles dans le centre commercial Les Galeries. **Validé le 9 déc.**
- [x] L10 Un exercice de français pour pouvoir plonger (qui rapporte des points). **Validé le 9 déc.**
- [x] L11 Vérifier que TOUS les exercices de français rapportent des points (et corriger ceux qui n'en donnent pas). **Validé le 9 déc.**
- [x] L12 Il y a deux campings : les regrouper en un seul. **Validé le 9 déc.**

## Liste M (9 déc., faite en v72 : **validée le 9 déc.**)
- [x] M1 La gare devant le pré aux moutons était encore sur les rails (la ligne faisait un petit ventre sur le quai) : ligne bien droite le long du quai. **Validé le 9 déc.**
- [x] M2 Bouton « Macarena » renommé « Danse » (seulement le nom). **Validé le 9 déc.**
- [x] M3 Maison avec toboggan et balançoire (l'école, près de la place) : la poubelle du trottoir était dans la haie → poubelles des trottoirs plus près de la bordure. **Validé le 9 déc.**
- [x] M4 Chemin gare → Galeries refait : part de la gare, longe le pré, traverse les rails sur un passage en planches, plus d'arbres dessus. **Validé le 9 déc.**
- [x] M5 Chemin du marché refait : arrive tout droit sous l'arche d'entrée, déplacée au nord du marché. **Validé le 9 déc.**

## Liste N (9 déc., faite en v80 : **validée le 9 déc.**, reste N1 bis)
- [x] N1 Chemins : l'allée du tour du lac était invisible (surface à l'envers) → refaite en dalles ; raccords propres (plus de gravier ni de bordures blanches par-dessus les dalles, plus de lampadaires au milieu des chemins) ; roseraie : les 3 arches enjambent le chemin du jeu des roses, panneau sur le côté ; chemin de la plage relié à l'allée des écuries et au coin pique-nique du lac (il commençait dans l'herbe, un arbre dessus) ; chemin des Galeries relié au marché ; allée de la halte de l'écurie reliée à l'allée du kiosque ; vieux raccord en biais retiré. **Validé le 9 déc.**
- [ ] N1 bis : si d'autres chemins semblent encore mal faits, noter OÙ (nom du lieu affiché en haut à gauche) pour les reprendre.
- [x] N2 Travaux dans les maisons achetées (menu Actions → « Travaux de la maison ») : construire un mur (avec une porte), enlever un mur, ajouter/enlever une porte, déplacer l'escalier, couleur des murs, tout remettre comme avant. **Validé le 9 déc.**
- [x] N3 Bouton « Faire évoluer le compagnon » dans le menu Actions (partout). **Validé le 9 déc.**
- [x] N4 Bug : entrer dans un bâtiment à cheval → on descend tout seul, le cheval attend dehors (avant : on restait bloqué en selle). **Validé le 9 déc.**
- [x] N5 Géant / tout petit : plus de compte à rebours, bouton « Taille normale » pour revenir. **Validé le 9 déc.**

## Liste O (9 déc.) — **validée le 9 déc. sauf O10 (pas OK, voir T4) et O13 (voir T10)**
- [x] O1 Ce qu'on mange/boit et qui donne des paillettes : au moins 10 fois plus de paillettes. **Validé le 9 déc.**
- [x] O2 Ce qui rend géant : au moins 5 fois plus grand. **Validé le 9 déc.**
- [x] O3 (v121) Stand « Autos tamponneuses (libre) » : conduire sans jeu de français ; les copains en ligne sont dans les autres autos. **Validé le 9 déc.**
- [x] O4 Plan : se téléporter en cliquant n'importe où, pas seulement sur un nom d'endroit. **Validé le 9 déc.**
- [x] O5 (v114) Voilier : bouton « Jeu des bouées » en naviguant : 3 bouées devant le bateau, aller sur la bonne réponse (20 à 40 pts), 3 vies, 8 questions ; dans `BONUSJ`. **Validé le 9 déc.**
- [x] O6 (v104) Étable : les murs gênent la vue. **Validé le 9 déc.**
- [x] O7 Si le train nous passe au travers : -5 points. **Validé le 9 déc.**
- [x] O8 (v104) Garde-robe → Compagnons : images mal faites (du bleu sur beaucoup d'entre elles, on voit mal les animaux). **Validé le 9 déc.**
- [x] O9 (v106, validé le 9 déc.) Faire éclater des bulles de savon (transparentes, reflets arc-en-ciel).
- [ ] O10 (v121) **Pas OK le 9 déc. ; T4 corrigé en v128, à revalider.** Voilier → bouton « 🏁 Course » : 5 bouées puis l'arrivée, contre 4 habitants en voilier et les copains en ligne (ils reçoivent une invitation) ; 60 / 40 / 25 / 10 pts selon la place. À faire valider.
- [x] O11 (v104) Naviguer sur toute la surface de la mer ; si c'est la limite de la carte, mettre des bouées de limite. **Validé le 9 déc.**
- [x] O12 (v104) À cheval dans les écuries : les murs gênent la vue. **Validé le 9 déc.**
- [ ] O13 (voir T10) (v111) Le joueur peut changer le nom de son personnage (Garde-robe → Personnage → « Nom de ton personnage ») (= J22 en partie, reste cheval et compagnon). À faire valider.
- [x] O14 Petit message en haut quand un joueur se connecte / se déconnecte. **Validé le 9 déc.**
- [x] O15 Stand de churros et chamboule-tout l'un sur l'autre : les séparer (v89). **Validé le 9 déc.**
- [x] O16 (v121) À la fin de chaque jeu de stand : podium des 3 meilleurs joueurs (en ligne) et ton record ; près d'un stand : bouton « 🏆 Classement ». **Validé le 9 déc.**

## Liste P (9 déc.) — faite en v89 (avec O15) : **validée le 9 déc.** (remarque sur P4 : voir T5)
- [x] P1 Enlever le panneau « le camping a déménagé » et les autres panneaux de déménagement (le jeu n'a pas encore été partagé) : camping et animalerie retirés. **Validé le 9 déc.**
- [x] P2 Croisement des chemins du verger et du tir à l'arc mal fait : vrai carrefour. **Validé le 9 déc.**
- [x] P3 Quand on a mangé/bu un produit « saute plus haut » (ou « fait voler »), on peut passer par-dessus les obstacles bas (barrières, bancs…). **Validé le 9 déc.**
- [x] P4 Un peu de tous les animaux du jeu en liberté partout, à apprivoiser en leur donnant à manger (3 repas = moitié du prix d'adoption). **Validé le 9 déc.**

## Liste Q (9 déc.) — faite en v100 : **validée le 9 déc.** (idée en plus sur Q4 : voir T7)
- [x] Q1 Ce qu'on achète à la crêperie (ou ailleurs) va dans le sac ; dans le sac, « Manger / Boire » joue l'animation. **Validé le 9 déc.**
- [x] Q2 Chemin devant la carrière de CSO mal fait. **Validé le 9 déc.**
- [x] Q3 Chemin de la gare « Halte des écuries » mal fait. **Validé le 9 déc.**
- [x] Q4 Effet « devenir petit » : rendre encore plus petit, et croiser des fourmis géantes. **Validé le 9 déc.**
- [x] Q5 Plan : écrire « Maison de … » si la maison appartient à quelqu'un. **Validé le 9 déc.**

## Liste R (9 déc.) — R2, R3, R4 faits en v106 (avec J25 et O9) : **tout validé par l'utilisatrice le 9 déc.** (reste R1 à décider)
- [x] R1 Changer l'adresse « https://adriankell4-bit.github.io/nova/ » : compte GitHub renommé « projet404 » et projet renommé « village-nova » (9 déc.) → **https://projet404.github.io/village-nova/**. Domaine projet404.github.io autorisé dans Firebase (fait le 9 déc.). Les parties sans compte de l'ancienne adresse sont perdues (les comptes en ligne sont gardés).
- [x] R2 Option pour couper la musique du jeu et/ou les effets sonores.
- [x] R3 Tir à l'arc : les réponses sont inversées entre les bulles de couleur du haut et les panneaux des réponses (trompeur) ; vérifier que ça n'arrive pas ailleurs dans le jeu. Vérifié : seul le tir à l'arc était inversé ; le chamboule-tout avait des boîtes de couleurs différentes des bulles (corrigé).
- [x] R4 Quand on quitte le jeu et qu'on revient, on réapparaît sur la place : revenir là où on était, avec le sac comme il était, la taille, etc.

## Liste S (9 déc.) — S2, S3, S4, S7, S9 faits en v109 ; S2, S4, S7, S9 validés le 9 déc. ; sol unique et chemin corrigés en v110 ; S1, S6, S8, S11 faits en v111 (à faire valider)
- [x] S1 (v111) Déplacer le stand « Roue des homophones » (violet, Allée des jeux) pour le mettre devant l'accès aux autos tamponneuses sans gêner le passage : il est maintenant juste à droite de l'allée pavée qui mène à la porte nord (il était posé au milieu du passage). Vérifié : il rapporte toujours 5 points (questions en fenêtre, comptées dans `BONUSJ` « Questions surprises »). **Validé le 9 déc.**
- [x] S2 (v109) Stand de lancer d'anneaux posé sur un chemin, et ce chemin ne va pas jusqu'au bout : stand décalé à côté, l'allée centrale va jusqu'à l'Allée des jeux.
- [x] S3 (v109, repris en v110) Chemin du côté du panneau « Fête foraine – entrée nord » mal fait. v110 : le chemin s'arrête à la porte, il n'entre plus dans la fête. **Validé le 9 déc.**
- [x] S4 (v109) Enlever le panneau « Fête foraine – jeux » près de la porte d'entrée nord ; garder le panneau « Fête foraine – entrée nord ».
- [ ] S5 (9 déc. : chez elle, après avoir actualisé la page, tout s'est remis correctement ; elle dira si ça recommence) (pas reproduit le 9 déc. sur ordinateur, même en mode Équilibré : sans doute la carte graphique du téléphone ; à regarder avec elle : est-ce aussi noir dans les boutiques Mode/Coiffeur ? dans ses maisons ? de jour comme de nuit ?) **Bug sur téléphone seulement** : en entrant dans le centre commercial « Les Galeries », beaucoup d'éléments, dont le sol, deviennent noirs ; pareil en ressortant.
- [x] S6 (v111) Quand le personnage pète, il pète des bulles de savon transparentes arc-en-ciel (derrière lui). Aussi en géant(e) : bulles géantes. On les éclate pareil (5 points par bulle). **Validé le 9 déc.**
- [x] S7 (v109) Action « Faire des bulles » : chaque bulle éclatée rapporte 5 points.
- [x] S8 (v111) Un comptoir « Caisse » dans chaque boutique du centre commercial (Mode & Accessoires, Coffre à jouets, Déco & Maison ; l'épicerie et le café avaient déjà le leur) pour ouvrir le menu complet de la boutique. **Validé le 9 déc.**
- [x] S9 (v109) En géant(e), les bulles ne se voient pas et éclatent tout de suite (on l'entend au son) : sans doute nées dans la tête du personnage. Corriger, et faire des bulles géantes quand on est géant(e).
- [x] S10 (v110) La fête foraine et l'Allée des jeux n'ont plus qu'un seul sol (les deux sols se mélangeaient et cachaient les pavés de l'allée centrale). **Validé le 9 déc.**
- [x] S11 (ajouté le 9 déc., fait en v111) La route pavée qui mène aux autos tamponneuses était en partie cachée dans la fête foraine (par le stand « Roue des homophones », posé devant la porte nord, et les pavés s'arrêtaient au milieu de la fête) : stand déplacé (S1), pavés prolongés de l'Allée des jeux jusqu'à la porte nord puis jusqu'au bord de la piste. **Validé le 9 déc.**

 (avec l'utilisatrice, pas à pas)
- [ ] Multijoueur (Firebase, gratuit) — **code fait (v69)**, reste à faire avec l'utilisatrice (voir FIREBASE_GUIDE.md) :
  - [x] Projet Firebase « nova-jeu » créé et configuré (9 déc. : connexion e-mail/mot de passe, Realtime Database en Belgique + règles, appli web « nova », domaine adriankell4-bit.github.io autorisé, puis projet404.github.io le 9 déc.), configuration dans `FIREBASE_CONFIG` (compte.js), v70 publiée.
  - [x] **Validé le 9 déc. (test à 2 appareils OK).** Elle crée son compte en premier et devient « l'adulte responsable » (étape 6), puis test à 2 appareils (téléphone + ordinateur).
  - [x] Comptes pseudo + mot de passe, mot de passe oublié (réinitialisation par l'adulte, partie gardée), changer de mot de passe, plusieurs comptes sur un appareil, jouer sans compte.
  - [x] Sauvegarde en ligne par compte + 7 copies de secours (une par jour), protection contre les vieilles versions et contre 2 appareils en même temps.
  - [x] Joueurs visibles (tenue, coiffure, accessoires, nom au-dessus de la tête), coucou/danse visibles, phrases toutes faites en bulles, « Rejoindre » un joueur.
  - [x] Échanges et cadeaux : objets du sac, meubles, points ; donner rapporte 10 points (3 fois par jour) (= J29 en partie).
  - [x] (v121) Voir les copains sur le plan (👫), cheval sous un joueur à cheval, voilier et auto tamponneuse des copains, échanger vêtements/coiffures/accessoires/compagnons. **Validé le 9 déc.**
  - [x] Chat libre : **NON** (décision de l'utilisatrice, 9 déc.) → on garde seulement les phrases toutes faites.
  - [ ] Plus tard : jeux de français à plusieurs.
- [x] Courrier entre joueurs (v121) : menu Actions → « 📬 Courrier » : lettres de 1 à 3 phrases toutes faites, Répondre / Jeter ; 15 lettres par jour, +5 pts pour 3 lettres envoyées par jour. **Validé le 9 déc.**
- [x] (fait le 9 déc.) Recoller les règles `firebase-regles.json` dans la console Firebase (Realtime Database → Règles → Publier), sinon le courrier, la course en ligne et les classements ne marchent pas.
- [x] J29 Donner ou échanger tout avec les autres joueurs : objets du sac, meubles et points (v69) ; vêtements, coiffures, accessoires, compagnons (v121). **Validé le 9 déc.**

## Cours et questions (10 déc.)
- [x] Catalogue des jeux de français : `JEUX.md` (fait le 10 déc.).
- [ ] Banque de questions commune (étape 2, plus tard, jeu par jeu) : ranger les 28 listes par notion et par niveau pour qu'un cours ajouté serve à plusieurs jeux. Sans rien casser : chaque jeu garde ses points et son bonus du jour.
- [ ] Intégrer les cours de l'utilisatrice (dossier `cours/`) quand elle les envoie (voir JEUX.md, section 5).

## Petites choses

(Les points « À faire valider » sont aussi listés dans VERIFICATIONS.md, où l'utilisatrice coche ✅ / ❌.)

---

## Sortis d'A_FAIRE.md depuis l'allègement (une ligne par point : date, code, titre, version)
- 10 déc. : catalogue des jeux (`JEUX.md`) fait ; préparation des autres matières (dossiers `cours/<matière>/`, `cours/LISEZMOI.md`, JEUX.md section 6).
- 10 déc. : **validés sur la page Vérifications** (36) : AA1, AA2, AB1, J15 (licorne ailée), O10/T4 (course de voiliers), O13 (nom du personnage), S5 (Galeries noires sur téléphone : plus de souci), T1, T5, T7, T9, U1, U2, U3, U4, V1, V2, V3, W1, W2, W3, W4, W5, X1, X3, X4, X5, X6, Y2, Y3, Y4, Y5, Y6, Z1, Z2, v134 (téléphone fluide, plus d'écran noir). Pas OK → liste AC : AB2, T8, Y1.
- 10 déc. : v143 faits (à vérifier sur la page) : AC1 (copies des copains prévues avec leur vitesse, image qui ne saute plus à plusieurs), AC2 (volley face au filet selon le côté, on reste dans son camp), AC3 (nouveau Discuter : copains choisis, fenêtre chez eux, « Allons à… »), AC4 (Verr. Maj = marcher), AC5 (croisements de rues des Galeries sans scintillement).
- 10 déc. : validés : AC4 (Verr. Maj), AC5 (chemins des Galeries), T8 (nouveau Discuter), Y1 (volley face au filet), V4 (course d'anneaux, avec demande → AD3). Pas OK → liste AD : AB2 (→ AD1), J21 (→ AD2).
- 10 déc. : v148 faits (à vérifier) : AC6 (vrais jeux d'adresse : 4 stands de l'Allée des jeux + course de chevaux de bois, allee.js), AD1 (poussée entre joueurs sans à-coups).
- 10 déc. : v149 faits (à vérifier) : AD2 (crottins plus vite et plus gros), AD4 (copies des copains qui ne courent plus à l'envers), AD7 (toits qui restent quand on vole au-dessus : écurie, étable, boutique du zoo ; caméra libre au-dessus des bâtiments CAMBOX).
- 10 déc. : v153 faits (à vérifier) : AD3 (anneaux du ciel 2× plus grands, circuit ~700 m, flèche), AD6 (Partager le jeu : SMS, autres applis, copier), AD8 (mini-golf 3 pistes avec questions), AD9 (codes cadeaux par courrier, ACHATS.md), AD10 (entrée de la fête côté écuries), AD11 (course de chevaux sur la plage, seul avec questions ou à plusieurs).
- 10 déc. — AE1 (AB2+AD4) copains : plus de poussée entre joueurs, on arrête seulement celui qui avance (v155).
- 10 déc. — AE2 (AC6a) roue des homophones juste + plus lente, viseurs 2× plus lents, chamboule à viser soi-même (v155).
- 10 déc. — AE3 (AD3) course d'anneaux : abandon d'un joueur visible, course arrêtée si tous les autres partent (v155).
- 10 déc. — AE4 (AD8) mini-golf : flèche par-dessus Nova, zoom ＋/－ (v155).
- 10 déc. — AE5 (AD10) chemin de l'entrée côté écuries raccourci (v155).
- 10 déc. — AE6 (AD11) course de la plage d'un bout à l'autre (z -190 → 190), portes espacées (v155).
- 10 déc. — AE7 (AD9) codes cadeaux : nom choisi par l'adulte (v155).
- 10 déc. — AE8 sons de sabots synchronisés avec les pattes (pas, trot, galop, sol dur/herbe/sable) (v155).
- 10 déc. — AE8 bis : vrais coups de sabot enregistrés (sons/sabots.mp3, CC BY 4.0, crédits dans sons/CREDITS.md et le menu du son) (v156).
- 10 déc. — Validés sur la page Vérifications : AC6a (Allée des jeux), AD3 (course d'anneaux du ciel), AD8 (mini-golf), AE5 (chemin entrée écuries), AE6 (course de la plage), AE8 (vrais sabots). Pas OK : AB2, AD4, AE7 → « À corriger » d'A_FAIRE.
- 10 déc. — AB2 / AD4 / AE3 bis : à plusieurs, images qui sautent et course à l'envers près d'un copain (prévision coupée près de soi, sens de marche d'après la vraie direction, collision contre la copie visible) (v157).
- 10 déc. — AE7 : « Code secret » avec le clavier complet (lettres + chiffres) sur téléphone (v157).
- 10 déc. — AF1 (remarque AE6) : colline qui cachait l'arrivée de la course de la plage, collines des coins repoussées hors du terrain (v157).
- 10 déc. — AF2 : pattes de l'ours (compagnon et zoo) qui sortent du corps (v157).
- 10 déc. — AE7, AF1, AF2 validés par l'utilisatrice (15 h 45).
- 10 déc. — AB2 (image qui saute) et AD4 (copains perturbés) : vraie cause trouvée et corrigée (v158), en attente de validation.
- 10 déc. — AG1 fusion selon la forme, AG2 couronne du canard, AG3 formes achetées pour chaque compagnon, AG4 évoluer sans défusionner (v159), en attente de validation.
- 10 déc. : liste AG validée (AG1 fusion selon la forme, AG2 couronne du canard, AG3 formes par compagnon, AG4 évoluer pendant la fusion, v159) ; AD4 copains réguliers validé (v158).
- 10 déc. : AB2 diagnostic (v161, bouton « 🐞 Envoyer un diagnostic ») puis vraie cause corrigée (v162), en attente de validation.
- 10 déc. — AB2 (Nova qui tremblait gauche-droite / à l'envers près d'un copain) : validé en v162.
- 10 déc. — AH1 (décalage d'environ 2 s entre les joueurs) : réduit en v163, à valider.
- 10 déc. — AH1 (décalage entre joueurs) : validé en v163.
- 10 déc. — AH2 (téléphone lent) : perf.js en v164, à valider.
- 10 déc. — AH2 bis (on traversait murs et clôtures en courant sur téléphone) : corrigé en v165, à valider.
- 10 déc. — AH2 (téléphone plus rapide v164 + on ne traverse plus les murs en courant v165) : validé.
- 10 déc. — AI1 (sable de la plage et de la carrière qui devenait vert par moments sur téléphone) : corrigé en v166, à valider.
- 10 déc. : AI1 sable vert par moments sur téléphone (v166), validé.
- 13 déc. — AJ (suite) bouton « Rejoindre » vers un copain qui est dans une maison → fait en v173 (AK19).
- 13 déc. — AM (meubles interactifs, jeux seul/à deux, stands à deux) → fait en v175, à valider (AM1 à AM4).
- 13 déc. — AN (fée papillon, couleur de peau, couleurs libres des vêtements, chaussures) → fait en v176, à valider (AN1 à AN4).
- 13 déc. — AO (compagnon licorne au modèle du pré, girafe et girafe cosmique refaites, lampadaire des Tilleuls n°1, licornes séparées des chevaux) → fait en v178, à valider (AO1 à AO4).
- 13 déc. — AP (journal des connexions pour l’adulte responsable) → fait en v179, à valider (AP1).
- 13 déc. — AR (nouvelle musique de la danse) → fait en v182, à valider (AR1).
- 13 déc. — Validés sur la page Vérifications (réponses de 17 h 50) : AI2, AJ1-3, AK1-2, AK4-5, AK7-20, AL1, AM1-2, AM4, AN1-4, AO1-4, AP1, AQ1-2, AR1 (listes AJ à AR terminées, sauf les « reste possible » gardés dans A_FAIRE).
- 13 déc. — AS (AK3 murs et sols un par un, AK6 panneau de couleurs, AM3 jeux à deux, AS4 danse 9,30 s, AS5 bouton 🏠 et 💡, AS6 ailes cachées aux stands, AS7 licorne marche/vole, AS8 portes partagées, AS9 sortes d'escaliers, AS10 terrasse du toit plat, AS11 assise des canapés, AS12 canapé d'angle, AS13 « Maison de » en double) → fait en v183, à valider.
- 14 déc. — AT1 (erreur roofH), AT2 (bouton 🏠 sous la boussole), AT3 (erreur NOVA_START) → faits en v184-185, validés le 14 déc.
- 14 déc. — AS validés le 14 déc. : AK6, AS4, AS5, AS6, AS7, AS8, AS10, AS11, AS13 (AK3, AM3, AS9, AS12 repassés dans « À corriger »).
- 14 déc. — AU28 Page Vérifications : onglet « Reste à faire » avec ⭐ « à faire maintenant », consigne par point et liste « Fait » → fait (page republiée).
- 14 déc. — AU1 (jeu figé avec l'alicorne, v186) validé.
- 14 déc. — H1 règles Firebase recollées par l'utilisatrice (places codes, monde/plage, diag, monde/maisons, monde/tables, connexions).
- 14 déc. — AE+ vrai galop d'un seul cheval : abandonné (« ce que tu as fait me convient »).
- 14 déc. — AV1 compagnons spéciaux de l'adulte responsable : fait en v187 (à valider).
- 14 déc. — v188 (⭐ lot 1) : AU2 portes intérieures qui bouchent tout le trou ; AU6 bruitages des meubles + chasse d'eau (bruits.js) ; AU7 plan dans les maisons ; AU8 cheval sifflé en ~5 s ; AU9 survol du ponton ; AU10 copains sur le plan (nom + couleur) ; AU11 jetpack et petites ailes à 600 pts ; AU12 menu des danses (Macarena, moonwalk, scuba) ; AU13 faire caca ; AU16 courrier « Rejoins-moi à » ; AO+ bouton « Appeler ma licorne ».
- 14 déc. — v189 : corrections des compagnons spéciaux d'après ses remarques sur AV1 (voir HISTORIQUE).
- 14 déc. — validés sur la page Vérifications : AO+, AU2, AU6, AU7, AU8, AU9, AU10, AU11, AU12, AU13, AV1. v190 : AU16 corrigé (liste des lieux du courrier), AV1b (suite des remarques dragons), AU12b (pieds de la danse scuba) : à revalider.
- 14 déc. — AU16 validé. v191 : AV1b (en ligne : assise en marchant, place du dragon ; ailes du grand dragon à l'arrêt) et AU12b (pieds de la danse scuba) : à revalider.
- 14 déc. — v192 : AV1c (montée sans fin sur le grand dragon, ailes en vol immobile, morsure du T-rex visée, bouton Descendre après être descendue) : à valider.
- 14 déc. — validés : AU12b, AV1b, AV1c. v193 : AV1d (tête du dragon monté contre les murs, chevilles du T-rex) : à valider.
- 14 déc. — v194 : AV1d, la tête du dragon monté s'arrête aussi aux murs en vol : à valider.
- 14 déc. — validé : AV1d. v195 : AW1 version dans Mon compte ; AV23 page qui se fermait (fuites de mémoire + boîte noire) ; AV3 « brûlé les fesses » sur les cheminées ; AV11 haies du palais survolables ; AV17 réponse sur les limites de Firebase ; AV18 vendre depuis « Modifier ma maison » ; AV19 bouton 🏠 et zoom en paysage ; AV20 fumée d'une maison vendue.
- 14 déc. — AV3 (cheminée qui brûle, refait), AV19 (bouton 🏠 à gauche d'Actions, refait), AX1 (bouton « Descendre » qui restait), AX2 (plus de couleur sur les compagnons spéciaux), AU14 (meubles sans place dans le sac), AV5 (lampadaires devant les entrées), AV8 (2 maisons/terrains au plus) : v196.
- 14 déc. — AU17 bulles vues par les copains, AU18 fourmi montée vue par les copains, AU19 barque vue par les copains, AV10 garde-robe : seulement ce qu'on a hors des boutiques (v197).

- 14 déc. — validés : AU14, AU17, AU18, AU19, AV3, AV5, AV8, AV10, AV19, AX1, AX2.
- 14 déc. — v198 : AY1 chaussures dans les boutiques de vêtements ; AY2 caca dans la rue vu par les copains ; AU4 acheter un objet en double pour le donner ; AU5 lumière de la maison vue par les visiteurs ; AU21/AU22 autos tamponneuses : chacun son auto et sa couleur ; AN+ donner les chaussures.
- 14 déc. — v199 : AK3 décorer la maison en vue du dessus (deco.js : glisser-déposer meubles/objets/escalier, peindre en touchant, changer d'étage, Nova cachée) ; AS12 canapé d'angle utilisable de tous les côtés + objets qu'on traversait.
- 14 déc. — v200 : AS9 colimaçon réparé (barreaux sur les marches, plus de planche, vrai palier en haut) + colimaçon moyen, grand colimaçon, grand escalier royal.
- 14 déc. — Validés : AY1, AY2, AU4, AU5, AU21/AU22, AN+ (v198). AK3, AS12, AS9 refaits en v201.
- 14 déc. — Validés : AK3, AS12 (v201). v202 : AZ1 un seul bouton « Décorer et travaux » dans la fenêtre 🏠, « Autres travaux » intégrés dans la vue ; AS9 refait (rampe solide dès la 1re marche, plus de bout de rampe en haut, dernière marche remplacée par le palier).
- 14 déc. — v203 : AV4 toit de la serre du potager libre refait (deux pentes, cadre blanc, chevrons).
- 14 déc. — AV21 clos : aucune tenue ne fait voler (confirmé par elle).
- 14 déc. — v204 : AM3 jeux de la maison à deux (le copain peut rejoindre) ; AU3 terrasse du toit : arriver en volant, entrer dans la maison, balustrade solide.
- 14 déc. — v205 : AU15 choisir les parties de la fusion (Actions → 🧩 Parties de la fusion), retenu par compagnon, vu par les copains.
- 14 déc. — Validés : AM3, AS9, AU15, AU3, AV4, AZ1. AU20 clos (marche à deux dans les boutiques, déjà résolu). v206 : AZ2 jeux de la maison (fenêtre en paysage, pièces d'échecs dessinées), AZ3 photo de Nova dans « Parties de la fusion », AZ4 Décorer : « Faire une porte » / « Supprimer un mur » + Terminé sans la fenêtre 🏠, AZ5 fermer sa maison à clé.
- 14 déc. — v207 : AV15 8 très grands terrains (n° 19 à 26) aux deux bouts de l'allée du Quartier des Bâtisseurs.
- 15 déc. — v208 : AV25 (3 étages partout, murs Pierre/Planches, colonnes, véranda, piscine, plus de clôture blanche), AV24/AV12/AV22 (style de maison au choix : tous les types du jeu, 3 palais, cabanes perchées à 2 et 3 étages), AV13 (piscine du jardin où l'on nage et plonge), AV14 (catégorie Jardin, 12 objets, carré potager qui pousse), AV6 (panneaux de direction recalculés, « Centre commercial »), AV2 (chemin d'accès des Bâtisseurs recentré, virages arrondis).
- 2026-12-15 — AV15, AV23, AZ2, AZ3, AZ4, AZ5 validés ; AV21 clos ; AS+ terrasses ailleurs abandonné ; AJ+ potager/lumières des autres déjà fait.
- 2026-12-15 — v209 : BA1 fusion vue pareil par les copains, BA2 fenêtre « Parties de la fusion » (photo à gauche), BA3 6 compagnons 3D, BA4 8 plantes 3D, BA5 baleine bleue, AN+ chaussures sur les vignettes des tenues, AS+ sol d'une pièce en L.
- 2026-12-15 : validés ANr3 (AN+), ASr3 (AS+), AV2, AV6, AV13, AV14, AV24, AV25, BA1, BA2, BA4, BA5 (page Vérifications). BB1-BB8 faits en v210 (à valider).
- 2026-12-15 : BA6 avatars des 14 personnages du dossier « personnages » (elle a confirmé : jeu familial, pour elle et sa fille) → fait v211 (à valider).
- 2026-12-15 : BA3, BB3, BB4, BB7 validés.
- 2026-12-15 : v212 BA6 (avatars dans l’onglet Personnage, tailles, animations), BB5 (véranda tracée), BB6, BB8 (extérieur comme la maison), BC1 (bouées), BC2 (onglet Escaliers), BC3 (clé terrasse/véranda), BC4 (journal des connexions) — à valider.
- 2026-12-15 : validés BB5 véranda tracée, BB6 jardin vue qui tourne, BB8 mêmes boutons dehors (v212) ; BC2 onglet Escaliers, BC3 clé terrasse/véranda, BC4 journal des connexions (v212) ; BC6 retour arrière bloqué (v213).
- 2026-12-15 : v214 BD9 erreur housing.js:247 (escalier choisi), BC1 voler/nager jusqu'aux bouées (mur de la plage x 199), BA6 avatars refaits (photos, textures, jambes, contours, objets en main) — à valider.
- 2026-12-15 : v215 liste BD faite : BD1 photos des escaliers, BD2 plusieurs escaliers par étage, BD3 message « étage supérieur gêne », BD4 palier en haut, BD5 sortie en décoration sans pénalité, BD6 menu unique Maison/Jardin/Véranda/Terrasse, BD7 plongeon piscine du jardin, BD8 arbre/balançoire/banc en objets, BD10 zoom vers le pointeur, BD11 aimant des murs, BD12 transats, BD13 chaises du salon de jardin, BD14 escaliers payants, BD15 véranda comme une pièce, BD16/BD17 mer plus claire + bouteilles de plongée — à valider.
- 2026-12-15 : v216 BE1 fond marin (récif des coquillages, plantes, poissons, tortue, raie, méduses, crabes) et BE2 coffre au trésor (1000 points, une fois par joueur) — à valider.
- 2026-12-15 : validés BC1, BD1-BD15 ; v217 corrections : BA6 (bras, vol, photos des avatars), BD16 (bouteilles 150 pts, « undefined pts »), BD17 (eau plus claire en vol), BE1 (vue sous l’eau, monter/descendre), BE3 photo escalier terrasse, BE4 véranda plus haute, BE5 téléportation en vol, BE6 bouton 🏠 dehors, BE7 piscine devenue plante — à valider.
- 2026-12-15 : validés BD16, BE1-BE5 ; v218 : BA6 (personnages spéciaux en ligne : vol, bras, objets en main et dans le dos ; Zooey bras baissés), BD17 (plus d’herbe sous la mer), BE6 (bouton 🏠 dehors sans Objets/Véranda), BE7 (2e piscine devenue banc), BC5 (personnages spéciaux à 500 points, réponse : pas d’écran au début), liste BF (BF1 nager sous l’eau avec Saut/Descendre, BF2 tourner au jardin, BF3 objets du jardin interactifs + potager dans la maison, BF4 transat, BF5 clé en entrant, BF6 couleur des coussins) — à valider.
- 2026-12-15 — BE7 (banc devenu piscine) validé, rien à rendre ; liste BF : BF1, BF5, BF6 validés ; BG1 3 tailles des objets, BG2 fenêtre maison chez un copain, BG3 erreurs shop.js/items.js faits en v219 (à valider).
- 2026-12-15 — validés BA6, BC5, BF3, BF4, BG1, BG2, BG3 ; BF2 (menu du jardin qui saute) refait v220 ; liste BH (BH1 escaliers jusqu’en haut, BH2 caca 10 min, BH3 toilettes publiques, BH4 transat, BH5 nom du lieu) faite v220.
- 2026-12-15 — validés BH2, BH3, BH4, BH5 ; BF2 et BH1 refaits v221 ; BI1 (panneaux en double) fait v221.
- 2026-12-15 — BI1 validé ; BF2 et BH1 refaits v222 (à valider) ; liste BJ (BJ1 menu du terrain sans arbre/banc, BJ2 assis au piano, BJ3 coffre seulement au fond, BJ4-BJ5 photos toutes prêtes des personnages spéciaux, BJ6 transats de la piscine publique, BJ7 piscines 3 fois plus profondes + marcher au fond, BJ8 courrier à texte libre avec l’adulte) faite v222.

## Ancien A_FAIRE.md avant le grand ménage du 15 déc. (v222), tel quel

# Nova — ce qui reste à faire

Seulement ce qui n'est **pas fini**. Une ligne terminée et validée est retirée d'ici (son détail est dans HISTORIQUE.md). Les anciennes listes J à AB, avec tout leur détail, sont dans `ARCHIVE_A_FAIRE.md` (à ne lire que si besoin).

**Points faits, en attente de validation par l'utilisatrice** : sur la page interactive « Vérifications de Nova » (base de données de l'artifact, voir NOTES_CLAUDE.md). Ils ne sont pas recopiés ici. Quand elle répond ❌ Pas OK, le point à corriger est ajouté ci-dessous dans « À corriger ».

**14 déc. soir : elle a dit de continuer les tâches ⭐** (« continue les reste à faire de vérifications »). Urgentes faites en v195 (AW1, AV23, AV17) ; suivantes : voir ⭐ de `choix`.

**Onglet « Reste à faire » de la page Vérifications** (v. 14 déc.) : chaque point ci-dessous y est aussi (collection `taches`, mêmes codes) ; ses ⭐ « à faire maintenant » et consignes sont dans `choix` (voir NOTES_CLAUDE.md). Tenir les deux à jour ensemble.

Codes des listes : liste en cours **BJ** ; la prochaine s’appellera **BK** (puis BL…).

## Liste BJ (15 déc., « à faire tout de suite ») — BI1 validé ; tout fait en v222 (BF2, BH1, BJ1-BJ8) : à valider sur la page Vérifications.

## Liste BI (15 déc.) — BI1 validé le 15 déc. ; BH1 et BF2 refaits v222.

## Liste BH — BH2, BH3, BH4, BH5 validés le 15 déc. ; BH1 refait v221.

## Listes BG, BF, BE — validées le 15 déc. (sauf BF2, refait v220).

## Liste BD (15 déc.) — tout fait en v214/v215 : à valider sur la page Vérifications (BA6, BC1, BD1-BD17).

## Liste BC (15 déc. nuit) — BB5, BB6, BB8, BC2, BC3, BC4, BC6 validés le 15 déc. ; BA6 et BC1 à corriger (liste BD)
- Si la page se ferme encore ou si la déconnexion revient : `python dev/diag.py` (blocs « journal (connexions) », `cache`).
- Idées pour plus tard (si elle le demande) : collisions des objets posés sur la terrasse ; transformer l’ancienne véranda (constructeur) en murs modifiables.

## Liste BB (15 déc. soir) — validée le 15 déc.

## Liste BA (15 déc.) — BA1-BA5 validés ; BA6 à corriger (liste BD)
- ⭐ encore à faire (pas commencés) : **AY4** décalage entre joueurs (choix à lui demander : envoyer les positions plus souvent = plus de données Firebase, ou réduire l'attente), **AI+** fluidité (mesurer sur son téléphone d'abord).

## Liste AZ (14 déc. nuit) — validée le 15 déc.

## Liste AY (14 déc. nuit, champ « Autre chose ») — AY1, AY2 validés
- **AY4** Réduire le décalage entre ce que fait un joueur et ce que voit l’autre (demande du 14 déc.).
- Règle (14 déc.) : tout ce qu’on fait doit être vu par les autres joueurs.

## Liste AX (14 déc. soir) — AX1, AX2 validés le 14 déc.

## Liste AW (14 déc. soir) — AW1 validé le 14 déc.

## Liste AV (14 déc. soir, page Vérifications : champ « Autre chose » ; elle a dit « commence par ma demande concernant mes compagnons »)
Compagnons spéciaux (dragons.js) : AV1, AV1b, AV1c, AV1d validés le 14 déc. AV3, AV5, AV8, AV10, AV11, AV18, AV19, AV20 validés le 14 déc. ; AV17 répondu ; AV23 et AV15 validés le 15 déc. ; AV21 clos ; AV4 validé le 14 déc. ; AV2, AV6, AV12, AV13, AV14, AV22, AV24, AV25 faits v208 (à valider).

### Demandes

### Questions à lui répondre (avec propositions)
- [ ] AV7 Jeux coopératifs « à somme nulle » rigolos, où tout le monde gagne (son idée : course de relais ; jeu/événement dont la récompense arrive quand tous les joueurs l'ont fait).
- [ ] AV9 Vaut-il mieux séparer le monde en plusieurs cartes (village, fête foraine, mer, montagne, piscine…) ? Justifier : mieux, moins bien, limites.
- [ ] AV16 Ce qui manque ou pourrait être mieux selon Claude.

### Suite possible d'AV1 (si elle le demande)
- Vrai enregistrement de rugissement (Wikimedia Commons refusait les recherches le 14 déc. : rugissements fabriqués par le jeu pour l'instant).
- Peluches de dragon (stuffed_dragon, sans animation) comme objets ou meubles.

## Liste AU (14 déc., page Vérifications : réponses de 12 h 50) — AU1 validé le 14 déc.
**Consignes (⭐ de l'onglet « Reste à faire », 14 déc.)** : AU11 aussi les petites ailes à 600 points, et lui dire s'il y a d'autres vêtements/accessoires/objets qui font voler ; AU13 faire caca sur demande (Actions) et sur les toilettes, + une fenêtre « envie de faire caca » toutes les 2 h de jeu réelles ; AU17 les autres ne voient pas non plus les bulles de l'objet « Bulles » ; AU6 trouver des bruitages pour toutes les autres interactions avec les objets ; AN+ (chaussures) : chaussures et tous les autres objets doivent pouvoir être donnés ; AI+ (fluidité) : attention à ne rien casser, certains objets sont interactifs.

### À corriger (réponses ❌, à faire quand elle le dira) — AK3, AS12, AS9, AM3, AU3 validés le 14 déc.

### Demandes « tout de suite » (champ « Autre chose », 14 déc.) — AU4 fait v198 (à valider)

### Demandes (champ « Autre chose », 14 déc.) — AU15 validé le 14 déc.

### Bugs à plusieurs (champ « Autre chose », 14 déc.) — AU17, AU18, AU19 validés ; AU5, AU21, AU22 faits v198 (à valider)
- [ ] AU23 Avec plusieurs joueurs, le jeu plante (seulement sur l'ordinateur) — **en stand-by** (15 déc. : « ça fonctionne pour le moment »).

### Plus tard (champ « Autre chose », 14 déc.)
- [ ] AU24 Compétition de tir à l'arc avec les copains.
- [ ] AU25 Jeu de tennis.
- [ ] AU26 Portail vers un autre monde + compagnon extraterrestre (seulement dans l'autre monde).
- [ ] AU27 Proposer des idées de sorts gentils et sympas avec la baguette. → 10 idées proposées le 14 déc. dans la conversation : attendre son choix.

## Liste AS (13 déc.) — validée le 14 déc. sauf AK3, AM3, AS9, AS12 (dans « À corriger » ci-dessus), reste :
(15 déc. : pas de terrasses ailleurs, elle ne le veut pas ; sol en L fait v209.)

## Liste AP (13 déc., demande dans la conversation : journal des connexions) — validée le 13 déc., reste :

## Liste AN (13 déc., demande dans la conversation : garde-robe) — validée le 13 déc., reste :
(Chaussures sur les vignettes : fait v209 ; donner les chaussures : fait v198.)

## Liste AM (13 déc., demande dans la conversation : meubles et jeux) — validée le 13 déc., reste :
À surveiller : jeux en direct à deux (baby-foot, ping-pong, hockey) : la balle peut sauter un peu si le réseau est lent.

## Liste AK (13 déc., demande dans la conversation : maisons) — validée le 13 déc., reste :
À surveiller : maisons vendues par les anciens propriétaires de terrains remboursées au prix actuel (plus bas qu’avant) ; un plan déjà modifié de la Tour du mage repart de zéro (nouvelle tour ronde).

## Liste AJ (13 déc., demande dans la conversation : monde commun à tous les joueurs) — validée le 13 déc., reste :
(Potager/lumières des autres : déjà fait, 15 déc.) Reste : décider s'il faut libérer les maisons de joueurs qui ne jouent plus (pour l'instant elles restent à eux).

## Liste AI (10 déc., page Vérifications, réponses de 19 h 30 et 19 h 35) — validée le 13 déc., reste :
Si elle veut encore plus de fluidité (AH2 validé) : identifier les ~11 800 objets encore recalculés à chaque image (gros groupes vivants : (39,12) ~950 objets, fête foraine, piscine (-90,0), chevaux, licornes) et figer/fusionner ceux qui ne bougent jamais.

## Liste AE (10 déc., page Vérifications, réponses de 15 h)
Reste :
- [ ] AE9 Textures de nouveau noires sur son téléphone : deux fuites de mémoire corrigées (crottins, chevaux des copains) ; si ça revient, noter après combien de temps et où.

## Liste AD (10 déc., page Vérifications, réponses de 14 h 30)
Demandes :
- [ ] AD5 Mode développeur, seulement pour son compte (« le big boss ») : bouton dans Actions qui partage l'écran (Vérifications à gauche, jeu à droite) ; si possible deux comptes dans la même fenêtre ; dans Vérifications, boutons « me localiser », « capture d'écran », petit enregistrement de quelques secondes. Elle demande si c'est coûteux pour Claude → répondre avant de faire.


## Cours, questions et autres matières (10 déc.)
- [ ] Mini-golf (AD8) : remplacer `QGOLF` (minigolf.js, pour l'instant mélange des listes de l'Allée des jeux) par ses exercices/leçons quand elle les enverra.
- [ ] Intégrer les cours de l'utilisatrice quand elle les envoie (photos, captures, PDF, Word ; dossier `cours/<matière>/`, marche à suivre `cours/LISEZMOI.md`, choix des jeux : JEUX.md sections 5 et 6).
- [ ] À la première autre matière que le français : décider AVEC elle si on la mélange aux jeux existants, si chaque matière a ses propres jeux/lieux, ou si on choisit la matière au début d'un jeu (JEUX.md section 6).
- [ ] Banque de questions commune (plus tard, jeu par jeu) : ranger les 28 listes par notion et par niveau pour qu'un cours ajouté serve à plusieurs jeux. Sans rien casser : chaque jeu garde ses points et son bonus du jour.

## Grands chantiers (pas commencés ou pas finis)
- [ ] Refonte de la ville : plus de maisons et de boutiques dans le centre, améliorer les anciens bâtiments (façades, toits, portes, enseignes). Déjà faits : Quartier des Galeries, plage et port, grande fête foraine unique, terrains de toutes tailles.
- [ ] Performances téléphone (Samsung A14), si ça rame encore après la v134 : alléger Nova (~200 dessins avec ses contours), regrouper les morceaux d'objets répétés par matériau (attention mémoire), alléger les contours et arbres lointains. Déjà faits : v71, v90, v93, v94, v134 (voir HISTORIQUE.md).
- [ ] Multijoueur : jeux de français à plusieurs (plus tard).

## Notes ouvertes
- N1 bis : si d'autres chemins semblent mal faits, l'utilisatrice note OÙ (nom du lieu en haut à gauche) pour les reprendre.
- Décision de l'utilisatrice : pas de chat libre entre joueurs (phrases toutes faites + rendez-vous « Allons à… », envoyés aux copains choisis, 9-10 déc.).

## Petites choses
- 14 déc. soir — Page Vérifications : AU1 validé ; règles Firebase recollées par elle (H1) ; « vrai galop » abandonné (AE+ : « ce que tu as fait me convient ») ; v187 (AV1) compagnons spéciaux.
- 14 déc. — Page Vérifications : 12 points validés (AK6, AS4-8, AS10, AS11, AS13, AT1-3) ; AK3, AM3, AS9, AS12 à corriger ; beaucoup de demandes (liste AU).
- 14 déc. — v186 (AU1) : licorne.js, getter `fly` du compagnon Alicorne : `aloftNow`→`flyCan`→`effOn`→`flyGear` relisait `pet.fly` → boucle sans fin ; garde `flyIn` (pendant la relecture, l'alicorne répond « oui »).
- 14 déc. — Page Vérifications : nouvel onglet « 📋 Reste à faire » (dev/verifications.html : `#modes`, `#list2`, `renderT`, `save2`) ; 49 tâches à faire + 2 faites dans `taches` (codes AU2-AU27 pour ses nouvelles demandes, AS+/AO+/AN+/AJ+/AI+/AE+ pour les restes, C1-C4 cours, G1-G3 chantiers, H1 à faire par elle).
- 14 déc. — v197 : nouveau fichier partage.js (après reseau2, en ligne) : bulles des copains (`bu`, AU17), barque (`lb`, AU19), fourmi montée (`an`, AU18) ; shop.js garde-robe ouverte depuis Nova/maison/armoire = seulement ce qu'on a (`WARDOWN`, `wardAll`, sauf adulte responsable, AV10).

- 2026-12-15 : validés BF2, BJ1, BJ2, BJ3, BJ5, BJ6, BJ8 (liste BJ sortie d’A_FAIRE ; BH1, BJ4, BJ7 refaits en v223 avec la liste BK).
- 2026-12-15 validés BH1, BJ7, BK1, BK3, BK5 (v223). BJ4 corrigé en v224 (fusion oubliée qui cachait le personnage spécial), en attente de validation.
- 2026-12-15 validés BJ4 (v224), BL2 (glisser), BL3, BL4 (v225). BL1 revenu ❌ (herbe sous l’eau, bord qui fait sortir) et demande « pouvoir tourner » pour BL2 : refaits en v226.
- 2026-12-15 : validés v226 BL2b (tourner l’escalier de la terrasse), BM1 (copain plus vu à travers le plancher), BM2 (bouton Réduire les menus).
- 2026-12-15 : validé v227 BL1 (nager sous l’eau dans une piscine : vue normale, herbe et bord transparents).
- 2026-12-15 : validé v228 BN1 (icônes de l’objet choisi à gauche, escaliers compris).
