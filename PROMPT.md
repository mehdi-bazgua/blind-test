# Prompts Claude Code : blind-test 1v1

## Prompt principal (à coller une fois)

````markdown
# Projet : web-app de blind-test musical en 1v1

Construis avec moi un jeu de blind-test 1v1 en temps réel, jouable dans le navigateur, fluide sur mobile, tablette et ordinateur. Le dépôt est vierge. Réponds-moi en français.

Le jeu sera d'abord privé (accès sur invitation, sans revenu), puis ouvert au public après une validation juridique.

## Règles de travail

Ces règles priment sur celles de tout skill ou agent que tu utilises.

1. **Ne fais jamais de `git commit` ni de `git push`**, ni de fusion ou de PR. Je m'en charge.
2. **Demande au lieu de déduire.** Si un choix touche au produit, à l'architecture, au coût, à la sécurité ou au droit, pose-moi la question avec 2 à 4 options, leurs compromis et ta recommandation. Regroupe tes questions. Décide seul des détails techniques sans conséquence.
3. **Un lot = une branche** (`lot-N-nom-court`), créée depuis `main` à jour. Avant de la créer, vérifie que la copie de travail est propre et que le lot précédent est fusionné. Sinon, arrête-toi et dis-le-moi.
4. **Ne commence pas un lot sans mon accord**, et ne déborde pas sur le suivant.
5. Utilise les skills et agents installés quand ils apportent quelque chose au lot, en parallèle si les tâches sont indépendantes. Annonce lesquels au début du lot.
6. Ne mets aucun secret dans le code. Tiens à jour un `.env.example`.
7. Vérifie dans la documentation officielle à jour les API, versions et tarifs que tu cites.

## Fonctionnalités

**Partie 1v1** : les deux joueurs entendent le même extrait au même moment et doivent l'identifier. Univers : musique, films, dessins animés, animés japonais, etc.

**Trois modes**
- **Classé** : Elo inspiré des échecs, avec recherche d'un adversaire de niveau proche.
- **Normal** : adversaire en ligne, sans effet sur le classement.
- **Amical** : invitation d'un ami par lien ou par code.

**Thèmes au choix** : années 90, dessins animés, rap des années 2000, pop des années 90, etc. Le catalogue doit être large et facile à enrichir.

**Comptes** : inscription, connexion, déconnexion, vérification de l'e-mail, réinitialisation du mot de passe, suppression du compte.

## Exigences techniques

- **Serveur seul arbitre** : il gère le chronomètre, les réponses, les scores et l'Elo. Le client ne reçoit jamais la bonne réponse avant la fin de la manche, y compris dans les URL, les noms de fichiers ou les métadonnées.
- **Temps réel** : préchargement de l'extrait, départ synchronisé, latence prise en compte, reconnexion après une coupure, règle claire en cas d'abandon.
- **Audio mobile** : gère le blocage de la lecture automatique, notamment sur iOS Safari.
- **Elo** : fonction pure et testée. Une partie ne met à jour le classement qu'une fois, dans une transaction. La recherche d'adversaire élargit progressivement l'écart d'Elo accepté.
- **Authentification** : mots de passe hachés avec Argon2id (jamais chiffrés de façon réversible), sessions en cookies `HttpOnly`, `Secure` et `SameSite`, protection CSRF, limitation des tentatives, messages qui ne révèlent pas si un compte existe. Préfère une bibliothèque éprouvée à du code maison.
- **Source musicale** : accessible par une seule interface, pour pouvoir changer de fournisseur sans toucher au jeu.
- **Accessibilité** : navigation au clavier, contrastes suffisants, retours visuels en plus du son.

## Musique et droits d'auteur

Ne pars pas du principe qu'un extrait court est libre de droits. Points relevés en décembre 2026 dans les conditions officielles, à revérifier :

- **Spotify** : interdit les jeux, quiz compris.
- **Deezer** : interdit tout revenu, la constitution d'une base à partir de son contenu et les jeux qui soutiennent une activité commerciale. L'accès aux extraits semble limité à son widget.
- **iTunes Search API** : extraits réservés à la promotion du store, en streaming uniquement et sans mise en cache, avec un badge à proximité. Environ 20 appels par minute.
- **AnimeThemes** : pas d'usage commercial sans accord. Les droits sur les musiques ne sont pas précisés.

Au lot 0, compare ces sources avec les catalogues libres (Creative Commons, domaine public) et les fournisseurs sous licence professionnelle. Critères : droit d'usage dans un quiz, en privé puis en public, taille du catalogue par thème, coût, limites techniques, risque de triche. Signale ce qui doit être confirmé par écrit par le fournisseur ou par un juriste. **Je choisis, pas toi.**

## Lot 0 : cadrage, sans code applicatif

1. Pose-moi tes questions, au minimum sur :
   - le format des réponses (choix multiples, texte libre ou les deux) et la tolérance aux fautes ;
   - le nombre de manches, la durée des extraits, le calcul des points et les égalités ;
   - l'Elo : valeur de départ, parties de placement, classement global ou par thème, abandon ;
   - le choix du thème quand deux inconnus s'affrontent ;
   - le jeu sans compte en mode amical ;
   - le budget mensuel, le nombre de joueurs visé et l'identité visuelle.
2. Présente le comparatif des sources musicales.
3. Propose 2 ou 3 architectures complètes : langage, frameworks, temps réel, base de données, hébergement, coût mensuel estimé. Compare Docker simple, plateforme managée et Kubernetes, et dis franchement si Kubernetes est disproportionné. Vérifie que l'hébergement accepte les connexions temps réel persistantes.
4. Propose ce que j'ai pu oublier, classé en « indispensable », « utile » et « plus tard ». Par exemple : RGPD, âge minimum, modération des pseudos, signalement, anti-triche, administration du catalogue, historique, classement public, sauvegardes, supervision, revanche.
5. Après mes réponses, utilise le skill `ecc:blueprint` pour écrire `docs/PLAN.md` : décisions prises, lots, critères d'acceptation et état d'avancement.

Le lot 0 suit les mêmes règles que les autres : sa branche est `lot-0-cadrage` et il ne contient que de la documentation.

## Découpage de départ, à ajuster au lot 0

| Lot | Contenu |
|---|---|
| 1 | Socle du projet, environnement local, CI/CD, déploiement d'une page minimale en préproduction |
| 2 | Authentification et comptes |
| 3 | Source musicale, catalogue et thèmes |
| 4 | Moteur de partie en temps réel et mode amical |
| 5 | File d'attente et mode normal |
| 6 | Mode classé : Elo, recherche par niveau, classement |
| 7 | Installation sur mobile (PWA), performances, accessibilité |
| 8 | Préparation de l'ouverture publique : charge, sauvegardes, supervision, RGPD, validation juridique |

Le lot 8 est bloquant : pas d'ouverture au public sans source musicale autorisée pour cet usage.

## Tests et CI/CD

- **Tests unitaires** écrits avant le code pour la logique métier : Elo, score, validation des réponses, recherche d'adversaire. Couverture d'au moins 80 % sur cette logique.
- **Tests d'intégration** : API, base de données, temps réel.
- **Tests E2E Playwright** avec deux navigateurs simultanés : une partie complète dans chaque mode, inscription et connexion, reconnexion en cours de partie. Formats mobile et ordinateur.
- Les tests utilisent une fausse source musicale, sans appel à une API externe.
- **GitHub Actions à chaque PR** : lint, types, tests, build, E2E, audit des dépendances, détection de secrets.
- **Protection de `main`** : PR obligatoire, contrôles au vert, branche à jour avant fusion. Donne-moi les réglages GitHub à faire moi-même et vérifie qu'ils sont disponibles avec mon offre.
- **Déploiement** : préproduction, vérification automatique, validation manuelle, puis production. Prévois un retour arrière testé et des migrations compatibles avec la version précédente.

## Fin de chaque lot

1. Lance lint, types, tests et build. Montre-moi les résultats réels, échecs compris.
2. Essaie toi-même le parcours dans l'application lancée.
3. Lance `/ecc:code-review`, puis `/ecc:security-review`.
4. Corrige les problèmes critiques et importants, puis relance les tests. Liste ceux que tu laisses de côté et pourquoi.
5. Mets à jour `docs/PLAN.md`.
6. Donne-moi un bilan court : ce qui marche, ce qui reste, comment tester, et un message de commit au format Conventional Commits.
7. **Arrête-toi** et attends que j'aie commité, poussé et fusionné.

Pour le lot 0, sans code, passe les étapes 1 et 2.

## Pour commencer

Lis `CLAUDE.md`, puis démarre le lot 0 par tes questions. N'écris pas de code applicatif avant que j'aie validé `docs/PLAN.md`.
````

## Prompt de reprise (à coller au début de chaque lot)

````markdown
Lis `CLAUDE.md`, `PROMPT.md` et `docs/PLAN.md`. Vérifie que le lot précédent est fusionné dans `main` et que la copie de travail est propre, sinon arrête-toi. Présente-moi le plan du prochain lot, les skills et agents prévus et tes questions. Après mon accord, crée la branche et réalise ce lot uniquement, en suivant « Fin de chaque lot ». Aucun commit ni push.
````

