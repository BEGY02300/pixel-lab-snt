# Contribuer à Pixel Lab

Merci de votre intérêt. Le projet reste volontairement simple : du HTML, du CSS
et du JavaScript purs, sans librairie ni étape de compilation.

## Avant de commencer

- Bug : ouvrez une issue avec le modèle **Rapport de bug**.
- Idée : utilisez le modèle **Demande de fonctionnalité**.
- Faille de sécurité : ne créez pas d'issue publique, suivez
  [SECURITY.md](SECURITY.md).
- Pour une refonte de page, discutez d'abord de l'approche dans une issue.

## Installation de développement

```sh
git clone https://github.com/BEGY02300/pixel-lab-snt.git
cd pixel-lab-snt
```

Aucune installation : ouvrez `index.html` dans un navigateur. Pour servir les
pages en HTTP (comportement plus proche de la production) :

```sh
python -m http.server 8000
# puis http://localhost:8000
```

## Vérifications

```sh
# Liens et ressources locales des pages HTML
python tools/check_site.py

# Syntaxe de chaque script
for file in js/*.js; do node --check "$file"; done
```

Sous PowerShell :

```powershell
Get-ChildItem js -Filter *.js | ForEach-Object { node --check $_.FullName }
```

Testez aussi manuellement les pages modifiées dans un navigateur récent
(Firefox, Chromium et Safari si possible), avec une souris et au clavier.

## Style

- HTML sémantique, attributs `alt` utiles, contraste et navigation au clavier.
- CSS sans framework, variables dans `css/style.css` quand c'est possible.
- JavaScript vanille, pas de dépendance externe sans discussion.
- Textes d'interface en français, vocabulaire adapté aux élèves de 2de.

## Modèle de workflow Git

Le projet suit **GitHub Flow** : `main` reste stable et déployable, et chaque
changement passe par une branche temporaire puis une pull request.

| Workflow | Principe | Quand l'utiliser |
|---|---|---|
| **Linear** | Tout se fait sur `main`. | Projets personnels ou prototypes (1 à 2 développeurs) ; risqué dès qu'une équipe s'agrandit. |
| **GitHub Flow** | Une branche temporaire par fonctionnalité, PR obligatoire avant fusion dans `main`, puis déploiement. | Choix optimal pour la majorité des projets, équipes de 2 à 15 développeurs, applications web ou SaaS. |
| **GitFlow** | Branches permanentes `develop`, `release`, `hotfix`. | Projets à cycles de release longs (trimestres) et grandes équipes (+20 développeurs) ; complexité significative. |
| **Forking** | Chaque contributeur travaille sur son fork. | Projets open source acceptant des contributions externes sans droit d'écriture direct. |

Pour ce dépôt : GitHub Flow pour les mainteneurs, et un fork pour toute
contribution externe qui n'a pas les droits d'écriture.

## Branches et commits

- Branche dédiée : `feat/...`, `fix/...`, `docs/...`, `chore/...`.
- Messages : `type: description courte` (`feat:`, `fix:`, `docs:`, `ci:`,
  `chore:`).
- Ne poussez jamais directement sur `main`.

## Pull request

1. Les vérifications ci-dessus passent.
2. La description explique la page concernée et le changement.
3. Des captures avant/après sont bienvenues pour un changement visuel.
4. Aucun fichier personnel ni secret n'est inclus.

## Licence

En proposant une contribution, vous acceptez qu'elle soit distribuée sous la
licence MIT du projet (voir [LICENSE](LICENSE)).
