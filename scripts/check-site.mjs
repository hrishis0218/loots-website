import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const root = path.resolve('dist');
const base = '/loots-website/';
const walk = (d) =>
  fs
    .readdirSync(d, { withFileTypes: true })
    .flatMap((f) =>
      f.isDirectory() ? walk(path.join(d, f.name)) : [path.join(d, f.name)],
    );
const files = walk(root).filter((f) => f.endsWith('.html'));
let links = 0,
  assets = 0;
const errors = [];
for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  const label = path.relative(root, file);
  const fail = (m) => errors.push(`${label}: ${m}`);
  if ((html.match(/<h1(?:\s|>)/g) || []).length !== 1) fail('Expected one h1');
  for (const required of [
    '<title>',
    'name="description"',
    'rel="canonical"',
    '<main',
    'lang="en"',
    'Skip to content',
  ])
    if (!html.includes(required)) fail(`Missing ${required}`);
  if (/PLACEHOLDER|\[SAMPLE\]|10\.0000\/|example\.org/.test(html))
    fail('Demo content detected');
  if (html.includes('\uFFFD')) fail('Invalid character encoding');
  for (const img of html.matchAll(/<img\b[^>]*>/g))
    if (!/\balt="[^"]+"/.test(img[0])) fail('Image missing descriptive alt');
  for (const match of html.matchAll(/\b(href|src)="([^"]+)"/g)) {
    const [, attr, value] = match;
    if (/^(https?:|mailto:|tel:|data:)/.test(value)) continue;
    links++;
    let target = file;
    let fragment = '';
    if (value.startsWith('#')) fragment = value.slice(1);
    else {
      if (!value.startsWith(base)) {
        fail(`Path missing base: ${value}`);
        continue;
      }
      const [pathname, hash] = value.slice(base.length).split('#');
      fragment = hash || '';
      target = path.join(root, decodeURIComponent(pathname.split('?')[0]));
      if (fs.existsSync(target) && fs.statSync(target).isDirectory())
        target = path.join(target, 'index.html');
      if (!fs.existsSync(target)) {
        fail(`Missing target ${value}`);
        continue;
      }
      if (attr === 'src') assets++;
    }
    if (
      fragment &&
      target.endsWith('.html') &&
      !fs.readFileSync(target, 'utf8').includes(`id="${fragment}"`)
    )
      fail(`Missing anchor ${value}`);
  }
}
assert.ok(files.length >= 11, 'Expected all pages');
const pubs = JSON.parse(fs.readFileSync('src/content/publications.json'));
assert.equal(
  new Set(pubs.map((p) => p.doi)).size,
  pubs.length,
  'Duplicate DOI',
);
for (const name of [
  'projects',
  'members',
  'publications',
  'news',
  'gallery',
  'equipment',
]) {
  const data = JSON.parse(fs.readFileSync(`src/content/${name}.json`));
  assert.equal(
    new Set(data.map((p) => p.id)).size,
    data.length,
    `${name}: duplicate ID`,
  );
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(
  `PASS: ${files.length} HTML pages; ${links} local link/asset references; ${assets} asset references; metadata, headings, anchors, alt text, no demo content and unique records.`,
);
