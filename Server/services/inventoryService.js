// services/inventoryService.js
const Inventory = require("../models/Inventory");

class InventoryService {
  
  // Create new inventory
  async createInventory(data) {
    const inventory = new Inventory(data);
    return await inventory.save();
  }

  // Get all inventory
  async getAllInventory(query = {}) {
    return await Inventory.find(query)
      .populate("productId")
      .populate("skuId")
      .populate("sellerId")
      .populate("brand")
      .populate("category");
  }

  // Get single inventory by ID
  async getInventoryById(id) {
    return await Inventory.findById(id)
      .populate("productId")
      .populate("skuId")
      .populate("sellerId")
      .populate("brand")
      .populate("category");
  }

  // Update inventory
  async updateInventory(id, data) {
    return await Inventory.findOneAndUpdate(
      { _id: id },
      data,
      { new: true, runValidators: true }
    );
  }

  // Delete inventory
  async deleteInventory(id) {
    return await Inventory.findByIdAndDelete(id);
  }

  // Adjust stock (Total & Reserved)
  async adjustStock(id, totalStock, reservedStock = 0) {
    return await Inventory.findOneAndUpdate(
      { _id: id },
      { 
        totalStock,
        reservedStock 
      },
      { new: true }
    );
  }
}

module.exports = new InventoryService();
