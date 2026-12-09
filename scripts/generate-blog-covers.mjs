// Generates the 1200x630 cover for every blog post (also its social sharing
// image): an illustrated scene of the website, app, dashboard or tool the
// article is about, drawn in code. Nothing is downloaded. Each post's scene
// is set in scripts/blog-art/covers.mjs.
//
// Usage:  npm run blog-covers            (all posts)
//         npm run blog-covers -- <slug>  (one or more posts)
// Output: public/assets/img/blog/<slug>.jpg

import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { CHROME, page } from './art-kit/base.mjs';
import { covers } from './blog-art/covers.mjs';
import { KIT_CSS } from './blog-art/kit.mjs';
import { COVER_CSS } from './blog-art/layouts.mjs';
import { CSS } from './blog-art/screens.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Same reader the website uses: posts come from content/blog/*.md.
const { readBlogPosts } = await import(pathToFileURL(path.join(root, 'lib', 'blog-source.mjs')).href);
const blogPosts = readBlogPosts(root);
const outDir = path.join(root, 'public', 'assets', 'img', 'blog');
// Font Awesome is only used to draw the covers, so it lives outside public/.
const faCss = pathToFileURL(path.join(root, 'scripts', 'cover-assets', 'css', 'font-awesome-all.css')).href;

if (!CHROME) throw new Error('Chrome or Edge not found. Set CHROME_PATH.');

const only = process.argv.slice(2);
const missing = blogPosts.filter((p) => !covers[p.slug]).map((p) => p.slug);
if (missing.length && !only.length) throw new Error(`No cover scene for: ${missing.join(', ')}`);

mkdirSync(outDir, { recursive: true });
const work = mkdtempSync(path.join(tmpdir(), 'covers-'));
const posts = only.length ? blogPosts.filter((p) => only.includes(p.slug)) : blogPosts;

for (const post of posts) {
  const htmlPath = path.join(work, `${post.slug}.html`);
  const pngPath = path.join(work, `${post.slug}.png`);
  writeFileSync(htmlPath, page({ w: 1200, h: 630, css: CSS + KIT_CSS + COVER_CSS, html: covers[post.slug](), faCss }));
  spawnSync(CHROME, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
    '--window-size=1200,630', '--force-device-scale-factor=1',
    '--virtual-time-budget=8000', `--screenshot=${pngPath}`,
    pathToFileURL(htmlPath).href
  ], { stdio: 'ignore', timeout: 60000 });
  if (!existsSync(pngPath)) {
    console.log('FAIL', post.slug);
    continue;
  }
  await sharp(pngPath).jpeg({ quality: 84, mozjpeg: true }).toFile(path.join(outDir, `${post.slug}.jpg`));
  console.log('ok  ', post.slug);
}
