import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// YAML turns an unquoted date (2026-05-06) into a Date object, so accept both
// forms and normalise to a plain ISO date string for the templates.
const isoDate = z.union([
    z.iso.date(),
    z.date().transform((d) => d.toISOString().slice(0, 10)),
]);

const writing = defineCollection({
    loader: glob({ base: "./src/content/writing", pattern: "*.md" }),
    schema: z.object({
          title: z.string(),
          date: isoDate,
          sources: z.array(z.object({ url: z.url(), date: isoDate })).min(1).optional(),
    }),
});

export const collections = { writing };
