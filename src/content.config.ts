import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const area = z.enum(['mir', 'dmi', 'brain']);

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.number(),
    tools: z.string().optional(),
    area: area.optional(),
    thumbnail: z.string().optional(), // path under /public, e.g. /images/synth.jpg
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    order: z.number().default(0), // higher shows first
    draft: z.boolean().default(false),
  }),
});

const reading = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reading' }),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    year: z.number(),
    venue: z.string().optional(),
    link: z.string().url().optional(),
    area,
    takeaway: z.string(), // one sentence shown in lists
    read: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    topic: z.enum(['jazz', 'overwatch', 'research', 'other']),
    updated: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, reading, notes };
