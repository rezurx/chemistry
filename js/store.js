// Local progress and settings. Everything is stored on this device in localStorage.
// Export/import lets her move progress between devices without a server.

// Base key. With several people on one device, each person's progress is saved under
// userKey(BASE_KEY, person) from profiles.js; the app calls useKey() once someone is signed in.
export const BASE_KEY = 'chem-tutor-v1';
let KEY = BASE_KEY;
const DAY = 24 * 60 * 60 * 1000;

// Leitner-style spaced repetition: box n means "next review in INTERVALS[n] days".
export const INTERVALS = [0, 1, 3, 7, 14, 30, 60];

const defaults = () => ({
  settings: { depth: 3, theme: 'auto', fontScale: 1, rate: 1, voice: '', name: 'Megan', breaks: true, levelsV: 2 },
  cards: {},      // cardId -> { box, due, seen, lapses }
  questions: {},  // questionId -> { right, wrong, last, lastCorrect }
  lessons: {},    // lessonId -> { opened, completed }
  quizzes: [],    // [{ at, scope, score, total }]
});

let state = load();

// Switch to another person's saved progress. Returns true if they already had some.
export function useKey(key) {
  KEY = key;
  let had = false;
  try { had = !!localStorage.getItem(key); } catch { /* blocked */ }
  state = load();
  listeners.forEach((fn) => fn());
  return had;
}

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    if (!raw) return defaults();
    return merge(raw);
  } catch {
    return defaults();
  }
}

// Depth used to have five levels (the old level 4 was Nursing). Saved depths from before then are
// mapped onto the four levels now: old 4 (Nursing) becomes College, old 5 (Expert) becomes 4.
function migrateDepth(d) { return d >= 5 ? 4 : d === 4 ? 3 : d; }
function merge(raw) {
  const d = defaults();
  const old = raw.settings || {};
  const settings = { ...d.settings, ...old };
  if (!old.levelsV && old.depth) settings.depth = migrateDepth(old.depth);
  settings.levelsV = 2;
  return { ...d, ...raw, settings };
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full or blocked */ }
  listeners.forEach((fn) => fn());
}

const listeners = new Set();
export const onChange = (fn) => listeners.add(fn);

export const getSettings = () => state.settings;
export function setSetting(k, v) { state.settings[k] = v; save(); }

// ---- Lessons ----
export function markLesson(id, field) {
  const l = state.lessons[id] || (state.lessons[id] = {});
  if (!l[field]) { l[field] = Date.now(); save(); }
}
export const lessonState = (id) => state.lessons[id] || {};

// ---- Flashcards ----
export function cardState(id) { return state.cards[id]; }

export function gradeCard(id, grade, now = Date.now()) {
  // grade: 0 again, 1 hard, 2 good, 3 easy
  const c = state.cards[id] || { box: 0, due: now, seen: 0, lapses: 0 };
  if (grade === 0) { c.box = 0; c.lapses++; }
  else if (grade === 1) { c.box = Math.max(1, c.box); }
  else if (grade === 2) { c.box = Math.min(c.box + 1, INTERVALS.length - 1); }
  else { c.box = Math.min(c.box + 2, INTERVALS.length - 1); }
  c.seen++;
  // "Again" comes back in 10 minutes in the same session.
  c.due = grade === 0 ? now + 10 * 60 * 1000 : now + INTERVALS[c.box] * DAY;
  state.cards[id] = c;
  save();
  return c;
}

export function dueCards(allIds, now = Date.now()) {
  return allIds.filter((id) => state.cards[id] && state.cards[id].due <= now);
}
export function newCards(allIds) { return allIds.filter((id) => !state.cards[id]); }

// ---- Quiz questions ----
export function recordAnswer(id, correct) {
  const q = state.questions[id] || { right: 0, wrong: 0 };
  correct ? q.right++ : q.wrong++;
  q.last = Date.now();
  q.lastCorrect = correct;
  state.questions[id] = q;
  save();
}
export const questionState = (id) => state.questions[id];

export function recordQuiz(scope, score, total) {
  state.quizzes.push({ at: Date.now(), scope, score, total });
  state.quizzes = state.quizzes.slice(-200);
  save();
}
export const quizHistory = () => state.quizzes;

// Questions answered wrong last time are "missed" and come back in review.
export function missedQuestionIds(allIds) {
  return allIds.filter((id) => state.questions[id] && state.questions[id].lastCorrect === false);
}

// Mastery for a set of question ids and card ids, 0..1.
export function mastery(questionIds, cardIds) {
  let pts = 0, max = 0;
  for (const id of questionIds) {
    max += 1;
    const q = state.questions[id];
    if (q) pts += q.lastCorrect ? 1 : 0.25 * Math.min(q.right, 2);
  }
  for (const id of cardIds) {
    max += 1;
    const c = state.cards[id];
    if (c) pts += Math.min(c.box / 3, 1);
  }
  return max ? pts / max : 0;
}

// ---- Backup ----
export const exportData = () => JSON.stringify({ app: 'chem-tutor', version: 1, exported: new Date().toISOString(), data: state }, null, 2);
export function importData(text) {
  const parsed = JSON.parse(text);
  if (parsed.app !== 'chem-tutor' || !parsed.data) throw new Error('Not a Chem Tutor backup file.');
  state = merge(parsed.data);
  save();
}
export function resetAll() { const s = state.settings; state = defaults(); state.settings = s; save(); }

// For tests.
export const _reset = () => { state = defaults(); };
