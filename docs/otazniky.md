# Hledání odpovědí na otazníky ❓

Uživatel 23. 12. 2026: postupně projít otazníky ve výkladech a hledat k nim odpovědi na webu.
Seznam otazníků hry: `py -3 nastroje/otazniky.py <slug>`, počty všech her: bez parametru.

## Postup u jedné hry

1. Vypiš otazníky a seřaď je podle důležitosti: pravidla, která mění průběh hry → české názvy pojmů → obsah a edice → zbytek (videa, odhady délky, odkazy).
2. Hledej v tomto pořadí: oficiální pravidla daného vydání (web vydavatele, u českých TLAMA, REXhry, Mindok, Asmodee/ADC, Fox in the Box, Albi), oficiální FAQ a errata, stránka hry v českém obchodě, přepisy (RulesPal, Dized), fórum BGG a recenze.
   U jednoho otazníku nejvýš 3 pokusy, pak ho nech být.
3. Odpověď zapiš přímo do textu, smaž u ní ❓ i `\[ověřit…\]` a dej odkaz do Příprava → Zdroje, pokud tam není. Stejný údaj oprav ve všech záložkách.
4. Zdroj musí odpověď říkat výslovně. Co jen vyplývá, nech s ❓ a doplň, co z čeho vyplývá. Paměť modelu není zdroj.
   Fórum nebo recenze stačí, jen když si zdroje neodporují; napiš, odkud to je.
5. Co jde zjistit jen z krabice (co má uživatel doma, tisk, text na kartě), nech s ❓. Otazník nesmaž proto, že se odpověď nenašla.
6. Nic jiného ve výkladu nepřepisuj. Zástupné řádky obrázků neměň.
7. Když odpověď mění pravidlo, podívej se do `nastroje/gemini/zadani/<slug>-1.json` a `-2.json` (jsou-li) a rozpor nahlas, neopravuj.

Hlavní relace pak projde rozdíly (`git diff`), pustí `cd nastroje && npm test` a commitne.

## Druhé kolo (23. 12. 2026, uživatel zvolil „Dohledat i uklidit“)

U každé hry z výběru:

1. **Dohledat** v Chromu uživatele, kde je přihlášený: fórum Rules a stránka hry na BoardGameGeek, stránka „ke stažení“ na Zatrolených hrách (česká pravidla, errata, přehledy).
2. **Uklidit** otazníky, které nejsou o pravidlech ani o obsahu hry: „nevím, jestli máš sešit v NotebookLM“, „délka je odhad“, „pořadí je můj návrh“, „BGG jsem nečetl“. Buď řádek smazat, nebo ho přepsat na obyčejnou větu bez ❓ (odhad zůstává označený slovem „odhad“).
3. **Nechat** ❓ u toho, co jde zjistit jen z krabice nebo co ještě nevyšlo. Do reportu vypsat přesně, co má uživatel vyfotit.

## Stav

| Hra | Otazníky před → po | Datum | Důležité opravy |
| --- | --- | --- | --- |
| mars-teraformace-terraforming-mars | 9 → 0 | 23. 12. 2026 | sólo bez titulů a soutěží, startovní produkce, Hellas, pojmy podle MindOK |
| wingspan-na-kridlech | 8 → 2 | 23. 12. 2026 | 4. rozšíření Klenoty Latinské Ameriky |
| heat-pedal-to-the-metal | 16 → 11 | 23. 12. 2026 | body za 5. a 6. místo |
| everrain | 20 → 11 | 23. 12. 2026 | Elder One budí jen žeton nepřítele, obsah rozšíření |
| fallout-shelter-deskova-hra | 21 → 3 | 23. 12. 2026 | nalezena česká pravidla, pojmy podle nich |
| fateforge-chronicles-of-kaan | 7 → 4 | 23. 12. 2026 | nalezena oficiální pravidla: hody za zástěnou, Focus, léčení, Battle Mode, sólo |
| kaskadie-cascadia | 19 → 5 | 23. 12. 2026 | nalezena česká pravidla hry i Krajin, pojmy podle nich, liška F 4 body |
| thorgal-the-board-game | 3 → 2 | 23. 12. 2026 | oficiální pravidla a errata (Torkan's Temple 9 kol), Promo Box, Companion Cards |
| the-elder-scrolls-zrada-v-druhem-veku | 9 → 6 | 23. 12. 2026 | názvy linií Iluze a Vykrádání, obsah krabice podle pravidel |
| hledani-ztraceneho-druhu-the-search-for-lost-species | 5 → 0 | 23. 12. 2026 | nalezena česká pravidla, pojmy podle nich, body za pozdní nalezení, sólo s Tini |
| hoplomachus-victorum-remastered | 10 → 3 | 23. 12. 2026 | errata prvního tisku, týden 12, karta Immortals |
| hrady-v-burgundsku-the-castles-of-burgundy | 8 → 7 | 23. 12. 2026 | jen video; česká pravidla nenalezena |
| kralovstvi-valerie | 14 → 11 | 23. 12. 2026 | bodování bez vévodů |
| merchants-of-magick-a-set-a-watch-tale | 16 → 8 | 23. 12. 2026 | sloupce kostek, ceny Extra Dice a Advanced Orders, Charms |
| mice-and-mystics | 5 → 2 | 23. 12. 2026 | Sorrow and Remembrance je kniha v základní hře, novinky rozšíření |
| fallout | 7 → 5 | 23. 12. 2026 | New California: míchání karet a vlastní kooperativní pravidla; Atomic Bonds: cíle a prohra |
| gaia-project | 14 → 9 | 23. 12. 2026 | druhý záznam „Oktopodi“ jsou Krytoni |
| galactic-era | 10 → 7 | 23. 12. 2026 | éry 2–4–2 kola, errata Robotics |
| pan-prstenu-putovani-po-stredozemi-journeys-in-middle-earth | 31 → 20 | 23. 12. 2026 | nalezena česká pravidla hry, šest modifikátorů útoku, tlačítka aplikace |
| priseri-hrdinum-vstup-zakazan-keep-the-heroes-out | 31 → 27 | 23. 12. 2026 | sólo s jedním klanem, Katakomby, obsah doplňků; zbytek hlavně pracovní překlady |
| the-red-cathedral-katedrala | 8 → 5 | 23. 12. 2026 | Předáci podle oficiálních pravidel: nové cechy místo stálých částí, uzavírání měst, sólo |
| middara-unintentional-malum-act-1 | 8 → 4 | 23. 12. 2026 | nalezena pravidla 1.2: vyšší pozice +1, postihy se sčítají, varianta pro 2–3 hráče |
| mystic-vale-essential-edition | 3 → 2 | 23. 12. 2026 | jazyk vydání |
| nezastavitelni-unstoppable | 9 → 8 | 23. 12. 2026 | nalezena anglická pravidla: obnova spojenců v údržbě, Hrůza |
| the-search-for-planet-x | 2 → 1 | 23. 12. 2026 | délka hry |
| secrets-of-the-lost-station | 23 → 14 | 23. 12. 2026 | tabulka Investigate, zamčené komponenty, chyba v pravidlech na s. 19 |
| set-a-watch | 4 → 3 | 23. 12. 2026 | míchání Outriders |
| shadow-kingdoms-of-valeria | 4 → 1 | 23. 12. 2026 | drahokamy 6/7/8/9 (přepis RulesPal má chybu), kostky při přípravě, sólo doplňování |
| reichbusters-reloaded | 12 → 9 | 23. 12. 2026 | Line of Sight rovně na dálku, oficiální errata 1.0, obsah balení; pravidla v PDF nejsou veřejná |
| renature | 5 → 1 | 23. 12. 2026 | ve 2 hráčích má každý jednu barvu a dvě desky |
| res-arcana | 6 → 1 | 23. 12. 2026 | nalezena česká pravidla, pojmy podle nich (elán, otočit, vynechání tahu), odhození karty, Duo |
| robot-quest-arena | 4 → 3 | 23. 12. 2026 | ve 2 hráčích řídí každý dva roboty z jednoho balíčku |
| stiny-zapadu-corps-of-discovery | 1 → 0 | 23. 12. 2026 | video |
| strazci-nove-zeme-earthborne-rangers | 3 → 0 | 23. 12. 2026 | nalezena česká pravidla: únava za zranění v obnově, táboření při cestování, až 2 kopie odměny, české pojmy |
| sword-sorcery | 20 → 16 | 23. 12. 2026 | chování nepřátel, Soulrank v Northwind Tales, vydání Teburu |
| the-adventures-of-conan | 7 → 5 | 23. 12. 2026 | kostka zdarma jen jedna |
| the-bad-karmas-and-the-curse-of-the-zodiac | 10 → 7 | 23. 12. 2026 | internet není ke hře potřeba, složení rozšíření |
| shadowrun-crossfire | 9 → 4 | 23. 12. 2026 | barvy a startovní balíčky riggera a adepta, nováčkům člověk |
| skull-tales-full-sail | 13 → 7 | 23. 12. 2026 | Destiny Point zahodí 1 Wound (ne kostku), obrana s jednoruční střelnou zbraní 1 kostka |
| spici-bohove-sleeping-gods | 12 → 11 | 23. 12. 2026 | anglické názvy míst; zbytek je v Příručce z krabice |
| stars-of-akarios | 18 → 13 | 23. 12. 2026 | složení Modifier decku, obtížnosti 1.5, Drones a Battles |
| three-sisters | 12 → 6 | 23. 12. 2026 | 15 předmětů kůlny (ne 12), pořadí událostí, účinky počasí, Rock Garden |
| thunderstone-quest | 4 → 1 | 23. 12. 2026 | postup kola a sólo v Barricades |
| too-many-bones-undertow | 8 → 6 | 23. 12. 2026 | Age of Tyranny je kampaň, nepřidává Tyranty |
| triplock | 14 → 11 | 23. 12. 2026 | obsah krabice, strana skryté části zámku |
| turing-machine | 18 → 1 | 23. 12. 2026 | nalezena česká pravidla, pojmy podle nich (verifikátor, děrný štítek), věk 12+ |
| valor-villainy-minions-of-mordak-lludwik-s-labyrinth | 8 → 7 | 23. 12. 2026 | videa; zbytek je v Campaign Book |
| vampire-the-masquerade-milan-uprising | 22 → 12 | 23. 12. 2026 | nalezena oficiální pravidla: postavy vždy čtyři i v sólu, Masquerade ve dne sama neklesá, Secret Bar |
| village-attacks | 7 → 5 | 23. 12. 2026 | léčí se symbolem Magic |
| viscounts-of-the-west-kingdom-vikomti-zapadniho-kralovstvi | 11 → 5 | 23. 12. 2026 | anglické pojmy podle oficiálních pravidel |
| viticulture-essential-edition | 6 → 2 | 23. 12. 2026 | nalezena česká pravidla Albi (Vinohrad), pojmy podle nich, Automa, Rhine Valley se nemíchá |
| watergate | 3 → 2 | 23. 12. 2026 | na začátku má iniciativu redaktor |
| west-story-a-town-building-game | 8 → 6 | 23. 12. 2026 | video, počet hráčů s Pioneers; oficiální pravidla nejsou na webu |
| wildlands | 4 → 0 | 23. 12. 2026 | nemrtví, Prastarý za 2 body, hra ve dvou |
| wonderland-s-war-valka-v-risi-divu | 5 → 2 | 23. 12. 2026 | nalezena česká pravidla, pojmy podle nich (velitel, oblast, sáček, přestřelení), konec bitvy, hra ve dvou |
| yedo-deluxe-master-set | 8 → 7 | 23. 12. 2026 | video |
| zerywia | 16 → 14 | 23. 12. 2026 | Herald expansions, videa; web vydavatele nefunguje |
| mage-knight-ultimatni-edice-ultimate-edition | 52 → 6 | 28. 12. 2026 | české pojmy, scénáře a úspěchy podle českých pravidel, errata 7 karet; zbývají názvy 4 dvoubarevných karet |
| zloba | 25 → 5 | 28. 12. 2026 | české vydání je od Fox in the Box; pojmy, ceny, odolnost a body elit podle českých pravidel v1.1, errat v1.2 a Přehledu frakcí; zbývá posun základny AP v 1. kole |
| sky-team | 47 → 12 | 28. 12. 2026 | česká pravidla a Letový deník, moduly přiřazené ke scénářům; komiks má staré „Rádio“ |
| carodejnice | 47 → 4 | 28. 12. 2026 | česká pravidla, pojmy podle nich, omezující výzvy, Příběhy bez procesu; oba obrázky mají staré pojmy |
| sagrada | 45 → 2 | 28. 12. 2026 | česká pravidla včetně Passia, Nativitas a sóla; křišťálová kostka místo výběru z nabídky, karty inspirace, věk 8+ |
| alchymiste-alchemists | 37 → 2 | 28. 12. 2026 | česká pravidla, slovníček z nich; ceny akcí pro 4 hráče, blokace lektvarů ve 3 hráčích |
| imperium-obzory-imperium-horizons | 34 → 1 | 28. 12. 2026 | česká pravidla, výklad přepsaný podle nich; oba obrázky mají staré pojmy, stejné staré pojmy má i Imperium: Legendy |
| obsession-posedlost | 31 → 1 | 28. 12. 2026 | česká pravidla: tah má 8 kroků, karty vítězných bodů 3/4/5, 5 karet cílů, zástupy sluhů; oba obrázky překreslit |
| cthulhu-temne-casy | 30 → 19 | 28. 12. 2026 | česká ani celá finální pravidla nenalezena; brány se zavírají a otevírají, ikony bodů, revenant |
| this-war-of-mine-deskova-hra | 30 → 1 | 28. 12. 2026 | český Deník, errata a pravidla rozšíření: hod za vodu, karty poslední záchrany, smrt ve skupině, boj |
| zombicide-cerny-mor-black-plague | 37 → 1 | 28. 12. 2026 | revidovaná česká pravidla: zásah do svých, nekromanti, dorovnání skupin zombií, dračí oheň; oba obrázky mají staré pojmy |
| tainted-grail-pad-avalonu-the-fall-of-avalon | 35 → 1 | 28. 12. 2026 | česká pravidla 1.x a errata, opravená tabulka rozdílů 1.x a 2.0; oba obrázky mají staré pojmy |
| imperium-legendy-imperium-legends | 12 → 0 | 29. 12. 2026 | česká pravidla, sólo a errata Fox in the Box: pojmy, obtížnost národů, 1 rozvoj = 1 populace nebo 2 materiály, výběr karet nepřítelem; oba obrázky překreslené |
| draci-palac-dragon-castle | 18 → 2 | 29. 12. 2026 | česká pravidla Dino Toys, pojmy podle nich, tabulka hodností pro sólo; obrázky opravené |
| 7-wonders-7-divu-sveta | 26 → 3 | 29. 12. 2026 | Leaders, Cities a Armada česky nevyšly; zbývají české pojmy Edifice (list v krabici) |
| 7-wonders-duel-7-divu-sveta-duel | 22 → 0 | 29. 12. 2026 | česká pravidla základu, Pantheonu i Agory, pojmy podle nich, rozložení karet epoch; obrázky opravené |
| splendor-duel | 24 → 15 | 29. 12. 2026 | schopnosti královských karet, co se nepočítá do 10 bodů barvy; česká pravidla online nejsou |
| hledani-eldorada-the-quest-for-el-dorado | 17 → 3 | 29. 12. 2026 | česká pravidla Ravensburger (2023), pojmy podle nich, nepoužité karty nechat nebo odhodit |
| cartographers-kartografove | 24 → 2 | 29. 12. 2026 | léto v Hrdinech má limit 7, sady map a minirozšíření podle popisů na Zatrolených hrách |
| small-world | 22 → 1 | 29. 12. 2026 | Fauns, Wickedest Pentacle, River World, Tales & Legends; zbývá název Gypsies / Nomads |
| detektiv-po-stopach-zlocinu | 28 → 0 | 29. 12. 2026 | česká pravidla REXhry, pojmy podle nich, Zjistit více se rozhoduje hned; oba obrázky překreslené |
| clank-brink-velka-podzemni-loupez | 19 → 5 | 29. 12. 2026 | FAQ 2025, Gold and Silk podle českého překladu; zbývají texty 4 karet a sólo v aplikaci |
| league-of-dungeoneers | 45 → 30 | 29. 12. 2026 | Change list 2.572, obvaz a přerušený Rest; zbytek je jen v placené knize pravidel; oba obrázky s anglickými pojmy |
| architects-of-the-west-kingdom | 21 → 13 | 29. 12. 2026 | rozšíření podle českých pravidel TLAMA games; zbývají hlavně počáteční hodnoty postav |
| chronicles-of-drunagor-age-of-darkness | 29 → 0 | 29. 12. 2026 | anglická pravidla 1.5 a errata; kladení Darkness, další Move Action, rozšíření |
| abyss | 19 → 1 | 29. 12. 2026 | pojmy a pravidla podle českých pravidel včetně rozšíření; oba obrázky opravené |
| altar-quest | 28 → 1 | 29. 12. 2026 | anglická pravidla a Errata & FAQ 1.1; Lurker card, dveře nejsou akce; oba obrázky opravené |
| bitoku | 24 → 2 | 29. 12. 2026 | Resutoran podle anglických pravidel; bílá jezera |
| war-chest | 25 → 3 | 29. 12. 2026 | texty karet jednotek a dekretů, počty žetonů |
| iss-vanguard | 23 → 6 | 29. 12. 2026 | FAQ 1.6 a errata, Deadly Space, malá rozšíření |
| hexplore-it-the-mountains-of-godai | 23 → 8 | 29. 12. 2026 | Final Moments, ceny staveb, odměna za Explore |
| the-witcher-old-world-zaklinac-stary-svet | 21 → 4 | 29. 12. 2026 | anglická pravidla a oficiální FAQ; ruka ve Fázi III, sólo kostka, Trophy |
| dragonfire | 19 → 2 | 29. 12. 2026 | anglická kniha pravidel a quick-start: Stunned a Unconscious, Short Rest, kdy se Adventure nesplní; třídy povolání |
| the-initiative-iniciativa | 19 → 7 | 29. 12. 2026 | sólo s jednou postavou, české názvy akcí a schopnosti postav podle recenze na Zatrolených hrách; nápisy v obou obrázcích opravené |
| cyclades | 18 → 4 | 29. 12. 2026 | FAQ 1.6 k Hades (Manticore, Hecate), C3K pro 2–5; zbývají 2× efekty bytostí z příručky v krabici |
| slay-the-spire-deskova-hra | 18 → 3 | 29. 12. 2026 | rozdíly českých a anglických pravidel, aplikace umí česky, obsah Sběratelské edice |
| zkaza-na-orbite-stationfall | 18 → 3 | 29. 12. 2026 | anglické názvy podle Referenční příručky 2.25-01 |
| agemonia | 17 → 4 | 29. 12. 2026 | oficiální Rules Reference: plná oblast, Hindered, Wounded, Focus, pořadí barev; sólo aspoň dva Heroes |
| coloma | 17 → 6 | 29. 12. 2026 | pravidla retail vydání: Signpost, Hotel, varianta Mule Duel pro dva; zbývají hodnoty vytištěné na dlaždicích |
| mechs-vs-minions | 17 → 4 | 29. 12. 2026 | rejstřík pravidel Riotu, nejvýš dvě Schematics na misi, část českých pojmů podle Riotu |
| dice-throne-marvel-dice-throne | 16 → 5 | 29. 12. 2026 | hrdinové X-Men Box 1, co vyšlo jen anglicky |
| dragon-eclipse | 16 → 4 | 29. 12. 2026 | obsah české krabice podle Albi, konec ověření, anglické pojmy |

Výběr k obrázkům (FRONTA) je projitý celý; Poslední holka a Břink! V katakombách se hledaly už při doplňování rozšíření.

**Po druhém kole (23. 12. 2026):** 57 her výběru 331 → 176 otazníků. Zbytek jde většinou zjistit jen z krabice, z aplikace, nebo ještě nevyšel (Sword & Sorcery pro Teburu, FAQ Reichbusters). West Story je celý přepsaný podle oficiálních pravidel (dřívější zdroj RulesPal popisoval jinou verzi hry) a zkontrolovaný Opusem.
