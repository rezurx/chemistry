// Unit 12: Energy and Metabolism (Frost & Deal ch. 12; her Exam 4).
// Emphasis from her instructor: metabolism, catabolism (hydrolysis, oxidation, exergonic) vs
// anabolism (condensation, reduction, endergonic), metabolites, ATP and energy coupling, NADH and
// FADH2 as electron carriers, digestion, the citric acid cycle and the electron transport chain.

const overview = {
  id: 'overview',
  title: 'Metabolism, ATP and energy carriers',
  summary: 'Metabolism is every reaction in the body. Catabolism breaks food down and releases energy; anabolism builds molecules and uses it. ATP and NADH carry the energy between them.',
  objectives: [
    'Compare catabolism and anabolism by reaction type and energy.',
    'Explain how ATP couples exergonic and endergonic reactions.',
    'Describe the roles of NAD+/NADH and FAD/FADH2.',
    'Describe digestion of carbohydrates, fats and proteins.',
  ],
  sections: [
    {
      id: 'cata-ana',
      title: 'Catabolism and anabolism',
      levels: [
        `<p>Your body is always doing two jobs: taking things apart and building things. Taking food apart gives you energy, like burning wood in a fireplace. Building muscles, bones and new cells uses energy, like using that heat to cook dinner.</p>`,
        `<p><b>Metabolism</b> is all the chemical reactions in the body. Molecules made or used along the way are <b>metabolites</b>.</p>
         <ul><li><b>Catabolism</b>: breaking large molecules into smaller ones; <b>releases energy</b>.</li>
         <li><b>Anabolism</b>: building large molecules from smaller ones; <b>requires energy</b>.</li></ul>`,
        `<table><tr><th></th><th>Catabolism</th><th>Anabolism</th></tr>
         <tr><td>Direction</td><td>large → small</td><td>small → large</td></tr>
         <tr><td>Typical reactions</td><td><b>hydrolysis</b>, <b>oxidation</b></td><td><b>condensation</b>, <b>reduction</b></td></tr>
         <tr><td>Energy</td><td><b>exergonic</b> (ΔG −)</td><td><b>endergonic</b> (ΔG +)</td></tr>
         <tr><td>Carriers</td><td>make ATP, NADH, FADH<sub>2</sub></td><td>use ATP, NADPH</td></tr>
         <tr><td>Examples</td><td>digestion, glycolysis, citric acid cycle</td><td>protein synthesis, glycogen synthesis, DNA replication</td></tr></table>
         <p>The two are linked: energy released by catabolism is captured as ATP and reduced carriers, then spent on anabolism.</p>`,
        `<ul><li>Hormones set the balance: <b>insulin</b> is anabolic (stores glucose as glycogen and fat, builds protein); <b>glucagon, cortisol and epinephrine</b> are catabolic (release glucose and fatty acids).</li>
         <li>Critical illness, burns and sepsis are strongly catabolic: muscle protein breaks down quickly, so early nutrition and protein are prescribed. Burn clients may need 1.5 to 2 g protein/kg/day or more.</li>
         <li>Negative nitrogen balance (more N excreted than taken in) indicates catabolism.</li></ul>`,
        `<p>Catabolic and anabolic pathways between the same endpoints are never simple reversals: glycolysis and gluconeogenesis share seven reversible enzymes but use different enzymes at the three irreversible steps, allowing independent regulation and preventing futile cycling (substrate cycles are tolerated at low rates for thermogenesis and sensitivity). AMPK senses the AMP:ATP ratio and switches cells toward catabolism; mTORC1 senses amino acids and growth signals and drives anabolism.</p>`,
      ],
      remember: 'CATabolism Cuts (hydrolysis, oxidation, releases energy). ANAbolism Assembles (condensation, reduction, uses energy).',
    },
    {
      id: 'atp-carriers',
      title: 'ATP, NADH and FADH2',
      figure: 'atp',
      levels: [
        `<p>ATP is like a rechargeable battery. Cells charge it up by breaking down food, then spend it to do work like moving muscles. NADH and FADH<sub>2</sub> are like delivery trucks carrying high-energy electrons to the power plant.</p>`,
        `<p><b>ATP (adenosine triphosphate)</b> is the cell's energy currency: adenine + ribose + three phosphates. Breaking off the last phosphate (hydrolysis) releases energy:</p>
         <p>ATP + H<sub>2</sub>O → ADP + P<sub>i</sub> + energy (about 7.3 kcal/mol)</p>
         <p>Cells constantly remake ATP from ADP using energy from food.</p>`,
        `<p><b>Energy coupling</b>: an endergonic reaction runs when paired with ATP hydrolysis so the total ΔG is negative. Example: glucose + P<sub>i</sub> → glucose-6-phosphate (ΔG +3.3 kcal/mol) is coupled with ATP hydrolysis (−7.3) for a net −4.0 kcal/mol.</p>
         <p><b>Electron carriers</b> (coenzymes from vitamins):</p>
         <ul><li><b>NAD<sup>+</sup></b> (from niacin, B3) is <b>reduced</b> to <b>NADH</b> by picking up 2 electrons and an H<sup>+</sup> (a hydride) when food molecules are oxidized.</li>
         <li><b>FAD</b> (from riboflavin, B2) is <b>reduced</b> to <b>FADH<sub>2</sub></b>.</li></ul>
         <p>NADH and FADH<sub>2</sub> deliver their electrons to the electron transport chain, where most ATP is made. Each NADH yields about 2.5 ATP; each FADH<sub>2</sub> about 1.5 ATP.</p>
         <p>Other energy compounds: creatine phosphate (quick ATP regeneration in muscle), GTP, and acetyl-CoA (carries 2-carbon acetyl groups into the citric acid cycle).</p>`,
        `<ul><li>Your body recycles roughly its own weight in ATP every day; there is only enough ATP stored for a few seconds of hard work.</li>
         <li>Creatinine is the breakdown product of creatine phosphate in muscle; serum creatinine (normal about 0.6 to 1.2 mg/dL) is the standard measure of kidney function.</li>
         <li>Cyanide and carbon monoxide stop ATP production at the end of the electron transport chain, causing rapid organ failure.</li></ul>`,
        `<p>ATP's large negative ΔG of hydrolysis arises from relief of charge repulsion among the phosphates, greater resonance stabilization and solvation of the products, and ionization of P<sub>i</sub>; the actual ΔG in cells is about −12 to −13 kcal/mol (−50 to −55 kJ/mol) because ATP/ADP ratios are held far from equilibrium. The phosphorylation potential is maintained so that ATP-dependent reactions remain strongly driven. Mg<sup>2+</sup> binds ATP and is the true substrate form (MgATP<sup>2−</sup>) for most kinases.</p>`,
      ],
      remember: 'ATP = Adenosine TRI-phosphate = charged battery. ADP = drained. NADH and FADH2 = full electron trucks.',
    },
    {
      id: 'digestion',
      title: 'Digestion: stage 1 of catabolism',
      levels: [
        `<p>Before your body can use food, it chops big food molecules into tiny pieces small enough to pass into your blood. Starch becomes glucose, fat becomes fatty acids, and protein becomes amino acids. It uses water and enzymes as the scissors.</p>`,
        `<p><b>Digestion</b> breaks food polymers into monomers by <b>hydrolysis</b>, catalyzed by enzymes:</p>
         <ul><li><b>Carbohydrates</b> → monosaccharides (glucose, fructose, galactose). Enzymes: salivary and pancreatic amylase, then lactase, sucrase, maltase.</li>
         <li><b>Proteins</b> → amino acids. Enzymes: pepsin (stomach), trypsin and chymotrypsin (pancreas), peptidases.</li>
         <li><b>Triglycerides</b> → fatty acids and monoglycerides. Enzyme: pancreatic lipase, helped by bile salts.</li></ul>`,
        `<p><b>Where it happens</b>: mouth (amylase begins starch), stomach (HCl denatures proteins; pepsin starts protein hydrolysis), small intestine (most digestion and absorption; pancreatic enzymes and bile; brush border enzymes).</p>
         <p><b>Bile salts</b> are amphipathic and <b>emulsify</b> fats into tiny droplets, increasing surface area for lipase. Absorbed fatty acids are reassembled into triglycerides and carried in <b>chylomicrons</b> through the lymph.</p>
         <p><b>The four stages of catabolism</b>: (1) digestion to monomers; (2) conversion of monomers to <b>acetyl-CoA</b> (glycolysis then pyruvate oxidation for glucose; β-oxidation for fatty acids; deamination for amino acids); (3) the <b>citric acid cycle</b>; (4) the <b>electron transport chain and oxidative phosphorylation</b>.</p>`,
        `<ul><li>Pancreatitis raises serum lipase and amylase; fat malabsorption causes greasy, foul-smelling stools (steatorrhea), and fat-soluble vitamins A, D, E and K may become deficient.</li>
         <li>Gallbladder removal (cholecystectomy): teach a lower-fat diet at first; bile drips continuously rather than in response to meals.</li>
         <li>Orlistat blocks lipase for weight loss; teach a low-fat diet to limit oily stools and take a multivitamin with fat-soluble vitamins at a separate time.</li></ul>`,
        `<p>Many digestive proteases are secreted as inactive zymogens (pepsinogen, trypsinogen, chymotrypsinogen) to prevent self-digestion; enteropeptidase on the duodenal brush border activates trypsinogen, and trypsin activates the rest. Premature intrapancreatic trypsin activation (for example from PRSS1 gain-of-function or SPINK1 loss-of-function variants) underlies hereditary pancreatitis. Monosaccharide uptake uses SGLT1 (Na<sup>+</sup>-coupled, the basis of oral rehydration solution) and GLUT5 (fructose), with GLUT2 on the basolateral side.</p>`,
      ],
      remember: 'Digestion = hydrolysis. Carbs → sugars, proteins → amino acids, fats → fatty acids + monoglycerides.',
    },
  ],
  flashcards: [
    { front: 'Metabolism', back: 'All chemical reactions in the body.' },
    { front: 'Catabolism', back: 'Breakdown; hydrolysis and oxidation; exergonic; releases energy.' },
    { front: 'Anabolism', back: 'Building; condensation and reduction; endergonic; uses energy.' },
    { front: 'Metabolite', back: 'A molecule made or used in metabolism.' },
    { front: 'ATP hydrolysis', back: 'ATP + H2O → ADP + Pi + about 7.3 kcal/mol.' },
    { front: 'Energy coupling', back: 'Pairing an endergonic reaction with ATP hydrolysis so the net ΔG is negative.' },
    { front: 'NAD+ → NADH', back: 'Reduction; picks up electrons from food oxidation (vitamin B3).' },
    { front: 'FAD → FADH2', back: 'Reduction; electron carrier (vitamin B2).' },
    { front: 'ATP per NADH / FADH2', back: 'About 2.5 / about 1.5.' },
    { front: 'Products of digestion', back: 'Monosaccharides, amino acids, fatty acids and monoglycerides.' },
    { front: 'Role of bile salts', back: 'Emulsify fats to increase surface area for lipase.' },
  ],
};

const pathways = {
  id: 'pathways',
  title: 'Glycolysis, the citric acid cycle and the electron transport chain',
  summary: 'Glucose is split, oxidized to CO2 in the citric acid cycle, and its electrons are passed to oxygen to make most of the ATP.',
  objectives: [
    'Summarize glycolysis and the fate of pyruvate with and without oxygen.',
    'Describe the citric acid cycle\'s inputs and outputs.',
    'Explain how the electron transport chain and ATP synthase make ATP.',
  ],
  sections: [
    {
      id: 'glycolysis',
      title: 'Glycolysis and pyruvate',
      figure: 'metabolismMap',
      levels: [
        `<p>Glycolysis is the first step in using sugar. The cell snaps one glucose in half and gets a little bit of energy right away. If there's oxygen, the halves go on to the cell's power plant for much more energy. If not, they turn into lactic acid, which is why muscles burn during a sprint.</p>`,
        `<p><b>Glycolysis</b> ("sugar splitting") happens in the <b>cytoplasm</b> and needs no oxygen. One glucose (6 C) → two <b>pyruvate</b> (3 C each).</p>
         <p>Net yield per glucose: <b>2 ATP</b> and <b>2 NADH</b>.</p>
         <p>Pyruvate's fate depends on oxygen:</p>
         <ul><li><b>Aerobic</b> (O<sub>2</sub> present): pyruvate enters the mitochondria and becomes <b>acetyl-CoA</b> + CO<sub>2</sub>.</li>
         <li><b>Anaerobic</b> (no O<sub>2</sub>): pyruvate is reduced to <b>lactate</b>, regenerating NAD<sup>+</sup> so glycolysis can continue. (Yeast make ethanol + CO<sub>2</sub> instead.)</li></ul>`,
        `<p><b>Glycolysis in two halves</b>: the energy-investment phase uses 2 ATP (phosphorylating glucose traps it in the cell and splits it into two 3-carbon sugars); the payoff phase makes 4 ATP and 2 NADH. Net 2 ATP.</p>
         <p><b>Pyruvate dehydrogenase</b> (in mitochondria): pyruvate + CoA + NAD<sup>+</sup> → acetyl-CoA + CO<sub>2</sub> + NADH. This is an oxidation (decarboxylation). It needs thiamine (B1), lipoic acid, CoA (B5), FAD (B2) and NAD<sup>+</sup> (B3).</p>
         <p><b>Other fuels join here</b>: fatty acids are broken into 2-carbon acetyl-CoA units by <b>β-oxidation</b> (making many NADH and FADH<sub>2</sub>, which is why fat holds 9 kcal/g versus 4 for carbohydrate); amino acids lose their nitrogen (to urea) and their carbon skeletons enter as pyruvate, acetyl-CoA or cycle intermediates.</p>
         <p>When carbohydrate is scarce, the liver turns excess acetyl-CoA into <b>ketone bodies</b> (ketogenesis).</p>`,
        `<ul><li><b>Lactate</b> above about 2 mmol/L suggests tissue hypoperfusion; sepsis bundles measure lactate and repeat it if elevated. Metformin rarely causes lactic acidosis; hold it before iodinated contrast per protocol in clients with reduced kidney function.</li>
         <li><b>Thiamine</b> deficiency blocks pyruvate dehydrogenase, so glucose loading can precipitate Wernicke encephalopathy (confusion, ataxia, eye movement problems).</li>
         <li>Red blood cells have no mitochondria and rely entirely on glycolysis.</li></ul>`,
        `<p>Glycolytic flux is controlled mainly at phosphofructokinase-1, allosterically activated by AMP and fructose-2,6-bisphosphate and inhibited by ATP and citrate. Cancer cells often favor aerobic glycolysis (the Warburg effect), likely to supply biosynthetic intermediates and NAD<sup>+</sup> regeneration rather than because of defective mitochondria; this underlies FDG-PET imaging, which detects tissues with high glucose uptake via trapped 18F-fluorodeoxyglucose-6-phosphate.</p>`,
      ],
      remember: 'Glycolysis: 1 glucose → 2 pyruvate, net 2 ATP + 2 NADH, no O2 needed. No O2? Pyruvate → lactate.',
    },
    {
      id: 'citric-acid-cycle',
      title: 'The citric acid cycle',
      levels: [
        `<p>The citric acid cycle is a merry-go-round inside the cell's power plant. Each time a little 2-carbon piece hops on, the ride strips off its energy, loads it onto delivery trucks (NADH and FADH<sub>2</sub>), and breathes out the leftover carbon as carbon dioxide.</p>`,
        `<p>The <b>citric acid cycle</b> (Krebs cycle, TCA cycle) happens in the <b>mitochondrial matrix</b>. Acetyl-CoA (2 C) joins oxaloacetate (4 C) to make citrate (6 C). Through a series of steps, two carbons leave as <b>CO<sub>2</sub></b> and oxaloacetate is regenerated.</p>
         <p>Per acetyl-CoA, one turn makes: <b>3 NADH, 1 FADH<sub>2</sub>, 1 GTP (≈ ATP), 2 CO<sub>2</sub></b>.</p>`,
        `<p><b>Types of reactions in the cycle</b> (the same ones from the reactions unit): condensation (acetyl-CoA + oxaloacetate), isomerization (citrate → isocitrate), <b>oxidative decarboxylation</b> twice (CO<sub>2</sub> released, NAD<sup>+</sup> reduced), substrate-level phosphorylation (GTP), <b>oxidation</b> by FAD (succinate → fumarate, a C-C to C=C dehydrogenation), <b>hydration</b> (fumarate + H<sub>2</sub>O → malate), and oxidation by NAD<sup>+</sup> (malate → oxaloacetate).</p>
         <p>Per glucose, the cycle turns twice: 6 NADH, 2 FADH<sub>2</sub>, 2 GTP, 4 CO<sub>2</sub>.</p>
         <p>The cycle itself makes little ATP directly; its main job is to <b>strip electrons</b> from carbon and load them onto NADH and FADH<sub>2</sub>. It does not use O<sub>2</sub> directly but stops without it, because NAD<sup>+</sup> and FAD are regenerated only by the electron transport chain.</p>
         <p>The cycle is also <b>amphibolic</b>: its intermediates are starting points for making amino acids, glucose (gluconeogenesis) and heme.</p>`,
        `<ul><li>The CO<sub>2</sub> you exhale comes from these decarboxylations. Overfeeding raises CO<sub>2</sub> production, which can stress clients with lung disease.</li>
         <li>Vitamin deficiencies that impair the cycle (B1, B2, B3, B5) all cause fatigue and neurologic and skin symptoms because high-energy tissues are affected first.</li></ul>`,
        `<p>The cycle is regulated at citrate synthase, isocitrate dehydrogenase and α-ketoglutarate dehydrogenase by NADH/NAD<sup>+</sup>, ATP/ADP and Ca<sup>2+</sup> (which links muscle contraction to increased oxidative flux). Mutant isocitrate dehydrogenase (IDH1/2) in gliomas and AML gains a neomorphic activity producing the oncometabolite 2-hydroxyglutarate, which inhibits α-ketoglutarate-dependent dioxygenases (TET DNA demethylases, histone demethylases); ivosidenib and enasidenib target these mutants. Fumarate hydratase and succinate dehydrogenase loss cause hereditary cancer syndromes.</p>`,
      ],
      remember: 'Per acetyl-CoA: 3 NADH, 1 FADH2, 1 GTP, 2 CO2. Per glucose, double it.',
    },
    {
      id: 'etc',
      title: 'Electron transport chain and oxidative phosphorylation',
      levels: [
        `<p>NADH and FADH<sub>2</sub> drop off their electrons at the power plant's assembly line. The electrons bounce down the line like a ball down stairs, and each bounce pumps a little water uphill behind a dam. When the water rushes back through a spinning turbine, it makes lots of ATP. At the bottom, the electrons are caught by oxygen, making water.</p>`,
        `<p>The <b>electron transport chain (ETC)</b> is a series of protein complexes in the <b>inner mitochondrial membrane</b>.</p>
         <ul><li>NADH and FADH<sub>2</sub> are <b>oxidized</b>, passing electrons down the chain.</li>
         <li>The energy released <b>pumps H<sup>+</sup></b> out of the matrix, building a proton gradient.</li>
         <li><b>Oxygen</b> is the <b>final electron acceptor</b>: O<sub>2</sub> + 4H<sup>+</sup> + 4e<sup>−</sup> → 2H<sub>2</sub>O.</li>
         <li>H<sup>+</sup> flows back through <b>ATP synthase</b>, which makes ATP from ADP + P<sub>i</sub>. This is <b>oxidative phosphorylation</b>.</li></ul>`,
        `<p><b>Totals per glucose</b> (modern estimate): glycolysis 2 ATP; citric acid cycle 2 GTP/ATP; ETC from 10 NADH and 2 FADH<sub>2</sub> about 26 to 28 ATP; overall about <b>30 to 32 ATP</b> (older textbooks say 36 to 38).</p>
         <p><b>Overall</b>: C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub> → 6CO<sub>2</sub> + 6H<sub>2</sub>O + energy (about 686 kcal/mol; roughly 34% captured as ATP, the rest released as body heat).</p>
         <p><b>Chemiosmosis</b> (Mitchell): the proton gradient is the link between electron transport and ATP synthesis. Anything that lets H<sup>+</sup> leak back without ATP synthase (an <b>uncoupler</b>) releases the energy as heat.</p>
         <p>Why O<sub>2</sub> matters: without it, electrons back up, NADH cannot be reoxidized, the citric acid cycle stops, and cells fall back on glycolysis and lactate (only 2 ATP per glucose).</p>`,
        `<ul><li><b>Cyanide</b> blocks complex IV (cytochrome c oxidase): cells cannot use O<sub>2</sub> even though blood O<sub>2</sub> is normal; venous blood looks bright red; lactate rises. Treat with hydroxocobalamin. Sources: smoke from burning plastics, nitroprusside infusions (monitor with prolonged use).</li>
         <li><b>Carbon monoxide</b> also binds complex IV in addition to hemoglobin.</li>
         <li><b>Brown fat</b> in newborns uses an uncoupling protein (thermogenin) to make heat; keep newborns warm because cold stress burns glucose and O<sub>2</sub> and can cause hypoglycemia and acidosis.</li>
         <li>Malignant hyperthermia and salicylate overdose increase heat production partly by uncoupling-type effects.</li></ul>`,
        `<p>Complexes I, III and IV pump about 10 H<sup>+</sup> per NADH (4, 4, 2); complex II does not pump, explaining FADH<sub>2</sub>'s lower yield. The F<sub>o</sub>F<sub>1</sub> ATP synthase is a rotary motor: H<sup>+</sup> flow through the c-ring (8 subunits in mammals) drives γ-subunit rotation, and Boyer's binding-change mechanism produces 3 ATP per rotation, so about 2.7 H<sup>+</sup> per ATP plus 1 for transport gives the P/O ratios of 2.5 and 1.5. The proton-motive force (about 200 mV) combines membrane potential and ΔpH. Reactive oxygen species leak mainly from complexes I and III.</p>`,
      ],
      remember: 'Oxygen is the final electron acceptor. No O2 = no ETC = only 2 ATP per glucose (and lactate builds up).',
    },
  ],
  flashcards: [
    { front: 'Glycolysis location and yield', back: 'Cytoplasm; glucose → 2 pyruvate; net 2 ATP + 2 NADH.' },
    { front: 'Pyruvate without oxygen', back: 'Reduced to lactate (regenerates NAD+).' },
    { front: 'Pyruvate with oxygen', back: 'Converted to acetyl-CoA + CO2 in mitochondria.' },
    { front: 'Citric acid cycle location', back: 'Mitochondrial matrix.' },
    { front: 'Citric acid cycle per acetyl-CoA', back: '3 NADH, 1 FADH2, 1 GTP, 2 CO2.' },
    { front: 'Electron transport chain location', back: 'Inner mitochondrial membrane.' },
    { front: 'Final electron acceptor', back: 'Oxygen (forms water).' },
    { front: 'ATP synthase', back: 'Enzyme that makes ATP as H+ flows back across the membrane.' },
    { front: 'ATP per glucose (aerobic)', back: 'About 30 to 32.' },
    { front: 'β-oxidation', back: 'Breaks fatty acids into 2-carbon acetyl-CoA units.' },
    { front: 'How cyanide kills', back: 'Blocks complex IV, so cells cannot use oxygen.' },
  ],
};

const questions = [
  { id: 'q-mt-1', lesson: 'overview', level: 1, type: 'mc', tags: [], stem: 'Breaking food down to get energy is called:', choices: ['Anabolism', 'Catabolism', 'Photosynthesis', 'Condensation'], answer: 1, explain: 'Catabolism breaks molecules down and releases energy.' },
  { id: 'q-mt-2', lesson: 'overview', level: 2, type: 'mc', tags: ['teas'], stem: 'Which molecule is the main energy currency of cells?', choices: ['DNA', 'ATP', 'Glucose-6-phosphate', 'Cholesterol'], answer: 1, explain: 'ATP hydrolysis powers most cellular work.' },
  { id: 'q-mt-3', lesson: 'overview', level: 3, type: 'mc', tags: [], stem: 'Anabolic pathways are typically:', choices: ['Hydrolysis and oxidation; exergonic', 'Condensation and reduction; endergonic', 'Hydrolysis and reduction; exergonic', 'Oxidation only; endergonic'], answer: 1, explain: 'Building molecules uses condensation and reduction and requires energy.' },
  { id: 'q-mt-4', lesson: 'overview', level: 3, type: 'mc', tags: [], stem: 'When NAD+ becomes NADH, NAD+ is:', choices: ['Oxidized', 'Reduced', 'Hydrolyzed', 'Phosphorylated'], answer: 1, explain: 'It gains electrons (and H), so it is reduced.' },
  { id: 'q-mt-5', lesson: 'overview', level: 3, type: 'mc', tags: [], stem: 'A reaction with ΔG = +3.3 kcal/mol is coupled to ATP hydrolysis (−7.3). The overall ΔG is:', choices: ['+10.6 kcal/mol', '+4.0 kcal/mol', '−4.0 kcal/mol', '−10.6 kcal/mol'], answer: 2, explain: '+3.3 + (−7.3) = −4.0 kcal/mol, so the coupled reaction is favorable.' },
  { id: 'q-mt-6', lesson: 'overview', level: 3, type: 'mc', tags: [], stem: 'Pancreatic lipase digests triglycerides into:', choices: ['Amino acids', 'Glucose', 'Fatty acids and monoglycerides', 'Nucleotides'], answer: 2, explain: 'Lipase hydrolyzes ester bonds in triglycerides.' },
  { id: 'q-mt-7', lesson: 'overview', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client with severe burns is in a hypermetabolic, catabolic state. Which order should the nurse expect?', choices: ['Low-protein diet', 'High-calorie, high-protein nutrition', 'NPO for one week', 'Fluid restriction to 500 mL/day'], answer: 1, explain: 'Burns break down muscle protein rapidly; nutrition supports healing and prevents negative nitrogen balance.' },
  { id: 'q-mt-8', lesson: 'overview', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client with chronic pancreatitis has greasy, foul-smelling stools. The nurse anticipates teaching about:', choices: ['Pancreatic enzyme replacement taken with meals', 'Increasing dietary fat', 'Taking enzymes at bedtime only', 'Stopping fat-soluble vitamins'], answer: 0, explain: 'Steatorrhea reflects lipase deficiency; pancrelipase with meals and snacks improves fat digestion.' },
  { id: 'q-mt-9', lesson: 'overview', level: 5, type: 'mc', tags: [], stem: 'Why do glycolysis and gluconeogenesis use different enzymes at three steps?', choices: ['The cell lacks the glycolytic enzymes in the liver', 'Those steps are far from equilibrium, so separate enzymes allow independent regulation and avoid futile cycling', 'Gluconeogenesis happens in the nucleus', 'Glycolysis is not reversible at any step'], answer: 1, explain: 'The irreversible steps (hexokinase, PFK-1, pyruvate kinase) are bypassed by different enzymes so each direction can be controlled.' },
  { id: 'q-mt-10', lesson: 'overview', level: 2, type: 'mc', tags: [], stem: 'Digestion breaks food molecules mainly by:', choices: ['Hydrolysis', 'Condensation', 'Combustion', 'Hydrogenation'], answer: 0, explain: 'Enzymes add water across bonds (hydrolysis).' },
  { id: 'q-pw-1', lesson: 'pathways', level: 1, type: 'mc', tags: [], stem: 'Your muscles burn during a sprint because, without enough oxygen, they make:', choices: ['Lactate (lactic acid)', 'Extra oxygen', 'Glucose', 'Protein'], answer: 0, explain: 'Without enough O2, pyruvate becomes lactate.' },
  { id: 'q-pw-2', lesson: 'pathways', level: 2, type: 'mc', tags: ['teas'], stem: 'Where does glycolysis occur?', choices: ['Mitochondrial matrix', 'Cytoplasm', 'Nucleus', 'Inner mitochondrial membrane'], answer: 1, explain: 'Glycolysis is cytoplasmic and does not need oxygen.' },
  { id: 'q-pw-3', lesson: 'pathways', level: 3, type: 'mc', tags: [], stem: 'The net ATP from glycolysis of one glucose is:', choices: ['1', '2', '4', '32'], answer: 1, explain: '4 made − 2 used = 2 net ATP (plus 2 NADH).' },
  { id: 'q-pw-4', lesson: 'pathways', level: 3, type: 'mc', tags: [], stem: 'One turn of the citric acid cycle produces:', choices: ['1 NADH, 1 FADH2, 2 ATP', '3 NADH, 1 FADH2, 1 GTP, 2 CO2', '2 NADH, 2 FADH2, 6 CO2', '10 NADH and 2 ATP'], answer: 1, explain: 'Per acetyl-CoA: 3 NADH, 1 FADH2, 1 GTP and 2 CO2.' },
  { id: 'q-pw-5', lesson: 'pathways', level: 3, type: 'mc', tags: [], stem: 'The final electron acceptor in the electron transport chain is:', choices: ['NAD+', 'FAD', 'O2', 'CO2'], answer: 2, explain: 'Oxygen accepts electrons and H+ to form water.' },
  { id: 'q-pw-6', lesson: 'pathways', level: 3, type: 'mc', tags: [], stem: 'ATP synthase makes ATP using energy from:', choices: ['Direct transfer from glucose', 'H+ flowing back down its gradient across the inner membrane', 'Breaking DNA', 'CO2 release'], answer: 1, explain: 'Chemiosmosis: the proton gradient built by the ETC drives ATP synthase.' },
  { id: 'q-pw-7', lesson: 'pathways', level: 3, type: 'mc', tags: [], stem: 'Fat yields more energy per gram than carbohydrate mainly because fatty acids:', choices: ['Contain more oxygen', 'Are more reduced (more C-H bonds), producing more NADH and FADH2 when oxidized', 'Skip the citric acid cycle', 'Are not digested'], answer: 1, explain: 'More reduced carbon means more electrons to feed the ETC: about 9 kcal/g versus 4.' },
  { id: 'q-pw-8', lesson: 'pathways', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client rescued from a house fire has normal SpO2 but severe lactic acidosis and confusion. The nurse suspects:', choices: ['Hypoglycemia', 'Cyanide poisoning blocking the electron transport chain', 'Respiratory alkalosis', 'Hyperkalemia'], answer: 1, explain: 'Cyanide from burning plastics blocks complex IV; cells cannot use O2, so lactate rises despite normal oxygenation. Hydroxocobalamin is the antidote.' },
  { id: 'q-pw-9', lesson: 'pathways', level: 4, type: 'mc', tags: ['nclex'], stem: 'Why should a newborn be kept warm?', choices: ['Cold slows all metabolism harmlessly', 'Cold stress makes brown fat burn glucose and oxygen for heat, risking hypoglycemia and acidosis', 'Newborns cannot make ATP', 'Warmth prevents jaundice'], answer: 1, explain: 'Nonshivering thermogenesis in brown fat uses an uncoupling protein, consuming O2 and fuel.' },
  { id: 'q-pw-10', lesson: 'pathways', level: 5, type: 'mc', tags: [], stem: 'Why does FADH2 yield less ATP (about 1.5) than NADH (about 2.5)?', choices: ['FADH2 carries fewer electrons', 'FADH2 enters at complex II, which pumps no protons, bypassing complex I', 'FADH2 is oxidized by O2 directly', 'FADH2 is made in the cytoplasm'], answer: 1, explain: 'Electrons from FADH2 skip complex I\'s 4 H+, so fewer protons are pumped per pair.' },
  { id: 'q-pw-11', lesson: 'pathways', level: 3, type: 'sata', tags: [], stem: 'Select all products of the complete aerobic oxidation of glucose.', choices: ['CO2', 'H2O', 'ATP', 'Lactate', 'O2'], answer: [0, 1, 2], explain: 'C6H12O6 + 6O2 → 6CO2 + 6H2O + energy captured as ATP. Lactate is anaerobic; O2 is a reactant.' },
  { id: 'q-mt-11', lesson: 'overview', level: 1, type: 'mc', tags: [], stem: 'Building big molecules (like new muscle protein) from small ones is called:', choices: ['Catabolism', 'Anabolism', 'Digestion', 'Hydrolysis'], answer: 1, explain: 'Anabolism builds up and uses energy. Catabolism breaks down and releases energy.' },
  { id: 'q-mt-12', lesson: 'overview', level: 2, type: 'mc', tags: ['teas'], stem: 'Digestion breaks proteins down into:', choices: ['Fatty acids', 'Amino acids', 'Monosaccharides', 'Nucleotides'], answer: 1, explain: 'Proteins are chains of amino acids, so hydrolysis of their peptide bonds releases amino acids.' },
  { id: 'q-mt-13', lesson: 'overview', level: 3, type: 'mc', tags: [], stem: 'FADH2 is the reduced form of:', choices: ['NAD+', 'FAD', 'ATP', 'Coenzyme A'], answer: 1, explain: 'FAD picks up two hydrogens (two electrons plus two protons) to become FADH2. Gaining electrons is reduction.' },
  { id: 'q-mt-14', lesson: 'overview', level: 3, type: 'mc', tags: [], stem: 'Hydrolysis of ATP to ADP and phosphate releases about:', choices: ['0.73 kcal/mol', '7.3 kcal/mol', '73 kcal/mol', '730 kcal/mol'], answer: 1, explain: 'About 7.3 kcal/mol (ΔG = −7.3 kcal/mol). Cells couple this to reactions that need energy.' },
  { id: 'q-mt-15', lesson: 'overview', level: 3, type: 'mc', tags: [], stem: 'Starch digestion begins in the mouth with the enzyme:', choices: ['Pepsin', 'Salivary amylase', 'Lipase', 'Trypsin'], answer: 1, explain: 'Salivary amylase starts breaking starch into smaller sugars. Pepsin and trypsin digest protein; lipase digests fat.' },
  { id: 'q-mt-16', lesson: 'pathways', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client with type 1 diabetes has missed insulin doses and has fruity-smelling breath. The nurse recognizes that the body is breaking down fat and making:', choices: ['Lactate', 'Ketone bodies', 'Glycogen', 'Urea'], answer: 1, explain: 'Without insulin, cells cannot use glucose, so the liver turns fatty acids into ketone bodies. Acetone gives the fruity breath; the acids can cause diabetic ketoacidosis.' },
  { id: 'q-pw-12', lesson: 'pathways', level: 1, type: 'mc', tags: [], stem: 'Your cells need oxygen mainly so they can:', choices: ['Make lots of ATP from food', 'Store fat', 'Digest protein', 'Make glucose'], answer: 0, explain: 'Oxygen is the final electron acceptor that lets mitochondria make most of the cell\'s ATP.' },
  { id: 'q-pw-13', lesson: 'pathways', level: 2, type: 'mc', tags: ['teas'], stem: 'Most of a cell\'s ATP is made in the:', choices: ['Nucleus', 'Ribosomes', 'Mitochondria', 'Golgi apparatus'], answer: 2, explain: 'The citric acid cycle and the electron transport chain run in the mitochondria, where most ATP is made.' },
  { id: 'q-pw-14', lesson: 'pathways', level: 3, type: 'mc', tags: [], stem: 'Glycolysis splits one glucose (6 carbons) into two molecules of:', choices: ['Pyruvate', 'Acetyl CoA', 'Lactose', 'Citrate'], answer: 0, explain: 'Glycolysis ends with two 3-carbon pyruvate molecules, plus a net 2 ATP and 2 NADH.' },
  { id: 'q-pw-15', lesson: 'pathways', level: 3, type: 'mc', tags: [], stem: 'With oxygen present, pyruvate is converted to which molecule before it enters the citric acid cycle?', choices: ['Lactate', 'Acetyl CoA', 'Glucose', 'Glycerol'], answer: 1, explain: 'Pyruvate loses one carbon as CO2 and joins coenzyme A to form acetyl CoA, which feeds the citric acid cycle.' },
  { id: 'q-pw-16', lesson: 'pathways', level: 3, type: 'mc', tags: [], stem: 'Complete aerobic oxidation of one glucose yields about:', choices: ['2 ATP', '4 ATP', '32 ATP', '100 ATP'], answer: 2, explain: 'About 32 ATP in total (older books say 36 to 38). Only 2 of them come from glycolysis alone.' },
  { id: 'q-pw-17', lesson: 'pathways', level: 4, type: 'mc', tags: ['nclex'], stem: 'During a long fast, after liver glycogen runs low, which process keeps blood glucose from dropping too far?', choices: ['Glycolysis', 'Gluconeogenesis', 'Lipogenesis', 'Glycogenesis'], answer: 1, explain: 'Gluconeogenesis builds new glucose in the liver from lactate, glycerol and some amino acids. That is why long fasting can break down muscle protein.' },
];

const glossary = [
  { term: 'Metabolism', say: 'meh-TAB-oh-liz-um', parts: 'metabole (change)', def: 'All chemical reactions in the body.', lesson: 'overview' },
  { term: 'Catabolism', say: 'kuh-TAB-oh-liz-um', parts: 'kata (down) + ballein (throw)', def: 'Breakdown reactions that release energy.', lesson: 'overview' },
  { term: 'Anabolism', say: 'uh-NAB-oh-liz-um', parts: 'ana (up) + ballein', def: 'Building reactions that use energy.', lesson: 'overview' },
  { term: 'Metabolite', say: 'meh-TAB-oh-lite', parts: '', def: 'Molecule made or used in metabolism.', lesson: 'overview' },
  { term: 'ATP', say: 'AY-TEE-PEE', parts: 'adenosine triphosphate', def: 'Main energy carrier of cells.', lesson: 'overview' },
  { term: 'NADH', say: 'EN-AY-DEE-AYCH', parts: 'nicotinamide adenine dinucleotide (reduced)', def: 'Reduced electron carrier from vitamin B3.', lesson: 'overview' },
  { term: 'FADH2', say: 'FAD-AYCH-TOO', parts: 'flavin adenine dinucleotide (reduced)', def: 'Reduced electron carrier from vitamin B2.', lesson: 'overview' },
  { term: 'Emulsify', say: 'ee-MUL-sih-fy', parts: 'emulgere (to milk out)', def: 'Break fat into tiny droplets.', lesson: 'overview' },
  { term: 'Glycolysis', say: 'gly-KOL-ih-sis', parts: 'glykys (sweet) + lysis (splitting)', def: 'Splitting glucose into two pyruvate.', lesson: 'pathways' },
  { term: 'Pyruvate', say: 'py-ROO-vate', parts: 'pyr (fire) + uva (grape)', def: 'Three-carbon end product of glycolysis.', lesson: 'pathways' },
  { term: 'Acetyl-CoA', say: 'uh-SEE-tul koh-AY', parts: 'acetyl + coenzyme A', def: 'Two-carbon fuel unit entering the citric acid cycle.', lesson: 'pathways' },
  { term: 'Citric acid cycle', say: 'SIT-rik AS-id SY-kul', parts: '', def: 'Mitochondrial cycle that oxidizes acetyl groups to CO2.', lesson: 'pathways' },
  { term: 'Oxidative phosphorylation', say: 'OK-sih-day-tiv fos-for-ih-LAY-shun', parts: '', def: 'ATP synthesis driven by the electron transport chain.', lesson: 'pathways' },
  { term: 'Chemiosmosis', say: 'kem-ee-oz-MOH-sis', parts: 'chemi- + osmos (push)', def: 'Using a proton gradient to drive ATP synthesis.', lesson: 'pathways' },
  { term: 'Mitochondria', say: 'my-toh-KON-dree-uh', parts: 'mitos (thread) + chondros (granule)', def: 'Organelles where the citric acid cycle and ETC occur.', lesson: 'pathways' },
];

const spicy = {
  'atp-carriers': 'ATP is the cell\'s phone battery. You never stop charging it, and you are never more than a few seconds from 0%.',
  'etc': 'Oxygen is the electron chain\'s closer: nobody passes anything along until O2 is there to take it home.',
};

export default {
  id: 'metabolism',
  title: 'Energy and Metabolism',
  intro: 'Metabolism pulls together everything in the course: reactions, redox, enzymes, carbohydrates, lipids and proteins. This unit covers catabolism and anabolism, ATP and the electron carriers, digestion, glycolysis, the citric acid cycle and the electron transport chain.',
  lessons: [overview, pathways],
  questions,
  glossary,
  spicy,
};
