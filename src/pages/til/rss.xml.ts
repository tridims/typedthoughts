import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

import { SITE_TITLE } from "@/consts";

export const GET: APIRoute = async ({ site }) => {
  if (!site) {
    throw new Error("`site` must be configured in astro.config");
  }

  const entries = (await getCollection("til")).toSorted(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  return rss({
    title: `${SITE_TITLE} — TIL`,
    description: "Short, atomic notes on things I learned recently.",
    site,
    items: entries.map((entry) => ({
      title: entry.data.title,
      pubDate: entry.data.pubDate,
      description: entry.data.description ?? entry.data.title,
      link: `/til/${entry.id}/`,
      categories: entry.data.tags ?? [],
    })),
    customData: "<language>en-us</language>",
  });
};
