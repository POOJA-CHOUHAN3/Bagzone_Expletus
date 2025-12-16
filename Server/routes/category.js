// const express = require("express");
// const {
//   createCategory,
//   getCategories,
//   getCategoryById,
//   updateCategory,
//   deleteCategory,
// } = require("../controllers/categoryController.js");
// const { protect } = require("../middleware/auth.js");

// const router = express.Router();

// router.post("/", protect, createCategory);
// router.get("/", getCategories);
// router.get("/:id", getCategoryById);
// router.put("/:id", protect, updateCategory);
// router.delete("/:id", protect, deleteCategory);

// module.exports = router;


const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/categoryController");

// Routes
router.post("/add", categoryController.addCategory); // Add category
router.get("/", categoryController.getCategories); // Get all categories
router.get("/:id", categoryController.getCategoryById); // Get single category
router.put("/edit/:id", categoryController.updateCategory); // Update category
router.delete("/delete/:id", categoryController.deleteCategory); // Delete category

module.exports = router;
