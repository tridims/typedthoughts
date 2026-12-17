const FALLBACK_TAG_SLUG = "tag";

export interface TagCount {
  slug: string;
  label: string;
  count: number;
}

export interface TaggedPost {
  data: {
    tags?: readonly string[] | undefined;
  };
}

/**
 * Convert a tag label to a deterministic, URL-path-safe slug.
 *
 * Normalizes Unicode, strips diacritics, lowercases, and collapses runs of
 * non-letter/non-number characters into a single hyphen.
 *
 * @param tag Raw tag label
 * @returns A safe slug, e.g. `Apache Airflow` -> `apache-airflow`
 */
export function slugifyTag(tag: string): string {
  const slug = tag
    .normalize("NFKD")
    .replace(/\p{M}+/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");

  return slug || FALLBACK_TAG_SLUG;
}

/**
 * Build the canonical URL path for a tag page.
 *
 * @param tag Raw tag label
 * @returns The tag page path, e.g. `/tags/apache-airflow/`
 */
export function getTagUrl(tag: string): string {
  return `/tags/${slugifyTag(tag)}/`;
}

/**
 * Collect unique tags from posts with their canonical first-seen label and count.
 *
 * @param posts Posts with a `data.tags` array
 * @returns Tag entries in first-seen order
 */
export function collectTags(posts: readonly TaggedPost[]): TagCount[] {
  const tagMap = new Map<string, TagCount>();

  for (const post of posts) {
    for (const tag of post.data.tags ?? []) {
      if (!tag) {
        continue;
      }
      const slug = slugifyTag(tag);
      const existing = tagMap.get(slug);
      if (existing) {
        existing.count++;
      } else {
        tagMap.set(slug, { slug, label: tag, count: 1 });
      }
    }
  }

  return [...tagMap.values()];
}

/**
 * Check whether a post's tags match a given tag slug.
 *
 * @param tags Raw tag labels from a post
 * @param slug Target tag slug
 * @returns Whether any tag slugifies to `slug`
 */
export function hasTagSlug(
  tags: readonly string[] | undefined,
  slug: string
): boolean {
  return (tags ?? []).some((tag) => Boolean(tag) && slugifyTag(tag) === slug);
}
