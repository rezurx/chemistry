// Tests for spaced repetition and progress logic, with an in-memory localStorage.
import assert from 'node:assert/strict';
const mem = {};
globalThis.localStorage = { getItem: (k) => mem[k] ?? null, setItem: (k, v) => { mem[k] = String(v); } };
const store = await import('../js/store.js');

const DAY = 86400000;
const t0 = Date.UTC(2027, 7, 20);
store._reset();

// New card graded Good goes to box 1 (due in 1 day)
let c = store.gradeCard('a', 2, t0);
assert.equal(c.box, 1);
assert.equal(c.due, t0 + DAY);
// Good again: box 2 (3 days)
c = store.gradeCard('a', 2, t0 + DAY);
assert.equal(c.box, 2);
assert.equal(c.due, t0 + DAY + 3 * DAY);
// Easy jumps two boxes
c = store.gradeCard('a', 3, t0 + 4 * DAY);
assert.equal(c.box, 4);
// Again resets and comes back in 10 minutes, counts a lapse
c = store.gradeCard('a', 0, t0 + 20 * DAY);
assert.equal(c.box, 0);
assert.equal(c.lapses, 1);
assert.equal(c.due, t0 + 20 * DAY + 10 * 60000);
// Box is capped
for (let i = 0; i < 20; i++) c = store.gradeCard('b', 3, t0);
assert.equal(c.box, store.INTERVALS.length - 1);

// Due / new
assert.deepEqual(store.dueCards(['a', 'b', 'z'], t0 + 21 * DAY), ['a']);
assert.deepEqual(store.newCards(['a', 'b', 'z']), ['z']);

// Questions and missed list
store.recordAnswer('q1', false);
store.recordAnswer('q2', true);
assert.deepEqual(store.missedQuestionIds(['q1', 'q2', 'q3']), ['q1']);
store.recordAnswer('q1', true);
assert.deepEqual(store.missedQuestionIds(['q1', 'q2', 'q3']), []);

// Mastery is between 0 and 1 and increases with correct answers
const m = store.mastery(['q1', 'q2', 'q3'], ['a', 'b']);
assert.ok(m > 0 && m < 1);

// Export / import round trip
const dump = store.exportData();
store.resetAll();
assert.deepEqual(store.missedQuestionIds(['q1']), []);
assert.equal(store.questionState('q2'), undefined);
store.importData(dump);
assert.equal(store.questionState('q2').right, 1);
assert.throws(() => store.importData('{"app":"other"}'));

console.log('✔ Store tests passed');

// Switching people loads their own progress.
mem['chem-tutor-v1@u2'] = JSON.stringify({ lessons: { 'x/y': { completed: 1 } } });
assert.equal(store.useKey('chem-tutor-v1@u2'), true);
assert.ok(store.lessonState('x/y').completed);
assert.equal(store.useKey('chem-tutor-v1@u3'), false);
assert.equal(store.lessonState('x/y').completed, undefined);
store.markLesson('p/q', 'opened');
assert.ok(JSON.parse(mem['chem-tutor-v1@u3']).lessons['p/q'].opened);
console.log('store switching tests passed');

// Depth migration from the old five-level scale (4 = Nursing, 5 = Expert) to the four-level one.
{
  const old = (depth) => JSON.stringify({ settings: { depth, name: 'Megan' }, cards: { x: { box: 2 } } });
  mem['mig-a'] = old(4); store.useKey('mig-a');
  assert.equal(store.getSettings().depth, 3, 'old Nursing depth becomes College');
  assert.equal(store.cardState('x').box, 2, 'progress kept');
  mem['mig-b'] = old(5); store.useKey('mig-b');
  assert.equal(store.getSettings().depth, 4, 'old Expert depth becomes the new Expert');
  store.setSetting('depth', 4); store.useKey('mig-b');
  assert.equal(store.getSettings().depth, 4, 'new depth 4 is not migrated again');
  mem['mig-c'] = old(2); store.useKey('mig-c');
  assert.equal(store.getSettings().depth, 2);
  store.importData(JSON.stringify({ app: 'chem-tutor', data: JSON.parse(old(5)) }));
  assert.equal(store.getSettings().depth, 4, 'old backups migrate on import');
  console.log('✔ Depth migration tests passed');
}
