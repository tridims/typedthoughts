import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const blog = defineCollection({
  // Load Markdown and MDX files in the `src/content/blog/` directory.
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  // Type-check frontmatter using a schema
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.string(),
        shorts: z.string(),
        author: z.string().optional(),
        // Transform string to Date object
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        // Legacy alias used by older posts; normalized into `updatedDate` below.
        updateDate: z.coerce.date().optional(),
        categories: z.array(z.string()).optional(),
        heroImage: z
          .object({
            image: image(),
            alt: z.string().optional(),
            source: z.string().optional(),
            owner: z.string().optional(),
          })
          .optional(),
        externalPost: z.string().optional(),
        tags: z.array(z.string()).optional(),
      })
      .transform(({ updateDate, updatedDate, ...data }) => ({
        ...data,
        updatedDate: updatedDate ?? updateDate,
      })),
});

const til = defineCollection({
  // Load Markdown and MDX files in the `src/content/til/` directory.
  loader: glob({ base: "./src/content/til", pattern: "**/*.{md,mdx}" }),
  // Today-I-Learned notes are short and atomic, so the schema is lighter.
  schema: () =>
    z.object({
      title: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      description: z.string().optional(),
      tags: z.array(z.string()).optional(),
    }),
});

export const collections = { blog, til };
