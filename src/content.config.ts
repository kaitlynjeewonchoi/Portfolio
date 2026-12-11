import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Each file in src/content/work is one project.
// The frontmatter (between the --- lines) feeds the card on the home page.
const work = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    cardMeta: z.string(),          // small gray line above the card title
    summary: z.string(),           // one sentence under the card title
    thumbnail: z.string().optional(), // e.g. /images/stc-thumbnail.png
    order: z.number().default(99), // lower numbers show first
    comingSoon: z.boolean().default(false), // true = card shows, but no page yet
  }),
});

export const collections = { work };
