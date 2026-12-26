# Obrázky z Gemini (Nano Banana)

Komiks prvního tahu a schéma kola ke každému výkladu kreslí Gemini (gemini.google.com, přihlášený účet, model „Automaticky“).
Bezplatný účet má denní limit obrázků (18. 12. 2026 to bylo zhruba 27, pak čekání do obnovy; fronta při limitu sama skončí).
Zadání se nepíše volně, ale jako `zadani/<jméno>.json`. Šablona v `zadani.mjs` k němu přidá pevná pravidla,
díky kterým obrázek vychází napoprvé (ověřeno na 26 obrázcích 18. 12. 2026: české texty 100 % bez chyb).

## Postup

1. **Zadání:** pro každý řádek `[[obrázek <jméno>: …]]` ve výkladu napiš `zadani/<jméno>.json` (vzor: `harmonies-1.json`, `harmonies-2.json`).
   Obsah ber jen z výkladu (text pod zástupným řádkem, Kolo 1, Výklad). Kontrola: `node nastroje/gemini/zadani.mjs --text <jméno>`.
2. **Kreslení:** `node nastroje/gemini/zadani.mjs <jméno>...` vypíše kód; spusť ho v Chrome v kartě gemini.google.com
   (javascript_tool). Fronta běží na pozadí (jeden obrázek asi 30–40 s), stav je ve `window.__vysl`. Obrázky jdou do Stažených souborů.
3. **Kontrola očima** (Read PNG): texty, pořadí kroků, počty, žádné cizí nápisy. Chybu oprav v tomtéž chatu dotazem
   „Uprav jen …, jinak nic neměň, texty nech stejné.“ a stáhni znovu, nebo uprav JSON a kresli znovu.
4. **Uložení:** `py -3 nastroje/gemini/uloz.py <jméno>...` → `diagramy/<jméno>.webp` + `.html` (nejnovější stažený soubor, i „(1)“).
5. Vydání jako vždy přes `sestav.mjs`.

## Jak psát zadání (proč to funguje)

- **`veta` / `text`:** jedna celá česká věta se slovesem, krátká (do ~110 znaků), přesně tak, jak má být v obrázku. Herní pojmy podle výkladu
  (anglické vydání anglicky). Tyhle texty Gemini kreslí spolehlivě.
- **`videt`:** co má být na obrázku (scéna, kdo co dělá, rekvizity, počty). Bez toho si Gemini scénu domýšlí.
- **`rekvizity`:** postavy a komponenty, které mají vypadat ve všech panelech stejně („Jack je vždy Jack of Spades“).
- **`styl`:** vzhled a nálada konkrétní hry (barvy, materiály, svět). Stejný pro komiks i schéma jedné hry.
- **`povolene`:** jediné nápisy navíc, které smí být vidět (např. čísla na kartách). Jinak šablona zakazuje všechny nápisy mimo nadpisy a věty;
  dřív právě tam vznikaly chyby (zkomolené názvy karet, anglické bubliny, vymyšlené odznaky).
- **Počty** chtěj jen tam, kde jsou nutné, a „velké, vedle sebe v řadě“. Malé shluky žetonů Gemini nepočítá.
- **Tematičnost nejvíc zlepší fotka** vlastní krabice nebo komponent přiložená do chatu před odesláním (Chrome: file_upload na tlačítko +).
  Gemini pak sladí barvy a styl se skutečnou hrou; v zadání napiš „drž se barev a stylu z přiložené fotky, nekopíruj ji“.

- **Šipky ve schématu:** vypiš přesně, odkud kam vedou, a kde žádná není. Jinak Gemini spojí všechno se vším (Na křídlech 23. 12.: šipka
  k efektům od akce, která je nespouští). Šipku nikdy nedávej do ikonky, směr si Gemini obrátí.
- **Zpětné šipky a šipky mezi řadami** Gemini plete nejčastěji. Napiš „přesně N šipek“, vyjmenuj je a zpětnou raději vynech.
- **Kostky s danou hodnotou** chtěj „zepředu jako ploché čtverce, vidět je jen jedna stěna“, jinak je nahoře jiné číslo.
- **Pravidlo musí platit i v kresbě**, nejen ve větě: co má být nad čím, kolik krajin má dílek, kolik figurek celkem zbývá. Popiš to ve `videt`.
- **Známé věci pojmenuj vzhledem** („Mars: celá rezavá pouštní koule bez kontinentů“), jinak vyjde Země.
- **Vojáci, zbraně, mučení, krev, skutečné symboly:** Gemini je odmítá, kresli je mírně a obecně (strážný v šedé uniformě).
- **Odmítnutí („nemůžu generovat nebezpečné obrázky“):** ze zadání pryč „válečná“, „komando“, puška, výbuch; pomohlo retro sci-fi, dobrodružka a robot (Reichbusters 23. 12.).
- **Odmítnutí („kvůli zájmům poskytovatelů obsahu třetích stran“):** hru vynech. 26. 12. takto odmítl Star Wars: Outer Rim a Imperial Assault; Shatterpoint a Villainous prošly. Obě odmítnuté hry (i bez názvu v zadání) kreslí `nastroje/kresby/star-wars.mjs` jako SVG.
- **Podklady a kontrola:** `py -3 nastroje/gemini/podklady.py <slug>` vypíše potřebné části výkladu, `py -3 nastroje/gemini/kontrola.py <slug>...`
  zkontroluje formát a délky. Pořadí her je ve `FRONTA.md`.

## Formát JSON

```json
{ "hra": "…", "styl": "…", "rekvizity": "…", "povolene": "…volitelné…", "alt": "popis pro čtečky",
  "komiks": [ { "nadpis": "…", "videt": "…", "veta": "…" } ] }
```
nebo místo `komiks`:
```json
  "schema": { "nadpis": "…", "usporadani": "…", "ramecky": [ { "nadpis": "…", "text": "…", "videt": "…volitelné…" } ],
              "sipky": "…volitelné…", "poznamka": "…volitelné…" }
```
