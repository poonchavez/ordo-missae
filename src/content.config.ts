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

const novusOrdoItalian = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/novusordo-ita",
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

const novusOrdoChinese = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/novusordo-chi",
  }),
  schema: bookSchema,
});

const ambrosian = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/ambrosian",
  }),
  schema: bookSchema,
});

const lyonese = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/lyonese",
  }),
  schema: bookSchema,
});

const sarum = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/sarum",
  }),
  schema: bookSchema,
});

export const collections = {
  "novusordo-eng": novusOrdoEnglish,
  "novusordo-lat": novusOrdoLatin,
  "novusordo-ita": novusOrdoItalian,
  "novusordo-chi": novusOrdoChinese,
  tridentine,
  "anglican-ordinariate-use": anglicanOrdinariateUse,
  ambrosian,
  lyonese,
  sarum,
};
