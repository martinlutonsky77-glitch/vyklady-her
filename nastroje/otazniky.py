# Vypíše řádky s otazníky ❓ ve výkladech (bez vysvětlivek značek). py -3 nastroje/otazniky.py <slug>...   bez parametru: počty podle her
import sys, pathlib
sys.stdout.reconfigure(encoding='utf-8')
v = pathlib.Path(__file__).resolve().parents[1] / 'vyklady'
def radky(s): return [(i, l) for i, l in enumerate((v / f'{s}.md').read_text(encoding='utf-8').splitlines(), 1) if '❓' in l and '🗣️ říkáš' not in l]
for s in sys.argv[1:]:
    print(f'\n## {s}'); [print(f'{i}: {l}') for i, l in radky(s)]
if len(sys.argv) == 1:
    p = {f.stem: sum(l.count('❓') for _, l in radky(f.stem)) for f in v.glob('*.md')}
    [print(n, s) for s, n in sorted(p.items(), key=lambda x: -x[1])]; print('celkem', sum(p.values()))
