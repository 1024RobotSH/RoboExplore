import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const categoryId = z.enum([
  'robotics',
  'control-theory',
  'reinforcement-learning',
  'embodied-ai',
  'simulation',
]);

export const collections = {
  blog: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      category: categoryId,
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      featured: z.boolean().default(false),
      example: z.boolean().default(false),
      readingTime: z.string().optional(),
    }),
  }),
  knowledge: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/knowledge' }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      category: categoryId,
      tags: z.array(z.string()).default([]),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      order: z.number().optional(),
      draft: z.boolean().default(false),
      featured: z.boolean().default(false),
      example: z.boolean().default(false),
      readingTime: z.string().optional(),
    }),
  }),
};
