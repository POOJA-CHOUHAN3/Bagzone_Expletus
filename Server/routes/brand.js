const express = require("express");
const {
  createBrand,
  getBrands,
  getBrandById,
  updateBrand,
  deleteBrand,
} = require("../controllers/brandController.js");
const { protect } = require("../middleware/auth.js");

const router = express.Router();

router.post("/", protect, createBrand);
router.get("/", getBrands);
router.get("/:id", getBrandById);
router.put("/:id", protect, updateBrand);
router.delete("/:id", protect, deleteBrand);

module.exports = router;
