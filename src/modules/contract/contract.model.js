import mongoose from 'mongoose';

const contractSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    introduction: {
      type: String,
      trim: true,
      default: '',
    },
    effectiveDate: {
      type: String,
      trim: true,
      default: '',
    },
    sections: [
      {
        heading: { type: String, trim: true, required: true },
        content: { type: String, trim: true, default: '' },
        order: { type: Number, default: 0 },
      },
    ],
    termsAndConditions: [{ type: String, trim: true }],
    notices: [{ type: String, trim: true }],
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

const Contract = mongoose.model('Contract', contractSchema);

export default Contract;
