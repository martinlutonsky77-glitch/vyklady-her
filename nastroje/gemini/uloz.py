# Uloží obrázky z Gemini: nejnovější Stažené/<jméno>*.png → diagramy/<jméno>.webp + diagramy/<jméno>.html
# py -3 nastroje/gemini/uloz.py <jméno>...   (alt z nastroje/gemini/zadani/<jméno>.json, popisek ze zástupného řádku ve výkladu)
import sys, re, json, html, pathlib
from PIL import Image

repo = pathlib.Path(__file__).resolve().parents[2]
stazene = pathlib.Path.home() / 'Downloads'
vyklady = '\n'.join(p.read_text(encoding='utf-8') for p in (repo / 'vyklady').glob('*.md'))
for jm in sys.argv[1:]:
    src = max(stazene.glob(f'{jm}*.png'), key=lambda p: p.stat().st_mtime)
    im = Image.open(src).convert('RGB'); w, h = im.size
    im.save(repo / 'diagramy' / f'{jm}.webp', 'WEBP', quality=80, method=6)
    alt = json.loads((repo / 'nastroje/gemini/zadani' / f'{jm}.json').read_text(encoding='utf-8'))['alt']
    cap = re.search(r'\[\[obrázek ' + re.escape(jm) + r': (.*?)\]\]', vyklady).group(1)
    (repo / 'diagramy' / f'{jm}.html').write_text(
        f'<figure class="schema"><div class="schema-plocha"><img src="diagramy/{jm}.webp" width="{w}" height="{h}" loading="lazy" '
        f'style="display:block;width:100%;height:auto" alt="{html.escape(alt)}"></div>'
        f'<figcaption>{html.escape(cap, quote=False)} · obrázek nakreslil Gemini</figcaption></figure>\n', encoding='utf-8')
    for p in stazene.glob(f'{jm}*.png'): p.unlink()
    print(jm, w, h, (repo / 'diagramy' / f'{jm}.webp').stat().st_size)
