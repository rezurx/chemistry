// Unit 8: Solutions (Frost & Deal ch. 8; her Exam 3).
// Emphasis from her instructor: solution, solute, solvent, solvation and hydration; solutions vs
// colloids vs suspensions; unsaturated, saturated, supersaturated (gout, kidney stones, sweet tea);
// temperature and pressure effects on solubility; strong, weak and nonelectrolytes; equivalents;
// molarity; % m/m, m/v, v/v; dilution; osmosis, crenation and hemolysis; diffusion and dialysis;
// membrane transport (passive, facilitated, active; the gastric H+/K+ ATPase, PPIs and H2 blockers).

const mixtures = {
  id: 'mixtures',
  title: 'Solutions, colloids and suspensions',
  summary: 'A solution is a perfectly even mixture. How much dissolves depends on the substances, temperature and pressure.',
  objectives: [
    'Define solute, solvent, solvation and hydration.',
    'Distinguish solutions, colloids and suspensions.',
    'Describe unsaturated, saturated and supersaturated solutions and what affects solubility.',
    'Classify strong, weak and nonelectrolytes.',
  ],
  sections: [
    {
      id: 'solution-basics',
      title: 'What is a solution?',
      levels: [
        `<p>Stir sugar into water and it disappears, but the water tastes sweet everywhere. The sugar broke into tiny pieces spread evenly through the water. That even mix is a solution.</p>
         <p>Muddy water is different: the dirt settles to the bottom if you wait. That is a suspension.</p>`,
        `<p>A <b>solution</b> is a homogeneous mixture. The <b>solvent</b> is the substance present in greater amount (usually water); the <b>solute</b> is dissolved in it.</p>
         <p><b>Solvation</b> is solvent molecules surrounding solute particles; when the solvent is water, it is called <b>hydration</b>.</p>
         <table><tr><th></th><th>Particle size</th><th>Settles?</th><th>Example</th></tr>
         <tr><td>Solution</td><td>smallest (ions, molecules)</td><td>no; clear</td><td>saline, sweet tea</td></tr>
         <tr><td>Colloid</td><td>medium</td><td>no; often cloudy, scatters light</td><td>milk, fog, gelatin</td></tr>
         <tr><td>Suspension</td><td>large</td><td>yes; must shake</td><td>muddy water, blood cells in plasma, milk of magnesia</td></tr></table>`,
        `<p><b>Identifying them</b>: solutions pass through filters and do not scatter light. Colloids scatter a light beam (the <b>Tyndall effect</b>) but do not settle. Suspensions settle on standing and can be filtered.</p>
         <p><b>Blood</b> is a mix of all three: dissolved ions and glucose (solution), plasma proteins (colloid), and cells that settle when blood stands or is centrifuged (suspension).</p>
         <p><b>Solvation of an ionic solid</b>: water's partially negative oxygen surrounds cations; partially positive hydrogens surround anions (ion-dipole forces). Like dissolves like: ionic and polar solutes dissolve in water; nonpolar in nonpolar solvents.</p>`,
        `<ul><li>Suspensions (amoxicillin oral suspension, milk of magnesia, insulin NPH) must be <b>shaken or rolled</b> before each dose or the dose will be wrong. NPH insulin is rolled gently, not shaken hard.</li>
         <li>Colloid IV fluids (albumin) stay in the vessels and pull fluid in; crystalloids (saline, LR) are true solutions that spread into tissues.</li>
         <li>An IV solution that looks cloudy or has particles (unless it is supposed to, like propofol) must not be given.</li></ul>`,
        `<p>Colloids are kinetically, not thermodynamically, stable: particles 1 to 1000 nm are kept dispersed by Brownian motion and by electrostatic (zeta potential) or steric stabilization, described by DLVO theory. Plasma proteins as colloids generate oncotic pressure (about 25 mmHg, mostly albumin) through both their osmotic effect and the Gibbs-Donnan effect of their negative charge holding cations nearby.</p>`,
      ],
      remember: 'Solution = clear, never settles. Colloid = cloudy, never settles. Suspension = settles, shake it.',
    },
    {
      id: 'solubility',
      title: 'Saturation, solubility and electrolytes',
      levels: [
        `<p>Keep adding sugar to iced tea and at some point it just sits at the bottom. The tea is "full." Hot tea can hold much more sugar. If you dissolve a lot in hot tea and let it cool very carefully, it holds extra for a while, but one bump and crystals fall out.</p>`,
        `<ul><li><b>Unsaturated</b>: holds less solute than it can; more will dissolve.</li>
         <li><b>Saturated</b>: holds the maximum; extra sits undissolved.</li>
         <li><b>Supersaturated</b>: holds more than the normal maximum; unstable, crystals form easily.</li></ul>
         <p><b>Solubility</b> is the maximum amount that dissolves at a given temperature.</p>
         <p><b>Electrolytes</b> are solutes that form ions in water and conduct electricity. <b>Strong</b> electrolytes dissociate completely (NaCl, KCl); <b>weak</b> ones partly (acetic acid); <b>nonelectrolytes</b> not at all (glucose, urea).</p>`,
        `<p><b>Temperature</b>: most <b>solids</b> are more soluble in hot liquid; <b>gases</b> are <b>less</b> soluble as temperature rises (warm soda goes flat).</p>
         <p><b>Pressure</b>: has little effect on solids and liquids; gas solubility rises with the gas's partial pressure (<b>Henry's law</b>).</p>
         <p><b>Supersaturation in the body</b>: uric acid supersaturates in joint fluid and forms needle crystals in <b>gout</b> (cooler toes favor crystals); calcium oxalate and other salts form <b>kidney stones</b> when urine is supersaturated. Sweet tea made by dissolving lots of sugar while hot can become supersaturated when cooled.</p>
         <p><b>Electrolytes by type</b>: ionic compounds that dissolve, strong acids and strong bases are strong electrolytes. Weak acids and weak bases (NH<sub>3</sub>) are weak electrolytes. Most covalent molecular compounds (sugars, alcohols, urea) are nonelectrolytes.</p>`,
        `<ul><li><b>Gout</b>: avoid purine-rich foods and alcohol, drink 2 to 3 L of fluid daily; allopurinol lowers uric acid production.</li>
         <li><b>Kidney stones</b>: the biggest prevention is fluid intake to produce about 2 to 2.5 L of urine a day (dilute urine is unsaturated). Strain urine to catch stones for analysis.</li>
         <li>Some IV drugs (phenytoin, acyclovir) can precipitate if diluted in the wrong fluid or if cold. Use the specified diluent and inspect for crystals.</li></ul>`,
        `<p>Dissolution is governed by ΔG<sub>soln</sub> = ΔH<sub>soln</sub> − TΔS<sub>soln</sub>; for ionic solids ΔH<sub>soln</sub> is the small difference between lattice energy and hydration enthalpy, so it can be positive (ammonium nitrate, cold packs) or negative. Gout crystallization involves nucleation kinetics as well as saturation: monosodium urate solubility falls from about 6.8 mg/dL at 37 °C to about 4.5 mg/dL at 30 °C, and local pH, sodium and connective tissue matrix promote nucleation, explaining the first metatarsophalangeal joint predilection.</p>`,
      ],
      remember: 'Heat helps solids dissolve but chases gases out. Supersaturated = one bump from crystals (gout, stones).',
    },
  ],
  flashcards: [
    { front: 'Solute vs solvent', back: 'Solute is dissolved; solvent does the dissolving (larger amount).' },
    { front: 'Hydration', back: 'Water molecules surrounding solute particles.' },
    { front: 'Colloid', back: 'Medium particles; does not settle; scatters light (milk).' },
    { front: 'Suspension', back: 'Large particles that settle; shake before use (milk of magnesia).' },
    { front: 'Saturated solution', back: 'Holds the maximum solute at that temperature.' },
    { front: 'Supersaturated solution', back: 'Holds more than normal maximum; unstable (gout crystals, kidney stones).' },
    { front: 'Effect of temperature on gas solubility', back: 'Higher temperature, lower gas solubility.' },
    { front: 'Strong electrolyte', back: 'Dissociates completely into ions (NaCl, KCl).' },
    { front: 'Nonelectrolyte', back: 'Dissolves without forming ions (glucose, urea).' },
  ],
};

const concentration = {
  id: 'concentration',
  title: 'Concentration: molarity, percent, equivalents and dilution',
  summary: 'Concentration tells how much solute is in a given amount of solution. Nurses read it on every IV bag and drug vial.',
  objectives: [
    'Calculate molarity and use it to find moles or volume.',
    'Calculate % m/m, % m/v and % v/v.',
    'Convert between moles and equivalents (mEq).',
    'Solve dilution problems with C1V1 = C2V2.',
  ],
  sections: [
    {
      id: 'molarity-percent',
      title: 'Molarity and percent concentration',
      practice: ['molarity', 'percent-conc', 'percent-mm'],
      levels: [
        `<p>Strong lemonade has lots of lemon in a little water; weak lemonade has a little lemon in lots of water. Concentration is just a number for how strong a solution is.</p>`,
        `<p><b>Molarity (M)</b> = moles of solute / liters of solution.</p>
         <p><b>Percent concentration</b>:</p>
         <ul><li>% m/v = grams solute / mL solution × 100 (IV fluids)</li>
         <li>% m/m = grams solute / grams solution × 100</li>
         <li>% v/v = mL solute / mL solution × 100 (alcohol)</li></ul>
         <p>0.9% NaCl means 0.9 g NaCl per 100 mL.</p>`,
        `<p><b>Molarity examples</b>: 0.500 mol in 0.250 L = 2.00 M. Grams to molarity: 11.7 g NaCl (58.44 g/mol) in 500 mL → 0.200 mol / 0.500 L = <b>0.400 M</b>. Volume needed: moles = M × L, so 0.0500 mol from a 0.250 M solution = 0.0500/0.250 = 0.200 L.</p>
         <p><b>Percent examples</b>: 5.0 g glucose in 250 mL solution = 2.0% m/v. Grams of dextrose in 1 L of D5W = 5 g/100 mL × 1000 mL = <b>50 g</b>. 30 mL ethanol in 200 mL solution = 15% v/v.</p>
         <p>Always use the volume of <b>solution</b> (solute + solvent), not just the solvent.</p>
         <p><b>Concentration as a conversion factor</b>: 2.0 M means 2.0 mol/1 L or 1 L/2.0 mol; 5% m/v means 5 g/100 mL. Use whichever cancels units.</p>`,
        `<ul><li>Know common IV fluids: 0.9% NaCl (normal saline, 9 g/L), 0.45% NaCl (half normal), D5W (50 g dextrose/L), D10W, 3% NaCl (hypertonic, ICU only), lactated Ringer's.</li>
         <li>Lidocaine 1% = 10 mg/mL; 2% = 20 mg/mL (move the decimal: % m/v × 10 = mg/mL).</li>
         <li>Concentrated potassium chloride vials have been removed from most floor stock because a mix-up is fatal; potassium is given premixed, never IV push.</li>
         <li>Epinephrine 1 mg/mL (formerly "1:1,000") is for IM anaphylaxis; 0.1 mg/mL ("1:10,000") is for IV cardiac arrest. Ratio labels caused errors and were dropped.</li></ul>`,
        `<p>Molarity depends on temperature (solution volume expands); molality (mol solute per kg solvent) does not and is preferred for colligative properties. Clinical labs report many analytes in mmol/L (SI) versus mg/dL (US conventional); conversion factors are 10/molar mass (for example, creatinine 1 mg/dL = 88.4 μmol/L). Activity, not concentration, governs equilibrium and electrode potentials; ion-selective electrodes measure Na<sup>+</sup> activity in plasma water, which is why direct and indirect ISE methods disagree in severe hyperlipidemia or hyperproteinemia (pseudohyponatremia).</p>`,
      ],
      remember: 'M = mol/L. % m/v = g per 100 mL. % × 10 = mg/mL.',
    },
    {
      id: 'equivalents',
      title: 'Equivalents and milliequivalents',
      practice: ['meq'],
      levels: [
        `<p>Some ions carry one "charge coin" and some carry two. Equivalents count the coins instead of the ions, because the body cares about charge balance.</p>`,
        `<p>An <b>equivalent (Eq)</b> is the amount of an ion that carries 1 mole of charge. For an ion: <b>Eq = moles × |charge|</b>. 1 Eq = 1000 mEq.</p>
         <ul><li>1 mol Na<sup>+</sup> = 1 Eq. 1 mol Ca<sup>2+</sup> = 2 Eq. 1 mol PO<sub>4</sub><sup>3−</sup> = 3 Eq.</li></ul>`,
        `<p><b>Worked example</b>: mEq of Ca<sup>2+</sup> in 0.0100 mol Ca<sup>2+</sup>: 0.0100 × 2 = 0.0200 Eq = <b>20.0 mEq</b>.</p>
         <p><b>Grams per equivalent</b> = molar mass ÷ charge. For K<sup>+</sup> (39.10 g/mol, 1+) 1 mEq = 39.1 mg. For Ca<sup>2+</sup> (40.08, 2+) 1 mEq = 20.0 mg.</p>
         <p><b>Electroneutrality</b>: in any body fluid, total mEq/L of cations equals total mEq/L of anions.</p>
         <p>Lab values like Na<sup>+</sup> 140 mEq/L mean 140 mmol/L for a 1+ ion. For Ca<sup>2+</sup> and Mg<sup>2+</sup>, mEq/L is twice mmol/L.</p>`,
        `<ul><li>Potassium chloride is ordered in mEq (for example 20 mEq in 100 mL over 1 hour on a pump). Typical peripheral IV limit is about 10 mEq/h (facility policy varies); faster rates need a central line and cardiac monitoring.</li>
         <li><b>Anion gap</b> = Na<sup>+</sup> − (Cl<sup>−</sup> + HCO<sub>3</sub><sup>−</sup>), normally about 8 to 12 mEq/L. A high gap in acidosis points to unmeasured anions (ketones, lactate, toxins: the MUDPILES list).</li></ul>`,
        `<p>The anion gap exists because routine panels omit unmeasured anions (mainly albumin, about 2.5 mEq/L per g/dL, plus phosphate and sulfate); correct it for hypoalbuminemia. The Stewart (physicochemical) approach treats [H<sup>+</sup>] as dependent on the strong ion difference (SID = Na<sup>+</sup> + K<sup>+</sup> + Ca<sup>2+</sup> + Mg<sup>2+</sup> − Cl<sup>−</sup> − lactate), P<sub>CO2</sub> and total weak acids, explaining hyperchloremic acidosis after large saline infusions (saline's SID is zero).</p>`,
      ],
      remember: 'Eq = moles × charge. Divalent ions: double.',
    },
    {
      id: 'dilution',
      title: 'Dilution',
      practice: ['dilution'],
      levels: [
        `<p>Adding water to orange juice concentrate makes more juice, but each sip is weaker. The amount of orange stuff hasn't changed; it is just spread out.</p>`,
        `<p>When you dilute, the <b>amount of solute stays the same</b>; only the volume increases. So:</p>
         <p><b>C<sub>1</sub>V<sub>1</sub> = C<sub>2</sub>V<sub>2</sub></b></p>
         <p>C can be M, %, or mg/mL, as long as both sides use the same units.</p>`,
        `<p><b>Worked example</b>: how much 6.0 M HCl is needed to make 500 mL of 1.5 M HCl? V<sub>1</sub> = C<sub>2</sub>V<sub>2</sub>/C<sub>1</sub> = (1.5)(500)/6.0 = <b>125 mL</b>, then add water up to 500 mL total.</p>
         <p>Final concentration example: 50.0 mL of 10% dextrose diluted to 250 mL: C<sub>2</sub> = (10)(50.0)/250 = <b>2.0%</b>.</p>
         <p>V<sub>2</sub> is the <b>final total volume</b>, not the volume of water added. Lab safety: when diluting a concentrated acid, add acid to water.</p>`,
        `<ul><li>Reconstituting powdered antibiotics and diluting IV drugs are dilution problems; follow the package insert for diluent type and volume.</li>
         <li>Pediatric medications are often diluted to make small doses measurable; double-check calculations with a second nurse for high-alert drugs.</li>
         <li>Hypertonic 3% saline and 23.4% saline (for brain swelling) are high-alert concentrates that must never be confused with normal saline.</li></ul>`,
        `<p>Serial dilutions multiply: a 1:10 dilution done three times gives 1:1000, the basis of plating counts and titers. Volumes are not always additive (mixing 50 mL ethanol with 50 mL water gives about 96 mL because of H-bond packing), so precise work uses volumetric flasks filled "to the mark." In pharmacokinetics, the volume of distribution is a virtual dilution volume: V<sub>d</sub> = dose/C<sub>0</sub>, which can exceed total body water many times for lipophilic drugs bound in tissues.</p>`,
      ],
      remember: 'C1V1 = C2V2. Amount in = amount out.',
    },
  ],
  flashcards: [
    { front: 'Molarity', back: 'Moles of solute per liter of solution (mol/L).' },
    { front: '% m/v', back: 'Grams solute per 100 mL solution.' },
    { front: '% v/v', back: 'mL solute per 100 mL solution.' },
    { front: 'Grams of dextrose in 1 L D5W', back: '50 g.' },
    { front: 'Grams of NaCl in 1 L normal saline', back: '9 g (0.9%).' },
    { front: 'Equivalents', back: 'Moles × |charge|. 1 Eq = 1000 mEq.' },
    { front: 'mEq in 1 mmol Ca2+', back: '2 mEq.' },
    { front: 'Dilution equation', back: 'C1V1 = C2V2.' },
    { front: '1% lidocaine in mg/mL', back: '10 mg/mL.' },
  ],
};

const osmosis = {
  id: 'osmosis',
  title: 'Osmosis, dialysis and membrane transport',
  summary: 'Water moves toward more concentrated solutions. Tonicity decides whether cells swell, shrink or stay the same, and membrane proteins move what diffusion cannot.',
  objectives: [
    'Explain diffusion and osmosis and calculate osmolarity.',
    'Predict effects of isotonic, hypotonic and hypertonic solutions on red blood cells.',
    'Describe dialysis.',
    'Compare passive diffusion, facilitated diffusion and active transport.',
  ],
  sections: [
    {
      id: 'osmosis-tonicity',
      title: 'Diffusion, osmosis and tonicity',
      figure: 'osmosis',
      practice: ['osmolarity', 'tonicity-dir'],
      levels: [
        `<p>Spray perfume in one corner and soon the whole room smells. Particles spread from crowded places to empty places. That's diffusion.</p>
         <p>Water does the same thing across a cell's skin. If the outside is saltier, water leaves the cell and it shrivels like a raisin. If the outside is plain water, water rushes in and the cell swells until it can pop.</p>`,
        `<p><b>Diffusion</b>: particles move from higher to lower concentration until evenly spread.</p>
         <p><b>Osmosis</b>: <b>water</b> moves across a <b>semipermeable membrane</b> from the side with <b>fewer solute particles</b> to the side with <b>more</b>. Water follows solute.</p>
         <p><b>Osmotic pressure</b> is the pressure needed to stop osmosis; more particles = higher osmotic pressure.</p>
         <p><b>Tonicity</b> compares a solution to the inside of a cell:</p>
         <ul><li><b>Isotonic</b> (0.9% NaCl, D5W in the bag): no net water movement.</li>
         <li><b>Hypotonic</b> (0.45% NaCl, pure water): water enters cells; RBCs swell and burst (<b>hemolysis</b>).</li>
         <li><b>Hypertonic</b> (3% NaCl, D10W): water leaves cells; RBCs shrink (<b>crenation</b>).</li></ul>`,
        `<p><b>Osmolarity</b> = molarity × number of particles per formula unit (i). NaCl → Na<sup>+</sup> + Cl<sup>−</sup> (i = 2); CaCl<sub>2</sub> (i = 3); glucose (i = 1).</p>
         <p>0.9% NaCl: 9 g/L ÷ 58.44 = 0.154 M × 2 = <b>0.308 osmol/L (308 mOsm/L)</b>, close to plasma's 280 to 300 mOsm/L, so it is isotonic.</p>
         <p>5% glucose: 50 g/L ÷ 180 = 0.278 M × 1 = <b>278 mOsm/L</b>, isotonic in the bag.</p>
         <p><b>Comparing two solutions</b>: water moves toward the higher osmolarity. A cell in 0.2 M NaCl (0.4 osmol/L) loses water, since cytoplasm is about 0.3 osmol/L.</p>
         <p>Osmotic pressure equation: π = iMRT.</p>`,
        `<ul><li>D5W is isotonic in the bag but <b>physiologically hypotonic</b>: the glucose is metabolized and free water remains, moving into cells. Avoid in head injury (brain swelling).</li>
         <li><b>Hypotonic</b> fluids (0.45% NaCl) treat cellular dehydration such as hypernatremia; watch for confusion from cerebral edema.</li>
         <li><b>Hypertonic</b> 3% NaCl treats severe hyponatremia and cerebral edema; give slowly in ICU (correcting sodium too fast causes osmotic demyelination). Mannitol is an osmotic diuretic.</li>
         <li><b>Isotonic</b> fluids (0.9% NaCl, LR) expand blood volume: fluid resuscitation and blood transfusion. Watch for fluid overload (crackles, edema).</li></ul>`,
        `<p>Effective osmolality (tonicity) counts only solutes that do not cross membranes; urea raises measured osmolality but not tonicity because it equilibrates. Calculated serum osmolality = 2[Na<sup>+</sup>] + glucose/18 + BUN/2.8 (mg/dL units); an osmolal gap above about 10 mOsm/kg suggests unmeasured osmoles such as methanol or ethylene glycol. Water moves through aquaporins; AQP2 insertion in collecting ducts is regulated by vasopressin, which is why nephrogenic diabetes insipidus (AQP2 or V2 receptor mutations, lithium) produces large volumes of dilute urine.</p>`,
      ],
      remember: 'HYPOtonic: cell swells like a HIPPO and may burst (hemolysis). HYPERtonic: cell shrinks (crenation). Water follows solute.',
    },
    {
      id: 'dialysis',
      title: 'Dialysis',
      figure: 'dialysis',
      levels: [
        `<p>Dialysis is like a strainer with super tiny holes. Water, salt and waste can slip through the holes, but big things like blood cells and proteins stay behind. Kidney machines use this to clean blood when kidneys stop working.</p>`,
        `<p>In <b>dialysis</b>, a membrane lets <b>water, small ions and small molecules</b> pass but holds back <b>large molecules (proteins) and cells</b>. Small particles diffuse from high to low concentration.</p>
         <p>Healthy kidneys do this naturally. In kidney failure, <b>hemodialysis</b> passes blood beside a dialysis fluid so wastes (urea, creatinine, excess K<sup>+</sup>) diffuse out.</p>`,
        `<p><b>How the dialysate is designed</b>: it has <b>no urea or creatinine</b>, so those diffuse out of the blood; <b>low K<sup>+</sup></b>, so excess potassium leaves; and normal levels of glucose and needed ions so they are not lost. Bicarbonate in the dialysate corrects acidosis.</p>
         <p>Water is removed by pressure (ultrafiltration) or, in <b>peritoneal dialysis</b>, by osmosis: a dextrose-rich dialysate in the abdomen pulls water out using the peritoneum as the membrane.</p>
         <p>Osmosis moves only solvent; dialysis moves solvent and small solutes.</p>`,
        `<ul><li>Before hemodialysis: weigh the client, check vital signs and labs, and hold drugs that will be dialyzed out or that lower blood pressure (per orders).</li>
         <li>Fistula or graft arm: no BP, IVs or blood draws; check for thrill and bruit.</li>
         <li>Peritoneal dialysis: warm the dialysate, use strict aseptic technique, and report cloudy outflow (peritonitis).</li>
         <li>Dialysis disequilibrium syndrome (headache, confusion, seizures) can happen when urea is removed from blood faster than from the brain, causing brain swelling.</li></ul>`,
        `<p>Solute clearance in hemodialysis depends on molecular size: urea (60 Da) is cleared efficiently, while middle molecules such as β<sub>2</sub>-microglobulin (11.8 kDa) require high-flux membranes or convective clearance (hemodiafiltration). Dialysis adequacy is quantified as Kt/V for urea (target at least 1.2 per session for thrice-weekly treatment), where K is dialyzer clearance, t time and V urea distribution volume. Countercurrent flow maintains a concentration gradient along the whole dialyzer.</p>`,
      ],
      remember: 'Dialysis membrane: small things through, big things stay.',
    },
    {
      id: 'transport',
      title: 'Membrane transport',
      figure: 'membrane',
      levels: [
        `<p>Cells have doors. Tiny things like oxygen slip straight through the wall. Some things need a special door to come in, but they still go "downhill" on their own. Other things have to be pumped "uphill," and that costs energy, like a bouncer who has to carry people in.</p>`,
        `<ul><li><b>Passive (simple) diffusion</b>: small nonpolar molecules (O<sub>2</sub>, CO<sub>2</sub>) pass straight through the lipid bilayer from high to low concentration. No energy, no protein.</li>
         <li><b>Facilitated diffusion</b>: ions and polar molecules (glucose) move from high to low concentration through <b>channel or carrier proteins</b>. No energy.</li>
         <li><b>Active transport</b>: a protein pump moves solute from <b>low to high</b> concentration (against the gradient), using <b>ATP</b>.</li></ul>`,
        `<p><b>The Na<sup>+</sup>/K<sup>+</sup> pump</b> (Na<sup>+</sup>/K<sup>+</sup>-ATPase): for each ATP, it moves 3 Na<sup>+</sup> out and 2 K<sup>+</sup> in, keeping Na<sup>+</sup> high outside cells and K<sup>+</sup> high inside. Those gradients power nerve impulses, muscle contraction and many other transporters.</p>
         <p><b>The gastric proton pump</b> (H<sup>+</sup>/K<sup>+</sup>-ATPase) in stomach parietal cells uses ATP to pump H<sup>+</sup> into the stomach in exchange for K<sup>+</sup>, making stomach acid (pH 1 to 2). This is active transport against a gradient of about a million to one.</p>
         <p><b>Drugs that reduce stomach acid</b>:</p>
         <ul><li><b>Proton pump inhibitors (PPIs)</b>, such as omeprazole and pantoprazole ("-prazole"), directly and irreversibly block the H<sup>+</sup>/K<sup>+</sup>-ATPase.</li>
         <li><b>H<sub>2</sub> receptor blockers</b>, such as famotidine and cimetidine (Tagamet) ("-tidine"), do <b>not</b> block the pump. They block histamine H<sub>2</sub> receptors on parietal cells, reducing the signal that turns the pump on.</li>
         <li><b>Antacids</b> neutralize acid already made.</li></ul>`,
        `<ul><li>PPIs work best taken 30 to 60 minutes before breakfast (the pumps are activated by a meal). Long-term use is linked to low magnesium, low vitamin B12, fractures and <i>C. difficile</i> infection.</li>
         <li>Digoxin inhibits the Na<sup>+</sup>/K<sup>+</sup> pump; <b>low potassium increases digoxin toxicity</b>. Check K<sup>+</sup> and apical pulse before giving.</li>
         <li>Insulin moves K<sup>+</sup> into cells (by stimulating the Na<sup>+</sup>/K<sup>+</sup> pump), which is why insulin with dextrose treats hyperkalemia and why insulin therapy can cause hypokalemia.</li>
         <li>SGLT2 inhibitors (the "-gliflozin" drugs) block sodium-glucose cotransport in the kidney, so glucose is lost in urine; teach about genital yeast infections and euglycemic DKA.</li></ul>`,
        `<p>Secondary active transport uses the Na<sup>+</sup> gradient made by the Na<sup>+</sup>/K<sup>+</sup>-ATPase (a P-type ATPase that forms a phosphoaspartyl intermediate) to drive symporters (SGLT1/2) and antiporters (Na<sup>+</sup>/Ca<sup>2+</sup> exchanger, NCX). Digoxin's inotropy follows: pump inhibition raises intracellular Na<sup>+</sup>, reducing NCX Ca<sup>2+</sup> extrusion and increasing SR Ca<sup>2+</sup> loading. PPIs are prodrugs: acid-activated in the parietal cell canaliculus to a sulfenamide that forms disulfide bonds with cysteines (notably Cys813) on the H<sup>+</sup>/K<sup>+</sup>-ATPase, so acid secretion recovers only as new pumps are synthesized (half-life about 54 hours).</p>`,
      ],
      remember: 'Downhill = passive (no ATP). Uphill = active (ATP). PPIs block the pump; H2 blockers block the signal.',
    },
  ],
  flashcards: [
    { front: 'Osmosis', back: 'Water moves across a semipermeable membrane toward higher solute concentration.' },
    { front: 'Isotonic examples', back: '0.9% NaCl, lactated Ringer\'s, D5W (in the bag).' },
    { front: 'Hypotonic effect on RBCs', back: 'Water enters; cells swell and may burst (hemolysis).' },
    { front: 'Hypertonic effect on RBCs', back: 'Water leaves; cells shrink (crenation).' },
    { front: 'Osmolarity', back: 'Molarity × number of particles (i).' },
    { front: 'Osmolarity of 0.9% NaCl', back: 'About 308 mOsm/L.' },
    { front: 'Dialysis', back: 'Membrane passes water and small solutes, holds back proteins and cells.' },
    { front: 'Facilitated diffusion', back: 'Downhill movement through a protein channel or carrier; no ATP.' },
    { front: 'Active transport', back: 'Uphill movement by a pump; uses ATP.' },
    { front: 'Na+/K+ pump', back: '3 Na+ out, 2 K+ in per ATP.' },
    { front: 'PPI vs H2 blocker', back: 'PPI (omeprazole) blocks the H+/K+ ATPase. H2 blocker (famotidine) blocks the histamine signal.' },
  ],
};

const questions = [
  { id: 'q-mix-1', lesson: 'mixtures', level: 1, type: 'mc', tags: [], stem: 'Sugar stirred into water disappears and the water tastes sweet everywhere. This is a:', choices: ['Solution', 'Suspension', 'Pure element', 'Solid'], answer: 0, explain: 'The sugar is evenly spread at the molecular level: a homogeneous mixture, or solution.' },
  { id: 'q-mix-2', lesson: 'mixtures', level: 2, type: 'mc', tags: ['teas'], stem: 'In saline solution, water is the:', choices: ['Solute', 'Solvent', 'Precipitate', 'Colloid'], answer: 1, explain: 'Water is present in greater amount and dissolves the NaCl.' },
  { id: 'q-mix-3', lesson: 'mixtures', level: 3, type: 'mc', tags: [], stem: 'Milk of magnesia must be shaken before use because it is a:', choices: ['Solution', 'Colloid', 'Suspension', 'Gas'], answer: 2, explain: 'Suspension particles settle on standing.' },
  { id: 'q-mix-4', lesson: 'mixtures', level: 3, type: 'mc', tags: [], stem: 'Which describes a colloid?', choices: ['Particles settle quickly', 'Particles do not settle but scatter light', 'Completely clear and transparent to a light beam', 'Can be separated with filter paper'], answer: 1, explain: 'Colloid particles are mid-sized: they stay dispersed but scatter light (Tyndall effect).' },
  { id: 'q-mix-5', lesson: 'mixtures', level: 3, type: 'mc', tags: [], stem: 'As water temperature rises, the solubility of O2 gas in it:', choices: ['Increases', 'Decreases', 'Stays the same', 'Becomes infinite'], answer: 1, explain: 'Gases are less soluble in warmer liquids.' },
  { id: 'q-mix-6', lesson: 'mixtures', level: 3, type: 'mc', tags: [], stem: 'Which is a nonelectrolyte?', choices: ['KCl', 'HCl', 'Glucose', 'NaOH'], answer: 2, explain: 'Glucose dissolves as whole molecules; no ions form.' },
  { id: 'q-mix-7', lesson: 'mixtures', level: 3, type: 'mc', tags: [], stem: 'Gout crystals form in joints because synovial fluid is:', choices: ['Unsaturated with uric acid', 'Supersaturated with uric acid', 'Too acidic to hold any solute', 'A gas'], answer: 1, explain: 'When uric acid exceeds its solubility (especially in cooler joints), urate crystals precipitate.' },
  { id: 'q-mix-8', lesson: 'mixtures', level: 4, type: 'mc', tags: ['nclex'], stem: 'What is the most important teaching to prevent recurrent kidney stones?', choices: ['Limit fluids to 1 L/day', 'Drink enough fluid to make about 2 to 2.5 L of urine daily', 'Take calcium-free antacids', 'Eat a high-protein diet'], answer: 1, explain: 'Dilute urine is unsaturated with stone-forming salts.' },
  { id: 'q-mix-9', lesson: 'mixtures', level: 5, type: 'mc', tags: [], stem: 'Ammonium nitrate dissolves spontaneously even though dissolving is endothermic because:', choices: ['ΔH is negative', 'The entropy increase (TΔS) outweighs the positive ΔH, making ΔG negative', 'It is a supersaturated solution', 'It reacts with water to form a gas'], answer: 1, explain: 'ΔG = ΔH − TΔS. Dispersing ions increases entropy enough to make dissolution favorable.' },
  { id: 'q-con-1', lesson: 'concentration', level: 1, type: 'mc', tags: [], stem: 'Adding more water to a glass of juice makes the juice:', choices: ['More concentrated', 'Less concentrated', 'Exactly the same strength', 'Solid'], answer: 1, explain: 'Same amount of juice spread through more water: diluted.' },
  { id: 'q-con-2', lesson: 'concentration', level: 2, type: 'mc', tags: ['teas'], stem: 'What is the molarity of 2.0 mol NaCl in 4.0 L of solution?', choices: ['0.50 M', '2.0 M', '4.0 M', '8.0 M'], answer: 0, explain: 'M = mol/L = 2.0/4.0 = 0.50 M.' },
  { id: 'q-con-3', lesson: 'concentration', level: 3, type: 'mc', tags: [], stem: 'How many grams of NaCl are in 500 mL of 0.9% (m/v) saline?', choices: ['0.45 g', '4.5 g', '9.0 g', '45 g'], answer: 1, explain: '0.9 g/100 mL × 500 mL = 4.5 g.' },
  { id: 'q-con-4', lesson: 'concentration', level: 3, type: 'mc', tags: [], stem: 'How many mL of 12 M HCl are needed to make 600 mL of 2.0 M HCl?', choices: ['50 mL', '100 mL', '200 mL', '3,600 mL'], answer: 1, explain: 'V1 = C2V2/C1 = (2.0)(600)/12 = 100 mL.' },
  { id: 'q-con-5', lesson: 'concentration', level: 3, type: 'mc', tags: [], stem: 'How many milliequivalents are in 0.0150 mol of Mg2+?', choices: ['7.50 mEq', '15.0 mEq', '30.0 mEq', '0.0300 mEq'], answer: 2, explain: '0.0150 mol × 2 Eq/mol = 0.0300 Eq = 30.0 mEq.' },
  { id: 'q-con-6', lesson: 'concentration', level: 2, type: 'mc', tags: [], stem: 'A wine is 12% v/v ethanol. How many mL of ethanol are in 250 mL?', choices: ['12 mL', '20.8 mL', '30 mL', '120 mL'], answer: 2, explain: '12 mL/100 mL × 250 mL = 30 mL.' },
  { id: 'q-con-7', lesson: 'concentration', level: 4, type: 'mc', tags: ['nclex'], stem: 'An order reads lidocaine 50 mg. The vial is 2% lidocaine. How many mL?', choices: ['0.25 mL', '2.5 mL', '25 mL', '5 mL'], answer: 1, explain: '2% = 2 g/100 mL = 20 mg/mL. 50 mg ÷ 20 mg/mL = 2.5 mL.' },
  { id: 'q-con-8', lesson: 'concentration', level: 4, type: 'mc', tags: ['nclex'], stem: 'Which order for potassium chloride should the nurse question?', choices: ['KCl 10 mEq in 100 mL over 1 hour via pump', 'KCl 20 mEq oral with juice', 'KCl 20 mEq IV push', 'KCl 40 mEq in 1 L NS over 8 hours'], answer: 2, explain: 'Potassium is never given IV push: it can cause fatal cardiac arrest.' },
  { id: 'q-con-9', lesson: 'concentration', level: 5, type: 'mc', tags: [], stem: 'Large-volume 0.9% saline resuscitation tends to cause metabolic acidosis because:', choices: ['Saline contains acid', 'Its strong ion difference is zero, lowering plasma SID (hyperchloremia)', 'It removes CO2', 'It is hypotonic'], answer: 1, explain: 'Saline has equal Na+ and Cl− (154 each). Diluting plasma with it lowers the strong ion difference, which by Stewart\'s approach raises [H+].' },
  { id: 'q-osm-1', lesson: 'osmosis', level: 1, type: 'mc', tags: [], stem: 'A red blood cell placed in pure water will:', choices: ['Shrink', 'Swell and may burst', 'Stay the same', 'Turn into a gas'], answer: 1, explain: 'Water rushes into the saltier cell, which swells and can burst (hemolysis).' },
  { id: 'q-osm-2', lesson: 'osmosis', level: 2, type: 'mc', tags: ['teas'], stem: 'In osmosis, water moves toward the side with:', choices: ['Fewer solute particles', 'More solute particles', 'Less pressure only', 'More water'], answer: 1, explain: 'Water follows solute: it moves to dilute the more concentrated side.' },
  { id: 'q-osm-3', lesson: 'osmosis', level: 3, type: 'mc', tags: [], stem: 'What is the osmolarity of 0.10 M CaCl2?', choices: ['0.10 osmol/L', '0.20 osmol/L', '0.30 osmol/L', '0.40 osmol/L'], answer: 2, explain: 'CaCl2 → Ca2+ + 2Cl−: 3 particles × 0.10 = 0.30 osmol/L.' },
  { id: 'q-osm-4', lesson: 'osmosis', level: 3, type: 'mc', tags: [], stem: 'Red blood cells shrink (crenate) when placed in:', choices: ['0.9% NaCl', '0.45% NaCl', '3% NaCl', 'Distilled water'], answer: 2, explain: '3% NaCl is hypertonic; water leaves the cells.' },
  { id: 'q-osm-5', lesson: 'osmosis', level: 3, type: 'mc', tags: [], stem: 'During dialysis, which substance is held back by the membrane?', choices: ['Urea', 'Water', 'Sodium ions', 'Albumin (a protein)'], answer: 3, explain: 'Large molecules such as proteins and cells cannot pass the dialysis membrane.' },
  { id: 'q-osm-6', lesson: 'osmosis', level: 3, type: 'mc', tags: [], stem: 'Glucose enters most cells through a carrier protein, moving down its concentration gradient without ATP. This is:', choices: ['Simple diffusion', 'Facilitated diffusion', 'Active transport', 'Osmosis'], answer: 1, explain: 'Downhill with a protein helper = facilitated diffusion (GLUT transporters).' },
  { id: 'q-osm-7', lesson: 'osmosis', level: 3, type: 'mc', tags: [], stem: 'How does omeprazole (a PPI) reduce stomach acid?', choices: ['Neutralizes acid already in the stomach', 'Blocks histamine H2 receptors', 'Directly blocks the H+/K+ ATPase proton pump', 'Coats the stomach lining'], answer: 2, explain: 'PPIs inhibit the pump itself. H2 blockers block histamine signaling; antacids neutralize acid.' },
  { id: 'q-osm-8', lesson: 'osmosis', level: 4, type: 'mc', tags: ['nclex'], stem: 'Which IV fluid should the nurse question for a client with a head injury and rising intracranial pressure?', choices: ['0.9% NaCl', '3% NaCl', 'D5W', 'Mannitol'], answer: 2, explain: 'D5W acts hypotonic once glucose is used, moving free water into brain cells and worsening swelling.' },
  { id: 'q-osm-9', lesson: 'osmosis', level: 4, type: 'mc', tags: ['nclex'], stem: 'Before giving digoxin, which lab value is most important to check?', choices: ['Potassium', 'Glucose', 'Hemoglobin', 'Albumin'], answer: 0, explain: 'Digoxin and K+ compete at the Na+/K+ pump; hypokalemia increases digoxin toxicity.' },
  { id: 'q-osm-10', lesson: 'osmosis', level: 4, type: 'sata', tags: ['nclex'], stem: 'Select all isotonic IV solutions (as given).', choices: ['0.9% NaCl', 'Lactated Ringer\'s', '0.45% NaCl', 'D5W', '3% NaCl'], answer: [0, 1, 3], explain: 'NS, LR and D5W (in the bag) are isotonic. 0.45% is hypotonic; 3% is hypertonic. D5W becomes physiologically hypotonic after the glucose is used.' },
  { id: 'q-osm-11', lesson: 'osmosis', level: 5, type: 'mc', tags: [], stem: 'Urea raises measured serum osmolality but not tonicity because:', choices: ['Urea is a gas', 'Urea crosses cell membranes and equilibrates, so it creates no lasting water gradient', 'Urea is ionic', 'Urea is too large to measure'], answer: 1, explain: 'Only impermeant ("effective") osmoles cause osmotic water shifts.' },
  { id: 'q-osm-12', lesson: 'osmosis', level: 2, type: 'mc', tags: [], stem: 'Which process uses ATP to move a substance against its concentration gradient?', choices: ['Simple diffusion', 'Osmosis', 'Facilitated diffusion', 'Active transport'], answer: 3, explain: 'Active transport pumps solutes "uphill" using ATP.' },
];

const glossary = [
  { term: 'Solute', say: 'SOL-yoot', parts: 'solvere (to loosen)', def: 'Substance dissolved in a solution.', lesson: 'mixtures' },
  { term: 'Solvent', say: 'SOL-vunt', parts: 'solvere', def: 'Substance that does the dissolving.', lesson: 'mixtures' },
  { term: 'Colloid', say: 'KOL-oyd', parts: 'kolla (glue) + -oid', def: 'Mixture of mid-sized particles that do not settle.', lesson: 'mixtures' },
  { term: 'Suspension', say: 'suh-SPEN-shun', parts: 'suspendere (hang up)', def: 'Mixture of large particles that settle.', lesson: 'mixtures' },
  { term: 'Electrolyte', say: 'ee-LEK-troh-lite', parts: 'electro- + lytos (loosened)', def: 'Substance that forms ions in water and conducts electricity.', lesson: 'mixtures' },
  { term: 'Molarity', say: 'moh-LAIR-ih-tee', parts: '', def: 'Moles of solute per liter of solution.', lesson: 'concentration' },
  { term: 'Equivalent', say: 'ee-KWIV-uh-lunt', parts: 'aequus (equal) + valere (to be worth)', def: 'Amount of ion carrying one mole of charge.', lesson: 'concentration' },
  { term: 'Osmosis', say: 'oz-MOH-sis', parts: 'osmos (push)', def: 'Water movement across a membrane toward more solute.', lesson: 'osmosis' },
  { term: 'Osmolarity', say: 'oz-moh-LAIR-ih-tee', parts: '', def: 'Total moles of dissolved particles per liter.', lesson: 'osmosis' },
  { term: 'Isotonic', say: 'eye-soh-TON-ik', parts: 'iso- (equal) + tonos (tension)', def: 'Same effective osmolarity as cells.', lesson: 'osmosis' },
  { term: 'Hypotonic', say: 'hy-poh-TON-ik', parts: 'hypo- (under)', def: 'Lower osmolarity than cells; cells swell.', lesson: 'osmosis' },
  { term: 'Hypertonic', say: 'hy-per-TON-ik', parts: 'hyper- (over)', def: 'Higher osmolarity than cells; cells shrink.', lesson: 'osmosis' },
  { term: 'Hemolysis', say: 'hee-MOL-ih-sis', parts: 'hemo- (blood) + lysis (breaking)', def: 'Bursting of red blood cells.', lesson: 'osmosis' },
  { term: 'Crenation', say: 'kreh-NAY-shun', parts: 'crena (notch)', def: 'Shrinking and wrinkling of red blood cells.', lesson: 'osmosis' },
  { term: 'Dialysis', say: 'dy-AL-ih-sis', parts: 'dia- (through) + lysis (loosening)', def: 'Separation of small solutes from large ones through a membrane.', lesson: 'osmosis' },
];

const spicy = {
  'osmosis-tonicity': 'Water is basically a groupie: it always rushes toward wherever the most solute is hanging out.',
  'transport': 'Facilitated diffusion is getting on the guest list. Active transport is paying the bouncer (in ATP).',
};

export default {
  id: 'solutions',
  title: 'Solutions',
  intro: 'Every IV bag, injection and lab value is a solution. This unit covers how things dissolve, how to calculate and dilute concentrations (molarity, percent, mEq), and how osmosis, dialysis and membrane pumps move water and solutes in the body.',
  lessons: [mixtures, concentration, osmosis],
  questions,
  glossary,
  spicy,
};
