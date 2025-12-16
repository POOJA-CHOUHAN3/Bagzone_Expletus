
const Product = require("../models/product.model");

// Base URL for serving images
const BASE_URL = process.env.BASE_URL || "http://localhost:5000";

// ----------------------------
// CREATE PRODUCT (ADMIN)
// ----------------------------
exports.createProduct = async (req, res) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Admin not authenticated" });

    // Map uploaded files to full URLs
    const images = req.files
      ? req.files.map(file => `${BASE_URL}/uploads/${file.filename}`)
      : [];

    const product = await Product.create({
      ...req.body,
      images,
      createdByRole: "ADMIN",
      createdBy: req.user._id,
      admin: req.user._id,
      approvalStatus: "APPROVED",
      approvedBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Product added successfully",
      product,
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ----------------------------
// GET ALL PRODUCTS (ADMIN DASHBOARD)
// Supports optional brand filter: ?brand=<brandId>
// ----------------------------
exports.getAllProducts = async (req, res) => {
  try {
    const filter = {};

    // Optional brand filter
    if (req.query.brand) {
      filter.brand = req.query.brand;
    }

    const products = await Product.find(filter)
      .populate("seller category brand material")
      .sort({ createdAt: -1 });

    res.json({ success: true, products });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ----------------------------
// GET PENDING PRODUCTS
// ----------------------------
exports.getPendingProducts = async (req, res) => {
  try {
    const products = await Product.find({ approvalStatus: "PENDING" })
      .populate("seller category brand material")
      .sort({ createdAt: -1 });

    res.json({ success: true, products });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ----------------------------
// APPROVE PRODUCT
// ----------------------------
exports.approveProduct = async (req, res) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Admin not authenticated" });

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { approvalStatus: "APPROVED", approvedBy: req.user._id },
      { new: true }
    ).populate("seller category brand material");

    if (!product) return res.status(404).json({ success: false, message: "Product not found" });

    res.json({ success: true, message: "Product approved", product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ----------------------------
// REJECT PRODUCT
// ----------------------------
exports.rejectProduct = async (req, res) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Admin not authenticated" });

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        approvalStatus: "REJECTED",
        rejectedBy: req.user._id,
        rejectionReason: req.body.reason || "No reason provided",
      },
      { new: true }
    ).populate("seller category brand material");

    if (!product) return res.status(404).json({ success: false, message: "Product not found" });

    res.json({ success: true, message: "Product rejected", product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ----------------------------
// DELETE PRODUCT (SOFT DELETE)
// ----------------------------
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    ).populate("seller category brand material");

    if (!product) return res.status(404).json({ success: false, message: "Product not found" });

    res.json({ success: true, message: "Product deactivated successfully", product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
