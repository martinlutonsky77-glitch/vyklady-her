---
name: "vysvetleni-deskove-hry"
description: "Připraví podklady k vysvětlení konkrétní deskové hry: jádro hry pro vysvětlovače a tahák výkladu pro spoluhráče, z pravidel a online videí."
---

# Vysvětlení deskové hry

Použij, když uživatel řekne název hry a chce ji pochopit a umět vysvětlit ostatním. Uživatel hraje hlavně komplexní (strategické) deskové hry, ne dětské. Hry má v českém i anglickém vydání. K některým hrám má sešit v NotebookLM. Piš česky, srozumitelně, bez anglického žargonu (anglický termín jen v závorce, když je potřeba).


## Princip
Lidé si pravidlo pamatují, jen když vědí, k čemu slouží. Výklad jde shora dolů: proč (téma, cíl) → jak (tah) → detaily až během hry.

Co a jak vysvětlovat NEURČUJE obecná šablona, ale konkrétní hra. Rozsah, pořadí a styl výkladu vždy vyčti z pravidel, videí a diskusí na BoardGameGeek (krok 3) a šablonu jim přizpůsob.

## Rychlá verze napřed
Uživatel nemá čekat na všechno. Pořadí práce:
1. Kroky 0–2 a základní rozbor z pravidel a jednoho videa.
2. Založ dokument hry (se záložkami, viz Výstup) a jako první do něj napiš **Jádro hry** a **Tahák na stůl**. Krátce uživateli řekni, že tyto dvě části už jsou použitelné.
3. Pak doplň diskuse na BGG a seznam „pozor na“ a podle něj uprav tahák.
4. Nakonec obrázek kola, pomocnou kartu, připomenutí, první hru a zápis do knihovny.

## Postup
0. **Knihovna.** Nejdřív se podívej do Knihovny výkladů her (dokumentovými nástroji). Je-li tam hra už zapsaná, otevři její dokument a doplň/aktualizuj ho, nezakládej nový.
1. **Vydání, BGG a NotebookLM.** Potřebuješ vědět: které vydání uživatel má (české, nebo anglické; případně edici), odkaz na hru na BoardGameGeek a zda má ke hře sešit v NotebookLM (a odkaz na něj).
   - Nejdřív to hledej v evidenci sbírky Herní Kallax na uživatelově Google Disku (je-li připojený konektor na Google Disk); u hry může být vydání, odkaz na BGG a odkaz na sešit v NotebookLM.
   - Co tam není nebo není dostupné, zjisti jednou krátkou otázkou (všechno najednou).
2. **Zdroje.**
   - **Sešit v NotebookLM (má-li ho)** je první zdroj pravidel – odpovídá jen z nahraných podkladů a cituje místo v pravidlech. Přímý konektor na NotebookLM není, proto:
     - je-li dostupný Claude v Chrome (uživatelův přihlášený prohlížeč), otevři sešit a polož mu otázky ze sady níže (jen čteš a ptáš se, nic v sešitu neměň, nemaž, nesdílej);
     - jinak uživateli dej sadu otázek ke zkopírování a počkej na odpovědi, nebo pokračuj z ostatních zdrojů a NotebookLM použij na kontrolu (krok 9).
   - **Pravidla** přiložená uživatelem, jinak oficiální pro jeho vydání (web vydavatele, BoardGameGeek), plus FAQ a opravy pravidel.
   - **Výuková videa** (Watch It Played, Rahdo Runs Through, Dice Tower, české kanály) – obsah si přečti (popis, přepis, kapitoly).
   - **Diskuse na BoardGameGeek** (krok 3).
   U nejasností uveď, odkud informace je. Fakta neodhaduj z paměti. Kde se zdroje rozcházejí, platí pravidla daného vydání a oficiální FAQ.

   **Sada otázek pro NotebookLM** (na začátek první zprávy: „Odpovídej česky, jen z nahraných zdrojů, a u každého tvrzení uveď místo v pravidlech.“):
   1. O čem hra je a kdo jsou hráči? Odpověz jednou větou.
   2. Jak přesně se vyhrává? Vypiš všechny zdroje vítězných bodů, průběžné i na konci hry.
   3. Jaká je kostra hry: kola, fáze, pořadí hráčů a co se děje mezi koly?
   4. Jaké možnosti má hráč ve svém tahu? Seřaď je od nejdůležitější.
   5. Co se ve hře v co mění (suroviny, karty, akce, body)? Popiš celý řetěz převodů.
   6. Čeho je ve hře nedostatek a o co hráči soupeří?
   7. Co spouští konec hry a jak probíhá závěrečné bodování?
   8. Jak probíhá příprava hry, krok za krokem? Liší se podle počtu hráčů?
   9. Která pravidla jsou v textu zvlášť zdůrazňená (rámečky, upozornění, „nezapomeňte“)?
   10. Vypiš výjimky a pravidla pro zvláštní situace.
   11. Jsou v podkladech místa, která si odporují nebo nějakou situaci neřeší?
   12. Jaké jsou rozdíly mezi pravidly a výkladem ve videích (pokud jsou videa ve zdrojích)?
3. **Rozbor hry – co vyčíst z pravidel, videí a diskusí:**
   - Z pravidel: kolik místa dostávají jednotlivé části (kde je těžiště); ekonomika – co se v co mění (suroviny → stavby → body); bodování – průběžné, koncové, skryté cíle, jak moc řídí rozhodnutí; množství ikon a komponent; struktura kola a opakující se fáze; výjimky zdůrazněné v rámečcích nebo opakovaně.
   - Z videí: co autor vysvětluje jako první a kde se nejdéle zdrží; co zjednodušuje nebo přeskakuje; jak vypadají skutečné tahy a rozhodnutí; dotazy v komentářích pod videi.
   - Z diskusí na BoardGameGeek: na stránce hry otevři fórum pravidel (Rules) a projdi vlákna s nejvíc odpověďmi i nejnovější. Vypiš:
     - nejčastější dotazy (co není jasné hodně lidem – patří do výkladu, ne až „když přijde řada“);
     - pravidla, která se často hrají špatně (vlákna typu „hráli jsme to špatně“);
     - nejasnosti a protichůdné výklady – a jejich oficiální rozuzlení (autor, vydavatel, FAQ, opravy pravidel); kde oficiální odpověď chybí, uveď převažující názor a že není oficiální;
     - problémy s komponenty a s vydáním, které uživatel má: chyby v pravidlech nebo překladu, opravené karty, rozdíly mezi vydáními a edicemi.
     Každý bod podlož odkazem na vlákno. Výsledkem je seznam „pozor na“ (3–7 bodů), který se výslovně promítne do výkladu.
   - Z toho urči **styl výkladu pro tuto hru** a výslovně ho uveď s odůvodněním:
     - krátký tah, málo výjimek → celý výklad najednou, pak hrát;
     - opakující se fáze → výuka po fázích (vysvětlit, odehrát, další);
     - řetěz převodů, mnoho zdrojů → nejdřív mapa ekonomiky, pak tah;
     - bodování řídí rozhodnutí → bodování hned po cíli, podrobně;
     - nováček by nevěděl, kam táhnout → ukázat 2–3 cesty k vítězství (u takových her strategickou orientaci do výkladu zařaď);
     - hodně ikon a komponent → prohlídka plánu a legenda před tahem.
     Podle toho odhadni i délku výkladu a podobu první hry.
   - Rozhodni také, zda hra potřebuje **mapu předem** a **dělení na bloky** (viz krok 6) – a uveď to ve stylu výkladu.
4. **Jádro hry (pro vysvětlovače)** – odpověz na 7 otázek:
   1. O čem to je – kdo jsme a co děláme (1 věta).
   2. Jak se vyhrává – konkrétně, z čeho jsou body.
   3. Kostra hry – kola, fáze, pořadí hráčů.
   4. Co dělám ve svém tahu – hlavní možnosti.
   5. Dilema – čeho je málo, o co se soupeří, proč je hra zajímavá.
   6. Kdy a jak hra končí, závěrečné bodování.
   7. Výjimky a okrajová pravidla – seznam „až přijde řada“.
   Každý detail napoj na otázku 2; co nejde napojit, patří do bodu 7 – kromě bodů ze seznamu „pozor na“, ty patří do výkladu.
5. **Obrázek kola a ekonomiky** – jeden nakreslený diagram (ne tabulka, ne odrážky): fáze kola v pořadí a co se v co mění (např. suroviny → stavby → body), s vyznačením, kde vznikají body a co spouští konec hry. Jen to, co plyne z pravidel; žádná vymyšlená čísla. U anglického vydání české popisky s anglickým názvem v závorce.
6. **Tahák na stůl (pro vysvětlovače)** – vejde se na jednu stranu A5 a čte se i na telefonu.
   - **Mluvená řeč:** piš krátké věty, které vysvětlovač opravdu řekne nahlas u stolu („Každý z vás je kupec…“), ne knižní formulace ani hesla z pravidel.
   - Základní pořadí (uprav podle stylu z kroku 3):
     0. Příprava stolu (co rozložit předem).
     1. Háček do 30 s (téma, kdo jsme, proč je to zábava).
     2. Cíl a jak se vyhrává.
     3. Kostra jednou větou.
     4. Tah hráče v pořadí, jak se hraje, + jeden ukázkový tah na komponentech (u výuky po fázích: fáze po fázi). Body „pozor na“ zaraď tam, kde se pravidlo výkladu týká, a označ je.
     5. Konec hry a bodování.
     6. Shrnutí za 10–20 s a otázky.
     7. Co vysvětlit až během hry (výjimky).
   - **Mapa předem (jen když to dává smysl):** má-li hra víc fází nebo řetěz převodů, zařaď hned po kostře ukázku obrázku kola jako orientaci a v dalších blocích přidej odkaz zpět („Teď jsme tady: fáze 2“). U hry s jednoduchým tahem mapu vynech.
   - **Bloky podle pracovní paměti (jen když to dává smysl):** u složitějších her rozděl výklad do bloků s nejvýš asi 4 novými pojmy nebo pravidly; na konci bloku krátká pauza na otázky. U jednoduchých her bloky neděl a nech výklad plynout.
   - U anglického vydání u klíčových pojmů uveď i anglický název z karet a plánu (např. „suroviny (Resources)“) a přidej malý slovníček.
7. **Česká pomocná karta (pro každého hráče)** – k tisku, jedna strana A5: průběh kola, možnosti v tahu, z čeho jsou body, konec hry, nejčastější „pozor na“. Bez vysvětlovacích vět, jen přehled. U anglického vydání s anglickými názvy ikon a pojmů, jak jsou na komponentech, a malým slovníčkem textu z karet.
8. **Připomenutí na 2 minuty** – pro hráče, kteří už hráli: 5–8 mluvených vět (cíl, kostra, tah, bodování, konec) + 2–3 pravidla, která se nejčastěji zapomínají.
9. **První hra a příprava vysvětlovače:**
   - Tipy pro první hru specifické pro tuto hru: časté chyby začátečníků (z diskusí na BGG), co koučovat v prvních kolech, zda se vyplatí zkušební kolo nebo otevřené karty.
   - Příprava: doporuč konkrétní video, kapitoly pravidel k přečtení dvakrát a 2–3 zkušební kola sám. Pokud sešit v NotebookLM nemá, navrhni, co do něj nahrát (pravidla vydání, FAQ, opravy, odkazy na videa na YouTube, uložená vlákna z BGG).
   - Kontrola v NotebookLM: má-li sešit, nabídni ověření hotového taháku dotazem „Je v tomto výkladu něco v rozporu s pravidly nebo chybí něco podstatného?“ (přes Chrome, nebo ho uživatel vloží sám) a výsledek zapracuj.
10. **Zápis do knihovny.** Do tabulky v Knihovně výkladů her přidej (nebo aktualizuj) řádek: hra, vydání, zvolený styl výkladu, odkaz na dokument hry, datum přípravy. Prázdný řádek-zástupce nahraď první hrou. Neměň ostatní řádky.

## Zásady
- Vysvětluj přes téma („proč“ pravidla).
- Nejdřív obyčejná slova, herní termíny až potom.
- U jednodušších her pravidla nemíchej se strategií, jen naznač dilema; u složitých her ukaž hlavní cesty k vítězství.
- U spolupracovních her zdůrazni spolupráci, u soutěžních soupeření.
- Krátké věty, žádné zbytečné výjimky v úvodním výkladu.
- Mapu předem a dělení na bloky používej jen tam, kde to u dané hry dává smysl; u jednoduchých her zbytečně zdržují.

## Výstup
Jeden dokument na hru (dokumentové nástroje, název „Výklad: <název hry>“) se třemi záložkami, aby u stolu šlo otevřít jen to potřebné:
- **Výklad** (první záložka): Tahák na stůl · Obrázek kola a ekonomiky.
- **Pro hráče:** Česká pomocná karta · Připomenutí na 2 minuty.
- **Příprava:** Vydání a zdroje (včetně NotebookLM) · Rozbor hry a zvolený styl výkladu · Pozor na (časté dotazy, nejasnosti a chyby z BGG s rozuzlením) · Jádro hry · První hra a příprava · Zdroje (odkazy na pravidla, videa a vlákna BGG).
Záložky založ hned při vzniku dokumentu; obsah plníš v pořadí podle oddílu „Rychlá verze napřed“. Tahák a pomocnou kartu formuluj tak, aby šly vytisknout samostatně (dokument jde exportovat do PDF); když uživatel chce jen tisk, nabídni i samostatný PDF soubor. Nakonec zapiš hru do knihovny (krok 10).
