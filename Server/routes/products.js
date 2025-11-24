
const express = require("express");
const router = express.Router();

const { createProduct, getAllProducts, getProductById, updateProduct, deleteProduct } = require("../controllers/productsControllers");
const { verifySellerToken } = require("../middleware/verifyToken");

// Seller routes
router.post("/add", verifySellerToken, createProduct);
router.put("/:id", verifySellerToken, updateProduct);
router.delete("/:id", verifySellerToken, deleteProduct);

// Public routes
router.get("/", getAllProducts);
router.get("/:id", getProductById);

module.exports = router;

// const express = require("express");
// const router = express.Router();
// const productController = require("../controllers/productsControllers");
// const { sellerAuth } = require("../middleware/sellerMiddleware");

// // Add Product
// router.post("/add", sellerAuth, productController.addProduct);

// // Get all products for logged-in seller
// router.get("/", sellerAuth, productController.getAllProducts);

// // Get a single product
// router.get("/:id", sellerAuth, productController.getProductById);

// // Update product
// router.put("/:id", sellerAuth, productController.updateProduct);

// // Delete product
// router.delete("/:id", sellerAuth, productController.deleteProduct);

// module.exports = router;



