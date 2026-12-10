# Nova — tout ce qui peut s'acheter ou se donner (codes cadeaux)

Fichier à tenir à jour quand on ajoute une catégorie d'objets. Le jeu construit lui-même la liste détaillée (noms) à partir des tableaux ci-dessous : pas besoin de recopier chaque objet ici.

| Catégorie (fenêtre « Créer un code cadeau ») | Tableau (fichier) | Où c'est gardé dans la sauvegarde | Remarque |
|---|---|---|---|
| Points | — | `SV.pts` | jusqu'à 100 000 par code |
| 👗 Tenue | `OUT` (nova.js) | `SV.own.o` (numéros) | |
| 💇 Coiffure | `HAIRS` (nova.js) | `SV.own.h` | |
| 🎀 Accessoire | `ACC` (items.js) | `SV.own.a` | |
| 🐾 Compagnon | `PETS` (pets.js, zpets.js, papillon.js) | `SV.own.p` | |
| 🪑 Meuble | `FURN` (furn.js) | `SV.inv[numéro]` = combien | va dans le sac, onglet Meubles |
| 🎒 Objet du sac | noms de `SNACKS` (snack.js) + Seau de lait, Fromage, Pot de miel, Baies sauvages, Ampoule | `SV.bag[nom]` = combien | |

Pas encore donnables par code : maisons (`SV.own.H`), chevaux (`SV.horses`), couleurs des yeux (`SV.own.e`), graines du potager. Pour en ajouter : `giftCats()` et `giftApply()` dans cadeaux.js.

Codes : Firebase `codes/<6 chiffres>` = `{r: cadeau, to: {uid:true} ou all: true, n: texte, de, t, used: {uid:true}}` ; codes déjà utilisés sur la partie : `SV.gifts`. Le code 314159 reste le code du mode test (jamais donné comme cadeau).
