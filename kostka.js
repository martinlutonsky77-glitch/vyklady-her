// Kostka pravidel: stejná pravidla ze čtyř stran (kdy, čím, kdo, pravidlo), tři okna, výběr v jednom přeskládá ostatní.
// Štítky připraví nastroje/kostka.mjs, texty pravidel a „Umím“ jsou společné se záložkou Krok za krokem.
const PRAVIDLO = 3;
const KOSTKA_POHLEDY = [['U stolu', [0, 1, PRAVIDLO]], ['Moje strana', [2, 0, PRAVIDLO]], ['Co se doučit', [2, 1, PRAVIDLO]]];

// Výpočet bez stránky. vyber = [[strana, kód], …]; sloupec, ve kterém je výběr, nefiltruje sám sebe.
const kostkaPlati = (d, zapnute) => Object.keys(d.pravidla).filter(n => d.pravidla[n][3].every(m => zapnute.includes(m)));
const kostkaSedi = (d, n, [s, kod]) => s === PRAVIDLO ? n === kod : d.pravidla[n][s].includes(kod);
const kostkaFiltr = (d, pravidla, vyber, krome) => pravidla.filter(n => vyber.every(v => v[0] === krome || kostkaSedi(d, n, v)));
const kostkaPolozky = (d, s, zapnute) => d.strany[s].polozky.filter(p => p[2].every(m => zapnute.includes(m)));
function kostkaSloupec(d, pravidla, vyber, s, umi, zapnute) {
  const souvisi = kostkaFiltr(d, pravidla, vyber, s);
  // U vybraného pravidla by počty byly vždy „z 1“, proto se počítají ze všech pravidel položky.
  const zaklad = vyber.some(v => v[0] === PRAVIDLO) ? pravidla : souvisi;
  return kostkaPolozky(d, s, zapnute).filter(([k]) => souvisi.some(n => kostkaSedi(d, n, [s, k]))).map(([kod, nazev]) => {
    const jeho = zaklad.filter(n => kostkaSedi(d, n, [s, kod]));
    return { kod, nazev, celkem: jeho.length, umim: jeho.filter(n => umi.has(n)).length };
  });
}

const KOSTKA_STAV = new Map(); // výběr přežije přepnutí záložky
function pripravKostku(el, slug, krokHtml) {
  const d = JSON.parse(el.dataset.kostka), klic = `${slug}|Krok za krokem`, umi = new Set(UMIM[klic] || []);
  const krok = document.createElement('div'), texty = {}, potrebuje = {};
  krok.innerHTML = krokHtml;
  krok.querySelectorAll('h3').forEach(h => {
    let t = '';
    for (let e = h.nextElementSibling; e && !/^H[23]$/.test(e.tagName); e = e.nextElementSibling) t += e.outerHTML;
    texty[h.textContent] = t; potrebuje[h.textContent] = h.dataset.potrebuje.split('|').filter(Boolean);
  });
  let ulozene = {};
  try { ulozene = JSON.parse(localStorage.getItem('kv-kostka')) || {}; } catch (e) {}
  const st = KOSTKA_STAV.get(slug) || { pohled: 0, okna: KOSTKA_POHLEDY[0][1], vyber: [], zpet: null, q: '', tabulka: false,
    zapnute: (ulozene[slug] || []).filter(m => d.moduly.some(x => x[0] === m)) };
  KOSTKA_STAV.set(slug, st);

  const nazevStrany = s => s === PRAVIDLO ? 'Pravidlo' : d.strany[s].nazev;
  const nazevPolozky = ([s, k]) => s === PRAVIDLO ? k : d.strany[s].polozky.find(p => p[0] === k)[1];
  const jmenuj = v => v.map(nazevPolozky).join(' + ');
  const chyba = n => texty[n].includes('🔴');
  const pravidel = n => n === 1 ? 'pravidlo' : n > 1 && n < 5 ? 'pravidla' : 'pravidel';
  const kolikUmi = r => r.filter(n => umi.has(n)).length;
  const jeVybrane = (s, k) => st.vyber.some(v => v[0] === s && v[1] === k);
  const textPravidla = n => `<div class="k-text">${texty[n]}<button class="umim" type="button" data-umim="${esc(n)}" aria-pressed="${umi.has(n)}" aria-label="Umím: ${esc(n)}">${umi.has(n) ? '✓ Umím' : 'Umím'}</button></div>`;

  el.innerHTML = `<div class="k-radek"><div class="chips" data-k="pohledy" role="group" aria-label="Pohled"></div>
    <label class="search"><input type="search" placeholder="Hledat ve všech pravidlech…" aria-label="Hledat ve všech pravidlech" autocomplete="off"></label></div>
    <div data-k="nalez"></div><div class="k-radek" data-k="moduly"></div><div class="postup" data-k="souhrn"></div><div class="k-vyber" data-k="vyber" aria-live="polite"></div>
    <div class="k-okna" data-k="okna"></div><div data-k="text"></div><div data-k="tabulka"></div>`;
  const dil = n => el.querySelector(`[data-k="${n}"]`), hledani = el.querySelector('input');
  hledani.value = st.q;

  function okno(s, i, plati) {
    const vybranoTady = st.vyber.some(v => v[0] === s), doucit = st.pohled === 2;
    const radek = (kod, nazev, cislo, navic = '', pod = '') => `<div class="k-pol${jeVybrane(s, kod) ? ' je' : vybranoTady ? ' seda' : ''}"><button type="button" data-s="${s}" data-kod="${esc(kod)}" aria-pressed="${jeVybrane(s, kod)}">
      <span class="k-nazev">${esc(nazev)}</span><span class="k-cislo">${cislo}</span>${navic}</button>${pod}</div>`;
    let radky;
    if (s === PRAVIDLO) {
      // Po otevření pravidla zůstane seznam, ze kterého se vybíralo (st.zpet).
      const seznam = kostkaFiltr(d, plati, st.zpet || st.vyber, PRAVIDLO);
      if (doucit) seznam.sort((a, b) => umi.has(a) - umi.has(b));
      radky = seznam.map(n => radek(n, n, [chyba(n) && '🔴 častá chyba', umi.has(n) && '✓ umím'].filter(Boolean).join(' · '), '', jeVybrane(s, n) ? textPravidla(n) : ''));
    } else {
      const polozky = kostkaSloupec(d, plati, st.vyber, s, umi, st.zapnute);
      if (doucit) polozky.sort((a, b) => (b.celkem - b.umim) - (a.celkem - a.umim));
      radky = polozky.map(p => radek(p.kod, p.nazev, `umím ${p.umim} z ${p.celkem}`, `<span class="k-pruh"><i style="width:${100 * p.umim / p.celkem}%"></i></span>`));
    }
    return `<section class="k-okno${s === PRAVIDLO ? ' siroke' : ''}"><select data-okno="${i}" title="Vybrat, co tento sloupec ukazuje" aria-label="Co ukazuje ${i + 1}. sloupec">${[0, 1, 2, PRAVIDLO].map(x =>
      `<option value="${x}"${x === s ? ' selected' : ''}>${esc(nazevStrany(x))}</option>`).join('')}</select><div class="k-seznam" data-seznam="${s}">${radky.join('') || '<p class="k-pozn">K tomuto výběru tu nic nepatří.</p>'}</div></section>`;
  }

  function tabulka(plati) {
    const [a, b] = st.okna.filter(s => s !== PRAVIDLO).slice(-2), sloupce = kostkaSloupec(d, plati, [], b, umi, st.zapnute);
    const bunka = (r, p) => {
      const x = kostkaFiltr(d, plati, [[a, r.kod], [b, p.kod]]), je = jeVybrane(a, r.kod) && jeVybrane(b, p.kod);
      return x.length ? `<button class="odkaz${je ? ' je' : ''}" type="button" aria-pressed="${je}" data-dvojice="${esc(JSON.stringify([[a, r.kod], [b, p.kod]]))}" aria-label="${esc(r.nazev)} a ${esc(p.nazev)}: umím ${kolikUmi(x)} z ${x.length}">${kolikUmi(x)}/${x.length}</button>` : '';
    };
    return `<details class="k-tab"${st.tabulka ? ' open' : ''}><summary>Tabulka: ${esc(nazevStrany(a))} × ${esc(nazevStrany(b))}</summary>
      <p class="k-pozn">Kolik pravidel umím z kolika. Klik na číslo vybere obojí najednou. Pravidlo může být ve více políčkách, proto se čísla nesčítají.</p>
      <div class="tbl"><table><thead><tr><th></th>${sloupce.map(p => `<th>${esc(p.nazev)}</th>`).join('')}</tr></thead><tbody>${kostkaSloupec(d, plati, [], a, umi, st.zapnute).map(r =>
        `<tr><td>${esc(r.nazev)}</td>${sloupce.map(p => `<td>${bunka(r, p)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`;
  }

  function kresliNalez(plati) {
    const q = fold(st.q.trim());
    if (!q) { dil('nalez').innerHTML = ''; return; }
    const sedi = Object.keys(d.pravidla).filter(n => fold(n + ' ' + texty[n].replace(/<[^>]+>/g, '')).includes(q)).sort((a, b) => fold(b).includes(q) - fold(a).includes(q));
    const videt = sedi.filter(n => plati.includes(n));
    const vse = [...[0, 1, 2].flatMap(s => kostkaSloupec(d, plati, [], s, umi, st.zapnute).filter(p => fold(p.nazev).includes(q)).map(p => [s, p.kod])), ...videt.map(n => [PRAVIDLO, n])];
    dil('nalez').innerHTML = `<div class="note k-nalez">${vse.slice(0, 12).map(([s, k]) => `<button class="odkaz" type="button" data-s="${s}" data-kod="${esc(k)}" data-nalez>${esc(nazevPolozky([s, k]))}</button> <small>${esc(nazevStrany(s))}</small>`).join('<br>') || 'Mezi zapnutými pravidly nic takového není.'}` +
      `${vse.length > 12 ? `<br><small>A dalších ${vse.length - 12}, zkuste delší slovo.</small>` : ''}${sedi.length > videt.length ? `<br><small>Ve vypnutých rozšířeních je shod: ${sedi.length - videt.length}. Zapnete je u „S čím hrajete?“.</small>` : ''}</div>`;
  }

  // drzet: true = nech posun všech sloupců, číslo = jen sloupec té strany, false = všechny od začátku.
  function kresli(drzet) {
    const plati = kostkaPlati(d, st.zapnute);
    const jeTu = ([s, k]) => s === PRAVIDLO || kostkaPolozky(d, s, st.zapnute).some(p => p[0] === k);
    if (st.zpet && !st.zpet.every(jeTu)) st.zpet = null;
    if (st.vyber.length && !(st.vyber.every(jeTu) && kostkaFiltr(d, plati, st.vyber).length)) { st.vyber = []; st.zpet = null; } // výběr z rozšíření, které se vypnulo
    const posun = {}, bokem = el.querySelector('.k-tab .tbl')?.scrollLeft || 0;
    el.querySelectorAll('[data-seznam]').forEach(x => { posun[x.dataset.seznam] = x.scrollTop; });
    dil('pohledy').innerHTML = KOSTKA_POHLEDY.map(([n], i) => `<button class="chip" type="button" data-pohled="${i}" aria-pressed="${st.pohled === i}">${esc(i === 1 && d.strany[2].pohled || n)}</button>`).join('');
    dil('moduly').innerHTML = d.moduly.length ? `<strong>S čím hrajete?</strong><div class="chips" role="group" aria-label="S čím hrajete?"><span class="chip k-zaklad">Základní hra</span>${d.moduly.map(([k, n]) =>
      `<button class="chip" type="button" data-modul="${esc(k)}" aria-pressed="${st.zapnute.includes(k)}">${esc(n)}</button>`).join('')}</div>` : '';
    const dal = plati.find(n => !umi.has(n) && potrebuje[n].every(p => umi.has(p) || !plati.includes(p)));
    dil('souhrn').innerHTML = `<span><strong>Umíte ${kolikUmi(plati)} z ${plati.length}</strong> pravidel</span>${Object.keys(d.pravidla).some(chyba) ? `<span>🔴 Častých chyb k doučení: ${plati.filter(n => chyba(n) && !umi.has(n)).length}</span>` : ''}` + // bez značek v textu nevíme, 0 by mátla
      (dal ? `<span>Na řadě: <button class="odkaz" type="button" data-s="${PRAVIDLO}" data-kod="${esc(dal)}" data-nalez>${esc(dal)}</button></span>` : '<strong>Hotovo.</strong>');
    const [prvni] = st.vyber, otevrene = prvni && prvni[0] === PRAVIDLO ? prvni[1] : null, r = kostkaFiltr(d, plati, st.vyber);
    dil('vyber').innerHTML = !prvni ? '<span>Klikněte na cokoli, co znáte. Ostatní sloupce ukážou, co k tomu patří.</span>' :
      `<span><strong>${esc(jmenuj(st.vyber))}.</strong> ${otevrene ? esc([0, 1, 2].map(s => `${nazevStrany(s)}: ${d.pravidla[otevrene][s].filter(k => jeTu([s, k])).map(k => nazevPolozky([s, k])).join(', ')}`).join('. ')) : `${r.length} ${pravidel(r.length)}, umíte ${kolikUmi(r)}`}.</span>` +
      `${st.zpet ? `<button class="chip" type="button" data-zpet>← Zpět na: ${esc(jmenuj(st.zpet))}</button>` : ''}<button class="chip" type="button" data-zrus>Zrušit výběr</button>`;
    dil('okna').innerHTML = st.okna.map((s, i) => okno(s, i, plati)).join('');
    dil('text').innerHTML = otevrene && !st.okna.includes(PRAVIDLO) ? textPravidla(otevrene) : '';
    dil('tabulka').innerHTML = tabulka(plati);
    dil('tabulka').firstChild.addEventListener('toggle', e => { st.tabulka = e.target.open; });
    el.querySelector('.k-tab .tbl').scrollLeft = bokem;
    el.querySelectorAll('[data-seznam]').forEach(x => { if (drzet === true || drzet === Number(x.dataset.seznam)) x.scrollTop = posun[x.dataset.seznam] || 0; });
    kresliNalez(plati);
  }

  function vyber(v) {
    if (JSON.stringify(v) === JSON.stringify(st.vyber)) { st.vyber = st.zpet || []; st.zpet = null; return; } // druhý klik ruší
    const puvodni = st.zpet || (st.vyber.length && st.vyber[0][0] !== PRAVIDLO ? st.vyber : null);
    // Vrátit se jde jen od pravidla, které do původního seznamu patří.
    st.zpet = v[0][0] === PRAVIDLO && puvodni && kostkaFiltr(d, [v[0][1]], puvodni).length ? puvodni : null;
    st.vyber = v;
  }

  el.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const x = b.dataset, znovu = 'button' + [...b.attributes].filter(a => a.name.startsWith('data-')).map(a => `[${a.name}="${CSS.escape(a.value)}"]`).join('');
    let drzet = true;
    if (x.pohled) { st.pohled = Number(x.pohled); st.okna = KOSTKA_POHLEDY[st.pohled][1]; drzet = false; }
    else if (x.modul) {
      st.zapnute = st.zapnute.includes(x.modul) ? st.zapnute.filter(m => m !== x.modul) : [...st.zapnute, x.modul];
      ulozene[slug] = st.zapnute;
      try { localStorage.setItem('kv-kostka', JSON.stringify(ulozene)); } catch (err) {}
    } else if (x.umim) {
      if (!umi.delete(x.umim)) umi.add(x.umim);
      if (umi.size) UMIM[klic] = [...umi]; else delete UMIM[klic];
      try { localStorage.setItem('kv-umim', JSON.stringify(UMIM)); } catch (err) {}
    } else if ('zrus' in x) { st.vyber = []; st.zpet = null; drzet = false; }
    else if ('zpet' in x) { st.vyber = st.zpet; st.zpet = null; }
    else if (x.dvojice) { vyber(JSON.parse(x.dvojice)); drzet = false; }
    else if ('nalez' in x) { if (!jeVybrane(Number(x.s), x.kod)) vyber([[Number(x.s), x.kod]]); st.q = hledani.value = ''; drzet = false; }
    else if (x.kod) { vyber([[Number(x.s), x.kod]]); drzet = Number(x.s); }
    else return;
    const vSeznamu = b.closest('[data-seznam]'), sloupec = vSeznamu && `[data-seznam="${vSeznamu.dataset.seznam}"]`, y = vSeznamu && vSeznamu.getBoundingClientRect().top;
    kresli(drzet);
    const skok = 'nalez' in x || x.dvojice, je = el.querySelector('.k-pol.je'), seznam = je && je.closest('.k-seznam');
    // Otevřené pravidlo má být vidět celé; nalezená položka se v seznamu ukáže nahoře.
    if (seznam && (skok || (x.kod && je.getBoundingClientRect().bottom > seznam.getBoundingClientRect().bottom))) seznam.scrollTop = je.offsetTop - seznam.offsetTop;
    if (skok) dil('vyber').scrollIntoView({ block: 'nearest' });
    else if (sloupec) scrollBy(0, el.querySelector(sloupec).getBoundingClientRect().top - y); // na mobilu se sloupce nad ním zkrátí, klikaný zůstane na místě
    (el.querySelector(znovu) || el.querySelector('.k-pol.je button') || el.querySelector('.k-pol button')).focus({ preventScroll: true });
  });
  el.addEventListener('change', e => {
    if (!e.target.dataset.okno) return;
    const i = Number(e.target.dataset.okno), s = Number(e.target.value), okna = [...st.okna], jinde = okna.indexOf(s);
    if (jinde >= 0) okna[jinde] = okna[i]; // strana z jiného sloupce: oba se prohodí
    okna[i] = s; st.okna = okna;
    st.pohled = KOSTKA_POHLEDY.findIndex(([, o]) => String(o) === String(okna));
    kresli(false);
    el.querySelector(`[data-okno="${i}"]`).focus({ preventScroll: true });
  });
  hledani.addEventListener('input', () => { st.q = hledani.value; kresliNalez(kostkaPlati(d, st.zapnute)); });
  kresli(false);
}
