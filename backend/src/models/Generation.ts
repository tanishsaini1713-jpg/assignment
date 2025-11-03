import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IGeneration extends Document {
  _id: mongoose.Types.ObjectId;
  user_id: Types.ObjectId;
  prompt: string;
  style: string;
  image_url: string;
  status: string;
  created_at: Date;
}

export interface GenerationCreateInput {
  prompt: string;
  style: string;
  imageUpload?: string;
}

export interface GenerationResponse {
  id: string;
  imageUrl: string;
  prompt: string;
  style: string;
  createdAt: Date;
  status: string;
}

const GenerationSchema = new Schema<IGeneration>(
  {
    user_id: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    prompt: {
      type: String,
      required: true,
    },
    style: {
      type: String,
      required: true,
    },
    image_url: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      default: 'completed',
      enum: ['completed', 'pending', 'failed'],
    },
    created_at: {
      type: Date,
      default: Date.now,
    },
  },
  {
    toJSON: {
      transform: function (_doc, ret: any) {
        ret.id = ret._id.toString();
        ret.imageUrl = ret.image_url;
        ret.createdAt = ret.created_at;
        delete ret._id;
        delete ret.__v;
        delete ret.image_url;
        delete ret.created_at;
        delete ret.user_id;
      },
    },
  }
);

// Index for efficient queries
GenerationSchema.index({ user_id: 1, created_at: -1 });

export const Generation = mongoose.model<IGeneration>('Generation', GenerationSchema);
