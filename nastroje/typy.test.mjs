import test from 'node:test';
import assert from 'node:assert/strict';
import { rozeberTypy, pocty, podobne } from './typy.mjs';
import { hraci } from './prevod.mjs';

test('rozeberTypy: načte typy a přeskočí komentáře', () =>
  assert.deepEqual(rozeberTypy('# popis: x\r\nazul: dlazdice, rodinne\r\n', ['azul']), { azul: ['dlazdice', 'rodinne'] }));

test('rozeberTypy: ohlásí překlep, prázdný typ, chybějící, přebývající a zdvojenou hru', () => {
  for (const [txt, slugy, chyba] of [['azul: dlazdyce', ['azul'], /neznámý typ dlazdyce/], ['azul:', ['azul'], /chybí typ/],
    ['azul: karty', ['azul', 'bus'], /chybí bus/], ['azul: karty', [], /navíc azul/], ['azul: karty\nazul: euro', ['azul'], /dvakrát/]])
    assert.throws(() => rozeberTypy(txt, slugy), chyba);
});

test('pocty: rozsah, rozšíření, „nebo“, velké skupiny a chybějící údaj', () => {
  assert.deepEqual(pocty('2–4 hráči'), [2, 3, 4]);
  assert.deepEqual(pocty('2–4 hráči (➕ 1–6)'), [1, 2, 3, 4, 5, 6]);
  assert.deepEqual(pocty('2 nebo 4 hráči'), [2, 4]);
  assert.deepEqual(pocty('4–10 hráčů'), [4, 5, 6]);
  assert.deepEqual(pocty('1 hráč'), [1]);
  assert.deepEqual(pocty(''), []);
});

test('hraci: délka hry v minutách není počet hráčů', () =>
  assert.equal(hraci('**Hráči:** 1–4 · 80 minut · rozšíření Předáci (počet hráčů nemění)'), '1–4 hráči'));

test('podobne: rozhodují společné typy, pak počet hráčů; hra sama a hry bez společného typu chybí', () => {
  const h = (slug, typy, pro = [2]) => ({ slug, typy, pro });
  const hry = [h('a', ['koop', 'kostky'], [1, 2]), h('b', ['koop', 'kostky'], [5]), h('c', ['koop', 'kostky'], [1, 2]), h('d', ['koop']), h('e', ['euro'])];
  assert.deepEqual(podobne(hry[0], hry), ['c', 'b', 'd']);
  assert.deepEqual(podobne(hry[0], hry, 1), ['c']);
});

test('podobne: ke kooperativní hře patří přednostně kooperativní', () => {
  const h = (slug, typy) => ({ slug, typy, pro: [2] });
  const hry = [h('a', ['koop', 'kostky', 'rodinne']), h('b', ['kostky', 'rodinne']), h('c', ['koop', 'rodinne', 'dedukce'])];
  assert.deepEqual(podobne(hry[0], hry), ['c', 'b']);
});
