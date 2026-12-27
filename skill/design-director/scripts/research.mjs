#!/usr/bin/env node
// Renders the research report for the user: .design/research.md → .design/research.html.
// progress.mjs done research runs the same renderer; use this to render again after an edit.
//
//   node research.mjs [.design/research.md] [--out .design/research.html]
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from './lib/browser.mjs';
import { renderReport } from './lib/report.mjs';

const args = parseArgs(process.argv.slice(2));
const src = path.resolve(args._[0] || '.design/research.md');
if (!fs.existsSync(src)) {
  console.error(`No research report at ${src}: write it first (research/method.md).`);
  process.exit(2);
}
const out = path.resolve(args.out || path.join(path.dirname(src), 'research.html'));
fs.writeFileSync(out, renderReport(fs.readFileSync(src, 'utf8'), { lang: args.lang || 'id' }));
console.log(`research report for the user → ${path.relative(process.cwd(), out)}`);
