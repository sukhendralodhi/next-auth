import { HydratedDocument, Schema, model, models, Types } from "mongoose";
import { ImageVariant, ImageVariantType, IMAGE_VARIANTS } from "./product.model";

/* =========================
   Populated Types
========================= */
export interface PopulatedUser {
  _id: Types.ObjectId;
  email: string;
}

export interface PopulatedProduct {
  _id: Types.ObjectId;
  name: string;
  imageUrl: string;
}

/* =========================
   Order Interface
========================= */
export interface Order {
  _id?: Types.ObjectId;

  userId: Types.ObjectId | PopulatedUser;
  productId: Types.ObjectId | PopulatedProduct;

  variant: ImageVariant;

  razorpayOrderId: string;
  razorpayPaymentId?: string;

  amount: number;

  status: "pending" | "completed" | "failed";

  downloadUrl?: string;
  previewUrl?: string;

  createdAt: Date;
  updatedAt: Date;
}

/* =========================
   Hydrated Document
========================= */
export type OrderDocument = HydratedDocument<Order>;

/* =========================
   Variant Subschema
========================= */
const orderVariantSchema = new Schema<ImageVariant>(
  {
    type: {
      type: String,
      required: true,
      enum: Object.keys(IMAGE_VARIANTS),
      set: (v: string) => v.toUpperCase(),
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    license: {
      type: String,
      required: true,
      enum: ["personal", "commercial"],
    },
  },
  { _id: false } // variant does not need its own _id
);

/* =========================
   Order Schema
========================= */
const orderSchema = new Schema<Order>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    productId: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    variant: {
      type: orderVariantSchema,
      required: true,
    },

    razorpayOrderId: {
      type: String,
      required: true,
      index: true,
    },

    razorpayPaymentId: {
      type: String,
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    status: {
      type: String,
      enum: ["pending", "completed", "failed"],
      default: "pending",
      required: true,
      index: true,
    },

    downloadUrl: {
      type: String,
    },

    previewUrl: {
      type: String,
    },
  },
  { timestamps: true }
);

/* =========================
   Useful Indexes
========================= */
orderSchema.index({ userId: 1 });
orderSchema.index({ productId: 1 });

/* =========================
   Model Export (Next.js safe)
========================= */
const OrderModel =
  models.Order || model<Order>("Order", orderSchema);

export default OrderModel;