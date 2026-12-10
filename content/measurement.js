// Unit 1: Chemistry Basics, Matter and Measurement (Frost & Deal ch. 1; her Exam 1).
// Written fresh for this app at five depth levels. Emphasis follows her instructor's study guide:
// measurement parts, scientific notation, significant figures (including in calculations),
// metric prefixes, dimensional analysis, density, specific gravity, temperature, matter,
// states and their six changes, energy, specific heat and food Calories.

const units = {
  id: 'units',
  title: 'Measurements, scientific notation and significant figures',
  summary: 'Every measurement is a number plus a unit, written so that it shows how precise it is.',
  objectives: [
    'Name the parts of a measurement and the base metric units for length, mass, volume and temperature.',
    'Write numbers in scientific notation and back.',
    'Count significant figures, including the tricky zeros.',
    'Round answers correctly after multiplying, dividing, adding and subtracting.',
    'Use metric prefixes and dimensional analysis (the factor-label method) to convert units.',
  ],
  sections: [
    {
      id: 'measurement-parts',
      title: 'What a measurement is, and scientific notation',
      practice: ['sci-notation'],
      levels: [
        `<p>When you measure something, you say <b>how much</b> and <b>of what</b>. "Three" means nothing. "Three cups" tells you something!</p>
         <p>Scientists sometimes count really huge things (like the tiny bits in a drop of water) or really tiny things (like how heavy a germ is). Writing all those zeros is tiring, so they use a short way: they write the number, then say how many times to multiply or divide by ten.</p>`,
        `<p>Every measurement has two parts: a <b>number</b> and a <b>unit</b>. In science we use the <b>metric system</b>: meters (m) for length, grams (g) or kilograms (kg) for mass, liters (L) for volume, and degrees Celsius (°C) or kelvins (K) for temperature.</p>
         <p><b>Scientific notation</b> writes a number as a value between 1 and 10 times a power of 10. For example, 4,500 = 4.5 × 10<sup>3</sup> and 0.0062 = 6.2 × 10<sup>-3</sup>. A positive exponent means a big number; a negative exponent means a small number (less than 1).</p>`,
        `<p>A measurement = <b>number + unit</b>. Writing "65" on a chart is not a weight; "65 kg" is.</p>
         <table><tr><th>Quantity</th><th>Metric unit</th><th>Tool</th></tr>
         <tr><td>Length</td><td>meter (m)</td><td>ruler, tape</td></tr>
         <tr><td>Mass</td><td>kilogram (kg) or gram (g)</td><td>balance, scale</td></tr>
         <tr><td>Volume</td><td>liter (L); 1 mL = 1 cm<sup>3</sup> (cc)</td><td>graduated cylinder, syringe</td></tr>
         <tr><td>Temperature</td><td>kelvin (K) or degree Celsius (°C)</td><td>thermometer</td></tr></table>
         <p><b>Scientific notation</b>: <i>coefficient</i> (at least 1 and less than 10) × 10<sup><i>exponent</i></sup>.</p>
         <ul><li>To write 2,000,000 with three significant figures: move the decimal 6 places left → <b>2.00 × 10<sup>6</sup></b>.</li>
         <li>0.000456 → move the decimal 4 places right → <b>4.56 × 10<sup>-4</sup></b>.</li>
         <li>Moving the decimal left makes the exponent bigger; moving it right makes it smaller.</li></ul>
         <p>On a TI-30: type the coefficient, press <b>2nd</b> then <b>EE</b> (or the EE key), then the exponent (use the <b>(−)</b> key for negatives). Do not type "× 10 ^"; that can give wrong answers in division.</p>`,
        `<p>Units are a patient safety issue. A dose written without a unit, or with the wrong one, is a classic medication error: mg vs mcg is a 1,000-fold mistake.</p>
         <ul><li>The Joint Commission "Do Not Use" list bans abbreviations such as "U" for units and "µg" for micrograms (write "units" and "mcg").</li>
         <li><b>Never</b> write a trailing zero (5.0 mg can be misread as 50 mg). <b>Always</b> write a leading zero (0.5 mg, not .5 mg).</li>
         <li>Body weight for dosing is recorded in <b>kg</b>. Many errors come from using pounds by mistake, which more than doubles the dose.</li></ul>
         <p>Scientific notation shows up in lab reports too: a white blood cell count of 7.5 × 10<sup>3</sup>/µL (often written 7.5 K/µL) and a red count of 4.8 × 10<sup>6</sup>/µL.</p>`,
        `<p>The SI defines seven base units (m, kg, s, A, K, mol, cd). Since the 2019 redefinition, all of them are fixed by exact values of physical constants: the kilogram by the Planck constant (h = 6.62607015 × 10<sup>-34</sup> J·s exactly), the mole by the Avogadro constant (6.02214076 × 10<sup>23</sup> mol<sup>-1</sup> exactly), and the kelvin by the Boltzmann constant. The liter is not an SI unit, but it is accepted for use with the SI (1 L = 1 dm<sup>3</sup>).</p>
         <p>Scientific notation is really a statement about <b>orders of magnitude</b>. In data, uncertainty usually scales with size, which is why log scales and relative error (percent error) matter more than absolute error in biology and pharmacology. Engineering notation (exponents in multiples of 3) lines up with metric prefixes.</p>`,
      ],
      remember: 'Big number, positive exponent. Small number (less than 1), negative exponent. Always a leading zero, never a trailing zero on a dose.',
    },
    {
      id: 'sig-figs',
      title: 'Significant figures',
      practice: ['sig-figs', 'sig-calc'],
      levels: [
        `<p>Imagine guessing how tall your friend is. If you use a ruler with only big marks, you can say "about 4 feet." With a ruler that has tiny marks, you can say "4 feet 2 and a half inches." The second answer has more <b>digits you can trust</b>.</p>
         <p>Scientists only write down digits they can trust. Those are called significant figures.</p>`,
        `<p><b>Significant figures</b> (sig figs) are all the digits in a measurement that you actually measured, plus one estimated digit. More sig figs = a more precise measurement.</p>
         <ul><li>Non-zero digits always count: 245 has 3.</li>
         <li>Zeros <b>between</b> non-zero digits count: 101 has 3.</li>
         <li>Zeros at the <b>front</b> never count: 0.0001 has 1.</li>
         <li>Zeros at the <b>end</b> count only if there is a decimal point: 10.00 has 4, 1000 has 1, but 1000. has 4.</li></ul>`,
        `<p><b>Rules for zeros</b></p>
         <table><tr><th>Zero type</th><th>Counts?</th><th>Example</th></tr>
         <tr><td>Captive (between nonzeros)</td><td>Yes</td><td>1,205 → 4</td></tr>
         <tr><td>Leading (in front)</td><td>Never</td><td>0.00450 → 3</td></tr>
         <tr><td>Trailing with a decimal point</td><td>Yes</td><td>3.0 → 2; 1000. → 4</td></tr>
         <tr><td>Trailing, no decimal point</td><td>No (ambiguous)</td><td>5,000 → 1</td></tr></table>
         <p><b>Exact numbers</b> (counted items, defined conversions like 1 m = 100 cm) have unlimited sig figs and never limit your answer.</p>
         <p><b>In calculations</b></p>
         <ul><li><b>Multiply or divide</b>: keep the same number of <b>sig figs</b> as the measurement with the fewest. 2.450 × 230 = 563.5 → <b>560</b> (230 has 2).</li>
         <li><b>Add or subtract</b>: keep the same number of <b>decimal places</b> as the measurement with the fewest. 2.450 + 230 = 232.45 → <b>232</b> (230 has none).</li></ul>
         <p><b>Rounding</b>: if the first digit you drop is 5 or more, round up; if it is 4 or less, leave it. Round only at the end of a multi-step problem.</p>`,
        `<p>Precision on a syringe or cup is a real version of sig figs. A 3 mL syringe is marked every 0.1 mL, so you can draw up 1.4 mL, not 1.43 mL. A 1 mL (tuberculin) syringe is marked every 0.01 mL, used for small doses such as insulin in children or allergy tests.</p>
         <ul><li>Your rounding rule in clinical math follows the device: most mL volumes over 1 mL round to the tenth; under 1 mL, round to the hundredth. Drops per minute round to a whole drop.</li>
         <li>Lab values come with their precision built in: a potassium of 4.1 mEq/L means the lab is confident to the tenth.</li></ul>`,
        `<p>Significant figures are a quick stand-in for real uncertainty analysis. In research you would report a value with its standard uncertainty (for example 9.81 ± 0.02 m/s<sup>2</sup>) and propagate uncertainty through calculations: for products and quotients, relative uncertainties add in quadrature; for sums, absolute uncertainties add in quadrature.</p>
         <p>The sig-fig rules approximate this: multiplying keeps relative precision (hence count sig figs), while adding keeps absolute precision (hence count decimal places). Logarithms are special: in pH = 4.37, only the digits after the decimal are significant, because the digit before the decimal only reflects the power of ten.</p>`,
      ],
      remember: 'Atlantic-Pacific: if a decimal point is Present, start counting from the Pacific (left) at the first nonzero digit. If it is Absent, start from the Atlantic (right) at the first nonzero digit.',
    },
    {
      id: 'metric',
      title: 'Metric prefixes and dimensional analysis',
      practice: ['metric', 'english-metric'],
      levels: [
        `<p>The metric system works like money. Ten pennies make a dime, ten dimes make a dollar. Everything goes up or down by tens, so it is easy to switch.</p>
         <p>"Kilo" means a thousand. A kilogram is a thousand grams. "Milli" means a thousandth. A milliliter is one tiny thousandth of a liter, about 20 drops of water.</p>`,
        `<p>Metric <b>prefixes</b> tell you how many times bigger or smaller a unit is than the base unit.</p>
         <table><tr><th>Prefix</th><th>Symbol</th><th>Means</th></tr>
         <tr><td>kilo</td><td>k</td><td>1,000 (10<sup>3</sup>)</td></tr>
         <tr><td>hecto</td><td>h</td><td>100 (10<sup>2</sup>)</td></tr>
         <tr><td>deka</td><td>da</td><td>10 (10<sup>1</sup>)</td></tr>
         <tr><td>(base: m, g, L)</td><td></td><td>1</td></tr>
         <tr><td>deci</td><td>d</td><td>0.1 (10<sup>-1</sup>)</td></tr>
         <tr><td>centi</td><td>c</td><td>0.01 (10<sup>-2</sup>)</td></tr>
         <tr><td>milli</td><td>m</td><td>0.001 (10<sup>-3</sup>)</td></tr>
         <tr><td>micro</td><td>mc or µ</td><td>0.000001 (10<sup>-6</sup>)</td></tr></table>
         <p><b>Dimensional analysis</b> means multiplying by a fraction that equals 1 (like 1000 g / 1 kg) so the old unit cancels and the new one is left.</p>`,
        `<p><b>Factor-label method (dimensional analysis)</b>: <i>given</i> × <i>conversion factor(s)</i> = <i>desired</i>. Put the unit you want to get rid of on the bottom.</p>
         <p>Example: 4.3 km to mm. 4.3 km × (1000 m / 1 km) × (1000 mm / 1 m) = <b>4.3 × 10<sup>6</sup> mm</b>.</p>
         <p>Example: 65 kg to mg. 65 kg × (1000 g / 1 kg) × (1000 mg / 1 g) = <b>6.5 × 10<sup>7</sup> mg</b>.</p>
         <p><b>Conversion factors to know</b> (from your course):</p>
         <table><tr><th>Metric</th><th>English to metric</th></tr>
         <tr><td>1 km = 1000 m<br>1 m = 100 cm = 1000 mm<br>1 cm = 10 mm<br>1 kg = 1000 g; 1 g = 1000 mg; 1 mg = 1000 mcg<br>1 L = 10 dL = 1000 mL; 1 mL = 1 cc</td>
         <td>1 in = 2.54 cm (exact)<br>1 m = 39.4 in<br>1 lb = 454 g<br>1 kg = 2.21 lb (2.205)<br>1 L = 1.06 qt; 1 qt = 946 mL</td></tr></table>
         <p>A shortcut for metric-to-metric: count the steps on the prefix ladder (k h da <i>base</i> d c m) and move the decimal that many places. Moving to a smaller unit makes the number bigger.</p>`,
        `<p>Dimensional analysis is the safest way to do dosage math because the units check your setup. If the units do not cancel to what was ordered (mL, tablets, mL/h), the setup is wrong.</p>
         <ul><li>Household to metric for patient teaching: 1 tsp = 5 mL, 1 tbsp = 15 mL, 1 oz = 30 mL, 1 cup = 240 mL. Teach families to use the dosing cup or oral syringe, not kitchen spoons.</li>
         <li>Intake and output (I&amp;O) are recorded in mL: an 8 oz cup of water is 240 mL.</li>
         <li>Nursing references usually use 1 kg = 2.2 lb for weight-based dosing.</li></ul>`,
        `<p>Dimensional analysis is far more than unit conversion. Because physical laws must be dimensionally consistent, you can often guess the form of an equation from units alone. The Buckingham π theorem formalizes this: a relation among n variables with k independent dimensions can be rewritten in terms of n − k dimensionless groups. Pharmacokinetics uses the idea constantly, for example clearance (volume/time) = rate of elimination (amount/time) ÷ concentration (amount/volume).</p>
         <p>Unit mistakes have caused real disasters (the 1999 Mars Climate Orbiter mixed pound-force seconds with newton seconds). In health care, mg/kg/day versus mg/kg/dose confusion is a known source of tenfold and higher pediatric errors.</p>`,
      ],
      remember: 'King Henry Died By Drinking Chocolate Milk: kilo, hecto, deka, Base, deci, centi, milli.',
    },
  ],
  flashcards: [
    { front: 'Two parts of every measurement', back: 'A number and a unit.' },
    { front: '0.000456 in scientific notation', back: '4.56 × 10^-4 (negative exponent because the number is less than 1).' },
    { front: 'Do leading zeros count as significant?', back: 'Never. 0.0045 has 2 significant figures.' },
    { front: 'Do trailing zeros count?', back: 'Only if there is a decimal point. 1000 has 1 sig fig; 1000. has 4; 10.00 has 4.' },
    { front: 'Sig fig rule for multiplying or dividing', back: 'Keep the fewest significant figures of any measurement used.' },
    { front: 'Sig fig rule for adding or subtracting', back: 'Keep the fewest decimal places of any measurement used.' },
    { front: 'kilo-, centi-, milli-, micro-', back: 'kilo = 1000; centi = 0.01; milli = 0.001; micro = 0.000001 (10^-6).' },
    { front: '1 in = ? cm', back: '2.54 cm (exact).' },
    { front: '1 kg = ? lb', back: '2.21 lb (2.205); nursing usually uses 2.2.' },
    { front: '1 qt = ? mL; 1 L = ? qt', back: '1 qt = 946 mL; 1 L = 1.06 qt.' },
    { front: 'Dimensional analysis setup', back: 'Given × (desired unit / given unit) = desired. The unit to cancel goes on the bottom.' },
  ],
};

const health = {
  id: 'health',
  title: 'Health measurements: density, temperature and dosage',
  summary: 'Density, specific gravity, temperature scales and the math nurses do every shift.',
  objectives: [
    'Calculate density and specific gravity, and use density to convert between mass and volume.',
    'Convert between °F, °C and K.',
    'Calculate percent, weight-based doses, volumes to give and IV drip rates.',
  ],
  sections: [
    {
      id: 'density-sg',
      title: 'Density, specific gravity and percent',
      practice: ['density', 'specific-gravity'],
      levels: [
        `<p>A brick and a pillow can be the same size, but the brick is way heavier. The brick is <b>denser</b>: more stuff is packed into the same space.</p>
         <p>Things that are less dense than water float, like ice and oil. Things that are more dense sink, like a rock.</p>`,
        `<p><b>Density</b> = mass ÷ volume (d = m/V). Units are usually g/mL for liquids and g/cm<sup>3</sup> for solids. Water's density is about 1.00 g/mL.</p>
         <p><b>Specific gravity</b> (SG) compares a substance's density to water's: SG = density of substance ÷ density of water. Because the units cancel, SG has <b>no units</b>.</p>
         <p><b>Percent</b> means "parts per hundred": % = part ÷ whole × 100.</p>`,
        `<p><b>Density</b>: d = m / V. Rearranged: m = d × V and V = m / d. Use density as a conversion factor in dimensional analysis.</p>
         <ul><li>50.00 mL of a liquid has a mass of 78.26 g: d = 78.26 g / 50.00 mL = <b>1.565 g/mL</b>.</li>
         <li>Concentrated HCl has d = 1.19 g/mL. Mass of 250.0 mL = 250.0 mL × 1.19 g/mL = <b>298 g</b> (3 sig figs, from 1.19).</li></ul>
         <p><b>Specific gravity</b>: SG = d<sub>substance</sub> / d<sub>water</sub>. Since water is 1.00 g/mL, SG has the same number as the density in g/mL, just with no units.</p>
         <p>Density changes slightly with temperature (most things expand when warm), so it is reported at a set temperature.</p>`,
        `<p><b>Urine specific gravity</b> is a fast bedside measure of hydration and kidney concentrating ability. Normal is about <b>1.005 to 1.030</b>.</p>
         <ul><li>High SG (concentrated urine): dehydration, fluid loss, SIADH, or glucose and protein in the urine.</li>
         <li>Low SG (dilute urine): overhydration, diabetes insipidus, or kidneys that can no longer concentrate urine.</li>
         <li>A fixed SG near 1.010 no matter how much the patient drinks suggests the kidneys have lost the ability to concentrate or dilute.</li></ul>
         <p>Density matters for spinal anesthesia too: "heavy" (hyperbaric) bupivacaine is denser than spinal fluid, so it sinks toward the lowest point, and patient positioning controls where the block spreads.</p>`,
        `<p>Density reflects both molar mass and how tightly particles pack. Water is unusual: its density peaks at about 4 °C (0.99997 g/mL), and solid ice is about 9% less dense than liquid water because hydrogen bonding locks molecules into an open hexagonal lattice. This is why lakes freeze from the top down.</p>
         <p>Body composition methods (hydrostatic weighing, air displacement plethysmography) use the density difference between fat (about 0.90 g/mL) and fat-free mass (about 1.10 g/mL) to estimate percent body fat (Siri equation: % fat = 495/D − 450). Density gradient centrifugation separates blood cells and lipoproteins (VLDL, LDL, HDL are literally named by density).</p>`,
      ],
      remember: 'Density = Mass over Volume: picture "D" sitting on "M" over "V", or think "My Dog Vomits": M on top, D and V below.',
    },
    {
      id: 'temperature',
      title: 'Temperature scales',
      practice: ['temperature'],
      levels: [
        `<p>Temperature tells you how hot or cold something is. In the United States we usually say degrees <b>Fahrenheit</b>: 98.6 is a normal body. Most of the world, and hospitals, use <b>Celsius</b>: 37 is a normal body.</p>
         <p>Water freezes at 32 °F, which is 0 °C. Water boils at 212 °F, which is 100 °C.</p>`,
        `<p>Three temperature scales:</p>
         <ul><li><b>Fahrenheit (°F)</b>: water freezes at 32 and boils at 212.</li>
         <li><b>Celsius (°C)</b>: water freezes at 0 and boils at 100.</li>
         <li><b>Kelvin (K)</b>: starts at absolute zero, the coldest possible temperature. No degree sign and never negative.</li></ul>
         <p>Formulas: °F = 1.8(°C) + 32; °C = (°F − 32) / 1.8; K = °C + 273.15.</p>`,
        `<table><tr><th>Convert</th><th>Formula</th><th>Example</th></tr>
         <tr><td>°C to °F</td><td>°F = 1.8(°C) + 32</td><td>18 °C → 1.8(18) + 32 = 64 °F</td></tr>
         <tr><td>°F to °C</td><td>°C = (°F − 32) / 1.8</td><td>62 °F → (62 − 32)/1.8 = 17 °C</td></tr>
         <tr><td>°C to K</td><td>K = °C + 273.15</td><td>25 °C → 298 K</td></tr>
         <tr><td>K to °C</td><td>°C = K − 273.15</td><td>12 K → −261 °C</td></tr>
         <tr><td>°F to K</td><td>do °F → °C first, then add 273.15</td><td>0 °F → −17.8 °C → 255 K</td></tr></table>
         <p>A Celsius degree is 1.8 times bigger than a Fahrenheit degree, but a kelvin and a Celsius degree are the same size. That is why a temperature <i>change</i> in °C equals the same change in K.</p>
         <p>Use kelvin in every gas law problem.</p>`,
        `<ul><li>Normal adult temperature is about 36.5 to 37.5 °C (97.7 to 99.5 °F). A fever is generally 38.0 °C (100.4 °F) or higher.</li>
         <li>Hypothermia is a core temperature below 35 °C (95 °F). Infants lose heat fast through their large head surface area.</li>
         <li>Hyperthermia above about 41 °C (105.8 °F) begins to denature proteins and enzymes, which is why heat stroke is an emergency.</li>
         <li>Route matters: rectal and core temperatures read higher than oral; axillary reads lowest. Document the route.</li>
         <li>Store vaccines and insulin at the labeled temperature (refrigerated vaccines usually 2 to 8 °C). Freezing or heating denatures them.</li></ul>`,
        `<p>Temperature is a statistical property: for an ideal gas, the average translational kinetic energy per particle is (3/2)k<sub>B</sub>T, where k<sub>B</sub> = 1.380649 × 10<sup>-23</sup> J/K (exact since 2019). Absolute zero (0 K) is the limit where a system is in its lowest-energy state; the third law of thermodynamics says it cannot be reached in a finite number of steps.</p>
         <p>Body temperature is set by the hypothalamus. Fever is a regulated raise of that set point by prostaglandin E<sub>2</sub>, which is why antipyretics that block cyclooxygenase (acetaminophen centrally, NSAIDs) lower fever but do not cool a normal person. Hyperthermia from heat stroke or malignant hyperthermia is different: the set point is normal but heat production or gain overwhelms loss.</p>`,
      ],
      remember: 'Fever check: 37 °C is normal, 38 °C is a fever. To go from °C to °F: double it, take off 10%, add 32.',
    },
    {
      id: 'dosage',
      title: 'Dosage calculations and IV rates',
      practice: ['weight-dose', 'dose-volume', 'iv-rate'],
      levels: [
        `<p>Medicine has to be the right amount. Too little doesn't work; too much can hurt. A smaller person, like a child, usually needs less medicine than a big adult.</p>
         <p>Nurses use careful math to make sure every patient gets exactly the right amount.</p>`,
        `<p>Nurses do three common calculations:</p>
         <ul><li><b>Weight-based dose</b>: dose per kg × the patient's weight in kg.</li>
         <li><b>How much liquid to give</b>: (dose you want ÷ dose you have) × the volume it comes in.</li>
         <li><b>IV rate</b>: total mL ÷ total hours gives mL per hour.</li></ul>
         <p>All three are just dimensional analysis with careful units.</p>`,
        `<p><b>Weight-based dosing</b>: Order 15 mg/kg; patient weighs 44 lb.</p>
         <p>44 lb × (1 kg / 2.2 lb) × (15 mg / 1 kg) = <b>300 mg</b></p>
         <p><b>Volume to give</b> ("desired over have times quantity"): Order 250 mg; on hand 125 mg per 5 mL.</p>
         <p>250 mg × (5 mL / 125 mg) = <b>10 mL</b></p>
         <p><b>IV pump rate</b>: 1,000 mL over 8 h = 1000 mL / 8 h = <b>125 mL/h</b></p>
         <p><b>Gravity drip rate</b>: gtt/min = (mL × drop factor in gtt/mL) / minutes. 1,000 mL over 8 h with 15 gtt/mL tubing: (1000 × 15) / 480 = 31.25 → <b>31 gtt/min</b>.</p>
         <p>Always ask: does the answer make sense? If you get 25 tablets, recheck.</p>`,
        `<ul><li>Check every calculated dose against a drug reference's safe range, especially for children (mg/kg/day vs mg/kg/dose).</li>
         <li>High-alert drugs (insulin, heparin, opioids, potassium, chemotherapy) need an independent double check by a second nurse in many facilities.</li>
         <li>Macrodrip tubing (10, 15 or 20 gtt/mL) is for routine adult fluids; microdrip (60 gtt/mL) is for small, precise volumes. With microdrip, gtt/min equals mL/h.</li>
         <li>Concentrated potassium chloride is never given IV push and must be diluted and run on a pump.</li>
         <li>Before giving, use the rights of medication administration: right patient, drug, dose, route, time, documentation, reason and response.</li></ul>`,
        `<p>Fixed mg/kg dosing assumes the drug distributes in proportion to total body weight, which fails at extremes. For obese patients, hydrophilic drugs (aminoglycosides) are often dosed on ideal or adjusted body weight, while lipophilic drugs distribute into fat. Pediatric dosing can also use body surface area (Mosteller: BSA = √(height cm × weight kg / 3600)), which tracks metabolic rate better than weight, as chemotherapy does.</p>
         <p>Loading dose = target concentration × volume of distribution; maintenance dose rate = target concentration × clearance. Drugs with narrow therapeutic indexes (vancomycin, aminoglycosides, digoxin, lithium) are adjusted with measured levels, and vancomycin dosing has moved toward AUC-guided targets using Bayesian software.</p>`,
      ],
      remember: 'Desired over Have times Quantity: D/H × Q. And "weight in pounds? divide by 2.2 first."',
    },
  ],
  flashcards: [
    { front: 'Density formula', back: 'd = m / V (g/mL for liquids).' },
    { front: 'Specific gravity', back: 'Density of a substance ÷ density of water. No units.' },
    { front: 'Normal urine specific gravity', back: 'About 1.005 to 1.030. High = concentrated (dehydration).' },
    { front: '°C to °F', back: '°F = 1.8(°C) + 32' },
    { front: '°F to °C', back: '°C = (°F − 32) / 1.8' },
    { front: '°C to K', back: 'K = °C + 273.15' },
    { front: 'Fever threshold', back: '38.0 °C (100.4 °F) or higher.' },
    { front: 'Desired over have formula', back: '(Desired dose / dose on hand) × quantity = amount to give.' },
    { front: 'mL/h on a pump', back: 'Total mL ÷ total hours.' },
    { front: 'Drops per minute', back: '(mL × drop factor) ÷ minutes. Round to a whole drop.' },
  ],
};

const matter = {
  id: 'matter',
  title: 'Matter, energy and the scientific method',
  summary: 'What chemistry studies, how scientists test ideas, how matter is classified, and how heat changes it.',
  objectives: [
    'Describe the steps of the scientific method.',
    'Classify matter as an element, compound, homogeneous mixture or heterogeneous mixture.',
    'Name the six changes of state and tell physical from chemical changes.',
    'Explain potential and kinetic energy, heat vs temperature, the calorie and specific heat.',
    'Calculate heat with E = m × SH × ΔT and food energy from grams of carbohydrate, fat and protein.',
  ],
  sections: [
    {
      id: 'sci-method',
      title: 'Chemistry and the scientific method',
      levels: [
        `<p>Chemistry is the study of what everything is made of and how it changes. Baking a cake, digesting lunch and rusting a bike are all chemistry.</p>
         <p>Scientists find things out like detectives: they <b>notice</b> something, make a <b>guess</b>, <b>test</b> the guess, and see if it holds up.</p>`,
        `<p><b>Chemistry</b> is the science of what matter is made of, its properties, and the changes (reactions) it goes through.</p>
         <p>The <b>scientific method</b>:</p>
         <ol><li><b>Observation</b>: notice and measure something.</li>
         <li><b>Hypothesis</b>: a possible explanation that can be tested.</li>
         <li><b>Experiment</b>: a test that could prove the hypothesis wrong.</li>
         <li><b>Theory</b>: an explanation backed by many repeated experiments.</li></ol>`,
        `<p>Your instructor's definitions, in plain words:</p>
         <ul><li><b>Observations</b>: examining, describing and measuring data or an event.</li>
         <li><b>Hypothesis</b>: an interpretation of the data, stated so it can be tested.</li>
         <li><b>Experiment</b>: a test that determines whether the hypothesis holds up.</li>
         <li><b>Theory</b>: a hypothesis confirmed by consistent, repeatable results; it explains <i>why</i>.</li>
         <li><b>Scientific law</b>: a summary of what always happens, often as an equation (for example, the law of conservation of mass); it describes <i>what</i>, not why.</li></ul>
         <p>Good experiments change one <b>independent variable</b>, measure a <b>dependent variable</b>, keep everything else constant (<b>controlled variables</b>), and include a <b>control group</b> for comparison.</p>`,
        `<p>Evidence-based practice is the scientific method at the bedside. Nursing policies (such as how often to reposition a patient to prevent pressure injuries, or chlorhexidine bathing to prevent central line infections) come from studies that tested a hypothesis.</p>
         <p>The nursing process (assess, diagnose, plan, implement, evaluate) mirrors it: assessment is observation; the nursing diagnosis is a hypothesis about the problem; interventions are the test; evaluation checks whether the outcome supports it.</p>`,
        `<p>Philosophers of science stress that hypotheses are tested by trying to <b>falsify</b> them (Popper). Real science also runs on statistics: a randomized controlled trial tests a null hypothesis, and p-values, confidence intervals and effect sizes describe the evidence. Reproducibility problems (small samples, p-hacking, publication bias) led to preregistration of trials and to systematic reviews and meta-analyses, which sit at the top of the evidence pyramid that guides clinical practice.</p>`,
      ],
      remember: 'Only Hungry Elephants Think: Observation, Hypothesis, Experiment, Theory.',
    },
    {
      id: 'classify-matter',
      title: 'Classifying matter',
      figure: 'matterTree',
      levels: [
        `<p><b>Matter</b> is anything that takes up space and has weight: you, water, air, a phone. Light and sound are not matter.</p>
         <p>Some matter is just one pure thing, like gold or pure water. Some is a mix of things, like lemonade (water, sugar and lemon) or a salad.</p>`,
        `<p><b>Matter</b> is anything that has mass and takes up space.</p>
         <ul><li>A <b>pure substance</b> has a fixed makeup.
           <ul><li><b>Element</b>: only one kind of atom (oxygen, iron, carbon). Elements are the building blocks of all matter.</li>
           <li><b>Compound</b>: two or more elements chemically joined in a fixed ratio (water is always H<sub>2</sub>O).</li></ul></li>
         <li>A <b>mixture</b> is two or more substances that keep their own identities and can be separated physically.
           <ul><li><b>Homogeneous</b>: looks the same throughout (salt water, air).</li>
           <li><b>Heterogeneous</b>: you can see different parts (salad, sand in water).</li></ul></li></ul>`,
        `<table><tr><th>Type</th><th>Definition</th><th>Examples</th></tr>
         <tr><td>Element</td><td>One kind of atom; cannot be broken down chemically</td><td>C, H, O, N, Fe</td></tr>
         <tr><td>Compound</td><td>Two or more elements in a definite, fixed proportion; separated only by a chemical reaction</td><td>NaCl, CaCl<sub>2</sub>, H<sub>2</sub>O</td></tr>
         <tr><td>Homogeneous mixture (solution)</td><td>Uniform composition; parts keep their identities</td><td>normal saline, air, brass</td></tr>
         <tr><td>Heterogeneous mixture</td><td>Non-uniform; visibly different regions</td><td>whole blood (cells settle), oil and vinegar</td></tr></table>
         <p><b>Elements of the body</b> (your course groups them this way):</p>
         <ul><li><b>Building blocks</b>: C, H, O, N make up about 96% of body mass.</li>
         <li><b>Macronutrients</b> (needed in larger amounts): Na, Mg, K, Ca, Cl, P, S.</li>
         <li><b>Micronutrients</b> (trace elements): I, F, Zn, Fe, Cu, Mn and others.</li></ul>
         <p>The key test: a mixture can be separated by physical means (filtering, evaporating, centrifuging). A compound can only be separated by a chemical reaction.</p>`,
        `<ul><li>Whole blood is a heterogeneous mixture: spin it in a centrifuge and it separates into plasma, the buffy coat (white cells and platelets) and packed red cells. That is how blood banks make plasma and platelet products.</li>
         <li>IV fluids are homogeneous mixtures (solutions). Cloudiness or particles in a clear IV fluid is a red flag; do not hang it.</li>
         <li>Some IV medications cannot be mixed in the same line because they react to form a precipitate (for example calcium with ceftriaxone in newborns, or calcium with phosphate). Check compatibility charts.</li>
         <li>Trace element deficiencies show up clinically: iron (anemia), iodine (goiter, hypothyroidism), zinc (poor wound healing).</li></ul>`,
        `<p>The element/compound/mixture scheme assumes fixed (stoichiometric) composition, but some solids are <b>nonstoichiometric</b> (for example iron oxide Fe<sub>0.95</sub>O, or hydroxyapatite in bone, Ca<sub>10</sub>(PO<sub>4</sub>)<sub>6</sub>(OH)<sub>2</sub>, where fluoride, carbonate and magnesium substitute into the lattice). Isotopic composition also varies slightly by source, which is why IUPAC now gives some standard atomic weights as intervals.</p>
         <p>Biological matter is mostly not at equilibrium: cells are open systems that maintain gradients and order by continuously dissipating energy, a point Schrödinger made in <i>What Is Life?</i> (1944).</p>`,
      ],
      remember: 'Compound = Committed (chemically bonded, fixed ratio). Mixture = Mingling (each keeps its identity and can leave).',
    },
    {
      id: 'states',
      title: 'States of matter and how matter changes',
      figure: 'phaseChanges',
      levels: [
        `<p>Matter comes in three main forms. A <b>solid</b> keeps its shape, like an ice cube. A <b>liquid</b> pours and takes the shape of its cup, like water. A <b>gas</b> spreads out to fill any space, like steam.</p>
         <p>Heat can change one into another. Warm ice melts into water; hot water turns into steam.</p>`,
        `<p><b>Solid</b>: fixed shape and volume. <b>Liquid</b>: fixed volume, takes the shape of its container. <b>Gas</b>: fills its container, easy to squeeze.</p>
         <p>The six changes of state:</p>
         <ul><li>Solid → liquid: <b>melting</b>. Liquid → solid: <b>freezing</b>.</li>
         <li>Liquid → gas: <b>vaporization</b> (evaporation or boiling). Gas → liquid: <b>condensation</b>.</li>
         <li>Solid → gas: <b>sublimation</b> (dry ice). Gas → solid: <b>deposition</b> (frost).</li></ul>
         <p>A <b>physical change</b> changes form but not identity (melting ice is still water). A <b>chemical change</b> makes a new substance (burning, rusting, digesting).</p>`,
        `<table><tr><th>State</th><th>Shape</th><th>Volume</th><th>Particles</th></tr>
         <tr><td>Solid</td><td>definite</td><td>definite</td><td>packed, vibrate in place, strong attractions</td></tr>
         <tr><td>Liquid</td><td>takes container's</td><td>definite</td><td>close but slide past each other</td></tr>
         <tr><td>Gas</td><td>takes container's</td><td>fills container</td><td>far apart, fast, almost no attraction; compressible</td></tr></table>
         <p><b>Endothermic</b> changes absorb heat: melting, vaporization, sublimation. <b>Exothermic</b> changes release heat: freezing, condensation, deposition.</p>
         <p>During a change of state the temperature stays constant (all the heat goes into breaking or forming attractions), which is why a heating curve has flat plateaus at the melting and boiling points.</p>
         <p><b>Physical properties</b> can be observed without changing identity (color, density, melting point). <b>Chemical properties</b> describe how a substance reacts (flammability, reacting with acid). Signs of a chemical change: gas bubbles, a color change, a precipitate, light, or heat given off or absorbed.</p>`,
        `<ul><li>Sweating cools the body because evaporation is endothermic: each gram of sweat that evaporates carries away about 580 cal of heat. In high humidity, sweat cannot evaporate, so heat illness rises.</li>
         <li>Tepid sponge baths and cooling blankets work on the same principle (but avoid shivering, which makes heat).</li>
         <li>Inhaled anesthetics (sevoflurane, desflurane) are volatile liquids vaporized in a calibrated vaporizer.</li>
         <li>Freezing tissue (cryotherapy for warts) and freeze-drying (lyophilized drugs you reconstitute) are phase changes used in care.</li></ul>`,
        `<p>Phases are separated by boundaries on a <b>phase diagram</b> (pressure vs temperature). At the triple point all three coexist (water: 273.16 K, 611.657 Pa); above the critical point (water: 647 K, 22.06 MPa) liquid and gas become a single supercritical fluid. Water's solid-liquid line slopes backward (ice melts under pressure) because ice is less dense than liquid, an anomaly from hydrogen bonding.</p>
         <p>Beyond the classic three: plasmas, liquid crystals (cell membranes are lyotropic liquid crystals), glasses (amorphous solids), and, inside cells, liquid-liquid phase separation that forms membraneless organelles such as nucleoli and stress granules. Disordered protein condensates that harden are implicated in ALS and other neurodegenerative diseases.</p>`,
      ],
      remember: 'Going "up" the ladder (solid → liquid → gas) takes in heat; going "down" gives heat off. Sublimation skips the liquid step, like dry ice.',
    },
    {
      id: 'energy-heat',
      title: 'Energy, heat, specific heat and Calories',
      practice: ['specific-heat', 'food-calories'],
      levels: [
        `<p><b>Energy</b> is what lets things move, heat up, or grow. Food gives your body energy. A ball at the top of a slide has <b>stored</b> energy; when it rolls down, it has <b>moving</b> energy.</p>
         <p>Some things heat up fast (a metal spoon in soup), and some heat up slowly (the soup itself). Water takes a lot of heat to warm up.</p>`,
        `<p><b>Energy</b> is the ability to do work. <b>Potential energy</b> is stored energy (in chemical bonds, a stretched spring, a book on a shelf). <b>Kinetic energy</b> is energy of motion.</p>
         <p><b>Heat</b> is energy that flows because of a temperature difference; <b>temperature</b> measures how hot something is (how fast its particles move on average).</p>
         <p>A <b>calorie (cal)</b> is the heat needed to warm 1 g of water by 1 °C. 1 cal = 4.184 joules (J). A food <b>Calorie</b> (capital C) = 1 kcal = 1,000 cal.</p>
         <p><b>Specific heat (SH)</b> is the heat needed to warm 1 g of a substance by 1 °C. Water's is 1.00 cal/g·°C, which is very high.</p>`,
        `<p><b>Heat equation</b>: Energy = mass × specific heat × change in temperature</p>
         <p style="text-align:center"><b>E = m × SH × ΔT</b> (ΔT = T<sub>final</sub> − T<sub>initial</sub>)</p>
         <p>Example: heat to warm 250.0 g of zinc (SH 0.096 cal/g·°C) from 24 °C to 150.0 °C.<br>
         ΔT = 150.0 − 24 = 126 °C. E = 250.0 g × 0.096 cal/g·°C × 126 °C = 3,024 cal → <b>3.0 × 10<sup>3</sup> cal</b> (2 sig figs, from 0.096) = 3.0 kcal.</p>
         <p>Rearrange to find any variable: SH = E / (m × ΔT); ΔT = E / (m × SH).</p>
         <p><b>Food energy</b>: carbohydrate 4 kcal/g, protein 4 kcal/g, fat 9 kcal/g.<br>
         Ice cream with 8 g protein, 28 g fat, 44 g carbohydrate: 8(4) + 28(9) + 44(4) = 32 + 252 + 176 = <b>460 Cal</b>.</p>
         <p>Energy units: 1 cal = 4.184 J; 1 kcal = 1,000 cal = 1 Cal.</p>`,
        `<ul><li>Nutrition labels and dietitian calculations use kcal (Calories). Tube feeds and parenteral nutrition are ordered by kcal per day.</li>
         <li>IV dextrose provides about 3.4 kcal/g (it is a hydrated form of glucose). One liter of D5W has 50 g dextrose = about 170 kcal: hydration, not nutrition.</li>
         <li>Alcohol provides 7 kcal/g of "empty" calories.</li>
         <li>Water's high specific heat lets the body (about 60% water) absorb heat from metabolism with only small temperature changes. That buffering is part of why body temperature stays stable.</li>
         <li>Warm blood products and large-volume fluids with an approved warmer during massive transfusion; cold fluids pull heat out of the body and worsen bleeding.</li></ul>`,
        `<p>Thermodynamically, heat (q) and work (w) are ways energy is transferred, and the first law says ΔU = q + w. At constant pressure, the heat exchanged equals the enthalpy change (q<sub>p</sub> = ΔH). Specific heat is an intensive property; molar heat capacity relates to the number of ways a substance can store energy (translational, rotational, vibrational modes; equipartition gives C<sub>v</sub> = (3/2)R for a monatomic gas).</p>
         <p>Food Calories are measured by bomb calorimetry (heat of complete combustion) and then corrected for digestibility and urinary losses (the Atwater factors 4, 4 and 9 come from this). Human energy expenditure is measured by indirect calorimetry from O<sub>2</sub> consumed and CO<sub>2</sub> produced, with the respiratory quotient (about 1.0 for carbohydrate, 0.7 for fat) showing the fuel mix.</p>`,
      ],
      remember: '4-4-9: carbs 4, protein 4, fat 9 Calories per gram. And "MCAT" for heat: Energy = m × c × ΔT.',
    },
  ],
  flashcards: [
    { front: 'Scientific method order', back: 'Observation, hypothesis, experiment, theory.' },
    { front: 'Hypothesis vs theory', back: 'Hypothesis: a testable explanation. Theory: an explanation supported by consistent, repeatable results.' },
    { front: 'Element vs compound', back: 'Element: one kind of atom. Compound: two or more elements chemically combined in a fixed ratio.' },
    { front: 'Homogeneous vs heterogeneous mixture', back: 'Homogeneous: uniform throughout (saline). Heterogeneous: visibly different parts (whole blood, salad).' },
    { front: 'Body macronutrient elements', back: 'Na, Mg, K, Ca, Cl, P, S.' },
    { front: 'The six changes of state', back: 'Melting, freezing, vaporization, condensation, sublimation, deposition.' },
    { front: 'Sublimation', back: 'Solid directly to gas (dry ice). The reverse is deposition (frost).' },
    { front: 'Physical vs chemical change', back: 'Physical: same substance, new form (melting). Chemical: new substance forms (burning, rusting).' },
    { front: 'Potential vs kinetic energy', back: 'Potential: stored. Kinetic: motion.' },
    { front: 'Calorie definition', back: 'Heat to raise 1 g of water by 1 °C. 1 cal = 4.184 J. Food Calorie = 1 kcal.' },
    { front: 'Heat equation', back: 'E = m × SH × ΔT' },
    { front: 'kcal per gram of carb, protein, fat', back: '4, 4, 9.' },
  ],
};

const questions = [
  // units
  { id: 'q-u-1', lesson: 'units', level: 1, type: 'mc', tags: [], stem: 'Which of these is a complete measurement?', choices: ['12', '12 grams', 'grams', 'a lot'], answer: 1, explain: 'A measurement needs a number and a unit. "12 grams" has both.' },
  { id: 'q-u-2', lesson: 'units', level: 2, type: 'mc', tags: ['teas'], stem: 'What is 0.00072 in scientific notation?', choices: ['7.2 × 10^4', '7.2 × 10^-4', '72 × 10^-5', '0.72 × 10^-3'], answer: 1, explain: 'Move the decimal 4 places right to get 7.2; the number is less than 1, so the exponent is negative: 7.2 × 10^-4. The coefficient must be between 1 and 10, which rules out 72 and 0.72.' },
  { id: 'q-u-3', lesson: 'units', level: 3, type: 'mc', tags: [], stem: 'How many significant figures are in 0.0030500?', choices: ['3', '4', '5', '7'], answer: 2, explain: 'Leading zeros (0.00) never count. 3, 0, 5 count, and the two trailing zeros after the decimal point count: 3, 0, 5, 0, 0 = 5.' },
  { id: 'q-u-4', lesson: 'units', level: 3, type: 'mc', tags: [], stem: 'Report the answer with correct significant figures: 4278 ÷ 59.6', choices: ['71.778', '71.8', '72', '71.78'], answer: 1, explain: 'Dividing: keep the fewest sig figs. 4278 has 4, 59.6 has 3, so the answer gets 3: 71.778... → 71.8.' },
  { id: 'q-u-5', lesson: 'units', level: 3, type: 'mc', tags: [], stem: 'Report with correct significant figures: 10.4 + 3.75 + 5.456', choices: ['19.606', '19.61', '19.6', '20'], answer: 2, explain: 'Adding: keep the fewest decimal places. 10.4 has one decimal place, so round 19.606 to 19.6.' },
  { id: 'q-u-6', lesson: 'units', level: 2, type: 'mc', tags: ['teas'], stem: 'How many milligrams are in 2.5 grams?', choices: ['0.0025 mg', '25 mg', '250 mg', '2,500 mg'], answer: 3, explain: '1 g = 1000 mg, so 2.5 g × 1000 mg/g = 2,500 mg. Going to a smaller unit makes the number bigger.' },
  { id: 'q-u-7', lesson: 'units', level: 3, type: 'mc', tags: [], stem: 'Convert 2.8 kg to pounds (1 kg = 2.21 lb).', choices: ['1.3 lb', '6.2 lb', '5.6 lb', '0.79 lb'], answer: 1, explain: '2.8 kg × 2.21 lb/kg = 6.188 → 6.2 lb (2 sig figs). A kilogram is heavier than a pound, so the number of pounds is bigger.' },
  { id: 'q-u-8', lesson: 'units', level: 4, type: 'mc', tags: ['nclex'], stem: 'Which medication order is written in the SAFEST way?', choices: ['Morphine .5 mg IV', 'Morphine 5.0 mg IV', 'Morphine 0.5 mg IV', 'Morphine 0.5 MG IV q4h prn pain 5U'], answer: 2, explain: 'Always use a leading zero (0.5, not .5, which can be misread as 5) and never a trailing zero (5.0 can be misread as 50). "U" for units is on the Do Not Use list.' },
  { id: 'q-u-9', lesson: 'units', level: 5, type: 'mc', tags: [], stem: 'Why does addition use decimal places while multiplication uses significant figures?', choices: ['It is an arbitrary convention', 'Addition preserves absolute uncertainty; multiplication preserves relative uncertainty', 'Multiplication is more accurate than addition', 'Calculators round differently for each operation'], answer: 1, explain: 'When adding, the absolute uncertainties (e.g. ±0.1) carry through, so the least precise decimal place limits the answer. When multiplying, relative (percent) uncertainties carry through, which correspond to the number of significant figures.' },
  { id: 'q-u-10', lesson: 'units', level: 1, type: 'mc', tags: [], stem: 'Which is bigger?', choices: ['1 kilogram', '1 gram', '1 milligram', 'They are all the same'], answer: 0, explain: '"Kilo" means a thousand, so a kilogram is 1,000 grams. A milligram is a thousandth of a gram.' },
  // health
  { id: 'q-h-1', lesson: 'health', level: 2, type: 'mc', tags: ['teas'], stem: 'A liquid has a mass of 78.26 g and a volume of 50.00 mL. What is its density?', choices: ['0.6389 g/mL', '1.565 g/mL', '3913 g/mL', '28.26 g/mL'], answer: 1, explain: 'd = m/V = 78.26 g ÷ 50.00 mL = 1.565 g/mL.' },
  { id: 'q-h-2', lesson: 'health', level: 3, type: 'mc', tags: [], stem: 'Concentrated HCl has a density of 1.19 g/mL. What is the mass of 250.0 mL?', choices: ['210 g', '298 g', '0.00476 g', '251 g'], answer: 1, explain: 'm = d × V = 1.19 g/mL × 250.0 mL = 297.5 → 298 g (3 sig figs from 1.19).' },
  { id: 'q-h-3', lesson: 'health', level: 3, type: 'mc', tags: [], stem: 'Convert 62 °F to °C.', choices: ['17 °C', '52 °C', '144 °C', '−17 °C'], answer: 0, explain: '°C = (62 − 32) / 1.8 = 30 / 1.8 = 16.7 → 17 °C.' },
  { id: 'q-h-4', lesson: 'health', level: 3, type: 'mc', tags: [], stem: 'Convert 0 °F to kelvins.', choices: ['0 K', '255 K', '273 K', '−18 K'], answer: 1, explain: 'First °C = (0 − 32)/1.8 = −17.8 °C. Then K = −17.8 + 273.15 = 255 K.' },
  { id: 'q-h-5', lesson: 'health', level: 4, type: 'mc', tags: ['nclex'], stem: 'A child weighing 44 lb is ordered amoxicillin 25 mg/kg. How many mg per dose?', choices: ['1,100 mg', '500 mg', '250 mg', '1.76 mg'], answer: 1, explain: '44 lb ÷ 2.2 = 20 kg. 20 kg × 25 mg/kg = 500 mg. Using pounds instead of kg (1,100 mg) is a classic error that more than doubles the dose.' },
  { id: 'q-h-6', lesson: 'health', level: 4, type: 'mc', tags: ['nclex'], stem: 'Ordered: furosemide 40 mg IV. Available: 10 mg/mL. How many mL?', choices: ['0.25 mL', '4 mL', '40 mL', '400 mL'], answer: 1, explain: '40 mg × (1 mL / 10 mg) = 4 mL.' },
  { id: 'q-h-7', lesson: 'health', level: 4, type: 'mc', tags: ['nclex'], stem: 'A client\'s urine specific gravity is 1.035 and they report vomiting for two days. The best interpretation is:', choices: ['Normal, no action needed', 'Concentrated urine consistent with dehydration', 'Very dilute urine from fluid overload', 'Specific gravity cannot be over 1.000'], answer: 1, explain: 'Normal is about 1.005 to 1.030. A high value means concentrated urine, which fits fluid loss from vomiting. Assess for other signs of dehydration.' },
  { id: 'q-h-8', lesson: 'health', level: 1, type: 'mc', tags: [], stem: 'Normal body temperature in Celsius is about:', choices: ['0 °C', '37 °C', '98.6 °C', '100 °C'], answer: 1, explain: 'About 37 °C, which equals 98.6 °F. 0 °C is freezing water and 100 °C is boiling water.' },
  { id: 'q-h-9', lesson: 'health', level: 4, type: 'mc', tags: ['nclex'], stem: 'Infuse 1,000 mL over 8 hours with tubing that delivers 15 gtt/mL. What drip rate should the nurse count?', choices: ['125 gtt/min', '31 gtt/min', '15 gtt/min', '62 gtt/min'], answer: 1, explain: '(1000 mL × 15 gtt/mL) ÷ 480 min = 31.25 → 31 gtt/min. 125 is the mL/h rate, not drops per minute.' },
  { id: 'q-h-10', lesson: 'health', level: 5, type: 'mc', tags: [], stem: 'Why is weight-based (mg/kg) dosing of a hydrophilic drug often adjusted in a patient with severe obesity?', choices: ['Fat tissue clears the drug faster', 'Hydrophilic drugs distribute mainly into lean tissue and water, so total body weight overestimates the volume of distribution', 'Obesity always lowers kidney function', 'mg/kg dosing is never used in adults'], answer: 1, explain: 'Hydrophilic drugs (for example aminoglycosides) stay mostly in body water and lean tissue, not fat. Dosing on total weight overestimates their volume of distribution and can cause toxicity, so ideal or adjusted body weight is often used.' },
  // matter
  { id: 'q-m-1', lesson: 'matter', level: 1, type: 'mc', tags: [], stem: 'Which of these is NOT matter?', choices: ['Air', 'Water', 'Light', 'A rock'], answer: 2, explain: 'Matter has mass and takes up space. Light is energy, not matter. Air is matter even though you cannot see it.' },
  { id: 'q-m-2', lesson: 'matter', level: 2, type: 'mc', tags: ['teas'], stem: 'Which step of the scientific method is a testable explanation?', choices: ['Observation', 'Hypothesis', 'Theory', 'Conclusion'], answer: 1, explain: 'A hypothesis is a possible explanation stated so it can be tested by experiment. A theory is a hypothesis supported by many repeatable results.' },
  { id: 'q-m-3', lesson: 'matter', level: 2, type: 'mc', tags: ['teas'], stem: 'Sodium chloride (NaCl) is best classified as:', choices: ['An element', 'A compound', 'A homogeneous mixture', 'A heterogeneous mixture'], answer: 1, explain: 'NaCl is two elements chemically combined in a fixed 1:1 ratio, so it is a compound. Salt dissolved in water would be a homogeneous mixture.' },
  { id: 'q-m-4', lesson: 'matter', level: 3, type: 'mc', tags: [], stem: 'Which change of state is exothermic?', choices: ['Melting', 'Vaporization', 'Sublimation', 'Condensation'], answer: 3, explain: 'Condensation (gas to liquid) releases heat as attractions form. Melting, vaporization and sublimation absorb heat.' },
  { id: 'q-m-5', lesson: 'matter', level: 3, type: 'mc', tags: [], stem: 'How much heat is needed to raise 250.0 g of zinc (SH = 0.096 cal/g·°C) from 24 °C to 150.0 °C?', choices: ['600 cal', '3.0 × 10^3 cal', '3.6 × 10^3 cal', '1.2 × 10^5 cal'], answer: 1, explain: 'E = m × SH × ΔT = 250.0 × 0.096 × (150.0 − 24) = 250.0 × 0.096 × 126 = 3,024 cal → 3.0 × 10^3 cal (2 sig figs from 0.096).' },
  { id: 'q-m-6', lesson: 'matter', level: 3, type: 'mc', tags: ['teas'], stem: 'A scoop of ice cream has 8 g protein, 28 g fat and 44 g carbohydrate. How many Calories?', choices: ['80 Cal', '320 Cal', '460 Cal', '720 Cal'], answer: 2, explain: 'Protein 8 × 4 = 32; fat 28 × 9 = 252; carbohydrate 44 × 4 = 176. Total = 460 Cal.' },
  { id: 'q-m-7', lesson: 'matter', level: 4, type: 'mc', tags: ['nclex'], stem: 'Why does a patient with a fever lose heat more effectively when sweat evaporates than when they are just sweaty in humid air?', choices: ['Evaporation is an endothermic phase change that removes heat from the skin', 'Humidity adds kinetic energy to sweat', 'Sweat freezes on the skin', 'Evaporation is exothermic and warms the skin'], answer: 0, explain: 'Vaporization absorbs heat. When sweat evaporates, it carries heat away from the skin. In humid air sweat cannot evaporate well, so cooling fails.' },
  { id: 'q-m-8', lesson: 'matter', level: 4, type: 'sata', tags: ['nclex'], stem: 'Which are chemical changes? Select all that apply.', choices: ['Food being digested into glucose', 'Ice melting in a cup', 'Iron in a needle rusting', 'Alcohol evaporating from the skin', 'Glucose being burned for ATP'], answer: [0, 2, 4], explain: 'Digestion, rusting and burning glucose make new substances. Melting and evaporating only change the state.' },
  { id: 'q-m-9', lesson: 'matter', level: 5, type: 'mc', tags: [], stem: 'A heating curve for water shows a flat plateau at 100 °C. What is the energy doing there?', choices: ['Increasing the average kinetic energy of the molecules', 'Overcoming intermolecular attractions (increasing potential energy) without raising temperature', 'Breaking covalent O-H bonds', 'Being lost to the surroundings, so nothing happens'], answer: 1, explain: 'During a phase change, added heat goes into separating molecules (breaking hydrogen bonds between them), raising potential energy. Average kinetic energy, and so temperature, stays constant until all the liquid has vaporized. Covalent bonds within each molecule are not broken.' },
  { id: 'q-m-10', lesson: 'matter', level: 1, type: 'mc', tags: [], stem: 'An ice cube melting into water is a:', choices: ['Change from liquid to gas', 'Change from solid to liquid', 'New substance being made', 'Change from gas to solid'], answer: 1, explain: 'Melting turns a solid into a liquid. It is still water, so it is a physical change.' },
];

const glossary = [
  { term: 'Significant figures', say: 'sig-NIF-ih-kunt FIG-yurz', parts: 'signum (sign) + facere (to make)', def: 'The digits in a measurement that are known, plus one estimated digit.', lesson: 'units' },
  { term: 'Scientific notation', say: 'sy-en-TIF-ik noh-TAY-shun', parts: 'scientia (knowledge) + notare (to mark)', def: 'A number written as a coefficient between 1 and 10 times a power of 10.', lesson: 'units' },
  { term: 'Dimensional analysis', say: 'dih-MEN-shun-ul uh-NAL-ih-sis', parts: 'dimensio (measuring) + analysis (breaking up)', def: 'Converting units by multiplying by conversion factors so unwanted units cancel.', lesson: 'units' },
  { term: 'Kilogram', say: 'KIL-oh-gram', parts: 'kilo- (thousand) + gramma (small weight)', def: '1,000 grams; the SI base unit of mass.', lesson: 'units' },
  { term: 'Microgram', say: 'MY-kroh-gram', parts: 'micro- (small, one millionth) + gramma', def: 'One millionth of a gram; abbreviate mcg in health care.', lesson: 'units' },
  { term: 'Density', say: 'DEN-sih-tee', parts: 'densus (thick)', def: 'Mass per unit volume (d = m/V).', lesson: 'health' },
  { term: 'Specific gravity', say: 'speh-SIF-ik GRAV-ih-tee', parts: 'species (kind) + gravis (heavy)', def: 'Density of a substance divided by the density of water; has no units.', lesson: 'health' },
  { term: 'Kelvin', say: 'KEL-vin', parts: 'named for Lord Kelvin', def: 'The absolute temperature scale; 0 K is absolute zero. K = °C + 273.15.', lesson: 'health' },
  { term: 'Hypothesis', say: 'hy-POTH-eh-sis', parts: 'hypo- (under) + thesis (placing)', def: 'A testable explanation for an observation.', lesson: 'matter' },
  { term: 'Heterogeneous', say: 'het-er-oh-JEE-nee-us', parts: 'hetero- (different) + genos (kind)', def: 'A mixture whose parts are visibly different.', lesson: 'matter' },
  { term: 'Homogeneous', say: 'hoh-moh-JEE-nee-us', parts: 'homo- (same) + genos (kind)', def: 'A mixture that is uniform throughout, like a solution.', lesson: 'matter' },
  { term: 'Sublimation', say: 'sub-lih-MAY-shun', parts: 'sublimare (to raise)', def: 'A solid changing directly into a gas.', lesson: 'matter' },
  { term: 'Deposition', say: 'dep-oh-ZISH-un', parts: 'de- (down) + ponere (to put)', def: 'A gas changing directly into a solid.', lesson: 'matter' },
  { term: 'Kinetic energy', say: 'kih-NET-ik EN-er-jee', parts: 'kinesis (motion) + energeia (activity)', def: 'Energy of motion.', lesson: 'matter' },
  { term: 'Calorie', say: 'KAL-or-ee', parts: 'calor (heat)', def: 'Heat needed to raise 1 g of water by 1 °C; 4.184 J. A food Calorie is 1 kcal.', lesson: 'matter' },
];

const spicy = {
  'sig-figs': 'Leading zeros are like the people at the front of the line who are just there to hold a spot: they do not count. Trailing zeros only count if they brought a decimal point as a plus-one.',
  'metric': 'King Henry Died By Drinking Chocolate Milk. Apparently it was the lactose. (Chapter 6 will explain.)',
  'dosage': 'Mixing up pounds and kilograms is how a 20 kg toddler gets dosed like a 44 kg teenager. Divide by 2.2 or explain it to the charge nurse, the pharmacist, the manager and the state board.',
  'states': 'Sublimation is the solid that skipped the liquid phase entirely, like that friend who went straight from "single" to "married" with no dating in between.',
  'energy-heat': 'Fat is 9 Calories per gram because it is the overachiever of fuels: more than twice the energy of carbs, and it will absolutely remind you of that on your thighs.',
};

export default {
  id: 'measurement',
  title: 'Matter and Measurement',
  intro: 'This is the toolkit for the whole course: measurements, significant figures, unit conversions, density, temperature and energy. It is also the exact math nurses use for doses and IV rates, so it pays off twice.',
  lessons: [units, health, matter],
  questions,
  glossary,
  spicy,
};
