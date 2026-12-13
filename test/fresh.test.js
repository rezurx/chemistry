// Tests for question selection that avoids repeats (js/fresh.js).
import assert from 'node:assert/strict';
import { pickFresh, byStaleness, spreadFresh, makeUnseen, MISSED_REST } from '../js/fresh.js';

const HOUR = 3600000;
const pool = Array.from({ length: 30 }, (_, i) => ({ key: `q${i}` }));
const state = {};
const stateOf = (q) => state[q.key];
let now = Date.UTC(2027, 0, 10);
const answer = (q, ok) => { state[q.key] = { last: now, lastCorrect: ok }; };

// 1. Back-to-back 10-question quizzes from a 30-question pool: no repeats until all 30 are seen.
const seen = new Set();
for (let round = 0; round < 3; round++) {
  const qs = pickFresh(pool, 10, stateOf, { now });
  assert.equal(new Set(qs).size, 10, 'no duplicates inside a quiz');
  for (const q of qs) { assert.ok(!seen.has(q.key), `round ${round}: ${q.key} repeated before the pool was used up`); seen.add(q.key); answer(q, true); }
  now += 10 * 60000;
}
assert.equal(seen.size, 30);

// 2. Once everything is seen, the oldest come back first.
now += 3 * HOUR;
const oldest = pool.slice(0, 5);
for (const q of pool) state[q.key].last = now - HOUR;
for (const q of oldest) state[q.key].last = now - 100 * HOUR;
const next = pickFresh(pool, 5, stateOf, { now });
assert.deepEqual(new Set(next.map((q) => q.key)), new Set(oldest.map((q) => q.key)));

// 3. Missed questions come back for review, capped at 30% of the quiz, and only after a rest.
for (const q of pool) state[q.key] = { last: now - 50 * HOUR, lastCorrect: true };
const missed = pool.slice(10, 20);
for (const q of missed) state[q.key] = { last: now - 2 * HOUR, lastCorrect: false };
let qs = pickFresh(pool, 10, stateOf, { now });
const nMissed = qs.filter((q) => missed.includes(q)).length;
assert.equal(nMissed, 3, 'missed review takes 30% of a 10-question quiz');
for (const q of missed) state[q.key].last = now - MISSED_REST / 2; // just missed: should rest
qs = pickFresh(pool, 10, stateOf, { now });
assert.equal(qs.filter((q) => missed.includes(q)).length, 0, 'a just-missed question waits before coming back');

// 4. Asking for more than the pool returns the whole pool once.
assert.equal(new Set(pickFresh(pool.slice(0, 4), 10, stateOf, { now })).size, 4);

// 5. byStaleness puts unseen first.
const mixed = [{ key: 'old' }, { key: 'new' }];
state.old = { last: now - HOUR, lastCorrect: true };
assert.equal(byStaleness(mixed, stateOf)[0].key, 'new');

// 6. Mock exams: two exams in a row from groups big enough do not overlap.
const groups = [0, 1, 2].map((g) => Array.from({ length: 30 }, (_, i) => ({ key: `e${g}-${i}` })));
const e1 = spreadFresh(groups, 40, stateOf);
assert.equal(e1.length, 40);
for (const q of e1) answer(q, true);
const e2 = spreadFresh(groups, 40, stateOf);
assert.equal(e2.filter((q) => e1.includes(q)).length, 0, 'second mock exam uses different questions');
for (const g of groups) assert.ok(e1.filter((q) => g.includes(q)).length >= 13, 'spread evenly over units');

// 7. Math problems: "New problem" avoids the last few shown.
let n = 0;
const cycle = () => ({ q: `p${n++ % 5}` });
const recent = [];
const shown = Array.from({ length: 5 }, () => makeUnseen(cycle, recent).q);
assert.equal(new Set(shown).size, 5);

console.log('✔ fresh selection tests passed');
