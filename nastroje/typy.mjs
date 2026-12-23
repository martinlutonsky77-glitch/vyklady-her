// Typy her: výběr „Na co máte chuť?“ a „Podobné hry“. Čisté funkce, zařazení her je v ../typy.txt.

// Klíč → popisek na webu, v pořadí tlačítek.
export const TYPY = {
  rodinne: 'Rodinné a oddechové', koop: 'Společně proti hře', pribeh: 'Příběh a kampaň', hrdinove: 'Hrdinové a příšery',
  uzemi: 'Boj a území', euro: 'Budování a ekonomika', delnici: 'Umísťování dělníků', balicek: 'Stavba balíčku',
  karty: 'Karetní', kostky: 'Kostky', dlazdice: 'Dlaždice a skládání', dedukce: 'Dedukce a hádanky', tajne: 'Skryté role a tajné cíle',
};

// typy.txt → {slug: [typ, …]}. Chybu ohlásí hned, aby se na web nedostala hra bez typu nebo s překlepem.
export function rozeberTypy(txt, slugy) {
  const typy = {};
  for (const l of txt.split(/\r?\n/).filter(l => l.trim() && !l.startsWith('#'))) {
    const [slug, seznam = ''] = l.split(':').map(s => s.trim());
    const t = seznam.split(',').map(s => s.trim()).filter(Boolean), cizi = t.filter(x => !Object.hasOwn(TYPY, x));
    if (cizi.length || !t.length) throw new Error(`typy.txt, ${slug}: ${t.length ? `neznámý typ ${cizi.join(', ')}` : 'chybí typ'}.`);
    if (typy[slug]) throw new Error(`typy.txt: ${slug} je tam dvakrát.`);
    typy[slug] = t;
  }
  const chybi = slugy.filter(s => !typy[s]), navic = Object.keys(typy).filter(s => !slugy.includes(s));
  if (chybi.length || navic.length) throw new Error(`typy.txt: chybí ${chybi.join(', ') || '–'}; navíc ${navic.join(', ') || '–'}.`);
  return typy;
}

// „2–4 hráči (➕ 2–6)“ → [2,3,4,5,6]; 6 znamená „6 a víc“. Rozšíření se počítá, na webu je u hry vidět ➕.
export function pocty(hraci) {
  const nebo = hraci.match(/^(\d+) nebo (\d+)/);
  const rozsahy = nebo ? [[+nebo[1], +nebo[1]], [+nebo[2], +nebo[2]]] : [...hraci.matchAll(/(\d+)(?:–(\d+))?/g)].map(m => [+m[1], +(m[2] || m[1])]);
  return [1, 2, 3, 4, 5, 6].filter(n => rozsahy.some(([a, b]) => n === 6 ? b >= 6 : a <= n && n <= b));
}

// Nejpodobnější hry: shoda typů (vzácnější typ váží víc) a trochu i počtu hráčů. Bez společného typu hra podobná není.
export function podobne(hra, hry, kolik = 5) {
  const vaha = t => Math.log(1 + hry.length / hry.filter(g => g.typy.includes(t)).length);
  const soucet = t => t.reduce((s, x) => s + vaha(x), 0);
  const shoda = (a, b, mira) => { const spolu = a.filter(x => b.includes(x)); return mira(spolu) / (mira([...new Set([...a, ...b])]) || 1); };
  const koop = g => g.typy.includes('koop'); // hra spolu × proti sobě je větší rozdíl než jiný typ
  return hry.filter(g => g.slug !== hra.slug && g.typy.some(t => hra.typy.includes(t)))
    .map(g => ({ g, body: (shoda(hra.typy, g.typy, soucet) + 0.3 * shoda(hra.pro, g.pro, x => x.length)) * (koop(g) === koop(hra) ? 1 : 0.5) }))
    .sort((a, b) => b.body - a.body || a.g.slug.localeCompare(b.g.slug)).slice(0, kolik).map(x => x.g.slug);
}
