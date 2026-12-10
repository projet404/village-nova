# Cours à intégrer dans le jeu

## Pour toi : comment m'envoyer un cours

Tu peux m'envoyer **ce que tu as**, de la façon la plus simple pour toi :
- **Photos ou captures d'écran** d'un cahier, d'un manuel, d'une fiche : oui, je lis le texte dessus.
  Pour que je lise bien : une page par photo, bien à plat, bien éclairée (sans ombre ni reflet), nette, prise de face, le texte en entier sur la photo. L'écriture à la main se lit aussi si elle est assez nette ; je te demanderai si un mot n'est pas clair.
- **PDF, Word (.docx), texte** : oui aussi (c'est le plus précis, mais pas obligatoire).
- Tu peux les **déposer dans le bon sous-dossier** ci-dessous, ou les **envoyer directement dans la conversation**.
- Dis-moi juste, si tu le sais : la matière, le chapitre, et si tu as une idée de jeu (« ça irait bien avec le voilier »).

Sous-dossiers : `francais/`, `maths/`, `anglais/`, `histoire-geo/`, `sciences/` (SVT, physique-chimie, techno), `autres/`.

**Vie privée** : le dépôt GitHub du jeu est public. Les documents que tu déposes ici (photos, PDF, Word…) **restent seulement sur ton ordinateur** : ils ne sont jamais envoyés sur GitHub. Seules mes fiches (fichiers `.md`, écrites avec mes mots) sont publiées. Si une photo montre un nom, une classe ou un établissement, ce n'est recopié nulle part.

## Pour Claude : de la photo au jeu

1. **Lire** chaque document (images avec Read ; PDF avec `pages` ; .docx avec le skill docx). Si un passage est illisible, demander plutôt que deviner.
2. **Écrire une fiche** `cours/<matière>/<chapitre>.md` (modèle ci-dessous), avec mes mots : jamais de copie mot à mot d'un manuel, jamais de nom d'élève, de professeur ou d'établissement.
3. **Choisir où l'intégrer** avec `JEUX.md` (section « Autres matières » et index des notions) : liste de questions d'un jeu existant, ou nouveau jeu (proposé à l'utilisatrice avant de le faire).
4. **Intégrer** (règles de CLAUDE.md : `addPts`, `BONUSJ`, couleurs `OPTC`, `NOVA_V` +1, `node --check`), tester.
5. **Tenir à jour** : la fiche (section « Intégré dans »), `JEUX.md`, `A_FAIRE.md`, `HISTORIQUE.md`, et la page Vérifications (un point « Comment tester » par jeu touché).

## Modèle de fiche

```markdown
# <Matière> — <Chapitre>
- Reçu le : <date> · Documents : <noms des fichiers ou « photos envoyées dans la conversation »>
- Niveau : 5e
- Notions : <liste courte>

## Le cours en bref (mes mots)
...

## Pièges des élèves (servent de mauvaises réponses)
...

## Questions préparées
['Question ___', 'bonne réponse', ['fausse 1', 'fausse 2']],
...

## Intégré dans
- <jeu> (<fichier>.js, liste `QXXX`), version vNNN — ou « pas encore »
```
