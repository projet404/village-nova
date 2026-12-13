# Mettre Nova en ligne avec Firebase — guide pas à pas

> ✅ Étapes 1 à 5 faites le 9 décembre (projet `nova-jeu`). Il reste l'étape 6. Ce guide sert si on doit tout refaire.

Durée : environ 15 minutes. Il faut seulement un compte Google. **Aucune carte bancaire** n'est demandée avec la formule gratuite (« Spark ») : rien ne peut donc être facturé.

---

## Étape 1 — Créer le projet

1. Va sur **https://console.firebase.google.com** et connecte-toi avec ton compte Google.
2. Clique **« Créer un projet »** (ou « Ajouter un projet »).
3. Nom du projet : par exemple `nova-jeu` → **Continuer**.
4. Google Analytics : **désactive-le** (inutile ici) → **Créer le projet**.
5. Attends la fin, puis **Continuer**.

## Étape 2 — Activer les comptes (pseudo + mot de passe)

1. Dans le menu de gauche : **Créer** (ou « Build ») → **Authentication** → **Commencer**.
2. Onglet **« Mode de connexion »** (Sign-in method) → choisis **« Adresse e-mail/Mot de passe »**.
3. Active le **premier interrupteur** seulement (pas « Lien par e-mail ») → **Enregistrer**.

> Les enfants n'ont pas besoin d'adresse e-mail : le jeu fabrique une adresse « pour de faux » à partir du pseudo.

## Étape 3 — Créer la base de données (« Realtime Database »)

1. Menu de gauche : **Créer** → **Realtime Database** → **Créer une base de données**.
   ⚠️ Bien choisir **Realtime Database**, pas « Firestore ».
2. Emplacement : **Belgique (europe-west1)** → **Suivant**.
3. Choisis **« Démarrer en mode verrouillé »** → **Activer**.
4. Ouvre l'onglet **« Règles »**, efface tout ce qui est écrit, et colle **tout le contenu du fichier `firebase-regles.json`** (dans le dossier du jeu) → **Publier**.

## Étape 4 — Récupérer la « configuration » et me la donner

1. En haut à gauche, clique la **roue dentée ⚙️** à côté de « Vue d'ensemble du projet » → **Paramètres du projet**.
2. En bas, dans « Vos applications », clique l'icône **`</>`** (Web).
3. Surnom de l'application : `nova` → **ne coche pas** « Firebase Hosting » → **Enregistrer l'application**.
4. Firebase affiche un bloc de code qui contient `const firebaseConfig = { apiKey: "...", authDomain: "...", databaseURL: "...", ... };`
5. **Copie ce bloc** et colle-le dans la conversation avec Claude. Je le mets dans le jeu.
   (Ce n'est pas un mot de passe secret : ces informations sont faites pour être dans une page web. C'est la protection de l'étape 3 qui garde la base en sécurité.)
   Si `databaseURL` n'apparaît pas dans le bloc, copie aussi l'adresse affichée en haut de la page **Realtime Database** (elle ressemble à `https://nova-jeu-default-rtdb.europe-west1.firebasedatabase.app`).

## Étape 5 — Autoriser l'adresse du jeu

1. **Authentication** → onglet **Paramètres** → **Domaines autorisés** → **Ajouter un domaine**.
2. Ajoute **`projet404.github.io`** (l'adresse du jeu sur GitHub Pages ; avant le 9 déc. c'était `adriankell4-bit.github.io`).

## Étape 6 — Devenir « l'adulte responsable » (après la mise en ligne)

1. Ouvre le jeu, choisis **« Créer mon compte »** et crée **ton propre compte en premier**.
2. Dans le jeu : bouton **« 👋 En ligne »** → onglet **« Mon compte »** → **« Devenir l'adulte responsable »**.
   Ce bouton n'existe que tant que personne ne l'a utilisé : fais-le avant d'envoyer le lien aux enfants.
3. Tu as maintenant, dans l'onglet « Joueurs », le bouton **« Gérer les comptes »**.

---

## Journal des connexions (v179)
Sur ton compte d'adulte responsable : bouton **En ligne** → onglet **Joueurs** → **« 📅 Journal des connexions »** : qui a joué, quel jour, de quelle heure à quelle heure, et le total sur 7 et 30 jours. Personne d'autre ne peut le voir. Il est gardé 60 jours.
Il faut avoir recollé les règles (`firebase-regles.json`, Étape 3 point 4) après la mise à jour v179.

## Mot de passe oublié : que faire ?

1. Toi : **En ligne → Joueurs → Gérer les comptes** → **« Réinitialiser »** à côté du pseudo de l'enfant.
2. L'enfant : sur l'écran d'accueil, **« Créer mon compte »** avec **le même pseudo** et un **nouveau mot de passe**.
3. Il retrouve toute sa partie (points, maison, compagnons…).

Pour **changer** un mot de passe qu'on connaît : En ligne → Mon compte → Changer de mot de passe.

## Revenir en arrière (partie abîmée)

Le jeu garde **une copie de chaque partie par jour de la semaine** (7 copies). En ligne → Joueurs → Gérer les comptes → **« Sauvegardes »** → **« Remettre »**. L'enfant recharge ensuite le jeu.

## Les mises à jour du jeu

Les parties sont rangées dans la base Firebase, **séparément du jeu**. Mettre le jeu à jour (nouvelle version sur GitHub) ne touche pas aux parties. Le jeu ajoute seulement de nouvelles choses aux parties existantes, il n'en retire jamais. Si un téléphone a gardé une vieille version du jeu en mémoire, il ne peut pas écraser une partie faite avec une version plus récente : il demande de recharger la page.

## Est-ce que ça peut devenir payant ?

Avec la formule **gratuite « Spark »**, Firebase ne peut rien facturer : si une limite est dépassée, la base s'arrête jusqu'au mois suivant, c'est tout. Limites pour ce jeu :

| Chose | Limite gratuite | Pour 15 à 20 joueurs |
|---|---|---|
| Joueurs connectés **en même temps** | 100 | largement assez |
| Données stockées | 1 Go | environ 2 Mo utilisés |
| Données envoyées par mois | 10 Go | environ 15 Mo par heure avec 5 joueurs ensemble ; 20 joueurs ensemble pendant des heures chaque jour pourraient s'en approcher |
| Comptes | illimité (pseudo + mot de passe) | ✔ |

Ce qui **serait payant** (et dont on n'a pas besoin) : passer à la formule « Blaze » (paiement à l'usage, demande une carte bancaire) ; les « Cloud Functions » (programmes côté serveur) ; le stockage de fichiers (« Storage », pour des photos envoyées par les joueurs) ; la connexion par SMS ; dépasser les limites ci-dessus. Aucune de ces choses n'est utilisée.

Pour surveiller : **Realtime Database → onglet « Utilisation »**.
