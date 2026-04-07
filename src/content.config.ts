import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/index.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    publishedAt: z.string(),
    featuredImage: z.string().optional(),
    tags: z.array(z.string()).default([]),
    pretextFont: z.string().default('18px "DM Sans"'),
    // Legacy fields for backwards compatibility
    subtitle: z.string().optional(),
    author: z.string().optional(),
    description: z.string().optional(),
  }),
});

export const collections = {
  articles,
};
