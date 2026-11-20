// Checks every internal link and asset in the static export (out/).
// Fails the build on links to pages, files or #anchors that do not exist.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const out = new URL('../out', import.meta.url).pathname;
if (!existsSync(out)) {
  console.error('out/ not found. Run `npm run build` first.');
  process.exit(1);
}

const htmlFiles = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith('.html')) htmlFiles.push(p);
  }
})(out);

function fileFor(pathname) {
  const clean = decodeURIComponent(pathname).replace(/\/$/, '');
  for (const c of [clean, `${clean}.html`, join(clean, 'index.html')]) {
    const p = join(out, c);
    if (existsSync(p) && statSync(p).isFile()) return p;
  }
  return null;
}

const idCache = new Map();
function idsOf(file) {
  if (!idCache.has(file)) {
    const ids = new Set([...readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    idCache.set(file, ids);
  }
  return idCache.get(file);
}

const broken = [];
let checked = 0;
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const self = '/' + relative(out, file).replace(/index\.html$/, '').replace(/\.html$/, '');
  for (const [, attr, raw] of html.matchAll(/\s(href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|data:|javascript:|\/\/)/.test(raw)) continue;
    const url = new URL(raw.replace(/&amp;/g, '&'), `http://x${self}`);
    if (url.pathname.startsWith('/_next/') && attr === 'src') {
      if (!fileFor(url.pathname)) broken.push(`${self} -> ${raw} (asset)`);
      continue;
    }
    checked++;
    const target = fileFor(url.pathname);
    if (!target) {
      broken.push(`${self} -> ${raw}`);
      continue;
    }
    if (url.hash && target.endsWith('.html')) {
      const id = decodeURIComponent(url.hash.slice(1));
      if (id && !idsOf(target).has(id)) broken.push(`${self} -> ${raw} (missing #${id})`);
    }
  }
}

const unique = [...new Set(broken)];
if (unique.length) {
  console.error(`Broken links (${unique.length}):\n` + unique.map((b) => `  ${b}`).join('\n'));
  process.exit(1);
}
console.log(`Link check passed: ${checked} internal links across ${htmlFiles.length} pages.`);
