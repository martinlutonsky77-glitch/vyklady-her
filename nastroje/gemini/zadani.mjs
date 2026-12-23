// Sestaví zadání obrázků pro Gemini (Nano Banana) z nastroje/gemini/zadani/<jméno>.json.
// node nastroje/gemini/zadani.mjs <jméno>...        → vypíše kód pro Chrome (fronta kreslení)
// node nastroje/gemini/zadani.mjs --text <jméno>    → vypíše jen text zadání (kontrola)
import { readFileSync } from 'node:fs';

const dir = new URL('./', import.meta.url);
const nacti = (j) => JSON.parse(readFileSync(new URL(`zadani/${j}.json`, dir), 'utf8'));

const pravidlaTextu = (povolene) =>
  'Text v obrázku: jen nadpisy a věty uvedené níže, přesně v uvedeném znění, česky, bez překlepů; uvozovky jen vymezují text, do obrázku je nekresli. ' +
  'Žádné jiné nápisy, bubliny, čísla, loga ani popisky na kartách a komponentech' +
  (povolene ? ` (jediná výjimka: ${povolene})` : '') +
  '; karty a komponenty kresli bez čitelného textu. Nic nepřidávej, co v zadání není, a nic nevynechávej.';

export function zadani(z) {
  const styl = `Styl: ${z.styl}. Plochá ilustrace s čistými obrysy, světlé pozadí.`;
  if (z.komiks) return [
    `Nakresli obrázek: komiks o ${z.komiks.length} panelech ve 2 řadách, poměr stran 3:2, k výuce deskové hry ${z.hra}.`, styl,
    `Ve všech panelech stejné postavy a rekvizity: ${z.rekvizity}.`, pravidlaTextu(z.povolene),
    'Každý panel má nahoře rámeček s nadpisem a dole rámeček s větou.',
    ...z.komiks.map((p, i) => `Panel ${i + 1}: nadpis „${p.nadpis}“. Na obrázku: ${p.videt} Věta: „${p.veta}“`),
  ].join(' ');
  const s = z.schema;
  return [
    `Nakresli obrázek: přehledné schéma (infografika), poměr stran 3:2, k deskové hře ${z.hra}.`, styl,
    `Uspořádání: ${s.usporadani}. Malé ikonky: ${z.rekvizity}.`, pravidlaTextu(z.povolene),
    `Nadpis: „${s.nadpis}“.`,
    ...s.ramecky.map((r, i) => `Rámeček ${i + 1} s nadpisem „${r.nadpis}“ a textem „${r.text}“${r.videt ? `, ikonka: ${r.videt}` : ''}.`),
    s.sipky ? `Šipky: ${s.sipky}` : '', s.poznamka ? `Dole poznámka: „${s.poznamka}“` : '',
  ].filter(Boolean).join(' ');
}

const arg = process.argv.slice(2);
if (arg[0] === '--text') console.log(zadani(nacti(arg[1])));
else if (arg.length) {
  const fronta = arg.map((j) => [j, zadani(nacti(j))]);
  console.log(readFileSync(new URL('prohlizec.js', dir), 'utf8').replace('/*FRONTA*/[]', JSON.stringify(fronta)));
} else console.error('Použití: node nastroje/gemini/zadani.mjs [--text] <jméno>...');
