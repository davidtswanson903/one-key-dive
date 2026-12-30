"""Turns a new version of the page into index.html: python update.py "path/to/One key dive (5).html"

The page is written elsewhere, as one file. What this changes in it is listed below, and each change must find its place
exactly once, so that a version it no longer fits is refused, not half changed.
"""

import base64
import re
import sys
from pathlib import Path

HERE = Path(__file__).parent
ADDRESS = "https://davidtswanson903.github.io/one-key-dive/"
SAYS = (
    "From one key: a web of galaxies, their stars, planets and moons, down to the shore of a world, with weather, seas "
    "and stars that age. All of it is worked out live on your graphics card, and nothing is loaded."
)
HEAD = f"""<meta name="description" content="{SAYS}">
<meta property="og:type" content="website"><meta property="og:title" content="One key dive">
<meta property="og:description" content="{SAYS}">
<meta property="og:url" content="{ADDRESS}"><meta property="og:image" content="{ADDRESS}preview.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><link rel="canonical" href="{ADDRESS}">
<meta name="theme-color" content="#05060b">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%2305060b'/%3E%3Ccircle cx='16' cy='16' r='8' fill='%23ffc861'/%3E%3C/svg%3E">"""


def font():
    data = base64.b64encode((HERE / "font" / "outfit-latin.woff2").read_bytes()).decode()
    return (
        "<style>/* Outfit, SIL Open Font License 1.1: font/OFL.txt */"
        "@font-face{font-family:Outfit;font-weight:300 600;font-display:swap;"
        f"src:url(data:font/woff2;base64,{data}) format('woff2')}}</style>"
    )


# What is found, as a pattern, and what takes its place.
CHANGES = [
    ("its description", r'<meta name="claude:search" content="[^"]*">', HEAD),
    ("its font, so that nothing is loaded from elsewhere", r'<link href="https://fonts\.googleapis\.com/[^"]*" rel="stylesheet">', font()),
    ("the last line of How it works", r"<p>The rules are made up for a game\.[^<]*</p>", "<p>The rules are made up for this demo.</p>"),
    (
        "the key in the address, so that a link leads to the same universe",
        r"\$\('key'\)\.value=String\(key\);",
        "$('key').value=String(key);try{const u=new URL(location.href);if((u.searchParams.get('key')??'324')!==String(key))"
        "{u.searchParams.set('key',key);history.replaceState(null,'',u)}}catch{/* a page opened from a disk may not */}",
    ),
]


def main(source):
    page = Path(source).read_text(encoding="utf-8").replace("\r\n", "\n")
    for name, found, instead in CHANGES:
        page, times = re.subn(found, lambda _: instead, page)
        if times != 1:
            sys.exit(f"Refused: {name}: found {times} times, not once.")
    if others := sorted(set(re.findall(r'(?:src|href)="(https?://[^"]+)"', page)) - {ADDRESS}):
        sys.exit(f"Refused: the page would load or link {others}.")
    (HERE / "index.html").write_text(page, encoding="utf-8", newline="\n")
    print(f"index.html: {len(page.encode()) / 1000:.0f} kB")


if __name__ == "__main__":
    main(*sys.argv[1:])
