# Zkontroluje zadání obrázků: existence ke každému [[obrázek …]], povinná pole, délky. py -3 nastroje/gemini/kontrola.py <slug>...
import sys, re, json, pathlib
sys.stdout.reconfigure(encoding='utf-8')
repo = pathlib.Path(__file__).resolve().parents[2]
vad = 0
for s in sys.argv[1:]:
    for j in re.findall(r'^\[\[obrázek ([a-z0-9-]+):', (repo / 'vyklady' / f'{s}.md').read_text(encoding='utf-8'), re.M):
        e, f = [], repo / 'nastroje/gemini/zadani' / f'{j}.json'
        try: z = json.loads(f.read_text(encoding='utf-8'))
        except Exception as x: print('✗', j, x); vad += 1; continue
        e += [f'chybí {k}' for k in ('hra', 'styl', 'rekvizity', 'alt') if not z.get(k)]
        e += [f'{k} končí tečkou' for k in ('styl', 'rekvizity', 'povolene') if z.get(k, '').endswith('.')]
        if ('komiks' in z) == ('schema' in z): e.append('má mít právě jedno z komiks / schema')
        for p in z.get('komiks', []):
            e += [f'panel bez {k}' for k in ('nadpis', 'videt', 'veta') if not p.get(k)]
            if len(p.get('veta', '')) > 75: e.append(f"dlouhá věta ({len(p['veta'])}): {p['veta']}")
        if 'komiks' in z and len(z['komiks']) not in (4, 6): e.append('komiks má mít 6 (nebo 4) panely')
        if 'schema' in z:
            c = z['schema']; e += [f'schema bez {k}' for k in ('nadpis', 'usporadani', 'ramecky', 'sipky') if not c.get(k)]
            if len(c.get('ramecky', [])) > 10: e.append('víc než 10 rámečků')
            for r in c.get('ramecky', []):
                if len(r.get('text', '')) > 105: e.append(f"dlouhý text ({len(r['text'])}): {r['text']}")
        vad += bool(e); print('✗' if e else '✓', j, *e, sep='\n   ' if e else ' ')
sys.exit(vad > 0)
