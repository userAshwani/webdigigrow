// Prints the /company-overview page to an A4 PDF using headless Chrome.
//
// Usage (site must be running, e.g. `npm run start` on port 3003):
//   npm run brochure
//   npm run brochure -- http://localhost:3003/company-overview
//
// Output: public/downloads/webdigigrow-company-overview.pdf
// The "Download PDF" button on the page serves this file.

import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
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

console.log('Brochure saved to', outFile);
