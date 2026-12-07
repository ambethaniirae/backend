import { z } from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const createDepositPolicySchema = z.object({
  body: z.object({ title: z.string().trim().min(1, 'Title is required') }).passthrough(),
});

export const updateDepositPolicySchema = z.object({
  params: z.object({ id: z.string().regex(objectIdRegex, 'Invalid deposit policy ID') }),
  body: z.object({ title: z.string().trim().min(1).optional() }).passthrough(),
});

export const depositPolicyIdParamSchema = z.object({
  params: z.object({ id: z.string().regex(objectIdRegex, 'Invalid deposit policy ID') }),
});
