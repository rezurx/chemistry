// Unit 9: Acids, Bases and Equilibrium (Frost & Deal ch. 9; her Exam 3).
// Emphasis from her instructor: Arrhenius, Brønsted-Lowry (and Lewis) definitions; properties;
// naming binary and oxy acids (-ate → -ic, -ite → -ous); strong acids HCl, HBr, HI, HNO3, HClO4,
// H2SO4 and strong bases NaOH, LiOH, KOH, Ca(OH)2; NH3 as a weak base; acid + metal, acid +
// carbonate/bicarbonate, neutralization; equilibrium constant and Le Chatelier; conjugate pairs;
// Kw and pH; Ka and pKa; amino acid charge vs pH (pI, zwitterion); buffers (describe the process);
// the bicarbonate buffer, acidosis and alkalosis.

const theories = {
  id: 'theories',
  title: 'What acids and bases are',
  summary: 'Acids donate H+, bases accept it. Strong ones ionize completely; weak ones only partly.',
  objectives: [
    'Define acids and bases by the Arrhenius, Brønsted-Lowry and Lewis theories.',
    'Identify conjugate acid-base pairs.',
    'Name the six strong acids and four strong bases in your course.',
    'Name binary acids and oxyacids.',
  ],
  sections: [
    {
      id: 'definitions',
      title: 'Three theories and conjugate pairs',
      levels: [
        `<p>Acids taste sour, like lemons and vinegar. Bases taste bitter and feel slippery, like soap. When you mix an acid and a base, they cancel each other out, like how an antacid calms a sour stomach.</p>`,
        `<ul><li><b>Arrhenius</b>: an acid makes <b>H<sup>+</sup></b> (really H<sub>3</sub>O<sup>+</sup>, hydronium) in water; a base makes <b>OH<sup>−</sup></b> in water.</li>
         <li><b>Brønsted-Lowry</b>: an acid is a <b>proton (H<sup>+</sup>) donor</b>; a base is a <b>proton acceptor</b>. Works even without OH<sup>−</sup> (NH<sub>3</sub> is a base because it accepts H<sup>+</sup>).</li>
         <li><b>Lewis</b>: an acid accepts an electron pair; a base donates an electron pair (the broadest definition).</li></ul>
         <p><b>Properties</b>: acids taste sour, turn blue litmus red, react with metals to make H<sub>2</sub>, and react with carbonates to make CO<sub>2</sub>. Bases taste bitter, feel slippery, turn red litmus blue.</p>`,
        `<p><b>Conjugate pairs</b> differ by one H<sup>+</sup>. In HF + H<sub>2</sub>O ⇌ F<sup>−</sup> + H<sub>3</sub>O<sup>+</sup>: HF (acid) and F<sup>−</sup> (its <b>conjugate base</b>); H<sub>2</sub>O (base) and H<sub>3</sub>O<sup>+</sup> (its <b>conjugate acid</b>).</p>
         <p>In NH<sub>3</sub> + H<sub>2</sub>O ⇌ NH<sub>4</sub><sup>+</sup> + OH<sup>−</sup>: NH<sub>3</sub> is the base, NH<sub>4</sub><sup>+</sup> its conjugate acid; water acts as the acid, OH<sup>−</sup> its conjugate base. Water is <b>amphoteric</b> (can act as acid or base).</p>
         <p><b>Strong vs weak</b>: strong acids and bases <b>ionize 100%</b> (single arrow); weak ones ionize only partly (equilibrium arrow ⇌). The stronger the acid, the weaker its conjugate base.</p>
         <table><tr><th>Strong acids (your course list)</th><th>Strong bases (your course list)</th></tr>
         <tr><td>HCl, HBr, HI, HNO<sub>3</sub>, HClO<sub>4</sub>, H<sub>2</sub>SO<sub>4</sub></td><td>NaOH, LiOH, KOH, Ca(OH)<sub>2</sub></td></tr></table>
         <p>Everything else is treated as weak: acetic acid, carbonic acid, phosphoric acid, HF; ammonia (NH<sub>3</sub>) is the classic weak base. "Strong" is about ionization, not concentration: dilute HCl is still a strong acid.</p>`,
        `<ul><li>Stomach acid is HCl (pH 1.5 to 3.5). Pancreatic juice and bile contain bicarbonate to neutralize it in the duodenum.</li>
         <li>Strong bases (drain cleaners) cause deeper burns than acids (liquefaction necrosis). Do not induce vomiting after caustic ingestion; irrigate skin and eyes with water for at least 15 to 20 minutes.</li>
         <li>Ammonia, a weak base, builds up in liver failure and causes confusion (hepatic encephalopathy).</li></ul>`,
        `<p>Acid strength in water is "leveled": every acid stronger than H<sub>3</sub>O<sup>+</sup> appears equally strong because it fully protonates water; differentiating solvents (acetic acid) reveal HClO<sub>4</sub> > HI > HBr > HCl. Hydronium is itself a simplification; spectroscopy and simulation show the proton delocalized among Eigen (H<sub>9</sub>O<sub>4</sub><sup>+</sup>) and Zundel (H<sub>5</sub>O<sub>2</sub><sup>+</sup>) structures, moving by the Grotthuss mechanism, which explains its anomalously high mobility. Lewis acidity underlies metalloenzymes: Zn<sup>2+</sup> in carbonic anhydrase lowers the pK<sub>a</sub> of bound water from about 15.7 to about 7.</p>`,
      ],
      remember: 'Brønsted: Acid Donates (A-D), Base Accepts. Strong acids: "So I Brought No Clean Clothes": HCl, HBr, HI, HNO3, HClO4, H2SO4.',
    },
    {
      id: 'acid-naming',
      title: 'Naming acids',
      practice: ['acid-naming'],
      levels: [
        `<p>Acid names follow a pattern, like a secret code. If you know the name of the piece without the hydrogen, you can work out the acid's name.</p>`,
        `<p><b>Binary acids</b> (H + one nonmetal, dissolved in water): <b>hydro- + stem + -ic acid</b>. HCl = hydrochloric acid; HBr = hydrobromic acid; HF = hydrofluoric acid.</p>
         <p><b>Oxyacids</b> (H + polyatomic ion with oxygen): name from the ion, no "hydro-":</p>
         <ul><li>-<b>ate</b> ion → -<b>ic</b> acid: nitrate → nitric acid (HNO<sub>3</sub>); sulfate → sulfuric acid (H<sub>2</sub>SO<sub>4</sub>).</li>
         <li>-<b>ite</b> ion → -<b>ous</b> acid: nitrite → nitrous acid (HNO<sub>2</sub>); sulfite → sulfurous acid (H<sub>2</sub>SO<sub>3</sub>).</li></ul>`,
        `<table><tr><th>Ion</th><th>Acid</th><th>Formula</th></tr>
         <tr><td>chloride Cl<sup>−</sup></td><td>hydrochloric acid</td><td>HCl</td></tr>
         <tr><td>nitrate NO<sub>3</sub><sup>−</sup></td><td>nitric acid</td><td>HNO<sub>3</sub></td></tr>
         <tr><td>carbonate CO<sub>3</sub><sup>2−</sup></td><td>carbonic acid</td><td>H<sub>2</sub>CO<sub>3</sub></td></tr>
         <tr><td>phosphate PO<sub>4</sub><sup>3−</sup></td><td>phosphoric acid</td><td>H<sub>3</sub>PO<sub>4</sub></td></tr>
         <tr><td>acetate C<sub>2</sub>H<sub>3</sub>O<sub>2</sub><sup>−</sup></td><td>acetic acid</td><td>HC<sub>2</sub>H<sub>3</sub>O<sub>2</sub></td></tr>
         <tr><td>chlorate ClO<sub>3</sub><sup>−</sup></td><td>chloric acid</td><td>HClO<sub>3</sub></td></tr>
         <tr><td>perchlorate ClO<sub>4</sub><sup>−</sup></td><td>perchloric acid</td><td>HClO<sub>4</sub></td></tr>
         <tr><td>cyanide CN<sup>−</sup></td><td>hydrocyanic acid</td><td>HCN</td></tr></table>
         <p>The number of H atoms equals the ion's negative charge. Cyanide ends in "-ide," so it gets "hydro-" even though it is polyatomic.</p>`,
        `<ul><li>Phosphoric acid is in cola drinks; heavy intake is linked to lower bone density.</li>
         <li>Hydrocyanic acid (HCN) and cyanide salts block cellular respiration; cyanide poisoning from smoke inhalation is treated with hydroxocobalamin (a vitamin B12 form).</li>
         <li>Acetic acid (vinegar, 0.25% to 1%) is used to irrigate some wounds and as a test for cervical lesions.</li></ul>`,
        `<p>Oxyacid strength rises with the number of oxygens not bonded to H (Pauling's rules: pK<sub>a</sub> ≈ 8 − 5p, where p is the number of terminal O). HClO (pK<sub>a</sub> 7.5) < HClO<sub>2</sub> (2) < HClO<sub>3</sub> (−1) < HClO<sub>4</sub> (about −10): more terminal oxygens delocalize the conjugate base's negative charge. Hypochlorous acid (HOCl) is produced by neutrophil myeloperoxidase from H<sub>2</sub>O<sub>2</sub> and Cl<sup>−</sup> as a microbicide, and is also sold as a wound cleanser.</p>`,
      ],
      remember: '"I ATE something ICky" (-ate → -ic). "The ITE was delicIOUS" (-ite → -ous). No oxygen? HYDRO-...-ic.',
    },
  ],
  flashcards: [
    { front: 'Arrhenius acid / base', back: 'Acid makes H+ in water; base makes OH− in water.' },
    { front: 'Brønsted-Lowry acid / base', back: 'Acid donates H+; base accepts H+.' },
    { front: 'Lewis acid / base', back: 'Acid accepts an electron pair; base donates one.' },
    { front: 'Conjugate base of H2CO3', back: 'HCO3− (bicarbonate).' },
    { front: 'Conjugate acid of NH3', back: 'NH4+ (ammonium).' },
    { front: 'Six strong acids', back: 'HCl, HBr, HI, HNO3, HClO4, H2SO4.' },
    { front: 'Four strong bases (your course list)', back: 'NaOH, LiOH, KOH, Ca(OH)2.' },
    { front: 'Common weak base', back: 'Ammonia, NH3.' },
    { front: 'Amphoteric', back: 'Can act as an acid or a base (water, bicarbonate).' },
    { front: '-ate ion → acid', back: '-ic acid (sulfate → sulfuric).' },
    { front: '-ite ion → acid', back: '-ous acid (nitrite → nitrous).' },
  ],
};

const equilibrium = {
  id: 'equilibrium',
  title: 'Chemical equilibrium',
  summary: 'Many reactions run both ways at once. At equilibrium the rates match, and the equilibrium constant tells which side is favored.',
  objectives: [
    'Describe dynamic equilibrium.',
    'Write an equilibrium constant expression and interpret K.',
    'Use Le Chatelier\'s principle to predict shifts.',
  ],
  sections: [
    {
      id: 'k-lechatelier',
      title: 'K and Le Chatelier\'s principle',
      levels: [
        `<p>Picture two kids tossing balls over a fence to each other's yards. Eventually they throw at the same speed, so the number of balls in each yard stops changing, even though balls are still flying. That's equilibrium.</p>
         <p>If you dump more balls into one yard, that kid starts throwing more back over. The system pushes back against the change.</p>`,
        `<p>In a <b>reversible reaction</b> (⇌), forward and reverse reactions both happen. <b>Equilibrium</b> is reached when their <b>rates are equal</b>; concentrations stop changing (but are not necessarily equal).</p>
         <p><b>Le Chatelier's principle</b>: if a stress is applied to a system at equilibrium, the system shifts to relieve the stress.</p>
         <ul><li>Add reactant (or remove product) → shift right, toward products.</li>
         <li>Add product (or remove reactant) → shift left.</li></ul>`,
        `<p><b>Equilibrium constant</b> for aA + bB ⇌ cC + dD:</p>
         <p><b>K = [C]<sup>c</sup>[D]<sup>d</sup> / [A]<sup>a</sup>[B]<sup>b</sup></b></p>
         <p>Products over reactants, each raised to its coefficient. Pure solids and liquids (including water as solvent) are left out.</p>
         <ul><li>K much greater than 1: products favored.</li>
         <li>K much less than 1: reactants favored.</li>
         <li>K near 1: significant amounts of both.</li></ul>
         <p><b>Stresses</b>: concentration changes (above); <b>temperature</b> (treat heat as a reactant in endothermic reactions and a product in exothermic ones; temperature is the only stress that changes K); <b>pressure/volume</b> for gases (higher pressure shifts toward fewer gas moles). A <b>catalyst does not shift</b> equilibrium.</p>
         <p>Example: N<sub>2</sub> + 3H<sub>2</sub> ⇌ 2NH<sub>3</sub> + heat. Removing NH<sub>3</sub> → right. Raising temperature → left. Raising pressure → right (4 gas moles → 2).</p>`,
        `<ul><li><b>The bicarbonate system</b>: CO<sub>2</sub> + H<sub>2</sub>O ⇌ H<sub>2</sub>CO<sub>3</sub> ⇌ H<sup>+</sup> + HCO<sub>3</sub><sup>−</sup>. Hypoventilation raises CO<sub>2</sub> and shifts right, making more H<sup>+</sup> (respiratory acidosis). Hyperventilation removes CO<sub>2</sub>, shifting left (respiratory alkalosis).</li>
         <li><b>Oxygen loading</b>: Hb + 4O<sub>2</sub> ⇌ Hb(O<sub>2</sub>)<sub>4</sub>. High P<sub>O2</sub> in lungs shifts right (loading); low P<sub>O2</sub> in tissues shifts left (unloading).</li></ul>`,
        `<p>K relates to free energy: ΔG° = −RT ln K, and its temperature dependence follows the van 't Hoff equation, d ln K/dT = ΔH°/RT<sup>2</sup>. Thermodynamic K uses activities, not concentrations. Living systems are open and far from equilibrium; their steady states are maintained by continuous energy input, and the mass-action ratio Q of a reaction (compared with K) reveals which steps are regulated: reactions with Q close to K are near-equilibrium and readily reversible.</p>`,
      ],
      remember: 'Le Chatelier: the system pushes back. Add it, it shifts away; remove it, it shifts toward.',
    },
  ],
  flashcards: [
    { front: 'Dynamic equilibrium', back: 'Forward and reverse rates are equal; concentrations constant.' },
    { front: 'Equilibrium constant expression', back: 'K = [products]^coefficients / [reactants]^coefficients.' },
    { front: 'K much greater than 1', back: 'Products favored at equilibrium.' },
    { front: 'Le Chatelier\'s principle', back: 'A system at equilibrium shifts to relieve an applied stress.' },
    { front: 'Only stress that changes K', back: 'Temperature.' },
    { front: 'Effect of a catalyst on equilibrium', back: 'None; reaches equilibrium faster.' },
  ],
};

const ph = {
  id: 'ph',
  title: 'Water, Kw and pH',
  summary: 'pH is a log scale for [H3O+]. Each pH unit is a tenfold change, and blood pH must stay between 7.35 and 7.45.',
  objectives: [
    'Use Kw = [H3O+][OH−] = 1.0 × 10^-14.',
    'Calculate pH from [H3O+] and [H3O+] from pH.',
    'Relate Ka and pKa to acid strength.',
  ],
  sections: [
    {
      id: 'ph-scale',
      title: 'The pH scale',
      figure: 'phScale',
      practice: ['ph', 'h-from-ph', 'kw'],
      levels: [
        `<p>pH is a number from 0 to 14 that tells you how sour (acidic) or soapy (basic) something is. 7 is right in the middle: pure water. Lemon juice is about 2. Soap is about 10. Your blood is just a tiny bit basic, about 7.4.</p>`,
        `<ul><li><b>pH less than 7</b>: acidic. <b>pH 7</b>: neutral. <b>pH greater than 7</b>: basic (alkaline).</li>
         <li>Each pH unit is a <b>10-fold</b> change: pH 3 is 10 times more acidic than pH 4 and 100 times more than pH 5.</li>
         <li>Normal blood pH: <b>7.35 to 7.45</b>.</li></ul>`,
        `<p><b>Water self-ionizes</b>: H<sub>2</sub>O + H<sub>2</sub>O ⇌ H<sub>3</sub>O<sup>+</sup> + OH<sup>−</sup>. At 25 °C, <b>K<sub>w</sub> = [H<sub>3</sub>O<sup>+</sup>][OH<sup>−</sup>] = 1.0 × 10<sup>−14</sup></b>. In pure water both are 1.0 × 10<sup>−7</sup> M.</p>
         <p>If [H<sub>3</sub>O<sup>+</sup>] = 1.0 × 10<sup>−3</sup> M, then [OH<sup>−</sup>] = 1.0 × 10<sup>−14</sup> / 1.0 × 10<sup>−3</sup> = 1.0 × 10<sup>−11</sup> M.</p>
         <p><b>pH = −log[H<sub>3</sub>O<sup>+</sup>]</b>. <b>[H<sub>3</sub>O<sup>+</sup>] = 10<sup>−pH</sup></b>. pOH = −log[OH<sup>−</sup>], and <b>pH + pOH = 14</b>.</p>
         <p>Example: [H<sub>3</sub>O<sup>+</sup>] = 2.5 × 10<sup>−4</sup> M → pH = −log(2.5 × 10<sup>−4</sup>) = <b>3.60</b>. On a TI-30Xa: 2.5 EE 4 +/− , log, +/−. Sig fig rule: the number of decimal places in pH equals the sig figs in the concentration.</p>
         <p>Example: pH 9.20 → [H<sub>3</sub>O<sup>+</sup>] = 10<sup>−9.20</sup> = <b>6.3 × 10<sup>−10</sup> M</b> (use 2nd, log for 10<sup>x</sup>).</p>
         <p><b>K<sub>a</sub> and pK<sub>a</sub></b>: for HA ⇌ H<sup>+</sup> + A<sup>−</sup>, K<sub>a</sub> = [H<sup>+</sup>][A<sup>−</sup>]/[HA]. Larger K<sub>a</sub> = stronger acid. pK<sub>a</sub> = −log K<sub>a</sub>, so a <b>smaller pK<sub>a</sub> = stronger acid</b>. Acetic acid pK<sub>a</sub> 4.76; carbonic acid 6.35 (6.1 in plasma); ammonium 9.25.</p>`,
        `<ul><li>Blood pH below 7.35 = <b>acidosis</b>; above 7.45 = <b>alkalosis</b>. Below about 6.8 or above about 7.8 is usually fatal.</li>
         <li>Gastric aspirate pH of 5 or less supports (but does not alone confirm) correct feeding tube placement; X-ray is the gold standard for blind-inserted tubes.</li>
         <li>Normal urine pH 4.5 to 8; vaginal pH about 3.8 to 4.5 (protective acidity); skin about 5.5 (the "acid mantle"; harsh alkaline soaps disrupt it).</li></ul>`,
        `<p>pH is formally defined by hydrogen ion <b>activity</b> and measured with a glass electrode whose potential changes about 59 mV per pH unit at 25 °C (61.5 mV at 37 °C, per the Nernst equation). K<sub>w</sub> is temperature dependent (about 2.4 × 10<sup>−14</sup> at 37 °C), so neutral pH at body temperature is about 6.8, and the intracellular pH (about 7.2) is only slightly alkaline relative to neutrality. Blood gas analyzers measure at 37 °C; temperature correction for hypothermic patients is debated (alpha-stat vs pH-stat strategies in cardiac surgery).</p>`,
      ],
      remember: 'Low pH = lots of H+ = acid. pH = −log[H+]. pH + pOH = 14. Smaller pKa = stronger acid.',
    },
  ],
  flashcards: [
    { front: 'Kw at 25 °C', back: '[H3O+][OH−] = 1.0 × 10^-14.' },
    { front: 'pH formula', back: 'pH = −log[H3O+].' },
    { front: '[H3O+] from pH', back: '[H3O+] = 10^-pH.' },
    { front: 'pH + pOH', back: '14.' },
    { front: 'How much more acidic is pH 3 than pH 5?', back: '100 times (10^2).' },
    { front: 'Normal blood pH', back: '7.35 to 7.45.' },
    { front: 'pKa and acid strength', back: 'Smaller pKa (larger Ka) = stronger acid.' },
  ],
};

const reactionsAB = {
  id: 'reactions-ab',
  title: 'Reactions of acids and bases',
  summary: 'Acids react with metals, carbonates and bases in predictable ways. Neutralization and titration put numbers on it.',
  objectives: [
    'Write products of acid + metal, acid + carbonate or bicarbonate, and acid + base.',
    'Solve a titration problem.',
  ],
  sections: [
    {
      id: 'neutralization',
      title: 'Neutralization and titration',
      practice: ['titration'],
      levels: [
        `<p>An acid and a base cancel each other out, like hot and cold water mixing to warm. They make salt and water. That is how an antacid tablet fixes heartburn.</p>`,
        `<ul><li><b>Acid + metal → salt + H<sub>2</sub> gas</b>: Zn + 2HCl → ZnCl<sub>2</sub> + H<sub>2</sub>.</li>
         <li><b>Acid + carbonate or bicarbonate → salt + H<sub>2</sub>O + CO<sub>2</sub></b>: NaHCO<sub>3</sub> + HCl → NaCl + H<sub>2</sub>O + CO<sub>2</sub> (fizzing).</li>
         <li><b>Acid + base (hydroxide) → salt + water</b> (neutralization): HCl + NaOH → NaCl + H<sub>2</sub>O.</li></ul>
         <p>The net ionic equation for strong acid + strong base neutralization is H<sup>+</sup> + OH<sup>−</sup> → H<sub>2</sub>O.</p>`,
        `<p><b>Balancing neutralizations</b>: match H<sup>+</sup> and OH<sup>−</sup>. H<sub>2</sub>SO<sub>4</sub> + 2NaOH → Na<sub>2</sub>SO<sub>4</sub> + 2H<sub>2</sub>O. 2HCl + Ca(OH)<sub>2</sub> → CaCl<sub>2</sub> + 2H<sub>2</sub>O.</p>
         <p><b>Titration</b>: adding a solution of known concentration (titrant) to an unknown until the <b>equivalence point</b>, where moles of H<sup>+</sup> = moles of OH<sup>−</sup>. An indicator (phenolphthalein turns pink) marks the endpoint.</p>
         <p><b>Method</b>: (1) moles titrant = M × L. (2) Use the mole ratio from the balanced equation. (3) M unknown = moles ÷ L of unknown.</p>
         <p>Worked example: 25.0 mL of HCl is neutralized by 18.0 mL of 0.150 M NaOH. mol NaOH = 0.150 × 0.0180 = 0.00270 mol → mol HCl = 0.00270 (1:1) → M = 0.00270 ÷ 0.0250 = <b>0.108 M HCl</b>.</p>
         <p>For H<sub>2</sub>SO<sub>4</sub>, 1 mol acid needs 2 mol NaOH: use the 1:2 ratio.</p>`,
        `<ul><li><b>Antacids</b>: Mg(OH)<sub>2</sub> (can cause diarrhea), Al(OH)<sub>3</sub> (constipation), CaCO<sub>3</sub> (constipation, rebound acid, belching from CO<sub>2</sub>). Separate antacids from other drugs by 1 to 2 hours (they block absorption of tetracyclines, fluoroquinolones, iron, levothyroxine).</li>
         <li>Sodium bicarbonate IV is used for some severe metabolic acidoses, tricyclic overdose and hyperkalemia; it generates CO<sub>2</sub>, so ventilation must be adequate.</li></ul>`,
        `<p>Titration curves of weak acids have a buffer region with pH = pK<sub>a</sub> at the half-equivalence point and an equivalence point above 7 (conjugate base hydrolysis). Polyprotic acids show multiple equivalence points (phosphoric acid pK<sub>a</sub> values 2.15, 7.20, 12.35). Gastric acid secretion is clinically quantified by titrating aspirated juice to pH 7 (basal acid output in mEq/h), largely historical now but useful in Zollinger-Ellison syndrome.</p>`,
      ],
      remember: 'Acid + base → salt + water. Acid + carbonate → salt + water + CO2. Acid + metal → salt + H2.',
    },
  ],
  flashcards: [
    { front: 'Acid + metal products', back: 'Salt + hydrogen gas.' },
    { front: 'Acid + carbonate products', back: 'Salt + water + CO2.' },
    { front: 'Neutralization products', back: 'Salt + water.' },
    { front: 'Equivalence point', back: 'Moles of H+ equal moles of OH−.' },
    { front: 'Titration formula path', back: 'M × L titrant → mole ratio → ÷ L unknown.' },
  ],
};

const buffers = {
  id: 'buffers',
  title: 'Buffers, amino acid charge and blood pH',
  summary: 'Buffers resist pH change by soaking up added acid or base. The bicarbonate buffer, lungs and kidneys keep blood at pH 7.4.',
  objectives: [
    'Describe how a buffer neutralizes added acid and base.',
    'Use the Henderson-Hasselbalch equation.',
    'Predict an amino acid\'s charge at a given pH (pI, zwitterion).',
    'Classify respiratory and metabolic acidosis and alkalosis.',
  ],
  sections: [
    {
      id: 'buffer-action',
      title: 'How a buffer works',
      practice: ['henderson'],
      levels: [
        `<p>A buffer is like a goalie with two hands. One hand catches extra acid; the other hand catches extra base. So the pH stays nearly the same even when you throw a little of either at it.</p>`,
        `<p>A <b>buffer</b> is a mixture of a <b>weak acid and its conjugate base</b> (or a weak base and its conjugate acid). It resists changes in pH when small amounts of acid or base are added.</p>
         <ul><li>Add acid (H<sup>+</sup>): the <b>conjugate base</b> grabs it.</li>
         <li>Add base (OH<sup>−</sup>): the <b>weak acid</b> gives up H<sup>+</sup> to neutralize it.</li></ul>`,
        `<p><b>Describe the buffer process</b> (your instructor asks for this). Using the acetic acid/acetate buffer (HA = CH<sub>3</sub>COOH, A<sup>−</sup> = CH<sub>3</sub>COO<sup>−</sup>):</p>
         <ul><li><b>Added acid</b>: A<sup>−</sup> + H<sub>3</sub>O<sup>+</sup> → HA + H<sub>2</sub>O. The strong acid is replaced by a weak acid, so pH drops only slightly.</li>
         <li><b>Added base</b>: HA + OH<sup>−</sup> → A<sup>−</sup> + H<sub>2</sub>O. The strong base is replaced by a weak base, so pH rises only slightly.</li></ul>
         <p><b>Henderson-Hasselbalch</b>: <b>pH = pK<sub>a</sub> + log([A<sup>−</sup>]/[HA])</b>. When [A<sup>−</sup>] = [HA], pH = pK<sub>a</sub>. A buffer works best within about 1 pH unit of its pK<sub>a</sub>. <b>Buffer capacity</b> is how much acid or base it can absorb before pH changes a lot; it increases with concentration.</p>
         <p>Example: acetate buffer with 0.20 M acetate and 0.10 M acetic acid (pK<sub>a</sub> 4.76): pH = 4.76 + log(2.0) = 4.76 + 0.30 = <b>5.06</b>.</p>
         <p><b>Body buffers</b>: bicarbonate/carbonic acid (blood, main extracellular), phosphate (H<sub>2</sub>PO<sub>4</sub><sup>−</sup>/HPO<sub>4</sub><sup>2−</sup>, inside cells and urine), and proteins including hemoglobin.</p>`,
        `<ul><li>Blood: pH = 6.1 + log([HCO<sub>3</sub><sup>−</sup>] / (0.03 × P<sub>CO2</sub>)). With HCO<sub>3</sub><sup>−</sup> 24 and P<sub>CO2</sub> 40: 6.1 + log(24/1.2) = 6.1 + log 20 = 7.40. The ratio of 20:1 is what keeps pH at 7.4.</li>
         <li>The lungs control CO<sub>2</sub> (fast, minutes); the kidneys control HCO<sub>3</sub><sup>−</sup> and excrete H<sup>+</sup> (slow, hours to days).</li></ul>`,
        `<p>The bicarbonate system is effective despite its pK<sub>a</sub> (6.1) being far from 7.4 because it is an <b>open</b> system: CO<sub>2</sub> is continually adjusted by ventilation, making its effective capacity much larger than a closed buffer of the same concentration. Total buffering also involves hemoglobin's histidines (the imidazole pK<sub>a</sub> near 6 to 7, shifted by oxygenation: the Haldane effect) and bone carbonate in chronic acidosis. The isohydric principle states all body buffer pairs are in equilibrium with the same [H<sup>+</sup>], so measuring one pair (HCO<sub>3</sub><sup>−</sup>/CO<sub>2</sub>) describes them all.</p>`,
      ],
      remember: 'Buffer = weak acid + its conjugate base. Base half catches acid; acid half catches base.',
    },
    {
      id: 'amino-charge',
      title: 'Amino acid charge, zwitterions and pI',
      figure: 'aminoAcid',
      levels: [
        `<p>Amino acids have an acid end and a base end. In your body, the acid end gives away its hydrogen and the base end picks one up, so the molecule has a plus and a minus charge at the same time, like a magnet with two poles.</p>`,
        `<p>Every amino acid has an amino group (-NH<sub>2</sub>, basic) and a carboxyl group (-COOH, acidic). At body pH, the carboxyl loses H<sup>+</sup> (-COO<sup>−</sup>) and the amino gains H<sup>+</sup> (-NH<sub>3</sub><sup>+</sup>). A molecule with both charges but zero net charge is a <b>zwitterion</b>.</p>`,
        `<p><b>Charge depends on pH</b>:</p>
         <ul><li><b>Low pH</b> (lots of H<sup>+</sup>, acidic): both groups protonated: -NH<sub>3</sub><sup>+</sup> and -COOH → net <b>+1</b>.</li>
         <li><b>At the isoelectric point (pI)</b>: zwitterion, net charge <b>0</b>. For simple amino acids pI is about 5 to 6.</li>
         <li><b>High pH</b> (basic): both deprotonated: -NH<sub>2</sub> and -COO<sup>−</sup> → net <b>−1</b>.</li></ul>
         <p><b>Rule</b>: if pH is below a group's pK<sub>a</sub>, the group is protonated; above, deprotonated. If pH is below the pI, net charge is positive; above the pI, negative.</p>
         <p>Acidic side chains (aspartate, glutamate) add an extra negative charge at body pH; basic side chains (lysine, arginine, histidine partly) add a positive charge. That is why proteins have pI values from about 4 to 11.</p>`,
        `<ul><li>Protein electrophoresis (serum and hemoglobin) separates proteins by charge at a set pH; sickle hemoglobin (HbS) moves differently from HbA because valine replaces glutamate (one fewer negative charge).</li>
         <li>Proteins are least soluble at their pI; insulin glargine is formulated at pH 4 so it precipitates at body pH under the skin, forming a slow-release depot. Never mix it with other insulins.</li></ul>`,
        `<p>Side-chain pK<sub>a</sub> values shift in protein microenvironments: a buried lysine can have pK<sub>a</sub> below 7, and catalytic residues rely on such perturbations (the active-site cysteine of papain-family proteases forms a thiolate-imidazolium ion pair). pI is calculated by averaging the two pK<sub>a</sub> values flanking the neutral species. Isoelectric focusing in an immobilized pH gradient, combined with SDS-PAGE, is the basis of 2-D gel proteomics.</p>`,
      ],
      remember: 'Below pI: positive (too many H+). Above pI: negative. At pI: zwitterion, net zero.',
    },
    {
      id: 'acid-base-balance',
      title: 'Acidosis and alkalosis',
      levels: [
        `<p>Your blood has to stay at almost exactly the same "sourness." If it gets too sour or too soapy, you get very sick. Your lungs and kidneys work as a team to fix it, like two people balancing a seesaw.</p>`,
        `<ul><li><b>Acidosis</b>: blood pH below 7.35. <b>Alkalosis</b>: above 7.45.</li>
         <li><b>Respiratory</b> problems change <b>CO<sub>2</sub></b> (lungs). <b>Metabolic</b> problems change <b>HCO<sub>3</sub><sup>−</sup></b> (kidneys, GI tract, metabolism).</li></ul>
         <p>Normal arterial values: pH 7.35 to 7.45, PaCO<sub>2</sub> 35 to 45 mmHg, HCO<sub>3</sub><sup>−</sup> 22 to 26 mEq/L.</p>`,
        `<table><tr><th>Disorder</th><th>pH</th><th>Primary change</th><th>Common causes</th></tr>
         <tr><td>Respiratory acidosis</td><td>↓</td><td>PaCO<sub>2</sub> ↑</td><td>hypoventilation: COPD, opioid overdose, sedation</td></tr>
         <tr><td>Respiratory alkalosis</td><td>↑</td><td>PaCO<sub>2</sub> ↓</td><td>hyperventilation: anxiety, pain, early aspirin overdose, high altitude</td></tr>
         <tr><td>Metabolic acidosis</td><td>↓</td><td>HCO<sub>3</sub><sup>−</sup> ↓</td><td>DKA, lactic acidosis, kidney failure, diarrhea</td></tr>
         <tr><td>Metabolic alkalosis</td><td>↑</td><td>HCO<sub>3</sub><sup>−</sup> ↑</td><td>vomiting, NG suction, diuretics, excess antacids</td></tr></table>
         <p><b>Using Le Chatelier</b> on CO<sub>2</sub> + H<sub>2</sub>O ⇌ H<sub>2</sub>CO<sub>3</sub> ⇌ H<sup>+</sup> + HCO<sub>3</sub><sup>−</sup>: more CO<sub>2</sub> shifts right (more H<sup>+</sup>, acidosis); losing CO<sub>2</sub> shifts left (alkalosis).</p>
         <p><b>Compensation</b>: the other system tries to restore the ratio. Metabolic acidosis → deep, rapid breathing (Kussmaul) blows off CO<sub>2</sub>. Chronic respiratory acidosis → kidneys retain HCO<sub>3</sub><sup>−</sup>.</p>
         <p><b>ROME</b>: Respiratory Opposite (pH and CO<sub>2</sub> move in opposite directions), Metabolic Equal (pH and HCO<sub>3</sub><sup>−</sup> move the same direction).</p>`,
        `<ul><li>Interpreting ABGs: (1) pH: acidosis or alkalosis? (2) PaCO<sub>2</sub>: does it explain the pH (respiratory)? (3) HCO<sub>3</sub><sup>−</sup>: does it explain it (metabolic)? (4) Is the other value moving to compensate?</li>
         <li>Acidosis often causes <b>hyperkalemia</b> (H<sup>+</sup> enters cells, K<sup>+</sup> leaves); alkalosis causes hypokalemia and can lower ionized calcium (tingling, tetany).</li>
         <li>For a hyperventilating anxious client, coach slow breathing; paper bag rebreathing is no longer recommended.</li></ul>`,
        `<p>Expected compensation rules quantify mixed disorders: Winter's formula for metabolic acidosis (expected PaCO<sub>2</sub> = 1.5 × HCO<sub>3</sub><sup>−</sup> + 8 ± 2); in acute respiratory acidosis HCO<sub>3</sub><sup>−</sup> rises about 1 mEq/L per 10 mmHg PaCO<sub>2</sub>, and about 3.5 to 4 when chronic. The delta-delta ratio (change in anion gap / change in HCO<sub>3</sub><sup>−</sup>) uncovers a concurrent metabolic alkalosis or non-gap acidosis. Salicylate poisoning classically produces a mixed respiratory alkalosis and high anion gap metabolic acidosis.</p>`,
      ],
      remember: 'ROME: Respiratory Opposite, Metabolic Equal. Lungs fix CO2 fast; kidneys fix HCO3− slowly.',
    },
  ],
  flashcards: [
    { front: 'Buffer', back: 'Weak acid + its conjugate base; resists pH change.' },
    { front: 'Buffer response to added acid', back: 'Conjugate base reacts: A− + H3O+ → HA + H2O.' },
    { front: 'Buffer response to added base', back: 'Weak acid reacts: HA + OH− → A− + H2O.' },
    { front: 'Henderson-Hasselbalch', back: 'pH = pKa + log([A−]/[HA]).' },
    { front: 'Main blood buffer', back: 'Carbonic acid / bicarbonate (H2CO3/HCO3−).' },
    { front: 'Zwitterion', back: 'Has + and − charges, net charge zero.' },
    { front: 'Amino acid charge below pI', back: 'Net positive.' },
    { front: 'Normal ABG values', back: 'pH 7.35-7.45, PaCO2 35-45, HCO3− 22-26.' },
    { front: 'Respiratory acidosis cause', back: 'Hypoventilation; CO2 retained.' },
    { front: 'Metabolic alkalosis cause', back: 'Vomiting, NG suction, diuretics.' },
    { front: 'ROME', back: 'Respiratory Opposite, Metabolic Equal.' },
  ],
};

const questions = [
  { id: 'q-ab-1', lesson: 'theories', level: 1, type: 'mc', tags: [], stem: 'Which tastes sour?', choices: ['Soap', 'Lemon juice', 'Baking soda', 'Pure water'], answer: 1, explain: 'Acids taste sour; lemon juice contains citric acid.' },
  { id: 'q-ab-2', lesson: 'theories', level: 2, type: 'mc', tags: ['teas'], stem: 'A Brønsted-Lowry acid is a:', choices: ['Proton donor', 'Proton acceptor', 'Electron donor', 'Hydroxide donor'], answer: 0, explain: 'Acids donate H+ (protons); bases accept them.' },
  { id: 'q-ab-3', lesson: 'theories', level: 3, type: 'mc', tags: [], stem: 'In HCO3− + H2O ⇌ CO3 2− + H3O+, the conjugate base of HCO3− is:', choices: ['H2O', 'CO3 2−', 'H3O+', 'H2CO3'], answer: 1, explain: 'Removing one H+ from HCO3− gives CO3 2−.' },
  { id: 'q-ab-4', lesson: 'theories', level: 3, type: 'mc', tags: [], stem: 'Which is a strong acid?', choices: ['HF', 'HC2H3O2', 'HNO3', 'H2CO3'], answer: 2, explain: 'Strong acids: HCl, HBr, HI, HNO3, HClO4, H2SO4.' },
  { id: 'q-ab-5', lesson: 'theories', level: 3, type: 'mc', tags: [], stem: 'What is the name of H2SO3?', choices: ['Sulfuric acid', 'Sulfurous acid', 'Hydrosulfuric acid', 'Sulfate acid'], answer: 1, explain: 'SO3 2− is sulfite; -ite → -ous: sulfurous acid.' },
  { id: 'q-ab-6', lesson: 'theories', level: 2, type: 'mc', tags: [], stem: 'Which is a weak base?', choices: ['NaOH', 'KOH', 'NH3', 'Ca(OH)2'], answer: 2, explain: 'Ammonia only partly accepts H+ from water. The others are strong bases.' },
  { id: 'q-ab-7', lesson: 'theories', level: 4, type: 'mc', tags: ['nclex'], stem: 'A child swallowed drain cleaner (NaOH). The nurse should NOT:', choices: ['Assess the airway', 'Induce vomiting', 'Call poison control', 'Keep the child NPO until evaluated'], answer: 1, explain: 'Vomiting re-exposes the esophagus to the caustic and risks aspiration.' },
  { id: 'q-ab-8', lesson: 'theories', level: 5, type: 'mc', tags: [], stem: 'Why do HCl and HClO4 appear equally strong in water?', choices: ['They have the same Ka', 'The leveling effect: both fully protonate water, so H3O+ is the strongest acid that can exist there', 'Water is a strong base', 'They are both weak'], answer: 1, explain: 'In a less basic (differentiating) solvent such as acetic acid, their strengths can be distinguished.' },
  { id: 'q-ab-9', lesson: 'theories', level: 3, type: 'mc', tags: [], stem: 'Name the acid HBr(aq).', choices: ['Bromic acid', 'Hydrobromic acid', 'Bromous acid', 'Hydrobromous acid'], answer: 1, explain: 'Binary acid: hydro- + brom + -ic acid.' },
  { id: 'q-eqm-1', lesson: 'equilibrium', level: 1, type: 'mc', tags: [], stem: 'At equilibrium, the forward and reverse reactions:', choices: ['Stop completely', 'Happen at the same rate', 'Only go forward', 'Explode'], answer: 1, explain: 'Equilibrium is dynamic: both directions continue at equal rates.' },
  { id: 'q-eqm-2', lesson: 'equilibrium', level: 2, type: 'mc', tags: [], stem: 'For a reaction with K = 1 × 10^8, at equilibrium:', choices: ['Reactants are favored', 'Products are favored', 'Nothing has reacted', 'Equal amounts are always present'], answer: 1, explain: 'A large K means the product terms in the numerator dominate.' },
  { id: 'q-eqm-3', lesson: 'equilibrium', level: 3, type: 'mc', tags: [], stem: 'N2 + 3H2 ⇌ 2NH3 + heat. Which change shifts the equilibrium to the right?', choices: ['Raising temperature', 'Removing NH3', 'Adding a catalyst', 'Removing H2'], answer: 1, explain: 'Removing a product pulls the reaction toward products. Heating shifts left (exothermic); catalysts do not shift.' },
  { id: 'q-eqm-4', lesson: 'equilibrium', level: 3, type: 'mc', tags: [], stem: 'The equilibrium constant expression for 2SO2 + O2 ⇌ 2SO3 is:', choices: ['[SO3]/[SO2][O2]', '[SO3]^2/[SO2]^2[O2]', '[SO2]^2[O2]/[SO3]^2', '2[SO3]/2[SO2][O2]'], answer: 1, explain: 'Products over reactants, each raised to its coefficient.' },
  { id: 'q-eqm-5', lesson: 'equilibrium', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client\'s respiratory rate falls to 6/min after opioids. Using CO2 + H2O ⇌ H+ + HCO3−, the expected change is:', choices: ['CO2 falls, pH rises', 'CO2 rises, shifting right; pH falls (respiratory acidosis)', 'No change', 'HCO3− falls first'], answer: 1, explain: 'Hypoventilation retains CO2, which pushes the equilibrium toward more H+.' },
  { id: 'q-eqm-6', lesson: 'equilibrium', level: 5, type: 'mc', tags: [], stem: 'For a reaction with ΔG° = −5.7 kJ/mol at 298 K, K is about:', choices: ['0.1', '1', '10', '1,000'], answer: 2, explain: 'K = e^(−ΔG°/RT) = e^(5700/(8.314 × 298)) = e^2.3 ≈ 10.' },
  { id: 'q-ph-1', lesson: 'ph', level: 1, type: 'mc', tags: [], stem: 'Pure water has a pH of:', choices: ['0', '7', '10', '14'], answer: 1, explain: 'Pure water is neutral, pH 7.' },
  { id: 'q-ph-2', lesson: 'ph', level: 2, type: 'mc', tags: ['teas'], stem: 'A solution with pH 3 compared with pH 5 is:', choices: ['2 times more acidic', '10 times more acidic', '100 times more acidic', 'Less acidic'], answer: 2, explain: 'Each pH unit is a factor of 10: 10^2 = 100.' },
  { id: 'q-ph-3', lesson: 'ph', level: 3, type: 'mc', tags: [], stem: 'What is the pH of a solution with [H3O+] = 1.0 × 10^-4 M?', choices: ['−4.00', '4.00', '10.00', '1.0'], answer: 1, explain: 'pH = −log(1.0 × 10^-4) = 4.00.' },
  { id: 'q-ph-4', lesson: 'ph', level: 3, type: 'mc', tags: [], stem: 'If [OH−] = 1.0 × 10^-3 M, what is [H3O+]?', choices: ['1.0 × 10^-3 M', '1.0 × 10^-7 M', '1.0 × 10^-11 M', '1.0 × 10^-14 M'], answer: 2, explain: '[H3O+] = Kw/[OH−] = 10^-14/10^-3 = 10^-11 M (a basic solution, pH 11).' },
  { id: 'q-ph-5', lesson: 'ph', level: 3, type: 'mc', tags: [], stem: 'Which acid is strongest?', choices: ['pKa 9.2', 'pKa 4.8', 'pKa 2.1', 'pKa 6.4'], answer: 2, explain: 'Smaller pKa = larger Ka = stronger acid.' },
  { id: 'q-ph-6', lesson: 'ph', level: 4, type: 'mc', tags: ['nclex'], stem: 'An ABG shows pH 7.30. This indicates:', choices: ['Normal', 'Acidosis', 'Alkalosis', 'Cannot tell without CO2'], answer: 1, explain: 'pH below 7.35 is acidosis. CO2 and HCO3− tell the cause.' },
  { id: 'q-ph-7', lesson: 'ph', level: 5, type: 'mc', tags: [], stem: 'At 37 °C Kw ≈ 2.4 × 10^-14. The pH of pure water at 37 °C is about:', choices: ['7.00', '6.81', '7.40', '6.00'], answer: 1, explain: '[H+] = √(2.4 × 10^-14) = 1.55 × 10^-7; pH = 6.81. It is still neutral because [H+] = [OH−].' },
  { id: 'q-rab-1', lesson: 'reactions-ab', level: 1, type: 'mc', tags: [], stem: 'An antacid helps heartburn because it:', choices: ['Adds more acid', 'Neutralizes stomach acid', 'Cools the stomach', 'Makes acid sweeter'], answer: 1, explain: 'Antacids are bases that react with stomach acid.' },
  { id: 'q-rab-2', lesson: 'reactions-ab', level: 2, type: 'mc', tags: ['teas'], stem: 'HCl + NaOH → ?', choices: ['NaCl + H2O', 'NaH + ClOH', 'NaCl + H2', 'NaOCl + H2'], answer: 0, explain: 'Acid + base → salt + water.' },
  { id: 'q-rab-3', lesson: 'reactions-ab', level: 3, type: 'mc', tags: [], stem: 'What gas forms when HCl reacts with NaHCO3?', choices: ['H2', 'O2', 'CO2', 'Cl2'], answer: 2, explain: 'Acid + bicarbonate → salt + water + CO2.' },
  { id: 'q-rab-4', lesson: 'reactions-ab', level: 3, type: 'mc', tags: [], stem: '20.0 mL of 0.100 M NaOH neutralizes 10.0 mL of HCl. The HCl molarity is:', choices: ['0.0500 M', '0.100 M', '0.200 M', '2.00 M'], answer: 2, explain: 'mol NaOH = 0.100 × 0.0200 = 0.00200 = mol HCl; 0.00200 ÷ 0.0100 L = 0.200 M.' },
  { id: 'q-rab-5', lesson: 'reactions-ab', level: 3, type: 'mc', tags: [], stem: 'Balanced: H2SO4 + __ NaOH → Na2SO4 + __ H2O', choices: ['1, 1', '2, 2', '2, 1', '1, 2'], answer: 1, explain: 'H2SO4 has 2 H+, so it needs 2 OH−, forming 2 H2O.' },
  { id: 'q-rab-6', lesson: 'reactions-ab', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client takes levothyroxine and calcium carbonate antacids. The best teaching:', choices: ['Take them together for convenience', 'Separate them by at least 4 hours', 'Stop the levothyroxine', 'Take the antacid first, then levothyroxine right after'], answer: 1, explain: 'Calcium binds levothyroxine and reduces absorption; separate by about 4 hours.' },
  { id: 'q-rab-7', lesson: 'reactions-ab', level: 5, type: 'mc', tags: [], stem: 'In the titration of a weak acid with NaOH, the pH at the half-equivalence point equals:', choices: ['7', 'pKa', '14 − pKa', 'pKw'], answer: 1, explain: 'At half-equivalence [HA] = [A−], so log term is 0 and pH = pKa.' },
  { id: 'q-buf-1', lesson: 'buffers', level: 1, type: 'mc', tags: [], stem: 'A buffer keeps pH from:', choices: ['Changing much', 'Being measured', 'Being 7', 'Existing'], answer: 0, explain: 'Buffers soak up small amounts of added acid or base.' },
  { id: 'q-buf-2', lesson: 'buffers', level: 2, type: 'mc', tags: ['teas'], stem: 'A buffer is made of:', choices: ['A strong acid and a strong base', 'A weak acid and its conjugate base', 'Water and salt', 'Two strong acids'], answer: 1, explain: 'The weak acid neutralizes added base; the conjugate base neutralizes added acid.' },
  { id: 'q-buf-3', lesson: 'buffers', level: 3, type: 'mc', tags: [], stem: 'When HCl is added to a bicarbonate buffer, which reaction occurs?', choices: ['HCO3− + H+ → H2CO3', 'H2CO3 + OH− → HCO3− + H2O', 'Cl− + H2O → HCl + OH−', 'No reaction'], answer: 0, explain: 'The conjugate base (bicarbonate) picks up the added H+, forming weak carbonic acid.' },
  { id: 'q-buf-4', lesson: 'buffers', level: 3, type: 'mc', tags: [], stem: 'A buffer has [A−] = [HA] and pKa = 4.76. Its pH is:', choices: ['4.76', '7.00', '3.76', '5.76'], answer: 0, explain: 'pH = pKa + log(1) = pKa.' },
  { id: 'q-buf-5', lesson: 'buffers', level: 3, type: 'mc', tags: [], stem: 'An amino acid with pI 6.0 is placed in a solution at pH 2. Its net charge is:', choices: ['Positive', 'Negative', 'Zero', 'It has no charge ever'], answer: 0, explain: 'Below the pI, groups are protonated: -NH3+ and -COOH give a net positive charge.' },
  { id: 'q-buf-6', lesson: 'buffers', level: 4, type: 'mc', tags: ['nclex'], stem: 'ABG: pH 7.28, PaCO2 55 mmHg, HCO3− 25 mEq/L. Interpret:', choices: ['Metabolic acidosis', 'Respiratory acidosis, uncompensated', 'Respiratory alkalosis', 'Metabolic alkalosis'], answer: 1, explain: 'Low pH with high CO2 (opposite directions = respiratory). HCO3− is normal, so no compensation yet.' },
  { id: 'q-buf-7', lesson: 'buffers', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client with prolonged vomiting is MOST at risk for:', choices: ['Metabolic acidosis', 'Metabolic alkalosis', 'Respiratory acidosis', 'Respiratory alkalosis'], answer: 1, explain: 'Losing stomach HCl leaves excess bicarbonate.' },
  { id: 'q-buf-8', lesson: 'buffers', level: 4, type: 'mc', tags: ['nclex'], stem: 'Kussmaul respirations in DKA are a compensation for:', choices: ['Metabolic acidosis, by blowing off CO2', 'Respiratory alkalosis', 'Hypoglycemia', 'Hyperkalemia'], answer: 0, explain: 'Deep rapid breathing removes CO2, shifting the bicarbonate equilibrium left to raise pH.' },
  { id: 'q-buf-9', lesson: 'buffers', level: 5, type: 'mc', tags: [], stem: 'Metabolic acidosis with HCO3− 12 mEq/L. Winter\'s formula predicts an expected PaCO2 of about:', choices: ['18 to 22 mmHg', '24 to 28 mmHg', '35 to 45 mmHg', '50 mmHg'], answer: 1, explain: '1.5 × 12 + 8 = 26 ± 2 mmHg. A higher measured PaCO2 suggests a concurrent respiratory acidosis.' },
  { id: 'q-buf-10', lesson: 'buffers', level: 3, type: 'sata', tags: [], stem: 'Select all pairs that could make a buffer.', choices: ['CH3COOH and CH3COONa', 'HCl and NaCl', 'H2CO3 and NaHCO3', 'NH3 and NH4Cl', 'NaOH and NaCl'], answer: [0, 2, 3], explain: 'Buffers need a weak acid with its conjugate base (or weak base with its conjugate acid). HCl and NaOH are strong.' },
];

const glossary = [
  { term: 'Acid', say: 'AS-id', parts: 'acidus (sour)', def: 'Proton (H+) donor.', lesson: 'theories' },
  { term: 'Base', say: 'BAYS', parts: '', def: 'Proton (H+) acceptor.', lesson: 'theories' },
  { term: 'Hydronium', say: 'hy-DROH-nee-um', parts: 'hydro- + -onium', def: 'H3O+, the form H+ takes in water.', lesson: 'theories' },
  { term: 'Conjugate base', say: 'KON-juh-gut BAYS', parts: 'conjugare (join together)', def: 'What remains after an acid donates H+.', lesson: 'theories' },
  { term: 'Amphoteric', say: 'am-foh-TAIR-ik', parts: 'amphoteros (both)', def: 'Can act as acid or base.', lesson: 'theories' },
  { term: 'Equilibrium', say: 'ee-kwih-LIB-ree-um', parts: 'aequus (equal) + libra (balance)', def: 'State where forward and reverse rates are equal.', lesson: 'equilibrium' },
  { term: 'Le Chatelier\'s principle', say: 'luh SHAH-tel-yay', parts: 'Henry Le Chatelier', def: 'Equilibrium shifts to relieve a stress.', lesson: 'equilibrium' },
  { term: 'pH', say: 'pee-AYCH', parts: 'power of hydrogen', def: '−log[H3O+]; acidity scale.', lesson: 'ph' },
  { term: 'pKa', say: 'pee-kay-AY', parts: '', def: '−log Ka; smaller means stronger acid.', lesson: 'ph' },
  { term: 'Neutralization', say: 'noo-truh-lih-ZAY-shun', parts: '', def: 'Acid + base → salt + water.', lesson: 'reactions-ab' },
  { term: 'Titration', say: 'ty-TRAY-shun', parts: 'titre (standard)', def: 'Adding a known solution to find an unknown concentration.', lesson: 'reactions-ab' },
  { term: 'Buffer', say: 'BUF-er', parts: '', def: 'Solution that resists pH change.', lesson: 'buffers' },
  { term: 'Zwitterion', say: 'TSVIT-er-eye-on', parts: 'Zwitter (German: hybrid) + ion', def: 'Molecule with + and − charges, net zero.', lesson: 'buffers' },
  { term: 'Isoelectric point', say: 'eye-soh-ee-LEK-trik', parts: 'iso- (equal) + electric', def: 'pH at which a molecule has zero net charge (pI).', lesson: 'buffers' },
  { term: 'Acidosis', say: 'as-ih-DOH-sis', parts: 'acid + -osis (condition)', def: 'Blood pH below 7.35.', lesson: 'buffers' },
  { term: 'Alkalosis', say: 'al-kuh-LOH-sis', parts: 'alkali + -osis', def: 'Blood pH above 7.45.', lesson: 'buffers' },
];

const spicy = {
  'definitions': 'Brønsted acids are givers: they hand their proton to anyone who will take it. Bases are takers. Conjugate pairs are just the before-and-after photos.',
  'buffer-action': 'A buffer is that calm friend at the party: throw drama (acid) or chaos (base) at it and the vibe (pH) barely moves.',
};

export default {
  id: 'acids',
  title: 'Acids, Bases and Equilibrium',
  intro: 'Blood pH has to stay between 7.35 and 7.45, and nurses read acid-base status on every blood gas. This unit covers what acids and bases are, how to name them, equilibrium and Le Chatelier\'s principle, pH math, neutralization and titration, buffers, amino acid charge, and acidosis and alkalosis.',
  lessons: [theories, equilibrium, ph, reactionsAB, buffers],
  questions,
  glossary,
  spicy,
};
