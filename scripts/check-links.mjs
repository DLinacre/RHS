/**
 * Internal link checker for the static export in `out/`.
 * Every internal href/src must resolve to a file in the export.
 */
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)), '..');
const outDir = join(root, 'out');

function* walk(dir) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) yield* walk(path);
    else if (entry.endsWith('.html')) yield path;
  }
}

function targetExists(target) {
  // Strip fragment first ("/glossary#tinnitus" → "/glossary"), then query.
  const clean = decodeURIComponent(target.split('#')[0].split('?')[0]);
  if (!clean) return true; // pure fragment link
  const candidates = [
    join(outDir, clean), // exact file
    join(outDir, clean + '.html'), // /foo → /foo.html (Next static export)
    join(outDir, clean, 'index.html'), // /foo/ → /foo/index.html
  ];
  for (const candidate of candidates) {
    if (existsSync(candidate) && statSync(candidate).isFile()) return true;
  }
  return false;
}

const problems = [];
let checked = 0;
for (const htmlPath of walk(outDir)) {
  const html = readFileSync(htmlPath, 'utf8');
  const rel = htmlPath.slice(outDir.length);
  const attrs = html.matchAll(/(?:href|src)="([^"]+)"/g);
  for (const [, url] of attrs) {
    if (url.startsWith('//') || /^https?:/i.test(url) || url.startsWith('mailto:') || url.startsWith('tel:') || url.startsWith('data:')) continue;
    if (url.startsWith('#')) continue; // in-page fragment
    if (!url.startsWith('/')) {
      problems.push(`${rel}: relative URL "${url}" (expected absolute path)`);
      continue;
    }
    checked++;
    if (!targetExists(url)) {
      problems.push(`${rel}: broken internal link "${url}"`);
    }
  }
}

if (problems.length) {
  console.error(`Internal link check FAILED (${problems.length} problem${problems.length === 1 ? '' : 's'}, ${checked} links checked):`);
  for (const p of problems) console.error('  - ' + p);
  process.exit(1);
}
console.log(`Internal link check passed: ${checked} internal links verified against out/.`);
