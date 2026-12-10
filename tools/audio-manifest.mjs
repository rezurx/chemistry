// Lists recorded pronunciation clips so the app knows which terms have an MP3.
// Run: node tools/audio-manifest.mjs   (the deploy workflow runs it automatically)
// Clips go in audio/terms/<slug>.mp3; see audio/README.md for naming.
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

const dir = new URL('../audio/terms/', import.meta.url);
const files = {};
if (existsSync(dir)) {
  for (const f of readdirSync(dir).filter((n) => n.endsWith('.mp3')).sort()) {
    const hash = createHash('sha1').update(readFileSync(new URL(f, dir))).digest('hex').slice(0, 8);
    files[f.replace(/\.mp3$/, '')] = hash;
  }
}
writeFileSync(new URL('manifest.json', dir), JSON.stringify({ files }, null, 1) + '\n');
console.log(`audio manifest: ${Object.keys(files).length} clip(s)`);
