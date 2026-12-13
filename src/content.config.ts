import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const writing = defineCollection({
    loader: glob({ base: "./src/content/writing", pattern: "*.md" }),
    schema: z.object({
          title: z.string(),
          date: z.iso.date(),
          sources: z.array(z.object({ url: z.url(), date: z.iso.date() })).min(1),
    }),
});

export const collections = { writing };
