// Renders a .design markdown report (research.md) into one readable HTML page for the user:
// headings, paragraphs, lists, tables, bold, code and links. No dependencies; nothing remote.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s) => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>');
const cells = (line) => line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
const isRule = (line) => /^\s*\|?\s*:?-{3,}/.test(line);

export function renderReport(md, { lang = 'id' } = {}) {
  const lines = md.replace(/\r/g, '').split('\n');
  const out = [];
  let title = 'Report';
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;
    const h = line.match(/^(#{1,3})\s+(.*)$/);
    if (h) {
      if (h[1] === '#') title = h[2];
      out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`);
      continue;
    }
    if (/^\s*\|/.test(line)) {
      const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(lines[i++]);
      i--;
      const body = rows.filter((r) => !isRule(r)).map(cells);
      const [head, ...rest] = body;
      out.push(`<div class="scroll"><table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${rest.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*[-*]\s+/, ''));
      i--;
      out.push(`<ul>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</ul>`);
      continue;
    }
    if (/^```/.test(line)) {
      const code = [];
      for (i++; i < lines.length && !/^```/.test(lines[i]); i++) code.push(lines[i]);
      out.push(`<pre>${esc(code.join('\n'))}</pre>`);
      continue;
    }
    out.push(`<p>${inline(line)}</p>`);
  }
  return `<!DOCTYPE html>
<html lang="${esc(lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<style>
:root{color-scheme:light dark;--bg:light-dark(#fbfaf7,#141311);--ink:light-dark(#1b1a17,#ecebe6);--muted:light-dark(#5d5a52,#b4b0a6);--line:light-dark(#dedad0,#38352f);--head:light-dark(#f1eee6,#211f1b);--accent:light-dark(#9c2b16,#ff8a70)}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif;overflow-x:clip}
main{max-width:1100px;margin:0 auto;padding:40px 20px 80px}
h1{font-size:clamp(28px,4vw,42px);line-height:1.1;margin:0 0 8px}
h2{font-size:24px;margin:40px 0 12px;padding-top:16px;border-top:2px solid var(--ink)}
h3{font-size:18px;margin:24px 0 8px}
p,li{max-width:75ch}
ul{padding-left:1.2em}
li{margin:6px 0}
.scroll{overflow-x:auto;margin:12px 0}
table{border-collapse:collapse;width:100%;font-size:15px}
th,td{border-bottom:1px solid var(--line);padding:8px 10px;text-align:left;vertical-align:top}
th{background:var(--head);font-weight:650}
code,pre{font:14px/1.5 ui-monospace,Menlo,monospace}
pre{background:var(--head);padding:12px;overflow-x:auto}
a{color:var(--accent)}
@media print{body{background:#fff;color:#000}h2{break-after:avoid}}
</style>
</head>
<body>
<main>
${out.join('\n')}
</main>
</body>
</html>
`;
}
