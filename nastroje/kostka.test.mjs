import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { rozeberKostku, kostka } from './kostka.mjs';

const TXT = `# popis\r
## Kdy: Fáze\r
1 = Hod
2 = Akce
## Čím
M = Meč
- = Samo
## Kdo: Strana | Moje strana
A = Elfové
B = Skřeti
C = Draci | R
## Rozšíření
R = Páni
## Pravidla
Kostky: 1 | - | *
Pohyb: 2 | M | A
Bitva: 1 2 | M | B
Prsten: 2 | - | A | R
`, NAZVY = ['Kostky', 'Pohyb', 'Bitva', 'Prsten'];
const js = vm.runInNewContext(fs.readFileSync(new URL('../kostka.js', import.meta.url), 'utf8') + '\n;({ kostkaPlati, kostkaFiltr, kostkaSloupec })', {});
const rovno = (a, b) => assert.deepEqual(JSON.parse(JSON.stringify(a)), b);

test('rozeberKostku: strany, rozšíření a štítky', () => {
  const d = rozeberKostku(TXT, NAZVY);
  assert.deepEqual(d.strany.map(s => s.nazev), ['Fáze', 'Čím', 'Strana']);
  assert.equal(d.strany[2].pohled, 'Moje strana');
  assert.deepEqual(d.pravidla.Kostky[2], ['A', 'B', 'C']);
  assert.deepEqual(d.pravidla.Bitva, [['1', '2'], ['M'], ['B'], []]);
  assert.deepEqual(d.pravidla.Prsten[3], ['R']);
  assert.match(kostka(TXT, NAZVY).html, /data-kostka="\{&quot;strany/);
});

test('rozeberKostku: ohlásí chybějící, neznámé a zdvojené pravidlo, neznámý kód a prázdný sloupec', () => {
  for (const [txt, nazvy, chyba] of [
    [TXT, [...NAZVY, 'Mapa'], /chybí pravidla: Mapa/],
    [TXT, NAZVY.slice(1), /„Kostky“ v navaznostech není/],
    [TXT + 'Pohyb: 2 | M | A', NAZVY, /dvakrát/],
    [TXT.replace('2 | M | A', '9 | M | A'), NAZVY, /neznámý kód „9“/],
    [TXT.replace('Draci | R', 'Draci | X'), NAZVY, /neznámé rozšíření/],
    [TXT.replace('2 | M | A', '2 |  | A'), NAZVY, /nemá vyplněné/],
  ]) assert.throws(() => rozeberKostku(txt, nazvy), chyba);
});

test('výběr: vypnuté rozšíření se nepočítá, funguje všemi směry a sloupec nefiltruje sám sebe', () => {
  const d = rozeberKostku(TXT, NAZVY), zaklad = js.kostkaPlati(d, []), umi = new Set(['Pohyb']);
  rovno(zaklad, ['Kostky', 'Pohyb', 'Bitva']);
  rovno(js.kostkaPlati(d, ['R']), NAZVY);
  rovno(js.kostkaSloupec(d, zaklad, [[1, 'M']], 0, umi, []).map(p => [p.kod, p.umim, p.celkem]), [['1', 0, 1], ['2', 1, 2]]);
  rovno(js.kostkaSloupec(d, zaklad, [[1, 'M']], 1, umi, []).map(p => p.kod), ['M', '-']);
  rovno(js.kostkaSloupec(d, zaklad, [[3, 'Bitva']], 2, umi, []).map(p => [p.kod, p.celkem]), [['B', 2]]);
  rovno(js.kostkaSloupec(d, zaklad, [], 2, umi, []).map(p => p.kod), ['A', 'B']); // strana z vypnutého rozšíření
  rovno(js.kostkaSloupec(d, zaklad, [], 2, umi, ['R']).map(p => p.kod), ['A', 'B', 'C']);
  rovno(js.kostkaFiltr(d, zaklad, [[0, '2'], [2, 'B']]), ['Bitva']);
});
