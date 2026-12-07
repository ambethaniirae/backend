import { z } from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const createPrivateDelightsProfileSchema = z.object({
  body: z.object({ title: z.string().trim().min(1, 'Title is required') }).passthrough(),
});

export const updatePrivateDelightsProfileSchema = z.object({
  params: z.object({ id: z.string().regex(objectIdRegex, 'Invalid private delights profile ID') }),
  body: z.object({ title: z.string().trim().min(1).optional() }).passthrough(),
});

export const privateDelightsProfileIdParamSchema = z.object({
  params: z.object({ id: z.string().regex(objectIdRegex, 'Invalid private delights profile ID') }),
});
