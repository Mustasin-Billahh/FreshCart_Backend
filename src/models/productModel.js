import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  { 
    _id: {
      type: String,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    image: {
      type: String,
      required: false,
      default: "https://placehold.co/600x400",
    },
    discountPrice: { type: Number, default: null },
    isFlashSale: { type: Boolean, default: false },

    
    vendorName: {
      type: String,
      required: true,
      default: "FreshCart Seller",
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Fruit & Vegetables",
        "Breakfast & Dairy",
        "Meat & Seafood",
        "Beverages",
        "Breads & Bakery",
      ],
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
    },
    rating: {
      type: Number,
      default: 0,
    },
    unit: {
      type: String,
      required: true,
      default: "piece",
    },
  },
  { timestamps: true },
);

const Product = mongoose.model("Product", ProductSchema);

export default Product;
