/**
 * External link checker: requests every external URL found in the built
 * site and reports any that fail. Requires network access to those hosts.
 * Run AFTER `npm run build`.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)), '..');
const outDir = join(root, 'out');
const TIMEOUT = 15000;

function* walk(dir) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) yield* walk(path);
    else if (entry.endsWith('.html')) yield path;
  }
}

const urls = new Set();
for (const htmlPath of walk(outDir)) {
  const html = readFileSync(htmlPath, 'utf8');
  for (const [, url] of html.matchAll(/href="(https?:\/\/[^"]+)"/g)) urls.add(url);
}

const results = [];
for (const url of [...urls].sort()) {
  try {
    const res = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: AbortSignal.timeout(TIMEOUT),
      headers: { 'user-agent': 'Mozilla/5.0 (link-checker)' },
    });
    // Some servers reject HEAD; fall back to GET.
    const status = res.status === 405 || res.status === 403
      ? (await fetch(url, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(TIMEOUT), headers: { 'user-agent': 'Mozilla/5.0 (link-checker)' } })).status
      : res.status;
    results.push({ url, status });
  } catch (err) {
    results.push({ url, status: 0, error: String(err?.cause?.code ?? err?.message ?? err) });
  }
}

let failures = 0;
for (const r of results) {
  const ok = r.status >= 200 && r.status < 400;
  if (!ok) failures++;
  console.log(`${ok ? 'OK ' : 'FAIL'} ${r.status || 'ERR'} ${r.url}${r.error ? ' (' + r.error + ')' : ''}`);
}
console.log(`\nExternal link check: ${results.length - failures}/${results.length} OK.`);
if (failures) process.exit(1);
