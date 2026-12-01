import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One file per piece of work. `paths` decides which audience page shows it.
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['case', 'tool']),
    order: z.number(),
    fact: z.string(),
    summary: z.string(),
    role: z.string().optional(),
    images: z.array(z.object({ src: z.string(), alt: z.string(), w: z.number(), h: z.number() })),
    paths: z.array(z.enum(['teams', 'media', 'business'])),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    status: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { work };
