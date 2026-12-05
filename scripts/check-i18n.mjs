// Verifies every locale JSON has exactly the same structure as en.json,
// and that untranslatable fields (slug, icon, key, {year}) are unchanged.
import fs from 'node:fs';
const dir = new URL('../src/i18n/', import.meta.url);
const en = JSON.parse(fs.readFileSync(new URL('en.json', dir)));
const keep = new Set(['slug', 'icon', 'key']);
const files = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(dir).filter(f => f.endsWith('.json') && f !== 'en.json');
let bad = 0;
function walk(a, b, p, f) {
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) { console.log(`${f}: ${p} array length ${a.length} vs ${b?.length}`); bad++; return; }
    a.forEach((v, i) => walk(v, b[i], `${p}[${i}]`, f)); return;
  }
  if (a && typeof a === 'object') {
    if (!b || typeof b !== 'object') { console.log(`${f}: ${p} not object`); bad++; return; }
    for (const k of Object.keys(a)) { if (!(k in b)) { console.log(`${f}: missing ${p}.${k}`); bad++; } else walk(a[k], b[k], `${p}.${k}`, f); }
    for (const k of Object.keys(b)) if (!(k in a)) { console.log(`${f}: extra ${p}.${k}`); bad++; }
    return;
  }
  if (typeof b !== 'string' || !b.trim()) { console.log(`${f}: ${p} empty/not string`); bad++; return; }
  const last = p.split('.').pop();
  if (keep.has(last) && a !== b) { console.log(`${f}: ${p} must stay "${a}"`); bad++; }
  if (a.includes('{year}') && !b.includes('{year}')) { console.log(`${f}: ${p} lost {year}`); bad++; }
}
for (const f of files) {
  const name = f.split('/').pop();
  let j; try { j = JSON.parse(fs.readFileSync(new URL(name, dir))); } catch (e) { console.log(`${name}: invalid JSON ${e.message}`); bad++; continue; }
  walk(en, j, '', name);
  if (!bad) console.log(`${name}: OK`);
}
process.exit(bad ? 1 : 0);
