// Offline support: cache the app shell and content, serve cache first, refresh in the background.
const VERSION = 'chem-tutor-v5';
const ASSETS = [
  './', 'index.html', 'css/app.css', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
  'img/megan/hero.webp', 'img/megan/lab.webp', 'img/megan/face.webp', 'img/megan/portrait.webp',
  'content/acids.js', 'content/atoms.js', 'content/attraction.js', 'content/carbs.js', 'content/compounds.js',
  'content/elements.js', 'content/figures.js', 'content/measurement.js', 'content/metabolism.js', 'content/nucleic.js',
  'content/organic.js', 'content/practice/cases.js', 'content/practice/practical.js', 'content/practice/teas.js', 'content/proteins.js',
  'content/reactions.js', 'content/solutions.js', 'content/stoich.js', 'js/app.js', 'js/catalog.js', 'js/fresh.js',
  'js/problems.js', 'js/profiles.js', 'js/speech.js', 'js/store.js', 'js/tools.js', 'js/who.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS.map((a) => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== AUDIO_CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const url = new URL(e.request.url);
  if (url.pathname.includes('/audio/')) { e.respondWith(audio(e.request, url)); return; }
  // Pictures rarely change: serve them from the cache first. Everything else (pages, code, lessons)
  // goes to the network first so updates show up on the next open, and falls back to the cache offline.
  const cacheFirst = url.pathname.includes('/img/') || url.pathname.includes('/icons/');
  e.respondWith(
    caches.open(VERSION).then(async (cache) => {
      const network = fetch(e.request, { cache: 'no-cache' }).then((res) => {
        if (res.status === 200) cache.put(e.request, res.clone()).catch(() => {});
        return res;
      });
      if (cacheFirst) {
        const cached = await cache.match(e.request, { ignoreSearch: true });
        if (cached) { network.catch(() => {}); return cached; }
      }
      return network.catch(async () => (await cache.match(e.request, { ignoreSearch: true })) || Response.error());
    })
  );
});

// Pronunciation clips: cache whole files on first play (kept across app updates), and answer
// Safari's byte-range requests with a 206 so audio plays offline on iPhone.
const AUDIO_CACHE = 'chem-tutor-audio';
async function audio(request, url) {
  if (url.pathname.endsWith('.json')) return fetch(request).catch(() => caches.match(request, { ignoreSearch: true }).then((r) => r || Response.error()));
  const cache = await caches.open(AUDIO_CACHE);
  const key = url.origin + url.pathname + url.search;
  let res = await cache.match(key);
  if (!res) {
    try {
      res = await fetch(key);
    } catch (err) { return Response.error(); }
    if (res.status !== 200) return res;
    await cache.put(key, res.clone()).catch(() => {});
  }
  const range = request.headers.get('range');
  if (!range) return res;
  const buf = await res.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  const start = m[1] ? Number(m[1]) : 0;
  const end = m[2] ? Math.min(Number(m[2]), buf.byteLength - 1) : buf.byteLength - 1;
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: { 'Content-Type': 'audio/mpeg', 'Content-Range': `bytes ${start}-${end}/${buf.byteLength}`, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' },
  });
}
