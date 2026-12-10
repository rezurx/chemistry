// Unit 11: Nucleic Acids and Protein Synthesis (Frost & Deal ch. 11; her Exam 4).
// Emphasis from her instructor: nucleotide vs nucleoside; purines (A, G) and pyrimidines (C, T, U);
// base pairing and complementary strands; transcription; translation and the codon table (sample:
// AGC GGU AAA CAC → Ser-Gly-Lys-His); mutations and mutagens (sodium nitrite); viruses.

const nucleotides = {
  id: 'nucleotides',
  title: 'Nucleotides, DNA and RNA',
  summary: 'DNA and RNA are chains of nucleotides. Base pairing lets one strand serve as a template for its partner.',
  objectives: [
    'Name the three parts of a nucleotide and distinguish a nucleoside.',
    'Classify bases as purines or pyrimidines.',
    'Compare DNA and RNA.',
    'Write a complementary strand using base-pairing rules.',
  ],
  sections: [
    {
      id: 'nucleotide-parts',
      title: 'Nucleotides and nucleosides',
      figure: 'nucleotide',
      levels: [
        `<p>DNA is the instruction book for building you. It's written with only four letters: A, T, G and C. Each letter is a small piece called a nucleotide, and millions of them link together in a long chain.</p>`,
        `<p>A <b>nucleotide</b> has three parts: a <b>phosphate group</b>, a <b>five-carbon sugar</b> (ribose or deoxyribose), and a <b>nitrogenous base</b>.</p>
         <p>A <b>nucleoside</b> is just the sugar + base (no phosphate). Adding phosphate makes it a nucleotide.</p>
         <p><b>Bases</b>:</p>
         <ul><li><b>Purines</b> (two rings): <b>adenine (A)</b>, <b>guanine (G)</b>.</li>
         <li><b>Pyrimidines</b> (one ring): <b>cytosine (C)</b>, <b>thymine (T)</b> (DNA only), <b>uracil (U)</b> (RNA only).</li></ul>`,
        `<p><b>Building the chain</b>: nucleotides link by <b>phosphodiester bonds</b> between the phosphate on the 5' carbon of one sugar and the 3' -OH of the next (a condensation). This makes an alternating <b>sugar-phosphate backbone</b> with bases sticking out. Strands have direction: a <b>5' end</b> (free phosphate) and a <b>3' end</b> (free -OH). Sequences are written 5' → 3'.</p>
         <p><b>Naming</b>: nucleosides: adenosine, guanosine, cytidine, thymidine, uridine (deoxy- in DNA). Nucleotides: adenosine monophosphate (AMP), and so on. ATP is a ribonucleotide with three phosphates.</p>
         <table><tr><th></th><th>DNA</th><th>RNA</th></tr>
         <tr><td>Sugar</td><td>deoxyribose (no 2' -OH)</td><td>ribose</td></tr>
         <tr><td>Bases</td><td>A, G, C, <b>T</b></td><td>A, G, C, <b>U</b></td></tr>
         <tr><td>Strands</td><td>double helix</td><td>usually single</td></tr>
         <tr><td>Job</td><td>stores genetic information</td><td>carries and uses it (mRNA, tRNA, rRNA)</td></tr></table>`,
        `<ul><li>Many antiviral and cancer drugs are <b>nucleoside analogs</b>: acyclovir (herpes), zidovudine and tenofovir (HIV), remdesivir, 5-fluorouracil and gemcitabine (cancer). They are mistaken for real nucleotides and stop or corrupt chain building.</li>
         <li>Purines are broken down to <b>uric acid</b>; high cell turnover (chemotherapy, tumor lysis syndrome) can cause hyperuricemia and gout or kidney injury. Allopurinol and hydration help prevent it.</li></ul>`,
        `<p>DNA is chemically stable because deoxyribose lacks the 2'-OH that lets RNA cleave itself by intramolecular transesterification; this partly explains why DNA, not RNA, became the long-term genetic store. Thymine (5-methyluracil) replaces uracil in DNA so that cytosine deamination (C → U, about 100 events per cell per day) is recognizable and repairable by uracil-DNA glycosylase. Modified nucleosides (N1-methylpseudouridine) in mRNA vaccines reduce innate immune sensing through Toll-like receptors and increase translation, work recognized by the 2023 Nobel Prize.</p>`,
      ],
      remember: 'Purines are "Pure As Gold" (A, G; two rings). Pyrimidines "CUT the Py" (C, U, T; one ring). NucleoTide has the phosphaTe.',
    },
    {
      id: 'base-pairing',
      title: 'Base pairing and the double helix',
      practice: ['complement'],
      levels: [
        `<p>The two sides of DNA are like a zipper. Each tooth on one side only fits one kind of tooth on the other side: A always fits with T, and G always fits with C. So if you know one side, you know the other.</p>`,
        `<p>DNA is a <b>double helix</b>: two strands twisted together, with bases paired in the middle and backbones on the outside.</p>
         <p><b>Complementary base pairs</b>: <b>A pairs with T</b> (2 hydrogen bonds); <b>G pairs with C</b> (3 hydrogen bonds). In RNA, A pairs with U.</p>
         <p>A purine always pairs with a pyrimidine, which keeps the helix the same width.</p>`,
        `<p><b>Writing a complementary strand</b>: swap each base for its partner and reverse the direction (strands are <b>antiparallel</b>).</p>
         <p>Template 5'-ATGCCG-3' → complement 3'-TACGGC-5', usually rewritten 5'-CGGCAT-3'.</p>
         <p><b>Chargaff's rule</b>: in double-stranded DNA, %A = %T and %G = %C. If DNA is 30% A, it is 30% T, leaving 40% for G + C, so 20% G and 20% C.</p>
         <p>G-C pairs have 3 H-bonds, so DNA rich in G-C is harder to separate (higher melting temperature).</p>
         <p><b>Replication</b>: helicase unzips the strands, and DNA polymerase builds a new complementary strand on each one. Each new DNA has one old and one new strand (<b>semiconservative</b>).</p>`,
        `<ul><li>PCR testing (COVID-19, infections, genetic tests) copies DNA using base pairing and heat cycles.</li>
         <li>Many chemotherapy drugs block DNA replication and so harm fast-dividing normal cells too: hair follicles, GI lining, bone marrow (watch for neutropenia, infection precautions).</li></ul>`,
        `<p>Base stacking (London and π interactions between adjacent pairs), not hydrogen bonding alone, provides most of the helix's stability, and stacking free energies are sequence dependent (nearest-neighbor model used to predict primer melting temperatures). B-DNA has about 10.5 base pairs per turn with major and minor grooves; proteins read sequence largely through major-groove hydrogen-bond patterns. Replication fidelity (about 1 error per 10<sup>9</sup> to 10<sup>10</sup> bases) comes from base selection, 3'→5' exonuclease proofreading and mismatch repair; defects in mismatch repair genes cause Lynch syndrome.</p>`,
      ],
      remember: 'Apples in the Tree, Car in the Garage (A-T, C-G). RNA: A-U.',
    },
  ],
  flashcards: [
    { front: 'Three parts of a nucleotide', back: 'Phosphate, five-carbon sugar, nitrogenous base.' },
    { front: 'Nucleoside vs nucleotide', back: 'Nucleoside = sugar + base. Nucleotide = sugar + base + phosphate.' },
    { front: 'Purines', back: 'Adenine and guanine (two rings).' },
    { front: 'Pyrimidines', back: 'Cytosine, thymine, uracil (one ring).' },
    { front: 'Base unique to RNA', back: 'Uracil (replaces thymine).' },
    { front: 'DNA sugar vs RNA sugar', back: 'Deoxyribose (DNA); ribose (RNA).' },
    { front: 'DNA base pairs', back: 'A-T (2 H-bonds), G-C (3 H-bonds).' },
    { front: 'Bond linking nucleotides', back: 'Phosphodiester bond.' },
    { front: 'Chargaff\'s rule', back: '%A = %T and %G = %C in double-stranded DNA.' },
    { front: 'Antiparallel', back: 'The two DNA strands run in opposite directions (5\'→3\' and 3\'→5\').' },
  ],
};

const synthesis = {
  id: 'protein-synthesis',
  title: 'Transcription and translation',
  summary: 'DNA is transcribed into mRNA, and mRNA is translated three bases at a time into a protein.',
  objectives: [
    'Describe transcription and the role of RNA polymerase.',
    'Describe translation, codons, anticodons, tRNA and ribosomes.',
    'Use the codon table to translate an mRNA sequence.',
  ],
  sections: [
    {
      id: 'transcription',
      title: 'Transcription: DNA to mRNA',
      figure: 'dogma',
      levels: [
        `<p>DNA is the master cookbook kept safe in the library (the nucleus). You can't take it out, so you copy one recipe onto a note card (mRNA) and take that to the kitchen (the ribosome).</p>`,
        `<p>The <b>central dogma</b>: <b>DNA → RNA → protein</b>.</p>
         <p><b>Transcription</b> happens in the nucleus. <b>RNA polymerase</b> unwinds a gene and builds a <b>messenger RNA (mRNA)</b> strand complementary to the DNA <b>template strand</b>, using U instead of T.</p>`,
        `<p><b>Steps</b>: (1) RNA polymerase binds a <b>promoter</b> and opens the DNA; (2) it reads the template strand 3' → 5' and builds mRNA 5' → 3', pairing A-U, T-A, G-C, C-G; (3) it stops at a termination signal and releases the mRNA.</p>
         <p>Example: DNA template 3'-TACGGATTC-5' → mRNA 5'-AUGCCUAAG-3'. The mRNA has the same sequence as the DNA <b>coding (informational) strand</b>, with U for T.</p>
         <p><b>Processing</b> (in eukaryotes): a 5' cap and poly-A tail are added, and <b>introns</b> (noncoding) are spliced out, leaving <b>exons</b> joined together.</p>
         <p><b>Three kinds of RNA</b>: <b>mRNA</b> carries the code; <b>tRNA</b> carries amino acids and has an <b>anticodon</b>; <b>rRNA</b> forms the ribosome with proteins.</p>`,
        `<ul><li>mRNA vaccines deliver mRNA (in lipid nanoparticles) that cells translate into a viral protein to train the immune system; the mRNA does not enter the nucleus or change DNA.</li>
         <li>Rifampin (tuberculosis) blocks bacterial RNA polymerase; teach that it turns urine, sweat and tears orange-red and can stain contact lenses.</li></ul>`,
        `<p>Eukaryotic transcription requires general transcription factors (TFIID binding the TATA box via TBP) and is regulated by enhancers, chromatin state and Mediator. RNA polymerase II's C-terminal domain phosphorylation (Ser5 at initiation, Ser2 during elongation) coordinates capping, splicing and polyadenylation. α-Amanitin from Amanita mushrooms inhibits RNA polymerase II and causes delayed fulminant liver failure.</p>`,
      ],
      remember: 'TRANSCRIPTION = same language (nucleic acid to nucleic acid), like transcribing notes. Swap T for U.',
    },
    {
      id: 'translation',
      title: 'Translation: mRNA to protein',
      practice: ['translate'],
      levels: [
        `<p>The ribosome reads the recipe card three letters at a time. Each three-letter "word" means one amino acid. Little delivery trucks (tRNA) bring the right amino acid for each word, and the ribosome snaps them together into a chain.</p>`,
        `<p><b>Translation</b> happens at <b>ribosomes</b> in the cytoplasm. The mRNA is read in <b>codons</b>: groups of <b>three bases</b> that each specify one amino acid.</p>
         <ul><li><b>AUG</b> = start codon (methionine).</li>
         <li><b>UAA, UAG, UGA</b> = stop codons (no amino acid).</li></ul>
         <p>Each <b>tRNA</b> carries one amino acid and has an <b>anticodon</b> that pairs with the mRNA codon.</p>`,
        `<p><b>Steps</b>: (1) <b>Initiation</b>: the ribosome assembles on the mRNA at AUG with the methionine tRNA. (2) <b>Elongation</b>: each new tRNA pairs with the next codon; the ribosome forms a peptide bond and moves along by one codon. (3) <b>Termination</b>: at a stop codon, the chain is released.</p>
         <p><b>Using the codon table</b>: find the first base on the left, the second across the top, the third on the right. Your instructor's sample: mRNA <b>AGC GGU AAA CAC</b> → <b>Ser-Gly-Lys-His</b>.</p>
         <p><b>Anticodons</b> are complementary to codons: codon 5'-GGU-3' pairs with anticodon 3'-CCA-5'.</p>
         <p>The code is <b>redundant</b> (61 codons for 20 amino acids, so most amino acids have several codons) but <b>unambiguous</b> (each codon means only one amino acid), and nearly <b>universal</b> across life.</p>`,
        `<ul><li>Many antibiotics target bacterial ribosomes, which differ from ours: tetracyclines, aminoglycosides (gentamicin: monitor peak/trough levels, hearing and kidney function), macrolides (azithromycin) and linezolid.</li>
         <li>Doxycycline and other tetracyclines bind calcium; avoid dairy and antacids near doses, and avoid in children under 8 and pregnancy (tooth staining).</li></ul>`,
        `<p>Wobble pairing at the codon's third position (Crick, 1966) lets one tRNA read several codons; inosine in anticodons pairs with U, C or A. The ribosome is a ribozyme: the peptidyl transferase center is composed of rRNA (23S/28S), with no protein near the active site, supporting the RNA world hypothesis. Accuracy (about 1 error per 10<sup>4</sup> amino acids) relies on aminoacyl-tRNA synthetase proofreading and kinetic proofreading during tRNA selection; aminoglycosides bind the decoding center (A site of 16S rRNA) and induce misreading.</p>`,
      ],
      remember: 'TRANSLATION = changing languages (nucleic acid to protein). Three bases = one codon = one amino acid. AUG starts; UAA, UAG, UGA stop ("U Are Away, U Are Gone, U Go Away").',
    },
  ],
  flashcards: [
    { front: 'Central dogma', back: 'DNA → RNA → protein.' },
    { front: 'Transcription', back: 'DNA → mRNA in the nucleus, by RNA polymerase.' },
    { front: 'Translation', back: 'mRNA → protein at the ribosome.' },
    { front: 'Codon', back: 'Three mRNA bases coding one amino acid.' },
    { front: 'Anticodon', back: 'Three tRNA bases complementary to a codon.' },
    { front: 'Start codon', back: 'AUG (methionine).' },
    { front: 'Stop codons', back: 'UAA, UAG, UGA.' },
    { front: 'mRNA, tRNA, rRNA roles', back: 'mRNA carries code; tRNA brings amino acids; rRNA forms ribosomes.' },
    { front: 'Introns vs exons', back: 'Introns are removed; exons are kept and joined.' },
    { front: 'AGC GGU AAA CAC translates to', back: 'Ser-Gly-Lys-His.' },
  ],
};

const mutations = {
  id: 'mutations-viruses',
  title: 'Mutations and viruses',
  summary: 'Changes in DNA sequence can change proteins. Viruses hijack the cell\'s machinery to copy themselves.',
  objectives: [
    'Describe point (substitution) and frameshift mutations and their effects.',
    'Name common mutagens, including sodium nitrite.',
    'Describe how viruses (including retroviruses) replicate.',
  ],
  sections: [
    {
      id: 'mutations',
      title: 'Mutations and mutagens',
      levels: [
        `<p>A mutation is a typo in the DNA instruction book. Some typos don't matter ("colour" vs "color"). Some change the meaning. Some scramble every word after them.</p>`,
        `<p>A <b>mutation</b> is a change in the DNA base sequence.</p>
         <ul><li><b>Substitution (point) mutation</b>: one base swapped for another.</li>
         <li><b>Frameshift mutation</b>: a base inserted or deleted, shifting every codon after it.</li></ul>
         <p><b>Mutagens</b> are agents that cause mutations: radiation (UV light, X-rays), and chemicals such as <b>sodium nitrite</b> (in cured meats), benzene, and cigarette smoke chemicals.</p>`,
        `<p><b>Effects of substitutions</b>:</p>
         <ul><li><b>Silent</b>: new codon codes the same amino acid (GGU → GGC, both glycine). No change.</li>
         <li><b>Missense</b>: a different amino acid. Sickle cell: GAG → GUG changes glutamate to valine.</li>
         <li><b>Nonsense</b>: creates a stop codon, cutting the protein short.</li></ul>
         <p><b>Frameshifts</b> usually change every amino acid after the mutation and often create an early stop codon, so they are usually severe. Inserting or deleting 3 bases removes or adds one amino acid without shifting the frame (as in the most common cystic fibrosis mutation, ΔF508).</p>
         <p><b>How sodium nitrite works</b>: nitrite forms nitrous acid, which <b>deaminates</b> bases (removes -NH<sub>2</sub>), turning cytosine into uracil, so C-G pairs become T-A after replication. In the stomach nitrites can also form carcinogenic nitrosamines.</p>
         <p>Mutations in body cells can lead to cancer; mutations in egg or sperm cells can be inherited (genetic diseases).</p>`,
        `<ul><li>UV exposure causes thymine dimers; teach sunscreen (SPF 30 or higher), protective clothing and avoiding tanning beds. Xeroderma pigmentosum is a defect in repairing these.</li>
         <li>Radiation safety: time, distance and shielding (from the atoms unit). Pregnant staff should avoid unnecessary exposure.</li>
         <li>Many chemotherapy drugs are themselves mutagens (alkylating agents); handle as hazardous drugs with chemo gloves and gowns.</li></ul>`,
        `<p>Point mutation spectra are mutagen-specific "signatures" (COSMIC mutational signatures): UV gives C→T at dipyrimidines, tobacco gives C→A (G→T) transversions, and APOBEC enzymes give C→T/G in TCW motifs. Cells repair damage through base excision, nucleotide excision, mismatch repair, and homologous recombination or nonhomologous end joining for double-strand breaks; BRCA1/2-deficient tumors depend on PARP-mediated repair, the basis of synthetic lethality with PARP inhibitors (olaparib).</p>`,
      ],
      remember: 'Silent = same amino acid. Missense = different one. Nonsense = stop. Frameshift = everything after is scrambled.',
    },
    {
      id: 'viruses',
      title: 'Viruses',
      levels: [
        `<p>A virus is like a thief carrying only a recipe. It can't do anything alone. It sneaks into your cell and tricks the cell's kitchen into cooking thousands of copies of the virus.</p>`,
        `<p>A <b>virus</b> is genetic material (DNA or RNA) in a protein coat (capsid), sometimes with a lipid envelope. It is not a cell and cannot reproduce on its own.</p>
         <p>Viruses attach to a host cell, inject or release their genes, use the cell's enzymes and ribosomes to make viral parts, assemble new viruses and release them.</p>`,
        `<p><b>Retroviruses</b> (such as <b>HIV</b>) carry RNA and the enzyme <b>reverse transcriptase</b>, which makes DNA from the viral RNA (reversing the usual DNA → RNA direction). The viral DNA is inserted into the host's DNA (integrase), and the cell then transcribes it to make new viruses.</p>
         <p>Antibiotics do not work on viruses; antiviral drugs target viral enzymes (reverse transcriptase, protease, integrase, polymerase) or entry.</p>
         <p>Vaccines train the immune system using inactivated virus, viral proteins, or mRNA that codes a viral protein.</p>`,
        `<ul><li>Teach clients not to request antibiotics for colds and flu (viral); overuse drives antibiotic resistance.</li>
         <li>HIV antiretroviral therapy combines drugs from different classes; adherence is critical to keep viral load undetectable (undetectable = untransmittable, U=U).</li>
         <li>Envelope lipids make many viruses vulnerable to alcohol hand rubs; non-enveloped viruses (norovirus) need soap and water and bleach-based cleaning.</li></ul>`,
        `<p>Reverse transcriptase lacks proofreading (error rate about 1 in 10<sup>4</sup> to 10<sup>5</sup>), so HIV generates every possible single point mutation daily in an infected person, which is why monotherapy fails and combination therapy is required. Nucleoside reverse transcriptase inhibitors lack a 3'-OH and act as chain terminators; non-nucleoside inhibitors bind an allosteric pocket. About 8% of the human genome derives from ancient retroviral insertions (endogenous retroviruses), and the syncytin genes needed for placental development are co-opted retroviral envelope genes.</p>`,
      ],
      remember: 'Retro = backward: RNA → DNA by reverse transcriptase.',
    },
  ],
  flashcards: [
    { front: 'Mutation', back: 'Change in the DNA base sequence.' },
    { front: 'Substitution (point) mutation', back: 'One base replaced by another.' },
    { front: 'Frameshift mutation', back: 'Insertion or deletion that shifts the reading frame.' },
    { front: 'Silent mutation', back: 'Codon changes but codes the same amino acid.' },
    { front: 'Nonsense mutation', back: 'Creates a stop codon.' },
    { front: 'How sodium nitrite causes mutations', back: 'Forms nitrous acid, which deaminates bases (C → U).' },
    { front: 'Virus', back: 'DNA or RNA in a protein coat; replicates only inside host cells.' },
    { front: 'Reverse transcriptase', back: 'Retroviral enzyme that makes DNA from RNA (HIV).' },
  ],
};

const questions = [
  { id: 'q-nu-1', lesson: 'nucleotides', level: 1, type: 'mc', tags: [], stem: 'DNA is best described as:', choices: ['The body\'s instruction book', 'A type of sugar for energy', 'A fat that stores energy', 'A vitamin'], answer: 0, explain: 'DNA stores the instructions for making proteins.' },
  { id: 'q-nu-2', lesson: 'nucleotides', level: 2, type: 'mc', tags: ['teas'], stem: 'Which base is found in RNA but not DNA?', choices: ['Adenine', 'Thymine', 'Uracil', 'Guanine'], answer: 2, explain: 'RNA uses uracil in place of thymine.' },
  { id: 'q-nu-3', lesson: 'nucleotides', level: 2, type: 'mc', tags: ['teas'], stem: 'In DNA, adenine pairs with:', choices: ['Cytosine', 'Guanine', 'Thymine', 'Uracil'], answer: 2, explain: 'A-T and G-C.' },
  { id: 'q-nu-4', lesson: 'nucleotides', level: 3, type: 'mc', tags: [], stem: 'Which are purines?', choices: ['Cytosine and thymine', 'Adenine and guanine', 'Uracil and cytosine', 'Thymine and uracil'], answer: 1, explain: 'Purines (two rings): A and G.' },
  { id: 'q-nu-5', lesson: 'nucleotides', level: 3, type: 'mc', tags: [], stem: 'A nucleoside contains:', choices: ['Sugar, base and phosphate', 'Sugar and base only', 'Base and phosphate only', 'Two bases'], answer: 1, explain: 'Nucleoside = sugar + base. Add phosphate for a nucleotide.' },
  { id: 'q-nu-6', lesson: 'nucleotides', level: 3, type: 'mc', tags: [], stem: 'The complementary strand of 5\'-AGTC-3\' is:', choices: ['3\'-TCAG-5\'', '3\'-AGTC-5\'', '3\'-UCAG-5\'', '5\'-TCAG-3\''], answer: 0, explain: 'A-T, G-C, T-A, C-G, running antiparallel.' },
  { id: 'q-nu-7', lesson: 'nucleotides', level: 3, type: 'mc', tags: [], stem: 'A DNA sample is 22% guanine. What percent is thymine?', choices: ['22%', '28%', '44%', '56%'], answer: 1, explain: 'G = C = 22% (44% total). A + T = 56%, so T = 28%.' },
  { id: 'q-nu-8', lesson: 'nucleotides', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client receiving chemotherapy for leukemia is at risk for tumor lysis syndrome. Which lab is most related to nucleic acid breakdown?', choices: ['Uric acid', 'Albumin', 'Glucose', 'Cholesterol'], answer: 0, explain: 'Purines from dying cells are broken down to uric acid, which can cause kidney injury.' },
  { id: 'q-nu-9', lesson: 'nucleotides', level: 5, type: 'mc', tags: [], stem: 'Why does DNA use thymine instead of uracil?', choices: ['Thymine pairs with guanine', 'So deamination of cytosine to uracil can be recognized as damage and repaired', 'Uracil cannot form hydrogen bonds', 'Thymine is a purine'], answer: 1, explain: 'Any U in DNA signals damage (cytosine deamination), which uracil-DNA glycosylase removes.' },
  { id: 'q-nu-10', lesson: 'nucleotides', level: 3, type: 'mc', tags: [], stem: 'Nucleotides in a DNA strand are joined by:', choices: ['Peptide bonds', 'Glycosidic bonds between bases', 'Phosphodiester bonds', 'Hydrogen bonds only'], answer: 2, explain: 'Phosphodiester bonds link the 3\' carbon of one sugar to the 5\' carbon of the next through a phosphate.' },
  { id: 'q-tl-1', lesson: 'protein-synthesis', level: 1, type: 'mc', tags: [], stem: 'Where are proteins built in the cell?', choices: ['Ribosomes', 'Cell membrane', 'Nucleus only', 'Fat droplets'], answer: 0, explain: 'Ribosomes are the protein-building machines.' },
  { id: 'q-tl-2', lesson: 'protein-synthesis', level: 2, type: 'mc', tags: ['teas'], stem: 'Transcription produces:', choices: ['Protein from mRNA', 'mRNA from DNA', 'DNA from DNA', 'Amino acids from glucose'], answer: 1, explain: 'Transcription copies a gene into mRNA.' },
  { id: 'q-tl-3', lesson: 'protein-synthesis', level: 3, type: 'mc', tags: [], stem: 'DNA template 3\'-TACGGA-5\' is transcribed into mRNA:', choices: ['5\'-ATGCCT-3\'', '5\'-AUGCCU-3\'', '5\'-UACGGA-3\'', '5\'-TACGGA-3\''], answer: 1, explain: 'Pair each base (T→A, A→U, C→G, G→C) and use U instead of T.' },
  { id: 'q-tl-4', lesson: 'protein-synthesis', level: 3, type: 'mc', tags: [], stem: 'Using the codon table, AGC GGU AAA CAC translates to:', choices: ['Ser-Gly-Lys-His', 'Arg-Gly-Asn-Gln', 'Ser-Ala-Lys-Pro', 'Thr-Gly-Lys-His'], answer: 0, explain: 'AGC = Ser, GGU = Gly, AAA = Lys, CAC = His.' },
  { id: 'q-tl-5', lesson: 'protein-synthesis', level: 3, type: 'mc', tags: [], stem: 'The anticodon that pairs with codon 5\'-UAC-3\' is:', choices: ['3\'-ATG-5\'', '3\'-AUG-5\'', '3\'-UAC-5\'', '3\'-CAT-5\''], answer: 1, explain: 'U-A, A-U, C-G: anticodon 3\'-AUG-5\' (RNA uses U).' },
  { id: 'q-tl-6', lesson: 'protein-synthesis', level: 2, type: 'mc', tags: [], stem: 'Which codon signals translation to start?', choices: ['UAA', 'AUG', 'UGA', 'GGG'], answer: 1, explain: 'AUG codes methionine and starts translation.' },
  { id: 'q-tl-7', lesson: 'protein-synthesis', level: 3, type: 'mc', tags: [], stem: 'How many bases code for a protein of 100 amino acids (not counting the stop codon)?', choices: ['100', '200', '300', '400'], answer: 2, explain: '3 bases per codon × 100 = 300 bases.' },
  { id: 'q-tl-8', lesson: 'protein-synthesis', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client on gentamicin (which targets bacterial ribosomes) should be monitored for:', choices: ['Hearing loss and kidney function', 'Orange urine', 'Tooth staining', 'Hyperglycemia'], answer: 0, explain: 'Aminoglycosides are ototoxic and nephrotoxic; monitor peak and trough levels, creatinine and hearing.' },
  { id: 'q-tl-9', lesson: 'protein-synthesis', level: 5, type: 'mc', tags: [], stem: 'The ribosome\'s peptidyl transferase activity is catalyzed by:', choices: ['A ribosomal protein', 'Ribosomal RNA (it is a ribozyme)', 'tRNA alone', 'ATP directly'], answer: 1, explain: 'High-resolution structures show only rRNA at the active site, supporting the RNA world hypothesis.' },
  { id: 'q-tl-10', lesson: 'protein-synthesis', level: 4, type: 'mc', tags: [], stem: 'A client worries the mRNA vaccine will change their DNA. The best response:', choices: ['"It does change DNA, but safely."', '"The mRNA stays in the cytoplasm, is translated into a protein, and is broken down; it does not enter the nucleus or alter DNA."', '"It replaces your genes with viral genes."', '"Vaccines contain no genetic material."'], answer: 1, explain: 'mRNA is translated at ribosomes in the cytoplasm and degraded within days.' },
  { id: 'q-mv-1', lesson: 'mutations-viruses', level: 1, type: 'mc', tags: [], stem: 'A mutation is:', choices: ['A change in DNA', 'A new vitamin', 'A type of protein', 'A cell membrane'], answer: 0, explain: 'A mutation is a change ("typo") in the DNA sequence.' },
  { id: 'q-mv-2', lesson: 'mutations-viruses', level: 2, type: 'mc', tags: ['teas'], stem: 'Which type of mutation shifts the reading frame?', choices: ['Silent substitution', 'Insertion of one base', 'Missense substitution', 'Swapping one base for another'], answer: 1, explain: 'Adding or deleting a base (not in a multiple of 3) causes a frameshift.' },
  { id: 'q-mv-3', lesson: 'mutations-viruses', level: 3, type: 'mc', tags: [], stem: 'A codon change from GGU to GGC (both glycine) is a:', choices: ['Silent mutation', 'Missense mutation', 'Nonsense mutation', 'Frameshift mutation'], answer: 0, explain: 'The amino acid is unchanged.' },
  { id: 'q-mv-4', lesson: 'mutations-viruses', level: 3, type: 'mc', tags: [], stem: 'A mutation that changes UAC (Tyr) to UAA (stop) is a:', choices: ['Silent mutation', 'Missense mutation', 'Nonsense mutation', 'Frameshift'], answer: 2, explain: 'A premature stop codon truncates the protein.' },
  { id: 'q-mv-5', lesson: 'mutations-viruses', level: 3, type: 'mc', tags: [], stem: 'Sodium nitrite acts as a mutagen by:', choices: ['Breaking the sugar-phosphate backbone', 'Forming nitrous acid that deaminates bases', 'Adding thymine dimers', 'Removing phosphate groups'], answer: 1, explain: 'Nitrous acid converts cytosine to uracil (and adenine to hypoxanthine), causing mispairing.' },
  { id: 'q-mv-6', lesson: 'mutations-viruses', level: 3, type: 'mc', tags: [], stem: 'HIV uses reverse transcriptase to:', choices: ['Make protein from DNA', 'Make DNA from its RNA genome', 'Make RNA from DNA', 'Destroy host DNA'], answer: 1, explain: 'Retroviruses reverse the usual direction: RNA → DNA, then insert it into the host genome.' },
  { id: 'q-mv-7', lesson: 'mutations-viruses', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client with a cold asks for an antibiotic. The best response:', choices: ['"I will ask for one right away."', '"Colds are caused by viruses, and antibiotics do not work on viruses."', '"Antibiotics prevent colds."', '"Take a leftover antibiotic at home."'], answer: 1, explain: 'Antibiotics target bacteria; misuse promotes resistance.' },
  { id: 'q-mv-8', lesson: 'mutations-viruses', level: 4, type: 'mc', tags: ['nclex'], stem: 'Which hand hygiene is required after caring for a client with norovirus?', choices: ['Alcohol rub only', 'Soap and water', 'No hand hygiene if gloves were worn', 'Lotion'], answer: 1, explain: 'Norovirus is non-enveloped and resists alcohol; use soap and water.' },
  { id: 'q-mv-9', lesson: 'mutations-viruses', level: 5, type: 'mc', tags: [], stem: 'Why does HIV monotherapy quickly fail?', choices: ['HIV has no enzymes', 'Error-prone reverse transcription produces resistant variants rapidly', 'HIV is a bacterium', 'The drugs are too strong'], answer: 1, explain: 'With no proofreading and high replication, resistant mutants already exist; combination therapy requires multiple simultaneous mutations.' },
  { id: 'q-mv-10', lesson: 'mutations-viruses', level: 3, type: 'mc', tags: [], stem: 'Sickle cell disease results from which type of mutation?', choices: ['Frameshift', 'Nonsense', 'Missense (single base substitution)', 'Silent'], answer: 2, explain: 'GAG → GUG changes glutamate to valine in β-globin.' },
];

const glossary = [
  { term: 'Nucleotide', say: 'NOO-klee-oh-tide', parts: 'nucleus + -tide', def: 'Phosphate + sugar + base; the monomer of nucleic acids.', lesson: 'nucleotides' },
  { term: 'Nucleoside', say: 'NOO-klee-oh-side', parts: 'nucleus + -side', def: 'Sugar + base, no phosphate.', lesson: 'nucleotides' },
  { term: 'Purine', say: 'PYOOR-een', parts: 'purum + uricum (pure uric)', def: 'Two-ring base: adenine, guanine.', lesson: 'nucleotides' },
  { term: 'Pyrimidine', say: 'pih-RIM-ih-deen', parts: 'pyridine + amidine', def: 'One-ring base: cytosine, thymine, uracil.', lesson: 'nucleotides' },
  { term: 'Deoxyribose', say: 'dee-ok-see-RY-bohs', parts: 'de- (without) + oxy + ribose', def: 'DNA sugar lacking the 2\' OH.', lesson: 'nucleotides' },
  { term: 'Double helix', say: 'DUB-ul HEE-liks', parts: 'helix (spiral)', def: 'Two twisted DNA strands joined by base pairs.', lesson: 'nucleotides' },
  { term: 'Complementary', say: 'kom-pleh-MEN-tuh-ree', parts: 'complere (fill up)', def: 'Matching by base-pairing rules.', lesson: 'nucleotides' },
  { term: 'Transcription', say: 'tran-SKRIP-shun', parts: 'trans- (across) + scribere (write)', def: 'Making mRNA from DNA.', lesson: 'protein-synthesis' },
  { term: 'Translation', say: 'trans-LAY-shun', parts: 'trans- + latus (carried)', def: 'Making protein from mRNA.', lesson: 'protein-synthesis' },
  { term: 'Codon', say: 'KOH-don', parts: 'code + -on', def: 'Three-base mRNA unit coding one amino acid.', lesson: 'protein-synthesis' },
  { term: 'Anticodon', say: 'an-tee-KOH-don', parts: 'anti- (against) + codon', def: 'tRNA triplet that pairs with a codon.', lesson: 'protein-synthesis' },
  { term: 'Ribosome', say: 'RY-boh-sohm', parts: 'ribo(nucleic acid) + soma (body)', def: 'rRNA-protein machine that builds proteins.', lesson: 'protein-synthesis' },
  { term: 'Mutagen', say: 'MYOO-tuh-jen', parts: 'mutare (change) + -gen', def: 'Agent that causes mutations.', lesson: 'mutations-viruses' },
  { term: 'Frameshift', say: 'FRAYM-shift', parts: '', def: 'Mutation that shifts the codon reading frame.', lesson: 'mutations-viruses' },
  { term: 'Retrovirus', say: 'RET-roh-vy-rus', parts: 'retro- (backward) + virus', def: 'RNA virus that makes DNA by reverse transcription.', lesson: 'mutations-viruses' },
];

const spicy = {
  'base-pairing': 'A and T are monogamous; G and C are monogamous with one extra hydrogen bond of commitment.',
  'viruses': 'A virus is the ultimate freeloader: shows up with nothing but its genes, eats everything in the fridge, and leaves with thousands of copies of itself.',
};

export default {
  id: 'nucleic',
  title: 'Nucleic Acids and Protein Synthesis',
  intro: 'DNA stores the instructions, RNA carries them, and ribosomes turn them into proteins. This unit covers nucleotides and the double helix, transcription and translation with the codon table, mutations and mutagens, and how viruses hijack cells.',
  lessons: [nucleotides, synthesis, mutations],
  questions,
  glossary,
  spicy,
};
