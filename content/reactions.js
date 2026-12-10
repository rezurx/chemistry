// Unit 5: Chemical Reactions (Frost & Deal ch. 5; her Exam 2).
// Emphasis from her instructor: diatomic elements, balancing equations, reaction types
// (combination, decomposition, single and double replacement, combustion), oxidation and reduction
// (OIL RIG with electrons, hydrogen and oxygen), organic and biological reactions (carboxylation,
// phosphorylation, condensation, hydrolysis, hydrogenation and trans fats, hydration with
// Markovnikov's rule), exergonic vs endergonic (ΔG), and factors that affect reaction rate.

const equations = {
  id: 'equations',
  title: 'Chemical equations and reaction types',
  summary: 'A chemical equation is a recipe. Atoms are rearranged, never created or destroyed, so equations must balance.',
  objectives: [
    'Read a chemical equation including states (s), (l), (g), (aq).',
    'Balance equations using coefficients, never by changing subscripts.',
    'Name the seven diatomic elements.',
    'Classify reactions as combination, decomposition, single replacement, double replacement or combustion.',
  ],
  sections: [
    {
      id: 'balancing',
      title: 'Writing and balancing equations',
      practice: ['balance'],
      levels: [
        `<p>A chemical reaction is like taking apart LEGO houses and building new ones with the same bricks. You can't make new bricks or lose any. So if you start with 4 red bricks, you end with 4 red bricks, just in a new shape.</p>
         <p>Balancing an equation means counting the bricks on both sides and making sure the numbers match.</p>`,
        `<p>In a <b>chemical equation</b>, <b>reactants</b> (starting materials) are on the left, <b>products</b> on the right, joined by an arrow. States: (s) solid, (l) liquid, (g) gas, (aq) dissolved in water.</p>
         <p>Because of the <b>law of conservation of mass</b>, every atom on the left must appear on the right. We balance by putting <b>coefficients</b> (big numbers) in front of formulas.</p>
         <p>Example: H<sub>2</sub> + O<sub>2</sub> → H<sub>2</sub>O is unbalanced (2 O on the left, 1 on the right). Balanced: <b>2</b>H<sub>2</sub> + O<sub>2</sub> → <b>2</b>H<sub>2</sub>O.</p>
         <p>Seven elements exist as <b>diatomic</b> molecules: H<sub>2</sub>, N<sub>2</sub>, O<sub>2</sub>, F<sub>2</sub>, Cl<sub>2</sub>, Br<sub>2</sub>, I<sub>2</sub>.</p>`,
        `<p><b>Balancing method</b>:</p>
         <ol><li>Write correct formulas (diatomics as X<sub>2</sub>). <b>Never change a subscript</b>; that changes the substance.</li>
         <li>Balance atoms that appear in only one reactant and one product first, usually metals, then nonmetals.</li>
         <li>Treat a polyatomic ion that stays intact as one unit (balance SO<sub>4</sub> as a block).</li>
         <li>Balance H and O last.</li>
         <li>Use the smallest whole-number coefficients. If you need a fraction (like 7/2 O<sub>2</sub>), multiply everything by 2.</li>
         <li>Check by counting every atom on both sides.</li></ol>
         <p>Worked example: C<sub>3</sub>H<sub>8</sub> + O<sub>2</sub> → CO<sub>2</sub> + H<sub>2</sub>O. C: 3 → put 3 on CO<sub>2</sub>. H: 8 → put 4 on H<sub>2</sub>O. O on the right: 3(2) + 4(1) = 10 → 5 O<sub>2</sub>. <b>C<sub>3</sub>H<sub>8</sub> + 5O<sub>2</sub> → 3CO<sub>2</sub> + 4H<sub>2</sub>O</b>.</p>
         <p>Coefficients mean <b>moles</b> as well as molecules, which sets up stoichiometry: 1 mol propane reacts with 5 mol O<sub>2</sub>.</p>`,
        `<ul><li>Balanced equations underlie dosing antidotes, oxygen use and gas production. For example, glucose oxidation C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub> → 6CO<sub>2</sub> + 6H<sub>2</sub>O explains why a high-carbohydrate diet raises CO<sub>2</sub> production, which matters for ventilator-dependent and COPD clients.</li>
         <li>Hydrogen peroxide wound cleaning: 2H<sub>2</sub>O<sub>2</sub> → 2H<sub>2</sub>O + O<sub>2</sub>, catalyzed by catalase in tissue (the fizz). It is no longer routine for wounds because it also damages healing cells.</li></ul>`,
        `<p>Balancing is linear algebra: each element gives one equation, and the coefficients form the null space of the element-by-species matrix. Reactions with a null space of dimension greater than one (for example some redox equations) have infinitely many independent balanced forms, and chemical information (mechanism, half-reactions) is needed to choose. Balanced equations state stoichiometry, not mechanism: the overall glucose oxidation equation hides dozens of enzymatic steps, and elementary steps rarely involve more than two colliding species.</p>`,
      ],
      remember: '"Have No Fear Of Ice Cold Beer": H2, N2, F2, O2, I2, Cl2, Br2. Change coefficients, never subscripts.',
    },
    {
      id: 'reaction-types',
      title: 'Classifying reactions',
      levels: [
        `<p>Reactions are like dance partners. Sometimes two join into one couple (combination). Sometimes a couple splits up (decomposition). Sometimes someone cuts in and steals a partner (single replacement), or two couples swap partners (double replacement).</p>`,
        `<table><tr><th>Type</th><th>Pattern</th><th>Example</th></tr>
         <tr><td>Combination (synthesis)</td><td>A + B → AB</td><td>2Na + Cl<sub>2</sub> → 2NaCl</td></tr>
         <tr><td>Decomposition</td><td>AB → A + B</td><td>2H<sub>2</sub>O<sub>2</sub> → 2H<sub>2</sub>O + O<sub>2</sub></td></tr>
         <tr><td>Single replacement</td><td>A + BC → AC + B</td><td>Zn + 2HCl → ZnCl<sub>2</sub> + H<sub>2</sub></td></tr>
         <tr><td>Double replacement</td><td>AB + CD → AD + CB</td><td>AgNO<sub>3</sub> + NaCl → AgCl + NaNO<sub>3</sub></td></tr>
         <tr><td>Combustion</td><td>fuel + O<sub>2</sub> → CO<sub>2</sub> + H<sub>2</sub>O</td><td>CH<sub>4</sub> + 2O<sub>2</sub> → CO<sub>2</sub> + 2H<sub>2</sub>O</td></tr></table>`,
        `<p><b>How to classify quickly</b>: count "things" on each side. 2 → 1 is combination; 1 → 2 or more is decomposition. An element plus a compound giving a new element is single replacement. Two ionic compounds trading ions is double replacement. A hydrocarbon (or C, H, O compound) burning in O<sub>2</sub> is combustion.</p>
         <p><b>Double replacement</b> reactions in water happen when a product leaves the solution as a <b>precipitate</b> (insoluble solid), a <b>gas</b>, or <b>water</b> (neutralization). AgCl is a precipitate; acid + base gives water.</p>
         <p><b>Single replacement</b> happens only if the free element is more reactive than the one it replaces (activity series). Zinc replaces hydrogen from acids; copper does not.</p>
         <p>Many reactions fit more than one category: combustion and most combination, decomposition and single replacement reactions are also <b>redox</b> reactions (next lesson).</p>`,
        `<ul><li>Insoluble precipitates matter in IV compatibility: calcium and phosphate can precipitate in parenteral nutrition, and calcium with ceftriaxone can form deadly precipitates in neonates. Always check IV compatibility charts before mixing drugs in a line.</li>
         <li>Antacids are double replacement (neutralization): Mg(OH)<sub>2</sub> + 2HCl → MgCl<sub>2</sub> + 2H<sub>2</sub>O. Calcium carbonate antacids also release CO<sub>2</sub> gas (belching).</li></ul>`,
        `<p>Precipitation is governed by the solubility product K<sub>sp</sub>: a solid forms when the ion product Q exceeds K<sub>sp</sub>. Calcium phosphate precipitation in TPN depends on pH (more HPO<sub>4</sub><sup>2−</sup> and PO<sub>4</sub><sup>3−</sup> at higher pH), temperature, amino acid concentration, and the calcium salt (gluconate is safer than chloride). Classification schemes are pedagogical; mechanistic chemistry instead groups reactions as polar (nucleophile-electrophile), radical, pericyclic and redox.</p>`,
      ],
      remember: 'Combination: 2 into 1. Decomposition: 1 into 2. Single: one cuts in. Double: two couples swap.',
    },
  ],
  flashcards: [
    { front: 'Reactants vs products', back: 'Reactants: left of the arrow. Products: right.' },
    { front: 'Law of conservation of mass', back: 'Atoms are not created or destroyed in a reaction; equations must balance.' },
    { front: 'Seven diatomic elements', back: 'H2, N2, O2, F2, Cl2, Br2, I2.' },
    { front: 'What can you change to balance an equation?', back: 'Only coefficients, never subscripts.' },
    { front: 'Combination reaction', back: 'A + B → AB.' },
    { front: 'Decomposition reaction', back: 'AB → A + B.' },
    { front: 'Single replacement', back: 'A + BC → AC + B.' },
    { front: 'Double replacement', back: 'AB + CD → AD + CB.' },
    { front: 'Combustion products of a hydrocarbon', back: 'CO2 and H2O.' },
    { front: '(aq) means', back: 'Dissolved in water (aqueous).' },
  ],
};

const redox = {
  id: 'redox',
  title: 'Oxidation and reduction',
  summary: 'Redox reactions move electrons. Oxidation is loss, reduction is gain, and they always happen together.',
  objectives: [
    'Define oxidation and reduction in terms of electrons, hydrogen and oxygen.',
    'Identify what is oxidized and reduced in a reaction.',
    'Recognize biological redox carriers (NAD+/NADH, FAD/FADH2).',
  ],
  sections: [
    {
      id: 'oil-rig',
      title: 'OIL RIG: electrons, hydrogen and oxygen',
      practice: ['redox'],
      levels: [
        `<p>Electrons are like hot potatoes passed from one atom to another. The atom that hands one away is "oxidized." The atom that catches it is "reduced." You can't throw a potato without someone catching it, so these always happen together.</p>`,
        `<p><b>OIL RIG</b>: <b>O</b>xidation <b>I</b>s <b>L</b>oss of electrons; <b>R</b>eduction <b>I</b>s <b>G</b>ain of electrons.</p>
         <p>Example: 2Na + Cl<sub>2</sub> → 2NaCl. Na loses an electron (Na → Na<sup>+</sup> + e<sup>−</sup>): oxidized. Cl gains an electron: reduced.</p>
         <p>Redox always comes in pairs: the electrons lost by one substance are gained by another.</p>`,
        `<p><b>Three ways to spot redox</b> (your instructor's list):</p>
         <table><tr><th></th><th>Oxidation</th><th>Reduction</th></tr>
         <tr><td>Electrons</td><td>loses e<sup>−</sup></td><td>gains e<sup>−</sup></td></tr>
         <tr><td>Hydrogen</td><td>loses H</td><td>gains H</td></tr>
         <tr><td>Oxygen</td><td>gains O</td><td>loses O</td></tr></table>
         <p>The H and O rules are especially useful for organic and biological molecules, where electrons are shared rather than fully transferred. Ethanol → acetaldehyde loses 2 H: oxidation. An alkene + H<sub>2</sub> → alkane gains H: reduction.</p>
         <p><b>Agents</b>: the substance that is <b>reduced</b> is the <b>oxidizing agent</b> (it causes oxidation); the substance that is <b>oxidized</b> is the <b>reducing agent</b>. In 2Mg + O<sub>2</sub> → 2MgO, Mg is oxidized (reducing agent) and O<sub>2</sub> is reduced (oxidizing agent).</p>
         <p><b>Oxidation numbers</b> make it rigorous: an element's oxidation number goes <b>up</b> when oxidized and <b>down</b> when reduced. Free elements are 0; simple ions equal their charge; O is usually −2 and H +1.</p>
         <p><b>Biological carriers</b>: NAD<sup>+</sup> + 2H → NADH + H<sup>+</sup> and FAD + 2H → FADH<sub>2</sub> are reductions. These carriers pick up hydrogen (and electrons) from food molecules and deliver them to the electron transport chain.</p>`,
        `<ul><li><b>Antioxidants</b> (vitamin C, vitamin E, glutathione) are reducing agents: they are oxidized in place of cell membranes, proteins and DNA.</li>
         <li><b>Antiseptics</b> such as hydrogen peroxide, povidone-iodine and bleach (hypochlorite) are oxidizing agents that destroy microbes.</li>
         <li><b>Methemoglobinemia</b>: certain drugs (benzocaine sprays, dapsone, nitrates) oxidize hemoglobin iron from Fe<sup>2+</sup> to Fe<sup>3+</sup>, which cannot carry O<sub>2</sub>. Blood looks chocolate brown and pulse oximetry reads about 85%. Treated with methylene blue, which helps reduce it back.</li>
         <li>Breathalyzers and glucose meters work by redox: glucose oxidase oxidizes glucose and the electrons are measured as current.</li></ul>`,
        `<p>Standard reduction potentials (E°) quantify the tendency to gain electrons; ΔG° = −nFΔE°. The biological electron transport chain runs from NADH (E°' about −0.32 V) to O<sub>2</sub>/H<sub>2</sub>O (+0.82 V), a span of 1.14 V that releases about 220 kJ per pair of electrons, captured as a proton-motive force. Reactive oxygen species arise from one-electron reductions of O<sub>2</sub> (superoxide, then H<sub>2</sub>O<sub>2</sub>, then hydroxyl radical via Fenton chemistry with Fe<sup>2+</sup>); superoxide dismutase, catalase and glutathione peroxidase form the enzymatic defense.</p>`,
      ],
      remember: 'OIL RIG. Oxidized = loses e−, loses H, gains O. Reduced = gains e−, gains H, loses O.',
    },
  ],
  flashcards: [
    { front: 'OIL RIG', back: 'Oxidation Is Loss (of e−); Reduction Is Gain.' },
    { front: 'Oxidation in terms of H and O', back: 'Loss of H or gain of O.' },
    { front: 'Reduction in terms of H and O', back: 'Gain of H or loss of O.' },
    { front: 'Oxidizing agent', back: 'The substance that is reduced (it takes electrons).' },
    { front: 'Reducing agent', back: 'The substance that is oxidized (it gives electrons).' },
    { front: 'NAD+ → NADH', back: 'Reduction: NAD+ gains hydrogen and electrons.' },
    { front: 'Antioxidant', back: 'A reducing agent that is oxidized to protect cell molecules.' },
  ],
};

const bio = {
  id: 'bio-reactions',
  title: 'Organic and biological reactions',
  summary: 'A handful of reaction types build and break nearly every molecule in the body.',
  objectives: [
    'Describe condensation (dehydration) and hydrolysis reactions.',
    'Describe hydrogenation, hydration (with Markovnikov\'s rule), carboxylation and phosphorylation.',
    'Explain how partial hydrogenation creates trans fats.',
  ],
  sections: [
    {
      id: 'condensation-hydrolysis',
      title: 'Condensation and hydrolysis',
      levels: [
        `<p>Building big molecules is like snapping train cars together. Every time two cars snap together, a little drop of water pops out. That's condensation.</p>
         <p>Breaking them apart needs that water back: a drop of water goes in, and the cars come apart. That's hydrolysis, which means "water splitting."</p>`,
        `<ul><li><b>Condensation (dehydration synthesis)</b>: two molecules join and a small molecule, usually <b>water</b>, is released. Builds sugars into starch, amino acids into proteins, fatty acids + glycerol into fats.</li>
         <li><b>Hydrolysis</b>: water is <b>added</b> to break a bond. Digestion is hydrolysis.</li></ul>
         <p>They are opposites: condensation builds (anabolism), hydrolysis breaks down (catabolism).</p>`,
        `<p><b>What joins in each case</b>:</p>
         <ul><li>Carboxylic acid + alcohol → <b>ester</b> + H<sub>2</sub>O (esterification; fats are triesters of glycerol).</li>
         <li>Carboxylic acid + amine → <b>amide</b> + H<sub>2</sub>O (the peptide bond between amino acids).</li>
         <li>Alcohol + alcohol → <b>ether</b> + H<sub>2</sub>O (glycosidic bonds between sugars are this type).</li>
         <li>Phosphate + alcohol → <b>phosphate ester</b> + H<sub>2</sub>O (DNA backbone).</li></ul>
         <p><b>Hydrolysis</b> reverses each one. Ester hydrolysis gives acid + alcohol; amide hydrolysis gives acid + amine. In base, ester hydrolysis gives the carboxylate salt: <b>saponification</b>, how soap is made from fat.</p>
         <p>In the body, enzymes catalyze both directions: lipases hydrolyze fats, proteases hydrolyze proteins, amylase hydrolyzes starch.</p>`,
        `<ul><li>Pancreatic enzyme replacement (pancrelipase) for cystic fibrosis supplies lipase, protease and amylase so clients can hydrolyze food; give it with meals and snacks.</li>
         <li>Lactose intolerance is inability to hydrolyze lactose (missing lactase); bacteria ferment it instead, causing gas and diarrhea.</li>
         <li>Aspirin (an ester) slowly hydrolyzes to salicylic acid and acetic acid; old tablets that smell like vinegar should be discarded.</li></ul>`,
        `<p>Hydrolysis of peptide, glycosidic and phosphoester bonds is thermodynamically favorable in water but kinetically very slow: the uncatalyzed half-life of a peptide bond at pH 7 and 25 °C is estimated at hundreds of years, and of a phosphodiester bond in DNA, millions of years. Enzymes achieve rate enhancements up to 10<sup>17</sup>-fold. Biosynthesis cannot run condensation directly against the water concentration (55 M), so cells first activate monomers (aminoacyl-tRNA, UDP-glucose, acyl-CoA) using ATP, making each "condensation" an exergonic group transfer.</p>`,
      ],
      remember: 'CONDENSATION = water OUT, build up. HYDROLYSIS = water IN, break apart.',
    },
    {
      id: 'addition-transfer',
      title: 'Hydrogenation, hydration, carboxylation and phosphorylation',
      levels: [
        `<p>A double bond is like an open hand ready to grab something. In hydrogenation it grabs hydrogen. In hydration it grabs water. Some body reactions also stick on a CO<sub>2</sub> or a phosphate "tag," like adding a sticker to mark a package.</p>`,
        `<ul><li><b>Hydrogenation</b>: H<sub>2</sub> adds across a C=C (with a metal catalyst), making it a single bond. Alkene → alkane. Liquid oils become solid fats (margarine).</li>
         <li><b>Hydration</b>: H<sub>2</sub>O adds across a C=C to make an <b>alcohol</b>.</li>
         <li><b>Carboxylation</b>: a CO<sub>2</sub> is added as a -COOH group.</li>
         <li><b>Phosphorylation</b>: a phosphate group is added, usually from ATP.</li></ul>`,
        `<p><b>Hydrogenation and trans fats</b>: full hydrogenation turns all C=C into C-C (saturated). <b>Partial</b> hydrogenation leaves some double bonds, and the catalyst flips some from cis to <b>trans</b>, producing trans fats.</p>
         <p><b>Hydration and Markovnikov's rule</b>: when water adds to an unsymmetrical alkene, the <b>H goes to the double-bond carbon that already has more H</b>, and the <b>OH goes to the carbon with fewer H</b>. Propene + H<sub>2</sub>O → <b>2-propanol</b> (not 1-propanol). ("The rich get richer.") In the body, fumarase hydrates fumarate to malate in the citric acid cycle.</p>
         <p><b>Dehydration</b> of an alcohol (losing H<sub>2</sub>O to form an alkene) is the reverse of hydration.</p>
         <p><b>Carboxylation</b>: pyruvate + CO<sub>2</sub> → oxaloacetate (uses the vitamin biotin). Vitamin K drives the carboxylation of clotting factors.</p>
         <p><b>Phosphorylation</b>: glucose + ATP → glucose-6-phosphate + ADP, the first step of glycolysis. Adding phosphate traps glucose in the cell and "activates" it. Kinases add phosphates; phosphatases remove them, and this on/off switching controls many enzymes.</p>`,
        `<ul><li><b>Warfarin</b> blocks vitamin K recycling, so clotting factors II, VII, IX and X are not carboxylated and cannot bind calcium. Teach consistent vitamin K intake (leafy greens); antidote is vitamin K. Monitor INR.</li>
         <li>Many cancer drugs (imatinib and other "-tinib" drugs) block kinases, stopping phosphorylation signals that drive cell growth.</li>
         <li>Biotin deficiency is rare but can follow long-term raw egg white intake (avidin binds biotin).</li></ul>`,
        `<p>Acid-catalyzed alkene hydration proceeds by protonation to the more stable (more substituted) carbocation, which explains Markovnikov regioselectivity in terms of hyperconjugation and inductive stabilization; anti-Markovnikov hydration is achieved by hydroboration-oxidation. Vitamin K-dependent γ-glutamyl carboxylase uses the reduced hydroquinone of vitamin K and O<sub>2</sub> to generate a strong base that deprotonates glutamate's γ-carbon; vitamin K epoxide reductase (VKORC1), the warfarin target, regenerates the cofactor, and VKORC1 and CYP2C9 polymorphisms guide genotype-based warfarin dosing.</p>`,
      ],
      remember: 'Markovnikov: "the rich get richer" (H goes where there is already more H).',
    },
  ],
  flashcards: [
    { front: 'Condensation reaction', back: 'Two molecules join and release water. Builds polymers.' },
    { front: 'Hydrolysis', back: 'Water added to break a bond. Digestion.' },
    { front: 'Hydrogenation', back: 'H2 added across C=C; alkene → alkane; oil → solid fat.' },
    { front: 'How trans fats form', back: 'Partial hydrogenation flips some cis C=C bonds to trans.' },
    { front: 'Hydration of an alkene', back: 'H2O added across C=C to make an alcohol.' },
    { front: 'Markovnikov\'s rule', back: 'H adds to the C=C carbon with more H; OH to the one with fewer.' },
    { front: 'Carboxylation', back: 'Adding CO2 as a -COOH group (vitamin K, biotin).' },
    { front: 'Phosphorylation', back: 'Adding a phosphate group, usually from ATP (kinases).' },
    { front: 'Saponification', back: 'Base hydrolysis of an ester (fat) to make soap.' },
  ],
};

const energy = {
  id: 'energy',
  title: 'Energy and reaction rates',
  summary: 'Some reactions release energy and some absorb it. Activation energy, temperature, concentration and catalysts decide how fast they go.',
  objectives: [
    'Distinguish exergonic and endergonic (and exothermic and endothermic) reactions.',
    'Interpret an energy diagram, including activation energy.',
    'Explain how temperature, concentration, surface area and catalysts affect rate.',
  ],
  sections: [
    {
      id: 'energy-diagrams',
      title: 'Exergonic and endergonic reactions',
      figure: 'energy',
      levels: [
        `<p>Some reactions are like a ball rolling downhill: they give off energy and happen on their own once they get started, like a campfire. Others are like pushing a ball uphill: they need energy put in, like charging your phone.</p>
         <p>Even a downhill ball sometimes needs a little nudge to get over a bump first. That bump is the activation energy.</p>`,
        `<ul><li><b>Exergonic</b> (and exothermic): products have <b>less</b> energy than reactants; energy is <b>released</b>. ΔG is <b>negative</b>. Example: burning glucose.</li>
         <li><b>Endergonic</b> (and endothermic): products have <b>more</b> energy; energy is <b>absorbed</b>. ΔG is <b>positive</b>. Example: photosynthesis, building proteins.</li></ul>
         <p><b>Activation energy (E<sub>a</sub>)</b> is the energy needed to start a reaction, the "hill" on the energy diagram.</p>`,
        `<p><b>Reading an energy diagram</b>: y-axis = energy, x-axis = reaction progress. Reactants on the left, products on the right, transition state at the top of the hump.</p>
         <ul><li><b>ΔG (or ΔH)</b> = energy of products − energy of reactants. Negative = downhill (exergonic). Positive = uphill (endergonic).</li>
         <li><b>E<sub>a</sub></b> = top of hump − reactants. A bigger hump = slower reaction.</li>
         <li>A <b>catalyst</b> lowers E<sub>a</sub> but does not change ΔG; it speeds the reaction without being used up.</li></ul>
         <p><b>Terms</b>: ΔH (enthalpy) is heat: exothermic releases heat (ΔH negative), endothermic absorbs heat. ΔG (free energy) decides whether a reaction is <b>spontaneous</b> (favorable): ΔG negative = spontaneous. Spontaneous does not mean fast: diamond turning to graphite is spontaneous but takes eons.</p>
         <p><b>Coupling</b>: the body drives endergonic reactions by pairing them with exergonic ones, mainly ATP hydrolysis (ΔG about −7.3 kcal/mol).</p>`,
        `<ul><li>Instant cold packs are endothermic (ammonium nitrate dissolving absorbs heat); instant hot packs are exothermic. Never put either directly on skin; wrap and time applications.</li>
         <li>Fever raises reaction rates: each 1 °C rise increases metabolic rate and O<sub>2</sub> demand by roughly 10%, which matters for clients with heart or lung disease.</li>
         <li>Therapeutic hypothermia after cardiac arrest slows brain metabolism to protect neurons.</li></ul>`,
        `<p>ΔG = ΔH − TΔS, and ΔG = ΔG° + RT ln Q, so cellular ΔG depends on concentrations, not just ΔG°. Several glycolytic steps have positive ΔG°' but near-zero actual ΔG in cells; the three far-from-equilibrium steps (hexokinase, PFK-1, pyruvate kinase) are the control points. Transition state theory gives k = (k<sub>B</sub>T/h)e<sup>−ΔG‡/RT</sup>; enzymes lower ΔG‡ by preferential transition-state binding, electrostatic preorganization and, in some cases, hydrogen tunneling.</p>`,
      ],
      remember: 'EXergonic = energy EXits (downhill, ΔG negative). ENdergonic = energy ENters (uphill, ΔG positive).',
    },
    {
      id: 'rates',
      title: 'What changes reaction rate',
      levels: [
        `<p>Molecules have to bump into each other hard enough to react. Crowd more of them in a room, make them run faster (heat), or give them a helper (a catalyst), and they react faster.</p>`,
        `<p>Reactions happen when particles <b>collide</b> with enough energy and the right orientation. Rate increases with:</p>
         <ul><li><b>Higher temperature</b>: particles move faster and more collisions have enough energy.</li>
         <li><b>Higher concentration</b>: more particles, more collisions.</li>
         <li><b>More surface area</b>: smaller pieces react faster (powdered vs a lump).</li>
         <li><b>A catalyst</b>: lowers activation energy. Enzymes are biological catalysts.</li></ul>`,
        `<p><b>Collision theory</b>: rate depends on (1) collision frequency, (2) the fraction of collisions with energy ≥ E<sub>a</sub>, and (3) correct orientation. Temperature affects both frequency and especially the energy fraction; a common rule of thumb is that rate roughly doubles for every 10 °C rise.</p>
         <p><b>Catalysts</b> provide a different pathway with lower E<sub>a</sub>. They are not consumed and do not change the products, ΔG or the equilibrium position; they only help the reaction reach equilibrium faster.</p>
         <p>Reaction rate is measured as change in concentration per time (for example, mol/L per second).</p>`,
        `<ul><li>Drugs are stored cool and away from heat and light to slow decomposition; insulin is refrigerated until opened, and reconstituted antibiotics have short expiration times.</li>
         <li>Chewable or liquid forms have more surface area and act faster than whole tablets; that is why aspirin is chewed during a suspected heart attack.</li>
         <li>Enzyme activity falls with hypothermia and fails at high fevers (above about 41 °C proteins begin to denature).</li></ul>`,
        `<p>The Arrhenius equation k = Ae<sup>−Ea/RT</sup> quantifies temperature dependence; Q<sub>10</sub> = 2 corresponds to E<sub>a</sub> of about 50 kJ/mol near body temperature. Rate laws must be determined experimentally; for an elementary step the order equals the molecularity. Drug degradation often follows first-order kinetics, and accelerated stability testing (ICH guidelines, 40 °C/75% RH) extrapolates shelf life with Arrhenius assumptions, which can fail when degradation mechanisms change with temperature.</p>`,
      ],
      remember: 'Rate goes up with heat, crowding, chopping and catalysts.',
    },
  ],
  flashcards: [
    { front: 'Exergonic', back: 'Releases energy; ΔG negative; spontaneous (downhill).' },
    { front: 'Endergonic', back: 'Absorbs energy; ΔG positive; not spontaneous (uphill).' },
    { front: 'Activation energy', back: 'Energy needed to start a reaction (the hump).' },
    { front: 'Effect of a catalyst', back: 'Lowers activation energy; does not change ΔG or get used up.' },
    { front: 'Four factors that speed a reaction', back: 'Higher temperature, higher concentration, more surface area, catalyst.' },
    { front: 'Exothermic vs endothermic', back: 'Exothermic releases heat (ΔH negative); endothermic absorbs heat.' },
    { front: 'Energy coupling', back: 'Driving an endergonic reaction with an exergonic one (often ATP hydrolysis).' },
  ],
};

const questions = [
  { id: 'q-eq-1', lesson: 'equations', level: 1, type: 'mc', tags: [], stem: 'In a chemical reaction, atoms are:', choices: ['Created', 'Destroyed', 'Rearranged', 'Turned into different elements'], answer: 2, explain: 'Atoms are rearranged into new substances; none are created or destroyed (outside nuclear reactions).' },
  { id: 'q-eq-2', lesson: 'equations', level: 2, type: 'mc', tags: ['teas'], stem: 'Which of these is a diatomic element?', choices: ['Ne', 'Cl2', 'Na', 'He'], answer: 1, explain: 'Chlorine exists as Cl2. Noble gases and metals are not diatomic.' },
  { id: 'q-eq-3', lesson: 'equations', level: 2, type: 'mc', tags: ['teas'], stem: 'Balance: __ H2 + __ O2 → __ H2O', choices: ['1, 1, 1', '2, 1, 2', '1, 2, 2', '2, 2, 2'], answer: 1, explain: '2H2 + O2 → 2H2O gives 4 H and 2 O on each side.' },
  { id: 'q-eq-4', lesson: 'equations', level: 3, type: 'mc', tags: [], stem: 'Balance: C3H8 + __ O2 → 3CO2 + 4H2O. The coefficient for O2 is:', choices: ['3', '4', '5', '10'], answer: 2, explain: 'Right side O: 3(2) + 4(1) = 10 atoms, so 5 O2.' },
  { id: 'q-eq-5', lesson: 'equations', level: 3, type: 'mc', tags: [], stem: 'Zn + 2HCl → ZnCl2 + H2 is which reaction type?', choices: ['Combination', 'Decomposition', 'Single replacement', 'Double replacement'], answer: 2, explain: 'An element (Zn) replaces another element (H) in a compound.' },
  { id: 'q-eq-6', lesson: 'equations', level: 3, type: 'mc', tags: [], stem: 'AgNO3(aq) + NaCl(aq) → AgCl(s) + NaNO3(aq) is a:', choices: ['Double replacement (precipitation)', 'Combustion', 'Decomposition', 'Combination'], answer: 0, explain: 'Two ionic compounds swap partners; insoluble AgCl precipitates.' },
  { id: 'q-eq-7', lesson: 'equations', level: 3, type: 'mc', tags: [], stem: 'Why can\'t you balance H2 + O2 → H2O by writing H2O2?', choices: ['H2O2 is not a real compound', 'Changing a subscript changes the substance', 'Oxygen is not diatomic', 'Coefficients cannot be larger than 1'], answer: 1, explain: 'H2O2 is hydrogen peroxide, a different substance. Only coefficients may change.' },
  { id: 'q-eq-8', lesson: 'equations', level: 4, type: 'mc', tags: ['nclex'], stem: 'A nurse plans to add calcium gluconate to a line already running ceftriaxone in a newborn. The best action is to:', choices: ['Mix them; both are water-soluble', 'Check compatibility; calcium and ceftriaxone can form a dangerous precipitate', 'Add sodium bicarbonate to dissolve the mix', 'Shake the bag well'], answer: 1, explain: 'Calcium-ceftriaxone precipitates have caused fatal lung and kidney deposits in neonates. Never co-administer in neonates; always check IV compatibility.' },
  { id: 'q-eq-9', lesson: 'equations', level: 5, type: 'mc', tags: [], stem: 'Mathematically, a set of balancing coefficients for a reaction is:', choices: ['Any set of prime numbers', 'A vector in the null space of the element-by-species composition matrix', 'Always unique for every reaction', 'Determined by the reaction mechanism alone'], answer: 1, explain: 'Each element gives a linear equation; solutions form the null space. If its dimension exceeds 1, chemical information is needed to pick a meaningful equation.' },
  { id: 'q-eq-10', lesson: 'equations', level: 2, type: 'mc', tags: [], stem: 'CH4 + 2O2 → CO2 + 2H2O is a:', choices: ['Combustion reaction', 'Decomposition reaction', 'Single replacement', 'Neutralization'], answer: 0, explain: 'A hydrocarbon burns in oxygen to give CO2 and water.' },
  { id: 'q-rx-1', lesson: 'redox', level: 1, type: 'mc', tags: [], stem: 'In a redox reaction, what gets passed from one atom to another?', choices: ['Protons', 'Electrons', 'Neutrons', 'Nuclei'], answer: 1, explain: 'Redox reactions transfer electrons.' },
  { id: 'q-rx-2', lesson: 'redox', level: 2, type: 'mc', tags: ['teas'], stem: 'Oxidation is the:', choices: ['Gain of electrons', 'Loss of electrons', 'Gain of protons', 'Loss of neutrons'], answer: 1, explain: 'OIL RIG: Oxidation Is Loss of electrons.' },
  { id: 'q-rx-3', lesson: 'redox', level: 3, type: 'mc', tags: [], stem: 'In 2Mg + O2 → 2MgO, which substance is reduced?', choices: ['Mg', 'O2', 'MgO', 'Nothing is reduced'], answer: 1, explain: 'O gains electrons (becomes O2−), so O2 is reduced. Mg loses electrons and is oxidized.' },
  { id: 'q-rx-4', lesson: 'redox', level: 3, type: 'mc', tags: [], stem: 'When ethanol (CH3CH2OH) is converted to acetaldehyde (CH3CHO), ethanol is:', choices: ['Reduced, because it gains H', 'Oxidized, because it loses H', 'Hydrolyzed', 'Unchanged'], answer: 1, explain: 'Ethanol loses two hydrogens. Loss of H = oxidation.' },
  { id: 'q-rx-5', lesson: 'redox', level: 3, type: 'mc', tags: [], stem: 'NAD+ + 2H → NADH + H+. NAD+ is:', choices: ['Oxidized', 'Reduced', 'Hydrolyzed', 'Phosphorylated'], answer: 1, explain: 'NAD+ gains hydrogen (and electrons), so it is reduced.' },
  { id: 'q-rx-6', lesson: 'redox', level: 3, type: 'mc', tags: [], stem: 'The reducing agent in a reaction is the substance that:', choices: ['Is reduced', 'Is oxidized', 'Is a catalyst', 'Gains oxygen and electrons'], answer: 1, explain: 'A reducing agent donates electrons to something else, so it is itself oxidized.' },
  { id: 'q-rx-7', lesson: 'redox', level: 4, type: 'mc', tags: ['nclex'], stem: 'After benzocaine throat spray, a client has cyanosis, SpO2 of 85% unchanged by oxygen, and chocolate-brown blood. The nurse suspects:', choices: ['Carbon monoxide poisoning', 'Methemoglobinemia (iron oxidized to Fe3+)', 'Hypercalcemia', 'Hypoglycemia'], answer: 1, explain: 'Oxidizing drugs convert hemoglobin Fe2+ to Fe3+ (methemoglobin), which cannot carry O2. Treatment is methylene blue.' },
  { id: 'q-rx-8', lesson: 'redox', level: 5, type: 'mc', tags: [], stem: 'With ΔE°\' of about 1.14 V between NADH and O2, the free energy released per 2 electrons is about (F = 96.5 kJ/V·mol):', choices: ['-22 kJ/mol', '-110 kJ/mol', '-220 kJ/mol', '-440 kJ/mol'], answer: 2, explain: 'ΔG°\' = −nFΔE°\' = −2 × 96.5 × 1.14 ≈ −220 kJ/mol.' },
  { id: 'q-rx-9', lesson: 'redox', level: 4, type: 'mc', tags: [], stem: 'Vitamin C protects cells as an antioxidant because it:', choices: ['Is easily oxidized, sparing cell molecules', 'Is an oxidizing agent', 'Adds oxygen to DNA', 'Is a strong acid'], answer: 0, explain: 'Antioxidants are reducing agents: they give up electrons to free radicals and are oxidized themselves.' },
  { id: 'q-br-1', lesson: 'bio-reactions', level: 1, type: 'mc', tags: [], stem: 'When your body digests food, it mostly uses water to break big molecules apart. This is called:', choices: ['Hydrolysis', 'Combustion', 'Freezing', 'Condensation'], answer: 0, explain: 'Hydro (water) + lysis (splitting): hydrolysis.' },
  { id: 'q-br-2', lesson: 'bio-reactions', level: 2, type: 'mc', tags: ['teas'], stem: 'Joining two amino acids releases a water molecule. This is a:', choices: ['Hydrolysis reaction', 'Condensation (dehydration) reaction', 'Redox reaction only', 'Combustion reaction'], answer: 1, explain: 'Condensation joins molecules and releases water.' },
  { id: 'q-br-3', lesson: 'bio-reactions', level: 3, type: 'mc', tags: [], stem: 'Adding H2O to propene (CH2=CHCH3) mainly gives:', choices: ['1-propanol', '2-propanol', 'Propane', 'Propanal'], answer: 1, explain: 'Markovnikov\'s rule: H goes to CH2 (more H), OH to the middle carbon, giving 2-propanol.' },
  { id: 'q-br-4', lesson: 'bio-reactions', level: 3, type: 'mc', tags: [], stem: 'Trans fats are formed during:', choices: ['Complete hydrogenation', 'Partial hydrogenation', 'Hydrolysis', 'Saponification'], answer: 1, explain: 'Partial hydrogenation leaves some C=C bonds and isomerizes some from cis to trans.' },
  { id: 'q-br-5', lesson: 'bio-reactions', level: 3, type: 'mc', tags: [], stem: 'Glucose + ATP → glucose-6-phosphate + ADP is an example of:', choices: ['Carboxylation', 'Phosphorylation', 'Hydration', 'Hydrogenation'], answer: 1, explain: 'A phosphate group is transferred from ATP to glucose.' },
  { id: 'q-br-6', lesson: 'bio-reactions', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client on warfarin asks why they must keep vitamin K intake consistent. The best answer:', choices: ['"Vitamin K speeds warfarin absorption."', '"Vitamin K is needed to activate clotting factors; changes in intake change your INR."', '"Vitamin K causes bleeding."', '"Vitamin K is a blood thinner too."'], answer: 1, explain: 'Vitamin K drives carboxylation of clotting factors II, VII, IX and X. Warfarin blocks vitamin K recycling, so big swings in intake change warfarin\'s effect.' },
  { id: 'q-br-7', lesson: 'bio-reactions', level: 5, type: 'mc', tags: [], stem: 'Why must cells "activate" amino acids (as aminoacyl-tRNAs) before making peptide bonds?', choices: ['Peptide bonds cannot form in water at all', 'Direct condensation is thermodynamically unfavorable in water, so ATP-driven activation makes the transfer exergonic', 'tRNA is a catalyst only for hydrolysis', 'Amino acids are not nucleophiles'], answer: 1, explain: 'With water at 55 M, hydrolysis is favored. Coupling to ATP hydrolysis creates a high-energy ester, so peptide bond formation becomes favorable.' },
  { id: 'q-br-8', lesson: 'bio-reactions', level: 3, type: 'sata', tags: [], stem: 'Select all reactions that are hydrolysis.', choices: ['Lactose + water → glucose + galactose', 'Two glucose → maltose + water', 'Protein + water → amino acids', 'Fat + water → fatty acids + glycerol', 'Alkene + H2 → alkane'], answer: [0, 2, 3], explain: 'Hydrolysis uses water to break bonds. Forming maltose is condensation; adding H2 is hydrogenation.' },
  { id: 'q-en-1', lesson: 'energy', level: 1, type: 'mc', tags: [], stem: 'A campfire gives off heat and light. Its reaction:', choices: ['Releases energy', 'Absorbs energy', 'Uses no energy', 'Makes energy from nothing'], answer: 0, explain: 'Burning releases stored chemical energy (exergonic, exothermic).' },
  { id: 'q-en-2', lesson: 'energy', level: 2, type: 'mc', tags: ['teas'], stem: 'A catalyst speeds up a reaction by:', choices: ['Raising the temperature', 'Lowering the activation energy', 'Changing the products', 'Being used up'], answer: 1, explain: 'Catalysts provide a lower-energy pathway and are not consumed.' },
  { id: 'q-en-3', lesson: 'energy', level: 3, type: 'mc', tags: [], stem: 'An endergonic reaction has:', choices: ['ΔG negative and releases energy', 'ΔG positive and requires energy input', 'No activation energy', 'Products lower in energy than reactants'], answer: 1, explain: 'Endergonic = energy in; products are higher in energy, ΔG > 0.' },
  { id: 'q-en-4', lesson: 'energy', level: 3, type: 'mc', tags: [], stem: 'Which change does NOT increase the rate of a reaction?', choices: ['Raising temperature', 'Adding a catalyst', 'Grinding a solid into powder', 'Lowering reactant concentration'], answer: 3, explain: 'Lower concentration means fewer collisions and a slower reaction.' },
  { id: 'q-en-5', lesson: 'energy', level: 3, type: 'mc', tags: [], stem: 'On an energy diagram, the activation energy is the difference between:', choices: ['Products and reactants', 'The top of the hump and the reactants', 'The top of the hump and the products', 'Zero and the products'], answer: 1, explain: 'Ea is measured from the reactants up to the transition state.' },
  { id: 'q-en-6', lesson: 'energy', level: 3, type: 'mc', tags: [], stem: 'A catalyst changes which of the following?', choices: ['ΔG of the reaction', 'The products formed', 'The activation energy', 'The equilibrium position'], answer: 2, explain: 'Only the pathway (activation energy) changes, so equilibrium is reached faster.' },
  { id: 'q-en-7', lesson: 'energy', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client with COPD has a temperature of 39.5 °C. Why is the fever a concern?', choices: ['Fever slows metabolism', 'Fever increases metabolic rate and O2 demand', 'Fever lowers CO2 production', 'Fever has no effect on reactions'], answer: 1, explain: 'Higher temperature speeds reactions; O2 use and CO2 production rise about 10% per °C, stressing limited lungs.' },
  { id: 'q-en-8', lesson: 'energy', level: 4, type: 'mc', tags: [], stem: 'Why is aspirin chewed instead of swallowed whole during a suspected heart attack?', choices: ['Chewing increases surface area so it dissolves and absorbs faster', 'Chewing changes it into a different drug', 'Chewing lowers its dose', 'Chewing makes it endothermic'], answer: 0, explain: 'More surface area speeds dissolution and absorption, so platelets are inhibited sooner.' },
  { id: 'q-en-9', lesson: 'energy', level: 5, type: 'mc', tags: [], stem: 'A reaction with positive ΔG°\' can proceed in a cell because:', choices: ['Enzymes change ΔG°\'', 'Actual ΔG = ΔG°\' + RT ln Q can be negative when product concentrations are kept low', 'Catalysts reverse the sign of ΔG', 'Cells operate at standard conditions'], answer: 1, explain: 'Removing products or supplying reactants lowers Q, making ΔG negative, or the reaction is coupled to ATP hydrolysis.' },
  { id: 'q-en-10', lesson: 'energy', level: 2, type: 'mc', tags: [], stem: 'An instant cold pack gets cold when activated. The process is:', choices: ['Exothermic', 'Endothermic', 'A combustion', 'A redox reaction only'], answer: 1, explain: 'It absorbs heat from the surroundings, so it is endothermic.' },
];

const glossary = [
  { term: 'Reactant', say: 'ree-AK-tunt', parts: 're- (back) + agere (to act)', def: 'Starting substance in a reaction.', lesson: 'equations' },
  { term: 'Coefficient', say: 'koh-uh-FISH-unt', parts: 'co- (together) + efficere (to bring about)', def: 'Number in front of a formula used to balance an equation.', lesson: 'equations' },
  { term: 'Diatomic', say: 'dy-uh-TOM-ik', parts: 'di- (two) + atomic', def: 'Made of two atoms bonded together, like O2.', lesson: 'equations' },
  { term: 'Precipitate', say: 'prih-SIP-ih-tut', parts: 'praecipitare (throw down)', def: 'Insoluble solid formed from a solution.', lesson: 'equations' },
  { term: 'Oxidation', say: 'ok-sih-DAY-shun', parts: 'oxygen + -ation', def: 'Loss of electrons (or H; gain of O).', lesson: 'redox' },
  { term: 'Reduction', say: 'rih-DUK-shun', parts: 'reducere (lead back)', def: 'Gain of electrons (or H; loss of O).', lesson: 'redox' },
  { term: 'Antioxidant', say: 'an-tee-OK-sih-dunt', parts: 'anti- (against) + oxidant', def: 'Substance that is oxidized in place of cell molecules.', lesson: 'redox' },
  { term: 'Hydrolysis', say: 'hy-DROL-ih-sis', parts: 'hydro- (water) + lysis (splitting)', def: 'Breaking a bond by adding water.', lesson: 'bio-reactions' },
  { term: 'Condensation', say: 'kon-den-SAY-shun', parts: 'condensare (make dense)', def: 'Joining molecules with release of water.', lesson: 'bio-reactions' },
  { term: 'Markovnikov\'s rule', say: 'mar-KOV-nih-kof', parts: 'Vladimir Markovnikov', def: 'In additions to C=C, H goes to the carbon that already has more H.', lesson: 'bio-reactions' },
  { term: 'Phosphorylation', say: 'fos-for-ih-LAY-shun', parts: 'phosphoryl + -ation', def: 'Adding a phosphate group.', lesson: 'bio-reactions' },
  { term: 'Exergonic', say: 'ek-ser-GON-ik', parts: 'exo- (out) + ergon (work)', def: 'Releases free energy; ΔG negative.', lesson: 'energy' },
  { term: 'Endergonic', say: 'en-der-GON-ik', parts: 'endo- (in) + ergon (work)', def: 'Requires free energy; ΔG positive.', lesson: 'energy' },
  { term: 'Activation energy', say: 'ak-tih-VAY-shun EN-er-jee', parts: '', def: 'Minimum energy needed for a reaction to start.', lesson: 'energy' },
  { term: 'Catalyst', say: 'KAT-uh-list', parts: 'kata (down) + lysis (loosening)', def: 'Speeds a reaction by lowering activation energy; not used up.', lesson: 'energy' },
];

const spicy = {
  'reaction-types': 'Double replacement is partner-swapping at the chemistry party. Single replacement is someone cutting in on the dance floor and stealing your date.',
  'oil-rig': 'Oxidation is the friend who always loses things. Reduction is the friend who keeps picking up everyone else\'s stuff.',
  'energy-diagrams': 'Activation energy is the awkward first hello. Once you are over the hump, it is all downhill.',
};

export default {
  id: 'reactions',
  title: 'Chemical Reactions',
  intro: 'Reactions rearrange atoms into new substances. This unit covers balancing equations, the main reaction types, oxidation and reduction, the organic reactions your body runs all day (condensation, hydrolysis, hydrogenation, hydration, carboxylation and phosphorylation), and what controls the energy and speed of reactions.',
  lessons: [equations, redox, bio, energy],
  questions,
  glossary,
  spicy,
};
