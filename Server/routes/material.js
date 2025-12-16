const express = require("express");
const {
  createMaterial,
  getMaterials,
  getMaterialById,
  updateMaterial,
  deleteMaterial,
} = require("../controllers/materialController.js");
const { protect } = require("../middleware/auth.js");

const router = express.Router();

router.post("/", protect, createMaterial);
router.get("/", getMaterials);
router.get("/:id", getMaterialById);
router.put("/:id", protect, updateMaterial);
router.delete("/:id", protect, deleteMaterial);

module.exports = router;
