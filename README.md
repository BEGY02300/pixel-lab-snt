# Pixel Lab — La photographie numérique (SNT, 2de GT)

![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-site_en_direct-F38020?logo=cloudflare&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-statique-E34F26?logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanille-F7DF1E?logo=javascript&logoColor=black)
[![Vérification du site](https://github.com/BEGY02300/pixel-lab-snt/actions/workflows/check.yml/badge.svg)](https://github.com/BEGY02300/pixel-lab-snt/actions/workflows/check.yml)
[![Licence MIT](https://img.shields.io/badge/licence-MIT-2ea44f)](LICENSE)

Un mini-site interactif pour le chapitre « La photographie numérique » :
modifier les pixels, lire leurs valeurs RVB et comparer PNG et JPEG,
avec des calculs faits en direct par le navigateur.

> **Adresse à partager (Cloudflare Pages, en direct) :**
> https://pixel-lab-snt.pages.dev

## En un coup d'œil

| Page | Ce qu'on y apprend |
|---|---|
| [Accueil](https://pixel-lab-snt.pages.dev/) | Sommaire en planche-contact et les quatre idées du chapitre |
| [Éditeur](https://pixel-lab-snt.pages.dev/editeur.html) | Luminosité, contraste, saturation, filtres et histogramme RVB |
| [Pixels](https://pixel-lab-snt.pages.dev/pixels.html) | Loupe ×20, valeurs RVB et hexadécimales, mélange des trois canaux |
| [Compression](https://pixel-lab-snt.pages.dev/compression.html) | Poids réel d'un JPEG selon la qualité, comparé au PNG |
| [Comment j'ai fait](https://pixel-lab-snt.pages.dev/comment.html) | Méthode de fabrication, difficultés rencontrées, sources |

## Technique

- HTML, CSS et JavaScript purs : aucune librairie, aucune étape de compilation
- Les images d'exemple sont dessinées en code (`<canvas>`), aucun fichier image
- Les filtres, l'histogramme et la compression JPEG sont calculés dans le navigateur
- Le site fonctionne hors-ligne en ouvrant `index.html`
- Design « planche-contact » : papier crème, encre noire, rouge chambre noire,
  titres en serif système, valeurs techniques en police mono
- Hébergement Cloudflare Pages en direct ; les en-têtes de sécurité
  (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`,
  `Permissions-Policy`) sont posés par le fichier `_headers`

Limite connue : l'adresse est publique et directe, sans filtre anti-robots.
C'est un site scolaire statique, sans compte ni donnée personnelle :
l'accès simple et direct a été préféré à un intermédiaire.

## Développement local

```bash
git clone https://github.com/BEGY02300/pixel-lab-snt.git
# puis ouvrir index.html dans un navigateur, sans installation
```

Structure :

```text
index.html  editeur.html  pixels.html  compression.html  comment.html
css/style.css
js/main.js  js/samples.js  js/editeur.js  js/pixels.js  js/compression.js
_headers        # en-têtes de sécurité Cloudflare Pages
wrangler.toml   # configuration du projet Cloudflare Pages
tools/          # vérification des liens locaux (CI)
```

## Vérifications

```sh
python tools/check_site.py          # liens et ressources locales
node --check js/main.js            # syntaxe d'un script (idem pour les autres)
```

Le workflow `check.yml` exécute ces contrôles à chaque pull request.

## Projet

Réalisé dans le cadre du cours de SNT — Seconde 2de GT.

## Contribuer

Les contributions sont bienvenues. Lisez [CONTRIBUTING.md](CONTRIBUTING.md)
avant d'ouvrir une pull request et utilisez les modèles d'issue. En participant,
vous acceptez le [code de conduite](CODE_OF_CONDUCT.md).

## Sécurité

N'ouvrez pas d'issue publique pour une vulnérabilité : utilisez le
signalement privé de l'onglet
[Security](https://github.com/BEGY02300/pixel-lab-snt/security/advisories/new).
Voir [SECURITY.md](SECURITY.md).

## Licence

Distribué sous licence **MIT**. Voir [LICENSE](LICENSE).

## Auteur

Réalisé par Auguste ([@BEGY02300](https://github.com/BEGY02300)).
