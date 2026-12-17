import rss from "@astrojs/rss";
import type { APIRoute } from "astro";

import { SITE_DESCRIPTION, SITE_TITLE } from "@/consts";
import { getSortedBlogPosts } from "@/lib/blog";

export const GET: APIRoute = async ({ site }) => {
  if (!site) {
    throw new Error("`site` must be configured in astro.config");
  }

  const posts = await getSortedBlogPosts();

  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/blogs/${post.id}/`,
      categories: post.data.tags ?? [],
    })),
    // Auto-discovery + nicer rendering in browsers that support it.
    customData: "<language>en-us</language>",
  });
};
