// Who is studying. Lets several people share one phone or computer, each with their own progress.
//
// This file is shared word for word by the Study Hub and every course app. They are all served from
// the same site, so they share one browser storage: pick a person in one app and the others follow.
//
// Storage layout:
//   'study-profiles-v1'  -> { users: [{ id, name, pin?, legacy? }], current: id | null }
//   each app's progress  -> '<app key>' for the legacy person, '<app key>@<user id>' for everyone else
//
// The "legacy" person is whoever was using the apps before profiles existed. They keep reading the
// original keys, so their saved progress is untouched and apps that do not know about profiles yet
// still show their progress.
//
// A PIN only stops people opening each other's progress by mistake. It is stored hashed on this
// device and is not real security: anyone with the device can clear browser data.

export const PROFILES_KEY = 'study-profiles-v1';

// Every progress key used by an app on this site, so removing a person clears them all.
// Add a new course app's key here (in every copy of this file) when it starts using profiles.
export const APP_KEYS = ['study-hub-v1', 'ap-tutor-v1', 'chem-tutor-v1'];
const MAX_NAME = 30;

const empty = () => ({ users: [], current: null });

export function loadProfiles(storage) {
  try {
    const raw = JSON.parse(storage.getItem(PROFILES_KEY));
    if (!raw || !Array.isArray(raw.users)) return empty();
    const users = raw.users.filter((u) => u && typeof u.id === 'string' && typeof u.name === 'string');
    const current = users.some((u) => u.id === raw.current) ? raw.current : null;
    return { users, current };
  } catch {
    return empty();
  }
}

function save(storage, p) {
  try { storage.setItem(PROFILES_KEY, JSON.stringify(p)); } catch { /* storage full or blocked */ }
  return p;
}

// First run with profiles: if anyone already has progress saved under the original keys, turn that
// into the first person (named from their saved settings, or defaultName) and sign them in.
export function ensureProfiles(storage, legacyKeys, defaultName) {
  const p = loadProfiles(storage);
  if (p.users.length) return p;
  let name = '';
  let found = false;
  for (const k of legacyKeys) {
    let raw = null;
    try { raw = storage.getItem(k); } catch { /* blocked */ }
    if (!raw) continue;
    found = true;
    try { const n = JSON.parse(raw)?.settings?.name; if (!name && typeof n === 'string') name = n.trim(); } catch { /* ignore */ }
  }
  if (!found) return p;
  const user = { id: 'u1', name: cleanName(name || defaultName || 'Me'), legacy: true };
  return save(storage, { users: [user], current: user.id });
}

export const currentUser = (p) => p.users.find((u) => u.id === p.current) || null;

// The storage key an app should use for this person.
export const userKey = (base, user) => (!user || user.legacy ? base : `${base}@${user.id}`);

export function cleanName(name) {
  return String(name || '').replace(/\s+/g, ' ').trim().slice(0, MAX_NAME);
}

// Small, synchronous, salted hash. Enough to keep a PIN out of plain sight; see the note above.
export function hashPin(id, pin) {
  let h = 0x811c9dc5;
  const s = `${id}:${pin}:study-hub`;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, '0');
}

export const validPin = (pin) => pin === '' || /^\d{4}$/.test(pin);

export function addUser(storage, name, pin = '') {
  const p = loadProfiles(storage);
  const n = cleanName(name);
  if (!n) throw new Error('Type a name first.');
  if (p.users.some((u) => u.name.toLowerCase() === n.toLowerCase())) throw new Error(`There is already someone called ${n}.`);
  if (!validPin(pin)) throw new Error('A PIN is 4 digits, or leave it blank.');
  let i = p.users.length + 1;
  while (p.users.some((u) => u.id === `u${i}`)) i++;
  const user = { id: `u${i}`, name: n };
  if (pin) user.pin = hashPin(user.id, pin);
  // The very first person on a fresh device owns the original keys, so apps that do not know
  // about profiles still work for them.
  if (!p.users.length) user.legacy = true;
  p.users.push(user);
  p.current = user.id;
  save(storage, p);
  return user;
}

export const needsPin = (user) => !!(user && user.pin);
export const checkPin = (user, pin) => !needsPin(user) || hashPin(user.id, String(pin)) === user.pin;

export function signIn(storage, id, pin = '') {
  const p = loadProfiles(storage);
  const user = p.users.find((u) => u.id === id);
  if (!user) throw new Error('That person is not on this device.');
  if (!checkPin(user, pin)) throw new Error('Wrong PIN. Try again.');
  p.current = id;
  save(storage, p);
  return user;
}

export function signOut(storage) {
  const p = loadProfiles(storage);
  p.current = null;
  save(storage, p);
}

export function renameUser(storage, id, name) {
  const p = loadProfiles(storage);
  const n = cleanName(name);
  const user = p.users.find((u) => u.id === id);
  if (!user || !n) return;
  if (p.users.some((u) => u.id !== id && u.name.toLowerCase() === n.toLowerCase())) throw new Error(`There is already someone called ${n}.`);
  user.name = n;
  save(storage, p);
}

export function setPin(storage, id, pin) {
  if (!validPin(pin)) throw new Error('A PIN is 4 digits, or leave it blank.');
  const p = loadProfiles(storage);
  const user = p.users.find((u) => u.id === id);
  if (!user) return;
  if (pin) user.pin = hashPin(id, pin); else delete user.pin;
  save(storage, p);
}

// Removes the person from the list and deletes their saved progress under every app key given.
export function removeUser(storage, id, appKeys = APP_KEYS) {
  const p = loadProfiles(storage);
  const user = p.users.find((u) => u.id === id);
  if (!user) return;
  const keys = new Set(appKeys.map((base) => userKey(base, user)));
  // Also catch apps missing from the list: any key ending in this person's suffix.
  if (!user.legacy && typeof storage.key === 'function') {
    for (let i = 0; i < storage.length; i++) { const k = storage.key(i); if (k && k.endsWith(`@${id}`)) keys.add(k); }
  }
  for (const k of keys) {
    try { storage.removeItem(k); } catch { /* blocked */ }
  }
  p.users = p.users.filter((u) => u.id !== id);
  if (p.current === id) p.current = null;
  save(storage, p);
}
