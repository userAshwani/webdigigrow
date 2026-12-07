// Prints the /company-overview page to an A4 PDF using headless Chrome.
//
// Usage (site must be running, e.g. `npm run start` on port 3003):
//   npm run brochure
//   npm run brochure -- http://localhost:3003/company-overview
//
// Output: public/downloads/webdigigrow-company-overview.pdf
// The "Download PDF" button on the page serves this file.

import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const url = process.argv[2] || 'http://localhost:3003/company-overview/print';
const outDir = path.join(root, 'public', 'downloads');
const outFile = path.join(outDir, 'webdigigrow-company-overview.pdf');

const chromeCandidates = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser'
].filter(Boolean);

const chrome = chromeCandidates.find((p) => existsSync(p));
if (!chrome) {
  console.error('Chrome or Edge not found. Set CHROME_PATH to the browser executable.');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });

const result = spawnSync(
  chrome,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    '--virtual-time-budget=20000',
    `--print-to-pdf=${outFile}`,
    url
  ],
  { stdio: 'inherit', timeout: 240000 }
);

if (result.status !== 0 || !existsSync(outFile)) {
  console.error('PDF generation failed. Is the site running at', url, '?');
  process.exit(1);
}

// Chrome writes the computer's user name into the PDF as its Author. Replace
// it with the business name, padded to the same byte length so the PDF's
// internal byte offsets stay valid.
function scrubAuthor(file) {
  const pdf = readFileSync(file).toString('latin1');
  const fill = (len) => 'WebDigiGrow'.padEnd(len, ' ').slice(0, len);
  const cleaned = pdf
    .replace(/(<pdf:Author>)([^<]*)(<\/pdf:Author>)/g, (_, a, name, b) => a + fill(name.length) + b)
    .replace(/(\/Author\s*\()((?:[^()\\]|\\.)*)(\))/g, (_, a, name, b) => a + fill(name.length) + b);
  writeFileSync(file, Buffer.from(cleaned, 'latin1'));
}

scrubAuthor(outFile);
console.log('Brochure saved to', outFile);
