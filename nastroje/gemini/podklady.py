# Vypíše z výkladu jen to, co je potřeba k zadání obrázků: oddíly s obrázkem, první kolo a pomocnou kartu.
# py -3 nastroje/gemini/podklady.py <slug>...
import sys, re, pathlib
sys.stdout.reconfigure(encoding='utf-8')
repo = pathlib.Path(__file__).resolve().parents[2]
for s in sys.argv[1:]:
    print(f'\n@@@@@ {s}')
    for c in re.split(r'^(?=#{1,4} )', (repo / 'vyklady' / f'{s}.md').read_text(encoding='utf-8'), flags=re.M):
        if re.search(r'^\[\[obrázek', c, re.M) or re.match(r'#+ .*(krok za krokem|[Pp]omocná karta|Karta kola)', c): print(c.strip())
