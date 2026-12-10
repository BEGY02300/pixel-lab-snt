PIXEL LAB — La photographie numérique (SNT · 2de GT)
=====================================================

Un mini-site interactif pour explorer le thème « La photographie numérique »
du programme de Sciences Numériques et Technologie.

CONTENU DU DOSSIER
------------------
  index.html ......... page d'accueil et sommaire
  editeur.html ....... éditeur photo : luminosité, contraste, filtres, histogramme
  pixels.html ........ inspecteur de pixels (zoom ×20, valeurs RVB) + mélange RVB
  compression.html ... comparaison JPEG / PNG avec poids réels des fichiers
  comment.html ....... « Comment j'ai fait » : méthode, code, difficultés
  css/style.css ...... design planche-contact (papier crème, rouge chambre noire)
  js/main.js ......... script commun (apparition au défilement)
  js/samples.js ...... images d'exemple dessinées en code
  js/editeur.js ...... logique de l'éditeur
  js/pixels.js ....... logique de l'inspecteur
  js/compression.js .. logique de la compression

UTILISATION
-----------
Aucune installation et aucune connexion internet ne sont nécessaires :
il suffit d'ouvrir index.html dans un navigateur (double-clic).

EN LIGNE
--------
Adresse protégée (à partager) :
  https://pixel-lab-guard.pixel-lab-snt.workers.dev

Adresse GitHub Pages d'origine (sans protection anti-bots) :
  https://begy02300.github.io/pixel-lab-snt/

Dépôt GitHub :
  https://github.com/BEGY02300/pixel-lab-snt

Tout est fait « à la main » en HTML, CSS et JavaScript, sans librairie
externe. Les images d'exemple sont générées par le code, et les calculs
d'image (filtres, histogramme, compression JPEG) sont réalisés en direct
par le navigateur via l'élément <canvas>.

PROJET
------
Réalisé dans le cadre du cours de SNT — Seconde 2de GT.
