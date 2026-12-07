import mongoose from 'mongoose';

const imageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    alt: { type: String, trim: true, default: '' },
    caption: { type: String, trim: true, default: '' },
    order: { type: Number, default: 0 },
  },
  { _id: false }
);

const attributeSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 },
  },
  { _id: false }
);

const donationSchema = new mongoose.Schema(
  {
    duration: { type: String, required: true, trim: true },
    amount: { type: Number, required: true, min: 0 },
    currency: { type: String, trim: true, default: 'USD' },
    label: { type: String, trim: true, default: '' },
    notes: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const scheduleItemSchema = new mongoose.Schema(
  {
    day: { type: String, required: true, trim: true },
    startTime: { type: String, trim: true, default: '' },
    endTime: { type: String, trim: true, default: '' },
    available: { type: Boolean, default: true },
    notes: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const socialLinkSchema = new mongoose.Schema(
  {
    platform: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const customSectionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, trim: true, default: '' },
    content: { type: String, trim: true, default: '' },
    items: [
      {
        label: { type: String, trim: true },
        value: { type: String, trim: true },
      },
    ],
    order: { type: Number, default: 0 },
  },
  { _id: false }
);

const footerLinkSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Post title is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'Post slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Post owner is required'],
      index: true,
    },
    category: {
      type: String,
      trim: true,
      default: 'general',
      index: true,
    },
    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'draft',
      index: true,
    },
    header: {
      bannerTitle: { type: String, trim: true, default: '' },
      subtitle: { type: String, trim: true, default: '' },
      badges: [{ type: String, trim: true }],
    },
    mainImage: {
      url: { type: String, trim: true, default: '' },
      alt: { type: String, trim: true, default: '' },
      caption: { type: String, trim: true, default: '' },
    },
    gallery: {
      type: [imageSchema],
      default: [],
    },
    profile: {
      displayName: { type: String, trim: true, default: '' },
      tagline: { type: String, trim: true, default: '' },
      about: { type: String, trim: true, default: '' },
      location: { type: String, trim: true, default: '' },
      address: { type: String, trim: true, default: '' },
      city: { type: String, trim: true, default: '' },
      state: { type: String, trim: true, default: '' },
      country: { type: String, trim: true, default: '' },
      contact: {
        email: { type: String, trim: true, default: '' },
        phone: { type: String, trim: true, default: '' },
        website: { type: String, trim: true, default: '' },
        preferredContact: { type: String, trim: true, default: '' },
        socialLinks: { type: [socialLinkSchema], default: [] },
      },
    },
    attributes: {
      type: [attributeSchema],
      default: [],
    },
    paymentTypes: {
      type: [String],
      default: [],
    },
    donations: {
      type: [donationSchema],
      default: [],
    },
    availability: {
      status: { type: String, trim: true, default: '' },
      notes: { type: String, trim: true, default: '' },
      advanceNotice: { type: String, trim: true, default: '' },
      incall: { type: Boolean, default: false },
      outcall: { type: Boolean, default: false },
    },
    schedule: {
      type: [scheduleItemSchema],
      default: [],
    },
    screening: {
      required: { type: Boolean, default: true },
      instructions: { type: String, trim: true, default: '' },
      acceptedMethods: { type: [String], default: [] },
      notes: { type: String, trim: true, default: '' },
    },
    restrictionsAndPreferences: {
      restrictions: { type: [String], default: [] },
      preferences: { type: [String], default: [] },
      notes: { type: String, trim: true, default: '' },
    },
    customSections: {
      type: [customSectionSchema],
      default: [],
    },
    footer: {
      disclaimer: { type: String, trim: true, default: '' },
      copyright: { type: String, trim: true, default: '' },
      notes: { type: String, trim: true, default: '' },
      links: { type: [footerLinkSchema], default: [] },
    },
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviewCount: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

postSchema.index({
  title: 'text',
  description: 'text',
  category: 'text',
  'profile.displayName': 'text',
  'profile.location': 'text',
  'profile.city': 'text',
});

const Post = mongoose.model('Post', postSchema);

export default Post;
