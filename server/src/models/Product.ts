import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  description: string;
  inStock: boolean;
  featured: boolean;
  isNewArrival: boolean;
  discount?: number;
  createdAt: Date;
}

const productSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: [true, 'পণ্যের নাম দিতে হবে'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'মূল্য দিতে হবে'],
      min: 0,
    },
    originalPrice: {
      type: Number,
      min: 0,
    },
    image: {
      type: String,
      default: '',
    },
    category: {
      type: String,
      required: true,
      enum: ['kitchen', 'decor', 'garden', 'lighting', 'gifts', 'heritage', 'new'],
    },
    description: {
      type: String,
      default: '',
    },
    inStock: {
      type: Boolean,
      default: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    isNewArrival: {
      type: Boolean,
      default: false,
    },
    discount: {
      type: Number,
      min: 0,
      max: 100,
    },
  },
  { timestamps: true }
);

export default mongoose.model<IProduct>('Product', productSchema);
