#!/usr/bin/env node
// Page speed in the lab (rules/objective.md → Speed): one load on an emulated phone on slow 4G,
// bytes by type, LCP, blocking time, pictures, fonts and blocking scripts. inspect.mjs runs the
// same check on every page; use this on its own for a reference or a quick look while building.
//
//   node speed.mjs <url | index.html | folder> [--spec .design/spec.md] [--out speed.json] [--quiet]
//
// The budget comes from the spec's "## Council" Engineering line, else the starting budget of
// rubric/council.md. Exit code 1 when anything FAILs.
import fs from 'node:fs';
import path from 'node:path';
import { launch, resolveTarget, parseArgs } from './lib/browser.mjs';
import { measureSpeed, speedFindings, speedLine, parseBudget, DEFAULT_BUDGET } from './lib/speed.mjs';

const args = parseArgs(process.argv.slice(2));
const target = args._[0];
if (!target) {
  console.error('Usage: node speed.mjs <url | index.html | folder> [--spec .design/spec.md] [--out speed.json] [--quiet]');
  process.exit(2);
}
const specPath = path.resolve(args.spec || '.design/spec.md');
const budget = (fs.existsSync(specPath) && parseBudget(fs.readFileSync(specPath, 'utf8'))) || DEFAULT_BUDGET;
const { url, close } = await resolveTarget(target);
const browser = await launch();
const s = await measureSpeed(browser, url, { budget });
await browser.close();
await close();
const findings = speedFindings(s);
const report = { target, url, time: new Date().toISOString(), ...s, findings };
if (args.out) {
  fs.mkdirSync(path.dirname(path.resolve(args.out)), { recursive: true });
  fs.writeFileSync(path.resolve(args.out), JSON.stringify(report, null, 2));
}
if (!args.quiet) {
  console.log(speedLine(s));
  if (s.lcpElement) console.log(`LCP element: ${s.lcpElement.tag} ${s.lcpElement.url || `"${s.lcpElement.text}"`}`);
  for (const f of findings) {
    console.log(`${f.severity.padEnd(4)} ${f.rule}: ${f.message}`);
    if (f.sample) for (const x of [].concat(f.sample).slice(0, 3)) console.log(`       · ${x}`);
  }
  console.log('Lab estimate on this machine (not field data from real visitors).');
}
process.exit(findings.some((f) => f.severity === 'FAIL') ? 1 : 0);
