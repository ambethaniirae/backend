import mongoose from 'mongoose';

const depositPolicySchema = new mongoose.Schema(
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
    depositInfo: {
      type: String,
      trim: true,
      default: '',
    },
    paymentInstructions: {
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

const DepositPolicy = mongoose.model('DepositPolicy', depositPolicySchema);

export default DepositPolicy;
