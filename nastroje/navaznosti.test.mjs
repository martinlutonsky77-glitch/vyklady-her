import test from 'node:test';
import assert from 'node:assert/strict';
import { rozeberNavaznosti, textPravidla, krokZaKrokem } from './navaznosti.mjs';

const VYKLAD = `### Blok 1 · Cíl

🗣️ „Sbíráte body.“

⏸️ Pauza na otázky.

### Blok 2

- **Karty** zamíchej.
- **Mapa:** mýtiny a cesty.
  2. **Karty:** hraj.
- **Pták** je žolík.

| Frakce | Body | Tah |
| --- | --- | --- |
| **Orli** (7) | za hřady | výnos |
`;

test('rozeberNavaznosti: skupiny, jiný název ve výkladu a vazby', () =>
  assert.deepEqual(rozeberNavaznosti('# popis\r\n## Základ\r\nCíl = Blok 1 · Cíl: –\r\nMapa: Cíl\r\n'), [
    { skupina: 'Základ', nazev: 'Cíl', zdroj: 'Blok 1 · Cíl', potrebuje: [] },
    { skupina: 'Základ', nazev: 'Mapa', zdroj: 'Mapa', potrebuje: ['Cíl'] }]));

test('rozeberNavaznosti: ohlásí neznámé nebo pozdější pravidlo, zdvojení a chybějící dvojtečku', () => {
  for (const [txt, chyba] of [['Mapa: Cíl\nCíl: –', /výš není: Cíl/], ['Mapa: Mapa', /výš není/], ['Mapa: –\nMapa: –', /dvakrát/], ['Mapa', /nemá za dvojtečkou/]])
    assert.throws(() => rozeberNavaznosti(txt), chyba);
});

test('textPravidla: oddíl bez pauzy, odrážka, řádek tabulky a chybějící pravidlo', () => {
  assert.equal(textPravidla(VYKLAD, 'Blok 1 · Cíl'), '🗣️ „Sbíráte body.“');
  assert.equal(textPravidla(VYKLAD, 'Mapa'), 'mýtiny a cesty.');
  assert.equal(textPravidla(VYKLAD, 'Karty'), 'hraj.');
  assert.equal(textPravidla(VYKLAD, 'Pták'), 'je žolík.');
  assert.equal(textPravidla(VYKLAD, 'Orli'), '- **Body:** za hřady\n- **Tah:** výnos');
  assert.throws(() => textPravidla(VYKLAD, 'Bitva'), /„Bitva“ ve výkladu není/);
});

test('krokZaKrokem: nadpis nese, na čem pravidlo stojí', () => {
  const { html } = krokZaKrokem('## Základ\nCíl = Blok 1 · Cíl: –\nMapa: Cíl\n## Frakce\nOrli: Cíl, Mapa', VYKLAD, {});
  assert.equal(html.match(/<h2>/g).length, 2);
  assert.match(html, /<h3 data-potrebuje="Cíl\|Mapa">Orli<\/h3>/);
});

test('krokZaKrokem: ohlásí nadpis uvnitř pravidla, i ten ze samostatného tučného řádku', () =>
  assert.throws(() => krokZaKrokem('Kolo: –', '- **Kolo:** **Akce → Události.**', {}), /„Kolo“ je nadpis/));
