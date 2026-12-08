# Detail hry Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Hra se otevře na vlastní obrazovce s osnovou oddílů, odstavce se značkami mají vlastní vzhled, přepínač ☀️/🌙.

**Architecture:** Úklid textu a třídy odstavců dělá převod na web (`nastroje/prevod.mjs`, čisté funkce s testy).
Zobrazení (detail místo seznamu, osnova, přepínač vzhledu) je v jediném `index.html`, řízené adresou `#slug`.

**Tech Stack:** Node (marked), čisté HTML/CSS/JS bez knihoven, `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-08-detail-hry-design.md`

## Global Constraints
- Texty ve `vyklady/` se nemění; vše jen při převodu a zobrazení.
- Odkazy `#slug` otevřou detail hry; prázdný hash = seznam.
- Bez nových knihoven. Testy: `node --test nastroje/*.test.mjs`.

## Review Focus
- Hra jen s pomocnou kartou (bez nadpisů 2./3. úrovně): osnova se neukáže, text je přes celou šíři.
- Zpět ze detailu: seznam má stejné hledání, filtr a pozici posunu jako předtím.
- Přímé otevření odkazu `#slug` při filtru „Nové“ nebo s hledáním: detail se ukáže, Zpět dá celý seznam.
- Úzká obrazovka 360 px: žádné vodorovné posouvání, osnova jako rozbalovací menu.
- Tmavý vzhled: diagramy (SVG s proměnnými `--cds-*`) i rámečky 🗣️/🔧/🔴 jsou čitelné.

---

### Task 1: Úklid a značky při převodu

**Files:**
- Modify: `nastroje/prevod.mjs` (`rozdelNaZalozky`, `naHtml`)
- Test: `nastroje/prevod.test.mjs`

**Interfaces:**
- Produces: HTML záložky bez řádku „Mmm D, RRRR · @…“ a bez úvodního „# …“ nadpisu; `<p class="say|me|err|pauza">` pro odstavce začínající 🗣️ / 🔧 / 🔴 / ⏸️; samostatný tučný odstavec `**X**` → `<h3>X</h3>`.

- [ ] **Step 1: Testy** – nový test „úklid a značky“:
  - `rozdelNaZalozky('# Záložka: Výklad\n\n# Výklad: Hra\n\nNov 1, 2026 · @Promens\n\n## A\n\ntext')[0].md` neobsahuje `@Promens` ani `# Výklad`.
  - `naHtml('🗣️ „Ahoj“')` obsahuje `<p class="say">`; obdobně `🔧`→`me`, `🔴`→`err`, `⏸️`→`pauza`.
  - `naHtml('**3. Herní kolo (blok 2)**')` obsahuje `<h3>3. Herní kolo (blok 2)</h3>`; `naHtml('**Mapa:** text')` nadpis nevytvoří.
- [ ] **Step 2:** `node --test nastroje/*.test.mjs` → nový test FAIL.
- [ ] **Step 3:** Implementace: v `rozdelNaZalozky` smazat první `# …` nadpis těla (nejen shodný s názvem záložky) a řádek `/^\S.* · @\S+\s*$/m`; v `naHtml` před `marked` převést `^\*\*([^*]+)\*\*$` na `### $1`, po `marked` doplnit třídu `<p>` podle první značky.
- [ ] **Step 4:** testy PASS; `node nastroje/sestav.mjs` (zkušební běh) bez chyby.
- [ ] **Step 5:** commit „Převod: úklid zbytků z dokumentů a třídy odstavců se značkami“.

### Task 2: Detail na vlastní obrazovce s osnovou, přepínač vzhledu

**Files:**
- Modify: `index.html`

**Interfaces:**
- Consumes: třídy `say`, `me`, `err`, `pauza` a nadpisy `h2`/`h3` z Task 1.

- [ ] **Step 1:** Routování: `#slug` → schovat hlavičku, novinky, nástroje a seznam, ukázat `<main id="detail">`; prázdný hash → zpět seznam a obnovit `scrollY` uložené při otevření. Klik na hru nastaví `location.hash` (ne `replaceState`), Zpět = `history.back()` nebo `location.hash=''`.
- [ ] **Step 2:** Hlavička detailu: „← Zpět na seznam“, název, štítky (stejná funkce jako v seznamu), anotace, vydání, záložky, „Kopírovat odkaz na hru“.
- [ ] **Step 3:** Osnova: z `h2, h3` v `.md` doplnit `id` a vypsat odkazy v levém sloupci (`position: sticky`); aktuální oddíl zvýraznit přes `IntersectionObserver`. Pod 760 px osnova jako `<details>` nad textem. Bez nadpisů osnova není.
- [ ] **Step 4:** CSS pro `.say` (zelená bublina s levou čarou), `.me` (šedý čárkovaný rámeček, menší písmo), `.err` (`--accent-soft`), `.pauza` (malé šedé).
- [ ] **Step 5:** Přepínač ☀️/🌙 v hlavičce stránky i detailu: nastaví `document.documentElement.dataset.theme`, uloží do `localStorage` `kv-theme` (try/catch); bez uložení platí systém.
- [ ] **Step 6:** Ověření v náhledu (`node nastroje/sestav.mjs nahled`, Chrome): Forests of Adrimon, Mountains of Godai, jedna hra jen s pomocnou kartou, šíře 360 px, tmavý režim, všech 5 bodů Review Focus.
- [ ] **Step 7:** Zapsat změnu do `CLAUDE.md` repa (sekce o webu), commit „Detail hry na vlastní obrazovce s osnovou, tmavý vzhled“.

### Task 3: Sestavení dat

- [ ] **Step 1:** `node nastroje/sestav.mjs --zapsat "Přehlednější detail hry: osnova, zvýrazněné bubliny, tmavý vzhled"` – až po schválení náhledu Martinem; commit + řádek v `ZMENY.md` podle CLAUDE.md. Push jen na pokyn.
