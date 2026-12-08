// Reads the blog posts in content/blog/*.md. Used by data/blogPosts.js (the
// website, at build time) and by scripts/generate-blog-covers.mjs.
//
// File format: a front-matter block of `key: value` lines between `---`
// lines, then the article in a small Markdown subset:
//
//   ## Heading             ### Subheading
//   - bullet item          1. numbered item
//   > Tip: a highlighted note
//   Paragraph text with [a link](/website-development) and **bold** words.
//
// A section headed exactly "## Frequently asked questions" is turned into the
// post's FAQ: each "### Question" is followed by its answer paragraph(s).

import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const FAQ_HEADING = "frequently asked questions";

function parseFrontMatter(raw, file) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error(`${file}: missing front matter`);
  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim()) continue;
    const i = line.indexOf(":");
    if (i < 0) throw new Error(`${file}: bad front-matter line "${line}"`);
    meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { meta, body: match[2] };
}

function parseBody(body) {
  const blocks = [];
  const faqs = [];
  let inFaq = false;
  let para = [];

  const flush = () => {
    if (!para.length) return;
    const text = para.join(" ");
    para = [];
    if (inFaq) {
      const last = faqs[faqs.length - 1];
      if (!last) throw new Error(`FAQ answer without a question: "${text.slice(0, 40)}"`);
      last[1] = last[1] ? `${last[1]} ${text}` : text;
    } else {
      blocks.push({ type: "p", text });
    }
  };

  for (const rawLine of body.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) {
      flush();
      continue;
    }
    let m;
    if ((m = line.match(/^## (.+)$/))) {
      flush();
      inFaq = m[1].trim().toLowerCase() === FAQ_HEADING;
      if (!inFaq) blocks.push({ type: "h2", text: m[1].trim() });
    } else if ((m = line.match(/^### (.+)$/))) {
      flush();
      if (inFaq) faqs.push([m[1].trim(), ""]);
      else blocks.push({ type: "h3", text: m[1].trim() });
    } else if ((m = line.match(/^- (.+)$/)) || (m = line.match(/^\d+\. (.+)$/))) {
      flush();
      const type = line.startsWith("-") ? "ul" : "ol";
      const prev = blocks[blocks.length - 1];
      if (prev && prev.type === type && prev.open) prev.items.push(m[1].trim());
      else blocks.push({ type, items: [m[1].trim()], open: true });
      continue;
    } else if ((m = line.match(/^> (.+)$/))) {
      flush();
      blocks.push({ type: "tip", text: m[1].replace(/^Tip:\s*/i, "").trim() });
    } else {
      para.push(line);
    }
    // Any non-list line closes an open list.
    for (const b of blocks) delete b.open;
  }
  flush();
  for (const b of blocks) delete b.open;
  return { blocks, faqs };
}

// Turns inline Markdown into plain text (for word counts, schema and covers).
export function plainText(text) {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");
}

export function wordCount(post) {
  const parts = post.content.map((b) => (b.items ? b.items.join(" ") : b.text));
  for (const [q, a] of post.faqs) parts.push(q, a);
  return plainText(parts.join(" ")).split(/\s+/).filter(Boolean).length;
}

const REQUIRED = ["title", "shortTitle", "category", "tag", "date", "excerpt", "metaTitle", "metaDescription"];

export function readBlogPosts(root = process.cwd()) {
  const dir = path.join(root, "content", "blog");
  const posts = readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const { meta, body } = parseFrontMatter(readFileSync(path.join(dir, file), "utf8"), file);
      for (const key of REQUIRED) if (!meta[key]) throw new Error(`${file}: missing "${key}"`);
      const slug = file.replace(/\.md$/, "");
      const { blocks, faqs } = parseBody(body);
      const date = new Date(meta.date);
      return {
        slug,
        title: meta.title,
        shortTitle: meta.shortTitle,
        category: meta.category,
        tag: meta.tag,
        date: meta.date,
        dateShort: meta.date.split(" ").slice(0, 2).join(" "),
        updated: meta.updated || null,
        image: meta.image || `/assets/img/blog/${slug}.png`,
        imageAlt: meta.imageAlt || meta.title,
        excerpt: meta.excerpt,
        metaTitle: meta.metaTitle,
        metaDescription: meta.metaDescription,
        service: meta.service || null,
        sortKey: date.getTime(),
        content: blocks,
        faqs
      };
    });
  // Newest first.
  return posts.sort((a, b) => b.sortKey - a.sortKey);
}
