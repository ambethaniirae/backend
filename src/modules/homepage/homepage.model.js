import mongoose from 'mongoose';

const homepageSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Homepage title is required'],
      trim: true,
    },
    subtitle: {
      type: String,
      trim: true,
      default: '',
    },
    brandName: {
      type: String,
      trim: true,
      default: 'Ayah Bella',
    },
    heroImage: {
      url: { type: String, trim: true, default: '' },
      filename: { type: String, trim: true, default: '' },
      alt: { type: String, trim: true, default: '' },
      caption: { type: String, trim: true, default: '' },
    },
    introduction: {
      heading: { type: String, trim: true, default: '' },
      subheading: { type: String, trim: true, default: '' },
      body: { type: String, trim: true, default: '' },
      portraitImage: { type: String, trim: true, default: '' },
      ctaLabel: { type: String, trim: true, default: 'Read Introduction' },
      ctaHref: { type: String, trim: true, default: '/about' },
    },
    profileSummary: {
      heading: { type: String, trim: true, default: 'At a Glance' },
      location: { type: String, trim: true, default: '' },
      availability: { type: String, trim: true, default: '' },
      attributes: [
        {
          label: { type: String, trim: true },
          value: { type: String, trim: true },
        },
      ],
    },
    depositPreview: {
      heading: { type: String, trim: true, default: 'Deposit & Etiquette' },
      summary: { type: String, trim: true, default: '' },
      ctaLabel: { type: String, trim: true, default: 'View Deposit Policy' },
    },
    contactSection: {
      heading: { type: String, trim: true, default: 'Inquiries & Booking' },
      description: { type: String, trim: true, default: '' },
      email: { type: String, trim: true, default: '' },
      phone: { type: String, trim: true, default: '' },
      preferredMethod: { type: String, trim: true, default: '' },
      locationNote: { type: String, trim: true, default: '' },
    },
    footer: {
      tagline: { type: String, trim: true, default: '' },
      disclaimer: { type: String, trim: true, default: '' },
      copyright: { type: String, trim: true, default: '' },
    },
    sectionsOrder: {
      type: [String],
      default: [
        'hero',
        'introduction',
        'featuredGallery',
        'profileSummary',
        'featuredRates',
        'depositPreview',
        'contact',
      ],
    },
    sectionVisibility: {
      hero: { type: Boolean, default: true },
      introduction: { type: Boolean, default: true },
      featuredGallery: { type: Boolean, default: true },
      profileSummary: { type: Boolean, default: true },
      featuredRates: { type: Boolean, default: true },
      depositPreview: { type: Boolean, default: true },
      contact: { type: Boolean, default: true },
    },
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'published',
      index: true,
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

const Homepage = mongoose.model('Homepage', homepageSchema);

export default Homepage;
