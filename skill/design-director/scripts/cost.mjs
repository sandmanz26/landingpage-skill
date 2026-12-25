#!/usr/bin/env node
// cost.mjs: what a run cost, read from the Claude Code transcripts (the main session and every
// subagent), so the deliver report logs a measured number instead of an estimate (SKILL.md → Effort).
//
//   node cost.mjs [--session <file.jsonl>] [--since <ISO time>|run] [--until <ISO time>]
//                 [--price-in 4] [--price-out 20] [--out .design/cost.json]
//
// --session: the main transcript; default the newest *.jsonl in ~/.claude/projects/<this folder>/.
//   Subagents are read from <session>/subagents/agent-*.jsonl (their .meta.json names them).
// --since run (default when .design/progress.json exists): from the run's init time.
// Prices are US dollars per million tokens, assumed list prices: check your own. Cache reads cost
// 0.1x input, cache writes 1.25x (5 minutes) or 2x (1 hour).
//
// Per agent it reports: calls; base (the context of its first call: system prompt and tools, paid
// before it reads anything); peak (its largest context: the measure earlier notes called "tokens");
// output; and the dollars. Usage lines repeat per content block, so each message id counts once.
// Where no transcript exists (claude.ai, another tool), say "not measured" in the deliver report.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const argv = process.argv.slice(2);
const args = {};
for (let i = 0; i < argv.length; i++) {
  if (argv[i].startsWith('--')) {
    const k = argv[i].slice(2);
    args[k] = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
  }
}
const fail = (m) => { console.error(m); process.exit(1); };

function findSession() {
  if (args.session) return args.session;
  const dir = path.join(os.homedir(), '.claude', 'projects', process.cwd().replace(/[^a-zA-Z0-9]/g, '-'));
  if (!fs.existsSync(dir)) return null;
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.jsonl')).map((f) => path.join(dir, f));
  return files.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0] || null;
}

function since() {
  const s = args.since;
  const pj = path.join(process.cwd(), '.design', 'progress.json');
  if ((s === 'run' || s === undefined) && fs.existsSync(pj)) {
    const c = JSON.parse(fs.readFileSync(pj, 'utf8')).created;
    if (c) return Date.parse(c);
  }
  if (s === 'run') fail('--since run needs .design/progress.json with its "created" time.');
  return s ? Date.parse(s) : -Infinity;
}

export function readUsage(file, from = -Infinity, to = Infinity) {
  const byId = new Map();
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    let d;
    try { d = JSON.parse(line); } catch { continue; }
    const m = d.message;
    if (!m || typeof m !== 'object' || !m.usage) continue;
    const t = Date.parse(d.timestamp);
    if (!(t >= from && t <= to)) continue;
    byId.set(m.id || `${t}-${byId.size}`, { t, model: m.model, u: m.usage });
  }
  return [...byId.values()].sort((a, b) => a.t - b.t);
}

export function summarise(calls, priceIn = 4, priceOut = 20) {
  const s = { calls: calls.length, base: 0, peak: 0, output: 0, input: 0, cacheRead: 0, cacheWrite5m: 0, cacheWrite1h: 0, dollars: 0, models: [] };
  calls.forEach((c, i) => {
    const u = c.u;
    const w = u.cache_creation_input_tokens || 0;
    const w1h = (u.cache_creation && u.cache_creation.ephemeral_1h_input_tokens) || 0;
    const ctx = (u.input_tokens || 0) + w + (u.cache_read_input_tokens || 0);
    if (i === 0) s.base = ctx;
    s.peak = Math.max(s.peak, ctx + (u.output_tokens || 0));
    s.output += u.output_tokens || 0;
    s.input += u.input_tokens || 0;
    s.cacheRead += u.cache_read_input_tokens || 0;
    s.cacheWrite1h += w1h;
    s.cacheWrite5m += w - w1h;
    if (c.model && !s.models.includes(c.model)) s.models.push(c.model);
  });
  s.dollars = (s.input * priceIn + s.cacheRead * priceIn * 0.1 + s.cacheWrite5m * priceIn * 1.25 + s.cacheWrite1h * priceIn * 2 + s.output * priceOut) / 1e6;
  return s;
}

const isMain = process.argv[1] && process.argv[1].endsWith('cost.mjs');
if (isMain) {
  const session = findSession();
  if (!session || !fs.existsSync(session)) fail('No transcript found: pass --session <file.jsonl>, or write "Cost: not measured (no transcript)" in the deliver report.');
  const from = since();
  const to = args.until ? Date.parse(args.until) : Infinity;
  const pin = Number(args['price-in'] || 4);
  const pout = Number(args['price-out'] || 20);
  const agents = [{ name: 'main session', ...summarise(readUsage(session, from, to), pin, pout) }];
  const sub = path.join(session.replace(/\.jsonl$/, ''), 'subagents');
  if (fs.existsSync(sub)) {
    for (const f of fs.readdirSync(sub).filter((x) => /^agent-.*\.jsonl$/.test(x)).sort()) {
      const calls = readUsage(path.join(sub, f), from, to);
      if (!calls.length) continue;
      let name = f.replace(/\.jsonl$/, '');
      const meta = path.join(sub, f.replace(/\.jsonl$/, '.meta.json'));
      try { name = JSON.parse(fs.readFileSync(meta, 'utf8')).description || name; } catch {}
      agents.push({ name, ...summarise(calls, pin, pout) });
    }
  }
  const total = {
    agents: agents.length,
    subagents: agents.length - 1,
    peakSum: agents.reduce((a, x) => a + x.peak, 0),
    baseSum: agents.reduce((a, x) => a + x.base, 0),
    output: agents.reduce((a, x) => a + x.output, 0),
    dollars: Number(agents.reduce((a, x) => a + x.dollars, 0).toFixed(2)),
  };
  const k = (n) => `${Math.round(n / 1000)}k`;
  console.log(`Cost since ${from === -Infinity ? 'the start of the transcript' : new Date(from).toISOString()} (prices assumed: $${pin}/$${pout} per M in/out)`);
  for (const a of agents) console.log(`  ${a.name.slice(0, 48).padEnd(48)} ${String(a.calls).padStart(4)} calls · base ${k(a.base)} · peak ${k(a.peak)} · out ${k(a.output)} · $${a.dollars.toFixed(2)}`);
  console.log(`Total: ${total.subagents} subagent(s); tokens (sum of each agent's peak context) ${k(total.peakSum)}, of which base ${k(total.baseSum)}; output ${k(total.output)}; about $${total.dollars}`);
  if (args.out) {
    fs.mkdirSync(path.dirname(args.out), { recursive: true });
    fs.writeFileSync(args.out, JSON.stringify({ session: path.basename(session), since: from === -Infinity ? null : new Date(from).toISOString(), prices: { in: pin, out: pout }, agents, total }, null, 2));
  }
}
