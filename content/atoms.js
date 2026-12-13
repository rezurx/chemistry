// Unit 2: Atoms and Radioactivity (Frost & Deal ch. 2; her Exam 1).
// Emphasis from her instructor: periodic table organization (group number = valence electrons,
// period = energy levels), subatomic particles, isotopes, radioisotopes, alpha/beta/positron/gamma
// decay, writing nuclear equations, half-life, medical uses, fission and fusion.

const atom = {
  id: 'atom',
  title: 'Inside the atom: protons, neutrons, electrons and isotopes',
  summary: 'Atoms are mostly empty space with a tiny, heavy nucleus. Isotopes differ only in neutrons.',
  objectives: [
    'Describe the charge, mass and location of protons, neutrons and electrons.',
    'Use atomic number and mass number to find the number of each subatomic particle.',
    'Define isotopes and read isotope notation.',
    'Calculate an average atomic mass from isotope abundances.',
  ],
  sections: [
    {
      id: 'subatomic',
      title: 'Subatomic particles',
      figure: 'atom',
      practice: ['particles'],
      levels: [
        `<p>Everything is made of super tiny pieces called <b>atoms</b>. They are so small that a million of them lined up would be thinner than a hair.</p>
         <p>Each atom has a middle part called the <b>nucleus</b>, with <b>protons</b> and <b>neutrons</b> inside. Even tinier <b>electrons</b> zoom around the outside. Protons are positive (+), electrons are negative (−), and neutrons are neutral (no charge).</p>`,
        `<p>An <b>atom</b> is the smallest particle of an element that still has that element's properties.</p>
         <ul><li><b>Protons</b> (+1 charge) sit in the nucleus. The number of protons is the <b>atomic number</b>, and it decides which element the atom is. Carbon always has 6.</li>
         <li><b>Neutrons</b> (no charge) also sit in the nucleus and add mass.</li>
         <li><b>Electrons</b> (−1 charge) move around the nucleus in energy levels. In a neutral atom, electrons = protons.</li></ul>
         <p>The <b>mass number</b> = protons + neutrons.</p>`,
        `<table><tr><th>Particle</th><th>Charge</th><th>Mass (amu)</th><th>Location</th></tr>
         <tr><td>Proton (p<sup>+</sup>)</td><td>+1</td><td>≈ 1</td><td>nucleus</td></tr>
         <tr><td>Neutron (n)</td><td>0</td><td>≈ 1</td><td>nucleus</td></tr>
         <tr><td>Electron (e<sup>−</sup>)</td><td>−1</td><td>≈ 0 (1/1836)</td><td>electron cloud (energy levels)</td></tr></table>
         <ul><li><b>Atomic number (Z)</b> = number of protons = number of electrons in a neutral atom.</li>
         <li><b>Mass number (A)</b> = protons + neutrons. Neutrons = A − Z.</li>
         <li><b>Atomic mass</b> on the periodic table is a weighted average of all isotopes (not a whole number).</li></ul>
         <p>Example: aluminum-27. Z = 13 → 13 protons, 13 electrons; neutrons = 27 − 13 = 14.<br>
         Cesium-133: Z = 55 → 55 p, 55 e<sup>−</sup>, 133 − 55 = 78 n.</p>
         <p>The nucleus holds nearly all the mass in a tiny volume; the atom is mostly empty space (Rutherford's gold foil experiment).</p>`,
        `<ul><li>Electrons are what chemistry is about: they form bonds and ions. Electrolytes like Na<sup>+</sup>, K<sup>+</sup> and Cl<sup>−</sup> are atoms that have lost or gained electrons, and their balance controls nerve and heart function.</li>
         <li>Protons in the nucleus matter in medicine too: MRI works by lining up hydrogen nuclei (single protons) in water and fat with a strong magnet, then reading the radio signal they give off. Remove metal objects before MRI and screen for implants.</li>
         <li>Changing the nucleus is what radioactivity does (next lesson). Ordinary chemical reactions, including every drug reaction in the body, never change the nucleus.</li></ul>`,
        `<p>Protons and neutrons are not fundamental: each is three valence quarks (proton uud, neutron udd) bound by the strong force carried by gluons. Most of a proton's mass comes from the energy of this binding (quantum chromodynamics), not the quark rest masses. Electrons are fundamental leptons.</p>
         <p>The nucleus is about 10<sup>-15</sup> m across, while the atom is about 10<sup>-10</sup> m, a ratio of 1 to 100,000. Nuclear stability depends on the neutron-to-proton ratio: light stable nuclei sit near 1:1, heavy ones need more neutrons (about 1.5:1 for lead) to offset proton-proton repulsion. Beyond bismuth (Z = 83), no nucleus is stable.</p>`,
      ],
      remember: 'PEN: Protons Positive, Electrons Negative, Neutrons Neutral. Atomic number = protons; mass number = protons + neutrons.',
    },
    {
      id: 'isotopes',
      title: 'Isotopes and atomic mass',
      practice: ['avg-mass'],
      levels: [
        `<p>Atoms of the same element can be twins that weigh a little different. They have the same number of protons, but a different number of neutrons. These "twins" are called <b>isotopes</b>.</p>
         <p>Carbon-12 and carbon-14 are both carbon. Carbon-14 just has two extra neutrons, which makes it heavier.</p>`,
        `<p><b>Isotopes</b> are atoms of the same element (same number of protons) with different numbers of neutrons, so they have different mass numbers.</p>
         <p>Hydrogen has three: hydrogen-1 (no neutrons), hydrogen-2 (deuterium, 1 neutron) and hydrogen-3 (tritium, 2 neutrons).</p>
         <p>Isotopes are written with the mass number on top and the atomic number on the bottom, like <sup>14</sup><sub>6</sub>C, or with a dash: carbon-14.</p>`,
        `<p><b>Isotope notation</b>: <sup>A</sup><sub>Z</sub>X, where A = mass number, Z = atomic number, X = symbol.</p>
         <ul><li><sup>12</sup>C, <sup>13</sup>C and <sup>14</sup>C all have 6 protons and 6 electrons, with 6, 7 and 8 neutrons.</li>
         <li>Isotopes have the same chemistry (same electrons) but different masses and nuclear stability.</li></ul>
         <p><b>Average atomic mass</b> = Σ (isotope mass × fractional abundance).<br>
         Chlorine: 75.78% <sup>35</sup>Cl (34.969 amu) and 24.22% <sup>37</sup>Cl (36.966 amu).<br>
         (34.969 × 0.7578) + (36.966 × 0.2422) = 26.50 + 8.953 = <b>35.45 amu</b>, the value on the periodic table. It sits closer to 35 because chlorine-35 is more common.</p>
         <p>1 atomic mass unit (amu) = 1/12 the mass of a carbon-12 atom.</p>`,
        `<ul><li>Stable isotopes are used as tracers in research and in the urea breath test for <i>H. pylori</i> (carbon-13 labeled urea; the bacteria's urease releases labeled CO<sub>2</sub>).</li>
         <li>Radioisotopes of an element behave chemically like the normal one, which is why they reach the same organs: radioactive iodine goes to the thyroid just like dietary iodine.</li>
         <li>Deuterium-labeled drugs (deutetrabenazine for Huntington chorea) are metabolized more slowly because C-D bonds are harder to break than C-H bonds.</li></ul>`,
        `<p>Isotopes differ slightly in chemistry through mass-dependent effects: the <b>kinetic isotope effect</b> (bonds to heavier isotopes have lower zero-point vibrational energy, so they break more slowly; k<sub>H</sub>/k<sub>D</sub> can be 6 to 10) and equilibrium fractionation. Biological processes fractionate isotopes, so δ<sup>13</sup>C and δ<sup>15</sup>N ratios in hair or bone reveal diet (C4 plants such as corn vs C3 plants), and doubly labeled water (<sup>2</sup>H<sub>2</sub><sup>18</sup>O) measures total energy expenditure in free-living people.</p>
         <p>Because natural isotope abundances vary by source, IUPAC now gives some standard atomic weights as intervals (for example hydrogen [1.00784, 1.00811]).</p>`,
      ],
      remember: 'ISOtopes have the same number of protons (iso = same element) but different neutrons. Think "same name, different weight."',
    },
  ],
  flashcards: [
    { front: 'Proton', back: '+1 charge, about 1 amu, in the nucleus. Number of protons = atomic number.' },
    { front: 'Neutron', back: 'No charge, about 1 amu, in the nucleus.' },
    { front: 'Electron', back: '−1 charge, almost no mass, in energy levels around the nucleus.' },
    { front: 'Mass number', back: 'Protons + neutrons.' },
    { front: 'How to find neutrons', back: 'Mass number − atomic number.' },
    { front: 'Isotopes', back: 'Atoms of the same element with different numbers of neutrons.' },
    { front: 'Average atomic mass', back: 'Weighted average of isotope masses by their natural abundance.' },
    { front: 'Aluminum-27: p, n, e', back: '13 protons, 14 neutrons, 13 electrons.' },
  ],
};

const periodic = {
  id: 'periodic',
  title: 'The periodic table',
  summary: 'How the table is organized, and what group and period numbers tell you.',
  objectives: [
    'Locate groups, periods, metals, nonmetals and metalloids.',
    'Name the main families: alkali metals, alkaline earth metals, transition metals, halogens and noble gases.',
    'Use group number to find valence electrons and period number to find energy levels.',
    'Describe trends in atomic size and ionization energy.',
  ],
  sections: [
    {
      id: 'table-layout',
      title: 'Groups, periods and families',
      figure: 'periodicRegions',
      levels: [
        `<p>The periodic table is like a big organized closet for all the elements. Each box holds one element with its short name, like H for hydrogen or O for oxygen.</p>
         <p>Elements in the same <b>column</b> act like family members: they behave in similar ways. Metals live on the left side; nonmetals live on the right.</p>`,
        `<p>Each box shows the element's <b>symbol</b>, <b>atomic number</b> and <b>atomic mass</b>.</p>
         <ul><li><b>Groups</b> are the columns (1 to 18). Elements in a group have similar chemical behavior.</li>
         <li><b>Periods</b> are the rows (1 to 7).</li>
         <li><b>Metals</b> (left of the staircase line) are shiny, conduct electricity and lose electrons. <b>Nonmetals</b> (right side) are dull and gain or share electrons. <b>Metalloids</b> along the staircase are in between.</li></ul>
         <p>Families: <b>alkali metals</b> (group 1), <b>alkaline earth metals</b> (group 2), <b>transition metals</b> (groups 3 to 12), <b>halogens</b> (group 17) and <b>noble gases</b> (group 18).</p>`,
        `<p>Mendeleev arranged elements so properties repeat periodically; the modern table orders them by atomic number.</p>
         <table><tr><th>Region</th><th>What it tells you</th></tr>
         <tr><td>Group number (main groups 1, 2, 13 to 18)</td><td>Number of <b>valence electrons</b> (for 13 to 18, use the last digit: group 15 = 5)</td></tr>
         <tr><td>Period number</td><td>Number of <b>energy levels</b> (shells) holding electrons</td></tr></table>
         <table><tr><th>Family</th><th>Group</th><th>Valence e<sup>−</sup></th><th>Behavior</th></tr>
         <tr><td>Alkali metals (Li, Na, K)</td><td>1</td><td>1</td><td>very reactive, lose 1 e<sup>−</sup> → 1+ ions</td></tr>
         <tr><td>Alkaline earth metals (Mg, Ca)</td><td>2</td><td>2</td><td>lose 2 e<sup>−</sup> → 2+ ions</td></tr>
         <tr><td>Transition metals (Fe, Cu, Zn)</td><td>3 to 12</td><td>varies</td><td>some form more than one ion</td></tr>
         <tr><td>Halogens (F, Cl, Br, I)</td><td>17</td><td>7</td><td>very reactive nonmetals, gain 1 e<sup>−</sup> → 1− ions</td></tr>
         <tr><td>Noble gases (He, Ne, Ar)</td><td>18</td><td>8 (He: 2)</td><td>full outer shell, almost unreactive</td></tr></table>
         <p>Hydrogen sits in group 1 but is a nonmetal. The lanthanides and actinides sit below the table to keep it narrow.</p>
         <p><b>Trends</b>: atoms get <b>bigger</b> going down a group (more shells) and <b>smaller</b> going left to right across a period (more protons pull the electrons in). <b>Ionization energy</b>, the energy needed to remove a valence electron from a gaseous atom, goes the opposite way: it increases going up and to the right. That is why metals (low ionization energy) lose electrons easily.</p>`,
        `<ul><li>Elements in the same group can substitute for each other in the body, sometimes dangerously. Lithium (group 1) mimics sodium, so a low-sodium diet or dehydration raises lithium levels toward toxicity. Strontium and radium (group 2) behave like calcium and go to bone.</li>
         <li>Electrolyte ions you will monitor daily: Na<sup>+</sup> and K<sup>+</sup> (group 1), Ca<sup>2+</sup> and Mg<sup>2+</sup> (group 2), Cl<sup>−</sup> (group 17).</li>
         <li>Heavy metals (lead, mercury, arsenic) are toxic because they bind sulfur groups in proteins and enzymes. Treatment uses chelating agents that grab the metal so the kidneys can remove it.</li></ul>
         <p>Tap any element in the app's <a href="#/tools/table">periodic table tool</a> to see why nurses care about it.</p>`,
        `<p>The table's shape comes from quantum mechanics: periods fill shells in the order set by the Madelung (n + l) rule, giving the s-block (groups 1 and 2), p-block (13 to 18), d-block (3 to 12) and f-block (lanthanides and actinides). Period lengths 2, 8, 8, 18, 18, 32, 32 reflect the orbital capacities 2n<sup>2</sup> plus filling order.</p>
         <p>Relativistic effects matter for heavy elements: inner electrons in gold move at a large fraction of the speed of light, contracting the 6s orbital, which explains gold's color and mercury's liquid state at room temperature. Element 117, tennessine, was named for Tennessee (Oak Ridge, Vanderbilt and the University of Tennessee helped discover it).</p>`,
      ],
      remember: 'Group number = valence electrons ("group = grab bag of outer electrons"). Period number = number of shells. Metals left, nonmetals right, metalloids on the staircase.',
    },
  ],
  flashcards: [
    { front: 'Group vs period', back: 'Group = column (similar properties, same valence electrons). Period = row (same number of energy levels).' },
    { front: 'Alkali metals', back: 'Group 1 (Li, Na, K): 1 valence electron, form 1+ ions, very reactive.' },
    { front: 'Alkaline earth metals', back: 'Group 2 (Mg, Ca): 2 valence electrons, form 2+ ions.' },
    { front: 'Halogens', back: 'Group 17 (F, Cl, Br, I): 7 valence electrons, form 1− ions.' },
    { front: 'Noble gases', back: 'Group 18: full outer shell, very unreactive.' },
    { front: 'Metalloids', back: 'Elements on the staircase line with properties between metals and nonmetals (B, Si, Ge, As, Sb, Te).' },
    { front: 'Ionization energy', back: 'Energy needed to remove a valence electron from a gaseous atom. Increases up and to the right.' },
    { front: 'Atomic size trend', back: 'Larger going down a group; smaller going left to right across a period.' },
  ],
};

const nuclear = {
  id: 'nuclear',
  title: 'Radioactivity, nuclear equations and half-life',
  summary: 'Unstable nuclei give off radiation. Nurses meet it in imaging, cancer treatment and safety rules.',
  objectives: [
    'Describe alpha, beta, positron and gamma radiation and what shields each.',
    'Write and complete nuclear decay equations.',
    'Solve half-life problems.',
    'Explain medical uses of radioisotopes, radiation safety, and fission vs fusion.',
  ],
  sections: [
    {
      id: 'radiation-types',
      title: 'Types of radiation',
      figure: 'radiation',
      levels: [
        `<p>Some atoms are wobbly and unstable, like a tower of blocks about to fall. To calm down, they shoot out tiny bits of energy or particles. That is called <b>radiation</b>.</p>
         <p>Some radiation is weak and can be stopped by a sheet of paper. Some is strong and needs thick lead, which is why the X-ray tech gives you a heavy lead apron.</p>`,
        `<p>A <b>radioisotope</b> is an unstable isotope that gives off <b>radiation</b> from its nucleus to become more stable. This is <b>radioactive decay</b>.</p>
         <ul><li><b>Alpha (α)</b>: 2 protons + 2 neutrons (a helium nucleus). Heavy and slow; stopped by paper or skin.</li>
         <li><b>Beta (β)</b>: a fast electron that comes out of the nucleus when a neutron turns into a proton. Stopped by aluminum or heavy clothing.</li>
         <li><b>Positron (β<sup>+</sup>)</b>: like an electron but positive; made when a proton turns into a neutron.</li>
         <li><b>Gamma (γ)</b>: pure high-energy light with no mass and no charge. Very penetrating; needs lead or thick concrete.</li></ul>`,
        `<table><tr><th>Radiation</th><th>Symbol</th><th>Mass / charge</th><th>Shielding</th><th>Change to nucleus</th></tr>
         <tr><td>Alpha</td><td><sup>4</sup><sub>2</sub>He or α</td><td>4 / 2+</td><td>paper, skin</td><td>A − 4, Z − 2</td></tr>
         <tr><td>Beta</td><td><sup>0</sup><sub>−1</sub>e or β</td><td>0 / 1−</td><td>aluminum, clothing</td><td>neutron → proton: A same, Z + 1</td></tr>
         <tr><td>Positron</td><td><sup>0</sup><sub>+1</sub>e or β<sup>+</sup></td><td>0 / 1+</td><td>like beta</td><td>proton → neutron: A same, Z − 1</td></tr>
         <tr><td>Gamma</td><td><sup>0</sup><sub>0</sub>γ</td><td>0 / 0</td><td>lead, concrete</td><td>no change in A or Z; just energy</td></tr></table>
         <p>All of these are <b>ionizing radiation</b>: they have enough energy to knock electrons off molecules, which can break bonds in DNA. All isotopes of elements with atomic number 83 (bismuth) and higher are radioactive, and some lighter elements have radioisotopes too (C-14, I-131, Co-60).</p>
         <p>A metastable nucleus (marked "m", like technetium-99m) releases only gamma rays as it settles to a lower energy state.</p>`,
        `<p><b>Radiation safety</b> rests on three principles: <b>time</b> (spend as little as needed near the source), <b>distance</b> (intensity drops with the square of distance: double the distance, one quarter the dose) and <b>shielding</b> (lead aprons, thyroid collars, lead-lined rooms). The goal is ALARA: as low as reasonably achievable.</p>
         <ul><li>Patients with sealed implants (brachytherapy seeds) are in a private room with signage; pregnant staff and visitors do not enter; care is clustered; a lead container and long forceps stay in the room in case a source falls out (never touch it by hand).</li>
         <li>Staff wear dosimeter badges to track exposure.</li>
         <li>Alpha emitters are harmless outside the body but very damaging if swallowed or inhaled, because all their energy is deposited in a tiny volume of tissue (radon in lungs; polonium-210 poisoning).</li></ul>`,
        `<p>Radiation damage scales with absorbed dose (gray, Gy = 1 J/kg) weighted by radiation type (alpha has a weighting factor of 20, beta and gamma 1) and tissue sensitivity, giving the effective dose in sieverts (Sv). Background exposure in the US averages about 6 mSv per year (about half from radon, much of the rest from medical imaging); a chest X-ray is about 0.1 mSv and an abdominal CT about 8 to 10 mSv.</p>
         <p>High linear energy transfer (LET) alpha particles cause clustered double-strand DNA breaks that are hard to repair. Targeted alpha therapy exploits this: radium-223 (bone metastases) and actinium-225 or lead-212 attached to tumor-seeking molecules. Lower-LET gamma and X-rays act largely indirectly through hydroxyl radicals from water radiolysis, which is why well-oxygenated tumors respond better (the oxygen enhancement effect).</p>`,
      ],
      remember: 'Alpha is A Big Hulk (heavy, stopped by paper). Beta is a Bullet. Gamma is a Ghost that goes through almost everything.',
    },
    {
      id: 'nuclear-equations',
      title: 'Writing nuclear equations',
      practice: ['nuclear-eq'],
      levels: [
        `<p>When an unstable atom shoots out radiation, it can turn into a different element! It's like a magic trick, but real.</p>
         <p>Scientists write it down like a math sentence, and the numbers on both sides always have to add up.</p>`,
        `<p>A <b>nuclear equation</b> shows a radioisotope turning into a new nucleus plus radiation. Two rules: the <b>mass numbers</b> (top) must add up to the same total on both sides, and so must the <b>atomic numbers</b> (bottom).</p>
         <p>Example (alpha decay): <sup>238</sup><sub>92</sub>U → <sup>234</sup><sub>90</sub>Th + <sup>4</sup><sub>2</sub>He. Top: 238 = 234 + 4. Bottom: 92 = 90 + 2. Atomic number 90 is thorium.</p>`,
        `<p><b>Method</b>: write what you know, find the missing mass number and atomic number by subtraction, then look up the element with that atomic number.</p>
         <ul><li><b>Alpha decay of radon-198</b>: <sup>198</sup><sub>86</sub>Rn → <sup>194</sup><sub>84</sub>Po + <sup>4</sup><sub>2</sub>He</li>
         <li><b>Beta decay of uranium-237</b>: <sup>237</sup><sub>92</sub>U → <sup>237</sup><sub>93</sub>Np + <sup>0</sup><sub>−1</sub>e (a neutron became a proton, so Z goes up 1)</li>
         <li><b>Positron emission from silicon-26</b>: <sup>26</sup><sub>14</sub>Si → <sup>26</sup><sub>13</sub>Al + <sup>0</sup><sub>+1</sub>e (a proton became a neutron, so Z goes down 1)</li>
         <li><b>Gamma emission from technetium-99m</b>: <sup>99m</sup><sub>43</sub>Tc → <sup>99</sup><sub>43</sub>Tc + <sup>0</sup><sub>0</sub>γ (same element, less energy)</li></ul>
         <table><tr><th>Decay</th><th>Mass number</th><th>Atomic number</th></tr>
         <tr><td>Alpha</td><td>− 4</td><td>− 2</td></tr><tr><td>Beta</td><td>same</td><td>+ 1</td></tr>
         <tr><td>Positron</td><td>same</td><td>− 1</td></tr><tr><td>Gamma</td><td>same</td><td>same</td></tr></table>
         <p>The atomic number (bottom number) decides the element, so always check it against the periodic table.</p>`,
        `<ul><li>PET scans use fluorine-18 attached to glucose (FDG). <sup>18</sup><sub>9</sub>F → <sup>18</sup><sub>8</sub>O + <sup>0</sup><sub>+1</sub>e. The positron meets an electron and both turn into two gamma rays traveling in opposite directions, which the scanner detects. Cancer cells take up lots of glucose, so they light up. Blood glucose is checked before the scan because high glucose competes with FDG.</li>
         <li>Iodine-131 is a beta emitter: <sup>131</sup><sub>53</sub>I → <sup>131</sup><sub>54</sub>Xe + <sup>0</sup><sub>−1</sub>e. The beta particles destroy overactive thyroid tissue. Patients get instructions to limit close contact, use separate utensils, flush twice and drink fluids for several days.</li>
         <li>Technetium-99m emits only gamma rays, which pass out of the body to the camera with little tissue damage: perfect for imaging bone, heart and lungs.</li></ul>`,
        `<p>Nuclear stability is mapped on the chart of nuclides (N vs Z), with a "band of stability." Nuclei with too many neutrons undergo β<sup>−</sup> decay; too many protons undergo β<sup>+</sup> or electron capture (an inner electron is absorbed, Z − 1, often followed by X-ray emission); very heavy nuclei alpha decay or fission. Decay energies come from mass defect: E = Δmc<sup>2</sup>, with 1 amu ≈ 931.5 MeV.</p>
         <p>Beta decay releases an antineutrino (β<sup>−</sup>) or neutrino (β<sup>+</sup>), which is why beta particles have a continuous energy spectrum. This puzzle led Pauli to propose the neutrino in 1930. Positron annihilation produces two 511 keV photons at nearly 180°, the physics behind coincidence detection in PET.</p>`,
      ],
      remember: 'Top numbers add up, bottom numbers add up. Alpha: minus 4, minus 2. Beta: bottom goes up 1. Positron: bottom goes down 1. Gamma: nothing changes but the energy.',
    },
    {
      id: 'half-life',
      title: 'Half-life and medical isotopes',
      figure: 'decay',
      practice: ['half-life'],
      levels: [
        `<p>Imagine a big bowl of popcorn kernels popping. After a while, half have popped. Wait the same amount of time again, and half of the leftovers pop. Radioactive atoms work the same way.</p>
         <p>The time it takes for half to change is called the <b>half-life</b>.</p>`,
        `<p>The <b>half-life</b> (t<sub>1/2</sub>) is the time it takes for half of a radioactive sample to decay. Each isotope has its own half-life, from fractions of a second to billions of years.</p>
         <p>After 1 half-life, 1/2 is left. After 2, 1/4. After 3, 1/8. After 4, 1/16.</p>
         <p>Example: 100 mg of an isotope with a 6-hour half-life → 50 mg at 6 h → 25 mg at 12 h → 12.5 mg at 18 h.</p>`,
        `<p><b>Half-life problems</b>:</p>
         <ol><li>Number of half-lives n = total time ÷ half-life.</li>
         <li>Amount left = starting amount × (1/2)<sup>n</sup>, or just halve it n times.</li></ol>
         <p>Example: iodine-131 has t<sub>1/2</sub> = 8.0 days. How much of a 160 mg dose remains after 32 days?<br>
         n = 32 ÷ 8.0 = 4. 160 → 80 → 40 → 20 → <b>10 mg</b>.</p>
         <table><tr><th>Isotope</th><th>Half-life</th><th>Medical use</th></tr>
         <tr><td>Technetium-99m</td><td>6.0 hours</td><td>imaging bone, heart, lungs, other organs</td></tr>
         <tr><td>Fluorine-18</td><td>110 minutes</td><td>PET scans (FDG)</td></tr>
         <tr><td>Iodine-131</td><td>8.0 days</td><td>hyperthyroidism, thyroid cancer</td></tr>
         <tr><td>Iodine-125</td><td>60 days</td><td>prostate cancer seed implants</td></tr>
         <tr><td>Cobalt-60</td><td>5.3 years</td><td>external radiation therapy, sterilizing equipment</td></tr>
         <tr><td>Carbon-14</td><td>5,730 years</td><td>radiocarbon dating</td></tr></table>
         <p>Medical isotopes for diagnosis have <b>short half-lives</b> so they leave quickly, limiting exposure.</p>`,
        `<ul><li>The patient's dose decreases by both physical decay and biological elimination (urine, stool). The effective half-life is shorter than either alone: 1/t<sub>eff</sub> = 1/t<sub>physical</sub> + 1/t<sub>biological</sub>.</li>
         <li>After a Tc-99m scan, encourage fluids and frequent voiding to clear the tracer; most is gone within a day.</li>
         <li>Drug half-life uses the same math: after about 4 to 5 half-lives a drug is considered essentially eliminated, and with regular dosing it takes about 4 to 5 half-lives to reach steady state. A drug with a 24-hour half-life (such as some antidepressants) takes about 5 days to reach steady state.</li></ul>`,
        `<p>Radioactive decay is a first-order process: N(t) = N<sub>0</sub>e<sup>−λt</sup>, with decay constant λ = ln 2 / t<sub>1/2</sub>. Activity A = λN, measured in becquerels (1 Bq = 1 decay/s) or curies (1 Ci = 3.7 × 10<sup>10</sup> Bq). Each nucleus decays randomly; half-life is a statistical property of large populations.</p>
         <p>Tc-99m is produced on site from a molybdenum-99 "generator" (Mo-99, t<sub>1/2</sub> 66 h, decays to Tc-99m), eluted with saline daily ("milking the cow"). Global Mo-99 supply depends on a handful of research reactors, and shortages have disrupted nuclear medicine; newer accelerator-based production avoids highly enriched uranium. First-order kinetics also describe most drug elimination, so the same equation predicts drug levels.</p>`,
      ],
      remember: 'Halve it, halve it again: 1/2, 1/4, 1/8, 1/16. Count half-lives first (time ÷ half-life), then start chopping.',
    },
    {
      id: 'fission-fusion',
      title: 'Fission and fusion',
      levels: [
        `<p>Atoms hold a giant amount of energy in their middle. Breaking a big atom apart releases energy; this is how some power plants work. Squishing tiny atoms together releases even more energy; this is how the Sun shines.</p>`,
        `<p><b>Nuclear fission</b>: a large nucleus (like uranium-235) is hit by a neutron and splits into smaller nuclei, releasing more neutrons and a huge amount of energy. The extra neutrons can split more nuclei: a <b>chain reaction</b>. Nuclear power plants control this.</p>
         <p><b>Nuclear fusion</b>: small nuclei (like hydrogen) join to form a larger nucleus (helium), releasing even more energy per gram. The Sun runs on fusion.</p>`,
        `<table><tr><th></th><th>Fission</th><th>Fusion</th></tr>
         <tr><td>Process</td><td>large nucleus splits into smaller ones</td><td>small nuclei combine into a larger one</td></tr>
         <tr><td>Example</td><td><sup>235</sup>U + n → <sup>141</sup>Ba + <sup>92</sup>Kr + 3 n + energy</td><td><sup>2</sup>H + <sup>3</sup>H → <sup>4</sup>He + n + energy</td></tr>
         <tr><td>Where</td><td>nuclear power plants, atomic bombs</td><td>the Sun and stars, hydrogen bombs, experimental reactors</td></tr>
         <tr><td>Conditions</td><td>critical mass and a neutron source</td><td>extremely high temperature and pressure</td></tr>
         <tr><td>Waste</td><td>long-lived radioactive waste</td><td>much less</td></tr></table>
         <p>Both release a very large amount of energy because a small amount of mass is converted into energy (E = mc<sup>2</sup>). Check the balance of mass numbers and atomic numbers the same way as for decay.</p>`,
        `<ul><li>Fission products released in nuclear accidents include iodine-131, which the thyroid absorbs. Potassium iodide (KI) tablets flood the thyroid with stable iodine so it does not take up the radioactive kind. KI protects only the thyroid and only against radioactive iodine.</li>
         <li>Hospitals have emergency plans for radiation incidents: decontaminate (removing clothing removes most external contamination), then treat life-threatening injuries first.</li></ul>`,
        `<p>Binding energy per nucleon peaks near iron-56 (about 8.8 MeV). Fusing lighter nuclei or splitting heavier ones both move toward that peak and release energy. Fission of one U-235 nucleus releases about 200 MeV; D-T fusion releases 17.6 MeV but per unit mass yields roughly four times more than fission. In December 2022 the National Ignition Facility achieved target gain above 1 (more fusion energy out than laser energy delivered to the target), though not yet net energy for the whole facility.</p>`,
      ],
      remember: 'FISSion = splitting like a fissure (crack). FUSion = fusing together, like the Sun.',
    },
  ],
  flashcards: [
    { front: 'Radioisotope', back: 'An unstable isotope that emits radiation from its nucleus.' },
    { front: 'Alpha particle', back: '2 protons + 2 neutrons (helium nucleus). Mass number −4, atomic number −2. Stopped by paper or skin.' },
    { front: 'Beta particle', back: 'A fast electron from the nucleus; a neutron becomes a proton. Atomic number +1.' },
    { front: 'Positron emission', back: 'A proton becomes a neutron and emits a positive electron. Atomic number −1.' },
    { front: 'Gamma ray', back: 'High-energy radiation with no mass or charge. Needs lead or concrete.' },
    { front: 'Rule for nuclear equations', back: 'Mass numbers and atomic numbers must each add up to the same total on both sides.' },
    { front: 'Half-life', back: 'Time for half of a radioactive sample to decay.' },
    { front: 'Radiation safety principles', back: 'Time, distance, shielding (ALARA).' },
    { front: 'Technetium-99m', back: 'Gamma emitter, half-life 6 hours, most common imaging isotope.' },
    { front: 'Iodine-131', back: 'Beta emitter, half-life 8 days, treats hyperthyroidism and thyroid cancer.' },
    { front: 'Fission vs fusion', back: 'Fission: big nucleus splits (power plants). Fusion: small nuclei join (the Sun).' },
  ],
};

const questions = [
  { id: 'q-a-1', lesson: 'atom', level: 1, type: 'mc', tags: [], stem: 'Which part of an atom has a negative charge?', choices: ['Proton', 'Neutron', 'Electron', 'Nucleus'], answer: 2, explain: 'Electrons are negative. Protons are positive, neutrons have no charge, and the nucleus (protons plus neutrons) is positive overall.' },
  { id: 'q-a-2', lesson: 'atom', level: 2, type: 'mc', tags: ['teas'], stem: 'The atomic number of an element tells you the number of:', choices: ['Neutrons', 'Protons', 'Protons plus neutrons', 'Isotopes'], answer: 1, explain: 'Atomic number = number of protons, which identifies the element. Protons plus neutrons is the mass number.' },
  { id: 'q-a-3', lesson: 'atom', level: 3, type: 'mc', tags: [], stem: 'How many neutrons are in cesium-133 (atomic number 55)?', choices: ['55', '78', '133', '188'], answer: 1, explain: 'Neutrons = mass number − atomic number = 133 − 55 = 78.' },
  { id: 'q-a-4', lesson: 'atom', level: 3, type: 'mc', tags: ['teas'], stem: 'Carbon-12 and carbon-14 differ in their number of:', choices: ['Protons', 'Electrons', 'Neutrons', 'Valence electrons'], answer: 2, explain: 'Isotopes of the same element have the same protons (and electrons when neutral) but different numbers of neutrons: 6 vs 8.' },
  { id: 'q-a-5', lesson: 'atom', level: 3, type: 'mc', tags: [], stem: 'An element has two isotopes: 69.15% with mass 62.93 amu and 30.85% with mass 64.93 amu. Its average atomic mass is closest to:', choices: ['63.55 amu', '63.93 amu', '64.55 amu', '127.9 amu'], answer: 0, explain: '(62.93 × 0.6915) + (64.93 × 0.3085) = 43.52 + 20.03 = 63.55 amu (copper). It is closer to 62.93 because that isotope is more common.' },
  { id: 'q-a-6', lesson: 'atom', level: 4, type: 'mc', tags: ['nclex'], stem: 'A patient is scheduled for an MRI. Which question is the PRIORITY before the scan, given how MRI works?', choices: ['"Are you allergic to iodine?"', '"Do you have a pacemaker or any metal implants?"', '"When did you last eat?"', '"Have you had a chest X-ray this year?"'], answer: 1, explain: 'MRI uses a very strong magnet to align hydrogen nuclei. Metal implants, pacemakers and some devices can move, heat up or malfunction. MRI uses no ionizing radiation.' },
  { id: 'q-a-7', lesson: 'atom', level: 5, type: 'mc', tags: [], stem: 'Why can deuterium-substituted drugs last longer in the body?', choices: ['Deuterium is radioactive and blocks enzymes', 'C-D bonds have lower zero-point energy and break more slowly (kinetic isotope effect)', 'Deuterium makes the drug more water-soluble', 'Deuterium adds a proton, changing the element'], answer: 1, explain: 'A heavier isotope lowers the vibrational zero-point energy of the bond, so more energy is needed to break it. If C-H bond breaking is rate-limiting in metabolism, the deuterated drug is metabolized more slowly. Deuterium is stable, not radioactive.' },
  { id: 'q-p-1', lesson: 'periodic', level: 1, type: 'mc', tags: [], stem: 'On the periodic table, metals are mostly on the:', choices: ['Left side', 'Right side', 'Top row only', 'Bottom row only'], answer: 0, explain: 'Metals are on the left and in the middle. Nonmetals are on the upper right.' },
  { id: 'q-p-2', lesson: 'periodic', level: 2, type: 'mc', tags: ['teas'], stem: 'Elements in the same group (column) have similar properties because they have the same number of:', choices: ['Neutrons', 'Energy levels', 'Valence electrons', 'Protons'], answer: 2, explain: 'Elements in a group have the same number of valence (outer) electrons, which control chemical behavior. Same period = same number of energy levels.' },
  { id: 'q-p-3', lesson: 'periodic', level: 3, type: 'mc', tags: [], stem: 'Which element is a halogen?', choices: ['Sodium', 'Calcium', 'Bromine', 'Argon'], answer: 2, explain: 'Halogens are group 17: F, Cl, Br, I. Sodium is an alkali metal, calcium an alkaline earth metal, argon a noble gas.' },
  { id: 'q-p-4', lesson: 'periodic', level: 3, type: 'mc', tags: [], stem: 'Phosphorus is in period 3, group 15. How many energy levels and valence electrons does it have?', choices: ['3 levels, 5 valence electrons', '5 levels, 3 valence electrons', '3 levels, 15 valence electrons', '15 levels, 3 valence electrons'], answer: 0, explain: 'Period number = energy levels (3). For groups 13 to 18, the last digit gives valence electrons (5).' },
  { id: 'q-p-5', lesson: 'periodic', level: 3, type: 'mc', tags: [], stem: 'Which atom has the highest ionization energy?', choices: ['Na', 'K', 'Cl', 'Mg'], answer: 2, explain: 'Ionization energy increases up and to the right. Chlorine is farthest right of these, so its electrons are held most tightly. Metals like Na and K lose electrons easily.' },
  { id: 'q-p-6', lesson: 'periodic', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client taking lithium is started on a low-sodium diet and a diuretic. Why is the nurse concerned?', choices: ['Lithium and sodium are in the same group, so with less sodium the kidneys retain more lithium, risking toxicity', 'Lithium reacts with sodium to form a toxic gas', 'Low sodium makes lithium radioactive', 'Diuretics convert lithium into potassium'], answer: 0, explain: 'Lithium is handled by the kidney much like sodium (both group 1). When sodium is low or the patient is dehydrated, the kidney holds onto sodium and lithium together, so lithium levels rise toward toxicity.' },
  { id: 'q-p-7', lesson: 'periodic', level: 5, type: 'mc', tags: [], stem: 'Why is gold yellow while silver is silvery?', choices: ['Gold has more neutrons', 'Relativistic contraction of gold\'s 6s orbital narrows the 5d to 6s gap so it absorbs blue light', 'Gold is a noble gas', 'Silver reflects only blue light'], answer: 1, explain: 'In heavy atoms, inner electrons move fast enough for relativity to matter. Gold\'s 6s orbital contracts and the 5d orbitals expand, lowering the energy gap into the visible range, so gold absorbs blue light and looks yellow.' },
  { id: 'q-n-1', lesson: 'nuclear', level: 1, type: 'mc', tags: [], stem: 'Why does the X-ray technician give you a heavy lead apron?', choices: ['To keep you warm', 'To block radiation from parts of your body that are not being imaged', 'To make the picture brighter', 'Because lead is magnetic'], answer: 1, explain: 'Lead is dense and absorbs X-rays and gamma rays, protecting organs that do not need to be exposed.' },
  { id: 'q-n-2', lesson: 'nuclear', level: 2, type: 'mc', tags: ['teas'], stem: 'Which type of radiation is the most penetrating?', choices: ['Alpha', 'Beta', 'Gamma', 'All are the same'], answer: 2, explain: 'Gamma rays have no mass or charge and need lead or concrete to stop. Alpha is stopped by paper; beta by aluminum.' },
  { id: 'q-n-3', lesson: 'nuclear', level: 3, type: 'mc', tags: [], stem: 'Complete: alpha decay of radon-198 (Z = 86) produces:', choices: ['Polonium-194', 'Radon-194', 'Radium-198', 'Polonium-198'], answer: 0, explain: 'Alpha decay removes 4 from the mass number and 2 from the atomic number: 198 − 4 = 194; 86 − 2 = 84, which is polonium.' },
  { id: 'q-n-4', lesson: 'nuclear', level: 3, type: 'mc', tags: [], stem: 'Beta decay of uranium-237 (Z = 92) produces:', choices: ['Thorium-233', 'Neptunium-237', 'Protactinium-237', 'Uranium-236'], answer: 1, explain: 'In beta decay a neutron becomes a proton: mass number stays 237, atomic number rises to 93, which is neptunium.' },
  { id: 'q-n-5', lesson: 'nuclear', level: 3, type: 'mc', tags: [], stem: 'Positron emission from silicon-26 (Z = 14) produces:', choices: ['Aluminum-26', 'Phosphorus-26', 'Silicon-25', 'Magnesium-22'], answer: 0, explain: 'In positron emission a proton becomes a neutron: mass number stays 26, atomic number drops to 13, which is aluminum.' },
  { id: 'q-n-6', lesson: 'nuclear', level: 3, type: 'mc', tags: ['teas'], stem: 'Iodine-131 has a half-life of 8 days. How much of an 80 mg sample remains after 24 days?', choices: ['40 mg', '20 mg', '10 mg', '26.7 mg'], answer: 2, explain: '24 ÷ 8 = 3 half-lives. 80 → 40 → 20 → 10 mg.' },
  { id: 'q-n-7', lesson: 'nuclear', level: 4, type: 'sata', tags: ['nclex'], stem: 'A client has a sealed radioactive implant for cervical cancer. Which actions are appropriate? Select all that apply.', choices: ['Place the client in a private room with a radiation sign', 'Keep a lead container and long-handled forceps in the room', 'Pick up a dislodged implant with gloved hands and put it back', 'Limit each visitor to a short time and keep them at a distance', 'Assign a pregnant nurse because the implant is sealed'], answer: [0, 1, 3], explain: 'Time, distance and shielding: private room, signage, short visits at a distance. A dislodged source is picked up with forceps (never hands) and placed in the lead container. Pregnant staff and visitors should not be exposed.' },
  { id: 'q-n-8', lesson: 'nuclear', level: 4, type: 'mc', tags: ['nclex'], stem: 'Why is technetium-99m ideal for diagnostic scans?', choices: ['It emits alpha particles that stay in the organ', 'It emits only gamma rays and has a short half-life (6 hours)', 'It has a half-life of thousands of years, so images are stable', 'It is not radioactive'], answer: 1, explain: 'Gamma rays leave the body to reach the camera with relatively little tissue damage, and the 6-hour half-life means the dose fades quickly.' },
  { id: 'q-n-9', lesson: 'nuclear', level: 2, type: 'mc', tags: ['teas'], stem: 'The process that powers the Sun, in which small nuclei join to make a larger one, is:', choices: ['Fission', 'Fusion', 'Alpha decay', 'Combustion'], answer: 1, explain: 'Fusion combines small nuclei (hydrogen into helium). Fission splits large nuclei, as in nuclear power plants.' },
  { id: 'q-n-10', lesson: 'nuclear', level: 5, type: 'mc', tags: [], stem: 'A radiopharmaceutical has a physical half-life of 6 h and a biological half-life of 12 h. What is its effective half-life?', choices: ['18 h', '9 h', '4 h', '6 h'], answer: 2, explain: '1/t_eff = 1/6 + 1/12 = 3/12, so t_eff = 4 h. The effective half-life is always shorter than either one alone.' },
  { id: 'q-n-11', lesson: 'nuclear', level: 1, type: 'mc', tags: [], stem: 'If you have 8 radioactive candies (pretend!) and the half-life is 1 hour, how many are left after 1 hour?', choices: ['8', '4', '2', '0'], answer: 1, explain: 'After one half-life, half are left: 8 becomes 4.' },
  { id: 'q-a-8', lesson: 'atom', level: 1, type: 'mc', tags: [], stem: 'Which particles are found in the nucleus of an atom?', choices: ['Protons and electrons', 'Protons and neutrons', 'Neutrons and electrons', 'Only electrons'], answer: 1, explain: 'Protons and neutrons are packed in the tiny nucleus. Electrons move around it.' },
  { id: 'q-a-9', lesson: 'atom', level: 2, type: 'mc', tags: ['teas'], stem: 'The mass number of an atom equals:', choices: ['Protons only', 'Protons + neutrons', 'Protons + electrons', 'Neutrons + electrons'], answer: 1, explain: 'Mass number = protons + neutrons. Electrons are so light they are not counted.' },
  { id: 'q-a-10', lesson: 'atom', level: 3, type: 'mc', tags: [], stem: 'How many electrons does a Mg²⁺ ion have? (Mg, Z = 12)', choices: ['10', '12', '14', '24'], answer: 0, explain: 'A neutral Mg atom has 12 electrons. A 2+ charge means it lost 2, so 12 − 2 = 10.' },
  { id: 'q-a-11', lesson: 'atom', level: 3, type: 'mc', tags: [], stem: 'How many protons, neutrons and electrons are in the ion ³⁷Cl⁻? (Cl, Z = 17)', choices: ['17 p, 20 n, 18 e', '17 p, 20 n, 17 e', '18 p, 19 n, 17 e', '17 p, 37 n, 18 e'], answer: 0, explain: 'Protons = Z = 17. Neutrons = 37 − 17 = 20. The 1− charge means one extra electron: 17 + 1 = 18.' },
  { id: 'q-p-8', lesson: 'periodic', level: 2, type: 'mc', tags: ['teas'], stem: 'Group 18 elements (helium, neon, argon) are called:', choices: ['Alkali metals', 'Halogens', 'Noble gases', 'Transition metals'], answer: 2, explain: 'Noble gases have full outer shells, so they almost never react.' },
  { id: 'q-p-9', lesson: 'periodic', level: 3, type: 'mc', tags: [], stem: 'Using the shell model (2n² electrons per shell), how are sodium\'s 11 electrons arranged?', choices: ['2-8-1', '2-9', '8-2-1', '2-2-7'], answer: 0, explain: 'Shell 1 holds 2, shell 2 holds 8, and the last electron goes into shell 3: 2-8-1. That single valence electron is why Na forms Na⁺.' },
  { id: 'q-p-10', lesson: 'periodic', level: 3, type: 'mc', tags: [], stem: 'Which atom is the largest?', choices: ['F', 'Cl', 'Br', 'I'], answer: 3, explain: 'Atoms get larger going down a group because each period adds another energy level. Iodine is lowest of these halogens.' },
  { id: 'q-n-12', lesson: 'nuclear', level: 2, type: 'mc', tags: ['teas'], stem: 'Which type of radiation is a helium nucleus (2 protons and 2 neutrons)?', choices: ['Alpha', 'Beta', 'Gamma', 'Positron'], answer: 0, explain: 'An alpha particle is ⁴₂He. It is heavy and slow, so a sheet of paper or skin stops it.' },
  { id: 'q-n-13', lesson: 'nuclear', level: 3, type: 'mc', tags: [], stem: 'Gamma emission by itself changes:', choices: ['The atomic number by 1', 'The mass number by 4', 'Only the energy of the nucleus, not which element it is', 'The number of electrons'], answer: 2, explain: 'Gamma rays are pure energy with no mass and no charge, so the mass number and atomic number stay the same.' },
  { id: 'q-n-14', lesson: 'nuclear', level: 3, type: 'mc', tags: [], stem: 'Fluorine-18, used in PET scans, has a half-life of about 110 minutes. What fraction remains after 330 minutes?', choices: ['1/2', '1/4', '1/8', '1/16'], answer: 2, explain: '330 ÷ 110 = 3 half-lives. (1/2)³ = 1/8.' },
  { id: 'q-n-15', lesson: 'nuclear', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client is going home after oral iodine-131 treatment for hyperthyroidism. Which instruction is appropriate?', choices: ['Sharing cups and utensils is fine because the dose is small', 'Flush the toilet twice after use and limit close contact with small children and pregnant people for the time advised', 'Avoid drinking fluids for 48 hours', 'Wear a lead apron at home'], answer: 1, explain: 'I-131 leaves the body mostly in urine, saliva and sweat. Extra flushing, not sharing utensils, plenty of fluids and keeping distance for the advised period protect others.' },
];

const glossary = [
  { term: 'Proton', say: 'PROH-ton', parts: 'protos (first)', def: 'Positive particle in the nucleus; number of protons = atomic number.', lesson: 'atom' },
  { term: 'Neutron', say: 'NOO-tron', parts: 'neuter (neither)', def: 'Neutral particle in the nucleus.', lesson: 'atom' },
  { term: 'Electron', say: 'ee-LEK-tron', parts: 'elektron (amber, which builds static charge)', def: 'Negative particle in energy levels around the nucleus.', lesson: 'atom' },
  { term: 'Isotope', say: 'EYE-soh-tohp', parts: 'iso- (same) + topos (place)', def: 'Atoms of the same element with different numbers of neutrons (same place on the table).', lesson: 'atom' },
  { term: 'Atomic mass unit', say: 'uh-TOM-ik MASS YOO-nit', parts: '', def: '1/12 the mass of a carbon-12 atom; about the mass of a proton.', lesson: 'atom' },
  { term: 'Halogen', say: 'HAL-oh-jen', parts: 'hals (salt) + -gen (producer)', def: 'Group 17 element (F, Cl, Br, I); "salt formers."', lesson: 'periodic' },
  { term: 'Alkali metal', say: 'AL-kuh-lye MET-ul', parts: 'al-qaly (plant ashes)', def: 'Group 1 metal (Li, Na, K) with 1 valence electron.', lesson: 'periodic' },
  { term: 'Metalloid', say: 'MET-uh-loyd', parts: 'metal + -oid (like)', def: 'Element with properties between metals and nonmetals.', lesson: 'periodic' },
  { term: 'Valence electrons', say: 'VAY-lents ee-LEK-tronz', parts: 'valentia (strength, capacity)', def: 'Electrons in the outermost energy level.', lesson: 'periodic' },
  { term: 'Ionization energy', say: 'eye-on-ih-ZAY-shun EN-er-jee', parts: '', def: 'Energy needed to remove a valence electron from a gaseous atom.', lesson: 'periodic' },
  { term: 'Radioisotope', say: 'ray-dee-oh-EYE-soh-tohp', parts: 'radius (ray) + isotope', def: 'An unstable isotope that emits radiation.', lesson: 'nuclear' },
  { term: 'Positron', say: 'POZ-ih-tron', parts: 'positive + electron', def: 'A positive electron emitted when a proton becomes a neutron.', lesson: 'nuclear' },
  { term: 'Technetium', say: 'tek-NEE-shee-um', parts: 'technetos (artificial)', def: 'Element 43; Tc-99m is the most used imaging isotope.', lesson: 'nuclear' },
  { term: 'Brachytherapy', say: 'brak-ee-THAIR-uh-pee', parts: 'brachy- (short) + therapy', def: 'Radiation therapy with a sealed source placed inside or next to a tumor.', lesson: 'nuclear' },
  { term: 'Fission', say: 'FISH-un', parts: 'fissio (splitting)', def: 'Splitting of a heavy nucleus into lighter ones with release of energy.', lesson: 'nuclear' },
];

const spicy = {
  'subatomic': 'Neutrons are the friends who come to the party, add weight, have no charge, and never start drama. Electrons are the drama.',
  'radiation-types': 'Alpha particles are big and lazy: a sheet of paper stops them. But swallow one (hello, polonium tea) and it trashes the place from the inside like a frat party.',
  'half-life': 'Half-life is your paycheck: half gone in week one, half of what is left gone in week two, and by week five you are eating ramen.',
};

export default {
  id: 'atoms',
  title: 'Atoms and Radioactivity',
  intro: 'Atoms are the building blocks of everything, and the periodic table is their map. Unstable atoms give off radiation, which nurses meet in X-ray, CT, PET, nuclear medicine and cancer treatment.',
  lessons: [atom, periodic, nuclear],
  questions,
  glossary,
  spicy,
};
