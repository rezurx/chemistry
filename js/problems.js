// Math practice: every generator makes a fresh problem with new numbers, the answer, and a
// worked solution she can compare with her handwritten work. Her tests need all work shown,
// so the steps are written the way you would write them on paper (dimensional analysis).
//
// make() returns { q (HTML), answer (number), unit, steps [HTML], tol (relative, default 2%) }.
// `unit` and `lesson` say where the topic is taught.

import { molarMass, BY_SYMBOL } from '../content/elements.js';

const rand = (a, b) => a + Math.random() * (b - a);
const randInt = (a, b) => Math.floor(rand(a, b + 1));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
// Round to the step's own decimal places so 0.1 * 3 shows as 0.3, not 0.30000000000000004.
const placesOf = (s) => { const t = String(s).split('e-'); return t.length > 1 ? Number(t[1]) : (t[0].split('.')[1] || '').length; };
const step = (a, b, s) => Number((Math.round(rand(a, b) / s) * s).toFixed(placesOf(s)));

// Format with n significant figures, without scientific notation for everyday sizes.
export function sig(x, n = 3) {
  if (!isFinite(x)) return String(x);
  if (x === 0) return '0';
  const a = Math.abs(x);
  if (a >= 1e6 || a < 1e-3) return sci(x, n);
  const r = Number(x.toPrecision(n));
  const digits = Math.max(0, n - 1 - Math.floor(Math.log10(Math.abs(r))));
  return r.toFixed(Math.min(digits, 10));
}
export function sci(x, n = 3) {
  const [m, e] = x.toExponential(n - 1).split('e');
  return `${m} × 10<sup>${Number(e)}</sup>`;
}
const f = (x, n = 3) => sig(x, n);
const frac = (top, bottom) => `<span class="formula">(${top} / ${bottom})</span>`;
const sub = (s) => s.replace(/(\d+)/g, '<sub>$1</sub>');

// ---------------- Compounds used in mole problems ----------------
const COMPOUNDS = [
  ['H2O', 'water'], ['NaCl', 'sodium chloride'], ['C6H12O6', 'glucose'], ['CO2', 'carbon dioxide'], ['NaHCO3', 'sodium bicarbonate'],
  ['CaCO3', 'calcium carbonate'], ['KCl', 'potassium chloride'], ['MgSO4', 'magnesium sulfate'], ['C2H5OH', 'ethanol'],
  ['C9H8O4', 'aspirin'], ['C8H9NO2', 'acetaminophen'], ['NH3', 'ammonia'], ['CH4N2O', 'urea'], ['C12H22O11', 'sucrose'],
  ['Ca(OH)2', 'calcium hydroxide'], ['Fe2O3', 'iron(III) oxide'], ['C3H8', 'propane'], ['H2SO4', 'sulfuric acid'], ['Mg(OH)2', 'magnesium hydroxide'],
  ['C3H6O3', 'lactic acid'], ['NaOH', 'sodium hydroxide'], ['CaCl2', 'calcium chloride'], ['Li2CO3', 'lithium carbonate'],
  ['Al(OH)3', 'aluminum hydroxide'], ['MgO', 'magnesium oxide'], ['KI', 'potassium iodide'], ['Na2CO3', 'sodium carbonate'],
  ['CaSO4', 'calcium sulfate'], ['NaF', 'sodium fluoride'], ['NH4Cl', 'ammonium chloride'], ['C3H8O3', 'glycerol'],
  ['C6H8O6', 'ascorbic acid (vitamin C)'], ['C8H10N4O2', 'caffeine'], ['C13H18O2', 'ibuprofen'], ['N2O', 'nitrous oxide'],
  ['H2O2', 'hydrogen peroxide'], ['Na3PO4', 'sodium phosphate'], ['FeSO4', 'iron(II) sulfate'], ['ZnO', 'zinc oxide'],
  ['KMnO4', 'potassium permanganate'],
];
const mm = (formula) => molarMass(formula).total;
function mmSteps(formula) {
  const { rows, total } = molarMass(formula);
  return `Molar mass of ${sub(formula)}: ${rows.map((r) => `${r.n} × ${BY_SYMBOL[r.sym].mass} (${r.sym})`).join(' + ')} = <b>${total.toFixed(2)} g/mol</b>`;
}

// Balanced reactions for stoichiometry: [reactants, products] as [coef, formula, name].
const REACTIONS = [
  { eq: '2 H<sub>2</sub> + O<sub>2</sub> → 2 H<sub>2</sub>O', sp: [[2, 'H2', 'hydrogen'], [1, 'O2', 'oxygen'], [2, 'H2O', 'water']], r: [0, 1], p: [2] },
  { eq: 'C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub> → 6 CO<sub>2</sub> + 6 H<sub>2</sub>O', sp: [[1, 'C6H12O6', 'glucose'], [6, 'O2', 'oxygen'], [6, 'CO2', 'carbon dioxide'], [6, 'H2O', 'water']], r: [0, 1], p: [2, 3] },
  { eq: 'N<sub>2</sub> + 3 H<sub>2</sub> → 2 NH<sub>3</sub>', sp: [[1, 'N2', 'nitrogen'], [3, 'H2', 'hydrogen'], [2, 'NH3', 'ammonia']], r: [0, 1], p: [2] },
  { eq: 'CH<sub>4</sub> + 2 O<sub>2</sub> → CO<sub>2</sub> + 2 H<sub>2</sub>O', sp: [[1, 'CH4', 'methane'], [2, 'O2', 'oxygen'], [1, 'CO2', 'carbon dioxide'], [2, 'H2O', 'water']], r: [0, 1], p: [2, 3] },
  { eq: '2 Na + Cl<sub>2</sub> → 2 NaCl', sp: [[2, 'Na', 'sodium'], [1, 'Cl2', 'chlorine'], [2, 'NaCl', 'sodium chloride']], r: [0, 1], p: [2] },
  { eq: 'C<sub>3</sub>H<sub>8</sub> + 5 O<sub>2</sub> → 3 CO<sub>2</sub> + 4 H<sub>2</sub>O', sp: [[1, 'C3H8', 'propane'], [5, 'O2', 'oxygen'], [3, 'CO2', 'carbon dioxide'], [4, 'H2O', 'water']], r: [0, 1], p: [2, 3] },
  { eq: '2 Mg + O<sub>2</sub> → 2 MgO', sp: [[2, 'Mg', 'magnesium'], [1, 'O2', 'oxygen'], [2, 'MgO', 'magnesium oxide']], r: [0, 1], p: [2] },
  { eq: 'CaCO<sub>3</sub> + 2 HCl → CaCl<sub>2</sub> + H<sub>2</sub>O + CO<sub>2</sub>', sp: [[1, 'CaCO3', 'calcium carbonate (antacid)'], [2, 'HCl', 'hydrochloric acid (stomach acid)'], [1, 'CaCl2', 'calcium chloride'], [1, 'H2O', 'water'], [1, 'CO2', 'carbon dioxide']], r: [0, 1], p: [2, 3, 4] },
  { eq: '2 H<sub>2</sub>O<sub>2</sub> → 2 H<sub>2</sub>O + O<sub>2</sub>', sp: [[2, 'H2O2', 'hydrogen peroxide'], [2, 'H2O', 'water'], [1, 'O2', 'oxygen']], r: [0], p: [1, 2] },
];

// A fresh number for the sig-fig counter, with the rule that decides it.
const digits = (k) => Array.from({ length: k }, (_, i) => (i === 0 || i === k - 1 ? randInt(1, 9) : randInt(0, 9))).join('');
function sigFigCase() {
  const kind = pick(['lead', 'captive', 'trailDec', 'wholeTrail', 'wholePoint', 'sci', 'plain']);
  if (kind === 'lead') { const d = digits(randInt(1, 3)), z = randInt(1, 3), t = Math.random() < 0.5 ? '0' : ''; return [`0.${'0'.repeat(z)}${d}${t}`, d.length + t.length, `Leading zeros never count. Count ${d}${t ? ' and the trailing zero after the decimal point' : ''}: ${d.length + t.length}.`]; }
  if (kind === 'captive') { const a = randInt(1, 9), z = randInt(1, 3), b = digits(randInt(1, 2)); const num = `${a}${'0'.repeat(z)}${b}`; return [num, num.length, 'Zeros between nonzero digits (captive zeros) always count.']; }
  if (kind === 'trailDec') { const d = digits(randInt(1, 3)), z = randInt(1, 3); const num = d.length > 1 ? `${d[0]}.${d.slice(1)}${'0'.repeat(z)}` : `${d}.${'0'.repeat(z)}`; return [num, d.length + z, 'Trailing zeros after a decimal point count: they show how precise the measurement was.']; }
  if (kind === 'wholeTrail') { const d = digits(randInt(1, 3)), z = randInt(1, 3); return [`${d}${'0'.repeat(z)}`, d.length, 'Trailing zeros in a whole number with no decimal point are ambiguous and are usually NOT counted.']; }
  if (kind === 'wholePoint') { const d = digits(randInt(1, 2)), z = randInt(1, 3); return [`${d}${'0'.repeat(z)}.`, d.length + z, 'The decimal point at the end makes the trailing zeros count.']; }
  if (kind === 'sci') { const d = digits(randInt(1, 4)), e = randInt(-9, 23) || 4; const m = d.length > 1 ? `${d[0]}.${d.slice(1)}` : d; return [`${m} × 10<sup>${e}</sup>`, d.length, `In scientific notation, count only the digits in the first number: ${m} has ${d.length}.`]; }
  const d = digits(randInt(2, 5)), cut = randInt(1, d.length - 1); const num = `${d.slice(0, cut)}.${d.slice(cut)}`;
  return [num, d.length, `Every digit here is nonzero or captive, so all ${d.length} count.`];
}

// ---------------- Generators ----------------
export const GENERATORS = {
  // ===== Unit 1: measurement =====
  'metric': {
    title: 'Metric conversions', unit: 'measurement', lesson: 'units',
    make() {
      const sets = [
        ['g', 'mg', 1000], ['mg', 'g', 0.001], ['mg', 'mcg', 1000], ['mcg', 'mg', 0.001], ['L', 'mL', 1000], ['mL', 'L', 0.001],
        ['kg', 'g', 1000], ['g', 'kg', 0.001], ['cm', 'mm', 10], ['m', 'cm', 100], ['dL', 'mL', 100], ['mL', 'dL', 0.01],
      ];
      const [from, to, k] = pick(sets);
      const v = pick([step(0.05, 5, 0.05), step(1, 900, 1), step(0.1, 50, 0.1)]);
      const ans = v * k;
      const big = k > 1;
      return {
        q: `Convert <b>${f(v, 4)} ${from}</b> to ${to}.`,
        answer: ans, unit: to,
        steps: [
          `1 ${big ? from : to} = ${big ? k : 1 / k} ${big ? to : from}. So the conversion factor is ${big ? frac(`${k} ${to}`, `1 ${from}`) : frac(`1 ${to}`, `${1 / k} ${from}`)}.`,
          `Set it up so ${from} cancels: ${f(v, 4)} ${from} × ${big ? frac(`${k} ${to}`, `1 ${from}`) : frac(`1 ${to}`, `${1 / k} ${from}`)} = <b>${f(ans, 4)} ${to}</b>.`,
          `Check: going to a ${big ? 'smaller unit, the number should get bigger' : 'bigger unit, the number should get smaller'}. It did.`,
        ],
      };
    },
  },
  'sig-figs': {
    title: 'Counting significant figures', unit: 'measurement', lesson: 'units', tol: 0,
    make() {
      const [num, n, why] = sigFigCase();
      return { q: `How many significant figures are in <b>${num}</b>?`, answer: n, unit: 'sig figs', steps: [why, `Answer: <b>${n}</b>.`, 'Rules: nonzero digits count; captive zeros count; leading zeros never count; trailing zeros count only with a decimal point.'] };
    },
  },
  'temperature': {
    title: 'Temperature (°F, °C, K)', unit: 'measurement', lesson: 'health',
    make() {
      const kind = pick(['FtoC', 'CtoF', 'CtoK', 'KtoC']);
      if (kind === 'FtoC') {
        const F = step(96, 106, 0.2);
        const C = (F - 32) / 1.8;
        return { q: `A patient's temperature is <b>${F.toFixed(1)} °F</b>. What is it in °C?`, answer: C, unit: '°C', steps: [`°C = (°F − 32) / 1.8`, `°C = (${F.toFixed(1)} − 32) / 1.8 = ${(F - 32).toFixed(1)} / 1.8 = <b>${C.toFixed(1)} °C</b>`, `Sense check: normal body temperature is about 37 °C (98.6 °F).`] };
      }
      if (kind === 'CtoF') {
        const C = step(35, 41, 0.1);
        const F = C * 1.8 + 32;
        return { q: `A thermometer reads <b>${C.toFixed(1)} °C</b>. What is it in °F?`, answer: F, unit: '°F', steps: [`°F = 1.8 × °C + 32`, `°F = 1.8 × ${C.toFixed(1)} + 32 = ${(1.8 * C).toFixed(2)} + 32 = <b>${F.toFixed(1)} °F</b>`] };
      }
      if (kind === 'CtoK') {
        const C = randInt(-40, 100);
        return { q: `Convert <b>${C} °C</b> to kelvins.`, answer: C + 273.15, unit: 'K', steps: ['K = °C + 273.15 (or 273 if your instructor rounds)', `K = ${C} + 273.15 = <b>${(C + 273.15).toFixed(2)} K</b>`, 'Kelvin never goes negative: 0 K is absolute zero.'] };
      }
      const K = randInt(250, 400);
      return { q: `Convert <b>${K} K</b> to °C.`, answer: K - 273.15, unit: '°C', steps: ['°C = K − 273.15', `°C = ${K} − 273.15 = <b>${(K - 273.15).toFixed(2)} °C</b>`] };
    },
  },
  'density': {
    title: 'Density, mass and volume', unit: 'measurement', lesson: 'health',
    make() {
      const items = [['blood', 1.06], ['urine (specific gravity check)', 1.02], ['ethanol', 0.789], ['olive oil', 0.92], ['mercury', 13.6], ['glycerin', 1.26], ['seawater', 1.03]];
      const [name, d] = pick(items);
      const kind = pick(['d', 'm', 'v']);
      const V = step(5, 250, 5);
      const m = d * V;
      if (kind === 'd') return { q: `A ${f(V, 3)} mL sample of ${name} has a mass of ${f(m, 3)} g. What is its density?`, answer: d, unit: 'g/mL', steps: ['Density = mass / volume', `d = ${f(m, 3)} g / ${f(V, 3)} mL = <b>${f(d, 3)} g/mL</b>`] };
      if (kind === 'm') return { q: `${name[0].toUpperCase() + name.slice(1)} has a density of ${d} g/mL. What is the mass of ${f(V, 3)} mL?`, answer: m, unit: 'g', steps: ['Rearrange: mass = density × volume', `m = ${f(V, 3)} mL × ${frac(`${d} g`, '1 mL')} = <b>${f(m, 3)} g</b>`, 'The mL units cancel, leaving g.'] };
      return { q: `What volume of ${name} (density ${d} g/mL) has a mass of ${f(m, 3)} g?`, answer: V, unit: 'mL', steps: ['Rearrange: volume = mass / density', `V = ${f(m, 3)} g × ${frac('1 mL', `${d} g`)} = <b>${f(V, 3)} mL</b>`, 'Flip the density so grams cancel.'] };
    },
  },
  'weight-dose': {
    title: 'Weight-based dosing (mg/kg)', unit: 'measurement', lesson: 'health',
    make() {
      const drugs = [['amoxicillin', 25], ['acetaminophen', 15], ['ibuprofen', 10], ['gentamicin', 2.5], ['ceftriaxone', 50], ['vancomycin', 15]];
      const [drug, dose] = pick(drugs);
      const lb = step(22, 220, 1);
      const kg = lb / 2.2;
      const mg = kg * dose;
      return {
        q: `The order is <b>${drug} ${dose} mg/kg</b>. The patient weighs <b>${lb} lb</b>. How many mg is one dose?`,
        answer: mg, unit: 'mg',
        steps: [
          `Convert pounds to kilograms (1 kg = 2.2 lb): ${lb} lb × ${frac('1 kg', '2.2 lb')} = ${kg.toFixed(1)} kg`,
          `Multiply by the dose per kg: ${kg.toFixed(1)} kg × ${frac(`${dose} mg`, '1 kg')} = <b>${f(mg, 3)} mg</b>`,
          'In one chain: lb → kg → mg. Always check the result against the safe dose range in a drug reference before giving it.',
        ],
      };
    },
  },
  'dose-volume': {
    title: 'Dose to give (desired over have)', unit: 'measurement', lesson: 'health',
    make() {
      const meds = [['morphine', 'mg', 4, 10, 1], ['heparin', 'units', 5000, 10000, 1], ['furosemide', 'mg', 20, 40, 4], ['amoxicillin suspension', 'mg', 250, 125, 5], ['ondansetron', 'mg', 4, 2, 1], ['enoxaparin', 'mg', 40, 100, 1], ['acetaminophen liquid', 'mg', 480, 160, 5], ['digoxin', 'mcg', 125, 250, 1],
        ['promethazine', 'mg', 25, 25, 1], ['metoclopramide', 'mg', 10, 5, 1], ['diphenhydramine', 'mg', 25, 50, 1], ['cephalexin suspension', 'mg', 250, 250, 5],
        ['phenytoin suspension', 'mg', 100, 125, 5], ['hydromorphone', 'mg', 1, 2, 1], ['lorazepam', 'mg', 1, 2, 1], ['famotidine', 'mg', 20, 10, 1], ['ibuprofen suspension', 'mg', 200, 100, 5]];
      const [drug, u, base, have, per] = pick(meds);
      const want = base * pick([0.25, 0.5, 0.75, 1, 1, 1.25, 1.5, 2]);
      const ml = (want / have) * per;
      return {
        q: `The order is <b>${drug} ${want} ${u}</b>. On hand: <b>${have} ${u} per ${per} mL</b>. How many mL do you give?`,
        answer: ml, unit: 'mL',
        steps: [
          `Formula: (Desired / Have) × Quantity, or dimensional analysis.`,
          `${want} ${u} × ${frac(`${per} mL`, `${have} ${u}`)} = <b>${f(ml, 3)} mL</b>`,
          `Sense check: you want ${want / have > 1 ? 'more' : want / have < 1 ? 'less' : 'exactly the same amount'} than one ${per} mL dose unit, so the answer should be ${want / have > 1 ? 'more than' : want / have < 1 ? 'less than' : 'equal to'} ${per} mL.`,
        ],
      };
    },
  },
  'iv-rate': {
    title: 'IV flow rates (mL/h and gtt/min)', unit: 'measurement', lesson: 'health',
    make() {
      const vol = pick([250, 500, 1000, 100, 50]);
      const hrs = vol <= 100 ? pick([0.5, 1]) : pick([2, 4, 6, 8, 10, 12]);
      if (Math.random() < 0.5) {
        const rate = vol / hrs;
        return { q: `Infuse <b>${vol} mL</b> over <b>${hrs} hour${hrs === 1 ? '' : 's'}</b> on an IV pump. What rate do you set in mL/h?`, answer: rate, unit: 'mL/h', steps: ['mL/h = total volume / total hours', `${vol} mL / ${hrs} h = <b>${f(rate, 3)} mL/h</b>`, 'Pumps are usually set to whole numbers or tenths, depending on the pump.'] };
      }
      const df = pick([10, 15, 20, 60]);
      const gtt = (vol * df) / (hrs * 60);
      return {
        q: `Infuse <b>${vol} mL</b> over <b>${hrs} h</b> by gravity. The tubing drop factor is <b>${df} gtt/mL</b>. How many drops per minute?`,
        answer: gtt, unit: 'gtt/min', tol: 0.03,
        steps: [
          'gtt/min = (volume in mL × drop factor) / time in minutes',
          `Time: ${hrs} h × 60 min/h = ${hrs * 60} min`,
          `(${vol} mL × ${df} gtt/mL) / ${hrs * 60} min = ${vol * df} / ${hrs * 60} = <b>${f(gtt, 3)} gtt/min</b> (round to ${Math.round(gtt)}, since you can't count part of a drop)`,
        ],
      };
    },
  },

  // ===== Unit 2: atoms =====
  'particles': {
    title: 'Protons, neutrons and electrons', unit: 'atoms', lesson: 'atom', tol: 0,
    make() {
      if (Math.random() < 0.35) {
        const [sym, A, q] = pick([['Na', 23, 1], ['K', 39, 1], ['Ca', 40, 2], ['Mg', 24, 2], ['Al', 27, 3], ['Fe', 56, 3], ['Fe', 56, 2], ['Cl', 35, -1], ['O', 16, -2], ['S', 32, -2], ['N', 14, -3], ['F', 19, -1], ['Br', 79, -1], ['Li', 7, 1], ['Zn', 64, 2], ['P', 31, -3], ['Cu', 63, 2], ['I', 127, -1]]);
        const Z = BY_SYMBOL[sym].z, e = Z - q, ch = `${Math.abs(q) > 1 ? Math.abs(q) : ''}${q > 0 ? '+' : '−'}`;
        const what = pick(['electrons', 'electrons', 'protons', 'neutrons']);
        const ans = what === 'electrons' ? e : what === 'protons' ? Z : A - Z;
        return { q: `How many <b>${what}</b> are in the ion <b><sup>${A}</sup>${sym}<sup>${ch}</sup></b>?`, answer: ans, unit: what, steps: [`Atomic number of ${sym} = ${Z} protons. Ions never change their protons.`, q > 0 ? `A ${ch} charge means ${q} electron${q > 1 ? 's' : ''} LOST: ${Z} − ${q} = ${e} electrons.` : `A ${ch} charge means ${-q} electron${q < -1 ? 's' : ''} GAINED: ${Z} + ${-q} = ${e} electrons.`, `Neutrons = mass number − protons = ${A} − ${Z} = ${A - Z}.`, `Answer: <b>${ans} ${what}</b>.`] };
      }
      const iso = pick([['H', 3], ['N', 15], ['Ga', 67], ['Tl', 201], ['Xe', 133], ['Y', 90], ['Ir', 192], ['Cs', 137], ['Se', 75], ['C', 14], ['I', 131], ['Tc', 99], ['K', 40], ['Co', 60], ['F', 18], ['O', 18], ['U', 235], ['Na', 23], ['Cl', 37], ['Fe', 56], ['Sr', 89], ['Ra', 223], ['P', 32]]);
      const [sym, A] = iso;
      const Z = BY_SYMBOL[sym].z;
      const what = pick(['neutrons', 'protons', 'electrons']);
      const ans = what === 'neutrons' ? A - Z : Z;
      return { q: `How many <b>${what}</b> are in a neutral atom of <b>${BY_SYMBOL[sym].name}-${A}</b> (<sup>${A}</sup>${sym})?`, answer: ans, unit: what, steps: [`The atomic number of ${sym} (from the periodic table) is ${Z}: that is the number of protons.`, 'A neutral atom has as many electrons as protons.', `Mass number ${A} = protons + neutrons, so neutrons = ${A} − ${Z} = ${A - Z}.`, `Answer: <b>${ans} ${what}</b>.`] };
    },
  },
  'avg-mass': {
    title: 'Average atomic mass from isotopes', unit: 'atoms', lesson: 'atom',
    make() {
      const sets = [['chlorine', [[34.969, 75.78], [36.966, 24.22]]], ['copper', [[62.930, 69.15], [64.928, 30.85]]], ['boron', [[10.013, 19.9], [11.009, 80.1]]], ['lithium', [[6.015, 7.59], [7.016, 92.41]]], ['bromine', [[78.918, 50.69], [80.916, 49.31]]],
        ['gallium', [[68.926, 60.11], [70.925, 39.89]]], ['silver', [[106.905, 51.84], [108.905, 48.16]]], ['rubidium', [[84.912, 72.17], [86.909, 27.83]]],
        ['antimony', [[120.904, 57.21], [122.904, 42.79]]], ['magnesium', [[23.985, 78.99], [24.986, 10.00], [25.983, 11.01]]],
        ['neon', [[19.992, 90.48], [20.994, 0.27], [21.991, 9.25]]], ['silicon', [[27.977, 92.23], [28.976, 4.68], [29.974, 3.09]]], ['potassium', [[38.964, 93.27], [40.962, 6.73]]]];
      const r = Math.random();
      if (r < 0.2) {
        // Work backward: find the abundance of one isotope from the average.
        const m1 = randInt(20, 120) + step(0.9, 0.99, 0.001), m2 = m1 + pick([1, 2, 2, 3]) + step(-0.01, 0.01, 0.001), p1 = step(15, 85, 0.1);
        const avg = (m1 * p1 + m2 * (100 - p1)) / 100;
        return { q: `Element X has two isotopes, mass <b>${m1.toFixed(3)} amu</b> and <b>${m2.toFixed(3)} amu</b>. Its average atomic mass is <b>${avg.toFixed(3)} amu</b>. What percent of X is the lighter isotope?`, answer: p1, unit: '%', tol: 0.01, steps: ['Let x = fraction of the lighter isotope, so the heavier one is (1 − x).', `${avg.toFixed(3)} = ${m1.toFixed(3)}x + ${m2.toFixed(3)}(1 − x)`, `${avg.toFixed(3)} − ${m2.toFixed(3)} = (${m1.toFixed(3)} − ${m2.toFixed(3)})x, so x = ${(avg - m2).toFixed(3)} / ${(m1 - m2).toFixed(3)} = ${(p1 / 100).toFixed(4)}`, `Lighter isotope: <b>${p1.toFixed(1)}%</b>`, 'Sense check: the average is closer to the more common isotope.'] };
      }
      let name, isos;
      if (r < 0.5) {
        // A made-up element, so the numbers are new every time.
        const m1 = randInt(10, 150) + step(0.9, 0.99, 0.001), p1 = step(5, 95, 0.01);
        name = `element ${pick(['X', 'Q', 'Z', 'M'])}`;
        isos = [[m1, p1], [m1 + pick([1, 2, 2, 3]) + step(-0.01, 0.01, 0.001), Number((100 - p1).toFixed(2))]].map(([m, p]) => [Number(m.toFixed(3)), p]);
      } else [name, isos] = pick(sets);
      const avg = isos.reduce((t, [m, p]) => t + (m * p) / 100, 0);
      return { q: `${name.startsWith('element') ? `Made-up ${name}` : `Natural ${name}`} is ${isos.map(([m, p]) => `${p}% isotope of mass ${m} amu`).join(' and ')}. What is its average atomic mass?`, answer: avg, unit: 'amu', tol: 0.002, steps: ['Average = sum of (mass × fractional abundance). Turn each percent into a decimal.', isos.map(([m, p]) => `${m} × ${(p / 100).toFixed(4)} = ${(m * p / 100).toFixed(3)}`).join('<br>'), `Add them: <b>${avg.toFixed(2)} amu</b>`, 'Sense check: the average sits closer to the more common isotope.'] };
    },
  },
  'half-life': {
    title: 'Half-life and radioactive decay', unit: 'atoms', lesson: 'nuclear',
    make() {
      const isos = [['technetium-99m', 6, 'hours'], ['iodine-131', 8, 'days'], ['fluorine-18', 110, 'minutes'], ['phosphorus-32', 14, 'days'], ['cobalt-60', 5.3, 'years'], ['carbon-14', 5730, 'years']];
      const [name, t, u] = pick(isos);
      const n = randInt(1, 5);
      const start = pick([80, 100, 120, 160, 200, 240, 400, 500, 640]);
      const left = start / 2 ** n;
      if (Math.random() < 0.6) {
        return { q: `A patient receives <b>${start} mg</b> of ${name} (half-life ${t} ${u}). How much is left after <b>${f(n * t, 3)} ${u}</b>?`, answer: left, unit: 'mg', steps: [`Number of half-lives: ${f(n * t, 3)} ${u} / ${t} ${u} = ${n}`, `Halve it ${n} time${n > 1 ? 's' : ''}: ${[start, ...Array.from({ length: n }, (_, i) => start / 2 ** (i + 1))].map((x) => f(x, 3)).join(' → ')} mg`, `Or use amount left = start × (1/2)<sup>n</sup> = ${start} × (1/2)<sup>${n}</sup> = <b>${f(left, 3)} mg</b>`] };
      }
      return { q: `A ${start} mg sample of ${name} decays to ${f(left, 3)} mg. Its half-life is ${t} ${u}. How much time passed?`, answer: n * t, unit: u, steps: [`Find how many halvings: ${start} → ${f(left, 3)} is ${start} / ${f(left, 3)} = ${2 ** n} = 2<sup>${n}</sup>, so ${n} half-lives.`, `Time = ${n} × ${t} ${u} = <b>${f(n * t, 3)} ${u}</b>`] };
    },
  },

  // ===== Unit 3: compounds and the mole =====
  'molar-mass': {
    title: 'Molar mass', unit: 'compounds', lesson: 'mole', tol: 0.005,
    make() {
      const [fm, name] = pick(COMPOUNDS);
      return { q: `What is the molar mass of <b>${name}, ${sub(fm)}</b>?`, answer: mm(fm), unit: 'g/mol', steps: ['Multiply each element\'s atomic mass by how many atoms of it are in the formula, then add.', mmSteps(fm), 'Parentheses multiply everything inside them by the subscript after them.'] };
    },
  },
  'grams-moles': {
    title: 'Grams, moles and particles', unit: 'compounds', lesson: 'mole',
    make() {
      const [fm, name] = pick(COMPOUNDS);
      const M = mm(fm);
      const kind = pick(['g2mol', 'mol2g', 'g2particles', 'mol2particles']);
      const g = step(1, 200, 0.5), mol = step(0.05, 5, 0.05);
      if (kind === 'g2mol') return { q: `How many moles are in <b>${f(g, 3)} g</b> of ${name} (${sub(fm)})?`, answer: g / M, unit: 'mol', steps: [mmSteps(fm), `${f(g, 3)} g × ${frac('1 mol', `${M.toFixed(2)} g`)} = <b>${f(g / M, 3)} mol</b>`] };
      if (kind === 'mol2g') return { q: `What is the mass of <b>${f(mol, 3)} mol</b> of ${name} (${sub(fm)})?`, answer: mol * M, unit: 'g', steps: [mmSteps(fm), `${f(mol, 3)} mol × ${frac(`${M.toFixed(2)} g`, '1 mol')} = <b>${f(mol * M, 3)} g</b>`] };
      if (kind === 'mol2particles') return { q: `How many molecules (or formula units) are in <b>${f(mol, 3)} mol</b> of ${name}? Give the coefficient in front of 10<sup>23</sup> (for example, 3.01 for 3.01 × 10<sup>23</sup>).`, answer: (mol * 6.022), unit: '× 10²³', steps: ['1 mol = 6.022 × 10<sup>23</sup> particles (Avogadro\'s number)', `${f(mol, 3)} mol × ${frac('6.022 × 10<sup>23</sup>', '1 mol')} = <b>${sci(mol * 6.022e23, 3)}</b>`] };
      const n = (g / M) * 6.022e23;
      const exp = Math.floor(Math.log10(n));
      return { q: `How many molecules (or formula units) are in <b>${f(g, 3)} g</b> of ${name} (${sub(fm)})? Give the coefficient in front of 10<sup>${exp}</sup>.`, answer: n / 10 ** exp, unit: `× 10^${exp}`, steps: [mmSteps(fm), `${f(g, 3)} g × ${frac('1 mol', `${M.toFixed(2)} g`)} × ${frac('6.022 × 10<sup>23</sup>', '1 mol')} = <b>${sci(n, 3)}</b>`, 'Grams → moles → particles. The mole is always the bridge.'] };
    },
  },

  // ===== Unit 5: reactions and energy =====
  'specific-heat': {
    title: 'Heat and specific heat (E = m × SH × ΔT)', unit: 'measurement', lesson: 'matter',
    make() {
      const useCal = Math.random() < 0.5;
      const subs = useCal ? [['water', 1.00], ['aluminum', 0.214], ['iron', 0.107], ['copper', 0.092], ['zinc', 0.093], ['ethanol', 0.58]] : [['water', 4.184], ['aluminum', 0.897], ['iron', 0.449], ['copper', 0.385], ['ethanol', 2.44]];
      const [name, c] = pick(subs);
      const U = useCal ? 'cal' : 'J';
      const m = step(10, 500, 5), T1 = randInt(15, 30), dT = randInt(5, 60);
      const q = m * c * dT;
      if (Math.random() < 0.65) return { q: `How much heat (in ${useCal ? 'calories' : 'joules'}) is needed to warm <b>${m} g of ${name}</b> from ${T1} °C to ${T1 + dT} °C? (SH = ${c} ${U}/g·°C)`, answer: q, unit: U, steps: ['Heat = mass × specific heat × ΔT (E = m × SH × ΔT, also written q = mcΔT)', `ΔT = ${T1 + dT} − ${T1} = ${dT} °C`, `E = ${m} g × ${c} ${U}/g·°C × ${dT} °C = <b>${f(q, 3)} ${U}</b>${useCal ? ` (= ${f(q / 1000, 3)} kcal = ${f(q * 4.184, 3)} J)` : ` (= ${f(q / 1000, 3)} kJ = ${f(q / 4.184, 3)} cal)`}`, 'Units check: g and °C cancel, leaving energy. 1 cal = 4.184 J.'] };
      return { q: `${f(q, 3)} ${U} of heat is added to <b>${m} g of ${name}</b> (SH = ${c} ${U}/g·°C). By how many °C does its temperature rise?`, answer: dT, unit: '°C', steps: ['Rearrange E = m × SH × ΔT to ΔT = E / (m × SH)', `ΔT = ${f(q, 3)} ${U} / (${m} g × ${c} ${U}/g·°C) = <b>${f(dT, 3)} °C</b>`] };
    },
  },
  'food-calories': {
    title: 'Food Calories from carbs, fat and protein', unit: 'measurement', lesson: 'matter',
    make() {
      const c = randInt(5, 60), fat = randInt(0, 30), p = randInt(0, 35);
      const cal = c * 4 + fat * 9 + p * 4;
      return { q: `A snack has <b>${c} g carbohydrate, ${fat} g fat and ${p} g protein</b>. About how many Calories (kcal) does it have?`, answer: cal, unit: 'kcal', tol: 0.01, steps: ['Use 4 kcal/g for carbohydrate and protein, 9 kcal/g for fat.', `Carbs: ${c} × 4 = ${c * 4} kcal<br>Fat: ${fat} × 9 = ${fat * 9} kcal<br>Protein: ${p} × 4 = ${p * 4} kcal`, `Total = <b>${cal} kcal</b>. A food "Calorie" with a capital C is 1 kilocalorie.`] };
    },
  },

  // ===== Supplement: stoichiometry =====
  'mole-ratio': {
    title: 'Mole-to-mole ratios', unit: 'stoich', lesson: 'ratios',
    make() {
      const R = pick(REACTIONS);
      const [a, b] = pickTwo(R);
      const mol = step(0.5, 12, 0.5);
      const ans = (mol * R.sp[b][0]) / R.sp[a][0];
      return { q: `For ${R.eq}: how many moles of <b>${R.sp[b][2]}</b> (${sub(R.sp[b][1])}) go with <b>${f(mol, 3)} mol of ${R.sp[a][2]}</b>?`, answer: ans, unit: 'mol', steps: [`The coefficients give the mole ratio: ${R.sp[b][0]} mol ${sub(R.sp[b][1])} : ${R.sp[a][0]} mol ${sub(R.sp[a][1])}`, `${f(mol, 3)} mol ${sub(R.sp[a][1])} × ${frac(`${R.sp[b][0]} mol ${sub(R.sp[b][1])}`, `${R.sp[a][0]} mol ${sub(R.sp[a][1])}`)} = <b>${f(ans, 3)} mol</b>`] };
    },
  },
  'gram-gram': {
    title: 'Grams of A to grams of B', unit: 'stoich', lesson: 'mass',
    make() {
      const R = pick(REACTIONS);
      const [a, b] = pickTwo(R);
      const [ca, fa, na] = R.sp[a], [cb, fb, nb] = R.sp[b];
      const g = step(2, 100, 0.5);
      const Ma = mm(fa), Mb = mm(fb);
      const ans = (g / Ma) * (cb / ca) * Mb;
      return {
        q: `For ${R.eq}: how many grams of <b>${nb}</b> (${sub(fb)}) go with <b>${f(g, 3)} g of ${na}</b> (${sub(fa)})?`,
        answer: ans, unit: 'g',
        steps: [
          `Molar masses: ${sub(fa)} = ${Ma.toFixed(2)} g/mol; ${sub(fb)} = ${Mb.toFixed(2)} g/mol`,
          `Grams A → moles A: ${f(g, 3)} g × ${frac('1 mol', `${Ma.toFixed(2)} g`)} = ${f(g / Ma, 3)} mol ${sub(fa)}`,
          `Moles A → moles B (coefficients): × ${frac(`${cb} mol ${sub(fb)}`, `${ca} mol ${sub(fa)}`)} = ${f((g / Ma) * (cb / ca), 3)} mol ${sub(fb)}`,
          `Moles B → grams B: × ${frac(`${Mb.toFixed(2)} g`, '1 mol')} = <b>${f(ans, 3)} g</b>`,
          'The road map is always grams → moles → (mole ratio) → moles → grams. You can never jump from grams to grams directly.',
        ],
      };
    },
  },
  'limiting': {
    title: 'Limiting reactant', unit: 'stoich', lesson: 'yield',
    make() {
      const R = pick(REACTIONS.filter((r) => r.r.length === 2));
      const [i, j] = R.r, pIdx = R.p[0];
      const [ci, fi, ni] = R.sp[i], [cj, fj, nj] = R.sp[j], [cp, fp, np] = R.sp[pIdx];
      const gi = step(5, 80, 1), gj = step(5, 80, 1);
      const Mi = mm(fi), Mj = mm(fj), Mp = mm(fp);
      const fromI = (gi / Mi) * (cp / ci), fromJ = (gj / Mj) * (cp / cj);
      const lim = fromI <= fromJ ? ni : nj;
      const molP = Math.min(fromI, fromJ);
      return {
        q: `For ${R.eq}: you mix <b>${gi} g ${ni}</b> with <b>${gj} g ${nj}</b>. What is the most ${np} (${sub(fp)}) you can make, in grams?`,
        answer: molP * Mp, unit: 'g',
        steps: [
          `Find how much product each reactant could make on its own.`,
          `From ${ni}: ${gi} g ÷ ${Mi.toFixed(2)} g/mol × ${frac(`${cp}`, `${ci}`)} = ${f(fromI, 3)} mol ${sub(fp)}`,
          `From ${nj}: ${gj} g ÷ ${Mj.toFixed(2)} g/mol × ${frac(`${cp}`, `${cj}`)} = ${f(fromJ, 3)} mol ${sub(fp)}`,
          `The smaller amount wins: <b>${lim}</b> is the limiting reactant. It runs out first.`,
          `${f(molP, 3)} mol × ${Mp.toFixed(2)} g/mol = <b>${f(molP * Mp, 3)} g ${sub(fp)}</b> (the theoretical yield)`,
        ],
      };
    },
  },
  'percent-yield': {
    title: 'Percent yield', unit: 'stoich', lesson: 'yield',
    make() {
      const theo = step(10, 150, 0.5), pctY = randInt(55, 98);
      const actual = (theo * pctY) / 100;
      return { q: `The theoretical yield of a reaction is <b>${f(theo, 3)} g</b>. You actually collect <b>${f(actual, 3)} g</b>. What is the percent yield?`, answer: pctY, unit: '%', tol: 0.01, steps: ['Percent yield = (actual / theoretical) × 100', `(${f(actual, 3)} g / ${f(theo, 3)} g) × 100 = <b>${f(pctY, 3)}%</b>`, 'It can never be above 100% unless the product is wet or impure.'] };
    },
  },

  // ===== Unit 7: gases =====
  'pressure-units': {
    title: 'Pressure units (atm, mmHg, kPa)', unit: 'attraction', lesson: 'gases',
    make() {
      const kind = pick(['mm2atm', 'atm2mm', 'atm2kpa']);
      if (kind === 'mm2atm') { const mmv = randInt(300, 1600); return { q: `Convert <b>${mmv} mmHg</b> to atm.`, answer: mmv / 760, unit: 'atm', steps: ['1 atm = 760 mmHg (= 760 torr = 101.3 kPa = 14.7 psi)', `${mmv} mmHg × ${frac('1 atm', '760 mmHg')} = <b>${f(mmv / 760, 3)} atm</b>`] }; }
      if (kind === 'atm2mm') { const a = step(0.2, 3, 0.05); return { q: `Convert <b>${f(a, 3)} atm</b> to mmHg.`, answer: a * 760, unit: 'mmHg', steps: ['1 atm = 760 mmHg', `${f(a, 3)} atm × ${frac('760 mmHg', '1 atm')} = <b>${f(a * 760, 3)} mmHg</b>`] }; }
      const a = step(0.5, 3, 0.1); return { q: `Convert <b>${f(a, 2)} atm</b> to kPa.`, answer: a * 101.325, unit: 'kPa', steps: ['1 atm = 101.325 kPa', `${f(a, 2)} atm × ${frac('101.325 kPa', '1 atm')} = <b>${f(a * 101.325, 3)} kPa</b>`] };
    },
  },
  'boyle': {
    title: 'Boyle\'s law (P and V)', unit: 'attraction', lesson: 'gases',
    make() {
      const P1 = step(0.5, 3, 0.1), V1 = step(1, 10, 0.5), P2 = step(0.5, 3, 0.1);
      const V2 = (P1 * V1) / P2;
      return { q: `A gas occupies <b>${f(V1, 3)} L at ${f(P1, 2)} atm</b>. At constant temperature, what is its volume at <b>${f(P2, 2)} atm</b>?`, answer: V2, unit: 'L', steps: ['Boyle\'s law: P<sub>1</sub>V<sub>1</sub> = P<sub>2</sub>V<sub>2</sub> (pressure and volume are inversely related)', `V<sub>2</sub> = P<sub>1</sub>V<sub>1</sub> / P<sub>2</sub> = (${f(P1, 2)} × ${f(V1, 3)}) / ${f(P2, 2)} = <b>${f(V2, 3)} L</b>`, `Sense check: pressure went ${P2 > P1 ? 'up, so volume should go down' : 'down, so volume should go up'}. This is how breathing works: the diaphragm enlarges the chest, pressure drops, and air rushes in.`] };
    },
  },
  'charles': {
    title: 'Charles\'s law (V and T)', unit: 'attraction', lesson: 'gases',
    make() {
      const V1 = step(0.5, 5, 0.1), C1 = randInt(-20, 40), C2 = randInt(-20, 100);
      const T1 = C1 + 273, T2 = C2 + 273, V2 = (V1 * T2) / T1;
      return { q: `A balloon holds <b>${f(V1, 2)} L at ${C1} °C</b>. At constant pressure, what is its volume at <b>${C2} °C</b>?`, answer: V2, unit: 'L', steps: ['Charles\'s law: V<sub>1</sub>/T<sub>1</sub> = V<sub>2</sub>/T<sub>2</sub>, with T in KELVIN', `T<sub>1</sub> = ${C1} + 273 = ${T1} K; T<sub>2</sub> = ${C2} + 273 = ${T2} K`, `V<sub>2</sub> = V<sub>1</sub> × T<sub>2</sub>/T<sub>1</sub> = ${f(V1, 2)} × ${T2}/${T1} = <b>${f(V2, 3)} L</b>`, 'Using °C instead of K is the most common mistake on this kind of problem.'] };
    },
  },
  'gay-lussac': {
    title: 'Gay-Lussac\'s law (P and T)', unit: 'attraction', lesson: 'gases',
    make() {
      const P1 = step(1, 4, 0.1), C1 = randInt(10, 30), C2 = randInt(40, 150);
      const T1 = C1 + 273, T2 = C2 + 273, P2 = (P1 * T2) / T1;
      return { q: `An oxygen tank is at <b>${f(P1, 2)} atm at ${C1} °C</b>. If it heats up to <b>${C2} °C</b>, what is the new pressure?`, answer: P2, unit: 'atm', steps: ['Gay-Lussac\'s law: P<sub>1</sub>/T<sub>1</sub> = P<sub>2</sub>/T<sub>2</sub> (volume fixed), T in kelvin', `T<sub>1</sub> = ${T1} K, T<sub>2</sub> = ${T2} K`, `P<sub>2</sub> = ${f(P1, 2)} × ${T2}/${T1} = <b>${f(P2, 3)} atm</b>`, 'This is why oxygen cylinders are kept away from heat.'] };
    },
  },
  'combined': {
    title: 'Combined gas law', unit: 'attraction', lesson: 'gases',
    make() {
      const P1 = randInt(600, 900), V1 = step(1, 8, 0.5), C1 = randInt(0, 40), P2 = randInt(600, 900), C2 = randInt(0, 60);
      const T1 = C1 + 273, T2 = C2 + 273, V2 = (P1 * V1 * T2) / (T1 * P2);
      return { q: `A gas has V = ${f(V1, 2)} L at ${P1} mmHg and ${C1} °C. What is its volume at <b>${P2} mmHg and ${C2} °C</b>?`, answer: V2, unit: 'L', steps: ['Combined gas law: P<sub>1</sub>V<sub>1</sub>/T<sub>1</sub> = P<sub>2</sub>V<sub>2</sub>/T<sub>2</sub>', `T<sub>1</sub> = ${T1} K, T<sub>2</sub> = ${T2} K`, `V<sub>2</sub> = V<sub>1</sub> × (P<sub>1</sub>/P<sub>2</sub>) × (T<sub>2</sub>/T<sub>1</sub>) = ${f(V1, 2)} × (${P1}/${P2}) × (${T2}/${T1}) = <b>${f(V2, 3)} L</b>`] };
    },
  },
  'ideal-gas': {
    title: 'Ideal gas law (PV = nRT)', unit: 'attraction', lesson: 'gases',
    make() {
      const n = step(0.1, 3, 0.05), C = randInt(0, 40), P = step(0.8, 2, 0.05), T = C + 273;
      const V = (n * 0.08206 * T) / P;
      if (Math.random() < 0.6) return { q: `What volume does <b>${f(n, 2)} mol</b> of gas occupy at <b>${f(P, 2)} atm and ${C} °C</b>?`, answer: V, unit: 'L', steps: ['PV = nRT, with R = 0.08206 L·atm/(mol·K) and T in kelvin', `T = ${C} + 273 = ${T} K`, `V = nRT/P = (${f(n, 2)} × 0.08206 × ${T}) / ${f(P, 2)} = <b>${f(V, 3)} L</b>`] };
      return { q: `How many moles of gas are in a <b>${f(V, 3)} L</b> container at <b>${f(P, 2)} atm and ${C} °C</b>?`, answer: n, unit: 'mol', steps: ['PV = nRT, so n = PV/RT', `T = ${T} K`, `n = (${f(P, 2)} × ${f(V, 3)}) / (0.08206 × ${T}) = <b>${f(n, 3)} mol</b>`] };
    },
  },
  'partial-pressure': {
    title: 'Partial pressure (Dalton\'s law)', unit: 'attraction', lesson: 'gases',
    make() {
      const fio2 = pick([21, 24, 28, 30, 32, 35, 36, 40, 44, 50, 60, 80, 100]);
      const Pt = pick([760, 760, 630, 523, 1520, 2280, 700, 600]);
      const where = { 760: 'at sea level', 630: 'in Denver', 523: 'on a high mountain', 1520: 'in a hyperbaric chamber at 2 atm', 2280: 'in a hyperbaric chamber at 3 atm', 700: 'in a hilltop town', 600: 'in an airplane cabin' }[Pt];
      const ans = (Pt * fio2) / 100;
      if (Math.random() < 0.3) {
        const gases = [['N2', 'nitrogen', 78], ['O2', 'oxygen', 21], ['Ar', 'argon', 1]];
        const [, gname, pct] = pick(gases);
        if (Math.random() < 0.5) return { q: `Air is about <b>${pct}% ${gname}</b>. What is the partial pressure of ${gname} ${where} (total <b>${Pt} mmHg</b>)?`, answer: (Pt * pct) / 100, unit: 'mmHg', steps: ['P<sub>gas</sub> = fraction × P<sub>total</sub>', `${(pct / 100).toFixed(2)} × ${Pt} mmHg = <b>${f((Pt * pct) / 100, 3)} mmHg</b>`] };
        const pa = step(20, Pt - 20, 1);
        return { q: `A gas mixture has a total pressure of <b>${Pt} mmHg</b>. Oxygen contributes <b>${pa} mmHg</b>. What percent of the mixture is oxygen?`, answer: (pa / Pt) * 100, unit: '%', steps: ['Fraction = P<sub>gas</sub> / P<sub>total</sub>', `${pa} / ${Pt} = ${(pa / Pt).toFixed(3)} → <b>${f((pa / Pt) * 100, 3)}%</b>`] };
      }
      return { q: `Air with <b>${fio2}% oxygen</b> is breathed ${where} (total pressure <b>${Pt} mmHg</b>). What is the partial pressure of oxygen?`, answer: ans, unit: 'mmHg', steps: ['Dalton\'s law: each gas contributes pressure in proportion to its fraction. P<sub>O2</sub> = fraction × P<sub>total</sub>', `P<sub>O2</sub> = ${(fio2 / 100).toFixed(2)} × ${Pt} mmHg = <b>${f(ans, 3)} mmHg</b>`, 'Gases move from higher to lower partial pressure. That is why more O2 or higher total pressure pushes more oxygen into the blood.'] };
    },
  },

  // ===== Unit 8: solutions =====
  'molarity': {
    title: 'Molarity (mol/L)', unit: 'solutions', lesson: 'concentration',
    make() {
      const [fm, name] = pick(COMPOUNDS.filter(([fm2]) => !['C3H8', 'Fe2O3', 'CaCO3', 'Mg(OH)2', 'Ca(OH)2', 'Al(OH)3', 'MgO', 'CaSO4', 'ZnO', 'N2O'].includes(fm2)));
      const M = mm(fm), g = step(1, 60, 0.5), mL = pick([100, 250, 500, 750, 1000, 2000]);
      const molar = g / M / (mL / 1000);
      if (Math.random() < 0.6) return { q: `<b>${f(g, 3)} g</b> of ${name} (${sub(fm)}) is dissolved to make <b>${mL} mL</b> of solution. What is the molarity?`, answer: molar, unit: 'M', steps: ['Molarity (M) = moles of solute / liters of solution', mmSteps(fm), `Moles: ${f(g, 3)} g ÷ ${M.toFixed(2)} g/mol = ${f(g / M, 3)} mol`, `Liters: ${mL} mL = ${mL / 1000} L`, `M = ${f(g / M, 3)} mol / ${mL / 1000} L = <b>${f(molar, 3)} M</b>`] };
      return { q: `How many grams of ${name} (${sub(fm)}) do you need to make <b>${mL} mL of a ${f(molar, 3)} M</b> solution?`, answer: g, unit: 'g', steps: [mmSteps(fm), `Moles needed = M × L = ${f(molar, 3)} mol/L × ${mL / 1000} L = ${f(g / M, 3)} mol`, `Grams = ${f(g / M, 3)} mol × ${M.toFixed(2)} g/mol = <b>${f(g, 3)} g</b>`] };
    },
  },
  'percent-conc': {
    title: 'Percent concentration in IV fluids', unit: 'solutions', lesson: 'concentration',
    make() {
      const fluids = [['D5W (5% dextrose)', 5, 'dextrose'], ['0.9% NaCl (normal saline)', 0.9, 'NaCl'], ['0.45% NaCl (half normal saline)', 0.45, 'NaCl'], ['D10W (10% dextrose)', 10, 'dextrose'], ['3% NaCl (hypertonic saline)', 3, 'NaCl'], ['D50 (50% dextrose)', 50, 'dextrose']];
      const [name, p, solute] = pick(fluids);
      const vol = name.startsWith('D50') ? pick([25, 50]) : pick([50, 100, 250, 500, 1000, 1500]);
      const g = (p * vol) / 100;
      if (Math.random() < 0.3) {
        const sol = pick([['KCl', 'potassium chloride'], ['glucose', 'glucose'], ['NaCl', 'sodium chloride'], ['NaHCO3', 'sodium bicarbonate'], ['MgSO4', 'magnesium sulfate']]);
        const v2 = pick([50, 100, 200, 250, 500]), g2 = step(0.5, 25, 0.5), p2 = (g2 / v2) * 100;
        return { q: `<b>${f(g2, 3)} g</b> of ${sol[1]} is dissolved in water to make <b>${v2} mL</b> of solution. What is the percent (m/v) concentration?`, answer: p2, unit: '% (m/v)', steps: ['% (m/v) = grams of solute / mL of solution × 100', `${f(g2, 3)} g / ${v2} mL × 100 = <b>${f(p2, 3)}%</b>`, 'It is mL of SOLUTION (the final volume), not mL of water added.'] };
      }
      return { q: `How many grams of ${solute} are in <b>${vol} mL of ${name}</b>?`, answer: g, unit: 'g', steps: ['Percent (m/v) means grams of solute per 100 mL of solution.', `${p}% = ${p} g / 100 mL`, `${vol} mL × ${frac(`${p} g`, '100 mL')} = <b>${f(g, 3)} g</b>`, solute === 'dextrose' ? `At about 3.4 kcal/g for IV dextrose, that is roughly ${Math.round(g * 3.4)} kcal.` : 'Sodium chloride is what makes saline isotonic, hypotonic or hypertonic.'] };
    },
  },
  'dilution': {
    title: 'Dilution (C₁V₁ = C₂V₂)', unit: 'solutions', lesson: 'concentration',
    make() {
      const C1 = pick([1, 2, 3, 6, 10, 12, 18]), C2 = step(0.1, C1 * 0.6, 0.1), V2 = pick([100, 250, 500, 1000]);
      const V1 = (C2 * V2) / C1;
      return { q: `How many mL of a <b>${C1} M</b> stock solution do you need to make <b>${V2} mL of ${f(C2, 2)} M</b>?`, answer: V1, unit: 'mL', steps: ['C<sub>1</sub>V<sub>1</sub> = C<sub>2</sub>V<sub>2</sub> (moles of solute stay the same; only water is added)', `V<sub>1</sub> = C<sub>2</sub>V<sub>2</sub> / C<sub>1</sub> = (${f(C2, 2)} × ${V2}) / ${C1} = <b>${f(V1, 3)} mL</b>`, `Measure ${f(V1, 3)} mL of stock and add water up to a total of ${V2} mL.`] };
    },
  },
  'meq': {
    title: 'Equivalents and mEq', unit: 'solutions', lesson: 'concentration',
    make() {
      const ions = [['K+', 39.10, 1], ['Na+', 22.99, 1], ['Ca2+', 40.08, 2], ['Mg2+', 24.31, 2], ['Cl-', 35.45, 1], ['HCO3-', 61.02, 1], ['Li+', 6.94, 1], ['Fe2+', 55.85, 2]];
      const [ion, M, z] = pick(ions);
      const meq = pick([2, 4, 5, 8, 10, 15, 20, 30, 40, 50]);
      const mg = (meq / z) * M;
      if (Math.random() < 0.4) {
        const mg2 = step(20, 1500, 10), meq2 = (mg2 / M) * z;
        return { q: `How many <b>mEq</b> of ${ion} are in <b>${mg2} mg</b> of ${ion}?`, answer: meq2, unit: 'mEq', steps: [`1 mmol of ${ion} = ${z} mEq (its charge is ${z})`, `${mg2} mg × ${frac('1 mmol', `${M} mg`)} × ${frac(`${z} mEq`, '1 mmol')} = <b>${f(meq2, 3)} mEq</b>`] };
      }
      return { q: `How many milligrams of <b>${ion}</b> are in <b>${meq} mEq</b>?`, answer: mg, unit: 'mg', steps: [`1 mol of ${ion} = ${z} equivalent${z > 1 ? 's' : ''} (its charge is ${z}), so 1 mmol = ${z} mEq`, `${meq} mEq × ${frac('1 mmol', `${z} mEq`)} × ${frac(`${M} mg`, '1 mmol')} = <b>${f(mg, 3)} mg</b>`, 'Electrolytes are dosed and reported in mEq because what matters to the body is the amount of charge.'] };
    },
  },
  'osmolarity': {
    title: 'Osmolarity of a solution', unit: 'solutions', lesson: 'osmosis',
    make() {
      const sols = [['NaCl', 2, 58.44], ['KCl', 2, 74.55], ['CaCl2', 3, 110.98], ['glucose', 1, 180.16], ['MgCl2', 3, 95.21]];
      const [name, i, M] = pick(sols);
      const molar = step(0.05, 0.5, 0.01);
      const osm = molar * i;
      return { q: `What is the osmolarity of a <b>${f(molar, 2)} M ${name}</b> solution?`, answer: osm * 1000, unit: 'mOsm/L', steps: [`${name} breaks into ${i} particle${i > 1 ? 's' : ''} in water${i > 1 ? ` (${name === 'NaCl' ? 'Na+ and Cl-' : name === 'KCl' ? 'K+ and Cl-' : `1 metal ion and 2 Cl-`})` : ' (it does not dissociate)'}.`, `Osmolarity = M × particles = ${f(molar, 2)} × ${i} = ${f(osm, 3)} osmol/L = <b>${f(osm * 1000, 3)} mOsm/L</b>`, `Body fluids are about 280 to 300 mOsm/L. This solution is ${osm * 1000 < 270 ? 'hypotonic (cells swell)' : osm * 1000 > 310 ? 'hypertonic (cells shrink)' : 'about isotonic'}.`] };
    },
  },

  // ===== Unit 9: acids and bases =====
  'ph': {
    title: 'pH from [H₃O⁺]', unit: 'acids', lesson: 'ph',
    make() {
      const m = step(1, 9.9, 0.1), e = randInt(1, 13);
      const H = m * 10 ** -e;
      const ph = -Math.log10(H);
      return { q: `[H<sub>3</sub>O<sup>+</sup>] = <b>${f(m, 2)} × 10<sup>-${e}</sup> M</b>. What is the pH?`, answer: ph, unit: '', tol: 0.005, steps: ['pH = −log[H<sub>3</sub>O<sup>+</sup>]', `pH = −log(${f(m, 2)} × 10<sup>-${e}</sup>) = <b>${ph.toFixed(2)}</b>`, `On a TI-30: type ${f(m, 2)}, 2nd/EE, (−)${e}, then LOG, then change the sign. ${ph < 7 ? 'Below 7: acidic.' : ph > 7 ? 'Above 7: basic.' : 'Neutral.'}`, 'Sig fig rule for logs: the number of decimal places in the pH equals the sig figs in the concentration.'] };
    },
  },
  'h-from-ph': {
    title: '[H₃O⁺] and [OH⁻] from pH', unit: 'acids', lesson: 'ph',
    make() {
      const ph = step(1, 13, 0.01);
      if (Math.random() < 0.5) {
        const H = 10 ** -ph;
        const exp = Math.floor(Math.log10(H));
        return { q: `A solution has pH <b>${ph.toFixed(2)}</b>. What is [H<sub>3</sub>O<sup>+</sup>]? Give the coefficient in front of 10<sup>${exp}</sup>.`, answer: H / 10 ** exp, unit: `× 10^${exp} M`, steps: ['[H<sub>3</sub>O<sup>+</sup>] = 10<sup>−pH</sup>', `[H<sub>3</sub>O<sup>+</sup>] = 10<sup>−${ph.toFixed(2)}</sup> = <b>${sci(H, 2)} M</b>`, 'On a TI-30: 2nd, LOG (which is 10<sup>x</sup>), then (−) and the pH.'] };
      }
      const poh = 14 - ph;
      return { q: `A solution has pH <b>${ph.toFixed(2)}</b>. What is its pOH?`, answer: poh, unit: '', tol: 0.005, steps: ['pH + pOH = 14.00 (at 25 °C)', `pOH = 14.00 − ${ph.toFixed(2)} = <b>${poh.toFixed(2)}</b>`] };
    },
  },
  'kw': {
    title: '[OH⁻] and [H₃O⁺] with Kw', unit: 'acids', lesson: 'ph',
    make() {
      const m = step(1, 9.9, 0.1), e = randInt(2, 12);
      const OH = m * 10 ** -e, H = 1e-14 / OH;
      const exp = Math.floor(Math.log10(H));
      return { q: `[OH<sup>−</sup>] = <b>${f(m, 2)} × 10<sup>-${e}</sup> M</b>. What is [H<sub>3</sub>O<sup>+</sup>]? Give the coefficient in front of 10<sup>${exp}</sup>.`, answer: H / 10 ** exp, unit: `× 10^${exp} M`, steps: ['K<sub>w</sub> = [H<sub>3</sub>O<sup>+</sup>][OH<sup>−</sup>] = 1.0 × 10<sup>−14</sup>', `[H<sub>3</sub>O<sup>+</sup>] = 1.0 × 10<sup>−14</sup> / (${f(m, 2)} × 10<sup>-${e}</sup>) = <b>${sci(H, 2)} M</b>`, `pH = ${(-Math.log10(H)).toFixed(2)}, so the solution is ${H < 1e-7 ? 'basic' : H > 1e-7 ? 'acidic' : 'neutral'}.`] };
    },
  },
  'titration': {
    title: 'Neutralization and titration', unit: 'acids', lesson: 'reactions-ab',
    make() {
      const pairs = [['HCl', 1, 'NaOH', 1], ['H2SO4', 2, 'NaOH', 1], ['HCl', 1, 'Ca(OH)2', 2], ['HNO3', 1, 'KOH', 1]];
      const [acid, hA, base, oh] = pick(pairs);
      const Mb = step(0.05, 0.5, 0.05), Vb = step(10, 40, 0.5), Va = pick([10, 20, 25, 50]);
      const Ma = (Mb * Vb * oh) / (hA * Va);
      return { q: `It takes <b>${f(Vb, 3)} mL of ${f(Mb, 2)} M ${sub(base)}</b> to neutralize <b>${Va} mL of ${sub(acid)}</b>. What is the molarity of the acid?`, answer: Ma, unit: 'M', steps: [`Each ${sub(acid)} gives ${hA} H<sup>+</sup>; each ${sub(base)} gives ${oh} OH<sup>−</sup>. Neutralized when mol H<sup>+</sup> = mol OH<sup>−</sup>.`, `mol OH<sup>−</sup> = ${f(Mb, 2)} M × ${f(Vb / 1000, 3)} L × ${oh} = ${f(Mb * Vb / 1000 * oh, 3)} mol`, `mol acid = ${f(Mb * Vb / 1000 * oh, 3)} / ${hA} = ${f(Mb * Vb / 1000 * oh / hA, 3)} mol`, `M acid = ${f(Mb * Vb / 1000 * oh / hA, 3)} mol / ${Va / 1000} L = <b>${f(Ma, 3)} M</b>`] };
    },
  },
  'henderson': {
    title: 'Buffer pH (Henderson-Hasselbalch)', unit: 'acids', lesson: 'buffers',
    make() {
      if (Math.random() < 0.5) {
        const hco3 = randInt(10, 40), pco2 = randInt(20, 70);
        const ph = 6.1 + Math.log10(hco3 / (0.03 * pco2));
        return { q: `A patient's blood has <b>HCO<sub>3</sub><sup>−</sup> = ${hco3} mEq/L</b> and <b>PaCO<sub>2</sub> = ${pco2} mmHg</b>. Use pH = 6.1 + log([HCO<sub>3</sub><sup>−</sup>] / (0.03 × PaCO<sub>2</sub>)). What is the pH?`, answer: ph, unit: '', tol: 0.003, steps: ['The bicarbonate buffer: pK<sub>a</sub> = 6.1, and dissolved CO<sub>2</sub> = 0.03 × PaCO<sub>2</sub>', `0.03 × ${pco2} = ${(0.03 * pco2).toFixed(2)} mmol/L`, `pH = 6.1 + log(${hco3} / ${(0.03 * pco2).toFixed(2)}) = 6.1 + log(${(hco3 / (0.03 * pco2)).toFixed(2)}) = <b>${ph.toFixed(2)}</b>`, `Normal is 7.35 to 7.45 (ratio about 20:1). This is ${ph < 7.35 ? 'acidemia' : ph > 7.45 ? 'alkalemia' : 'in the normal range'}.`] };
      }
      const acids = [['acetic acid / acetate', 4.76], ['dihydrogen phosphate / hydrogen phosphate', 7.21], ['ammonium / ammonia', 9.25], ['lactic acid / lactate', 3.86]];
      const [pair, pka] = pick(acids);
      const A = step(0.05, 1, 0.05), HA = step(0.05, 1, 0.05);
      const ph = pka + Math.log10(A / HA);
      return { q: `A ${pair} buffer (pK<sub>a</sub> ${pka}) has <b>[base] = ${f(A, 2)} M</b> and <b>[acid] = ${f(HA, 2)} M</b>. What is its pH?`, answer: ph, unit: '', tol: 0.003, steps: ['pH = pK<sub>a</sub> + log([base]/[acid])', `pH = ${pka} + log(${f(A, 2)}/${f(HA, 2)}) = ${pka} + (${Math.log10(A / HA).toFixed(2)}) = <b>${ph.toFixed(2)}</b>`, 'When base = acid, pH = pK<sub>a</sub>. A buffer works best within 1 pH unit of its pK<sub>a</sub>.'] };
    },
  },
};


// ---------------- Generators matched to her instructor's study guides ----------------
const CODONS = (() => {
  const b = 'UCAG', aa = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
  const three = { F: 'Phe', L: 'Leu', S: 'Ser', Y: 'Tyr', '*': 'Stop', C: 'Cys', W: 'Trp', P: 'Pro', H: 'His', Q: 'Gln', R: 'Arg', I: 'Ile', M: 'Met', T: 'Thr', N: 'Asn', K: 'Lys', V: 'Val', A: 'Ala', D: 'Asp', E: 'Glu', G: 'Gly' };
  const t = {}; let i = 0;
  for (const x of b) for (const y of b) for (const z of b) t[x + y + z] = three[aa[i++]];
  return t;
})();
export { CODONS };

const IONIC = [
  ['NaCl', 'sodium chloride'], ['K2O', 'potassium oxide'], ['MgF2', 'magnesium fluoride'], ['CaCl2', 'calcium chloride'], ['Al2O3', 'aluminum oxide'],
  ['Na2S', 'sodium sulfide'], ['MgO', 'magnesium oxide'], ['LiBr', 'lithium bromide'], ['AlCl3', 'aluminum chloride'], ['Ca3N2', 'calcium nitride'],
  ['BaCO3', 'barium carbonate'], ['Zn(NO3)2', 'zinc nitrate'], ['(NH4)2SO4', 'ammonium sulfate'], ['Mg3(PO4)2', 'magnesium phosphate'], ['KNO3', 'potassium nitrate'],
  ['NaHCO3', 'sodium bicarbonate'], ['Ca(OH)2', 'calcium hydroxide'], ['NaC2H3O2', 'sodium acetate'], ['KClO3', 'potassium chlorate'], ['NaCN', 'sodium cyanide'], ['Li2CO3', 'lithium carbonate'], ['MgSO4', 'magnesium sulfate'], ['K3PO4', 'potassium phosphate'], ['NH4Cl', 'ammonium chloride'],
  ['Cu2SO4', 'copper(I) sulfate'], ['CuCl2', 'copper(II) chloride'], ['FeCl3', 'iron(III) chloride'], ['FeO', 'iron(II) oxide'], ['Fe2O3', 'iron(III) oxide'], ['SnBr4', 'tin(IV) bromide'], ['SnF2', 'tin(II) fluoride'], ['PbO2', 'lead(IV) oxide'], ['PbCl2', 'lead(II) chloride'], ['Fe(OH)2', 'iron(II) hydroxide'], ['FeSO4', 'iron(II) sulfate'],
];
const COVALENT = [
  ['SO3', 'sulfur trioxide'], ['SiCl4', 'silicon tetrachloride'], ['N2O5', 'dinitrogen pentoxide'], ['CO', 'carbon monoxide'], ['CO2', 'carbon dioxide'],
  ['N2O', 'dinitrogen monoxide'], ['PCl5', 'phosphorus pentachloride'], ['CCl4', 'carbon tetrachloride'], ['SF6', 'sulfur hexafluoride'], ['NO2', 'nitrogen dioxide'], ['P2O5', 'diphosphorus pentoxide'], ['SO2', 'sulfur dioxide'], ['NCl3', 'nitrogen trichloride'], ['OF2', 'oxygen difluoride'], ['N2O4', 'dinitrogen tetroxide'],
];
const MULTI = { Cu: 'copper', Fe: 'iron', Sn: 'tin', Pb: 'lead' };
function namingSteps(fm, name) {
  const cov = COVALENT.some(([f]) => f === fm);
  if (cov) return ['Two nonmetals: a covalent (molecular) compound, so use Greek prefixes for how many atoms of each.', 'First element: prefix only if there is more than one (no "mono" on the first). Second element: prefix + stem + "ide".', 'Drop the extra vowel: "pentoxide", not "pentaoxide"; "monoxide", not "monooxide".', `Answer: <b>${name}</b> = ${sub(fm)}`];
  const metal = Object.keys(MULTI).find((m) => fm.startsWith(m));
  return [
    'A metal with a nonmetal or polyatomic ion: an ionic compound. No prefixes. Name the cation, then the anion.',
    metal ? `${MULTI[metal]} is one of the four multivalent metals (Cu, Fe, Pb, Sn), so its charge goes in Roman numerals. Find it from the anion charges, which must cancel the metal's.` : 'This metal has only one common charge, so no Roman numeral.',
    /\(|NH4|CO3|NO3|SO4|PO4|HCO3|OH|C2H3O2|ClO3|CN/.test(fm) ? 'A polyatomic ion keeps its own name (sulfate, nitrate, phosphate...). Use parentheses when you need more than one of it.' : 'A single-atom anion uses its stem + "ide" (chloride, oxide, sulfide).',
    'Check the formula: total positive charge = total negative charge, in the lowest whole-number ratio.',
    `Answer: <b>${name}</b> = ${sub(fm)}`,
  ];
}

const ALKANES = ['meth', 'eth', 'prop', 'but', 'pent', 'hex', 'hept', 'oct', 'non', 'dec'];

export const BALANCE = [
  ['PbCl2 + AgNO3 → Pb(NO3)2 + AgCl', [1, 2, 1, 2], 'double replacement'],
  ['NH3 + HCl → NH4Cl', [1, 1, 1], 'combination (synthesis)'],
  ['AlCl3 + Na2SO4 → Al2(SO4)3 + NaCl', [2, 3, 1, 6], 'double replacement'],
  ['Zn + S8 → ZnS', [8, 1, 8], 'combination (synthesis)'],
  ['Al2S3 → Al + S8', [8, 16, 3], 'decomposition'],
  ['H2SO4 + Fe → H2 + FeSO4', [1, 1, 1, 1], 'single replacement'],
  ['C12H22O11 + O2 → CO2 + H2O', [1, 12, 12, 11], 'combustion'],
  ['H2 + O2 → H2O', [2, 1, 2], 'combination (synthesis)'],
  ['N2 + H2 → NH3', [1, 3, 2], 'combination (synthesis)'],
  ['CH4 + O2 → CO2 + H2O', [1, 2, 1, 2], 'combustion'],
  ['C3H8 + O2 → CO2 + H2O', [1, 5, 3, 4], 'combustion'],
  ['C6H12O6 + O2 → CO2 + H2O', [1, 6, 6, 6], 'combustion (cellular respiration)'],
  ['H2O2 → H2O + O2', [2, 2, 1], 'decomposition'],
  ['KClO3 → KCl + O2', [2, 2, 3], 'decomposition'],
  ['Na + Cl2 → NaCl', [2, 1, 2], 'combination (synthesis)'],
  ['Mg + HCl → MgCl2 + H2', [1, 2, 1, 1], 'single replacement'],
  ['Fe + O2 → Fe2O3', [4, 3, 2], 'combination (synthesis)'],
  ['Al + CuSO4 → Al2(SO4)3 + Cu', [2, 3, 1, 3], 'single replacement'],
  ['AgNO3 + NaCl → AgCl + NaNO3', [1, 1, 1, 1], 'double replacement'],
  ['H2SO4 + NaOH → Na2SO4 + H2O', [1, 2, 1, 2], 'double replacement (neutralization)'],
  ['CaCO3 → CaO + CO2', [1, 1, 1], 'decomposition'],
  ['C2H6 + O2 → CO2 + H2O', [2, 7, 4, 6], 'combustion'],
  ['Al2(SO4)3 + BaCl2 → BaSO4 + AlCl3', [1, 3, 3, 2], 'double replacement'],
  ['NaHCO3 + HCl → NaCl + H2O + CO2', [1, 1, 1, 1, 1], 'double replacement (acid + bicarbonate)'],
];

const NUCLIDES = [
  ['Rn', 198, 'alpha'], ['Ra', 224, 'alpha'], ['Am', 241, 'alpha'], ['U', 238, 'alpha'], ['Po', 210, 'alpha'], ['Ra', 226, 'alpha'],
  ['U', 237, 'beta'], ['Mn', 56, 'beta'], ['Cu', 66, 'beta'], ['I', 131, 'beta'], ['C', 14, 'beta'], ['P', 32, 'beta'], ['Sr', 90, 'beta'], ['Co', 60, 'beta'],
  ['Si', 26, 'positron'], ['F', 18, 'positron'], ['Mg', 23, 'positron'], ['C', 11, 'positron'], ['N', 13, 'positron'], ['O', 15, 'positron'],
];
const SYM = (z) => Object.values(BY_SYMBOL).find((e) => e.z === z);

const REDOX = [
  ['3 Hg<sup>2+</sup> + 2 Fe → 3 Hg + 2 Fe<sup>3+</sup>', 'Fe', 'Hg2+', 'Fe goes from 0 to 3+ (loses 3 e-). Hg2+ goes from 2+ to 0 (gains 2 e-).'],
  ['2 As + 3 Cl<sub>2</sub> → 2 AsCl<sub>3</sub>', 'As', 'Cl2', 'As goes from 0 to 3+ (loses e-). Each Cl goes from 0 to 1- (gains e-).'],
  ['4 Fe + 3 O<sub>2</sub> → 2 Fe<sub>2</sub>O<sub>3</sub>', 'Fe', 'O2', 'Fe goes from 0 to 3+; O goes from 0 to 2-.'],
  ['Ca + S → CaS', 'Ca', 'S', 'Ca goes from 0 to 2+; S goes from 0 to 2-.'],
  ['Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu', 'Zn', 'Cu2+', 'Zn loses 2 e- (0 to 2+); Cu2+ gains 2 e- (2+ to 0).'],
  ['2 Na + Cl<sub>2</sub> → 2 NaCl', 'Na', 'Cl2', 'Na goes from 0 to 1+; Cl goes from 0 to 1-.'],
  ['Mg + 2 H<sup>+</sup> → Mg<sup>2+</sup> + H<sub>2</sub>', 'Mg', 'H+', 'Mg goes from 0 to 2+; H+ goes from 1+ to 0.'],
  ['2 Mg + O<sub>2</sub> → 2 MgO', 'Mg', 'O2', 'Mg goes from 0 to 2+; O goes from 0 to 2-.'],
];

const ACIDS = [
  ['HCl', 'hydrochloric acid'], ['HBr', 'hydrobromic acid'], ['HF', 'hydrofluoric acid'], ['HI', 'hydroiodic acid'], ['H2S', 'hydrosulfuric acid'],
  ['H2SO4', 'sulfuric acid'], ['H2SO3', 'sulfurous acid'], ['HNO3', 'nitric acid'], ['HNO2', 'nitrous acid'], ['H3PO4', 'phosphoric acid'], ['H2CO3', 'carbonic acid'], ['HClO3', 'chloric acid'], ['HClO2', 'chlorous acid'], ['HClO4', 'perchloric acid'], ['HC2H3O2', 'acetic acid'],
];

Object.assign(GENERATORS, {
  'sci-notation': {
    title: 'Scientific notation', unit: 'measurement', lesson: 'units',
    make() {
      const e = randInt(-6, 7), m = step(1, 9.99, 0.01);
      const x = Number((m * 10 ** e).toPrecision(3));
      const plain = Math.abs(e) <= 6 ? x.toLocaleString('en-US', { maximumFractionDigits: 10, useGrouping: true }) : x.toString();
      return { q: `Write <b>${plain}</b> in scientific notation with three significant figures. Type it like 4.56e-4.`, answer: x, unit: '', tol: 0.0005, steps: [`Move the decimal point until one nonzero digit is in front of it: ${m.toFixed(2)}.`, `You moved it ${Math.abs(e)} place${Math.abs(e) === 1 ? '' : 's'} ${e >= 0 ? 'to the left, so the exponent is positive' : 'to the right, so the exponent is negative'}.`, `Answer: <b>${m.toFixed(2)} × 10<sup>${e}</sup></b>`, 'Big numbers (10 or more) get positive exponents; small numbers (less than 1) get negative exponents.'] };
    },
  },
  'sig-calc': {
    title: 'Significant figures in calculations', unit: 'measurement', lesson: 'units', tol: 1e-9,
    make() {
      // Each operand is a measurement written as a string with its intended digits, so a
      // trailing zero like 0.100 stays visible and counts. Whole numbers ending in 0 are
      // skipped because their sig figs are ambiguous.
      const kinds = [[1, 99, 0.1], [1, 9.9, 0.01], [11, 999, 1], [0.011, 0.99, 0.001], [1, 99, 0.01]];
      const measure = () => {
        const [lo, hi, s] = pick(kinds);
        let t;
        do { t = step(lo, hi, s).toFixed(placesOf(s)); } while (!t.includes('.') && t.endsWith('0'));
        return t;
      };
      const as = measure(), bs = measure();
      const a = Number(as), b = Number(bs);
      const sfOf = (t) => t.replace('.', '').replace(/^0+/, '').length;
      const dpOf = (t) => (t.split('.')[1] || '').length;
      if (Math.random() < 0.5) {
        const op = pick(['×', '÷']);
        const raw = op === '×' ? a * b : a / b;
        const n = Math.min(sfOf(as), sfOf(bs));
        const ans = Number(raw.toPrecision(n));
        return { q: `Calculate and round correctly: <b>${as} ${op} ${bs}</b>`, answer: ans, unit: '', steps: ['Multiplying or dividing: the answer keeps as many <b>significant figures</b> as the measurement with the fewest.', `${as} has ${sfOf(as)}; ${bs} has ${sfOf(bs)}. So keep ${n}.`, `Calculator: ${raw.toPrecision(8)}. Rounded to ${n} sig figs: <b>${sig(ans, n)}</b>`] };
      }
      const op = pick(['+', '−']);
      const raw = op === '+' ? a + b : a - b;
      const d = Math.min(dpOf(as), dpOf(bs));
      const ans = Number(raw.toFixed(d));
      return { q: `Calculate and round correctly: <b>${as} ${op} ${bs}</b>`, answer: ans, unit: '', steps: ['Adding or subtracting: the answer keeps as many <b>decimal places</b> as the measurement with the fewest.', `${as} has ${dpOf(as)} decimal place${dpOf(as) === 1 ? '' : 's'}; ${bs} has ${dpOf(bs)}. So keep ${d}.`, `Calculator: ${Number(raw.toFixed(6))}. Rounded: <b>${ans.toFixed(d)}</b>`] };
    },
  },
  'english-metric': {
    title: 'English to metric conversions', unit: 'measurement', lesson: 'units',
    make() {
      const sets = [
        ['in', 'cm', 2.54, '1 in = 2.54 cm', step(0.5, 72, 0.1)], ['cm', 'in', 1 / 2.54, '1 in = 2.54 cm', step(1, 200, 1)],
        ['lb', 'kg', 1 / 2.205, '1 kg = 2.205 lb', step(5, 300, 1)], ['kg', 'lb', 2.205, '1 kg = 2.205 lb', step(1, 150, 0.1)],
        ['lb', 'g', 454, '1 lb = 454 g', step(0.2, 10, 0.1)], ['qt', 'mL', 946, '1 qt = 946 mL', step(0.5, 6, 0.5)],
        ['L', 'qt', 1.06, '1 L = 1.06 qt', step(0.5, 5, 0.1)], ['gal', 'L', 3.785, '1 gal = 4 qt and 1 L = 1.06 qt (so 1 gal = 3.785 L)', step(0.5, 5, 0.5)],
        ['m', 'in', 39.4, '1 m = 39.4 in', step(0.5, 3, 0.1)], ['oz', 'g', 28.35, '1 lb = 16 oz and 1 lb = 454 g (so 1 oz = 28.35 g)', step(1, 16, 1)],
        ['ft', 'm', 12 * 2.54 / 100, '1 ft = 12 in and 1 in = 2.54 cm', step(1, 20, 0.5)], ['tsp', 'mL', 5, '1 tsp = 5 mL (medication measure)', step(0.5, 4, 0.5)],
      ];
      const [from, to, k, fact, v] = pick(sets);
      const ans = v * k;
      return { q: `Convert <b>${f(v, 3)} ${from}</b> to ${to}.`, answer: ans, unit: to, steps: [`Conversion factor: ${fact}.`, `Write it as a fraction with ${from} on the bottom so ${from} cancels.`, `${f(v, 3)} ${from} × (${to} per ${from}) = <b>${f(ans, 3)} ${to}</b>`, 'Chain several factors if there is no direct one (for example ft → in → cm → m).'] };
    },
  },
  'specific-gravity': {
    title: 'Specific gravity', unit: 'measurement', lesson: 'health',
    make() {
      const d = step(0.7, 1.4, 0.001);
      if (Math.random() < 0.5) return { q: `A liquid has a density of <b>${d.toFixed(3)} g/mL</b>. What is its specific gravity? (Water = 1.00 g/mL)`, answer: d, unit: '(no units)', steps: ['SG = density of substance / density of water', `SG = ${d.toFixed(3)} g/mL / 1.00 g/mL = <b>${d.toFixed(3)}</b>`, 'The units cancel, so specific gravity has no units. Normal urine SG is about 1.005 to 1.030: higher means concentrated urine (dehydration).'] };
      const V = step(10, 100, 1), m = d * V;
      return { q: `A ${V} mL urine sample has a mass of <b>${f(m, 4)} g</b>. What is its specific gravity?`, answer: d, unit: '(no units)', steps: [`Density = ${f(m, 4)} g / ${V} mL = ${d.toFixed(3)} g/mL`, `SG = ${d.toFixed(3)} / 1.00 = <b>${d.toFixed(3)}</b>`, `Normal urine is about 1.005 to 1.030. This is ${d > 1.03 ? 'high (concentrated, think dehydration)' : d < 1.005 ? 'low (very dilute)' : 'in the normal range'}.`] };
    },
  },
  'percent-mm': {
    title: 'Percent concentration (m/m, m/v, v/v)', unit: 'solutions', lesson: 'concentration',
    make() {
      const kind = pick(['mm', 'mv', 'vv']);
      if (kind === 'mm') { const g = step(0.2, 20, 0.001), w = step(20, 200, 0.1); const ans = (g / (g + w)) * 100; return { q: `<b>${g.toFixed(3)} g</b> of KCl is dissolved in <b>${w.toFixed(1)} g</b> of water. What is the percent concentration (m/m)?`, answer: ans, unit: '%', steps: ['% (m/m) = mass of solute / mass of SOLUTION × 100', `Mass of solution = solute + solvent = ${g.toFixed(3)} + ${w.toFixed(1)} = ${(g + w).toFixed(3)} g`, `% = ${g.toFixed(3)} / ${(g + w).toFixed(3)} × 100 = <b>${f(ans, 3)}%</b>`, 'Common mistake: dividing by the mass of water only.'] }; }
      if (kind === 'mv') { const g = step(1, 50, 0.5), mL = pick([50, 100, 250, 500]); const ans = (g / mL) * 100; return { q: `<b>${g} g</b> of glucose is dissolved to make <b>${mL} mL</b> of solution. What is the percent (m/v)?`, answer: ans, unit: '%', steps: ['% (m/v) = grams of solute / mL of solution × 100', `% = ${g} g / ${mL} mL × 100 = <b>${f(ans, 3)}%</b>`] }; }
      const a = step(5, 100, 1), tot = a + step(10, 400, 5); const ans = (a / tot) * 100;
      return { q: `<b>${a} mL</b> of isopropyl alcohol is diluted with water to a total of <b>${tot} mL</b>. What is the percent (v/v)?`, answer: ans, unit: '%', steps: ['% (v/v) = mL of solute / mL of solution × 100', `% = ${a} / ${tot} × 100 = <b>${f(ans, 3)}%</b>`, 'Rubbing alcohol is usually 70% (v/v) isopropyl alcohol.'] };
    },
  },
  'atoms-in-mass': {
    title: 'Counting atoms in a mass of compound', unit: 'stoich', lesson: 'mass',
    make() {
      const list = [['C14H18N2O5', 'aspartame', 'H'], ['C6H12O6', 'glucose', 'C'], ['C9H8O4', 'aspirin', 'O'], ['C8H9NO2', 'acetaminophen', 'H'], ['C12H22O11', 'sucrose', 'O'], ['H2O', 'water', 'H'], ['C2H5OH', 'ethanol', 'H']];
      const [fm, name, el] = pick(list);
      const g = step(5, 300, 1), M = mm(fm);
      const n = molarMass(fm).counts[el];
      const atoms = (g / M) * n * 6.022e23;
      const exp = Math.floor(Math.log10(atoms));
      return { q: `How many atoms of <b>${el}</b> are in <b>${g} g of ${name}</b> (${sub(fm)})? Give the coefficient in front of 10<sup>${exp}</sup>.`, answer: atoms / 10 ** exp, unit: `× 10^${exp}`, steps: [mmSteps(fm), `${g} g × ${frac('1 mol', `${M.toFixed(2)} g`)} = ${f(g / M, 3)} mol ${name}`, `Each molecule has ${n} ${el} atom${n > 1 ? 's' : ''}: × ${frac(`${n} mol ${el}`, `1 mol ${name}`)} = ${f((g / M) * n, 3)} mol ${el}`, `× 6.022 × 10<sup>23</sup> = <b>${sci(atoms, 3)} atoms of ${el}</b>`] };
    },
  },
  'nuclear-eq': {
    title: 'Nuclear decay equations', unit: 'atoms', lesson: 'nuclear', text: true,
    make() {
      const [sym, A, mode] = pick(NUCLIDES);
      const Z = BY_SYMBOL[sym].z;
      const [dA, dZ, particle] = mode === 'alpha' ? [-4, -2, '<sup>4</sup><sub>2</sub>He (alpha)'] : mode === 'beta' ? [0, 1, '<sup>0</sup><sub>-1</sub>e (beta)'] : [0, -1, '<sup>0</sup><sub>+1</sub>e (positron)'];
      const prod = SYM(Z + dZ), A2 = A + dA;
      return {
        q: `Complete the equation for <b>${mode === 'positron' ? 'positron emission from' : `${mode} decay of`} ${BY_SYMBOL[sym].name}-${A}</b>. Type the product like <span class="formula">Po-214</span>.`,
        answer: `${prod.symbol}-${A2}`, accept: [`${prod.name}-${A2}`, `${A2}${prod.symbol}`, `${prod.symbol}${A2}`], unit: '',
        steps: [
          `Start: <sup>${A}</sup><sub>${Z}</sub>${sym} → ? + ${particle}`,
          `Mass numbers (top) must add up: ${A} = ? + ${mode === 'alpha' ? 4 : 0}, so the product's mass number is ${A2}.`,
          `Atomic numbers (bottom) must add up: ${Z} = ? + (${mode === 'alpha' ? 2 : mode === 'beta' ? -1 : 1}), so the product's atomic number is ${Z + dZ}.`,
          `Atomic number ${Z + dZ} is ${prod.name}: <b><sup>${A2}</sup><sub>${Z + dZ}</sub>${prod.symbol}</b>`,
          mode === 'alpha' ? 'Alpha: mass number drops 4, atomic number drops 2.' : mode === 'beta' ? 'Beta: a neutron turns into a proton, so the atomic number goes UP 1 and the mass number stays the same.' : 'Positron: a proton turns into a neutron, so the atomic number goes DOWN 1 and the mass number stays the same.',
        ],
      };
    },
  },
  'naming': {
    title: 'Naming compounds and writing formulas', unit: 'compounds', lesson: 'ionic', text: true,
    make() {
      const [fm, name] = pick(Math.random() < 0.7 ? IONIC : COVALENT);
      if (Math.random() < 0.5) return { q: `Name this compound: <b>${sub(fm)}</b>`, answer: name, accept: [name.replace('bicarbonate', 'hydrogen carbonate')], unit: '', steps: namingSteps(fm, name) };
      return { q: `Write the formula for <b>${name}</b>. Type numbers normally (Al2O3).`, answer: fm, formula: true, unit: '', steps: namingSteps(fm, name) };
    },
  },
  'alkane-naming': {
    title: 'Naming hydrocarbons', unit: 'organic', lesson: 'hydrocarbons', text: true,
    make() {
      const n = randInt(1, 10), kind = n === 1 ? 'ane' : pick(['ane', 'ene', 'yne']);
      const H = kind === 'ane' ? 2 * n + 2 : kind === 'ene' ? 2 * n : 2 * n - 2;
      const name = (kind === 'ane' ? '' : n > 3 ? '1-' : '') + ALKANES[n - 1] + kind;
      const fm = `C${n === 1 ? '' : n}H${H}`;
      const family = { ane: 'alkane (single bonds only, saturated): CnH2n+2', ene: 'alkene (one C=C double bond, unsaturated): CnH2n', yne: 'alkyne (one C≡C triple bond, unsaturated): CnH2n-2' }[kind];
      if (Math.random() < 0.5) return { q: `What is the molecular formula of <b>${name}</b>? Type it like C3H8.`, answer: fm, formula: true, unit: '', steps: [`The stem "${ALKANES[n - 1]}" means ${n} carbon${n > 1 ? 's' : ''}.`, `The ending "-${kind}" means an ${family}.`, `H = ${kind === 'ane' ? `2(${n}) + 2` : kind === 'ene' ? `2(${n})` : `2(${n}) − 2`} = ${H}`, `Answer: <b>${sub(fm)}</b>`] };
      return { q: `Name the straight-chain hydrocarbon <b>${sub(fm)}</b>${kind !== 'ane' && n > 3 ? ' (the multiple bond starts at carbon 1)' : ''}.`, answer: name, accept: [name.replace('1-', '')], unit: '', steps: [`${n} carbons → stem "${ALKANES[n - 1]}".`, `Check the hydrogens: C${n} with ${H} H fits ${family}.`, `Answer: <b>${name}</b>${kind !== 'ane' && n > 3 ? ' (number the chain so the multiple bond gets the lowest number)' : ''}`, 'Stems: meth 1, eth 2, prop 3, but 4, pent 5, hex 6, hept 7, oct 8, non 9, dec 10.'] };
    },
  },
  'balance': {
    title: 'Balancing equations and reaction types', unit: 'reactions', lesson: 'equations', text: true, coeffs: true,
    make() {
      const [eq, co, type] = pick(BALANCE);
      const [lhs, rhs] = eq.split(' → ');
      let k = 0;
      const side = (x) => x.split(' + ').map((p) => { const c = co[k++]; return `${c === 1 ? '' : c + ' '}${sub(p)}`; }).join(' + ');
      const balanced = `${side(lhs)} → ${side(rhs)}`;
      return { q: `Balance: <b>${sub(eq)}</b><br>Type the coefficients in order, separated by commas (use 1 where there is no number).`, answer: co.join(','), unit: '', steps: [`Balanced: <b>${balanced}</b>`, `Coefficients in order: <b>${co.join(', ')}</b>`, `Reaction type: <b>${type}</b>.`, 'Method: balance metals first, then nonmetals, then H and O last. Treat a polyatomic ion that appears on both sides as one unit. Never change subscripts, only coefficients.', 'Check: count every atom on both sides. Mass is conserved.'] };
    },
  },
  'redox': {
    title: 'What is oxidized and what is reduced?', unit: 'reactions', lesson: 'redox', text: true,
    make() {
      const [eq, ox, red, why] = pick(REDOX);
      const askOx = Math.random() < 0.5;
      return { q: `In <b>${eq}</b>, which species is <b>${askOx ? 'oxidized' : 'reduced'}</b>?`, answer: askOx ? ox : red, accept: askOx ? [] : [red.replace(/[0-9+]+$/, '')], formula: true, unit: '', steps: [why, `Oxidized = loses electrons (charge goes up): <b>${ox}</b>. Reduced = gains electrons (charge goes down): <b>${red}</b>.`, 'OIL RIG: Oxidation Is Loss, Reduction Is Gain (of electrons). Also: oxidation = gain of O or loss of H; reduction = loss of O or gain of H.'] };
    },
  },
  'acid-naming': {
    title: 'Naming acids', unit: 'acids', lesson: 'theories', text: true,
    make() {
      const [fm, name] = pick(ACIDS);
      const binary = name.startsWith('hydro');
      const steps = binary ? ['No oxygen: a binary acid (hydrogen + a nonmetal, dissolved in water).', 'Pattern: "hydro" + nonmetal stem + "ic" + acid.'] : ['Contains oxygen from a polyatomic ion: an oxyacid. Do not name the hydrogen.', 'Ion ending "-ate" becomes "-ic acid"; ion ending "-ite" becomes "-ous acid". ("I ate something icky"; "spite is ous".)'];
      if (Math.random() < 0.5) return { q: `Name the acid <b>${sub(fm)}(aq)</b>.`, answer: name, unit: '', steps: [...steps, `Answer: <b>${name}</b>`] };
      return { q: `Write the formula for <b>${name}</b>.`, answer: fm, formula: true, accept: fm === 'HC2H3O2' ? ['CH3COOH'] : [], unit: '', steps: [...steps, `Answer: <b>${sub(fm)}</b>`] };
    },
  },
  'tonicity-dir': {
    title: 'Which way does water move?', unit: 'solutions', lesson: 'osmosis', text: true,
    make() {
      const sets = [['glucose', 1, 30], ['albumin', 1, 15], ['NaCl', 0.2, 10], ['starch', 1, 20], ['sucrose', 1, 25]];
      const [sol, lo, hi] = pick(sets);
      let a = step(lo, hi, lo < 1 ? 0.1 : 1), b = step(lo, hi, lo < 1 ? 0.1 : 1);
      if (a === b) b = a + (lo < 1 ? 0.5 : 5);
      const ans = a > b ? 'A' : 'B';
      return { q: `Two solutions are separated by a semipermeable membrane: <b>A = ${a}% ${sol}</b> and <b>B = ${b}% ${sol}</b>. Which compartment increases in volume? Type A or B.`, answer: ans, unit: '', steps: ['In osmosis, water moves toward the side with MORE solute (higher concentration), trying to dilute it.', `${ans} has the higher concentration (${Math.max(a, b)}% vs ${Math.min(a, b)}%).`, `So water flows into ${ans}, and <b>${ans}</b> gains volume.`, 'Remember: "salt sucks" (water follows solute).'] };
    },
  },
  'complement': {
    title: 'Complementary DNA and RNA strands', unit: 'nucleic', lesson: 'nucleotides', text: true,
    make() {
      const len = randInt(6, 12);
      const dna = Array.from({ length: len }, () => pick('ATGC'.split(''))).join('');
      const toRNA = Math.random() < 0.5;
      const pair = { A: toRNA ? 'U' : 'T', T: 'A', G: 'C', C: 'G' };
      const ans = dna.split('').map((b) => pair[b]).join('');
      return { q: `DNA strand: <b class="formula">${dna}</b>. Write the complementary <b>${toRNA ? 'mRNA' : 'DNA'}</b> strand.`, answer: ans, unit: '', steps: [`Pairing rules: ${toRNA ? 'DNA to RNA: A→U, T→A, G→C, C→G (RNA uses uracil instead of thymine)' : 'DNA to DNA: A pairs with T, G pairs with C'}.`, `${dna.split('').join('-')}<br>${ans.split('').join('-')}`, `Answer: <b class="formula">${ans}</b>`] };
    },
  },
  'translate': {
    title: 'Translating codons into amino acids', unit: 'nucleic', lesson: 'protein-synthesis', text: true,
    make() {
      const n = randInt(3, 5);
      const pickCodon = () => { let c; do c = Array.from({ length: 3 }, () => pick('UCAG'.split(''))).join(''); while (CODONS[c] === 'Stop'); return c; };
      const codons = Array.from({ length: n }, pickCodon);
      const ans = codons.map((c) => CODONS[c]);
      return { q: `Translate this mRNA into amino acids: <b class="formula">${codons.join('')}</b>. Type the three-letter names separated by spaces or dashes (for example Ser-Gly-Lys).`, answer: ans.join('-'), unit: '', steps: ['Split the mRNA into codons, three bases at a time, starting from the first base.', `${codons.join(' / ')}`, `Look up each codon in the genetic code table: ${codons.map((c, i) => `${c} = ${ans[i]}`).join(', ')}`, `Answer: <b>${ans.join('-')}</b>`, 'AUG (Met) is the start codon; UAA, UAG and UGA are stop codons.'] };
    },
  },
});
GENERATORS.kw.title = '[OH⁻], [H₃O⁺] and pH with Kw';
const kwMake = GENERATORS.kw.make;
GENERATORS.kw.make = function () {
  if (Math.random() < 0.5) return kwMake();
  const m = step(1, 9.9, 0.1), e = randInt(1, 12);
  const OH = m * 10 ** -e, poh = -Math.log10(OH), ph = 14 - poh;
  return { q: `[OH<sup>−</sup>] = <b>${f(m, 2)} × 10<sup>-${e}</sup> M</b>. What is the pH?`, answer: ph, unit: '', tol: 0.003, steps: ['Route 1: pOH = −log[OH<sup>−</sup>], then pH = 14 − pOH.', `pOH = −log(${f(m, 2)} × 10<sup>-${e}</sup>) = ${poh.toFixed(2)}`, `pH = 14.00 − ${poh.toFixed(2)} = <b>${ph.toFixed(2)}</b>`, `Route 2 gives the same: [H<sub>3</sub>O<sup>+</sup>] = 1 × 10<sup>−14</sup> / [OH<sup>−</sup>] = ${sci(1e-14 / OH, 2)} M, then take −log.`] };
};

function pickTwo(R) {
  const all = [...R.r, ...R.p];
  const a = pick(R.r);
  const b = pick(all.filter((x) => x !== a));
  return [a, b];
}

// Check a typed answer: accepts commas, spaces and an "x 10^n" or "e" exponent.
export function parseNumber(text) {
  let s = String(text).trim().replace(/,/g, '').replace(/\s+/g, '').replace(/−/g, '-');
  s = s.replace(/[×x*]10\^?/i, 'e');
  const m = s.match(/^[-+]?\d*\.?\d+(e[-+]?\d+)?/i);
  return m ? Number(m[0]) : NaN;
}
export function normText(t) {
  return String(t).trim().toLowerCase().replace(/[^a-z0-9]+/g, '');
}
const normFormula = (t) => String(t).replace(/[₀-₉]/g, (c) => String(c.charCodeAt(0) - 8320)).replace(/[\s^]/g, '');
export function isCorrect(gen, prob, text) {
  if (typeof prob.answer === 'string') {
    if (gen.coeffs) return String(text).split(/[^0-9]+/).filter(Boolean).join(',') === prob.answer;
    const cands = [prob.answer, ...(prob.accept || [])];
    if (prob.formula) return cands.some((a) => normFormula(a) === normFormula(text));
    return cands.some((a) => normText(a) === normText(text));
  }
  const v = parseNumber(text);
  if (!isFinite(v)) return false;
  const tol = prob.tol ?? gen.tol ?? 0.02;
  if (tol === 0) return Math.abs(v - prob.answer) < 1e-9;
  return Math.abs(v - prob.answer) <= Math.abs(prob.answer) * tol + 1e-12;
}
