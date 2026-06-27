import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/;

const isValidIsoDate = (value: string) => {
  if (!isoDatePattern.test(value)) {
    return false;
  }

  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
};

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.string().refine(isValidIsoDate, {
      message: 'pubDate は YYYY-MM-DD 形式の実在する日付で指定してください',
    }),
    updatedDate: z.preprocess(
      (value) => (value === '' ? undefined : value),
      z
        .string()
        .refine(isValidIsoDate, {
          message: 'updatedDate は YYYY-MM-DD 形式の実在する日付で指定してください',
        })
        .optional(),
    ),
    image: z.string().optional(),
    description: z.string().optional(),
  }),
});

export const collections = { blog };