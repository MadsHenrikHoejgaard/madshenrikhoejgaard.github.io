"""Stops the build if an article still waits for a picture, or points to one
that is not in its folder. The live site then stays as it was."""
import re, sys, urllib.parse, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
wrong = []
for page in sorted((root / "posts").glob("*/index.qmd")):
    text = re.sub(r"<!--.*?-->", "", page.read_text(encoding="utf-8"), flags=re.S)
    head = text.split("---\n", 2)[1]
    if re.search(r"(?m)^draft:\s*true", head):
        continue
    waiting = text.count(".picture-to-come")
    if waiting:
        wrong.append(f"{page.parent.name}: {waiting} picture(s) still to come")
    text = re.sub(r"(?s)```.*?```", "", text)
    names = re.findall(r"!\[(?:[^\[\]]|\[[^\]]*\])*\]\(([^)\s]+)", text)
    names += re.findall(r'(?m)^image:\s*"?([^"\n]+?)"?\s*$', head)
    for name in dict.fromkeys(names):
        if re.match(r"https?:", name):
            wrong.append(f"{page.parent.name}: loads a picture from another website, {name[:70]}")
            continue
        where = root / name.lstrip("/") if name.startswith("/") else page.parent / urllib.parse.unquote(name)
        if not where.is_file() or where.stat().st_size == 0:
            wrong.append(f"{page.parent.name}: the picture {name} is missing")
if wrong:
    sys.exit("PICTURES MISSING. Nothing is published.\n  " + "\n  ".join(wrong))
