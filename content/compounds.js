// Unit 3: Compounds, How Elements Combine (Frost & Deal ch. 3; her Exam 1).
// Emphasis from her instructor: electron arrangement in shells (2n²), valence electrons, Lewis dot
// structures, ionization energy, octet rule, ions, naming ionic, covalent and polyatomic ("oxy")
// compounds, the four multivalent metals (Cu, Fe, Pb, Sn), VSEPR shapes, electronegativity ranges
// (0 to 0.4 nonpolar, 0.5 to 1.7 polar, 1.8 or more ionic), molecular polarity, molar mass and the mole.

const electrons = {
  id: 'electrons',
  title: 'Electron arrangement, valence electrons and the octet rule',
  summary: 'Electrons fill energy levels from the inside out, and the outer ones decide how an atom bonds.',
  objectives: [
    'Fill electrons into energy levels using 2n² and write electron arrangements (like 2-8-1).',
    'Draw Lewis dot (electron-dot) symbols.',
    'State the octet rule and predict the ion an atom will form.',
  ],
  sections: [
    {
      id: 'shells',
      title: 'Energy levels and electron arrangement',
      levels: [
        `<p>Electrons live in layers around the middle of the atom, like the layers of an onion. The first layer is small and holds only 2 electrons. The next layer holds 8.</p>
         <p>Electrons always fill the closest layer first, like kids filling the front row of seats before the back.</p>`,
        `<p>Electrons occupy <b>energy levels</b> (shells), numbered n = 1, 2, 3, 4 from the nucleus outward. Each holds at most <b>2n<sup>2</sup></b> electrons: 2, 8, 18, 32.</p>
         <p>Electrons fill the <b>lowest energy level first</b>. Sodium has 11 electrons: 2 in level 1, 8 in level 2, 1 in level 3. We write that as <b>2-8-1</b>.</p>
         <p>The electrons in the outermost level are the <b>valence electrons</b>. Sodium has 1.</p>`,
        `<p><b>Capacity</b>: level n holds 2n<sup>2</sup> electrons (n = 1: 2; n = 2: 8; n = 3: 18; n = 4: 32).</p>
         <p>For the first 20 elements, fill in order 2, 8, 8, then 2 (the 4th level starts filling before the 3rd is full, because of sublevels).</p>
         <table><tr><th>Element</th><th>Electrons</th><th>Arrangement</th><th>Valence e<sup>−</sup></th></tr>
         <tr><td>C</td><td>6</td><td>2-4</td><td>4</td></tr>
         <tr><td>O</td><td>8</td><td>2-6</td><td>6</td></tr>
         <tr><td>Na</td><td>11</td><td>2-8-1</td><td>1</td></tr>
         <tr><td>Cl</td><td>17</td><td>2-8-7</td><td>7</td></tr>
         <tr><td>K</td><td>19</td><td>2-8-8-1</td><td>1</td></tr>
         <tr><td>Ca</td><td>20</td><td>2-8-8-2</td><td>2</td></tr></table>
         <p>Within each level are <b>sublevels</b> (s, p, d, f) holding 2, 6, 10 and 14 electrons. A full electron configuration writes these out: Na is 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>1</sup>. The <a href="#/tools/table">periodic table tool</a> shows each element's configuration.</p>
         <p>The period number tells you how many levels are occupied; for main-group elements, the group number tells you how many valence electrons.</p>`,
        `<p>Why this matters clinically: the number of valence electrons sets the charge of each electrolyte ion. Sodium (2-8-1) loses its single outer electron to become Na<sup>+</sup> with a stable 2-8 arrangement; calcium (2-8-8-2) loses two to become Ca<sup>2+</sup>; chlorine (2-8-7) gains one to become Cl<sup>−</sup>. Those charges drive nerve impulses, heartbeat and muscle contraction, and they are why lab reports list them as mEq/L (amount of charge).</p>`,
        `<p>Shells come from solutions to the Schrödinger equation for the hydrogen-like atom: quantum numbers n (principal), l (0 to n−1: s, p, d, f), m<sub>l</sub> (−l to +l) and m<sub>s</sub> (±½). Counting states gives 2n<sup>2</sup> per shell. In many-electron atoms, shielding and penetration split sublevel energies, giving the Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d... (the n + l rule), Hund's rule (maximize unpaired spins) and the Pauli exclusion principle. Half-filled and filled d sublevels explain exceptions such as Cr (4s<sup>1</sup>3d<sup>5</sup>) and Cu (4s<sup>1</sup>3d<sup>10</sup>).</p>`,
      ],
      remember: '2-8-8: the first three seats hold 2, then 8, then 8 for the elements she needs most. Capacity of any shell is 2n².',
    },
    {
      id: 'lewis-octet',
      title: 'Lewis dot symbols, ionization energy and the octet rule',
      levels: [
        `<p>Atoms are happiest with a full outer layer of electrons, usually 8. Some atoms give electrons away, some take extra, and some share, all to get that full set.</p>
         <p>Scientists draw the outer electrons as little dots around the letter for the element.</p>`,
        `<p>A <b>Lewis dot symbol</b> shows an element's symbol surrounded by one dot for each valence electron. Na has 1 dot; Cl has 7.</p>
         <p>The <b>octet rule</b>: atoms tend to gain, lose or share electrons until they have <b>8 electrons</b> in their outer level (2 for hydrogen and helium), like the noble gases.</p>
         <ul><li>Metals <b>lose</b> electrons and become positive ions (<b>cations</b>).</li>
         <li>Nonmetals <b>gain</b> electrons and become negative ions (<b>anions</b>).</li></ul>`,
        `<p><b>Lewis symbols</b>: place dots one per side first, then pair them, up to 8. The number of dots = group number (main groups).</p>
         <p><b>Ionization energy</b> is the energy needed to remove a valence electron from an atom in the gas state. It is low for metals (they lose electrons easily) and high for nonmetals.</p>
         <p><b>Octet rule</b>: the outer level is most stable with 8 electrons.</p>
         <table><tr><th>Group</th><th>Valence e<sup>−</sup></th><th>Tends to</th><th>Ion</th><th>Example</th></tr>
         <tr><td>1</td><td>1</td><td>lose 1</td><td>1+</td><td>Na<sup>+</sup>, K<sup>+</sup></td></tr>
         <tr><td>2</td><td>2</td><td>lose 2</td><td>2+</td><td>Mg<sup>2+</sup>, Ca<sup>2+</sup></td></tr>
         <tr><td>13</td><td>3</td><td>lose 3</td><td>3+</td><td>Al<sup>3+</sup></td></tr>
         <tr><td>15</td><td>5</td><td>gain 3</td><td>3−</td><td>N<sup>3−</sup>, P<sup>3−</sup></td></tr>
         <tr><td>16</td><td>6</td><td>gain 2</td><td>2−</td><td>O<sup>2−</sup>, S<sup>2−</sup></td></tr>
         <tr><td>17</td><td>7</td><td>gain 1</td><td>1−</td><td>F<sup>−</sup>, Cl<sup>−</sup></td></tr></table>
         <p>An <b>ion</b> is a charged particle. <b>Cation</b> = positive (lost electrons). <b>Anion</b> = negative (gained electrons). Naming: a cation keeps the element name (sodium ion); a simple anion uses the stem + "ide" (chloride, oxide, sulfide, nitride).</p>
         <p>Sodium example: Na (11 p, 11 e<sup>−</sup>, 2-8-1) loses 1 e<sup>−</sup> → Na<sup>+</sup> (11 p, 10 e<sup>−</sup>, 2-8). Charge = protons − electrons = +1.</p>`,
        `<ul><li>Normal serum values (typical ranges, check your facility's): Na<sup>+</sup> 135 to 145 mEq/L; K<sup>+</sup> 3.5 to 5.0 mEq/L; Cl<sup>−</sup> 98 to 106 mEq/L; Ca<sup>2+</sup> total 8.5 to 10.5 mg/dL; Mg<sup>2+</sup> 1.5 to 2.5 mEq/L.</li>
         <li>Hyperkalemia and hypokalemia both cause dangerous heart rhythms because K<sup>+</sup> sets the resting membrane potential. Hypocalcemia causes tingling, muscle cramps and positive Chvostek and Trousseau signs; hypermagnesemia depresses reflexes and breathing.</li></ul>`,
        `<p>The octet rule is a heuristic. Hydrogen follows a "duet"; boron is often electron-deficient (BF<sub>3</sub> has 6); radicals such as NO and the superoxide ion have odd electron counts; and period 3 and heavier atoms can exceed eight in formulas such as SF<sub>6</sub> and PO<sub>4</sub><sup>3−</sup>. Modern bonding analysis attributes these "expanded octets" mainly to charge separation and 3-center 4-electron bonding rather than d-orbital participation. Successive ionization energies show the shell structure: Na's second ionization energy is about 9 times its first because the second electron must come from the full n = 2 shell.</p>`,
      ],
      remember: 'Metals lose (cations are "paws-itive", cats have paws). Nonmetals gain (anions are "A Negative ION"). Everyone wants 8.',
    },
  ],
  flashcards: [
    { front: 'Maximum electrons in energy level n', back: '2n²: 2, 8, 18, 32.' },
    { front: 'Electron arrangement of Na', back: '2-8-1 (1 valence electron).' },
    { front: 'Electron arrangement of Cl', back: '2-8-7 (7 valence electrons).' },
    { front: 'Valence electrons', back: 'Electrons in the outermost energy level.' },
    { front: 'Lewis dot symbol', back: 'Element symbol with one dot per valence electron.' },
    { front: 'Octet rule', back: 'Atoms gain, lose or share electrons to get 8 in the outer level (2 for H, He).' },
    { front: 'Cation vs anion', back: 'Cation: positive ion (lost e−). Anion: negative ion (gained e−).' },
    { front: 'Ion charge for group 2 and group 16', back: 'Group 2 → 2+. Group 16 → 2−.' },
  ],
};

const ionic = {
  id: 'ionic',
  title: 'Ionic compounds and naming',
  summary: 'Metals hand electrons to nonmetals, and the opposite charges stick together. Then we name them.',
  objectives: [
    'Write formulas for ionic compounds by balancing charges.',
    'Name ionic compounds, including multivalent metals (Cu, Fe, Pb, Sn) with Roman numerals.',
    'Recognize the common polyatomic ions and name compounds that contain them.',
    'Name binary covalent compounds with prefixes.',
  ],
  sections: [
    {
      id: 'ionic-bonds',
      title: 'Ionic bonds and formulas',
      practice: ['naming'],
      levels: [
        `<p>Sodium has one extra electron it wants to get rid of. Chlorine needs exactly one more. So sodium gives its electron to chlorine! Now sodium is positive, chlorine is negative, and opposites attract, so they stick together. That's table salt.</p>`,
        `<p>An <b>ionic bond</b> is the attraction between a positive ion (usually a metal) and a negative ion (usually a nonmetal). Electrons are <b>transferred</b>, not shared.</p>
         <p>In the formula, the total positive charge must equal the total negative charge. Na<sup>+</sup> and Cl<sup>−</sup> → NaCl. Mg<sup>2+</sup> and Cl<sup>−</sup> → MgCl<sub>2</sub> (two chlorides balance one magnesium).</p>
         <p>Ionic compounds form crystals, have high melting points, and many dissolve in water to make solutions that conduct electricity.</p>`,
        `<p><b>Writing formulas</b>: write the cation then the anion, and choose subscripts so the charges cancel (lowest whole-number ratio). The criss-cross shortcut: each ion's charge number becomes the other ion's subscript, then reduce.</p>
         <ul><li>Na<sup>+</sup> + S<sup>2−</sup> → <b>Na<sub>2</sub>S</b>, sodium sulfide</li>
         <li>Mg<sup>2+</sup> + O<sup>2−</sup> → <b>MgO</b> (Mg<sub>2</sub>O<sub>2</sub> reduces to MgO), magnesium oxide</li>
         <li>Al<sup>3+</sup> + O<sup>2−</sup> → <b>Al<sub>2</sub>O<sub>3</sub></b>, aluminum oxide</li>
         <li>K<sup>+</sup> + O<sup>2−</sup> → <b>K<sub>2</sub>O</b>, potassium oxide</li></ul>
         <p><b>Naming binary ionic compounds</b>: metal's full name + nonmetal stem + "ide". No prefixes for ionic compounds.</p>
         <p><b>Multivalent metals</b> (your course's four): copper (1+ or 2+), iron (2+ or 3+), lead (2+ or 4+), tin (2+ or 4+). Show the charge with Roman numerals:</p>
         <ul><li>FeCl<sub>3</sub>: 3 Cl<sup>−</sup> = 3−, so Fe is 3+ → <b>iron(III) chloride</b></li>
         <li>SnBr<sub>4</sub>: 4 Br<sup>−</sup> = 4−, so Sn is 4+ → <b>tin(IV) bromide</b></li>
         <li>Copper(I) sulfate: Cu<sup>+</sup> and SO<sub>4</sub><sup>2−</sup> → <b>Cu<sub>2</sub>SO<sub>4</sub></b></li></ul>
         <p>The ionic vs covalent cutoff your instructor uses: an electronegativity difference of <b>1.8 or more</b> is ionic.</p>`,
        `<ul><li>Many drugs are given as salts for stability and solubility: morphine sulfate, metoprolol tartrate vs metoprolol succinate (different salts with different release, not interchangeable), potassium chloride, sodium bicarbonate, magnesium sulfate, calcium gluconate vs calcium chloride (calcium chloride delivers about 3 times more calcium per gram and is very irritating to veins).</li>
         <li>Read the whole name on the label: a "salt" difference can mean a different dose or product.</li>
         <li>Ferrous sulfate (iron(II) sulfate) is the common oral iron supplement; take it on an empty stomach with vitamin C if tolerated, not with antacids or milk, and expect dark stools.</li></ul>`,
        `<p>Ionic bonding is quantified by lattice energy, the energy released when gaseous ions form a crystal, estimated by the Born-Landé equation and measured indirectly with a Born-Haber cycle. It scales with the product of the ion charges divided by the distance between them, so MgO (2+ and 2−, small ions) has a lattice energy about four times that of NaCl and melts at 2,852 °C. No bond is 100% ionic: even NaCl has some covalent character, and Fajans' rules predict more covalency for small, highly charged cations with large, polarizable anions (AlI<sub>3</sub>, for example).</p>`,
      ],
      remember: 'Criss-cross the charges, then reduce. And only four metals need Roman numerals in this course: "Copper, Iron, Lead, Tin: CuFe Pb Sn, Can Find Plenty Snacks."',
    },
    {
      id: 'polyatomic',
      title: 'Polyatomic ions and covalent naming',
      practice: ['naming'],
      levels: [
        `<p>Sometimes a few atoms stick together into a small team and act like one charged piece. That team is a <b>polyatomic ion</b>. It stays together, kind of like a band that always tours together.</p>`,
        `<p>A <b>polyatomic ion</b> is a group of covalently bonded atoms that carries an overall charge, like sulfate (SO<sub>4</sub><sup>2−</sup>) or ammonium (NH<sub>4</sub><sup>+</sup>). In a compound, name it as a unit: Mg<sub>3</sub>(PO<sub>4</sub>)<sub>2</sub> is magnesium phosphate.</p>
         <p>When two <b>nonmetals</b> share electrons, they make a <b>covalent</b> (molecular) compound. These are named with <b>prefixes</b>: CO<sub>2</sub> is carbon dioxide; N<sub>2</sub>O<sub>5</sub> is dinitrogen pentoxide.</p>`,
        `<p><b>Polyatomic ions to memorize</b> (your course list):</p>
         <table><tr><th>Charge</th><th>Name</th><th>Formula</th></tr>
         <tr><td rowspan="6">1−</td><td>acetate</td><td>C<sub>2</sub>H<sub>3</sub>O<sub>2</sub><sup>−</sup></td></tr>
         <tr><td>bicarbonate (hydrogen carbonate)</td><td>HCO<sub>3</sub><sup>−</sup></td></tr>
         <tr><td>hydroxide</td><td>OH<sup>−</sup></td></tr>
         <tr><td>chlorate</td><td>ClO<sub>3</sub><sup>−</sup></td></tr>
         <tr><td>cyanide</td><td>CN<sup>−</sup></td></tr>
         <tr><td>nitrate</td><td>NO<sub>3</sub><sup>−</sup></td></tr>
         <tr><td rowspan="2">2−</td><td>carbonate</td><td>CO<sub>3</sub><sup>2−</sup></td></tr>
         <tr><td>sulfate</td><td>SO<sub>4</sub><sup>2−</sup></td></tr>
         <tr><td>3−</td><td>phosphate</td><td>PO<sub>4</sub><sup>3−</sup></td></tr>
         <tr><td>1+</td><td>ammonium</td><td>NH<sub>4</sub><sup>+</sup></td></tr></table>
         <p>Use parentheses when you need more than one polyatomic ion: Zn<sup>2+</sup> + 2 NO<sub>3</sub><sup>−</sup> → <b>Zn(NO<sub>3</sub>)<sub>2</sub></b>, zinc nitrate. Ammonium sulfate is <b>(NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub></b>. Barium carbonate is BaCO<sub>3</sub>.</p>
         <p>"-ate" ions have one more oxygen than "-ite" ions: sulfate SO<sub>4</sub><sup>2−</sup>, sulfite SO<sub>3</sub><sup>2−</sup>; nitrate NO<sub>3</sub><sup>−</sup>, nitrite NO<sub>2</sub><sup>−</sup>.</p>
         <p><b>Covalent (nonmetal + nonmetal) naming</b>: prefix + first element, prefix + second element stem + "ide". No "mono" on the first element.</p>
         <p>Prefixes: mono 1, di 2, tri 3, tetra 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10.</p>
         <ul><li>SO<sub>3</sub>: sulfur trioxide · SiCl<sub>4</sub>: silicon tetrachloride · N<sub>2</sub>O<sub>5</sub>: dinitrogen pentoxide · CO: carbon monoxide</li></ul>
         <p>Decide first: metal present → ionic (no prefixes). Only nonmetals → covalent (prefixes).</p>`,
        `<ul><li>Bicarbonate (HCO<sub>3</sub><sup>−</sup>) is the main blood buffer; normal is 22 to 26 mEq/L. Sodium bicarbonate is given in some acidoses and is in many antacids.</li>
         <li>Phosphate binders (calcium acetate, sevelamer) are taken with meals by kidney patients to keep phosphate from being absorbed.</li>
         <li>Nitrates (nitroglycerin, isosorbide) relieve angina by releasing nitric oxide; never combine with sildenafil-type drugs (severe hypotension).</li>
         <li>Cyanide poisons cytochrome c oxidase in the electron transport chain; nitroprusside infusions can release cyanide, so dose and duration are limited.</li>
         <li>Nitrous oxide (dinitrogen monoxide, N<sub>2</sub>O) is "laughing gas," used for analgesia in labor and dentistry.</li></ul>`,
        `<p>Polyatomic ions are held together by covalent bonds with delocalized charge described by resonance structures (all three C-O bonds in carbonate are equivalent, bond order 1⅓). Oxyanion series (hypochlorite ClO<sup>−</sup>, chlorite, chlorate, perchlorate ClO<sub>4</sub><sup>−</sup>) increase in oxidation state of the central atom, and the matching acids get stronger as more oxygens spread the negative charge. Hypochlorite is the active ingredient in bleach and is also made by neutrophil myeloperoxidase to kill bacteria.</p>`,
      ],
      remember: 'Nick the Camel ate a Clam for Supper in Phoenix: NO3− (Nick: 3 consonants, 1 vowel → 3 O, 1−), CO3 2−, ClO3−, SO4 2−, PO4 3−. Count consonants for oxygens, vowels for the charge.',
    },
  ],
  flashcards: [
    { front: 'Ionic bond', back: 'Attraction between oppositely charged ions after electron transfer (metal + nonmetal).' },
    { front: 'Formula for Al3+ and O2−', back: 'Al2O3 (aluminum oxide).' },
    { front: 'Four multivalent metals in this course', back: 'Copper (1+/2+), iron (2+/3+), lead (2+/4+), tin (2+/4+).' },
    { front: 'FeCl3 name', back: 'Iron(III) chloride.' },
    { front: 'Sulfate, nitrate, phosphate, carbonate', back: 'SO4 2−, NO3 −, PO4 3−, CO3 2−.' },
    { front: 'Ammonium, hydroxide, bicarbonate, acetate', back: 'NH4 +, OH −, HCO3 −, C2H3O2 −.' },
    { front: 'Zinc nitrate formula', back: 'Zn(NO3)2' },
    { front: 'Ammonium sulfate formula', back: '(NH4)2SO4' },
    { front: 'Covalent prefixes 1 to 10', back: 'mono, di, tri, tetra, penta, hexa, hepta, octa, nona, deca.' },
    { front: 'N2O5 name', back: 'Dinitrogen pentoxide.' },
    { front: 'When to use prefixes', back: 'Only for covalent compounds (two nonmetals), never for ionic.' },
  ],
};

const covalent = {
  id: 'covalent',
  title: 'Covalent bonds, shape and polarity',
  summary: 'Nonmetals share electrons. How they share, and the shape that results, decides whether a molecule is polar.',
  objectives: [
    'Draw Lewis structures for simple molecules, including double and triple bonds.',
    'Predict shapes with VSEPR: linear, trigonal planar, tetrahedral, pyramidal and bent.',
    'Use electronegativity differences to classify bonds as nonpolar covalent, polar covalent or ionic.',
    'Decide whether a molecule is polar or nonpolar.',
  ],
  sections: [
    {
      id: 'lewis-structures',
      title: 'Covalent bonds and Lewis structures',
      levels: [
        `<p>Some atoms don't give electrons away; they <b>share</b> them, like two kids sharing a toy so both get to play. Each shared pair is a bond that holds them together.</p>
         <p>Water is two hydrogens each sharing with one oxygen.</p>`,
        `<p>A <b>covalent bond</b> is a shared pair of electrons between two nonmetal atoms. A <b>molecule</b> is a group of atoms joined by covalent bonds, with no overall charge.</p>
         <ul><li><b>Single bond</b>: 1 shared pair (H-H).</li>
         <li><b>Double bond</b>: 2 shared pairs (O=O, the C=O in CO<sub>2</sub>).</li>
         <li><b>Triple bond</b>: 3 shared pairs (N≡N).</li></ul>
         <p>Some elements exist as two-atom (<b>diatomic</b>) molecules: H<sub>2</sub>, N<sub>2</sub>, O<sub>2</sub>, F<sub>2</sub>, Cl<sub>2</sub>, Br<sub>2</sub>, I<sub>2</sub>.</p>`,
        `<p><b>Drawing Lewis structures</b>:</p>
         <ol><li>Add up all valence electrons (subtract for + charges, add for − charges).</li>
         <li>Put the least electronegative atom in the center (never H). Connect atoms with single bonds (2 e<sup>−</sup> each).</li>
         <li>Complete octets on the outer atoms with lone pairs.</li>
         <li>Put leftover electrons on the central atom.</li>
         <li>If the central atom lacks an octet, turn lone pairs from outer atoms into double or triple bonds.</li></ol>
         <p>Example CO<sub>2</sub>: 4 + 6 + 6 = 16 e<sup>−</sup>. O-C-O uses 4; outer O's take 12; C has only 4, so make two double bonds: <b>O=C=O</b>, each O with 2 lone pairs.</p>
         <p>Example H<sub>2</sub>O: 2 + 6 = 8 e<sup>−</sup>. H-O-H uses 4; O gets 2 lone pairs. <b>Bonding counts to remember</b>: H forms 1 bond, O 2, N 3, C 4 ("HONC 1234").</p>
         <p>NaCl is not drawn with a shared line: its Lewis structure shows [Na]<sup>+</sup> and [Cl with 8 dots]<sup>−</sup>, because the electron was transferred.</p>`,
        `<ul><li>Oxygen (O<sub>2</sub>, a double-bonded diatomic) is carried by hemoglobin; carbon monoxide (C≡O, a triple bond with lone pairs) binds the same iron about 200 to 250 times more tightly, so pulse oximetry can read falsely normal in CO poisoning. Treatment is 100% oxygen or hyperbaric oxygen.</li>
         <li>Nitrogen gas (N≡N) is so stable because of its triple bond that we breathe it with no effect at normal pressure, but at depth it dissolves into tissues (nitrogen narcosis, decompression sickness).</li></ul>`,
        `<p>Lewis structures are a bookkeeping model. Molecular orbital (MO) theory describes bonding as electrons in orbitals spread over the molecule. It correctly predicts that O<sub>2</sub> has two unpaired electrons in π* orbitals (it is paramagnetic and a diradical), which a Lewis structure cannot show. This explains why O<sub>2</sub> reacts slowly with most organic molecules (spin restriction) and why enzymes use metals such as iron and copper to activate it. Formal charge (valence e<sup>−</sup> − nonbonding e<sup>−</sup> − ½ bonding e<sup>−</sup>) helps pick the best of several Lewis structures.</p>`,
      ],
      remember: 'HONC 1234: Hydrogen makes 1 bond, Oxygen 2, Nitrogen 3, Carbon 4. Diatomics: "Have No Fear Of Ice Cold Beer" (H, N, F, O, I, Cl, Br).',
    },
    {
      id: 'vsepr',
      title: 'Molecular shape (VSEPR)',
      figure: 'vsepr',
      levels: [
        `<p>Molecules have shapes, just like toys. Electrons don't like to be crowded, so they spread out as far apart as they can. That pushing decides if a molecule is straight, flat or shaped like a pyramid.</p>`,
        `<p><b>VSEPR</b> (valence shell electron pair repulsion) says electron groups around a central atom spread out as far apart as possible. The shape depends on how many atoms are bonded and how many <b>lone pairs</b> (unshared pairs) sit on the central atom.</p>
         <p>Five shapes to know: <b>linear</b> (CO<sub>2</sub>), <b>trigonal planar</b> (BF<sub>3</sub>), <b>tetrahedral</b> (CH<sub>4</sub>), <b>pyramidal</b> (NH<sub>3</sub>) and <b>bent</b> (H<sub>2</sub>O).</p>`,
        `<p>Identify three things: the <b>central atom (A)</b>, the number of <b>bonded atoms (B)</b>, and the number of <b>lone pairs (N)</b> on the central atom. A double or triple bond counts as one electron group.</p>
         <table><tr><th>Type</th><th>Electron groups</th><th>Shape</th><th>Angle</th><th>Example</th></tr>
         <tr><td>AB<sub>2</sub></td><td>2</td><td>linear</td><td>180°</td><td>CO<sub>2</sub></td></tr>
         <tr><td>AB<sub>3</sub></td><td>3</td><td>trigonal planar</td><td>120°</td><td>BF<sub>3</sub>, H<sub>2</sub>CO</td></tr>
         <tr><td>AB<sub>2</sub>N</td><td>3</td><td>bent</td><td>about 117°</td><td>SO<sub>2</sub></td></tr>
         <tr><td>AB<sub>4</sub></td><td>4</td><td>tetrahedral</td><td>109.5°</td><td>CH<sub>4</sub>, CCl<sub>4</sub></td></tr>
         <tr><td>AB<sub>3</sub>N</td><td>4</td><td>pyramidal (trigonal pyramidal)</td><td>107°</td><td>NH<sub>3</sub></td></tr>
         <tr><td>AB<sub>2</sub>N<sub>2</sub></td><td>4</td><td>bent</td><td>104.5°</td><td>H<sub>2</sub>O</td></tr></table>
         <p>Lone pairs push harder than bonding pairs, squeezing the bond angles smaller (109.5° → 107° → 104.5°).</p>`,
        `<p>Shape is how drugs work: a drug must fit its receptor or enzyme like a key in a lock. Carbon's tetrahedral shape is why molecules can have "left-handed" and "right-handed" forms (Chapter 4), and receptors often respond to only one. Water's bent shape makes it polar, which is why it dissolves salts and glucose and carries them through the bloodstream.</p>`,
        `<p>VSEPR is empirical but remarkably good. Its basis is the Pauli exclusion principle (same-spin electrons avoid each other) more than simple electrostatics. Orbital hybridization (sp, sp<sup>2</sup>, sp<sup>3</sup>) is the valence-bond description of the same geometries. VSEPR fails for transition-metal complexes (use crystal field or ligand field theory) and for some heavy main-group molecules (H<sub>2</sub>S has a 92° angle, close to pure p orbitals, because hybridization is weaker for larger atoms).</p>`,
      ],
      remember: 'Count groups around the center: 2 = line, 3 = triangle, 4 = tetrahedron. Swap bonds for lone pairs and the visible shape becomes pyramid (1 lone pair) or bent (2).',
    },
    {
      id: 'polarity',
      title: 'Electronegativity and polarity',
      figure: 'water',
      levels: [
        `<p>When two atoms share electrons, sometimes one pulls harder, like a tug-of-war. If one atom is stronger, the electrons spend more time near it, and that end gets a little negative.</p>
         <p>Water is like this: oxygen pulls harder than hydrogen. That makes water a little magnet, which is why so much dissolves in it.</p>`,
        `<p><b>Electronegativity</b> is how strongly an atom pulls on shared electrons. Fluorine is the strongest; it increases going up and to the right on the periodic table (not counting noble gases).</p>
         <ul><li>Equal sharing → <b>nonpolar covalent</b> bond (H-H, O=O, Cl-Cl).</li>
         <li>Unequal sharing → <b>polar covalent</b> bond, with a partial negative (δ−) end and a partial positive (δ+) end. This is a <b>dipole</b>.</li>
         <li>Very unequal → electrons are transferred → <b>ionic</b> bond.</li></ul>`,
        `<p><b>Electronegativity difference (ΔEN)</b> decides the bond type. Your course uses:</p>
         <table><tr><th>ΔEN</th><th>Bond type</th><th>Example</th></tr>
         <tr><td>0 to 0.4</td><td>nonpolar covalent (equal sharing)</td><td>Cl<sub>2</sub> (0), C-H (0.4)</td></tr>
         <tr><td>0.5 to 1.7</td><td>polar covalent (unequal sharing, dipole)</td><td>O-H (1.4), N-H (0.9), C-O (1.0)</td></tr>
         <tr><td>1.8 or more</td><td>ionic (transfer)</td><td>NaCl (2.1)</td></tr></table>
         <p>Pauling values to know: F 4.0, O 3.5, N 3.0, Cl 3.0, C 2.5, H 2.1, Na 0.9.</p>
         <p><b>Molecular polarity</b>: a molecule with polar bonds can still be nonpolar if its shape makes the bond dipoles cancel.</p>
         <ul><li>CO<sub>2</sub>: two polar C=O bonds, but linear → dipoles cancel → <b>nonpolar molecule</b>.</li>
         <li>H<sub>2</sub>O: two polar O-H bonds, bent → dipoles add → <b>polar molecule</b>.</li>
         <li>CCl<sub>4</sub>: symmetric tetrahedral → nonpolar. NH<sub>3</sub>: pyramidal → polar.</li></ul>
         <p>Rule of thumb: symmetric shape with identical outer atoms → nonpolar; lone pairs on the central atom or different outer atoms → usually polar.</p>`,
        `<p>"Like dissolves like" follows directly from polarity, and it predicts how drugs behave:</p>
         <ul><li>Polar, water-soluble drugs stay mostly in blood and body water and are cleared by the kidneys; doses are adjusted for kidney function.</li>
         <li>Nonpolar, fat-soluble drugs cross membranes and the blood-brain barrier easily (anesthetics, many sedatives), can build up in fat, and are often cleared by the liver.</li>
         <li>Fat-soluble vitamins (A, D, E, K) can build up to toxic levels; water-soluble vitamins (B, C) mostly wash out in urine.</li></ul>`,
        `<p>Pauling defined electronegativity from bond energies (the extra stability of A-B over the average of A-A and B-B); Mulliken defined it as the average of ionization energy and electron affinity. Bond polarity is measured by the dipole moment μ = q × d, in debyes (water 1.85 D). The ΔEN cutoffs (1.7 or 1.8 for ionic) are conventions; bond character is a continuum, and percent ionic character can be estimated as 100(1 − e<sup>−ΔEN²/4</sup>). In drug design, logP (octanol-water partition coefficient) captures polarity: Lipinski's rule of five suggests logP under 5 for good oral absorption.</p>`,
      ],
      remember: 'FONClBrISCH: the electronegativity pecking order, F > O > N, Cl > Br > I, S, C > H. And 0.4 / 1.7 split nonpolar, polar, ionic.',
    },
  ],
  flashcards: [
    { front: 'Covalent bond', back: 'A shared pair of electrons between nonmetals.' },
    { front: 'Diatomic elements', back: 'H2, N2, O2, F2, Cl2, Br2, I2.' },
    { front: 'HONC 1234', back: 'H forms 1 bond, O 2, N 3, C 4.' },
    { front: 'AB4 shape', back: 'Tetrahedral, 109.5° (CH4).' },
    { front: 'AB3N shape', back: 'Pyramidal, about 107° (NH3).' },
    { front: 'AB2N2 shape', back: 'Bent, 104.5° (H2O).' },
    { front: 'AB3 shape', back: 'Trigonal planar, 120° (BF3).' },
    { front: 'Electronegativity', back: 'An atom\'s pull on shared electrons. Highest: F. Increases up and to the right.' },
    { front: 'ΔEN ranges', back: '0 to 0.4 nonpolar covalent; 0.5 to 1.7 polar covalent; 1.8 or more ionic.' },
    { front: 'Why is CO2 nonpolar?', back: 'Linear shape: the two polar C=O bond dipoles cancel.' },
    { front: 'Why is water polar?', back: 'Bent shape: the O-H bond dipoles add instead of cancel.' },
  ],
};

const mole = {
  id: 'mole',
  title: 'Molar mass and the mole',
  summary: 'The mole is chemistry\'s dozen. It connects grams you can weigh to atoms you cannot count.',
  objectives: [
    'Define the mole and Avogadro\'s number.',
    'Calculate molar mass from a formula.',
    'Convert between grams, moles and particles.',
  ],
  sections: [
    {
      id: 'mole-concept',
      title: 'The mole and molar mass',
      figure: 'moleMap',
      practice: ['molar-mass', 'grams-moles'],
      levels: [
        `<p>A "dozen" means 12 of anything: 12 eggs, 12 donuts. Chemists have their own counting word, the <b>mole</b>. A mole is a gigantic number of things, because atoms are so tiny you need a huge pile to see them.</p>
         <p>One mole of water is just about one big sip, but it has more molecules than there are grains of sand on every beach on Earth.</p>`,
        `<p>A <b>mole (mol)</b> is 6.02 × 10<sup>23</sup> particles (atoms, molecules or ions). This number is <b>Avogadro's number</b>.</p>
         <p>The <b>molar mass</b> is the mass of one mole of a substance in grams. For an element, it's the atomic mass from the periodic table in g/mol: 1 mol of carbon = 12.01 g. For a compound, add up the atomic masses of all atoms in the formula.</p>
         <p>Water, H<sub>2</sub>O: 2(1.008) + 16.00 = 18.02 g/mol.</p>`,
        `<p><b>Molar mass</b>: multiply each atomic mass by its subscript, then add. Parentheses multiply everything inside.</p>
         <p>Example Ca(OH)<sub>2</sub>: Ca 1 × 40.08 + O 2 × 16.00 + H 2 × 1.008 = 40.08 + 32.00 + 2.016 = <b>74.10 g/mol</b>.</p>
         <p><b>Conversions</b> (see the road map figure):</p>
         <ul><li>grams → moles: divide by molar mass. 36.0 g H<sub>2</sub>O × (1 mol / 18.02 g) = <b>2.00 mol</b></li>
         <li>moles → grams: multiply by molar mass. 0.500 mol NaCl × 58.44 g/mol = <b>29.2 g</b></li>
         <li>moles → particles: multiply by 6.02 × 10<sup>23</sup>. 2.00 mol × 6.02 × 10<sup>23</sup> = <b>1.20 × 10<sup>24</sup> molecules</b></li>
         <li>atoms of one element: use the subscript. 1 mol C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> contains 6 mol C, 12 mol H, 6 mol O.</li></ul>
         <p>Use the app's <a href="#/tools/molar">molar mass calculator</a> to check your homework, but practice by hand: your tests allow only a TI-30.</p>`,
        `<ul><li>Electrolyte and some drug concentrations are reported in mmol/L (glucose in most countries, lactate, ammonia), which is moles per liter.</li>
         <li>US glucose is in mg/dL. To convert: mmol/L × 18 = mg/dL (because glucose's molar mass is about 180 g/mol). 5.5 mmol/L ≈ 100 mg/dL.</li>
         <li>The mole is the bridge for every dose that compares equal numbers of molecules: for example, equimolar doses of different salts of the same drug.</li></ul>`,
        `<p>Since 2019 the mole is defined by fixing Avogadro's constant at exactly 6.02214076 × 10<sup>23</sup> mol<sup>−1</sup>, so 12 g of carbon-12 is now very slightly not exactly 1 mol. The number was determined precisely by counting atoms in a nearly perfect sphere of isotopically enriched silicon-28 (X-ray crystal density method). Avogadro's number links the atomic and macroscopic worlds: the gas constant R = N<sub>A</sub>k<sub>B</sub>, and the Faraday constant F = N<sub>A</sub>e.</p>`,
      ],
      remember: '"Grams go to moles by dividing by the molar mass; moles go to grams by multiplying." Moles are the bridge to everything.',
    },
  ],
  flashcards: [
    { front: 'Avogadro\'s number', back: '6.02 × 10^23 particles per mole.' },
    { front: 'Molar mass', back: 'Mass of 1 mole in grams (g/mol). Sum of atomic masses in the formula.' },
    { front: 'Molar mass of water', back: '18.02 g/mol.' },
    { front: 'Molar mass of NaCl', back: '58.44 g/mol.' },
    { front: 'grams → moles', back: 'Divide by molar mass.' },
    { front: 'moles → particles', back: 'Multiply by 6.02 × 10^23.' },
  ],
};

const questions = [
  { id: 'q-e-1', lesson: 'electrons', level: 1, type: 'mc', tags: [], stem: 'How many electrons fit in the first (innermost) energy level?', choices: ['1', '2', '8', '18'], answer: 1, explain: 'The first level holds only 2 electrons (2n² with n = 1).' },
  { id: 'q-e-2', lesson: 'electrons', level: 2, type: 'mc', tags: ['teas'], stem: 'What is the electron arrangement of sodium (11 electrons)?', choices: ['2-9', '2-8-1', '8-2-1', '2-2-7'], answer: 1, explain: 'Fill the lowest level first: 2 in level 1, 8 in level 2, 1 left over in level 3.' },
  { id: 'q-e-3', lesson: 'electrons', level: 3, type: 'mc', tags: [], stem: 'What is the maximum number of electrons in the third energy level?', choices: ['8', '9', '18', '32'], answer: 2, explain: '2n² = 2(3²) = 18.' },
  { id: 'q-e-4', lesson: 'electrons', level: 3, type: 'mc', tags: ['teas'], stem: 'Which ion will sulfur most likely form?', choices: ['S2+', 'S6+', 'S2−', 'S−'], answer: 2, explain: 'Sulfur is in group 16 with 6 valence electrons; gaining 2 completes the octet, giving S2− (sulfide).' },
  { id: 'q-e-5', lesson: 'electrons', level: 3, type: 'mc', tags: [], stem: 'A Na+ ion has:', choices: ['11 protons and 11 electrons', '11 protons and 10 electrons', '10 protons and 11 electrons', '12 protons and 11 electrons'], answer: 1, explain: 'Losing an electron does not change protons (still 11, still sodium). 11 − 10 = +1 charge.' },
  { id: 'q-e-6', lesson: 'electrons', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client\'s potassium is 6.4 mEq/L. Which is the nurse\'s PRIORITY assessment?', choices: ['Skin turgor', 'Cardiac rhythm on a monitor', 'Bowel sounds', 'Pupil size'], answer: 1, explain: 'Normal K+ is about 3.5 to 5.0 mEq/L. High potassium changes the heart cells\' resting membrane potential and can cause peaked T waves, dangerous arrhythmias and cardiac arrest.' },
  { id: 'q-e-7', lesson: 'electrons', level: 5, type: 'mc', tags: [], stem: 'Why is sodium\'s second ionization energy about 9 times its first?', choices: ['The second electron is removed from a full, inner n = 2 shell closer to the nucleus', 'Sodium becomes radioactive after losing one electron', 'The second electron is in a higher energy level', 'Ionization energies always increase by a factor of 9'], answer: 0, explain: 'After losing its single 3s electron, Na+ has a noble gas (neon) arrangement. The next electron comes from the n = 2 shell, which is closer to the nucleus and less shielded, so far more energy is needed.' },
  { id: 'q-i-1', lesson: 'ionic', level: 1, type: 'mc', tags: [], stem: 'In table salt, sodium gives an electron to chlorine. Then they stick together because:', choices: ['They are both metals', 'Opposite charges attract', 'They share the electron equally', 'They are magnetic'], answer: 1, explain: 'Sodium becomes positive and chlorine becomes negative. Opposite charges attract: that is an ionic bond.' },
  { id: 'q-i-2', lesson: 'ionic', level: 2, type: 'mc', tags: ['teas'], stem: 'What is the formula for the compound of Mg2+ and Cl−?', choices: ['MgCl', 'Mg2Cl', 'MgCl2', 'Mg2Cl2'], answer: 2, explain: 'One Mg2+ needs two Cl− to balance the charge: MgCl2.' },
  { id: 'q-i-3', lesson: 'ionic', level: 3, type: 'mc', tags: [], stem: 'What is the name of SnBr4?', choices: ['Tin bromide', 'Tin tetrabromide', 'Tin(IV) bromide', 'Tin(II) bromide'], answer: 2, explain: 'Tin is multivalent. Four Br− = 4−, so Sn is 4+: tin(IV) bromide. Ionic compounds never use prefixes like "tetra."' },
  { id: 'q-i-4', lesson: 'ionic', level: 3, type: 'mc', tags: [], stem: 'What is the formula for copper(I) sulfate?', choices: ['CuSO4', 'Cu2SO4', 'Cu(SO4)2', 'CuS'], answer: 1, explain: 'Copper(I) is Cu+. Sulfate is SO4 2−. Two Cu+ balance one SO4 2−: Cu2SO4.' },
  { id: 'q-i-5', lesson: 'ionic', level: 3, type: 'mc', tags: [], stem: 'Name the compound N2O5.', choices: ['Nitrogen oxide', 'Dinitrogen pentoxide', 'Nitrogen(V) oxide', 'Dinitrogen oxide'], answer: 1, explain: 'Two nonmetals: covalent, so use prefixes. 2 N = dinitrogen; 5 O = pentoxide (drop the "a").' },
  { id: 'q-i-6', lesson: 'ionic', level: 3, type: 'mc', tags: [], stem: 'What is the formula for ammonium sulfate?', choices: ['NH4SO4', '(NH4)2SO4', 'NH4(SO4)2', '(NH3)2SO4'], answer: 1, explain: 'Ammonium is NH4+, sulfate is SO4 2−. Two ammoniums balance one sulfate, and parentheses keep the polyatomic ion together.' },
  { id: 'q-i-7', lesson: 'ionic', level: 2, type: 'mc', tags: ['teas'], stem: 'Which polyatomic ion has a 3− charge?', choices: ['Nitrate', 'Sulfate', 'Phosphate', 'Carbonate'], answer: 2, explain: 'Phosphate is PO4 3−. Nitrate is 1−; sulfate and carbonate are 2−.' },
  { id: 'q-i-8', lesson: 'ionic', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client is prescribed ferrous sulfate. What teaching is correct?', choices: ['"Take it with milk to avoid an upset stomach."', '"Your stools may turn dark green or black; that is expected."', '"Take it at the same time as your antacid."', '"This supplies magnesium for your muscles."'], answer: 1, explain: 'Ferrous sulfate is iron(II) sulfate. Dark stools are an expected effect. Milk and antacids reduce iron absorption; vitamin C improves it.' },
  { id: 'q-i-9', lesson: 'ionic', level: 5, type: 'mc', tags: [], stem: 'Why does MgO melt at a far higher temperature than NaCl?', choices: ['MgO is covalent', 'Lattice energy scales with the product of ion charges (2+ × 2−) and is larger for smaller ions', 'MgO has more neutrons', 'NaCl contains hydrogen bonds'], answer: 1, explain: 'Coulomb attraction is proportional to the charges multiplied together divided by the distance. Mg2+ and O2− give a charge product of 4 versus 1 for Na+ and Cl−, and the ions are smaller, so the lattice is much harder to break.' },
  { id: 'q-c-1', lesson: 'covalent', level: 1, type: 'mc', tags: [], stem: 'In a covalent bond, atoms:', choices: ['Give away all their electrons', 'Share electrons', 'Lose their nucleus', 'Become metals'], answer: 1, explain: 'Covalent bonds are shared pairs of electrons, usually between nonmetals.' },
  { id: 'q-c-2', lesson: 'covalent', level: 2, type: 'mc', tags: ['teas'], stem: 'What is the shape of a water molecule?', choices: ['Linear', 'Bent', 'Tetrahedral', 'Trigonal planar'], answer: 1, explain: 'Oxygen has two bonded atoms and two lone pairs (AB2N2), giving a bent shape (104.5°).' },
  { id: 'q-c-3', lesson: 'covalent', level: 3, type: 'mc', tags: [], stem: 'NH3 has three bonded atoms and one lone pair on N. Its shape is:', choices: ['Trigonal planar', 'Tetrahedral', 'Pyramidal', 'Bent'], answer: 2, explain: 'AB3N: four electron groups arranged tetrahedrally, but one is a lone pair, so the visible atoms form a pyramid (about 107°).' },
  { id: 'q-c-4', lesson: 'covalent', level: 3, type: 'mc', tags: [], stem: 'The electronegativity difference between O (3.5) and H (2.1) is 1.4. The O-H bond is:', choices: ['Nonpolar covalent', 'Polar covalent', 'Ionic', 'Metallic'], answer: 1, explain: 'In your course\'s ranges, 0.5 to 1.7 is polar covalent. 1.4 falls there: the electrons are pulled toward oxygen.' },
  { id: 'q-c-5', lesson: 'covalent', level: 3, type: 'mc', tags: [], stem: 'CO2 has polar bonds but is a nonpolar molecule because:', choices: ['Carbon and oxygen have the same electronegativity', 'Its linear shape makes the bond dipoles cancel', 'It has lone pairs on carbon', 'It is an ionic compound'], answer: 1, explain: 'The two C=O dipoles point in opposite directions in a linear molecule and cancel out.' },
  { id: 'q-c-6', lesson: 'covalent', level: 2, type: 'mc', tags: ['teas'], stem: 'Which element exists as a diatomic molecule?', choices: ['Helium', 'Oxygen', 'Sodium', 'Carbon'], answer: 1, explain: 'Oxygen gas is O2. The diatomics are H2, N2, O2, F2, Cl2, Br2, I2.' },
  { id: 'q-c-7', lesson: 'covalent', level: 4, type: 'mc', tags: ['nclex'], stem: 'A highly lipid-soluble (nonpolar) sedative is MOST likely to:', choices: ['Stay in the bloodstream and be cleared unchanged by the kidneys', 'Cross the blood-brain barrier easily and accumulate in fat tissue', 'Be unable to enter cells', 'Dissolve only in IV saline'], answer: 1, explain: 'Like dissolves like: nonpolar drugs cross lipid membranes, including the blood-brain barrier, and can build up in fat, prolonging effects (especially in older adults).' },
  { id: 'q-c-8', lesson: 'covalent', level: 5, type: 'mc', tags: [], stem: 'Which property of O2 does molecular orbital theory explain that a Lewis structure cannot?', choices: ['Its double bond', 'Its two unpaired electrons, making it paramagnetic', 'Its molar mass', 'Its linear shape'], answer: 1, explain: 'MO theory places two electrons in separate π* orbitals with parallel spins, so O2 is a diradical attracted to magnets. A Lewis structure with all electrons paired misses this.' },
  { id: 'q-mo-1', lesson: 'mole', level: 1, type: 'mc', tags: [], stem: 'A "mole" in chemistry is most like:', choices: ['A small animal', 'A counting word, like "dozen," but much bigger', 'A type of atom', 'A unit of temperature'], answer: 1, explain: 'A mole is a counting unit: 6.02 × 10^23 of anything, the way a dozen is 12.' },
  { id: 'q-mo-2', lesson: 'mole', level: 2, type: 'mc', tags: ['teas'], stem: 'What is the molar mass of CO2? (C = 12.01, O = 16.00)', choices: ['28.01 g/mol', '44.01 g/mol', '32.00 g/mol', '60.01 g/mol'], answer: 1, explain: '12.01 + 2(16.00) = 44.01 g/mol.' },
  { id: 'q-mo-3', lesson: 'mole', level: 3, type: 'mc', tags: [], stem: 'How many moles are in 90.0 g of water (18.02 g/mol)?', choices: ['0.200 mol', '4.99 mol', '1,620 mol', '90.0 mol'], answer: 1, explain: '90.0 g ÷ 18.02 g/mol = 4.99 mol.' },
  { id: 'q-mo-4', lesson: 'mole', level: 3, type: 'mc', tags: [], stem: 'How many molecules are in 0.250 mol of glucose?', choices: ['1.51 × 10^23', '2.41 × 10^24', '6.02 × 10^23', '4.15 × 10^-25'], answer: 0, explain: '0.250 mol × 6.02 × 10^23 molecules/mol = 1.51 × 10^23 molecules.' },
  { id: 'q-mo-5', lesson: 'mole', level: 4, type: 'mc', tags: ['nclex'], stem: 'A lab reports blood glucose as 10.0 mmol/L. About what is that in mg/dL? (Glucose ≈ 180 g/mol)', choices: ['10 mg/dL', '55 mg/dL', '180 mg/dL', '1,800 mg/dL'], answer: 2, explain: '10.0 mmol/L × 180 mg/mmol = 1,800 mg/L = 180 mg/dL. Shortcut: mmol/L × 18 = mg/dL. That is hyperglycemia.' },
  { id: 'q-mo-6', lesson: 'mole', level: 5, type: 'mc', tags: [], stem: 'Since the 2019 SI redefinition, the mole is defined by:', choices: ['The mass of the international prototype kilogram', 'Exactly 12 g of carbon-12', 'A fixed exact value of the Avogadro constant', 'The volume of 1 mol of gas at STP'], answer: 2, explain: 'The Avogadro constant is now fixed at exactly 6.02214076 × 10^23 per mole. Twelve grams of carbon-12 is therefore no longer exactly one mole by definition.' },
];

const glossary = [
  { term: 'Valence electrons', say: 'VAY-lents ee-LEK-tronz', parts: 'valentia (capacity)', def: 'Outer-level electrons that take part in bonding.', lesson: 'electrons' },
  { term: 'Octet rule', say: 'ok-TET rool', parts: 'octo- (eight)', def: 'Atoms tend to gain, lose or share electrons to have 8 in the outer level.', lesson: 'electrons' },
  { term: 'Cation', say: 'KAT-eye-on', parts: 'kata (down) + ion (going)', def: 'A positively charged ion.', lesson: 'electrons' },
  { term: 'Anion', say: 'AN-eye-on', parts: 'ana (up) + ion (going)', def: 'A negatively charged ion.', lesson: 'electrons' },
  { term: 'Polyatomic ion', say: 'pol-ee-uh-TOM-ik EYE-on', parts: 'poly- (many) + atomic', def: 'A charged group of covalently bonded atoms, like sulfate.', lesson: 'ionic' },
  { term: 'Ferrous', say: 'FAIR-us', parts: 'ferrum (iron)', def: 'Iron(II); ferric is iron(III).', lesson: 'ionic' },
  { term: 'Bicarbonate', say: 'by-KAR-buh-nate', parts: 'bi- (two, from old naming) + carbonate', def: 'HCO3−, the main blood buffer ion.', lesson: 'ionic' },
  { term: 'Electronegativity', say: 'ee-lek-troh-neg-uh-TIV-ih-tee', parts: '', def: 'How strongly an atom attracts shared electrons.', lesson: 'covalent' },
  { term: 'Dipole', say: 'DY-pohl', parts: 'di- (two) + polos (pole)', def: 'Separation of partial positive and negative charge in a bond or molecule.', lesson: 'covalent' },
  { term: 'Tetrahedral', say: 'tet-ruh-HEE-drul', parts: 'tetra- (four) + hedra (face)', def: 'Shape with four groups at 109.5° around a center.', lesson: 'covalent' },
  { term: 'VSEPR', say: 'VES-per', parts: 'valence shell electron pair repulsion', def: 'Model that predicts molecular shape from electron-group repulsion.', lesson: 'covalent' },
  { term: 'Avogadro\'s number', say: 'ah-voh-GAH-droh', parts: 'named for Amedeo Avogadro', def: '6.02 × 10^23 particles per mole.', lesson: 'mole' },
  { term: 'Molar mass', say: 'MOH-ler MASS', parts: 'moles (mass, heap)', def: 'Mass in grams of one mole of a substance.', lesson: 'mole' },
];

const spicy = {
  'lewis-octet': 'Sodium has one lonely outer electron and is desperate to dump it. Chlorine is one short of a full set and very thirsty. It is the most obvious hookup in chemistry.',
  'ionic-bonds': 'Ionic bonding is a breakup where one partner takes everything (the electron) and they still cannot stop being attracted to each other.',
  'polarity': 'Oxygen is an electron hog: in water it keeps the electrons for itself and leaves the hydrogens partially positive and a little naked.',
};

export default {
  id: 'compounds',
  title: 'Compounds: How Elements Combine',
  intro: 'Atoms combine by giving, taking or sharing electrons. This unit covers electron arrangements, ions, ionic and covalent compounds and how to name them, molecular shape and polarity, and the mole, the unit chemists use to count atoms.',
  lessons: [electrons, ionic, covalent, mole],
  questions,
  glossary,
  spicy,
};
