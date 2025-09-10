import mongoose, { Document, Schema } from 'mongoose';

export interface IOrder extends Document {
  orderNumber: string;
  projectId: mongoose.Types.ObjectId;
  buyerId: mongoose.Types.ObjectId;
  supplierId: mongoose.Types.ObjectId;
  items: Array<{
    itemId: string;
    name: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    specifications: Record<string, any>;
  }>;
  totalAmount: number;
  status: 'draft' | 'sent' | 'acknowledged' | 'in_production' | 'shipped' | 'delivered' | 'completed' | 'cancelled';
  timeline: {
    orderDate: Date;
    acknowledgmentDate?: Date;
    productionStartDate?: Date;
    estimatedShipDate?: Date;
    actualShipDate?: Date;
    deliveryDate?: Date;
  };
  shippingDetails: {
    address: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
    instructions?: string;
  };
  tracking: Array<{
    status: string;
    description: string;
    timestamp: Date;
    location?: string;
  }>;
  documents: Array<{
    type: 'invoice' | 'receipt' | 'shipping_label' | 'other';
    filename: string;
    url: string;
    uploadedAt: Date;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const OrderSchema = new Schema<IOrder>({
  orderNumber: {
    type: String,
    required: true,
    unique: true
  },
  projectId: {
    type: Schema.Types.ObjectId,
    ref: 'Project',
    required: true
  },
  buyerId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  supplierId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: [{
    itemId: {
      type: String,
      required: true
    },
    name: {
      type: String,
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    unitPrice: {
      type: Number,
      required: true,
      min: 0
    },
    totalPrice: {
      type: Number,
      required: true,
      min: 0
    },
    specifications: {
      type: Schema.Types.Mixed
    }
  }],
  totalAmount: {
    type: Number,
    required: true,
    min: 0
  },
  status: {
    type: String,
    enum: ['draft', 'sent', 'acknowledged', 'in_production', 'shipped', 'delivered', 'completed', 'cancelled'],
    default: 'draft'
  },
  timeline: {
    orderDate: {
      type: Date,
      default: Date.now
    },
    acknowledgmentDate: Date,
    productionStartDate: Date,
    estimatedShipDate: Date,
    actualShipDate: Date,
    deliveryDate: Date
  },
  shippingDetails: {
    address: String,
    city: String,
    state: String,
    country: String,
    zipCode: String,
    instructions: String
  },
  tracking: [{
    status: String,
    description: String,
    timestamp: {
      type: Date,
      default: Date.now
    },
    location: String
  }],
  documents: [{
    type: {
      type: String,
      enum: ['invoice', 'receipt', 'shipping_label', 'other']
    },
    filename: String,
    url: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

// Generate order number before saving
OrderSchema.pre('save', async function(next) {
  if (!this.orderNumber) {
    const count = await mongoose.model('Order').countDocuments();
    this.orderNumber = `ORD-${String(count + 1).padStart(6, '0')}`;
  }
  next();
});

export default mongoose.model<IOrder>('Order', OrderSchema);