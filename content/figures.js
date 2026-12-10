// Original, simplified diagrams drawn as SVG so they work offline and scale on any screen.
// Some are shared with the A&P Tutor. Add ChatGPT-made illustrations later (see IMAGE_REQUESTS.md).

const font = 'font-family="system-ui, sans-serif"';
const label = (x, y, text, anchor = 'middle', size = 13) =>
  `<text x="${x}" y="${y}" ${font} font-size="${size}" fill="#1f2937" text-anchor="${anchor}">${text}</text>`;
const line = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#374151" stroke-width="1.2"/>`;

function phospholipid(x, top, flip) {
  // head circle with two tails pointing toward the middle of the bilayer
  const dir = flip ? -1 : 1;
  const hy = top;
  const t1 = hy + dir * 6, t2 = hy + dir * 40;
  return `<circle cx="${x}" cy="${hy}" r="7" fill="#f59e0b" stroke="#b45309"/>` +
    `<path d="M${x - 3} ${t1} q -3 ${dir * 17} 0 ${dir * 34}" stroke="#6b7280" fill="none" stroke-width="2"/>` +
    `<path d="M${x + 3} ${t1} q 3 ${dir * 17} 0 ${dir * 34}" stroke="#6b7280" fill="none" stroke-width="2"/>` +
    (t2 ? '' : '');
}

function membrane() {
  let s = '';
  const skip = (x) => (x > 250 && x < 330) || (x > 420 && x < 450);
  for (let x = 40; x <= 600; x += 16) {
    if (skip(x)) continue;
    s += phospholipid(x, 90, false) + phospholipid(x, 178, true);
  }
  // channel protein
  s += `<rect x="256" y="72" width="70" height="124" rx="24" fill="#60a5fa" stroke="#1d4ed8"/>`;
  s += `<rect x="282" y="72" width="18" height="124" fill="#e0f2fe"/>`;
  // cholesterol
  s += `<rect x="426" y="100" width="20" height="32" rx="4" fill="#a78bfa" stroke="#6d28d9"/>`;
  // peripheral protein
  s += `<ellipse cx="160" cy="196" rx="28" ry="14" fill="#34d399" stroke="#047857"/>`;
  // glycoprotein: integral protein with sugar chain
  s += `<rect x="520" y="80" width="40" height="110" rx="14" fill="#60a5fa" stroke="#1d4ed8"/>`;
  s += `<path d="M540 80 l -8 -14 l 10 -12 l -6 -14 M540 80 l 10 -12" stroke="#db2777" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  s += label(40, 26, 'OUTSIDE the cell (extracellular fluid)', 'start');
  s += label(40, 250, 'INSIDE the cell (cytoplasm)', 'start');
  s += line(120, 60, 82, 86) + label(124, 56, 'hydrophilic head', 'start', 12);
  s += line(110, 128, 72, 118) + label(114, 136, 'hydrophobic tails', 'start', 12);
  s += line(291, 60, 291, 70) + label(291, 54, 'channel protein');
  s += line(436, 58, 436, 98) + label(436, 52, 'cholesterol');
  s += line(560, 44, 545, 56) + label(574, 38, 'glycoprotein', 'end', 12);
  s += line(160, 212, 160, 230) + label(220, 236, 'peripheral protein', 'middle', 12);
  return `<svg viewBox="0 0 640 260" role="img" aria-label="Diagram of the plasma membrane phospholipid bilayer">${s}</svg>`;
}

function rbc(cx, cy, kind) {
  if (kind === 'iso') {
    return `<ellipse cx="${cx}" cy="${cy}" rx="46" ry="46" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>` +
      `<ellipse cx="${cx}" cy="${cy}" rx="22" ry="22" fill="#f87171"/>`;
  }
  if (kind === 'hypo') {
    return `<circle cx="${cx}" cy="${cy}" r="58" fill="#fca5a5" stroke="#991b1b" stroke-width="2" stroke-dasharray="6 4"/>`;
  }
  // hyper: crenated (spiky) cell
  let d = '';
  const n = 14;
  for (let i = 0; i <= n * 2; i++) {
    const a = (Math.PI * i) / n;
    const r = i % 2 ? 30 : 40;
    d += `${i ? 'L' : 'M'}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)} `;
  }
  return `<path d="${d}Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="2"/>`;
}

function arrows(cx, cy, dir) {
  // dir: 'in', 'out', 'both'
  const out = [], pts = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  for (const [dx, dy] of pts) {
    const a = dir === 'out' ? 64 : 88, b = dir === 'out' ? 88 : 64;
    if (dir === 'both') {
      out.push(`<line x1="${cx + dx * 66}" y1="${cy + dy * 66}" x2="${cx + dx * 86}" y2="${cy + dy * 86}" stroke="#2563eb" stroke-width="3" marker-end="url(#ah)" marker-start="url(#ah)"/>`);
    } else {
      out.push(`<line x1="${cx + dx * a}" y1="${cy + dy * a}" x2="${cx + dx * b}" y2="${cy + dy * b}" stroke="#2563eb" stroke-width="3" marker-end="url(#ah)"/>`);
    }
  }
  return out.join('');
}

function tonicity() {
  const defs = `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#2563eb"/></marker></defs>`;
  const cols = [
    { x: 110, k: 'hyper', t: 'Hypertonic', s1: 'more solute outside', s2: 'water leaves: cell shrinks', s3: '(crenation)', a: 'out' },
    { x: 320, k: 'iso', t: 'Isotonic', s1: 'equal solute', s2: 'no net water movement', s3: 'normal shape', a: 'both' },
    { x: 530, k: 'hypo', t: 'Hypotonic', s1: 'less solute outside', s2: 'water enters: cell swells', s3: '(may burst: hemolysis)', a: 'in' },
  ];
  let s = defs;
  for (const c of cols) {
    s += `<rect x="${c.x - 100}" y="10" width="200" height="270" rx="14" fill="#eff6ff" stroke="#bfdbfe"/>`;
    s += label(c.x, 34, c.t, 'middle', 16);
    s += rbc(c.x, 135, c.k) + arrows(c.x, 135, c.a);
    s += label(c.x, 238, c.s1) + label(c.x, 256, c.s2) + label(c.x, 274, c.s3, 'middle', 12);
  }
  return `<svg viewBox="0 0 640 290" role="img" aria-label="Red blood cells in hypertonic, isotonic and hypotonic solutions">${s}</svg>`;
}

function dogma() {
  const box = (x, t, sub, fill) => `<rect x="${x}" y="40" width="150" height="70" rx="12" fill="${fill}" stroke="#374151"/>` + label(x + 75, 72, t, 'middle', 18) + label(x + 75, 94, sub, 'middle', 12);
  let s = `<defs><marker id="ah2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#374151"/></marker></defs>`;
  s += box(20, 'DNA', 'in the nucleus', '#c7d2fe') + box(245, 'mRNA', 'travels to ribosome', '#fbcfe8') + box(470, 'Protein', 'built at ribosome', '#bbf7d0');
  s += `<line x1="172" y1="75" x2="240" y2="75" stroke="#374151" stroke-width="3" marker-end="url(#ah2)"/>`;
  s += `<line x1="397" y1="75" x2="465" y2="75" stroke="#374151" stroke-width="3" marker-end="url(#ah2)"/>`;
  s += label(207, 132, 'transcription', 'middle', 13) + label(432, 132, 'translation', 'middle', 13);
  s += `<path d="M60 40 q 35 -36 70 0" fill="none" stroke="#374151" stroke-width="2" marker-end="url(#ah2)"/>` + label(95, 18, 'replication', 'middle', 12);
  return `<svg viewBox="0 0 640 145" role="img" aria-label="DNA is transcribed into mRNA, which is translated into protein">${s}</svg>`;
}

function bloodTypes() {
  let s = '';
  const types = [
    ['A', ['A'], 'Anti-B', '#dc2626'],
    ['B', ['B'], 'Anti-A', '#dc2626'],
    ['AB', ['A', 'B'], 'None', '#dc2626'],
    ['O', [], 'Anti-A, Anti-B', '#dc2626'],
  ];
  types.forEach(([t, ags, abs], i) => {
    const cx = 85 + i * 157, cy = 95;
    s += label(cx, 28, `Type ${t}`, 'middle', 15);
    s += `<circle cx="${cx}" cy="${cy}" r="38" fill="#dc2626" stroke="#7f1d1d"/>`;
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2, x = cx + Math.cos(a) * 38, y = cy + Math.sin(a) * 38;
      const ag = ags.length ? ags[k % ags.length] : null;
      if (ag === 'A') s += `<polygon points="${(x + Math.cos(a) * 12).toFixed(1)},${(y + Math.sin(a) * 12).toFixed(1)} ${(x - Math.sin(a) * 6).toFixed(1)},${(y + Math.cos(a) * 6).toFixed(1)} ${(x + Math.sin(a) * 6).toFixed(1)},${(y - Math.cos(a) * 6).toFixed(1)}" fill="#2563eb"/>`;
      if (ag === 'B') s += `<circle cx="${(x + Math.cos(a) * 7).toFixed(1)}" cy="${(y + Math.sin(a) * 7).toFixed(1)}" r="6" fill="#16a34a"/>`;
    }
    s += label(cx, 160, 'Antigens: ' + (ags.length ? ags.join(' + ') : 'none'), 'middle', 12);
    s += label(cx, 180, 'Plasma: ' + abs, 'middle', 12);
  });
  s += `<polygon points="40,215 52,209 52,221" fill="#2563eb"/>` + label(60, 220, 'A antigen', 'start', 11);
  s += `<circle cx="150" cy="215" r="6" fill="#16a34a"/>` + label(162, 220, 'B antigen', 'start', 11);
  s += label(620, 220, 'O = universal RBC donor; AB = universal recipient', 'end', 11);
  return `<svg viewBox="0 0 640 235" role="img" aria-label="ABO blood types showing antigens on red cells and antibodies in plasma">${s}</svg>`;
}

function metabolismMap() {
  let s = '';
  s += `<defs><marker id="mm-a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#374151"/></marker></defs>`;
  const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#374151" stroke-width="1.8" marker-end="url(#mm-a)"/>`;
  const box = (x, y, w, h, fill, lines) => { let t = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="#6b7280"/>`; const y0 = y + h / 2 - ((lines.length - 1) * 14) / 2 + 4; lines.forEach((ln, i) => { t += label(x + w / 2, y0 + i * 14, ln, 'middle', 12); }); return t; };
  s += `<rect x="215" y="175" width="420" height="215" rx="24" fill="#f0fdf4" stroke="#16a34a" stroke-dasharray="6 4"/>`;
  s += label(625, 194, 'Mitochondrion', 'end', 11) + label(40, 385, 'Cytoplasm', 'start', 11);
  s += label(105, 20, 'Carbohydrates', 'middle', 12) + label(350, 20, 'Fats (triglycerides)', 'middle', 12) + label(570, 20, 'Proteins', 'middle', 12);
  s += box(40, 30, 130, 32, '#fef3c7', ['Glucose']) + box(230, 30, 100, 32, '#e0f2fe', ['Glycerol']) + box(350, 30, 120, 32, '#e0f2fe', ['Fatty acids']) + box(510, 30, 120, 32, '#fee2e2', ['Amino acids']);
  s += box(40, 140, 130, 32, '#fef3c7', ['Pyruvate']);
  s += box(40, 240, 130, 34, '#fde2e2', ['Lactate (no O2)', 'only 2 ATP total']);
  s += box(250, 190, 120, 32, '#dcfce7', ['Acetyl CoA']);
  s += box(30, 318, 165, 40, '#f5f5f4', ['Ketone bodies', '(liver, low insulin)']);
  s += `<circle cx="320" cy="305" r="50" fill="#bbf7d0" stroke="#15803d"/>` + label(320, 296, 'Citric acid', 'middle', 12) + label(320, 310, 'cycle', 'middle', 12) + label(320, 326, '2 ATP, CO2 out', 'middle', 10);
  s += box(468, 276, 160, 62, '#fef9c3', ['Electron transport', 'chain: about 26 to 28', 'ATP; O2 + e- to H2O']);
  s += arr(105, 62, 105, 138) + label(98, 98, 'Glycolysis', 'end', 11) + label(98, 112, '(2 ATP)', 'end', 11);
  s += arr(270, 62, 118, 104);
  s += arr(410, 62, 334, 188) + label(382, 128, 'Beta-oxidation', 'start', 11);
  s += arr(570, 62, 368, 288) + label(500, 150, 'Deamination', 'start', 11) + label(500, 164, '(NH3 to urea)', 'start', 11);
  s += arr(170, 160, 248, 200) + label(205, 162, 'With O2', 'start', 10);
  s += arr(105, 172, 105, 238) + label(112, 210, 'No O2', 'start', 10);
  s += arr(262, 222, 175, 318);
  s += arr(312, 222, 316, 253);
  s += arr(370, 310, 466, 310) + label(418, 302, 'NADH, FADH2', 'middle', 10);
  s += label(330, 412, 'Total with oxygen: about 30 to 32 ATP per glucose', 'middle', 12);
  return `<svg viewBox="-30 4 680 418" role="img" aria-label="Map of cellular respiration showing where carbohydrates, fats and proteins enter">${s}</svg>`;
}

function phScale() {
  let s = '';
  s += `<defs><linearGradient id="ph-g" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#ef4444"/><stop offset="0.3" stop-color="#f59e0b"/><stop offset="0.5" stop-color="#22c55e"/><stop offset="0.75" stop-color="#3b82f6"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs>`;
  const X = (p) => 40 + (p * 600) / 14;
  s += `<rect x="40" y="34" width="600" height="22" rx="4" fill="url(#ph-g)"/>`;
  for (let p = 0; p <= 14; p++) s += label(X(p), 70, String(p), 'middle', 10);
  s += label(X(2), 26, 'Stomach acid (about 2)', 'middle', 10) + label(X(7), 26, 'Pure water (7)', 'middle', 10) + label(X(12.5), 26, 'Bleach (about 12.5)', 'middle', 10);
  s += label(X(0.2), 88, 'More acidic (more H+)', 'start', 11) + label(X(13.8), 88, 'More basic (fewer H+)', 'end', 11);
  const Z = (p) => 40 + (p - 6.8) * 600;
  s += `<line x1="${X(6.8)}" y1="76" x2="40" y2="110" stroke="#9ca3af" stroke-dasharray="3 3"/><line x1="${X(7.8)}" y1="76" x2="640" y2="110" stroke="#9ca3af" stroke-dasharray="3 3"/>`;
  s += `<rect x="${Z(6.8)}" y="110" width="${Z(7.35) - Z(6.8)}" height="30" fill="#fecaca"/>`;
  s += `<rect x="${Z(7.35)}" y="110" width="${Z(7.45) - Z(7.35)}" height="30" fill="#4ade80"/>`;
  s += `<rect x="${Z(7.45)}" y="110" width="${Z(7.8) - Z(7.45)}" height="30" fill="#bfdbfe"/>`;
  s += label((Z(6.8) + Z(7.35)) / 2, 130, 'Acidosis', 'middle', 13) + label((Z(7.45) + Z(7.8)) / 2, 130, 'Alkalosis', 'middle', 13);
  for (const p of [6.8, 7.0, 7.2, 7.35, 7.45, 7.6, 7.8]) s += line(Z(p), 140, Z(p), 146) + label(Z(p), 158, p.toFixed(p === 7.35 || p === 7.45 ? 2 : 1), 'middle', 10);
  s += label(Z(7.4), 102, 'Normal blood: 7.35 to 7.45', 'middle', 12);
  s += label(Z(6.8), 176, 'Below about 6.8: usually fatal', 'start', 10) + label(Z(7.8), 176, 'Above about 7.8: usually fatal', 'end', 10);
  s += `<rect x="20" y="196" width="640" height="122" rx="10" fill="#f9fafb" stroke="#9ca3af"/>`;
  s += label(340, 218, 'The bicarbonate buffer links the lungs and the kidneys', 'middle', 13);
  const sub = (t) => `<tspan baseline-shift="sub" font-size="11">${t}</tspan>`;
  const parts = [[150, `CO${sub('2')}`], [205, `+ H${sub('2')}O`], [262, '⇌'], [322, `H${sub('2')}CO${sub('3')}`], [384, '⇌'], [432, 'H+'], [470, '+'], [520, `HCO${sub('3')}-`]];
  parts.forEach(([x, t]) => { s += `<text x="${x}" y="256" ${font} font-size="17" fill="#111827" text-anchor="middle">${t}</text>`; });
  s += line(150, 264, 150, 284) + label(150, 300, 'Lungs adjust CO2 (minutes)', 'middle', 11);
  s += line(476, 264, 476, 284) + label(476, 300, 'Kidneys excrete H+ and make HCO3- (hours to days)', 'middle', 11);
  return `<svg viewBox="0 8 680 316" role="img" aria-label="The pH scale, the narrow normal range of blood pH, and the bicarbonate buffer equation">${s}</svg>`;
}

function tableCells(xs, ws) {
  return (col, y, h, fill, text, bold) => {
    const lines = text.split('|');
    let t = `<rect x="${xs[col]}" y="${y}" width="${ws[col]}" height="${h}" rx="6" fill="${fill}" stroke="#d1d5db"/>`;
    const y0 = y + h / 2 - ((lines.length - 1) * 13) / 2 + 4;
    lines.forEach((ln, i) => { t += `<text x="${xs[col] + ws[col] / 2}" y="${y0 + i * 13}" ${font} font-size="11" ${bold ? 'font-weight="700"' : ''} fill="#1f2937" text-anchor="middle">${ln}</text>`; });
    return t;
  };
}

// ---------------- Chemistry figures ----------------
const sb = (t) => `<tspan baseline-shift="sub" font-size="10">${t}</tspan>`;
const sp = (t) => `<tspan baseline-shift="super" font-size="10">${t}</tspan>`;
const arrowDefs = (id, color = '#374151') => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${color}"/></marker></defs>`;
const arr = (id, x1, y1, x2, y2, w = 2, color = '#374151') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" marker-end="url(#${id})"/>`;
const box = (x, y, w, h, fill, lines, size = 12, stroke = '#6b7280') => {
  let t = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}"/>`;
  const y0 = y + h / 2 - ((lines.length - 1) * (size + 3)) / 2 + size / 3;
  lines.forEach((ln, i) => { t += label(x + w / 2, y0 + i * (size + 3), ln, 'middle', size); });
  return t;
};

function matterTree() {
  let s = arrowDefs('mt');
  s += box(250, 10, 140, 36, '#ede9fe', ['Matter'], 15);
  s += box(70, 90, 190, 36, '#dbeafe', ['Pure substance'], 14) + box(380, 90, 190, 36, '#fef3c7', ['Mixture'], 14);
  s += box(10, 180, 140, 56, '#e0f2fe', ['Element', 'one kind of atom'], 13) + box(170, 180, 140, 56, '#e0f2fe', ['Compound', 'fixed ratio, bonded'], 13);
  s += box(330, 180, 150, 56, '#fef9c3', ['Homogeneous', 'same throughout'], 13) + box(495, 180, 140, 56, '#fef9c3', ['Heterogeneous', 'visibly different parts'], 13);
  s += arr('mt', 300, 46, 180, 88) + arr('mt', 340, 46, 470, 88);
  s += arr('mt', 140, 126, 85, 178) + arr('mt', 190, 126, 240, 178) + arr('mt', 450, 126, 405, 178) + arr('mt', 500, 126, 560, 178);
  s += label(80, 256, 'O2, Fe, He', 'middle', 11) + label(240, 256, 'H2O, NaCl, glucose', 'middle', 11) + label(405, 256, 'saline, air, plasma', 'middle', 11) + label(565, 256, 'whole blood, salad', 'middle', 11);
  s += label(320, 286, 'Physical methods (filtering, boiling) separate mixtures. Only chemical reactions break compounds apart.', 'middle', 11);
  return `<svg viewBox="0 0 645 296" role="img" aria-label="Classification of matter into pure substances and mixtures">${s}</svg>`;
}

function atomFig() {
  let s = '';
  const cx = 200, cy = 150;
  s += `<circle cx="${cx}" cy="${cy}" r="120" fill="none" stroke="#c4b5fd" stroke-dasharray="4 4"/><circle cx="${cx}" cy="${cy}" r="75" fill="none" stroke="#c4b5fd" stroke-dasharray="4 4"/>`;
  const nuc = [[-9, -6, 'p'], [8, -8, 'n'], [-2, 8, 'p'], [10, 7, 'n'], [-12, 6, 'n'], [1, -14, 'p']];
  nuc.forEach(([dx, dy, k]) => { s += `<circle cx="${cx + dx}" cy="${cy + dy}" r="9" fill="${k === 'p' ? '#ef4444' : '#9ca3af'}" stroke="#374151"/>`; });
  const e = [[75, 0], [-75, 0], [0, -120], [85, 85], [-85, 85], [-120, 0]];
  e.forEach(([dx, dy]) => { s += `<circle cx="${cx + dx}" cy="${cy + dy}" r="6" fill="#3b82f6"/>`; });
  s += line(cx + 14, cy - 10, 400, 60) + label(405, 64, 'nucleus', 'start', 14);
  s += line(cx + 80, cy + 3, 400, 120) + label(405, 124, 'electron', 'start', 14);
  s += line(cx + 1, cy - 28, 400, 92) + label(405, 96, 'proton', 'start', 14);
  s += line(cx + 18, cy + 8, 400, 152) + label(405, 156, 'neutron', 'start', 14);
  s += line(cx + 106, cy - 56, 400, 184) + label(405, 188, 'energy level (shell)', 'start', 14);
  s += label(405, 226, 'Proton: +1 charge, about 1 amu', 'start', 11) + label(405, 242, 'Neutron: no charge, about 1 amu', 'start', 11) + label(405, 258, 'Electron: -1 charge, about 1/1836 amu', 'start', 11);
  s += label(cx, 292, 'Carbon-12: 6 p, 6 n, 6 e (only some drawn). Not to scale.', 'middle', 11);
  return `<svg viewBox="0 0 640 300" role="img" aria-label="A simple model of an atom with nucleus, protons, neutrons and electrons in shells">${s}</svg>`;
}

function periodicRegions() {
  let s = '';
  const W = 32, X = (g) => 30 + (g - 1) * W, Y = (p) => 30 + (p - 1) * W;
  const color = (g, p) => g === 1 && p > 1 ? '#fecaca' : g === 2 ? '#fed7aa' : g >= 3 && g <= 12 ? '#fef08a' : g === 17 ? '#c7d2fe' : g === 18 ? '#e9d5ff' : '#e5e7eb';
  for (let p = 1; p <= 7; p++) for (let g = 1; g <= 18; g++) {
    if (p === 1 && g > 1 && g < 18) continue;
    if (p <= 3 && g >= 3 && g <= 12) continue;
    s += `<rect x="${X(g)}" y="${Y(p)}" width="${W - 2}" height="${W - 2}" fill="${color(g, p)}" stroke="#9ca3af"/>`;
  }
  // metalloid staircase
  const stairs = [[13, 2], [14, 3], [14, 4], [15, 4], [15, 5], [16, 5], [16, 6]];
  stairs.forEach(([g, p]) => { s += `<rect x="${X(g)}" y="${Y(p)}" width="${W - 2}" height="${W - 2}" fill="#99f6e4" stroke="#0f766e" stroke-width="2"/>`; });
  for (let i = 0; i < 14; i++) { s += `<rect x="${X(4) + i * W}" y="${Y(8) + 14}" width="${W - 2}" height="${W - 2}" fill="#fbcfe8" stroke="#9ca3af"/><rect x="${X(4) + i * W}" y="${Y(9) + 14}" width="${W - 2}" height="${W - 2}" fill="#f5d0fe" stroke="#9ca3af"/>`; }
  s += `<rect x="${X(1)}" y="${Y(1)}" width="${W - 2}" height="${W - 2}" fill="#bfdbfe" stroke="#9ca3af"/>` + label(X(1) + 15, Y(1) + 20, 'H', 'middle', 12);
  for (let g = 1; g <= 18; g++) s += label(X(g) + 15, 24, String(g), 'middle', 9);
  for (let p = 1; p <= 7; p++) s += label(22, Y(p) + 20, String(p), 'end', 9);
  // simple callouts below the table
  s += label(30, 395, 'Alkali metals', 'start', 12) + `<rect x="16" y="385" width="10" height="10" fill="#fecaca"/>`;
  s += label(150, 395, 'Alkaline earth metals', 'start', 12) + `<rect x="136" y="385" width="10" height="10" fill="#fed7aa"/>`;
  s += label(310, 395, 'Transition metals', 'start', 12) + `<rect x="296" y="385" width="10" height="10" fill="#fef08a"/>`;
  s += label(450, 395, 'Metalloids', 'start', 12) + `<rect x="436" y="385" width="10" height="10" fill="#99f6e4"/>`;
  s += label(30, 415, 'Halogens', 'start', 12) + `<rect x="16" y="405" width="10" height="10" fill="#c7d2fe"/>`;
  s += label(150, 415, 'Noble gases', 'start', 12) + `<rect x="136" y="405" width="10" height="10" fill="#e9d5ff"/>`;
  s += label(310, 415, 'Lanthanides', 'start', 12) + `<rect x="296" y="405" width="10" height="10" fill="#fbcfe8"/>`;
  s += label(450, 415, 'Actinides', 'start', 12) + `<rect x="436" y="405" width="10" height="10" fill="#f5d0fe"/>`;
  s += label(320, 440, 'Metals are to the left of the staircase, nonmetals to the right (plus hydrogen).', 'middle', 11);
  return `<svg viewBox="0 0 640 450" role="img" aria-label="Map of the periodic table showing groups, periods and families">${s}</svg>`;
}

function decayCurve() {
  let s = '';
  const X = (t) => 70 + t * 110, Y = (f) => 250 - f * 210;
  s += line(70, 250, 620, 250) + line(70, 250, 70, 30);
  let d = '';
  for (let t = 0; t <= 5; t += 0.05) d += `${d ? 'L' : 'M'}${X(t).toFixed(1)} ${Y(0.5 ** t).toFixed(1)} `;
  s += `<path d="${d}" fill="none" stroke="#7c3aed" stroke-width="3"/>`;
  [[0, '100%'], [1, '50%'], [2, '25%'], [3, '12.5%'], [4, '6.25%']].forEach(([t, txt]) => {
    s += `<line x1="${X(t)}" y1="${Y(0.5 ** t)}" x2="${X(t)}" y2="250" stroke="#9ca3af" stroke-dasharray="3 3"/><circle cx="${X(t)}" cy="${Y(0.5 ** t)}" r="5" fill="#7c3aed"/>`;
    s += label(X(t) + 8, Y(0.5 ** t) - 8, txt, 'start', 12);
  });
  for (let t = 0; t <= 5; t++) s += label(X(t), 268, String(t), 'middle', 11);
  s += label(345, 290, 'Number of half-lives', 'middle', 13);
  s += `<text x="30" y="140" ${font} font-size="13" fill="#1f2937" text-anchor="middle" transform="rotate(-90 30 140)">Radioactive atoms left</text>`;
  s += label(600, 80, 'Each half-life cuts the amount in half.', 'end', 12) + label(600, 98, 'After about 10 half-lives, less than 0.1% is left.', 'end', 12);
  return `<svg viewBox="0 0 640 300" role="img" aria-label="Radioactive decay curve: half remains after each half-life">${s}</svg>`;
}

function radiationFig() {
  let s = arrowDefs('rd', '#374151');
  const rows = [['alpha particle', '#ef4444', 175, 'α = 2 protons + 2 neutrons (a helium nucleus)'], ['beta particle', '#2563eb', 335, 'β = a fast electron from the nucleus'], ['gamma ray', '#16a34a', 520, 'γ = high-energy light, no mass, no charge']];
  rows.forEach(([n, c, stop, d], i) => {
    const y = 60 + i * 60;
    s += label(20, y + 4, n, 'start', 13);
    s += arr('rd', 120, y, stop, y, 3, c);
  });
  s += `<rect x="180" y="30" width="8" height="190" fill="#fde68a" stroke="#a16207"/>` + label(184, 240, 'paper or skin', 'middle', 11);
  s += `<rect x="340" y="30" width="16" height="190" fill="#d1d5db" stroke="#4b5563"/>` + label(348, 240, 'aluminum, clothing', 'middle', 11);
  s += `<rect x="525" y="30" width="34" height="190" fill="#6b7280" stroke="#111827"/>` + label(542, 240, 'lead or thick concrete', 'middle', 11);
  rows.forEach(([n, c, stop, d], i) => { s += `<circle cx="30" cy="${266 + i * 17}" r="5" fill="${c}"/>` + label(42, 270 + i * 17, d, 'start', 11); });
  s += label(320, 332, 'Penetrating power: gamma > beta > alpha. Damage if swallowed or breathed in: alpha is worst.', 'middle', 11);
  return `<svg viewBox="0 0 640 342" role="img" aria-label="Alpha, beta and gamma radiation and what shielding stops each">${s}</svg>`;
}

function vseprFig() {
  let s = '';
  const atom = (x, y, r, fill, t) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="#374151"/>` + (t ? label(x, y + 4, t, 'middle', 11) : '');
  const bond = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#374151" stroke-width="4"/>`;
  const lp = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="7" fill="#e9d5ff" stroke="#7c3aed"/><circle cx="${x - 4}" cy="${y}" r="2" fill="#7c3aed"/><circle cx="${x + 4}" cy="${y}" r="2" fill="#7c3aed"/>`;
  const panels = [
    { x: 65, name: 'linear', ang: '180°', ex: 'CO2', draw: (x) => bond(x - 40, 90, x + 40, 90) + atom(x - 40, 90, 13, '#fca5a5', 'O') + atom(x + 40, 90, 13, '#fca5a5', 'O') + atom(x, 90, 14, '#d1d5db', 'C') },
    { x: 190, name: 'trigonal planar', ang: '120°', ex: 'BF3, CH2O', draw: (x) => bond(x, 90, x, 45) + bond(x, 90, x - 40, 115) + bond(x, 90, x + 40, 115) + atom(x, 45, 11, '#bbf7d0') + atom(x - 40, 115, 11, '#bbf7d0') + atom(x + 40, 115, 11, '#bbf7d0') + atom(x, 90, 14, '#fde68a') },
    { x: 320, name: 'tetrahedral', ang: '109.5°', ex: 'CH4', draw: (x) => bond(x, 90, x, 42) + bond(x, 90, x - 42, 118) + bond(x, 90, x + 42, 118) + `<line x1="${x}" y1="90" x2="${x + 12}" y2="130" stroke="#374151" stroke-width="4" stroke-dasharray="3 3"/>` + atom(x, 42, 10, '#f3f4f6', 'H') + atom(x - 42, 118, 10, '#f3f4f6', 'H') + atom(x + 42, 118, 10, '#f3f4f6', 'H') + atom(x + 12, 132, 10, '#f3f4f6', 'H') + atom(x, 90, 14, '#d1d5db', 'C') },
    { x: 450, name: 'trigonal pyramidal', ang: '107°', ex: 'NH3', draw: (x) => lp(x, 58) + bond(x, 90, x - 40, 118) + bond(x, 90, x + 40, 118) + bond(x, 90, x + 6, 130) + atom(x - 40, 118, 10, '#f3f4f6', 'H') + atom(x + 40, 118, 10, '#f3f4f6', 'H') + atom(x + 6, 132, 10, '#f3f4f6', 'H') + atom(x, 90, 14, '#93c5fd', 'N') },
    { x: 575, name: 'bent', ang: '104.5°', ex: 'H2O', draw: (x) => lp(x - 18, 62) + lp(x + 18, 62) + bond(x, 90, x - 38, 120) + bond(x, 90, x + 38, 120) + atom(x - 38, 120, 10, '#f3f4f6', 'H') + atom(x + 38, 120, 10, '#f3f4f6', 'H') + atom(x, 90, 14, '#fca5a5', 'O') },
  ];
  panels.forEach((p) => { s += p.draw(p.x) + label(p.x, 168, p.name, 'middle', 13) + label(p.x, 186, p.ang, 'middle', 11) + label(p.x, 202, p.ex, 'middle', 11); });
  s += lp(30, 236) + label(48, 240, '= lone pair (pushes bonds closer together)', 'start', 11);
  s += label(620, 240, 'Shape comes from electron groups repelling each other.', 'end', 11);
  return `<svg viewBox="0 0 640 252" role="img" aria-label="The five common VSEPR molecular shapes">${s}</svg>`;
}

function waterPolarity() {
  let s = '';
  const mol = (x, y, sc = 1) => `<circle cx="${x}" cy="${y}" r="${26 * sc}" fill="#fca5a5" stroke="#991b1b"/>` + label(x, y + 5, 'O', 'middle', 16 * sc) +
    `<circle cx="${x - 30 * sc}" cy="${y + 26 * sc}" r="${15 * sc}" fill="#f3f4f6" stroke="#374151"/>` + label(x - 30 * sc, y + 30 * sc, 'H', 'middle', 12 * sc) +
    `<circle cx="${x + 30 * sc}" cy="${y + 26 * sc}" r="${15 * sc}" fill="#f3f4f6" stroke="#374151"/>` + label(x + 30 * sc, y + 30 * sc, 'H', 'middle', 12 * sc);
  s += mol(130, 110, 1.4);
  s += label(130, 52, 'δ-', 'middle', 18) + label(68, 185, 'δ+', 'middle', 18) + label(192, 185, 'δ+', 'middle', 18);
  s += label(130, 225, 'partial negative charge on O', 'middle', 11) + label(130, 241, 'partial positive charges on H', 'middle', 11);
  s += mol(400, 80) + mol(530, 150);
  s += `<line x1="430" y1="106" x2="510" y2="140" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5 4"/>`;
  s += label(470, 105, 'hydrogen bond', 'start', 13);
  s += label(460, 225, 'H on one water is attracted to O on another.', 'middle', 11) + label(460, 241, 'This is why water has a high boiling point.', 'middle', 11);
  return `<svg viewBox="0 0 640 255" role="img" aria-label="Water is polar and forms hydrogen bonds">${s}</svg>`;
}

function functionalGroups() {
  const xs = [10, 160, 340], ws = [145, 175, 290];
  const cell = tableCells(xs, ws);
  const rows = [
    ['Name', 'Looks like', 'Example (and why you care)'],
    ['alcohol', 'R-OH', 'ethanol; isopropyl alcohol swabs'],
    ['ether', 'R-O-R', 'diethyl ether, an early anesthetic'],
    ['aldehyde', 'R-CHO (C=O at the end)', 'formaldehyde; open-chain glucose'],
    ['ketone', 'R-CO-R (C=O in the middle)', 'acetone; ketone bodies in DKA'],
    ['carboxylic acid', 'R-COOH', 'acetic acid; fatty acids; aspirin'],
    ['ester', 'R-COO-R', 'fats (triglycerides); aspirin'],
    ['amine', 'R-NH2', 'amino acids; epinephrine'],
    ['amide', 'R-CO-NH-R', 'peptide bonds; acetaminophen'],
    ['thiol', 'R-SH', 'cysteine; makes disulfide bridges'],
    ['phosphate', 'R-O-PO3 2-', 'ATP; DNA backbone'],
  ];
  let s = '';
  rows.forEach((r, i) => { r.forEach((t, c) => { s += cell(c, 8 + i * 30, 27, i === 0 ? '#ede9fe' : c === 0 ? '#f5f3ff' : '#ffffff', t, i === 0); }); });
  s += label(320, 345, 'R = "the rest of the molecule" (a carbon chain).', 'middle', 11);
  return `<svg viewBox="0 0 640 355" role="img" aria-label="Table of the main organic functional groups">${s}</svg>`;
}

function isomerFig() {
  let s = '';
  const cx1 = 160, cx2 = 480, cy = 110;
  const groups = [['H', '#f3f4f6'], ['OH', '#fca5a5'], ['CH3', '#d1d5db'], ['COOH', '#fde68a']];
  const pos = [[0, -60], [-58, 30], [58, 30], [0, 56]];
  [[cx1, 1], [cx2, -1]].forEach(([cx, m]) => {
    pos.forEach(([dx, dy], i) => {
      const x = cx + dx * m, y = cy + dy;
      s += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#374151" stroke-width="${i === 3 ? 6 : 3}" ${i === 2 ? 'stroke-dasharray="4 3"' : ''}/>`;
      s += `<circle cx="${x}" cy="${y}" r="20" fill="${groups[i][1]}" stroke="#374151"/>` + label(x, y + 4, groups[i][0], 'middle', 11);
    });
    s += `<circle cx="${cx}" cy="${cy}" r="15" fill="#6b7280"/>` + label(cx, cy + 4, 'C', 'middle', 12).replace('#1f2937', '#fff');
  });
  s += `<line x1="320" y1="20" x2="320" y2="200" stroke="#7c3aed" stroke-width="2" stroke-dasharray="6 4"/>` + label(320, 216, 'mirror', 'middle', 12);
  s += label(cx1, 230, 'L-lactic acid', 'middle', 13) + label(cx2, 230, 'D-lactic acid', 'middle', 13);
  s += label(320, 256, 'Same atoms, same bonds, but mirror images that cannot be stacked: enantiomers.', 'middle', 11);
  s += label(320, 272, 'A carbon with 4 different groups is a chiral center. Enzymes and receptors can tell them apart.', 'middle', 11);
  return `<svg viewBox="0 0 640 282" role="img" aria-label="Two enantiomers of lactic acid as mirror images">${s}</svg>`;
}

function energyDiagram() {
  let s = '';
  s += line(50, 260, 620, 260) + line(50, 260, 50, 20);
  s += `<text x="25" y="140" ${font} font-size="12" fill="#1f2937" text-anchor="middle" transform="rotate(-90 25 140)">Energy</text>`;
  s += label(335, 280, 'Reaction progress', 'middle', 12);
  // exothermic curve
  s += `<path d="M60 150 L130 150 C190 150 190 50 240 50 C290 50 290 220 340 220 L400 220" fill="none" stroke="#7c3aed" stroke-width="3"/>`;
  s += `<path d="M130 150 C190 150 190 100 240 100 C290 100 290 220 340 220" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="6 4"/>`;
  s += label(80, 142, 'reactants', 'start', 12) + label(345, 240, 'products', 'start', 12);
  s += `<line x1="160" y1="150" x2="160" y2="56" stroke="#dc2626" stroke-width="1.5"/>` + label(154, 100, 'activation', 'end', 11) + label(154, 114, 'energy', 'end', 11);
  s += `<line x1="380" y1="150" x2="380" y2="220" stroke="#2563eb" stroke-width="1.5"/>` + `<line x1="330" y1="150" x2="392" y2="150" stroke="#9ca3af" stroke-dasharray="3 3"/>` + label(386, 180, 'heat released', 'start', 11) + label(386, 194, '(ΔH negative)', 'start', 11);
  s += label(240, 40, 'transition state', 'middle', 11);
  s += label(240, 140, 'with a catalyst', 'middle', 11).replace('#1f2937', '#15803d');
  s += `<rect x="460" y="40" width="165" height="130" rx="10" fill="#f9fafb" stroke="#d1d5db"/>`;
  s += label(542, 62, 'Exothermic:', 'middle', 12) + label(542, 78, 'products lower,', 'middle', 11) + label(542, 92, 'heat given off', 'middle', 11);
  s += label(542, 118, 'Endothermic:', 'middle', 12) + label(542, 134, 'products higher,', 'middle', 11) + label(542, 148, 'heat absorbed', 'middle', 11);
  return `<svg viewBox="0 0 640 290" role="img" aria-label="Energy diagram of an exothermic reaction with activation energy and the effect of a catalyst">${s}</svg>`;
}

function moleMap() {
  let s = arrowDefs('mm2');
  s += box(20, 60, 150, 60, '#fef3c7', ['grams', '(what a scale reads)'], 13);
  s += box(245, 60, 150, 60, '#ede9fe', ['MOLES', '(the bridge)'], 14);
  s += box(470, 60, 150, 60, '#dcfce7', ['particles', '(atoms, molecules)'], 13);
  s += arr('mm2', 172, 80, 243, 80) + arr('mm2', 243, 100, 172, 100);
  s += arr('mm2', 397, 80, 468, 80) + arr('mm2', 468, 100, 397, 100);
  s += label(207, 50, '÷ molar mass', 'middle', 11) + label(207, 132, '× molar mass', 'middle', 11);
  s += label(432, 50, '× 6.022 × 10²³', 'middle', 11) + label(432, 132, '÷ 6.022 × 10²³', 'middle', 11);
  s += box(245, 175, 150, 50, '#ede9fe', ['moles of B'], 13);
  s += arr('mm2', 320, 122, 320, 173) + label(330, 152, 'mole ratio from the balanced equation', 'start', 11);
  s += label(320, 250, 'You can never go grams to grams directly. Always pass through moles.', 'middle', 12);
  return `<svg viewBox="0 0 640 262" role="img" aria-label="Mole road map: grams to moles to particles">${s}</svg>`;
}

function glucoseRing() {
  let s = '';
  const C5 = [250, 80], O = [350, 80], C1 = [420, 130], C2 = [360, 180], C3 = [240, 180], C4 = [180, 130];
  s += `<polygon points="${[C5, O, C1, C2, C3, C4].map((p) => p.join(',')).join(' ')}" fill="#fef9c3" stroke="#374151" stroke-width="2"/>`;
  s += `<line x1="${C3[0]}" y1="${C3[1]}" x2="${C2[0]}" y2="${C2[1]}" stroke="#374151" stroke-width="7"/>`;
  s += `<circle cx="${O[0]}" cy="${O[1]}" r="13" fill="#fca5a5" stroke="#991b1b"/>` + label(O[0], O[1] + 5, 'O', 'middle', 13);
  const sub = ([x, y], up, dn, upLen = 34, dnLen = 34) => `<line x1="${x}" y1="${y - upLen}" x2="${x}" y2="${y + dnLen}" stroke="#374151"/>` + label(x, y - upLen - 5, up, 'middle', 13) + label(x, y + dnLen + 15, dn, 'middle', 13);
  s += sub(C1, 'H', 'OH') + sub(C2, 'H', 'OH', 22) + sub(C3, 'OH', 'H', 22) + sub(C4, 'H', 'OH');
  s += `<line x1="${C5[0]}" y1="${C5[1]}" x2="${C5[0]}" y2="${C5[1] - 40}" stroke="#374151"/>` + label(C5[0], C5[1] - 46, 'CH2OH', 'middle', 13) + label(C5[0] + 34, C5[1] - 46, '(C6)', 'start', 11);
  s += label(C1[0] + 12, C1[1] + 4, 'C1', 'start', 11) + label(C2[0] + 8, C2[1] + 22, 'C2', 'start', 11) + label(C3[0] - 8, C3[1] + 22, 'C3', 'end', 11) + label(C4[0] - 12, C4[1] + 4, 'C4', 'end', 11) + label(C5[0] - 10, C5[1] + 4, 'C5', 'end', 11);
  s += label(470, 196, 'C1 OH down (trans to CH2OH) = alpha', 'start', 11) + label(470, 212, 'C1 OH up (cis to CH2OH) = beta', 'start', 11);
  s += label(470, 236, 'α links: starch, glycogen (digestible)', 'start', 11) + label(470, 252, 'β links: cellulose (fiber, not digestible)', 'start', 11);
  s += label(30, 40, 'α-D-glucose', 'start', 16) + label(30, 60, 'ring (Haworth) form', 'start', 11);
  return `<svg viewBox="0 0 700 262" role="img" aria-label="Ring form of alpha-D-glucose with carbons numbered">${s}</svg>`;
}

function imfFig() {
  let s = '';
  const bars = [['Ionic bond (within NaCl)', 600, '#7c3aed'], ['Covalent bond (within a molecule)', 520, '#a78bfa'], ['Hydrogen bond (H to N, O or F)', 170, '#2563eb'], ['Dipole-dipole', 90, '#16a34a'], ['London dispersion', 40, '#9ca3af']];
  bars.forEach(([n, w, c], i) => {
    const y = 34 + i * 46;
    s += label(20, y - 4, n, 'start', 12);
    s += `<rect x="20" y="${y}" width="${w}" height="20" rx="6" fill="${c}" opacity="0.85"/>`;
  });
  s += `<line x1="15" y1="110" x2="630" y2="110" stroke="#dc2626" stroke-dasharray="6 4"/>` + label(630, 106, 'above: bonds inside a substance · below: attractions between molecules', 'end', 10);
  s += label(320, 270, 'Relative strength (not to scale). Stronger attractions between molecules mean higher melting and boiling points.', 'middle', 11);
  return `<svg viewBox="0 0 640 280" role="img" aria-label="Relative strengths of bonds and intermolecular forces">${s}</svg>`;
}

function phaseChanges() {
  let s = arrowDefs('ph2');
  s += box(250, 20, 140, 50, '#dbeafe', ['Gas'], 15) + box(40, 200, 140, 50, '#e5e7eb', ['Solid'], 15) + box(460, 200, 140, 50, '#bfdbfe', ['Liquid'], 15);
  s += arr('ph2', 180, 215, 458, 215) + arr('ph2', 458, 238, 180, 238);
  s += label(320, 208, 'melting', 'middle', 12) + label(320, 256, 'freezing', 'middle', 12);
  s += arr('ph2', 500, 198, 370, 72) + arr('ph2', 355, 72, 485, 198);
  s += label(470, 120, 'vaporization', 'start', 12) + label(380, 150, 'condensation', 'end', 12).replace(/x="380"/, 'x="410"');
  s += arr('ph2', 120, 198, 255, 72) + arr('ph2', 270, 72, 140, 198);
  s += label(150, 118, 'sublimation', 'end', 12) + label(235, 150, 'deposition', 'start', 12).replace(/x="235"/, 'x="205"');
  s += label(320, 290, 'Arrows going up absorb heat (endothermic); arrows going down release heat (exothermic).', 'middle', 11);
  return `<svg viewBox="0 0 640 300" role="img" aria-label="Changes of state between solid, liquid and gas">${s}</svg>`;
}

function gasLawsFig() {
  const xs = [10, 165, 330, 470], ws = [150, 160, 135, 160];
  const cell = tableCells(xs, ws);
  const rows = [
    ['Law', 'Equation', 'Held constant', 'In the body'],
    ['Boyle', 'P1V1 = P2V2', 'T, n', 'breathing in and out'],
    ['Charles', 'V1/T1 = V2/T2', 'P, n', 'air warms in the lungs'],
    ['Gay-Lussac', 'P1/T1 = P2/T2', 'V, n', 'O2 tank near heat'],
    ['Combined', 'P1V1/T1 = P2V2/T2', 'n', 'all three change'],
    ['Avogadro', 'V1/n1 = V2/n2', 'P, T', 'more air, bigger lungs'],
    ['Ideal gas', 'PV = nRT', 'nothing', 'R = 0.0821 L·atm/mol·K'],
    ['Dalton', 'Ptotal = P1 + P2 + ...', 'T, V', 'PO2 in air and blood'],
    ['Henry', 'gas dissolved ∝ P', 'T', 'decompression sickness'],
  ];
  let s = '';
  rows.forEach((r, i) => r.forEach((t, c) => { s += cell(c, 8 + i * 32, 29, i === 0 ? '#ede9fe' : c === 0 ? '#f5f3ff' : '#fff', t, i === 0); }));
  s += label(320, 312, 'Always use kelvin for T (K = °C + 273).', 'middle', 12);
  return `<svg viewBox="0 0 640 322" role="img" aria-label="Summary table of the gas laws">${s}</svg>`;
}

function triglycerideFig() {
  let s = '';
  s += `<rect x="20" y="30" width="110" height="170" rx="10" fill="#dbeafe" stroke="#2563eb"/>` + label(75, 22, 'glycerol', 'middle', 13);
  [60, 115, 170].forEach((y, i) => {
    s += label(75, y + 4, 'C - O -', 'middle', 13);
    s += `<rect x="135" y="${y - 14}" width="62" height="28" rx="6" fill="#fef3c7" stroke="#b45309"/>` + label(166, y + 4, 'C=O', 'middle', 12);
    // tail
    let d = `M197 ${y} `;
    for (let k = 0; k < 14; k++) {
      const x = 197 + (k + 1) * 26;
      const kink = i === 2 && k === 6;
      d += `L${x} ${y + (k % 2 ? -8 : 8) + (kink ? 0 : 0)} `;
      if (kink) { d += `L${x + 10} ${y + 28} `; }
    }
    s += `<path d="${d}" fill="none" stroke="${i === 2 ? '#16a34a' : '#6b7280'}" stroke-width="3"/>`;
  });
  s += label(450, 90, 'saturated fatty acid (straight, packs tightly)', 'middle', 11);
  s += label(450, 205, 'unsaturated: a cis C=C makes a kink', 'middle', 11);
  s += line(166, 44, 166, 30) + label(166, 16, 'ester bond', 'middle', 13);
  s += label(320, 240, 'A triglyceride = glycerol + 3 fatty acids joined by ester bonds.', 'middle', 12);
  s += label(320, 258, 'Saturated fats are solid at room temperature; unsaturated oils are liquid.', 'middle', 11);
  return `<svg viewBox="0 0 640 270" role="img" aria-label="Triglyceride made of glycerol and three fatty acids">${s}</svg>`;
}

function aminoAcidFig() {
  let s = '';
  s += `<circle cx="200" cy="120" r="22" fill="#d1d5db" stroke="#374151"/>` + label(200, 125, 'C', 'middle', 16);
  s += `<rect x="40" y="98" width="100" height="44" rx="10" fill="#bfdbfe" stroke="#2563eb"/>` + label(90, 126, 'H3N+', 'middle', 16);
  s += `<rect x="262" y="98" width="100" height="44" rx="10" fill="#fecaca" stroke="#dc2626"/>` + label(312, 126, 'COO-', 'middle', 16);
  s += `<rect x="160" y="14" width="80" height="44" rx="10" fill="#bbf7d0" stroke="#16a34a"/>` + label(200, 42, 'R', 'middle', 18);
  s += `<circle cx="200" cy="196" r="15" fill="#f3f4f6" stroke="#374151"/>` + label(200, 201, 'H', 'middle', 13);
  s += line(140, 120, 178, 120) + line(222, 120, 262, 120) + line(200, 58, 200, 98) + line(200, 142, 200, 181);
  s += label(90, 162, 'amino group', 'middle', 13) + label(312, 162, 'carboxyl group', 'middle', 13);
  s += label(250, 42, 'side chain', 'start', 13) + label(250, 58, '(R group)', 'start', 11);
  s += line(178, 112, 120, 76) + label(118, 70, 'alpha carbon', 'end', 13);
  s += label(320, 240, 'At body pH (7.4) both ends are charged: a zwitterion.', 'middle', 12);
  s += label(320, 258, 'The R group is the only part that differs among the 20 amino acids.', 'middle', 11);
  return `<svg viewBox="0 0 640 270" role="img" aria-label="General structure of an amino acid">${s}</svg>`;
}

function proteinLevels() {
  let s = '';
  // primary
  for (let i = 0; i < 6; i++) s += `<circle cx="${40 + i * 22}" cy="90" r="10" fill="${['#fca5a5', '#93c5fd', '#86efac', '#fde68a', '#c4b5fd', '#fdba74'][i]}" stroke="#374151"/>`;
  s += label(95, 140, 'Primary', 'middle', 13) + label(95, 156, 'amino acid order', 'middle', 10) + label(95, 170, '(peptide bonds)', 'middle', 10);
  // secondary helix
  let d = 'M200 60 ';
  for (let k = 0; k < 6; k++) d += `C${215 + k * 14} 40, ${215 + k * 14} 120, ${200 + (k + 1) * 14} 100 `;
  s += `<path d="${d}" fill="none" stroke="#7c3aed" stroke-width="4"/>`;
  s += label(255, 140, 'Secondary', 'middle', 13) + label(255, 156, 'α helix, β sheet', 'middle', 10) + label(255, 170, '(H bonds in backbone)', 'middle', 10);
  // tertiary blob
  s += `<path d="M360 70 C380 30 450 40 440 80 C430 120 470 110 450 130 C420 150 380 140 370 120 C350 100 420 90 400 75" fill="none" stroke="#2563eb" stroke-width="4"/>`;
  s += label(410, 160, 'Tertiary', 'middle', 13) + label(410, 176, '3D fold of one chain', 'middle', 10) + label(410, 190, '(R group interactions)', 'middle', 10);
  // quaternary
  [[520, 70, '#fca5a5'], [570, 70, '#93c5fd'], [520, 115, '#93c5fd'], [570, 115, '#fca5a5']].forEach(([x, y, c]) => { s += `<circle cx="${x}" cy="${y}" r="22" fill="${c}" stroke="#374151"/>`; });
  s += label(545, 160, 'Quaternary', 'middle', 13) + label(545, 176, 'several chains', 'middle', 10) + label(545, 190, '(hemoglobin: 4)', 'middle', 10);
  s += label(320, 222, 'Denaturing (heat, acid, heavy metals, alcohol) destroys levels 2 to 4 but leaves the primary sequence.', 'middle', 11);
  return `<svg viewBox="0 0 640 232" role="img" aria-label="Four levels of protein structure">${s}</svg>`;
}

function enzymeFig() {
  let s = arrowDefs('ez');
  const enz = (x, y, fill = '#c4b5fd') => `<path d="M${x - 60} ${y} q 0 -50 60 -50 q 60 0 60 50 l 0 40 l -40 0 l 0 -25 l -40 0 l 0 25 l -40 0 z" fill="${fill}" stroke="#5b21b6"/>`;
  s += enz(90, 110) + `<rect x="68" y="150" width="44" height="30" rx="4" fill="#fde68a" stroke="#b45309"/>`;
  s += label(90, 205, 'enzyme + substrate', 'middle', 11);
  s += arr('ez', 165, 120, 215, 120);
  s += enz(290, 110) + `<rect x="270" y="125" width="40" height="25" rx="4" fill="#fde68a" stroke="#b45309"/>`;
  s += label(290, 205, 'enzyme-substrate complex', 'middle', 11);
  s += arr('ez', 365, 120, 415, 120);
  s += enz(500, 110) + `<rect x="440" y="160" width="24" height="26" rx="4" fill="#fde68a" stroke="#b45309"/><rect x="540" y="160" width="24" height="26" rx="4" fill="#fde68a" stroke="#b45309"/>`;
  s += label(500, 205, 'enzyme (unchanged) + products', 'middle', 11);
  s += line(290, 140, 360, 40) + label(365, 36, 'active site', 'start', 13);
  s += line(90, 70, 150, 30) + label(155, 28, 'enzyme', 'start', 13);
  s += line(112, 165, 160, 176).replace('x1="112"', 'x1="113"') + label(165, 180, 'substrate', 'start', 13);
  s += label(320, 240, 'The enzyme lowers activation energy and is reused. Heat, pH changes and inhibitors change its shape or block the site.', 'middle', 11);
  return `<svg viewBox="0 0 640 252" role="img" aria-label="Enzyme binding a substrate at the active site and releasing products">${s}</svg>`;
}

function nucleotideFig() {
  let s = '';
  s += `<circle cx="70" cy="80" r="30" fill="#fde68a" stroke="#b45309"/>` + label(70, 85, 'P', 'middle', 16);
  s += `<polygon points="150,55 200,55 215,95 175,120 135,95" fill="#fecaca" stroke="#b91c1c"/>` + label(175, 92, 'sugar', 'middle', 12);
  s += `<rect x="250" y="55" width="80" height="50" rx="8" fill="#bfdbfe" stroke="#1d4ed8"/>` + label(290, 85, 'base', 'middle', 13);
  s += line(100, 80, 140, 80) + line(212, 80, 250, 80);
  s += label(70, 135, 'phosphate', 'middle', 13) + label(175, 145, 'deoxyribose (DNA)', 'middle', 11) + label(175, 160, 'or ribose (RNA)', 'middle', 11) + label(290, 125, 'nitrogenous base', 'middle', 13);
  // ladder
  const pairs = [['A', 'T'], ['G', 'C'], ['T', 'A'], ['C', 'G'], ['A', 'T']];
  pairs.forEach(([a, b], i) => {
    const y = 40 + i * 40;
    s += `<rect x="400" y="${y - 12}" width="20" height="24" fill="#fecaca"/><rect x="600" y="${y - 12}" width="20" height="24" fill="#fecaca"/>`;
    s += `<rect x="422" y="${y - 10}" width="80" height="20" fill="#bfdbfe" stroke="#1d4ed8"/>` + label(462, y + 5, a, 'middle', 13);
    s += `<rect x="518" y="${y - 10}" width="80" height="20" fill="#bbf7d0" stroke="#15803d"/>` + label(558, y + 5, b, 'middle', 13);
    s += `<line x1="502" y1="${y}" x2="518" y2="${y}" stroke="#2563eb" stroke-dasharray="2 2" stroke-width="2"/>`;
  });
  s += label(510, 245, 'A pairs with T (2 H bonds), G with C (3 H bonds)', 'middle', 11);
  s += label(510, 262, 'sugar-phosphate backbone on the outside', 'middle', 11);
  s += label(180, 210, 'One nucleotide =', 'middle', 13) + label(180, 228, 'phosphate + sugar + base', 'middle', 12);
  return `<svg viewBox="0 0 640 272" role="img" aria-label="A nucleotide and DNA base pairing">${s}</svg>`;
}

function atpFig() {
  let s = arrowDefs('atp');
  s += `<rect x="20" y="60" width="90" height="50" rx="8" fill="#bfdbfe" stroke="#1d4ed8"/>` + label(65, 90, 'adenine', 'middle', 13);
  s += `<polygon points="135,60 185,60 200,95 160,118 120,95" fill="#fecaca" stroke="#b91c1c"/>` + label(160, 92, 'ribose', 'middle', 12);
  [0, 1, 2].forEach((i) => { s += `<circle cx="${250 + i * 60}" cy="85" r="24" fill="#fde68a" stroke="#b45309"/>` + label(250 + i * 60, 90, 'P', 'middle', 15); });
  s += line(110, 85, 122, 85) + line(198, 85, 226, 85) + line(274, 85, 286, 85) + line(334, 85, 346, 85);
  s += `<path d="M340 60 l 6 -10 l -6 -6 l 8 -8" fill="none" stroke="#dc2626" stroke-width="3"/>` + label(360, 30, 'high-energy bond', 'start', 12);
  s += label(220, 150, 'ATP (adenosine triphosphate)', 'middle', 14);
  s += box(450, 50, 170, 60, '#dcfce7', ['ATP + H2O', '→ ADP + Pi + energy'], 12);
  s += label(535, 135, 'about 7.3 kcal/mol released', 'middle', 11);
  s += label(320, 190, 'Catabolism (breaking food down) recharges ADP to ATP. Anabolism, muscle work and', 'middle', 11);
  s += label(320, 206, 'pumps like Na+/K+ ATPase spend it. You recycle about your body weight in ATP each day.', 'middle', 11);
  return `<svg viewBox="0 0 640 216" role="img" aria-label="Structure of ATP and its hydrolysis to ADP">${s}</svg>`;
}

function osmosisFig() {
  let s = '';
  s += `<path d="M60 40 v170 h520 v-170" fill="#eff6ff" stroke="#374151" stroke-width="2"/>`;
  s += `<line x1="320" y1="40" x2="320" y2="210" stroke="#7c3aed" stroke-width="3" stroke-dasharray="8 5"/>`;
  s += `<rect x="62" y="110" width="256" height="98" fill="#bfdbfe"/><rect x="322" y="80" width="256" height="128" fill="#bfdbfe"/>`;
  [[110, 150], [200, 180], [380, 120], [430, 170], [500, 140], [540, 190], [400, 190], [470, 105]].forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="9" fill="#f59e0b" stroke="#b45309"/>`; });
  s += `<defs><marker id="os" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#2563eb"/></marker></defs>`;
  s += `<line x1="250" y1="160" x2="390" y2="160" stroke="#2563eb" stroke-width="3" marker-end="url(#os)"/>`;
  s += label(190, 30, 'dilute side (less solute)', 'middle', 12) + label(450, 30, 'concentrated side (more solute)', 'middle', 12);
  s += label(320, 232, 'semipermeable membrane: water passes, solute does not', 'middle', 12);
  s += label(320, 250, 'Water moves toward the higher solute concentration. Osmotic pressure is the push needed to stop it.', 'middle', 11);
  return `<svg viewBox="0 0 640 260" role="img" aria-label="Osmosis across a semipermeable membrane">${s}</svg>`;
}

function dialysisFig() {
  let s = '';
  s += `<rect x="40" y="40" width="560" height="60" rx="30" fill="#fee2e2" stroke="#b91c1c"/>` + label(320, 30, 'blood side', 'middle', 12);
  s += `<rect x="40" y="130" width="560" height="60" rx="30" fill="#e0f2fe" stroke="#0369a1"/>` + label(320, 214, 'dialysate side (fresh fluid flowing the other way)', 'middle', 12);
  s += `<line x1="40" y1="115" x2="600" y2="115" stroke="#7c3aed" stroke-width="3" stroke-dasharray="8 5"/>` + label(612, 119, 'membrane', 'start', 11);
  const items = [[100, 'urea', '#f59e0b', true], [200, 'K+', '#16a34a', true], [300, 'creatinine', '#f59e0b', true], [420, 'protein', '#6b7280', false], [520, 'blood cells', '#dc2626', false]];
  items.forEach(([x, t, c, moves]) => {
    s += `<circle cx="${x}" cy="70" r="${moves ? 8 : 16}" fill="${c}"/>` + label(x, moves ? 92 : 96, t, 'middle', 10);
    if (moves) s += `<line x1="${x}" y1="100" x2="${x}" y2="150" stroke="#374151" stroke-width="2" marker-end="url(#dl)"/>`;
  });
  s = `<defs><marker id="dl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#374151"/></marker></defs>` + s;
  s += label(320, 240, 'Small waste molecules diffuse down their gradient into the dialysate; big proteins and cells stay in the blood.', 'middle', 11);
  return `<svg viewBox="0 0 700 250" role="img" aria-label="Hemodialysis: small solutes cross the membrane, proteins and cells do not">${s}</svg>`;
}

export const FIGURES = {
  matterTree: { svg: matterTree(), caption: 'Classifying matter: pure substances (elements, compounds) and mixtures (homogeneous, heterogeneous). Original diagram.' },
  phaseChanges: { svg: phaseChanges(), caption: 'The six changes of state between solid, liquid and gas. Original diagram.' },
  atom: { svg: atomFig(), caption: 'A simple model of an atom: protons and neutrons in the nucleus, electrons in energy levels. Original diagram.' },
  periodicRegions: { svg: periodicRegions(), caption: 'The periodic table by family. Groups are columns; periods are rows. Original diagram.' },
  decay: { svg: decayCurve(), caption: 'Radioactive decay: half of the radioactive atoms are left after each half-life. Original diagram.' },
  radiation: { svg: radiationFig(), caption: 'Alpha, beta and gamma radiation and the shielding that stops each. Original diagram.' },
  vsepr: { svg: vseprFig(), caption: 'Common molecular shapes predicted by VSEPR. Lone pairs take up room and squeeze bond angles. Original diagram.' },
  water: { svg: waterPolarity(), caption: 'Water is polar (partial charges) and forms hydrogen bonds with other water molecules. Original diagram.' },
  moleMap: { svg: moleMap(), caption: 'The mole road map: moles connect grams, particles and other substances in a reaction. Original diagram.' },
  functionalGroups: { svg: functionalGroups(), caption: 'Common functional groups in organic and biological molecules. Original diagram.' },
  isomers: { svg: isomerFig(), caption: 'Enantiomers: mirror-image molecules built around a chiral carbon. Original diagram.' },
  energy: { svg: energyDiagram(), caption: 'Energy diagram of an exothermic reaction. A catalyst (dashed) lowers the activation energy but not the overall energy change. Original diagram.' },
  glucoseRing: { svg: glucoseRing(), caption: 'Alpha-D-glucose in its ring form, carbons numbered. Original, simplified diagram.' },
  bloodTypes: { svg: bloodTypes(), caption: 'ABO blood types: the antigens on red cells are oligosaccharides; plasma carries antibodies against the ones you lack. Original diagram.' },
  imf: { svg: imfFig(), caption: 'Relative strength of bonds and attractive forces between molecules. Original diagram.' },
  gasLaws: { svg: gasLawsFig(), caption: 'The gas laws at a glance. Original diagram.' },
  triglyceride: { svg: triglycerideFig(), caption: 'A triglyceride: glycerol joined to three fatty acids by ester bonds. Original diagram.' },
  membrane: { svg: membrane(), caption: 'The cell membrane (fluid mosaic model): a phospholipid bilayer with proteins, cholesterol and sugar chains. Original diagram.' },
  osmosis: { svg: osmosisFig(), caption: 'Osmosis: water crosses a semipermeable membrane toward the side with more solute. Original diagram.' },
  tonicity: { svg: tonicity(), caption: 'Red blood cells in hypertonic, isotonic and hypotonic solutions. Arrows show net water movement. Original diagram.' },
  dialysis: { svg: dialysisFig(), caption: 'Dialysis: small solutes cross the membrane; proteins and cells stay behind. Original diagram.' },
  phScale: { svg: phScale(), caption: 'The pH scale, the narrow normal range of blood pH, and the bicarbonate buffer that links lungs and kidneys. Original diagram.' },
  aminoAcid: { svg: aminoAcidFig(), caption: 'The general structure of an amino acid, shown as the zwitterion found at body pH. Original diagram.' },
  proteinLevels: { svg: proteinLevels(), caption: 'The four levels of protein structure. Original diagram.' },
  enzyme: { svg: enzymeFig(), caption: 'An enzyme binds its substrate at the active site, converts it, and is released unchanged. Original diagram.' },
  nucleotide: { svg: nucleotideFig(), caption: 'A nucleotide (phosphate, sugar, base) and complementary base pairing in DNA. Original diagram.' },
  dogma: { svg: dogma(), caption: 'DNA is copied (replication), transcribed into mRNA, and translated into protein. Original diagram.' },
  atp: { svg: atpFig(), caption: 'ATP and the energy released when its last phosphate is removed. Original diagram.' },
  metabolismMap: { svg: metabolismMap(), caption: 'How carbohydrates, fats and proteins feed into cellular respiration. Original diagram.' },
};
