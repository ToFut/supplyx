import mongoose, { Document, Schema } from 'mongoose';

export interface IProject extends Document {
  name: string;
  description: string;
  buyerId: mongoose.Types.ObjectId;
  status: 'draft' | 'extracting' | 'matching' | 'negotiating' | 'ordering' | 'production' | 'delivery' | 'completed';
  budget: number;
  timeline: {
    startDate: Date;
    expectedCompletion: Date;
  };
  extractedItems: Array<{
    category: string;
    item: string;
    quantity: number;
    specifications: Record<string, any>;
    room?: string;
    floor?: string;
  }>;
  suppliers: Array<{
    supplierId: mongoose.Types.ObjectId;
    matchScore: number;
    items: Array<{
      itemId: string;
      price: number;
      availability: Date;
    }>;
    totalValue: number;
    status: 'pending' | 'approved' | 'rejected';
  }>;
  orders: mongoose.Types.ObjectId[];
  files: Array<{
    filename: string;
    originalName: string;
    size: number;
    type: string;
    url: string;
    uploadedAt: Date;
  }>;
  location: {
    address: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  buyerId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['draft', 'extracting', 'matching', 'negotiating', 'ordering', 'production', 'delivery', 'completed'],
    default: 'draft'
  },
  budget: {
    type: Number,
    required: true,
    min: 0
  },
  timeline: {
    startDate: {
      type: Date,
      default: Date.now
    },
    expectedCompletion: {
      type: Date,
      required: true
    }
  },
  extractedItems: [{
    category: {
      type: String,
      required: true
    },
    item: {
      type: String,
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    specifications: {
      type: Schema.Types.Mixed
    },
    room: String,
    floor: String
  }],
  suppliers: [{
    supplierId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    matchScore: {
      type: Number,
      min: 0,
      max: 100
    },
    items: [{
      itemId: String,
      price: Number,
      availability: Date
    }],
    totalValue: Number,
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending'
    }
  }],
  orders: [{
    type: Schema.Types.ObjectId,
    ref: 'Order'
  }],
  files: [{
    filename: String,
    originalName: String,
    size: Number,
    type: String,
    url: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  location: {
    address: String,
    city: String,
    state: String,
    country: String,
    zipCode: String
  }
}, {
  timestamps: true
});

export default mongoose.model<IProject>('Project', ProjectSchema);