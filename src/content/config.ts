import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Если дата не указана или не распознаётся, статья всё равно собирается, а в карточке будет «Без даты»
    pubDate: z.preprocess((value) => {
      if (value === undefined || value === null || value === '') return undefined;
      const date = new Date(value as string | number | Date);
      return Number.isNaN(date.valueOf()) ? undefined : date;
    }, z.date().optional()),
    author: z.string(),
    tags: z.array(z.string()),
    image: z.string().optional(),
    cover: z.string().optional(),
  }),
});

export const collections = { blog };
