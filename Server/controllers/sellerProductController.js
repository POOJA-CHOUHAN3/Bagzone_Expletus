const Product = require("../models/product.model");

// Base URL for images
const BASE_URL = process.env.BASE_URL || "http://localhost:5000";

// ----------------------------
// CREATE PRODUCT (SELLER)
// ----------------------------
exports.createProduct = async (req, res) => {
  try {
    if (!req.seller) return res.status(401).json({ success: false, message: "Seller not authenticated" });

    const images = req.files
      ? req.files.map(f => `${BASE_URL}/uploads/${f.filename}`)
      : [];

    const product = await Product.create({
      ...req.body,
      images,
      createdByRole: "SELLER",
      seller: req.seller._id,
      approvalStatus: "PENDING", // admin needs to approve
    });

    res.status(201).json({
      success: true,
      message: "Product sent for admin approval",
      product,
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ----------------------------
// GET ALL PRODUCTS OF LOGGED-IN SELLER
// ----------------------------
exports.getMyProducts = async (req, res) => {
  try {
    const products = await Product.find({ seller: req.seller._id })
      .populate("category brand material")
      .sort({ createdAt: -1 });

    res.json({ success: true, products });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ----------------------------
// UPDATE PRODUCT
// ----------------------------
exports.updateProduct = async (req, res) => {
  try {
    if (!req.seller) return res.status(401).json({ success: false, message: "Seller not authenticated" });

    const product = await Product.findOne({
      _id: req.params.id,
      seller: req.seller._id,
    });

    if (!product) return res.status(404).json({ success: false, message: "Product not found" });

    if (product.approvalStatus === "APPROVED")
      return res.status(403).json({ success: false, message: "Approved product can't be edited" });

    // If new images uploaded, replace; else keep old images
    const images = req.files
      ? req.files.map(f => `${BASE_URL}/uploads/${f.filename}`)
      : product.images;

    Object.assign(product, req.body, { images });
    await product.save();

    res.json({ success: true, message: "Product updated", product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
