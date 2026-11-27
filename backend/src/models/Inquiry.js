import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    service: {
      type: String,
      required: true,
      enum: ['Brand Identity', 'Print & Poster', 'Video Editing', 'Color & Motion'],
    },
    budget: { type: String, trim: true, maxlength: 100, default: '' },
    details: { type: String, required: true, trim: true, maxlength: 5000 },
  },
  { timestamps: true },
);

export default mongoose.model('Inquiry', inquirySchema);
