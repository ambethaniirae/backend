import { z } from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const createCommentSchema = z.object({
  body: z.object({
    post: z.string().regex(objectIdRegex, 'Valid post ID is required'),
    reviewerName: z.string().trim().min(2, 'Reviewer name must be at least 2 characters'),
    comment: z.string().trim().min(3, 'Comment must be at least 3 characters'),
    rating: z.number().min(1, 'Rating must be between 1 and 5').max(5, 'Rating must be between 1 and 5'),
  }),
});

export const updateCommentSchema = z.object({
  params: z.object({
    id: z.string().regex(objectIdRegex, 'Invalid comment ID'),
  }),
  body: z
    .object({
      reviewerName: z.string().trim().min(2, 'Reviewer name must be at least 2 characters').optional(),
      comment: z.string().trim().min(3, 'Comment must be at least 3 characters').optional(),
      rating: z.number().min(1).max(5).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: 'At least one field must be provided for update',
    }),
});

export const commentIdParamSchema = z.object({
  params: z.object({
    id: z.string().regex(objectIdRegex, 'Invalid comment ID'),
  }),
});

export const postIdCommentParamSchema = z.object({
  params: z.object({
    postId: z.string().regex(objectIdRegex, 'Invalid post ID'),
  }),
});

export const generateCommentsSchema = z.object({
  body: z.object({
    postId: z.string().regex(objectIdRegex, 'Valid postId is required'),
    limit: z
      .number()
      .int('Limit must be an integer')
      .min(1, 'Limit must be at least 1')
      .max(50, 'Limit cannot exceed 50 per request'),
  }),
});
