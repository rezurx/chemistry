# Chem Tutor

A free, offline-friendly study app for **CHEM 1030 (Fundamentals of Chemistry)** at Volunteer State Community College, built for a pre-nursing student. It follows the course's Frost & Deal, *General, Organic and Biological Chemistry* (4th ed.) chapter order and her instructor's four exam study guides.

Every lesson section can be read at five depths, switched with the slider at the top:

| Level | For |
|---|---|
| Like I'm 5 | Everyday words and comparisons, no jargon |
| High school | Basic terms, simple cause and effect |
| College | What CHEM 1030 exams expect: terms, rules, worked problems |
| Nursing | Dosage math, IV fluids, lab values, drugs, NCLEX thinking |
| Expert | Graduate-level depth: thermodynamics, mechanisms, open questions |

## What's inside

- **13 units** in syllabus order (Ch 1 to 12 plus a stoichiometry supplement), grouped into Test 1 to Test 4 exactly as her study guides cover them.
- **90 lesson sections × 5 levels**, 29 chemistry diagrams, memory tricks and listen-aloud.
- **383 quiz questions** (multiple choice and select-all), each with an explanation; TEAS and NCLEX-style tags.
- **375 flashcards** with spaced repetition and **186 glossary terms** with pronunciations.
- **Math practice**: 50 problem types (unit conversions, sig figs, dosage and IV rates, specific heat, half-life, molar mass, stoichiometry, gas laws, molarity and dilution, osmolarity, pH, titration, Henderson-Hasselbalch, balancing, naming, nuclear equations, codon translation and more). New numbers every time, with worked steps. Her tests allow only a TI-30Xa / TI-30X IIS and require shown work, so the app pushes paper-first practice.
- **Tools**: interactive periodic table (with nursing notes), molar mass calculator, and a drug and chemical lookup that calls the free [PubChem PUG REST API](https://pubchem.ncbi.nlm.nih.gov/docs/pug-rest) from the browser.
- **Diagram drill** (20 diagrams, 97 pins), **7 clinical chemistry cases** (DKA, IV fluids, a house fire, pediatric dosing, sickle cell, COPD, radioactive iodine), timed **mock tests** for each exam and a final, and a TEAS chemistry mock.
- Progress, streaks and a "Road to RN" tracker, all stored on the device (export or import a backup under **Me**).

Lesson text is written fresh for this app. Nothing is copied from the textbook or from the instructor's slides; those were used only to match topics, order, emphasis and terminology.

## Run it

It is a static site with no build step.

```sh
python3 -m http.server 8000   # then open http://localhost:8000
npm test                      # validates all content, math generators and the service worker list
```

GitHub Pages deploys `main` automatically through `.github/workflows/pages.yml` (enable Pages with "GitHub Actions" as the source in the repository settings).

## Adding or editing content

See [CONTENT_GUIDE.md](CONTENT_GUIDE.md). Image ideas for ChatGPT are in [IMAGE_REQUESTS.md](IMAGE_REQUESTS.md).

Teaching content simplifies real care. Always follow the instructor, current guidelines and facility policy.

## Several people on one device

The first screen asks "Who's studying?". Each person gets their own progress, with an optional
4-digit PIN so nobody opens someone else's by mistake (it is not real security). Everything still
stays on the device; there is no server or account.

- `js/profiles.js` and `js/who.js` are shared word for word by the Study Hub and every course app.
  Change them in one repo, copy them to the others. All apps are on the same site, so picking a
  person in one app carries over to the rest.
- Progress keys: whoever used the apps before profiles existed keeps the original keys
  (`chem-tutor-v1`, `ap-tutor-v1`, `study-hub-v1`), so their saved progress is untouched. Everyone
  else gets `<key>@<id>`, for example `chem-tutor-v1@u2`.
- A new course app should call `ensureProfiles` on start, then save under `userKey(BASE_KEY, person)`,
  and its key should be added to `APP_KEYS` in `js/profiles.js`.
