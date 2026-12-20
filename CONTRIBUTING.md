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
