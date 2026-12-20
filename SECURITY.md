# Politique de sécurité

## Versions couvertes

Le site est statique et déployé en continu sur
https://pixel-lab-snt.pages.dev/. Seule la version actuellement en ligne est
couverte.

## Signaler une vulnérabilité

**N'ouvrez pas d'issue publique** pour une faille : elle serait visible avant
qu'un correctif soit déployé.

1. Ouvrez l'onglet [Security](https://github.com/BEGY02300/pixel-lab-snt/security)
   du dépôt.
2. Cliquez sur **Report a vulnerability**.
3. Décrivez le problème dans le formulaire privé.

Aucune adresse e-mail de sécurité n'est publiée pour l'instant ; ce
formulaire est le canal officiel.

## Ce que le site fait

Pixel Lab est un site pédagogique entièrement statique :

- aucune donnée n'est envoyée à un serveur ; les images chargées restent dans
  le navigateur et sont traitées par `<canvas>` ;
- aucun compte, cookie de suivi ou base de données ;
- les seuls contenus tiers sont les liens externes affichés sur les pages.

## Périmètre

Sont pertinents : injection de code (XSS) via un fichier image ou un paramètre
d'URL, fuite de données locales, mauvaise configuration des en-têtes de sécurité
(`_headers`), lien vers un domaine compromis.

Les bugs d'affichage ou de calcul dans l'éditeur peuvent être signalés via une
issue normale.

## Ce qu'il ne faut jamais joindre

- Une photo personnelle non modifiée : utilisez une image d'exemple ou une
  capture générique.
- Une adresse e-mail, un jeton ou une donnée d'un compte réel.
- Le contenu d'un stockage local du navigateur.

## Bonnes pratiques

- Le site n'a pas besoin de votre position, de votre caméra ni de votre micro :
  les en-têtes `Permissions-Policy` les bloquent.
- Ne collez jamais de données sensibles dans un éditeur en ligne, même local.
