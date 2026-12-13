// Unit 6: Carbohydrates (Frost & Deal ch. 6; her Exam 2).
// Emphasis from her instructor: monosaccharides (glucose, fructose, galactose, ribose), aldose vs
// ketose, D and L, primary/secondary/tertiary alcohols, enantiomers vs diastereomers, ring forms
// (alpha: anomeric OH trans to CH2OH; beta: cis), naming glycosidic bonds, disaccharides
// (lactose, maltose, sucrose), oligosaccharides (3 to 9 units) and blood typing, and
// polysaccharides (starch, glycogen, cellulose, chitin).

const mono = {
  id: 'mono',
  title: 'Monosaccharides: the simple sugars',
  summary: 'Simple sugars are small carbon chains covered in OH groups with one C=O. In water they curl into rings.',
  objectives: [
    'Classify monosaccharides as aldoses or ketoses and by number of carbons.',
    'Recognize glucose, galactose, fructose and ribose and their roles.',
    'Assign D or L from a Fischer projection; distinguish enantiomers and diastereomers.',
    'Draw the ring form and tell alpha from beta.',
  ],
  sections: [
    {
      id: 'sugar-types',
      title: 'Aldoses, ketoses, D and L',
      levels: [
        `<p>Sugars are your body's favorite fuel, like gas for a car. The simplest sugars are single pieces called monosaccharides, which means "one sugar." Glucose is the main one in your blood. Fructose is in fruit. Galactose comes from milk.</p>`,
        `<p><b>Carbohydrates</b> contain C, H and O, often in the ratio C<sub>n</sub>(H<sub>2</sub>O)<sub>n</sub>. They are <b>polyhydroxy aldehydes or ketones</b>: carbon chains with many -OH groups and one C=O.</p>
         <ul><li><b>Aldose</b>: C=O at the end (aldehyde). Glucose, galactose, ribose.</li>
         <li><b>Ketose</b>: C=O in the chain (ketone), usually C2. Fructose.</li></ul>
         <p>Named by number of carbons: <b>triose</b> (3), <b>pentose</b> (5), <b>hexose</b> (6). Glucose is an aldohexose; fructose is a ketohexose; ribose is an aldopentose.</p>`,
        `<p><b>The four sugars to know</b>:</p>
         <table><tr><th>Sugar</th><th>Type</th><th>Role</th></tr>
         <tr><td>Glucose</td><td>aldohexose</td><td>blood sugar, main fuel; "dextrose" in IV fluids</td></tr>
         <tr><td>Galactose</td><td>aldohexose</td><td>part of lactose; differs from glucose only at C4</td></tr>
         <tr><td>Fructose</td><td>ketohexose</td><td>fruit sugar, sweetest; part of sucrose</td></tr>
         <tr><td>Ribose</td><td>aldopentose</td><td>backbone sugar of RNA and ATP (deoxyribose in DNA)</td></tr></table>
         <p><b>Fischer projections</b> draw the chain vertically with C1 (the C=O end) at the top. <b>D or L</b> is decided by the -OH on the <b>chiral carbon farthest from the C=O</b> (the second-to-last carbon): OH on the <b>right</b> = <b>D</b>; on the <b>left</b> = <b>L</b>. Nearly all body sugars are D.</p>
         <p><b>Alcohol types</b> on sugars: the -CH<sub>2</sub>OH at the end is a <b>primary</b> alcohol; the -OH carbons in the middle of the chain are <b>secondary</b>. (Tertiary would need a carbon bonded to three other carbons, which simple sugars do not have.)</p>
         <p><b>Stereoisomers</b>: glucose has 4 chiral carbons, so 2<sup>4</sup> = 16 aldohexose stereoisomers exist. <b>Enantiomers</b> are mirror images: D-glucose and L-glucose (every chiral center flipped). <b>Diastereomers</b> are stereoisomers that are <b>not</b> mirror images: D-glucose and D-galactose (only C4 differs). Diastereomers that differ at just one center are called <b>epimers</b>.</p>`,
        `<ul><li><b>Dextrose</b> = D-glucose. D5W is 5 g dextrose per 100 mL (5% m/v), about 170 kcal per liter. D50 is given IV push for severe hypoglycemia; it is irritating to veins.</li>
         <li>Normal fasting glucose is about 70 to 99 mg/dL. Hypoglycemia (below 70) causes shakiness, sweating and confusion; treat a conscious client with 15 g of fast carbohydrate and recheck in 15 minutes (the "rule of 15").</li>
         <li><b>Galactosemia</b>: infants cannot convert galactose to glucose; it causes vomiting, jaundice, cataracts and liver failure. Newborn screening catches it; treatment is a lactose-free diet.</li>
         <li>Fructose is metabolized mainly by the liver; hereditary fructose intolerance causes hypoglycemia after fruit or sucrose.</li></ul>`,
        `<p>The D/L system (Fischer, 1891, referenced to glyceraldehyde) was arbitrary until Bijvoet's 1951 anomalous X-ray dispersion confirmed Fischer's guess of absolute configuration was correct. D-glucose is (2R,3S,4R,5R)-2,3,4,5,6-pentahydroxyhexanal. Its dominance in nature may reflect that β-D-glucopyranose is the only aldohexose with every substituent equatorial in the <sup>4</sup>C<sub>1</sub> chair, minimizing steric strain and nonenzymatic glycation reactivity (glucose has the lowest open-chain fraction, about 0.002%, of the aldohexoses).</p>`,
      ],
      remember: 'D = Dexter = right (OH on the right at the bottom chiral carbon). ALDose = ALDehyde; ketOSE = ketone.',
    },
    {
      id: 'rings',
      title: 'Ring forms: alpha and beta',
      figure: 'glucoseRing',
      levels: [
        `<p>In water, a sugar chain bends around and bites its own tail, making a ring like a bracelet. When it closes, one -OH can end up pointing down or up. "Down" is called alpha and "up" is called beta. That tiny difference decides whether we can digest it.</p>`,
        `<p>In water, more than 99% of glucose exists as a <b>ring</b>. The -OH on C5 attacks the C=O carbon (C1), forming a six-membered ring containing an oxygen. C1 becomes a new chiral center called the <b>anomeric carbon</b>.</p>
         <ul><li><b>α (alpha)</b>: the anomeric -OH points <b>down</b> in a Haworth drawing, opposite the CH<sub>2</sub>OH group.</li>
         <li><b>β (beta)</b>: the anomeric -OH points <b>up</b>, on the same side as the CH<sub>2</sub>OH.</li></ul>`,
        `<p><b>Your instructor's shortcut</b>: compare the anomeric -OH (on C1) with the CH<sub>2</sub>OH (on C5) in a Haworth projection. <b>Alpha = trans</b> (opposite sides). <b>Beta = cis</b> (same side).</p>
         <p><b>Haworth projection</b>: the ring is drawn flat with the ring oxygen at the back right. Groups on the <b>right</b> in the Fischer projection point <b>down</b> in the Haworth; groups on the left point <b>up</b>. For D-sugars, the CH<sub>2</sub>OH points up.</p>
         <p><b>Mutarotation</b>: in solution, the ring opens and closes, so α and β interconvert. At equilibrium glucose is about 36% α, 64% β, and a trace of open chain.</p>
         <p>Glucose and galactose form 6-membered rings (pyranoses). Fructose forms a 5-membered ring (furanose) because C5's -OH attacks the ketone at C2. Ribose also forms a 5-membered ring.</p>
         <p><b>Reducing sugars</b>: a sugar with a free anomeric carbon can open to an aldehyde and be oxidized (it "reduces" Benedict's reagent, turning it from blue to brick red). All monosaccharides are reducing sugars.</p>`,
        `<ul><li>The open-chain aldehyde of glucose reacts slowly with hemoglobin (nonenzymatic glycation), forming <b>HbA1c</b>. It reflects average glucose over about 3 months; a value of 6.5% or higher supports a diabetes diagnosis, and many adults with diabetes aim for below 7%.</li>
         <li>Benedict's test was the old way to check urine glucose; today dipsticks use glucose oxidase.</li></ul>`,
        `<p>β-D-glucopyranose predominates because in the chair conformation its anomeric OH is equatorial. α still makes up 36%, more than sterics predict, because of the <b>anomeric effect</b>: an axial electronegative substituent at C1 is stabilized by hyperconjugation of a ring-oxygen lone pair into the C1-O σ* orbital (n→σ*). Advanced glycation end products (AGEs) from Amadori rearrangement of glycated proteins cross-link collagen and contribute to diabetic microvascular disease.</p>`,
      ],
      remember: 'Alpha = trans = "down" OH (Alpha Away). Beta = cis = "up" OH (Beta Buddies with CH2OH).',
    },
  ],
  flashcards: [
    { front: 'Aldose vs ketose', back: 'Aldose has an aldehyde (C=O at C1). Ketose has a ketone (C=O usually at C2).' },
    { front: 'Glucose', back: 'Aldohexose; blood sugar; called dextrose.' },
    { front: 'Fructose', back: 'Ketohexose; fruit sugar; forms a 5-membered ring.' },
    { front: 'Galactose', back: 'Aldohexose; differs from glucose at C4; part of lactose.' },
    { front: 'Ribose', back: 'Aldopentose; sugar in RNA and ATP.' },
    { front: 'How to assign D or L', back: 'OH on the bottom chiral carbon of a Fischer projection: right = D, left = L.' },
    { front: 'Enantiomers vs diastereomers', back: 'Enantiomers are mirror images (all centers flipped). Diastereomers are stereoisomers that are not mirror images.' },
    { front: 'Anomeric carbon', back: 'The new chiral carbon formed when the ring closes (C1 of glucose).' },
    { front: 'Alpha vs beta (Haworth)', back: 'Alpha: C1 OH trans to CH2OH (down). Beta: cis (up).' },
    { front: 'Reducing sugar', back: 'Has a free anomeric carbon that can open and be oxidized (positive Benedict\'s test).' },
  ],
};

const dipoly = {
  id: 'di-poly',
  title: 'Disaccharides and polysaccharides',
  summary: 'Sugars link through glycosidic bonds. Two make a disaccharide; thousands make starch, glycogen or cellulose.',
  objectives: [
    'Name the monosaccharides in lactose, maltose and sucrose.',
    'Name a glycosidic bond, such as α(1→4).',
    'Compare starch (amylose, amylopectin), glycogen, cellulose and chitin.',
  ],
  sections: [
    {
      id: 'disaccharides',
      title: 'Glycosidic bonds and disaccharides',
      levels: [
        `<p>Two sugar beads can snap together to make a pair. Table sugar is a glucose bead snapped to a fructose bead. Milk sugar is glucose plus galactose. Your gut has special scissors (enzymes) to cut each pair apart.</p>`,
        `<p>A <b>glycosidic bond</b> joins two sugars by condensation (water released). Hydrolysis breaks it.</p>
         <table><tr><th>Disaccharide</th><th>Made of</th><th>Found in</th></tr>
         <tr><td>Maltose</td><td>glucose + glucose</td><td>malt, starch digestion</td></tr>
         <tr><td>Lactose</td><td>galactose + glucose</td><td>milk</td></tr>
         <tr><td>Sucrose</td><td>glucose + fructose</td><td>table sugar</td></tr></table>`,
        `<p><b>Naming a glycosidic bond</b>: give the configuration of the anomeric carbon that forms the bond (α or β), then the two carbon numbers joined.</p>
         <ul><li><b>Maltose</b>: glucose-<b>α(1→4)</b>-glucose.</li>
         <li><b>Lactose</b>: galactose-<b>β(1→4)</b>-glucose.</li>
         <li><b>Sucrose</b>: glucose-<b>α,β(1→2)</b>-fructose (anomeric carbon of each sugar used).</li></ul>
         <p><b>Reducing or not</b>: maltose and lactose still have one free anomeric carbon, so they are reducing sugars. Sucrose uses both anomeric carbons in the bond, so it is <b>non-reducing</b>.</p>
         <p>The digestive enzymes are specific: maltase, lactase and sucrase each hydrolyze only their own disaccharide. Humans can hydrolyze α(1→4) bonds in starch but not β(1→4) bonds in cellulose. Lactase is the exception: it cuts lactose's β bond.</p>`,
        `<ul><li><b>Lactose intolerance</b>: low lactase; undigested lactose is fermented by colon bacteria (gas, bloating, diarrhea). Lactase tablets or lactose-free milk help. Many tablets contain lactose as a filler, which rarely matters but can for severe intolerance.</li>
         <li><b>Lactulose</b> (galactose-fructose, not digestible) is an osmotic laxative and treats hepatic encephalopathy by trapping ammonia as NH<sub>4</sub><sup>+</sup> in the colon. Expect 2 to 3 soft stools a day; monitor potassium.</li>
         <li>Sucrose is non-reducing, so sugar-sweetened products don't show on Benedict's test.</li></ul>`,
        `<p>Glycosidic bond formation in cells uses activated nucleotide sugars (UDP-glucose, UDP-galactose) and glycosyltransferases that set the linkage specificity. Retaining vs inverting glycosidases differ mechanistically: retaining enzymes use a double displacement through a covalent glycosyl-enzyme intermediate, while inverting enzymes use a single displacement with water. Adult lactase persistence arose from cis-regulatory mutations upstream of the LCT gene (such as -13910 C>T in Europeans) and is a classic example of gene-culture coevolution with dairying.</p>`,
      ],
      remember: 'Mal = Glu + Glu ("Mal two"). Lac = Gal + Glu (milk: Gal). Sucrose = Glu + Fru (Sweet Fruit).',
    },
    {
      id: 'polysaccharides',
      title: 'Starch, glycogen, cellulose and chitin',
      levels: [
        `<p>Polysaccharides are long chains of glucose beads, like a necklace with thousands of beads. Plants store energy as starch, your body stores it as glycogen, and plants build their walls from cellulose, which is like wood fiber. Bugs make their shells out of chitin.</p>`,
        `<ul><li><b>Starch</b> (plants, energy storage): <b>amylose</b> is unbranched α(1→4) glucose; <b>amylopectin</b> is α(1→4) with α(1→6) branches.</li>
         <li><b>Glycogen</b> (animals, stored in liver and muscle): like amylopectin but much more branched.</li>
         <li><b>Cellulose</b> (plant cell walls): β(1→4) glucose. Humans can't digest it; it is dietary fiber.</li>
         <li><b>Chitin</b> (insect and crab shells, fungal cell walls): β(1→4) chains of a nitrogen-containing glucose derivative (N-acetylglucosamine).</li></ul>`,
        `<p><b>Why the bond matters</b>: α(1→4) links make a <b>helical coil</b> that enzymes (amylase) can reach and that packs energy compactly. β(1→4) links make <b>straight chains</b> that lie side by side and form many <b>hydrogen bonds</b> between chains, creating strong fibers (cellulose).</p>
         <p><b>Branching</b>: glycogen branches every 8 to 12 glucoses; amylopectin about every 24 to 30. More branches = more chain ends = faster release of glucose when needed.</p>
         <p><b>Oligosaccharides</b> are short chains of about <b>3 to 9</b> sugars, often attached to proteins and lipids on cell surfaces (next lesson: blood types).</p>
         <p>All polysaccharides are formed by condensation and digested by hydrolysis.</p>`,
        `<ul><li>Liver glycogen maintains blood glucose between meals; it is depleted after about 24 hours of fasting. Glucagon (for severe hypoglycemia) works by breaking down liver glycogen, so it may fail in starved or alcohol-intoxicated clients.</li>
         <li>Fiber (cellulose and others) adds bulk and prevents constipation; teach increased fluid with fiber. Bulk-forming laxatives (psyllium) must be taken with a full glass of water to avoid obstruction.</li>
         <li>Hetastarch and dextran are polysaccharide IV volume expanders; they can impair clotting and are used less often now.</li>
         <li>Shellfish allergy is caused by proteins (tropomyosin), not chitin or iodine; it is not a contraindication to iodinated contrast.</li></ul>`,
        `<p>Glycogen granules are built on the self-glucosylating protein glycogenin; each β-particle holds about 55,000 glucose residues in up to 12 tiers, a size optimized (by mathematical modeling) for maximal glucose release per volume. Glycogen storage diseases (von Gierke, type I: glucose-6-phosphatase deficiency; Pompe, type II: lysosomal acid α-glucosidase deficiency, now treated with enzyme replacement) show how each enzyme matters. Cellulose's crystalline Iβ allomorph has parallel chains held by an extensive intra- and interchain H-bond network, which is why cellulases require multi-enzyme systems and why cellulosic biofuel remains costly.</p>`,
      ],
      remember: 'Alpha = Available energy (starch, glycogen). Beta = Building material (cellulose, chitin).',
    },
  ],
  flashcards: [
    { front: 'Glycosidic bond', back: 'Bond joining two sugars, formed by condensation.' },
    { front: 'Maltose', back: 'Glucose + glucose, α(1→4).' },
    { front: 'Lactose', back: 'Galactose + glucose, β(1→4).' },
    { front: 'Sucrose', back: 'Glucose + fructose, α,β(1→2); non-reducing.' },
    { front: 'Amylose vs amylopectin', back: 'Amylose: unbranched α(1→4). Amylopectin: α(1→4) with α(1→6) branches.' },
    { front: 'Glycogen', back: 'Animal storage polysaccharide; highly branched; liver and muscle.' },
    { front: 'Cellulose', back: 'β(1→4) glucose; plant walls; fiber, not digestible by humans.' },
    { front: 'Chitin', back: 'β(1→4) N-acetylglucosamine; insect shells, fungal walls.' },
    { front: 'Oligosaccharide', back: 'Short sugar chain of about 3 to 9 units.' },
  ],
};

const blood = {
  id: 'blood-types',
  title: 'Oligosaccharides and blood types',
  summary: 'Short sugar chains on red blood cells decide your ABO blood type.',
  objectives: [
    'Explain how oligosaccharides determine A, B, AB and O blood types.',
    'Predict safe transfusions using antigens and antibodies.',
  ],
  sections: [
    {
      id: 'abo',
      title: 'ABO blood groups',
      figure: 'bloodTypes',
      levels: [
        `<p>Every red blood cell wears a tiny sugar name tag. Some wear an "A" tag, some a "B" tag, some both, and some only the basic tag with nothing extra (type O). Your body's guards (antibodies) attack any tag they don't recognize.</p>`,
        `<p>Red blood cells carry <b>oligosaccharide antigens</b> on their surface. The base chain is the <b>O (H) antigen</b>. Adding one more sugar makes A or B:</p>
         <ul><li>Type <b>A</b>: H antigen + N-acetylgalactosamine.</li>
         <li>Type <b>B</b>: H antigen + galactose.</li>
         <li>Type <b>AB</b>: both. Type <b>O</b>: neither extra sugar.</li></ul>
         <p>Plasma has <b>antibodies</b> against the antigens you lack: type A has anti-B; type B has anti-A; type O has both; type AB has neither.</p>`,
        `<table><tr><th>Type</th><th>Antigens on RBC</th><th>Antibodies in plasma</th><th>Can receive RBCs from</th></tr>
         <tr><td>A</td><td>A</td><td>anti-B</td><td>A, O</td></tr>
         <tr><td>B</td><td>B</td><td>anti-A</td><td>B, O</td></tr>
         <tr><td>AB</td><td>A and B</td><td>none</td><td>A, B, AB, O (universal recipient)</td></tr>
         <tr><td>O</td><td>neither</td><td>anti-A and anti-B</td><td>O only (O is the universal donor of red cells)</td></tr></table>
         <p>The A and B genes code for <b>glycosyltransferase enzymes</b> that add the final sugar; the O allele makes an inactive enzyme. So blood type is a chemistry difference of one sugar.</p>
         <p>Rh factor is a separate protein antigen (D), not a carbohydrate: Rh+ or Rh−.</p>`,
        `<ul><li>Before a transfusion: verify the order, consent, and client identity and blood product with a second nurse at the bedside; take baseline vitals; stay with the client for the first 15 minutes.</li>
         <li><b>Acute hemolytic reaction</b> (ABO mismatch): fever, chills, back or flank pain, hypotension, dark urine. <b>Stop the transfusion</b>, keep the IV open with normal saline using new tubing, notify the provider and blood bank.</li>
         <li>Only 0.9% NaCl is compatible with blood products; dextrose causes RBC clumping and hemolysis.</li>
         <li>For plasma the rule flips: AB plasma is the universal donor plasma (it has no antibodies).</li></ul>`,
        `<p>The ABO glycosyltransferases differ by only four amino acids (Arg176Gly, Gly235Ser, Leu266Met, Gly268Ala), with residues 266 and 268 determining donor specificity (UDP-GalNAc vs UDP-Gal). The common O allele has a single-base deletion (261delG) causing a frameshift. Anti-A and anti-B are "naturally occurring" IgM, thought to arise from exposure to similar gut bacterial glycans. Enzymatic conversion of A and B red cells to universal O cells using bacterial glycosidases (for example from the gut microbe Flavonifractor plautii) is an active research area.</p>`,
      ],
      remember: 'You make antibodies against what you do NOT have. O gives to all RBC; AB receives all.',
    },
  ],
  flashcards: [
    { front: 'What determines ABO blood type?', back: 'Oligosaccharide antigens on red blood cell surfaces.' },
    { front: 'Type A antigen sugar', back: 'N-acetylgalactosamine added to the H antigen.' },
    { front: 'Type B antigen sugar', back: 'Galactose added to the H antigen.' },
    { front: 'Antibodies in type O plasma', back: 'Anti-A and anti-B.' },
    { front: 'Universal RBC donor / recipient', back: 'Donor: O negative. Recipient: AB positive.' },
    { front: 'Only IV fluid compatible with blood', back: '0.9% sodium chloride (normal saline).' },
  ],
};

const questions = [
  { id: 'q-mono-1', lesson: 'mono', level: 1, type: 'mc', tags: [], stem: 'What is the main sugar in your blood that cells use for fuel?', choices: ['Fructose', 'Glucose', 'Lactose', 'Cellulose'], answer: 1, explain: 'Glucose is blood sugar, the main fuel for cells.' },
  { id: 'q-mono-2', lesson: 'mono', level: 2, type: 'mc', tags: ['teas'], stem: 'Fructose is classified as a:', choices: ['Ketohexose', 'Aldohexose', 'Aldopentose', 'Disaccharide'], answer: 0, explain: 'Fructose has a ketone and six carbons.' },
  { id: 'q-mono-3', lesson: 'mono', level: 3, type: 'mc', tags: [], stem: 'In a Fischer projection, the OH on the chiral carbon farthest from the C=O points left. The sugar is:', choices: ['D', 'L', 'Alpha', 'Beta'], answer: 1, explain: 'Left = L, right = D. Alpha and beta describe ring forms, not D/L.' },
  { id: 'q-mono-4', lesson: 'mono', level: 3, type: 'mc', tags: [], stem: 'D-glucose and D-galactose differ only at C4. They are:', choices: ['Enantiomers', 'Diastereomers (epimers)', 'Structural isomers', 'The same compound'], answer: 1, explain: 'Stereoisomers that are not mirror images are diastereomers; differing at one center makes them epimers.' },
  { id: 'q-mono-5', lesson: 'mono', level: 3, type: 'mc', tags: [], stem: 'In a Haworth projection of D-glucose, the C1 OH is on the opposite side from the CH2OH. This is the:', choices: ['Alpha anomer', 'Beta anomer', 'L form', 'Open-chain form'], answer: 0, explain: 'Alpha = trans (opposite sides, OH down). Beta = cis.' },
  { id: 'q-mono-6', lesson: 'mono', level: 3, type: 'mc', tags: [], stem: 'The CH2OH group at C6 of glucose is what type of alcohol?', choices: ['Primary', 'Secondary', 'Tertiary', 'Not an alcohol'], answer: 0, explain: 'C6 is bonded to only one other carbon (C5), so it is a primary alcohol.' },
  { id: 'q-mono-7', lesson: 'mono', level: 2, type: 'mc', tags: [], stem: 'Which sugar is part of RNA?', choices: ['Glucose', 'Ribose', 'Galactose', 'Sucrose'], answer: 1, explain: 'Ribose (an aldopentose) is RNA\'s backbone sugar.' },
  { id: 'q-mono-8', lesson: 'mono', level: 4, type: 'mc', tags: ['nclex'], stem: 'A conscious client\'s glucose is 58 mg/dL. What is the nurse\'s FIRST action?', choices: ['Give 15 g of fast-acting carbohydrate and recheck in 15 minutes', 'Give the scheduled insulin', 'Start D5W at a keep-open rate only', 'Wait for the next meal'], answer: 0, explain: 'The rule of 15 treats hypoglycemia in a client who can swallow. IV dextrose or glucagon is for clients who cannot.' },
  { id: 'q-mono-9', lesson: 'mono', level: 4, type: 'mc', tags: ['nclex'], stem: 'HbA1c reflects average blood glucose over about:', choices: ['24 hours', '1 week', '3 months', '1 year'], answer: 2, explain: 'Glucose binds hemoglobin for the life of the RBC (about 120 days), so HbA1c reflects about 3 months.' },
  { id: 'q-mono-10', lesson: 'mono', level: 5, type: 'mc', tags: [], stem: 'Why is the α-anomer of glucose present at 36% even though its anomeric OH is axial?', choices: ['Hydrogen bonding to C6', 'The anomeric effect: n→σ* hyperconjugation from the ring oxygen stabilizes an axial C1 substituent', 'α-glucose is aromatic', 'Mutarotation is impossible'], answer: 1, explain: 'Ring-oxygen lone-pair donation into the C1-O σ* orbital favors the axial position, offsetting steric strain.' },
  { id: 'q-dp-1', lesson: 'di-poly', level: 1, type: 'mc', tags: [], stem: 'Table sugar is made of which two simple sugars?', choices: ['Glucose and fructose', 'Glucose and galactose', 'Two glucoses', 'Fructose and ribose'], answer: 0, explain: 'Sucrose = glucose + fructose.' },
  { id: 'q-dp-2', lesson: 'di-poly', level: 2, type: 'mc', tags: ['teas'], stem: 'Lactose is made of:', choices: ['Glucose + glucose', 'Galactose + glucose', 'Glucose + fructose', 'Fructose + galactose'], answer: 1, explain: 'Milk sugar lactose = galactose + glucose.' },
  { id: 'q-dp-3', lesson: 'di-poly', level: 3, type: 'mc', tags: [], stem: 'The glycosidic bond in maltose is:', choices: ['β(1→4)', 'α(1→4)', 'α,β(1→2)', 'α(1→6)'], answer: 1, explain: 'Maltose is glucose-α(1→4)-glucose.' },
  { id: 'q-dp-4', lesson: 'di-poly', level: 3, type: 'mc', tags: [], stem: 'Which disaccharide is NOT a reducing sugar?', choices: ['Maltose', 'Lactose', 'Sucrose', 'All are reducing'], answer: 2, explain: 'Both anomeric carbons of sucrose are tied up in the bond, so it cannot open to an aldehyde.' },
  { id: 'q-dp-5', lesson: 'di-poly', level: 3, type: 'mc', tags: [], stem: 'Humans cannot digest cellulose because:', choices: ['It contains fructose', 'We lack enzymes to hydrolyze β(1→4) glycosidic bonds', 'It is not made of glucose', 'It is a protein'], answer: 1, explain: 'Cellulose is β(1→4) glucose; our amylase only cuts α bonds.' },
  { id: 'q-dp-6', lesson: 'di-poly', level: 3, type: 'mc', tags: [], stem: 'Which polysaccharide is the most highly branched?', choices: ['Amylose', 'Cellulose', 'Glycogen', 'Chitin'], answer: 2, explain: 'Glycogen branches every 8 to 12 residues, allowing fast glucose release.' },
  { id: 'q-dp-7', lesson: 'di-poly', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client on lactulose for hepatic encephalopathy has 3 soft stools a day. The nurse should:', choices: ['Hold the next dose', 'Recognize the expected effect and monitor mental status and potassium', 'Give an antidiarrheal', 'Switch to a lactose-free diet'], answer: 1, explain: 'Lactulose aims for 2 to 3 soft stools daily to remove ammonia. Watch for hypokalemia and dehydration.' },
  { id: 'q-dp-8', lesson: 'di-poly', level: 2, type: 'mc', tags: [], stem: 'Chitin is found in:', choices: ['Human muscle', 'Insect exoskeletons and fungal walls', 'Milk', 'Blood plasma'], answer: 1, explain: 'Chitin forms the hard shells of insects and crustaceans and fungal cell walls.' },
  { id: 'q-dp-9', lesson: 'di-poly', level: 5, type: 'mc', tags: [], stem: 'Pompe disease (glycogen storage disease type II) results from deficiency of:', choices: ['Glucose-6-phosphatase', 'Lysosomal acid α-glucosidase', 'Glycogen synthase', 'Lactase'], answer: 1, explain: 'Glycogen accumulates in lysosomes, especially in heart and skeletal muscle; enzyme replacement therapy (alglucosidase alfa) is available. Von Gierke disease is glucose-6-phosphatase deficiency.' },
  { id: 'q-dp-10', lesson: 'di-poly', level: 3, type: 'sata', tags: [], stem: 'Select all polysaccharides made of glucose joined by α bonds.', choices: ['Amylose', 'Amylopectin', 'Glycogen', 'Cellulose', 'Chitin'], answer: [0, 1, 2], explain: 'Starch (amylose, amylopectin) and glycogen use α bonds. Cellulose and chitin use β(1→4).' },
  { id: 'q-bt-1', lesson: 'blood-types', level: 1, type: 'mc', tags: [], stem: 'Blood type is decided by:', choices: ['Sugar "name tags" on red blood cells', 'The color of the blood', 'How much water is in blood', 'The number of white cells'], answer: 0, explain: 'Short sugar chains (oligosaccharides) on RBCs set the ABO type.' },
  { id: 'q-bt-2', lesson: 'blood-types', level: 2, type: 'mc', tags: ['teas'], stem: 'A person with type B blood has antibodies against:', choices: ['B antigen', 'A antigen', 'Both A and B', 'Neither'], answer: 1, explain: 'You make antibodies against the antigens you lack. Type B lacks A.' },
  { id: 'q-bt-3', lesson: 'blood-types', level: 3, type: 'mc', tags: [], stem: 'Which red cells can a type A client safely receive?', choices: ['A and O', 'A and B', 'Only AB', 'Any type'], answer: 0, explain: 'Type A plasma has anti-B, so B and AB cells would be attacked.' },
  { id: 'q-bt-4', lesson: 'blood-types', level: 3, type: 'mc', tags: [], stem: 'The difference between A and B antigens is:', choices: ['A protein vs a lipid', 'The final sugar added to the H antigen', 'The number of hemoglobin molecules', 'The Rh protein'], answer: 1, explain: 'A adds N-acetylgalactosamine; B adds galactose.' },
  { id: 'q-bt-5', lesson: 'blood-types', level: 4, type: 'mc', tags: ['nclex'], stem: 'Ten minutes into a transfusion, the client reports flank pain and chills. The nurse\'s FIRST action is to:', choices: ['Slow the transfusion', 'Stop the transfusion and keep the IV open with normal saline using new tubing', 'Give acetaminophen and continue', 'Recheck the blood type in 1 hour'], answer: 1, explain: 'These are signs of an acute hemolytic reaction. Stop the blood first, then maintain access, notify the provider and blood bank.' },
  { id: 'q-bt-6', lesson: 'blood-types', level: 4, type: 'mc', tags: ['nclex'], stem: 'Which IV fluid may be hung with packed red blood cells?', choices: ['D5W', 'Lactated Ringer\'s', '0.9% sodium chloride', 'D5 0.45% NaCl'], answer: 2, explain: 'Only normal saline is compatible; dextrose causes RBC clumping and hemolysis, and the calcium in LR can trigger clotting.' },
  { id: 'q-bt-7', lesson: 'blood-types', level: 5, type: 'mc', tags: [], stem: 'The most common O allele produces no functional enzyme because of:', choices: ['A single-base deletion causing a frameshift', 'Loss of the whole chromosome 9', 'A carbohydrate defect in RBC membranes', 'An Rh mutation'], answer: 0, explain: 'The 261delG deletion shifts the reading frame, giving a truncated, inactive glycosyltransferase.' },
  { id: 'q-mono-11', lesson: 'mono', level: 1, type: 'mc', tags: [], stem: 'Which of these is a simple sugar (monosaccharide)?', choices: ['Starch', 'Glucose', 'Cellulose', 'Sucrose'], answer: 1, explain: 'Glucose is a single sugar unit. Sucrose is two units; starch and cellulose are long chains.' },
  { id: 'q-mono-12', lesson: 'mono', level: 3, type: 'mc', tags: [], stem: 'A monosaccharide with its C=O at the end of the chain (an aldehyde) is called:', choices: ['A ketose', 'An aldose', 'An alditol', 'An anomer'], answer: 1, explain: 'Aldose = aldehyde group at the end (like glucose). Ketose = ketone group in the middle (like fructose).' },
  { id: 'q-dp-11', lesson: 'di-poly', level: 2, type: 'mc', tags: ['teas'], stem: 'Plants store glucose as:', choices: ['Glycogen', 'Starch', 'Cellulose', 'Chitin'], answer: 1, explain: 'Plants store energy as starch. Animals store it as glycogen. Cellulose is a plant structural fiber, not storage.' },
  { id: 'q-dp-12', lesson: 'di-poly', level: 4, type: 'mc', tags: [], stem: 'Why does a person with lactase deficiency get bloating and diarrhea after drinking milk?', choices: ['Lactose is absorbed too quickly', 'Undigested lactose draws water into the bowel and gut bacteria ferment it into gas', 'Lactose turns into cellulose', 'Lactose raises blood glucose very high'], answer: 1, explain: 'Without lactase, lactose stays in the gut. It pulls water in by osmosis, and bacteria ferment it, making gas.' },
  { id: 'q-bt-8', lesson: 'blood-types', level: 2, type: 'mc', tags: ['teas'], stem: 'Which blood type is called the universal red cell donor?', choices: ['A positive', 'B positive', 'AB positive', 'O negative'], answer: 3, explain: 'O negative red cells have no A, B or Rh(D) antigens, so they will not be attacked by a recipient\'s antibodies.' },
  { id: 'q-bt-9', lesson: 'blood-types', level: 3, type: 'mc', tags: [], stem: 'A person with type AB blood has which antibodies in their plasma?', choices: ['Anti-A only', 'Anti-B only', 'Both anti-A and anti-B', 'Neither anti-A nor anti-B'], answer: 3, explain: 'You make antibodies only against the antigens you lack. AB has both antigens, so neither antibody is made. That is why AB is the universal red cell recipient.' },
];

const glossary = [
  { term: 'Carbohydrate', say: 'kar-boh-HY-drate', parts: 'carbo (carbon) + hydrate (water)', def: 'Polyhydroxy aldehyde or ketone, or a polymer of them.', lesson: 'mono' },
  { term: 'Monosaccharide', say: 'mon-oh-SAK-uh-ride', parts: 'mono- (one) + sakcharon (sugar)', def: 'A single sugar unit.', lesson: 'mono' },
  { term: 'Aldose', say: 'AL-dohs', parts: 'aldehyde + -ose (sugar)', def: 'Sugar with an aldehyde group.', lesson: 'mono' },
  { term: 'Ketose', say: 'KEE-tohs', parts: 'ketone + -ose', def: 'Sugar with a ketone group.', lesson: 'mono' },
  { term: 'Anomer', say: 'AN-oh-mer', parts: 'ano- (upper) + meros (part)', def: 'Ring forms differing only at the anomeric carbon (α or β).', lesson: 'mono' },
  { term: 'Diastereomer', say: 'dy-uh-STAIR-ee-oh-mer', parts: 'dia- (apart) + stereo (solid)', def: 'Stereoisomers that are not mirror images.', lesson: 'mono' },
  { term: 'Dextrose', say: 'DEK-strohs', parts: 'dexter (right)', def: 'D-glucose, the name used for IV fluids.', lesson: 'mono' },
  { term: 'Glycosidic bond', say: 'gly-koh-SID-ik', parts: 'glykys (sweet)', def: 'Bond linking sugars together.', lesson: 'di-poly' },
  { term: 'Disaccharide', say: 'dy-SAK-uh-ride', parts: 'di- (two) + sakcharon', def: 'Two sugar units joined.', lesson: 'di-poly' },
  { term: 'Polysaccharide', say: 'pol-ee-SAK-uh-ride', parts: 'poly- (many) + sakcharon', def: 'Long chain of sugar units.', lesson: 'di-poly' },
  { term: 'Glycogen', say: 'GLY-koh-jen', parts: 'glykys (sweet) + -gen (producing)', def: 'Branched glucose storage polymer in animals.', lesson: 'di-poly' },
  { term: 'Cellulose', say: 'SEL-yoo-lohs', parts: 'cellula (small room)', def: 'β(1→4) glucose polymer in plant cell walls.', lesson: 'di-poly' },
  { term: 'Chitin', say: 'KY-tin', parts: 'chiton (tunic)', def: 'Polysaccharide of N-acetylglucosamine in exoskeletons.', lesson: 'di-poly' },
  { term: 'Oligosaccharide', say: 'ol-ih-goh-SAK-uh-ride', parts: 'oligos (few) + sakcharon', def: 'Short sugar chain (about 3 to 9 units).', lesson: 'blood-types' },
  { term: 'Antigen', say: 'AN-tih-jen', parts: 'anti(body) + -gen (producing)', def: 'Molecule recognized by antibodies.', lesson: 'blood-types' },
];

const spicy = {
  'disaccharides': 'Sucrose is the power couple of the sugar world: glucose and fructose holding each other so tightly by their anomeric hands that neither can go off and reduce anything else.',
  'abo': 'Type O is the generous friend who gives red cells to everyone but can only accept from other O\'s. Type AB takes from everybody.',
};

export default {
  id: 'carbs',
  title: 'Carbohydrates',
  intro: 'Carbohydrates are the body\'s fast fuel, its energy storage and part of its ID badges. This unit covers simple sugars and their ring forms, how sugars link into disaccharides and polysaccharides, and how short sugar chains set your blood type.',
  lessons: [mono, dipoly, blood],
  questions,
  glossary,
  spicy,
};
