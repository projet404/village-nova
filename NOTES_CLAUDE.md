# Notes de travail pour Claude (mémoire technique du projet)

À lire au début de chaque session, après `CLAUDE.md`. À compléter à chaque fois qu'on découvre un piège, une erreur ou une meilleure façon de faire. Court et concret : une ligne par leçon.

## Routine de début de session (sans que l'utilisatrice le demande)
1. `git pull` (elle téléverse parfois des fichiers directement sur GitHub : commits « Add files via upload »).
2. Lire ses réponses sur la **page « Vérifications de Nova »** (artifact slug `6331d447-68e4-45a4-b0a3-2ca261da1273`, https://claude.ai/artifact/DFSZY9HnQrHCZZ5RGh3hRt) : `db_list` collection `reponses` (petit : seulement ce qu'elle a rempli). Le doc `reponses/_autre` = « Autre chose que tu as remarqué ».
   - `r:"ok"` → `db_write` merge `items/<id>` : `etat:"valide"`, `valide_le:"AAAA-MM-JJ"` ; supprimer `reponses/<id>` ; noter « validé » dans HISTORIQUE.md (une ligne pour le lot).
   - `r:"ko"` → ajouter le point dans `A_FAIRE.md` « À corriger » avec son explication (`note`) ; merge `items/<id>` : `etat:"a_corriger"`, `retour:<sa note>` ; supprimer `reponses/<id>`.
   - Après correction d'un point « a_corriger » → merge `items/<id>` : `etat:"a_verifier"`, `version:"vNNN"`, `test` mis à jour, retirer `retour` (`{"__delete__":true}`).
   - `_autre` non vide → recopier dans `A_FAIRE.md` (À corriger / Demandes), puis vider sa `note`.
   - Toujours `db_get`/`db_list` avant `db_write` (il faut `ifVersion` pour un doc existant).
3. Lire `A_FAIRE.md` (court : seulement ce qui reste) et la fin de `HISTORIQUE.md` (`tail -5`). Ne pas lire `ARCHIVE_A_FAIRE.md` ni le début d'HISTORIQUE (anciens, gros).
4. `JEUX.md` seulement si on touche un jeu de français ou un cours.
5. Ne lire les fichiers .js qu'avec grep puis la zone utile (ils sont gros).

## Routine de fin de série de changements
- `node --check` sur chaque .js modifié ; `NOVA_V` +1 (et `?v=` de compte.js si compte.js change) en bas d'`index.html`.
- **D'office, sans qu'elle le demande, même pour une petite série** (le dire en une ligne dans la réponse).
- `A_FAIRE.md` : retirer ce qui est fait (le détail va dans HISTORIQUE.md) et l'ajouter en bas d'`ARCHIVE_A_FAIRE.md` (une ligne datée par point : code, titre, version) ; une ligne datée dans `HISTORIQUE.md` (version, fichiers, noms de fonctions) ; `CLAUDE.md` si nouveau fichier/repère/règle.
- **Ajouter sur la page Vérifications** chaque point fait à valider : `db_write` set `items/<code>` avec `{code, titre, test, groupe, deux (2 appareils), ordre (après le plus grand existant), etat:"a_verifier", version:"vNNN", ajoute:"AAAA-MM-JJ"}`. `test` = « Comment tester » en mots simples (où aller, quoi faire, ce qui doit se passer), commence par une majuscule. id du doc = code sans espaces ni « / ».
- La page elle-même : source `dev/verifications.html` ; la republier avec publish_files (slug ci-dessus) si on la modifie.
- Jeu ou questions ajoutés/modifiés → mettre à jour `JEUX.md` (tableaux, nombres, index des notions, matières) et la fiche `cours/<matière>/<chapitre>.md` concernée (« Intégré dans »).
- Cours reçu (photos, captures, PDF, Word) → suivre `cours/LISEZMOI.md` : fiche avec mes mots, jamais de copie de manuel ni de nom d'élève/prof/établissement ; les documents d'origine ne vont pas sur GitHub (`.gitignore`).
- Noter ici toute nouvelle leçon (section « Erreurs déjà rencontrées »).
- Commit en français « vNNN : liste X (résumé) » puis `git push origin main` = mise en ligne.

## Façon de travailler avec elle
- Elle n'est pas développeuse : français simple, pas de jargon, dire où aller dans le jeu pour vérifier.
- Elle donne ses retours par **listes lettrées** (T, U, V… Z, AA, AB…) : chaque point = un code (ex. « Y3 »). La liste suivante après AB est **AC**, puis AD, etc.
- Elle valide par lots, sur la page Vérifications ; un point n'est « Validé » que quand elle l'a dit.
- Plusieurs points « à 2 appareils » (multijoueur) : elle teste avec téléphone + ordinateur.
- Changement de `firebase-regles.json` → lui rappeler de recoller les règles dans la console Firebase (elle sait le faire, voir FIREBASE_GUIDE.md).
- Elle joue surtout sur un **téléphone Samsung A14** (petite mémoire graphique) : toujours penser au téléphone.

## Style de code du projet
- JavaScript sans build, sans modules : tout est global, noms courts (`SV`, `pl`, `CTXP`, `VILLAGE`…), fichiers chargés dans l'ordre de `NOVA_START`.
- Pour modifier le comportement d'un fichier plus ancien depuis un fichier plus récent : **envelopper** la fonction globale (`const old=f; f=function(...){...; return old(...)}`), comme vol.js avec `roofH`, fusion.js avec `snapNpc`.
- Nouveaux lieux : registres `ZONEX` / `DESTX` (village.js), pas de modification de camping.js / plan.js.
- Nouvelles actions : `CTXP.push(()=>[{label,fn,prio}])` ; `air:1` si l'action est possible en vol.
- Nouveaux chemins : `pathLink` (réserve le terrain avec `occ`).
- Nouveau jeu de français : `addPts` + entrée dans `BONUSJ` (bonus.js) + bulles `fairOpts` dans le même ordre et les mêmes couleurs (`OPTC[i]`) que dans le décor.
- Objets retirés pour de bon : `freeObj`, jamais `remove` seul.
- Nouveau champ de sauvegarde : `SV.x=SV.x||défaut` au chargement ; jamais renommer/supprimer/renuméroter.

## Erreurs déjà rencontrées (ne pas recommencer)
- **Chevaux du club** : bloqués à la carrière (x 62→123, z -18→70) par stable.js ; tout jeu à cheval ailleurs doit demander `ownHorse(h)` (course de la plage).
- **Écouteur posé sur une fonction** (`addEventListener('click',checkCode)`) : remplacer la fonction globale ne change rien ; passer par un écouteur en capture sur `document` (codes cadeaux).
- **Ajouter des points à `BIGF.poly`** décale les numéros de `BIGF.gaps` (entrée est, AD10).
- **Toit caché « quand on est dedans »** : tester aussi la hauteur (`pl.position.y`), sinon le toit disparaît quand on vole au-dessus (AD7). Idem pour `CAMBOX` (champ `h`).
- **Collision entre joueurs sur deux appareils** (AE1) : si chacun pousse l'autre sur son écran, ça fait du ping-pong (image qui saute, copies qui reculent). Ne pousser personne : annuler seulement la partie du pas de celui qui avance vers l'autre.
- **`sed -i` sous Git Bash** enlève les CR des fichiers CRLF (reseau2.js) : vérifier `git diff --stat` et remettre les CRLF.
- **Sons enregistrés** : chercher sur Wikimedia Commons (API, `list=categorymembers` « Audio files about horses », licences via `prop=imageinfo&iiprop=extmetadata`) ; CC0 / domaine public de préférence ; CC BY = crédit dans `sons/CREDITS.md` + menu du son. Découper les coups avec numpy + ffmpeg (scratchpad), un seul petit MP3 « planche » lu par tranches (`src.start(t,offset,durée)`).
- **Roue / viseur « Stop »** (AE2) : décider la réponse au moment du clic (la case devant la flèche) ; une roue qui continue après le clic donne « la réponse d'après ».
- **Copie d'un copain collé à soi** (AB2/AD4, v157) : la prévision (vitesse × temps) faisait rentrer la copie dans Nova puis reculer au paquet suivant ; et le sens des jambes calculé d'après la rotation adoucie de la copie croyait « reculer » pendant les virages. Près de soi pas de prévision ; sens des jambes d'après `o.r` reçu. Tester avec `FBMOCK.setAt('monde/joueurs/<id>',…)` en boucle (paquets toutes les 0,22 s) et mesurer recul/phase.
- **VRAIE cause d'AB2/AD4** (v158, après 3 essais ratés) : les positions des copains arrivent toutes les 0,22 s mais irrégulièrement ; « deviner » (dernière position + vitesse × temps) donnait une copie qui allait de 2,5 à 18 m/s par à-coups, et Nova bloquée contre elle sautait aussi. Solution des jeux en ligne : rejouer les positions reçues avec un petit décalage (heure d'envoi `ms`, tampon `o.buf`, retard `o.D` ajusté au réseau et qui change en douceur). Toujours MESURER la vitesse image par image de la copie (faux copain `FBMOCK.setAt` avec retards au hasard, panneau Navigateur affiché) avant de corriger.
- **Cache pendant les tests** (10 déc.) : réutiliser un numéro `NOVA_V` déjà essayé plus tôt dans la session = le navigateur garde l'ancien fichier (fonction « not defined »). Pour les tests, mettre un numéro jamais utilisé dans `test-mock.html` seulement (ex. 9160).
- **Placer une décoration sur un modèle** (couronne du canard AG2) : ne pas deviner avec la hauteur et la longueur de la boîte ; prendre le point le plus haut des sommets (`farmTop`) et l'accrocher à la partie qui bouge (corps).
- **Collines du bord** (AE6) : placées en cercle autour d'un terrain carré → elles débordent dans les coins. Tout ce qui est « au-delà du bord » doit être testé contre le carré `BOUND`, pas contre un rayon.
- **Faux copain trop gentil** (AB2, v160) : tester la copie d'un copain avec de VRAIS défauts de réseau : paquets qui arrivent 0,3 à 1 s en retard (en gardant l'ordre) et paquets perdus. Avec seulement une heure d'envoi irrégulière, tout semblait parfait alors que la copie reculait de 116 m/s sur son téléphone. Une copie ne doit jamais aller plus loin que le dernier paquet reçu (sinon elle doit reculer après), et un trou entre deux paquets n'est pas forcément un arrêt (regarder la vitesse envoyée).
- **Prévoir la position d'un copain** : limiter l'avance, sinon à l'arrêt la copie revient en arrière avec l'animation de course (« court à l'envers », AD4).
- **Tests dans le panneau Navigateur caché** : les images ne défilent presque pas (caméra « ailleurs », lancers jamais finis). Afficher le panneau (`show_pane` preview) avant de tester une animation.
- **Enseigne des stands** (y≈2,6, devant) : elle cache tout ce qui est plus haut que ≈2,3 m au fond du stand ; mettre les mots sous les cibles.
- **Poussée entre joueurs par petits pas** (X3) = image qui saute dès qu'on se rapproche ; il faut remettre au bord d'un coup (AD1).
- **Bandes de sol qui se croisent à la même hauteur** (ex. rues des Galeries à y=.017) : scintillement. Mettre la rue secondaire un peu plus haut (y=.027) et l'arrêter au bord de la grande rue (AC5).
- **Copies des joueurs en ligne qui avancent par bonds** : un simple lerp vers la dernière position reçue reste en retard puis rattrape. On envoie la vitesse (`vx/vz`) et on prévoit la position (AC1, reseau.js).
- **« Dos au filet » au volley** : vérifier l'angle selon la position réelle, pas seulement l'équipe ; empêcher de changer de camp (AC2).
- **Nom global redéfini** (v141, AA1) : etoiles.js a redéfini `starGeo` d'items.js → étoiles du Lynx astral, accessoires et meubles devenus de longues barres. Avant de créer une fonction globale : `grep -n "function nom\|nom=" *.js`.
- **Fonction d'un fichier chargé plus tard** (v122) : papillon.js utilisait `rod` de fair.js (chargé après) → `rod is not defined`. Ne pas appeler au chargement une fonction d'un fichier plus bas dans `NOVA_START` (faire une copie locale ou attendre).
- **Objet figé avec le décor** (T3 licorne noire/incomplète, I1 portail) : `mergeCells` (camping.js) fusionne tout ce qui est dans la scène avant lui. Tout objet qui bouge, créé avant camping.js, va dans la liste `dyn`.
- **Copies de Nova** (v130) : les habitants avaient les ailes de la fusion, car `snapNpc` copie le modèle actuel de Nova. Tout ce qu'on accroche à Nova doit être retiré pendant la copie.
- **Liste vide** (v122) : plan.js faisait `startsWith` sur un nom vide (aucun copain en ligne) → toujours prévoir une liste vide / une valeur absente.
- **Hauteur d'obstacle non mesurable** (V2) : arbres instanciés, clôtures → `ht`=Infinity ; en vol, passage au-dessus à `FLYOVER`.
- **Mémoire graphique du téléphone** (v134) : écran noir après une longue partie car rien n'était libéré → `freeObj`, images réduites si `GFX.low`.
- **Caméra qui « saute »** (v142, AB2) : un `lerp(min(1,dt*k))` dépend de la fluidité de l'image ; à grande vitesse ça se voit. Utiliser `exp(-dt*k)` ou suivre exactement.
- **Piège ASI** : une ligne qui commence par `[` ou `(` après une ligne sans `;` doit commencer par `;`.
- **Ordre des réponses** (R3) : tir à l'arc avait les réponses inversées entre les bulles du haut et les panneaux. Vérifier l'ordre gauche→droite vu par le joueur.
- **Cache du navigateur** : sans `NOVA_V` incrémenté, les tests (et les téléphones) gardent les anciens .js.
- **Surface à l'envers** (N1) : allée du lac invisible → vérifier le sens des faces d'une nouvelle surface plate (ou `side:DoubleSide`).
- **Fins de ligne** : `HISTORIQUE.md` est en CRLF (Windows), les autres fichiers en LF. Un script qui réécrit un fichier doit garder ses fins de ligne, sinon tout le fichier apparaît modifié dans git (`git diff --stat` pour vérifier).
- **Page Vérifications ouverte en local** (10 déc.) : `dev/verifications.html` n'est que la source ; ouverte depuis le disque ou GitHub Pages, elle n'a pas de base (`claude.use` absent) → elle renvoie vers https://claude.ai/artifact/DFSZY9HnQrHCZZ5RGh3hRt. Toujours donner ce lien à l'utilisatrice, jamais le chemin du fichier.
- **Fenêtre trop haute** (I, Y6) : menus et listes doivent défiler et le bouton « Fermer » rester visible ; utiliser `placeMenu`.

- **Bug impossible à reproduire chez moi** (AB2, 5 essais) : ne plus deviner. Diagnostic v161 : elle appuie sur Actions → « 🐞 Envoyer un diagnostic » (les deux appareils envoient leurs 20 dernières s), puis `python dev/diag.py <scratchpad>` lit `diag/` en public (images lentes, sauts de Nova/caméra, vitesse et recul des copies, retards des paquets, captures). Colonnes : champ `hd` de chaque envoi.

- **VRAIE cause d'AB2** (v162, trouvée en 1 fois avec le diagnostic après 5 essais à l'aveugle) : remettre un objet en place avec `quaternion.copy(sauvé)` change ses angles (`rotation`) quand y dépasse ±π/2 : (0,2,51,0) devient (π,0,63,π), même orientation. Si un autre code remet ensuite seulement `rotation.y`, l'objet est RETOURNÉ. Pour sauver/remettre un objet dont on modifie ensuite `rotation.y` (Nova `pl`, articulations), toujours sauver `rotation.clone()` et remettre `rotation.copy()`.

## Tests dans le navigateur (Windows, app Claude)
- Serveur : `preview_start` avec le nom « nova » (si le port 8777 est pris par une autre conversation : « nova2 », port 8782) (`.claude/launch.json`, port 8777), puis ouvrir `http://localhost:8777/` (ou `/test-mock.html` pour les comptes, après `bash dev/mocktest.sh .` ; supprimer `test-mock.html` après).
- `dev/run.py` (Playwright, /tmp) date d'avant le passage sous Windows : préférer le navigateur intégré + `javascript_tool` (globales `pl`, `SV`, `ff(sec)` à définir si besoin).
- **Python sous Windows** : `open(p,'w')` écrit des fins de ligne CRLF et `sed -i 's/\r$//'` les enlève : vérifier `git diff --stat` (doit être petit) ; écrire avec `newline=''` et garder les fins de ligne d'origine du fichier (HISTORIQUE.md = CRLF, A_FAIRE.md = LF).
- **Temps d'image plafonné** (`dt=Math.min(.1,…)`, AH1) : bien pour la physique, faux pour une horloge qui doit suivre le temps réel (lecture des copies des copains) : sur un téléphone à 4 images/s, tout va au ralenti et prend du retard. Utiliser le vrai temps écoulé. Les diagnostics (`python dev/diag.py`) donnent les images/s du téléphone et l'irrégularité du réseau : s'en servir pour régler le faux réseau des tests.
- **Mesurer sur SON téléphone** (AH2) : branché en USB, `adb forward tcp:9333 localabstract:Terrace_devtools_remote` (Samsung Internet), puis `http://127.0.0.1:9333/json` (127.0.0.1, pas localhost) → onglet `village-nova` SEULEMENT (ne pas regarder ses autres onglets) → WebSocket : `Runtime.evaluate` et `Profiler.start/stop` (script node dans le scratchpad). Le PC trompe : un changement plus rapide sur PC peut être plus lent sur le téléphone (ajouter des champs à des milliers d'objets three.js les ralentit).
- **Décor fusionné** (`mergeStatic`, fair.js) : les objets d'origine RESTENT dans la scène sur la couche 31 (masque 2147483648 : comparer avec `>>>0`). perf.js (v164) les fige. Ne jamais figer un objet vide (cible de lumière, repère, groupe qui recevra des objets). Vérifier un changement de rendu en comparant deux images au même instant, avec/sans (`readRenderTargetPixels` sur une petite cible) : deux rendus de suite sont identiques, donc toute différence vient du changement.
- **Traverser les murs sur téléphone** (AH2, v165) : `collide` repousse vers la face la plus proche ; si le pas dépasse le rayon (0,28 m), le centre passe la moitié d'un mur fin et Nova ressort de l'autre côté. Course 8,4 m/s × dt plafonné 0,05 = 0,42 m. Le pas est découpé (morceaux ≤ 15 cm, game.js) ; tout nouvel objet rapide qui utilise `collide` doit faire pareil.
- **Tests dans le navigateur** (10 déc.) : elle préfère tester elle-même (ça consomme trop) : ne plus lancer de test navigateur sauf si elle le demande ; `node --check` + raisonnement suffisent.
- **Données partagées dans Firebase** (AJ3, v172) : Firebase transforme les tableaux (tableau vide = absent, trous = objet) ; envoyer meubles, plans et réglages en **texte JSON** (`JSON.stringify`), comme `saves/`.
- **Même endroit sur tous les appareils** (AJ3) : `h.id` des maisons dépend de l'ordre de création (les maisons des terrains sont créées au chargement selon la sauvegarde) → ne pas s'en servir pour placer une chose que les autres joueurs doivent voir au même endroit ; utiliser `h.rid` (housing.js). Tout ce qui doit être pareil chez tous (train, heure) : le calculer à partir de `NOWS()` plutôt qu'avancer image par image.
- **Surface qui clignote d'une autre couleur sur téléphone** (AI1) : une surface posée à 1-2 cm au-dessus du sol d'herbe (immenses triangles) se dispute avec lui (profondeur moins précise sur téléphone) ; le sol a un décalage de profondeur en mode téléphone (`groundOfs`, village.js). Toute nouvelle surface plate posée sur une AUTRE surface que le sol : la mettre au moins 1 cm au-dessus ou lui donner `polygonOffset` (comme `pathMat`, lac.js).
- **Obstacle bas infranchissable en vol** (AI2) : la hauteur d'un obstacle est mesurée au premier contact par un rayon (`colTop`, effets.js) qui peut rater (→ `FLYOVER` 11 m). Pour un obstacle dont on connaît la hauteur, la donner tout de suite : `COL[COL.length-1].ht=…` juste après `colBox`/`colCirc` (fait pour les haies et clôtures des terrains, `lotFrame`, et les bâtiments des terrains, `lotAt` : `Box3.setFromObject` du groupe du bâtiment).
- **Animaux qui poussent Nova** (AI2 ter, pré, gare.js) : une poussée faite à la main (hors `collide`) doit ignorer Nova quand elle est plus haute que l'animal (`p.y`), sinon on ne peut pas les survoler.
- **Survol (AI2, v167-170)** : trois façons de bloquer Nova en vol à vérifier pour tout nouvel obstacle : 1) `colBox`/`colCirc` sans `ht` (mesure par rayon, ratée → 11 m) ; 2) poussée faite à la main sans regarder `p.y` (animaux du pré, `zooCol`) ; 3) obstacle plus bas que 10 cm au-dessus du sol = « non mesurable ». Donner `ht` à la création.
- **Matériau `T()` cloné** (AK, couleur des objets) : `ShaderMaterial.clone()` copie les uniforms ; les partagés (lumière `uL`, temps, brume) ne bougent plus. Après un clone, remettre `uniforms=Object.assign({},ancien.uniforms,{uCol:…})`.
- **`persistRoom` remplaçait tout `SV.houses[type]`** : tout nouveau réglage d'une maison (plan, portes `dz`…) doit rester dans le même objet ; `persistRoom` ne touche plus que `items`.
- **Bouton relié à la fonction d'origine** (`$('pOk').addEventListener('click',confirmPlace)`) : envelopper `confirmPlace` ne change pas le bouton ; ajouter un écouteur (capture si on doit remplacer l'action, comme le jardin).
- **Python sous Windows change les fins de ligne** : `io.open(p,'w')` écrit des CRLF ; toujours `newline=''` (lecture ET écriture) pour garder le fichier tel quel, puis `git diff --stat` (une ligne changée ne doit pas réécrire tout le fichier).
- **Nouveaux meubles (FURN)** : ils sont ajoutés par jeux2.js, qui doit rester chargé après bag2.js (Malle) ; tout futur ajout = dans un fichier chargé encore après, jamais au milieu.
- **Look du personnage hors tenue** (AN, v176) : peau et chaussures passent par `lookX(L)` (garde.js) ; tout endroit qui fait `applyChar` + `applyOutfit` d'un autre look (vignettes, `snapNpc`, retour au joueur) doit aussi appeler `lookX`, sinon la peau/les chaussures du joueur passent sur la copie (ou se perdent).
- **Ajouter à la scène entre lac.js et camping.js** (AO1) : `mergeCells(PK.n0,…)` de camping.js fige tout ce qui a été ajouté à `S` après lac.js (sauf la liste `dyn`). Un objet qui bouge recréé dans un fichier de cette zone (ex. le compagnon refait dans licorne.js) doit l'être plus tard : `VILLAGE.anim` qui attend `typeof planGo==='function'`, ou être mis dans `dyn`.
- **Lampadaires d'une rue** (AO3) : vérifier qu'ils ne tombent pas devant le portail d'un terrain (`lampPost` a une collision) : les placer entre les maisons.
- **Taches répétées sur un modèle** (AO2) : cellules de Voronoï avec distance « en boucle » (raccord parfait), points de départ bien espacés (sinon coins crème bizarres) ; régler `ur` de `zSweep` = longueur × répétition en v / tour pour garder des taches rondes. On peut vérifier une texture sans navigateur : node + faux canvas → .ppm → PIL.
- **Nom déjà déclaré dans un autre fichier** (v173→v177, `leafM` de maison2.js contre farm.js) : `node --check` ne le voit PAS (il vérifie un fichier seul), mais dans le jeu le fichier entier ne se charge pas. Après tout nouveau `const`/`let`/`function` en haut d'un fichier : `node dev/doublons.js` (doit n'afficher que « Fichiers vérifiés »). Préfixer les noms d'un nouveau fichier (`m2…`, `gm…`).
- **Temps de jeu** (AP, v179) : un téléphone en veille garde parfois la connexion Firebase plusieurs minutes ; pour mesurer le vrai temps de jeu, fermer la ligne sur `visibilitychange` (page cachée) et en ouvrir une nouvelle au retour, puis fusionner à l'affichage les lignes à moins de 3 min d'écart.
- **Menu qui remonte tout seul** (AQ1, v181) : un MutationObserver sur `hidden` dans tout le `body` se déclenche plusieurs fois par seconde (boutons contextuels) ; une fonction de placement appelée là ne doit pas remettre les styles à zéro (ça perd le défilement). Ne replacer qu'à l'ouverture, et garder `scrollTop`. Le 1er essai (v180, à l'aveugle) visait une mauvaise cause : demander d'abord ce qu'on voit exactement en faisant défiler.
- **`VILLAGE.anim` reçoit l'heure `t`, pas le temps écoulé** (game.js `VILLAGE.anim.forEach(f=>f(t))`) : pour faire quelque chose toutes les X s, comparer avec `performance.now()`, pas `t-=dt`.
- **Action contextuelle introuvable** (AK6) : seules les 2 actions de plus forte `prio` sont montrées ; une action secondaire d'un objet (couleur) est cachée par « Utiliser/S'asseoir ». Pour une option toujours visible, un petit bouton à part (`#cpDot`, couleurs.js).
- **Demande en ligne lue une seule fois** (AM3) : un `get()` à l'ouverture ne voit pas ce qu'un copain fait après ; écouter (`on('value')`) tant que la fenêtre est ouverte, et retirer ce qu'on a écrit quand on part (pas seulement `onDisconnect`, qui ne marche qu'à la vraie déconnexion).
- **Hauteur d'assise** (AS11) : la deviner d'après la hauteur totale du meuble met les jambes dans le coussin ; la mesurer avec un rayon vers le bas au milieu du siège (`furnTop`, plan.js).
- **Meuble dont le modèle n'est pas centré** (canapé d'angle) : utiliser le centre de sa boîte (`Box3`) pour le caler contre les murs, pas son point d'origine.
- **Envelopper une fonction d'un fichier chargé APRÈS** (v184, AT1) : maison2.js faisait `const _rh=roofH` alors que `roofH` vient de vol.js (chargé après) → ReferenceError, toute la fin du fichier ignorée. Avant d'envelopper, vérifier l'ordre dans `NOVA_START` ; sinon mettre l'enveloppe dans le fichier qui définit la fonction. Boutons ronds à droite : la boussole `#compass` occupe le haut (70→148 px ordinateur, 118→196 px téléphone).
- **« NOVA_START is not defined »** (v185, AT3) : compte.js pas arrivé (mise en ligne GitHub Pages en cours, réseau). index.html redemande compte.js tout seul ; la liste des fichiers s'appelle maintenant `NOVA_LIST`.
- **Getter qui appelle une fonction qui relit ce getter** (v186, AU1) : `pet.fly` (alicorne) → `aloftNow` → `flyCan` → `effOn('vol')` → `flyGear` → `pet.fly` = « Maximum call stack size exceeded », jeu figé. Avant de faire d'une propriété un getter calculé, chercher qui la lit (`grep -n "\.fly\b"`) ; sinon une garde de réentrée.
