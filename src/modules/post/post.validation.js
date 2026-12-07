import { z } from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

const imageItemSchema = z.object({
  url: z.string().trim().min(1, 'Image URL is required'),
  alt: z.string().trim().optional(),
  caption: z.string().trim().optional(),
  order: z.number().int().optional(),
});

const attributeItemSchema = z.object({
  label: z.string().trim().min(1, 'Attribute label is required'),
  value: z.string().trim().min(1, 'Attribute value is required'),
  order: z.number().int().optional(),
});

const donationItemSchema = z.object({
  duration: z.string().trim().min(1, 'Duration is required'),
  amount: z.number().min(0, 'Amount must be 0 or greater'),
  currency: z.string().trim().optional(),
  label: z.string().trim().optional(),
  notes: z.string().trim().optional(),
});

const scheduleItemSchema = z.object({
  day: z.string().trim().min(1, 'Day is required'),
  startTime: z.string().trim().optional(),
  endTime: z.string().trim().optional(),
  available: z.boolean().optional(),
  notes: z.string().trim().optional(),
});

const customSectionItemSchema = z.object({
  title: z.string().trim().min(1, 'Section title is required'),
  slug: z.string().trim().optional(),
  content: z.string().trim().optional(),
  items: z
    .array(
      z.object({
        label: z.string().trim().optional(),
        value: z.string().trim().optional(),
      })
    )
    .optional(),
  order: z.number().int().optional(),
});

const postBodyBase = {
  title: z.string().trim().min(2, 'Title must be at least 2 characters'),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase alphanumeric with hyphens')
    .optional(),
  description: z.string().trim().optional(),
  category: z.string().trim().optional(),
  status: z.enum(['draft', 'published', 'archived']).optional(),
  header: z
    .object({
      bannerTitle: z.string().trim().optional(),
      subtitle: z.string().trim().optional(),
      badges: z.array(z.string().trim()).optional(),
    })
    .optional(),
  mainImage: z
    .object({
      url: z.string().trim().optional(),
      alt: z.string().trim().optional(),
      caption: z.string().trim().optional(),
    })
    .optional(),
  gallery: z.array(imageItemSchema).optional(),
  profile: z
    .object({
      displayName: z.string().trim().optional(),
      tagline: z.string().trim().optional(),
      about: z.string().trim().optional(),
      location: z.string().trim().optional(),
      address: z.string().trim().optional(),
      city: z.string().trim().optional(),
      state: z.string().trim().optional(),
      country: z.string().trim().optional(),
      contact: z
        .object({
          email: z.string().trim().optional(),
          phone: z.string().trim().optional(),
          website: z.string().trim().optional(),
          preferredContact: z.string().trim().optional(),
          socialLinks: z
            .array(
              z.object({
                platform: z.string().trim().min(1),
                url: z.string().trim().min(1),
              })
            )
            .optional(),
        })
        .optional(),
    })
    .optional(),
  attributes: z.array(attributeItemSchema).optional(),
  paymentTypes: z.array(z.string().trim()).optional(),
  donations: z.array(donationItemSchema).optional(),
  availability: z
    .object({
      status: z.string().trim().optional(),
      notes: z.string().trim().optional(),
      advanceNotice: z.string().trim().optional(),
      incall: z.boolean().optional(),
      outcall: z.boolean().optional(),
    })
    .optional(),
  schedule: z.array(scheduleItemSchema).optional(),
  screening: z
    .object({
      required: z.boolean().optional(),
      instructions: z.string().trim().optional(),
      acceptedMethods: z.array(z.string().trim()).optional(),
      notes: z.string().trim().optional(),
    })
    .optional(),
  restrictionsAndPreferences: z
    .object({
      restrictions: z.array(z.string().trim()).optional(),
      preferences: z.array(z.string().trim()).optional(),
      notes: z.string().trim().optional(),
    })
    .optional(),
  customSections: z.array(customSectionItemSchema).optional(),
  footer: z
    .object({
      disclaimer: z.string().trim().optional(),
      copyright: z.string().trim().optional(),
      notes: z.string().trim().optional(),
      links: z
        .array(
          z.object({
            label: z.string().trim().min(1),
            url: z.string().trim().min(1),
          })
        )
        .optional(),
    })
    .optional(),
};

export const createPostSchema = z.object({
  body: z.object(postBodyBase),
});

export const updatePostSchema = z.object({
  params: z.object({
    id: z.string().regex(objectIdRegex, 'Invalid post ID'),
  }),
  body: z
    .object({
      ...postBodyBase,
      title: z.string().trim().min(2, 'Title must be at least 2 characters').optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: 'At least one field must be provided for update',
    }),
});

export const postIdParamSchema = z.object({
  params: z.object({
    id: z.string().regex(objectIdRegex, 'Invalid post ID'),
  }),
});

export const postSlugParamSchema = z.object({
  params: z.object({
    slug: z.string().trim().min(1, 'Slug is required'),
  }),
});
