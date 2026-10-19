// All blog content lives in blogPosts.json. This file only loads that JSON
// and provides small helpers. To add, edit or remove a post, edit the JSON
// file directly — nothing else needs to change.
import blogPostsData from './blogPosts.json';

export const blogPosts = blogPostsData;

export const blogPostList = blogPosts;

export function getBlogPost(slug) {
  return blogPosts.find((post) => post.slug === slug) || null;
}
