import { z } from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const createGallerySchema = z.object({
  body: z.object({ title: z.string().trim().min(1, 'Title is required') }).passthrough(),
});

export const updateGallerySchema = z.object({
  params: z.object({ id: z.string().regex(objectIdRegex, 'Invalid gallery ID') }),
  body: z.object({ title: z.string().trim().min(1).optional() }).passthrough(),
});

export const galleryIdParamSchema = z.object({
  params: z.object({ id: z.string().regex(objectIdRegex, 'Invalid gallery ID') }),
});
