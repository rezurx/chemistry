// Validates every content unit: structure, five depth levels, question answers, ids, and style rules.
import { COURSES } from '../js/catalog.js';
import { FIGURES } from '../content/figures.js';

let errors = 0;
const fail = (msg) => { errors++; console.error('✘ ' + msg); };
const EM_DASH = /\u2014/; // project style: no em dashes

function checkText(where, s) {
  if (typeof s !== 'string' || !s.trim()) fail(`${where}: empty text`);
  else if (EM_DASH.test(s)) fail(`${where}: contains an em dash`);
}

let units = 0, sections = 0, cards = 0, questions = 0, terms = 0;
for (const course of COURSES) {
  for (const unit of course.units) {
    const d = unit.data;
    if (!d) continue;
    units++;
    const lessonIds = new Set();
    const sectionIds = new Set();
    for (const l of d.lessons) {
      if (lessonIds.has(l.id)) fail(`${unit.id}: duplicate lesson id ${l.id}`);
      lessonIds.add(l.id);
      checkText(`${l.id} title`, l.title);
      checkText(`${l.id} summary`, l.summary);
      if (!l.objectives?.length) fail(`${l.id}: no objectives`);
      for (const s of l.sections) {
        sections++;
        if (sectionIds.has(s.id)) fail(`${unit.id}: duplicate section id ${s.id}`);
        sectionIds.add(s.id);
        if (!Array.isArray(s.levels) || s.levels.length !== 5) fail(`${l.id}/${s.id}: needs exactly 5 levels`);
        s.levels.forEach((t, i) => checkText(`${l.id}/${s.id} level ${i + 1}`, t));
        if (s.clinical) checkText(`${s.id} clinical`, s.clinical);
        if (s.remember) checkText(`${s.id} remember`, s.remember);
        if (s.figure && !FIGURES[s.figure]) fail(`${s.id}: unknown figure ${s.figure}`);
      }
      for (const c of l.flashcards || []) {
        cards++;
        checkText(`${l.id} card front`, c.front);
        checkText(`${l.id} card back`, c.back);
      }
    }
    const qids = new Set();
    for (const q of d.questions || []) {
      questions++;
      const w = `${unit.id}/${q.id}`;
      if (qids.has(q.id)) fail(`${w}: duplicate question id`);
      qids.add(q.id);
      if (!lessonIds.has(q.lesson)) fail(`${w}: unknown lesson ${q.lesson}`);
      if (!(q.level >= 1 && q.level <= 5)) fail(`${w}: bad level`);
      checkText(`${w} stem`, q.stem);
      checkText(`${w} explain`, q.explain);
      q.choices.forEach((c) => checkText(`${w} choice`, c));
      const ans = Array.isArray(q.answer) ? q.answer : [q.answer];
      if (q.type === 'mc' && Array.isArray(q.answer)) fail(`${w}: mc must have a single answer`);
      if (q.type === 'sata' && (!Array.isArray(q.answer) || q.answer.length < 2)) fail(`${w}: sata needs 2+ answers`);
      if (!ans.every((a) => Number.isInteger(a) && a >= 0 && a < q.choices.length)) fail(`${w}: answer index out of range`);
      if (new Set(q.choices).size !== q.choices.length) fail(`${w}: duplicate choices`);
    }
    for (const g of d.glossary || []) {
      terms++;
      if (!lessonIds.has(g.lesson)) fail(`glossary ${g.term}: unknown lesson ${g.lesson}`);
      checkText(`glossary ${g.term} say`, g.say);
      checkText(`glossary ${g.term} def`, g.def);
    }
    for (const [k, v] of Object.entries(d.spicy || {})) {
      if (!sectionIds.has(k)) fail(`spicy: unknown section ${k}`);
      checkText(`spicy ${k}`, v);
    }
    // Every lesson should have questions at several levels.
    for (const l of d.lessons) {
      const levels = new Set(d.questions.filter((q) => q.lesson === l.id).map((q) => q.level));
      if (levels.size < 4) fail(`${l.id}: questions cover only levels ${[...levels].join(',')}`);
    }
  }
}
// ---- Practice content: lab practical pins, case studies, TEAS extras ----
const { PRACTICAL, practicalEntries } = await import('../content/practice/practical.js');
const { CASES } = await import('../content/practice/cases.js');
const { TEAS_EXTRA } = await import('../content/practice/teas.js');
const figUnits = new Set();
for (const c of COURSES) for (const u of c.units) for (const l of u.data?.lessons || []) for (const s of l.sections) if (s.figure) figUnits.add(s.figure);
let pins = 0;
for (const fig of Object.keys(PRACTICAL)) {
  if (!FIGURES[fig]) { fail(`practical: unknown figure ${fig}`); continue; }
  if (!figUnits.has(fig)) fail(`practical ${fig}: figure is not used in any lesson`);
  const labels = [...FIGURES[fig].svg.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').trim());
  const answers = new Set();
  for (const e of practicalEntries(fig)) {
    pins++;
    const found = labels.some((_, i) => e.texts.every((t, j) => labels[i + j] === t));
    if (!found) fail(`practical ${fig}: label not found: ${e.texts.join(' / ')}`);
    if (answers.has(e.answer)) fail(`practical ${fig}: duplicate answer ${e.answer}`);
    answers.add(e.answer);
    checkText(`practical ${fig}`, e.answer);
  }
  if (answers.size < 3) fail(`practical ${fig}: needs at least 3 pins`);
}
const caseIds = new Set();
const unitIds = new Set(COURSES.flatMap((c) => c.units.map((u) => u.id)));
for (const c of CASES) {
  if (caseIds.has(c.id)) fail(`case ${c.id}: duplicate id`);
  caseIds.add(c.id);
  [c.title, c.intro, ...c.takeaways].forEach((t) => checkText(`case ${c.id}`, t));
  c.units.forEach((u) => unitIds.has(u) || fail(`case ${c.id}: unknown unit ${u}`));
  c.steps.forEach((s, i) => {
    [s.info, s.stem, s.explain, ...s.choices].forEach((t) => checkText(`case ${c.id} step ${i + 1}`, t));
    if (!(Number.isInteger(s.answer) && s.answer >= 0 && s.answer < s.choices.length)) fail(`case ${c.id} step ${i + 1}: bad answer`);
  });
}
const teasIds = new Set();
for (const q of TEAS_EXTRA) {
  if (teasIds.has(q.id)) fail(`teas ${q.id}: duplicate id`);
  teasIds.add(q.id);
  if (!['bio', 'chem', 'sci'].includes(q.topic)) fail(`teas ${q.id}: bad topic`);
  [q.stem, q.explain, ...q.choices].forEach((t) => checkText(`teas ${q.id}`, t));
  if (!(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.choices.length)) fail(`teas ${q.id}: bad answer`);
}
const teasCount = (t) => TEAS_EXTRA.filter((q) => q.topic === t).length;
if (teasCount('bio') < 10 || teasCount('chem') < 9 || teasCount('sci') < 9) fail('teas: not enough questions for a mock exam');
console.log(`Practice: ${Object.keys(PRACTICAL).length} lab diagrams (${pins} pins), ${CASES.length} cases, ${TEAS_EXTRA.length} TEAS extra questions.`);

// ---- Math practice generators: every problem type must produce clean, self-consistent problems ----
const { GENERATORS, isCorrect, BALANCE } = await import('../js/problems.js');
const { parseFormula } = await import('../content/elements.js');
const lessonOf = new Map();
for (const c of COURSES) for (const u of c.units) for (const l of u.data?.lessons || []) lessonOf.set(`${u.id}/${l.id}`, true);
for (const [id, g] of Object.entries(GENERATORS)) {
  if (!lessonOf.has(`${g.unit}/${g.lesson}`)) fail(`generator ${id}: unknown unit/lesson ${g.unit}/${g.lesson}`);
  for (let i = 0; i < 200; i++) {
    const p = g.make();
    const txt = p.q + ' ' + p.steps.join(' ');
    const okAns = typeof p.answer === 'string' ? p.answer.length > 0 : Number.isFinite(p.answer);
    if (!okAns || /undefined|\bNaN\b|Infinity|\[object/.test(txt)) { fail(`generator ${id}: bad output: ${txt.slice(0, 120)}`); break; }
    if (EM_DASH.test(txt)) { fail(`generator ${id}: em dash`); break; }
    if (/\d\.\d*(0{8,}|9{8,})\d/.test(p.q.replace(/<[^>]+>/g, ''))) { fail(`generator ${id}: floating-point garbage in question: ${p.q.slice(0, 120)}`); break; }
    if (!isCorrect(g, p, String(p.answer))) { fail(`generator ${id}: its own answer is graded wrong`); break; }
  }
}
for (const [eq, co] of BALANCE) {
  const [l, r] = eq.split(' → ');
  const cnt = {}; let k = 0;
  for (const s of l.split(' + ')) { const c = co[k++]; for (const [e, n] of Object.entries(parseFormula(s))) cnt[e] = (cnt[e] || 0) + n * c; }
  for (const s of r.split(' + ')) { const c = co[k++]; for (const [e, n] of Object.entries(parseFormula(s))) cnt[e] = (cnt[e] || 0) - n * c; }
  if (k !== co.length || Object.values(cnt).some((v) => v !== 0)) fail(`balance: ${eq} is not balanced by ${co.join(', ')}`);
}
console.log(`Math practice: ${Object.keys(GENERATORS).length} problem types, ${BALANCE.length} balancing equations checked.`);

console.log(`Checked ${units} unit(s), ${sections} sections x 5 levels, ${cards} flashcards, ${questions} questions, ${terms} glossary terms.`);
if (errors) { console.error(`${errors} problem(s) found.`); process.exit(1); }
console.log('✔ Content OK');

// Every app file must be precached by the service worker so the app works offline.
import { readFileSync, readdirSync, statSync } from 'node:fs';
const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
const walk = (dir) => readdirSync(new URL(dir, import.meta.url)).flatMap((f) => {
  const rel = `${dir}${f}`;
  return statSync(new URL(rel, import.meta.url)).isDirectory() ? walk(rel + '/') : [rel];
});
const missing = [...walk('../js/'), ...walk('../content/')].map((p) => p.replace('../', '')).filter((p) => !sw.includes(`'${p}'`));
if (missing.length) { console.error('✘ Not in sw.js ASSETS: ' + missing.join(', ')); process.exit(1); }
console.log('✔ Service worker precaches all app files');
