import express from "express";
import mongoose from "mongoose";
import Product from "../models/product.js";
import Category from "../models/Category.js";

const router = express.Router();

// GET all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().populate("category");
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error while fetching products" });
  }
});

// GET product by ID
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("category");
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error while fetching product" });
  }
});

// POST add new product
router.post("/", async (req, res) => {
  try {
    const { name, price, category, attributes } = req.body;
    if (!name || !price || !category)
      return res.status(400).json({ message: "Name, price, and category are required" });

    let resolvedCategory = category;
    if (!mongoose.Types.ObjectId.isValid(category)) {
      const categoryRecord = await Category.findOne({ name: category });
      if (!categoryRecord) {
        return res.status(400).json({ message: "Invalid category" });
      }
      resolvedCategory = categoryRecord._id;
    }

    const product = new Product({
      name,
      price,
      category: resolvedCategory,
      description: req.body.description,
      image: req.body.image,
      attributes
    });
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error while creating product" });
  }
});

// PUT update product
router.put("/:id", async (req, res) => {
  try {
    let resolvedCategory = req.body.category;
    if (resolvedCategory && !mongoose.Types.ObjectId.isValid(resolvedCategory)) {
      const categoryRecord = await Category.findOne({ name: resolvedCategory });
      if (!categoryRecord) {
        return res.status(400).json({ message: "Invalid category" });
      }
      resolvedCategory = categoryRecord._id;
    }

    const updates = {
      name: req.body.name,
      price: req.body.price,
      description: req.body.description,
      image: req.body.image,
      category: resolvedCategory
    };
    if (Object.prototype.hasOwnProperty.call(req.body, "attributes")) {
      updates.attributes = req.body.attributes;
    }

    const product = await Product.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error while updating product" });
  }
});

// DELETE product
router.delete("/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error while deleting product" });
  }
});

export default router;
