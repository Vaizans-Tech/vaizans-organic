import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    images: {
      type: [String],
      default: [],
    },
    description: {
      type: String,
      required: true,
    },
    detailedDescription: {
      type: String,
      default: "",
    },
    benefits: {
      type: [String],
      default: [],
    },
    ingredients: {
      type: String,
      default: "",
    },
    origin: {
      type: String,
      default: "",
    },
    storage: {
      type: String,
      default: "",
    },
    shelfLife: {
      type: String,
      default: "",
    },
    mainPrice: {
      type: Number,
      required: true,
    },
    discountPrice: {
      type: Number,
      default: null,
    },
    weightOptions: {
      type: [String],
      default: [],
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviews: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["available", "upcoming", "out_of_stock"],
      default: "available",
    },
    inStock: {
      type: Boolean,
      default: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    preOrder: {
      type: Boolean,
      default: false,
    },
    comingSoon: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Product || mongoose.model("Product", ProductSchema);

