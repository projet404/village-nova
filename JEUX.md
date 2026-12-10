# 📚 Catalogue des jeux éducatifs de Nova (français et autres matières)

Ce fichier dit **où** se trouve chaque jeu éducatif, **comment** on y répond, **quelles notions** il fait travailler, combien il a de questions et combien de points il rapporte.
Il sert à décider où placer un nouveau cours : dans un jeu qui existe déjà, ou dans un nouveau jeu.

Inventaire fait le 10 déc. (version v142) : **29 jeux ou endroits avec des questions**, environ **570 questions** réparties dans **28 listes** (dans 18 fichiers .js).
À tenir à jour par Claude à chaque jeu ou question ajoutés/modifiés.

**Matières aujourd'hui** : français (presque tout) · maths : 1 (horloge de la gare) · autres matières : aucune encore (voir section 6). Les fiches de cours reçues sont dans `cours/<matière>/`.

---

## 1. Les grands jeux (une partie = une série de questions, 3 vies ❤️)

Points : « 20 +5 » veut dire 20 points pour une bonne réponse, puis 5 de plus à chaque bonne réponse d'affilée (au maximum +20 de plus).

| Jeu | Où | Comment on répond | Liste (fichier) | Nb de questions | Notions | Points |
|---|---|---|---|---|---|---|
| **Tir aux mots** | Stand de tir, fête foraine | On tire sur la cible du bon mot | `QB` (booth.js) | 45 | Homophones grammaticaux : a/à, et/est, son/sont, ou/où, ces/ses, ce/se, peu/peut… | 20 +5 |
| **Tir à l'arc** | Clairière (-38, 66), nord-ouest de la place | On tire à l'arc sur la cible de la bonne réponse | `QARC` + `QB` (arc.js) | 52 | Synonymes + homophones | 20 +5 |
| **Autos tamponneuses** (jeu de français) | Fête foraine, porte nord | On tamponne l'auto qui porte la bonne réponse | `QB` + `QARC` (fair3.js) | 52 | Homophones + synonymes | 20 +5 |
| **Tir au but** | Fête foraine | On tire dans la bonne partie du but (4 choix) | `QFOOT` (fair.js) | 22 | Conjugaison de tous les temps : passé simple, imparfait, futur, conditionnel, subjonctif, impératif, passé composé, plus-que-parfait | 20 +5 |
| **Grappin** | Fête foraine | On attrape la peluche du bon mot (4 choix) | `QCLAW` (fair.js) | 20 | Orthographe des mots, accords (participe passé, adjectif), un peu de culture (Graal, cyclope, Molière, sonnet) | 20 +5 |
| **Pêche aux canards** | Fête foraine | On pêche, dans une phrase, le mot demandé (4 choix) | `QDUCK` (fair.js) | 21 | Classes de mots (verbe, adjectif, adverbe, nom, déterminant, pronom, préposition, conjonction) et fonctions (sujet, COD, COI, compléments circonstanciels, attribut) | 20 +5 |
| **Roue de la fortune** | Fête foraine | La roue choisit un thème (et un multiplicateur), puis 3 choix | `QWHEEL` (fair.js), 6 thèmes | 34 | Figures de style, Moyen Âge, Molière, Ulysse (Odyssée), vocabulaire, accords | 20 +5, × la roue |
| **Chamboule-tout** | Fête foraine | On fait tomber l'**intrus** (4 choix) | `QCHAMB` (fair.js) | 20 | Champs lexicaux, familles de mots, groupes de verbes, classes de mots, personnages (Odyssée, Molière), mots du Moyen Âge | 20 +5 |
| **Chamboule des verbes** (AC6) | Allée des jeux, fête foraine | On vise soi-même (joystick, flèches, glisser le doigt) une pile de boîtes, puis « Lancer » (3 choix, v155) | `QCAN` (fair2.js, jeu dans allee.js) | 8 | Conjugaison | 20 par bonne réponse (+5 par série) |
| **Lancer d'anneaux** (AC6) | Allée des jeux | Viseur sur 3 bouteilles, l'anneau tombe autour de celle visée | `QRING` (fair2.js) | 7 | Pluriels en -aux/-oux | idem |
| **Cible des synonymes** (AC6) | Allée des jeux | Viseur sur 3 cibles, fléchette | `QARC` (fair2.js) | 7 | Synonymes | idem |
| **Roue des homophones** (AC6) | Allée des jeux | La roue tourne (lentement), « Stop ! » : elle s'arrête sur la case qui est devant la flèche noire au moment du clic | `QHOM` (fair2.js) | 10 | Homophones grammaticaux | idem |
| **Course de chevaux de bois** (AC6) | Fête foraine (55,75) | Viseur sur 3 trous du comptoir, on fait rouler la balle ; bonne réponse = le cheval rouge avance | `QCOURSE` (fair3.js) | 14 | Conjugaison, accords, vocabulaire du cheval | 3 par bonne réponse, +40 si on gagne (5 sinon), pas de vies |
| **Mini-golf** (AD8) | Bois au nord du tir à l'arc (-56, 80→98) | 3 trous au bout de chaque piste = 3 réponses ; viser + jauge de force, zoom ＋/－ | `QGOLF` (minigolf.js) = pour l'instant `QCAN`+`QRING`+`QARC`+`QHOM` → **à remplacer par ses leçons** | 32 | Mélange | 20 et plus (×2 en un coup, ×1,5 en 2-3 coups) |
| **Course de la plage** (AD11, seul) | Plage, départ z -95 (à cheval, son propre cheval) | 6 portes de 3 arches : passer sous la bonne réponse | `QCOURSE` (fair3.js) + `QSABLE` (plage.js) | 22 | Conjugaison, accords, vocabulaire | 6 par bonne porte, +20 à l'arrivée, +20 si tout juste |
| **Saute-mouton** | Pré aux moutons, près de la gare | On saute le mouton qui porte la bonne réponse | `QSAUTE` (gare.js) | 24 | Révision : classes, fonctions, temps, féminins, pluriels, figures | 20 +5 |
| **Accrobranche** (3 parcours) | Accrobranche | On prend la tyrolienne/le pont de la bonne réponse ; sinon on tombe | facile `QLAD[0]`+`QSAUTE` · moyen `QF` · difficile `QLAD[2]`+`QF`+`QLAC` (accro.js) | `QF` = 45 | `QF` : passé simple, subjonctif, accords du participe passé, fonctions, figures de style, synonymes, préfixes/suffixes, voix active/passive, types et formes de phrases, propositions | 20 / 30 / 45 selon le parcours, +10 |
| **Parcours CSO** (à cheval) | Carrière des écuries | On saute l’obstacle dans la bonne partie (A, B ou C, de couleur) | `QC` (stable.js) | 30 | Orthographe des mots, accents, vocabulaire : origine latine/grecque, préfixes, niveaux de langue, sens propre/figuré | 40 +10 |
| **Jeu de la piscine** | Piscine | On nage vers les bouées pour **remettre la phrase dans l'ordre** ; les bouées mal écrites font perdre une vie | `QP` (pool.js) | 20 | Construction de phrase, accords, conjugaison | 35 +10 par phrase |
| **Jeu des roses** | Roseraie du marché | On va toucher le rosier du bon mot | `QROSE` (market.js) | 16 | Homophones, accords du participe passé | 4 par rose, +15 si 7/8 ou plus |
| **Bouées du lac** | Sur le lac, en barque | On rame vers la bouée de la bonne réponse | `QLAC` (lacjeu.js) | 24 | Conjugaison (passé simple, subjonctif, futur, imparfait), accords du participe passé, classes, fonctions | 25 +5 |
| **Bouées de la mer** | En mer, en voilier | On navigue vers la bonne bouée | `QMER` (voilierjeu.js) | 23 | Conjugaison, accords, classes, fonctions, figures de style, Ulysse | 20 +5 |
| **Anneaux du ciel** | En licorne ailée (Pré de la licorne) | On vole dans l'anneau de la bonne réponse | `QSKY` (licorne.js) | 26 | Conjugaison, accords du participe passé | 20 +5 |
| **Anneaux des mots** | Étoile des mots, dans le ciel (il faut voler) | On vole dans l'anneau de la bonne réponse | `QETM` (etoiles.js) | 26 | Conjugaison, accords du participe passé | 15 +5 |
| **Course d'orientation** | Grand camping des Pins | Trouver 6 balises cachées ; une question à chaque balise | `QORI` (camping2.js) | 12 | Révision simple : synonymes, pluriels, classes, féminins, homophones | 4 par balise, +20 à la fin |

## 2. Les petites questions en fenêtre (« Questions surprises » dans le bonus du jour)

Une seule question, 3 choix, dans une fenêtre au milieu de l'écran (`askQ`, pool2.js).

| Où | Liste (fichier) | Nb | Notions | Points |
|---|---|---|---|---|
| Toboggans de la piscine (3 niveaux) | `QLAD` (pool2.js), 3 niveaux | 8 + 8 + 9 | Niveau 1 facile, niveaux 2-3 : conjugaison, accords, figures, Molière, Odyssée | 2 / 4 / 8 |
| Plongeoir | `QLAD` niveaux 2 et 3 (pool2.js) | 17 | idem | 8 |
| Papeterie des Galeries (« la dictée ») | `QPAP` (galeries.js) | 12 | Participe passé, conjugaison, orthographe, classes, COD | 6 |
| Château de sable (plage) | `QSABLE` (plage.js) | 8 | Conjugaison, pluriels, accords | 5 par tour |
| Pêche aux mots (plage) | `QPECHE` (plage.js) | 8 | Conjugaison, féminins, COD, homophones, pluriels | 6 ou 12 |
| Quiz du soigneur (Village des compagnons) | `QZOO` (zoo.js) | 24 | Conjugaison, pluriels, féminins, COD, homophones, figures, vocabulaire des animaux | 6 |
| « Aider » les habitants qui travaillent | `METQ` (metiers.js), 5 métiers | 5 × 6 | Mélange, vocabulaire du métier (lait, chevaux, fromage, fruits, fête) | 12 (5 fois par jour chacun) |
| Veillée au feu de camp | `QDEV` (camping2.js) | 8 | **Devinettes** (logique, pas vraiment du français scolaire) | 3 |
| Horloge de la gare (en attendant le train) | inventée à chaque fois (gare.js) | ∞ | **Lire l'heure, calculer une durée** (maths) | 3 |

---

## 3. Index des notions → où les trouver

| Notion | Jeux qui la font travailler |
|---|---|
| Homophones grammaticaux (a/à, et/est, son/sont…) | Tir aux mots, Tir à l'arc, Autos tamponneuses, Jeu des roses, Allée des jeux (`QHOM`), un peu au zoo et à la plage |
| Conjugaison : passé simple | Tir au but, Accrobranche, Bouées du lac, Bouées de la mer, Anneaux du ciel, Anneaux des mots, Saute-mouton |
| Conjugaison : subjonctif, conditionnel, impératif | Tir au but, Accrobranche, Lac, Mer, Ciel, Étoile des mots |
| Conjugaison : présent, futur, imparfait, passé composé | Presque partout (Allée des jeux `QCAN`, plage, zoo, papeterie, course de chevaux…) |
| Accord du participe passé | Grappin, Accrobranche, Lac, Mer, Ciel, Étoile des mots, Roses, Papeterie, Piscine |
| Classes de mots | Pêche aux canards, Saute-mouton, Accrobranche, Chamboule-tout, Lac, Mer |
| Fonctions (sujet, COD, COI, compléments, attribut) | Pêche aux canards, Accrobranche, Lac, Mer, zoo, plage |
| Pluriels / féminins | Allée des jeux (`QRING`), CSO, Saute-mouton, zoo, plage, orientation |
| Vocabulaire : synonymes, antonymes, familles, champ lexical | Tir à l'arc, Chamboule-tout, CSO, Roue, Accrobranche |
| Formation des mots (préfixes, suffixes, latin, grec) | CSO, Accrobranche |
| Orthographe des mots, accents | CSO, Grappin, Papeterie |
| Niveaux de langue, sens propre / figuré | CSO |
| Figures de style | Roue de la fortune, Accrobranche, Mer, zoo, toboggans |
| Phrase (types, formes, voix passive, propositions) | Accrobranche (`QF`), Piscine (ordre des mots) |
| Littérature et culture (Odyssée, Molière, Moyen Âge, chevaliers) | Roue de la fortune, Chamboule-tout, Grappin, Mer, toboggans |
| Autres matières | Horloge de la gare (maths : l'heure), devinettes |

---

## 4. Ce qu'on remarque (pistes)

- **Pas encore de jeu sur** : la compréhension d'un texte (lire un petit passage puis répondre), l'écriture (corriger une phrase, trouver l'erreur dans une phrase entière), le vocabulaire d'un texte étudié en classe.
- **Petites listes** (on revoit vite les mêmes questions) : Allée des jeux (7 à 10), château de sable et pêche (8), devinettes (8), orientation (12).
- **Liste un peu facile pour la 5e** : `QB` (homophones de base) est utilisée par 3 jeux (Tir aux mots, Tir à l'arc, Autos).
- **Mêmes questions à plusieurs endroits** : « pluriel de cheval », « antonyme de généreux », « je meurs de faim »… dans 4 ou 5 listes.
- Chaque jeu a sa propre liste, dans son propre fichier : c'est pour ça qu'une **banque de questions commune** (étape 2, à faire plus tard) aiderait à ajouter un cours une seule fois pour plusieurs jeux.

---

## 5. Ajouter un cours (marche à suivre)

(Détail complet, photos comprises : `cours/LISEZMOI.md`.)

**Pour toi :** mets tes fichiers de cours dans le dossier `cours/` (ou envoie-les dans la conversation), un fichier par notion ou chapitre si possible. Dis si tu as une idée de jeu.

**Pour Claude :**
1. Lire le cours, en tirer les notions et environ 15 à 30 questions (avec des pièges typiques des élèves comme mauvaises réponses).
2. Chercher la notion dans l'index (section 3) :
   - un jeu la travaille déjà → ajouter les questions à sa liste (au bon format, voir ci-dessous) ;
   - la notion est nouvelle ou demande une autre façon de répondre (texte à lire, phrase à corriger…) → proposer un nouveau jeu à l'utilisatrice avant de le faire.
3. Règles : `addPts` pour les points, ajout dans `BONUSJ` (bonus.js) si c'est un nouveau jeu, bulles du haut dans le même ordre et les mêmes couleurs que les réponses du décor (`OPTC`).
4. Mettre à jour ce fichier (listes, nombres, index des notions).

**Formats des listes :**
- 3 choix (le plus courant) : `['La question avec ___', 'bonne réponse', ['fausse 1', 'fausse 2']]` (le jeu mélange l'ordre tout seul).
- Tir au but (`QFOOT`) : `['Temps', 'Phrase avec ___ (verbe)', 'bonne', ['fausse 1','fausse 2','fausse 3']]`.
- Pêche aux canards (`QDUCK`) : `['Pêche le COD', 'La phrase entière.', 'le mot à pêcher', ['3 autres mots de la phrase']]`.
- Piscine (`QP`) : `[['morceau 1','morceau 2','morceau 3','morceau 4'], ['morceau mal écrit 1','morceau mal écrit 2']]`.
- Roue (`QWHEEL`) : `{ 'Thème': [questions à 3 choix] }` · Toboggans (`QLAD`) : `[[niveau 1],[niveau 2],[niveau 3]]` · Habitants (`METQ`) : `{ métier: [questions à 3 choix] }`.

---

## 6. Autres matières : quels jeux peuvent les accueillir

Presque tous les jeux marchent avec **n'importe quelle question à 3 choix** : il suffit de leur donner une liste de questions d'une autre matière. Rien dans leur code n'est propre au français (seuls quelques panneaux disent « jeu de français » : stand de la Roue « Français 5e » (fair.js), panneaux des autos tamponneuses (fair3.js) ; à renommer si le jeu change de matière).

| Façon de jouer | Jeux qui l'utilisent | Bien pour |
|---|---|---|
| 3 choix (bulles de couleur, bouées, anneaux, obstacles) | presque tous | **toutes les matières** : calcul, vocabulaire d'anglais, dates d'histoire, définitions de sciences… |
| Remettre dans l'ordre (+ éviter les intrus) | Jeu de la piscine (`QP`) | étapes d'un calcul ou d'une démarche, **chronologie** en histoire, phrase en anglais, étapes d'une expérience |
| Trouver un élément dans une phrase/liste (4 choix) | Pêche aux canards (`QDUCK`) | anglais (pêcher le verbe, le mot pluriel…), sciences (pêcher l'organe, l'unité…) |
| Trouver l'intrus | Chamboule-tout (`QCHAMB`) | toutes : l'intrus parmi des nombres premiers, des capitales, des mammifères… |
| Roue à thèmes | Roue de la fortune (`QWHEEL`) | un **thème par matière** sur la même roue (révisions mélangées) |
| Question inventée à chaque fois par le code | Horloge de la gare | **maths** : calcul mental, conversions, fractions, proportions (questions infinies, jamais les mêmes) |
| Petite question en fenêtre (`askQ`) | toboggans, zoo, habitants, plage… | une question de n'importe quelle matière liée au lieu (soigneur du zoo = SVT, habitants qui travaillent = maths de la vie courante…) |

**Choix à faire avec l'utilisatrice à la première autre matière** (ne pas décider seul) :
- mélanger la nouvelle matière dans les jeux existants (révisions variées), **ou** donner à chaque matière ses propres jeux et lieux (un quartier ou un bâtiment par matière : « l'école des maths », « le musée d'histoire »…), **ou** laisser choisir la matière au début d'un jeu ;
- le bonus du jour (`BONUSJ`) reste valable pour tous les jeux éducatifs, toutes matières.
