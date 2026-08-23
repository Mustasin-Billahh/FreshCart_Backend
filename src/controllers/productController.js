import mongoose from "mongoose";
import Product from "../models/productModel.js";

// 1. Create Product
export const createProduct = async (req, res, next) => {
  try {
    const product = new Product(req.body);
    await product.save();

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

// 2. Get All Products
export const getAllProducts = async (req, res, next) => {
  try {
    const products = await Product.find();

    res.status(200).json({
      success: true,
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

// 3. Get Single Product
export const getSingleProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    console.log("\n========== PRODUCT DEBUG ==========");
    console.log("Requested ID:", id);
    console.log("ID type:", typeof id);
    console.log("Is valid ObjectId:", mongoose.Types.ObjectId.isValid(id));

    // Get the product using Mongoose
    const mongooseProduct = await Product.findById(id);

    console.log("Mongoose findById result:", mongooseProduct);

    // Get the same product directly from MongoDB
    const rawProduct = await Product.collection.findOne({
      _id: id,
    });

    console.log("Raw MongoDB result:", rawProduct);

    // Check the type of _id from MongoDB
    if (rawProduct) {
      console.log("Raw _id:", rawProduct._id);
      console.log("Raw _id type:", typeof rawProduct._id);
      console.log("Raw _id constructor:", rawProduct._id?.constructor?.name);
    }

    console.log("===================================\n");

    if (!mongooseProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      data: mongooseProduct,
    });
  } catch (error) {
    console.error("Product debug error:", error);
    next(error);
  }
};

// 4. Update Product
export const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid ID format" });
    }

    const product = await Product.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

// 5. Delete Product
export const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid ID format" });
    }

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
