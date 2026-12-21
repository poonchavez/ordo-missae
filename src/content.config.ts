import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const bookSchema = z.object({
  title: z.string(),
  description: z.string(),
  language: z.string(),
  riteLabel: z.string(),
  edition: z.string(),
});

const novusOrdoEnglish = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/novusordo-eng",
  }),
  schema: bookSchema,
});

const novusOrdoLatin = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/novusordo-lat",
  }),
  schema: bookSchema,
});

const tridentine = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/tridentine",
  }),
  schema: bookSchema,
});

const anglicanOrdinariateUse = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/anglican-ordinariate-use",
  }),
  schema: bookSchema,
});

export const collections = {
  "novusordo-eng": novusOrdoEnglish,
  "novusordo-lat": novusOrdoLatin,
  tridentine,
  "anglican-ordinariate-use": anglicanOrdinariateUse,
};
