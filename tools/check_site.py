#!/usr/bin/env python3
"""Vérifie que les liens et ressources locales des pages HTML existent.

Aucune dépendance : utilisable en local comme dans GitHub Actions.
Usage : python tools/check_site.py
"""

from __future__ import annotations

import sys
import urllib.parse
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
IGNORED_PREFIXES = (
    "http://",
    "https://",
    "//",
    "mailto:",
    "tel:",
    "javascript:",
    "data:",
    "blob:",
    "#",
)


class TargetParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.targets: list[tuple[str, str, str]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        for attribute in ("href", "src"):
            value = values.get(attribute)
            if value:
                self.targets.append((tag, attribute, value.strip()))


def is_local(value: str) -> bool:
    return bool(value) and not value.startswith(IGNORED_PREFIXES)


def resolve(page: Path, value: str) -> Path:
    path = urllib.parse.unquote(value.split("#", 1)[0].split("?", 1)[0])
    if not path:
        return page
    if path.startswith("/"):
        return ROOT / path.lstrip("/")
    return page.parent / path


def main() -> int:
    pages = sorted(ROOT.glob("*.html"))
    if not pages:
        print("Aucune page HTML trouvée à la racine.", file=sys.stderr)
        return 1

    errors: list[str] = []
    checked = 0
    for page in pages:
        parser = TargetParser()
        parser.feed(page.read_text(encoding="utf-8"))
        for tag, attribute, value in parser.targets:
            if not is_local(value):
                continue
            checked += 1
            target = resolve(page, value)
            if target.is_dir():
                target = target / "index.html"
            if not target.exists():
                errors.append(
                    f"{page.name}: <{tag} {attribute}=\"{value}\"> -> introuvable ({target})"
                )

    if errors:
        print("\n".join(errors), file=sys.stderr)
        print(f"{len(errors)} lien(s) cassé(s) sur {checked} vérifié(s).", file=sys.stderr)
        return 1

    print(f"OK : {checked} lien(s) et ressource(s) locales vérifiés sur {len(pages)} page(s).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
