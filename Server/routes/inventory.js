// routes/inventoryRoutes.js
const express = require("express");
const router = express.Router();

const inventoryController = require("../controllers/customerController");

// ROUTES LIST

// Create inventory
router.post("/", (req, res) => inventoryController.create(req, res));

// Get all inventory
router.get("/", (req, res) => inventoryController.getAll(req, res));

// Get inventory by ID
router.get("/:id", (req, res) => inventoryController.getById(req, res));

// Update inventory
router.put("/:id", (req, res) => inventoryController.update(req, res));

// Delete inventory
router.delete("/:id", (req, res) => inventoryController.remove(req, res));

// Adjust Stock (e.g. after order placed)
router.patch("/:id/stock", (req, res) => inventoryController.adjustStock(req, res));

module.exports = router;
