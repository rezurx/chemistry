// Tools: interactive periodic table, molar mass calculator, and an online drug/molecule lookup.
// The table and calculator work offline. The lookup uses PubChem's free public API (NIH, no key):
// only the name she types is sent, nothing else.

import { ELEMENTS, BY_SYMBOL, CATEGORY_NAMES, NOTES, electronConfig, valenceElectrons, molarMass } from '../content/elements.js';

const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sub = (s) => esc(s).replace(/(\d+)/g, '<sub>$1</sub>');

export function viewTools(main) {
  main.innerHTML = `
    <p class="crumbs"><a href="#/quiz">Practice</a> / Tools</p>
    <h1>🧰 Tools</h1>
    <div class="grid practice-grid">
      <a class="card practice-card" href="#/tools/table"><span class="pc-icon">🧱</span><h3>Periodic table</h3><p class="small muted">Tap any element for its mass, electrons, family and why nurses care.</p></a>
      <a class="card practice-card" href="#/tools/molar"><span class="pc-icon">⚖️</span><h3>Molar mass calculator</h3><p class="small muted">Type a formula and see every step, so you can check your homework.</p></a>
      <a class="card practice-card" href="#/tools/lookup"><span class="pc-icon">💊</span><h3>Drug and molecule lookup</h3><p class="small muted">Look up any drug or chemical in PubChem: formula, structure, molar mass. Needs internet.</p></a>
    </div>
    <p class="small muted">Your tests allow only a scientific calculator (TI-30Xa or TI-30X IIS) and a printed periodic table, so use these tools to check work, not to replace it.</p>`;
}

// ---------------- Periodic table ----------------
function cellPos(e) {
  if (e.category === 'lanthanide') return { row: 9, col: e.z - 57 + 3 };
  if (e.category === 'actinide') return { row: 10, col: e.z - 89 + 3 };
  return { row: e.period, col: e.group };
}

export function viewTable(main, selected) {
  const cells = [];
  for (const e of ELEMENTS) {
    const { row, col } = cellPos(e);
    cells.push(`<button class="cat-${e.category}" style="grid-row:${row};grid-column:${col}" data-el="${e.symbol}" aria-label="${esc(e.name)}, atomic number ${e.z}"><small>${e.z}</small><b>${e.symbol}</b><small>${e.stable ? e.mass.toFixed(e.mass < 100 ? 2 : 1) : e.massText}</small></button>`);
  }
  // Placeholders that point to the f-block rows.
  cells.push('<span style="grid-row:6;grid-column:3;font-size:.7em;align-self:center;text-align:center">57-71</span>');
  cells.push('<span style="grid-row:7;grid-column:3;font-size:.7em;align-self:center;text-align:center">89-103</span>');
  cells.push('<span style="grid-row:8;grid-column:1;height:6px"></span>');
  main.innerHTML = `
    <p class="crumbs"><a href="#/tools">Tools</a> / Periodic table</p>
    <h1>🧱 Periodic table</h1>
    <p class="small muted">Tap an element. Groups run down (columns 1 to 18); periods run across (rows 1 to 7). Masses are in g/mol.</p>
    <div class="ptable-wrap"><div class="ptable">${cells.join('')}</div></div>
    <div class="legend-chips" style="margin-top:.6rem">${Object.entries(CATEGORY_NAMES).map(([k, v]) => `<span class="ptable cat-${k}" style="display:inline-block">${v}</span>`).join('')}</div>
    <div id="el-info"></div>`;
  const show = (sym) => {
    const e = BY_SYMBOL[sym];
    if (!e) return;
    const ve = valenceElectrons(e);
    $('#el-info').innerHTML = `<div class="card">
      <h2>${esc(e.name)} (${e.symbol})</h2>
      <table>
        <tr><th>Atomic number</th><td>${e.z} (protons; also electrons in a neutral atom)</td></tr>
        <tr><th>Atomic mass</th><td>${e.massText} g/mol${e.stable ? '' : ' (no stable isotopes; mass number of the longest-lived one)'}</td></tr>
        <tr><th>Group, period</th><td>${e.category === 'lanthanide' || e.category === 'actinide' ? 'f-block' : `Group ${e.group}`}, period ${e.period}</td></tr>
        <tr><th>Family</th><td>${CATEGORY_NAMES[e.category]}</td></tr>
        ${e.z <= 88 ? `<tr><th>Electron arrangement</th><td class="formula">${esc(electronConfig(e.z))}</td></tr>` : ''}
        ${ve != null ? `<tr><th>Valence electrons</th><td>${ve}${e.group <= 2 && e.z > 2 ? `: tends to lose ${ve} and form a ${ve}+ ion` : e.group >= 15 && e.group <= 17 ? `: tends to gain ${8 - ve} and form a ${8 - ve}- ion` : e.group === 18 ? ': full shell, very unreactive' : ''}</td></tr>` : ''}
      </table>
      ${NOTES[e.symbol] ? `<div class="box clinical"><h4>🩺 Why nurses care</h4><p>${esc(NOTES[e.symbol])}</p></div>` : ''}
    </div>`;
    $('#el-info').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  main.querySelector('.ptable').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-el]');
    if (b) show(b.dataset.el);
  });
  if (selected) show(selected);
}

// ---------------- Molar mass calculator ----------------
export function viewMolar(main) {
  main.innerHTML = `
    <p class="crumbs"><a href="#/tools">Tools</a> / Molar mass</p>
    <h1>⚖️ Molar mass calculator</h1>
    <div class="card">
      <div class="field"><label for="mm-in">Formula (capital letters matter)</label>
        <input id="mm-in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="e.g. C6H12O6, Ca(OH)2, CuSO4·5H2O"></div>
      <div class="row">${['H2O', 'NaCl', 'C6H12O6', 'NaHCO3', 'Mg(OH)2', 'C8H9NO2', 'Ca3(PO4)2'].map((x) => `<button class="btn small" data-f="${x}">${sub(x)}</button>`).join('')}</div>
      <div id="mm-out" aria-live="polite"></div>
    </div>
    <p class="small muted">Atomic masses are rounded the way most intro textbooks print them, so your answer may differ in the last decimal place from your book's. Use the masses on the periodic table your instructor gives you on tests.</p>`;
  const input = $('#mm-in');
  const run = () => {
    const v = input.value.trim();
    const out = $('#mm-out');
    if (!v) { out.innerHTML = ''; return; }
    try {
      const { rows, total } = molarMass(v);
      out.innerHTML = `<table><tr><th>Element</th><th>Atoms</th><th>× mass</th><th>= subtotal</th></tr>
        ${rows.map((r) => `<tr><td>${BY_SYMBOL[r.sym].name} (${r.sym})</td><td>${r.n}</td><td>${BY_SYMBOL[r.sym].mass}</td><td>${r.sub.toFixed(2)}</td></tr>`).join('')}
        <tr><th colspan="3">Molar mass of ${sub(v)}</th><th>${total.toFixed(2)} g/mol</th></tr></table>
        <p class="small">Percent by mass: ${rows.map((r) => `${r.sym} ${(100 * r.sub / total).toFixed(1)}%`).join(', ')}</p>`;
    } catch (err) {
      out.innerHTML = `<p class="result-bad">${esc(err.message)}</p>`;
    }
  };
  input.oninput = run;
  main.querySelectorAll('[data-f]').forEach((b) => (b.onclick = () => { input.value = b.dataset.f; run(); }));
  input.focus();
}

// ---------------- PubChem lookup ----------------
const PUG = 'https://pubchem.ncbi.nlm.nih.gov/rest/pug';
export function viewLookup(main) {
  main.innerHTML = `
    <p class="crumbs"><a href="#/tools">Tools</a> / Lookup</p>
    <h1>💊 Drug and molecule lookup</h1>
    <div class="card">
      <form id="lk-form" class="answer-row"><input id="lk-in" type="search" placeholder="e.g. acetaminophen, glucose, cholesterol" autocomplete="off" aria-label="Drug or chemical name">
        <button class="btn primary" type="submit">Look up</button></form>
      <div class="row" style="margin-top:.5rem">${['aspirin', 'ibuprofen', 'glucose', 'cholesterol', 'epinephrine', 'albuterol', 'caffeine', 'warfarin'].map((x) => `<button class="btn small" data-q="${x}">${x}</button>`).join('')}</div>
      <p class="small muted">Data from PubChem, the free chemistry database of the US National Institutes of Health. Needs an internet connection. Only the name you type is sent.</p>
    </div>
    <div id="lk-out" aria-live="polite"></div>`;
  const go = async (name) => {
    const out = $('#lk-out');
    name = name.trim();
    if (!name) return;
    out.innerHTML = '<p class="muted">Looking it up…</p>';
    try {
      const props = 'MolecularFormula,MolecularWeight,IUPACName,XLogP,HBondDonorCount,HBondAcceptorCount,Charge';
      const r = await fetch(`${PUG}/compound/name/${encodeURIComponent(name)}/property/${props}/JSON`);
      if (r.status === 404) { out.innerHTML = `<p class="result-bad">PubChem has no compound called "${esc(name)}". Check the spelling, or try the generic name (acetaminophen instead of Tylenol usually works too).</p>`; return; }
      if (!r.ok) throw new Error('PubChem is not answering right now.');
      const p = (await r.json()).PropertyTable.Properties[0];
      let desc = '';
      try {
        const d = await fetch(`${PUG}/compound/cid/${p.CID}/description/JSON`);
        if (d.ok) desc = ((await d.json()).InformationList?.Information || []).map((i) => i.Description).find(Boolean) || '';
      } catch { /* description is optional */ }
      const logp = p.XLogP;
      const sol = logp == null ? '' : logp < 0 ? 'water-loving (hydrophilic): dissolves well in blood plasma, usually leaves through the kidneys' : logp < 3 ? 'balanced: some water solubility and some fat solubility, the sweet spot for many oral drugs' : 'fat-loving (lipophilic): crosses membranes easily, can build up in fat tissue';
      out.innerHTML = `<div class="card">
        <h2>${esc(name[0].toUpperCase() + name.slice(1))}</h2>
        <img src="${PUG}/compound/cid/${p.CID}/PNG?image_size=300x300" alt="2D structure of ${esc(name)}" width="300" height="300" style="background:#fff;border-radius:10px;max-width:100%;height:auto">
        <table>
          <tr><th>Formula</th><td>${sub(p.MolecularFormula)}</td></tr>
          <tr><th>Molar mass</th><td>${Number(p.MolecularWeight).toFixed(2)} g/mol</td></tr>
          ${p.IUPACName ? `<tr><th>Systematic (IUPAC) name</th><td>${esc(p.IUPACName)}</td></tr>` : ''}
          ${logp != null ? `<tr><th>XLogP</th><td>${logp}: ${sol}</td></tr>` : ''}
          <tr><th>H-bond donors / acceptors</th><td>${p.HBondDonorCount} / ${p.HBondAcceptorCount} (more of these means more water-friendly)</td></tr>
          ${p.Charge ? `<tr><th>Charge</th><td>${p.Charge}</td></tr>` : ''}
        </table>
        ${desc ? `<p class="small">${esc(desc)}</p>` : ''}
        <p class="small"><a href="https://pubchem.ncbi.nlm.nih.gov/compound/${p.CID}" target="_blank" rel="noopener">Open in PubChem</a> · Try it in the <a href="#/tools/molar" data-mm="${esc(p.MolecularFormula)}">molar mass calculator</a></p>
        <p class="small muted">Chemistry facts only. For doses, uses and side effects, use a nursing drug reference.</p>
      </div>`;
    } catch (err) {
      out.innerHTML = `<p class="result-bad">${navigator.onLine === false ? 'You are offline. The lookup needs internet; everything else in the app works offline.' : esc(err.message || 'Lookup failed.')}</p>`;
    }
  };
  $('#lk-form').onsubmit = (e) => { e.preventDefault(); go($('#lk-in').value); };
  main.querySelectorAll('[data-q]').forEach((b) => (b.onclick = () => { $('#lk-in').value = b.dataset.q; go(b.dataset.q); }));
}
