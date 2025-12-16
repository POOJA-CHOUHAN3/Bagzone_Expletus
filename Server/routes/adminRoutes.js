// const express = require("express");
// const router = express.Router();
// const multer = require("multer");
// const path = require("path");

// const {
//   registerAdmin,
//   loginAdmin,
//   getAdminProfile,
//   adminAddProduct,
//   approveProduct,
//   rejectProduct,
//   getAllOrders,
//   getAllSellers
// } = require("../controllers/adminController");

// const { protect, verifyAdmin } = require("../middleware/auth");

// // Models
// const Category = require("../models/category.model");

// // ---------------------------
// // Multer setup
// // ---------------------------
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, "uploads/"),
//   filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
// });
// const upload = multer({ storage });

// // ---------------------------
// // PUBLIC ROUTES
// // ---------------------------
// router.post("/register", upload.single("profileImage"), registerAdmin); // single admin only
// router.post("/login", loginAdmin);

// // ---------------------------
// // PROTECTED ROUTES
// // ---------------------------
// router.get("/profile", protect, verifyAdmin, getAdminProfile);

// // Admin adds product (auto-approved)
// router.post(
//   "/products/add",
//   protect,
//   verifyAdmin,
//   upload.array("images", 5),
//   adminAddProduct
// );

// // Approve / Reject seller products
// router.put("/products/:id/approve", protect, verifyAdmin, approveProduct);
// router.put("/products/:id/reject", protect, verifyAdmin, rejectProduct);

// // View all orders
// router.get("/orders", protect, verifyAdmin, getAllOrders);

// // View all sellers
// router.get("/sellers", protect, verifyAdmin, getAllSellers);

// // ---------------------------
// // CATEGORY ROUTES
// // ---------------------------
// router.get("/categories", protect, verifyAdmin, async (req, res) => {
//   try {
//     const categories = await Category.find();
//     res.json({ categories }); // frontend expects categoriesRes.data.categories
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// module.exports = router;

// const express = require("express");
// const router = express.Router();
// const multer = require("multer");
// const path = require("path");

// const {
//   registerAdmin,
//   loginAdmin,
//   getAdminProfile,
//   adminAddProduct,
//   approveProduct,
//   rejectProduct,
//   getAllOrders,
//   getAllSellers,
//   getAllProducts, // ✅ Added
// } = require("../controllers/adminController");

// const { protect, verifyAdmin } = require("../middleware/auth");

// // Models
// const Category = require("../models/category.model");

// // ---------------------------
// // Multer setup
// // ---------------------------
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, "uploads/"),
//   filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
// });
// const upload = multer({ storage });

// // ---------------------------
// // PUBLIC ROUTES
// // ---------------------------
// router.post("/register", upload.single("profileImage"), registerAdmin); // single admin only
// router.post("/login", loginAdmin);

// // ---------------------------
// // PROTECTED ROUTES
// // ---------------------------
// router.get("/profile", protect, verifyAdmin, getAdminProfile);

// // Admin adds product (auto-approved)
// router.post(
//   "/products/add",
//   protect,
//   verifyAdmin,
//   upload.array("images", 5),
//   adminAddProduct
// );

// // ---------------------------
// // FETCH ALL PRODUCTS (ADMIN)
// // ---------------------------
// router.get("/products", protect, verifyAdmin, getAllProducts); // ✅ New route

// // Approve / Reject seller products
// router.put("/products/:id/approve", protect, verifyAdmin, approveProduct);
// router.put("/products/:id/reject", protect, verifyAdmin, rejectProduct);

// // View all orders
// router.get("/orders", protect, verifyAdmin, getAllOrders);

// // View all sellers
// router.get("/sellers", protect, verifyAdmin, getAllSellers);

// // ---------------------------
// // CATEGORY ROUTES
// // ---------------------------
// router.get("/categories", protect, verifyAdmin, async (req, res) => {
//   try {
//     const categories = await Category.find();
//     res.json({ categories }); // frontend expects categoriesRes.data.categories
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// module.exports = router;

// const express = require("express");
// const router = express.Router();

// const {
//   registerAdmin,
//   loginAdmin,
//   getAdminProfile,
//   getDashboardStats,     // ✅ correct name
//   getPendingProducts,
//   approveProduct,
//   rejectProduct,
//   getAllProducts,
//   getAllOrders,
//   getAllSellers,
//   getAllCategories,
// } = require("../controllers/adminController");

// const { protect, verifyAdmin } = require("../middleware/auth");

// /* ================= AUTH ================= */
// router.post("/register", registerAdmin);
// router.post("/login", loginAdmin);
// router.get("/profile", protect, verifyAdmin, getAdminProfile);

// /* ================= DASHBOARD ================= */
// router.get(
//   "/dashboard/stats",
//   protect,
//   verifyAdmin,
//   getDashboardStats
// );

// /* ================= PRODUCTS ================= */
// router.get(
//   "/products",
//   protect,
//   verifyAdmin,
//   getAllProducts
// );

// router.get(
//   "/products/pending",
//   protect,
//   verifyAdmin,
//   getPendingProducts
// );

// router.put(
//   "/products/:id/approve",
//   protect,
//   verifyAdmin,
//   approveProduct
// );

// router.put(
//   "/products/:id/reject",
//   protect,
//   verifyAdmin,
//   rejectProduct
// );

// /* ================= SELLERS & ORDERS ================= */
// router.get("/sellers", protect, verifyAdmin, getAllSellers);
// router.get("/orders", protect, verifyAdmin, getAllOrders);

// /* ================= CATEGORIES ================= */
// router.get("/categories", protect, verifyAdmin, getAllCategories);

// module.exports = router;

const express = require("express");
const router = express.Router();

const {
  registerAdmin,
  loginAdmin,
  getAdminProfile,
  getDashboardStats,
  getPendingProducts,
  approveProduct,
  rejectProduct,
  getAllProducts,
  getAllOrders,
  getAllSellers,
  getAllCategories,
  getAllBrands,          // ✅ ADDED
} = require("../controllers/adminController");

const { protect, verifyAdmin } = require("../middleware/auth");

/* ================= AUTH ================= */
router.post("/register", registerAdmin);
router.post("/login", loginAdmin);
router.get("/profile", protect, verifyAdmin, getAdminProfile);

/* ================= DASHBOARD ================= */
router.get(
  "/dashboard/stats",
  protect,
  verifyAdmin,
  getDashboardStats
);

/* ================= PRODUCTS ================= */
router.get(
  "/products",
  protect,
  verifyAdmin,
  getAllProducts
);

router.get(
  "/products/pending",
  protect,
  verifyAdmin,
  getPendingProducts
);

router.put(
  "/products/:id/approve",
  protect,
  verifyAdmin,
  approveProduct
);

router.put(
  "/products/:id/reject",
  protect,
  verifyAdmin,
  rejectProduct
);

/* ================= SELLERS ================= */
router.get(
  "/sellers",
  protect,
  verifyAdmin,
  getAllSellers
);

/* ================= ORDERS ================= */
router.get(
  "/orders",
  protect,
  verifyAdmin,
  getAllOrders
);

/* ================= CATEGORIES ================= */
router.get(
  "/categories",
  protect,
  verifyAdmin,
  getAllCategories
);

/* ================= BRANDS ✅ FIX ================= */
router.get(
  "/brands",
  protect,
  verifyAdmin,
  getAllBrands
);

module.exports = router;
