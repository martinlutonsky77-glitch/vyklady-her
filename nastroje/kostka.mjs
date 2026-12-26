// Záložka „Kostka pravidel“: štítky kdy / čím / kdo z ../kostky/<slug>.txt k pravidlům z ../navaznosti/<slug>.txt. Kreslí ji ../kostka.js.
const STRANY = ['Kdy', 'Čím', 'Kdo'];
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Položka strany smí patřit k rozšíření („J = Ještěří kult | RL“), * u pravidla = všechny položky té strany.
// → {strany: [{nazev, pohled, polozky: [[kód, název, moduly]]}] (Kdy, Čím, Kdo), moduly: [[kód, název]], pravidla: {název: [kdy, čím, kdo, moduly]}}
export function rozeberKostku(txt, nazvy) {
  const strany = [], moduly = [], pravidla = {};
  let kam = null;
  for (const l of txt.split(/\r?\n/).map(l => l.trim())) {
    if (l.startsWith('## ')) {
      const [klic, nazev = klic] = l.slice(3).split(': '), i = STRANY.indexOf(klic), [n, pohled] = nazev.split(' | ');
      if (i >= 0) kam = (strany[i] = { nazev: n, pohled, polozky: [] }).polozky;
      else if (klic === 'Rozšíření') kam = moduly;
      else if (klic === 'Pravidla') kam = null;
      else throw new Error(`neznámý oddíl „${klic}“.`);
      continue;
    }
    if (!l || l.startsWith('#')) continue;
    if (kam) {
      const [kod, cely = ''] = l.split(' = '), [nazev, m = ''] = cely.split(' | ');
      if (!nazev || kam.some(p => p[0] === kod)) throw new Error(`„${l}“ nemá název, nebo je kód dvakrát.`);
      kam.push([kod, nazev, m.split(' ').filter(Boolean)]);
      continue;
    }
    const i = l.lastIndexOf(': '), nazev = l.slice(0, i), sloupce = l.slice(i + 2).split('|').map(s => s.trim().split(/\s+/).filter(Boolean));
    if (i < 0 || !nazvy.includes(nazev)) throw new Error(`pravidlo „${i < 0 ? l : nazev}“ v navaznostech není.`);
    if (pravidla[nazev]) throw new Error(`„${nazev}“ je tam dvakrát.`);
    if (STRANY.some((_, s) => !sloupce[s]?.length)) throw new Error(`„${nazev}“ nemá vyplněné kdy | čím | kdo.`);
    STRANY.forEach((_, s) => { if (sloupce[s][0] === '*') sloupce[s] = (strany[s]?.polozky || []).map(p => p[0]); });
    sloupce.forEach((kody, s) => kody.forEach(k => {
      if (!(s < 3 ? strany[s]?.polozky : moduly)?.some(p => p[0] === k)) throw new Error(`„${nazev}“ má neznámý kód „${k}“.`);
    }));
    pravidla[nazev] = [...sloupce.slice(0, 3), sloupce[3] || []];
  }
  const chybi = nazvy.filter(n => !pravidla[n]);
  if (chybi.length) throw new Error(`chybí pravidla: ${chybi.join(', ')}.`);
  for (const [kod, nazev, m] of strany.flatMap(s => s.polozky)) if (m.some(x => !moduly.some(p => p[0] === x))) throw new Error(`„${kod} = ${nazev}“ má neznámé rozšíření.`);
  return { strany, moduly, pravidla };
}

export const kostka = (txt, nazvy) => ({ nazev: 'Kostka pravidel', html: `<div class="kostka" data-kostka="${esc(JSON.stringify(rozeberKostku(txt, nazvy)))}"></div>` });
