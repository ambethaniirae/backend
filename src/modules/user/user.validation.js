import { z } from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const createUserSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2, 'Name must be at least 2 characters'),
    email: z.string().trim().email('Valid email is required'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    role: z.enum(['admin', 'user']).optional().default('user'),
    isBlock: z.boolean().optional().default(false),
  }),
});

export const updateUserSchema = z.object({
  params: z.object({
    id: z.string().regex(objectIdRegex, 'Invalid user ID'),
  }),
  body: z
    .object({
      name: z.string().trim().min(2, 'Name must be at least 2 characters').optional(),
      email: z.string().trim().email('Valid email is required').optional(),
      password: z.string().min(6, 'Password must be at least 6 characters').optional(),
      role: z.enum(['admin', 'user']).optional(),
      isBlock: z.boolean().optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: 'At least one field must be provided for update',
    }),
});

export const userIdParamSchema = z.object({
  params: z.object({
    id: z.string().regex(objectIdRegex, 'Invalid user ID'),
  }),
});
