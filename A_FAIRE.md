# Nova — ce qui reste à faire

Seulement ce qui n'est **pas fini**. Une ligne terminée et validée est retirée d'ici (son détail est dans HISTORIQUE.md). Les anciennes listes J à AB, avec tout leur détail, sont dans `ARCHIVE_A_FAIRE.md` (à ne lire que si besoin).

**Points faits, en attente de validation par l'utilisatrice** : sur la page interactive « Vérifications de Nova » (base de données de l'artifact, voir NOTES_CLAUDE.md). Ils ne sont pas recopiés ici. Quand elle répond ❌ Pas OK, le point à corriger est ajouté ci-dessous dans « À corriger ».

Codes des listes : liste en cours **AT** ; la prochaine s’appellera **AU** (puis AV…).

## Liste AT (14 déc., demande dans la conversation)
Fait en v184 (à valider sur la page Vérifications : AT1, AT2) : erreur « roofH is not defined » au lancement (maison2.js), bouton 🏠 de la maison caché derrière la boussole du plan. Fait en v185 (AT3) : erreur « NOVA_START is not defined » (compte.js pas arrivé) → la page le redemande toute seule.

## Liste AS (13 déc., page Vérifications : réponses de 17 h 50)
Fait en v183 (à valider sur la page Vérifications : AK3, AK6, AM3 corrigés ; AS4 à AS13) : murs et sols un par un avec aperçu des textures, panneau de couleurs classique (objets, peau, tenues, cheveux, murs, sols), jeux à deux dans les deux sens + demandes périmées effacées, danse plus lente (saut toutes les 9,30 s), bouton 🏠 pour la fenêtre de la maison (Vendre dedans) + bouton 💡 seul, ailes cachées aux stands, licorne qui marche/vole comme toi, portes vues par tous, 7 sortes d'escaliers avec leur sens, terrasse sur les toits plats, assise des canapés, canapé d'angle contre le mur, « Maison de » une seule fois sur le plan.
Reste possible ensuite : terrasse aussi pour les autres maisons (seulement les toits plats du Quartier des Bâtisseurs pour l'instant) ; sol d'une pièce en forme de L (aujourd'hui : le rectangle autour de Nova).

## Liste AP (13 déc., demande dans la conversation : journal des connexions) — validée le 13 déc., reste :
**À faire par l’utilisatrice** : recoller les règles Firebase (nouvelle place `connexions`).

## Liste AO (13 déc., demande dans la conversation : licornes, girafe, lampadaire) — validée le 13 déc., reste :
Reste possible ensuite : bouton « Appeler ma licorne » séparé de « Siffler mon cheval » (aujourd’hui le sifflet appelle le plus proche, cheval ou licorne).

## Liste AN (13 déc., demande dans la conversation : garde-robe) — validée le 13 déc., reste :
Reste possible ensuite : donner/échanger des chaussures entre joueurs (onglet Vêtements du sac, sacvet.js) ; chaussures sur les vignettes des tenues.

## Liste AM (13 déc., demande dans la conversation : meubles et jeux) — validée le 13 déc., reste :
**À faire par l’utilisatrice** : recoller les règles Firebase (nouvelle place `monde/tables` pour jouer à deux).
À surveiller : jeux en direct à deux (baby-foot, ping-pong, hockey) : la balle peut sauter un peu si le réseau est lent.

## Liste AK (13 déc., demande dans la conversation : maisons) — validée le 13 déc., reste :
À surveiller : maisons vendues par les anciens propriétaires de terrains remboursées au prix actuel (plus bas qu’avant) ; un plan déjà modifié de la Tour du mage repart de zéro (nouvelle tour ronde).

## Liste AJ (13 déc., demande dans la conversation : monde commun à tous les joueurs) — validée le 13 déc., reste :
Reste possible ensuite : voir le potager / les lumières des maisons des autres ; décider s'il faut libérer les maisons de joueurs qui ne jouent plus (pour l'instant elles restent à eux).

## Liste AI (10 déc., page Vérifications, réponses de 19 h 30 et 19 h 35) — validée le 13 déc., reste :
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
