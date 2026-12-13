# Nova — ce qui reste à faire

Seulement ce qui n'est **pas fini**. Une ligne terminée et validée est retirée d'ici (son détail est dans HISTORIQUE.md). Les anciennes listes J à AB, avec tout leur détail, sont dans `ARCHIVE_A_FAIRE.md` (à ne lire que si besoin).

**Points faits, en attente de validation par l'utilisatrice** : sur la page interactive « Vérifications de Nova » (base de données de l'artifact, voir NOTES_CLAUDE.md). Ils ne sont pas recopiés ici. Quand elle répond ❌ Pas OK, le point à corriger est ajouté ci-dessous dans « À corriger ».

Codes des listes : liste en cours **AR** ; la prochaine s’appellera **AS** (puis AT…).

## Liste AR (13 déc., demande dans la conversation : musique de la danse)
Fait en v182 (à valider sur la page Vérifications, AR1) : nouvelle chanson de la danse (`music/danse2.mp3`, convertie depuis son fichier « audio Project 1.m4a »).

## Liste AQ (13 déc., demande dans la conversation : menu Actions en paysage)
Fait en v181 (à valider sur la page Vérifications, AQ1, AQ2) : AQ1 dernière ligne du menu Actions visible en paysage (le menu remontait tout seul après le défilement), AQ2 « Envoyer un diagnostic » réservé à son compte.

## Liste AP (13 déc., demande dans la conversation : journal des connexions)
Fait en v179 (à valider sur la page Vérifications, AP1) : journal des connexions (qui, quand, combien de temps), lisible seulement par le compte de l’adulte responsable (En ligne → Joueurs → « 📅 Journal des connexions »), gardé 60 jours.
**À faire par l’utilisatrice** : recoller les règles Firebase (nouvelle place `connexions`).

## Liste AO (13 déc., demande dans la conversation : licornes, girafe, lampadaire)
Fait en v178 (à valider sur la page Vérifications, AO1 à AO4) : compagnon Licorne avec le modèle des licornes du pré (Poulain, Licorne, Alicorne ailée qui vole), girafe et girafe cosmique refaites (zoo + compagnon), lampadaire déplacé devant les Tilleuls n°1 (et n°6), licornes qui rentrent au Pré de la licorne en volant (jamais à l’écurie), chevaux devenus licornes logés au pré.
Reste possible ensuite : bouton « Appeler ma licorne » séparé de « Siffler mon cheval » (aujourd’hui le sifflet appelle le plus proche, cheval ou licorne).

## Liste AN (13 déc., demande dans la conversation : garde-robe)
Fait en v176 (à valider sur la page Vérifications, AN1 à AN4) : jupe en pétales de la Fée papillon retournée, couleur de peau (pastilles + curseurs, onglet Personnage), toutes les couleurs de vêtements avec des curseurs, onglet Chaussures (13 paires à acheter et porter, vues par les copains).
Reste possible ensuite : donner/échanger des chaussures entre joueurs (onglet Vêtements du sac, sacvet.js) ; chaussures sur les vignettes des tenues.

## Liste AM (13 déc., demande dans la conversation : meubles et jeux)
Fait en v175 (à valider sur la page Vérifications, AM1 à AM4) : tous les meubles ont une action avec animation de Nova (toilettes, lavabo, frigo, cuisinière, bibliothèque, aquarium, plantes à arroser, boule de cristal, portail…), jeux à acheter jouables seul et à deux en ligne (échecs, dames, puissance 4, hockey de table nouveaux ; baby-foot, ping-pong ; arcade, grappin, basket, tapis de danse seul), stands de la fête à deux sans se chevaucher.
**À faire par l’utilisatrice** : recoller les règles Firebase (nouvelle place `monde/tables` pour jouer à deux).
À surveiller : jeux en direct à deux (baby-foot, ping-pong, hockey) : la balle peut sauter un peu si le réseau est lent.

## Liste AL (13 déc., demande dans la conversation)
Fait en v174 (à valider sur la page Vérifications) : AL1 bouton « 🐞 Signaler un bug » dans Actions (tous sauf l’adulte responsable) → courrier à l’adulte avec le lieu exact et ce que faisait le joueur, texte libre facultatif, « 📍 Y aller ».

## Liste AK (13 déc., demande dans la conversation : maisons)
Fait en v173 (à valider sur la page Vérifications, AK1 à AK20) : vendre maison/terrain, Travaux dans la fenêtre de la maison, murs et sols (couleurs + textures), rotation 30°, meubles rangés par sorte, couleur des objets, s’asseoir à plusieurs, plus dehors après « Poser », plantes réalistes, chaudron à potions, murs du dessous à l’étage, maison neuve sans murs intérieurs, objets au jardin, escaliers déplacés/gommés, prix terrain + maison, « Fermer » garde le plan, portes à ouvrir/fermer, tour du mage ronde à 4 étages, rejoindre un copain dans une maison, murs sans porte intégrée.
À surveiller : maisons vendues par les anciens propriétaires de terrains remboursées au prix actuel (plus bas qu’avant) ; un plan déjà modifié de la Tour du mage repart de zéro (nouvelle tour ronde).

## Liste AJ (13 déc., demande dans la conversation : monde commun à tous les joueurs)
Fait en v172 (à valider sur la page Vérifications) : AJ1 même heure jour/nuit pour tous (en ligne), AJ2 train au même endroit chez tous, AJ3 maisons, meubles, plans et terrains construits visibles chez les autres (Firebase `monde/maisons`, **règles à recoller**).
Reste possible ensuite : voir le potager / les lumières des maisons des autres ; décider s'il faut libérer les maisons de joueurs qui ne jouent plus (pour l'instant elles restent à eux).

## Liste AI (10 déc., page Vérifications, réponses de 19 h 30 et 19 h 35)
Fait (à valider sur la page Vérifications) : AI2 (haie/clôture infranchissable en volant près des boutiques Chaussures & Chapeaux et Salon de thé Tilleul) en v167 ; AI2 bis (toits des bâtiments des terrains : Glacier Banquise, autres boutiques, maisons) en v168 ; AI2 ter (survol du pré aux moutons : vaches et moutons ne repoussent plus Nova en vol, clôture du pré) en v169 ; AI2 quater (clôture de la piscine, bordures du mini-golf, clôtures des enclos du parc animalier, obstacles très bas) en v170 ; clôture de la fête foraine en v171. Si un autre bâtiment bloque encore en vol (immeubles, gare, centre commercial…), noter lequel.
Si elle veut encore plus de fluidité (AH2 validé) : identifier les ~11 800 objets encore recalculés à chaque image (gros groupes vivants : (39,12) ~950 objets, fête foraine, piscine (-90,0), chevaux, licornes) et figer/fusionner ceux qui ne bougent jamais.

## Liste AE (10 déc., page Vérifications, réponses de 15 h)
Reste :
- [ ] AE9 Textures de nouveau noires sur son téléphone : deux fuites de mémoire corrigées (crottins, chevaux des copains) ; si ça revient, noter après combien de temps et où.
- [ ] Si elle veut encore mieux : un vrai galop d'UN seul cheval (aucun enregistrement libre trouvé sur Wikimedia Commons ; seulement un galop de 6 chevaux mélangés).

## Liste AD (10 déc., page Vérifications, réponses de 14 h 30)
- [ ] **À faire par l'utilisatrice** : recoller les règles Firebase (`firebase-regles.json` → console Firebase → Realtime Database → Règles → Publier) : nouvelles places `codes` (codes cadeaux), `monde/plage` (course de la plage à plusieurs), `diag` (diagnostics, v161) `monde/maisons` (maisons partagées, v172) et `monde/tables` (jeux à deux, v175).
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
