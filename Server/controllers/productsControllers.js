const Product = require("../models/product.model");

// ----------------------------
// GET ALL APPROVED PRODUCTS
// ----------------------------
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find({
      approvalStatus: "APPROVED",
      isActive: true
    }).populate("category brand material seller admin");

    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ----------------------------
// GET PRODUCT BY SLUG
// ----------------------------
exports.getProductBySlug = async (req, res) => {
  const product = await Product.findOne({
    slug: req.params.slug,
    approvalStatus: "APPROVED"
  }).populate("category brand material seller admin");

  if (!product) return res.status(404).json({ message: "Product not found" });

  res.json(product);
};
