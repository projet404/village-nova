# Nova — ce qui reste à faire

Seulement ce qui n'est **pas fini**. Une ligne terminée et validée est retirée d'ici (son détail est dans HISTORIQUE.md). Les anciennes listes J à AB, avec tout leur détail, sont dans `ARCHIVE_A_FAIRE.md` (à ne lire que si besoin).

**Points faits, en attente de validation par l'utilisatrice** : sur la page interactive « Vérifications de Nova » (base de données de l'artifact, voir NOTES_CLAUDE.md). Ils ne sont pas recopiés ici. Quand elle répond ❌ Pas OK, le point à corriger est ajouté ci-dessous dans « À corriger ».

Codes des listes : liste en cours **AE** ; la prochaine s'appellera **AF** (puis AG…).

## À corriger (page Vérifications, réponses de 15 h 30, 10 déc.)
- [ ] AB2 (Pas OK) : à plusieurs, « dès qu'on se rapproche les images sautent, et on marche à l'envers un peu plus tard ».
- [ ] AD4 (Pas OK) : course à l'envers « ni pour les copains ni pour mon propre personnage, c'est aléatoire » → ça arrive aussi à SA Nova, pas seulement aux copies. Lien probable avec AB2 et AD3 (« le problème vient de la proximité avec les autres utilisateurs ») : chercher du côté de la collision entre joueurs (`RNET._pp`, reseau.js) qui touche la direction de Nova.
- [ ] AE7 (Pas OK) : « Code secret » (Actions) n'ouvre que le clavier des chiffres sur le téléphone → impossible de taper un code cadeau en lettres. Mettre un clavier normal (lettres + chiffres).
- [ ] AE6 (validé, remarque) : course de la plage : l'arrivée est cachée derrière une colline qu'on traverse, et la colline disparaît quand on passe l'arrivée → aplanir / déplacer la colline ou l'arrivée.

## Liste AE (10 déc., page Vérifications, réponses de 15 h)
Reste :
- [ ] AE3 bis : « vole à l'envers après le 1er anneau » : d'après elle (AD3), ça vient de la proximité avec les autres joueurs → à traiter avec AB2/AD4 ci-dessus.
- [ ] AE9 Textures de nouveau noires sur son téléphone : deux fuites de mémoire corrigées (crottins, chevaux des copains) ; si ça revient, noter après combien de temps et où.
- [ ] Si elle veut encore mieux : un vrai galop d'UN seul cheval (aucun enregistrement libre trouvé sur Wikimedia Commons ; seulement un galop de 6 chevaux mélangés).

## Liste AD (10 déc., page Vérifications, réponses de 14 h 30)
- [ ] **À faire par l'utilisatrice** : recoller les règles Firebase (`firebase-regles.json` → console Firebase → Realtime Database → Règles → Publier) : nouvelles places `codes` (codes cadeaux) et `monde/plage` (course de la plage à plusieurs).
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
