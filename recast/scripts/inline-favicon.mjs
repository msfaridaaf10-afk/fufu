// Single-file build: put the favicon inside index.html so the page needs no other files.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
const dir = process.argv[2] ?? 'dist-single';
const svg = readFileSync('public/favicon.svg');
const html = readFileSync(`${dir}/index.html`, 'utf8')
  .replace('href="favicon.svg"', `href="data:image/svg+xml;base64,${svg.toString('base64')}"`);
writeFileSync(`${dir}/index.html`, html);
for (const f of ['favicon.svg', '_redirects']) rmSync(`${dir}/${f}`, { force: true });
