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
- [ ] À confirmer : le jeu est-il fluide sur le téléphone A14 avec la v71 ?

## Liste J (8 déc., 18 h 39) — bugs
- [x] J1 à J13 corrigés le 8 déc. (v52, détail dans HISTORIQUE.md).

## Liste K (8 déc.) — demandes faites le 8 déc. (v53)
- [x] Vrai parc animalier en plein air (zoo au nord), plage sur tout le côté est, naviguer avec les voiliers, nager dans la mer, sauter les obstacles à cheval (= J16). À faire valider par l'utilisatrice.

- [x] Animalerie fermée : tous les compagnons au Parc animalier (Village des compagnons), animaux du zoo plus beaux et tous adoptables (v54). À faire valider par l'utilisatrice.
- [x] Un seul « Village des compagnons » (entrée/sortie par la boutique, enclos arrondis avec relief), animaux refaits, évolutions élémentaires (v55). À faire valider par l'utilisatrice.

## Liste J — nouveautés
- [ ] J14 Lumières de la maison : en sortant avec une lumière allumée → popup « Ton père est électricien ? » + perte de points ; éteindre rapporte des points ; allumer/éteindre 5 fois d'affilée grille l'ampoule (contre les points faciles) ; ampoules à acheter en boutique.
- [ ] J15 Licorne « classique » (blanche, crinière arc-en-ciel…) avec ailes ; on peut VOLER en licorne ; jeu de français dans le ciel : anneaux à traverser pour gagner des points.
- [ ] J17 Ranger vêtements, coiffures, accessoires, etc. dans le sac.
- [ ] J18 Voler avec jetpack, ailes, animal volant, etc.
- [ ] J19 Ponts du lac plus hauts : on doit pouvoir passer dessous en barque.
- [ ] J20 Plus de monde qui se promène et qui fait des choses : tenir un stand, caissier/caissière, soigner les chevaux, traire… et on peut tous les aider.
- [ ] J21 Crottins de cheval de temps en temps ; sur une route ou un chemin, perte de points si on ne les ramasse pas et ne les met pas au compost (bac à compost dans le jardin partagé).
- [ ] J22 Choisir le nom de son personnage, de son cheval, de son compagnon (garder les noms d'origine par défaut).
- [ ] J23 Construction de maison : dessiner soi-même les murs, pièces, escaliers, portes (garder aussi les maisons préconstruites proposées).
- [ ] J24 3 immeubles avec appartements (2 par palier), achat d'un appartement pas cher.
- [ ] J25 Toutes les 24 h : bonus points ×2 sur UN jeu de français (tous les jeux existants et futurs), qui change chaque jour, avec une annonce pour que le joueur le sache.
- [ ] J26 Fusion avec le compagnon : vrai style animal (pas seulement oreilles et queue), aussi soigné que la construction de Nova.
- [ ] J27 Verger : si on vide tous les fruits d'un coup sans en laisser aux autres → perte de points.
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

## Gros chantiers (avec l'utilisatrice, pas à pas)
- [ ] Multijoueur (Firebase, gratuit) — **code fait (v69)**, reste à faire avec l'utilisatrice (voir FIREBASE_GUIDE.md) :
  - [x] Projet Firebase « nova-jeu » créé et configuré (9 déc. : connexion e-mail/mot de passe, Realtime Database en Belgique + règles, appli web « nova », domaine adriankell4-bit.github.io autorisé), configuration dans `FIREBASE_CONFIG` (compte.js), v70 publiée.
  - [ ] Elle crée son compte en premier et devient « l'adulte responsable » (étape 6), puis test à 2 appareils (téléphone + ordinateur).
  - [x] Comptes pseudo + mot de passe, mot de passe oublié (réinitialisation par l'adulte, partie gardée), changer de mot de passe, plusieurs comptes sur un appareil, jouer sans compte.
  - [x] Sauvegarde en ligne par compte + 7 copies de secours (une par jour), protection contre les vieilles versions et contre 2 appareils en même temps.
  - [x] Joueurs visibles (tenue, coiffure, accessoires, nom au-dessus de la tête), coucou/danse visibles, phrases toutes faites en bulles, « Rejoindre » un joueur.
  - [x] Échanges et cadeaux : objets du sac, meubles, points ; donner rapporte 10 points (3 fois par jour) (= J29 en partie).
  - [ ] Plus tard : voir les copains sur le plan, montrer le cheval sous un joueur à cheval, échanger vêtements/coiffures (après J17), chat libre (à décider avec l'utilisatrice : pour l'instant phrases toutes faites seulement, plus sûr pour des enfants), jeux de français à plusieurs.
- [ ] Courrier entre joueurs (boîtes aux lettres), après le multijoueur.
- [ ] J29 Donner ou échanger tout avec les autres joueurs (donner rapporte des points) : objets du sac, meubles et points faits (v69) ; reste vêtements, coiffures, accessoires, compagnons.

## Petites choses
