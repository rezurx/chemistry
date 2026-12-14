# Content guide

All content lives in plain ES modules under `content/`. `npm test` checks everything below.

## A unit (`content/<unit>.js`)

```js
export default {
  id: 'acids', title: '...', intro: '...',
  lessons: [{ id, title, summary, objectives: [...], sections: [...], flashcards: [{ front, back }] }],
  questions: [...], glossary: [...], spicy: { sectionId: '...' },
};
```

- Each **section** has `id`, `title`, exactly **4** `levels` (HTML strings, in order: Like I'm 5, High school, College, Expert), and optional `figure` (a key in `content/figures.js`), `practice` (problem generator ids from `js/problems.js`) and `remember` (a memory trick).
- **Questions**: `{ id, lesson, level 1-4, type: 'mc' | 'sata', tags: [], stem, choices, answer, explain }`. `answer` is an index (mc) or an array of 2+ indexes (sata). Choices are shuffled when shown. Each lesson needs questions at 3 or more levels.
- **Glossary**: `{ term, say, parts, def, lesson }`.
- Register a new unit in `js/catalog.js` (with its `test` group and textbook chapters) and add its file to `ASSETS` in `sw.js` (the test fails if you forget), then bump `VERSION` in `sw.js`.

## Math practice (`js/problems.js`)

Each generator is `{ title, unit, lesson, unitLabel, make() }`; `make()` returns `{ q, answer, unit, steps, tol? }`. `answer` is a number (graded within a relative tolerance) or a string (formula, coefficients or normalized text). The test runs every generator 200 times and checks the output.

## Practice extras (`content/practice/`)

- `practical.js`: diagram drill pins. Label text must match the SVG text exactly.

## Style rules

- No em dashes (the test enforces it). Use commas, colons or parentheses.
- Write fresh explanations; do not copy textbook or slide text.
- Use her course's conventions: EN difference 0 to 0.4 nonpolar, 0.5 to 1.7 polar, 1.8 or more ionic; multivalent metals Cu, Fe, Pb, Sn; 1 kg = 2.21 lb, 1 lb = 454 g, 1 in = 2.54 cm, 1 qt = 946 mL; 1 atm = 760 torr; shells hold 2n² electrons.
- Stay on the chemistry in her textbook (Frost & Deal). Megan asked for no nursing tangents: no dosage or IV math, patient cases, NCLEX-style items or drug teaching. A brief everyday or body example is fine when the textbook uses one. Mock tests use levels 2 and 3 only.
