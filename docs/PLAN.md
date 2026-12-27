# Plan du projet : blind-test 1v1

Document de référence, à lire au début de chaque lot avec `CLAUDE.md` et `PROMPT.md`. `PROMPT.md` contient les règles de travail, qui priment ; c'est un fichier local, retiré de git au lot 0. Les points juridiques en suspens sont dans `notes-privees.md`, local lui aussi. Recherches faites le 27/12/2026.

## 1. Avancement

| Lot | Branche | Dépend de | État |
|---|---|---|---|
| 0. Cadrage | `lot-0-cadrage` | – | Fait |
| 1. Socle | `lot-1-socle` | 0 | En relecture |
| 1 bis. Mise en ligne | `lot-1-mise-en-ligne` | 1 | En attente d'un serveur et d'un domaine |
| 2. Comptes | `lot-2-comptes` | 1, et 1 bis pour être terminé | À faire |
| 3. Musique et catalogue | `lot-3-musique` | 2 | À faire |
| 4. Moteur de partie et mode amical | `lot-4-partie-amicale` | 3 | À faire |
| 5. File d'attente et mode normal | `lot-5-mode-normal` | 4 | À faire |
| 6. Mode classé | `lot-6-mode-classe` | 5 | À faire |
| 7. PWA, performances, accessibilité | `lot-7-pwa-accessibilite` | 6 | À faire |
| 8. Ouverture publique | `lot-8-ouverture` | 7 | À faire, **bloquant** |

Les lots se font un par un. Le parallélisme se limite aux tâches indépendantes à l'intérieur d'un lot.

## 2. Décisions

### Règles du jeu

| Sujet | Décision |
|---|---|
| Format des réponses | Classé : texte libre. Normal et amical : choix multiples ou texte libre |
| Formats différents en normal | Chaque joueur indique « choix multiples », « texte libre » ou « peu importe ». Seuls des joueurs compatibles sont associés. Si les deux ont mis « peu importe », la partie est en choix multiples |
| À trouver | Musique : titre ou artiste, bonus pour les deux. Autres univers : nom de l'œuvre |
| Tolérance | Ignore accents, casse, ponctuation et articles. Accepte les alias. Fautes admises : 0 jusqu'à 4 caractères, 1 de 5 à 9, 2 à partir de 10 |
| Partie | 10 manches de 20 s |
| Points | 500 pour la première bonne réponse, plus `500 × (1 − t / 20)` arrondi, où `t` est son temps en secondes. En musique et en texte libre, 200 de plus si titre et artiste sont trouvés avant la fin de la manche |
| Fin de manche | À 20 s, ou dès que les deux joueurs ont tout trouvé (texte libre) ou répondu (choix multiples) |
| Retour pendant la manche | Texte libre : seul le joueur concerné apprend que sa réponse est bonne. Choix multiples : résultat à la fin de la manche |
| Essais | Texte libre : illimités pendant la manche, avec limite de débit. Choix multiples : un seul, parmi 4 propositions |
| Égalité | Match nul, compté 0,5 pour l'Elo |
| Thème en amical | Choisi par le créateur de la partie |
| Thème entre inconnus | Chacun coche un ou plusieurs thèmes. La partie se joue sur un thème coché par les deux, tiré au sort s'il y en a plusieurs |
| Déconnexion | La partie continue. 30 s pour revenir, et 60 s d'absence au total par partie, sinon forfait. Fermer l'onglet compte comme une déconnexion. Bouton « Quitter » = forfait immédiat |
| Deux joueurs absents | Si les deux sont absents quand le premier délai expire, la partie est annulée sans effet sur l'Elo |
| Partie finie pendant une absence | Le score final compte, sans forfait |
| Forfait en classé | Compte comme une défaite normale |
| Panne du serveur | La manche interrompue est rejouée avec un nouvel extrait. Si c'est impossible, partie annulée sans effet sur l'Elo |
| Revanche | En normal et en amical, pas en classé, pour éviter les ententes |
| Choix des extraits | Jamais deux fois le même dans une partie. Priorité à ceux que les deux joueurs n'ont jamais entendus, puis aux plus anciens |

### Classement

- Un Elo **global** et un Elo **par univers** (musique, films, dessins animés, animés). Chaque partie classée met à jour les deux.
- Départ à 1200. K = 40 pendant les 5 premières parties de chaque classement, puis K = 20.
- Un joueur apparaît dans un classement après ces 5 parties.
- Un thème appartient à un seul univers. Pour chaque thème coché en commun, la recherche compare l'Elo des joueurs dans l'univers de ce thème : écart de ±100, élargi de 50 toutes les 10 s, jusqu'à ±400. Le tirage au sort se fait parmi les thèmes qui respectent cet écart.
- Au plus 3 parties classées par 24 h entre les deux mêmes joueurs.

### Comptes et accès

- Inscription ouverte. L'adresse du site est partagée en privé et le site est masqué aux moteurs de recherche. **Quiconque a l'adresse peut entrer : l'accès n'est donc pas réellement privé.**
- Pas d'âge minimum. En contrepartie : données réduites au strict nécessaire, ni publicité ni traceur.
- En amical, le créateur a un compte et l'invité peut jouer avec un pseudo temporaire. Il suit les mêmes règles qu'un joueur inscrit. Son pseudo et sa session sont effacés 24 h après sa dernière partie.

### Cadre

- Hébergement à moins de 15 € par mois, hors licences musicales. Cible : 200 joueurs simultanés.
- Dépôt GitHub public. **Aucune réponse, aucun audio et aucun secret dans git.** L'adresse du site et les IP des serveurs ne figurent ni dans git, ni dans les journaux GitHub Actions, ni dans l'URL des environnements GitHub.
- Direction visuelle : pop coloré (aplats vifs, formes rondes, ambiance jeu télévisé).

## 3. Musique

**Choix : AnimeThemes et un catalogue libre pour démarrer. Deezer seulement après un accord écrit.**

| Source | Quiz sans revenu | Avec revenus | Coût | Conclusion |
|---|---|---|---|---|
| [Spotify](https://developer.spotify.com/policy) | Non | Non | – | Écarté : jeux et quiz interdits |
| [iTunes Search](https://performance-partners.apple.com/search-api) | Non | Non | – | Écarté : promotion du store seulement, divertissement exclu |
| [Apple Music](https://developer.apple.com/support/terms/apple-developer-program-license-agreement/) | Non (interprétation) | Non | Abonnement par joueur | Écarté : titres complets et contrôles standard obligatoires |
| YouTube ([règles](https://developers.google.com/youtube/terms/developer-policies), [lecteur](https://developers.google.com/youtube/terms/required-minimum-functionality)) | Non en pratique | Non en pratique | – | Écarté : lecteur visible, audio isolé interdit |
| YouTube Music | Non en pratique | Non en pratique | – | Écarté : absent de la [liste des API officielles](https://developers.google.com/youtube/documentation) |
| [Deezer](https://developers.deezer.com/termsofuse) | À faire confirmer | Non sans accord écrit | À négocier | **En attente d'accord** : extraits réservés au widget, stockage interdit, clause sur les jeux ambiguë |
| AnimeThemes ([conditions](https://animethemes.moe/about/terms-of-service), [FAQ](https://animethemes.moe/about/faq)) | Non interdit si non commercial | Non sans accord | Gratuit | **Retenu**. Aucune garantie trouvée sur les droits des musiques |
| [Jamendo](https://devportal.jamendo.com/api_terms_of_use) | API gratuite si non commercial | [Sur licence](https://licensing.jamendo.com/en/pricing) | Variable | Candidat au catalogue libre |
| [Wikimedia Commons](https://commons.wikimedia.org/wiki/Commons:Licensing), [Free Music Archive](https://freemusicarchive.org/License_Guide), [ccMixter](http://dig.ccmixter.org/licenses) | Selon chaque titre | Exclure les licences NC | Gratuit | **Retenu**, vérification titre par titre |
| [MassiveMusic](https://docs.massivemusic.com/docs/compliance-preview-clips.md), [Tuned Global](https://solutions.tunedglobal.com/commercial-music-provider-for-game-developers) | Sur contrat | Sur contrat | Sur devis | Piste pour l'ouverture publique |
| [Feed.fm Clips](https://www.feed.fm/clips) | À confirmer | Sur contrat | Sur devis | Tubes disponibles aux États-Unis seulement pour l'instant |
| SACEM + [SCPP](https://www.scpp.fr/fr/les-differents-types-de-contrats-generaux-d-interet-commun.html) + [SPPF](https://www.sppf.com/wp-content/uploads/2025/07/Tarifs-ecoutes-dextraits-2025-et-2026-1-1.pdf) | Autorisations requises | Négociable | SPPF : au moins 585 € HT/an (grille 2025-2026). Autres sur devis | Piste pour l'ouverture publique. La SACEM seule ne suffit pas |

**Sources encore en lice**

| Source | Taille et adéquation | Limites techniques | Triche |
|---|---|---|---|
| AnimeThemes | Plus de 15 000 vidéos de génériques d'animés | API indisponible lors de l'essai du 27/12/2026, limites de débit non trouvées | Noms de fichiers révélateurs : copie sur notre serveur nécessaire |
| Catalogue libre | Variable selon le site (283 000 titres annoncés par Jamendo), très peu de titres connus | Fichiers à héberger nous-mêmes, sauf Jamendo : cache limité au nécessaire | Bien maîtrisée si nous servons les fichiers ; à confirmer pour Jamendo |
| Deezer, si accord | Large, adapté aux décennies et aux genres | Adresse d'extrait valable environ 15 min lors d'un essai, stockage interdit | Passage par notre serveur à faire autoriser |
| Licences directes ou fournisseur pro | Large, selon contrat | Selon contrat | Selon contrat |

**Règles du catalogue**
- Un extrait court n'est pas libre de droits.
- Chaque morceau garde sa source, son lien d'origine, sa licence, l'attribution demandée et la date de vérification.
- Catalogue libre : seulement CC0, domaine public, CC BY et CC BY-SA. Les licences NC et ND sont exclues, pour ne pas refaire le tri avant l'ouverture publique.
- La composition **et** l'enregistrement doivent être libres.
- Un morceau contesté se retire en une action et n'est plus jamais joué.
- Un thème ouvre entre inconnus à partir de 50 extraits. En dessous, il reste disponible en amical, à partir de 20.

**Conséquence** : tant qu'aucun accord n'est obtenu, les thèmes de tubes (« années 90 », « rap des années 2000 ») et les univers films et dessins animés resteront vides ou presque.

Messages prêts à envoyer : [`demandes.md`](demandes.md).

## 4. Architecture

Choix : **un monolithe TypeScript sur VPS**, avec Docker Compose.

| Option étudiée | Coût mensuel HT | Verdict |
|---|---|---|
| **A. Monolithe sur 2 VPS** | Environ 8 à 9 € | **Retenue** : la plus simple dans le budget |
| B. Next.js et serveur de jeu séparé sur 2 VPS | Environ 8 à 9 € | Deux applications à maintenir, sans besoin de référencement |
| C. Monolithe sur [Scalingo](https://scalingo.com/pricing) ou Clever Cloud | Environ 33 à 36 € | Moins d'administration, mais hors budget |
| Kubernetes managé | Dès 29 € environ, sans la base | Disproportionné pour un développeur seul et 200 joueurs |

Les totaux sont des calculs à partir des prix publics. Vercel est écarté comme serveur de jeu : la connexion est [coupée à la durée maximale de la fonction](https://vercel.com/docs/functions/websockets).

```
Navigateur (React, PWA)
   │ HTTPS et WebSocket
Proxy HTTPS
   │
Serveur unique (Fastify, Socket.IO)
   ├── comptes et sessions
   ├── moteur de partie, file d'attente, Elo
   ├── catalogue et MusicSource
   └── audio sous identifiant aléatoire
   │
PostgreSQL ── sauvegardes chiffrées hors du serveur
```

| Élément | Choix |
|---|---|
| Organisation | Espace de travail pnpm : `client` et `server`. `shared` (types et règles communes) au lot 2, dès qu'il y a quelque chose à partager |
| Exécution | [Node.js 26 LTS](https://github.com/nodejs/Release), téléchargé par pnpm pour ce projet seulement. Il exécute le TypeScript du serveur sans étape de construction |
| Interface | React 19, Vite 8 |
| Lint et mise en forme | Biome : `typescript-eslint` ne prend pas encore en charge TypeScript 7 |
| Serveur | Fastify 5, Socket.IO 4 |
| Base | [PostgreSQL 18](https://www.postgresql.org/support/versioning/), la 19 n'ayant qu'un mois. Drizzle 0.45, version figée, la 1.0 étant encore en préversion ; ajouté au lot 2 avec la première table |
| Authentification | Better Auth, avec [Argon2id à configurer explicitement](https://better-auth.com/docs/authentication/email-password) : son hachage par défaut est scrypt |
| E-mails | [Scaleway TEM](https://www.scaleway.com/en/docs/transactional-email/faq/) : hébergé dans l'UE, 300 messages gratuits par mois |
| Serveurs | 2 [VPS-1 OVH](https://www.ovhcloud.com/fr/vps/), production et préproduction : dès 3,81 € HT chacun, sauvegarde quotidienne en option dès 1,10 € HT |

Les versions exactes seront revérifiées et figées au lot 1.

**Principes à respecter dans tous les lots**
1. **Le serveur décide de tout** : chronomètre, réponses, scores, Elo. Le client affiche.
2. **Aucune fuite de la réponse** avant la fin de la manche : ni dans les messages, ni dans l'URL, le nom ou les métadonnées du fichier audio. Seule exception : le retour en texte libre au joueur qui vient de trouver. En choix multiples, les 4 propositions sont envoyées sans indiquer la bonne.
3. **Audio** : extrait préchargé juste avant la manche, sous un identifiant aléatoire à usage unique, lu après un appui sur « Prêt », démarré à une heure fixée par le serveur.
4. **Latence** : le décalage d'horloge est mesuré, et la compensation accordée est plafonnée pour ne pas récompenser la triche.
5. **Un seul processus de jeu**, sans Redis. L'état est enregistré dans PostgreSQL à chaque manche.
6. **`MusicSource`** est le seul point d'accès à la musique. Les tests utilisent une fausse source, sans appel externe.
7. **Migrations** compatibles avec la version précédente : ajouter d'abord, supprimer au déploiement suivant.

## 5. Tests et livraison

- **Unitaires**, écrits avant le code : Elo, score, validation des réponses, recherche d'adversaire. Couverture d'au moins 80 % sur cette logique.
- **Intégration** : API, PostgreSQL réel, temps réel.
- **E2E Playwright** : deux navigateurs simultanés, formats mobile et ordinateur, Chromium et WebKit. WebKit ne remplace pas un essai sur un vrai iPhone.
- **À chaque PR** : lint, types, tests, build, E2E, audit des dépendances, détection de secrets.
- **Déploiement** : image construite une seule fois, préproduction, vérification automatique, approbation manuelle, production.
- **Retour arrière** : redéploiement de l'image précédente, essayé au lot 1 bis puis avec une vraie migration au lot 2.

**Réglages GitHub à faire par le propriétaire** : `main` et secrets au lot 1, environnements au lot 1 bis (disponibles gratuitement sur un dépôt public : [branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), [environnements](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments), [secrets](https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning))
- Vérifier que le dépôt est bien public.
- `main` : PR obligatoire, contrôles au vert, branche à jour, poussée forcée interdite. Aucune approbation exigée, car on ne peut pas approuver sa propre PR.
- Environnement `production` : approbation manuelle par le propriétaire, déploiement depuis `main` seulement.
- Secrets de déploiement rangés dans les environnements, jamais accessibles aux PR venant de copies du dépôt.
- Détection de secrets et blocage à la poussée activés.

## 6. Lots

Chaque lot se termine par la procédure « Fin de chaque lot » de `PROMPT.md`. Une case se coche seulement après vérification réelle.

Par rapport au découpage de départ, trois sujets sont avancés parce que l'inscription est ouverte : données personnelles et sauvegardes au lot 2, signalement au lot 5.

### Lot 1 : socle

**But** : une page minimale et toute la chaîne de vérification, sans serveur.
**À fournir par le propriétaire** : les réglages GitHub de `main` ci-dessus.

- [x] L'application et PostgreSQL démarrent en local avec une commande documentée
- [x] `.env.example` est complet et aucun secret n'est dans git
- [x] Ni l'adresse du site ni les IP n'apparaissent dans git
- [x] La pile de production démarre en local, en HTTPS et derrière un mot de passe, WebSocket compris
- [ ] La CI passe sur GitHub
- [ ] Une PR dont un contrôle échoue ne peut pas être fusionnée

### Lot 1 bis : mise en ligne

**But** : la même page en préproduction, avec un déploiement automatique. À faire dès qu'il y a un serveur, et au plus tard pour terminer le lot 2, qui a besoin d'un domaine pour les e-mails.
**À fournir par le propriétaire** : un VPS, un nom de domaine, un compte UptimeRobot, les environnements GitHub. Le VPS de production peut attendre le lot 4.

- [ ] La page est en ligne en préproduction, en HTTPS, avec une connexion WebSocket fonctionnelle
- [ ] La préproduction est protégée par mot de passe et masquée aux moteurs de recherche
- [ ] La production n'est déployée qu'après approbation manuelle
- [ ] Le retour arrière a été exécuté en préproduction
- [ ] UptimeRobot envoie une alerte quand l'application est arrêtée
- [ ] Ni l'adresse du site ni les IP n'apparaissent dans les journaux publics

### Lot 2 : comptes

**But** : des comptes sûrs, avec le minimum de données.

- [ ] Inscription, connexion, déconnexion, vérification de l'e-mail, réinitialisation et suppression du compte fonctionnent en E2E
- [ ] Mots de passe hachés avec Argon2id ; cookies `HttpOnly`, `Secure`, `SameSite` ; protection CSRF
- [ ] L'origine des connexions temps réel est contrôlée, et leur nombre par joueur limité
- [ ] L'application utilise un compte PostgreSQL sans droits d'administration
- [ ] Les tentatives sont limitées, et aucun message ne révèle si un compte existe
- [ ] Les pseudos interdits sont refusés
- [ ] Le joueur peut exporter et supprimer ses données ; après suppression, ses parties restent chez l'adversaire sous « Joueur supprimé »
- [ ] Les envois d'e-mails sont plafonnés par adresse, par IP et par jour, avec une alerte avant l'épuisement du quota
- [ ] Durées de conservation et procédure en cas de fuite de données sont écrites
- [ ] Mentions légales et politique de confidentialité sont en ligne ; l'identité du propriétaire vient de la configuration, pas de git
- [ ] Une sauvegarde chiffrée, stockée hors du serveur, a été restaurée avec succès
- [ ] Le retour arrière fonctionne après une migration de base de données

### Lot 3 : musique et catalogue

**But** : un catalogue légalement traçable et facile à enrichir.
**À fournir par le propriétaire** : la réponse des modérateurs d'AnimeThemes.

- [ ] Toute la musique passe par `MusicSource`, avec une fausse source pour les tests
- [ ] Au moins 5 thèmes de 50 extraits sont publiés, dont 2 issus du catalogue libre. Sans accord d'AnimeThemes, le lot est validé avec ces 2 thèmes libres
- [ ] Un morceau sans licence, origine ou attribution ne peut pas être publié
- [ ] L'administration permet d'ajouter, corriger et retirer un morceau, et de gérer thèmes et alias
- [ ] Un compte ordinaire n'a accès à aucune fonction d'administration
- [ ] Un test vérifie que ni l'URL ni le fichier audio ne contiennent d'indice
- [ ] Volume de tous les extraits à −16 LUFS, à 1 près

### Lot 4 : moteur de partie et mode amical

**But** : une partie complète entre deux amis, sur téléphone comme sur ordinateur.

- [ ] Score et validation des réponses sont écrits en test d'abord, avec au moins 80 % de couverture
- [ ] Un ami rejoint par lien ou par code, avec ou sans compte
- [ ] Deux navigateurs terminent une partie dans chaque format de réponse
- [ ] L'écart de départ de l'extrait est mesuré, avec un objectif de moins de 100 ms quand la latence des deux joueurs est inférieure à 100 ms
- [ ] Coupure de moins de 30 s, coupures répétées, double absence et départ volontaire suivent les règles de la section 2, en E2E
- [ ] Un redémarrage du serveur en cours de partie suit la règle prévue
- [ ] Un test inspecte tous les messages reçus et confirme l'absence de la réponse avant la fin de la manche
- [ ] Les attributions exigées par les licences s'affichent après la manche
- [ ] Le son démarre sur un vrai iPhone avec Safari
- [ ] Le choix des extraits suit la règle de la section 2, test à l'appui
- [ ] Les données d'un invité sont effacées après 24 h

### Lot 5 : file d'attente et mode normal

**But** : jouer contre un inconnu compatible.

- [ ] Deux joueurs partageant un thème et un format sont associés ; des joueurs incompatibles ne le sont jamais
- [ ] Une partie normale complète passe en E2E avec deux navigateurs, sur mobile et ordinateur
- [ ] Un joueur ne peut être que dans une file et une partie à la fois
- [ ] L'attente est visible et annulable, et un départ de la file est immédiat
- [ ] La revanche fonctionne en normal et en amical
- [ ] Un joueur, un pseudo ou un morceau peut être signalé, et le signalement est traité par l'administrateur, qui peut renommer ou suspendre un compte
- [ ] Aucun résultat du mode normal ne modifie l'Elo

### Lot 6 : mode classé

**But** : un classement juste et fiable.

- [ ] L'Elo est une fonction pure, testée : victoire, défaite, nul, forfait, placement
- [ ] Une partie classée complète passe en E2E avec deux navigateurs, sur mobile et ordinateur
- [ ] Une fin de partie traitée deux fois ne modifie l'Elo qu'une seule fois
- [ ] L'Elo global et celui de l'univers sont mis à jour dans la même transaction
- [ ] La recherche élargit l'écart selon la règle prévue, et la limite de 3 parties par 24 h entre deux joueurs est respectée
- [ ] Les classements n'affichent que les joueurs ayant terminé leurs 5 placements
- [ ] L'historique montre les parties, les scores, la variation d'Elo et les morceaux
- [ ] Toute bonne réponse reçue moins de 500 ms après le départ est enregistrée pour contrôle

### Lot 7 : PWA, performances, accessibilité

**But** : une application agréable et utilisable par tous.

- [ ] Installable sur iOS et Android
- [ ] Une partie complète est jouable au clavier
- [ ] Contrastes conformes à WCAG 2.2 AA, et retours visuels en plus du son
- [ ] Les animations respectent la préférence « réduire les animations »
- [ ] Le contenu principal s'affiche en moins de 2,5 s sur un mobile en 4G simulée

### Lot 8 : préparation de l'ouverture publique

**But** : décider l'ouverture sur des preuves. **Aucune ouverture tant qu'une case est vide.**

- [ ] **La source musicale est autorisée par écrit pour un usage public**, et tout le catalogue publié est couvert
- [ ] Un juriste a validé les points de `notes-privees.md`
- [ ] Test de charge : 100 parties simultanées pendant 30 min, aucune partie perdue, 95 % des messages traités en moins de 100 ms
- [ ] Supervision, alertes et procédure d'incident sont en place
- [ ] Une restauration complète a été chronométrée
- [ ] Le dossier RGPD est à jour : registre, sous-traitants, durées de conservation et procédure de fuite relues
- [ ] La revue de sécurité ne laisse aucun problème critique ou important

## 7. Points à confirmer

| Quoi | Auprès de qui | Avant |
|---|---|---|
| Durée d'engagement et prix réel des VPS, coût du domaine et du stockage des sauvegardes, pour rester sous 15 € | OVH, bureau d'enregistrement | Lot 1 bis |
| Copie des extraits sur notre serveur, accès par lien partagé | Modérateurs d'AnimeThemes | Lot 3 |
| Quiz, lecteur maison, préchargement, passage par notre serveur, affichage du titre après la manche | Deezer | Dès que possible |
| Tarif et autorisation pour un quiz en ligne, joueurs hors de France, conditions 2027 | SACEM, SCPP, SPPF | Bien avant le lot 8, délais inconnus |
| Points juridiques de `notes-privees.md` | Juriste | De préférence avant de partager l'adresse, au plus tard au lot 8 |

## 8. Risques acceptés ou à surveiller

- **Files vides** : l'association sur un même thème demande assez de joueurs, même avec plusieurs thèmes cochés.
- **Triche** : reconnaître un extrait avec un second téléphone ne peut pas être empêché. Un joueur averti peut aussi écouter le fichier préchargé quelques secondes avant le départ, ou reconnaître un fichier déjà reçu. Ce risque est limité par un préchargement tardif ; à réévaluer au lot 6.
- **Adresse du site** : même absente de git, elle peut être découverte, par exemple dans les registres publics de certificats HTTPS.
- **VPS** : mises à jour, sauvegardes et supervision reviennent au propriétaire. Une panne du serveur arrête le jeu.
- **E-mails** : au-delà de 300 messages par mois, l'envoi devient payant.

## 9. Plus tard

Saisons, liste d'amis, tournois, Elo par thème, autres langues, entraînement en solo.

## 10. Modifier ce plan

Toute décision changée se corrige ici, dans la branche du lot en cours, avec une ligne ci-dessous.

| Date | Lot | Changement |
|---|---|---|
| 27/12/2026 | 0 | Première version |
| 27/12/2026 | 1 | Mise en ligne séparée en lot 1 bis, faute de serveur. Biome retenu. Drizzle et `shared` reportés au lot 2 |
