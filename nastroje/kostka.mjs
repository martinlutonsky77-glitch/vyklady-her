// Záložka „Kostka pravidel“: štítky kdy / čím / kdo z ../kostky/<slug>.txt k pravidlům z ../navaznosti/<slug>.txt. Kreslí ji ../kostka.js.
const STRANY = ['Kdy', 'Čím', 'Kdo'];
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// → {strany: [{nazev, polozky: [[kód, název]]}] (Kdy, Čím, Kdo), moduly: [[kód, název]], pravidla: {název: [kdy, čím, kdo, moduly]}}
export function rozeberKostku(txt, nazvy) {
  const strany = [], moduly = [], pravidla = {};
  let kam = null;
  for (const l of txt.split(/\r?\n/).map(l => l.trim())) {
    if (l.startsWith('## ')) {
      const [klic, nazev = klic] = l.slice(3).split(': '), i = STRANY.indexOf(klic);
      if (i >= 0) kam = (strany[i] = { nazev, polozky: [] }).polozky;
      else if (klic === 'Rozšíření') kam = moduly;
      else if (klic === 'Pravidla') kam = null;
      else throw new Error(`neznámý oddíl „${klic}“.`);
      continue;
    }
    if (!l || l.startsWith('#')) continue;
    if (kam) {
      const [kod, nazev] = l.split(' = ');
      if (!nazev || kam.some(p => p[0] === kod)) throw new Error(`„${l}“ nemá název, nebo je kód dvakrát.`);
      kam.push([kod, nazev]);
      continue;
    }
    const i = l.lastIndexOf(': '), nazev = l.slice(0, i), sloupce = l.slice(i + 2).split('|').map(s => s.trim().split(/\s+/).filter(Boolean));
    if (i < 0 || !nazvy.includes(nazev)) throw new Error(`pravidlo „${i < 0 ? l : nazev}“ v navaznostech není.`);
    if (pravidla[nazev]) throw new Error(`„${nazev}“ je tam dvakrát.`);
    if (STRANY.some((_, s) => !sloupce[s]?.length)) throw new Error(`„${nazev}“ nemá vyplněné kdy | čím | kdo.`);
    sloupce.forEach((kody, s) => kody.forEach(k => {
      if (!(s < 3 ? strany[s]?.polozky : moduly)?.some(p => p[0] === k)) throw new Error(`„${nazev}“ má neznámý kód „${k}“.`);
    }));
    pravidla[nazev] = [...sloupce.slice(0, 3), sloupce[3] || []];
  }
  const chybi = nazvy.filter(n => !pravidla[n]);
  if (chybi.length) throw new Error(`chybí pravidla: ${chybi.join(', ')}.`);
  return { strany, moduly, pravidla };
}

export const kostka = (txt, nazvy) => ({ nazev: 'Kostka pravidel', html: `<div class="kostka" data-kostka="${esc(JSON.stringify(rozeberKostku(txt, nazvy)))}"></div>` });
