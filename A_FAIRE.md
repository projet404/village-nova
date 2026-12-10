# Nova — ce qui reste à faire

Seulement ce qui n'est **pas fini**. Une ligne terminée et validée est retirée d'ici (son détail est dans HISTORIQUE.md). Les anciennes listes J à AB, avec tout leur détail, sont dans `ARCHIVE_A_FAIRE.md` (à ne lire que si besoin).

**Points faits, en attente de validation par l'utilisatrice** : sur la page interactive « Vérifications de Nova » (base de données de l'artifact, voir NOTES_CLAUDE.md). Ils ne sont pas recopiés ici. Quand elle répond ❌ Pas OK, le point à corriger est ajouté ci-dessous dans « À corriger ».

Codes des listes : liste en cours **AH** ; la prochaine s’appellera **AI** (puis AJ…).

## Liste AH (10 déc., réponses de 17 h)
Demandes :
- [ ] AH2 Téléphone lent (≈ 9-11 images/s, même à la plage) et textures qui « sautent » un peu, seulement sur le téléphone. **Cause mesurée sur son A14 (profileur, 10 déc.)** : ~32 000 objets dans la scène ; à chaque image, `updateMatrixWorld` de three.js les recalcule TOUS (43 % du temps, ~45 ms) et le tri caméra (`projectObject`) les parcourt (20 %) ; pixels, ombres, distance de vue : presque sans effet. Essais ratés : recalcul seulement si l'objet a bougé (plus lent sur le téléphone : champs ajoutés à 32 000 objets) ; cacher les groupes à plus de 120 m (−15 ms seulement). Piste : figer pour de bon le décor qui ne bouge jamais (`matrixAutoUpdate=false`, `S.matrixAutoUpdate=false`, `matrixWorldAutoUpdate=false` sur les groupes immobiles) et fusionner davantage de petits objets ; trouver d'abord QUELS groupes font les 32 000 objets.

## Liste AE (10 déc., page Vérifications, réponses de 15 h)
Reste :
- [ ] AE9 Textures de nouveau noires sur son téléphone : deux fuites de mémoire corrigées (crottins, chevaux des copains) ; si ça revient, noter après combien de temps et où.
- [ ] Si elle veut encore mieux : un vrai galop d'UN seul cheval (aucun enregistrement libre trouvé sur Wikimedia Commons ; seulement un galop de 6 chevaux mélangés).

## Liste AD (10 déc., page Vérifications, réponses de 14 h 30)
- [ ] **À faire par l'utilisatrice** : recoller les règles Firebase (`firebase-regles.json` → console Firebase → Realtime Database → Règles → Publier) : nouvelles places `codes` (codes cadeaux), `monde/plage` (course de la plage à plusieurs) et `diag` (diagnostics, v161).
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
