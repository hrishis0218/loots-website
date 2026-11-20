import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { file } from 'astro/loaders';
const source = z.url();
const projects = defineCollection({
  loader: file('src/content/projects.json'),
  schema: z.object({
    title: z.string(),
    acronym: z.string().optional(),
    pi: z.string(),
    start: z.string().nullable(),
    end: z.string().nullable(),
    funding: z.string(),
    code: z.string().nullable(),
    summary: z.string(),
    sources: z.array(source),
    website: source.optional(),
  }),
});
const members = defineCollection({
  loader: file('src/content/members.json'),
  schema: z.object({
    name: z.string(),
    group: z.enum([
      'Researchers',
      'Research associates',
      'Doctoral researchers',
      'Former members',
    ]),
    role: z.string().nullable(),
    email: z.email().nullable(),
    photo: z.string().nullable(),
    interests: z.string().nullable(),
    profile: source.nullable(),
    source: z.string(),
  }),
});
const publications = defineCollection({
  loader: file('src/content/publications.json'),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).min(1),
    year: z.number().int(),
    journal: z.string(),
    volume: z.string(),
    pages: z.string(),
    doi: z.string().regex(/^10\./),
    source: source,
    featured: z.boolean().default(false),
  }),
});
const news = defineCollection({
  loader: file('src/content/news.json'),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    summary: z.string(),
    source: source,
  }),
});
const gallery = defineCollection({
  loader: file('src/content/gallery.json'),
  schema: z.object({
    src: z.string(),
    alt: z.string(),
    caption: z.string(),
    category: z.string(),
    kind: z.enum(['image', 'video']),
    poster: z.string().optional(),
    source: z.string(),
  }),
});
export const collections = { projects, members, publications, news, gallery };
