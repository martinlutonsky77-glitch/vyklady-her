// Spouští se v kartě gemini.google.com (javascript_tool). Fronta poběží na pozadí, stav: window.__vysl.
// Každý obrázek: Nový chat → vložit zadání → odeslat → počkat na obrázek → stáhnout <jméno>.png do Stažených souborů.
(() => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const obrazky = () => [...document.querySelectorAll('img')].filter((i) => i.naturalWidth > 500 && i.complete);
  async function kresli(jmeno, text) {
    const novy = [...document.querySelectorAll('a,button')].find((x) => /Nový chat/.test(x.getAttribute('aria-label') || x.textContent || ''));
    if (novy) { novy.click(); await sleep(2500); }
    const pole = document.querySelector('[contenteditable="true"]');
    pole.focus(); document.execCommand('insertText', false, text); await sleep(1500);
    [...document.querySelectorAll('button')].find((b) => /Poslat zprávu/.test(b.getAttribute('aria-label') || '')).click();
    const limit = () => /Bylo dosaženo limitu[^\n]*/.exec(document.body.innerText)?.[0];
    for (let k = 0; k < 40 && !obrazky().length && !limit(); k++) await sleep(3000);
    if (limit()) throw new Error(`LIMIT – ${limit()}`); // denní limit bezplatného účtu, fronta končí
    await sleep(3000);
    const img = obrazky().pop();
    if (!img) return `${jmeno}: obrázek nepřišel`;
    const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
    c.getContext('2d').drawImage(img, 0, 0); // blob: z Gemini nejde stáhnout přes fetch, canvas ano
    const a = document.createElement('a'); a.download = `${jmeno}.png`;
    a.href = URL.createObjectURL(await new Promise((r) => c.toBlob(r, 'image/png')));
    document.body.appendChild(a); a.click(); a.remove();
    return `${jmeno}: ok ${img.naturalWidth}x${img.naturalHeight}`;
  }
  const fronta = /*FRONTA*/[];
  window.__vysl = window.__vysl || [];
  (async () => {
    for (const [j, t] of fronta) {
      const v = await kresli(j, t).catch((e) => `${j}: chyba ${e.message}`);
      window.__vysl.push(v);
      if (v.includes('LIMIT')) break;
    }
    window.__vysl.push('HOTOVO');
  })();
  return `spuštěno ${fronta.length}`;
})();
