import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  // One folder per project: src/content/projects/<slug>/index.md
  loader: glob({ pattern: '*/index.md', base: './src/content/projects', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      lang: z.enum(['en']).default('en'),
      status: z.enum(['placeholder', 'live']).default('live'),
      cover: image().optional(),
      screenshots: z.array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() })).default([]),
      steps: z.array(z.string()).min(1).max(3),
      // For projects meant to run on their own: how often, and when it arrives
      // (e.g. frequency: daily, schedule: "Every morning, at the time you choose").
      frequency: z.enum(['daily', 'weekly', 'monthly']).optional(),
      schedule: z.string().optional(),
      tallyId: z.string().default(''),
      // Show the "Open in Claude" button. The skill must be a single SKILL.md.
      openInClaude: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
