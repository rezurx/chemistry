// Supplement: Stoichiometry and the Mole (her Exam 2 adds stoichiometry to Ch 4-6).
// Emphasis: mole ratios from balanced equations, gram-to-gram conversions through moles,
// limiting reactant, theoretical and percent yield. Calculator rules: TI-30 only, show all work.

const ratios = {
  id: 'ratios',
  title: 'Mole ratios',
  summary: 'The coefficients in a balanced equation are a recipe in moles. Mole ratios let you predict how much of anything is used or made.',
  objectives: [
    'Write mole ratios from a balanced equation.',
    'Convert moles of one substance to moles of another.',
  ],
  sections: [
    {
      id: 'mole-ratios',
      title: 'Reading an equation as a recipe',
      practice: ['mole-ratio'],
      levels: [
        `<p>A recipe says 2 cups of flour for every 1 egg. If you use 4 cups of flour, you need 2 eggs. Chemical equations work the same way: the big numbers tell you how many of each thing go together.</p>`,
        `<p>In 2H<sub>2</sub> + O<sub>2</sub> → 2H<sub>2</sub>O, the coefficients say <b>2 mol H<sub>2</sub> react with 1 mol O<sub>2</sub> to make 2 mol H<sub>2</sub>O</b>.</p>
         <p>A <b>mole ratio</b> is a conversion factor made from those numbers, like (2 mol H<sub>2</sub>O / 1 mol O<sub>2</sub>).</p>
         <p>Example: how many moles of water from 3.0 mol O<sub>2</sub>? 3.0 mol O<sub>2</sub> × (2 mol H<sub>2</sub>O / 1 mol O<sub>2</sub>) = <b>6.0 mol H<sub>2</sub>O</b>.</p>`,
        `<p><b>Method</b> (always start from a balanced equation):</p>
         <ol><li>Write what you have (moles of A).</li>
         <li>Multiply by the mole ratio (moles of B / moles of A), with the unit you want on top and the unit you are canceling on the bottom.</li>
         <li>Check that units cancel and the answer makes sense (if the ratio is 1 : 3, the B amount should be 3 times bigger).</li></ol>
         <p>Worked example: N<sub>2</sub> + 3H<sub>2</sub> → 2NH<sub>3</sub>. How many moles of H<sub>2</sub> react with 0.60 mol N<sub>2</sub>?<br>
         0.60 mol N<sub>2</sub> × (3 mol H<sub>2</sub> / 1 mol N<sub>2</sub>) = <b>1.8 mol H<sub>2</sub></b>.</p>
         <p>Mole ratios work only in <b>moles</b> (or molecules), never directly in grams, because different substances have different masses per mole.</p>`,
        `<ul><li>Glucose oxidation, C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub> → 6CO<sub>2</sub> + 6H<sub>2</sub>O, has a CO<sub>2</sub> : O<sub>2</sub> ratio of 1.0. That ratio is the <b>respiratory quotient (RQ)</b>. Fat oxidation has an RQ near 0.7. Overfeeding carbohydrates (RQ above 1) increases CO<sub>2</sub>, which can make weaning a client from a ventilator harder.</li>
         <li>Antidote dosing can be mole-based: one mole of deferoxamine binds one mole of iron(III).</li></ul>`,
        `<p>Reaction stoichiometry is formalized with the extent of reaction ξ: n<sub>i</sub> = n<sub>i,0</sub> + ν<sub>i</sub>ξ, where ν<sub>i</sub> are signed stoichiometric coefficients. Metabolic flux analysis uses the stoichiometric matrix S of a cell's network (S·v = 0 at steady state) to compute flux distributions; flux balance analysis optimizes an objective such as growth rate over that null space.</p>`,
      ],
      remember: 'Coefficients are MOLES. Ratio = (what you want) / (what you have).',
    },
  ],
  flashcards: [
    { front: 'Mole ratio', back: 'Conversion factor from the coefficients of a balanced equation.' },
    { front: 'N2 + 3H2 → 2NH3: mol NH3 from 2 mol N2', back: '4 mol NH3.' },
    { front: 'Can you use a mole ratio with grams directly?', back: 'No. Convert grams to moles first.' },
    { front: 'CH4 + 2O2 → CO2 + 2H2O: mol O2 per mol CH4', back: '2 mol O2.' },
    { front: 'How to set up a mole ratio', back: '(mol of what you want) / (mol of what you have), using the coefficients.' },
  ],
};

const mass = {
  id: 'mass',
  title: 'Mass-to-mass calculations',
  summary: 'To go from grams of one substance to grams of another: grams to moles, mole ratio, moles to grams.',
  objectives: [
    'Do gram-to-gram stoichiometry in three steps.',
    'Count atoms or molecules in a given mass.',
  ],
  sections: [
    {
      id: 'gram-gram',
      title: 'The three-step bridge',
      figure: 'moleMap',
      practice: ['gram-gram', 'atoms-in-mass'],
      levels: [
        `<p>You can't trade apples for oranges by weight, but you can by count. Chemists first count the atoms (in moles), use the recipe, then weigh the result.</p>`,
        `<p>Grams of A → <b>moles of A</b> (÷ molar mass of A) → <b>moles of B</b> (× mole ratio) → <b>grams of B</b> (× molar mass of B).</p>
         <p>Example: 2H<sub>2</sub> + O<sub>2</sub> → 2H<sub>2</sub>O. How many grams of water from 8.0 g H<sub>2</sub>?<br>
         8.0 g ÷ 2.02 g/mol = 3.96 mol H<sub>2</sub> → × (2/2) = 3.96 mol H<sub>2</sub>O → × 18.02 g/mol = <b>71 g H<sub>2</sub>O</b>.</p>`,
        `<p><b>Set it up as one chain</b> so units cancel:</p>
         <p>g A × (1 mol A / g A) × (mol B / mol A) × (g B / 1 mol B) = g B</p>
         <p>Worked example: C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub> → 6CO<sub>2</sub> + 6H<sub>2</sub>O. Grams of CO<sub>2</sub> from 45.0 g glucose?<br>
         45.0 g × (1 mol / 180.16 g) = 0.2498 mol glucose<br>
         × (6 mol CO<sub>2</sub> / 1 mol glucose) = 1.499 mol CO<sub>2</sub><br>
         × 44.01 g/mol = <b>66.0 g CO<sub>2</sub></b> (3 sig figs).</p>
         <p><b>Counting particles in a mass</b>: g → mol (÷ molar mass) → particles (× 6.02 × 10<sup>23</sup>). For atoms of one element, multiply by its subscript too.</p>
         <p>On a TI-30: keep extra digits during the chain and round only the final answer.</p>`,
        `<ul><li>Pharmacists use the same chain to convert between salt and base forms of a drug: 100 mg of a hydrochloride salt contains less than 100 mg of the active base, which is why some labels state "equivalent to X mg base."</li>
         <li>Sodium content: 1 g of NaCl contains about 0.39 g (393 mg) of sodium (22.99 / 58.44). A 2 g sodium diet allows about 5 g of salt.</li></ul>`,
        `<p>Elemental (atom-economy) analyses in green chemistry use the same mass bookkeeping to score synthetic routes: atom economy = mass of desired product / total mass of reactants. In clinical chemistry, isotope dilution mass spectrometry uses precisely known molar amounts of isotope-labeled internal standards and is the reference method for analytes such as creatinine and vitamin D.</p>`,
      ],
      remember: 'Grams → moles → moles → grams. Divide, ratio, multiply.',
    },
  ],
  flashcards: [
    { front: 'Three steps from grams A to grams B', back: '÷ molar mass A, × mole ratio, × molar mass B.' },
    { front: 'Mass of Na in 1.00 g NaCl', back: 'About 0.393 g (22.99 / 58.44).' },
    { front: 'grams to atoms', back: '÷ molar mass, × 6.02 × 10^23 (× subscript for one element).' },
    { front: 'Particles in 1 mol of anything', back: '6.022 × 10^23 (Avogadro\'s number).' },
    { front: 'mmol to mg', back: 'Multiply by the molar mass: g/mol and mg/mmol are the same number.' },
  ],
};

const yieldL = {
  id: 'yield',
  title: 'Limiting reactant and percent yield',
  summary: 'The reactant that runs out first limits how much product forms. Real reactions usually make less than the maximum.',
  objectives: [
    'Identify the limiting and excess reactants.',
    'Calculate theoretical yield and percent yield.',
  ],
  sections: [
    {
      id: 'limiting',
      title: 'Limiting reactant',
      practice: ['limiting'],
      levels: [
        `<p>To make sandwiches you need 2 slices of bread and 1 slice of cheese. With 10 bread slices and 3 cheese slices, you can only make 3 sandwiches. The cheese runs out first, so it limits you. Leftover bread is "in excess."</p>`,
        `<p>The <b>limiting reactant</b> is the one that is completely used up first; it decides the maximum product. The other reactant is the <b>excess reactant</b> (some is left over).</p>
         <p>It is not always the reactant with the smaller mass: you must compare in moles, using the equation.</p>`,
        `<p><b>Method</b>: for each reactant, calculate how much product it could make (moles or grams). The reactant that makes <b>less</b> product is limiting, and that smaller amount is the <b>theoretical yield</b>.</p>
         <p>Worked example: 2H<sub>2</sub> + O<sub>2</sub> → 2H<sub>2</sub>O with 4.0 mol H<sub>2</sub> and 3.0 mol O<sub>2</sub>.<br>
         From H<sub>2</sub>: 4.0 × (2/2) = 4.0 mol H<sub>2</sub>O. From O<sub>2</sub>: 3.0 × (2/1) = 6.0 mol H<sub>2</sub>O.<br>
         H<sub>2</sub> makes less, so <b>H<sub>2</sub> is limiting</b>; theoretical yield = 4.0 mol H<sub>2</sub>O. O<sub>2</sub> used = 2.0 mol, so 1.0 mol O<sub>2</sub> is left over.</p>
         <p>If given grams, convert each reactant to moles first.</p>`,
        `<ul><li>Antidotes are given in excess so the toxin is the limiting reactant: naloxone is redosed because the opioid can outlast it, and acetylcysteine is given in large amounts to keep glutathione from running out in acetaminophen overdose.</li>
         <li>Oxygen can become limiting for cellular respiration in shock; cells switch to anaerobic glycolysis and lactate rises.</li></ul>`,
        `<p>In metabolism, Liebig's "law of the minimum" (growth limited by the scarcest resource) parallels the limiting reagent. In enzyme kinetics, substrate is limiting only below saturation; at [S] much greater than K<sub>m</sub>, enzyme becomes limiting. Stoichiometric titration of antidotes (for example, digoxin immune Fab dosed from total body digoxin load: vials = body load in mg ÷ 0.5) is literally a limiting-reagent calculation.</p>`,
      ],
      remember: 'Whoever makes the LEAST product is the limiting reactant.',
    },
    {
      id: 'percent-yield',
      title: 'Theoretical, actual and percent yield',
      practice: ['percent-yield'],
      levels: [
        `<p>A cookie recipe says it makes 24 cookies. You ate some dough and dropped two, so you got 20. You got 20 out of 24, which is about 83%. That's your percent yield.</p>`,
        `<ul><li><b>Theoretical yield</b>: the most product possible, calculated from the limiting reactant.</li>
         <li><b>Actual yield</b>: what you really get (measured).</li>
         <li><b>Percent yield</b> = (actual ÷ theoretical) × 100%.</li></ul>`,
        `<p>Worked example: theoretical yield of aspirin is 2.50 g; actual is 2.10 g. Percent yield = 2.10 / 2.50 × 100% = <b>84.0%</b>.</p>
         <p>Percent yield is usually less than 100% because of side reactions, incomplete reactions (equilibrium) and losses during transfer and purification. More than 100% usually means the product is wet or impure.</p>
         <p>To find actual yield from a percent: actual = theoretical × (percent / 100).</p>`,
        `<ul><li>Drug manufacturing reports yields, and product purity is controlled to strict standards. This is part of why generic drugs must meet the same purity specifications as brand-name drugs.</li></ul>`,
        `<p>Overall yield of a multistep synthesis is the product of step yields: ten steps at 90% each give only 35%. This drives process chemistry toward convergent routes and telescoped steps. Biological "yields" are similar: the theoretical ATP yield of glucose oxidation (about 30 to 32 ATP) is lower than older textbook values of 36 to 38 because of proton leak and the cost of transporting ATP, ADP and phosphate across the mitochondrial membrane.</p>`,
      ],
      remember: 'Percent yield = actual / theoretical × 100.',
    },
  ],
  flashcards: [
    { front: 'Limiting reactant', back: 'Reactant used up first; it determines the maximum product.' },
    { front: 'Excess reactant', back: 'Reactant left over after the reaction stops.' },
    { front: 'Theoretical yield', back: 'Maximum product calculated from the limiting reactant.' },
    { front: 'Percent yield formula', back: '(actual ÷ theoretical) × 100%.' },
    { front: 'How to find the limiting reactant', back: 'Turn each reactant into moles of the same product. The one that makes less is limiting.' },
    { front: 'Percent yield above 100%', back: 'The product is wet or impure, or there was a weighing error.' },
  ],
};

const questions = [
  { id: 'q-st-1', lesson: 'ratios', level: 1, type: 'mc', tags: [], stem: 'A recipe needs 2 eggs for every 1 cup of milk. How many eggs for 3 cups of milk?', choices: ['2', '3', '5', '6'], answer: 3, explain: '2 eggs per cup × 3 cups = 6 eggs. Mole ratios work the same way.' },
  { id: 'q-st-2', lesson: 'ratios', level: 2, type: 'mc', tags: ['teas'], stem: 'In N2 + 3H2 → 2NH3, how many moles of NH3 form from 2 mol N2?', choices: ['2 mol', '3 mol', '4 mol', '6 mol'], answer: 2, explain: '2 mol N2 × (2 mol NH3 / 1 mol N2) = 4 mol NH3.' },
  { id: 'q-st-3', lesson: 'ratios', level: 3, type: 'mc', tags: [], stem: 'C3H8 + 5O2 → 3CO2 + 4H2O. How many moles of O2 are needed to burn 0.40 mol C3H8?', choices: ['0.080 mol', '0.40 mol', '2.0 mol', '5.0 mol'], answer: 2, explain: '0.40 × 5 = 2.0 mol O2.' },
  { id: 'q-st-4', lesson: 'ratios', level: 4, type: 'mc', tags: [], stem: 'For glucose oxidation, the respiratory quotient (mol CO2 produced / mol O2 used) is:', choices: ['0.7', '0.8', '1.0', '6.0'], answer: 2, explain: 'C6H12O6 + 6O2 → 6CO2 + 6H2O: 6/6 = 1.0. Fat is about 0.7.' },
  { id: 'q-st-5', lesson: 'ratios', level: 5, type: 'mc', tags: [], stem: 'In flux balance analysis, the steady-state constraint on reaction fluxes v is:', choices: ['S·v = 0, where S is the stoichiometric matrix', 'v = 0 for every reaction', 'ΔG = 0 for every reaction', 'S = v'], answer: 0, explain: 'At steady state, internal metabolites neither accumulate nor deplete, so the stoichiometric matrix times the flux vector equals zero.' },
  { id: 'q-st-6', lesson: 'mass', level: 2, type: 'mc', tags: [], stem: 'The first step in a gram-to-gram problem is to:', choices: ['Multiply by the mole ratio', 'Convert grams to moles', 'Multiply by Avogadro\'s number', 'Add the masses'], answer: 1, explain: 'Equations relate moles, so convert grams to moles first.' },
  { id: 'q-st-7', lesson: 'mass', level: 3, type: 'mc', tags: [], stem: '2H2 + O2 → 2H2O. How many grams of H2O form from 32.0 g O2? (O2 = 32.00, H2O = 18.02 g/mol)', choices: ['18.0 g', '32.0 g', '36.0 g', '64.0 g'], answer: 2, explain: '32.0 g ÷ 32.00 = 1.00 mol O2 → × 2 = 2.00 mol H2O → × 18.02 = 36.0 g.' },
  { id: 'q-st-8', lesson: 'mass', level: 3, type: 'mc', tags: [], stem: 'How many grams of CO2 form when 90.1 g glucose (180.16 g/mol) is fully oxidized? (CO2 = 44.01)', choices: ['22.0 g', '44.0 g', '132 g', '264 g'], answer: 2, explain: '90.1 ÷ 180.16 = 0.500 mol glucose × 6 = 3.00 mol CO2 × 44.01 = 132 g.' },
  { id: 'q-st-9', lesson: 'mass', level: 4, type: 'mc', tags: ['nclex'], stem: 'About how many mg of sodium are in 1 g of table salt (NaCl, 58.44 g/mol; Na 22.99)?', choices: ['100 mg', '393 mg', '607 mg', '1,000 mg'], answer: 1, explain: '22.99 / 58.44 = 0.393, so 1,000 mg × 0.393 = 393 mg sodium.' },
  { id: 'q-st-10', lesson: 'mass', level: 3, type: 'mc', tags: [], stem: 'How many oxygen atoms are in 1.00 mol of CO2?', choices: ['6.02 × 10^23', '1.20 × 10^24', '3.01 × 10^23', '2.00'], answer: 1, explain: '1.00 mol CO2 has 2.00 mol O atoms × 6.02 × 10^23 = 1.20 × 10^24.' },
  { id: 'q-st-17', lesson: 'mass', level: 1, type: 'mc', tags: [], stem: 'Why do chemists count atoms in moles instead of just weighing everything?', choices: ['Different atoms have different weights, so equal weights do not mean equal numbers', 'Scales do not work in labs', 'Atoms have no mass', 'Moles are lighter'], answer: 0, explain: 'A gram of hydrogen has far more atoms than a gram of iron. Recipes (equations) count particles, so we convert to moles.' },
  { id: 'q-st-18', lesson: 'mass', level: 5, type: 'mc', tags: [], stem: 'Atom economy for A + B → C + D (desired product C) equals:', choices: ['mass of C / (mass of A + mass of B)', 'moles of C / moles of A', 'actual yield / theoretical yield', 'mass of D / mass of C'], answer: 0, explain: 'Atom economy compares the mass ending up in the desired product to the total mass of reactants, independent of the experimental yield.' },
  { id: 'q-st-11', lesson: 'yield', level: 1, type: 'mc', tags: [], stem: 'You have 10 hot dogs and 6 buns. How many complete hot dogs can you make?', choices: ['6', '10', '16', '4'], answer: 0, explain: 'Buns run out first; they are the "limiting reactant."' },
  { id: 'q-st-12', lesson: 'yield', level: 2, type: 'mc', tags: ['teas'], stem: 'Theoretical yield is 50.0 g and actual yield is 40.0 g. The percent yield is:', choices: ['40%', '80%', '90%', '125%'], answer: 1, explain: '40.0 / 50.0 × 100 = 80.0%.' },
  { id: 'q-st-13', lesson: 'yield', level: 3, type: 'mc', tags: [], stem: '2H2 + O2 → 2H2O with 5.0 mol H2 and 2.0 mol O2. The limiting reactant is:', choices: ['H2', 'O2', 'H2O', 'Neither'], answer: 1, explain: 'H2 could make 5.0 mol H2O; O2 could make 4.0 mol. O2 makes less, so it limits.' },
  { id: 'q-st-14', lesson: 'yield', level: 3, type: 'mc', tags: [], stem: 'A percent yield above 100% most likely means:', choices: ['The reaction was perfect', 'The product is wet or impure', 'Mass was created', 'The limiting reactant was in excess'], answer: 1, explain: 'Mass cannot be created; extra mass is usually water or impurities.' },
  { id: 'q-st-15', lesson: 'yield', level: 4, type: 'mc', tags: [], stem: 'Why is acetylcysteine given in large amounts for acetaminophen overdose?', choices: ['So the toxic metabolite, not the antidote, is limiting', 'Because it is a vitamin', 'To make the reaction endothermic', 'Because it is the limiting reactant on purpose'], answer: 0, explain: 'Acetylcysteine replenishes glutathione to neutralize the toxic metabolite NAPQI. Giving excess ensures the toxin is used up.' },
  { id: 'q-st-16', lesson: 'yield', level: 5, type: 'mc', tags: [], stem: 'A 6-step synthesis has 80% yield at each step. The overall yield is closest to:', choices: ['80%', '48%', '26%', '13%'], answer: 2, explain: '0.80^6 = 0.262, so about 26%.' },
  { id: 'q-st-19', lesson: 'ratios', level: 2, type: 'mc', tags: ['teas'], stem: 'In 2H2 + O2 → 2H2O, the mole ratio of H2 to O2 is:', choices: ['1 : 1', '1 : 2', '2 : 1', '4 : 1'], answer: 2, explain: 'Read the coefficients: 2 H2 for every 1 O2, so the ratio is 2 : 1.' },
  { id: 'q-st-20', lesson: 'ratios', level: 3, type: 'mc', tags: [], stem: 'CH4 + 2O2 → CO2 + 2H2O. How many moles of H2O form when 1.5 mol CH4 burns completely?', choices: ['0.75 mol', '1.5 mol', '3.0 mol', '4.5 mol'], answer: 2, explain: '1.5 mol CH4 × (2 mol H2O / 1 mol CH4) = 3.0 mol H2O.' },
  { id: 'q-st-21', lesson: 'ratios', level: 3, type: 'mc', tags: [], stem: '2H2O2 → 2H2O + O2. How many moles of O2 are released from 0.80 mol H2O2?', choices: ['0.20 mol', '0.40 mol', '0.80 mol', '1.6 mol'], answer: 1, explain: '0.80 mol H2O2 × (1 mol O2 / 2 mol H2O2) = 0.40 mol O2. The ratio is 1 : 2, so the answer is half.' },
  { id: 'q-st-22', lesson: 'ratios', level: 4, type: 'mc', tags: [], stem: 'One mole of a chelating antidote binds one mole of a toxic metal ion. A patient has absorbed 0.020 mol of the metal. What is the minimum amount of antidote needed?', choices: ['0.010 mol', '0.020 mol', '0.040 mol', '0.20 mol'], answer: 1, explain: 'A 1 : 1 mole ratio means equal moles: 0.020 mol of antidote at minimum. In practice extra is given so binding is complete.' },
  { id: 'q-st-23', lesson: 'mass', level: 2, type: 'mc', tags: ['teas'], stem: 'Which conversion factor turns grams of NaCl into moles of NaCl? (NaCl = 58.44 g/mol)', choices: ['1 mol / 58.44 g', '58.44 g / 1 mol', '6.022 × 10²³ / 1 mol', '1 mol / 22.4 L'], answer: 0, explain: 'Put the unit you want (mol) on top and the unit you are canceling (g) on the bottom: 1 mol / 58.44 g.' },
  { id: 'q-st-24', lesson: 'mass', level: 3, type: 'mc', tags: [], stem: '2Mg + O2 → 2MgO. How many grams of MgO form from 4.86 g Mg? (Mg = 24.31, MgO = 40.31 g/mol)', choices: ['4.03 g', '4.86 g', '8.06 g', '16.1 g'], answer: 2, explain: '4.86 g ÷ 24.31 g/mol = 0.200 mol Mg. Ratio 2 : 2 gives 0.200 mol MgO. 0.200 mol × 40.31 g/mol = 8.06 g. The product is heavier because it gained oxygen.' },
  { id: 'q-st-25', lesson: 'mass', level: 3, type: 'mc', tags: [], stem: 'How many water molecules are in 9.01 g of water (18.02 g/mol)?', choices: ['3.01 × 10²³', '6.02 × 10²³', '1.20 × 10²⁴', '5.42 × 10²⁴'], answer: 0, explain: '9.01 g ÷ 18.02 g/mol = 0.500 mol. 0.500 mol × 6.022 × 10²³ molecules/mol = 3.01 × 10²³ molecules.' },
  { id: 'q-st-26', lesson: 'mass', level: 4, type: 'mc', tags: [], stem: 'A supplement order is 2.0 mmol of potassium chloride (KCl, 74.55 g/mol). About how many milligrams of KCl is that?', choices: ['37 mg', '75 mg', '149 mg', '1,490 mg'], answer: 2, explain: 'Molar mass in g/mol has the same number in mg/mmol. 2.0 mmol × 74.55 mg/mmol = 149 mg.' },
  { id: 'q-st-27', lesson: 'yield', level: 2, type: 'mc', tags: ['teas'], stem: 'The limiting reactant is the one that:', choices: ['Has the smallest mass', 'Runs out first', 'Has the largest coefficient', 'Is left over at the end'], answer: 1, explain: 'The limiting reactant is used up first, so it sets the maximum amount of product. Smallest mass does not decide it; moles and the ratio do.' },
  { id: 'q-st-28', lesson: 'yield', level: 3, type: 'mc', tags: [], stem: 'N2 + 3H2 → 2NH3 starts with 2.0 mol N2 and 3.0 mol H2. Which reactant is limiting, and how much NH3 can form?', choices: ['N2; 4.0 mol NH3', 'H2; 2.0 mol NH3', 'H2; 6.0 mol NH3', 'N2; 2.0 mol NH3'], answer: 1, explain: '2.0 mol N2 would need 6.0 mol H2, but only 3.0 mol is there, so H2 is limiting. 3.0 mol H2 × (2 mol NH3 / 3 mol H2) = 2.0 mol NH3.' },
  { id: 'q-st-29', lesson: 'yield', level: 3, type: 'mc', tags: [], stem: 'The theoretical yield of aspirin in a lab is 2.50 g. A student collects 2.10 g. What is the percent yield?', choices: ['2.10%', '16.0%', '84.0%', '119%'], answer: 2, explain: '(2.10 g ÷ 2.50 g) × 100 = 84.0%. Actual goes on top, theoretical on the bottom.' },
  { id: 'q-st-30', lesson: 'yield', level: 3, type: 'mc', tags: [], stem: 'A reaction has a theoretical yield of 12.0 g and usually gives a 75% yield. About how much product should you expect?', choices: ['3.0 g', '9.0 g', '12 g', '16 g'], answer: 1, explain: 'Actual = percent yield × theoretical = 0.75 × 12.0 g = 9.0 g.' },
  { id: 'q-st-31', lesson: 'ratios', level: 1, type: 'mc', tags: [], stem: 'In a balanced equation, the big numbers in front of the formulas (coefficients) tell you:', choices: ['How many moles of each substance react or form', 'The mass of each substance in grams', 'How many atoms are inside each molecule', 'How fast the reaction goes'], answer: 0, explain: 'Coefficients are the recipe in moles (or molecules). Subscripts, the small numbers, tell you what is inside each molecule.' },
  { id: 'q-st-32', lesson: 'yield', level: 1, type: 'mc', tags: [], stem: 'You have 12 bike frames and 20 wheels. Each bike needs 1 frame and 2 wheels. How many complete bikes can you build?', choices: ['10', '12', '20', '32'], answer: 0, explain: '20 wheels ÷ 2 per bike = 10 bikes. The wheels run out first, so they are the "limiting reactant" and 2 frames are left over.' },
];

const glossary = [
  { term: 'Stoichiometry', say: 'stoy-kee-OM-uh-tree', parts: 'stoicheion (element) + metron (measure)', def: 'Calculating amounts of reactants and products from a balanced equation.', lesson: 'ratios' },
  { term: 'Mole ratio', say: 'MOLE RAY-shee-oh', parts: '', def: 'Ratio of coefficients used to convert between substances.', lesson: 'ratios' },
  { term: 'Limiting reactant', say: 'LIM-ih-ting ree-AK-tunt', parts: '', def: 'Reactant that runs out first and limits product.', lesson: 'yield' },
  { term: 'Theoretical yield', say: 'thee-uh-RET-ih-kul YEELD', parts: '', def: 'Maximum product possible from the limiting reactant.', lesson: 'yield' },
  { term: 'Percent yield', say: 'per-SENT YEELD', parts: '', def: 'Actual yield divided by theoretical yield, times 100.', lesson: 'yield' },
  { term: 'Molar mass', say: 'MOH-ler MASS', parts: '', def: 'Grams per mole; the bridge between grams and moles.', lesson: 'mass' },
];

const spicy = {
  'limiting': 'The limiting reactant is the friend who always leaves the party first, and then the party is over for everyone.',
};

export default {
  id: 'stoich',
  title: 'Stoichiometry and the Mole',
  intro: 'Stoichiometry is recipe math for chemistry. Using balanced equations and the mole, you can predict how much product forms, which reactant runs out first, and how efficient a reaction was. Your Exam 2 includes these problems.',
  lessons: [ratios, mass, yieldL],
  questions,
  glossary,
  spicy,
};
