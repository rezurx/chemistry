// Unit 10: Proteins and Enzymes (Frost & Deal ch. 10; her Exam 4).
// Emphasis from her instructor: amino acid classes (nonpolar: aromatic, hydrogen, hydrocarbon,
// sulfide; polar neutral: alcohol, amide, phenol, thiol; acidic: carboxylate; basic: protonated
// amine), 10 essential amino acids, peptide bond formation (condensation), gluten, four levels of
// structure, globular vs fibrous, denaturing agents (heat, pH, organic compounds, detergents,
// reducing agents, heavy metals, agitation), protein functions, cofactors vs coenzymes (FAD/B2,
// NAD/B3), lock-and-key vs induced fit, factors affecting activity, competitive vs noncompetitive
// inhibition.

const amino = {
  id: 'amino',
  title: 'Amino acids and peptides',
  summary: 'Twenty amino acids, each with a different side chain, link through peptide bonds to make every protein.',
  objectives: [
    'Draw the general structure of an amino acid.',
    'Classify side chains as nonpolar, polar neutral, acidic or basic.',
    'Name the essential amino acids.',
    'Show how a peptide bond forms by condensation.',
  ],
  sections: [
    {
      id: 'aa-classes',
      title: 'Amino acid structure and side chain classes',
      figure: 'aminoAcid',
      levels: [
        `<p>Proteins are built from 20 kinds of building blocks called amino acids, like a 20-letter alphabet. Every amino acid has the same "body," but each has a different "hat" (its side chain). The hats decide whether it likes water, hates water, or has a charge.</p>`,
        `<p>Every amino acid has a central carbon (the <b>α-carbon</b>) bonded to: an <b>amino group</b> (-NH<sub>2</sub>), a <b>carboxyl group</b> (-COOH), an <b>H</b>, and a <b>side chain (R group)</b>. At body pH it exists as a zwitterion (-NH<sub>3</sub><sup>+</sup> and -COO<sup>−</sup>).</p>
         <p>Side chains fall into four classes: <b>nonpolar</b>, <b>polar neutral</b>, <b>acidic</b> (negative) and <b>basic</b> (positive).</p>`,
        `<p><b>Your instructor's classification</b> (by the functional group in the side chain):</p>
         <table><tr><th>Class</th><th>Side-chain group</th><th>Examples</th></tr>
         <tr><td rowspan="1">Nonpolar</td><td>hydrogen</td><td>glycine</td></tr>
         <tr><td>Nonpolar</td><td>hydrocarbon</td><td>alanine, valine, leucine, isoleucine, proline</td></tr>
         <tr><td>Nonpolar</td><td>aromatic</td><td>phenylalanine, tryptophan</td></tr>
         <tr><td>Nonpolar</td><td>sulfide (thioether)</td><td>methionine</td></tr>
         <tr><td>Polar neutral</td><td>alcohol</td><td>serine, threonine</td></tr>
         <tr><td>Polar neutral</td><td>phenol</td><td>tyrosine</td></tr>
         <tr><td>Polar neutral</td><td>thiol</td><td>cysteine</td></tr>
         <tr><td>Polar neutral</td><td>amide</td><td>asparagine, glutamine</td></tr>
         <tr><td>Acidic</td><td>carboxylate (-COO<sup>−</sup>)</td><td>aspartate, glutamate</td></tr>
         <tr><td>Basic</td><td>protonated amine (-NH<sub>3</sub><sup>+</sup>)</td><td>lysine, arginine, histidine</td></tr></table>
         <p>Glycine is the only amino acid that is not chiral (its R group is H). All others in proteins are <b>L</b>-amino acids.</p>
         <p><b>Essential amino acids</b> (10 in your course; must come from food): <b>arginine, histidine, isoleucine, leucine, lysine, methionine, phenylalanine, threonine, tryptophan, valine</b>. (Many references list 9 for adults and treat arginine as conditionally essential, needed in growth and illness.)</p>`,
        `<ul><li><b>Phenylketonuria (PKU)</b>: cannot convert phenylalanine to tyrosine. Newborn screening; lifelong low-phenylalanine diet. Aspartame (diet sodas) contains phenylalanine and carries a warning.</li>
         <li>Complete proteins (meat, eggs, dairy, soy, quinoa) contain all essential amino acids; plant proteins can be combined (rice and beans).</li>
         <li>Tryptophan is the precursor of serotonin and melatonin; tyrosine of dopamine, norepinephrine, epinephrine and thyroid hormone. Glutamate is the main excitatory neurotransmitter.</li></ul>`,
        `<p>The genetic code includes two more proteinogenic amino acids: selenocysteine (UGA recoded with a SECIS element, in glutathione peroxidases and deiodinases) and pyrrolysine (in some archaea). Side-chain hydrophobicity scales (Kyte-Doolittle) predict transmembrane helices. Histidine's imidazole pK<sub>a</sub> (about 6) near physiological pH makes it the most common catalytic acid-base residue and the basis of hemoglobin's Bohr effect.</p>`,
      ],
      remember: 'Essential 10: "PVT TIM HALL" (Phe, Val, Thr, Trp, Ile, Met, His, Arg, Leu, Lys).',
    },
    {
      id: 'peptide-bond',
      title: 'Peptide bonds',
      levels: [
        `<p>Amino acids hold hands to make a chain. When two of them join, a little water drops out. A long chain of them folded up is a protein.</p>`,
        `<p>A <b>peptide bond</b> is an <b>amide</b> bond between the carboxyl group of one amino acid and the amino group of the next, formed by <b>condensation</b> (H<sub>2</sub>O released). Two amino acids = dipeptide; many = <b>polypeptide</b>; one or more folded polypeptides = <b>protein</b>.</p>`,
        `<p>Chains have direction: the free -NH<sub>3</sub><sup>+</sup> end is the <b>N-terminus</b> (written on the left) and the free -COO<sup>−</sup> end is the <b>C-terminus</b>. Gly-Ala and Ala-Gly are different dipeptides.</p>
         <p>Peptides are named from the N-terminus, changing each residue's ending to "-yl" except the last: alanylglycylserine (Ala-Gly-Ser).</p>
         <p>The peptide bond is <b>planar and rigid</b> (partial double-bond character), which limits how chains can fold.</p>
         <p><b>Hydrolysis</b> of peptide bonds (digestion by pepsin, trypsin) releases free amino acids.</p>
         <p><b>Gluten</b> is a protein complex from wheat, barley and rye (gliadins and glutenins) that forms an elastic network in dough through disulfide and hydrogen bonds.</p>`,
        `<ul><li><b>Celiac disease</b>: an immune reaction to gluten peptides that damages the small intestine. Teach a strict gluten-free diet; watch for hidden gluten in medications and fillers.</li>
         <li>Many hormones are peptides (insulin, oxytocin, vasopressin, GLP-1 agonists like semaglutide). They are digested in the gut, which is why most are injected.</li></ul>`,
        `<p>Gliadin peptides rich in proline and glutamine resist complete digestion; tissue transglutaminase deamidates glutamine to glutamate, increasing binding to HLA-DQ2/DQ8, which drives the T-cell response in celiac disease (anti-tTG IgA is the screening test). Oral semaglutide overcomes peptide digestion with an absorption enhancer (SNAC) that locally raises gastric pH and promotes transcellular uptake.</p>`,
      ],
      remember: 'Peptide bond = amide bond = condensation. Read N to C.',
    },
  ],
  flashcards: [
    { front: 'Parts of an amino acid', back: 'α-carbon with -NH2, -COOH, H and an R side chain.' },
    { front: 'Four side chain classes', back: 'Nonpolar, polar neutral, acidic, basic.' },
    { front: 'Acidic amino acids', back: 'Aspartate and glutamate (carboxylate side chains).' },
    { front: 'Basic amino acids', back: 'Lysine, arginine, histidine (protonated amine side chains).' },
    { front: 'Amino acid with a thiol', back: 'Cysteine (forms disulfide bonds).' },
    { front: 'Only achiral amino acid', back: 'Glycine.' },
    { front: '10 essential amino acids', back: 'Arg, His, Ile, Leu, Lys, Met, Phe, Thr, Trp, Val.' },
    { front: 'Peptide bond', back: 'Amide bond formed by condensation between COOH and NH2.' },
    { front: 'N-terminus', back: 'End of a peptide with the free amino group (written first).' },
    { front: 'Gluten', back: 'Wheat, barley and rye protein complex; triggers celiac disease.' },
  ],
};

const structure = {
  id: 'structure',
  title: 'Protein structure and function',
  summary: 'A protein\'s shape is set at four levels. Shape determines function, and denaturation destroys it.',
  objectives: [
    'Describe primary, secondary, tertiary and quaternary structure and the forces at each level.',
    'Compare fibrous and globular proteins.',
    'List denaturing agents.',
    'List the main functions of proteins.',
  ],
  sections: [
    {
      id: 'four-levels',
      title: 'Four levels of structure',
      figure: 'proteinLevels',
      levels: [
        `<p>Making a protein is like making a bead necklace and then scrunching it into a ball. First you string the beads in order. Then parts of the string twist into coils or fold back and forth. Then the whole thing folds into a shape. Sometimes several balls team up.</p>`,
        `<ul><li><b>Primary</b>: the sequence of amino acids (held by peptide bonds).</li>
         <li><b>Secondary</b>: local folding into <b>α-helices</b> and <b>β-pleated sheets</b> (hydrogen bonds between backbone C=O and N-H).</li>
         <li><b>Tertiary</b>: the overall 3-D shape of one chain (side chain interactions).</li>
         <li><b>Quaternary</b>: two or more chains working together (hemoglobin has 4).</li></ul>`,
        `<p><b>Forces at each level</b>:</p>
         <ul><li>Primary: covalent peptide bonds only.</li>
         <li>Secondary: H-bonds between <b>backbone</b> atoms (not side chains). α-helix: coil with H-bonds every 4 residues; β-sheet: strands side by side.</li>
         <li>Tertiary and quaternary: interactions between <b>side chains</b>: <b>hydrophobic interactions</b> (nonpolar side chains buried inside, away from water), <b>hydrogen bonds</b>, <b>salt bridges</b> (ionic, + and − side chains), and covalent <b>disulfide bonds</b> (-S-S- between two cysteines).</li></ul>
         <p><b>Fibrous vs globular</b>:</p>
         <table><tr><th>Fibrous</th><th>Globular</th></tr>
         <tr><td>Long strands; insoluble in water; structural</td><td>Compact, spherical; water-soluble; functional</td></tr>
         <tr><td>Collagen, keratin (hair, nails), elastin</td><td>Hemoglobin, enzymes, antibodies, insulin, albumin</td></tr></table>
         <p><b>Denaturation</b> disrupts secondary, tertiary and quaternary structure (not the primary sequence), destroying function. Denaturing agents: <b>heat</b>, <b>extreme pH</b> (acids, bases), <b>organic compounds</b> (alcohol), <b>detergents</b>, <b>reducing agents</b> (break disulfide bonds), <b>heavy metal ions</b> (Pb<sup>2+</sup>, Hg<sup>2+</sup>, Ag<sup>+</sup> bind thiols), and <b>agitation</b> (whipping egg whites).</p>`,
        `<ul><li><b>Sickle cell disease</b>: one change in primary structure (glutamate → valine at position 6 of the β chain) makes deoxygenated hemoglobin stick together, deforming RBCs. Crises are triggered by dehydration, cold, infection and hypoxia: hydrate, warm, oxygen and pain control.</li>
         <li>Fever above about 41 °C begins to denature proteins. 70% alcohol disinfects by denaturing microbial proteins. Heavy metal poisoning (lead) is treated with chelators.</li>
         <li>Collagen needs vitamin C to form stable helices; deficiency (scurvy) causes bleeding gums and poor wound healing.</li>
         <li>Insulin vials should not be shaken hard (agitation can denature or aggregate the protein) and must not be frozen or overheated.</li></ul>`,
        `<p>Anfinsen's experiment showed that ribonuclease refolds spontaneously after urea and mercaptoethanol are removed, so the primary sequence encodes the native fold (the thermodynamic hypothesis). Folding proceeds down a funnel-shaped energy landscape, often assisted by chaperones (Hsp70, GroEL/ES). Misfolding into cross-β amyloid underlies Alzheimer's (Aβ, tau), Parkinson's (α-synuclein), transthyretin amyloidosis and prion diseases, where a misfolded PrP<sup>Sc</sup> templates conversion of normal PrP<sup>C</sup>. AlphaFold2 (2020) predicts many structures with near-experimental accuracy from sequence and evolutionary covariation.</p>`,
      ],
      remember: 'Primary = sequence. Secondary = helix and sheet (backbone H-bonds). Tertiary = 3-D fold (side chains). Quaternary = teamwork of chains.',
    },
    {
      id: 'functions',
      title: 'What proteins do',
      levels: [
        `<p>Proteins are the workers of the body. Some are messengers, some carry things, some build walls, some fight germs, and some speed up chemical reactions.</p>`,
        `<table><tr><th>Function</th><th>Example</th></tr>
         <tr><td>Catalysis</td><td>enzymes (amylase, lipase)</td></tr>
         <tr><td>Messenger (hormones)</td><td>insulin, growth hormone</td></tr>
         <tr><td>Receptor</td><td>insulin receptor, acetylcholine receptor</td></tr>
         <tr><td>Transport</td><td>hemoglobin (O<sub>2</sub>), albumin (drugs, fatty acids)</td></tr>
         <tr><td>Storage</td><td>ferritin (iron), myoglobin (O<sub>2</sub> in muscle)</td></tr>
         <tr><td>Contraction (movement)</td><td>actin, myosin</td></tr>
         <tr><td>Protection</td><td>antibodies, fibrinogen (clotting)</td></tr>
         <tr><td>Structure</td><td>collagen, keratin</td></tr></table>`,
        `<p>Function depends on shape: a receptor's binding pocket fits only certain molecules; hemoglobin's quaternary structure lets its four subunits load O<sub>2</sub> cooperatively. Change the shape (mutation or denaturation) and function changes.</p>
         <p>Proteins are also an energy source of last resort (about 4 kcal/g) and supply nitrogen; the amine nitrogen is removed and excreted as urea.</p>`,
        `<ul><li><b>Albumin</b> (normal about 3.5 to 5.0 g/dL) maintains oncotic pressure and carries drugs; low albumin causes edema and raises the free (active) fraction of highly bound drugs like phenytoin and warfarin.</li>
         <li>Prealbumin reflects recent nutritional status better than albumin.</li>
         <li>Troponin, a contraction protein released from damaged heart muscle, is the key lab for myocardial infarction.</li>
         <li>Monoclonal antibody drugs ("-mab") are protective proteins engineered to bind specific targets.</li></ul>`,
        `<p>Hemoglobin's cooperativity is described by the MWC (concerted) model: T (tense, low affinity) and R (relaxed, high affinity) states, with 2,3-BPG, H<sup>+</sup> and CO<sub>2</sub> stabilizing T (right-shifting the dissociation curve). The Hill coefficient of about 2.8 quantifies cooperativity. Intrinsically disordered proteins (about a third of the human proteome has long disordered regions) function without a fixed fold, often in signaling, challenging the strict "structure determines function" paradigm.</p>`,
      ],
      remember: 'Proteins: catalysts, messengers, receptors, transporters, storage, movement, protection, structure.',
    },
  ],
  flashcards: [
    { front: 'Primary structure', back: 'Amino acid sequence (peptide bonds).' },
    { front: 'Secondary structure', back: 'α-helix and β-sheet, held by backbone H-bonds.' },
    { front: 'Tertiary structure', back: 'Overall 3-D fold of one chain; side chain interactions.' },
    { front: 'Quaternary structure', back: 'Two or more polypeptide chains together (hemoglobin).' },
    { front: 'Disulfide bond', back: 'Covalent -S-S- link between two cysteines.' },
    { front: 'Fibrous vs globular', back: 'Fibrous: structural, insoluble (collagen). Globular: functional, soluble (enzymes).' },
    { front: 'Denaturing agents', back: 'Heat, pH, organic solvents, detergents, reducing agents, heavy metals, agitation.' },
    { front: 'What denaturation leaves intact', back: 'Primary structure (peptide bonds).' },
    { front: 'Transport protein examples', back: 'Hemoglobin (O2), albumin (drugs, fatty acids).' },
    { front: 'Storage protein examples', back: 'Ferritin (iron), myoglobin (O2).' },
  ],
};

const enzymes = {
  id: 'enzymes',
  title: 'Enzymes',
  summary: 'Enzymes are protein catalysts. They speed reactions by binding substrates in an active site, and they can be inhibited.',
  objectives: [
    'Describe the active site and the lock-and-key and induced-fit models.',
    'Distinguish cofactors and coenzymes, including FAD (B2) and NAD+ (B3).',
    'Explain effects of substrate concentration, pH and temperature.',
    'Compare competitive and noncompetitive inhibition.',
  ],
  sections: [
    {
      id: 'enzyme-action',
      title: 'How enzymes work',
      figure: 'enzyme',
      levels: [
        `<p>An enzyme is like a key cutter. It grabs one specific thing (the substrate), does its job quickly, lets go, and grabs the next one. It is never used up, and it only works on the thing that fits its shape.</p>`,
        `<p><b>Enzymes</b> are biological catalysts, almost all proteins. They <b>lower activation energy</b> and are not used up. The <b>substrate</b> binds in the <b>active site</b>, forming an <b>enzyme-substrate complex</b>, which becomes products.</p>
         <p>E + S ⇌ ES → E + P</p>
         <p>Enzyme names usually end in <b>-ase</b> and often name the substrate: lactase, lipase, protease.</p>`,
        `<p><b>Models of binding</b>:</p>
         <ul><li><b>Lock-and-key</b>: the active site is a rigid shape that fits only the matching substrate (explains specificity).</li>
         <li><b>Induced fit</b>: the active site is flexible and changes shape as the substrate binds, wrapping around it (the better, current model).</li></ul>
         <p><b>Helpers</b>:</p>
         <ul><li><b>Cofactor</b>: a non-protein helper; usually a <b>metal ion</b> (Zn<sup>2+</sup>, Mg<sup>2+</sup>, Fe<sup>2+</sup>, Cu<sup>2+</sup>).</li>
         <li><b>Coenzyme</b>: an <b>organic</b> cofactor, usually made from a <b>vitamin</b>. <b>NAD<sup>+</sup></b> comes from niacin (<b>vitamin B3</b>); <b>FAD</b> comes from riboflavin (<b>vitamin B2</b>); coenzyme A from pantothenic acid (B5).</li></ul>
         <p><b>Factors affecting activity</b>:</p>
         <ul><li><b>Substrate concentration</b>: rate rises with [S] until all enzyme active sites are busy (saturation, V<sub>max</sub>), then levels off.</li>
         <li><b>Temperature</b>: rate rises to an <b>optimum</b> (about 37 °C for human enzymes), then drops sharply as the enzyme denatures.</li>
         <li><b>pH</b>: each enzyme has an optimum pH (pepsin about 2 in the stomach; trypsin about 8 in the intestine); away from it, charges change and the active site loses shape.</li>
         <li><b>Enzyme concentration</b>: more enzyme, faster rate (when substrate is plentiful).</li></ul>`,
        `<ul><li>Serum enzyme levels signal tissue damage: ALT and AST (liver), lipase and amylase (pancreatitis), CK-MB (heart muscle, now largely replaced by troponin), alkaline phosphatase (bone, bile duct).</li>
         <li>Niacin (B3) deficiency causes pellagra (dermatitis, diarrhea, dementia); riboflavin (B2) deficiency causes cracked lip corners. Thiamine (B1) deficiency in alcohol use disorder causes Wernicke encephalopathy: give thiamine before glucose.</li>
         <li>Enzyme replacement: pancrelipase, lactase, and alteplase (tPA) as a clot-dissolving enzyme.</li></ul>`,
        `<p>Michaelis-Menten kinetics: v = V<sub>max</sub>[S]/(K<sub>m</sub> + [S]); K<sub>m</sub> is the [S] at half V<sub>max</sub>, and k<sub>cat</sub>/K<sub>m</sub> measures catalytic efficiency, approaching the diffusion limit (10<sup>8</sup> to 10<sup>9</sup> M<sup>−1</sup>s<sup>−1</sup>) for "perfect" enzymes such as triosephosphate isomerase and carbonic anhydrase. Pauling proposed enzymes bind the transition state more tightly than substrate; transition-state analogs (for example, oseltamivir for neuraminidase) make potent drugs. Allosteric enzymes give sigmoidal kinetics and do not obey simple Michaelis-Menten behavior.</p>`,
      ],
      remember: 'Induced fit = a glove that shapes itself to your hand. Coenzymes come from vitamins: NAD from B3 (niacin), FAD from B2 (riboflavin).',
    },
    {
      id: 'inhibition',
      title: 'Enzyme inhibition',
      levels: [
        `<p>Imagine someone sitting in your chair at the table so you can't sit down: that's one kind of blocker. Another kind doesn't take your chair; it just breaks the chair's leg, so nobody can sit there properly.</p>`,
        `<ul><li><b>Competitive inhibitor</b>: looks like the substrate and binds the <b>active site</b>, competing with the substrate. Adding more substrate can overcome it.</li>
         <li><b>Noncompetitive inhibitor</b>: binds <b>somewhere else</b> on the enzyme, changing its shape so the active site no longer works. Adding more substrate does <b>not</b> overcome it.</li></ul>`,
        `<table><tr><th></th><th>Competitive</th><th>Noncompetitive</th></tr>
         <tr><td>Binds</td><td>active site</td><td>another site (allosteric)</td></tr>
         <tr><td>Resembles substrate?</td><td>yes</td><td>no</td></tr>
         <tr><td>More substrate reverses it?</td><td>yes</td><td>no</td></tr>
         <tr><td>Maximum rate</td><td>unchanged (reached at higher [S])</td><td>lowered</td></tr></table>
         <p><b>Reversible vs irreversible</b>: reversible inhibitors bind and release; irreversible inhibitors form covalent bonds and permanently disable the enzyme (aspirin acetylates COX; nerve agents and organophosphate insecticides bind acetylcholinesterase; heavy metals bind thiols).</p>
         <p><b>Feedback inhibition</b>: the end product of a pathway inhibits an early enzyme, preventing overproduction.</p>`,
        `<ul><li>Many drugs are enzyme inhibitors: ACE inhibitors ("-pril"), statins (HMG-CoA reductase, competitive), allopurinol (xanthine oxidase), aspirin and NSAIDs (COX), PPIs (H<sup>+</sup>/K<sup>+</sup>-ATPase).</li>
         <li><b>Methanol or ethylene glycol poisoning</b>: fomepizole (or ethanol) competitively inhibits alcohol dehydrogenase, so the toxic alcohol is excreted before it is converted to toxic acids.</li>
         <li>Aspirin's irreversible platelet COX inhibition lasts the life of the platelet (7 to 10 days), so it is often held before surgery per the surgeon's orders.</li>
         <li><b>Organophosphate poisoning</b> (some pesticides): acetylcholinesterase inhibited → excess acetylcholine (SLUDGE: salivation, lacrimation, urination, defecation, GI upset, emesis). Treat with atropine and pralidoxime.</li></ul>`,
        `<p>In Lineweaver-Burk plots, competitive inhibition raises apparent K<sub>m</sub> (same y-intercept 1/V<sub>max</sub>); pure noncompetitive inhibition lowers V<sub>max</sub> with unchanged K<sub>m</sub>; uncompetitive inhibitors bind only ES and lower both (parallel lines); mixed inhibition alters both unequally. Many "noncompetitive" drugs are actually mixed. Mechanism-based (suicide) inhibitors such as clavulanic acid (β-lactamase) and the MAO-B inhibitor selegiline are processed by the enzyme into a reactive species that covalently inactivates it.</p>`,
      ],
      remember: 'Competitive = Competes for the Chair (active site); more substrate wins. Noncompetitive = sabotages elsewhere; more substrate does not help.',
    },
  ],
  flashcards: [
    { front: 'Enzyme', back: 'Biological catalyst (usually a protein); lowers activation energy; not used up.' },
    { front: 'Active site', back: 'Region of the enzyme where substrate binds and reacts.' },
    { front: 'Lock-and-key model', back: 'Rigid active site fits only the matching substrate.' },
    { front: 'Induced-fit model', back: 'Active site changes shape to fit the substrate as it binds.' },
    { front: 'Cofactor vs coenzyme', back: 'Cofactor: usually a metal ion. Coenzyme: organic, often from a vitamin.' },
    { front: 'NAD+ vitamin source', back: 'Niacin, vitamin B3.' },
    { front: 'FAD vitamin source', back: 'Riboflavin, vitamin B2.' },
    { front: 'Effect of high temperature on enzymes', back: 'Rate drops sharply above the optimum as the enzyme denatures.' },
    { front: 'Substrate saturation', back: 'All active sites full; rate levels off at maximum.' },
    { front: 'Competitive inhibitor', back: 'Binds active site; overcome by more substrate.' },
    { front: 'Noncompetitive inhibitor', back: 'Binds elsewhere, changes shape; not overcome by more substrate.' },
    { front: 'Feedback inhibition', back: 'End product inhibits an early enzyme in the pathway.' },
  ],
};

const questions = [
  { id: 'q-aa-1', lesson: 'amino', level: 1, type: 'mc', tags: [], stem: 'Proteins are built from building blocks called:', choices: ['Sugars', 'Amino acids', 'Fatty acids', 'Nucleotides'], answer: 1, explain: 'Proteins are chains of amino acids.' },
  { id: 'q-aa-2', lesson: 'amino', level: 2, type: 'mc', tags: ['teas'], stem: 'Which group is part of every amino acid?', choices: ['A phosphate group', 'An amino group and a carboxyl group', 'A ring of six carbons', 'A disulfide bond'], answer: 1, explain: 'Every amino acid has -NH2, -COOH, H and an R group on the α-carbon.' },
  { id: 'q-aa-3', lesson: 'amino', level: 3, type: 'mc', tags: [], stem: 'Serine has a -CH2OH side chain. It is classified as:', choices: ['Nonpolar', 'Polar neutral (alcohol)', 'Acidic', 'Basic'], answer: 1, explain: 'An -OH side chain is polar but uncharged.' },
  { id: 'q-aa-4', lesson: 'amino', level: 3, type: 'mc', tags: [], stem: 'Which amino acid has a negatively charged side chain at body pH?', choices: ['Lysine', 'Glutamate', 'Leucine', 'Serine'], answer: 1, explain: 'Glutamate\'s side chain is a carboxylate (-COO−): acidic.' },
  { id: 'q-aa-5', lesson: 'amino', level: 3, type: 'mc', tags: [], stem: 'A peptide bond forms between:', choices: ['Two side chains', 'The carboxyl group of one amino acid and the amino group of the next', 'Two amino groups', 'A sugar and a phosphate'], answer: 1, explain: 'COOH + H2N → amide (C=O-NH) + H2O.' },
  { id: 'q-aa-6', lesson: 'amino', level: 2, type: 'mc', tags: ['teas'], stem: 'An essential amino acid is one that:', choices: ['The body can make', 'Must be obtained from the diet', 'Is found only in plants', 'Has no side chain'], answer: 1, explain: 'Essential amino acids cannot be synthesized in adequate amounts.' },
  { id: 'q-aa-7', lesson: 'amino', level: 4, type: 'mc', tags: ['nclex'], stem: 'A parent of a child with PKU asks which drink to avoid. The nurse identifies:', choices: ['Water', 'Diet soda sweetened with aspartame', 'Apple juice', 'Specialized PKU formula'], answer: 1, explain: 'Aspartame is broken down to phenylalanine, which children with PKU cannot metabolize.' },
  { id: 'q-aa-8', lesson: 'amino', level: 4, type: 'mc', tags: ['nclex'], stem: 'Which food is safe for a client with celiac disease?', choices: ['Whole wheat bread', 'Barley soup', 'Rice with grilled chicken', 'Rye crackers'], answer: 2, explain: 'Wheat, barley and rye contain gluten; rice and plain meat do not.' },
  { id: 'q-aa-9', lesson: 'amino', level: 5, type: 'mc', tags: [], stem: 'Which amino acid is most often a catalytic acid-base residue because its side-chain pKa is near physiological pH?', choices: ['Lysine', 'Histidine', 'Arginine', 'Leucine'], answer: 1, explain: 'Histidine\'s imidazole (pKa about 6) can readily donate or accept a proton at pH 7.' },
  { id: 'q-aa-10', lesson: 'amino', level: 3, type: 'sata', tags: [], stem: 'Select all amino acids with nonpolar side chains.', choices: ['Valine', 'Phenylalanine', 'Serine', 'Methionine', 'Aspartate'], answer: [0, 1, 3], explain: 'Valine (hydrocarbon), phenylalanine (aromatic), methionine (sulfide) are nonpolar. Serine is polar; aspartate is acidic.' },
  { id: 'q-ps-1', lesson: 'structure', level: 1, type: 'mc', tags: [], stem: 'Cooking an egg white turns it from clear to white because the proteins:', choices: ['Turn into sugar', 'Unfold and clump (denature)', 'Evaporate', 'Become DNA'], answer: 1, explain: 'Heat denatures the proteins, changing their shape so they tangle together.' },
  { id: 'q-ps-2', lesson: 'structure', level: 2, type: 'mc', tags: ['teas'], stem: 'The primary structure of a protein is its:', choices: ['3-D shape', 'Amino acid sequence', 'α-helix', 'Number of chains'], answer: 1, explain: 'Primary = sequence of amino acids.' },
  { id: 'q-ps-3', lesson: 'structure', level: 3, type: 'mc', tags: [], stem: 'α-helices and β-sheets are held together mainly by:', choices: ['Disulfide bonds', 'Hydrogen bonds between backbone atoms', 'Ionic bonds between side chains', 'Peptide bonds'], answer: 1, explain: 'Secondary structure comes from H-bonds between backbone C=O and N-H groups.' },
  { id: 'q-ps-4', lesson: 'structure', level: 3, type: 'mc', tags: [], stem: 'Which interaction is covalent and found in tertiary structure?', choices: ['Salt bridge', 'Hydrophobic interaction', 'Disulfide bond', 'Hydrogen bond'], answer: 2, explain: 'Disulfide bonds (-S-S-) link cysteine side chains covalently.' },
  { id: 'q-ps-5', lesson: 'structure', level: 3, type: 'mc', tags: [], stem: 'Hemoglobin has four polypeptide chains. This is its:', choices: ['Primary structure', 'Secondary structure', 'Tertiary structure', 'Quaternary structure'], answer: 3, explain: 'Quaternary structure describes multiple chains assembled together.' },
  { id: 'q-ps-6', lesson: 'structure', level: 3, type: 'mc', tags: [], stem: 'Which is a fibrous protein?', choices: ['Hemoglobin', 'Insulin', 'Collagen', 'Amylase'], answer: 2, explain: 'Collagen is long, insoluble and structural.' },
  { id: 'q-ps-7', lesson: 'structure', level: 3, type: 'mc', tags: [], stem: 'Which is NOT a denaturing agent?', choices: ['Heat', 'Heavy metal ions', 'Strong acid', 'Gentle cooling to 4 °C'], answer: 3, explain: 'Refrigeration preserves proteins; heat, extreme pH and heavy metals denature them.' },
  { id: 'q-ps-8', lesson: 'structure', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client with sickle cell disease is admitted in crisis. Which intervention is a priority?', choices: ['Restrict fluids', 'IV hydration, oxygen as needed and pain management', 'Apply ice packs to painful joints', 'Encourage vigorous exercise'], answer: 1, explain: 'Hydration and oxygen reduce sickling; cold causes vasoconstriction and worsens it.' },
  { id: 'q-ps-9', lesson: 'structure', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client\'s albumin is 2.1 g/dL. The nurse expects:', choices: ['Edema from low oncotic pressure', 'Dehydration only', 'Hyperglycemia', 'Elevated hemoglobin'], answer: 0, explain: 'Albumin holds fluid in vessels; low levels let fluid leak into tissues. Highly protein-bound drugs may also have stronger effects.' },
  { id: 'q-ps-10', lesson: 'structure', level: 5, type: 'mc', tags: [], stem: 'Anfinsen\'s ribonuclease experiment demonstrated that:', choices: ['Proteins need DNA to fold', 'A protein\'s amino acid sequence contains the information for its native fold', 'Denaturation is always irreversible', 'Disulfide bonds form randomly'], answer: 1, explain: 'After removing denaturant and reducing agent, RNase refolded and regained activity, showing the sequence encodes the structure.' },
  { id: 'q-ps-11', lesson: 'structure', level: 2, type: 'mc', tags: [], stem: 'Antibodies are proteins whose main function is:', choices: ['Storage', 'Protection', 'Contraction', 'Structure'], answer: 1, explain: 'Antibodies protect by binding foreign molecules.' },
  { id: 'q-en2-1', lesson: 'enzymes', level: 1, type: 'mc', tags: [], stem: 'An enzyme in your saliva starts breaking down bread. Enzymes are:', choices: ['Helpers that speed up reactions', 'Types of sugar', 'Fats', 'Waste products'], answer: 0, explain: 'Enzymes are catalysts; salivary amylase begins starch digestion.' },
  { id: 'q-en2-2', lesson: 'enzymes', level: 2, type: 'mc', tags: ['teas'], stem: 'Enzymes speed up reactions by:', choices: ['Increasing temperature', 'Lowering activation energy', 'Being consumed', 'Changing ΔG'], answer: 1, explain: 'They provide a lower-energy pathway.' },
  { id: 'q-en2-3', lesson: 'enzymes', level: 3, type: 'mc', tags: [], stem: 'The induced-fit model says the active site:', choices: ['Is rigid and never changes', 'Changes shape to fit the substrate as it binds', 'Binds any molecule', 'Is outside the enzyme'], answer: 1, explain: 'Binding causes a conformational change that wraps the active site around the substrate.' },
  { id: 'q-en2-4', lesson: 'enzymes', level: 3, type: 'mc', tags: [], stem: 'The coenzyme FAD is made from which vitamin?', choices: ['Niacin (B3)', 'Riboflavin (B2)', 'Vitamin C', 'Vitamin K'], answer: 1, explain: 'FAD = flavin adenine dinucleotide, from riboflavin (B2). NAD+ comes from niacin (B3).' },
  { id: 'q-en2-5', lesson: 'enzymes', level: 3, type: 'mc', tags: [], stem: 'Adding much more substrate overcomes which type of inhibition?', choices: ['Competitive', 'Noncompetitive', 'Irreversible', 'Heavy metal'], answer: 0, explain: 'Substrate outcompetes the inhibitor for the active site.' },
  { id: 'q-en2-6', lesson: 'enzymes', level: 3, type: 'mc', tags: [], stem: 'At very high substrate concentration, the reaction rate levels off because:', choices: ['The enzyme is denatured', 'All active sites are occupied (saturation)', 'The substrate is an inhibitor', 'Products are destroyed'], answer: 1, explain: 'The enzyme is working at maximum capacity.' },
  { id: 'q-en2-7', lesson: 'enzymes', level: 3, type: 'mc', tags: [], stem: 'Pepsin works best at pH 2. In the small intestine (pH 8) it:', choices: ['Works faster', 'Loses activity because its shape and charges change', 'Becomes trypsin', 'Is unaffected'], answer: 1, explain: 'Each enzyme has an optimum pH; far from it, the active site loses shape.' },
  { id: 'q-en2-8', lesson: 'enzymes', level: 4, type: 'mc', tags: ['nclex'], stem: 'Fomepizole treats ethylene glycol poisoning by:', choices: ['Neutralizing the acid directly', 'Competitively inhibiting alcohol dehydrogenase', 'Increasing urine pH only', 'Binding heavy metals'], answer: 1, explain: 'Blocking alcohol dehydrogenase prevents conversion to toxic metabolites; the parent compound is excreted or dialyzed.' },
  { id: 'q-en2-9', lesson: 'enzymes', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client with alcohol use disorder arrives confused. Before IV dextrose, the nurse anticipates giving:', choices: ['Vitamin K', 'Thiamine (B1)', 'Vitamin C', 'Iron'], answer: 1, explain: 'Thiamine is a coenzyme for glucose metabolism; giving glucose first can precipitate Wernicke encephalopathy.' },
  { id: 'q-en2-10', lesson: 'enzymes', level: 5, type: 'mc', tags: [], stem: 'A competitive inhibitor changes Michaelis-Menten parameters by:', choices: ['Lowering Vmax, Km unchanged', 'Raising apparent Km, Vmax unchanged', 'Lowering both equally', 'No change in either'], answer: 1, explain: 'More substrate is needed to reach half Vmax, but Vmax is still achievable at saturating [S].' },
  { id: 'q-en2-11', lesson: 'enzymes', level: 3, type: 'sata', tags: [], stem: 'Select all factors that change enzyme activity.', choices: ['Temperature', 'pH', 'Substrate concentration', 'Inhibitors', 'The color of the container'], answer: [0, 1, 2, 3], explain: 'Temperature, pH, [S] and inhibitors all affect activity.' },
];

const glossary = [
  { term: 'Amino acid', say: 'uh-MEE-noh AS-id', parts: 'amine + acid', def: 'Building block of proteins with -NH2, -COOH and a side chain.', lesson: 'amino' },
  { term: 'Side chain', say: 'SIDE CHAYN', parts: '', def: 'R group that differs among amino acids.', lesson: 'amino' },
  { term: 'Peptide bond', say: 'PEP-tide BOND', parts: 'peptos (digested)', def: 'Amide bond linking amino acids.', lesson: 'amino' },
  { term: 'Polypeptide', say: 'pol-ee-PEP-tide', parts: 'poly- (many) + peptide', def: 'Chain of many amino acids.', lesson: 'amino' },
  { term: 'Gluten', say: 'GLOO-ten', parts: 'gluten (glue)', def: 'Elastic protein complex from wheat, barley and rye.', lesson: 'amino' },
  { term: 'Denaturation', say: 'dee-nay-chur-AY-shun', parts: 'de- (remove) + nature', def: 'Loss of protein shape and function.', lesson: 'structure' },
  { term: 'Disulfide bond', say: 'dy-SUL-fide', parts: 'di- (two) + sulfide', def: 'Covalent S-S bond between cysteines.', lesson: 'structure' },
  { term: 'Globular protein', say: 'GLOB-yoo-ler', parts: 'globulus (small ball)', def: 'Compact, water-soluble, functional protein.', lesson: 'structure' },
  { term: 'Fibrous protein', say: 'FY-brus', parts: 'fibra (fiber)', def: 'Long, insoluble, structural protein.', lesson: 'structure' },
  { term: 'Substrate', say: 'SUB-strate', parts: 'sub- (under) + stratum (layer)', def: 'Molecule an enzyme acts on.', lesson: 'enzymes' },
  { term: 'Active site', say: 'AK-tiv SITE', parts: '', def: 'Pocket where substrate binds and reacts.', lesson: 'enzymes' },
  { term: 'Coenzyme', say: 'koh-EN-zime', parts: 'co- (with) + enzyme', def: 'Organic helper molecule, often from a vitamin.', lesson: 'enzymes' },
  { term: 'Cofactor', say: 'KOH-fak-ter', parts: 'co- + factor', def: 'Non-protein helper, often a metal ion.', lesson: 'enzymes' },
  { term: 'Competitive inhibitor', say: 'kum-PET-ih-tiv', parts: '', def: 'Blocks the active site; overcome by more substrate.', lesson: 'enzymes' },
  { term: 'Allosteric', say: 'al-oh-STAIR-ik', parts: 'allos (other) + stereos (solid)', def: 'Binding at a site other than the active site.', lesson: 'enzymes' },
];

const spicy = {
  'four-levels': 'A protein\'s primary structure is the dating profile. Tertiary structure is how it actually shows up. Denaturation is it showing up after a 41 °C fever.',
  'inhibition': 'A competitive inhibitor is the ex who keeps sitting in your seat. A noncompetitive inhibitor just ruins the mood from across the room.',
};

export default {
  id: 'proteins',
  title: 'Proteins and Enzymes',
  intro: 'Proteins do almost every job in the body. This unit covers amino acids and peptide bonds, the four levels of protein structure and what destroys them, protein functions, and how enzymes work, what helps them, and how drugs block them.',
  lessons: [amino, structure, enzymes],
  questions,
  glossary,
  spicy,
};
