"""Genera artifact.html (versión para claude.ai) a partir de index.html.

Uso: python tools/build_artifact.py   (desde la carpeta del proyecto)
"""
import re
from pathlib import Path

root = Path(__file__).resolve().parent.parent
s = (root / "index.html").read_text(encoding="utf-8")
s = re.sub(r"<!doctype html>\s*", "", s, flags=re.I)
s = re.sub(r"</?html[^>]*>\s*", "", s)
s = re.sub(r"</?head>\s*", "", s)
s = re.sub(r"<body>\s*", "", s).replace("</body>", "")
s = s.replace('<meta charset="utf-8">', "")
s = s.replace('<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">', "")
s = re.sub(r"<title>[^<]*</title>", "<title>Cabañas El Puente</title>", s)
s = re.sub(r'\s*<link rel="manifest"[^>]*>', "", s)
(root / "artifact.html").write_text(s.strip() + "\n", encoding="utf-8")
print("artifact.html listo")
