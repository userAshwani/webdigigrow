// Blog posts live in content/blog/<slug>.md (see lib/blog-source.mjs for the
// format). They are read once when the site is built. To add a post, add a
// Markdown file there and run `npm run blog-covers -- <slug>` for its image.
import { readBlogPosts } from "@/lib/blog-source.mjs";

export const blogPosts = readBlogPosts();

export const blogPostList = blogPosts;

export function getBlogPost(slug) {
  return blogPosts.find((post) => post.slug === slug) || null;
}
