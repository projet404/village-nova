# Notes de travail pour Claude (mémoire technique du projet)

À lire au début de chaque session, après `CLAUDE.md`. À compléter à chaque fois qu'on découvre un piège, une erreur ou une meilleure façon de faire. Court et concret : une ligne par leçon.

## Routine de début de session (sans que l'utilisatrice le demande)
1. `git pull` (elle téléverse parfois des fichiers directement sur GitHub : commits « Add files via upload »).
2. Lire **`VERIFICATIONS.md`** : ses réponses (✅ OK / ❌ Pas OK + ses explications).
   - ✅ OK → dans `A_FAIRE.md`, marquer « **Validé le <date>** » ; retirer le point de `VERIFICATIONS.md` (le déplacer dans la section « Déjà validé » en bas, une ligne).
   - ❌ Pas OK → ajouter le point à corriger dans `A_FAIRE.md` (nouvelle liste ou liste en cours), en citant son explication ; garder le point dans `VERIFICATIONS.md` en attendant la correction.
   - Rien de coché → ne rien changer.
3. Lire `A_FAIRE.md` (ce qui reste) et seulement la **fin** de `HISTORIQUE.md` (`tail -15`) : le début est très ancien (époque Artifact) et gros.
4. Ne lire les fichiers .js qu'avec grep puis la zone utile (ils sont gros).

## Routine de fin de série de changements
- `node --check` sur chaque .js modifié ; `NOVA_V` +1 (et `?v=` de compte.js si compte.js change) en bas d'`index.html`.
- `A_FAIRE.md` (cocher, « À faire valider »), une ligne datée dans `HISTORIQUE.md` (version, fichiers, noms de fonctions), `CLAUDE.md` si nouveau fichier/repère/règle.
- **Ajouter dans `VERIFICATIONS.md`** chaque point fait qui doit être validé par elle, avec « Comment tester » en mots simples (où aller, quoi faire, quoi doit se passer).
- Jeu ou questions ajoutés/modifiés → mettre à jour `JEUX.md` (tableaux, nombres, index des notions).
- Noter ici toute nouvelle leçon (section « Erreurs déjà rencontrées »).
- Commit en français « vNNN : liste X (résumé) » puis `git push origin main` = mise en ligne.

## Façon de travailler avec elle
- Elle n'est pas développeuse : français simple, pas de jargon, dire où aller dans le jeu pour vérifier.
- Elle donne ses retours par **listes lettrées** (T, U, V… Z, AA, AB…) : chaque point = un code (ex. « Y3 »). La liste suivante après AB est **AC**, puis AD, etc.
- Elle valide par lots ; un point n'est « Validé » que quand elle l'a dit.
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
- **Fenêtre trop haute** (I, Y6) : menus et listes doivent défiler et le bouton « Fermer » rester visible ; utiliser `placeMenu`.

## Tests dans le navigateur (Windows, app Claude)
- Serveur : `preview_start` avec le nom « nova » (`.claude/launch.json`, port 8777), puis ouvrir `http://localhost:8777/` (ou `/test-mock.html` pour les comptes, après `bash dev/mocktest.sh .` ; supprimer `test-mock.html` après).
- `dev/run.py` (Playwright, /tmp) date d'avant le passage sous Windows : préférer le navigateur intégré + `javascript_tool` (globales `pl`, `SV`, `ff(sec)` à définir si besoin).
