// "Who's studying?" screen. Shared word for word by the Study Hub and every course app.
// It only uses the theme variables every app defines (--brand, --surface, --line, --muted, --radius).

import * as P from './profiles.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const CSS = `
.who { max-width: 460px; margin: 24px auto; padding: 0 16px; }
.who h1 { font-size: 1.5rem; margin: 0 0 4px; }
.who-list { list-style: none; padding: 0; margin: 16px 0; display: grid; gap: 10px; }
.who-person { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 60px; padding: 10px 14px; text-align: left;
  background: var(--surface); color: inherit; border: 1px solid var(--line); border-radius: var(--radius); font: inherit; font-size: 1.05rem; cursor: pointer; }
.who-person:hover, .who-person:focus-visible { border-color: var(--brand); }
.who-avatar { flex: none; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; font-weight: 700;
  background: var(--brand); color: var(--brand-ink, #fff); }
.who-person .who-name { flex: 1; font-weight: 600; }
.who-form { background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); padding: 14px; margin: 12px 0; }
.who-form label { display: block; font-weight: 600; margin: 10px 0 4px; }
.who-form input { width: 100%; box-sizing: border-box; font: inherit; padding: 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--surface); color: inherit; }
.who-actions { display: flex; gap: 8px 18px; flex-wrap: wrap; margin-top: 12px; }
.who-err { color: #b91c1c; font-weight: 600; min-height: 1.2em; margin: 8px 0 0; }
.who-link { background: none; border: 0; color: var(--brand); font: inherit; font-weight: 600; cursor: pointer; padding: 6px 0; }
.who-remove { background: none; border: 0; color: var(--muted); font: inherit; cursor: pointer; padding: 8px; }
`;

function addStyle() {
  if (document.getElementById('who-css')) return;
  const s = document.createElement('style');
  s.id = 'who-css';
  s.textContent = CSS;
  document.head.append(s);
}

// el: where to draw. opts: { storage, title, onDone(user) }
export function renderWho(el, opts) {
  addStyle();
  const { storage, onDone } = opts;
  let mode = { kind: 'list' };

  const draw = () => {
    const p = P.loadProfiles(storage);
    if (!p.users.length && mode.kind === 'list') mode = { kind: 'add' };
    const list = p.users.map((u) => `<li style="display:flex;gap:4px;align-items:center">
        <button class="who-person" data-pick="${u.id}"><span class="who-avatar" aria-hidden="true">${esc(u.name[0].toUpperCase())}</span>
          <span class="who-name">${esc(u.name)}</span>${P.needsPin(u) ? '<span aria-label="has a PIN">🔒</span>' : ''}</button>
        ${mode.kind === 'manage' ? `<button class="who-remove" data-remove="${u.id}" aria-label="Remove ${esc(u.name)}">✕</button>` : ''}
      </li>`).join('');

    let form = '';
    if (mode.kind === 'pin' || mode.kind === 'remove') {
      const u = p.users.find((x) => x.id === mode.id);
      form = `<form class="who-form" data-form="${mode.kind}">
        <p>${mode.kind === 'remove' ? `Remove <b>${esc(u.name)}</b> and delete their progress on this device? This cannot be undone.` : `Hi ${esc(u.name)}!`}</p>
        ${P.needsPin(u) ? '<label for="who-pin">PIN</label><input id="who-pin" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" type="password">' : ''}
        <p class="who-err" role="alert"></p>
        <div class="who-actions"><button class="btn primary" type="submit">${mode.kind === 'remove' ? 'Remove' : 'Start studying'}</button>
          <button class="btn ghost" type="button" data-cancel>Cancel</button></div>
      </form>`;
    } else if (mode.kind === 'add') {
      form = `<form class="who-form" data-form="add">
        <label for="who-new-name">Your first name</label><input id="who-new-name" maxlength="30" autocomplete="given-name" required>
        <label for="who-new-pin">4-digit PIN (optional)</label><input id="who-new-pin" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" type="password">
        <p class="small muted">A PIN keeps others on this device from opening your progress by mistake. Leave it blank if you don't share this device.</p>
        <p class="who-err" role="alert"></p>
        <div class="who-actions"><button class="btn primary" type="submit">Add me</button>
          ${p.users.length ? '<button class="btn ghost" type="button" data-cancel>Cancel</button>' : ''}</div>
      </form>`;
    }

    el.innerHTML = `<section class="who">
      <h1>Who's studying?</h1>
      <p class="muted">${esc(opts.title || '')}${p.users.length ? ' Pick your name. Each person keeps their own progress.' : ' Add your name to keep track of your progress.'}</p>
      ${p.users.length ? `<ul class="who-list">${list}</ul>` : ''}
      ${form}
      ${mode.kind === 'list' || mode.kind === 'manage' ? `<div class="who-actions">
        <button class="who-link" data-add>+ Add a person</button>
        ${p.users.length ? `<button class="who-link" data-manage>${mode.kind === 'manage' ? 'Done' : 'Remove someone'}</button>` : ''}
      </div>` : ''}
      <p class="small muted">Progress is saved on this device only.</p>
    </section>`;
    el.querySelector('#who-pin, #who-new-name')?.focus();
  };

  el.onclick = (ev) => {
    const t = ev.target.closest('button');
    if (!t) return;
    if (t.dataset.pick) {
      const u = P.loadProfiles(storage).users.find((x) => x.id === t.dataset.pick);
      if (mode.kind === 'manage') return;
      if (!P.needsPin(u)) { P.signIn(storage, u.id); onDone(u); return; }
      mode = { kind: 'pin', id: u.id };
    } else if (t.dataset.remove) mode = { kind: 'remove', id: t.dataset.remove };
    else if ('add' in t.dataset) mode = { kind: 'add' };
    else if ('manage' in t.dataset) mode = { kind: mode.kind === 'manage' ? 'list' : 'manage' };
    else if ('cancel' in t.dataset) mode = { kind: 'list' };
    else return;
    draw();
  };

  el.onsubmit = (ev) => {
    ev.preventDefault();
    const f = ev.target;
    const err = (m) => { f.querySelector('.who-err').textContent = m; };
    const pin = (f.querySelector('#who-pin, #who-new-pin')?.value || '').trim();
    try {
      if (f.dataset.form === 'add') {
        const u = P.addUser(storage, f.querySelector('#who-new-name').value, pin);
        onDone(u);
      } else if (f.dataset.form === 'pin') {
        onDone(P.signIn(storage, mode.id, pin));
      } else if (f.dataset.form === 'remove') {
        const u = P.loadProfiles(storage).users.find((x) => x.id === mode.id);
        if (!P.checkPin(u, pin)) throw new Error('Wrong PIN. Try again.');
        P.removeUser(storage, u.id);
        mode = { kind: 'list' };
        draw();
      }
    } catch (e) { err(e.message); }
  };

  draw();
}
