import mongoose from 'mongoose';

const privateDelightsProfileSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    displayName: {
      type: String,
      trim: true,
      default: '',
    },
    profileUrl: {
      type: String,
      trim: true,
      default: '',
    },
    featuredImage: {
      url: { type: String, trim: true, default: '' },
      filename: { type: String, trim: true, default: '' },
      alt: { type: String, trim: true, default: '' },
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    location: {
      type: String,
      trim: true,
      default: '',
    },
    ctaLabel: {
      type: String,
      trim: true,
      default: 'Visit Private Delights Profile',
    },
    details: [
      {
        label: { type: String, trim: true, required: true },
        value: { type: String, trim: true, required: true },
      },
    ],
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

const PrivateDelightsProfile = mongoose.model(
  'PrivateDelightsProfile',
  privateDelightsProfileSchema
);

export default PrivateDelightsProfile;
