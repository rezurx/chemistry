// Diagram drill: "name that part".
// For each figure, list the labels that name a part. In the drill those labels are
// replaced by numbered pins, and the student names each pin (multiple choice or typed).
// Entry forms:
//   'Text'                      label text is the answer
//   ['Text', 'Answer']          label text, cleaner answer
//   { t: ['Line 1', 'Line 2'], a: 'Answer' }   a label split across lines
//   Multi-line entries are matched first; a single-text entry then pins every remaining
//   label with exactly that text (so a repeated label never gives the answer away).
// alt: other accepted spellings for typed answers.

export const PRACTICAL = {
  matterTree: ['Pure substance', 'Mixture', 'Element', 'Compound', 'Homogeneous', 'Heterogeneous'],
  phaseChanges: ['melting', 'freezing', 'vaporization', 'condensation', 'sublimation', 'deposition'],
  atom: ['nucleus', 'electron', 'proton', 'neutron', ['energy level (shell)', 'Energy level (shell)']],
  periodicRegions: ['Alkali metals', 'Alkaline earth metals', 'Transition metals', 'Metalloids', 'Halogens', 'Noble gases', 'Lanthanides', 'Actinides'],
  radiation: [{ t: 'alpha particle', a: 'Alpha particle', alt: ['alpha'] }, { t: 'beta particle', a: 'Beta particle', alt: ['beta'] }, { t: 'gamma ray', a: 'Gamma ray', alt: ['gamma'] }],
  vsepr: [['linear', 'Linear'], ['trigonal planar', 'Trigonal planar'], ['tetrahedral', 'Tetrahedral'], ['trigonal pyramidal', 'Trigonal pyramidal'], ['bent', 'Bent']],
  water: [['partial negative charge on O', 'Partial negative charge (δ-)'], ['partial positive charges on H', 'Partial positive charge (δ+)'], ['hydrogen bond', 'Hydrogen bond']],
  functionalGroups: ['alcohol', 'ether', 'aldehyde', 'ketone', 'carboxylic acid', 'ester', 'amine', 'amide', 'thiol', 'phosphate'],
  energy: ['reactants', 'products', 'transition state', { t: ['activation', 'energy'], a: 'Activation energy' }],
  glucoseRing: [['C1', 'C1 (anomeric carbon)'], ['C4', 'C4'], ['C5', 'C5'], ['(C6)', 'C6 (CH2OH)']],
  triglyceride: [['glycerol', 'Glycerol'], ['ester bond', 'Ester bond'], ['saturated fatty acid (straight, packs tightly)', 'Saturated fatty acid'], ['unsaturated: a cis C=C makes a kink', 'Unsaturated fatty acid (cis kink)']],
  membrane: [['hydrophilic head', 'Phospholipid head (hydrophilic)'], ['hydrophobic tails', 'Fatty acid tails (hydrophobic)'], 'channel protein', 'cholesterol', 'glycoprotein', 'peripheral protein'],
  dialysis: ['membrane', 'urea', 'creatinine', 'protein', 'blood cells'],
  aminoAcid: ['amino group', 'carboxyl group', { t: ['side chain', '(R group)'], a: 'Side chain (R group)', alt: ['R group', 'side chain'] }, 'alpha carbon'],
  proteinLevels: ['Primary', 'Secondary', 'Tertiary', 'Quaternary'],
  enzyme: ['active site', 'substrate', ['enzyme-substrate complex', 'Enzyme-substrate complex']],
  nucleotide: ['phosphate', { t: ['deoxyribose (DNA)', 'or ribose (RNA)'], a: 'Sugar (deoxyribose or ribose)', alt: ['sugar', 'deoxyribose', 'ribose'] }, 'nitrogenous base', ['sugar-phosphate backbone on the outside', 'Sugar-phosphate backbone']],
  dogma: ['transcription', 'translation', 'replication'],
  atp: ['adenine', 'ribose', ['high-energy bond', 'High-energy phosphate bond']],
  metabolismMap: ['Pyruvate', 'Acetyl CoA', { t: ['Citric acid', 'cycle'], a: 'Citric acid cycle', alt: ['Krebs cycle', 'TCA cycle'] }, { t: 'Glycolysis', a: 'Glycolysis' }, 'Beta-oxidation', 'Deamination', ['Lactate (no O2)', 'Lactate']],
};

export function practicalEntries(figId) {
  return (PRACTICAL[figId] || []).map((e) => {
    if (typeof e === 'string') return { texts: [e], answer: cap(e), alt: [] };
    if (Array.isArray(e)) return { texts: [e[0]], answer: e[1], alt: [] };
    const texts = Array.isArray(e.t) ? e.t : [e.t];
    return { texts, answer: e.a || cap(texts[0]), alt: e.alt || [] };
  });
}
const cap = (s) => s[0].toUpperCase() + s.slice(1);
