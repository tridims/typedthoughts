import { getCollection, type CollectionEntry } from "astro:content";

export const BLOG_PAGE_SIZE = 3;

/**
 * Fetch all blog posts sorted by publication date, newest first.
 *
 * @returns Sorted blog collection entries
 */
export async function getSortedBlogPosts(): Promise<CollectionEntry<"blog">[]> {
  const posts = await getCollection("blog");
  return posts.toSorted(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
}
