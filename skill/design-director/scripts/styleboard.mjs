#!/usr/bin/env node
// Visual direction from pictures (rules/visual-dials.md → Style boards): the user chooses the look of
// the page from 2-3 boards, each with its pictures, palette, type and idea, not from words.
// The pictures come first (an image tool, stock, or a designed placeholder); this script lays them out.
//
//   node styleboard.mjs [.design/directions/boards.json] [--out .design/directions/boards.html]
//
// boards.json: { "boards": [ { "id": "A", "direction": "<name>", "idea": "<idea sentence>",
//   "path": "photo | drawn characters | objects | type", "palette": ["#hex", …],
//   "fonts": { "display": "…", "text": "…" }, "images": ["board-a/hero.webp", …],
//   "placeholder": "<why there are no pictures yet>" (only without images), "note": "<what it feels like>" } ],
//   "chosen": "A" (after the user picks) }
// Image paths are relative to the folder of boards.json.
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from './lib/browser.mjs';

const args = parseArgs(process.argv.slice(2));
const src = path.resolve(args._[0] || '.design/directions/boards.json');
if (!fs.existsSync(src)) {
  console.error(`No boards file at ${src} (rules/visual-dials.md → Style boards).`);
  process.exit(2);
}
const dir = path.dirname(src);
const { boards = [], chosen } = JSON.parse(fs.readFileSync(src, 'utf8'));
const problems = [];
if (boards.length < 2) problems.push(`${boards.length} board(s): make 2 or 3, one per direction`);
for (const b of boards) {
  const imgs = b.images || [];
  const missing = imgs.filter((f) => !fs.existsSync(path.join(dir, f)));
  if (missing.length) problems.push(`board ${b.id}: missing ${missing.join(', ')}`);
  if (!imgs.length && !(b.placeholder && b.placeholder.length >= 20)) problems.push(`board ${b.id}: no pictures and no "placeholder" reason`);
  if (!(b.palette || []).length) problems.push(`board ${b.id}: no palette`);
}
if (problems.length) {
  console.error(`styleboard: ${problems.join('; ')}`);
  process.exit(1);
}
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const card = (b) => {
  const imgs = b.images || [];
  const pics = imgs.length
    ? `<div class="pics">${imgs.map((f, i) => `<img src="${esc(f)}" alt="${esc(`${b.direction}: picture ${i + 1}`)}"${i ? '' : ' class="hero"'}>`).join('')}</div>`
    : `<div class="pics none"><p>${esc(b.placeholder)}</p></div>`;
  return `<article class="board${b.id === chosen ? ' chosen' : ''}" data-board="${esc(b.id)}">
  <header><b>${esc(b.id)}</b><span>${esc(b.direction)}</span>${b.id === chosen ? '<em>dipilih</em>' : ''}</header>
  ${pics}
  <p class="idea">${esc(b.idea)}</p>
  <ul class="swatches">${(b.palette || []).map((c) => `<li style="--c:${esc(c)}"><span>${esc(c)}</span></li>`).join('')}</ul>
  <p class="type" style="font-family:${esc((b.fonts || {}).display || 'inherit')}, sans-serif">${esc((b.fonts || {}).display || '')}</p>
  <p class="meta">${esc((b.fonts || {}).text || '')}${b.path ? ` · ${esc(b.path)}` : ''}</p>
  ${b.note ? `<p class="note">${esc(b.note)}</p>` : ''}
</article>`;
};
const html = `<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Papan gaya visual</title>
<style>
:root{color-scheme:light dark;--bg:light-dark(#f6f4ef,#141311);--ink:light-dark(#1b1a17,#ecebe6);--muted:light-dark(#5d5a52,#b4b0a6);--card:light-dark(#fff,#1f1d1a);--line:light-dark(#dedad0,#38352f)}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,sans-serif}
main{max-width:1400px;margin:0 auto;padding:32px 20px 64px}h1{font-size:clamp(26px,3.4vw,38px);margin:0 0 6px}
.lead{color:var(--muted);max-width:70ch;margin:0 0 24px}
.boards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr));gap:20px}
.board{background:var(--card);border:2px solid var(--line);border-radius:18px;padding:18px;display:grid;gap:12px;align-content:start}
.board.chosen{border-color:var(--ink)}
header{display:flex;align-items:baseline;gap:10px}header b{font-size:40px;line-height:1}header span{font-weight:650}header em{margin-left:auto;font-style:normal;font-size:13px;border:1.5px solid;border-radius:99px;padding:2px 10px}
.pics{display:grid;grid-template-columns:2fr 1fr;gap:8px}.pics img{width:100%;height:100%;object-fit:cover;border-radius:10px;aspect-ratio:1}
.pics img.hero{grid-row:span 2;aspect-ratio:auto}.pics.none{display:grid;place-items:center;min-height:220px;border:2px dashed var(--line);border-radius:10px;color:var(--muted);padding:16px;text-align:center}
.idea{font-size:17px;margin:0}.swatches{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px}
.swatches li{flex:1 1 60px;height:56px;border-radius:8px;background:var(--c);display:flex;align-items:flex-end;padding:4px 6px;border:1px solid var(--line)}
.swatches span{font:12px ui-monospace,monospace;background:var(--card);padding:1px 4px;border-radius:4px}
.type{font-size:30px;line-height:1.1;margin:0}.meta,.note{color:var(--muted);margin:0;font-size:14px}
</style></head><body><main>
<h1>Papan gaya visual</h1>
<p class="lead">Pilih arah tampilan dari gambar: tiap papan menunjukkan gaya gambar, warna, huruf dan idenya. Balas dengan hurufnya (misalnya "Pilih B"), atau campur ("gambar dari A, warna dari B").</p>
<div class="boards">${boards.map(card).join('\n')}</div>
</main></body></html>
`;
const out = path.resolve(args.out || path.join(dir, 'boards.html'));
fs.writeFileSync(out, html);
console.log(`style boards (${boards.length}) → ${path.relative(process.cwd(), out)}${chosen ? ` · chosen ${chosen}` : ' · show them and ask the user to pick'}`);
