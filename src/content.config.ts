import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Categories drive the filter pills on /writing. Adding a value here is all
// that's needed — the pill row is derived from whatever posts actually exist,
// so an unused category never renders an empty filter.
export const CATEGORIES = ['notes', 'research', 'writeups', 'general'] as const;
export type Category = (typeof CATEGORIES)[number];

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(CATEGORIES).default('general'),
    // Free-form chips shown after the category — event names like "HTB" or
    // "MCMC25", tooling, whatever. Not filterable by design; keeps the pill
    // row short enough to stay on one line.
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing };
