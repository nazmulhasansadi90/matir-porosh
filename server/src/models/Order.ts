import mongoose, { Schema, Document } from 'mongoose';

export interface IOrderItem {
  productId: mongoose.Types.ObjectId;
  name: string;
  price: number;
  quantity: number;
}

export interface IOrder extends Document {
  userId: mongoose.Types.ObjectId;
  items: IOrderItem[];
  total: number;
  deliveryCharge: number;
  status: 'pending' | 'confirmed' | 'packaging' | 'shipped' | 'delivered';
  trackingId: string;
  shippingAddress?: string;
  phone?: string;
  createdAt: Date;
}

const orderSchema = new Schema<IOrder>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    items: [
      {
        productId: {
          type: Schema.Types.ObjectId,
          ref: 'Product',
          required: true,
        },
        name: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true, min: 1 },
      },
    ],
    total: {
      type: Number,
      required: true,
    },
    deliveryCharge: {
      type: Number,
      default: 60,
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'packaging', 'shipped', 'delivered'],
      default: 'pending',
    },
    trackingId: {
      type: String,
      unique: true,
    },
    shippingAddress: String,
    phone: String,
  },
  { timestamps: true }
);

// Generate tracking ID before saving
orderSchema.pre('save', function (next) {
  if (!this.trackingId) {
    const year = new Date().getFullYear();
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    this.trackingId = `MP-${year}-${random}`;
  }
  next();
});

export default mongoose.model<IOrder>('Order', orderSchema);
