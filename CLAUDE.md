# Výklady her

Český web s výklady deskových her Martina Lutonského, veřejně na GitHub Pages:
https://martinlutonsky77-glitch.github.io/vyklady-her/

**Zdroj pravdy jsou texty v tomto repozitáři** (od 6. 11. 2026). Dřív byly v Claude Docs, ke kterým už není přístup;
odkaz „Převzato z Claude Docs“ na začátku souboru je jen historie.

## Kde co je

- `knihovna.md`: seznam her (Hra | Vydání | Styl výkladu | Výklad | Připraveno | O hře), řazený podle abecedy.
  „O hře“ = anotace do seznamu na webu: `Žánr · Jedna věta.` (nejvýš 130 znaků, bez názvu, vydavatele a počtu hráčů).
  Počet hráčů bere web z řádku `**Hráči:** …` na první stránce výkladu.
- `typy.txt`: typy každé hry (`slug: koop, kostky`, 1 až 4). Z nich je na webu výběr „Na co máte chuť?“ a „Podobné hry“.
  Seznam typů, popisky a výpočet podobnosti jsou v `nastroje/typy.mjs`. Výběr je v adrese (`#hraci=4&typ=koop`).
- `navaznosti/<slug>.txt` (nepovinné, mají ho hry se souborem v této složce): na čem které pravidlo stojí. Vznikne z něj záložka `Krok za krokem`;
  texty si bere ze záložky Výklad (oddíl `###`, odrážka `- **Název:** …`, bod `1. **Název:** …`, řádek tabulky). Když se pravidlo ve výkladu přejmenuje,
  sestavení skončí chybou a je potřeba opravit i název tady. Vazby kontroluje Martin.
- `kostky/<slug>.txt` (nepovinné, mají ho hry se souborem v této složce): štítky kdy / čím / kdo / rozšíření ke každému pravidlu z `navaznosti/<slug>.txt`.
  Vznikne z nich záložka `Kostka pravidel` (`kostka.js`, návrh v `docs/superpowers/specs/2026-12-26-kostka-pravidel-design.md`).
  Nové nebo přejmenované pravidlo musí být v obou souborech, jinak sestavení skončí chybou. Štítky kontroluje Martin.
- Tlačítko „Umím“ je u oddílů záložek Výklad, Krok za krokem a Učíme se hrát, stav je jen v prohlížeči čtenáře (`kv-umim`, podle názvu oddílu).
- `vyklady/<slug>.md`: jeden výklad. Záložky začínají řádkem `# Záložka: <název>`. Pořadí na webu je
  Pro hráče · Výklad · Učíme se hrát · Příprava. Hra bez celého výkladu má jen záložku `Pomocná karta`.
- `diagramy/<slug>-<n>.html`: hotový obrázek (`<figure class="schema">…</figure>`). V textu ho zastupuje řádek
  `[[obrázek <slug>-<n>: popis]]`. Když soubor chybí, web napíše „Obrázek … zatím chybí“.
- `krabice/<slug>.webp`: náhled krabice v seznamu, v detailu a u podobných her. Bez souboru web ukáže dlaždici s prvním písmenem.
  Nová hra: řádek `slug: číslo na BGG` do `krabice/cisla.txt` a `py -3 nastroje/krabice.py` (stáhne chybějící z BoardGamePrices, odkaz na ně v patičce webu musí zůstat).
  Vlastní obrázek stačí uložit pod stejným názvem (nejvýš 280 × 280 bodů). Stažený obrázek vždy prohlédnout, jestli patří ke hře.
- `nastroje/`: převod textů na data webu (`prevod.mjs` čisté funkce, `sestav.mjs` práce se soubory, testy).
- `data/`, `index.html`: hotový web. `data/` se negeneruje ručně, jen přes `sestav.mjs`.
  Adresa `#slug` otevře hru na vlastní obrazovce (osnova z nadpisů `##`/`###` vlevo, Zpět vrací seznam na stejné místo),
  přepínač ☀️/🌙 se pamatuje v prohlížeči (`kv-theme`). Převod při tom zahodí nadpis zopakovaný hned pod záložkou
  a řádek „Nov 1, 2026 · @Promens“; samostatný tučný řádek (`**3. Boj**`) se stane nadpisem v osnově; odstavec
  začínající 🗣️ / 🔧 / 🔴 / ⏸️ dostane vlastní vzhled (bublina, šedá poznámka pro vykladače, chyba, pauza).

## Postup

1. Nová hra: soubor `vyklady/<slug>.md` (slug = název bez diakritiky, malými písmeny, pomlčky) a řádek
   v `knihovna.md` na místě podle abecedy a řádek v `typy.txt` (bez něj se web nesestaví). Odkaz mezi výklady: `[Abyss](abyss.md)`.
2. `cd nastroje && npm install` (jen poprvé), `npm test`.
3. `node nastroje/sestav.mjs`: zkušební běh, vypíše, co přibude a co se změní.
4. `node nastroje/sestav.mjs --zapsat "popis vydání"`: zapíše `data/` a přidá vydání do „Co je nového“.
   Úprava jen vzhledu nebo převodu (mění HTML všech her): přidej `--technicke`, aby se hry neoznačily jako nové.
5. `node nastroje/sestav.mjs nahled`: web na http://localhost:8123/, prohlédnout.
6. Commit do vývojové větve, záznam do `ZMENY.md`. Push a PR dělá Martin.

Pravidla psaní výkladů (pojmy, záložky, kontrola Opusem) jsou v agentovi `~/.claude/agents/vyklad-autor.md`.
Repozitář je veřejný: žádné osobní údaje, hesla ani stažená PDF pravidel.
