

// const express = require("express");
// const router = express.Router();
// const verifySellerToken = require("../middleware/verifyToken");
// const {
//   registerSeller,
//   loginSeller,
//   getSellerProfile,
//   updateSeller,
//   addProduct,
//   getMyProducts,
//   getSellerOrders,
//   getSellerStats
// } = require("../controllers/sellerAuthController");

// // ---------- PUBLIC ----------
// router.post("/register", registerSeller);
// router.post("/login", loginSeller);

// // ---------- PROTECTED ----------
// router.get("/profile", verifySellerToken, getSellerProfile);
// router.put("/update", verifySellerToken, updateSeller);
// //router.delete("/product/:id", verifySellerToken, deleteProduct);

// router.post("/product/add", verifySellerToken, addProduct);
// router.get("/products", verifySellerToken, getMyProducts);

// router.get("/orders", verifySellerToken, getSellerOrders);

// // ⭐ NEW — stats for Seller Dashboard
// router.get("/stats/:sellerId", getSellerStats);

// module.exports = router;


// const express = require("express");
// const router = express.Router();
// const multer = require("multer");
// const path = require("path");

// const {
//   registerSeller,
//   loginSeller,
//   getSellerProfile,
//   updateSeller,
//   addProduct,
//   getMyProducts,
//   getSellerOrders,
//   getSellerStats,
// } = require("../controllers/sellerController");

// const { verifySellerToken } = require("../middleware/auth");

// // ----------------------
// // Multer Setup for Product Images
// // ----------------------
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "uploads/"); // folder to store images
//   },
//   filename: function (req, file, cb) {
//     cb(
//       null,
//       file.fieldname + "-" + Date.now() + path.extname(file.originalname)
//     );
//   },
// });

// const upload = multer({ storage });

// // ----------------------
// // PUBLIC ROUTES
// // ----------------------
// router.post("/register", registerSeller);
// router.post("/login", loginSeller);

// // ----------------------
// // PROTECTED ROUTES
// // ----------------------
// router.get("/profile", verifySellerToken, getSellerProfile);
// router.put("/update", verifySellerToken, updateSeller);

// // Add Product with images (up to 5)
// router.post(
//   "/product/add",
//   verifySellerToken,
//   upload.array("images", 5),
//   addProduct
// );

// // Get Seller’s Products
// router.get("/products", verifySellerToken, getMyProducts);

// // Get Seller Orders
// router.get("/orders", verifySellerToken, getSellerOrders);

// // Seller Dashboard Stats
// router.get("/stats", verifySellerToken, getSellerStats);

// module.exports = router;

// const express = require("express");
// const router = express.Router();
// const multer = require("multer");
// const path = require("path");

// const {
//   registerSeller,
//   loginSeller,
//   getSellerProfile,
//   updateSeller,
//   addProduct,
//   getMyProducts,
//   getSellerOrders,
//   getSellerStats,
// } = require("../controllers/sellerAuthController");

// const { verifySellerToken } = require("../middleware/auth");

// // ----------------------
// // Multer Setup for Product Images
// // ----------------------
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "uploads/"); // folder to store images
//   },
//   filename: function (req, file, cb) {
//     cb(
//       null,
//       file.fieldname + "-" + Date.now() + path.extname(file.originalname)
//     );
//   },
// });

// // Accept only image files
// const fileFilter = (req, file, cb) => {
//   const allowedTypes = /jpeg|jpg|png|gif/;
//   const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
//   const mimetype = allowedTypes.test(file.mimetype);

//   if (mimetype && extname) {
//     cb(null, true);
//   } else {
//     cb(new Error("Only images are allowed"));
//   }
// };

// const upload = multer({ storage, fileFilter });

// // ----------------------
// // PUBLIC ROUTES
// // ----------------------
// router.post("/register", registerSeller);
// router.post("/login", loginSeller);

// // ----------------------
// // PROTECTED ROUTES (require seller token)
// // ----------------------
// router.get("/profile", verifySellerToken, getSellerProfile);
// router.put("/update", verifySellerToken, updateSeller);

// // Add Product with images (up to 5)
// router.post(
//   "/product/add",
//   verifySellerToken,
//   upload.array("images", 5),
//   addProduct
// );

// // Get all products of the logged-in seller
// router.get("/products", verifySellerToken, getMyProducts);

// // Get all orders of the logged-in seller
// router.get("/orders", verifySellerToken, getSellerOrders);

// // Seller Dashboard Stats
// router.get("/stats", verifySellerToken, getSellerStats);

// module.exports = router;

const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const {
  registerSeller,
  loginSeller,
  getSellerProfile,
  updateSeller,
  addProduct,
  getMyProducts,
  getSellerOrders,
  getSellerStats,
} = require("../controllers/sellerAuthController");

// 🔥 UPDATED AUTH IMPORT
const { protect, verifySeller } = require("../middleware/auth");

// ----------------------
// Multer Setup for Product Images
// ----------------------
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, file.fieldname + "-" + Date.now() + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif/;
  const extname = allowedTypes.test(
    path.extname(file.originalname).toLowerCase()
  );
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    cb(null, true);
  } else {
    cb(new Error("Only images are allowed"));
  }
};

const upload = multer({ storage, fileFilter });

// ----------------------
// PUBLIC ROUTES
// ----------------------
router.post("/register", registerSeller);
router.post("/login", loginSeller);

// ----------------------
// PROTECTED ROUTES (SELLER)
// ----------------------
router.get("/profile", protect, verifySeller, getSellerProfile);
router.put("/update", protect, verifySeller, updateSeller);

router.post(
  "/product/add",
  protect,
  verifySeller,
  upload.array("images", 5),
  addProduct
);

router.get("/products", protect, verifySeller, getMyProducts);
router.get("/orders", protect, verifySeller, getSellerOrders);
router.get("/stats", protect, verifySeller, getSellerStats);

module.exports = router;
