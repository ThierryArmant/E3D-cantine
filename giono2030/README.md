# GIONO 2030 — « QUI EN EST ? »

Interface de vote anonyme pour la présentation du projet d'établissement.

**Visuel validé conservé :** décor végétal, planète OUI souriante, planète NON triste et QR code visible en permanence à l'écran des résultats.

## Fichiers
- `Code.gs` : script court à coller dans le projet Apps Script rattaché à « bilan des votes ». Les données de vote sont conservées dans l'onglet « Votes ».
- `vote.html` : page des collègues, avec les deux boutons et les planètes.
- `resultats.html` : vidéoprojection, avec le QR code et les pourcentages actualisés toutes les 1,5 s.

Le script Apps Script récupère ces deux pages depuis GitHub avec `UrlFetchApp.fetch`. Les images originales sont **intégrées** directement dans les pages HTML ; aucun hébergeur d'images supplémentaire n'est requis.

## Mise en service
1. Ouvrir le Google Sheets de vote, puis Extensions > Apps Script.
2. Remplacer entièrement le contenu de `Code.gs` par celui du fichier de ce dossier.
3. Enregistrer et exécuter manuellement `doGet` une fois afin d'autoriser les accès nécessaires à Sheets et à l'URL GitHub. Ne pas exécuter `voter` sans arguments.
4. Dans « Déployer > Gérer les déploiements », modifier **le déploiement existant**, sélectionner une nouvelle version, puis déployer. Garder « Exécuter en tant que : moi » et l'accès web pour les votants sans connexion, si ces paramètres étaient déjà utilisés.
5. Ouvrir la page des résultats sur l'écran de projection et tester un vote sur un téléphone.

## Adresses
- Vote : https://script.google.com/macros/s/AKfycbwgso0sCPHqgBbSV1FkwxW4YISfjfoxVhpf7nnNGijnPtQSbAdUbvazwUPRNdH_t8HfEg/exec
- Résultats : https://script.google.com/macros/s/AKfycbwgso0sCPHqgBbSV1FkwxW4YISfjfoxVhpf7nnNGijnPtQSbAdUbvazwUPRNdH_t8HfEg/exec?mode=resultats

**Attention :** les pages HTML de GitHub ne sont pas un site de vote autonome. Il faut ouvrir les URLs Apps Script ci-dessus pour que `google.script.run` puisse communiquer avec Google Sheets.

Un vote est limité par identifiant conservé dans le navigateur : cette protection est pratique, mais ne garantit pas une impossibilité absolue de voter plusieurs fois.
