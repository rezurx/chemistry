// Picks questions so the same ones do not keep coming back.
// Order of preference: never seen, then the ones seen longest ago. A share of slots goes to
// questions she missed, so they still come back for review, but only after a short rest.
// Pure functions (no storage access) so they can be tested in Node.

const HOUR = 60 * 60 * 1000;
export const MISSED_REST = 1 * HOUR;   // a missed question waits at least this long before it returns
export const MISSED_SHARE = 0.3;       // at most this share of a quiz is missed-question review

const shuffle = (a, rnd) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Staleness order: unseen first (in random order), then by when last answered, oldest first.
// A little jitter (up to `jitter` ms) keeps questions answered around the same time from always
// coming back in the same order.
export function byStaleness(items, stateOf, { rnd = Math.random, jitter = 2 * HOUR } = {}) {
  const keyed = shuffle(items, rnd).map((q) => {
    const st = stateOf(q);
    return { q, k: st && st.last ? st.last + rnd() * jitter : -Infinity };
  });
  keyed.sort((a, b) => a.k - b.k);
  return keyed.map((x) => x.q);
}

// Choose n questions from pool.
export function pickFresh(pool, n, stateOf, { now = Date.now(), rnd = Math.random, missedShare = MISSED_SHARE } = {}) {
  if (n >= pool.length) return shuffle(pool, rnd);
  const isMissed = (q) => { const st = stateOf(q); return st && st.lastCorrect === false; };
  const rested = (q) => { const st = stateOf(q); return !st || !st.last || now - st.last >= MISSED_REST; };
  const review = byStaleness(pool.filter((q) => isMissed(q) && rested(q)), stateOf, { rnd }).slice(0, Math.round(n * missedShare));
  const taken = new Set(review);
  const rest = byStaleness(pool.filter((q) => !taken.has(q)), stateOf, { rnd });
  return shuffle([...review, ...rest].slice(0, n), rnd);
}

// Sample n questions spread evenly over groups, freshest first within each group.
export function spreadFresh(groups, n, stateOf, { rnd = Math.random } = {}) {
  const pools = groups.map((g) => byStaleness(g, stateOf, { rnd }).reverse()); // pop() takes the freshest
  const out = [];
  while (out.length < n && pools.some((p) => p.length)) for (const p of pools) { if (p.length && out.length < n) out.push(p.pop()); }
  return out;
}

// For the math page: make a new problem that is not one of the last few shown for this generator.
export function makeUnseen(make, recent, { tries = 25, keep = 12 } = {}) {
  let p = make();
  for (let i = 0; i < tries && recent.includes(p.q); i++) p = make();
  recent.push(p.q);
  if (recent.length > keep) recent.splice(0, recent.length - keep);
  return p;
}
