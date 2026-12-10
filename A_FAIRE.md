# Nova — ce qui reste à faire

Seulement ce qui n'est **pas fini**. Une ligne terminée et validée est retirée d'ici (son détail est dans HISTORIQUE.md). Les anciennes listes J à AB, avec tout leur détail, sont dans `ARCHIVE_A_FAIRE.md` (à ne lire que si besoin).

**Points faits, en attente de validation par l'utilisatrice** : sur la page interactive « Vérifications de Nova » (base de données de l'artifact, voir NOTES_CLAUDE.md). Ils ne sont pas recopiés ici. Quand elle répond ❌ Pas OK, le point à corriger est ajouté ci-dessous dans « À corriger ».

Codes des listes : liste en cours **AC** ; la prochaine s'appellera **AD** (puis AE…).

## Liste AC (10 déc.) — retours de la page Vérifications (à faire)
À corriger (❌, sur la page dans « Claude corrige ») :
- [ ] AC1 (= AB2) Quand plusieurs joueurs sont connectés et qu'on se met à courir, l'image du personnage « saute » encore (corrigé en v142 seulement quand on est seule). Piste : mise à jour des copies des copains (reseau.js/reseau2.js) dans la même image que la caméra, poussée entre joueurs (X3, reseau.js) qui déplace `pl` après la caméra.
- [ ] AC2 (= Y1) Volley : les déplacements sont bons, mais Nova est toujours **dos au filet**, quel que soit le côté → angle de `FACELOCK` (volley.js) inversé de 180°.
- [ ] AC3 (= T8, « tout marche bien » mais à changer) « 💬 Discuter » : choisir un ou plusieurs copains connectés comme destinataires ; plus de phrase en bulle au-dessus de la tête pour les joueurs autour ; chez le destinataire, le message s'affiche en fenêtre (de qui + le message) ; bouton « Allons à… » qui ouvre la liste des lieux du jeu pour envoyer un rendez-vous à un ou plusieurs copains.
Nouvelles demandes :
- [ ] AC4 (remarque sur Y5) Clavier de l'ordinateur, au sol et en vol : ne plus avoir à **maintenir** Maj ; marcher ou courir selon que **Verr. Maj** (verrouillage majuscule) est activé ou non (à confirmer : Verr. Maj activé = marcher).
- [ ] AC5 Croisement des chemins entre le Glacier Banquise et les Galeries mal fait : les chemins pavés se chevauchent et l'image « saute » (scintille) en passant de l'un à l'autre.
- [ ] AC6 Fête foraine : certains stands ne sont pas de vrais jeux où le personnage fait quelque chose, juste une question avec des réponses à cliquer (sans doute les 4 petits stands de l'Allée des jeux et la course de chevaux de bois, voir JEUX.md section 2) → en faire de vrais jeux (à préciser avec elle : lesquels, quel genre de jeu).

Pas encore répondu sur la page : V4 (course d'anneaux à 2), J21 (crottins et compost).

## Cours, questions et autres matières (10 déc.)
- [ ] Intégrer les cours de l'utilisatrice quand elle les envoie (photos, captures, PDF, Word ; dossier `cours/<matière>/`, marche à suivre `cours/LISEZMOI.md`, choix des jeux : JEUX.md sections 5 et 6).
- [ ] À la première autre matière que le français : décider AVEC elle si on la mélange aux jeux existants, si chaque matière a ses propres jeux/lieux, ou si on choisit la matière au début d'un jeu (JEUX.md section 6).
- [ ] Banque de questions commune (plus tard, jeu par jeu) : ranger les 28 listes par notion et par niveau pour qu'un cours ajouté serve à plusieurs jeux. Sans rien casser : chaque jeu garde ses points et son bonus du jour.

## Grands chantiers (pas commencés ou pas finis)
- [ ] Refonte de la ville : plus de maisons et de boutiques dans le centre, améliorer les anciens bâtiments (façades, toits, portes, enseignes). Déjà faits : Quartier des Galeries, plage et port, grande fête foraine unique, terrains de toutes tailles.
- [ ] Performances téléphone (Samsung A14), si ça rame encore après la v134 : alléger Nova (~200 dessins avec ses contours), regrouper les morceaux d'objets répétés par matériau (attention mémoire), alléger les contours et arbres lointains. Déjà faits : v71, v90, v93, v94, v134 (voir HISTORIQUE.md).
- [ ] Multijoueur : jeux de français à plusieurs (plus tard).

## Notes ouvertes
- N1 bis : si d'autres chemins semblent mal faits, l'utilisatrice note OÙ (nom du lieu en haut à gauche) pour les reprendre.
- Décision de l'utilisatrice : pas de chat libre entre joueurs (phrases toutes faites seulement, 9 déc.).

## Petites choses
