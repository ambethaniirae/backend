import { z } from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const createRatesSchema = z.object({
  body: z.object({ title: z.string().trim().min(1, 'Title is required') }).passthrough(),
});

export const updateRatesSchema = z.object({
  params: z.object({ id: z.string().regex(objectIdRegex, 'Invalid rates ID') }),
  body: z.object({ title: z.string().trim().min(1).optional() }).passthrough(),
});

export const ratesIdParamSchema = z.object({
  params: z.object({ id: z.string().regex(objectIdRegex, 'Invalid rates ID') }),
});
