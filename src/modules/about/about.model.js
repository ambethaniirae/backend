import mongoose from 'mongoose';

const aboutSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    heading: { type: String, trim: true, default: '' },
    subheading: { type: String, trim: true, default: '' },
    description: { type: String, trim: true, default: '' },
    mainImage: {
      url: { type: String, trim: true, default: '' },
      filename: { type: String, trim: true, default: '' },
      alt: { type: String, trim: true, default: '' },
      caption: { type: String, trim: true, default: '' },
    },
    additionalImages: [
      {
        url: { type: String, trim: true, required: true },
        filename: { type: String, trim: true, default: '' },
        alt: { type: String, trim: true, default: '' },
        caption: { type: String, trim: true, default: '' },
        order: { type: Number, default: 0 },
      },
    ],
    attributes: [
      {
        label: { type: String, trim: true, required: true },
        value: { type: String, trim: true, required: true },
        order: { type: Number, default: 0 },
      },
    ],
    interests: [{ type: String, trim: true }],
    contentBlocks: [
      {
        heading: { type: String, trim: true, default: '' },
        body: { type: String, trim: true, default: '' },
        order: { type: Number, default: 0 },
        visible: { type: Boolean, default: true },
      },
    ],
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'published',
      index: true,
    },
    order: { type: Number, default: 0 },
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

const About = mongoose.model('About', aboutSchema);

export default About;
