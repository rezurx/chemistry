// Read-aloud using the browser's built-in Web Speech API (free, works offline on most devices).
// Text is split into sentences so long sections play reliably on iOS and Chrome.

const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
export const supported = !!synth && typeof SpeechSynthesisUtterance !== 'undefined';

let queue = [];
let current = null;
let paused = false;
let opts = { rate: 1, voice: '' };
let hooks = { onStart() {}, onEnd() {}, onItem() {}, onFail() {} };

export function configure(o) { opts = { ...opts, ...o }; }
export function setHooks(h) { hooks = { ...hooks, ...h }; }

export function voices() {
  if (!supported) return [];
  return synth.getVoices().filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
}

// Convert lesson HTML to speakable text: drops figures and tidies abbreviations.
export function htmlToSpeech(html) {
  const div = document.createElement('div');
  div.innerHTML = html;
  div.querySelectorAll('figure, .no-speak, script, style').forEach((n) => n.remove());
  div.querySelectorAll('li').forEach((li) => li.append('. '));
  div.querySelectorAll('td, th').forEach((c) => c.append(', '));
  div.querySelectorAll('tr, p, h2, h3, h4').forEach((c) => c.append('. '));
  return tidy(div.textContent);
}

export function tidy(text) {
  return text
    .replace(/Na\+\/K\+/g, 'sodium potassium')
    .replace(/\bATP\b/g, 'A T P')
    .replace(/\bmRNA\b/g, 'messenger R N A')
    .replace(/\btRNA\b/g, 'transfer R N A')
    .replace(/\brRNA\b/g, 'ribosomal R N A')
    .replace(/\bDNA\b/g, 'D N A')
    .replace(/\bRNA\b/g, 'R N A')
    .replace(/\bER\b/g, 'E R')
    .replace(/(\d)\s?nm\b/g, '$1 nanometers')
    .replace(/(\d)\s?µm\b/g, '$1 micrometers')
    .replace(/(\d)\s?mOsm\b/g, '$1 milliosmoles')
    .replace(/\be\.g\./g, 'for example')
    .replace(/\bi\.e\./g, 'that is')
    .replace(/\s*\.\s*\.(\s*\.)*/g, '. ')
    .replace(/\s+/g, ' ')
    .trim();
}

function sentences(text) {
  const parts = text.match(/[^.!?]+[.!?]+["')\]]*|\S[^.!?]*$/g) || [text];
  // Merge very short fragments so speech does not sound choppy.
  const out = [];
  for (const p of parts.map((s) => s.trim()).filter(Boolean)) {
    if (out.length && (out[out.length - 1].length < 40)) out[out.length - 1] += ' ' + p;
    else out.push(p);
  }
  return out;
}

// items: [{ id, label, text, rate? }]
export function speak(items) {
  if (!supported) return false;
  stopClip();
  // Chrome drops an utterance queued right after cancel(), and can get stuck "paused".
  // Only cancel when something is actually playing, and always resume first.
  const busy = synth.speaking || synth.pending;
  queue = [];
  current = null;
  if (busy) synth.cancel();
  synth.resume();
  queue = items.flatMap((it) => sentences(it.text).map((s, i) => ({ ...it, s, first: i === 0 })));
  paused = false;
  started = false;
  hooks.onStart();
  next();
  watchdog(busy);
  return true;
}

let started = false;
let utter = null; // keep a reference so Chrome doesn't garbage-collect it mid-speech
let watch = [];

function watchdog(retry) {
  watch.forEach(clearTimeout);
  // If speech was cancelled first, give the engine a moment, then re-queue if it swallowed our utterance.
  if (retry) watch.push(setTimeout(() => { if (!started && utter && !synth.speaking && !synth.pending) synth.speak(utter); }, 350));
  // Nothing started after a couple of seconds: tell the user instead of failing silently.
  watch.push(setTimeout(() => { if (!started && current && !paused && !synth.speaking) { hooks.onFail('silent'); stop(); } }, 2500));
}

function pickVoice() {
  const list = voices();
  return list.find((v) => v.name === opts.voice) || list.find((v) => v.default) || list[0] || null;
}

function next() {
  current = queue.shift();
  if (!current) { utter = null; hooks.onEnd(); return; }
  if (current.first) hooks.onItem(current);
  const u = new SpeechSynthesisUtterance(current.s);
  const v = pickVoice();
  if (v) u.voice = v;
  u.lang = v ? v.lang : 'en-US';
  u.rate = current.rate || opts.rate;
  u.onstart = () => { started = true; };
  u.onend = () => { started = true; if (current && !paused && utter === u) next(); };
  u.onerror = (e) => {
    if (e.error === 'interrupted' || e.error === 'canceled' || utter !== u) return;
    if (e.error === 'not-allowed' || e.error === 'audio-busy' || e.error === 'synthesis-unavailable') { hooks.onFail(e.error); stop(); return; }
    next();
  };
  utter = u;
  synth.speak(u);
}

// ---------- Recorded clips (pre-generated MP3s, e.g. term pronunciations) ----------
let clip = null;
export function playClip(url, label, fallback) {
  stop(true);
  stopClip();
  const a = new Audio(url);
  clip = a;
  hooks.onStart();
  hooks.onItem({ id: 'clip', label });
  const done = () => { if (clip === a) { clip = null; hooks.onEnd(); } };
  a.onended = done;
  a.onerror = () => { if (clip === a) { clip = null; fallback ? fallback() : done(); } };
  const p = a.play(); // must be called synchronously inside the tap for iOS
  if (p && p.catch) p.catch(() => { if (clip === a) { clip = null; fallback ? fallback() : done(); } });
}
function stopClip() {
  if (clip) { const a = clip; clip = null; a.pause(); a.src = ''; }
}

export function togglePause() {
  if (clip) { if (clip.paused) { clip.play(); paused = false; } else { clip.pause(); paused = true; } return paused; }
  if (!supported) return false;
  if (paused) { paused = false; synth.resume(); if (!synth.speaking) next(); }
  else { paused = true; synth.pause(); }
  return paused;
}

export function stop(silent) {
  watch.forEach(clearTimeout);
  watch = [];
  stopClip();
  if (!supported) { if (!silent) hooks.onEnd(); return; }
  queue = [];
  current = null;
  utter = null;
  paused = false;
  if (synth.speaking || synth.pending) synth.cancel();
  if (!silent) hooks.onEnd();
}

export const isPaused = () => paused;

// File name for a term's recorded pronunciation (shared with tools/gen-audio.mjs).
export const termSlug = (term) => term.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
