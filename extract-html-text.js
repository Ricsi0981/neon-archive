const fs = require('fs');
const path = require('path');
function walk(dir) {
  let res = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === '.git') continue;
      res = res.concat(walk(p));
    } else if (entry.isFile() && p.endsWith('.html')) {
      res.push(p);
    }
  }
  return res;
}

function extractVisibleText(html) {
  let txt = html.replace(/<script[\s\S]*?<\/script>/gi, ' ')
                .replace(/<style[\s\S]*?<\/style>/gi, ' ')
                .replace(/<head[\s\S]*?<\/head>/gi, ' ')
                .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ');
  txt = txt.replace(/<[^>]+>/g, ' ');
  txt = txt.replace(/\s+/g, ' ').trim();
  return txt;
}

const files = walk(process.cwd()).sort();
for (const file of files) {
  const data = fs.readFileSync(file, 'utf8');
  const text = extractVisibleText(data);
  const lines = text.split(/(?<=[\.\?!])\s+/).map(l => l.trim()).filter(Boolean);
  console.log('--- ' + path.relative(process.cwd(), file) + ' ---');
  lines.forEach(line => console.log(line));
}
