# Nova — ce qui reste à faire

Seulement ce qui n'est **pas fini**. Une ligne terminée et validée est retirée d'ici (son détail est dans HISTORIQUE.md). Les anciennes listes J à AB, avec tout leur détail, sont dans `ARCHIVE_A_FAIRE.md` (à ne lire que si besoin).

**Points faits, en attente de validation par l'utilisatrice** : sur la page interactive « Vérifications de Nova » (base de données de l'artifact, voir NOTES_CLAUDE.md). Ils ne sont pas recopiés ici. Quand elle répond ❌ Pas OK, le point à corriger est ajouté ci-dessous dans « À corriger ».

**14 déc. soir : elle a dit de continuer les tâches ⭐** (« continue les reste à faire de vérifications »). Urgentes faites en v195 (AW1, AV23, AV17) ; suivantes : voir ⭐ de `choix`.

**Onglet « Reste à faire » de la page Vérifications** (v. 14 déc.) : chaque point ci-dessous y est aussi (collection `taches`, mêmes codes) ; ses ⭐ « à faire maintenant » et consignes sont dans `choix` (voir NOTES_CLAUDE.md). Tenir les deux à jour ensemble.

Codes des listes : liste en cours **BD** ; la prochaine s’appellera **BE** (puis BF…).

## Liste BD (15 déc. matin, page Vérifications : réponses + champ « Autre chose ») — à faire quand elle le dira
### À corriger (❌)
- [ ] BA6 Personnages spéciaux : une photo de chaque ; pouvoir leur mettre tous les accessoires dans les mains ; Basell, Matikanetannhäuser (lui trouver un nom plus court) et Anya sans texture ; jambes bizarres en marchant (Faruzan : petits pas, jambes pas séparées ; Tartaglia, Itto, Qiqi, Ningguang) ; Jean marche à l'envers, jambes immobiles, contour noir très épais ; contour noir trop épais aussi pour Megumin, Aqua, Yor, Zooey ; carré 2D derrière Zooey.
- [ ] BC1 Vol au-dessus de la mer : encore bloquée avant les bouées, dans l'alignement du phare, sur toute la longueur.
### Maisons (BC2 validé, avec ces demandes)
- [ ] BD1 Onglet 🪜 Escaliers : photos des vrais escaliers.
- [ ] BD2 Plusieurs escaliers par étage.
- [ ] BD3 Message « L'escalier de l'étage supérieur gêne » quand on ne peut pas le poser.
- [ ] BD4 Petit palier intégré en haut des escaliers (sortir en haut même collé à un mur).
- [ ] BD5 Sortir de la maison en vue travaux/décoration : pas de perte de points ni de fenêtre « ton père est électricien ».
- [ ] BD6 Un seul menu travaux/décoration pour intérieur, jardin, terrasse ET véranda (véranda à part, plus dans le jardin).
- [ ] BD7 Piscine du jardin : plonger (pas sauter) comme à la piscine publique.
- [ ] BD8 Arbre fruitier, balançoire, banc : plus dans « Modifier ma maison » ; objets à acheter, posés avec « Modifier l'extérieur » → « ＋ Objet ».
- [ ] BD9 Erreur rouge « Cannot read properties of undefined (reading '0') — housing.js:247 ».
- [ ] BD10 Zoom des vues travaux/objets (maison et extérieur) vers l'endroit où l'on zoome, pas le centre.
- [ ] BD11 Aimant au bout des murs (murs intérieurs et véranda) pour les angles.
- [ ] BD12 Dossier des transats à l'envers (piscine publique + transats des objets).
- [ ] BD13 Chaises du salon de jardin tournées vers l'extérieur au lieu de la table.
- [ ] BD14 Escaliers payants, sauf l'escalier droit.
- [ ] BD15 Véranda : plus de bouton « Aller dans la véranda », on y entre comme dans une pièce ; la porte maison-véranda ne se voit pas de l'intérieur.
### Mer
- [ ] BD16 Sous l'eau dans la mer : eau plus transparente (voir les baleines au loin, son personnage) ; bouteilles de plongée à vendre (dans le dos) pour nager sous l'eau sans fin.
- [ ] BD17 En volant au-dessus de la mer : eau plus transparente pour voir les baleines.

## Liste BC (15 déc. nuit) — BB5, BB6, BB8, BC2, BC3, BC4, BC6 validés le 15 déc. ; BA6 et BC1 à corriger (liste BD)
- [ ] BC5 Question à lui poser : « choisir les personnages spéciaux au début du jeu » = un écran de choix au tout début d’une nouvelle partie ? (pour l’instant : onglet Personnage).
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
