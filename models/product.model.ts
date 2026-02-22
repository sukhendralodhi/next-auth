import { HydratedDocument, Schema, model, models, Types } from "mongoose";

/* =========================
   IMAGE VARIANT CONFIG
========================= */
export const IMAGE_VARIANTS = {
  SQUARE: {
    type: "SQUARE",
    dimensions: { width: 1200, height: 1200 },
    label: "Square (1:1)",
    aspectRatio: "1:1",
  },
  WIDE: {
    type: "WIDE",
    dimensions: { width: 1920, height: 1080 },
    label: "Widescreen (16:9)",
    aspectRatio: "16:9",
  },
  PORTRAIT: {
    type: "PORTRAIT",
    dimensions: { width: 1080, height: 1440 },
    label: "Portrait (3:4)",
    aspectRatio: "3:4",
  },
} as const;

export type ImageVariantType = keyof typeof IMAGE_VARIANTS;

/* =========================
   Variant Interface
========================= */
export interface ImageVariant {
  type: ImageVariantType;
  price: number;
  license: "personal" | "commercial";
}

/* =========================
   Product Interface
========================= */
export interface Product {
  _id?: Types.ObjectId;
  name: string;
  description: string;
  imageUrl: string;
  variants: ImageVariant[];
  createdAt: Date;
  updatedAt: Date;
}

/* =========================
   Hydrated Document
========================= */
export type ProductDocument = HydratedDocument<Product>;

/* =========================
   Variant Schema
========================= */
const imageVariantSchema = new Schema<ImageVariant>({
  type: {
    type: String,
    required: true,
    enum: Object.keys(IMAGE_VARIANTS),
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
});

/* =========================
   Product Schema
========================= */
const productSchema = new Schema<Product>(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    imageUrl: { type: String, required: true },
    variants: [imageVariantSchema],
  },
  { timestamps: true }
);

/* =========================
   Indexes (optional but useful)
========================= */
productSchema.index({ name: 1 });

/* =========================
   Model Export (safe for Next.js)
========================= */
const ProductModel =
  models.Product || model<Product>("Product", productSchema);

export default ProductModel;