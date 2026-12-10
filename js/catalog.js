// Course map for CHEM 1030 (Fundamentals of Chemistry) at Volunteer State Community College.
// Units follow the Fall 2026 syllabus topic order, which follows the chapters of her textbook:
// Frost & Deal, General, Organic, and Biological Chemistry, 4th ed. (Pearson).
//
// Lesson text is written fresh for this app. Nothing is copied from the textbook.
// `chapters` maps a unit to chapter numbers in each book in TEXTBOOKS; the unit page shows the
// chapter for whichever book is picked under Me.
//
// `test` groups units into the four lecture tests, matching her instructor's exam study guides
// (Exam 1: Ch 1-3; Exam 2: Ch 4-6 plus stoichiometry; Exam 3: Ch 7-9; Exam 4: Ch 10-12).

import measurement from '../content/measurement.js';
import atoms from '../content/atoms.js';
import compounds from '../content/compounds.js';
import organic from '../content/organic.js';
import reactions from '../content/reactions.js';
import stoich from '../content/stoich.js';
import carbs from '../content/carbs.js';
import attraction from '../content/attraction.js';
import solutions from '../content/solutions.js';
import acids from '../content/acids.js';
import proteins from '../content/proteins.js';
import nucleic from '../content/nucleic.js';
import metabolism from '../content/metabolism.js';

export const LEVELS = [
  { n: 1, name: 'Like I\'m 5', short: 'Age 5', desc: 'Everyday words, stories and comparisons. No jargon, no math.' },
  { n: 2, name: 'High school', short: 'High school', desc: 'Basic chemistry words, simple cause and effect, easy numbers.' },
  { n: 3, name: 'College', short: 'College', desc: 'What CHEM 1030 expects on exams: correct terms, rules and worked problems.' },
  { n: 4, name: 'Nursing', short: 'Nursing', desc: 'Dosage math, IV fluids, lab values, drugs and patient safety (NCLEX thinking).' },
  { n: 5, name: 'Expert', short: 'Expert', desc: 'Graduate and research depth: quantum and thermodynamic detail, mechanisms, open questions.' },
];

export const TEXTBOOKS = [
  { id: 'frost4', name: 'Frost & Deal, General, Organic, and Biological Chemistry 4e (her course book, in eLearn)', url: '' },
  { id: 'ball', name: 'Ball, Hill & Scott, The Basics of GOB Chemistry (free, LibreTexts)', url: 'https://chem.libretexts.org/Bookshelves/Introductory_Chemistry/The_Basics_of_General_Organic_and_Biological_Chemistry_(Ball_et_al.)' },
];
export const DEFAULT_BOOK = 'frost4';

export const TESTS = [
  { n: 1, name: 'Test 1', units: ['measurement', 'atoms', 'compounds'] },
  { n: 2, name: 'Test 2', units: ['organic', 'reactions', 'stoich', 'carbs'] },
  { n: 3, name: 'Test 3', units: ['attraction', 'solutions', 'acids'] },
  { n: 4, name: 'Test 4', units: ['proteins', 'nucleic', 'metabolism'] },
];

export const COURSES = [
  {
    id: 'chem1030',
    code: 'CHEM 1030',
    name: 'Fundamentals of Chemistry',
    note: 'Units follow the order of the Fall 2026 syllabus.',
    units: [
      { id: 'measurement', title: '1. Matter and Measurement', blurb: 'Scientific method, matter, metric system, significant figures, dimensional analysis and dosage math.', chapters: { frost4: '1', ball: '1' }, data: measurement },
      { id: 'atoms', title: '2. Atoms and Radioactivity', blurb: 'Atomic structure, isotopes, the periodic table, nuclear reactions, half-life, medical isotopes.', chapters: { frost4: '2', ball: '2, 11' }, data: atoms },
      { id: 'compounds', title: '3. Compounds: How Elements Combine', blurb: 'Electron arrangement, octet rule, ionic and covalent bonds, naming, shape, polarity, the mole.', chapters: { frost4: '3', ball: '3, 4, 6' }, data: compounds },
      { id: 'organic', title: '4. Introduction to Organic Compounds', blurb: 'Carbon skeletons, drawing structures, functional groups, isomers and why they matter in drugs.', chapters: { frost4: '4', ball: '12 to 15' }, data: organic },
      { id: 'reactions', title: '5. Chemical Reactions', blurb: 'Balancing equations, reaction types, redox, body reactions (hydrolysis, condensation, hydrogenation), energy and rates.', chapters: { frost4: '5', ball: '5, 7' }, data: reactions },
      { id: 'stoich', title: 'Supplement: Stoichiometry and the Mole', blurb: 'Mole ratios, grams to grams, limiting reactant and percent yield, step by step.', chapters: { frost4: 'supplement', ball: '6' }, data: stoich },
      { id: 'carbs', title: '6. Carbohydrates', blurb: 'Monosaccharides, ring forms, disaccharides, polysaccharides, hydrolysis, blood types.', chapters: { frost4: '6', ball: '16' }, data: carbs },
      { id: 'attraction', title: '7. Attractions, Gases, Solubility and Lipids', blurb: 'Intermolecular forces, states of matter, gas laws, solubility, fats, phospholipids and steroids.', chapters: { frost4: '7', ball: '8, 17' }, data: attraction },
      { id: 'solutions', title: '8. Solution Chemistry', blurb: 'Concentration, molarity, dilution, electrolytes, osmosis, diffusion, tonicity and dialysis.', chapters: { frost4: '8', ball: '9' }, data: solutions },
      { id: 'acids', title: '9. Acids, Bases and Buffers in the Body', blurb: 'Three acid-base theories, strength, pH, neutralization, buffers and blood gases.', chapters: { frost4: '9', ball: '10' }, data: acids },
      { id: 'proteins', title: '10. Proteins', blurb: 'Amino acids, peptide bonds, protein structure, denaturation and enzymes.', chapters: { frost4: '10', ball: '18' }, data: proteins },
      { id: 'nucleic', title: '11. Nucleic Acids', blurb: 'Nucleotides, DNA and RNA, the genetic code, protein synthesis, mutations and viruses.', chapters: { frost4: '11', ball: '19' }, data: nucleic },
      { id: 'metabolism', title: '12. Food as Fuel: Metabolism', blurb: 'ATP, glycolysis, the citric acid cycle, electron transport, fat and protein breakdown.', chapters: { frost4: '12', ball: '20' }, data: metabolism },
    ],
  },
];

export const allUnits = () => COURSES.flatMap((c) => c.units.map((u) => ({ ...u, course: c })));
export const findUnit = (id) => allUnits().find((u) => u.id === id);
export const readyUnits = () => allUnits().filter((u) => u.data);

export function findLesson(unitId, lessonId) {
  const unit = findUnit(unitId);
  if (!unit || !unit.data) return {};
  const idx = unit.data.lessons.findIndex((l) => l.id === lessonId);
  return { unit, lesson: unit.data.lessons[idx], index: idx };
}

// Stable, globally unique ids for SRS records.
export const cardId = (unitId, lessonId, i) => `${unitId}/${lessonId}/c${i}`;
export const questionKey = (unitId, q) => `${unitId}/${q.id}`;

export function unitCards(unit) {
  if (!unit.data) return [];
  return unit.data.lessons.flatMap((l) => (l.flashcards || []).map((c, i) => ({ ...c, id: cardId(unit.id, l.id, i), lesson: l, unit })));
}
export function unitQuestions(unit) {
  if (!unit.data) return [];
  return (unit.data.questions || []).map((q) => ({ ...q, key: questionKey(unit.id, q), unit }));
}
export const everyCard = () => readyUnits().flatMap(unitCards);
export const everyQuestion = () => readyUnits().flatMap(unitQuestions);
