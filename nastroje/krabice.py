"""Náhledy krabic: krabice/cisla.txt (slug: číslo hry na BGG [jazyk, když se nemá brát české vydání]) -> krabice/<slug>.webp. Stáhne jen chybějící.

Spuštění:  py -3 nastroje/krabice.py        (potřebuje ImageMagick, příkaz magick)
Zdroj obrázků je veřejné API BoardGamePrices (podmínka: odkaz na ně na stránce, je v patičce webu). Přednost má české vydání, pak anglické.
Vlastní obrázek: uložit jako krabice/<slug>.webp (výška i šířka nejvýš 280 bodů), skript ho nepřepíše.
"""
import json, subprocess, sys, time, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
D = Path(__file__).resolve().parent.parent / "krabice"
otevri = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "vyklady-her/1.0"}), timeout=60).read()
cisla = {s: (*b.split(), "CZ")[:2] for s, b in (r.split(": ") for r in (D / "cisla.txt").read_text("utf8").splitlines() if r)}
chybi = {s: b for s, b in cisla.items() if not (D / f"{s}.webp").exists()}
ids, api = sorted({b for b, _ in chybi.values() if b != "-"}, key=int), {}
for i in range(0, len(ids), 20):
    q = urllib.parse.urlencode({"eid": ",".join(ids[i:i + 20]), "currency": "CZK", "destination": "DE", "sitename": "martinlutonsky77-glitch.github.io"})
    for x in json.loads(otevri("https://boardgameprices.co.uk/api/info?" + q))["items"]:
        if "item_unknown" not in (x.get("image") or "item_unknown"):  # místo chybějícího obrázku posílá otazník
            api.setdefault(str(x["external_id"]), []).append(x)
    time.sleep(1)


def poradi(x, jazyk):
    j = x["versions"].get("lang", []) if isinstance(x["versions"], dict) else []  # bez údaje vrací API seznam
    return 0 if jazyk in j else 1 if "GB" in j else 2


def stahni(slug):
    bgg, jazyk = chybi[slug]
    for x in sorted(api.get(bgg, []), key=lambda x: poradi(x, jazyk)):
        try:
            subprocess.run(["magick", "-", "-background", "white", "-flatten", "-fuzz", "4%", "-trim", "+repage", "-resize", "280x280>", "-quality", "78", str(D / f"{slug}.webp")], input=otevri(x["image"]), check=True, capture_output=True)
            return f"{slug}: {x['name']}"
        except Exception as e:
            print(f"CHYBA {slug}: {e}")
    return f"CHYBÍ {slug} ({bgg})"


with ThreadPoolExecutor(8) as e:
    print(*e.map(stahni, chybi), sep="\n")
