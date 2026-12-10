// Unit 4: Organic Chemistry Basics (Frost & Deal ch. 4; her Exam 2).
// Emphasis from her instructor: why carbon is special, Lewis vs condensed vs skeletal (line-angle)
// structures, alkane / alkene / alkyne formulas, prefixes meth through dec, naming straight and
// branched alkanes, functional groups and their name endings, cis / trans isomers, chiral carbons
// and enantiomers.

const hydrocarbons = {
  id: 'hydrocarbons',
  title: 'Carbon and hydrocarbons',
  summary: 'Carbon makes four bonds and builds chains and rings. Hydrocarbons contain only carbon and hydrogen.',
  objectives: [
    'Explain why carbon forms the backbone of biological molecules.',
    'Read and convert between Lewis, condensed and skeletal (line-angle) structures.',
    'Use the formulas CnH2n+2, CnH2n and CnH2n-2 for alkanes, alkenes and alkynes.',
    'Name straight-chain and branched alkanes using IUPAC rules.',
  ],
  sections: [
    {
      id: 'carbon-bonding',
      title: 'Why carbon? Drawing organic molecules',
      levels: [
        `<p>Carbon is like a LEGO brick with four connecting bumps. It can snap onto four other pieces, including other carbons, so it can build long chains, branches and rings.</p>
         <p>Almost everything in your body that is not water or minerals is built on carbon: sugar, fat, protein and DNA.</p>`,
        `<p><b>Organic chemistry</b> is the chemistry of carbon compounds. Carbon has 4 valence electrons, so it forms <b>4 covalent bonds</b>. Hydrogen forms 1, oxygen 2, nitrogen 3.</p>
         <p>Carbon can bond to other carbons in single, double or triple bonds, making chains, branches and rings of almost any size. That variety is why carbon is the backbone of life.</p>
         <p>Three ways to draw the same molecule (propane):</p>
         <ul><li><b>Lewis (expanded) structure</b>: every atom and every bond drawn.</li>
         <li><b>Condensed structure</b>: CH<sub>3</sub>CH<sub>2</sub>CH<sub>3</sub>, hydrogens written next to their carbon.</li>
         <li><b>Skeletal (line-angle) structure</b>: a zigzag line. Each corner and each end is a carbon; hydrogens on carbon are not shown.</li></ul>`,
        `<p><b>Bonding counts</b> (a fast check on any structure): C 4 bonds, N 3, O 2, H and halogens 1. A double bond counts as 2, a triple as 3.</p>
         <p><b>Reading a skeletal structure</b>: every vertex and line end is C. Add enough H to give each C four bonds. Heteroatoms (O, N, S, halogens) are always written, and so are the H atoms on them (for example OH, NH<sub>2</sub>).</p>
         <p><b>Condensed formulas</b> group repeated units: CH<sub>3</sub>(CH<sub>2</sub>)<sub>4</sub>CH<sub>3</sub> is hexane. Branches go in parentheses after the carbon they hang from: CH<sub>3</sub>CH(CH<sub>3</sub>)CH<sub>3</sub> is 2-methylpropane.</p>
         <p><b>Shape</b>: a carbon with four single bonds is tetrahedral (109.5°); with one double bond it is trigonal planar (120°); with a triple bond, linear (180°). So a "straight" chain is really a zigzag.</p>
         <p><b>Properties of organic compounds</b> compared with ionic ones: covalent bonds, usually lower melting and boiling points, often flammable, many insoluble in water, and nonelectrolytes.</p>`,
        `<ul><li>Drug labels, MARs and pharmacology references show skeletal structures; recognizing groups such as -OH, -COOH and -NH<sub>2</sub> helps predict how a drug dissolves and is cleared.</li>
         <li>Most drugs are organic molecules. Large nonpolar carbon frameworks make a drug fat-soluble (crosses into the brain, stored in fat); polar groups make it water-soluble (cleared by the kidneys).</li>
         <li>Hydrocarbons such as gasoline, kerosene and lamp oil cause <b>aspiration pneumonitis</b> if swallowed: do NOT induce vomiting.</li></ul>`,
        `<p>Carbon's catenation (self-bonding) comes from strong, nonpolar C-C bonds (about 350 kJ/mol) that are comparable to C-H and C-O bonds, plus small atomic size that allows good p-orbital overlap for π bonds. Silicon, its group-mate, forms weaker Si-Si bonds and far stronger Si-O bonds, so silicon chemistry collapses into silicates in an oxygen-rich world. The hybridization model (sp<sup>3</sup>, sp<sup>2</sup>, sp) rationalizes geometry; photoelectron spectroscopy shows methane's valence orbitals are actually split into two energy levels, which the localized sp<sup>3</sup> picture does not capture but MO theory does.</p>`,
      ],
      remember: 'HONC 1234: Hydrogen 1 bond, Oxygen 2, Nitrogen 3, Carbon 4.',
    },
    {
      id: 'alkanes',
      title: 'Alkanes and how to name them',
      practice: ['alkane-naming'],
      levels: [
        `<p>Alkanes are chains of carbon with hydrogen all around them, like a train of cars with passengers in every seat. They are "full," so they don't react much.</p>
         <p>We name them by how many carbons are in the chain: 1 is meth-, 2 is eth-, 3 is prop-, 4 is but-, and they all end in "-ane."</p>`,
        `<p><b>Hydrocarbons</b> contain only C and H. <b>Alkanes</b> have only single bonds; they are <b>saturated</b> (holding the most hydrogen possible). Formula: <b>C<sub>n</sub>H<sub>2n+2</sub></b>.</p>
         <table><tr><th>C atoms</th><th>Prefix</th><th>Alkane</th><th>Formula</th></tr>
         <tr><td>1</td><td>meth-</td><td>methane</td><td>CH<sub>4</sub></td></tr>
         <tr><td>2</td><td>eth-</td><td>ethane</td><td>C<sub>2</sub>H<sub>6</sub></td></tr>
         <tr><td>3</td><td>prop-</td><td>propane</td><td>C<sub>3</sub>H<sub>8</sub></td></tr>
         <tr><td>4</td><td>but-</td><td>butane</td><td>C<sub>4</sub>H<sub>10</sub></td></tr>
         <tr><td>5</td><td>pent-</td><td>pentane</td><td>C<sub>5</sub>H<sub>12</sub></td></tr>
         <tr><td>6</td><td>hex-</td><td>hexane</td><td>C<sub>6</sub>H<sub>14</sub></td></tr>
         <tr><td>7</td><td>hept-</td><td>heptane</td><td>C<sub>7</sub>H<sub>16</sub></td></tr>
         <tr><td>8</td><td>oct-</td><td>octane</td><td>C<sub>8</sub>H<sub>18</sub></td></tr>
         <tr><td>9</td><td>non-</td><td>nonane</td><td>C<sub>9</sub>H<sub>20</sub></td></tr>
         <tr><td>10</td><td>dec-</td><td>decane</td><td>C<sub>10</sub>H<sub>22</sub></td></tr></table>
         <p>A carbon branch is an <b>alkyl group</b>: drop "-ane," add "-yl." CH<sub>3</sub>- is methyl, CH<sub>3</sub>CH<sub>2</sub>- is ethyl.</p>`,
        `<p><b>IUPAC naming of branched alkanes</b>, step by step:</p>
         <ol><li>Find the <b>longest continuous carbon chain</b> (it may bend around corners). That is the parent name.</li>
         <li><b>Number</b> the chain from the end that gives the branches the <b>lowest numbers</b>.</li>
         <li>Name each branch (methyl, ethyl, propyl) and give its carbon number.</li>
         <li>Identical branches get prefixes <b>di-, tri-, tetra-</b> and every location is listed: 2,3-dimethyl.</li>
         <li>Different branches go in <b>alphabetical order</b> (ignore di-, tri- when alphabetizing): 3-ethyl-2-methylhexane.</li>
         <li>Commas separate numbers; hyphens separate numbers from words.</li></ol>
         <p>Example: CH<sub>3</sub>CH(CH<sub>3</sub>)CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub>. Longest chain = 5 C (pentane). Number from the left so the methyl is on C2: <b>2-methylpentane</b>.</p>
         <p><b>Cycloalkanes</b> are rings: cyclopropane, cyclohexane (formula C<sub>n</sub>H<sub>2n</sub>). Skeletal drawings show them as polygons.</p>
         <p><b>Properties</b>: nonpolar, insoluble in water, less dense than water (oil floats). Boiling point rises with chain length (more London forces); branching lowers boiling point. Alkanes burn (combustion) to CO<sub>2</sub> and H<sub>2</sub>O.</p>`,
        `<ul><li><b>Carbon monoxide</b> comes from incomplete combustion of hydrocarbons (furnaces, generators, cars). CO binds hemoglobin about 200 to 250 times more tightly than O<sub>2</sub>. Pulse oximetry can read falsely normal; treat with 100% O<sub>2</sub> or hyperbaric oxygen.</li>
         <li>Mineral oil and petrolatum (petroleum jelly) are mixtures of alkanes: chemically inert, used as laxatives and skin protectants. Mineral oil aspirated into the lungs causes lipoid pneumonia, so do not give it to clients at risk of aspiration.</li>
         <li>Methane and propane are odorless; a sulfur compound (a thiol) is added so leaks can be smelled.</li></ul>`,
        `<p>The number of constitutional isomers of C<sub>n</sub>H<sub>2n+2</sub> grows explosively: 3 for pentane, 75 for decane, over 366,000 for C<sub>20</sub>H<sub>42</sub>. Alkane conformations interconvert by σ-bond rotation; butane's anti conformer is about 3.8 kJ/mol lower than gauche, and cyclohexane's chair is strain-free with axial and equatorial positions (1,3-diaxial strain makes substituents prefer equatorial). Alkane C-H bonds are typically unreactive except by radical chemistry or by enzymes such as cytochrome P450, which hydroxylates drugs through a high-valent iron-oxo species.</p>`,
      ],
      remember: '"Mother Eats Peanut Butter" = meth, eth, prop, but. Then pent, hex, hept, oct, non, dec like shapes and months (October was the 8th month).',
    },
    {
      id: 'alkenes-alkynes',
      title: 'Alkenes, alkynes and aromatic rings',
      levels: [
        `<p>Sometimes two carbons hold hands twice (a double bond) or three times (a triple bond). That leaves fewer spots for hydrogen, so we call these molecules "unsaturated": not full of hydrogen.</p>`,
        `<ul><li><b>Alkene</b>: at least one C=C double bond. Ending <b>-ene</b>. Formula C<sub>n</sub>H<sub>2n</sub> (one double bond). Example: ethene (ethylene), C<sub>2</sub>H<sub>4</sub>.</li>
         <li><b>Alkyne</b>: at least one C≡C triple bond. Ending <b>-yne</b>. Formula C<sub>n</sub>H<sub>2n-2</sub>. Example: ethyne (acetylene), C<sub>2</sub>H<sub>2</sub>.</li>
         <li>Alkenes and alkynes are <b>unsaturated</b>: they can add more hydrogen.</li></ul>`,
        `<p><b>Naming</b>: choose the longest chain that contains the multiple bond, number from the end nearest it, and give the number of the first carbon of the multiple bond: CH<sub>2</sub>=CHCH<sub>2</sub>CH<sub>3</sub> is <b>1-butene</b>; CH<sub>3</sub>CH=CHCH<sub>3</sub> is <b>2-butene</b>. Same for alkynes: CH≡CCH<sub>3</sub> is propyne.</p>
         <p><b>Formula check</b>: count hydrogens. C<sub>5</sub>H<sub>12</sub> = 2(5)+2, alkane. C<sub>5</sub>H<sub>10</sub> = 2(5), alkene (or a ring). C<sub>5</sub>H<sub>8</sub> = 2(5)-2, alkyne (or two double bonds).</p>
         <p><b>Aromatic compounds</b> contain a benzene ring, C<sub>6</sub>H<sub>6</sub>, drawn as a hexagon with alternating double bonds or a circle inside. The electrons are spread evenly around the ring, which makes it unusually stable; aromatic rings do not undergo the addition reactions alkenes do.</p>
         <p><b>Fats connection</b>: unsaturated fatty acids contain C=C bonds; saturated ones do not. Hydrogenation adds H<sub>2</sub> across C=C (covered in the reactions unit).</p>`,
        `<ul><li>Many drugs contain aromatic rings (acetaminophen, aspirin, ibuprofen, most antidepressants); they help drugs bind protein targets.</li>
         <li>Beta-carotene (in carrots) has many alternating C=C bonds, which absorb blue light and make it orange; the body converts it to vitamin A for vision.</li>
         <li>Unsaturated fats from plants and fish are linked to better heart health than saturated animal fats; artificial trans fats raise LDL and were banned from US foods.</li></ul>`,
        `<p>A C=C bond is a σ bond plus a π bond formed by side-on overlap of p orbitals; the π bond blocks rotation (barrier about 260 kJ/mol), which is the origin of cis/trans isomerism. Benzene's aromatic stabilization (about 150 kJ/mol relative to a hypothetical cyclohexatriene) follows Hückel's 4n+2 π-electron rule. Conjugated polyenes absorb at longer wavelengths as conjugation length grows (particle-in-a-box approximation), which is how retinal's 11-cis to all-trans photoisomerization in rhodopsin converts a photon into a nerve signal in about 200 femtoseconds.</p>`,
      ],
      remember: 'ANE = single (all saturated), ENE = double, YNE = triple. Count H: 2n+2, 2n, 2n-2.',
    },
  ],
  flashcards: [
    { front: 'Bonds formed by C, N, O, H', back: 'C 4, N 3, O 2, H 1 (HONC 1234).' },
    { front: 'Skeletal (line-angle) structure', back: 'Zigzag lines; each corner and end is a C; H on C not drawn.' },
    { front: 'Alkane general formula', back: 'CnH2n+2 (single bonds only, saturated).' },
    { front: 'Alkene general formula', back: 'CnH2n (one C=C double bond).' },
    { front: 'Alkyne general formula', back: 'CnH2n-2 (one C≡C triple bond).' },
    { front: 'Prefixes 1 to 10 carbons', back: 'meth, eth, prop, but, pent, hex, hept, oct, non, dec.' },
    { front: 'Alkyl group', back: 'An alkane branch missing one H: methyl (CH3-), ethyl (C2H5-).' },
    { front: 'First naming rule for branched alkanes', back: 'Find the longest continuous carbon chain; number from the end nearest a branch.' },
    { front: 'Saturated vs unsaturated', back: 'Saturated: only single C-C bonds. Unsaturated: has C=C or C≡C.' },
    { front: 'Aromatic compound', back: 'Contains a benzene ring (C6H6), a very stable ring of shared electrons.' },
  ],
};

const functional = {
  id: 'functional',
  title: 'Functional groups',
  summary: 'Functional groups are the reactive parts of organic molecules. They decide how a molecule behaves and what it is named.',
  objectives: [
    'Identify alcohol, ether, thiol, aldehyde, ketone, carboxylic acid, ester, amine, amide, phosphate and aromatic groups.',
    'Match each functional group to its name ending.',
    'Classify alcohols as primary, secondary or tertiary.',
    'Predict how functional groups change polarity and water solubility.',
  ],
  sections: [
    {
      id: 'groups',
      title: 'The functional group families',
      figure: 'functionalGroups',
      levels: [
        `<p>A carbon chain is like a plain stick. Functional groups are the special tools stuck onto the stick: a hook, a magnet, a sponge. The tool decides what the molecule can do.</p>
         <p>For example, the "OH" tool on alcohol lets it mix with water. The "COOH" tool on vinegar makes it sour.</p>`,
        `<p>A <b>functional group</b> is an atom or group of atoms that gives a molecule its characteristic reactions. The rest of the molecule is often written as <b>R</b>.</p>
         <table><tr><th>Group</th><th>Structure</th><th>Example</th></tr>
         <tr><td>Alcohol</td><td>R-OH (hydroxyl)</td><td>ethanol</td></tr>
         <tr><td>Ether</td><td>R-O-R</td><td>diethyl ether</td></tr>
         <tr><td>Thiol</td><td>R-SH</td><td>cysteine side chain</td></tr>
         <tr><td>Aldehyde</td><td>R-CHO (C=O at chain end)</td><td>formaldehyde</td></tr>
         <tr><td>Ketone</td><td>R-CO-R (C=O in the middle)</td><td>acetone</td></tr>
         <tr><td>Carboxylic acid</td><td>R-COOH</td><td>acetic acid</td></tr>
         <tr><td>Ester</td><td>R-COO-R</td><td>fats, aspirin</td></tr>
         <tr><td>Amine</td><td>R-NH<sub>2</sub></td><td>amino acids</td></tr>
         <tr><td>Amide</td><td>R-CO-NH<sub>2</sub></td><td>peptide bonds</td></tr>
         <tr><td>Phosphate</td><td>R-O-PO<sub>3</sub><sup>2−</sup></td><td>ATP, DNA</td></tr></table>
         <p>A C=O is called a <b>carbonyl</b> group. Aldehydes, ketones, acids, esters and amides all contain one.</p>`,
        `<p><b>Telling carbonyl families apart</b>: look at what is attached to the C=O carbon.</p>
         <ul><li>H on one side → <b>aldehyde</b>. Two carbons → <b>ketone</b>.</li>
         <li>OH → <b>carboxylic acid</b>. O-R → <b>ester</b>. N → <b>amide</b>.</li></ul>
         <p><b>Alcohol classification</b> by the carbon holding the OH: <b>primary (1°)</b> carbon bonded to 1 other carbon; <b>secondary (2°)</b> to 2; <b>tertiary (3°)</b> to 3. Ethanol is 1°, 2-propanol (rubbing alcohol) is 2°, 2-methyl-2-propanol is 3°. Amines are classified by how many carbons are on the N.</p>
         <p><b>Polarity and solubility</b>: O-H and N-H groups hydrogen bond with water, so small alcohols, acids and amines dissolve in water. As the carbon chain grows longer (more than about 4 or 5 carbons per polar group) solubility falls. Ethers, aldehydes and ketones accept but do not donate H-bonds.</p>
         <p><b>Acid and base groups</b>: carboxylic acids are weak acids (R-COOH ⇌ R-COO<sup>−</sup> + H<sup>+</sup>); amines are weak bases (R-NH<sub>2</sub> + H<sup>+</sup> → R-NH<sub>3</sub><sup>+</sup>). At body pH both are usually ionized, which is why amino acids carry charges.</p>`,
        `<ul><li><b>Ketone bodies</b> (acetone, acetoacetate, β-hydroxybutyrate) build up in diabetic ketoacidosis; acetone gives the fruity breath odor.</li>
         <li><b>Methanol</b> (wood alcohol) is metabolized to formaldehyde and formic acid, causing blindness and acidosis; treated with fomepizole. <b>Ethylene glycol</b> (antifreeze) forms oxalic acid and kidney damage.</li>
         <li><b>Ester</b> drugs such as succinylcholine and some local anesthetics (procaine) are broken down quickly by plasma esterases; amide local anesthetics (lidocaine) are cleared by the liver. Clients with pseudocholinesterase deficiency can have prolonged paralysis after succinylcholine.</li>
         <li><b>Amine</b> drugs are often given as hydrochloride salts (for example diphenhydramine HCl): protonating the amine makes the drug water-soluble for tablets and injections.</li></ul>`,
        `<p>Functional group reactivity follows electronics: carbonyl carbons are electrophilic because the C=O dipole and π* orbital invite nucleophilic attack. Reactivity of acyl derivatives toward hydrolysis runs acid chloride > anhydride > thioester > ester > amide, set by how well the leaving group's lone pair donates into the carbonyl (resonance) and how stable the leaving group is. Amide resonance gives the C-N bond partial double-bond character (planar, rotation barrier about 80 kJ/mol), which underlies the planarity of the peptide backbone. Biology uses thioesters (acetyl-CoA) and phosphoanhydrides (ATP) as "activated" acyl and phosphoryl donors because they are thermodynamically unstable but kinetically stable without enzymes.</p>`,
      ],
      remember: 'Carbonyl family by neighbor: H = aldehyde, C = ketone, OH = acid, OR = ester, N = amide.',
    },
    {
      id: 'naming-groups',
      title: 'Name endings for functional groups',
      levels: [
        `<p>Chemists change the end of a name to tell you what tool is on the molecule. "-ol" means it has the alcohol tool. "-oic acid" means it is an acid. It is like adding "-er" to "teach" to make "teacher."</p>`,
        `<table><tr><th>Family</th><th>Ending</th><th>Example</th></tr>
         <tr><td>Alkane</td><td>-ane</td><td>propane</td></tr>
         <tr><td>Alkene</td><td>-ene</td><td>propene</td></tr>
         <tr><td>Alkyne</td><td>-yne</td><td>propyne</td></tr>
         <tr><td>Alcohol</td><td>-ol</td><td>propanol</td></tr>
         <tr><td>Thiol</td><td>-thiol</td><td>propanethiol</td></tr>
         <tr><td>Aldehyde</td><td>-al</td><td>propanal</td></tr>
         <tr><td>Ketone</td><td>-one</td><td>propanone (acetone)</td></tr>
         <tr><td>Carboxylic acid</td><td>-oic acid</td><td>propanoic acid</td></tr>
         <tr><td>Ester</td><td>-yl ...-oate</td><td>methyl propanoate</td></tr>
         <tr><td>Amine</td><td>-amine</td><td>propylamine</td></tr>
         <tr><td>Amide</td><td>-amide</td><td>propanamide</td></tr>
         <tr><td>Ether</td><td>two alkyl names + ether</td><td>diethyl ether</td></tr></table>`,
        `<p><b>Rules</b>: the parent chain must contain the functional group carbon; number so that the functional group gets the lowest number; put the location before the ending: CH<sub>3</sub>CH(OH)CH<sub>3</sub> is <b>2-propanol</b> (IUPAC also writes propan-2-ol). Aldehydes and carboxylic acids are always on carbon 1, so no number is needed.</p>
         <p><b>Esters</b> are named from their two halves: the alkyl group from the alcohol, then the acid name with "-ic acid" changed to "-ate." Ethanol + acetic acid → ethyl acetate (ethyl ethanoate).</p>
         <p><b>Common names you will see in health care</b>: formaldehyde (methanal), acetone (propanone), acetic acid (ethanoic acid), isopropyl alcohol (2-propanol), ethylene glycol (1,2-ethanediol), glycerol (1,2,3-propanetriol), lactic acid and pyruvic acid (metabolism).</p>`,
        `<ul><li>Isopropyl alcohol (70%) is the standard skin antiseptic; 70% works better than 99% because water helps it denature microbial proteins and slows evaporation.</li>
         <li>Formaldehyde (as formalin) preserves tissue specimens; it cross-links proteins, which is also why it is toxic and a carcinogen. Handle specimens with gloves and ventilation.</li>
         <li>Drug names often hint at groups: "-caine" local anesthetics are esters or amides; "-olol" beta blockers contain a secondary alcohol and a secondary amine.</li></ul>`,
        `<p>IUPAC priority order for choosing the principal characteristic group (suffix) is roughly: carboxylic acids > anhydrides > esters > acid halides > amides > nitriles > aldehydes > ketones > alcohols > thiols > amines; lower-priority groups become prefixes (hydroxy-, oxo-, amino-). The 2013 recommendations prefer "propan-2-ol" placement of locants immediately before the suffix. Real drug nomenclature uses INN stems (for example -pril, -sartan, -mab) set by the WHO, which encode pharmacological class rather than structure.</p>`,
      ],
      remember: 'Alcohol is -OL like "OH, LOL." Aldehyde -AL, ketONE -ONE, acid -OIC.',
    },
  ],
  flashcards: [
    { front: 'Functional group', back: 'Atom or group that gives a molecule its characteristic reactions.' },
    { front: 'Hydroxyl group', back: '-OH; found in alcohols. Ending -ol.' },
    { front: 'Carbonyl group', back: 'C=O; in aldehydes, ketones, acids, esters, amides.' },
    { front: 'Aldehyde vs ketone', back: 'Aldehyde: C=O at chain end (-al). Ketone: C=O between carbons (-one).' },
    { front: 'Carboxylic acid', back: '-COOH; weak acid; ending -oic acid.' },
    { front: 'Ester', back: 'R-COO-R; made from acid + alcohol; ending -oate.' },
    { front: 'Amine', back: 'R-NH2; weak base; ending -amine.' },
    { front: 'Amide', back: 'R-CO-NH2; the bond type in proteins (peptide bond).' },
    { front: 'Thiol', back: 'R-SH; cysteine side chain; forms disulfide bonds.' },
    { front: '1°, 2°, 3° alcohol', back: 'OH carbon bonded to 1, 2 or 3 other carbons.' },
    { front: 'Ether', back: 'R-O-R; oxygen between two carbons.' },
  ],
};

const isomers = {
  id: 'isomers',
  title: 'Isomers: same formula, different molecule',
  summary: 'Isomers share a molecular formula but differ in how atoms are connected or arranged in space, and the body can tell them apart.',
  objectives: [
    'Distinguish structural (constitutional) isomers from stereoisomers.',
    'Identify cis and trans isomers of alkenes and explain why they exist.',
    'Find chiral carbons and define enantiomers.',
  ],
  sections: [
    {
      id: 'structural-isomers',
      title: 'Structural isomers',
      levels: [
        `<p>Imagine the letters T, O, P and S. They can spell STOP, POTS, TOPS or SPOT: same letters, different words. Isomers are molecules made from the same atoms put together in different orders.</p>`,
        `<p><b>Isomers</b> have the same molecular formula but different structures.</p>
         <p><b>Structural (constitutional) isomers</b> have atoms connected in a different order. C<sub>4</sub>H<sub>10</sub> can be butane (straight chain) or 2-methylpropane (branched). Both have 4 C and 10 H but different properties: butane boils at about 0 °C, 2-methylpropane at about -12 °C.</p>`,
        `<p><b>How to decide if two drawings are isomers</b>: (1) count atoms; formulas must match. (2) Check connectivity: find the longest chain and branch positions. If both name the same, they are the <b>same molecule</b> drawn differently (rotating or flipping a chain does not make a new compound).</p>
         <p>Structural isomers can even belong to different functional group families: C<sub>2</sub>H<sub>6</sub>O is ethanol (an alcohol, a liquid that dissolves in water) and dimethyl ether (an ether, a gas).</p>
         <p><b>Two kinds of stereoisomers</b> (same connections, different 3-D arrangement): <b>geometric (cis/trans)</b> isomers and <b>enantiomers</b> (mirror images). Both are covered next.</p>`,
        `<ul><li>Glucose, fructose and galactose are all C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> but are handled differently: galactosemia is a genetic inability to process galactose, so infants need lactose-free formula.</li>
         <li>Some drugs and their isomers have different effects or toxicity, which is why drug references list specific isomers.</li></ul>`,
        `<p>Isomer counting is a graph enumeration problem (Pólya's enumeration theorem). Isomer energies differ: branched alkanes are slightly more stable than linear ones (the "branching effect," attributed to electron correlation and protobranching). Tautomers are constitutional isomers that interconvert rapidly by proton shift, such as keto-enol and the amino/imino forms of nucleobases; rare tautomers of DNA bases cause mispairing and spontaneous point mutations.</p>`,
      ],
      remember: 'Same formula + different connections = structural isomers. Same connections + different 3-D arrangement = stereoisomers.',
    },
    {
      id: 'cis-trans',
      title: 'Cis and trans isomers',
      figure: 'isomers',
      levels: [
        `<p>A double bond is like a stiff bar that can't spin. If two kids sit on the same side of the bar it is "cis" (together). If they sit on opposite sides, it is "trans" (across).</p>`,
        `<p>Carbons joined by a <b>double bond cannot rotate</b>. If each carbon of the C=C has two different groups, two arrangements exist:</p>
         <ul><li><b>Cis</b>: similar groups on the <b>same side</b> of the double bond.</li>
         <li><b>Trans</b>: similar groups on <b>opposite sides</b>.</li></ul>
         <p>Example: cis-2-butene and trans-2-butene are different compounds with different boiling points.</p>`,
        `<p><b>Rule</b>: cis/trans isomers exist only if <b>each</b> double-bond carbon has two <b>different</b> groups. 1-butene (CH<sub>2</sub>=CHCH<sub>2</sub>CH<sub>3</sub>) has two H atoms on C1, so it has no cis/trans isomers. Rings can also show cis/trans because ring bonds cannot rotate freely.</p>
         <p><b>Shape matters</b>: a cis double bond puts a bend (kink) in a chain; trans keeps the chain nearly straight. That is why natural unsaturated fats (mostly cis) are kinked, pack poorly and are liquid oils, while trans fats pack like saturated fats and are solid.</p>
         <p>Trans isomers are usually a little more stable and higher melting (more symmetrical, better packing); cis isomers are often more polar.</p>`,
        `<ul><li><b>Trans fats</b> (from partial hydrogenation) raise LDL and lower HDL cholesterol, increasing heart disease risk; nutrition labels list them. Teach clients to look for "partially hydrogenated oil" on ingredient lists.</li>
         <li><b>Vision</b>: light converts 11-<b>cis</b>-retinal to all-<b>trans</b>-retinal in the retina, which starts the nerve signal. Vitamin A deficiency causes night blindness.</li>
         <li>The platinum chemotherapy drug cisplatin works; its trans isomer does not. Geometry changes biological activity.</li></ul>`,
        `<p>For alkenes with more than two different substituents, the E/Z system using Cahn-Ingold-Prelog priorities replaces cis/trans: Z (zusammen, together) when the higher-priority groups are on the same side, E (entgegen) when opposite. Cis/trans interconversion needs breaking the π bond, achieved photochemically or by catalysts; partial hydrogenation isomerizes cis to trans through reversible half-hydrogenated surface intermediates on the nickel catalyst. Cisplatin's cis geometry lets it cross-link adjacent guanines (1,2-intrastrand d(GpG) adducts), bending DNA about 35° and triggering apoptosis.</p>`,
      ],
      remember: 'CIS = Same Side (both S). TRANS = across, like transatlantic.',
    },
    {
      id: 'chirality',
      title: 'Chiral carbons and enantiomers',
      levels: [
        `<p>Your hands are mirror images. They look alike, but a right glove will not fit your left hand. Some molecules are like hands: a left-handed and right-handed version. Your body can tell which is which, the way a glove can.</p>`,
        `<p>A carbon bonded to <b>four different groups</b> is a <b>chiral carbon</b> (stereocenter). A molecule with one chiral carbon exists as two <b>enantiomers</b>: nonsuperimposable mirror images, like left and right hands.</p>
         <p>Enantiomers have the same melting point, boiling point and solubility, but they rotate polarized light in opposite directions and fit differently into the body's enzymes and receptors.</p>`,
        `<p><b>Finding chiral carbons</b>: look at each carbon and ask, "Are all four attached groups different?" Skip any carbon with two H atoms (CH<sub>2</sub>, CH<sub>3</sub>) and any carbon in a double bond. The carbon in 2-butanol bonded to H, OH, CH<sub>3</sub> and CH<sub>2</sub>CH<sub>3</sub> is chiral.</p>
         <p><b>Terms</b>:</p>
         <ul><li><b>Achiral</b>: superimposable on its mirror image (has a plane of symmetry).</li>
         <li><b>Optically active</b>: rotates plane-polarized light. (+) or d = clockwise; (−) or l = counterclockwise.</li>
         <li><b>Racemic mixture</b>: 50:50 mix of two enantiomers; no net rotation.</li>
         <li><b>D and L</b> labels are used for sugars and amino acids (based on drawings called Fischer projections). Body proteins use <b>L-amino acids</b>; body sugars are <b>D-sugars</b>.</li>
         <li>A molecule with n chiral carbons can have up to 2<sup>n</sup> stereoisomers. Stereoisomers that are not mirror images are <b>diastereomers</b> (more in the carbohydrate unit).</li></ul>`,
        `<ul><li><b>Thalidomide</b> (1950s): one enantiomer eased morning sickness, the other caused severe limb birth defects, and the body interconverts them. This led to stricter drug testing laws.</li>
         <li>Single-enantiomer drugs: esomeprazole (Nexium) is the S-enantiomer of omeprazole; levalbuterol is the R-enantiomer of albuterol; escitalopram is the S-enantiomer of citalopram. Doses differ from the racemic versions, so do not substitute without an order.</li>
         <li>Levothyroxine: "levo" refers to the L form of the thyroid hormone, the active one.</li></ul>`,
        `<p>Absolute configuration is assigned R or S using Cahn-Ingold-Prelog priorities (atomic number at the first point of difference), independent of the sign of optical rotation, which depends on wavelength and solvent and is not predictable from R/S. Biological homochirality (L-amino acids, D-sugars) has proposed origins including asymmetric autocatalysis (the Soai reaction), circularly polarized starlight, and parity violation in the weak interaction (energy differences of about 10<sup>-14</sup> J/mol, probably too small alone). Chiral drug metabolism can invert configuration: inactive R-ibuprofen is converted in vivo to active S-ibuprofen through an acyl-CoA thioester and an epimerase.</p>`,
      ],
      remember: 'Chiral = 4 different things on one carbon = "handed" molecule.',
    },
  ],
  flashcards: [
    { front: 'Isomers', back: 'Same molecular formula, different structure.' },
    { front: 'Structural isomers', back: 'Atoms connected in a different order (butane vs 2-methylpropane).' },
    { front: 'Cis isomer', back: 'Similar groups on the same side of a C=C.' },
    { front: 'Trans isomer', back: 'Similar groups on opposite sides of a C=C.' },
    { front: 'Why cis/trans isomers exist', back: 'A double bond cannot rotate.' },
    { front: 'Chiral carbon', back: 'Carbon bonded to four different groups.' },
    { front: 'Enantiomers', back: 'Nonsuperimposable mirror-image isomers.' },
    { front: 'Racemic mixture', back: '50:50 mixture of two enantiomers.' },
    { front: 'Amino acids and sugars in the body', back: 'L-amino acids and D-sugars.' },
  ],
};

const questions = [
  { id: 'q-h-1', lesson: 'hydrocarbons', level: 1, type: 'mc', tags: [], stem: 'Why can carbon build so many different molecules?', choices: ['It is a metal', 'It can make four bonds, including to other carbons', 'It is radioactive', 'It has no electrons'], answer: 1, explain: 'Carbon forms four bonds and links to other carbons in chains, branches and rings.' },
  { id: 'q-h-2', lesson: 'hydrocarbons', level: 2, type: 'mc', tags: ['teas'], stem: 'How many bonds does a carbon atom usually form?', choices: ['1', '2', '3', '4'], answer: 3, explain: 'Carbon has 4 valence electrons and forms 4 covalent bonds.' },
  { id: 'q-h-3', lesson: 'hydrocarbons', level: 2, type: 'mc', tags: [], stem: 'What is the formula of pentane?', choices: ['C5H10', 'C5H12', 'C5H8', 'C6H14'], answer: 1, explain: 'Alkanes are CnH2n+2: 2(5) + 2 = 12.' },
  { id: 'q-h-4', lesson: 'hydrocarbons', level: 3, type: 'mc', tags: [], stem: 'C6H12 with no ring is a(n):', choices: ['Alkane', 'Alkene', 'Alkyne', 'Aromatic compound'], answer: 1, explain: 'CnH2n fits an alkene (one double bond) when no ring is present.' },
  { id: 'q-h-5', lesson: 'hydrocarbons', level: 3, type: 'mc', tags: [], stem: 'What is the IUPAC name of CH3CH(CH3)CH2CH2CH3?', choices: ['4-methylpentane', '2-methylpentane', 'Hexane', '2-methylbutane'], answer: 1, explain: 'The longest chain has 5 carbons (pentane). Number from the end nearest the branch: the methyl is on C2.' },
  { id: 'q-h-6', lesson: 'hydrocarbons', level: 3, type: 'mc', tags: [], stem: 'In a skeletal (line-angle) structure, each corner represents:', choices: ['A hydrogen atom', 'An oxygen atom', 'A carbon atom', 'A lone pair'], answer: 2, explain: 'Every vertex and line end is a carbon; hydrogens on carbon are implied.' },
  { id: 'q-h-7', lesson: 'hydrocarbons', level: 3, type: 'mc', tags: [], stem: 'Which is the correct name for a 6-carbon chain with methyl groups on C2 and C3?', choices: ['2,3-methylhexane', '2,3-dimethylhexane', 'dimethyl-2,3-hexane', '2-3-dimethylhexane'], answer: 1, explain: 'Identical branches use di- with both numbers listed, separated by a comma: 2,3-dimethylhexane.' },
  { id: 'q-h-8', lesson: 'hydrocarbons', level: 2, type: 'mc', tags: [], stem: 'A hydrocarbon containing a C≡C triple bond is a(n):', choices: ['Alkane', 'Alkene', 'Alkyne', 'Alcohol'], answer: 2, explain: 'Triple bond = alkyne (-yne ending).' },
  { id: 'q-h-9', lesson: 'hydrocarbons', level: 4, type: 'mc', tags: ['nclex'], stem: 'A toddler swallowed lamp oil and is coughing. What should the nurse anticipate?', choices: ['Inducing vomiting immediately', 'Monitoring for aspiration pneumonitis and respiratory distress', 'Giving activated charcoal as the main treatment', 'Discharge, since hydrocarbons are inert'], answer: 1, explain: 'Low-viscosity hydrocarbons are easily aspirated and injure the lungs. Vomiting is not induced because it increases aspiration risk.' },
  { id: 'q-h-10', lesson: 'hydrocarbons', level: 5, type: 'mc', tags: [], stem: 'Why is benzene far less reactive toward addition than a typical alkene?', choices: ['It has no π electrons', 'Aromatic delocalization of 6 π electrons gives large extra stability', 'Its carbons are sp3 hybridized', 'It contains a heteroatom'], answer: 1, explain: 'Benzene\'s six π electrons are delocalized (Hückel 4n+2), giving roughly 150 kJ/mol of aromatic stabilization that addition would destroy, so it undergoes substitution instead.' },
  { id: 'q-h-11', lesson: 'hydrocarbons', level: 3, type: 'sata', tags: [], stem: 'Select all properties typical of alkanes.', choices: ['Nonpolar', 'Dissolve well in water', 'Less dense than water', 'Burn to form CO2 and H2O', 'Strong electrolytes'], answer: [0, 2, 3], explain: 'Alkanes are nonpolar, insoluble in water, float on water and undergo combustion. They do not form ions.' },
  { id: 'q-f-1', lesson: 'functional', level: 1, type: 'mc', tags: [], stem: 'A functional group is best described as:', choices: ['The part of a molecule that gives it special behavior', 'Any carbon atom', 'The mass of a molecule', 'A type of nucleus'], answer: 0, explain: 'Functional groups are the "tools" that decide how a molecule acts.' },
  { id: 'q-f-2', lesson: 'functional', level: 2, type: 'mc', tags: ['teas'], stem: 'Which functional group is present in all alcohols?', choices: ['-COOH', '-NH2', '-OH', 'C=O'], answer: 2, explain: 'Alcohols contain a hydroxyl (-OH) group on a carbon.' },
  { id: 'q-f-3', lesson: 'functional', level: 3, type: 'mc', tags: [], stem: 'CH3COCH3 (acetone) is a(n):', choices: ['Aldehyde', 'Ketone', 'Ester', 'Ether'], answer: 1, explain: 'The C=O carbon is bonded to two carbons, so it is a ketone (propanone).' },
  { id: 'q-f-4', lesson: 'functional', level: 3, type: 'mc', tags: [], stem: 'Which name ending indicates an aldehyde?', choices: ['-ol', '-one', '-al', '-oate'], answer: 2, explain: '-al is an aldehyde (propanal). -ol alcohol, -one ketone, -oate ester.' },
  { id: 'q-f-5', lesson: 'functional', level: 3, type: 'mc', tags: [], stem: '2-propanol, CH3CH(OH)CH3, is what type of alcohol?', choices: ['Primary', 'Secondary', 'Tertiary', 'Quaternary'], answer: 1, explain: 'The carbon bearing OH is bonded to two other carbons: secondary (2°).' },
  { id: 'q-f-6', lesson: 'functional', level: 3, type: 'mc', tags: [], stem: 'Which functional group links amino acids together in proteins?', choices: ['Ester', 'Amide', 'Ether', 'Thiol'], answer: 1, explain: 'The peptide bond is an amide: C=O bonded to N-H.' },
  { id: 'q-f-7', lesson: 'functional', level: 3, type: 'mc', tags: [], stem: 'An ester is formed from which two compounds?', choices: ['Two alcohols', 'An amine and an alcohol', 'A carboxylic acid and an alcohol', 'An aldehyde and a ketone'], answer: 2, explain: 'Acid + alcohol → ester + water (a condensation reaction).' },
  { id: 'q-f-8', lesson: 'functional', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client with type 1 diabetes has fruity-smelling breath and deep rapid breathing. The odor comes from:', choices: ['An aldehyde from alcohol use', 'Acetone, a ketone body', 'Ammonia, an amine', 'Ethyl acetate, an ester'], answer: 1, explain: 'In DKA the liver makes ketone bodies; acetone is volatile and exhaled, giving fruity breath. Kussmaul breathing compensates for the acidosis.' },
  { id: 'q-f-9', lesson: 'functional', level: 4, type: 'mc', tags: ['nclex'], stem: 'Why are many amine drugs supplied as hydrochloride (HCl) salts?', choices: ['To make them more fat-soluble', 'Protonated amines are ionic and dissolve in water for tablets and injections', 'HCl is the active drug', 'To make them radioactive tracers'], answer: 1, explain: 'R-NH2 + HCl → R-NH3+ Cl−. The salt is water-soluble and stable.' },
  { id: 'q-f-10', lesson: 'functional', level: 5, type: 'mc', tags: [], stem: 'Why do biological systems use thioesters such as acetyl-CoA as acyl donors rather than ordinary esters?', choices: ['Thioesters cannot be hydrolyzed', 'Poor C=O to S resonance makes the thioester carbonyl more reactive while still kinetically stable without enzymes', 'Sulfur is more electronegative than oxygen', 'Thioesters are aromatic'], answer: 1, explain: 'Sulfur\'s 3p lone pairs overlap poorly with the carbon 2p orbital, so thioesters lack ester-like resonance stabilization and are "activated," with a hydrolysis ΔG° of about -31 kJ/mol.' },
  { id: 'q-f-11', lesson: 'functional', level: 3, type: 'sata', tags: [], stem: 'Select all groups that contain a carbonyl (C=O).', choices: ['Ketone', 'Alcohol', 'Carboxylic acid', 'Ether', 'Amide'], answer: [0, 2, 4], explain: 'Ketones, carboxylic acids and amides contain C=O. Alcohols (-OH) and ethers (R-O-R) do not.' },
  { id: 'q-is-1', lesson: 'isomers', level: 1, type: 'mc', tags: [], stem: 'Your left and right hands are a good model of:', choices: ['Identical molecules', 'Mirror-image molecules (enantiomers)', 'Ionic bonds', 'Gases'], answer: 1, explain: 'Hands are mirror images that cannot be stacked perfectly on each other, just like enantiomers.' },
  { id: 'q-is-2', lesson: 'isomers', level: 2, type: 'mc', tags: ['teas'], stem: 'Isomers have the same:', choices: ['Structure', 'Molecular formula', 'Boiling point', 'Shape'], answer: 1, explain: 'Isomers share a formula but differ in structure, so properties differ.' },
  { id: 'q-is-3', lesson: 'isomers', level: 3, type: 'mc', tags: [], stem: 'Butane and 2-methylpropane are:', choices: ['The same compound', 'Structural isomers', 'Enantiomers', 'Cis/trans isomers'], answer: 1, explain: 'Both are C4H10 with different connections (straight vs branched).' },
  { id: 'q-is-4', lesson: 'isomers', level: 3, type: 'mc', tags: [], stem: 'Which compound can exist as cis and trans isomers?', choices: ['1-butene', '2-butene', 'Butane', 'Ethene'], answer: 1, explain: 'In 2-butene each double-bond carbon has an H and a CH3 (two different groups). 1-butene and ethene have two identical H on one carbon; butane has no C=C.' },
  { id: 'q-is-5', lesson: 'isomers', level: 3, type: 'mc', tags: [], stem: 'A chiral carbon is bonded to:', choices: ['Two hydrogens', 'Four different groups', 'A double bond', 'Four identical groups'], answer: 1, explain: 'Four different groups make the carbon a stereocenter with two mirror-image forms.' },
  { id: 'q-is-6', lesson: 'isomers', level: 3, type: 'mc', tags: [], stem: 'Why does a cis fatty acid form a liquid oil at room temperature?', choices: ['Its cis double bond kinks the chain so molecules pack loosely', 'It has more hydrogen', 'It is ionic', 'It has no double bonds'], answer: 0, explain: 'The kink keeps chains apart, weakening London forces, so the melting point is low.' },
  { id: 'q-is-7', lesson: 'isomers', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client asks why esomeprazole was ordered instead of omeprazole. The best explanation is:', choices: ['They are unrelated drugs', 'Esomeprazole is a single enantiomer of omeprazole, so its dose and effect differ', 'Esomeprazole is a trans fat', 'Omeprazole is an antibiotic'], answer: 1, explain: 'Omeprazole is racemic; esomeprazole is the S-enantiomer. Enantiomers can differ in metabolism and potency, so they are not freely swapped.' },
  { id: 'q-is-8', lesson: 'isomers', level: 4, type: 'mc', tags: ['nclex'], stem: 'Which food label ingredient should a client with high LDL cholesterol limit?', choices: ['Partially hydrogenated soybean oil', 'Olive oil', 'Oat fiber', 'Canola oil'], answer: 0, explain: 'Partial hydrogenation creates trans fats, which raise LDL and lower HDL.' },
  { id: 'q-is-9', lesson: 'isomers', level: 5, type: 'mc', tags: [], stem: 'Which statement about R/S configuration and optical rotation is correct?', choices: ['R enantiomers always rotate light clockwise', 'The sign of rotation cannot be predicted from R/S and depends on wavelength and solvent', 'Racemic mixtures rotate light twice as much', 'S is the same as L for every molecule'], answer: 1, explain: 'R/S is a naming convention from CIP priorities; (+)/(−) is a measured physical property. They are independent, and D/L is a third, separate convention.' },
  { id: 'q-is-10', lesson: 'isomers', level: 2, type: 'mc', tags: [], stem: 'In a trans isomer, the matching groups are:', choices: ['On the same side of the double bond', 'On opposite sides of the double bond', 'Removed', 'Attached to oxygen'], answer: 1, explain: 'Trans = across. Cis = same side.' },
];

const glossary = [
  { term: 'Organic chemistry', say: 'or-GAN-ik KEM-is-tree', parts: 'organon (tool, organ)', def: 'Chemistry of carbon-containing compounds.', lesson: 'hydrocarbons' },
  { term: 'Hydrocarbon', say: 'HY-droh-kar-bun', parts: 'hydro- (hydrogen) + carbon', def: 'Compound of only carbon and hydrogen.', lesson: 'hydrocarbons' },
  { term: 'Alkane', say: 'AL-kane', parts: '-ane (single bonds)', def: 'Saturated hydrocarbon with only single bonds, CnH2n+2.', lesson: 'hydrocarbons' },
  { term: 'Alkene', say: 'AL-keen', parts: '-ene (double bond)', def: 'Hydrocarbon with a C=C double bond, CnH2n.', lesson: 'hydrocarbons' },
  { term: 'Alkyne', say: 'AL-kine', parts: '-yne (triple bond)', def: 'Hydrocarbon with a C≡C triple bond, CnH2n-2.', lesson: 'hydrocarbons' },
  { term: 'Aromatic', say: 'air-oh-MAT-ik', parts: 'aroma (smell)', def: 'Containing a benzene-type ring of delocalized electrons.', lesson: 'hydrocarbons' },
  { term: 'Carbonyl', say: 'KAR-buh-neel', parts: 'carbon + -yl', def: 'C=O group.', lesson: 'functional' },
  { term: 'Hydroxyl', say: 'hy-DROK-sil', parts: 'hydrogen + oxygen', def: '-OH group of alcohols.', lesson: 'functional' },
  { term: 'Aldehyde', say: 'AL-duh-hide', parts: 'alcohol dehydrogenatum', def: 'Compound with C=O at the end of a chain (-CHO).', lesson: 'functional' },
  { term: 'Ketone', say: 'KEE-tone', parts: 'from German Keton (acetone)', def: 'Compound with C=O between two carbons.', lesson: 'functional' },
  { term: 'Ester', say: 'ES-ter', parts: 'from German Essigäther (acetic ether)', def: 'R-COO-R, made from an acid and an alcohol.', lesson: 'functional' },
  { term: 'Amide', say: 'AM-ide', parts: 'ammonia + -ide', def: 'C=O bonded to nitrogen; the peptide bond.', lesson: 'functional' },
  { term: 'Isomer', say: 'EYE-soh-mer', parts: 'iso- (equal) + meros (part)', def: 'Same formula, different structure.', lesson: 'isomers' },
  { term: 'Chiral', say: 'KY-rul', parts: 'cheir (hand)', def: 'Not superimposable on its mirror image ("handed").', lesson: 'isomers' },
  { term: 'Enantiomer', say: 'en-AN-tee-oh-mer', parts: 'enantios (opposite) + meros (part)', def: 'One of a pair of mirror-image stereoisomers.', lesson: 'isomers' },
  { term: 'Racemic', say: 'ray-SEE-mik', parts: 'racemus (grape cluster, from tartaric acid in wine)', def: 'Equal mix of two enantiomers.', lesson: 'isomers' },
];

const spicy = {
  'carbon-bonding': 'Carbon is the most popular atom in the room: four hands free, happy to hold anyone, including itself.',
  'cis-trans': 'Cis couples sit on the same side of the booth. Trans couples sit across from each other and look straighter in photos.',
  'chirality': 'Enantiomers are mirror-image twins: same look, same weight, but one will absolutely not fit in your glove, and your enzymes notice.',
};

export default {
  id: 'organic',
  title: 'Organic Chemistry Basics',
  intro: 'Carbon builds the molecules of life. This unit covers how to draw and name hydrocarbons, the functional groups that give molecules their personalities, and isomers, including the mirror-image molecules that the body can tell apart.',
  lessons: [hydrocarbons, functional, isomers],
  questions,
  glossary,
  spicy,
};
