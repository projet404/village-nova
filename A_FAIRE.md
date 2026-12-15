# Nova — ce qui reste à faire

Seulement ce qui n'est **pas fini**. Une liste entièrement validée sort d'ici (détail dans HISTORIQUE.md, anciennes listes dans `ARCHIVE_A_FAIRE.md` : ne la lire que si besoin).
Points faits en attente de validation : sur la page « Vérifications de Nova » (pas recopiés ici). Ses ❌ arrivent dans « À corriger ».
Chaque point ouvert ci-dessous est aussi dans l'onglet « Reste à faire » de la page (collection `taches`, mêmes codes ; ses ⭐ et consignes dans `choix`).

Codes des listes : dernière liste **BN** (BN1 icônes de l’objet choisi à gauche, 15 déc.) ; la prochaine s’appellera **BO** (puis BP…).

## En attente de validation (page Vérifications)
- v228 : BN1 suite (escalier choisi, y compris celui de la terrasse = icônes à gauche ↻ ⏫ 🔄 🗑️ ; icônes visibles même menus réduits) (15 déc.).
## À corriger (ses ❌)
(rien pour l'instant)

## Questions à lui répondre (avec propositions)
- [ ] AV7 Jeux coopératifs où tout le monde gagne (son idée : course de relais ; récompense quand tous les joueurs l'ont fait).
- [ ] AV9 Séparer le monde en plusieurs cartes (village, fête, mer, montagne, piscine…) : mieux, moins bien, limites ?
- [ ] AV16 Ce qui manque ou pourrait être mieux selon Claude.
- [ ] AU27 Sorts gentils avec la baguette : 10 idées proposées le 14 déc., attendre son choix.

## Demandes en attente (quand elle le dira)
- [ ] AY4 Réduire le décalage entre ce que fait un joueur et ce que voit l’autre (choix à lui demander : envoyer plus souvent = plus de données Firebase, ou réduire l’attente).
- [ ] AI+ Fluidité : mesurer sur son téléphone d’abord ; attention, certains objets sont interactifs (piste : ~11 800 objets recalculés à chaque image, figer ceux qui ne bougent jamais).
- [ ] AD5 Mode développeur pour son compte : écran partagé Vérifications / jeu, « me localiser », capture, petit enregistrement.
- [ ] AU24 Compétition de tir à l'arc avec les copains. AU25 Jeu de tennis. AU26 Portail vers un autre monde + compagnon extraterrestre.
- Idées si elle le demande : vrai rugissement de dragon, peluches de dragon (meubles) ; collisions des objets de la terrasse ; ancienne véranda du constructeur en murs modifiables.

## À surveiller / en stand-by
- AU23 Plantage à plusieurs sur l'ordinateur (stand-by : « ça fonctionne pour le moment »). AE9 textures noires sur son téléphone : si ça revient, noter après combien de temps et où. Page qui se ferme / déconnexion : `python dev/diag.py`.
- Jeux à deux (baby-foot, ping-pong, hockey) : la balle peut sauter si le réseau est lent. Maisons de joueurs qui ne jouent plus : elles restent à eux (à décider avec elle).

## Cours, questions et autres matières
- [ ] Mini-golf (AD8) : remplacer `QGOLF` par ses exercices quand elle les enverra.
- [ ] Intégrer ses cours quand elle les envoie (`cours/<matière>/`, marche à suivre `cours/LISEZMOI.md`, JEUX.md sections 5 et 6).
- [ ] Première autre matière que le français : décider AVEC elle (mélangée aux jeux, jeux/lieux à part, ou choix au début d'un jeu).
- [ ] Banque de questions commune (plus tard) : ranger les listes par notion et niveau, sans rien casser.

## Grands chantiers
- [ ] Refonte de la ville : plus de maisons et de boutiques au centre, améliorer les anciens bâtiments.
- [ ] Performances téléphone (Samsung A14) si ça rame encore.
- [ ] Multijoueur : jeux de français à plusieurs.

## Notes ouvertes
- N1 bis : si d'autres chemins semblent mal faits, elle note OÙ (nom du lieu en haut à gauche).
- Décisions : pas de chat libre entre joueurs (phrases toutes faites ; texte libre seulement « Signaler un bug » et courrier avec l'adulte, v222). Pas de terrasses ailleurs que sur les toits plats.
- 2026-12-15 v227 : validés BL2b BM1 BM2. BL1 (❌ : zoom trop près sous l’herbe, Nova à moitié dans les murs) fondmarin.js : sous l’eau, plus de limite de caméra (seulement au-dessus du fond, `camMinY`) ; `poolSeeOn/Off` (POOLSEE) rend transparents l’herbe, les allées et tout ce qui est autour de la piscine ; `VILLAGE.block` garde tout le corps couché (tête 0,9 m devant, pieds 0,5 m derrière) dans l’eau. BN1 (sa remarque sur BM2) deco.js `decoSideBtns` + classe `.side` de #decoBot/#jdBot ; plus de texte d’aide en bas (deco.js et jardeco.js). Testés hors écran.
- 2026-12-15 v228 : validé BL1. BN1 (❌ : pas d’icônes en choisissant l’escalier) deco.js : `decoBot` escalier (k:'st') et escalier de la terrasse (k:'toit') en icônes `.side` ; `body.menuMin` ne cache plus `#decoBot.side`. Testé hors écran.
