# Detail hry: přehlednější stránka + tmavý vzhled (8. 12. 2026)

## Proč
Detail hry je nepřehledný všude (u stolu, při přípravě i pro hráče): dlouhá stěna textu, zdvojený nadpis,
zbytky z dokumentů („Nov 1, 2026 · @Promens“), poznámky pro vykladače smíchané s tím, co se říká nahlas.
Martin chce navíc přepínat do tmavého vzhledu.

## Cíle
- Hra se otevře na vlastní obrazovce: nahoře „← Zpět na seznam“, název, štítky (celý výklad, sólo, počet hráčů), anotace, vydání, záložky.
- Vedle textu stálá osnova oddílů záložky (varianta A); klik skočí na oddíl, při čtení se zvýrazňuje aktuální.
  Na úzké obrazovce (mobil) je osnova rozbalovací menu nad textem.
- Vzhled odstavců podle značek: 🗣️ zvýrazněná „bublina“, 🔧 šedý nenápadný rámeček, 🔴 červený rámeček,
  ⏸️ drobná šedá čára/pauza.
- Ve všech výkladech zmizí řádek s anglickým datem a „@Promens“ a nadpis zopakovaný hned pod záložkou („# Výklad: …“).
- Přepínač ☀️/🌙 v hlavičce; bez volby platí nastavení počítače, volba se pamatuje v prohlížeči.

## Co se nemění
- Texty výkladů (obsah, pořadí záložek) – úprava je jen ve zobrazení a při převodu na web.
- Seznam her, hledání, filtry a novinky zůstávají, jak jsou.
- Odkazy `…/#slug`, které už kolují, otevřou rovnou detail hry.

## Postupy (zváženo)
1. **Přepnutí na jedné stránce** (vybráno): klik na hru schová seznam a ukáže detail; Zpět vrátí seznam na stejné místo
   a se stejným hledáním. Nejmenší zásah, jeden soubor `index.html` + drobnost v `nastroje/prevod.mjs`.
2. Samostatný soubor na každou hru: lepší pro Google, ale víc kódu a přesměrování starých odkazů. Zamítnuto.

## Jak (moje rozhodnutí, k připomínkám)
- `prevod.mjs` (převod na web): odstraní řádek s datem a zdvojený nadpis; samostatný tučný odstavec typu
  „**3. Herní kolo (blok 2)**“ převede na nadpis 3. úrovně, aby šel do osnovy; odstavcům se značkou na začátku dá třídu
  (`say`, `me`, `err`, `pauza`). Pokryté testem.
- Osnova se staví v prohlížeči z nadpisů 2. a 3. úrovně v otevřené záložce.
- Tlačítko „Kopírovat odkaz na hru“ zůstává v hlavičce detailu.
- Cvičně se ověří na HEXplore It: The Forests of Adrimon v náhledu, pak zkontroluji ještě 2–3 hry s jinou stavbou
  (Godai s „### Blok“, hra jen s pomocnou kartou). Úprava platí pro všechny hry najednou.
- Vydání až na tvůj pokyn (větev `ux-uprava`).
