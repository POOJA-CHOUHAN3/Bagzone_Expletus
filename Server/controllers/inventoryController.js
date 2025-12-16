// controllers/inventoryController.js
const inventoryService = require("../services/inventoryService");

class InventoryController {
  
  // Create
  async create(req, res) {
    try {
      const data = req.body;
      const inventory = await inventoryService.createInventory(data);
      res.status(201).json({ success: true, data: inventory });
    } catch (err) {
      res.status(400).json({ success: false, message: err.message });
    }
  }

  // Get all
  async getAll(req, res) {
    try {
      const inventory = await inventoryService.getAllInventory();
      res.status(200).json({ success: true, data: inventory });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  // Get by ID
  async getById(req, res) {
    try {
      const id = req.params.id;
      const inventory = await inventoryService.getInventoryById(id);

      if (!inventory)
        return res.status(404).json({ success: false, message: "Inventory not found" });

      res.status(200).json({ success: true, data: inventory });
      
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  // Update
  async update(req, res) {
    try {
      const id = req.params.id;
      const data = req.body;

      const updated = await inventoryService.updateInventory(id, data);

      res.status(200).json({ success: true, data: updated });

    } catch (err) {
      res.status(400).json({ success: false, message: err.message });
    }
  }

  // Delete
  async remove(req, res) {
    try {
      const id = req.params.id;
      await inventoryService.deleteInventory(id);

      res.status(200).json({ success: true, message: "Inventory deleted" });

    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  // Stock Adjustment
  async adjustStock(req, res) {
    try {
      const id = req.params.id;
      const { totalStock, reservedStock } = req.body;

      const result = await inventoryService.adjustStock(
        id,
        totalStock,
        reservedStock
      );

      res.status(200).json({ success: true, data: result });

    } catch (err) {
      res.status(400).json({ success: false, message: err.message });
    }
  }
}

module.exports = new InventoryController();
