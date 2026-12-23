# Blessed Money

Application personnelle de suivi d'argent : noter chaque dépense et chaque revenu, voir où part l'argent,
repérer les habitudes qui coûtent cher, planifier le mois et suivre des objectifs d'épargne.

Une même application, utilisable sur **Android**, **iPhone** (dans Safari) et **ordinateur** (navigateur).
Les données sont synchronisées entre les appareils et restent disponibles hors ligne.

> Écrit pour : personnes qui découvrent le projet et veulent savoir ce qu'il fait et comment l'utiliser.
> Pour le fonctionnement technique, voir [CODE.md](CODE.md).

## Ce que l'app fait

- **Accueil** : solde de chaque compte (porte-feuille, épargne, mobile money…) et argent libre du mois.
- **Opérations** : ajouter, modifier, supprimer les dépenses et les revenus. Un clic sur une ligne montre
  quels revenus ont payé la dépense, et quelles dépenses ont été payées avec un revenu.
- **Analyse** : où part l'argent (catégories), évolution par mois, grosses dépenses, conseils.
  Une alerte prévient quand un achat « plaisir » menace un objectif.
- **Transferts, dettes et prêts** : déplacer de l'argent entre comptes, suivre ce qu'on doit ou ce qu'on nous doit.
- **Journal** : toutes les opérations par jour ou par semaine, et la situation des comptes à une date donnée.
- **Planification** : préparer le mois. Budgets par catégorie (dépensé / prévu), revenus prévus, et argent
  libre qui reste après les budgets et l'épargne. Un calendrier permet de noter les sorties prévues ; l'app
  dit si on peut se les permettre.
- **Objectifs** : une somme à atteindre (par exemple un achat), avec la part à mettre de côté chaque mois.
- **Réglages** : comptes, soldes initiaux, prix habituels.

## Premiers pas

Un parcours du début à la fin :

1. **Créer ses comptes** dans Réglages : porte-feuille, épargne, mobile money… Renseigner le solde réel
   de chacun.
2. **Noter un revenu** dans Opérations (un salaire, un versement reçu) : choisir le compte où il arrive.
3. **Noter une dépense** : description, montant, compte payeur. Un clic sur la ligne montre quel revenu
   l'a payée.
4. **Préparer le mois** dans Planifier : revenu prévu, budgets par catégorie. Ou reprendre le plan du mois
   précédent si l'app le propose en début de mois.
5. **Créer un objectif** : nom, montant, mois visé. L'app calcule ce qu'il faut mettre de côté chaque mois.
6. **Regarder l'Analyse en fin de mois** : où est partie l'argent, ce qui a dépassé le budget, et ce qui
   reste pour l'objectif.

![Accueil avec le plan du mois](docs/captures/accueil.png)

![Planification](docs/captures/planification.png)

![Détail d'une dépense](docs/captures/detail-depense.png)

## Installation

### Android

1. Télécharger `BlessedMoney.apk` et l'installer.
2. Ouvrir l'app et se connecter.

Les mises à jour arrivent automatiquement à l'ouverture de l'app, avec internet.

### iPhone

1. Ouvrir l'adresse de l'app dans Safari.
2. Se connecter.
3. Bouton Partager → **Sur l'écran d'accueil**.

### Ordinateur

Ouvrir l'adresse de l'app dans le navigateur.

## Synchronisation et hors ligne

- Chaque modification est envoyée automatiquement à Firebase (environ 4 secondes après la saisie).
- Le bouton Synchroniser (menu ☰) force l'envoi et la récupération immédiatement.
- Sans internet, l'app fonctionne avec la dernière version reçue et garde les données sur l'appareil.
  Elles sont envoyées dès que la connexion revient.

## Confidentialité

- Chaque utilisateur a son propre porte-monnaie. Les règles de sécurité Firestore empêchent de lire les
  données d'un autre utilisateur, y compris pour l'administrateur.
- Aucune donnée personnelle ne doit être publiée dans ce dépôt. Voir la section « Points d'attention » de
  [CODE.md](CODE.md).

## Idées et retours

Les suggestions sont les bienvenues : elles peuvent être ouvertes comme « issues » sur le dépôt.
