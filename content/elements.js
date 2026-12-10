// The 118 elements: atomic number, symbol, name, standard atomic mass (g/mol, rounded the way
// intro textbooks print them; values in parentheses are the mass number of the longest-lived
// isotope of an element with no stable isotopes). Group, period and category are computed.
// `NOTES` adds a short "why a nurse cares" line for elements that show up in health care.

const RAW = `1 H Hydrogen 1.008|2 He Helium 4.003|3 Li Lithium 6.94|4 Be Beryllium 9.012|5 B Boron 10.81|6 C Carbon 12.01|7 N Nitrogen 14.01|8 O Oxygen 16.00|9 F Fluorine 19.00|10 Ne Neon 20.18|11 Na Sodium 22.99|12 Mg Magnesium 24.31|13 Al Aluminum 26.98|14 Si Silicon 28.09|15 P Phosphorus 30.97|16 S Sulfur 32.06|17 Cl Chlorine 35.45|18 Ar Argon 39.95|19 K Potassium 39.10|20 Ca Calcium 40.08|21 Sc Scandium 44.96|22 Ti Titanium 47.87|23 V Vanadium 50.94|24 Cr Chromium 52.00|25 Mn Manganese 54.94|26 Fe Iron 55.85|27 Co Cobalt 58.93|28 Ni Nickel 58.69|29 Cu Copper 63.55|30 Zn Zinc 65.38|31 Ga Gallium 69.72|32 Ge Germanium 72.63|33 As Arsenic 74.92|34 Se Selenium 78.97|35 Br Bromine 79.90|36 Kr Krypton 83.80|37 Rb Rubidium 85.47|38 Sr Strontium 87.62|39 Y Yttrium 88.91|40 Zr Zirconium 91.22|41 Nb Niobium 92.91|42 Mo Molybdenum 95.95|43 Tc Technetium (98)|44 Ru Ruthenium 101.07|45 Rh Rhodium 102.91|46 Pd Palladium 106.42|47 Ag Silver 107.87|48 Cd Cadmium 112.41|49 In Indium 114.82|50 Sn Tin 118.71|51 Sb Antimony 121.76|52 Te Tellurium 127.60|53 I Iodine 126.90|54 Xe Xenon 131.29|55 Cs Cesium 132.91|56 Ba Barium 137.33|57 La Lanthanum 138.91|58 Ce Cerium 140.12|59 Pr Praseodymium 140.91|60 Nd Neodymium 144.24|61 Pm Promethium (145)|62 Sm Samarium 150.36|63 Eu Europium 151.96|64 Gd Gadolinium 157.25|65 Tb Terbium 158.93|66 Dy Dysprosium 162.50|67 Ho Holmium 164.93|68 Er Erbium 167.26|69 Tm Thulium 168.93|70 Yb Ytterbium 173.05|71 Lu Lutetium 174.97|72 Hf Hafnium 178.49|73 Ta Tantalum 180.95|74 W Tungsten 183.84|75 Re Rhenium 186.21|76 Os Osmium 190.23|77 Ir Iridium 192.22|78 Pt Platinum 195.08|79 Au Gold 196.97|80 Hg Mercury 200.59|81 Tl Thallium 204.38|82 Pb Lead 207.2|83 Bi Bismuth 208.98|84 Po Polonium (209)|85 At Astatine (210)|86 Rn Radon (222)|87 Fr Francium (223)|88 Ra Radium (226)|89 Ac Actinium (227)|90 Th Thorium 232.04|91 Pa Protactinium 231.04|92 U Uranium 238.03|93 Np Neptunium (237)|94 Pu Plutonium (244)|95 Am Americium (243)|96 Cm Curium (247)|97 Bk Berkelium (247)|98 Cf Californium (251)|99 Es Einsteinium (252)|100 Fm Fermium (257)|101 Md Mendelevium (258)|102 No Nobelium (259)|103 Lr Lawrencium (266)|104 Rf Rutherfordium (267)|105 Db Dubnium (268)|106 Sg Seaborgium (269)|107 Bh Bohrium (270)|108 Hs Hassium (269)|109 Mt Meitnerium (278)|110 Ds Darmstadtium (281)|111 Rg Roentgenium (282)|112 Cn Copernicium (285)|113 Nh Nihonium (286)|114 Fl Flerovium (289)|115 Mc Moscovium (290)|116 Lv Livermorium (293)|117 Ts Tennessine (294)|118 Og Oganesson (294)`;

const NOBLE = [2, 10, 18, 36, 54, 86, 118];
function period(z) { return NOBLE.findIndex((n) => z <= n) + 1; }
function group(z) {
  const p = period(z), start = p === 1 ? 1 : NOBLE[p - 2] + 1, i = z - start; // i = position in the period, from 0
  if (p === 1) return z === 1 ? 1 : 18;
  if (p <= 3) return i < 2 ? i + 1 : i + 11;
  if (p <= 5) return i + 1;
  // periods 6 and 7 include 14 f-block elements (lanthanides/actinides); they get group 3 here
  if (i < 2) return i + 1;
  if (i < 17) return 3;
  return i - 13;
}
function category(z, g) {
  if (z >= 57 && z <= 71) return 'lanthanide';
  if (z >= 89 && z <= 103) return 'actinide';
  if (g === 18) return 'noble';
  if (z === 1) return 'nonmetal';
  if (g === 1) return 'alkali';
  if (g === 2) return 'alkaline';
  if (g >= 3 && g <= 12) return 'transition';
  if (g === 17 && z <= 85) return 'halogen';
  if ([5, 14, 32, 33, 51, 52].includes(z)) return 'metalloid';
  if ([6, 7, 8, 15, 16, 34].includes(z)) return 'nonmetal';
  return 'post'; // other (post-transition) metals, plus the newest superheavy elements
}

export const CATEGORY_NAMES = {
  alkali: 'Alkali metal', alkaline: 'Alkaline earth metal', transition: 'Transition metal', post: 'Other metal',
  metalloid: 'Metalloid', nonmetal: 'Nonmetal', halogen: 'Halogen', noble: 'Noble gas', lanthanide: 'Lanthanide', actinide: 'Actinide',
};

export const ELEMENTS = RAW.split('|').map((row) => {
  const [z, symbol, name, m] = row.trim().split(' ');
  const Z = Number(z), g = group(Z);
  return { z: Z, symbol, name, mass: Number(m.replace(/[()]/g, '')), massText: m, stable: !m.startsWith('('), group: g, period: period(Z), category: category(Z, g) };
});
export const BY_SYMBOL = Object.fromEntries(ELEMENTS.map((e) => [e.symbol, e]));

// Electron configuration by the Aufbau order, with the common exceptions corrected.
const ORDER = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s', '4f', '5d', '6p', '7s', '5f', '6d', '7p'];
const CAP = { s: 2, p: 6, d: 10, f: 14 };
const EXCEPTIONS = { 24: '[Ar] 4s1 3d5', 29: '[Ar] 4s1 3d10', 42: '[Kr] 5s1 4d5', 47: '[Kr] 5s1 4d10', 46: '[Kr] 4d10', 79: '[Xe] 6s1 4f14 5d10', 78: '[Xe] 6s1 4f14 5d9' };
export function electronConfig(z, short = true) {
  if (short && EXCEPTIONS[z]) return EXCEPTIONS[z];
  let left = z; const parts = [];
  for (const o of ORDER) { if (!left) break; const n = Math.min(CAP[o.slice(-1)], left); parts.push(`${o}${n}`); left -= n; }
  if (!short) return parts.join(' ');
  const core = [...NOBLE].reverse().find((n) => n < z);
  if (!core) return parts.join(' ');
  const coreSym = ELEMENTS[core - 1].symbol;
  let skip = core; const rest = [];
  for (const p of parts) { const n = Number(p.match(/[spdf](\d+)$/)[1]); if (skip > 0) { skip -= n; continue; } rest.push(p); }
  return `[${coreSym}] ${rest.join(' ')}`;
}
export function valenceElectrons(e) {
  if (e.group === 18) return e.z === 2 ? 2 : 8;
  if (e.group <= 2) return e.group;
  if (e.group >= 13) return e.group - 10;
  return null; // transition metals: not a single simple number in intro chemistry
}

export const NOTES = {
  H: 'H+ concentration is what pH measures. Blood pH 7.35 to 7.45 means very little free H+.',
  He: 'Heliox (helium plus oxygen) is lighter than air, so it flows past narrowed airways more easily.',
  Li: 'Lithium carbonate treats bipolar disorder. Narrow therapeutic range (about 0.6 to 1.2 mEq/L); dehydration and low sodium raise levels toward toxicity.',
  C: 'The backbone of every biomolecule. Carbon monoxide (CO) binds hemoglobin about 200 times more tightly than O2.',
  N: 'In every amino acid and DNA base. Nitrogen waste leaves as urea (BUN). Nitroglycerin and nitroprusside release nitric oxide (NO), which relaxes blood vessels.',
  O: 'Final electron acceptor in the electron transport chain. Oxygen is a drug: it has an order, a dose and toxicity.',
  F: 'Fluoride strengthens tooth enamel. Fluorine atoms in many drugs (for example fluoxetine) slow how fast the liver breaks them down.',
  Na: 'Main cation outside cells. Normal serum sodium is about 135 to 145 mEq/L. Water follows sodium.',
  Mg: 'Magnesium sulfate prevents seizures in preeclampsia. Watch for loss of deep tendon reflexes and slow breathing as signs of toxicity.',
  Al: 'In some antacids (aluminum hydroxide). Can cause constipation and binds phosphate in the gut.',
  P: 'In ATP, DNA, phospholipids and bone. Normal serum phosphate is about 2.5 to 4.5 mg/dL; it rises in kidney failure.',
  S: 'Disulfide bridges (S-S) hold protein shapes together, as in insulin and hair keratin.',
  Cl: 'Main anion outside cells (about 98 to 106 mEq/L). Stomach acid is HCl. 0.9% NaCl is normal saline.',
  K: 'Main cation inside cells. Normal serum potassium is about 3.5 to 5.0 mEq/L. Too high or too low can stop the heart. Never give IV push.',
  Ca: 'Bones, muscle contraction, clotting and heartbeat. Normal total serum calcium is about 8.5 to 10.5 mg/dL. Calcium gluconate protects the heart in hyperkalemia.',
  Cr: 'A trace element involved in glucose metabolism.',
  Mn: 'Trace element needed by some enzymes; it can build up in people with liver failure on long-term IV nutrition.',
  Fe: 'Center of heme in hemoglobin; carries O2. Iron deficiency is the most common cause of anemia. Iron overdose is dangerous for children.',
  Co: 'Center of vitamin B12 (cobalamin).',
  Cu: 'Needed by enzymes of the electron transport chain. Builds up in Wilson disease.',
  Zn: 'Needed by hundreds of enzymes; supports wound healing and immunity.',
  Se: 'Part of glutathione peroxidase, an antioxidant enzyme.',
  Br: 'Ipratropium bromide is an inhaled bronchodilator; the bromide is just the counter-ion.',
  Tc: 'Technetium-99m is the most used medical isotope: gamma camera scans of bone, heart and more. Half-life about 6 hours.',
  Ag: 'Silver sulfadiazine cream and silver dressings fight infection in burns and wounds.',
  I: 'Needed to make thyroid hormone (T3, T4). Iodine-131 treats hyperthyroidism and thyroid cancer. Povidone-iodine is an antiseptic.',
  Xe: 'Xenon-133 gas is used in some lung ventilation scans.',
  Cs: 'Cesium-137 has been used in radiation therapy devices.',
  Ba: 'Barium sulfate is the contrast in barium swallows and enemas. It is so insoluble that the toxic Ba2+ ion is not absorbed.',
  Gd: 'Gadolinium compounds are MRI contrast agents. Check kidney function first.',
  Pt: 'Cisplatin and carboplatin are platinum chemotherapy drugs that cross-link DNA.',
  Au: 'Gold compounds were once used for rheumatoid arthritis.',
  Hg: 'Toxic heavy metal. Older thermometers and blood pressure cuffs used mercury, which is why pressure is still measured in mmHg.',
  Tl: 'Thallium-201 was used for heart perfusion scans.',
  Pb: 'Lead poisoning harms children\'s brains and blocks heme synthesis. Screening blood lead levels in children is routine.',
  Bi: 'Bismuth subsalicylate (Pepto-Bismol) can turn the tongue and stools black, which is harmless but can be mistaken for GI bleeding.',
  Rn: 'Radioactive gas from soil that can collect in basements; a leading cause of lung cancer in nonsmokers.',
  Ra: 'Radium-223 treats prostate cancer that has spread to bone, because it behaves like calcium.',
  U: 'Uranium-235 fuels nuclear power plants by fission.',
  Co60: '',
};
delete NOTES.Co60;

// Parse a formula such as "C6H12O6", "Ca(OH)2", "CuSO4·5H2O" or "Mg3(PO4)2" into atom counts.
export function parseFormula(text) {
  const src = String(text).replace(/\s+/g, '').replace(/[·•*]/g, '.').replace(/[₀-₉]/g, (c) => String(c.charCodeAt(0) - 8320));
  if (!src) throw new Error('Type a formula, like C6H12O6.');
  const parts = src.split('.');
  const total = {};
  for (const part of parts) {
    const m = part.match(/^(\d*)(.*)$/);
    const mult = m[1] ? Number(m[1]) : 1;
    const counts = parseGroup(m[2]);
    for (const [k, v] of Object.entries(counts)) total[k] = (total[k] || 0) + v * mult;
  }
  return total;
}
function parseGroup(s) {
  const stack = [{}];
  let i = 0;
  const num = () => { let d = ''; while (i < s.length && /\d/.test(s[i])) d += s[i++]; return d ? Number(d) : 1; };
  while (i < s.length) {
    const c = s[i];
    if (c === '(' || c === '[') { stack.push({}); i++; }
    else if (c === ')' || c === ']') {
      i++;
      if (stack.length < 2) throw new Error('Brackets do not match.');
      const g = stack.pop(), n = num(), top = stack[stack.length - 1];
      for (const [k, v] of Object.entries(g)) top[k] = (top[k] || 0) + v * n;
    } else if (/[A-Z]/.test(c)) {
      let sym = c; i++;
      while (i < s.length && /[a-z]/.test(s[i])) sym += s[i++];
      if (!BY_SYMBOL[sym]) throw new Error(`"${sym}" is not an element symbol. Check capital letters: Co is cobalt, CO is carbon monoxide.`);
      const n = num(), top = stack[stack.length - 1];
      top[sym] = (top[sym] || 0) + n;
    } else throw new Error(`Unexpected "${c}". Use element symbols, numbers and brackets.`);
  }
  if (stack.length !== 1) throw new Error('Brackets do not match.');
  return stack[0];
}
export function molarMass(text) {
  const counts = parseFormula(text);
  const rows = Object.entries(counts).map(([sym, n]) => ({ sym, n, mass: BY_SYMBOL[sym].mass, sub: n * BY_SYMBOL[sym].mass }));
  return { counts, rows, total: rows.reduce((t, r) => t + r.sub, 0) };
}
