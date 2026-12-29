// Záložka „Krok za krokem“: pravidla z výkladu po jednom a u každého, na čem stojí. Čisté funkce, vazby jsou v ../navaznosti/<slug>.txt.
import { naHtml } from './prevod.mjs';

const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// navaznosti/<slug>.txt → [{skupina, nazev, zdroj, potrebuje: [název, …]}]. Stát se smí jen na pravidle výš, takže nejde vytvořit kruh.
export function rozeberNavaznosti(txt) {
  const pravidla = [];
  let skupina = '';
  for (const l of txt.split(/\r?\n/).map(l => l.trim())) {
    if (l.startsWith('## ')) { skupina = l.slice(3); continue; }
    if (!l || l.startsWith('#')) continue;
    const i = l.lastIndexOf(':');
    if (i < 0) throw new Error(`„${l}“ nemá za dvojtečkou, na čem stojí (nebo –).`);
    const [nazev, zdroj = nazev] = l.slice(0, i).split(' = ').map(s => s.trim());
    const potrebuje = l.slice(i + 1).split(',').map(s => s.trim()).filter(s => s && s !== '–');
    const nezname = potrebuje.filter(p => !pravidla.some(x => x.nazev === p));
    if (nezname.length) throw new Error(`„${nazev}“ stojí na pravidle, které výš není: ${nezname.join(', ')}.`);
    if (pravidla.some(x => x.nazev === nazev)) throw new Error(`„${nazev}“ je tam dvakrát.`);
    pravidla.push({ skupina, nazev, zdroj, potrebuje });
  }
  return pravidla;
}

// Text jednoho pravidla ze záložky Výklad: oddíl ###, odrážka či číslovaný bod („- **Název:** …“, „1. **Název** …“), nebo řádek tabulky (sloupce se změní na odrážky).
export function textPravidla(md, nazev) {
  const radky = md.split(/\r?\n/), od = radky.findIndex(l => l.trim() === `### ${nazev}`);
  if (od >= 0) {
    const kolik = radky.slice(od + 1).findIndex(l => /^#{1,3} /.test(l));
    return radky.slice(od + 1, kolik < 0 ? undefined : od + 1 + kolik).filter(l => !l.startsWith('⏸️')).join('\n').trim();
  }
  const bod = l => l.replace(/^\s*(-|\d+\.) /, '- ');
  for (const zacatek of [`- **${nazev}:** `, `- **${nazev}** `]) { // tvar s dvojtečkou má přednost
    const odrazka = radky.map(bod).find(l => l.startsWith(zacatek));
    if (odrazka) return odrazka.slice(zacatek.length);
  }
  const r = radky.findIndex(l => l.startsWith(`| **${nazev}**`));
  if (r < 0) throw new Error(`pravidlo „${nazev}“ ve výkladu není.`);
  let h = r;
  while (radky[h - 1]?.startsWith('|')) h--;
  const bunky = l => l.trim().slice(1, -1).split(/(?<!\\)\|/).map(s => s.trim()), hlavicka = bunky(radky[h]);
  return bunky(radky[r]).slice(1).map((b, i) => `- **${hlavicka[i + 1]}:** ${b}`).join('\n');
}

export function krokZaKrokem(txt, vykladMd, obrazky) {
  let skupina = '';
  const html = rozeberNavaznosti(txt).map(p => {
    const nadpis = p.skupina === skupina ? '' : `<h2>${esc(skupina = p.skupina)}</h2>\n`;
    const text = naHtml(textPravidla(vykladMd, p.zdroj), obrazky);
    if (/<h[1-3]/.test(text)) throw new Error(`v textu pravidla „${p.nazev}“ je nadpis (i samostatný tučný řádek se jím stane), stránka by se rozbila.`);
    return `${nadpis}<h3 data-potrebuje="${esc(p.potrebuje.join('|'))}">${esc(p.nazev)}</h3>\n${text}`;
  }).join('\n');
  return { nazev: 'Krok za krokem', html };
}
