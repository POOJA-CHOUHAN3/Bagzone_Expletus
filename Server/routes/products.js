// const express = require("express");
// const router = express.Router();
// const verifySellerToken = require("../middleware/verifyToken");

// const {
//   createProduct,
//   getAllProducts,
//   getProductById,
//   updateProduct,
//   deleteProduct,
// } = require("../controllers/productsControllers");

// // --------------------
// // PUBLIC ROUTES
// // --------------------
// router.get("/", getAllProducts);
// router.get("/:id", getProductById);

// // --------------------
// // PROTECTED ROUTES (Seller Only)
// // --------------------
// router.post("/add", verifySellerToken, createProduct);
// router.put("/:id", verifySellerToken, updateProduct);
// router.delete("/:id", verifySellerToken, deleteProduct);

// module.exports = router;



// const express = require("express");
// const router = express.Router();

// const upload = require("../middleware/multer");

// const {
//   createProduct,
//   getProducts,
//   getProductById,
//   updateProduct,
//   approveProduct,
//   rejectProduct,
//   deleteProduct,
// } = require("../controllers/productsControllers"); // ← FIXED NAME

// const { verifyToken, verifyAdmin } = require("../middleware/auth");

// // Add Product
// router.post("/", verifyToken, upload.array("images", 5), createProduct);

// // Get Products
// router.get("/", getProducts);
// router.get("/:id", getProductById);

// // Update Product
// router.put("/:id", verifyToken, upload.array("images", 5), updateProduct);

// // Approve / Reject Product
// router.put("/:id/approve", verifyToken, verifyAdmin, approveProduct);
// router.put("/:id/reject", verifyToken, verifyAdmin, rejectProduct);

// // Delete Product
// router.delete("/:id", verifyToken, verifyAdmin, deleteProduct);

// module.exports = router;


// const express = require("express");
// const router = express.Router();

// const upload = require("../middleware/multer");

// const {
//   protect,
//   verifyAdmin,
//   verifySellerToken,
//   verifyCustomerToken
// } = require("../middleware/auth");

// const {
//   createProduct,
//   getProducts,
//   getProductById,
//   updateProduct,
//   approveProduct,
//   rejectProduct,
//   deleteProduct,
// } = require("../controllers/productsControllers");

// // Add Product (Seller Only)
// router.post("/add", verifySellerToken, upload.array("images", 5), createProduct);

// // Get Products
// router.get("/", getProducts);
// router.get("/:id", getProductById);

// // Update Product
// router.put("/:id", verifySellerToken, upload.array("images", 5), updateProduct);

// // Approve / Reject (Admin Only)
// router.put("/:id/approve", protect, verifyAdmin, approveProduct);
// router.put("/:id/reject", protect, verifyAdmin, rejectProduct);

// // Delete Product
// router.delete("/:id", protect, verifyAdmin, deleteProduct);

// module.exports = router;
 

// const express = require("express");
// const router = express.Router();
// const upload = require("../middleware/multer");

// const {
//   protect,
//   verifyAdmin,
//   verifySellerToken,
// } = require("../middleware/auth");

// const {
//   createProduct,
//   getProducts,
//   getProductById,
//   updateProduct,
//   approveProduct,
//   rejectProduct,
//   deleteProduct,
//   getSellerProducts,
//   getUnapprovedProducts,
// } = require("../controllers/productsControllers");

// // ----------------------------
// // Seller Routes
// // ----------------------------
// // Seller adds a new product
// router.post("/add", verifySellerToken, upload.array("images", 5), createProduct);

// // Seller updates their product
// router.put("/:id", verifySellerToken, upload.array("images", 5), updateProduct);

// // Seller dashboard: get all own products
// router.get("/seller/me", verifySellerToken, getSellerProducts);

// // ----------------------------
// // Buyer Routes
// // ----------------------------
// // Get all approved products
// router.get("/", getProducts);

// // Get product details by ID
// router.get("/:id", getProductById);

// // ----------------------------
// // Admin Routes
// // ----------------------------
// // Approve a product
// router.put("/:id/approve", protect, verifyAdmin, approveProduct);

// // Reject a product
// router.put("/:id/reject", protect, verifyAdmin, rejectProduct);

// // Get all unapproved products
// router.get("/unapproved", protect, verifyAdmin, getUnapprovedProducts);

// // Delete product (soft delete)
// router.delete("/:id", protect, verifyAdmin, deleteProduct);

// module.exports = router;


// const express = require("express");
// const router = express.Router();
// const upload = require("../middleware/multer");

// // Controllers
// const sellerCtrl = require("../controllers/sellerProductController");
// const adminCtrl = require("../controllers/adminProductController");
// const publicCtrl = require("../controllers/productsControllers");

// // Middleware
// const { protect, verifyAdmin, verifySellerToken } = require("../middleware/auth");

// // ----------------------------
// // SELLER ROUTES
// // ----------------------------

// // Seller adds a new product (PENDING approval)
// router.post("/add", verifySellerToken, upload.array("images", 5), sellerCtrl.createProduct);

// // Seller updates own product (only if not approved yet)
// router.put("/seller/:id", verifySellerToken, upload.array("images", 5), sellerCtrl.updateProduct);

// // Seller dashboard: get all own products
// router.get("/seller/me", verifySellerToken, sellerCtrl.getMyProducts);

// // ----------------------------
// // PUBLIC / BUYER ROUTES
// // ----------------------------

// // Get all approved products
// router.get("/", publicCtrl.getProducts);

// // Get product details by slug or ID
// router.get("/:slug", publicCtrl.getProductBySlug);

// // ----------------------------
// // ADMIN ROUTES
// // ----------------------------

// // Admin adds product (auto approved)
// router.post("/admin/add", protect, verifyAdmin, upload.array("images", 5), adminCtrl.createProduct);

// // Approve a product
// router.put("/admin/:id/approve", protect, verifyAdmin, adminCtrl.approveProduct);

// // Reject a product
// router.put("/admin/:id/reject", protect, verifyAdmin, adminCtrl.rejectProduct);

// // Get all unapproved products
// router.get("/admin/unapproved", protect, verifyAdmin, adminCtrl.getPendingProducts);

// // Delete product (soft delete)
// router.delete("/admin/:id", protect, verifyAdmin, adminCtrl.deleteProduct);

// module.exports = router;

// const express = require("express");
// const router = express.Router();
// const upload = require("../middleware/multer");

// // Controllers
// const sellerCtrl = require("../controllers/sellerProductController");
// const adminCtrl = require("../controllers/adminProductController");
// const publicCtrl = require("../controllers/productsControllers");

// // Middleware
// const { protect, verifyAdmin, verifySellerToken } = require("../middleware/auth");

// // ----------------------------
// // SELLER ROUTES
// // ----------------------------
// router.post("/add", verifySellerToken, upload.array("images", 5), sellerCtrl.createProduct);
// router.put("/seller/:id", verifySellerToken, upload.array("images", 5), sellerCtrl.updateProduct);
// router.get("/seller/me", verifySellerToken, sellerCtrl.getMyProducts);

// // ----------------------------
// // ADMIN ROUTES
// // ----------------------------
// router.post("/admin/add", protect, verifyAdmin, upload.array("images", 5), adminCtrl.createProduct);
// router.put("/admin/:id/approve", protect, verifyAdmin, adminCtrl.approveProduct);
// router.put("/admin/:id/reject", protect, verifyAdmin, adminCtrl.rejectProduct);
// router.get("/admin/unapproved", protect, verifyAdmin, adminCtrl.getPendingProducts);
// router.delete("/admin/:id", protect, verifyAdmin, adminCtrl.deleteProduct);

// // ----------------------------
// // PUBLIC ROUTES
// // ----------------------------
// router.get("/", publicCtrl.getProducts);
// router.get("/:slug", publicCtrl.getProductBySlug);

// module.exports = router;

// const express = require("express");
// const router = express.Router();
// const upload = require("../middleware/multer");

// // Controllers
// const sellerCtrl = require("../controllers/sellerProductController");
// const adminCtrl = require("../controllers/adminProductController");
// const publicCtrl = require("../controllers/productsControllers");

// // Middleware
// const { protect, verifyAdmin, verifySeller } = require("../middleware/auth");

// // ----------------------------
// // SELLER ROUTES
// // ----------------------------
// router.post("/add", protect, verifySeller, upload.array("images", 5), sellerCtrl.createProduct);
// router.put("/seller/:id", protect, verifySeller, upload.array("images", 5), sellerCtrl.updateProduct);
// router.get("/seller/me", protect, verifySeller, sellerCtrl.getMyProducts);

// // ----------------------------
// // ADMIN ROUTES
// // ----------------------------
// router.post("/admin/add", protect, verifyAdmin, upload.array("images", 5), adminCtrl.createProduct);
// router.put("/admin/:id/approve", protect, verifyAdmin, adminCtrl.approveProduct);
// router.put("/admin/:id/reject", protect, verifyAdmin, adminCtrl.rejectProduct);
// router.get("/admin/unapproved", protect, verifyAdmin, adminCtrl.getPendingProducts);
// router.delete("/admin/:id", protect, verifyAdmin, adminCtrl.deleteProduct);

// // ----------------------------
// // PUBLIC ROUTES
// // ----------------------------
// router.get("/", publicCtrl.getProducts);
// router.get("/:slug", publicCtrl.getProductBySlug);

// module.exports = router;


// const express = require("express");
// const router = express.Router();
// const upload = require("../middleware/multer");

// // Controllers
// const sellerCtrl = require("../controllers/sellerProductController");
// const adminCtrl = require("../controllers/adminProductController");
// const publicCtrl = require("../controllers/productsControllers");

// // Middleware
// const { protect, verifyAdmin, verifySeller } = require("../middleware/auth");

// // ----------------------------
// // SELLER ROUTES
// // ----------------------------

// // Add product (up to 5 images)
// router.post(
//   "/seller/add",
//   protect,
//   verifySeller,
//   upload.array("images", 5),
//   sellerCtrl.createProduct
// );

// // Update seller product
// router.put(
//   "/seller/:id",
//   protect,
//   verifySeller,
//   upload.array("images", 5),
//   sellerCtrl.updateProduct
// );

// // Get all products of logged-in seller
// router.get(
//   "/seller/me",
//   protect,
//   verifySeller,
//   sellerCtrl.getMyProducts
// );

// // ----------------------------
// // ADMIN ROUTES

// // Admin adds product (auto-approved)
// router.post(
//   "/admin/add",
//   protect,
//   verifyAdmin,
//   upload.array("images", 5),
//   adminCtrl.createProduct
// );

// // Approve product
// router.put(
//   "/admin/:id/approve",
//   protect,
//   verifyAdmin,
//   adminCtrl.approveProduct
// );

// // Reject product
// router.put(
//   "/admin/:id/reject",
//   protect,
//   verifyAdmin,
//   adminCtrl.rejectProduct
// );

// // Get all unapproved products
// router.get(
//   "/admin/unapproved",
//   protect,
//   verifyAdmin,
//   adminCtrl.getPendingProducts
// );

// // Get all products (admin dashboard)
// router.get(
//   "/admin/all",
//   protect,
//   verifyAdmin,
//   adminCtrl.getAllProducts
// );

// // Delete (soft delete) product
// router.delete(
//   "/admin/:id",
//   protect,
//   verifyAdmin,
//   adminCtrl.deleteProduct
// );

// // ----------------------------
// // PUBLIC ROUTES

// // Get all products
// router.get("/", publicCtrl.getProducts);

// // Get single product by slug
// router.get("/:slug", publicCtrl.getProductBySlug);

// module.exports = router;


const express = require("express");
const router = express.Router();
const upload = require("../middleware/multer");

// Controllers
const sellerCtrl = require("../controllers/sellerProductController");
const adminCtrl = require("../controllers/adminProductController");
const publicCtrl = require("../controllers/productsControllers");

// Middleware
const verifySellerToken = require("../middleware/sellerMiddleware");
const { protect, verifyAdmin } = require("../middleware/auth");

// ----------------------------
// SELLER ROUTES
// ----------------------------

// ✅ Add product (SELLER)
router.post(
  "/seller/add",
  verifySellerToken,
  upload.array("images", 5),
  sellerCtrl.createProduct
);

// ✅ Update seller product
router.put(
  "/seller/:id",
  verifySellerToken,
  upload.array("images", 5),
  sellerCtrl.updateProduct
);

// ✅ Get logged-in seller products
router.get(
  "/seller/me",
  verifySellerToken,
  sellerCtrl.getMyProducts
);

// ----------------------------
// ADMIN ROUTES
// ----------------------------

router.post(
  "/admin/add",
  protect,
  verifyAdmin,
  upload.array("images", 5),
  adminCtrl.createProduct
);

router.put(
  "/admin/:id/approve",
  protect,
  verifyAdmin,
  adminCtrl.approveProduct
);

router.put(
  "/admin/:id/reject",
  protect,
  verifyAdmin,
  adminCtrl.rejectProduct
);

router.get(
  "/admin/unapproved",
  protect,
  verifyAdmin,
  adminCtrl.getPendingProducts
);

router.get(
  "/admin/all",
  protect,
  verifyAdmin,
  adminCtrl.getAllProducts
);

router.delete(
  "/admin/:id",
  protect,
  verifyAdmin,
  adminCtrl.deleteProduct
);

// ----------------------------
// PUBLIC ROUTES
// ----------------------------

router.get("/", publicCtrl.getProducts);
router.get("/:slug", publicCtrl.getProductBySlug);

module.exports = router;
