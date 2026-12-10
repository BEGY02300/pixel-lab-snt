# Pixel Lab — La photographie numérique (SNT, 2de GT)

Un mini-site interactif pour le chapitre « La photographie numérique » :
modifier les pixels, lire leurs valeurs RVB et comparer PNG et JPEG,
avec des calculs faits en direct par le navigateur.

> **Adresse à partager (protégée par Cloudflare) :**
> https://pixel-lab-guard.pixel-lab-snt.workers.dev

L'adresse d'origine n'est pas affichée : tout le trafic passe par le
Worker Cloudflare `pixel-lab-guard` (voir « Protection » ci-dessous).

## Les pages

| Page | Ce qu'on y apprend |
|---|---|
| [Accueil](https://pixel-lab-guard.pixel-lab-snt.workers.dev/) | Sommaire en planche-contact et les quatre idées du chapitre |
| [Éditeur](https://pixel-lab-guard.pixel-lab-snt.workers.dev/editeur.html) | Luminosité, contraste, saturation, filtres et histogramme RVB |
| [Pixels](https://pixel-lab-guard.pixel-lab-snt.workers.dev/pixels.html) | Loupe ×20, valeurs RVB et hexadécimales, mélange des trois canaux |
| [Compression](https://pixel-lab-guard.pixel-lab-snt.workers.dev/compression.html) | Poids réel d'un JPEG selon la qualité, comparé au PNG |
| [Comment j'ai fait](https://pixel-lab-guard.pixel-lab-snt.workers.dev/comment.html) | Méthode de fabrication, difficultés rencontrées, sources |

## Technique

- HTML, CSS et JavaScript purs : aucune librairie, aucune étape de compilation
- Les images d'exemple sont dessinées en code (`<canvas>`), aucun fichier image
- Les filtres, l'histogramme et la compression JPEG sont calculés dans le navigateur
- Le site fonctionne hors-ligne en ouvrant `index.html`
- Design « planche-contact » : papier crème, encre noire, rouge chambre noire,
  titres en serif système, valeurs techniques en police mono

## Protection

Devant l'hébergement, un Worker Cloudflare sert de reverse proxy :

- les robots connus (user-agent : curl, Googlebot, scripts d'aspiration…)
  reçoivent un refus 403 ;
- les autres visiteurs passent d'abord une page de vérification JavaScript
  qui pose un cookie de 12 heures ;
- les réponses portent des en-têtes de sécurité
  (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`,
  `Permissions-Policy`).

Limite connue : un robot capable d'exécuter du JavaScript et de garder ses
cookies peut passer — c'est une protection simple, pas un pare-feu payant.

## Développement local

```bash
git clone https://github.com/BEGY02300/pixel-lab-snt.git
# puis ouvrir index.html dans un navigateur, sans installation
```

Structure :

```
index.html  editeur.html  pixels.html  compression.html  comment.html
css/style.css
js/main.js  js/samples.js  js/editeur.js  js/pixels.js  js/compression.js
```

## Projet

Réalisé dans le cadre du cours de SNT — Seconde 2de GT.
