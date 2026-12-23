// Label helpers shared by library.mjs (search) and shadow.mjs (the juror's anchors): library/labels.md.
import fs from 'node:fs';

// Labels (library/labels.md): description values without their evidence, and the measured facts.
export function readLabels(p) {
  try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return null; }
}
export function compactLabels(l) {
  if (!l) return null;
  const out = {};
  for (const [k, v] of Object.entries(l.description || {})) out[k] = v && typeof v === 'object' && !Array.isArray(v) && 'value' in v ? v.value : v;
  // Seen: at least two described labels besides sector (a site read only as a gate, a security check
  // or a browser error carries a sector and a note, and is not searched by default).
  out.seen = Object.keys(l.description || {}).filter((k) => !['sector', 'note', 'business'].includes(k)).length >= 2;
  const f = l.facts || {};
  if (f.entrance) out.entrance = f.entrance;
  if (f.length) out.length = f.length;
  if (f.speed) out.weight = f.speed.weight;
  if (f.speed && f.speed.lcpS != null) out.lcpS = f.speed.lcpS;
  if (f.motion) for (const k of ['webgl', 'pinned', 'sideways', 'parallax']) out[k] = !!f.motion[k];
  if (f.gallery) out.gallery = { award: f.gallery.award, category: f.gallery.category, judges: f.gallery.judges };
  return Object.keys(out).length ? out : null;
}
// "layout=composed,avoid=loader" → does the entry carry each? Lists match when they include the value.
export function labelMatches(labels, spec) {
  if (!spec) return true;
  return String(spec).split(',').filter(Boolean).every((kv) => {
    const [k, v] = kv.split('=');
    const have = labels ? labels[k] : undefined;
    if (have === undefined) return false;
    if (Array.isArray(have)) return have.map(String).includes(v);
    return String(have) === v;
  });
}


// Similarity of two references by their labels (Jaccard on key=value tokens), 0..1.
export function labelTokens(l) {
  if (!l) return new Set();
  const keys = ['sector', 'pageType', 'layout', 'typeExpression', 'typeStyle', 'colour', 'colourEnergy', 'imagery', 'pictureTreatment', 'compositions', 'entrance', 'weight', 'pinned', 'sideways'];
  const t = new Set();
  for (const k of keys) for (const v of [].concat(l[k] ?? [])) t.add(`${k}=${v}`);
  return t;
}
export function similarity(a, b) {
  const x = labelTokens(a);
  const y = labelTokens(b);
  if (!x.size || !y.size) return 0;
  let n = 0;
  for (const v of x) if (y.has(v)) n++;
  return n / (x.size + y.size - n);
}
