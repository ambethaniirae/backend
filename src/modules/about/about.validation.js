import { z } from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const createAboutSchema = z.object({
  body: z.object({ title: z.string().trim().min(1, 'Title is required') }).passthrough(),
});

export const updateAboutSchema = z.object({
  params: z.object({ id: z.string().regex(objectIdRegex, 'Invalid about ID') }),
  body: z.object({ title: z.string().trim().min(1).optional() }).passthrough(),
});

export const aboutIdParamSchema = z.object({
  params: z.object({ id: z.string().regex(objectIdRegex, 'Invalid about ID') }),
});
