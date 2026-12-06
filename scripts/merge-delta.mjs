// Usage: node scripts/merge-delta.mjs <lang>
// Deep-merges scripts/delta/<lang>.json into src/i18n/<lang>.json.
// A key ending in "+" appends array items (skipping items whose slug already exists).
import fs from 'node:fs';
const lang = process.argv[2];
const target = `src/i18n/${lang}.json`;
const base = JSON.parse(fs.readFileSync(target, 'utf8'));
const dir = process.argv[3] || 'scripts/delta';
const delta = JSON.parse(fs.readFileSync(`${dir}/${lang}.json`, 'utf8'));
function merge(a, b) {
  for (const [k, v] of Object.entries(b)) {
    if (k.endsWith('+')) {
      const key = k.slice(0, -1);
      a[key] ??= [];
      for (const item of v) if (!a[key].some((x) => x.slug && x.slug === item.slug)) a[key].push(item);
    } else if (v && typeof v === 'object' && !Array.isArray(v)) {
      a[k] = merge(a[k] && typeof a[k] === 'object' ? a[k] : {}, v);
    } else a[k] = v;
  }
  return a;
}
fs.writeFileSync(target, JSON.stringify(merge(base, delta), null, 2) + '\n');
console.log(`merged into ${target}`);
