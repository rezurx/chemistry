// Tests for "who's studying" profiles: migration of existing progress, per-person keys, PINs, removal.
import assert from 'node:assert/strict';
import * as P from '../js/profiles.js';

function memStorage(init = {}) {
  const m = new Map(Object.entries(init));
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v)),
    removeItem: (k) => m.delete(k),
    key: (i) => [...m.keys()][i] ?? null,
    get length() { return m.size; },
    _m: m,
  };
}

// Fresh device, nothing saved: no one is created automatically.
let s = memStorage();
assert.deepEqual(P.ensureProfiles(s, ['chem-tutor-v1'], 'Megan'), { users: [], current: null });

// Existing progress becomes the first person, named from saved settings, signed in, on the original key.
const saved = JSON.stringify({ settings: { name: 'Meg' }, lessons: { 'a/b': { completed: 1 } } });
s = memStorage({ 'chem-tutor-v1': saved });
let p = P.ensureProfiles(s, ['chem-tutor-v1', 'ap-tutor-v1'], 'Megan');
assert.equal(p.users.length, 1);
const meg = P.currentUser(p);
assert.equal(meg.name, 'Meg');
assert.equal(meg.legacy, true);
assert.equal(P.userKey('chem-tutor-v1', meg), 'chem-tutor-v1');
assert.equal(s.getItem('chem-tutor-v1'), saved, 'old progress is untouched');
// Running it again does nothing new.
assert.equal(P.ensureProfiles(s, ['chem-tutor-v1'], 'Megan').users.length, 1);

// Falls back to the default name when settings have none.
assert.equal(P.currentUser(P.ensureProfiles(memStorage({ 'ap-tutor-v1': '{}' }), ['ap-tutor-v1'], 'Megan')).name, 'Megan');

// Adding a second person signs them in and gives them their own keys.
const jo = P.addUser(s, '  Jo  ', '1234');
assert.equal(jo.name, 'Jo');
assert.equal(P.userKey('chem-tutor-v1', jo), `chem-tutor-v1@${jo.id}`);
assert.equal(P.currentUser(P.loadProfiles(s)).id, jo.id);
assert.ok(!JSON.stringify(P.loadProfiles(s)).includes('1234'), 'PIN is not stored in plain text');
assert.throws(() => P.addUser(s, 'jo'), /already/);
assert.throws(() => P.addUser(s, ''), /name/);
assert.throws(() => P.addUser(s, 'Sam', '12'), /4 digits/);

// PINs
assert.throws(() => P.signIn(s, jo.id, '0000'), /Wrong PIN/);
P.signIn(s, meg.id);
assert.equal(P.loadProfiles(s).current, meg.id);
P.signIn(s, jo.id, '1234');
P.setPin(s, jo.id, '');
P.signIn(s, jo.id);
P.signOut(s);
assert.equal(P.loadProfiles(s).current, null);

// Rename
P.renameUser(s, jo.id, 'Joanna');
assert.equal(P.loadProfiles(s).users.find((u) => u.id === jo.id).name, 'Joanna');
assert.throws(() => P.renameUser(s, jo.id, 'meg'), /already/);

// Removing a person deletes only their progress.
s.setItem(`chem-tutor-v1@${jo.id}`, '{}');
s.setItem(`some-new-app@${jo.id}`, '{}');
P.removeUser(s, jo.id);
assert.equal(s.getItem(`chem-tutor-v1@${jo.id}`), null);
assert.equal(s.getItem(`some-new-app@${jo.id}`), null);
assert.equal(s.getItem('chem-tutor-v1'), saved);
assert.equal(P.loadProfiles(s).users.length, 1);

// First person added on a fresh device owns the original keys.
const s2 = memStorage();
assert.equal(P.addUser(s2, 'Ana').legacy, true);
assert.equal(P.addUser(s2, 'Ben').legacy, undefined);

// Corrupt data does not throw.
assert.deepEqual(P.loadProfiles(memStorage({ [P.PROFILES_KEY]: 'not json' })), { users: [], current: null });

console.log('profiles tests passed');
