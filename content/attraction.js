// Unit 7: Intermolecular Forces, Gases and Lipids (Frost & Deal ch. 7; her Exam 3).
// Emphasis from her instructor: ionic attractions (salt bridges), ion-dipole, hydrogen bonds
// (donors and acceptors), dipole-dipole, London dispersion; applications (DNA base pairing,
// membranes, cellulose); kinetic molecular theory; Boyle, Charles, combined gas law (1 atm = 760
// torr); vapor pressure and boiling point; straight vs branched chains; like dissolves like;
// fat- vs water-soluble vitamins; amphipathic lipids, fats vs oils, fluid mosaic membrane.

const forces = {
  id: 'forces',
  title: 'Attractive forces between particles',
  summary: 'Molecules attract each other through charges and partial charges. These forces decide boiling points, solubility and the shapes of DNA and membranes.',
  objectives: [
    'Rank ionic, ion-dipole, hydrogen bonding, dipole-dipole and London forces.',
    'Identify hydrogen bond donors and acceptors.',
    'Predict boiling point and solubility trends (like dissolves like).',
    'Explain vapor pressure and its link to boiling point.',
  ],
  sections: [
    {
      id: 'imf-types',
      title: 'The five attractive forces',
      figure: 'imf',
      levels: [
        `<p>Molecules are a little sticky. Some are super sticky, like magnets (ions), and some are barely sticky, like a balloon after you rub it on your hair (London forces). The stickier the molecules, the harder it is to pull them apart, so they melt and boil at higher temperatures.</p>`,
        `<p><b>Intermolecular forces</b> are attractions <b>between</b> particles (not the bonds inside a molecule). From strongest to weakest:</p>
         <ol><li><b>Ionic attraction</b> (between ions; in proteins, a <b>salt bridge</b> between + and − side chains).</li>
         <li><b>Ion-dipole</b>: an ion attracted to a polar molecule, such as Na<sup>+</sup> surrounded by water.</li>
         <li><b>Hydrogen bonding</b>: H on N, O or F attracted to a lone pair on another N, O or F.</li>
         <li><b>Dipole-dipole</b>: between polar molecules.</li>
         <li><b>London dispersion forces</b>: temporary dipoles; in all molecules, the only force in nonpolar ones.</li></ol>`,
        `<p><b>Hydrogen bonds in detail</b>: a <b>donor</b> is an H covalently bonded to N, O or F (N-H, O-H, F-H). An <b>acceptor</b> is a lone pair on N, O or F. Water is both donor and acceptor; an ether or ketone oxygen can only <b>accept</b>. A C-H is not a hydrogen-bond donor.</p>
         <p><b>London forces</b> grow with molecular size (more electrons, more polarizable) and with surface contact. A long <b>straight</b> chain touches neighbors along its length and has higher boiling point than a <b>branched</b> isomer, which is more compact: pentane boils at 36 °C, 2,2-dimethylpropane at 10 °C.</p>
         <p><b>Predicting boiling points</b>: identify the strongest force present. Similar size? H-bonding > dipole-dipole > London only. Same force type? Bigger molecule = higher boiling point.</p>
         <p><b>Vapor pressure</b> is the pressure of vapor above a liquid. Weak forces = molecules escape easily = <b>high vapor pressure</b> (volatile, low boiling point). A liquid <b>boils</b> when its vapor pressure equals the outside pressure. At high altitude, air pressure is lower, so water boils below 100 °C.</p>
         <p><b>Like dissolves like</b>: polar and ionic substances dissolve in polar solvents (water); nonpolar substances dissolve in nonpolar solvents (oils).</p>
         <p><b>In biology</b>: H-bonds hold DNA's two strands together (A-T 2, G-C 3) and shape proteins; London forces hold membrane lipid tails together; H-bonds between cellulose chains make plant fibers strong; salt bridges and H-bonds stabilize protein folding.</p>`,
        `<ul><li>Fat-soluble (nonpolar) vitamins A, D, E and K are stored in fat and can reach toxic levels; water-soluble B vitamins and C are excreted in urine and needed daily.</li>
         <li>Volatile anesthetics (sevoflurane) and alcohol-based hand rubs have high vapor pressure; hand sanitizer must dry completely (fire risk in oxygen-rich settings).</li>
         <li>Ion-dipole forces are why IV salts dissolve: each Na<sup>+</sup> and Cl<sup>−</sup> is surrounded by a shell of water (hydration).</li></ul>`,
        `<p>London dispersion energy scales roughly as −C<sub>6</sub>/r<sup>6</sup> with C<sub>6</sub> proportional to polarizability squared (London formula); the Lennard-Jones potential adds r<sup>−12</sup> repulsion. Hydrogen bonds (about 4 to 40 kJ/mol) have partial covalent character, confirmed by NMR scalar couplings across H-bonds in nucleic acids and proteins. Ion-dipole hydration enthalpies are large (Na<sup>+</sup> about −400 kJ/mol), which is why ion channels must strip and replace waters with carbonyl oxygens in the selectivity filter; the K<sup>+</sup> channel selects K<sup>+</sup> over the smaller Na<sup>+</sup> by about 1000-fold because the filter geometry matches K<sup>+</sup>'s dehydrated size.</p>`,
      ],
      remember: 'Strongest to weakest: Ionic > Ion-dipole > H-bond > Dipole-dipole > London. "I Ignore Hard Days Lately."',
    },
    {
      id: 'states-kmt',
      title: 'Kinetic molecular theory and changes of state',
      figure: 'phaseChanges',
      levels: [
        `<p>All particles are always wiggling. In a solid they just jiggle in place. In a liquid they slide past each other. In a gas they zoom around freely. Heating makes them move faster until they break free.</p>`,
        `<p>The <b>kinetic molecular theory (KMT)</b> says particles are always moving, and temperature measures their average kinetic energy. Whether a substance is a solid, liquid or gas depends on the balance between particle motion (kinetic energy) and attractive forces.</p>
         <ul><li><b>Solid</b>: forces win; fixed shape and volume.</li>
         <li><b>Liquid</b>: forces and motion are similar; fixed volume, takes container shape.</li>
         <li><b>Gas</b>: motion wins; fills any container.</li></ul>`,
        `<p><b>KMT for gases</b>: (1) gas particles are tiny compared to the space between them; (2) they move rapidly and randomly in straight lines; (3) collisions are elastic (no energy lost); (4) no attractions between particles; (5) average kinetic energy is proportional to Kelvin temperature.</p>
         <p>These explain gas behavior: gases are compressible (lots of empty space), exert pressure (collisions with walls), and expand when heated (faster particles).</p>
         <p><b>Changes of state</b>: melting, boiling (vaporization) and sublimation absorb energy (endothermic); freezing, condensation and deposition release energy (exothermic). Temperature stays constant during a phase change while forces are being overcome.</p>`,
        `<ul><li>Evaporation of sweat cools the body (vaporization absorbs heat); tepid sponge baths and cooling blankets use the same idea. Avoid alcohol baths: absorbed through skin and fumes are inhaled.</li>
         <li>Steam burns are worse than boiling water burns at the same temperature because condensing steam releases its heat of vaporization into the skin.</li></ul>`,
        `<p>The Maxwell-Boltzmann distribution gives molecular speeds; root-mean-square speed u<sub>rms</sub> = (3RT/M)<sup>1/2</sup> (about 500 m/s for O<sub>2</sub> at body temperature). Real gases deviate from ideality at high pressure and low temperature; the van der Waals equation corrects for particle volume (b) and attraction (a). Phase diagrams map stable phases; water's negative-slope solid-liquid line reflects ice being less dense than liquid water, a consequence of its open H-bonded lattice.</p>`,
      ],
      remember: 'Heat = faster particles. Forces hold them; motion frees them.',
    },
  ],
  flashcards: [
    { front: 'Strongest to weakest intermolecular forces', back: 'Ionic > ion-dipole > hydrogen bond > dipole-dipole > London.' },
    { front: 'Hydrogen bond donor', back: 'H bonded to N, O or F.' },
    { front: 'Hydrogen bond acceptor', back: 'A lone pair on N, O or F.' },
    { front: 'London dispersion forces', back: 'Weak temporary-dipole attractions in all molecules; grow with size.' },
    { front: 'Straight vs branched isomer boiling point', back: 'Straight chain is higher (more surface contact, more London forces).' },
    { front: 'Vapor pressure and boiling', back: 'A liquid boils when its vapor pressure equals outside pressure.' },
    { front: 'Like dissolves like', back: 'Polar dissolves polar/ionic; nonpolar dissolves nonpolar.' },
    { front: 'Fat-soluble vitamins', back: 'A, D, E, K (stored; can be toxic).' },
    { front: 'Water-soluble vitamins', back: 'B vitamins and C (excreted; need daily).' },
    { front: 'Salt bridge', back: 'Ionic attraction between + and − side chains in a protein.' },
  ],
};

const gases = {
  id: 'gases',
  title: 'Gas laws',
  summary: 'Pressure, volume, temperature and amount of a gas are linked. Breathing, oxygen tanks and blood gases all follow these laws.',
  objectives: [
    'Convert between atm, mmHg, torr and kPa.',
    'Use Boyle\'s, Charles\'s, Gay-Lussac\'s and the combined gas law (in kelvins).',
    'Use the ideal gas law and Dalton\'s law of partial pressures.',
  ],
  sections: [
    {
      id: 'pressure',
      title: 'Pressure and its units',
      practice: ['pressure-units'],
      levels: [
        `<p>Gas particles are always bumping into the walls of their container, like popcorn hitting the lid. All those tiny pushes add up to pressure.</p>`,
        `<p><b>Pressure</b> = force per area, caused by gas particles hitting surfaces. Units:</p>
         <p><b>1 atm = 760 mmHg = 760 torr = 101.3 kPa = 14.7 psi</b></p>
         <p>Air pressure is measured with a barometer; blood pressure in mmHg is measured relative to atmospheric pressure.</p>`,
        `<p>Convert with a factor: 380 torr × (1 atm / 760 torr) = 0.500 atm. 1.50 atm × 760 mmHg/atm = 1,140 mmHg.</p>
         <p>mmHg and torr are equal for our purposes. Temperature in gas laws must always be in <b>kelvins</b>: K = °C + 273.</p>`,
        `<ul><li>Blood gas values use mmHg: normal PaO<sub>2</sub> 80 to 100 mmHg, PaCO<sub>2</sub> 35 to 45 mmHg.</li>
         <li>A blood pressure of 120/80 mmHg means 120 mmHg above atmospheric pressure at systole.</li>
         <li>Oxygen cylinders are labeled in psi; an E cylinder full is about 2,000 psi. Never let tanks fall (a broken valve becomes a projectile).</li></ul>`,
        `<p>Pressure from KMT: P = (1/3)(N/V)m⟨u<sup>2</sup>⟩. The SI unit is the pascal (N/m<sup>2</sup>); 1 bar = 100 kPa is now the IUPAC standard pressure, slightly less than 1 atm. Clinical "gauge pressure" (cmH<sub>2</sub>O for ventilators and CVP, mmHg for arterial pressure) is always relative to ambient; 1 mmHg ≈ 1.36 cmH<sub>2</sub>O.</p>`,
      ],
      remember: '1 atm = 760 mmHg = 760 torr. Always use kelvins.',
    },
    {
      id: 'gas-laws',
      title: 'Boyle, Charles, Gay-Lussac and the combined law',
      figure: 'gasLaws',
      practice: ['boyle', 'charles', 'gay-lussac', 'combined'],
      levels: [
        `<p>Squeeze a balloon and the air inside gets pushed harder (more pressure) as it gets smaller. Put a balloon in the freezer and it shrinks; warm it and it grows. Gas laws just put numbers on these.</p>`,
        `<ul><li><b>Boyle's law</b>: at constant temperature, pressure and volume are <b>inverse</b>: P<sub>1</sub>V<sub>1</sub> = P<sub>2</sub>V<sub>2</sub>. Smaller volume, higher pressure.</li>
         <li><b>Charles's law</b>: at constant pressure, volume and Kelvin temperature are <b>direct</b>: V<sub>1</sub>/T<sub>1</sub> = V<sub>2</sub>/T<sub>2</sub>.</li>
         <li><b>Gay-Lussac's law</b>: at constant volume, pressure and Kelvin temperature are direct: P<sub>1</sub>/T<sub>1</sub> = P<sub>2</sub>/T<sub>2</sub>.</li></ul>`,
        `<p><b>Combined gas law</b>: <b>P<sub>1</sub>V<sub>1</sub>/T<sub>1</sub> = P<sub>2</sub>V<sub>2</sub>/T<sub>2</sub></b>. Cross out whatever stays constant to get the other laws.</p>
         <p><b>Method</b>: (1) list P<sub>1</sub>, V<sub>1</sub>, T<sub>1</sub>, P<sub>2</sub>, V<sub>2</sub>, T<sub>2</sub>; (2) convert T to K; make P units match; (3) solve for the unknown algebraically before plugging in; (4) check direction (if P goes up at constant T, V must go down).</p>
         <p>Worked example (Boyle): 6.0 L at 1.0 atm compressed to 2.0 atm. V<sub>2</sub> = P<sub>1</sub>V<sub>1</sub>/P<sub>2</sub> = (1.0)(6.0)/2.0 = <b>3.0 L</b>.</p>
         <p>Worked example (Charles): 2.00 L at 27 °C (300 K) heated to 127 °C (400 K). V<sub>2</sub> = V<sub>1</sub>T<sub>2</sub>/T<sub>1</sub> = 2.00 × 400/300 = <b>2.67 L</b>.</p>
         <p><b>Avogadro's law</b>: equal volumes of gases at the same T and P have equal numbers of moles; V ∝ n. At STP (0 °C, 1 atm) 1 mol of gas occupies 22.4 L.</p>`,
        `<ul><li><b>Breathing is Boyle's law</b>: the diaphragm contracts, chest volume increases, lung pressure drops below atmospheric, and air flows in. Exhalation reverses it.</li>
         <li>A tension pneumothorax raises pressure in the chest, compressing lungs and great vessels; it needs immediate decompression.</li>
         <li>Aerosol cans and O<sub>2</sub> tanks must be kept away from heat (Gay-Lussac: pressure rises with temperature).</li>
         <li>Air-filled cuffs (endotracheal tube cuffs) expand at altitude during air transport; check cuff pressure.</li></ul>`,
        `<p>Respiratory mechanics extends Boyle's law with compliance (C = ΔV/ΔP, normally about 100 mL/cmH<sub>2</sub>O for the lungs) and airway resistance. Body plethysmography measures thoracic gas volume directly using Boyle's law in a sealed box. Gas volumes in physiology must be corrected for conditions: BTPS (body temperature 37 °C, ambient pressure, saturated with water vapor at 47 mmHg) versus STPD; reported lung volumes use BTPS, and oxygen consumption uses STPD.</p>`,
      ],
      remember: 'Boyle = Big squeeze, inverse (P up, V down). Charles = Cold shrinks (V and T direct). Always kelvins.',
    },
    {
      id: 'ideal-dalton',
      title: 'Ideal gas law and partial pressures',
      practice: ['ideal-gas', 'partial-pressure'],
      levels: [
        `<p>Air is a mix of gases, mostly nitrogen and some oxygen. Each gas does its own share of pushing, and the shares add up to the total push.</p>`,
        `<p><b>Ideal gas law</b>: <b>PV = nRT</b>, with R = 0.0821 L·atm/(mol·K). It links all four variables.</p>
         <p><b>Dalton's law</b>: in a gas mixture, total pressure is the sum of each gas's <b>partial pressure</b>: P<sub>total</sub> = P<sub>1</sub> + P<sub>2</sub> + ...</p>`,
        `<p>Ideal gas example: moles of gas in 5.00 L at 1.00 atm and 298 K: n = PV/RT = (1.00)(5.00)/(0.0821 × 298) = <b>0.204 mol</b>.</p>
         <p>Partial pressure of a gas = (fraction of that gas) × total pressure. Air is about 21% O<sub>2</sub>: at 760 mmHg, P<sub>O2</sub> = 0.21 × 760 = <b>160 mmHg</b>. In the lungs water vapor (47 mmHg) and CO<sub>2</sub> dilute it, so alveolar P<sub>O2</sub> is about 100 mmHg.</p>
         <p>Gases move (diffuse) from <b>higher partial pressure to lower partial pressure</b>: O<sub>2</sub> from alveoli into blood, CO<sub>2</sub> from blood into alveoli.</p>
         <p><b>Henry's law</b>: the amount of gas that dissolves in a liquid is proportional to its partial pressure above the liquid (soda fizzes when opened).</p>`,
        `<ul><li>At high altitude total pressure falls, so P<sub>O2</sub> falls even though air is still 21% O<sub>2</sub>; that causes altitude sickness.</li>
         <li>Supplemental oxygen raises the O<sub>2</sub> fraction (FiO<sub>2</sub>): room air 21%, nasal cannula adds about 4% per L/min (1 to 6 L/min gives about 24 to 44%).</li>
         <li><b>Hyperbaric oxygen</b> raises total pressure so much more O<sub>2</sub> dissolves in plasma (Henry's law): used for carbon monoxide poisoning and some wounds.</li>
         <li>Decompression sickness ("the bends") happens when divers surface too fast: dissolved N<sub>2</sub> forms bubbles as pressure drops.</li></ul>`,
        `<p>The alveolar gas equation, P<sub>A</sub>O<sub>2</sub> = FiO<sub>2</sub>(P<sub>atm</sub> − P<sub>H2O</sub>) − P<sub>a</sub>CO<sub>2</sub>/RQ, combines Dalton's law with metabolism; the A-a gradient (normally under about 10 to 15 mmHg in young adults) separates hypoventilation from V/Q mismatch, shunt or diffusion limits. O<sub>2</sub> is poorly soluble (0.003 mL/dL per mmHg), so dissolved O<sub>2</sub> is small unless pressure is huge: at 3 atm hyperbaric 100% O<sub>2</sub>, plasma carries about 6 mL/dL, enough to meet resting needs without hemoglobin.</p>`,
      ],
      remember: 'PV = nRT. Gases flow from high partial pressure to low.',
    },
  ],
  flashcards: [
    { front: '1 atm equals', back: '760 mmHg = 760 torr = 101.3 kPa = 14.7 psi.' },
    { front: 'Boyle\'s law', back: 'P1V1 = P2V2 (constant T); inverse.' },
    { front: 'Charles\'s law', back: 'V1/T1 = V2/T2 (constant P); direct; use K.' },
    { front: 'Gay-Lussac\'s law', back: 'P1/T1 = P2/T2 (constant V); direct; use K.' },
    { front: 'Combined gas law', back: 'P1V1/T1 = P2V2/T2.' },
    { front: 'Ideal gas law', back: 'PV = nRT; R = 0.0821 L·atm/(mol·K).' },
    { front: 'Dalton\'s law', back: 'Total pressure = sum of partial pressures.' },
    { front: 'Henry\'s law', back: 'Dissolved gas is proportional to its partial pressure.' },
    { front: 'Molar volume at STP', back: '22.4 L per mole (0 °C, 1 atm).' },
    { front: 'Which gas law explains breathing?', back: 'Boyle\'s law (volume up, pressure down, air flows in).' },
  ],
};

const lipids = {
  id: 'lipids',
  title: 'Lipids and membranes',
  summary: 'Lipids are the nonpolar molecules of life: fats, oils, phospholipids and steroids. Attractive forces explain why fats are solid, oils are liquid, and membranes self-assemble.',
  objectives: [
    'Describe triglycerides and compare fats and oils.',
    'Explain why phospholipids are amphipathic and form bilayers.',
    'Describe the fluid mosaic model of the cell membrane.',
  ],
  sections: [
    {
      id: 'fats-oils',
      title: 'Fatty acids, fats and oils',
      figure: 'triglyceride',
      levels: [
        `<p>Fats are long greasy chains. Butter chains are straight, so they stack neatly like pencils in a box and stay solid. Oil chains have bends, so they jumble like bent straws and stay runny.</p>`,
        `<p><b>Lipids</b> are biological molecules that do not dissolve in water (nonpolar). A <b>fatty acid</b> is a long hydrocarbon chain with a carboxylic acid (-COOH) at one end.</p>
         <ul><li><b>Saturated</b>: no C=C; straight chains; solid at room temperature (animal fats, butter).</li>
         <li><b>Unsaturated</b>: one or more cis C=C; kinked chains; liquid (plant oils). Mono- = one double bond, poly- = more than one.</li></ul>
         <p>A <b>triglyceride</b> (fat or oil) is <b>glycerol + 3 fatty acids</b> joined by <b>ester</b> bonds.</p>`,
        `<p><b>Why fats are solid and oils liquid</b>: straight saturated chains pack closely and have many London force contacts, raising the melting point. Cis double bonds kink the chain, so chains pack loosely, London forces are weaker, and the melting point is low. Longer chains also raise melting point.</p>
         <p><b>Triglyceride formation</b> is condensation (esterification): 3 fatty acids + glycerol → triglyceride + 3 H<sub>2</sub>O. Digestion (lipase) is hydrolysis. Base hydrolysis is saponification (soap).</p>
         <p><b>Hydrogenation</b> adds H<sub>2</sub> to C=C bonds, turning oil into solid fat; partial hydrogenation creates trans fats.</p>
         <p><b>Omega-3</b> and <b>omega-6</b> fatty acids are named by the position of the first double bond counting from the CH<sub>3</sub> end. Linoleic (omega-6) and α-linolenic (omega-3) are <b>essential</b>: the body cannot make them.</p>
         <p><b>Steroids</b> (cholesterol, estrogen, testosterone, cortisol) are lipids built on four fused rings. Cholesterol stabilizes membranes and is the starting material for steroid hormones, vitamin D and bile salts.</p>`,
        `<ul><li>Lipid panel goals (general adult targets): total cholesterol under 200 mg/dL, LDL under 100, HDL 40 or more (men) and 50 or more (women), triglycerides under 150.</li>
         <li>Propofol is a lipid emulsion: use strict aseptic technique and discard after 12 hours (bacteria grow well in it); it adds fat calories to nutrition plans.</li>
         <li>IV lipid emulsion in parenteral nutrition supplies essential fatty acids. Statins lower cholesterol synthesis; teach reporting unexplained muscle pain.</li></ul>`,
        `<p>Membrane lipid phase behavior is described by the main transition temperature T<sub>m</sub>: dipalmitoylphosphatidylcholine (16:0) melts at 41 °C, while one cis double bond (as in POPC) drops T<sub>m</sub> below 0 °C. Cells tune fluidity by homeoviscous adaptation (changing desaturation and chain length with temperature). Lung surfactant, rich in DPPC, lowers alveolar surface tension near zero on compression; its deficiency causes neonatal respiratory distress syndrome, treated with exogenous surfactant.</p>`,
      ],
      remember: 'Saturated = Straight = Solid. Unsaturated = bent = liquid oil.',
    },
    {
      id: 'membranes',
      title: 'Amphipathic lipids and the fluid mosaic membrane',
      figure: 'membrane',
      levels: [
        `<p>Phospholipids have a water-loving head and two water-hating tails. In water they line up in a double layer, heads facing the water and tails hiding inside, like a crowd of people huddling back to back in the rain. That double layer is the skin around every cell.</p>`,
        `<p>A <b>phospholipid</b> has a <b>polar (hydrophilic) head</b> containing phosphate and two <b>nonpolar (hydrophobic) fatty acid tails</b>. A molecule with both polar and nonpolar parts is <b>amphipathic</b>.</p>
         <p>In water, phospholipids form a <b>lipid bilayer</b>: heads face the water inside and outside the cell; tails face each other in the middle.</p>`,
        `<p><b>Why the bilayer forms</b>: polar heads interact with water (ion-dipole, H-bonds); nonpolar tails avoid water and are held together by <b>London forces</b> (the hydrophobic effect). No covalent bonds hold the bilayer together, so it is flexible and self-sealing.</p>
         <p><b>Fluid mosaic model</b>: the membrane is a fluid bilayer in which proteins float like tiles in a mosaic. Components:</p>
         <ul><li>Phospholipids (the fluid bilayer).</li>
         <li><b>Cholesterol</b>: tucked between tails; keeps fluidity steady across temperatures.</li>
         <li><b>Integral proteins</b> span the bilayer (channels, transporters, receptors); <b>peripheral proteins</b> sit on the surface.</li>
         <li><b>Glycolipids and glycoproteins</b>: oligosaccharide chains on the outer surface for cell recognition (including blood type antigens).</li></ul>
         <p>Small nonpolar molecules (O<sub>2</sub>, CO<sub>2</sub>, steroid hormones) cross easily; ions and large polar molecules (glucose) need protein channels or transporters (solutions unit).</p>
         <p>Other amphipathic molecules: soaps and detergents, bile salts (emulsify fats for digestion), and lung surfactant.</p>`,
        `<ul><li>Lipid-soluble drugs cross membranes and the blood-brain barrier easily; ionized drugs do not.</li>
         <li>Alcohol-based hand rubs and soaps work by disrupting microbial membranes; soap and water are needed for <i>C. difficile</i> spores and norovirus.</li>
         <li>Liposomal drug forms (liposomal amphotericin B, liposomal doxorubicin) wrap drugs in a phospholipid bilayer to reduce toxicity. Do not substitute them for conventional forms; doses differ greatly.</li></ul>`,
        `<p>Membranes are not homogeneous: lipid rafts (cholesterol- and sphingolipid-rich nanodomains), asymmetric leaflets maintained by flippases (phosphatidylserine on the inner leaflet; its exposure on the outer leaflet is an "eat me" signal in apoptosis and a procoagulant surface on activated platelets), and the cortical cytoskeleton "picket fence" constrain diffusion. Lateral diffusion is fast (D about 1 μm<sup>2</sup>/s), while flip-flop without enzymes takes hours to days.</p>`,
      ],
      remember: 'Heads love water, tails hate it. Two layers, tails inside.',
    },
  ],
  flashcards: [
    { front: 'Triglyceride', back: 'Glycerol + 3 fatty acids joined by ester bonds.' },
    { front: 'Saturated fatty acid', back: 'No C=C; straight; solid fats.' },
    { front: 'Unsaturated fatty acid', back: 'Has cis C=C; kinked; liquid oils.' },
    { front: 'Why oils are liquid', back: 'Cis kinks prevent close packing, so London forces are weaker.' },
    { front: 'Amphipathic', back: 'Has both a polar (hydrophilic) and nonpolar (hydrophobic) part.' },
    { front: 'Phospholipid', back: 'Polar phosphate head + two nonpolar fatty acid tails.' },
    { front: 'Fluid mosaic model', back: 'Fluid phospholipid bilayer with floating proteins, cholesterol and surface carbohydrates.' },
    { front: 'Role of cholesterol in membranes', back: 'Stabilizes fluidity across temperatures.' },
    { front: 'Essential fatty acids', back: 'Linoleic (omega-6) and α-linolenic (omega-3); must come from diet.' },
    { front: 'Steroid examples', back: 'Cholesterol, cortisol, estrogen, testosterone, vitamin D precursor.' },
  ],
};

const questions = [
  { id: 'q-imf-1', lesson: 'forces', level: 1, type: 'mc', tags: [], stem: 'Why does it take more heat to boil water than to boil rubbing alcohol?', choices: ['Water molecules stick to each other more strongly', 'Water is lighter', 'Alcohol is a solid', 'Water has no attractions'], answer: 0, explain: 'Water\'s strong hydrogen bonds hold molecules together, so more energy is needed to pull them apart.' },
  { id: 'q-imf-2', lesson: 'forces', level: 2, type: 'mc', tags: ['teas'], stem: 'Which is the weakest intermolecular force?', choices: ['Hydrogen bonding', 'Dipole-dipole', 'London dispersion', 'Ion-dipole'], answer: 2, explain: 'London forces are temporary dipoles, the weakest attraction.' },
  { id: 'q-imf-3', lesson: 'forces', level: 3, type: 'mc', tags: [], stem: 'Which molecule can act as a hydrogen bond donor?', choices: ['CH4', 'CH3OCH3 (dimethyl ether)', 'CH3OH (methanol)', 'CO2'], answer: 2, explain: 'Methanol has an O-H. Ethers and CO2 can only accept; CH4 has no N, O or F.' },
  { id: 'q-imf-4', lesson: 'forces', level: 3, type: 'mc', tags: [], stem: 'Pentane and 2,2-dimethylpropane are both C5H12. Which has the higher boiling point and why?', choices: ['2,2-dimethylpropane; it is more compact', 'Pentane; the straight chain has more surface contact and London forces', 'They are equal; same formula', 'Pentane; it has hydrogen bonds'], answer: 1, explain: 'Straight chains contact neighbors along their length, increasing London forces.' },
  { id: 'q-imf-5', lesson: 'forces', level: 3, type: 'mc', tags: [], stem: 'A liquid with very weak intermolecular forces will have:', choices: ['High vapor pressure and low boiling point', 'Low vapor pressure and high boiling point', 'No vapor pressure', 'A boiling point above 100 °C'], answer: 0, explain: 'Weak forces let molecules escape easily: volatile liquid.' },
  { id: 'q-imf-6', lesson: 'forces', level: 3, type: 'mc', tags: [], stem: 'Water boils at about 90 °C at high altitude because:', choices: ['Water is different there', 'Lower air pressure means vapor pressure reaches it at a lower temperature', 'There is more oxygen', 'Hydrogen bonds are stronger at altitude'], answer: 1, explain: 'Boiling occurs when vapor pressure equals external pressure.' },
  { id: 'q-imf-7', lesson: 'forces', level: 2, type: 'mc', tags: ['teas'], stem: 'Which vitamin is fat-soluble?', choices: ['Vitamin C', 'Vitamin B12', 'Vitamin D', 'Folic acid'], answer: 2, explain: 'A, D, E and K are fat-soluble; B vitamins and C are water-soluble.' },
  { id: 'q-imf-8', lesson: 'forces', level: 3, type: 'mc', tags: [], stem: 'What force holds the two strands of DNA together?', choices: ['Covalent bonds', 'Hydrogen bonds between bases', 'Ionic bonds to sodium', 'London forces only'], answer: 1, explain: 'A pairs with T (2 H-bonds) and G with C (3 H-bonds).' },
  { id: 'q-imf-9', lesson: 'forces', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client takes large doses of vitamin A supplements. Why is the nurse concerned?', choices: ['It is excreted too fast to work', 'Fat-soluble vitamins accumulate and can become toxic', 'Vitamin A causes hypoglycemia', 'It blocks iron absorption'], answer: 1, explain: 'Vitamin A is nonpolar and stored in the liver and fat; excess causes liver damage, headaches and birth defects.' },
  { id: 'q-imf-10', lesson: 'forces', level: 4, type: 'mc', tags: [], stem: 'Why is a steam burn often worse than a hot water burn at 100 °C?', choices: ['Steam is hotter than 100 °C always', 'Condensing steam releases its heat of vaporization into the skin', 'Water does not transfer heat', 'Steam is acidic'], answer: 1, explain: 'Condensation is exothermic; that extra energy is deposited in tissue.' },
  { id: 'q-imf-11', lesson: 'forces', level: 5, type: 'mc', tags: [], stem: 'London dispersion energy between two molecules depends on distance approximately as:', choices: ['1/r', '1/r^2', '1/r^6', 'It is independent of distance'], answer: 2, explain: 'Induced dipole-induced dipole attraction falls off as r^-6, which is why it matters only at close contact.' },
  { id: 'q-imf-12', lesson: 'forces', level: 3, type: 'sata', tags: [], stem: 'Select all substances that can form hydrogen bonds with water.', choices: ['Ethanol', 'Ammonia', 'Methane', 'Acetone (as acceptor)', 'Hexane'], answer: [0, 1, 3], explain: 'Ethanol and ammonia donate and accept; acetone\'s oxygen accepts. Methane and hexane cannot.' },
  { id: 'q-gas-1', lesson: 'gases', level: 1, type: 'mc', tags: [], stem: 'A balloon put in the freezer gets smaller because:', choices: ['Air leaks out', 'Cold gas particles move slower and take up less space', 'The balloon gets heavier', 'Freezing adds air'], answer: 1, explain: 'Cooling slows particles, so at the same pressure the gas occupies less volume (Charles\'s law).' },
  { id: 'q-gas-2', lesson: 'gases', level: 2, type: 'mc', tags: ['teas'], stem: '1 atm is equal to:', choices: ['100 torr', '760 mmHg', '14.7 kPa', '273 mmHg'], answer: 1, explain: '1 atm = 760 mmHg = 760 torr = 101.3 kPa = 14.7 psi.' },
  { id: 'q-gas-3', lesson: 'gases', level: 3, type: 'mc', tags: [], stem: 'A gas occupies 4.0 L at 1.0 atm. At constant temperature, what is its volume at 2.0 atm?', choices: ['1.0 L', '2.0 L', '4.0 L', '8.0 L'], answer: 1, explain: 'Boyle: V2 = P1V1/P2 = (1.0)(4.0)/2.0 = 2.0 L.' },
  { id: 'q-gas-4', lesson: 'gases', level: 3, type: 'mc', tags: [], stem: 'A gas at 27 °C is heated to 327 °C at constant pressure. Its volume:', choices: ['Doubles', 'Increases 12 times', 'Halves', 'Stays the same'], answer: 0, explain: 'Convert to K: 300 K → 600 K. Volume is proportional to Kelvin temperature, so it doubles.' },
  { id: 'q-gas-5', lesson: 'gases', level: 3, type: 'mc', tags: [], stem: 'Which statement is part of kinetic molecular theory?', choices: ['Gas particles attract each other strongly', 'Gas particles move randomly and their average kinetic energy depends on Kelvin temperature', 'Gas particles take up most of the container volume', 'Collisions lose energy'], answer: 1, explain: 'KMT assumes tiny particles, random motion, elastic collisions, no attractions, and KE ∝ T(K).' },
  { id: 'q-gas-6', lesson: 'gases', level: 3, type: 'mc', tags: [], stem: 'Air is 21% O2. At 760 mmHg, the partial pressure of O2 is about:', choices: ['21 mmHg', '100 mmHg', '160 mmHg', '760 mmHg'], answer: 2, explain: '0.21 × 760 = 160 mmHg (Dalton\'s law).' },
  { id: 'q-gas-7', lesson: 'gases', level: 4, type: 'mc', tags: ['nclex'], stem: 'Which gas law best explains how air enters the lungs?', choices: ['Charles\'s law', 'Boyle\'s law', 'Henry\'s law', 'Gay-Lussac\'s law'], answer: 1, explain: 'The diaphragm increases chest volume, lowering pressure below atmospheric, so air flows in.' },
  { id: 'q-gas-8', lesson: 'gases', level: 4, type: 'mc', tags: ['nclex'], stem: 'Hyperbaric oxygen treats carbon monoxide poisoning mainly by:', choices: ['Cooling the blood', 'Raising O2 partial pressure so more O2 dissolves in plasma and CO is displaced faster', 'Removing CO2', 'Lowering blood pressure'], answer: 1, explain: 'Henry\'s law: higher partial pressure, more dissolved gas. It also shortens CO\'s half-life.' },
  { id: 'q-gas-9', lesson: 'gases', level: 3, type: 'mc', tags: [], stem: 'How many moles of gas are in 2.24 L at STP?', choices: ['0.100 mol', '1.00 mol', '10.0 mol', '22.4 mol'], answer: 0, explain: '2.24 L ÷ 22.4 L/mol = 0.100 mol.' },
  { id: 'q-gas-10', lesson: 'gases', level: 5, type: 'mc', tags: [], stem: 'Using the alveolar gas equation with FiO2 0.21, Patm 760, PH2O 47, PaCO2 40 and RQ 0.8, PAO2 is about:', choices: ['50 mmHg', '100 mmHg', '150 mmHg', '160 mmHg'], answer: 1, explain: '0.21 × (760 − 47) − 40/0.8 = 149.7 − 50 ≈ 100 mmHg.' },
  { id: 'q-lip-1', lesson: 'lipids', level: 1, type: 'mc', tags: [], stem: 'Why do oil and water not mix?', choices: ['Oil is heavier', 'Oil is nonpolar and water is polar', 'Water is a solid', 'Oil has hydrogen bonds'], answer: 1, explain: 'Like dissolves like: nonpolar oil and polar water separate.' },
  { id: 'q-lip-2', lesson: 'lipids', level: 2, type: 'mc', tags: ['teas'], stem: 'A triglyceride is made of:', choices: ['Three glucose molecules', 'Glycerol and three fatty acids', 'Three amino acids', 'A phosphate and two sugars'], answer: 1, explain: 'Glycerol + 3 fatty acids joined by ester bonds.' },
  { id: 'q-lip-3', lesson: 'lipids', level: 3, type: 'mc', tags: [], stem: 'Olive oil is liquid at room temperature mainly because its fatty acids:', choices: ['Are saturated', 'Contain cis double bonds that kink the chains', 'Are very short', 'Are ionic'], answer: 1, explain: 'Kinks prevent tight packing, so London forces are weaker and melting point is lower.' },
  { id: 'q-lip-4', lesson: 'lipids', level: 3, type: 'mc', tags: [], stem: 'A phospholipid is described as amphipathic because it:', choices: ['Is entirely polar', 'Has a polar head and nonpolar tails', 'Contains amino acids', 'Has no charge'], answer: 1, explain: 'Amphipathic means both water-loving and water-fearing parts.' },
  { id: 'q-lip-5', lesson: 'lipids', level: 3, type: 'mc', tags: [], stem: 'In the fluid mosaic model, what keeps membrane fluidity stable across temperatures?', choices: ['Glucose', 'Cholesterol', 'Sodium', 'DNA'], answer: 1, explain: 'Cholesterol tucks between tails, preventing both stiffening in cold and excess fluidity in heat.' },
  { id: 'q-lip-6', lesson: 'lipids', level: 2, type: 'mc', tags: [], stem: 'The tails of a phospholipid bilayer face:', choices: ['The watery outside', 'The watery inside of the cell', 'Each other, in the middle of the membrane', 'The nucleus'], answer: 2, explain: 'Hydrophobic tails hide from water in the bilayer\'s interior.' },
  { id: 'q-lip-7', lesson: 'lipids', level: 4, type: 'mc', tags: ['nclex'], stem: 'A vial of propofol was opened 14 hours ago. The nurse should:', choices: ['Use it; it is a sterile drug', 'Discard it; lipid emulsions support bacterial growth', 'Refrigerate and use tomorrow', 'Dilute it with saline'], answer: 1, explain: 'Propofol is a lipid emulsion; discard open vials and tubing per guidelines (generally within 6 to 12 hours).' },
  { id: 'q-lip-8', lesson: 'lipids', level: 4, type: 'mc', tags: [], stem: 'Premature infants are at risk for respiratory distress syndrome because they lack:', choices: ['Hemoglobin', 'Surfactant, an amphipathic phospholipid mixture', 'Cholesterol', 'Glycogen'], answer: 1, explain: 'Surfactant lowers alveolar surface tension so alveoli stay open; it is produced late in gestation.' },
  { id: 'q-lip-9', lesson: 'lipids', level: 5, type: 'mc', tags: [], stem: 'Exposure of phosphatidylserine on the outer leaflet of a cell membrane signals:', choices: ['Normal resting state', 'Apoptosis ("eat me") and provides a procoagulant surface on activated platelets', 'Cell division', 'Insulin binding'], answer: 1, explain: 'PS is normally kept on the inner leaflet by flippases; scramblases expose it in apoptosis and platelet activation.' },
  { id: 'q-lip-10', lesson: 'lipids', level: 3, type: 'sata', tags: [], stem: 'Select all molecules that are amphipathic.', choices: ['Phospholipids', 'Soap', 'Bile salts', 'Triglycerides', 'Methane'], answer: [0, 1, 2], explain: 'Phospholipids, soaps and bile salts have polar and nonpolar regions. Triglycerides and methane are essentially nonpolar.' },
];

const glossary = [
  { term: 'Intermolecular force', say: 'in-ter-moh-LEK-yoo-ler', parts: 'inter- (between) + molecular', def: 'Attraction between separate particles.', lesson: 'forces' },
  { term: 'Hydrogen bond', say: 'HY-droh-jen BOND', parts: '', def: 'Attraction of H on N, O or F to a lone pair on N, O or F.', lesson: 'forces' },
  { term: 'London dispersion force', say: 'LUN-dun dis-PER-zhun', parts: 'Fritz London', def: 'Weak attraction from temporary dipoles.', lesson: 'forces' },
  { term: 'Vapor pressure', say: 'VAY-per PRESH-er', parts: '', def: 'Pressure of a liquid\'s vapor in equilibrium with the liquid.', lesson: 'forces' },
  { term: 'Hydrophilic', say: 'hy-droh-FIL-ik', parts: 'hydro- (water) + philos (loving)', def: 'Water-loving; polar or charged.', lesson: 'forces' },
  { term: 'Hydrophobic', say: 'hy-droh-FOH-bik', parts: 'hydro- (water) + phobos (fear)', def: 'Water-fearing; nonpolar.', lesson: 'forces' },
  { term: 'Kinetic molecular theory', say: 'kih-NET-ik', parts: 'kinesis (motion)', def: 'Model of gases as tiny, constantly moving particles.', lesson: 'forces' },
  { term: 'Boyle\'s law', say: 'BOILZ LAW', parts: 'Robert Boyle', def: 'Pressure and volume are inverse at constant temperature.', lesson: 'gases' },
  { term: 'Charles\'s law', say: 'SHARLZ LAW', parts: 'Jacques Charles', def: 'Volume and Kelvin temperature are direct at constant pressure.', lesson: 'gases' },
  { term: 'Partial pressure', say: 'PAR-shul PRESH-er', parts: '', def: 'Pressure one gas contributes to a mixture.', lesson: 'gases' },
  { term: 'Torr', say: 'TOR', parts: 'Evangelista Torricelli', def: 'Pressure unit equal to 1 mmHg; 760 torr = 1 atm.', lesson: 'gases' },
  { term: 'Triglyceride', say: 'try-GLIS-er-ide', parts: 'tri- (three) + glyceride', def: 'Glycerol with three fatty acids; fats and oils.', lesson: 'lipids' },
  { term: 'Amphipathic', say: 'am-fih-PATH-ik', parts: 'amphi- (both) + pathos (feeling)', def: 'Having both polar and nonpolar regions.', lesson: 'lipids' },
  { term: 'Phospholipid', say: 'fos-foh-LIP-id', parts: 'phospho- + lipid', def: 'Membrane lipid with polar phosphate head and two tails.', lesson: 'lipids' },
  { term: 'Fluid mosaic model', say: 'FLOO-id moh-ZAY-ik', parts: '', def: 'Membrane as a fluid lipid bilayer with embedded proteins.', lesson: 'lipids' },
];

const spicy = {
  'imf-types': 'London forces are like a crush that only works when you are really close. Hydrogen bonds are a committed relationship. Ionic attraction is a full-on marriage.',
  'gas-laws': 'Boyle\'s law is every crowded elevator: squeeze the space and everyone pushes harder on the walls.',
  'membranes': 'Phospholipids are introverts at a pool party: heads in the water to be polite, tails hiding from it with each other in the middle.',
};

export default {
  id: 'attraction',
  title: 'Intermolecular Forces, Gases and Lipids',
  intro: 'Why does water boil at 100 °C, how do you breathe, and why is butter solid while olive oil is liquid? This unit covers the attractive forces between molecules, kinetic molecular theory and the gas laws, and the lipids that build every cell membrane.',
  lessons: [forces, gases, lipids],
  questions,
  glossary,
  spicy,
};
