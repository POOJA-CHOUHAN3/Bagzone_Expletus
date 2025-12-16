const Admin = require("../models/admin.model");
const Product = require("../models/product.model");
const Category = require("../models/category.model");
const Brand = require("../models/brand.model");
const Seller = require("../models/seller.model");
const Order = require("../models/order.model");
const Notification = require("../models/notification.model");
const jwt = require("jsonwebtoken");

/* =========================
   TOKEN GENERATION
========================= */
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

/* =========================
   REGISTER ADMIN
========================= */
exports.registerAdmin = async (req, res) => {
  try {
    const existingAdmin = await Admin.findOne();
    if (existingAdmin) {
      return res.status(400).json({ message: "Admin already exists" });
    }

    const admin = await Admin.create({
      ...req.body,
      role: "admin",
    });

    res.status(201).json({ success: true, admin });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

/* =========================
   LOGIN ADMIN
========================= */
exports.loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email }).select("+password");
    if (!admin) return res.status(404).json({ message: "Admin not found" });

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    const token = generateToken(admin._id, admin.role);

    res.cookie("AdminToken", token, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({ success: true, admin, token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =========================
   GET ADMIN PROFILE
========================= */
exports.getAdminProfile = async (req, res) => {
  res.json({ success: true, admin: req.user });
};

/* =========================
   DASHBOARD STATS
========================= */
exports.getDashboardStats = async (req, res) => {
  try {
    const [
      approvedProducts,
      pendingProducts,
      categories,
      sellers,
      brands,
      orders,
    ] = await Promise.all([
      Product.countDocuments({ approvalStatus: "APPROVED" }),
      Product.countDocuments({ approvalStatus: "PENDING" }),
      Category.countDocuments(),
      Seller.countDocuments(),
      Brand.countDocuments(),
      Order.countDocuments(),
    ]);

    res.json({
      success: true,
      approvedProducts,
      pendingProducts,
      categories,
      sellers,
      brands,
      orders,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* =========================
   GET ALL PRODUCTS
========================= */
exports.getAllProducts = async (req, res) => {
  try {
    const filter = {};
    if (req.query.brand) filter.brand = req.query.brand;

    const products = await Product.find(filter)
      .populate("seller category brand material")
      .sort({ createdAt: -1 });

    res.json({ success: true, products });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =========================
   GET PENDING PRODUCTS
========================= */
exports.getPendingProducts = async (req, res) => {
  try {
    const products = await Product.find({ approvalStatus: "PENDING" })
      .populate("seller category brand material")
      .sort({ createdAt: -1 });

    res.json({ success: true, products });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =========================
   APPROVE PRODUCT
========================= */
exports.approveProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { approvalStatus: "APPROVED", approvedBy: req.user._id },
      { new: true }
    );

    if (!product) return res.status(404).json({ message: "Product not found" });

    await Notification.create({
      user: product.seller,
      type: "PRODUCT_APPROVED",
      message: `Your product "${product.name}" has been approved`,
    });

    res.json({ success: true, product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =========================
   REJECT PRODUCT
========================= */
exports.rejectProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        approvalStatus: "REJECTED",
        rejectedBy: req.user._id,
        rejectionReason: req.body.reason,
      },
      { new: true }
    );

    if (!product) return res.status(404).json({ message: "Product not found" });

    await Notification.create({
      user: product.seller,
      type: "PRODUCT_REJECTED",
      message: req.body.reason,
    });

    res.json({ success: true, product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =========================
   GET ALL SELLERS
========================= */
exports.getAllSellers = async (req, res) => {
  try {
    const sellers = await Seller.find().sort({ createdAt: -1 });
    res.json({ success: true, sellers });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =========================
   GET ALL CATEGORIES
========================= */
exports.getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    res.json({ success: true, categories });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =========================
   GET ALL BRANDS  ✅ FIXED
========================= */
exports.getAllBrands = async (req, res) => {
  try {
    const brands = await Brand.find().sort({ createdAt: -1 });
    res.json({ success: true, brands });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =========================
   GET ALL ORDERS
========================= */
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("buyer seller products.product")
      .sort({ createdAt: -1 });

    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
